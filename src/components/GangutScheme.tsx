import type { CSSProperties } from 'react';

/**
 * Авторская учебная схема Гангутского сражения (27 июля / 7 августа 1714 г.).
 * География и взаимное расположение сторон упрощены и не являются точной картой.
 * Событийная последовательность опирается на описание в разделе I.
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

function Leader({ d, x, y, text, anchor = 'start', color = GOLD }: { d: string; x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end'; color?: string }) {
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="3 4" opacity="0.75" />
      <text x={x} y={y} textAnchor={anchor} fill={PAPER} fontSize="17" fontWeight="500">
        {text}
      </text>
    </g>
  );
}

export function GangutScheme({ stage }: { stage: number }) {
  return (
    <svg
      viewBox="0 0 1200 760"
      role="img"
      aria-labelledby="gangut-scheme-title gangut-scheme-desc"
      className="diagram-svg h-auto w-full"
    >
      <title id="gangut-scheme-title">Схема Гангутского сражения 27 июля 1714 года</title>
      <desc id="gangut-scheme-desc">
        Учебная схема: русский гребной флот у Тверминне прорывается мимо шведского флота вокруг мыса Гангут и атакует
        отряд Эреншёльда в бухте Риилахти.
      </desc>

      <defs>
        <linearGradient id="g-water" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#071c2c" />
          <stop offset="0.55" stopColor="#0a263a" />
          <stop offset="1" stopColor="#081a28" />
        </linearGradient>
        <linearGradient id="g-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7d5b2" />
          <stop offset="1" stopColor="#c9af82" />
        </linearGradient>
        <pattern id="g-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="12" stroke="#7c6238" strokeWidth="1" opacity="0.22" />
        </pattern>
        <radialGradient id="g-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#cfa665" stopOpacity="0.32" />
          <stop offset="1" stopColor="#cfa665" stopOpacity="0" />
        </radialGradient>

        <marker id="arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill={GOLD} />
        </marker>
        <marker id="arr-wine" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill={WINE} />
        </marker>
        <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill={SWE} />
        </marker>

        {/* Русская галера */}
        <g id="galley">
          <path d="M-31 0Q-24 9 0 9Q25 9 32-2L23-4Q-10-5-31 0Z" fill="currentColor" />
          <path d="M-27 2L27 1" stroke="#071a27" strokeOpacity=".28" strokeWidth="1.2" />
          {[-22, -16, -10, -4, 2, 8, 14, 20].map((x) => (
            <line key={x} x1={x} y1="6" x2={x - 5} y2="17" stroke="currentColor" strokeWidth="1.3" strokeOpacity=".85" />
          ))}
          <line x1="2" y1="-3" x2="2" y2="-23" stroke="currentColor" strokeWidth="1.8" />
          <path d="M2-22L19-8L2-6Z" fill="currentColor" fillOpacity=".32" stroke="currentColor" strokeWidth="1" />
          <path d="M2-23L12-27L12-22Z" fill="#b64952" />
        </g>

        {/* Шведский парусный корабль */}
        <g id="frigate">
          <path d="M-36 2L-27 12L26 12L39-2L26-3L-29-3Z" fill="currentColor" />
          <path d="M-28 1L32 0" stroke="#071a27" strokeOpacity=".32" strokeWidth="1.2" />
          <line x1="-18" y1="-2" x2="-18" y2="-34" stroke="currentColor" strokeWidth="2" />
          <line x1="10" y1="-2" x2="10" y2="-39" stroke="currentColor" strokeWidth="2" />
          <path d="M-27-30Q-18-34-9-30L-9-13Q-18-10-27-13Z" fill="currentColor" fillOpacity=".3" stroke="currentColor" strokeWidth="1.1" />
          <path d="M0-36Q10-40 20-36L20-16Q10-12 0-16Z" fill="currentColor" fillOpacity=".3" stroke="currentColor" strokeWidth="1.1" />
          <path d="M0-24L22-24" stroke="currentColor" strokeWidth="1.2" />
          <path d="M10-40L22-46L22-38Z" fill="#e4c386" />
        </g>

        {/* Шхербот / малый гребной корабль */}
        <g id="skerry">
          <path d="M-20 0Q-14 7 0 7Q15 7 21-1L13-3Q-7-4-20 0Z" fill="currentColor" />
          <line x1="1" y1="-2" x2="1" y2="-18" stroke="currentColor" strokeWidth="1.6" />
          <path d="M1-17L13-5L1-4Z" fill="currentColor" fillOpacity=".36" stroke="currentColor" strokeWidth="1" />
          {[-12, -6, 0, 6, 12].map((x) => (
            <line key={x} x1={x} y1="5" x2={x - 4} y2="12" stroke="currentColor" strokeWidth="1.2" />
          ))}
        </g>

        <g id="crossed-swords">
          <path d="M-12-12L12 12M12-12L-12 12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="0" cy="0" r="4.5" fill="#071a27" stroke="currentColor" strokeWidth="2" />
        </g>
      </defs>

      {/* Water & frame */}
      <rect width="1200" height="760" fill="url(#g-water)" />
      <g stroke="#cfa665" strokeOpacity="0.07" strokeWidth="1">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={60 + i * 108} y1="0" x2={60 + i * 108} y2="760" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={60 + i * 108} x2="1200" y2={60 + i * 108} />
        ))}
      </g>

      {/* Land */}
      <g>
        {/* Northern mainland */}
        <path
          d="M790 0L1200 0L1200 272C1132 254 1072 232 1012 210C956 188 902 160 860 128C832 102 810 52 790 0Z"
          fill="url(#g-land)"
          stroke="#8c744b"
          strokeWidth="2.2"
        />
        <path d="M790 0L1200 0L1200 272C1132 254 1072 232 1012 210C956 188 902 160 860 128C832 102 810 52 790 0Z" fill="url(#g-hatch)" />

        {/* Hanko peninsula */}
        <path
          d="M1210 300C1160 302 1120 306 1100 326C1086 340 1082 362 1066 388C1052 410 1026 426 1000 424C976 422 962 402 960 378C958 354 944 336 920 326C896 316 866 338 842 342C808 344 772 330 736 328C686 322 642 318 600 324C552 332 512 338 470 348C430 356 400 364 360 376C325 386 286 396 230 412C258 426 302 430 350 434C400 440 436 444 486 442C540 440 588 458 644 466C708 474 770 454 828 454C884 454 928 468 972 478C1010 488 1040 480 1066 474C1104 472 1140 512 1210 566Z"
          fill="url(#g-land)"
          stroke="#8c744b"
          strokeWidth="2.2"
        />
        <path
          d="M1210 300C1160 302 1120 306 1100 326C1086 340 1082 362 1066 388C1052 410 1026 426 1000 424C976 422 962 402 960 378C958 354 944 336 920 326C896 316 866 338 842 342C808 344 772 330 736 328C686 322 642 318 600 324C552 332 512 338 470 348C430 356 400 364 360 376C325 386 286 396 230 412C258 426 302 430 350 434C400 440 436 444 486 442C540 440 588 458 644 466C708 474 770 454 828 454C884 454 928 468 972 478C1010 488 1040 480 1066 474C1104 472 1140 512 1210 566Z"
          fill="url(#g-hatch)"
        />
        {/* Топографические штрихи */}
        <g fill="none" stroke="#7e653c" strokeOpacity=".32" strokeWidth="1.3">
          <path d="M620 360C660 354 700 360 742 368C770 374 794 372 820 376" />
          <path d="M560 390C610 382 670 392 720 402C760 410 800 404 840 408" />
          <path d="M460 410C500 402 540 410 586 418" />
          <path d="M700 430C750 424 810 430 862 438" />
          <path d="M360 408C390 404 416 408 446 416" />
        </g>

        {/* Islands in Riilahti bay */}
        <g fill="url(#g-land)" stroke="#8c744b" strokeWidth="2">
          <path d="M432 210C430 184 446 160 470 156C488 154 498 172 492 194C486 216 464 232 446 230C438 228 433 220 432 210Z" />
          <path d="M700 196C696 170 714 146 742 142C764 140 782 154 778 176C774 198 752 214 726 216C710 218 702 210 700 196Z" />
          <path d="M512 140C526 118 566 108 604 116C626 121 636 136 620 148C594 164 542 162 516 152C510 149 510 145 512 140Z" />
          <path d="M678 104C690 92 712 92 724 102C732 112 720 124 702 124C686 124 672 114 678 104Z" />
          <path d="M398 302C408 292 426 294 432 304C436 316 422 324 408 322C398 318 394 310 398 302Z" />
          <path d="M790 248C802 240 820 244 824 256C824 268 808 274 796 268C788 262 786 254 790 248Z" />
          <ellipse cx="638" cy="258" rx="14" ry="8" />
          <ellipse cx="336" cy="254" rx="18" ry="9" />
          <ellipse cx="760" cy="70" rx="22" ry="10" />
        </g>
      </g>

      {/* Land labels */}
      <g fill="#0a1c29" fontFamily="'Golos Text', sans-serif">
        <text x="862" y="78" fontSize="13.5" fontWeight="600" letterSpacing="2.4" opacity=".72">
          МАТЕРИК · ФИНЛЯНДИЯ
        </text>
        <text x="872" y="106" fontSize="20" fontWeight="600" fontStyle="italic" opacity=".86">
          Риилахти
        </text>
        <text x="720" y="410" fontSize="23" fontWeight="700" letterSpacing="5.5" textAnchor="middle" opacity=".82">
          ПОЛУОСТРОВ ХАНКО
        </text>
        <text x="720" y="434" fontSize="14" fontWeight="600" letterSpacing="3.2" textAnchor="middle" opacity=".58">
          ГАНГУТ · ГАНГЕ-УДД
        </text>
        <text x="250" y="404" fontSize="15" fontWeight="600" letterSpacing="1.2" opacity=".88">
          мыс
        </text>
        <text x="250" y="422" fontSize="15" fontWeight="600" letterSpacing="1.2" opacity=".88">
          Гангут
        </text>
        <text x="1186" y="452" textAnchor="end" fontSize="13.5" fontWeight="700" letterSpacing="1.6" opacity=".78">
          ТВЕРМИННЕ
        </text>
      </g>

      {/* Water labels */}
      <g fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fill={PAPER}>
        <text x="278" y="276" fontSize="26" opacity=".62">
          Бухта Риилахти
        </text>
        <text transform="translate(56 612) rotate(-90)" textAnchor="middle" fontSize="12.5" letterSpacing="4.4" opacity=".42" fontFamily="'Golos Text', sans-serif" fontStyle="normal">
          БАЛТИЙСКОЕ МОРЕ
        </text>
      </g>

      {/* Title block */}
      <g>
        <text x="42" y="48" fill={GOLD} fontFamily="'JetBrains Mono', monospace" fontSize="11.5" letterSpacing="2.4">
          СХЕМА 01 · УЧЕБНАЯ РЕКОНСТРУКЦИЯ
        </text>
        <text x="42" y="82" fill={PAPER} fontFamily="'Cormorant Garamond', serif" fontWeight="600" fontSize="33">
          Гангут · 27 июля (7 августа) 1714
        </text>
        <line x1="42" y1="94" x2="388" y2="94" stroke={GOLD} strokeOpacity=".45" />
      </g>

      {/* Compass */}
      <g transform="translate(1128 84)" opacity=".72">
        <circle r="34" fill="#071c2c" fillOpacity=".55" stroke={GOLD} strokeOpacity=".5" />
        <circle r="25" fill="none" stroke={GOLD} strokeOpacity=".25" strokeDasharray="2 4" />
        <path d="M0-28L6 0L0 28L-6 0Z" fill={GOLD} fillOpacity=".35" stroke={GOLD} strokeWidth="1" />
        <path d="M-28 0L0-6L28 0L0 6Z" fill={GOLD} fillOpacity=".18" stroke={GOLD} strokeWidth="1" />
        <text x="0" y="-39" textAnchor="middle" fill={PAPER} fontSize="11" fontFamily="'JetBrains Mono', monospace">
          С
        </text>
      </g>

      {/* Russian starting camp — always visible */}
      <g>
        <rect x="966" y="342" width="8" height="8" fill={GOLD} />
        <g style={{ color: GOLD }}>
          <use href="#galley" transform="translate(1000 342) rotate(166) scale(0.82)" />
          <use href="#galley" transform="translate(1038 352) rotate(166) scale(0.82)" />
          <use href="#galley" transform="translate(1018 376) rotate(166) scale(0.82)" />
          <use href="#galley" transform="translate(1040 392) rotate(166) scale(0.82)" />
          <use href="#galley" transform="translate(996 398) rotate(166) scale(0.82)" />
        </g>
        <g transform="translate(880 468)">
          <rect x="0" y="0" width="300" height="42" rx="1" fill="#071b2b" fillOpacity=".88" stroke={GOLD} strokeOpacity=".34" />
          <text x="12" y="17" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
            РУССКИЙ ГРЕБНОЙ ФЛОТ
          </text>
          <text x="12" y="33" fill={PAPER} fontSize="12.6">
            Ф. М. Апраксин · шаутбенахт Пётр Михайлов
          </text>
        </g>
      </g>

      {/* Swedish main fleet — always visible */}
      <g>
        <g style={{ color: SWE }}>
          <use href="#frigate" x="386" y="660" />
          <use href="#frigate" x="462" y="648" />
          <use href="#frigate" x="538" y="662" />
          <use href="#frigate" x="614" y="648" />
          <use href="#frigate" x="690" y="662" />
        </g>
        <g transform="translate(332 692)">
          <text x="0" y="16" fill={SWE} fontSize="14.5" fontWeight="600">
            Главные силы шведского флота
          </text>
          <text x="0" y="34" fill={PAPER} fontSize="14" opacity=".8">
            адмирал Густав Ваттранг · линейные корабли, фрегаты, галеры
          </text>
        </g>
      </g>

      {/* Ehrenskiöld's detachment — always visible */}
      <g>
        <g style={{ color: SWE }}>
          <use href="#skerry" transform="translate(548 176) scale(0.92)" />
          <use href="#skerry" transform="translate(620 176) scale(0.92)" />
          <use href="#galley" x="506" y="226" transform="rotate(24 506 226)" />
          <use href="#galley" x="538" y="208" transform="rotate(12 538 208)" />
          <use href="#galley" x="640" y="208" transform="rotate(-12 640 208)" />
          <use href="#galley" x="672" y="226" transform="rotate(-24 672 226)" />
          <use href="#galley" transform="translate(486 244) rotate(34) scale(0.86)" />
          <use href="#galley" transform="translate(692 244) rotate(-34) scale(0.86)" />
          <use href="#frigate" transform="translate(588 200) scale(1.1)" />
        </g>
        {/* Flagship label */}
        <line x1="588" y1="184" x2="652" y2="86" stroke={GOLD} strokeOpacity=".6" strokeWidth="1.2" />
        <g transform="translate(536 40)">
          <rect x="0" y="0" width="286" height="46" fill="#071b2b" fillOpacity=".9" stroke={SWE} strokeOpacity=".38" />
          <text x="12" y="18" fill={SWE} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.1">
            ОТРЯД Н. ЭРЕНШЁЛЬДА · 10 СУДОВ
          </text>
          <text x="12" y="35" fill={PAPER} fontSize="13.5">
            прам «Элефант», 6 галер, шхерботы
          </text>
        </g>
      </g>

      {/* Stage 0: portage plan */}
      <g style={fade(stage === 0)}>
        <path d="M1000 414C982 372 952 322 940 280C932 260 928 246 926 232" fill="none" stroke={GOLD} strokeWidth="3.2" strokeDasharray="8 7" markerEnd="url(#arr-gold)" />
        <g transform="translate(668 552)">
          <rect x="0" y="-26" width="278" height="48" fill="#071b2b" fillOpacity=".92" stroke={GOLD} strokeOpacity=".42" />
          <text x="12" y="-7" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
            ЗАМЫСЕЛ · ПЕРЕВОЛОКА
          </text>
          <text x="12" y="12" fill={PAPER} fontSize="13.5">
            перетащить галеры через перешеек
          </text>
        </g>
        <Leader d="M896 548L954 446" x={748} y={516} text="≈ 2,5 км по суше" color={GOLD} />
      </g>

      {/* Stage 1: vanguard breakthrough, 26 July */}
      <g style={fade(stage === 1)}>
        <path
          d="M974 358C900 510 640 552 468 520C352 500 272 468 224 424C202 390 244 326 336 288C396 264 450 240 488 224"
          fill="none"
          stroke={GOLD}
          strokeWidth="6"
          strokeLinecap="round"
          markerEnd="url(#arr-gold)"
        />
        <path
          d="M1012 382C952 504 802 526 660 514C530 504 390 480 274 448C236 440 206 432 190 420"
          fill="none"
          stroke={GOLD}
          strokeOpacity=".8"
          strokeWidth="3"
          strokeDasharray="10 8"
          markerEnd="url(#arr-gold)"
        />
        <g style={{ color: GOLD }}>
          <use href="#galley" x="310" y="474" transform="rotate(-8 310 474)" />
          <use href="#galley" x="356" y="492" transform="rotate(-12 356 492)" />
          <use href="#galley" x="414" y="332" transform="rotate(-38 414 332)" />
          <use href="#galley" x="448" y="296" transform="rotate(-30 448 296)" />
        </g>
        <g transform="translate(672 566)">
          <rect x="0" y="0" width="222" height="48" fill="#071b2b" fillOpacity=".9" stroke={GOLD} strokeOpacity=".4" />
          <text x="12" y="18" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
            26 ИЮЛЯ · БЕЗВЕТРИЕ
          </text>
          <text x="12" y="36" fill={PAPER} fontSize="13.5">
            галеры идут на вёслах вдоль берега
          </text>
        </g>
        {/* Calm mark */}
        <g transform="translate(742 506)" stroke={PAPER} strokeOpacity=".6" fill="none">
          <path d="M-24 0H24M-16 8H16M-8 16H8" strokeWidth="1.4" strokeDasharray="4 4" />
        </g>
        {/* Grounded galley */}
        <g transform="translate(438 462)">
          <circle r="13" fill="#3a1018" stroke={WINE} strokeWidth="2" />
          <path d="M-5-5L5 5M5-5L-5 5" stroke={PAPER} strokeWidth="2" />
        </g>
        <Leader d="M446 476L512 552" x={450} y={572} text="«Конфай» села на мель" color={WINE} />
      </g>

      {/* Stage 2: main forces break through, attack on 27 July */}
      <g style={fade(stage === 2)}>
        <path
          d="M1006 372C934 502 724 528 548 506C400 490 288 466 226 436"
          fill="none"
          stroke={GOLD}
          strokeWidth="5.5"
          strokeLinecap="round"
          markerEnd="url(#arr-gold)"
        />
        <path d="M540 330C548 296 566 262 580 228" fill="none" stroke={GOLD} strokeWidth="5.5" markerEnd="url(#arr-gold)" />
        <path d="M464 316C444 286 444 252 468 230" fill="none" stroke={GOLD} strokeWidth="4.5" markerEnd="url(#arr-gold)" />
        <path d="M810 300C842 252 820 190 756 162C712 144 664 158 632 184" fill="none" stroke={GOLD} strokeWidth="4.5" markerEnd="url(#arr-gold)" />
        <g style={{ color: GOLD }}>
          <use href="#galley" x="472" y="318" transform="rotate(-70 472 318)" />
          <use href="#galley" x="506" y="332" transform="rotate(-78 506 332)" />
          <use href="#galley" x="544" y="338" transform="rotate(-84 544 338)" />
          <use href="#galley" x="582" y="338" transform="rotate(-96 582 338)" />
          <use href="#galley" x="620" y="332" transform="rotate(-102 620 332)" />
          <use href="#galley" x="656" y="318" transform="rotate(-110 656 318)" />
          <use href="#galley" x="432" y="290" transform="rotate(-30 432 290)" />
          <use href="#galley" x="730" y="250" transform="rotate(42 730 250)" />
        </g>
        <circle cx="588" cy="202" r="92" fill="url(#g-glow)" />
        <g transform="translate(852 584)">
          <rect x="0" y="0" width="296" height="46" fill="#071b2b" fillOpacity=".92" stroke={GOLD} strokeOpacity=".42" />
          <text x="12" y="18" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
            27 ИЮЛЯ · ОКОЛО 14:00
          </text>
          <text x="12" y="36" fill={PAPER} fontSize="13.5">
            атака с фронта и с флангов
          </text>
        </g>
      </g>

      {/* Stage 3: result */}
      <g style={fade(stage === 3)}>
        <ellipse cx="588" cy="212" rx="152" ry="82" fill="none" stroke={GOLD} strokeWidth="2.4" strokeDasharray="8 6" transform="rotate(-5 588 212)" />
        <g transform="translate(588 302)">
          <rect x="-126" y="-22" width="252" height="44" fill="#071b2b" fillOpacity=".92" stroke={GOLD} strokeOpacity=".45" />
          <text x="0" y="-3" textAnchor="middle" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.1">
            ОТРЯД ЭРЕНШЁЛЬДА ЗАХВАЧЕН
          </text>
          <text x="0" y="15" textAnchor="middle" fill={PAPER} fontSize="13.5">
            все 10 судов, включая прам «Элефант»
          </text>
        </g>
        <path d="M404 214C320 196 220 176 96 158" fill="none" stroke={GOLD} strokeWidth="4.5" strokeLinecap="round" markerEnd="url(#arr-gold)" />
        <g transform="translate(86 118)">
          <rect x="0" y="0" width="220" height="42" fill="#071b2b" fillOpacity=".9" stroke={GOLD} strokeOpacity=".38" />
          <text x="12" y="17" fill={GOLD} fontSize="12.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
            ПУТЬ ОТКРЫТ
          </text>
          <text x="12" y="34" fill={PAPER} fontSize="13.5">
            к Аландским островам
          </text>
        </g>
        <path d="M430 668C328 696 220 700 108 690" fill="none" stroke={SWE} strokeWidth="2.6" strokeDasharray="7 6" markerEnd="url(#arr-blue)" />
        <text x="108" y="654" fill={SWE} fontSize="13">
          главные силы шведов отходят на запад
        </text>
      </g>

      {/* Bottom-right note */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="10.5" fill={PAPER} opacity=".42">
        <text x="1180" y="738" textAnchor="end">
          СХЕМА НЕ В МАСШТАБЕ · ПОЛОЖЕНИЕ СТОРОН УСЛОВНО
        </text>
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
