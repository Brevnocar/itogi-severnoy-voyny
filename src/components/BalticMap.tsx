import type { CSSProperties, KeyboardEvent } from 'react';
import { BALTIC_MAP, GEO, GEO_POINTS } from '../data/balticGeo';
import { MAP_REGIONS, type MapRegionId } from '../data/content';

export const MAP_FILL: Record<MapRegionId, string> = {
  estonia: '#d7a241',
  livonia: '#bd7a43',
  ingria: '#e7c46c',
  karelia: '#c95f4a',
  osel: '#e1b65d',
  finland: '#8caebf',
  sweden: '#8caebf',
  courland: '#b3a0b3',
  latgale: '#c6b1c1',
  russia: '#a7b8a1',
};

const INK = '#122b39';
const MAP_WATER = '#cfdcd9';

export function BalticMap({ selected, onSelect }: { selected: MapRegionId; onSelect: (id: MapRegionId) => void }) {
  const W = BALTIC_MAP.width;
  const H = BALTIC_MAP.height;
  const xOf = (lon: number) => (lon - BALTIC_MAP.lon0) * Math.cos((59 * Math.PI) / 180) * 46;
  const yOf = (lat: number) => (BALTIC_MAP.lat1 - lat) * 46;

  const regionProps = (id: MapRegionId, active = selected === id) => {
    const region = MAP_REGIONS.find((r) => r.id === id);
    const onKey = (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(id);
      }
    };
    const style: CSSProperties = {
      cursor: 'pointer',
      outline: 'none',
      opacity: active ? 1 : 0.88,
      filter: active ? 'drop-shadow(0 0 2.5px rgba(12, 32, 44, 0.55))' : undefined,
      transition: 'opacity .25s ease, filter .25s ease',
    };
    return {
      role: 'button' as const,
      tabIndex: 0,
      'aria-label': `${region?.label ?? id}: ${region?.outcome ?? ''}`,
      'aria-pressed': active,
      onClick: () => onSelect(id),
      onFocus: () => onSelect(id),
      onKeyDown: onKey,
      style,
    };
  };

  const fillProps = (id: MapRegionId) => {
    const active = selected === id;
    return {
      fill: MAP_FILL[id],
      stroke: active ? '#0c2331' : '#5b4b36',
      strokeWidth: active ? 1.9 : 0.6,
      strokeLinejoin: 'round' as const,
      vectorEffect: 'non-scaling-stroke' as const,
    };
  };

  const label = (text: string, x: number, y: number, opts: Record<string, string | number> = {}) => (
    <text x={x} y={y} fontFamily="'Golos Text', sans-serif" fill={INK} {...opts}>
      {text}
    </text>
  );

  const city = (key: keyof typeof GEO_POINTS, name: string, dx: number, dy: number, anchor: 'start' | 'end' = 'start', strong = false) => {
    const p = GEO_POINTS[key];
    return (
      <g key={key} pointerEvents="none">
        <circle cx={p[0]} cy={p[1]} r={strong ? 3.2 : 2.3} fill={strong ? '#6d1c29' : INK} stroke="#f4ecd9" strokeWidth="0.9" />
        <text
          x={p[0] + dx}
          y={p[1] + dy}
          textAnchor={anchor}
          fontFamily="'Golos Text', sans-serif"
          fontSize="10.2"
          fontWeight={strong ? 600 : 500}
          fill={strong ? '#4e1420' : '#102633'}
          stroke="#f1e7d2"
          strokeWidth="2.6"
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          {name}
        </text>
      </g>
    );
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="group" aria-label="Интерактивная карта территориальных изменений по Ништадтскому миру 1721 года">
      <defs>
        <clipPath id="clip-russia">
          <path d={GEO.russia} />
        </clipPath>
        <clipPath id="clip-latvia">
          <path d={GEO.latvia} />
        </clipPath>
        <pattern id="atlas-grid" width="46" height="46" patternUnits="userSpaceOnUse">
          <path d="M46 0H0V46" fill="none" stroke="#18394b" strokeOpacity=".09" strokeWidth=".6" />
        </pattern>
        <radialGradient id="atlas-vignette" cx="50%" cy="48%" r="72%">
          <stop offset="0.55" stopColor="#3b2812" stopOpacity="0" />
          <stop offset="1" stopColor="#3b2812" stopOpacity="0.2" />
        </radialGradient>
        <filter id="map-paper">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" result="g" />
          <feComponentTransfer in="g" result="a">
            <feFuncA type="linear" slope="0.11" />
          </feComponentTransfer>
          <feComposite in="a" in2="SourceGraphic" operator="over" />
        </filter>
      </defs>

      {/* Water & graticule */}
      <rect width={W} height={H} fill={MAP_WATER} />
      <rect width={W} height={H} fill="url(#atlas-grid)" />

      {/* Base land and historical fills */}
      <g pointerEvents="none">
        <path d={GEO.land} fill="#e6d9c0" stroke="#8f7d61" strokeWidth="0.8" />
        <path d={GEO.neutral} fill="#e6d9c0" stroke="#8f7d61" strokeWidth="0.6" />
      </g>

      {/* Russia before 1721 */}
      <g {...regionProps('russia')}>
        <path d={GEO.russia} {...fillProps('russia')} strokeWidth={selected === 'russia' ? 1.9 : 0.8} />
      </g>

      {/* Sweden proper and Finland (returned to Sweden) */}
      <g {...regionProps('sweden')}>
        <path d={GEO.swedenOnly} {...fillProps('sweden')} strokeWidth={selected === 'sweden' ? 1.9 : 0.8} />
      </g>
      <g {...regionProps('finland')}>
        <path d={GEO.finland} {...fillProps('finland')} strokeWidth={selected === 'finland' ? 1.9 : 0.8} />
      </g>

      {/* Latvia base (Polish-Lithuanian Courland and Latgale) */}
      <g pointerEvents="none">
        <path d={GEO.latvia} fill="#b9a6b8" stroke="#6b5c66" strokeWidth="0.7" />
      </g>

      {/* Courland and Latgale — not part of Russia */}
      <g clipPath="url(#clip-latvia)">
        <g {...regionProps('latgale')}>
          <path d={GEO.latgale} {...fillProps('latgale')} />
        </g>
        <g {...regionProps('courland')}>
          <path d={GEO.courland} {...fillProps('courland')} />
        </g>
        {/* Swedish Livonia in Latvia (Vidzeme) — part of the Livonia region */}
        <g {...regionProps('livonia')}>
          <path d={GEO.vidzeme} {...fillProps('livonia')} />
        </g>
      </g>

      {/* Russian acquisitions in Russia (Ingria, Karelia) */}
      <g clipPath="url(#clip-russia)">
        <g {...regionProps('karelia')}>
          <path d={GEO.karelia} {...fillProps('karelia')} />
        </g>
        <g {...regionProps('ingria')}>
          <path d={GEO.ingria} {...fillProps('ingria')} />
        </g>
      </g>

      {/* Estonia: north + islands, and Livonia: south Estonian counties */}
      <g {...regionProps('estonia')}>
        <path d={GEO.estonia} {...fillProps('estonia')} />
      </g>
      <g {...regionProps('osel')}>
        <path d={GEO.osel} {...fillProps('osel')} />
        <path d={GEO.dago} {...fillProps('osel')} />
      </g>
      <g {...regionProps('livonia')}>
        <path d={GEO.livoniaEst} {...fillProps('livonia')} />
      </g>

      {/* Lakes and rivers */}
      <g pointerEvents="none">
        <path d={GEO.lakes} fill={MAP_WATER} stroke="#8ba2a6" strokeWidth="0.65" />
        <path d={GEO.rivers} fill="none" stroke="#5c8598" strokeWidth="0.8" opacity="0.55" />
      </g>

      {/* Region labels */}
      <g pointerEvents="none">
        {label('ШВЕЦИЯ', 148, 226, { fontSize: 14, fontWeight: 700, letterSpacing: 3.8, fill: '#173647', textAnchor: 'middle' })}
        {label('ФИНЛЯНДИЯ', 398, 190, { fontSize: 13.5, fontWeight: 700, letterSpacing: 2.8, fill: '#173647', textAnchor: 'middle' })}
        {label('возвращена Швеции', 398, 205, { fontSize: 11.5, fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontWeight: 600, fill: '#244a5f', textAnchor: 'middle' })}
        {label('РОССИЯ', 626, 356, { fontSize: 16.5, fontWeight: 700, letterSpacing: 3.6, fill: '#223b30', textAnchor: 'middle' })}
        {label('до 1721 года', 626, 371, { fontSize: 10.2, fontWeight: 500, letterSpacing: 0.6, fill: '#375347', textAnchor: 'middle' })}
        {label('ЭСТЛЯНДИЯ', 370, 349, { fontSize: 8.8, fontWeight: 700, letterSpacing: 1.3, fill: '#3a2810', textAnchor: 'middle', stroke: '#f0e4cc', strokeWidth: 2, paintOrder: 'stroke' })}
        {label('ЛИФЛЯНДИЯ', 372, 410, { fontSize: 8.8, fontWeight: 700, letterSpacing: 1.2, fill: '#3e2110', textAnchor: 'middle', stroke: '#f0e4cc', strokeWidth: 2, paintOrder: 'stroke' })}
        {label('ИНГРИЯ', 477, 345, { fontSize: 8.8, fontWeight: 700, letterSpacing: 1.2, fill: '#3d2f12', textAnchor: 'middle', stroke: '#f0e4cc', strokeWidth: 2, paintOrder: 'stroke' })}
        {label('КАРЕЛИЯ', 433, 232, { fontSize: 8.8, fontWeight: 700, letterSpacing: 1.2, fill: '#451b13', textAnchor: 'middle', stroke: '#f0e4cc', strokeWidth: 2, paintOrder: 'stroke' })}
        {label('КУРЛЯНДИЯ', 292, 486, { fontSize: 8.6, fontWeight: 700, letterSpacing: 1.1, fill: '#302536', textAnchor: 'middle', stroke: '#f0e4cc', strokeWidth: 2, paintOrder: 'stroke' })}
        {label('ЛАТГАЛИЯ', 425, 488, { fontSize: 8.6, fontWeight: 700, letterSpacing: 1.1, fill: '#342536', textAnchor: 'middle', stroke: '#f0e4cc', strokeWidth: 2, paintOrder: 'stroke' })}
        <text x="128" y="478" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontWeight="600" fontSize="17" fill="#2d5a6d" opacity=".7" transform="rotate(-58 128 478)" pointerEvents="none">
          Балтийское море
        </text>
        <text x="655" y="512" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontWeight="600" fontSize="13" fill="#3b5f52" opacity=".65">
          Речь Посполитая
        </text>
      </g>

      {/* Cities */}
      <g pointerEvents="none">
        {city('stockholm', 'Стокгольм', 6, 4)}
        {city('turku', 'Або (Турку)', -6, 4, 'end')}
        {city('helsinki', 'Гельсингфорс', 6, 4)}
        {city('vyborg', 'Выборг', -6, 4, 'end')}
        {city('kexholm', 'Кексгольм', 6, 3)}
        {city('petersburg', 'Санкт-Петербург', 7, 5, 'start', true)}
        {city('narva', 'Нарва', -6, 4, 'end')}
        {city('revel', 'Ревель (Таллин)', -6, 4, 'end')}
        {city('dorpat', 'Дерпт (Тарту)', 6, 4)}
        {city('riga', 'Рига', -6, 4, 'end', true)}
        {/* Nystad — treaty site */}
        <g transform={`translate(${GEO_POINTS.nystad[0]} ${GEO_POINTS.nystad[1]})`}>
          <path d="M0-7L2.1-2.2L7 0L2.1 2.2L0 7L-2.1 2.2L-7 0L-2.1-2.2Z" fill="#6d1c29" stroke="#f4ecd9" strokeWidth="1" />
          <text x="-10" y="-5" textAnchor="end" fontFamily="'Golos Text', sans-serif" fontSize="10.2" fontWeight="700" fill="#4e1420" stroke="#f1e7d2" strokeWidth="2.6" paintOrder="stroke" strokeLinejoin="round">
            Ништадт
          </text>
          <text x="-10" y="6" textAnchor="end" fontFamily="'JetBrains Mono', monospace" fontSize="6.4" letterSpacing="0.6" fill="#6d1c29" stroke="#f1e7d2" strokeWidth="2.2" paintOrder="stroke">
            МИР 1721
          </text>
        </g>
      </g>

      {/* Frame and graticule labels */}
      <g pointerEvents="none">
        <rect x="10" y="10" width={W - 20} height={H - 20} fill="none" stroke="#1c3544" strokeWidth="1.2" />
        <rect x="15" y="15" width={W - 30} height={H - 30} fill="none" stroke="#1c3544" strokeOpacity=".4" strokeWidth="0.6" />
        {[15, 20, 25, 30, 35].map((lon) => (
          <g key={lon}>
            <line x1={xOf(lon)} y1={10} x2={xOf(lon)} y2={16} stroke="#1c3544" strokeWidth="0.8" />
            <line x1={xOf(lon)} y1={H - 16} x2={xOf(lon)} y2={H - 10} stroke="#1c3544" strokeWidth="0.8" />
            <text x={xOf(lon)} y={H - 18} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="6.4" fill="#1c3544" opacity=".72">
              {lon}° в. д.
            </text>
          </g>
        ))}
        {[55, 60, 65].map((lat) => (
          <g key={lat}>
            <line x1={10} y1={yOf(lat)} x2={16} y2={yOf(lat)} stroke="#1c3544" strokeWidth="0.8" />
            <line x1={W - 16} y1={yOf(lat)} x2={W - 10} y2={yOf(lat)} stroke="#1c3544" strokeWidth="0.8" />
            <text x={18} y={yOf(lat) - 3} fontFamily="'JetBrains Mono', monospace" fontSize="6.4" fill="#1c3544" opacity=".72">
              {lat}° с. ш.
            </text>
          </g>
        ))}
      </g>

      {/* Compass */}
      <g transform="translate(58 548)" pointerEvents="none" opacity=".82">
        <circle r="27" fill="#f1e7d3" fillOpacity=".55" stroke="#1c3544" strokeOpacity=".65" strokeWidth="1" />
        <circle r="19" fill="none" stroke="#1c3544" strokeOpacity=".35" strokeDasharray="2 3" />
        <path d="M0-24L4.6 0L0 24L-4.6 0Z" fill="#1c3544" fillOpacity=".28" stroke="#1c3544" strokeWidth="0.9" />
        <path d="M-24 0L0-4.6L24 0L0 4.6Z" fill="#1c3544" fillOpacity=".14" stroke="#1c3544" strokeWidth="0.9" />
        <text x="0" y="-31" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="7.5" fill="#1c3544">С</text>
      </g>

      {/* Vignette */}
      <rect width={W} height={H} fill="url(#atlas-vignette)" pointerEvents="none" />
    </svg>
  );
}
