// Functional interaction check for the production build.
// Usage: node scripts/interaction-check.mjs [BASE_URL]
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
    /* next */
  }
}
if (!chromium) {
  console.error('playwright-core not found');
  process.exit(2);
}
const BASE_URL = process.argv[2] || process.env.BASE_URL || 'http://127.0.0.1:4173/';
const executablePath = [
  process.env.CHROME_PATH,
  'C:/Users/Brevnocar/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe',
  'C:/Users/Brevnocar/AppData/Local/ms-playwright/chromium-1255/chrome-win/chrome.exe',
].filter(Boolean).find((p) => existsSync(p));
if (!executablePath) {
  console.error('Chromium not found');
  process.exit(2);
}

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

async function scrollToIdInstant(page, id, offset = 80) {
  await page.evaluate(
    ({ sid, off }) => {
      document.documentElement.style.scrollBehavior = 'auto';
      const el = document.getElementById(sid);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - off);
    },
    { sid: id, off: offset },
  );
  await page.waitForTimeout(250);
}

async function topOf(page, id) {
  return page.evaluate((sid) => {
    const el = document.getElementById(sid);
    return el ? el.getBoundingClientRect().top : null;
  }, id);
}

const browser = await chromium.launch({ executablePath, headless: true });

// ============================ DESKTOP =====================================
console.log('\nDESKTOP 1440×900');
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);

  // --- Header navigation
  await page.locator('header nav a', { hasText: 'Гангут' }).click();
  await page.waitForTimeout(1100);
  const gangutTop = await topOf(page, 'gangut');
  check('Навигация в шапке ведёт к разделу I', gangutTop !== null && gangutTop > -30 && gangutTop < 150, `top=${gangutTop}`);

  // --- Table of contents overlay
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: 'Открыть оглавление' }).click();
  const dialog = page.getByRole('dialog', { name: 'Оглавление сайта' });
  await dialog.waitFor({ state: 'visible' });
  check('Оглавление открывается как модальное окно', await dialog.isVisible());
  check('В оглавлении перечислены 5 разделов', (await dialog.locator('nav > div.group').count()) === 5);
  await dialog.locator('button', { hasText: 'Ништадтский мир' }).first().click();
  await page.waitForFunction(() => {
    const el = document.getElementById('nystad');
    return el && el.getBoundingClientRect().top < 200;
  }, null, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(500);
  check('Переход из оглавления закрывает его', (await dialog.count()) === 0);
  const nystadTop = await topOf(page, 'nystad');
  check('Переход из оглавления ведёт к разделу IV', nystadTop !== null && nystadTop > -40 && nystadTop < 170, `top=${nystadTop}`);

  // --- Gangut scheme
  await scrollToIdInstant(page, 'gangut-plan');
  const gangutScheme = page.locator('#gangut-plan');
  await gangutScheme.locator('[role="tab"]', { hasText: 'Прорыв' }).click();
  await page.waitForTimeout(650);
  check(
    'Схема Гангута: этап «Прорыв» показывает пояснение',
    (await gangutScheme.locator('aside').innerText()).includes('Наступает безветрие'),
  );
  await gangutScheme.getByRole('button', { name: 'Следующий этап' }).click();
  await page.waitForTimeout(650);
  check(
    'Схема Гангута: кнопка «Следующий этап» переключает на «Атаку»',
    (await gangutScheme.locator('aside').innerText()).includes('Главные силы Апраксина'),
  );
  check(
    'Схема Гангута: SVG содержит подписи сторон',
    ((await gangutScheme.locator('svg').first().textContent()) || '').includes('ЭРЕНШЁЛЬДА'),
  );
  await gangutScheme.locator('[role="tab"]', { hasText: 'Итог' }).click();
  await page.waitForTimeout(500);
  check(
    'Схема Гангута: этап «Итог» показывает захват отряда',
    (await gangutScheme.locator('aside').innerText()).includes('Весь отряд Эреншёльда'),
  );

  // --- Grengam scheme
  await scrollToIdInstant(page, 'grengam-plan');
  const grengamScheme = page.locator('#grengam-plan');
  await grengamScheme.locator('[role="tab"]', { hasText: 'Контратака' }).click();
  await page.waitForTimeout(650);
  check(
    'Схема Гренгама: этап «Контратака» показывает пояснение',
    (await grengamScheme.locator('aside').innerText()).includes('Два шведских фрегата садятся на мель'),
  );
  check(
    'Схема Гренгама: в легенде перечислены захваченные фрегаты',
    (await grengamScheme.locator('aside').innerText()).includes('Стор-Феникс') &&
      (await grengamScheme.locator('aside').innerText()).includes('Данск-Эрн'),
  );
  await grengamScheme.locator('[role="tab"]', { hasText: 'Итог' }).click();
  await page.waitForTimeout(500);
  check(
    'Схема Гренгама: этап «Итог» показывает результат боя',
    (await grengamScheme.locator('aside').innerText()).includes('Захвачены «Стор-Феникс»'),
  );

  // --- Three epochs
  await scrollToIdInstant(page, 'balance-epochs');
  const epochs = page.locator('#balance-epochs');
  await epochs.locator('[role="tab"]', { hasText: '1709' }).click();
  await page.waitForTimeout(1000);
  const epoch1709Text = (await epochs.textContent()) || '';
  check(
    'Эпохи: вкладка 1709 показывает Полтаву и перелом',
    epoch1709Text.includes('Полтава меняет расстановку сил') && epoch1709Text.includes('Инициатива переходит к России'),
    epoch1709Text.slice(0, 140).replace(/\s+/g, ' '),
  );
  await epochs.locator('[role="tab"]', { hasText: '1714–1721' }).click();
  await page.waitForTimeout(1000);
  const epoch1721Text = (await epochs.textContent()) || '';
  check(
    'Эпохи: вкладка 1714–1721 показывает решающий перевес России',
    epoch1721Text.includes('Россия закрепляет перевес') && epoch1721Text.includes('Решающий перевес России'),
    epoch1721Text.slice(0, 140).replace(/\s+/g, ' '),
  );

  // --- Timeline
  await scrollToIdInstant(page, 'war-timeline');
  const timeline = page.locator('#war-timeline');
  await timeline.locator('[role="tab"]', { hasText: 'Гангутское сражение' }).click();
  await page.waitForTimeout(650);
  check(
    'Хронология: выбор события 1714 года показывает его описание',
    (await timeline.innerText()).includes('Русский гребной флот прорвался мимо шведских линейных кораблей'),
  );
  await timeline.locator('[role="tab"]', { hasText: 'Гренгамское сражение' }).click();
  await page.waitForTimeout(750);
  check(
    'Хронология: клик по событию 1720 года открывает его',
    (await timeline.innerText()).includes('заманили шведскую эскадру в мелководные шхеры'),
  );
  check('Хронология: всего 15 событий', (await timeline.locator('[role="tab"]').count()) === 15);

  // --- Map
  await scrollToIdInstant(page, 'nystad-map');
  const mapSection = page.locator('#nystad-map');
  await mapSection.locator('button', { hasText: 'Ингрия' }).click();
  await page.waitForTimeout(750);
  check(
    'Карта: выбор Ингрии показывает справку',
    ((await mapSection.locator('aside').textContent()) || '').includes('Ингрия'),
  );
  const ingriaPanel = (await mapSection.locator('aside').textContent()) || '';
  check(
    'Карта: справка по Ингрии содержит статус и Санкт-Петербург',
    ingriaPanel.includes('Отошла России') && ingriaPanel.includes('Санкт-Петербург'),
    ingriaPanel.slice(0, 100).replace(/\s+/g, ' '),
  );
  await mapSection.locator('button', { hasText: 'Финляндия' }).click();
  await page.waitForTimeout(750);
  check(
    'Карта: Финляндия помечена как возвращённая Швеции',
    ((await mapSection.locator('aside').textContent()) || '').includes('Возвращена Швеции'),
  );
  await mapSection.locator('button', { hasText: 'Курляндия' }).click();
  await page.waitForTimeout(750);
  check(
    'Карта: Курляндия не входила в состав России',
    ((await mapSection.locator('aside').textContent()) || '').includes('Не вошла в состав России'),
  );
  await mapSection.locator('button', { hasText: 'Карелия с Выборгом' }).click();
  await page.waitForTimeout(750);
  const kareliaPanel = (await mapSection.locator('aside').textContent()) || '';
  check(
    'Карта: Карелия с Выборгом отошла России',
    kareliaPanel.includes('Выборгский лен') && kareliaPanel.includes('Отошла России'),
    kareliaPanel.slice(0, 100).replace(/\s+/g, ' '),
  );
  // Click directly on a visible SVG territory (southern Estonian counties = Livonia)
  const livoniaShape = mapSection.locator('svg g[aria-label^="Лифляндия"]').nth(1);
  await livoniaShape.scrollIntoViewIfNeeded();
  await livoniaShape.click({ force: true });
  await page.waitForTimeout(750);
  const afterPolygon = (await mapSection.locator('aside').textContent()) || '';
  check('Карта: клик по территории на SVG выбирает область', afterPolygon.includes('Лифляндия') || afterPolygon.includes('Рига'), afterPolygon.slice(0, 100));

  // --- Gallery
  await scrollToIdInstant(page, 'gallery');
  const gallery = page.locator('#gallery');
  const filters = gallery.locator('[role="group"] button');
  await filters.filter({ hasText: 'Карты и планы' }).click();
  await page.waitForTimeout(600);
  const visibleCards = gallery.locator('button[aria-label^="Открыть изображение"]:visible');
  check('Галерея: фильтр «Карты и планы» оставляет 3 экспоната', (await visibleCards.count()) === 3, `count=${await visibleCards.count()}`);
  await visibleCards.first().click();
  const lightbox = page.getByRole('dialog', { name: /Просмотр изображения/ });
  await lightbox.waitFor({ state: 'visible' });
  check('Галерея: лайтбокс открывается', await lightbox.isVisible());
  check('Галерея: в лайтбоксе счётчик 01 / 03', (await lightbox.innerText()).includes('01 / 03'));
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(500);
  check('Галерея: стрелка вправо перелистывает изображение', (await lightbox.innerText()).includes('02 / 03'));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  check('Галерея: Escape закрывает лайтбокс', (await lightbox.count()) === 0);
  await filters.filter({ hasText: 'Все экспонаты' }).click();
  await page.waitForTimeout(600);
  check('Галерея: во вкладке «Все экспонаты» 19 изображений', (await gallery.locator('button[aria-label^="Открыть изображение"]:visible').count()) === 19, `count=${await gallery.locator('button[aria-label^="Открыть изображение"]:visible').count()}`);

  // --- Quiz: all correct
  await scrollToIdInstant(page, 'quiz');
  const quiz = page.locator('#quiz');
  const correct = [2, 1, 1, 2, 1, 2, 1, 2, 1, 1];
  let allExplained = true;
  for (let i = 0; i < 10; i++) {
    await quiz.locator(`[data-testid="quiz-option-${correct[i]}"]`).click();
    await page.waitForTimeout(220);
    const txt = (await quiz.textContent()) || '';
    if (!/Верно/.test(txt)) allExplained = false;
    if (i < 9) {
      await quiz.locator('[data-testid="quiz-next"]').click();
      await page.waitForTimeout(420);
    }
  }
  check('Тест: после каждого верного ответа показывается пояснение', allExplained);
  await quiz.locator('[data-testid="quiz-next"]').click();
  await page.waitForTimeout(800);
  const resultText = (await quiz.textContent()) || '';
  check('Тест: результат 10 из 10', resultText.includes('Блестящий результат') && resultText.includes('10/10'), resultText.slice(0, 160).replace(/\s+/g, ' '));
  check('Тест: показан разбор всех вопросов', resultText.includes('Разбор всех вопросов') && resultText.includes('Блестящий результат'));
  await quiz.locator('[data-testid="quiz-restart"]').click();
  await page.waitForTimeout(650);
  const restartedText = (await quiz.textContent()) || '';
  check('Тест: кнопка «Пройти заново» сбрасывает прогресс', restartedText.includes('Вопрос 1 из 10') && restartedText.includes('0 / 10 отвечено'));
  // One wrong answer check
  await quiz.locator('[data-testid="quiz-option-0"]').click();
  await page.waitForTimeout(350);
  const wrongText = (await quiz.textContent()) || '';
  check('Тест: неверный ответ показывает разбор без ошибки', wrongText.includes('Не совсем') && wrongText.includes('Гангутское сражение состоялось 27 июля'));

  // --- Footer & sources
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(450);
  const footerText = (await page.locator('footer').innerText()).replace(/\s+/g, ' ');
  check('Футер содержит требуемую подпись', footerText.includes('© 2026 · Итоги Северной войны · Учебный проект · 8В · Иван Демидов'));
  const sourceCount = await page.locator('#sources li[id^="source-"]').count();
  check('Раздел «Источники» содержит 26 пронумерованных источников', sourceCount === 26, `count=${sourceCount}`);
  const detailsSummary = page.locator('#sources details summary');
  await detailsSummary.click();
  await page.waitForTimeout(350);
  const imageCredits = await page.locator('#sources details li').count();
  check('В источниках раскрывается список из 19 изображений', imageCredits === 19, `count=${imageCredits}`);

  check('Консоль браузера без ошибок (десктоп)', errors.length === 0, errors.join(' | '));
  await ctx.close();
}

// ============================ MOBILE ======================================
console.log('\nMOBILE 390×844');
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  check('Мобильный: нет горизонтальной прокрутки страницы', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));

  // Menu
  await page.getByRole('button', { name: 'Открыть оглавление' }).click();
  const dialog = page.getByRole('dialog', { name: 'Оглавление сайта' });
  await dialog.waitFor({ state: 'visible' });
  check('Мобильный: оглавление открывается', await dialog.isVisible());
  await dialog.getByRole('button', { name: 'Закрыть' }).click();
  await page.waitForTimeout(450);
  check('Мобильный: оглавление закрывается кнопкой', (await dialog.count()) === 0);

  // Table period toggle
  await scrollToIdInstant(page, 'balance-table');
  const table = page.locator('#balance-table');
  await table.locator('button', { hasText: '1721' }).click();
  await page.waitForTimeout(400);
  const mobileTableText = (await table.textContent()) || '';
  check('Мобильный: переключатель таблицы показывает срез 1721 года', mobileTableText.includes('Массовая регулярная армия') && mobileTableText.includes('Главная армия погибла под Полтавой'));

  // Map chips + mobile detail + auto-scroll
  await scrollToIdInstant(page, 'nystad-map');
  const mapSection = page.locator('#nystad-map');
  await mapSection.locator('button', { hasText: 'Ингрия' }).click();
  await page.waitForTimeout(900);
  const mobilePanelText = (await mapSection.locator('.grid.xl\\:grid-cols-12 > div').first().textContent()) || '';
  check('Мобильный: справка по выбранной территории появляется под списком земель', mobilePanelText.includes('Отошла России') && mobilePanelText.includes('Санкт-Петербург'));
  const scrollState = await mapSection.locator('.atlas-scroll').evaluate((el) => ({ left: el.scrollLeft, max: el.scrollWidth - el.clientWidth }));
  check('Мобильный: карта автоматически прокручивается к выбранной земле', scrollState.max > 50 && scrollState.left > 30, JSON.stringify(scrollState));

  // Scheme scroll buttons
  await scrollToIdInstant(page, 'gangut-plan');
  const scheme = page.locator('#gangut-plan');
  await scheme.locator('[role="tab"]', { hasText: 'Атака' }).click();
  await page.waitForTimeout(500);
  check('Мобильный: переключение этапа схемы работает', (await scheme.locator('aside').innerText()).includes('Главные силы Апраксина'));
  const scroller = scheme.locator('.map-scroll');
  await scheme.getByRole('button', { name: 'Прокрутить схему вправо' }).click();
  await page.waitForTimeout(650);
  const sl = await scroller.evaluate((el) => el.scrollLeft);
  check('Мобильный: кнопка прокрутки схемы двигает карту', sl > 40, `scrollLeft=${sl}`);

  // Quiz on mobile (answer first question, check no overflow)
  await scrollToIdInstant(page, 'quiz');
  const quiz = page.locator('#quiz');
  await quiz.locator('[data-testid="quiz-option-2"]').click();
  await page.waitForTimeout(350);
  const mobileQuizText = (await quiz.textContent()) || '';
  check('Мобильный: тест работает и показывает пояснение', mobileQuizText.includes('Верно') && mobileQuizText.includes('Гангутское сражение состоялось'));
  check('Мобильный: после взаимодействий нет горизонтальной прокрутки', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  check('Консоль браузера без ошибок (мобильный)', errors.length === 0, errors.join(' | '));
  await ctx.close();
}

await browser.close();
console.log(`\nPassed: ${passed}, failed: ${failures.length}`);
if (failures.length) {
  console.log('Failures:');
  for (const f of failures) console.log(' - ' + f);
}
process.exit(failures.length ? 1 : 0);
