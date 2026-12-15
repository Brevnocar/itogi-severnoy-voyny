// Layout and asset check in a real browser (Playwright Core + local Chromium).
// Usage:
//   node scripts/browser-check.mjs             (uses http://127.0.0.1:4173/)
//   set BASE_URL=https://... && node scripts/browser-check.mjs
//   node scripts/browser-check.mjs --shots      (also writes screenshots)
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
  console.error('playwright-core not found. Install it or adjust CANDIDATES.');
  process.exit(2);
}

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const SHOTS = process.argv.includes('--shots');
const EXE_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Users/Brevnocar/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe',
  'C:/Users/Brevnocar/AppData/Local/ms-playwright/chromium-1255/chrome-win/chrome.exe',
].filter(Boolean);
const executablePath = EXE_CANDIDATES.find((p) => existsSync(p));
if (!executablePath) {
  console.error('Chromium executable not found. Set CHROME_PATH.');
  process.exit(2);
}
const shotDir = resolve(process.cwd(), '_screenshots');
if (SHOTS) mkdirSync(shotDir, { recursive: true });

const VIEWPORTS = [
  { w: 2560, h: 1440, tag: '2560x1440' },
  { w: 1920, h: 1080, tag: '1920x1080' },
  { w: 1440, h: 900, tag: '1440x900' },
  { w: 1366, h: 768, tag: '1366x768' },
  { w: 1024, h: 768, tag: '1024x768' },
  { w: 768, h: 1024, tag: '768x1024' },
  { w: 390, h: 844, tag: '390x844' },
  { w: 375, h: 812, tag: '375x812' },
  { w: 360, h: 800, tag: '360x800' },
];

const REQUIRED_TEXT = [
  'ИТОГИ',
  'От морских побед Петра I до Ништадтского мира 1721 года',
  'Гангутское сражение',
  'Гренгамское сражение',
  'Соотношение сил',
  'Ништадтский мир',
  'Общие итоги Северной войны',
  'Галерея исторических',
  'Проверь',
  'Источники и',
  '© 2026 · Итоги Северной войны · Учебный проект · 8В · Иван Демидов',
];

const browser = await chromium.launch({ executablePath, headless: true });
let failures = 0;

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => {
    if (!r.url().startsWith('data:')) errors.push(`requestfailed: ${r.url()} (${r.failure()?.errorText})`);
  });

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
  });
  await page.waitForTimeout(900);

  // Scroll through the page: lazy images and whileInView reveals must load.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = Math.max(360, Math.round(vp.h * 0.72));
  for (let y = 0; y < total; y += step) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(90);
  }
  await page.waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(900);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(450);

  const report = await page.evaluate((required) => {
    const issues = [];
    const doc = document.documentElement;
    const scrollWidth = doc.scrollWidth;
    const innerWidth = window.innerWidth;
    if (scrollWidth > innerWidth + 1) issues.push(`horizontal scroll: scrollWidth ${scrollWidth} > ${innerWidth}`);

    // Images: hidden responsive duplicates (display:none) are not expected to load.
    const imgs = [...document.querySelectorAll('img')];
    const visibleImgs = imgs.filter((img) => img.getClientRects().length > 0 && img.clientWidth > 0);
    const broken = visibleImgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.currentSrc || img.src);
    if (broken.length) issues.push(`broken images: ${broken.slice(0, 6).join(', ')}`);

    // Internal anchors
    const anchors = [...document.querySelectorAll('a[href^="#"]')];
    const deadAnchors = anchors
      .map((a) => a.getAttribute('href') || '')
      .filter((h) => h.length > 1 && !document.getElementById(decodeURIComponent(h.slice(1))));
    if (deadAnchors.length) issues.push(`dead anchors: ${[...new Set(deadAnchors)].join(', ')}`);

    // Elements visibly sticking out of the viewport (not inside scroll/clip containers)
    const isAllowed = (el) => {
      let p = el.parentElement;
      while (p && p !== document.body) {
        const s = getComputedStyle(p);
        if (/(auto|scroll)/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 1) return true;
        if (s.overflowX === 'hidden' || s.overflowX === 'clip') return true;
        p = p.parentElement;
      }
      return false;
    };
    const offenders = [];
    for (const el of document.querySelectorAll('main *, header *, footer *')) {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (r.right > innerWidth + 1.5 || r.left < -1.5) {
        if (isAllowed(el)) continue;
        const cls = typeof el.className === 'string' ? el.className.slice(0, 40) : '';
        offenders.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${cls.replace(/\s+/g, '.')} [${Math.round(r.left)}..${Math.round(r.right)}]`);
      }
    }
    if (offenders.length) issues.push(`off-screen elements: ${offenders.slice(0, 5).join(' | ')}`);

    // Text presence
    const text = document.body.innerText.replace(/\s+/g, ' ');
    const missing = required.filter((t) => !text.includes(t.replace(/\s+/g, ' ')));
    if (missing.length) issues.push(`missing text: ${missing.join(' | ')}`);

    return {
      issues,
      height: doc.scrollHeight,
      images: visibleImgs.length,
      loadedImages: visibleImgs.length - broken.length,
      anchors: anchors.length,
      h1: document.querySelectorAll('h1').length,
    };
  }, REQUIRED_TEXT);

  if (errors.length) report.issues.push(...errors);
  const status = report.issues.length ? 'FAIL' : 'OK';
  if (report.issues.length) failures += 1;
  console.log(
    `${status.padEnd(4)} ${vp.tag.padEnd(9)} height=${String(report.height).padEnd(6)} images=${report.loadedImages}/${report.images} anchors=${report.anchors} h1=${report.h1}`,
  );
  for (const issue of report.issues) console.log('      ! ' + issue);

  if (SHOTS) {
    const dir = resolve(shotDir, vp.tag);
    mkdirSync(dir, { recursive: true });
    await page.screenshot({ path: resolve(dir, '01-home.png') });
    for (const id of ['prologue', 'gangut', 'gangut-plan', 'grengam', 'grengam-plan', 'balance-epochs', 'balance-table', 'war-timeline', 'nystad', 'nystad-map', 'results', 'gallery', 'quiz', 'sources']) {
      await page.evaluate((sid) => {
        const node = document.getElementById(sid);
        if (node) window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY - 80);
      }, id);
      await page.waitForTimeout(220);
      await page.screenshot({ path: resolve(dir, `${id}.png`) });
    }
  }
  await ctx.close();
}

await browser.close();
console.log(failures ? `\n${failures} viewport(s) failed.` : '\nAll viewports passed.');
process.exit(failures ? 1 : 0);
