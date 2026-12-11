const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function count(text, needle) {
  return text.split(needle).length - 1;
}

function localLinkTarget(sourceFile, href) {
  if (/^(https?:|mailto:|tel:|#|data:)/i.test(href)) {
    return null;
  }
  const withoutFragment = href.split("#")[0].split("?")[0];
  if (!withoutFragment) {
    return null;
  }
  const base = path.dirname(path.join(root, sourceFile));
  const candidate = withoutFragment.startsWith("/")
    ? path.join(root, withoutFragment.slice(1))
    : path.resolve(base, withoutFragment);
  return candidate;
}

function assertLocalLinks(sourceFile) {
  const text = read(sourceFile);
  const markdownLink = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = markdownLink.exec(text)) !== null) {
    const target = localLinkTarget(sourceFile, match[1]);
    if (target) {
      assert.ok(fs.existsSync(target), `${sourceFile}: missing local link ${match[1]}`);
    }
  }
}

function assertHtmlLinks(sourceFile) {
  const text = read(sourceFile);
  const hrefPattern = /(?:href|src)="([^"]+)"/g;
  let match;
  while ((match = hrefPattern.exec(text)) !== null) {
    const target = localLinkTarget(sourceFile, match[1]);
    if (target) {
      assert.ok(fs.existsSync(target), `${sourceFile}: missing local link ${match[1]}`);
    }
  }
}

test("required project files exist", () => {
  const required = [
    "idea.md",
    "README.md",
    "LICENSE",
    "STATUS.md",
    "package.json",
    "index.html",
    "assets/styles.css",
    "freebies/index.html",
    "freebies/seed-libraries.md",
    "freebies/plant-swaps.md",
    "freebies/community-garden-grants.md",
    "freebies/university-extension-help.md",
    "checklists/donation-log.md",
    "checklists/donation-log.html",
    "checklists/garden-grant-checklist.md",
    "checklists/garden-grant-checklist.html",
    "maintenance/stale-link-routine.md"
  ];
  for (const file of required) {
    assert.ok(exists(file), `missing ${file}`);
  }
});

test("idea.md contains the required decision lines", () => {
  const idea = read("idea.md");
  const labels = ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"];
  let previousIndex = -1;
  for (const label of labels) {
    const index = idea.indexOf(label);
    assert.ok(index > previousIndex, `missing or out-of-order label ${label}`);
    previousIndex = index;
  }
  assert.match(idea, /Problem: .{80,}/);
  assert.match(idea, /Indianapolis/);
  assert.match(idea, /VERDICT: BUILD/);
  assert.doesNotMatch(idea, /VERDICT: REJECT/);
});

test("LICENSE uses the exact copyright line", () => {
  const license = read("LICENSE");
  const line = "Copyright (c) 2026 Asdale Dynamics, LLC";
  assert.equal(count(license, line), 1);
  assert.match(license, /MIT License/);
  assert.match(license, /Permission is hereby granted/);
});

test("README has usage commands and the required credit", () => {
  const readme = read("README.md");
  assert.match(readme, /## Usage/);
  assert.match(readme, /npm test/);
  assert.match(readme, /node --test/);
  assert.match(readme, /python3 -m http\.server 8000/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /MIT License/);
});

test("guide content is substantial enough to be useful", () => {
  const guides = [
    "freebies/seed-libraries.md",
    "freebies/plant-swaps.md",
    "freebies/community-garden-grants.md",
    "freebies/university-extension-help.md"
  ];
  const counts = guides.map((file) => wordCount(read(file)));
  const total = counts.reduce((sum, value) => sum + value, 0);
  const longEnough = counts.filter((value) => value >= 700).length;
  assert.ok(total >= 3000, `guide word count was ${total}`);
  assert.ok(longEnough >= 3, `${longEnough} guides had at least 700 words`);
});

test("every category page has region, season, eligibility, and request fields", () => {
  const guides = [
    "freebies/seed-libraries.md",
    "freebies/plant-swaps.md",
    "freebies/community-garden-grants.md",
    "freebies/university-extension-help.md"
  ];
  for (const file of guides) {
    const text = read(file);
    for (const label of ["**Region:**", "**Season:**", "**Eligibility:**", "**How to request:**"]) {
      assert.ok(count(text, label) >= 4, `${file}: expected at least 4 ${label} entries`);
    }
  }
});

test("Markdown internal links resolve", () => {
  const markdownFiles = [
    "README.md",
    "freebies/seed-libraries.md",
    "freebies/plant-swaps.md",
    "freebies/community-garden-grants.md",
    "freebies/university-extension-help.md",
    "checklists/donation-log.md",
    "checklists/garden-grant-checklist.md",
    "maintenance/stale-link-routine.md"
  ];
  for (const file of markdownFiles) {
    assertLocalLinks(file);
  }
});

test("HTML internal links and assets resolve", () => {
  const htmlFiles = [
    "index.html",
    "freebies/index.html",
    "checklists/donation-log.html",
    "checklists/garden-grant-checklist.html"
  ];
  for (const file of htmlFiles) {
    assertHtmlLinks(file);
  }
});

test("HTML pages are self-contained and print-ready", () => {
  const pages = [
    "index.html",
    "freebies/index.html",
    "checklists/donation-log.html",
    "checklists/garden-grant-checklist.html"
  ];
  for (const file of pages) {
    const html = read(file);
    assert.match(html, /<link rel="stylesheet" href="[^"]*assets\/styles\.css">/);
    assert.doesNotMatch(html, /<script\b/i);
  }
  const printCss = read("assets/styles.css");
  assert.match(printCss, /@media print/);
  assert.match(read("checklists/donation-log.html"), /Print this sheet/);
  assert.match(read("checklists/garden-grant-checklist.html"), /Print this checklist/);
});

test("printable pages contain the needed fields", () => {
  const donation = read("checklists/donation-log.html");
  assert.match(donation, /Donation Log/);
  assert.match(donation, /Received from/);
  assert.match(donation, /Monthly totals/);
  assert.match(donation, /Thank-you note/);

  const checklist = read("checklists/garden-grant-checklist.html");
  assert.match(checklist, /Garden-Grant Checklist/);
  assert.match(checklist, /Confirm the basics/);
  assert.match(checklist, /Make a real budget/);
  assert.match(checklist, /Red flags to stop and check/);
  assert.ok(count(checklist, 'class="box"') >= 40);
});

test("full HTML directory carries all four fields and links to the guides", () => {
  const directory = read("freebies/index.html");
  const entries = directory.match(/<article class="entry">[\s\S]*?<\/article>/g) || [];
  assert.ok(entries.length >= 20, `expected at least 20 HTML entries, found ${entries.length}`);
  for (const [index, entry] of entries.entries()) {
    for (const label of ["Region", "Season", "Eligibility", "How to request"]) {
      assert.ok(entry.includes(`<dt>${label}</dt>`), `HTML entry ${index + 1} missing ${label}`);
    }
  }
  const guides = [
    "seed-libraries.md",
    "plant-swaps.md",
    "community-garden-grants.md",
    "university-extension-help.md"
  ];
  for (const guide of guides) {
    assert.match(directory, new RegExp(guide.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("README points to the full HTML directory and the field labels", () => {
  const readme = read("README.md");
  assert.match(readme, /## Directory at a glance/);
  assert.match(readme, /freebies\/index\.html/);
  assert.match(readme, /Region/);
  assert.match(readme, /Season/);
  assert.match(readme, /Eligibility/);
  assert.match(readme, /How to request/);
});

test("guide pages carry a review date", () => {
  const guides = [
    "freebies/seed-libraries.md",
    "freebies/plant-swaps.md",
    "freebies/community-garden-grants.md",
    "freebies/university-extension-help.md"
  ];
  for (const file of guides) {
    assert.match(read(file), /Last reviewed: December 10, 2026/);
  }
  assert.match(read("index.html"), /Last reviewed: December 10, 2026/);
  assert.match(read("freebies/index.html"), /Last reviewed: December 10, 2026/);
});

test("maintenance routine names the schedule and review log", () => {
  const routine = read("maintenance/stale-link-routine.md");
  assert.match(routine, /Quarterly 30-minute routine/);
  assert.match(routine, /Link-check log/);
  assert.match(routine, /Triage: update, replace, or retire/);
  assert.match(routine, /Keep Markdown and HTML in sync/);
  assert.match(routine, /Definition of done/);
  assert.match(routine, /npm test/);
});

test("STATUS.md reports what was built, how to run, verification, and gaps", () => {
  const status = read("STATUS.md");
  assert.match(status, /## What was built/);
  assert.match(status, /## How to run it/);
  assert.match(status, /## Verification results/);
  assert.match(status, /## Known gaps/);
  assert.match(status, /npm test/);
});

test("no unfinished markers or obvious sensitive data", () => {
  const files = [
    "idea.md",
    "README.md",
    "LICENSE",
    "STATUS.md",
    "package.json",
    "index.html",
    "assets/styles.css",
    "freebies/index.html",
    "freebies/seed-libraries.md",
    "freebies/plant-swaps.md",
    "freebies/community-garden-grants.md",
    "freebies/university-extension-help.md",
    "checklists/donation-log.md",
    "checklists/donation-log.html",
    "checklists/garden-grant-checklist.md",
    "checklists/garden-grant-checklist.html",
    "maintenance/stale-link-routine.md"
  ];
  const banned = [
    "TO" + "DO",
    "T" + "BD",
    "lorem" + " ipsum",
    "place" + "holder",
    "coming" + " soon",
    "insert" + " here",
    "FIX" + "ME",
    "example" + ".com",
    "change" + "me",
    "your-api" + "-key"
  ];
  for (const file of files) {
    const text = read(file);
    for (const marker of banned) {
      assert.doesNotMatch(text, new RegExp(marker, "i"), `${file}: found ${marker}`);
    }
  }
});

test("no workflow files or remote publishing hooks are present", () => {
  assert.equal(exists(".github/workflows"), false);
  assert.equal(exists(".github"), false);
});

test("index.html links to every core guide and printable sheet", () => {
  const index = read("index.html");
  const targets = [
    "freebies/index.html",
    "freebies/seed-libraries.md",
    "freebies/plant-swaps.md",
    "freebies/community-garden-grants.md",
    "freebies/university-extension-help.md",
    "checklists/donation-log.html",
    "checklists/garden-grant-checklist.html",
    "maintenance/stale-link-routine.md"
  ];
  for (const target of targets) {
    assert.match(index, new RegExp(target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});
