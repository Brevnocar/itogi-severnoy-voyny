import type { CSSProperties } from 'react';
import {
  GANGUT_MAP,
  GANGUT_X,
  GANGUT_Y,
  ISLANDS,
  MAINLAND_COAST_PATH,
  MAINLAND_PATH,
  SKERRIES_PATH,
} from '../data/gangutGeo';

/**
 * Музейная учебная карта Гангутского сражения (27 июля / 7 августа 1714 г.).
 *
 * География: реальная береговая линия полуострова Ханко и шхер Риилахти по
 * данным OpenStreetMap (natural=coastline, © OpenStreetMap contributors, ODbL).
 * Положение флотов, стоянки, переволока и маршруты — учебная реконструкция:
 * она следует описанному в разделе I ходу событий, но не является точной
 * лоцией. Оформление — светлый музейный лист без AI-текстур: только
 * векторная картография, типографика, корабли и интерактивные слои.
 * Исторические гравюры и план вынесены в отдельные экспонаты рядом с картой.
 */

const W = GANGUT_MAP.width;
const H = GANGUT_MAP.height;

// Light museum-sheet palette: warm paper, muted sea, sepia ink, copper & slate.
const PAPER = '#f7f1e5';
const SEA = '#dce7e4';
const LAND = '#efe6d3';
const LAND_DEEP = '#e2d4b8';
const INK = '#2f2a23';
const INK_SOFT = '#62584a';
const GOLD = '#9a4c30';
const GOLD_BRIGHT = '#a95536';
const SWE = '#3f667b';
const LINE = '#8b7b64';

// Маршруты проложены по воде (BFS по маске суши/шхер) и сглажены.
const ROUTE_MAIN =
  'M832.5 450.5Q859.5 448.5 859.5 457.5Q859.5 466.5 854.5 471Q849.5 475.5 848 482.5Q846.5 489.5 823.5 492Q800.5 494.5 798 497Q795.5 499.5 778 499.5Q760.5 499.5 760 503Q759.5 506.5 757 508Q754.5 509.5 745.5 509.5Q736.5 509.5 733 511.5Q729.5 513.5 668.5 513.5Q607.5 513.5 603 516.5Q598.5 519.5 528 519.5Q457.5 519.5 457 522.5Q456.5 525.5 452 529.5Q447.5 533.5 419 533.5Q390.5 533.5 390 539Q389.5 544.5 386 546.5Q382.5 548.5 295 548.5Q207.5 548.5 207 569.5Q206.5 590.5 202 593.5Q197.5 596.5 188 597Q178.5 597.5 173.5 601Q168.5 604.5 156 604.5Q143.5 604.5 141.5 596.5Q139.5 588.5 129.5 585.5Q119.5 582.5 106.5 582.5Q93.5 582.5 93 575.5Q92.5 568.5 89 565.5Q85.5 562.5 86 525.5Q86.5 488.5 90.5 482.5Q94.5 476.5 100 476Q105.5 475.5 107 465Q108.5 454.5 126.5 449.5Q144.5 444.5 144.5 416.5Q144.5 388.5 146.5 385.5Q148.5 382.5 157.5 381Q166.5 379.5 167 373.5Q167.5 367.5 170.5 366Q173.5 364.5 174 354Q174.5 343.5 180.5 339Q186.5 334.5 217 334.5Q247.5 334.5 252 334Q256.5 333.5 259.5 329Q262.5 324.5 285 324.5Q307.5 324.5 311.5 318Q315.5 311.5 321.5 311Q327.5 310.5 329 305.5Q330.5 300.5 338.5 296.5Q346.5 292.5 352.5 292.5Q358.5 292.5 360.5 284Q362.5 275.5 376.5 274Q390.5 272.5 391 251Q391.5 229.5 400 227.5Q408.5 225.5 410 220.5Q411.5 215.5 416 215Q420.5 214.5 422.5 202.5L424.5 190.5';
const ATTACK_FRONT =
  'M430.5 187.5Q431.5 183.5 447.5 181.5Q463.5 179.5 464 175Q464.5 170.5 467 169Q469.5 167.5 476 167Q482.5 166.5 504.5 168.5L526 168.6';
const ATTACK_FLANK =
  'M426.5 172.5L464.5 172.5L464.5 171.5L468.5 171.5L468.5 169.5L469.5 169.5L469.5 168.5L482.5 168.5L482.5 167.5L504.5 167.5L504.5 168.5L572.5 168.5L572.5 171.5L577.5 172.5L577.5 173.5L581.5 173.5L581.5 174.5L628.5 174.5L628.5 169.5L652.5 169.5L652.5 164.5';
const WEST_ROUTE =
  'M404 254C400.6 254.7 377 259.9 370 261C363 262.1 341.2 264.7 334 265C326.8 265.3 305.2 264.5 298 264C290.8 263.5 269.4 260.8 262 260C254.6 259.2 231.8 256.8 224 256C216.2 255.2 192 252.6 184 252C176 251.4 152 250.6 144 250C136 249.4 112.6 246.8 104 246C95.4 245.2 62.6 242.4 58 242';
const RETREAT_ROUTE =
  'M238 601C233 602.2 218.3 605.8 208 608C197.7 610.2 186.7 612.3 176 614C165.3 615.7 154.7 617.2 144 618C133.3 618.8 122.3 619.3 112 619C101.7 618.7 91 617.2 82 616C73 614.8 62 612.7 58 612';

const OAR_X = [-18, -14, -10, -6, -2, 2, 6, 10, 14, 18];
const SKERRY_OAR_X = [-11, -6, -1, 4];

const fade = (visible: boolean, extra?: CSSProperties): CSSProperties => ({
  opacity: visible ? 1 : 0,
  transition: 'opacity 0.55s ease',
  pointerEvents: 'none',
  ...extra,
});

function Ship({
  kind,
  x,
  y,
  rot = 0,
  scale = 0.62,
  opacity,
}: {
  kind: 'galley' | 'skerry' | 'frigate' | 'flagship';
  x: number;
  y: number;
  rot?: number;
  scale?: number;
  opacity?: number;
}) {
  return (
    <use
      href={`#gs-${kind}`}
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}
      opacity={opacity}
    />
  );
}

function FleetLabel({
  x,
  y,
  kicker,
  sub,
  tone = 'gold',
  badge,
}: {
  x: number;
  y: number;
  kicker: string;
  sub: string;
  tone?: 'gold' | 'blue' | 'ink' | 'wine';
  badge?: 'rus' | 'swe';
}) {
  const kickerFill = tone === 'blue' ? SWE : tone === 'wine' ? '#8a3438' : tone === 'ink' ? '#7a3a2c' : '#8e4a2f';
  const subFill = '#3a332b';
  const halo = PAPER;
  return (
    <g pointerEvents="none" textAnchor="middle" fontFamily="'Golos Text', sans-serif">
      {badge && (
        <use
          href={badge === 'rus' ? '#gs-badge-rus' : '#gs-badge-swe'}
          transform={`translate(${x} ${y - 34})`}
        />
      )}
      <text
        x={x}
        y={y}
        fill={kickerFill}
        fontFamily="'JetBrains Mono', monospace"
        fontSize="9.5"
        fontWeight="500"
        letterSpacing="1.5"
        stroke={halo}
        strokeWidth={3.2}
        strokeOpacity={0.88}
        paintOrder="stroke"
      >
        {kicker}
      </text>
      <text
        x={x}
        y={y + 17}
        fill={subFill}
        fontSize="11.5"
        fontWeight={tone === 'ink' ? 500 : 400}
        stroke={halo}
        strokeWidth={3.2}
        strokeOpacity={0.86}
        paintOrder="stroke"
      >
        {sub}
      </text>
    </g>
  );
}

/** Шведский отряд Эреншёльда в бухте Риилахти (прам и суда прикрытия). */
function EhrenskoldDetachment({ dim = false }: { dim?: boolean }) {
  const o = dim ? 0.82 : 1;
  return (
    <g opacity={o}>
      <Ship kind="flagship" x={582} y={188} rot={-4} scale={0.78} />
      <Ship kind="skerry" x={521} y={180} rot={-6} scale={0.82} />
      <Ship kind="skerry" x={546} y={173} rot={-4} scale={0.82} />
      <Ship kind="skerry" x={548} y={193} rot={2} scale={0.82} />
      <Ship kind="skerry" x={622} y={191} rot={-4} scale={0.82} />
    </g>
  );
}

/** Линейная эскадра Ваттранга к югу от полуострова. */
function SwedishMainFleet({ ships }: { ships: [number, number, number][] }) {
  return (
    <g>
      {ships.map(([x, y, rot], i) => (
        <Ship key={i} kind="frigate" x={x} y={y} rot={rot} scale={0.68} />
      ))}
    </g>
  );
}

function RussianFleet({ ships }: { ships: [number, number, number][] }) {
  return (
    <g>
      {ships.map(([x, y, rot], i) => (
        <Ship key={i} kind="galley" x={x} y={y} rot={rot} scale={0.6} />
      ))}
    </g>
  );
}

const SWE_LINE: [number, number, number][] = [
  [340, 588, -4],
  [430, 574, -2],
  [520, 584, 0],
  [610, 572, -3],
  [700, 582, 2],
];
const SWE_RETREAT: [number, number, number][] = [
  [236, 598, -3],
  [314, 588, -1],
  [394, 598, 0],
  [476, 586, -2],
  [558, 594, 1],
];
const RU_ANCHORAGE: [number, number, number][] = [
  [792, 432, -8],
  [836, 426, -6],
  [880, 432, -8],
  [814, 466, -4],
  [858, 464, -4],
  [902, 468, -2],
];

export function GangutScheme({ stage }: { stage: number }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-labelledby="gangut-scheme-title gangut-scheme-desc"
      className="diagram-svg h-auto w-full"
    >
      <title id="gangut-scheme-title">Карта Гангутского сражения 27 июля 1714 года</title>
      <desc id="gangut-scheme-desc">
        Учебная историческая карта на реальной береговой линии полуострова Ханко: русский гребной флот у Тверминне
        прорывается на вёслах вокруг мыса Гангут в бухту Риилахти и атакует отряд Эреншёльда. Четыре этапа: замысел,
        прорыв, атака, итог.
      </desc>

      <defs>
        {/* --- Sea & land: light museum sheet ----------------------------- */}
        <linearGradient id="gs-sea" x1="0" y1="0" x2="0.75" y2="1">
          <stop offset="0" stopColor="#eef2ec" />
          <stop offset="0.48" stopColor={SEA} />
          <stop offset="1" stopColor="#cfddda" />
        </linearGradient>
        <radialGradient id="gs-sea-light" cx="0.52" cy="0.42" r="0.62">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="0.55" stopColor="#f4f7f2" stopOpacity="0.16" />
          <stop offset="1" stopColor="#c9d7d4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gs-vignette" cx="0.5" cy="0.48" r="0.72">
          <stop offset="0.68" stopColor="#3f3528" stopOpacity="0" />
          <stop offset="1" stopColor="#3f3528" stopOpacity="0.1" />
        </radialGradient>
        <linearGradient id="gs-land" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#f6efe1" />
          <stop offset="0.5" stopColor={LAND} />
          <stop offset="1" stopColor={LAND_DEEP} />
        </linearGradient>
        <pattern id="gs-paper" width="13" height="13" patternUnits="userSpaceOnUse">
          <path d="M0 13L13 0" stroke="#7b6b55" strokeWidth="0.45" opacity="0.16" />
        </pattern>
        <clipPath id="gs-frame-clip">
          <rect x="18" y="18" width={W - 36} height={H - 36} />
        </clipPath>

        {/* --- Ship materials: muted engraved tones ----------------------- */}
        <linearGradient id="gs-hull-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfc69a" />
          <stop offset="0.5" stopColor="#bd996b" />
          <stop offset="1" stopColor="#8e6a43" />
        </linearGradient>
        <linearGradient id="gs-deck-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6ecd6" />
          <stop offset="1" stopColor="#d6c09a" />
        </linearGradient>
        <linearGradient id="gs-hull-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9bec9" />
          <stop offset="0.5" stopColor="#6f8e9f" />
          <stop offset="1" stopColor="#456275" />
        </linearGradient>
        <linearGradient id="gs-hull-flag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a3b8c3" />
          <stop offset="0.5" stopColor="#5e7f92" />
          <stop offset="1" stopColor="#3a5668" />
        </linearGradient>
        <linearGradient id="gs-deck-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1f2ed" />
          <stop offset="1" stopColor="#ccd8da" />
        </linearGradient>
        <linearGradient id="gs-sail" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fbf8ef" />
          <stop offset="1" stopColor="#d8e2df" />
        </linearGradient>
        <linearGradient id="gs-sail-warm" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fcf6e8" />
          <stop offset="1" stopColor="#e4d4b5" />
        </linearGradient>
        <filter id="gs-ship-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="1.2" stdDeviation="1.1" floodColor="#3a2f23" floodOpacity="0.22" />
        </filter>

        {/* --- Arrow markers ---------------------------------------------- */}
        <marker id="gs-arrow-gold" viewBox="0 0 12 12" refX="8.5" refY="6" markerWidth="8.5" markerHeight="8.5" orient="auto-start-reverse">
          <path d="M1.5 1.2L11 6L1.5 10.8L4.4 6Z" fill={GOLD_BRIGHT} />
        </marker>
        <marker id="gs-arrow-gold-sm" viewBox="0 0 12 12" refX="8.5" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1.5 1.2L11 6L1.5 10.8L4.4 6Z" fill={GOLD_BRIGHT} />
        </marker>
        <marker id="gs-arrow-blue" viewBox="0 0 12 12" refX="8.5" refY="6" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse">
          <path d="M1.5 1.2L11 6L1.5 10.8L4.4 6Z" fill={SWE} />
        </marker>

        {/* --- Badges (unit symbols) -------------------------------------- */}
        <g id="gs-badge-rus">
          <path d="M0 -9L9 0L0 9L-9 0Z" fill="#f7f1e5" stroke={GOLD} strokeWidth="1.1" />
          <path d="M0 -4.4L4.4 0L0 4.4L-4.4 0Z" fill={GOLD} />
        </g>
        <g id="gs-badge-swe">
          <path d="M0 -9L8 -5L8 1C8 5 4 8 0 9.6C-4 8 -8 5 -8 1L-8 -5Z" fill="#f7f1e5" stroke={SWE} strokeWidth="1.1" />
          <circle cx="0" cy="0.4" r="2.6" fill={SWE} />
        </g>

        {/* --- Russian rowing galley (top-down, bow +x) -------------------- */}
        <g id="gs-galley">
          <g stroke="#8b7251" strokeWidth="1" strokeLinecap="round" opacity="0.88">
            {OAR_X.map((x) => (
              <g key={x}>
                <line x1={x} y1="-4.6" x2={x - 3.4} y2="-15.4" />
                <ellipse cx={x - 4.4} cy="-16.8" rx="2.6" ry="1.05" fill="#b89a72" stroke="none" />
                <line x1={x} y1="4.6" x2={x - 3.4} y2="15.4" />
                <ellipse cx={x - 4.4} cy="16.8" rx="2.6" ry="1.05" fill="#b89a72" stroke="none" />
              </g>
            ))}
          </g>
          {/* pennant at stern */}
          <path d="M-30 -1.1L-43 -4.2L-39.4 -0.5L-43 3.4L-30 1.1Z" fill="#f4ecd9" stroke="#a8987a" strokeWidth="0.45" />
          <path d="M-41 -2.5L-34 1.4M-41 2L-34 -1.5" stroke="#3f667b" strokeWidth="0.7" fill="none" />
          {/* hull */}
          <path
            d="M-32 -3.2L-22 -5.4L6 -5.8C17 -5.3 27 -2.8 36 0C27 2.8 17 5.3 6 5.8L-22 5.4L-32 3.2Q-35 0 -32 -3.2Z"
            fill="url(#gs-hull-gold)"
            stroke="#5b3f1c"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          {/* deck */}
          <path
            d="M-28 -2.2L-21 -4.1L6 -4.4C16 -4 24 -2 32 0C24 2 16 4 6 4.4L-21 4.1L-28 2.2Q-30 0 -28 -2.2Z"
            fill="url(#gs-deck-gold)"
            opacity="0.95"
          />
          <path d="M-24 -1.3H24M-24 0H26M-24 1.3H24" stroke="#8b6334" strokeWidth="0.42" opacity="0.4" fill="none" />
          {/* stern cabin */}
          <rect x="-31" y="-3.1" width="9" height="6.2" rx="1.2" fill="#b9833f" stroke="#5b3f1c" strokeWidth="0.65" />
          <path d="M-29.5 -1.4H-23.5M-29.5 0H-23.5M-29.5 1.4H-23.5" stroke="#f1d9a8" strokeWidth="0.4" opacity="0.6" />
          {/* mast & lateen sail */}
          <circle cx="4" cy="0" r="1.8" fill="#6b4a24" stroke="#3a2814" strokeWidth="0.45" />
          <line x1="-7" y1="-11" x2="16" y2="11" stroke="#6b4a24" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M-7 -11C1 -15.5 11 -12 16 11C8 8 -1 3 -7 -11Z"
            fill="url(#gs-sail-warm)"
            stroke="#a57d47"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
          <path d="M-2 -8.6C3 -6.6 6 -2.6 8 2.2M10 6.6C11.4 7.8 12.6 9 13.4 10" stroke="#c09a66" strokeWidth="0.45" fill="none" opacity="0.8" />
          {/* bow detail */}
          <path d="M34 0H41" stroke="#d8b57a" strokeWidth="1.1" strokeLinecap="round" />
        </g>

        {/* --- Swedish skerry boat (small rowing/sailing vessel) ------------ */}
        <g id="gs-skerry">
          <g stroke="#54707f" strokeWidth="0.95" strokeLinecap="round" opacity="0.85">
            {SKERRY_OAR_X.map((x) => (
              <g key={x}>
                <line x1={x} y1="-3.2" x2={x - 2.2} y2="-10.4" />
                <line x1={x} y1="3.2" x2={x - 2.2} y2="10.4" />
              </g>
            ))}
          </g>
          <path d="M-16 -0.9L-25 -3L-22.4 -0.2L-25 2.7L-16 0.9Z" fill="#3f667b" stroke="#d4b46a" strokeWidth="0.5" />
          <path
            d="M-17 -2L-11 -3.4L4 -3.6C10 -3.2 15 -1.6 20 0C15 1.6 10 3.2 4 3.6L-11 3.4L-17 2Q-19 0 -17 -2Z"
            fill="url(#gs-hull-blue)"
            stroke="#173549"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <path
            d="M-14 -1.4L-10 -2.4L4 -2.5C9 -2.2 13 -1.2 17 0C13 1.2 9 2.2 4 2.5L-10 2.4L-14 1.4Q-15.5 0 -14 -1.4Z"
            fill="url(#gs-deck-blue)"
            opacity="0.92"
          />
          <circle cx="2" cy="0" r="1.4" fill="#3d2b19" />
          <line x1="0" y1="-9" x2="0" y2="9" stroke="#3d2b19" strokeWidth="1.25" strokeLinecap="round" />
          <path
            d="M0 -9C7 -8 10 -4 9 0C10 4 7 8 0 9C2 4 2 -4 0 -9Z"
            fill="url(#gs-sail)"
            stroke="#5c7c86"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />
          <path d="M3 -5C5 -3 5.6 -1 5.6 0C5.6 1 5 3 3 5" stroke="#7b9aa6" strokeWidth="0.4" fill="none" />
          <path d="M19 0H24" stroke="#54707f" strokeWidth="1" strokeLinecap="round" />
        </g>

        {/* --- Square sail stack for Swedish sailing ships ------------------ */}
        <g id="gs-sail-stack">
          <line x1="-7" y1="-14.5" x2="-7" y2="14.5" stroke="#3d2c1b" strokeWidth="1.35" strokeLinecap="round" />
          <path
            d="M-7 -14.5C4 -13.5 10.5 -7 9.2 0C10.5 7 4 13.5 -7 14.5C-2.4 7 -2.4 -7 -7 -14.5Z"
            fill="url(#gs-sail)"
            stroke="#5c7c86"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          <path d="M-3.4 -11.4C2.6 -8.6 5.4 -3.6 5.2 0M-3.4 11.4C2.6 8.6 5.4 3.6 5.2 0M0.4 -12.4C5.4 -8 7.2 -2.4 7 -0.2" stroke="#7b9aa6" strokeWidth="0.42" fill="none" opacity="0.8" />
          <line x1="-2.4" y1="-10" x2="-2.4" y2="10" stroke="#3d2c1b" strokeWidth="1.15" strokeLinecap="round" />
          <path
            d="M-2.4 -10C5 -9.2 9.4 -5.2 8.4 0C9.4 5.2 5 9.2 -2.4 10C1.2 5 1.2 -5 -2.4 -10Z"
            fill="url(#gs-sail)"
            stroke="#5c7c86"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
          <path d="M1.2 -6.8C4.4 -4.4 5.8 -1.4 5.6 0" stroke="#7b9aa6" strokeWidth="0.4" fill="none" opacity="0.8" />
        </g>

        {/* --- Swedish frigate / ship of the line (bow +x) ------------------ */}
        <g id="gs-frigate">
          {/* rigging */}
          <g stroke="#66818e" strokeWidth="0.45" opacity="0.5" fill="none">
            <path d="M44 0L54 0" stroke="#7c6a51" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M53 0L25 -8M53 0L25 8M18 -8L-8 -8M18 8L-8 8M0 -8L-22 -8M0 8L-22 8M18 0L0 0" />
          </g>
          {/* stern flag */}
          <line x1="-36" y1="0" x2="-40" y2="0" stroke="#7c6a51" strokeWidth="1" />
          <path d="M-40 -0.9C-45 -4.2 -51 -4.2 -56 -1.5L-56 3C-51 0.3 -45 0.3 -40 1.7Z" fill="#3f667b" stroke="#16364b" strokeWidth="0.5" />
          <path d="M-48 -3L-48 2M-55 0.6C-50 -1.5 -45 -1.5 -41 0.2" stroke="#d3ae58" strokeWidth="1.2" fill="none" />
          {/* hull */}
          <path
            d="M-36 -5.5L-29 -8.2L-8 -9.4L14 -8.8C28 -7.2 38 -3.8 44 0C38 3.8 28 7.2 14 8.8L-8 9.4L-29 8.2L-36 5.5Q-40 0 -36 -5.5Z"
            fill="url(#gs-hull-blue)"
            stroke="#173549"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* deck */}
          <path
            d="M-31 -3.8L-26 -5.8L-8 -6.7L14 -6.2C26 -5 34 -2.6 39 0C34 2.6 26 5 14 6.2L-8 6.7L-26 5.8L-31 3.8Q-33 0 -31 -3.8Z"
            fill="url(#gs-deck-blue)"
            opacity="0.93"
          />
          <path d="M-27 -2.2H34M-27 0H36M-27 2.2H34" stroke="#5d7f91" strokeWidth="0.4" opacity="0.35" fill="none" />
          {/* gun ports */}
          <g fill="#102a3a" stroke="#e2c78e" strokeWidth="0.35">
            {[-22, -13, -4, 5, 14, 23, 31].map((x) => (
              <g key={x}>
                <rect x={x} y="-8.3" width="2.4" height="1.9" />
                <rect x={x} y="6.4" width="2.4" height="1.9" />
              </g>
            ))}
          </g>
          {/* stern gallery */}
          <rect x="-38.5" y="-5.2" width="8.5" height="10.4" rx="1" fill="#2f5f79" stroke="#dfc086" strokeWidth="0.7" />
          <path d="M-36.5 -3.2H-32M-36.5 0H-32M-36.5 3.2H-32" stroke="#e9cf98" strokeWidth="0.55" opacity="0.8" />
          {/* masts & sails */}
          <use href="#gs-sail-stack" transform="translate(0 0)" />
          <use href="#gs-sail-stack" transform="translate(17 0) scale(0.82)" />
          <use href="#gs-sail-stack" transform="translate(-17 0) scale(0.58)" />
          <g fill="#3d2b19" stroke="#e3c486" strokeWidth="0.5">
            <circle cx="18" cy="0" r="2" />
            <circle cx="0" cy="0" r="2.2" />
            <circle cx="-17" cy="0" r="1.8" />
          </g>
        </g>

        {/* --- Swedish flagship — praam "Elephant" -------------------------- */}
        <g id="gs-flagship">
          <g stroke="#6b8694" strokeWidth="0.45" opacity="0.5" fill="none">
            <path d="M42 0L52 0" stroke="#a8844f" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M51 0L24 -8M51 0L24 8M18 -9L-8 -9M18 9L-8 9M2 -10L-16 -9M2 10L-16 9" />
          </g>
          {/* commander's triple-tailed flag */}
          <line x1="-35" y1="0" x2="-40" y2="0" stroke="#a8844f" strokeWidth="1.1" />
          <path
            d="M-40 -1C-46 -5 -54 -5 -63 -2L-58 0.2L-63 3.4C-54 1.2 -46 1.2 -40 2.6Z"
            fill="#3f667b"
            stroke="#b9975e"
            strokeWidth="0.55"
          />
          <path d="M-51 -3.4L-51 2.6M-62 0.8C-56 -1.8 -50 -1.8 -45 0.2" stroke="#d3ae58" strokeWidth="1.35" fill="none" />
          {/* hull */}
          <path
            d="M-35 -7L-27 -10L-4 -11.4L16 -10.2C28 -8 37 -4.2 42 0C37 4.2 28 8 16 10.2L-4 11.4L-27 10L-35 7Q-40 0 -35 -7Z"
            fill="url(#gs-hull-flag)"
            stroke="#a8844f"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M-32 -5.2L-26 -7.6L-4 -8.8L15 -7.8C25 -6 33 -3.2 37.5 0C33 3.2 25 6 15 7.8L-4 8.8L-26 7.6L-32 5.2Q-35 0 -32 -5.2Z"
            fill="none"
            stroke="#f0d391"
            strokeWidth="0.5"
            opacity="0.65"
          />
          <path
            d="M-29 -5.2L-23 -7.4L-4 -8.5L14 -7.5C25 -5.8 32 -3 36.5 0C32 3 25 5.8 14 7.5L-4 8.5L-23 7.4L-29 5.2Q-32 0 -29 -5.2Z"
            fill="url(#gs-deck-gold)"
            opacity="0.94"
          />
          <path d="M-25 -3.2H31M-25 0H33M-25 3.2H31" stroke="#7c5a30" strokeWidth="0.42" opacity="0.38" fill="none" />
          {/* heavy gun ports */}
          <g fill="#102a3a" stroke="#b9975e" strokeWidth="0.4">
            {[-19, -10, -1, 8, 17, 26].map((x) => (
              <g key={x}>
                <rect x={x} y="-10" width="2.8" height="2.2" />
                <rect x={x} y="7.8" width="2.8" height="2.2" />
              </g>
            ))}
          </g>
          {/* stern castle */}
          <rect x="-39" y="-6.6" width="9.5" height="13.2" rx="1.1" fill="#234a62" stroke="#b9975e" strokeWidth="0.75" />
          <path d="M-36.8 -4.2H-32M-36.8 -1.2H-32M-36.8 1.8H-32M-36.8 4.6H-32" stroke="#f0d391" strokeWidth="0.55" opacity="0.85" />
          <use href="#gs-sail-stack" transform="translate(2 0) scale(0.92)" />
          <use href="#gs-sail-stack" transform="translate(18 0) scale(0.72)" />
          <use href="#gs-sail-stack" transform="translate(-14 0) scale(0.55)" />
          <g fill="#3d2b19" stroke="#b9975e" strokeWidth="0.55">
            <circle cx="19" cy="0" r="2" />
            <circle cx="2" cy="0" r="2.3" />
            <circle cx="-14" cy="0" r="1.8" />
          </g>
        </g>
      </defs>

      {/* ============================ SEA ================================ */}
      <rect width={W} height={H} fill="url(#gs-sea)" />
      <rect width={W} height={H} fill="url(#gs-sea-light)" />

      {/* Fine engraved water lines: quiet vector texture, no raster grain */}
      <g clipPath="url(#gs-frame-clip)" stroke={SWE} strokeOpacity="0.065" strokeWidth="0.7" fill="none">
        {Array.from({ length: 24 }, (_, i) => {
          const y = 56 + i * 27;
          return <path key={i} d={`M18 ${y}Q150 ${y - 5} 300 ${y}T600 ${y}T900 ${y}T1182 ${y}`} />;
        })}
      </g>

      {/* Rhumb lines (portolan style) */}
      <g clipPath="url(#gs-frame-clip)" stroke={GOLD} strokeWidth="0.5" opacity="0.075" fill="none">
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i * Math.PI) / 8;
          return (
            <line
              key={i}
              x1="1088"
              y1="512"
              x2={1088 + Math.cos(a) * 1400}
              y2={512 + Math.sin(a) * 1400}
            />
          );
        })}
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4 + 0.2;
          return (
            <line
              key={`s${i}`}
              x1="1052"
              y1="86"
              x2={1052 + Math.cos(a) * 1200}
              y2={86 + Math.sin(a) * 1200}
            />
          );
        })}
      </g>

      {/* Fine coordinate grid */}
      <g clipPath="url(#gs-frame-clip)" stroke={LINE} strokeOpacity="0.2" strokeWidth="0.55" fill="none">
        {[22.9, 22.95, 23.0, 23.05, 23.1, 23.15, 23.2, 23.25, 23.3, 23.35, 23.4].map((lon) => (
          <line key={lon} x1={GANGUT_X(lon)} y1="18" x2={GANGUT_X(lon)} y2={H - 18} />
        ))}
        {[59.78, 59.8, 59.82, 59.84, 59.86, 59.88, 59.9, 59.92].map((lat) => (
          <line key={lat} x1="18" y1={GANGUT_Y(lat)} x2={W - 18} y2={GANGUT_Y(lat)} />
        ))}
      </g>

      {/* ============================ LAND =============================== */}
      <g>
        {/* Shallow-water halo along every coast */}
        <g fill="none" stroke="#8aaeab" strokeLinecap="round" strokeLinejoin="round">
          <path d={MAINLAND_COAST_PATH} strokeWidth="12" strokeOpacity="0.14" />
          <path d={MAINLAND_COAST_PATH} strokeWidth="5.5" strokeOpacity="0.16" />
          <path d={SKERRIES_PATH} strokeWidth="4.5" strokeOpacity="0.12" />
          {ISLANDS.map((isl, i) => (
            <path key={i} d={isl.d} strokeWidth={isl.km2 > 0.4 ? 8 : 4.5} strokeOpacity="0.13" />
          ))}
        </g>

        {/* Skerries and large islands */}
        <path d={SKERRIES_PATH} fill="#e6dac2" stroke="#7b6b55" strokeWidth="0.45" strokeLinejoin="round" opacity="0.96" />
        {ISLANDS.map((isl, i) => (
          <path
            key={i}
            d={isl.d}
            fill="url(#gs-land)"
            stroke="#6f604b"
            strokeWidth={isl.km2 > 0.4 ? 0.9 : 0.6}
            strokeLinejoin="round"
          />
        ))}
        <path d={SKERRIES_PATH} fill="url(#gs-paper)" opacity="0.3" />
        {ISLANDS.map((isl, i) => (
          <path key={`t${i}`} d={isl.d} fill="url(#gs-paper)" opacity="0.32" />
        ))}

        {/* Mainland with the Hanko peninsula */}
        <path d={MAINLAND_PATH} fill="url(#gs-land)" />
        <path d={MAINLAND_PATH} fill="url(#gs-paper)" opacity="0.34" />
        <path d={MAINLAND_COAST_PATH} fill="none" stroke="#4b4033" strokeWidth="1.2" strokeLinejoin="round" />
        <path d={MAINLAND_COAST_PATH} fill="none" stroke="#a08b6d" strokeWidth="2.2" strokeOpacity="0.24" />

        {/* Subtle engraved relief on the peninsula */}
        <g fill="none" stroke="#8a7353" strokeOpacity="0.24" strokeWidth="0.9" strokeLinecap="round">
          <path d="M455 305C500 292 552 294 598 304C628 310 652 300 676 288" />
          <path d="M430 322C482 310 540 314 592 324C628 330 664 320 696 306" />
          <path d="M365 355C410 342 458 348 505 358C548 366 590 360 632 350" />
          <path d="M520 382C560 374 606 378 648 388C676 394 700 390 724 382" />
          <path d="M680 252C704 240 730 244 752 258C768 268 782 272 798 268" />
          <path d="M300 404C332 394 362 398 390 408C410 414 426 414 442 408" />
        </g>
        <g fill="none" stroke="#6f5937" strokeOpacity="0.38" strokeWidth="0.75" strokeLinecap="round">
          {/* tiny forest / marsh marks */}
          {[
            [470, 372],
            [486, 380],
            [502, 374],
            [640, 292],
            [656, 298],
            [672, 290],
            [590, 398],
            [606, 404],
            [622, 396],
            [360, 330],
            [376, 336],
          ].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 3.4} ${y + 2.4}L${x} ${y - 4}L${x + 3.4} ${y + 2.4}`} />
              <path d={`M${x} ${y - 1.2}V${y + 2.6}`} />
            </g>
          ))}
        </g>
      </g>

      {/* Coordinate labels on the inner frame */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="8.2" fill={INK_SOFT} opacity="0.68" pointerEvents="none">
        {(
          [
            [22.9, '22°54′'],
            [23.0, '23°00′'],
            [23.1, '23°06′'],
            [23.2, '23°12′'],
            [23.3, '23°18′'],
            [23.4, '23°24′'],
          ] as [number, string][]
        ).map(([lon, txt]) => (
          <text key={lon} x={GANGUT_X(lon)} y="32" textAnchor="middle">
            {txt} в. д.
          </text>
        ))}
        {(
          [
            [59.8, '59°48′'],
            [59.86, '59°52′'],
            [59.92, '59°55′'],
          ] as [number, string][]
        ).map(([lat, txt]) => (
          <g key={lat}>
            <text x="25" y={GANGUT_Y(lat) - 4}>
              {txt}
            </text>
            <text x={W - 25} y={GANGUT_Y(lat) - 4} textAnchor="end">
              {txt}
            </text>
          </g>
        ))}
      </g>

      {/* ====================== GEOGRAPHIC LABELS ======================== */}
      <g pointerEvents="none">
        {/* Finland mainland */}
        <text
          x="770"
          y="48"
          textAnchor="middle"
          fontFamily="'Golos Text', sans-serif"
          fontSize="13.5"
          fontWeight="600"
          letterSpacing="3.2"
          fill={INK}
          opacity="0.78"
        >
          МАТЕРИК · ФИНЛЯНДИЯ
        </text>

        {/* Hanko peninsula */}
        <text
          x="512"
          y="352"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', serif"
          fontSize="24"
          fontWeight="700"
          letterSpacing="4.4"
          fill={INK}
          opacity="0.9"
        >
          ПОЛУОСТРОВ ХАНКО
        </text>
        <text
          x="512"
          y="371"
          textAnchor="middle"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="9.6"
          fontWeight="500"
          letterSpacing="3.4"
          fill={INK_SOFT}
          opacity="0.85"
        >
          ГАНГУТ · ГАНГЕ-УДД
        </text>

        {/* Cape Gangut */}
        <text x="28" y="424" fill={GOLD} fontFamily="'JetBrains Mono', monospace" fontSize="8.6" letterSpacing="2.4" opacity="0.9">
          МЫС
        </text>
        <text
          x="26"
          y="452"
          fill={INK}
          fontFamily="'Cormorant Garamond', serif"
          fontStyle="italic"
          fontWeight="600"
          fontSize="27"
          stroke={PAPER}
          strokeWidth="3.4"
          strokeOpacity="0.85"
          paintOrder="stroke"
        >
          Гангут
        </text>
        <path d="M104 436L124 496" stroke={GOLD} strokeWidth="0.9" strokeDasharray="2 3" opacity="0.7" fill="none" />
        <circle cx="124" cy="496" r="2.1" fill={GOLD} opacity="0.9" />

        {/* Tverminne */}
        <circle cx="722" cy="380" r="3.1" fill={INK} stroke={PAPER} strokeWidth="1.1" />
        <text
          x="712"
          y="371"
          textAnchor="end"
          fontFamily="'Golos Text', sans-serif"
          fontSize="12.8"
          fontWeight="600"
          fill={INK}
          stroke={PAPER}
          strokeWidth="2.8"
          paintOrder="stroke"
        >
          Тверминне
        </text>

        {/* Riilahti bay */}
        <text
          x="318"
          y="196"
          textAnchor="middle"
          fill={GOLD}
          fontFamily="'JetBrains Mono', monospace"
          fontSize="9"
          letterSpacing="3.4"
          stroke={PAPER}
          strokeWidth="3"
          strokeOpacity="0.88"
          paintOrder="stroke"
          opacity="0.95"
        >
          БУХТА
        </text>
        <text
          x="318"
          y="225"
          textAnchor="middle"
          fill={INK}
          fontFamily="'Cormorant Garamond', serif"
          fontStyle="italic"
          fontWeight="600"
          fontSize="30"
          stroke={PAPER}
          strokeWidth="3.6"
          strokeOpacity="0.86"
          paintOrder="stroke"
          opacity="0.98"
        >
          Риилахти
        </text>

        {/* Baltic Sea */}
        <text
          x="480"
          y="677"
          textAnchor="middle"
          fill={SWE}
          fontFamily="'Golos Text', sans-serif"
          fontSize="9.6"
          fontWeight="500"
          letterSpacing="5.6"
          opacity="0.62"
        >
          БАЛТИЙСКОЕ МОРЕ
        </text>
      </g>

      {/* ============================ STAGE 0 ============================ */}
      <g data-stage="0" style={fade(stage === 0)}>
        {/* Portage across the narrowest neck */}
        <g>
          <path d="M193 456L193 358" fill="none" stroke={GOLD} strokeWidth="2.2" strokeDasharray="4 5" markerEnd="url(#gs-arrow-gold-sm)" />
          {[446, 428, 410, 392, 374].map((y) => (
            <line key={y} x1="188" y1={y} x2="198" y2={y} stroke={GOLD} strokeWidth="0.8" opacity="0.65" />
          ))}
          <path d="M140 330L186 384" stroke={GOLD} strokeWidth="0.85" strokeDasharray="2 3" fill="none" opacity="0.65" />
          <text x="26" y="316" fill={GOLD} fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="1.7">
            ПЕРЕВОЛОКА
          </text>
          <text
            x="26"
            y="338"
            fill={INK}
            fontFamily="'Cormorant Garamond', serif"
            fontStyle="italic"
            fontWeight="600"
            fontSize="20"
            stroke={PAPER}
            strokeWidth="3.2"
            strokeOpacity="0.88"
            paintOrder="stroke"
          >
            ≈ 2,5 км по суше
          </text>
        </g>

        {/* Russian fleet at Tverminne */}
        <g filter="url(#gs-ship-shadow)">
          <RussianFleet ships={RU_ANCHORAGE} />
        </g>
        <FleetLabel
          x={856}
          y={534}
          badge="rus"
          kicker="РУССКИЙ ГРЕБНОЙ ФЛОТ"
          sub="Ф. М. Апраксин · шаутбенахт Пётр Михайлов"
        />

        {/* Swedish main fleet to the south */}
        <g filter="url(#gs-ship-shadow)">
          <SwedishMainFleet ships={SWE_LINE} />
        </g>
        <FleetLabel
          x={540}
          y={620}
          badge="swe"
          tone="blue"
          kicker="ГЛАВНЫЕ СИЛЫ ШВЕДСКОГО ФЛОТА"
          sub="адмирал Густав Ваттранг · линейные корабли и фрегаты"
        />

        {/* Ehrenskiöld's detachment in Riilahti bay */}
        <g filter="url(#gs-ship-shadow)">
          <EhrenskoldDetachment />
        </g>
        <path d="M584 226L582 198" stroke="#7a5a30" strokeWidth="0.9" opacity="0.55" fill="none" />
        <FleetLabel
          x={584}
          y={243}
          tone="ink"
          kicker="ОТРЯД Н. ЭРЕНШЁЛЬДА · 10 СУДОВ"
          sub="прам «Элефант», 6 галер, шхерботы"
        />
      </g>

      {/* ============================ STAGE 1 ============================ */}
      <g data-stage="1" style={fade(stage === 1)}>
        {/* Route around the cape into the bay */}
        <path d={ROUTE_MAIN} fill="none" stroke={GOLD} strokeWidth="8" strokeOpacity="0.13" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={ROUTE_MAIN}
          fill="none"
          stroke={GOLD_BRIGHT}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#gs-arrow-gold)"
        />

        {/* Vanguard of Zmaevich and the second detachment */}
        <g filter="url(#gs-ship-shadow)">
          <RussianFleet
            ships={[
              [744, 509, 184],
              [672, 515, 183],
              [600, 518, 181],
              [528, 521, 185],
              [452, 530, 196],
              [386, 548, 184],
              [296, 549, 183],
              [142, 600, 200],
              [95, 560, 264],
              [106, 464, 300],
              [150, 390, 292],
              [214, 340, 286],
              [292, 322, 287],
              [336, 299, 302],
              [398, 238, 288],
            ]}
          />
          <RussianFleet ships={RU_ANCHORAGE.slice(0, 4)} />
        </g>

        {/* Grounded galley "Konfai" */}
        <g>
          <path d="M318 436L318 454" stroke="#8a3438" strokeWidth="1" strokeDasharray="2 3" fill="none" opacity="0.85" />
          <text
            x="286"
            y="405"
            textAnchor="start"
            fill="#7a2f2f"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="8.6"
            letterSpacing="1.5"
            stroke={PAPER}
            strokeWidth="3"
            strokeOpacity="0.86"
            paintOrder="stroke"
          >
            ПОТЕРЯННАЯ СКАМПАВЕЯ
          </text>
          <text
            x="286"
            y="428"
            fill="#5a1f22"
            fontFamily="'Cormorant Garamond', serif"
            fontStyle="italic"
            fontWeight="600"
            fontSize="19"
            stroke={PAPER}
            strokeWidth="3"
            strokeOpacity="0.82"
            paintOrder="stroke"
          >
            «Конфай» села на мель
          </text>
          <g transform="translate(318 466)">
            <circle r="9.5" fill="#7a3036" stroke="#8a3438" strokeWidth="1.4" />
            <path d="M-4.2 -4.2L4.2 4.2M4.2 -4.2L-4.2 4.2" stroke="#f7f1e5" strokeWidth="1.7" strokeLinecap="round" />
          </g>
        </g>

        {/* Calm mark */}
        <g>
          <g transform="translate(812 578)" fill="none" stroke={SWE} strokeWidth="1.3" strokeLinecap="round" opacity="0.8">
            <path d="M-18 -6C-12 -10 -6 -2 0 -6C6 -10 12 -2 18 -6" />
            <path d="M-14 1C-9 -2.5 -4 4 1 1C6 -2.5 11 4 15 1" />
            <path d="M-9 8C-5 5.2 -1 10 3.5 8C7 6 10 9.5 12 8.6" />
          </g>
          <text
            x="812"
            y="607"
            textAnchor="middle"
            fill={SWE}
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9"
            letterSpacing="2"
            stroke={PAPER}
            strokeWidth="3"
            strokeOpacity="0.88"
            paintOrder="stroke"
          >
            БЕЗВЕТРИЕ
          </text>
          <text
            x="812"
            y="622"
            textAnchor="middle"
            fill={INK}
            fontFamily="'Golos Text', sans-serif"
            fontSize="10.5"
            opacity="0.88"
            stroke={PAPER}
            strokeWidth="3"
            strokeOpacity="0.86"
            paintOrder="stroke"
          >
            парусники Ваттранга неподвижны
          </text>
        </g>

        {/* Swedish fleets remain in place */}
        <g filter="url(#gs-ship-shadow)">
          <SwedishMainFleet ships={SWE_LINE} />
          <EhrenskoldDetachment />
        </g>
        <FleetLabel
          x={856}
          y={534}
          badge="rus"
          kicker="РУССКИЙ ГРЕБНОЙ ФЛОТ"
          sub="авангард М. Х. Змаевича · 20 галер, затем 15"
        />
        <FleetLabel
          x={540}
          y={620}
          badge="swe"
          tone="blue"
          kicker="ГЛАВНЫЕ СИЛЫ ШВЕДСКОГО ФЛОТА"
          sub="адмирал Густав Ваттранг · линейные корабли и фрегаты"
        />
        <path d="M584 226L582 198" stroke="#7a5a30" strokeWidth="0.9" opacity="0.55" fill="none" />
        <FleetLabel
          x={584}
          y={243}
          tone="ink"
          kicker="ОТРЯД Н. ЭРЕНШЁЛЬДА · 10 СУДОВ"
          sub="прам «Элефант», 6 галер, шхерботы"
        />
      </g>

      {/* ============================ STAGE 2 ============================ */}
      <g data-stage="2" style={fade(stage === 2)}>
        {/* Main forces break through around the cape */}
        <path d={ROUTE_MAIN} fill="none" stroke={GOLD} strokeWidth="8" strokeOpacity="0.13" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={ROUTE_MAIN}
          fill="none"
          stroke={GOLD_BRIGHT}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#gs-arrow-gold)"
        />

        {/* Main forces along the route and boarding the detachment */}
        <g filter="url(#gs-ship-shadow)">
          <RussianFleet
            ships={[
              [714, 512, 183],
              [640, 516, 182],
              [566, 519, 184],
              [494, 524, 187],
              [422, 535, 202],
              [350, 548, 184],
              [270, 556, 190],
              [146, 602, 198],
              [94, 548, 262],
              [114, 448, 304],
              [176, 360, 308],
              [254, 330, 286],
              [338, 292, 298],
              [398, 250, 278],
            ]}
          />
          <RussianFleet ships={[[510, 190, 4]]} />
        </g>

        {/* Attack arrows inside Riilahti bay (over the ships for clarity) */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={ATTACK_FRONT} stroke="#e7c9b7" strokeWidth="9" strokeOpacity="0.55" />
          <path d={ATTACK_FRONT} stroke="#a3422a" strokeWidth="3" markerEnd="url(#gs-arrow-gold)" />
          <path d={ATTACK_FLANK} stroke="#e7c9b7" strokeWidth="9" strokeOpacity="0.55" />
          <path d={ATTACK_FLANK} stroke="#a3422a" strokeWidth="2.8" strokeDasharray="8 5" markerEnd="url(#gs-arrow-gold)" />
        </g>

        {/* Swedish fleets hold their positions */}
        <g filter="url(#gs-ship-shadow)">
          <SwedishMainFleet ships={SWE_LINE} />
          <EhrenskoldDetachment />
        </g>
        <path d="M584 226L582 198" stroke="#7a5a30" strokeWidth="0.9" opacity="0.55" fill="none" />
        <FleetLabel
          x={584}
          y={243}
          tone="ink"
          kicker="ОТРЯД Н. ЭРЕНШЁЛЬДА · 10 СУДОВ"
          sub="прам «Элефант», 6 галер, шхерботы"
        />
        <FleetLabel
          x={306}
          y={252}
          kicker="27 ИЮЛЯ · ОКОЛО 14:00"
          sub="удар с фронта и охват флангов"
        />
        <FleetLabel
          x={540}
          y={620}
          badge="swe"
          tone="blue"
          kicker="ГЛАВНЫЕ СИЛЫ ШВЕДСКОГО ФЛОТА"
          sub="адмирал Густав Ваттранг · линейные корабли и фрегаты"
        />
      </g>

      {/* ============================ STAGE 3 ============================ */}
      <g data-stage="3" style={fade(stage === 3)}>
        {/* Captured detachment zone */}
        <g transform="rotate(-3 580 183)">
          <ellipse cx="580" cy="183" rx="94" ry="38" fill={GOLD} fillOpacity="0.06" stroke={GOLD_BRIGHT} strokeWidth="1.7" strokeDasharray="7 5" />
        </g>
        <g filter="url(#gs-ship-shadow)">
          <EhrenskoldDetachment dim />
        </g>
        <g transform="translate(672 156)">
          <path d="M-9 -9L9 9M9 -9L-9 9" stroke={GOLD_BRIGHT} strokeWidth="2.2" strokeLinecap="round" />
          <circle r="6.5" fill="#f7f1e5" stroke={GOLD_BRIGHT} strokeWidth="1.2" />
          <circle r="1.8" fill={GOLD_BRIGHT} />
        </g>
        <text
          x={608}
          y={238}
          textAnchor="middle"
          fill="#7a3a2c"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="9.2"
          fontWeight="500"
          letterSpacing="1.8"
        >
          ИТОГ СРАЖЕНИЯ
        </text>
        <text
          x={608}
          y={262}
          textAnchor="middle"
          fill="#3d2a1a"
          fontFamily="'Cormorant Garamond', serif"
          fontWeight="700"
          fontSize="20"
          letterSpacing="1.2"
        >
          ОТРЯД ЭРЕНШЁЛЬДА
        </text>
        <text
          x={608}
          y={284}
          textAnchor="middle"
          fill="#7c2a2e"
          fontFamily="'Cormorant Garamond', serif"
          fontWeight="700"
          fontSize="20"
          letterSpacing="2.2"
        >
          ЗАХВАЧЕН
        </text>
        <text
          x={608}
          y={302}
          textAnchor="middle"
          fill="#3b2d1c"
          fontFamily="'Golos Text', sans-serif"
          fontSize="11.3"
          fontWeight="500"
        >
          все 10 судов, включая прам «Элефант»
        </text>

        {/* The road to Åland is open */}
        <path d={WEST_ROUTE} fill="none" stroke={GOLD} strokeWidth="8" strokeOpacity="0.13" strokeLinecap="round" />
        <path
          d={WEST_ROUTE}
          fill="none"
          stroke={GOLD_BRIGHT}
          strokeWidth="2.6"
          strokeLinecap="round"
          markerEnd="url(#gs-arrow-gold)"
        />
        <g filter="url(#gs-ship-shadow)">
          <RussianFleet
            ships={[
              [446, 214, 192],
              [372, 256, 184],
              [318, 262, 182],
              [264, 256, 184],
              [192, 252, 186],
              [504, 204, 192],
            ]}
          />
        </g>
        <FleetLabel x={212} y={288} kicker="ПУТЬ ОТКРЫТ" sub="к Аландским островам" />

        {/* Swedish main fleet retreats west */}
        <path d={RETREAT_ROUTE} fill="none" stroke={SWE} strokeWidth="2.2" strokeDasharray="8 6" markerEnd="url(#gs-arrow-blue)" opacity="0.9" />
        <g filter="url(#gs-ship-shadow)">
          <SwedishMainFleet ships={SWE_RETREAT} />
        </g>
        <FleetLabel x={330} y={620} tone="blue" kicker="ОТХОД ГЛАВНЫХ СИЛ ШВЕДОВ" sub="на запад, к Аландским островам" />
      </g>

      {/* ==================== COMPASS, SCALE, FRAME ====================== */}
      <g pointerEvents="none">
        {/* Vector compass rose: restrained engraved star, no raster texture */}
        <g transform="translate(1070 512)" opacity="0.9" fill="none">
          <circle r="42" stroke={INK_SOFT} strokeWidth="0.8" opacity="0.45" />
          <circle r="34" stroke={INK_SOFT} strokeWidth="0.55" opacity="0.32" strokeDasharray="2 3" />
          <path d="M0 -38L6 -6L0 0L-6 -6Z" fill={GOLD} stroke="none" />
          <path d="M0 38L6 6L0 0L-6 6Z" fill={SWE} stroke="none" opacity="0.72" />
          <path d="M38 0L6 -6L0 0L6 6Z" fill={INK_SOFT} stroke="none" opacity="0.5" />
          <path d="M-38 0L-6 6L0 0L-6 -6Z" fill={INK_SOFT} stroke="none" opacity="0.5" />
          <path d="M27 -27L6 -3M-27 27L-6 3M27 27L3 6M-27 -27L-3 -6" stroke={INK_SOFT} strokeWidth="0.7" opacity="0.55" />
          <text
            x="0"
            y="-48"
            textAnchor="middle"
            fontFamily="'Cormorant Garamond', serif"
            fontStyle="italic"
            fontSize="15"
            fill={INK}
          >
            N
          </text>
        </g>

        {/* Scale bar: 2 km at the map's true latitude scale */}
        <g transform="translate(758 640)">
          <text x="0" y="0" fill={GOLD} fontFamily="'JetBrains Mono', monospace" fontSize="7.6" letterSpacing="1.5" opacity="0.7">
            МАСШТАБ
          </text>
          <rect x="0" y="8" width="36.4" height="3.6" fill={GOLD} opacity="0.85" />
          <rect x="36.4" y="8" width="36.4" height="3.6" fill="none" stroke={GOLD} strokeWidth="0.7" opacity="0.85" />
          {[0, 36.4, 72.8].map((x) => (
            <line key={x} x1={x} y1="6.5" x2={x} y2="13.5" stroke={GOLD} strokeWidth="0.7" opacity="0.85" />
          ))}
          <g fill={INK} fontFamily="'JetBrains Mono', monospace" fontSize="7.4" opacity="0.82">
            <text x="0" y="23" textAnchor="middle">
              0
            </text>
            <text x="36.4" y="23" textAnchor="middle">
              1
            </text>
            <text x="72.8" y="23" textAnchor="middle">
              2 км
            </text>
          </g>
        </g>

        {/* Notes & attribution */}
        <text
          x={W - 24}
          y="647"
          textAnchor="end"
          fill={GOLD}
          fontFamily="'JetBrains Mono', monospace"
          fontSize="7.6"
          letterSpacing="1.1"
          opacity="0.7"
        >
          УЧЕБНАЯ РЕКОНСТРУКЦИЯ · ПОЛОЖЕНИЕ СТОРОН УСЛОВНО
        </text>
        <text
          x={W - 24}
          y="663"
          textAnchor="end"
          fill={INK_SOFT}
          fontFamily="'Golos Text', sans-serif"
          fontSize="7.4"
          opacity="0.85"
        >
          Карта: © OpenStreetMap contributors (ODbL) · гравюра: М. Бакуа, Рейксмузеум (CC0)
        </text>

        {/* Soft paper edge & double museum frame */}
        <rect width={W} height={H} fill="url(#gs-vignette)" />
        <rect x="10" y="10" width={W - 20} height={H - 20} fill="none" stroke={LINE} strokeOpacity="0.72" strokeWidth="1.2" />
        <rect x="17" y="17" width={W - 34} height={H - 34} fill="none" stroke={LINE} strokeOpacity="0.34" strokeWidth="0.7" />
        {[
          [10, 10, 1, 1],
          [W - 10, 10, -1, 1],
          [10, H - 10, 1, -1],
          [W - 10, H - 10, -1, -1],
        ].map(([x, y, sx, sy], i) => (
          <g key={i}>
            <path d={`M${x + 18 * sx} ${y}H${x}V${y + 18 * sy}`} fill="none" stroke={GOLD} strokeWidth="1.6" opacity="0.8" />
            <path d={`M${x + 9 * sx} ${y + 6 * sy}H${x + 6 * sx}V${y + 9 * sy}Z`} fill={GOLD} opacity="0.75" />
          </g>
        ))}
      </g>
    </svg>
  );
}
