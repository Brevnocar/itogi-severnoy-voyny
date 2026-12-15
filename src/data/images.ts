import { IMAGE_WIDTHS, type ImageKey } from './imageManifest';

export type ImageCategory = 'battle' | 'map' | 'portrait' | 'document' | 'army';

export interface HistoricalImage {
  key: ImageKey;
  category: ImageCategory;
  title: string;
  author: string;
  date: string;
  collection: string;
  license: string;
  source: string;
  alt: string;
  note: string;
}

export const CATEGORY_LABELS: Record<ImageCategory | 'all', string> = {
  all: 'Все экспонаты',
  battle: 'Сражения',
  map: 'Карты и планы',
  portrait: 'Портреты',
  document: 'Документы и медали',
  army: 'Флот и армия',
};

export const IMAGES: Record<ImageKey, HistoricalImage> = {
  'bogolyubov-gangut': {
    key: 'bogolyubov-gangut',
    category: 'battle',
    title: 'Сражение при Гангуте 27 июля 1714 года',
    author: 'Алексей Петрович Боголюбов',
    date: '1877',
    collection: 'Центральный военно-морской музей (по данным Wikimedia Commons)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Bogolyubov_SrazhPriGangCVMM.jpg',
    alt: 'Картина: русские галеры атакуют шведские суда в шхерах у полуострова Гангут',
    note: 'Позднее историческое искусство: картина написана в 1877 году, через 163 года после сражения.',
  },
  'gangut-bakua': {
    key: 'gangut-bakua',
    category: 'battle',
    title: 'Гангутское сражение',
    author: 'Маврикий Бакуа',
    date: '1724–1727',
    collection: 'Центральный военно-морской музей',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Battle_of_Gangut-Bakua.jpg',
    alt: 'Гравюра: русские галеры окружают шведский прам «Элефант» в бухте',
    note: 'Гравюра создана по заказу Петра I. Расположение кораблей на ней условно и напоминает построение для парада.',
  },
  'gangut-medal': {
    key: 'gangut-medal',
    category: 'document',
    title: 'Медаль «На победу при Гангуте»',
    author: 'Неизвестный медальер; фотография — Александр Сигачёв',
    date: '1714',
    collection: 'Музей Выборгского замка',
    license: 'CC0 (фотография)',
    source: 'https://commons.wikimedia.org/wiki/File:Vyborg_Castle_Museum_-_p414.jpg',
    alt: 'Бронзовая медаль с изображением Гангутского сражения и надписью «Прилежание и верность превосходит силно»',
    note: 'Надпись на медали: «Прилежание и верность превосходит силно». Внизу — дата «июля 27 дня 1714».',
  },
  'gangut-plan-1911': {
    key: 'gangut-plan-1911',
    category: 'map',
    title: 'Прорыв галерного флота 27 июля 1714 года',
    author: '«Военная энциклопедия» И. Д. Сытина',
    date: '1911–1915',
    collection: 'Оцифровка: GeoPortOst / Wikimedia Commons',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Movement_for_the_Battle_of_Gangut,_1714-07-27,_Russian_map.jpg',
    alt: 'Историческая карта-схема прорыва русского гребного флота у полуострова Гангут',
    note: 'Историческая учебная схема. Подпись «Гангутъ» относится к полуострову Ханко, а не к городу.',
  },
  'grengam-perrot': {
    key: 'grengam-perrot',
    category: 'battle',
    title: 'Сражение при Гренгаме 27 июля 1720 года',
    author: 'Фердинанд Виктор Перро',
    date: '1841',
    collection: 'Центральный военно-морской музей (по данным Wikimedia Commons)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Ferdinand_Victor_Perrot_-_The_Battle_of_Grengam_on_27th_July_1720.jpg',
    alt: 'Картина: большая русская галера с множеством вёсел сражается со шведскими фрегатами',
    note: 'Позднее историческое искусство: картина написана в 1841 году, через 121 год после сражения.',
  },
  'grengam-zubov': {
    key: 'grengam-zubov',
    category: 'battle',
    title: 'Баталия при Гренгаме',
    author: 'Алексей Зубов',
    date: '1721',
    collection: 'Гравюра Петровской эпохи',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Battle_of_grengam.jpg',
    alt: 'Гравюра 1721 года: русские галеры берут на абордаж шведские фрегаты',
    note: 'Современная событию гравюра. В развёрнутом картуше — надпись «Баталия при Гренгаме» и дата 27 июля 1720 года.',
  },
  'grengam-plan-1912': {
    key: 'grengam-plan-1912',
    category: 'map',
    title: 'План сражения при Гренгаме',
    author: '«Военная энциклопедия» И. Д. Сытина',
    date: '1912',
    collection: 'Оцифровка: Wikimedia Commons',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Рисунок_к_статье_«Гренгам»_№_1._Военная_энциклопедия_Сытина_(Санкт-Петербург,_1911-1915).jpg',
    alt: 'Старинная карта-схема с островами Гренгам, Флисё, Фёглё, Лемланд и маршрутами судов',
    note: 'Историческая схема. На ней подписаны острова Гренгам (Гранхамн), Флисё, Фёглё, Лемланд и пролив Ледусунд.',
  },
  'ledsund-1720': {
    key: 'ledsund-1720',
    category: 'battle',
    title: 'Сражение при Ледунде (Гренгам)',
    author: 'Неизвестный художник',
    date: 'около 1720',
    collection: 'Sjöhistoriska museet, Стокгольм (по данным Wikimedia Commons)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Ledsund-1720.jpg',
    alt: 'Старинный шведский рисунок морского боя между галерами и парусными кораблями',
    note: 'Шведский рисунок, близкий по времени к событию. В Швеции бой называют сражением при Ледунде или Фёглёфьярдене.',
  },
  'peter-nattier': {
    key: 'peter-nattier',
    category: 'portrait',
    title: 'Портрет Петра I',
    author: 'Неизвестный художник по оригиналу Жан-Марка Натье',
    date: '1717',
    collection: 'Государственный Эрмитаж',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Inconnu_d%27apr%C3%A8s_J.-M._Nattier,_Portrait_de_Pierre_Ier_(mus%C3%A9e_de_l%E2%80%99Ermitage).jpg',
    alt: 'Парадный портрет Петра I в рыцарских доспехах и горностаевой мантии',
    note: 'Парадный портрет эпохи Северной войны. Оригинал Натье был написан в 1717 году во время поездки Петра во Францию.',
  },
  'karl-xii': {
    key: 'karl-xii',
    category: 'portrait',
    title: 'Портрет Карла XII',
    author: 'Давид фон Крафт',
    date: 'начало XVIII века',
    collection: 'Швеция (по данным Wikimedia Commons)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:David_von_Krafft_-_Charles_XII_of_Sweden.jpg',
    alt: 'Портрет шведского короля Карла XII в синем мундире',
    note: 'Прижизненный портрет шведского короля-полководца, главного противника Петра I.',
  },
  apraksin: {
    key: 'apraksin',
    category: 'portrait',
    title: 'Портрет Фёдора Матвеевича Апраксина',
    author: 'Василий Бовин (по неизвестному оригиналу)',
    date: '1848',
    collection: 'Государственный Эрмитаж (по данным Wikimedia Commons)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Fyodor_Matveyevich_Apraksin.jpg',
    alt: 'Портрет генерал-адмирала Ф. М. Апраксина в доспехах и мантии',
    note: 'Генерал-адмирал, командовавший русским гребным флотом при Гангуте. Портрет — копия XIX века.',
  },
  golitsyn: {
    key: 'golitsyn',
    category: 'portrait',
    title: 'Портрет Михаила Михайловича Голицына',
    author: 'Неизвестный художник',
    date: 'XVIII век',
    collection: 'Публикация navy.su (по данным Wikimedia Commons)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Mikhail_Mikhailovich_Golitsyn.jpg',
    alt: 'Портрет князя М. М. Голицына в мантии и латах, на фоне моря и корабля',
    note: 'М. М. Голицын (1675–1730) командовал русскими войсками в Финляндии и гребным флотом при Гренгаме.',
  },
  bruce: {
    key: 'bruce',
    category: 'portrait',
    title: 'Портрет Якова Вилимовича Брюса',
    author: 'Неизвестный художник',
    date: '1701–1750',
    collection: 'Государственный Эрмитаж',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Bryus_YaV.jpg',
    alt: 'Портрет Якова Брюса в красном кафтане с Андреевской лентой',
    note: 'Сподвижник Петра I, один из русских уполномоченных на Ништадтском конгрессе.',
  },
  'nystad-signing': {
    key: 'nystad-signing',
    category: 'document',
    title: 'Подписание Ништадтского мира 30 августа 1721 года',
    author: 'Петер Шенк Старший (мастерская)',
    date: '1721',
    collection: 'Государственный Эрмитаж; оцифровка — CC BY 4.0',
    license: 'Public domain (гравюра); фотография — CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Signing_of_the_peace_treaty_in_Nystadt_on_August_20,_1721.jpg',
    alt: 'Гравюра: русские и шведские уполномоченные за столом подписывают мирный договор',
    note: 'Гравюра 1721 года. Надписи на латыни и нидерландском прославляют мир после 21 года войны.',
  },
  'treaty-page': {
    key: 'treaty-page',
    category: 'document',
    title: 'Последняя страница Ништадтского мирного договора',
    author: 'Русские и шведские уполномоченные',
    date: '1721',
    collection: 'РГАДА (публикация в журнале «Историк», 2022, № 6)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Ништадский_договор_1721_год_немецкий_текст_последняя_страница.jpg',
    alt: 'Рукописная страница договора на немецком языке с подписями и восковыми печатями',
    note: 'Видны подписи Я. Брюса, Ю. Лилиенштедта, О. Р. Стрёмфельдта и И. Ф. Остермана (А. И. Остермана), а также печати.',
  },
  'nystad-medal': {
    key: 'nystad-medal',
    category: 'document',
    title: 'Медаль в память Ништадского мира',
    author: 'Неизвестный медальер; фотография — Александр Сигачёв',
    date: '1721',
    collection: 'Музей Выборгского замка',
    license: 'CC0 (фотография)',
    source: 'https://commons.wikimedia.org/wiki/File:Vyborg_Castle_Museum_-_p416.jpg',
    alt: 'Бронзовая медаль 1721 года с изображением ковчега и надписью «Союзом мира связуемы»',
    note: 'Надпись: «Союзом мира связуемы». Внизу: «Вънештатъ по потопѣ Северныя войны 1721».',
  },
  'fleet-kotlin-1715': {
    key: 'fleet-kotlin-1715',
    category: 'army',
    title: 'Проспект Российского флота при Котлине, 1715 год',
    author: 'Питер Пикарт',
    date: '1715',
    collection: 'Гравюра; оцифровка Российской национальной библиотеки (по данным Wikimedia Commons)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Проспект_флота_при_Котлине_1715.jpg',
    alt: 'Гравюра: множество парусных кораблей и галер Балтийского флота выстроены на рейде у Котлина',
    note: 'Котлин (Кронштадт) — главная база Балтийского флота. На гравюре запечатлён смотр флота в 1715 году.',
  },
  'kirilov-map-1722': {
    key: 'kirilov-map-1722',
    category: 'map',
    title: 'Карта разграничения земель по Ништадтскому договору',
    author: 'Иван Кирилович Кирилов',
    date: '1722',
    collection: '«Атлас Всероссийской Империи»; оцифровка Wikimedia Commons',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Карта_разграничения_по_Ништадтскому_договору,_1722.jpg',
    alt: 'Старинная рукописная карта с аллегорической фигурой и линией новой границы',
    note: 'Составлена в 1722 году для демаркации границы. Вверху слева — аллегория мира и надпись о «вечном мире» между Россией и Швецией.',
  },
  'grenadier-knotel': {
    key: 'grenadier-knotel',
    category: 'army',
    title: 'Русские войска при Петре I: гренадер, фузилёр, драгун, бомбардир',
    author: 'Рихард Кнётель',
    date: '1890',
    collection: 'Иллюстрация из униформологической серии',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Kn%C3%B6tel_IV,_29.jpg',
    alt: 'Цветная иллюстрация: четыре русских воина петровской эпохи в мундирах разных родов войск',
    note: 'Поздняя иллюстрация обмундирования, а не документ эпохи; передаёт облик регулярной армии Петра I.',
  },
};

export const GALLERY_ORDER: ImageKey[] = [
  'bogolyubov-gangut',
  'grengam-perrot',
  'nystad-signing',
  'fleet-kotlin-1715',
  'grengam-zubov',
  'peter-nattier',
  'treaty-page',
  'kirilov-map-1722',
  'gangut-bakua',
  'karl-xii',
  'nystad-medal',
  'gangut-medal',
  'grengam-plan-1912',
  'gangut-plan-1911',
  'ledsund-1720',
  'apraksin',
  'bruce',
  'golitsyn',
  'grenadier-knotel',
];

/** Pick the smallest generated file that is at least `target` px wide. */
export function imageWidth(key: ImageKey, target = 1280): number {
  const widths = IMAGE_WIDTHS[key] as readonly number[];
  return widths.find((w) => w >= target) ?? widths[widths.length - 1];
}

export function imageUrl(key: ImageKey, target = 1280): string {
  return `./images/${key}-${imageWidth(key, target)}.webp`;
}

export function imageSrcSet(key: ImageKey): string {
  const widths = IMAGE_WIDTHS[key] as readonly number[];
  return widths.map((w) => `./images/${key}-${w}.webp ${w}w`).join(', ');
}

export function imageOriginalWidth(key: ImageKey): number {
  const widths = IMAGE_WIDTHS[key] as readonly number[];
  return widths[widths.length - 1];
}
