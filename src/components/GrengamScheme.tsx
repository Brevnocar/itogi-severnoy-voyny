import type { CSSProperties } from 'react';

/**
 * Авторская учебная схема Гренгамского сражения (27 июля / 7 августа 1720 г.).
 * Пролив Ледусунд, остров Гренгам (Гранхамн), острова Флисё, Фёглё и Лемланд.
 * Композиция и ракурс отличаются от схемы Гангута; стиль условных обозначений общий.
 */

const GOLD = '#e9c987';
const SWE = '#9cc0d8';
const WINE = '#b64952';
const PAPER = '#f3e8d2';

const fade = (visible: boolean, extra?: CSSProperties): CSSProperties => ({
  opacity: visible ? 1 : 0,
  transition: 'opacity 0.5s ease',
  pointerEvents: 'none',
  ...extra,
});

const CAPTURED = [
  { n: 1, x: 592, y: 438, rot: 24, name: 'Стор-Феникс' },
  { n: 2, x: 654, y: 434, rot: 27, name: 'Венкер' },
  { n: 3, x: 716, y: 440, rot: 29, name: 'Кискин' },
  { n: 4, x: 778, y: 454, rot: 33, name: 'Данск-Эрн' },
];

export function GrengamScheme({ stage }: { stage: number }) {
  return (
    <svg
      viewBox="0 0 1200 760"
      role="img"
      aria-labelledby="grengam-scheme-title grengam-scheme-desc"
      className="diagram-svg h-auto w-full"
    >
      <title id="grengam-scheme-title">Схема Гренгамского сражения 27 июля 1720 года</title>
      <desc id="grengam-scheme-desc">
        Учебная схема: русские галеры под командованием М. М. Голицына заманивают шведскую эскадру в мелководный пролив
        у острова Гренгам и захватывают четыре фрегата.
      </desc>

      <defs>
        <linearGradient id="gr-water" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#071c2c" />
          <stop offset="0.5" stopColor="#0b293d" />
          <stop offset="1" stopColor="#071826" />
        </linearGradient>
        <linearGradient id="gr-land" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#e8d6b3" />
          <stop offset="1" stopColor="#c8ad7e" />
        </linearGradient>
        <pattern id="gr-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
          <line x1="0" y1="0" x2="0" y2="12" stroke="#7c6238" strokeWidth="1" opacity="0.22" />
        </pattern>
        <pattern id="gr-shoal" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="6" r="1.2" fill={GOLD} fillOpacity=".38" />
          <circle cx="12" cy="14" r="1" fill={GOLD} fillOpacity=".28" />
        </pattern>
        <radialGradient id="gr-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#cfa665" stopOpacity="0.28" />
          <stop offset="1" stopColor="#cfa665" stopOpacity="0" />
        </radialGradient>

        <marker id="gr-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill={GOLD} />
        </marker>
        <marker id="gr-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill={SWE} />
        </marker>

        <g id="gr-galley">
          <path d="M-31 0Q-24 9 0 9Q25 9 32-2L23-4Q-10-5-31 0Z" fill="currentColor" />
          <path d="M-27 2L27 1" stroke="#071a27" strokeOpacity=".28" strokeWidth="1.2" />
          {[-22, -16, -10, -4, 2, 8, 14, 20].map((x) => (
            <line key={x} x1={x} y1="6" x2={x - 5} y2="17" stroke="currentColor" strokeWidth="1.3" strokeOpacity=".85" />
          ))}
          <line x1="2" y1="-3" x2="2" y2="-23" stroke="currentColor" strokeWidth="1.8" />
          <path d="M2-22L19-8L2-6Z" fill="currentColor" fillOpacity=".32" stroke="currentColor" strokeWidth="1" />
          <path d="M2-23L12-27L12-22Z" fill="#b64952" />
        </g>

        <g id="gr-frigate">
          <path d="M-36 2L-27 12L26 12L39-2L26-3L-29-3Z" fill="currentColor" />
          <path d="M-28 1L32 0" stroke="#071a27" strokeOpacity=".32" strokeWidth="1.2" />
          <line x1="-18" y1="-2" x2="-18" y2="-34" stroke="currentColor" strokeWidth="2" />
          <line x1="10" y1="-2" x2="10" y2="-39" stroke="currentColor" strokeWidth="2" />
          <path d="M-27-30Q-18-34-9-30L-9-13Q-18-10-27-13Z" fill="currentColor" fillOpacity=".3" stroke="currentColor" strokeWidth="1.1" />
          <path d="M0-36Q10-40 20-36L20-16Q10-12 0-16Z" fill="currentColor" fillOpacity=".3" stroke="currentColor" strokeWidth="1.1" />
          <path d="M0-24L22-24" stroke="currentColor" strokeWidth="1.2" />
          <path d="M10-40L22-46L22-38Z" fill="#e4c386" />
        </g>

        <g id="gr-small">
          <path d="M-19 0Q-13 7 0 7Q14 7 20-1L12-3Q-7-4-19 0Z" fill="currentColor" />
          <line x1="1" y1="-2" x2="1" y2="-17" stroke="currentColor" strokeWidth="1.6" />
          <path d="M1-16L12-5L1-4Z" fill="currentColor" fillOpacity=".36" stroke="currentColor" strokeWidth="1" />
        </g>
      </defs>

      {/* Water */}
      <rect width="1200" height="760" fill="url(#gr-water)" />
      <g stroke="#cfa665" strokeOpacity="0.06" strokeWidth="1">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={60 + i * 108} y1="0" x2={60 + i * 108} y2="760" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={60 + i * 108} x2="1200" y2={60 + i * 108} />
        ))}
      </g>

      {/* Shoal area */}
      <g transform="rotate(30 650 430)">
        <ellipse cx="650" cy="430" rx="290" ry="128" fill="url(#gr-shoal)" opacity=".8" />
        <ellipse cx="650" cy="430" rx="290" ry="128" fill="none" stroke={GOLD} strokeOpacity=".36" strokeWidth="1.4" strokeDasharray="7 7" />
        <ellipse cx="650" cy="430" rx="230" ry="90" fill="none" stroke={GOLD} strokeOpacity=".18" strokeWidth="1" strokeDasharray="3 8" />
      </g>

      {/* Land: Lemland */}
      <path
        d="M0 0L860 0C806 44 764 94 718 136C660 188 592 224 506 254C424 282 334 314 256 374C186 428 118 504 78 600C52 656 28 698 0 720Z"
        fill="url(#gr-land)"
        stroke="#8c744b"
        strokeWidth="2.2"
      />
      <path
        d="M0 0L860 0C806 44 764 94 718 136C660 188 592 224 506 254C424 282 334 314 256 374C186 428 118 504 78 600C52 656 28 698 0 720Z"
        fill="url(#gr-hatch)"
      />
      {/* Land: Föglö */}
      <path
        d="M640 760C640 700 660 650 700 610C742 570 800 548 858 530C920 510 980 490 1030 450C1074 414 1120 360 1200 342L1200 760Z"
        fill="url(#gr-land)"
        stroke="#8c744b"
        strokeWidth="2.2"
      />
      <path
        d="M640 760C640 700 660 650 700 610C742 570 800 548 858 530C920 510 980 490 1030 450C1074 414 1120 360 1200 342L1200 760Z"
        fill="url(#gr-hatch)"
      />
      {/* Land: Flisö */}
      <path
        d="M688 226C730 204 790 214 818 252C846 292 844 350 818 398C796 440 758 486 724 496C692 504 668 478 666 438C662 386 676 332 670 286C668 256 672 238 688 226Z"
        fill="url(#gr-land)"
        stroke="#8c744b"
        strokeWidth="2.2"
      />
      <path
        d="M688 226C730 204 790 214 818 252C846 292 844 350 818 398C796 440 758 486 724 496C692 504 668 478 666 438C662 386 676 332 670 286C668 256 672 238 688 226Z"
        fill="url(#gr-hatch)"
      />
      {/* Land: Grengam and islets */}
      <g fill="url(#gr-land)" stroke="#8c744b" strokeWidth="2">
        <path d="M548 344C552 320 580 306 612 310C640 314 652 334 636 352C614 370 566 364 548 344Z" />
        <path d="M648 284C652 274 668 270 680 276C688 282 682 292 668 294C656 296 646 292 648 284Z" />
        <path d="M620 392C622 384 634 382 642 388C648 394 642 402 632 402C624 402 618 398 620 392Z" />
        <path d="M890 250C898 242 912 244 918 252C920 262 908 268 898 264C890 260 888 256 890 250Z" />
      </g>

      {/* Topographic strokes */}
      <g fill="none" stroke="#7e653c" strokeOpacity=".3" strokeWidth="1.3">
        <path d="M140 250C210 278 290 270 360 246C430 220 500 190 570 150" />
        <path d="M110 330C190 330 270 310 350 282" />
        <path d="M740 650C820 622 900 592 980 560" />
        <path d="M820 710C890 676 960 642 1040 610" />
        <path d="M722 300C744 330 750 380 734 430C724 458 712 474 702 482" />
      </g>

      {/* Land labels */}
      <g fill="#0a1c29" fontFamily="'Golos Text', sans-serif">
        <text x="120" y="182" fontSize="23" fontWeight="700" letterSpacing="5" opacity=".82">ЛЕМЛАНД</text>
        <text x="948" y="646" fontSize="23" fontWeight="700" letterSpacing="5" opacity=".82">ФЁГЛЁ</text>
        <text x="748" y="354" fontSize="16" fontWeight="700" letterSpacing="3" textAnchor="middle" opacity=".8" transform="rotate(82 748 354)">ФЛИСЁ</text>
      </g>
      <g>
        <line x1="484" y1="306" x2="556" y2="330" stroke={GOLD} strokeOpacity=".6" strokeWidth="1.2" />
        <rect x="342" y="274" width="144" height="46" fill="#071b2b" fillOpacity=".88" stroke={GOLD} strokeOpacity=".34" />
        <text x="354" y="293" fill={PAPER} fontSize="15" fontWeight="600">о. Гренгам</text>
        <text x="354" y="310" fill={GOLD} fontSize="10" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">(ГРАНХАМН)</text>
      </g>

      {/* Water labels */}
      <g fill={PAPER} fontFamily="'Cormorant Garamond', serif" fontStyle="italic">
        <text x="255" y="500" fontSize="31" opacity=".62" transform="rotate(-33 255 500)">пролив Ледусунд</text>
      </g>
      <g fill={GOLD} fontFamily="'JetBrains Mono', monospace" fontSize="10.5" letterSpacing="2.2" opacity=".7">
        <text x="512" y="562" transform="rotate(27 512 562)">МЕЛКОВОДЬЕ · ШХЕРЫ</text>
      </g>

      {/* Title cartouche */}
      <g>
        <rect x="28" y="26" width="474" height="102" fill="#071b2b" fillOpacity=".9" stroke={GOLD} strokeOpacity=".42" />
        <text x="46" y="52" fill={GOLD} fontFamily="'JetBrains Mono', monospace" fontSize="11.5" letterSpacing="2.3">
          СХЕМА 02 · УЧЕБНАЯ РЕКОНСТРУКЦИЯ
        </text>
        <text x="46" y="88" fill={PAPER} fontFamily="'Cormorant Garamond', serif" fontWeight="600" fontSize="33">
          Гренгам · 27 июля (7 августа) 1720
        </text>
        <text x="46" y="112" fill={PAPER} fontFamily="'Golos Text', sans-serif" fontSize="13.5" opacity=".7">
          Пролив Ледусунд · остров Гренгам (Гранхамн) · Аландские острова
        </text>
      </g>

      {/* Compass */}
      <g transform="translate(1128 98)" opacity=".72">
        <circle r="34" fill="#071c2c" fillOpacity=".6" stroke={GOLD} strokeOpacity=".5" />
        <circle r="25" fill="none" stroke={GOLD} strokeOpacity=".25" strokeDasharray="2 4" />
        <path d="M0-28L6 0L0 28L-6 0Z" fill={GOLD} fillOpacity=".35" stroke={GOLD} strokeWidth="1" />
        <path d="M-28 0L0-6L28 0L0 6Z" fill={GOLD} fillOpacity=".18" stroke={GOLD} strokeWidth="1" />
        <text x="0" y="-39" textAnchor="middle" fill={PAPER} fontSize="11" fontFamily="'JetBrains Mono', monospace">С</text>
      </g>

      {/* Russian semicircle — stages 0, 1, 3 */}
      <g style={fade(stage !== 2)}>
        <ellipse cx="590" cy="392" rx="152" ry="92" fill="url(#gr-glow)" />
        <g style={{ color: GOLD }}>
          <use href="#gr-galley" x="468" y="468" transform="rotate(-58 468 468)" />
          <use href="#gr-galley" x="486" y="428" transform="rotate(-48 486 428)" />
          <use href="#gr-galley" x="512" y="394" transform="rotate(-40 512 394)" />
          <use href="#gr-galley" x="546" y="368" transform="rotate(-30 546 368)" />
          <use href="#gr-galley" x="586" y="350" transform="rotate(-18 586 350)" />
          <use href="#gr-galley" x="628" y="342" transform="rotate(-6 628 342)" />
          <use href="#gr-galley" x="668" y="342" transform="rotate(8 668 342)" />
          <use href="#gr-galley" x="706" y="354" transform="rotate(22 706 354)" />
        </g>
      </g>
      <g transform="translate(58 372)">
        <rect x="0" y="0" width="248" height="44" fill="#071b2b" fillOpacity=".86" stroke={GOLD} strokeOpacity=".32" />
        <text x="12" y="18" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
          РУССКИЙ ГРЕБНОЙ ФЛОТ
        </text>
        <text x="12" y="35" fill={PAPER} fontSize="13.5">
          М. М. Голицын · 61 галера и 29 лодок
        </text>
      </g>

      {/* Swedish squadron */}
      <g>
        <g style={fade(stage <= 1)}>
          <g style={{ color: SWE }}>
            <use href="#gr-small" x="178" y="596" transform="rotate(-36 178 596)" />
            <use href="#gr-small" x="154" y="642" transform="rotate(-34 154 642)" />
            <use href="#gr-frigate" x="236" y="632" transform="rotate(-36 236 632)" />
            <use href="#gr-frigate" x="330" y="648" transform="rotate(-36 330 648)" />
            <use href="#gr-frigate" x="402" y="602" transform="rotate(-36 402 602)" />
            <use href="#gr-frigate" x="462" y="560" transform="rotate(-36 462 560)" />
            <use href="#gr-frigate" transform="translate(520 542) rotate(-36) scale(0.9)" />
          </g>
          <g transform="translate(46 690)">
            <rect x="0" y="0" width="386" height="48" fill="#071b2b" fillOpacity=".9" stroke={SWE} strokeOpacity=".36" />
            <text x="12" y="18" fill={SWE} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.1">
              ШВЕДСКАЯ ЭСКАДРА · К. Г. ШЁБЛАД
            </text>
            <text x="12" y="36" fill={PAPER} fontSize="13.5">
              линейный корабль «Поммерн», 4 фрегата и малые суда
            </text>
          </g>
          <text x="330" y="674" fill={SWE} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
            «ПОММЕРН»
          </text>
        </g>
      </g>

      {/* Stage 0: initial position */}
      <g style={fade(stage === 0)}>
        <g transform="translate(838 124)">
          <rect x="0" y="0" width="296" height="58" fill="#071b2b" fillOpacity=".9" stroke={GOLD} strokeOpacity=".36" />
          <text x="12" y="19" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.1">
            ПОЗИЦИЯ ПЕРЕД БОЕМ
          </text>
          <text x="12" y="38" fill={PAPER} fontSize="13.5">
            русские галеры — у Гренгама,
          </text>
          <text x="12" y="53" fill={PAPER} fontSize="13.5">
            шведы приближаются с юго-запада
          </text>
        </g>
        <path d="M370 676C420 640 470 610 530 592" fill="none" stroke={SWE} strokeOpacity=".7" strokeWidth="2.6" strokeDasharray="8 6" markerEnd="url(#gr-arr-blue)" />
      </g>

      {/* Stage 1: Swedish attack and feigned retreat */}
      <g style={fade(stage === 1)}>
        <g style={{ color: SWE }}>
          <use href="#gr-frigate" x="474" y="534" transform="rotate(-34 474 534)" />
          <use href="#gr-frigate" x="526" y="506" transform="rotate(-32 526 506)" />
          <use href="#gr-frigate" x="572" y="478" transform="rotate(-28 572 478)" />
          <use href="#gr-frigate" transform="translate(446 584) rotate(-34) scale(0.92)" />
          <use href="#gr-small" x="396" y="606" transform="rotate(-34 396 606)" />
        </g>
        <path d="M384 646C430 614 486 574 548 538C574 523 592 510 604 494" fill="none" stroke={SWE} strokeWidth="5" strokeLinecap="round" markerEnd="url(#gr-arr-blue)" />
        <path d="M516 492C548 486 578 478 604 462" fill="none" stroke={GOLD} strokeWidth="3.2" strokeDasharray="8 6" markerEnd="url(#gr-arr-gold)" />
        <path d="M600 432C624 442 648 446 668 444" fill="none" stroke={GOLD} strokeWidth="3.2" strokeDasharray="8 6" markerEnd="url(#gr-arr-gold)" />
        <path d="M676 388C684 414 692 432 700 444" fill="none" stroke={GOLD} strokeWidth="3.2" strokeDasharray="8 6" markerEnd="url(#gr-arr-gold)" />
        <g transform="translate(838 124)">
          <rect x="0" y="0" width="296" height="72" fill="#071b2b" fillOpacity=".9" stroke={SWE} strokeOpacity=".4" />
          <text x="12" y="19" fill={SWE} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.1">
            ШВЕДЫ ИДУТ В ПРОЛИВ
          </text>
          <text x="12" y="38" fill={PAPER} fontSize="13.5">
            Голицын отводит галеры
          </text>
          <text x="12" y="54" fill={PAPER} fontSize="13.5">
            в тесное мелководье за Гренгам
          </text>
        </g>
      </g>

      {/* Stages 2–3: four frigates captured, Russian boarding ring */}
      <g style={fade(stage >= 2)}>
        <ellipse cx="690" cy="452" rx="196" ry="92" fill="url(#gr-glow)" />
        {/* Russian galleys attacking from several directions */}
        <g style={{ color: GOLD }}>
          <use href="#gr-galley" x="506" y="424" transform="rotate(38 506 424)" />
          <use href="#gr-galley" x="544" y="494" transform="rotate(-16 544 494)" />
          <use href="#gr-galley" x="592" y="374" transform="rotate(64 592 374)" />
          <use href="#gr-galley" x="652" y="516" transform="rotate(-28 652 516)" />
          <use href="#gr-galley" x="712" y="372" transform="rotate(68 712 372)" />
          <use href="#gr-galley" x="770" y="510" transform="rotate(-12 770 510)" />
          <use href="#gr-galley" x="836" y="404" transform="rotate(72 836 404)" />
        </g>
        {/* Four captured frigates */}
        {CAPTURED.map((f) => (
          <g key={f.n}>
            <g style={{ color: SWE }}>
              <use href="#gr-frigate" transform={`translate(${f.x} ${f.y}) rotate(${f.rot}) scale(0.88)`} />
            </g>
            <g transform={`translate(${f.x - 26} ${f.y - 36})`}>
              <circle r="11" fill="#071b2b" stroke={stage === 3 ? GOLD : WINE} strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fill={PAPER} fontSize="12" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
                {f.n}
              </text>
            </g>
          </g>
        ))}
        {/* Boarding arrows */}
        {stage === 2 && (
          <g fill="none" stroke={GOLD} strokeWidth="4.5" strokeLinecap="round">
            <path d="M526 410C548 416 568 426 586 436" markerEnd="url(#gr-arr-gold)" />
            <path d="M560 490C584 470 612 448 640 438" markerEnd="url(#gr-arr-gold)" />
            <path d="M612 390C626 404 638 418 650 430" markerEnd="url(#gr-arr-gold)" />
            <path d="M736 388C730 402 728 416 726 430" markerEnd="url(#gr-arr-gold)" />
            <path d="M784 496C792 488 790 474 784 462" markerEnd="url(#gr-arr-gold)" />
            <path d="M814 420C810 430 802 440 794 450" markerEnd="url(#gr-arr-gold)" />
          </g>
        )}
        {/* Aground marks */}
        <g transform="translate(580 486)">
          <path d="M-7-7L7 7M7-7L-7 7" stroke={WINE} strokeWidth="2.4" />
        </g>
        <g transform="translate(646 482)">
          <path d="M-7-7L7 7M7-7L-7 7" stroke={WINE} strokeWidth="2.4" />
        </g>
        <text x="566" y="512" fill={PAPER} fontSize="12.5" opacity=".78">два фрегата на мели</text>
        {/* Flagship escaping / retreating */}
        <g style={{ color: SWE }}>
          <use href="#gr-small" x="198" y="618" transform="rotate(-34 198 618)" />
          <use href="#gr-frigate" x="264" y="652" transform="rotate(-34 264 652)" />
          <use href="#gr-frigate" transform="translate(342 632) rotate(-34) scale(1.12)" />
        </g>
        <text x="300" y="692" fill={SWE} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
          «ПОММЕРН»
        </text>
      </g>

      {/* Stage 2 annotation */}
      <g style={fade(stage === 2)}>
        <g transform="translate(838 124)">
          <rect x="0" y="0" width="296" height="86" fill="#071b2b" fillOpacity=".92" stroke={GOLD} strokeOpacity=".42" />
          <text x="12" y="19" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.1">
            КОНТРАТАКА · 27 ИЮЛЯ
          </text>
          <text x="12" y="38" fill={PAPER} fontSize="13.5">
            галеры окружают фрегаты
          </text>
          <text x="12" y="54" fill={PAPER} fontSize="13.5">
            и берут их на абордаж
          </text>
          <text x="12" y="72" fill={GOLD} fontSize="13">
            1 «Стор-Феникс» · 2 «Венкер»
          </text>
        </g>
      </g>

      {/* Stage 3 annotation and retreat */}
      <g style={fade(stage === 3)}>
        {CAPTURED.map((f) => (
          <ellipse
            key={f.n}
            cx={f.x - 2}
            cy={f.y + 2}
            rx="46"
            ry="30"
            fill="none"
            stroke={GOLD}
            strokeWidth="2.2"
            strokeDasharray="6 5"
            transform={`rotate(${f.rot} ${f.x - 2} ${f.y + 2})`}
          />
        ))}
        <path d="M330 664C262 700 170 718 70 720" fill="none" stroke={SWE} strokeWidth="3.2" strokeDasharray="8 6" markerEnd="url(#gr-arr-blue)" />
        <text x="70" y="730" fill={SWE} fontSize="13">
          «Поммерн» и уцелевшие суда уходят
        </text>
        <g transform="translate(790 124)">
          <rect x="0" y="0" width="346" height="88" fill="#071b2b" fillOpacity=".93" stroke={GOLD} strokeOpacity=".45" />
          <text x="14" y="21" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.1">
            ИТОГ · 4 ФРЕГАТА ЗАХВАЧЕНЫ
          </text>
          <text x="14" y="41" fill={PAPER} fontSize="13.5">
            «Стор-Феникс» · «Венкер» · «Кискин» · «Данск-Эрн»
          </text>
          <text x="14" y="59" fill={PAPER} fontSize="13.5">
            104 орудия · 407 пленных · 103 убитых (по ведомости)
          </text>
          <text x="14" y="77" fill={PAPER} fontSize="12" opacity=".6">
            Русские потери: 82 убитых, 203 раненых, 43 «опалено»
          </text>
        </g>
      </g>

      {/* Frame */}
      <rect x="16" y="16" width="1168" height="728" fill="none" stroke={GOLD} strokeOpacity=".34" strokeWidth="1.2" />
      <rect x="24" y="24" width="1152" height="712" fill="none" stroke={GOLD} strokeOpacity=".14" strokeWidth="1" />
      {[
        [16, 16, 1, 1],
        [1184, 16, -1, 1],
        [16, 744, 1, -1],
        [1184, 744, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <path key={i} d={`M${x + 22 * sx} ${y}H${x}V${y + 22 * sy}`} fill="none" stroke={GOLD} strokeWidth="2.2" />
      ))}
    </svg>
  );
}
