#!/usr/bin/env node
// Open Verifier: compare a "before" and "after" scan of the same page and report what a fix actually changed.
// Usage: node src/compare.js <before.json> <after.json>
// A failure is identified by rule id + element selector. Output: fixed, still failing, newly introduced.
"use strict";
const fs = require("fs");
const [beforeFile, afterFile] = process.argv.slice(2);
if (!beforeFile || !afterFile) { console.error("Usage: node src/compare.js <before.json> <after.json>"); process.exit(1); }
const load = f => JSON.parse(fs.readFileSync(f, "utf8"));
const before = load(beforeFile), after = load(afterFile);
for (const r of [before, after]) if (r.status !== "scanned") { console.error(`Cannot compare: ${r.url} status is ${r.status}`); process.exit(2); }

const keys = rec => {
  const m = new Map();
  for (const v of rec.violations) for (const t of v.targets || []) m.set(`${v.id}|${t}`, { rule: v.id, impact: v.impact, help: v.help, target: t });
  return m;
};
const b = keys(before), a = keys(after);
const fixed = [...b.keys()].filter(k => !a.has(k)).map(k => b.get(k));
const still = [...b.keys()].filter(k => a.has(k)).map(k => a.get(k));
const added = [...a.keys()].filter(k => !b.has(k)).map(k => a.get(k));
const verdict = added.length === 0 && still.length === 0 ? "VERIFIED: all detected failures fixed, none introduced"
  : added.length === 0 && fixed.length === 0 ? "NO CHANGE: the same failures are still present"
  : added.length === 0 ? "PARTIAL: some failures fixed, none introduced"
  : "REGRESSION: the change introduced new failures";
const out = {
  url: after.url, verdict,
  before: { scanned: before.started, html_sha256: before.html_sha256, failures: b.size },
  after: { scanned: after.started, html_sha256: after.html_sha256, failures: a.size },
  fixed: fixed.length, still_failing: still.length, introduced: added.length,
  details: { fixed, still_failing: still, introduced: added },
  caution: "Automated rules catch only part of accessibility barriers. A fix is fully verified only after testing by people who use assistive technology.",
};
console.log(JSON.stringify(out, null, 1));
