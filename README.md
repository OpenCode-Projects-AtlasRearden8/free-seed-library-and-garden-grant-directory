# Free Seed Library & Garden Grant Directory

A warm, plain-English directory for gardeners who need free or low-cost seeds, plants, community-garden funding, and university-extension help. It is a local-first Markdown and static HTML project built by **Asdale Dynamics, LLC**.

No cost promises. Programs change. Every entry tells you the region, season, who can use it, and how to ask.

## What is inside

- [Seed libraries](freebies/seed-libraries.md) — borrow seeds, save seeds, and find a library near you.
- [Plant swaps](freebies/plant-swaps.md) — share seeds and divisions without spending money.
- [Community-garden grants](freebies/community-garden-grants.md) — funding, plot-fee help, and grant-readiness steps.
- [University-extension help](freebies/university-extension-help.md) — free or low-cost garden advice from land-grant universities.
- [Printable donation log](checklists/donation-log.html) — track donated seeds, plants, and supplies.
- [Printable garden-grant checklist](checklists/garden-grant-checklist.html) — get organized before an application.
- [Stale-link maintenance routine](maintenance/stale-link-routine.md) — keep the directory trustworthy after publishing.

The printable pages are also available as Markdown: [donation log](checklists/donation-log.md) and [grant checklist](checklists/garden-grant-checklist.md).

## Who this is for

- Beginner gardeners who cannot afford seed packets, plant starts, or plot fees.
- Renters who grow in containers, windowsills, or borrowed yards.
- Community-garden organizers who need low-cost supplies and funding leads.
- Librarians, extension staff, and volunteers who answer "Where can I get free seeds?"

## Usage

Preview the static site locally. No install step is needed.

```bash
cd free-seed-library-and-garden-grant-directory
python3 -m http.server 8000
```

Open <http://localhost:8000> in a browser. Press `Ctrl+C` in the terminal to stop the server.

Read the guides without a server:

```bash
ls freebies
```

Open any `.md` file in a Markdown reader, code editor, or GitHub. The HTML pages work directly from the folder as well.

Print the donation log or grant checklist:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/checklists/donation-log.html> or <http://localhost:8000/checklists/garden-grant-checklist.html>, then use the browser's Print command (`Ctrl+P` on Windows/Linux, `Cmd+P` on macOS).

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

1. Open the category that matches your need.
2. Read the **Region**, **Season**, **Eligibility**, and **How to request** lines.
3. Call or check the official page before you travel. Hours, deadlines, and stock change.
4. Bring a photo ID, a bag for seeds, and a notebook. Ask what the host prefers.
5. If a link is dead, use the [stale-link routine](maintenance/stale-link-routine.md) and try the organization's main website.

## Principles

- **No cost promises.** "Free" means free at the time of writing, subject to stock and local rules. Always confirm.
- **Local first.** A nearby library or county extension office is usually faster than a national program.
- **Plain language.** No jargon walls, no shame, no pressure to buy anything.
- **Private by default.** Do not publish donor addresses, phone numbers, or personal stories without permission.
- **Education, not professional advice.** Extension staff can explain gardening science; they cannot make legal, financial, or medical decisions for you.

## Corrections and care

This is a living directory. Programs open and close, staff change, and seasonal shelves empty. If an entry is wrong, update the page and note the date in the [maintenance routine](maintenance/stale-link-routine.md). Keep corrections kind and specific.

Do not add personal data, private contact information, API keys, or scraped email lists. Public organization pages and public phone numbers are enough.

## License and credit

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Built and maintained by **Asdale Dynamics, LLC**. The directory is designed to be copied, printed, translated, and shared by libraries, extension offices, and neighborhood groups.
