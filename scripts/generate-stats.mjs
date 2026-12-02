// Genera assets/activity.svg y assets/stats.svg con datos públicos de GitHub.
// Uso: node scripts/generate-stats.mjs [usuario]   (Node 18+, sin dependencias)
// En GitHub Actions usa GITHUB_TOKEN si existe para evitar el límite de la API.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const USER = process.argv[2] || process.env.GITHUB_REPOSITORY_OWNER || 'KevinCastaneda10';
const ASSETS = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const headers = { 'User-Agent': 'profile-stats', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const C = {
  bg0: '#05070f', bg1: '#0b1026', bg2: '#151c3a', line: '#2a3370',
  cyan: '#7df9ff', purple: '#b388ff', pink: '#ff6ec7', green: '#50fa7b',
  text: '#e6e9ff', muted: '#8b93c9',
};
const LEVELS = [C.bg2, '#1f3a6e', '#2f6fa8', '#4fb3d9', C.cyan];
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function getJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

// ---------- datos ----------
async function getContributions() {
  const html = await (await fetch(`https://github.com/users/${USER}/contributions`, { headers })).text();
  const counts = {};
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^(\d+) contribution/);
    counts[m[1]] = n ? Number(n[1]) : 0;
  }
  const days = [];
  for (const m of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
    const tag = m[0];
    const date = tag.match(/data-date="([^"]+)"/)?.[1];
    const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0);
    const id = tag.match(/id="([^"]+)"/)?.[1];
    if (date) days.push({ date, level, count: counts[id] ?? 0 });
  }
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

async function getRepoStats() {
  const repos = await getJson(`https://api.github.com/users/${USER}/repos?per_page=100`);
  const own = repos.filter((r) => !r.fork);
  const langs = {};
  for (const r of own) {
    const l = await getJson(r.languages_url).catch(() => ({}));
    for (const [k, v] of Object.entries(l)) langs[k] = (langs[k] || 0) + v;
  }
  return {
    repos: own.length,
    stars: own.reduce((s, r) => s + r.stargazers_count, 0),
    langs: Object.entries(langs).sort((a, b) => b[1] - a[1]),
  };
}

// ---------- activity.svg: mapa de calor + línea semanal ----------
function activitySvg(days) {
  const W = 880, H = 300, cell = 12, gap = 3, x0 = 46, y0 = 74;
  const total = days.reduce((s, d) => s + d.count, 0);
  const weeks = [];
  for (const d of days) {
    const dow = new Date(d.date + 'T00:00:00Z').getUTCDay();
    if (dow === 0 || !weeks.length) weeks.push([]);
    weeks.at(-1).push({ ...d, dow });
  }

  let cells = '', months = '', lastMonth = -1, lastLabel = -9;
  weeks.forEach((w, wi) => {
    const x = x0 + wi * (cell + gap);
    const m = new Date(w[0].date + 'T00:00:00Z').getUTCMonth();
    if (m !== lastMonth) {
      // evita etiquetas encimadas cuando dos meses caen en semanas seguidas
      if (wi - lastLabel >= 3 && wi < weeks.length - 2) {
        months += `<text x="${x}" y="${y0 - 8}" class="s">${MESES[m]}</text>`;
        lastLabel = wi;
      }
      lastMonth = m;
    }
    for (const d of w) {
      const y = y0 + d.dow * (cell + gap);
      cells += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="${LEVELS[d.level]}" class="c" style="animation-delay:${(wi * 0.025).toFixed(3)}s"><title>${d.count} · ${d.date}</title></rect>`;
    }
  });

  // línea de contribuciones por semana
  const sums = weeks.map((w) => w.reduce((s, d) => s + d.count, 0));
  const max = Math.max(1, ...sums);
  const gy0 = 268, gh = 70;
  const pts = sums.map((v, i) => [x0 + i * (cell + gap) + cell / 2, gy0 - (v / max) * gh]);
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${path} L${pts.at(-1)[0].toFixed(1)} ${gy0} L${pts[0][0].toFixed(1)} ${gy0} Z`;
  const peak = pts[sums.indexOf(max)];
  const gridRight = x0 + weeks.length * (cell + gap);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${total} contribuciones en el último año">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg0}"/><stop offset="1" stop-color="${C.bg2}"/></linearGradient>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.purple}" stop-opacity=".45"/><stop offset="1" stop-color="${C.purple}" stop-opacity="0"/></linearGradient>
    <filter id="neon" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <style>
    text { font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace; }
    .s { font-size: 10.5px; fill: ${C.muted}; }
    .c { opacity: 0; animation: pop .5s ease-out forwards; transform-box: fill-box; transform-origin: center; }
    @keyframes pop { from { opacity: 0; transform: scale(.3) } to { opacity: 1; transform: scale(1) } }
    .ln { stroke-dasharray: 3000; stroke-dashoffset: 3000; animation: draw 3s 1.2s ease-out forwards; }
    @keyframes draw { to { stroke-dashoffset: 0 } }
    .ar { opacity: 0; animation: fade 1.5s 2.5s forwards; }
    @keyframes fade { to { opacity: 1 } }
    .scan { animation: scan 6s linear infinite; }
    @keyframes scan { from { transform: translateX(0) } to { transform: translateX(${gridRight - x0}px) } }
    .pk { animation: pk 1.6s ease-in-out infinite; }
    @keyframes pk { 50% { opacity: .3 } }
    .blink { animation: blink 1s steps(2) infinite; }
    @keyframes blink { 50% { opacity: 0 } }
  </style>
  <rect width="${W}" height="${H}" rx="18" fill="url(#bg)"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="${C.line}"/>

  <text x="26" y="32" font-size="13" fill="${C.cyan}">git log --since="1 year"<tspan class="blink">_</tspan></text>
  <text x="${W - 26}" y="32" font-size="13" fill="${C.text}" text-anchor="end"><tspan fill="${C.pink}" font-weight="700">${total}</tspan> contribuciones</text>

  ${months}
  <text x="14" y="${y0 + 1 * (cell + gap) + 10}" class="s">lun</text>
  <text x="14" y="${y0 + 3 * (cell + gap) + 10}" class="s">mié</text>
  <text x="14" y="${y0 + 5 * (cell + gap) + 10}" class="s">vie</text>
  ${cells}
  <rect class="scan" x="${x0 - 2}" y="${y0 - 2}" width="${cell + 4}" height="${7 * (cell + gap) + 1}" rx="4" fill="${C.cyan}" opacity=".12"/>

  <line x1="${x0}" y1="${gy0}" x2="${gridRight}" y2="${gy0}" stroke="${C.line}"/>
  <text x="14" y="${gy0 - gh + 4}" class="s">${max}</text>
  <text x="14" y="${gy0 + 4}" class="s">0</text>
  <path d="${area}" fill="url(#area)" class="ar"/>
  <path d="${path}" fill="none" stroke="${C.purple}" stroke-width="2" stroke-linejoin="round" class="ln" filter="url(#neon)"/>
  <circle cx="${peak[0].toFixed(1)}" cy="${peak[1].toFixed(1)}" r="4" fill="${C.pink}" class="pk" filter="url(#neon)"/>
  <text x="${W - 26}" y="${H - 12}" class="s" text-anchor="end">contribuciones por semana · actualizado ${new Date().toISOString().slice(0, 10)}</text>
</svg>
`;
}

// ---------- stats.svg: métricas + lenguajes ----------
function statsSvg(days, { repos, stars, langs }) {
  const W = 880, H = 210;
  const total = days.reduce((s, d) => s + d.count, 0);
  const active = days.filter((d) => d.count > 0).length;
  const best = Math.max(0, ...days.map((d) => d.count));
  const metrics = [
    ['contribuciones', total, C.cyan],
    ['días activos', active, C.purple],
    ['repos públicos', repos, C.pink],
    ['récord en un día', best, C.green],
    ['estrellas', stars, C.cyan],
  ];
  const palette = [C.cyan, C.purple, C.pink, C.green, '#ffbd2e', '#4fb3d9'];
  const top = langs.slice(0, 6);
  const sum = top.reduce((s, [, v]) => s + v, 0) || 1;

  const m = metrics.map(([label, val, col], i) => {
    const y = 66 + i * 26;
    return `<g class="row" style="animation-delay:${(i * 0.15).toFixed(2)}s">
    <text x="30" y="${y}" class="s"><tspan fill="${col}">▸</tspan> ${esc(label)}</text>
    <text x="330" y="${y}" class="v" text-anchor="end">${val}</text>
    <line x1="160" y1="${y - 4}" x2="${305 - String(val).length * 9}" y2="${y - 4}" stroke="${C.line}" stroke-dasharray="2 4"/>
  </g>`;
  }).join('\n  ');

  let acc = 0;
  const barX = 400, barW = 450;
  const bar = top.map(([, v], i) => {
    const w = (v / sum) * barW, x = barX + acc; acc += w;
    return `<rect x="${x.toFixed(1)}" y="62" width="${w.toFixed(1)}" height="10" fill="${palette[i]}" class="bar" style="animation-delay:${(0.3 + i * 0.12).toFixed(2)}s"/>`;
  }).join('');
  const legend = top.map(([name, v], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = barX + col * 230, y = 104 + row * 28;
    return `<g class="row" style="animation-delay:${(0.6 + i * 0.12).toFixed(2)}s"><circle cx="${x + 5}" cy="${y - 4}" r="5" fill="${palette[i]}"/><text x="${x + 18}" y="${y}" class="s" fill="${C.text}">${esc(name)}</text><text x="${x + 210}" y="${y}" class="s" text-anchor="end">${((v / sum) * 100).toFixed(1)}%</text></g>`;
  }).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Estadísticas de GitHub de ${esc(USER)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg0}"/><stop offset="1" stop-color="${C.bg2}"/></linearGradient>
    <clipPath id="barclip"><rect x="${barX}" y="62" width="${barW}" height="10" rx="5"/></clipPath>
  </defs>
  <style>
    text { font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace; }
    .s { font-size: 12.5px; fill: ${C.muted}; }
    .v { font-size: 15px; font-weight: 700; fill: ${C.text}; }
    .row { opacity: 0; animation: in .6s ease-out forwards; }
    @keyframes in { from { opacity: 0; transform: translateX(-8px) } to { opacity: 1; transform: none } }
    .bar { transform-box: fill-box; transform-origin: left; transform: scaleX(0); animation: grow .8s ease-out forwards; }
    @keyframes grow { to { transform: scaleX(1) } }
    .blink { animation: blink 1s steps(2) infinite; }
    @keyframes blink { 50% { opacity: 0 } }
  </style>
  <rect width="${W}" height="${H}" rx="18" fill="url(#bg)"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="${C.line}"/>
  <line x1="370" y1="24" x2="370" y2="${H - 24}" stroke="${C.line}"/>

  <text x="30" y="34" font-size="13" fill="${C.cyan}">$ gh stats --user ${esc(USER)}<tspan class="blink">_</tspan></text>
  <text x="${barX}" y="34" font-size="13" fill="${C.cyan}">$ lenguajes --top ${top.length}</text>

  ${m}
  <rect x="${barX}" y="62" width="${barW}" height="10" rx="5" fill="${C.bg2}"/>
  <g clip-path="url(#barclip)">${bar}</g>
  ${legend}
</svg>
`;
}

// ---------- snake.svg: serpiente que recorre el calendario y se come las contribuciones ----------
function snakeSvg(days) {
  const cell = 12, gap = 3, step = cell + gap, x0 = 26, y0 = 46, secPerCell = 0.06;
  const weeks = [];
  for (const d of days) {
    const dow = new Date(d.date + 'T00:00:00Z').getUTCDay();
    if (dow === 0 || !weeks.length) weeks.push([]);
    weeks.at(-1).push({ ...d, dow });
  }
  const W = x0 * 2 + weeks.length * step - gap, H = y0 + 7 * step + 30;

  // recorrido en zigzag por columnas: baja por una semana, sube por la siguiente
  const route = [];
  weeks.forEach((_, wi) => {
    const rows = [0, 1, 2, 3, 4, 5, 6];
    for (const r of wi % 2 ? rows.reverse() : rows) route.push([wi, r]);
  });
  const center = ([wi, r]) => [x0 + wi * step + cell / 2, y0 + r * step + cell / 2];
  const dur = (route.length * secPerCell).toFixed(2);
  const path = route.map((p, i) => `${i ? 'L' : 'M'}${center(p).join(' ')}`).join(' ');
  const order = new Map(route.map(([wi, r], i) => [`${wi}-${r}`, i]));

  let cells = '';
  weeks.forEach((w, wi) => {
    for (const d of w) {
      const x = x0 + wi * step, y = y0 + d.dow * step;
      let eat = '';
      if (d.level > 0) {
        const t = order.get(`${wi}-${d.dow}`) / route.length;
        const t2 = Math.min(t + 0.002, 1);
        eat = `<animate attributeName="fill" dur="${dur}s" repeatCount="indefinite" values="${LEVELS[d.level]};${LEVELS[d.level]};${C.bg2};${C.bg2}" keyTimes="0;${t.toFixed(4)};${t2.toFixed(4)};1"/>`;
      }
      cells += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="${LEVELS[d.level]}">${eat}</rect>`;
    }
  });

  // cuerpo: cada segmento sigue la misma ruta con un pequeño retraso
  const segs = [];
  for (let k = 5; k >= 0; k--) {
    const r = k === 0 ? 6 : 5.5 - k * 0.5;
    const col = k === 0 ? C.pink : k % 2 ? C.cyan : C.purple;
    // oculto hasta que empieza su movimiento, para que no aparezca en la esquina (0,0)
    const begin = `${(k * secPerCell).toFixed(2)}s`;
    segs.push(`<circle r="${r}" fill="${col}" filter="url(#neon)" opacity="0"><set attributeName="opacity" to="1" begin="${begin}"/><animateMotion dur="${dur}s" begin="${begin}" repeatCount="indefinite" path="${path}"/></circle>`);
  }
  const total = days.reduce((s, d) => s + d.count, 0);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Serpiente comiéndose ${total} contribuciones">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg0}"/><stop offset="1" stop-color="${C.bg2}"/></linearGradient>
    <filter id="neon" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <style>
    text { font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace; }
    .blink { animation: blink 1s steps(2) infinite; }
    @keyframes blink { 50% { opacity: 0 } }
  </style>
  <rect width="${W}" height="${H}" rx="18" fill="url(#bg)"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="${C.line}"/>
  <text x="${x0}" y="30" font-size="13" fill="${C.cyan}">$ snake --eat contributions<tspan class="blink">_</tspan></text>
  ${cells}
  <g>${segs.join('\n  ')}</g>
</svg>
`;
}

const days = await getContributions();
if (!days.length) throw new Error('No se pudo leer el calendario de contribuciones');
const repoStats = await getRepoStats();
writeFileSync(join(ASSETS, 'activity.svg'), activitySvg(days));
writeFileSync(join(ASSETS, 'stats.svg'), statsSvg(days, repoStats));
writeFileSync(join(ASSETS, 'snake.svg'), snakeSvg(days));
console.log(`OK: ${days.length} días, ${repoStats.repos} repos, ${repoStats.langs.length} lenguajes`);
