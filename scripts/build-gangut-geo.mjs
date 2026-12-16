// Build real coastline geometry for the Gangut (Hanko peninsula) battle map
// from OpenStreetMap coastline data (© OpenStreetMap contributors, ODbL).
//
// Input:  _geo/osm-hanko-coastline.json — Overpass API response for:
//   [out:json][timeout:90];
//   way["natural"="coastline"](59.70,22.30,60.20,23.90);
//   out geom;
// Output: src/data/gangutGeo.ts
//
// Projection: equirectangular, equal scale along latitude 59.85° N so that
// the map is not stretched horizontally. The extent is a teaching map of the
// Hanko peninsula; coastlines are real OSM data, simplified for this scale.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// --- Map extent & frame ------------------------------------------------------
export const LON0 = 22.845;
export const LON1 = 23.435;
export const LAT0 = 59.762;
export const LAT1 = 59.935;
export const W = 1200;
export const H = 700;

const K = Math.cos((59.85 * Math.PI) / 180);
const SX = W / (LON1 - LON0);
const SY = H / (LAT1 - LAT0);
export const X = (lon) => +((lon - LON0) * SX).toFixed(1);
export const Y = (lat) => +((LAT1 - lat) * SY).toFixed(1);

// --- Input -------------------------------------------------------------------
const data = JSON.parse(readFileSync(resolve(process.cwd(), '_geo', 'osm-hanko-coastline.json'), 'utf8'));
const ways = data.elements.filter((e) => e.type === 'way' && e.geometry && e.nodes);

function sarea(pts) {
  let s = 0;
  for (let i = 0; i < pts.length - 1; i++) s += pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1];
  return s / 2;
}
const KM2_PER_DEG2 = 111.2 * 111.2 * K;

// --- Stitch open ways into coastline chains ---------------------------------
// Closed ways are islands; open ways form the mainland coast. Stitch by node id.
const islandsRaw = [];
const open = [];
for (const w of ways) {
  if (w.nodes[0] === w.nodes[w.nodes.length - 1]) {
    islandsRaw.push(w.geometry.map((p) => [p.lon, p.lat]));
  } else {
    open.push(w);
  }
}
const byEnd = new Map();
open.forEach((w, i) => {
  for (const id of [w.nodes[0], w.nodes[w.nodes.length - 1]]) {
    if (!byEnd.has(id)) byEnd.set(id, []);
    byEnd.get(id).push(i);
  }
});
const used = new Set();
const chains = [];
for (let i = 0; i < open.length; i++) {
  if (used.has(i)) continue;
  used.add(i);
  const w = open[i];
  let chain = w.geometry.map((p) => [p.lon, p.lat]);
  let sn = w.nodes[0];
  let en = w.nodes[w.nodes.length - 1];
  for (let changed = true; changed; ) {
    changed = false;
    for (const j of byEnd.get(en) || []) {
      if (used.has(j)) continue;
      used.add(j);
      const x = open[j];
      let g = x.geometry.map((p) => [p.lon, p.lat]);
      if (x.nodes[0] === en) {
        chain.push(...g.slice(1));
        en = x.nodes[x.nodes.length - 1];
      } else {
        g.reverse();
        chain.push(...g.slice(1));
        en = x.nodes[0];
      }
      changed = true;
      break;
    }
  }
  for (let changed = true; changed; ) {
    changed = false;
    for (const j of byEnd.get(sn) || []) {
      if (used.has(j)) continue;
      used.add(j);
      const x = open[j];
      let g = x.geometry.map((p) => [p.lon, p.lat]);
      if (x.nodes[x.nodes.length - 1] === sn) {
        chain.unshift(...g.slice(0, -1));
        sn = x.nodes[0];
      } else {
        g.reverse();
        chain.unshift(...g.slice(0, -1));
        sn = x.nodes[x.nodes.length - 1];
      }
      changed = true;
      break;
    }
  }
  chains.push({ chain, sn, en, closed: sn === en, isMainland: false });
  if (sn === en) islandsRaw.push(chain);
}
// The long open chain that spans the Hanko peninsula is the mainland coastline.
const openChains = chains.filter((c) => !c.closed);
const mainlandChain = openChains.sort((a, b) => b.chain.length - a.chain.length)[0];
mainlandChain.isMainland = true;

// --- Douglas–Peucker simplification (in pixel space) ------------------------
function sqSegDist(p, a, b) {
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
  return (p[0] - x) ** 2 + (p[1] - y) ** 2;
}
function simplify(points, tol) {
  if (points.length < 4) return points;
  const sq = tol * tol;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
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
    if (maxD > sq) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  return points.filter((_, i) => keep[i]);
}
function simplifyClosed(pts, tol) {
  // rotate to the point far from the first to get a stable split
  let far = 0;
  let fd = -1;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2;
    if (d > fd) {
      fd = d;
      far = i;
    }
  }
  const a = simplify(pts.slice(0, far + 1), tol);
  const b = simplify(pts.slice(far), tol);
  return [...a.slice(0, -1), ...b];
}

// --- Clip polygon against map rectangle (Sutherland–Hodgman) -----------------
function clipEdge(pts, inside, intersect) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const cur = pts[i];
    const prev = pts[(i + pts.length - 1) % pts.length];
    const ci = inside(cur);
    const pi = inside(prev);
    if (ci) {
      if (!pi) out.push(intersect(prev, cur));
      out.push(cur);
    } else if (pi) {
      out.push(intersect(prev, cur));
    }
  }
  return out;
}
function clipRect(poly, x0, y0, x1, y1) {
  let p = poly;
  p = clipEdge(p, (q) => q[0] >= x0, (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])]);
  p = clipEdge(p, (q) => q[0] <= x1, (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])]);
  p = clipEdge(p, (q) => q[1] >= y0, (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0]);
  p = clipEdge(p, (q) => q[1] <= y1, (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1]);
  return p;
}

// --- Mainland polygon: close the open chain around the north/west -----------
// The Overpass extract returns complete ways, so the open mainland chain ends
// outside the map extent (its endpoints lie to the north and north-east of the
// map rectangle). We close it with a far-away detour that stays outside the
// map rect: north from the end, west, south, then back to the start.
const mChain = mainlandChain.chain;
const cStart = mChain[0];
const cEnd = mChain[mChain.length - 1];
const FAR_LAT = 62.5;
const FAR_LON = 19.0;
if (cStart[1] <= LAT1 || cEnd[1] <= LAT1 || cEnd[0] <= LON1) {
  console.warn('Unexpected mainland chain endpoints — check the closing detour:', cStart, cEnd);
}
const closing = [
  [cEnd[0], FAR_LAT],
  [FAR_LON, FAR_LAT],
  [FAR_LON, cStart[1]],
  cStart,
];
const mainlandClosed = [...mChain, ...closing];
const rawMainland = mainlandClosed.map((p) => [p[0], p[1]]);
const rawArea = sarea(rawMainland);
if (rawArea < 0) console.warn('Mainland polygon orientation is clockwise (land expected on the left).');
const clipped = clipRect(rawMainland, LON0, LAT0, LON1, LAT1);
const clippedPx = clipped.map((p) => [X(p[0]), Y(p[1])]);
const mainSimp = simplifyClosed([...clippedPx, clippedPx[0]], 0.55);
const MAINLAND = 'M' + mainSimp.map((p) => `${p[0]} ${p[1]}`).join('L') + 'Z';

// Coastline stroke (no boundary closing): clip the mainland chain to the rect.
function clipPolyline(pts, x0, y0, x1, y1) {
  // Liang–Barsky per segment
  const out = [];
  const clipSeg = (a, b) => {
    let t0 = 0;
    let t1 = 1;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const p = [-dx, dx, -dy, dy];
    const q = [a[0] - x0, x1 - a[0], a[1] - y0, y1 - a[1]];
    for (let i = 0; i < 4; i++) {
      if (p[i] === 0) {
        if (q[i] < 0) return null;
      } else {
        const r = q[i] / p[i];
        if (p[i] < 0) {
          if (r > t1) return null;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return null;
          if (r < t1) t1 = r;
        }
      }
    }
    return [
      [a[0] + t0 * dx, a[1] + t0 * dy],
      [a[0] + t1 * dx, a[1] + t1 * dy],
    ];
  };
  let cur = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const s = clipSeg(pts[i], pts[i + 1]);
    if (!s) {
      if (cur.length) out.push(cur);
      cur = [];
      continue;
    }
    if (!cur.length) cur.push(s[0]);
    else if (Math.abs(cur[cur.length - 1][0] - s[0][0]) + Math.abs(cur[cur.length - 1][1] - s[0][1]) > 1e-6) {
      out.push(cur);
      cur = [s[0]];
    }
    cur.push(s[1]);
  }
  if (cur.length) out.push(cur);
  return out;
}
const coastParts = clipPolyline(mChain.map((p) => [X(p[0]), Y(p[1])]), -2, -2, W + 2, H + 2);
const COAST = coastParts
  .map((part) => {
    const simp = simplify(part, 0.35);
    return 'M' + simp.map((p) => `${+p[0].toFixed(1)} ${+p[1].toFixed(1)}`).join('L');
  })
  .filter((d) => d.length > 8)
  .join('');

// --- Islands & skerries ------------------------------------------------------
const PAD = 0.03;
const islandPolys = [];
for (const ring of islandsRaw) {
  if (!ring.length) continue;
  const lons = ring.map((p) => p[0]);
  const lats = ring.map((p) => p[1]);
  const minx = Math.min(...lons);
  const maxx = Math.max(...lons);
  const miny = Math.min(...lats);
  const maxy = Math.max(...lats);
  if (maxx < LON0 - PAD || minx > LON1 + PAD || maxy < LAT0 - PAD || miny > LAT1 + PAD) continue;
  const km2 = Math.abs(sarea(ring)) * KM2_PER_DEG2;
  if (km2 < 0.004) continue; // rocks and specks smaller than ~60×60 m
  islandPolys.push({ ring, km2, minx, maxx, miny, maxy });
}
islandPolys.sort((a, b) => b.km2 - a.km2);

const islandsLarge = [];
const skerries = [];
const SKERRY_MIN = 0.028; // km² — larger islands get individual outlines/details
for (const isl of islandPolys) {
  const clippedPx = clipRect(isl.ring, LON0 - 0.002, LAT0 - 0.002, LON1 + 0.002, LAT1 + 0.002).map((p) => [X(p[0]), Y(p[1])]);
  if (clippedPx.length < 4) continue;
  const tol = isl.km2 > 0.5 ? 0.4 : 0.32;
  const simp = simplifyClosed([...clippedPx, clippedPx[0]], tol);
  if (simp.length < 4) continue;
  const d = 'M' + simp.map((p) => `${+p[0].toFixed(1)} ${+p[1].toFixed(1)}`).join('L') + 'Z';
  const xs = simp.map((p) => p[0]);
  const ys = simp.map((p) => p[1]);
  const cx = +((Math.min(...xs) + Math.max(...xs)) / 2).toFixed(1);
  const cy = +((Math.min(...ys) + Math.max(...ys)) / 2).toFixed(1);
  if (isl.km2 >= SKERRY_MIN) islandsLarge.push({ d, cx, cy, km2: +isl.km2.toFixed(2) });
  else skerries.push(d);
}

// --- Peninsula width helper (for choosing the portage) ----------------------
// Vertical cross-section of the peninsula through the mainland fill polygon.
function widthAtLon(lon, latTop, latBottom) {
  // sample points along the meridian, test point-in-polygon of the clipped mainland
  let inside = 0;
  let first = null;
  let last = null;
  for (let lat = latTop; lat >= latBottom; lat -= 0.0005) {
    let hit = false;
    for (let i = 0; i < clipped.length; i++) {
      const a = clipped[i];
      const b = clipped[(i + 1) % clipped.length];
      if (a[1] > lat !== b[1] > lat) {
        const xInt = a[0] + ((lat - a[1]) * (b[0] - a[0])) / (b[1] - a[1]);
        if (xInt > lon) hit = !hit;
      }
    }
    if (hit) {
      inside++;
      if (first === null) first = lat;
      last = lat;
    }
  }
  return { km: inside * 0.0005 * 111.2, north: first, south: last };
}
const widths = [];
for (let lon = 22.94; lon <= 23.3; lon += 0.02) {
  const w = widthAtLon(lon, 59.935, 59.762);
  widths.push({ lon: +lon.toFixed(2), km: +w.km.toFixed(2), north: w.north && +w.north.toFixed(3), south: w.south && +w.south.toFixed(3) });
}

// --- Output ------------------------------------------------------------------
const out = `// AUTO-GENERATED by scripts/build-gangut-geo.mjs — do not edit by hand.
// Coastlines: © OpenStreetMap contributors, ODbL 1.0 (natural=coastline extract).
// Equirectangular projection, equal scale at 59.85° N; map extent is a
// teaching reconstruction of the Hanko peninsula (not a survey map).

export const GANGUT_MAP = {
  width: ${W},
  height: ${H},
  lon0: ${LON0},
  lon1: ${LON1},
  lat0: ${LAT0},
  lat1: ${LAT1},
} as const;

export const GANGUT_X = (lon: number) => +((lon - ${LON0}) * ${SX.toFixed(3)}).toFixed(1);
export const GANGUT_Y = (lat: number) => +((${LAT1} - lat) * ${SY.toFixed(3)}).toFixed(1);

export const MAINLAND_PATH = ${JSON.stringify(MAINLAND)};

export const MAINLAND_COAST_PATH = ${JSON.stringify(COAST)};

export interface GangutIsland {
  d: string;
  cx: number;
  cy: number;
  km2: number;
}

export const ISLANDS: GangutIsland[] = ${JSON.stringify(islandsLarge, null, 0)};

export const SKERRIES_PATH = ${JSON.stringify(skerries.join(''))};
`;

writeFileSync(resolve(process.cwd(), 'src', 'data', 'gangutGeo.ts'), out);
console.log(
  `mainland pts=${mainSimp.length}, coast len=${COAST.length}, islands=${islandsLarge.length}, skerries=${skerries.length}, total polygons=${islandPolys.length}`,
);
console.log('peninsula widths (lon, km, north, south):');
for (const w of widths) console.log(`  ${w.lon}  ${w.km} km  [${w.north} … ${w.south}]`);
console.log('largest islands:', islandsLarge.slice(0, 12).map((i) => `${i.km2}km²@(${i.cx},${i.cy})`).join(', '));
