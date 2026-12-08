#!/usr/bin/env node
// Open Verifier: turn a scan run into plain-language findings (findings.json + findings.md).
// Usage: node src/report.js results/<run>
"use strict";
const fs = require("fs");
const path = require("path");
const dir = process.argv[2];
if (!dir) { console.error("Usage: node src/report.js results/<run>"); process.exit(1); }

// Who each common failure hurts, in plain words.
const PLAIN = {
  "label-content-name-mismatch": "A button or link says one thing on screen but has a different hidden name, so people who use voice control can't activate it by saying what they see.",
  "color-contrast": "Text is too faint against its background, so people with low vision or color blindness can't read it.",
  "image-alt": "Images have no text description, so blind people using screen readers don't know what they show.",
  "link-name": "Links have no readable name, so a screen reader announces just \"link\" with no destination.",
  "button-name": "Buttons have no readable name, so screen-reader users can't tell what they do.",
  "label": "Form fields have no label, so screen-reader users don't know what to type.",
  "html-has-lang": "The page doesn't declare its language, so screen readers may read it with the wrong pronunciation.",
  "html-lang-valid": "The page declares an invalid language code, which confuses screen readers.",
  "aria-hidden-focus": "Hidden elements can still receive keyboard focus, so keyboard users land on things they can't see.",
  "list": "Lists are built incorrectly, so screen readers misreport how many items there are.",
  "listitem": "List items sit outside a proper list, so screen readers can't announce them correctly.",
  "frame-title": "Embedded frames have no title, so screen-reader users don't know what they contain.",
  "document-title": "The page has no title, so screen-reader users can't tell which page or tab they are on.",
  "duplicate-id-aria": "Duplicate IDs break the links between labels and controls for assistive technology.",
  "aria-allowed-attr": "Accessibility attributes are used incorrectly, giving screen readers wrong information.",
  "aria-required-children": "Menus or lists are missing required parts, so screen readers can't navigate them.",
  "aria-required-parent": "Items are missing their required container, so screen readers misreport the structure.",
  "aria-valid-attr-value": "Accessibility attributes have invalid values, giving screen readers wrong information.",
  "nested-interactive": "Clickable controls are nested inside each other, which keyboard and screen-reader users can't operate reliably.",
  "select-name": "Drop-down menus have no label, so screen-reader users don't know what they choose.",
  "input-image-alt": "Image buttons have no text, so screen-reader users can't tell what they do.",
  "link-in-text-block": "Links inside text look the same as plain text unless you can see color, so they are easy to miss.",
  "meta-viewport": "The page blocks zooming, so people with low vision can't enlarge the text on phones.",
  "role-img-alt": "Graphics marked as images have no description for screen-reader users.",
  "svg-img-alt": "Icons and graphics have no description for screen-reader users.",
  "scrollable-region-focusable": "Scrolling areas can't be reached with a keyboard, so keyboard-only users can't read them.",
  "target-size": "Tap targets are too small or too close together for people with limited hand control.",
  "aria-prohibited-attr": "Accessibility labels are placed where screen readers ignore them.",
  "landmark-one-main": "The page has no main region, so screen-reader users can't jump to the content.",
  "region": "Content sits outside page regions, so screen-reader users can miss it when navigating by region.",
  "heading-order": "Headings skip levels, making the page outline confusing for screen-reader users.",
};

const summary = JSON.parse(fs.readFileSync(path.join(dir, "summary.json"), "utf8"));
const recs = summary.sites.map(s => JSON.parse(fs.readFileSync(path.join(dir, s.file), "utf8")));
const scanned = recs.filter(r => r.status === "scanned");
// WCAG 2.1 AA is the legal standard in the DOJ ADA Title II web rule; WCAG 2.2-only rules are reported separately.
const only21 = r => { const vs = r.violations.filter(v => { const lv = v.wcag.filter(t => /^wcag2\d?a+$/.test(t)); return !(lv.length && lv.every(t => t.startsWith("wcag22"))); }); return { ...r, violations: vs, totals: { ...r.totals, elements_failed: vs.reduce((a, v) => a + v.count, 0) } }; };
const scanned21 = scanned.map(only21);
const groups = [...new Set(recs.map(r => r.group))];
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function stats(list) {
  const withAny = list.filter(r => r.violations.length > 0);
  const withSerious = list.filter(r => r.violations.some(v => v.impact === "critical" || v.impact === "serious"));
  const elements = list.reduce((a, r) => a + r.totals.elements_failed, 0);
  const rules = {};
  for (const r of list) for (const v of r.violations) {
    rules[v.id] = rules[v.id] || { id: v.id, help: v.help, impact: v.impact, sites: 0, elements: 0 };
    rules[v.id].sites++; rules[v.id].elements += v.count;
  }
  return { pages: list.length, with_any: withAny.length, with_any_pct: pct(withAny.length, list.length),
    with_serious: withSerious.length, with_serious_pct: pct(withSerious.length, list.length),
    elements_failed: elements, median_elements: median(list.map(r => r.totals.elements_failed)),
    top_failures: Object.values(rules).sort((a, b) => b.sites - a.sites).slice(0, 10).map(x => ({ ...x, plain: PLAIN[x.id] || x.help })) };
}
function median(a) { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); }

const out = {
  run: summary.run, axe_core: summary.axe_core, browser: summary.browser,
  targets: summary.targets, scanned: scanned.length, blocked: summary.blocked, errors: summary.errors,
  overall: stats(scanned),
  overall_wcag21: stats(scanned21),
  by_group_wcag21: Object.fromEntries(groups.map(g => [g, stats(scanned21.filter(r => r.group === g))])),
  by_group: Object.fromEntries(groups.map(g => [g, stats(scanned.filter(r => r.group === g))])),
  pages: recs.map(r => ({ name: r.name, url: r.url, group: r.group, status: r.status, note: r.note || "",
    rules_failed: r.totals ? r.totals.rules_failed : null, elements_failed: r.totals ? r.totals.elements_failed : null,
    serious_or_critical: r.totals ? r.totals.critical + r.totals.serious : null,
    top: r.violations ? r.violations.sort((a, b) => b.count - a.count).slice(0, 3).map(v => `${v.id} (${v.count})`) : [] })),
};
fs.writeFileSync(path.join(dir, "findings.json"), JSON.stringify(out, null, 1));

const L = [];
L.push(`# Open Verifier findings: ${summary.run}`, "");
L.push(`Automated WCAG 2.2 A/AA check of ${summary.targets} public pages (${scanned.length} scanned, ${summary.blocked} blocked by bot checks, ${summary.errors} unreachable). Engine: axe-core ${summary.axe_core} in ${summary.browser}.`, "");
L.push(`**WCAG 2.1 AA (the ADA Title II legal standard):** ${out.overall_wcag21.with_any_pct}% of scanned pages had at least one failure.`, "");
for (const g of groups) { const s21 = out.by_group_wcag21[g]; if (s21.pages) L.push(`- ${g}: ${s21.with_any_pct}% of ${s21.pages} pages`); }
L.push("");
L.push(`**Including WCAG 2.2 rules:** ${out.overall.with_any_pct}% of scanned pages had at least one failure; ${out.overall.with_serious_pct}% had a serious or critical one. ${out.overall.elements_failed} failing elements in total (median ${out.overall.median_elements} per page).`, "");
for (const g of groups) { const s = out.by_group[g]; if (!s.pages) continue;
  L.push(`## ${g}`, "", `${s.pages} pages scanned. ${s.with_any_pct}% had at least one failure; ${s.with_serious_pct}% had a serious or critical one. Median ${s.median_elements} failing elements per page.`, "");
  L.push("| Most common failure | Pages | Who it hurts |", "|---|---:|---|");
  for (const f of s.top_failures.slice(0, 6)) L.push(`| ${f.id} | ${f.sites} | ${f.plain} |`);
  L.push("");
}
L.push("## Every page", "", "| Page | Group | Result | Failing elements | Serious/critical |", "|---|---|---|---:|---:|");
for (const p of out.pages) L.push(`| [${p.name}](${p.url}) | ${p.group} | ${p.status === "scanned" ? (p.rules_failed ? p.rules_failed + " rules failed" : "No automated failures") : p.status} | ${p.elements_failed ?? ""} | ${p.serious_or_critical ?? ""} |`);
L.push("", "## Limits", "", "Automated rules find only part of real barriers (keyboard traps, confusing reading order and unclear content need human testers). \"No automated failures\" does not mean a page is accessible. Each page's evidence file records the exact time, tool versions and a SHA-256 fingerprint of the page so anyone can re-run the check.");
fs.writeFileSync(path.join(dir, "findings.md"), L.join("\n"));
console.log(`Wrote findings.json and findings.md: ${out.overall.with_any_pct}% with failures, ${out.overall.with_serious_pct}% serious/critical across ${scanned.length} pages`);
