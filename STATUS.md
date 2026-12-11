# Status

## What was built

A local-first directory of free and low-cost gardening help, written in Markdown and static HTML for **Asdale Dynamics, LLC**.

- Four substantial guides: seed libraries, plant swaps, community-garden grants, and university-extension help.
- A full static HTML directory at `freebies/index.html` with 27 entries and all four details: **Region**, **Season**, **Eligibility**, and **How to request**.
- A short static landing page at `index.html` that links to the full directory, guides, printables, and maintenance routine.
- A printable donation log in both Markdown and print-ready HTML.
- A printable garden-grant checklist in both Markdown and print-ready HTML.
- A quarterly stale-link maintenance routine with a review log, a Markdown-to-HTML sync check, and retirement rules.
- Review dates on each guide and the README.
- An offline Node test suite covering file presence, required fields, word counts, local links, print pages, the license line, and unfinished-marker checks.
- MIT license with the required copyright line.

## How to run it

```bash
cd free-seed-library-and-garden-grant-directory
python3 -m http.server 8000
```

Open <http://localhost:8000>. Stop the server with `Ctrl+C`.

Open the full directory directly at <http://localhost:8000/freebies/index.html>.

Run the tests:

```bash
npm test
```

or:

```bash
node --test
```

Read the Markdown directly:

```bash
ls freebies
```

Print the donation log or grant checklist from the HTML pages in the `checklists/` folder.

## Verification results

- `npm test`: 18 tests passed, 0 failed.
- `node --test`: same suite, no package installation, no network access.
- Local links: all Markdown and HTML internal links resolve.
- Word counts: the four guide files total 6,064 words, well above the 3,000-word requirement. A manual count across the guides, checklists, maintenance routine, and README reached 10,703 words. The full HTML directory adds about 2,520 words.
- Local server smoke test: `/`, `/index.html`, `/assets/styles.css`, `/freebies/index.html`, `/freebies/seed-libraries.md`, `/freebies/plant-swaps.md`, `/freebies/community-garden-grants.md`, `/freebies/university-extension-help.md`, `/checklists/donation-log.html`, and `/checklists/garden-grant-checklist.html` all returned HTTP 200.
- HTML parse check: all four HTML pages parsed without errors.
- External links: checked during the review. Live pages returned 200 except for a few bot-protected official sites that returned 403 to command-line requests; those are kept with a verification note and should be checked manually each quarter.
- Required copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC` appears exactly once in `LICENSE` and is credited in the README and site footer.
- No workflow files, secrets, API keys, personal addresses, or co-author trailers were added.

## Known gaps

- The test suite checks local links only, so it can run offline. External links need the quarterly manual review described in `maintenance/stale-link-routine.md`.
- The Markdown guides and the full HTML directory are maintained as two formats. The maintenance routine now includes a sync step, but a future editor can still let them drift.
- The full HTML directory is a quick one-page view. The Markdown guides remain the deeper source for etiquette, budgets, accessibility, and local questions.
- Program dates, fees, branch hours, and eligibility can change after publication. The directory says "confirm" for a reason.
- The directory focuses on the United States and Canada. It does not try to list every county, library branch, or local grant.
- Phone numbers, staff emails, and private contact details are intentionally omitted. Readers use public organization pages.
- Printable pages rely on the browser's print dialog. Page breaks and margins vary by printer.
- The guide links to organizations with bot-protected websites. A command-line 403 does not necessarily mean the page is down for a human visitor.
- This is general education, not legal, financial, tax, or medical advice.
