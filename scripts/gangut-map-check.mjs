// Playwright checks for the museum-style Gangut map (4 stages, real museum
// assets, localized context, modal lightbox, mobile scroll, console/images).
// Usage: node scripts/gangut-map-check.mjs [BASE_URL]
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';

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

const BASE_URL = process.argv[2] || process.env.BASE_URL || 'http://127.0.0.1:4173/';
let passed = 0;
const failures = [];
function check(name, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log('  OK   ' + name);
  } else {
    failures.push(`${name}${detail ? ' — ' + detail : ''}`);
    console.log('  FAIL ' + name + (detail ? ' — ' + detail : ''));
  }
}

const STAGES = [
  {
    index: 0,
    tab: 'Замысел',
    heading: 'Замысел',
    textPart: 'Русский гребной флот стоит у Тверминне',
    svgPart: 'ПЕРЕВОЛОКА',
  },
  {
    index: 1,
    tab: 'Прорыв',
    heading: 'Прорыв',
    textPart: 'Наступает безветрие',
    svgPart: 'ПОТЕРЯННАЯ СКАМПАВЕЯ',
  },
  {
    index: 2,
    tab: 'Атака',
    heading: 'Атака',
    textPart: 'Главные силы Апраксина прорываются',
    svgPart: '27 ИЮЛЯ',
  },
  {
    index: 3,
    tab: 'Итог',
    heading: 'Итог',
    textPart: 'Весь отряд Эреншёльда',
    svgPart: 'ЗАХВАЧЕН',
  },
];

const browser = await chromium.launch({ executablePath, headless: true });

// --- Desktop ---------------------------------------------------------------
{
  console.log('\nDESKTOP 1600×1100');
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1100 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    const el = document.getElementById('gangut-plan');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 24);
  });
  await page.waitForTimeout(500);

  const map = page.locator('#gangut-plan');
  check('карта Гангута присутствует на странице', (await map.count()) === 1);
  check(
    'историческая карта Сытина и гравюра Бакуа встроены как архивные материалы',
    (await map.locator('button[aria-label^="Открыть исторический материал"]').count()) === 3,
  );
  check(
    'фрагменты гравюры для легенды кликабельны',
    (await map.locator('aside button[aria-haspopup="dialog"]').count()) === 2,
  );

  for (const stage of STAGES) {
    await map.locator('[role="tab"]', { hasText: stage.tab }).click();
    await page.waitForTimeout(700);
    const aside = await map.locator('aside').innerText();
    const activeOpacity = await page.evaluate((idx) => {
      const group = document.querySelector(`#gangut-plan svg [data-stage="${idx}"]`);
      return group ? getComputedStyle(group).opacity : null;
    }, stage.index);
    const otherOpacity = await page.evaluate((idx) => {
      const group = document.querySelector(`#gangut-plan svg [data-stage="${(idx + 1) % 4}"]`);
      return group ? getComputedStyle(group).opacity : null;
    }, stage.index);
    const stageText = await page.evaluate((idx) => {
      const group = document.querySelector(`#gangut-plan svg [data-stage="${idx}"]`);
      return group ? group.textContent || '' : '';
    }, stage.index);
    check(`этап ${stage.index + 1} «${stage.tab}»: пояснение в панели`, aside.includes(stage.textPart));
    check(`этап ${stage.index + 1}: заголовок «${stage.heading}»`, aside.includes(stage.heading));
    check(`этап ${stage.index + 1}: слой SVG видим (opacity ${activeOpacity})`, activeOpacity === '1');
    check(`этап ${stage.index + 1}: соседний слой скрыт (opacity ${otherOpacity})`, otherOpacity === '0');
    check(`этап ${stage.index + 1}: подписи/маршруты слоя присутствуют`, stageText.includes(stage.svgPart), stage.svgPart);
    check(
      `этап ${stage.index + 1}: активная вкладка выбрана`,
      (await map.locator('[role="tab"][aria-selected="true"]').innerText()).includes(stage.tab),
    );
  }

  const imageState = await page.evaluate(() => {
    const scope = document.getElementById('gangut-plan');
    if (!scope) return { ok: false, broken: [], external: [] };
    const imgs = [...scope.querySelectorAll('img')];
    const broken = imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src);
    const external = imgs
      .map((img) => img.currentSrc || img.src)
      .filter((src) => src && !src.startsWith(location.origin) && !src.startsWith('data:'));
    return { ok: true, count: imgs.length, broken, external };
  });
  check('все изображения карты загружены', imageState.ok && imageState.broken.length === 0, imageState.broken.join(', '));
  check('изображения карты локальные (без внешних URL)', imageState.external.length === 0, imageState.external.join(', '));
  check('на карте есть 5 локальных изображений (2 фрагмента + 3 экспоната)', imageState.count >= 5, String(imageState.count));

  // Ship detail lightbox from the legend.
  const detailButtons = map.locator('aside button[aria-haspopup="dialog"]');
  await detailButtons.nth(0).click();
  await page.waitForTimeout(400);
  const galleysDialog = page.getByRole('dialog');
  check('открылся увеличенный фрагмент «Русские галеры»', await galleysDialog.isVisible());
  check('в окне фрагмента есть атрибуция Рейксмузеума', (await galleysDialog.innerText()).includes('Рейксмузеум'));
  check('фон затемнён и перекрывает шапку (portal)', (await galleysDialog.evaluate((el) => el.className.includes('fixed inset-0'))));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);
  check('Escape закрывает окно фрагмента', (await page.getByRole('dialog').count()) === 0);

  await detailButtons.nth(1).click();
  await page.waitForTimeout(400);
  check('открылся увеличенный фрагмент «Шведские суда»', (await page.getByRole('dialog').innerText()).includes('Шведские суда под огнём галер'));
  await page.getByRole('dialog').getByRole('button', { name: /Закрыть/ }).click();
  await page.waitForTimeout(350);
  check('кнопка «Закрыть» закрывает окно', (await page.getByRole('dialog').count()) === 0);

  // Archive materials lightbox + external link target.
  const plates = map.locator('button[aria-label^="Открыть исторический материал"]');
  await plates.nth(0).click();
  await page.waitForTimeout(400);
  check('открылась гравюра Бакуа', (await page.getByRole('dialog').innerText()).includes('Сражение у Гангута 27 июля 1714 года'));
  check(
    'у гравюры есть ссылка на оригинал Рейксмузеума',
    (await page.getByRole('dialog').locator('a[target="_blank"]').getAttribute('href'))?.includes('wikimedia.org') === true,
  );
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  await plates.nth(1).click();
  await page.waitForTimeout(400);
  check('открылся исторический план Сытина', (await page.getByRole('dialog').innerText()).includes('Прорыв галерного флота 27 июля 1714 года'));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  await plates.nth(2).click();
  await page.waitForTimeout(400);
  check('открылся рисунок Хягга 1910 года', (await page.getByRole('dialog').innerText()).includes('Прам «Элефант»'));
  check('в подписи рисунка указано, что это поздняя реконструкция', (await page.getByRole('dialog').innerText()).includes('Поздняя историческая реконструкция'));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  check('нет горизонтальной прокрутки страницы на десктопе', (await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)));
  check('консоль браузера без ошибок (десктоп)', errors.length === 0, errors.join(' | '));
  await ctx.close();
}

// --- Mobile ---------------------------------------------------------------
{
  console.log('\nMOBILE 390×844');
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    const el = document.getElementById('gangut-plan');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 16);
  });
  await page.waitForTimeout(500);
  const map = page.locator('#gangut-plan');
  check('мобильная версия: карта присутствует', (await map.count()) === 1);
  check('мобильная версия: 4 вкладки этапов', (await map.locator('[role="tab"]').count()) === 4);
  check('мобильная версия: карта листается вбок', (await map.locator('.map-scroll').evaluate((el) => el.scrollWidth > el.clientWidth + 10)));
  const before = await map.locator('.map-scroll').evaluate((el) => el.scrollLeft);
  await map.getByRole('button', { name: 'Прокрутить схему вправо' }).click();
  await page.waitForTimeout(450);
  const after = await map.locator('.map-scroll').evaluate((el) => el.scrollLeft);
  check('мобильная версия: кнопка прокрутки двигает карту', after > before, `${before} -> ${after}`);
  await map.locator('[role="tab"]', { hasText: 'Итог' }).click();
  await page.waitForTimeout(600);
  check('мобильная версия: этап «Итог» показывает захват отряда', (await map.locator('aside').innerText()).includes('Весь отряд Эреншёльда'));
  await map.locator('img').last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  const mobileImages = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('#gangut-plan img')];
    return {
      count: imgs.length,
      broken: imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.currentSrc || img.src),
    };
  });
  check('мобильная версия: изображения загружены', mobileImages.broken.length === 0, mobileImages.broken.join(', '));
  await map.locator('button[aria-label^="Открыть исторический материал"]').first().click();
  await page.waitForTimeout(400);
  check('мобильная версия: модальное окно экспоната открывается', await page.getByRole('dialog').isVisible());
  await page.getByRole('dialog').getByRole('button', { name: /Закрыть/ }).click();
  await page.waitForTimeout(300);
  check('мобильная версия: нет горизонтальной прокрутки страницы', (await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)));
  check('мобильная версия: консоль без ошибок', errors.length === 0, errors.join(' | '));
  await ctx.close();
}

await browser.close();
console.log(`\nPassed: ${passed}, failed: ${failures.length}`);
if (failures.length) {
  for (const f of failures) console.log('  FAIL: ' + f);
  process.exit(1);
}
