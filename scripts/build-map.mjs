// Build the stylised historical map of the Baltic region (1721) from public-domain
// Natural Earth 1:10m data. The historical borders are modern teaching
// reconstructions drawn over real coastlines; they are not a survey map.
//
// Inputs:  _geo/ne_10m_*.geojson (downloaded from natural-earth-vector)
// Output:  src/data/balticGeo.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const LON0 = 9.5;
const LON1 = 40.5;
const LAT0 = 53.6;
const LAT1 = 66.5;
const K = Math.cos((59 * Math.PI) / 180);
const SCALE = 46;
const PAD = 2.5;
const X = (lon) => +((lon - LON0) * K * SCALE).toFixed(1);
const Y = (lat) => +((LAT1 - lat) * SCALE).toFixed(1);
const W = Math.round((LON1 - LON0) * K * SCALE);
const H = Math.round((LAT1 - LAT0) * SCALE);
const inBox = (lon, lat) => lon > LON0 - PAD && lon < LON1 + PAD && lat > LAT0 - PAD && lat < LAT1 + PAD;

const read = (name) => JSON.parse(readFileSync(resolve(process.cwd(), '_geo', name), 'utf8'));

function simplify(points, tol) {
  if (points.length < 4) return points;
  const sq = tol * tol;
  const sqSegDist = (p, a, b) => {
    let x = a[0];
    let y = a[1];
    const dx = b[0] - x;
    const dy = b[1] - y;
    if (dx !== 0 || dy !== 0) {
      const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
      if (t > 1) {
        x = b[0];
        y = b[1];
      } else if (t > 0) {
        x += dx * t;
        y += dy * t;
      }
    }
    const ddx = p[0] - x;
    const ddy = p[1] - y;
    return ddx * ddx + ddy * ddy;
  };
  const out = [points[0]];
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop();
    let maxD = 0;
    let index = 0;
    for (let i = first + 1; i < last; i++) {
      const d = sqSegDist(points[i], points[first], points[last]);
      if (d > maxD) {
        maxD = d;
        index = i;
      }
    }
    if (maxD > sq) stack.push([first, index], [index, last]);
    else out.push(points[last]);
  }
  return out;
}

function rings(geom) {
  if (!geom) return [];
  if (geom.type === 'Polygon') return geom.coordinates;
  if (geom.type === 'MultiPolygon') return geom.coordinates.flat();
  return [];
}

function ringToPath(ring, tol = 0.65) {
  const pts = [];
  let prev = null;
  for (const [lon, lat] of ring) {
    if (!inBox(lon, lat)) continue;
    const p = [X(lon), Y(lat)];
    if (prev && Math.abs(p[0] - prev[0]) + Math.abs(p[1] - prev[1]) < 0.25) continue;
    pts.push(p);
    prev = p;
  }
  if (pts.length < 3) return '';
  const simp = simplify(pts, tol);
  if (simp.length < 3) return '';
  return 'M' + simp.map((p) => `${p[0]} ${p[1]}`).join('L') + 'Z';
}

function geomToPath(geom, tol = 0.65) {
  return rings(geom)
    .map((r) => ringToPath(r, tol))
    .filter(Boolean)
    .join('');
}

function polygonsToPath(polys, tol = 0.65) {
  return polys
    .map((poly) => geomToPath({ type: 'Polygon', coordinates: poly }, tol))
    .join('');
}

function lineToPath(line, tol = 0.45) {
  const pts = [];
  for (const [lon, lat] of line) {
    if (!inBox(lon, lat)) continue;
    pts.push([X(lon), Y(lat)]);
  }
  if (pts.length < 2) return '';
  const simp = simplify(pts, tol);
  return 'M' + simp.map((p) => `${p[0]} ${p[1]}`).join('L');
}

// --- Natural Earth inputs ---------------------------------------------------
const land = read('ne_10m_land.geojson');
const lakes = read('ne_10m_lakes.geojson');
const rivers = read('ne_10m_rivers_lake_centerlines.geojson');
const countries = read('ne_10m_admin_0_countries.geojson');
const admin1 = read('ne_10m_admin_1_states_provinces.geojson');

const LAND_PATH = land.features.map((f) => geomToPath(f.geometry, 0.75)).join('');

const lakeNames = new Set([
  'Lake Ladoga', 'Lake Onega', 'Lake Peipus', 'Lake Pskov', "Lake Il'Men'", 'Vänern', 'Vättern', 'Mälaren',
  'Hjälmaren', 'Lake Saimaa', 'Päijänne', 'Pielinen', 'Oulujärvi', 'Võrtsjärv', 'Pyhäjärvi', 'Lake Beloye',
  'Lake Vygozero', 'Lake Segozerskoye', 'Lake Topozero', 'Lake Kovdozero', 'Storsjön', 'Siljan', 'Pielinen',
]);
const LAKES_PATH = lakes.features
  .filter((f) => {
    const p = f.properties;
    if ((p.name || '').includes('Reservoir')) return false;
    if (!inBox(...ringCenter(f.geometry))) return false;
    return lakeNames.has(p.name) || (p.scalerank ?? 9) <= 4;
  })
  .map((f) => geomToPath(f.geometry, 0.55))
  .join('');

function ringCenter(geom) {
  const r = rings(geom)[0] || [];
  if (!r.length) return [0, 0];
  let lon = 0;
  let lat = 0;
  for (const p of r) {
    lon += p[0];
    lat += p[1];
  }
  return [lon / r.length, lat / r.length];
}

const riverNames = new Set(['Neva', 'Daugava', 'Neman', 'Vistula', 'Oder', 'Torne', 'Kemijoki', 'Oulujoki', 'Narva', 'Luga', 'Volkhov', 'Svir', 'Western Dvina']);
const RIVERS_PATH = rivers.features
  .filter((f) => {
    const p = f.properties;
    if ((p.scalerank ?? 9) > 5) return false;
    return riverNames.has(p.name) || (p.scalerank ?? 9) <= 3;
  })
  .map((f) => {
    const g = f.geometry;
    if (!g) return '';
    if (g.type === 'LineString') return lineToPath(g.coordinates);
    if (g.type === 'MultiLineString') return g.coordinates.map(lineToPath).join('');
    return '';
  })
  .join('');

// --- Countries and historical regions --------------------------------------
const byIso = {};
for (const f of countries.features) {
  const iso = f.properties.ADM0_A3 || f.properties.ISO_A3;
  if (!byIso[iso]) byIso[iso] = [];
  byIso[iso].push(f.geometry);
}
const countryPath = (iso) => (byIso[iso] || []).map((g) => geomToPath(g, 0.7)).join('');

const RUSSIA_PATH = countryPath('RUS');
const LATVIA_PATH = countryPath('LVA');

const SWEDEN_ONLY_PATH = countryPath('SWE');
const FINLAND_PATH = countryPath('FIN');
const SWEDEN_PATH = [SWEDEN_ONLY_PATH, FINLAND_PATH].join('');
const NEUTRAL_PATH = ['NOR', 'DNK', 'DEU', 'POL', 'LTU', 'BLR', 'CZE', 'SVK', 'UKR'].map(countryPath).join('');

// Estonian counties (Natural Earth admin-1)
const estNorth = ['Harju', 'Lääne-Viru', 'Ida-Viru', 'Lääne', 'Rapla', 'Järva'];
const estSouth = ['Pärnu', 'Viljandi', 'Tartu', 'Valga', 'Võru', 'Põlva', 'Jõgeva'];
const estIslands = ['Saare', 'Hiiu'];
const estFeatures = admin1.features.filter((f) => f.properties.adm0_a3 === 'EST');
const estPath = (names) => estFeatures.filter((f) => names.includes(f.properties.name)).map((f) => geomToPath(f.geometry, 0.55)).join('');
const ESTONIA_PATH = estPath(estNorth);
const LIVONIA_EST_PATH = estPath(estSouth);
const OSEL_PATH = estPath(['Saare']);
const DAGO_PATH = estPath(['Hiiu']);

// Custom polygons (lon, lat), clipped in the browser by country clipPaths.
const toPoly = (coords) => {
  const pp = simplify(coords.map(([lon, lat]) => [X(lon), Y(lat)]), 0.1);
  return 'M' + pp.map((p) => `${p[0]} ${p[1]}`).join('L') + 'Z';
};

// Ingria: Narva river – Neva – southern Ladoga – Luga, clipped to Russia.
const INGRIA_PATH = toPoly([
  [28.12, 59.45], [28.16, 59.15], [28.55, 58.98], [29.2, 58.9], [29.75, 58.72], [30.3, 58.82],
  [30.9, 58.95], [31.35, 59.15], [31.75, 59.45], [32.05, 59.8], [32.3, 60.1], [32.0, 60.35],
  [31.0, 60.55], [30.75, 60.6], [30.42, 60.28], [29.92, 60.08], [29.1, 59.92], [28.55, 59.72],
  [28.12, 59.45],
]);

// Vyborg and Kexholm counties (southern part), clipped to Russia.
const KARELIA_PATH = toPoly([
  [26.3, 60.13], [28.5, 60.1], [29.92, 60.08], [30.42, 60.28], [30.75, 60.6], [31.4, 60.7],
  [31.4, 61.5], [30.7, 61.55], [30.1, 61.42], [29.3, 61.38], [28.4, 61.25], [26.3, 61.25],
  [26.3, 60.13],
]);

// Swedish Livonia in Latvia (Vidzeme), north of the Daugava, clipped to Latvia.
const VIDZEME_PATH = toPoly([
  [24.3, 57.62], [25.2, 57.92], [26.3, 58.02], [26.75, 57.86], [26.95, 57.55], [26.82, 57.2],
  [26.3, 56.96], [25.85, 56.78], [25.35, 56.62], [25.0, 56.62], [24.6, 56.74], [24.12, 56.94],
  [24.0, 57.06], [24.05, 57.35], [24.3, 57.62],
]);

// Duchy of Courland and Semigallia (not part of Russia in 1721), clipped to Latvia.
const COURLAND_PATH = toPoly([
  [20.5, 55.2], [27.7, 55.2], [27.7, 56.1], [26.6, 56.25], [25.75, 56.35], [25.5, 56.48],
  [25.08, 56.56], [24.7, 56.68], [24.3, 56.78], [24.12, 56.94], [24.0, 57.06], [20.5, 57.06], [20.5, 55.2],
]);

// Inflanty / Latgale (Polish-Lithuanian Commonwealth), clipped to Latvia.
const LATGALE_PATH = toPoly([
  [25.08, 56.56], [25.5, 56.48], [25.75, 56.35], [26.6, 56.25], [27.7, 56.1], [28.6, 56.1],
  [28.6, 58.0], [27.0, 58.0], [26.95, 57.55], [26.82, 57.2], [26.3, 56.96], [25.85, 56.78],
  [25.35, 56.62], [25.08, 56.56],
]);

// --- Points and labels ------------------------------------------------------
const pt = ([lon, lat]) => [X(lon), Y(lat)];
const POINTS = {
  stockholm: pt([18.07, 59.33]),
  turku: pt([22.27, 60.45]),
  helsinki: pt([24.94, 60.17]),
  vyborg: pt([28.73, 60.71]),
  kexholm: pt([30.12, 61.04]),
  petersburg: pt([30.32, 59.94]),
  narva: pt([28.19, 59.38]),
  revel: pt([24.75, 59.44]),
  dorpat: pt([26.72, 58.38]),
  riga: pt([24.11, 56.95]),
  nystad: pt([21.41, 60.8]),
  gangut: pt([23.08, 59.94]),
  grengam: pt([20.3, 60.0]),
};

const out = `// Generated by scripts/build-map.mjs from Natural Earth 1:10m (public domain).
// Historical borders are a teaching reconstruction, not a survey map.
export const BALTIC_MAP = {
  width: ${W},
  height: ${H},
  lon0: ${LON0},
  lon1: ${LON1},
  lat0: ${LAT0},
  lat1: ${LAT1},
} as const;

export const GEO = {
  land: ${JSON.stringify(LAND_PATH)},
  lakes: ${JSON.stringify(LAKES_PATH)},
  rivers: ${JSON.stringify(RIVERS_PATH)},
  neutral: ${JSON.stringify(NEUTRAL_PATH)},
  sweden: ${JSON.stringify(SWEDEN_PATH)},
  swedenOnly: ${JSON.stringify(SWEDEN_ONLY_PATH)},
  finland: ${JSON.stringify(FINLAND_PATH)},
  russia: ${JSON.stringify(RUSSIA_PATH)},
  latvia: ${JSON.stringify(LATVIA_PATH)},
  estonia: ${JSON.stringify(ESTONIA_PATH)},
  livoniaEst: ${JSON.stringify(LIVONIA_EST_PATH)},
  osel: ${JSON.stringify(OSEL_PATH)},
  dago: ${JSON.stringify(DAGO_PATH)},
  ingria: ${JSON.stringify(INGRIA_PATH)},
  karelia: ${JSON.stringify(KARELIA_PATH)},
  vidzeme: ${JSON.stringify(VIDZEME_PATH)},
  courland: ${JSON.stringify(COURLAND_PATH)},
  latgale: ${JSON.stringify(LATGALE_PATH)},
} as const;

export const GEO_POINTS = ${JSON.stringify(POINTS, null, 2)} as const;
`;

writeFileSync(resolve(process.cwd(), 'src/data/balticGeo.ts'), out, 'utf8');
console.log(`Built map ${W}x${H}. Land ${LAND_PATH.length} chars, lakes ${LAKES_PATH.length}, rivers ${RIVERS_PATH.length}`);
