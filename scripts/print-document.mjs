#!/usr/bin/env node
// Prints a document of the demo content from its source: design/documents/<slug>.html to design/documents/<slug>.pdf,
// in Playwright's Chromium, A4 as the source's sheets say, and its first page as its cover, the picture an editor's
// upload makes of it, to design/images/cover-<slug>.png, twice the sheet's CSS pixels wide. design/documents/<slug>.json
// gives the document's title, its page count and its cover, which scripts/demo-content.mjs carries into the document
// library; the script stops where the page count it printed differs from that. Run it when the source changes; the
// PDF and the cover are kept in the repository, so that the demo content does not change with Chromium.
//
//   node scripts/print-document.mjs <slug>

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { ROOT } from './lib/intake.mjs';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('print-document: name a document by its slug, a file design/documents/<slug>.html');
  process.exit(1);
}
const folder = join(ROOT, 'design/documents');
const facts = JSON.parse(readFileSync(join(folder, `${slug}.json`), 'utf8'));

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 794, height: 1123 } });
  await page.goto(pathToFileURL(join(folder, `${slug}.html`)).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'print' });
  const sheets = await page.locator('.sheet').count();
  if (sheets !== facts.pages) throw new Error(`design/documents/${slug}.html has ${sheets} sheets, and its facts say ${facts.pages} pages`);
  writeFileSync(join(folder, `${slug}.pdf`), await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true }));
  await page.locator('.sheet').first().screenshot({ path: join(ROOT, 'design/images', `cover-${slug}.png`) });
  console.log(`print-document: design/documents/${slug}.pdf, ${sheets} pages, and design/images/cover-${slug}.png`);
} finally {
  await browser.close();
}
