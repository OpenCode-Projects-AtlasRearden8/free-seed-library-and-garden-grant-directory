# Stale-Link Maintenance Routine

A freebie directory is only useful if it is current. This routine keeps the guide honest without turning it into a second job. Set aside 30 minutes once a quarter, plus a short check before each growing season.

The goal is not a perfect link checker. The goal is to catch the failures that waste a gardener's bus fare: a closed branch, a dead application page, a program that now charges a fee, or a seed swap that moved.

## Quarterly 30-minute routine

1. **Run the offline checks.** From the project folder, run `npm test` or `node --test`. This verifies local links, required files, word counts, and the license line.
2. **Open the four category pages and the full HTML directory.** Read each entry's Region, Season, Eligibility, and How to request lines. You are checking for truth, not just HTTP status.
3. **Click every external link.** If a page loads, scan the first screen for a closure notice, a new deadline, or a changed fee. A 403 or a bot block is not always a dead link; open it in a normal browser before deleting it.
4. **Check the seasonal claims.** If a page says "spring," confirm that the program still runs in spring. If it says "free," confirm that the word still appears on the official page.
5. **Update the date.** Add the review date to the log below.
6. **Fix or flag.** Update the entry, replace the link, or mark the entry as retired. Do not leave a dead link with a vague apology.
7. **Re-run the tests.** Commit only after the checks pass.

## Seasonal refresh

| Time | Extra checks |
| --- | --- |
| January | Seed-swap dates, National Seed Swap Day, spring grant cycles, seed-library restocks. |
| April | Plant sales, library seed cabinets, extension plant clinics, summer grant deadlines. |
| July | Fall planting programs, water restrictions, heat-related schedule changes. |
| October | Fall seed saving, winter closures, grant reporting deadlines, next-year planning. |

## Triage: update, replace, or retire

**Update** when the organization still exists but the page moved, the deadline changed, or the eligibility text is clearer now. Keep the same entry and change the facts.

**Replace** when the program ended but a similar program took its place. Say what changed so a reader is not confused.

**Retire** when the program is closed with no replacement, the site is unsafe, or the organization no longer serves the public. Remove the link from the directory, add a short note in the log, and check whether another page linked to it.

Do not keep a dead link because it was useful last year. A retired entry with an explanation is kinder than a broken promise.

## Link-check log

Copy this table into the bottom of this file or keep it in a private maintenance note. Do not include personal data.

| Date | Page | Link or program | Result | Action |
| --- | --- | --- | --- | --- |
| 2026-12-10 | seed-libraries.md | Chicago Public Library seed libraries | Live; 2026 branch list | No change |
| 2026-12-10 | seed-libraries.md | Seed Library Network map | Live | No change |
| 2026-12-10 | plant-swaps.md | National Seed Swap Day | Live; January 30, 2027 | Keep date, verify in January |
| 2026-12-10 | community-garden-grants.md | SeedMoney | Live; fall challenge | Check next application window |
| 2026-12-10 | university-extension-help.md | Ask Extension | Live; platform transition notice | Recheck in spring |
| 2026-12-10 | freebies/index.html | Full HTML directory | Live; 27 entries | Keep in sync with Markdown |
|  |  |  |  |  |

## What "stale" looks like

- A 404, a parked domain, or a page that redirects to an unrelated product.
- A page that loads but says "program suspended" or "applications closed" with no future date.
- A fee that changed from free to paid.
- A deadline that passed and was not updated.
- A phone number, address, or branch list that no longer matches the organization's main site.
- A program that now serves a different region or age group.
- A page that requires a login just to read basic eligibility.
- A site that feels unsafe, pushes downloads, or asks for sensitive data before explaining the program.

A 403 error, a cookie wall, or a JavaScript-only page is not automatically stale. Try a normal browser, search the organization's name, or use the site's own search. If you still cannot verify the content, mark the entry "verify before travel" and check again next quarter.

## Keeping the directory offline-friendly

The project is Markdown plus static HTML. Keep it that way:

- Do not add a build step that requires a network install.
- Do not add tracking scripts, analytics, or third-party fonts.
- Use relative links for local pages.
- Keep print pages readable in black and white.
- Test with JavaScript disabled. The content should still be readable.
- Do not embed images that require a remote server. If you add a logo, store it locally.

## Keep Markdown and HTML in sync

The Markdown guides are the deep source material. `freebies/index.html` is the quick one-page directory. When a fact changes:

1. Update the Markdown guide first.
2. Update the same entry in `freebies/index.html`: Region, Season, Eligibility, and How to request.
3. Update the review date on the guide and the README.
4. Run `npm test` to catch broken local links and missing fields.
5. Commit both formats together.

If the two formats disagree, the Markdown guide is the tie-breaker, but fix both before committing. A one-page directory that quietly contradicts the detailed guide is worse than no directory.

## Accessibility and plain language

- Use headings in order.
- Write link text that describes the destination, not "click here."
- Add alt text to any image you add.
- Keep sentences short.
- Explain acronyms on first use: "Cooperative Extension System (CES)."
- Check color contrast if you change the stylesheet.
- Print a page and read it on paper. If the type is too small, fix it.

## Privacy and safety

- Do not add a person's home address, personal email, or phone number.
- Use an organization's public contact page instead of a staff member's direct line.
- Do not publish donor lists from the donation log.
- Do not add photos of identifiable people without written permission.
- Do not add API keys, passwords, or private tokens.
- If a program requires sensitive information, link to the official application and let the reader decide.

## No cost promises

When you update an entry, keep the wording honest:

- "Free at the time of writing; confirm."
- "Low-cost; ask about fees."
- "May require a library card."
- "Seasonal; stock varies."
- "Applications open in [season]; check the current cycle."

Do not write "always free," "guaranteed," or "everyone qualifies." Those phrases age badly and can hurt the people who rely on the guide.

## Definition of done

- [ ] Offline tests pass.
- [ ] Every local link opens.
- [ ] Every external link has been checked this quarter.
- [ ] Region, season, eligibility, and how-to-request lines are present and accurate.
- [ ] The full HTML directory matches the Markdown guides.
- [ ] No cost promise is stronger than the source supports.
- [ ] No personal data or secret is in the file.
- [ ] The review date is updated.
- [ ] The change is committed with a plain message.

## Commit message examples

- `Update Chicago seed library branch list`
- `Refresh spring grant deadlines`
- `Retire closed plant swap and add replacement`
- `Fix local links in extension guide`

Keep commit messages plain and specific. Do not add co-author trailers. Do not push or publish unless the owner asks.

## When to ask for help

Ask a librarian, extension staff member, or nonprofit volunteer to review an entry if you are unsure. A five-minute phone call is better than a confident mistake. If a program has closed, a kind note to the organization can confirm the facts and point you to a replacement.

For the directory itself, start at the [README](../README.md). For printable records, use the [donation log](../checklists/donation-log.md) and the [grant checklist](../checklists/garden-grant-checklist.md).
