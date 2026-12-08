#!/usr/bin/env node
// Open Verifier: scan public web pages for WCAG 2.x A/AA failures and save a reproducible evidence record.
// Usage: node src/scan.js <targets.json> [--out results/<run>] [--concurrency 2] [--delay 2000] [--limit N]
// Targets file: [{ "url": "...", "name": "...", "group": "..." }]
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { chromium } = require("playwright-core");
const { AxeBuilder } = require("@axe-core/playwright");
const axeVersion = require("axe-core/package.json").version;

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : dflt; };
const targetsFile = args[0];
if (!targetsFile) { console.error("Usage: node src/scan.js <targets.json> [--out dir]"); process.exit(1); }
const today = new Date();
const stamp = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
const outDir = opt("--out", path.join("results", stamp));
const concurrency = Number(opt("--concurrency", 2));
const delay = Number(opt("--delay", 2000));
const limit = Number(opt("--limit", 0));
const chromePath = opt("--chrome", process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const slug = s => s.toLowerCase().replace(/^https?:\/\//, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BLOCK_RE = /just a moment|attention required|access denied|request blocked|are you a robot|captcha|forbidden|incapsula|cloudflare/i;

async function scanOne(browser, t) {
  const started = new Date().toISOString();
  const rec = { url: t.url, name: t.name || t.url, group: t.group || "", started, tool: { name: "open-verifier", axe_core: axeVersion, standard: "WCAG 2.2 Level A/AA automated rules", tags: TAGS } };
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: "en-US" });
  const page = await context.newPage();
  try {
    const resp = await page.goto(t.url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForLoadState("load", { timeout: 15000 }).catch(() => {});
    await sleep(2500);
    rec.http_status = resp ? resp.status() : null;
    rec.final_url = page.url();
    rec.title = (await page.title()).slice(0, 200);
    rec.lang = await page.evaluate(() => document.documentElement.getAttribute("lang") || "");
    const html = await page.content();
    rec.html_sha256 = crypto.createHash("sha256").update(html).digest("hex");
    rec.html_bytes = Buffer.byteLength(html);
    const bodyText = (await page.evaluate(() => (document.body ? document.body.innerText : "").slice(0, 3000))) || "";
    if ((rec.http_status && [401, 403, 429, 503].includes(rec.http_status) && BLOCK_RE.test(rec.title + " " + bodyText)) || (/just a moment|attention required|are you a robot/i.test(rec.title))) {
      rec.status = "blocked";
      rec.note = "The site showed a bot check or block page. Not scanned (we do not bypass bot checks).";
      return rec;
    }
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    rec.status = "scanned";
    rec.violations = results.violations.map(v => ({
      id: v.id, impact: v.impact, help: v.help, help_url: v.helpUrl,
      wcag: v.tags.filter(x => /^wcag\d/.test(x)),
      count: v.nodes.length,
      examples: v.nodes.slice(0, 5).map(n => ({ target: n.target.join(" "), html: (n.html || "").slice(0, 240) })),
      targets: v.nodes.map(n => n.target.join(" ")),
    }));
    rec.needs_review = results.incomplete.map(v => ({ id: v.id, help: v.help, count: v.nodes.length }));
    rec.passed_rules = results.passes.length;
    rec.totals = {
      rules_failed: rec.violations.length,
      elements_failed: rec.violations.reduce((a, v) => a + v.count, 0),
      critical: rec.violations.filter(v => v.impact === "critical").reduce((a, v) => a + v.count, 0),
      serious: rec.violations.filter(v => v.impact === "serious").reduce((a, v) => a + v.count, 0),
    };
  } catch (e) {
    rec.status = "error";
    rec.note = String(e.message || e).split("\n")[0].slice(0, 300);
  } finally {
    rec.finished = new Date().toISOString();
    await context.close().catch(() => {});
  }
  return rec;
}

(async () => {
  let targets = JSON.parse(fs.readFileSync(targetsFile, "utf8"));
  if (limit) targets = targets.slice(0, limit);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: chromePath, headless: true });
  const version = browser.version();
  const all = [];
  let next = 0;
  async function worker() {
    while (next < targets.length) {
      const t = targets[next++];
      const rec = await scanOne(browser, t);
      rec.tool.browser = `Chrome ${version} (headless)`;
      fs.writeFileSync(path.join(outDir, slug(t.url) + ".json"), JSON.stringify(rec, null, 1));
      all.push(rec);
      const tot = rec.totals ? `${rec.totals.rules_failed} rules, ${rec.totals.elements_failed} elements` : rec.note || "";
      console.log(`[${all.length}/${targets.length}] ${rec.status.padEnd(7)} ${t.url}  ${tot}`);
      await sleep(delay);
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, concurrency) }, worker));
  await browser.close();
  const summary = { run: stamp, axe_core: axeVersion, browser: `Chrome ${version}`, targets: targets.length,
    scanned: all.filter(r => r.status === "scanned").length, blocked: all.filter(r => r.status === "blocked").length,
    errors: all.filter(r => r.status === "error").length,
    sites: all.map(r => ({ url: r.url, name: r.name, group: r.group, status: r.status, note: r.note || "", totals: r.totals || null, file: slug(r.url) + ".json" })) };
  fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(summary, null, 1));
  console.log(`Done: ${summary.scanned} scanned, ${summary.blocked} blocked, ${summary.errors} errors -> ${outDir}`);
})().catch(e => { console.error(e); process.exit(1); });
