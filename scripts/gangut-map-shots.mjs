// Reproducible screenshots of the Gangut museum map for review (not published).
// Usage: node scripts/gangut-map-shots.mjs [http://127.0.0.1:4173/]
import { createRequire } from 'node:module';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const CANDIDATES = [
  'playwright-core',
  'C:/Users/Brevnocar/Desktop/Proekt3/petr-website/node_modules/playwright-core',
  'C:/Users/Brevnocar/Desktop/Proekt2/great-northern-war/node_modules/playwright-core',
];
let chromium;
for (const id of CANDIDATES) {
  try {
    ({ chromium } = require(id));
    break;
  } catch {
    /* try next */
  }
}
if (!chromium) {
  console.error('playwright-core not found');
  process.exit(2);
}
const executablePath = [
  process.env.CHROME_PATH,
  'C:/Users/Brevnocar/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe',
  'C:/Users/Brevnocar/AppData/Local/ms-playwright/chromium-1255/chrome-win/chrome.exe',
].filter(Boolean).find((p) => existsSync(p));
if (!executablePath) {
  console.error('Chromium executable not found. Set CHROME_PATH.');
  process.exit(2);
}

const BASE_URL = process.argv[2] || 'http://127.0.0.1:4173/';
const OUT = resolve(process.cwd(), '_screenshots', 'gangut-museum');
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath, headless: true });

async function openPage(width, height, mobile = false) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
  });
  await page.evaluate(() => {
    focusedScroll();
    function focusedScroll() {
      const el = document.getElementById('gangut-plan');
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 24);
    }
  });
  await page.waitForTimeout(700);
  return { ctx, page, errors };
}

// Desktop: full map card for each of the four stages.
{
  const { ctx, page, errors } = await openPage(1600, 1100);
  const card = page.locator('#gangut-map-card');
  const stages = ['Замысел', 'Прорыв', 'Атака', 'Итог'];
  for (let i = 0; i < stages.length; i++) {
    await page.locator('#gangut-plan [role="tab"]', { hasText: stages[i] }).click();
    await page.waitForTimeout(700);
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await card.screenshot({ path: resolve(OUT, `desktop-stage-0${i + 1}-${['zamysel', 'proryv', 'ataka', 'itog'][i]}.png`) });
  }
  // Ship detail crops in the legend (real engraving fragments).
  await page.locator('#gangut-plan [role="tab"]', { hasText: 'Атака' }).click();
  await page.waitForTimeout(500);
  const detailButtons = page.locator('#gangut-plan aside button[aria-haspopup="dialog"]');
  await detailButtons.nth(0).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: resolve(OUT, 'desktop-detail-galleys-modal.png') });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  await detailButtons.nth(1).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: resolve(OUT, 'desktop-detail-swedish-modal.png') });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // Historical archive plates.
  const plates = page.locator('#gangut-plan button[aria-label^="Открыть исторический материал"]');
  for (let i = 0; i < 3; i++) {
    await plates.nth(i).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: resolve(OUT, `desktop-archive-0${i + 1}.png`) });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
  }
  // 1920x1080 comparison shot of the same screen region.
  await ctx.close();
  if (errors.length) console.log('desktop console errors:', errors);
}

{
  const { ctx, page, errors } = await openPage(1920, 1080);
  await page.locator('#gangut-plan [role="tab"]', { hasText: 'Атака' }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: resolve(OUT, 'desktop-1920-stage-03-ataka.png') });
  await page.screenshot({ path: resolve(OUT, 'desktop-1920-full.png'), fullPage: false });
  await ctx.close();
  if (errors.length) console.log('1920 console errors:', errors);
}

// Mobile: the map sheet scrolls horizontally inside the card; capture the top,
// the stage explanation and the archive strip.
{
  const { ctx, page, errors } = await openPage(390, 844, true);
  await page.screenshot({ path: resolve(OUT, 'mobile-390-top.png') });
  const card = page.locator('#gangut-map-card');
  const box = await card.boundingBox();
  if (box) {
    await page.evaluate((y) => window.scrollTo(0, y), (await page.evaluate(() => window.scrollY)) + 380);
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, 'mobile-390-map.png') });
    await page.evaluate(() => {
      const el = document.querySelector('#gangut-plan aside');
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 16);
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, 'mobile-390-aside.png') });
    await page.locator('#gangut-plan [role="tab"]', { hasText: 'Итог' }).click();
    await page.waitForTimeout(500);
    await page.evaluate(() => {
      const el = document.querySelector('#gangut-plan aside');
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 16);
    });
    await page.waitForTimeout(300);
    await page.screenshot({ path: resolve(OUT, 'mobile-390-aside-itog.png') });
    await page.evaluate(() => {
      const buttons = document.querySelectorAll('#gangut-plan button[aria-label^="Открыть исторический материал"]');
      const el = buttons[0];
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 16);
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, 'mobile-390-archive.png') });
    await page.locator('#gangut-plan button[aria-label^="Открыть исторический материал"]').first().click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: resolve(OUT, 'mobile-390-modal.png') });
    await page.keyboard.press('Escape');
  }
  await ctx.close();
  if (errors.length) console.log('mobile console errors:', errors);
}

await browser.close();
console.log('Saved screenshots ->', OUT);
