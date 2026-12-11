# Free Seed Library & Garden Grant Directory

A warm, plain-English directory for gardeners who need free or low-cost seeds, plants, community-garden funding, and university-extension help. It is a local-first Markdown and static HTML project built by **Asdale Dynamics, LLC**.

No cost promises. Programs change. Every entry tells you the region, season, who can use it, and how to request seeds or apply.

## What is inside

- [Full static HTML directory](freebies/index.html) — every entry on one page, with all four details.
- [Seed libraries](freebies/seed-libraries.md) — borrow seeds, save seeds, and find a library near you.
- [Plant swaps](freebies/plant-swaps.md) — share seeds, seedlings, divisions, and cuttings without spending money.
- [Community-garden grants](freebies/community-garden-grants.md) — funding, plot-fee help, and grant-readiness steps.
- [University-extension help](freebies/university-extension-help.md) — free or low-cost garden advice from land-grant universities.
- [Printable donation log](checklists/donation-log.html) — track donated seeds, plants, and supplies.
- [Printable garden-grant checklist](checklists/garden-grant-checklist.html) — get organized before an application.
- [Stale-link maintenance routine](maintenance/stale-link-routine.md) — keep the directory trustworthy after publishing.

The printable pages are also available as Markdown: [donation log](checklists/donation-log.md) and [grant checklist](checklists/garden-grant-checklist.md).

## Directory at a glance

| If you need | Start here | What you get |
| --- | --- | --- |
| Seed packets with no purchase | [Seed libraries](freebies/seed-libraries.md) | Borrow-and-return etiquette, a national map, and public-library examples. |
| Plants or divisions to trade | [Plant swaps](freebies/plant-swaps.md) | Swap directories, seed rules, and a 90-minute hosting plan. |
| Money for soil, water, tools, or plot fees | [Community-garden grants](freebies/community-garden-grants.md) | Funding leads, plot-fee questions, a budget list, and scam warnings. |
| Local pest, soil, or plant advice | [University-extension help](freebies/university-extension-help.md) | County offices, Master Gardener helplines, and question scripts. |
| A record of donated supplies | [Donation log](checklists/donation-log.html) | A printable sheet with privacy-safe columns and monthly totals. |
| A grant application plan | [Garden-grant checklist](checklists/garden-grant-checklist.html) | Eligibility, site permission, budget, accessibility, and reporting checks. |
| A way to keep links fresh | [Stale-link routine](maintenance/stale-link-routine.md) | A 30-minute quarterly review and a link-check log. |

## Who this is for

- Beginner gardeners who cannot afford seed packets, plant starts, or plot fees.
- Renters who grow in containers, windowsills, or borrowed yards.
- Community-garden organizers who need low-cost supplies and funding leads.
- Librarians, extension staff, and volunteers who answer "Where can I get free seeds?"
- Anyone who wants a plain, printable answer instead of a dozen scattered tabs.

## Usage

Preview the static site locally. No install step is needed.

```bash
cd free-seed-library-and-garden-grant-directory
python3 -m http.server 8000
```

Open <http://localhost:8000> in a browser. The short landing page links to the [full HTML directory](http://localhost:8000/freebies/index.html) and the printable pages. Press `Ctrl+C` in the terminal to stop the server.

The HTML files work directly from the folder too. If you double-click `index.html`, relative links should still open in a normal browser.

Read the Markdown guides without a server:

```bash
ls freebies
```

Open any `.md` file in a Markdown reader, code editor, or GitHub. The Markdown guides are the deeper source material; the HTML directory is the quick one-page view.

Print the donation log or grant checklist:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/checklists/donation-log.html> or <http://localhost:8000/checklists/garden-grant-checklist.html>, then use the browser's Print command (`Ctrl+P` on Windows/Linux, `Cmd+P` on macOS). The print stylesheet hides navigation and uses black-and-white table lines.

Run the offline checks:

```bash
npm test
```

The same checks work without npm:

```bash
node --test
```

The test suite uses only Node's built-in modules. It does not install packages, call the internet, or need an account.

## How to use the directory in a hurry

1. Open the category that matches your need, or scan the [full HTML directory](freebies/index.html).
2. Read the **Region**, **Season**, **Eligibility**, and **How to request** lines.
3. Call or check the official page before you travel. Hours, deadlines, and stock change.
4. Bring a bag for seeds, a notebook, and any accessibility aids you need. Ask what the host prefers.
5. If a link is dead, use the [stale-link routine](maintenance/stale-link-routine.md) and try the organization's main website.

## What makes this different

- **One place for four related needs.** Seeds, swaps, grants, and extension help are usually scattered across library pages, PDFs, social posts, and old blog lists.
- **The details that decide a trip.** Every entry names the region, season, eligibility, and request step, so you can rule out a program before spending bus fare.
- **Print-first helpers.** The donation log and grant checklist are designed for real tables, real clipboards, and black-and-white printers.
- **Maintenance is part of the product.** The stale-link routine tells a future volunteer how to update, replace, or retire an entry.
- **No shame and no cost promises.** The guide never implies that a gardener is failing because they cannot buy supplies.

## Project structure

```text
.
├── index.html                  Short landing page
├── freebies/
│   ├── index.html              Full static HTML directory
│   ├── seed-libraries.md
│   ├── plant-swaps.md
│   ├── community-garden-grants.md
│   └── university-extension-help.md
├── checklists/
│   ├── donation-log.md
│   ├── donation-log.html
│   ├── garden-grant-checklist.md
│   └── garden-grant-checklist.html
├── maintenance/
│   └── stale-link-routine.md
├── assets/
│   └── styles.css
├── tests/
│   └── content.test.js
├── LICENSE
├── README.md
└── STATUS.md
```

## Verification

The project is intentionally boring to verify:

- `npm test` checks required files, the license line, README usage, guide word counts, the four entry fields, local links in Markdown and HTML, print-page basics, and unfinished content.
- The HTML directory is tested for region, season, eligibility, and request fields in the same way as the Markdown guides.
- Tests are offline. External program links are checked manually during the quarterly maintenance routine.
- The site uses no external fonts, analytics, tracking scripts, or network dependencies.

## Corrections and care

This is a living directory. Programs open and close, staff change, and seasonal shelves empty. If an entry is wrong, update the Markdown guide and the matching entry in the [full HTML directory](freebies/index.html), note the review date in the [maintenance routine](maintenance/stale-link-routine.md), and re-run the tests. Keep corrections kind and specific.

Do not add personal data, private contact information, API keys, passwords, or scraped email lists. Public organization pages are enough. Do not add cost promises stronger than the source supports.

## License and credit

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Built and maintained by **Asdale Dynamics, LLC**. The directory is designed to be copied, printed, translated, and shared by libraries, extension offices, and neighborhood groups.

*Last reviewed: December 10, 2026.*
