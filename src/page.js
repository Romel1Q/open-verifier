#!/usr/bin/env node
// Open Verifier: build an accessible, self-contained findings page (index.html) from findings.json.
// Usage: node src/page.js results/<run> [demoCompare.json]
"use strict";
const fs = require("fs");
const path = require("path");
const dir = process.argv[2];
const demoFile = process.argv[3];
const f = JSON.parse(fs.readFileSync(path.join(dir, "findings.json"), "utf8"));
const demo = demoFile && fs.existsSync(demoFile) ? JSON.parse(fs.readFileSync(demoFile, "utf8")) : null;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const o21 = f.overall_wcag21;
const groups = Object.entries(f.by_group_wcag21).filter(([, s]) => s.pages);
const dis = ["Florida Division of Blind Services", "Florida Vocational Rehabilitation", "Agency for Persons with Disabilities", "Social Security: disability benefits", "Ticket to Work"];
const disRows = f.pages.filter(p => dis.includes(p.name));
const [y, m, d] = f.run.split("-");
const runDate = new Date(+y, +m - 1, +d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Open Verifier: Florida findings</title>
<meta name="claude:search" content="A findings report from an open-source accessibility checker: how many Florida local-government, Florida state and federal service websites fail automated WCAG 2.1 AA checks, the most common failures in plain language, and a before-and-after check that verifies a fix. Reads like a short research brief with bar charts and a full results table.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Spectral:wght@500;600&family=Inter:wght@400;500;600&display=swap">
<style>
/* VOICE: calm research brief. IDEA: a one-page audit memo you could hand a county clerk.
   PICTURE: the headline number and one bar per group. COLOUR and TYPE: white, ink, ultramarine; Spectral + Inter.
   LAYOUT: one reading column, wide figures, full table at the end. */
:root{color-scheme:light dark;--bg:light-dark(#ffffff,#0d0e18);--ink:light-dark(#14110f,#ecebf3);--muted:light-dark(#4a4f5c,#b9bccb);--line:light-dark(#d9dce3,#2d3044);--accent:light-dark(#1d2bd8,#9aa4ff);--soft:light-dark(#eef0fd,#1a1d33);--bar:light-dark(#1d2bd8,#8f9bff)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16.5px/1.6 Inter,system-ui,sans-serif;overflow-x:clip}
main{max-width:860px;margin:0 auto;padding:clamp(24px,5vw,56px) max(5vw,16px) 64px}
h1,h2{font-family:Spectral,Georgia,serif;font-weight:600;line-height:1.1;text-wrap:balance;margin:0}
h1{font-size:clamp(32px,5vw,48px)} h2{font-size:26px;margin-top:44px}
p{max-width:68ch;margin:12px 0}
.lede{font-size:19px;color:var(--muted)}
.big{display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:center;margin:28px 0;padding:22px;background:var(--soft);border-radius:12px}
.big b{font-family:Spectral,Georgia,serif;font-size:clamp(56px,10vw,88px);line-height:1;color:var(--accent)}
.bars{display:flex;flex-direction:column;gap:14px;margin:18px 0}
.bar .lab{display:flex;justify-content:space-between;gap:12px;font-weight:500}
.track{height:14px;background:var(--soft);border-radius:7px;overflow:hidden;margin-top:6px}.track i{display:block;height:100%;background:var(--bar)}
table{border-collapse:collapse;width:100%;font-size:15px;margin:14px 0}
th,td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-weight:600} td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
a{color:var(--accent)} a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.note{color:var(--muted);font-size:14.5px}
.verdict{border-left:4px solid var(--accent);padding:12px 16px;background:var(--soft);border-radius:0 10px 10px 0}
.scroll{overflow-x:auto}
@media(max-width:600px){.big{grid-template-columns:1fr}table{font-size:13.5px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px;border-bottom:1px solid var(--line)}.stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8.5em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:8em;margin-inline-start:-8.5em;color:var(--muted)}}
</style>
</head>
<body>
<main>
<h1>Most public websites Floridians depend on fail basic accessibility checks</h1>
<p class="lede">An open-source scan of ${esc(f.targets)} public pages on ${esc(runDate)}: Florida city and county governments, Florida state services, and the federal services people with disabilities use most.</p>

<div class="big"><b>${o21.with_any_pct}%</b><p>of the ${esc(f.scanned)} pages we could scan failed at least one automated test under <strong>WCAG 2.1 AA</strong>, the standard state and local governments must meet under the federal ADA Title II web rule (deadlines April 2027 and April 2028).</p></div>

<h2>By type of site</h2>
<div class="bars">
${groups.map(([g, s]) => `<div class="bar"><div class="lab"><span>${esc(g)}</span><span>${s.with_any_pct}% of ${s.pages} pages</span></div><div class="track" aria-hidden="true"><i style="width:${s.with_any_pct}%"></i></div></div>`).join("\n")}
</div>

<h2>Even the agencies that serve disabled people</h2>
<p>Home pages of agencies whose main purpose is serving people with disabilities, including WCAG 2.2 failures:</p>
<table class="stack"><thead><tr><th scope="col">Site</th><th scope="col">Failing elements</th><th scope="col">Main problems</th></tr></thead><tbody>
${disRows.map(p => `<tr><td data-l="Site"><a href="${esc(p.url)}">${esc(p.name)}</a></td><td data-l="Failing elements" class="n">${p.status === "scanned" ? esc(p.elements_failed) : esc(p.status)}</td><td data-l="Main problems">${esc(p.top.join(", ") || "None found")}</td></tr>`).join("\n")}
</tbody></table>
<p class="note">Most of these are tap targets that are too small or too close together (a WCAG 2.2 rule), which makes pages hard to use for people with limited hand control.</p>

<h2>The most common failures, and who they hurt</h2>
<table class="stack"><thead><tr><th scope="col">Failure</th><th scope="col">Pages</th><th scope="col">Who it hurts</th></tr></thead><tbody>
${o21.top_failures.slice(0, 8).map(x => `<tr><td data-l="Failure">${esc(x.id)}</td><td data-l="Pages" class="n">${x.sites}</td><td data-l="Who it hurts">${esc(x.plain)}</td></tr>`).join("\n")}
</tbody></table>

${demo ? `<h2>Proving a fix actually worked</h2>
<p>Accessibility is usually self-certified by the vendor who did the work. Open Verifier compares a before and an after scan of the same page and reports what changed. On a sample county bill-pay page:</p>
<p class="verdict"><strong>${esc(demo.verdict)}</strong><br>${demo.before.failures} failures before, ${demo.after.failures} after. ${demo.fixed} fixed, ${demo.introduced} introduced. Each scan is fingerprinted (SHA-256) so anyone can check the record.</p>` : ""}

<h2>Every page</h2>
<div class="scroll"><table class="stack"><thead><tr><th scope="col">Page</th><th scope="col">Type</th><th scope="col">Result</th><th scope="col">Failing elements</th></tr></thead><tbody>
${f.pages.map(p => `<tr><td data-l="Page"><a href="${esc(p.url)}">${esc(p.name)}</a></td><td data-l="Type">${esc(p.group)}</td><td data-l="Result">${p.status === "scanned" ? (p.rules_failed ? esc(p.rules_failed) + " rules failed" : "No automated failures") : p.status === "blocked" ? "Blocked by a bot check (not scanned)" : "Could not be reached"}</td><td data-l="Failing elements" class="n">${p.elements_failed ?? ""}</td></tr>`).join("\n")}
</tbody></table></div>

<h2>How this was done, and its limits</h2>
<p>Each home page was opened once in a real browser (${esc(f.browser)}) and tested with the open-source axe-core engine (${esc(f.axe_core)}) against WCAG 2.0, 2.1 and 2.2 Level A and AA rules. Sites that showed a bot check were recorded and skipped; we never bypass them. Every page has an evidence file with the time, tool versions and a fingerprint of the page.</p>
<p>Automated tests find only part of real barriers. Keyboard traps, confusing reading order and unclear content need people who use assistive technology. A page with "no automated failures" is not proven accessible. That is why the next step is a benchmark labeled and governed by paid testers with disabilities.</p>
<p class="note">Open Verifier is free and open source (MIT license).</p>
</main>
<script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script>
</body>
</html>`;
fs.writeFileSync(path.join(dir, "index.html"), html);
console.log("Wrote", path.join(dir, "index.html"));
