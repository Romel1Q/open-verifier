# Open Verifier

Free, open-source proof of whether public websites work for people with disabilities, and whether a claimed fix really worked.

Accessibility today is mostly self-certified by vendors. Open Verifier lets residents, advocates and small public agencies check for themselves, on their own computer, and keep a reproducible evidence record.

## What it does

- **Scan** a list of public pages in a real browser against WCAG 2.2 Level A/AA automated rules (using the open-source axe-core engine) and save an evidence file per page: time, tool and browser versions, HTTP status, and a SHA-256 fingerprint of the page.
- **Compare** a before and an after scan of the same page and report what a fix actually changed: fixed, still failing, newly introduced, with a plain verdict (VERIFIED, PARTIAL, NO CHANGE, REGRESSION).
- **Report** findings in plain language: who each failure hurts, which failures are most common, results per page.

It never bypasses bot checks; blocked sites are recorded as blocked. It visits each page once, with a pause between pages.

## Use

```
npm install
node src/scan.js targets/florida-and-federal.json --out results/my-run
node src/report.js results/my-run
node src/compare.js results/before/page.json results/after/page.json
```

Set `--chrome <path>` (or `CHROME_PATH`) to your Chrome or Chromium executable.

## Limits (read this)

Automated rules catch only part of real barriers. Keyboard traps, confusing reading order, unclear instructions and many screen-reader problems need people who use assistive technology. "No automated failures" does not mean a page is accessible. The roadmap is a benchmark labeled and governed by paid testers with disabilities, so that "works" is defined by the people it affects.

## License

MIT License. axe-core is MPL-2.0 and is used as an unmodified dependency.
