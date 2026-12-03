import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const topojson = require('./geo/node_modules/topojson-client');
const world = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'scratch/geo/node_modules/world-atlas/countries-50m.json'), 'utf8')
);

// Continental Africa + adjacent island nations inside [-18.5..52, -35.5..38]
const AFRICA_ISO_NUMERIC = new Set([
  '012', '024', '204', '072', '854', '108', '120', '140', '148',
  '174', '178', '180', '384', '262', '818', '226', '232', '748', '231',
  '266', '270', '288', '324', '624', '404', '426', '430', '434', '450',
  '454', '466', '478', '504', '508', '516', '562', '566', '646',
  '678', '686', '694', '706', '710', '728', '729', '834', '768',
  '788', '800', '732', '894', '716'
]);

const features = topojson.feature(world, world.objects.countries).features;
const isSomaliland = (f) => (f.properties?.name || '').toLowerCase().includes('somaliland');
const africaFeatures = features.filter((f) => AFRICA_ISO_NUMERIC.has(String(f.id)) || isSomaliland(f));

const W = 580;
const H = 500;
const PAD_L = 16;
const PAD_R = 172;
const PAD_T = 18;
const PAD_B = 18;

const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const minLon = -18.2;
const maxLon = 51.8;
const minLat = -35.2;
const maxLat = 37.8;
const minMY = mercY(minLat);
const maxMY = mercY(maxLat);

const availW = W - PAD_L - PAD_R;
const availH = H - PAD_T - PAD_B;
const scaleX = availW / (maxLon - minLon);
const scaleY = availH / (maxMY - minMY);
const scale = Math.min(scaleX * (180 / Math.PI), scaleY);
const contentW = ((maxLon - minLon) * Math.PI / 180) * scale;
const contentH = (maxMY - minMY) * scale;
const offX = PAD_L + (availW - contentW) / 2;
const offY = PAD_T + (availH - contentH) / 2;

function project([lon, lat]) {
  const x = offX + ((lon - minLon) * Math.PI / 180) * scale;
  const y = offY + (maxMY - mercY(lat)) * scale;
  return [x, y];
}

function ringToPath(ring) {
  if (!ring || ring.length < 3) return '';
  const pts = [];
  let lastX = null;
  let lastY = null;
  for (let i = 0; i < ring.length; i++) {
    const [x, y] = project(ring[i]);
    if (lastX === null || Math.hypot(x - lastX, y - lastY) >= 0.75 || i === ring.length - 1) {
      pts.push([Number(x.toFixed(1)), Number(y.toFixed(1))]);
      lastX = x;
      lastY = y;
    }
  }
  if (pts.length < 3) return '';
  return (
    pts.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x} ${y}`).join('') + 'Z'
  );
}

function geomToPath(geom) {
  if (geom.type === 'Polygon') {
    return geom.coordinates.map(ringToPath).join('');
  }
  if (geom.type === 'MultiPolygon') {
    return geom.coordinates.map((poly) => poly.map(ringToPath).join('')).join('');
  }
  return '';
}

const TARGET_IDS = new Map([
  ['404', 'Kenya'],
  ['800', 'Uganda'],
  ['834', 'Tanzania'],
]);

const basePaths = [];
const highlightPaths = [];

for (const f of africaFeatures) {
  const id = String(f.id || '');
  const d = geomToPath(f.geometry);
  if (!d) continue;
  const name = TARGET_IDS.get(id) || f.properties?.name || id;
  if (TARGET_IDS.has(id)) {
    highlightPaths.push({ id, name, d });
  } else {
    basePaths.push({ id, name, d });
  }
}

const cities = [
  { name: 'Kampala', country: 'Uganda', lon: 32.5825, lat: 0.3476, labelY: 222 },
  { name: 'Nairobi', country: 'Kenya', lon: 36.8219, lat: -1.2921, labelY: 264 },
  { name: 'Dar es Salaam', country: 'Tanzania', lon: 39.2083, lat: -6.7924, labelY: 306 },
].map((c) => {
  const [x, y] = project([c.lon, c.lat]);
  return { ...c, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
});

const eqY = Number(project([0, 0])[1].toFixed(1));
const tropN = Number(project([0, 23.436])[1].toFixed(1));
const tropS = Number(project([0, -23.436])[1].toFixed(1));

const labelX = 414;
const componentCode = `---
/**
 * src/components/medical-camps/AfricaMapSvg.astro
 * Geographically accurate Africa country-boundary map generated from Natural Earth 1:50m (world-atlas)
 * Mercator projection highlighting Uganda, Kenya, and Tanzania with exact lat/lon pins for Kampala, Nairobi, and Dar es Salaam.
 */
---

<svg
  class="nh-africa-svg"
  viewBox="0 0 ${W} ${H}"
  role="img"
  aria-label="Geographically accurate map of Africa showing country boundaries, highlighting Uganda (Kampala), Kenya (Nairobi), and Tanzania (Dar es Salaam)"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <linearGradient id="nh-africa-sea" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7FAFD" />
      <stop offset="100%" stop-color="#EDF3FA" />
    </linearGradient>
    <linearGradient id="nh-ea-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EAD2A3" />
      <stop offset="100%" stop-color="#D7B472" />
    </linearGradient>
    <filter id="nh-pin-shadow" x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0F2347" flood-opacity="0.22" />
    </filter>
  </defs>

  <!-- Map ocean backdrop -->
  <rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="url(#nh-africa-sea)" />

  <!-- Subtle latitude parallels for geographic framing -->
  <g stroke="#CBD5E1" stroke-opacity="0.45" stroke-width="0.75" stroke-dasharray="3 4">
    <line x1="12" y1="${tropN}" x2="${W - 12}" y2="${tropN}" />
    <line x1="12" y1="${eqY}" x2="${W - 12}" y2="${eqY}" />
    <line x1="12" y1="${tropS}" x2="${W - 12}" y2="${tropS}" />
  </g>
  <text x="20" y="${eqY - 5}" font-family="'Inter', system-ui, sans-serif" font-size="8.5" font-weight="600" letter-spacing="0.08em" fill="#64748B" opacity="0.7">EQUATOR 0°</text>

  <!-- African country boundaries (Natural Earth 1:50m) -->
  <g fill="#DFE7F2" stroke="#FFFFFF" stroke-width="0.85" stroke-linejoin="round">
${basePaths.map((p) => `    <path d="${p.d}"><title>${p.name}</title></path>`).join('\n')}
  </g>

  <!-- Target planned camp countries: Uganda, Kenya, Tanzania -->
  <g fill="url(#nh-ea-gold)" stroke="#8C6A35" stroke-width="1.25" stroke-linejoin="round">
${highlightPaths.map((p) => `    <path d="${p.d}"><title>${p.name}</title></path>`).join('\n')}
  </g>

  <!-- Subtle leader callouts in clear Indian Ocean space -->
  <g fill="none" stroke="#0F2347" stroke-width="1.25" stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round">
    <!-- Kampala (Uganda) -->
    <polyline points="${cities[0].x},${cities[0].y} ${cities[0].x + 20},${cities[0].labelY} ${labelX},${cities[0].labelY}" />
    <!-- Nairobi (Kenya) -->
    <polyline points="${cities[1].x},${cities[1].y} ${cities[1].x + 18},${cities[1].labelY} ${labelX},${cities[1].labelY}" />
    <!-- Dar es Salaam (Tanzania) -->
    <polyline points="${cities[2].x},${cities[2].y} ${cities[2].x + 16},${cities[2].labelY} ${labelX},${cities[2].labelY}" />
  </g>

  <!-- Exact geographic location pins -->
  <g filter="url(#nh-pin-shadow)">
${cities
  .map(
    (c) => `    <g>
      <circle cx="${c.x}" cy="${c.y}" r="8.5" fill="#B08D57" fill-opacity="0.28" />
      <path d="M${c.x} ${c.y - 14}c-3.9 0-7 3.1-7 7 0 5.2 7 12.2 7 12.2s7-7 7-12.2c0-3.9-3.1-7-7-7z" fill="#0F2347" stroke="#FFFFFF" stroke-width="1.5" transform="translate(0, -5.2)" />
      <circle cx="${c.x}" cy="${(c.y - 12.2).toFixed(1)}" r="2.5" fill="#F2E2C1" />
      <circle cx="${c.x}" cy="${c.y}" r="2.6" fill="#0F2347" stroke="#FFFFFF" stroke-width="1.2" />
    </g>`
  )
  .join('\n')}
  </g>

  <!-- Non-overlapping editorial city & country callout pills -->
  <g font-family="'Plus Jakarta Sans', 'Inter', system-ui, sans-serif">
${cities
  .map((c, idx) => {
    const w = idx === 2 ? 156 : idx === 0 ? 132 : 126;
    const ry = c.labelY - 13;
    return `    <g transform="translate(${labelX}, ${ry})">
      <rect width="${w}" height="26" rx="13" fill="#0F2347" stroke="#E5D1A7" stroke-width="1" />
      <circle cx="13" cy="13" r="3.2" fill="#D7B472" />
      <text x="23" y="16.5" font-size="11" font-weight="600" fill="#FFFFFF">${c.name} <tspan fill="#E5D1A7" font-weight="500">· ${c.country}</tspan></text>
    </g>`;
  })
  .join('\n')}
  </g>

  <!-- Atlantic Ocean region micro-badge -->
  <g transform="translate(22, 392)" font-family="'Inter', system-ui, sans-serif">
    <rect width="154" height="58" rx="8" fill="#FFFFFF" fill-opacity="0.92" stroke="#D8E2EE" />
    <text x="12" y="20" font-size="9" font-weight="700" letter-spacing="0.08em" fill="#8C6A35">PLANNED CORRIDOR</text>
    <text x="12" y="36" font-size="11.5" font-weight="700" fill="#0F2347">East Africa Focus</text>
    <text x="12" y="50" font-size="10" fill="#475569">Uganda · Kenya · Tanzania</text>
  </g>
</svg>
`;

const outPath = path.join(process.cwd(), 'src/components/medical-camps/AfricaMapSvg.astro');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, componentCode);
console.log('Wrote component:', outPath, 'bytes:', componentCode.length);
console.log('Cities:', cities);
