import baquoyEngraving from '../assets/gangut/engraving-baquo.webp';
import laveringElefanten from '../assets/gangut/lavering-elefanten.webp';
import detailGalleys from '../assets/gangut/detail-galleys.webp';
import detailSwedish from '../assets/gangut/detail-swedish.webp';
import { imageSrcSet, imageUrl } from './images';

export type MuseumPlateKind = 'engraving' | 'map' | 'drawing' | 'detail';

export interface MuseumPlate {
  id: string;
  kind: MuseumPlateKind;
  kicker: string;
  title: string;
  author: string;
  date: string;
  collection: string;
  license: string;
  sourceLabel: string;
  sourceUrl: string;
  alt: string;
  note: string;
  image: string;
  srcSet?: string;
  sizes?: string;
}

export const MUSEUM_PLATES: MuseumPlate[] = [
  {
    id: 'baquoy-engraving',
    kind: 'engraving',
    kicker: 'Гравюра эпохи',
    title: 'Сражение у Гангута 27 июля 1714 года',
    author: 'Морис Бакуа (Maurice Baquoy, ок. 1680–1747)',
    date: '1709–1747 (датировка Рейксмузеума)',
    collection: 'Рейксмузеум, Амстердам · инв. RP-P-1965-388',
    license: 'CC0 1.0 · общественное достояние',
    sourceLabel: 'Rijksmuseum / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zeeslag_bij_Hang%C3%B6,_1714,_RP-P-1965-388.jpg',
    alt: 'Гравюра Мориса Бакуа: русские галеры атакуют шведские корабли у Гангута в 1714 году',
    note: 'Подробная гравюра на меди с русской подписью внизу листа. В центре — шведские суда, окружённые русскими галерами; на переднем плане хорошо видны вёсла, экипажи и флаги. Оригинальное изображение Рейксмузеума — 6768 × 4840 пикселей.',
    image: baquoyEngraving,
    sizes: '(max-width: 768px) 92vw, 620px',
  },
  {
    id: 'sytin-map-27',
    kind: 'map',
    kicker: 'Исторический план',
    title: 'Прорыв галерного флота 27 июля 1714 года',
    author: '«Военная энциклопедия» И. Д. Сытина',
    date: '1911–1915',
    collection: 'GeoPortOst (IOS Regensburg) · BV042516153',
    license: 'Public domain (PD-old-70)',
    sourceLabel: 'Wikimedia Commons / GeoPortOst',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Movement_for_the_Battle_of_Gangut,_1714-07-27,_Russian_map.jpg',
    alt: 'Историческая карта-схема 1911 года: прорыв русского галерного флота у полуострова Гангут 27 июля 1714 года',
    note: 'Историческая учебная схема с подписями «Гангутъ», «Тверминне», «Рилахти», линиями эскадр Ваттранга и Лиллье и путём русских галер. Используется как справочный исторический план и визуальный ориентир: интерактивная карта остаётся отдельной SVG-реконструкцией на береговой линии OpenStreetMap.',
    image: imageUrl('gangut-plan-1911', 1280),
    srcSet: imageSrcSet('gangut-plan-1911'),
    sizes: '(max-width: 768px) 92vw, 560px',
  },
  {
    id: 'hagg-elefanten',
    kind: 'drawing',
    kicker: 'Музейный рисунок',
    title: 'Прам «Элефант» в окружении русских галер',
    author: 'Якоб Хягг (Jacob Hägg, 1839–1931)',
    date: '1910',
    collection: 'Шведский морской музей, Стокгольм · инв. 1978:31:5',
    license: 'Public domain (PD-old-70)',
    sourceLabel: 'Sjöhistoriska museet / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lavering-ELEFANTEN._1910_-_Sj%C3%B6historiska_museet_-_1978-31-5.tif',
    alt: 'Рисунок Якоба Хягга 1910 года: шведский прам «Элефант» в окружении русских галер при Гангуте',
    note: 'Музейная отмывка 1910 года, изображающая бой у Ханко 27 июля 1714 года. Поздняя историческая реконструкция, а не документ эпохи; полезна как наглядный образ прама «Элефант» и абордажа.',
    image: laveringElefanten,
    sizes: '(max-width: 768px) 92vw, 560px',
  },
];

export const MUSEUM_PLATE_BY_ID: Record<string, MuseumPlate> = Object.fromEntries(
  MUSEUM_PLATES.map((p) => [p.id, p]),
);

const BAQUOY_SOURCE = {
  author: 'Морис Бакуа (Maurice Baquoy)',
  date: '1709–1747',
  collection: 'Рейксмузеум, Амстердам · RP-P-1965-388',
  license: 'CC0 1.0',
  sourceLabel: 'Rijksmuseum / Wikimedia Commons',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zeeslag_bij_Hang%C3%B6,_1714,_RP-P-1965-388.jpg',
};

export const DETAIL_PLATES: Record<'galleys' | 'swedish', MuseumPlate> = {
  galleys: {
    id: 'detail-galleys',
    kind: 'detail',
    kicker: 'Деталь гравюры',
    title: 'Русские галеры идут на абордаж',
    alt: 'Увеличенный фрагмент гравюры Бакуа: ряд русских галер с вёслами, экипажами, флагами и парусами',
    note: 'Увеличенный фрагмент переднего плана гравюры М. Бакуа. Видны длинные корпуса галер, ряды вёсел, экипажи и флаги; именно так гребной флот действовал в шхерах при безветрии.',
    ...BAQUOY_SOURCE,
    image: detailGalleys,
    sizes: '(max-width: 768px) 92vw, 520px',
  },
  swedish: {
    id: 'detail-swedish',
    kind: 'detail',
    kicker: 'Деталь гравюры',
    title: 'Шведские суда под огнём галер',
    alt: 'Увеличенный фрагмент гравюры Бакуа: шведский флагманский корабль и атакующие русские галеры в дыму',
    note: 'Увеличенный фрагмент центральной части гравюры М. Бакуа: шведский флагман с парусами и флагами, дым выстрелов и приближающиеся русские галеры.',
    ...BAQUOY_SOURCE,
    image: detailSwedish,
    sizes: '(max-width: 768px) 92vw, 520px',
  },
};
