/* Imperator – Die römischen Kaiser · App-Logik (Vanilla JS, keine Abhängigkeiten)
   Aufbau wie die Schwester-Apps „POTUS Study Guide“ und „Staatsspitze“. */
'use strict';

const APP_VERSION = '1.0.0';
const STORE_KEY = 'imperator.v1';

/* ═════════ Daten aufbereiten ═════════ */
const astro = y => (y < 0 ? y + 1 : y);           // 27 v. Chr. = astronomisch −26 (kein Jahr 0)
function parseD(s) {
  const neg = s[0] === '-';
  const [y, m, d] = (neg ? s.slice(1) : s).split('-').map(Number);
  const year = neg ? -y : y;
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(astro(year));
  return { y: year, m, d, ms: dt.getTime() };
}
const YEAR_MS = 365.25 * 864e5;
const EP = Object.fromEntries(EPOCHS.map((e, i) => [e.id, { ...e, idx: i }]));
const E = EMPERORS.map(raw => {
  const e = { ...raw, alias: raw.alias || [] };
  e.spans = e.r.map(([a, b]) => ({ a: parseD(a), b: parseD(b) }));
  e.from = e.spans[0].a.ms; e.to = e.spans[e.spans.length - 1].b.ms;
  e.y0 = e.spans[0].a.y; e.y1 = e.spans[e.spans.length - 1].b.y;
  e.days = Math.max(1, Math.round(e.spans.reduce((s, x) => s + (x.b.ms - x.a.ms), 0) / 864e5));
  e.pres = [].concat(e.pre || []);
  return e;
});
const N = E.length;
const T = Object.fromEntries(E.map(e => [e.id, e]));
const byN = n => E[n - 1];

/* Jahre mit genau einem Kaiser (für „Wer regierte im Jahr …?“) */
const YEAR_MAP = new Map();
for (const e of E) for (const s of e.spans) for (let y = s.a.y; y <= s.b.y; y++) { if (y === 0) continue; if (!YEAR_MAP.has(y)) YEAR_MAP.set(y, []); YEAR_MAP.get(y).push(e); }
E.forEach(e => { e.uniqYears = []; });
for (const [y, list] of YEAR_MAP) if (list.length === 1) list[0].uniqYears.push(y);
/* Nachfolger: nur eindeutige Fälle */
const succCount = {};
E.forEach(e => e.pres.forEach(p => { succCount[p] = (succCount[p] || 0) + 1; }));

const TOPICS = { n2n: 'Nummer → Name', name2n: 'Name → Nummer', fact: 'Fakten', succ: 'Nachfolger', year: 'Jahreszahlen', dyn: 'Dynastien', death: 'Todesart' };
const SRC_LABEL = { ...TOPICS, card: 'Karteikarten', order: 'Ordnen', mara: 'Eintippen' };

/* ═════════ Hilfen ═════════ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const todayUTC = () => { const n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); };
const dayKey = (ms = todayUTC()) => new Date(ms).toISOString().slice(0, 10);
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const fmtTime = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const roman = n => { let s = ''; for (const [v, r] of ROMAN) while (n >= v) { s += r; n -= v; } return s; };

/* Jahreszahlen mit v. Chr./n. Chr. wo nötig */
const Y = y => y < 0 ? `${-y} v. Chr.` : `${y}`;
const YQ = y => y < 0 ? `${-y} v. Chr.` : y < 100 ? `${y} n. Chr.` : `${y}`;
const range = (a, b) => a === b ? Y(a) : a < 0 && b > 0 ? `${-a} v. Chr. – ${b} n. Chr.` : a < 0 ? `${-a}–${-b} v. Chr.` : `${a}–${b}`;
const years = e => e.spans.map(s => range(s.a.y, s.b.y)).join(', ');
const fmtDur = d => d < 45 ? 'wenige Wochen' : d < 730 ? `${Math.round(d / 30.44)} Monate` : `${(d / 365.25).toFixed(1).replace('.', ',')} Jahre`;
const durShort = d => d < 45 ? '< 2 Mon.' : d < 730 ? `${Math.round(d / 30.44)} Mon.` : `${(d / 365.25).toFixed(1).replace('.', ',')} J.`;
const dynTag = k => { const d = DYN[k]; return `<span class="tag" style="background:${d.color};color:${d.ink}">${esc(d.name)}</span>`; };
const dynName = e => DYN[e.dyn].name;

/* ═════════ Speicher ═════════ */
const DEFAULT = () => ({
  v: 1, cards: {}, err: {}, topic: {}, total: 0, right: 0,
  quiz: { q: 0, r: 0, rounds: 0, perfect: 0, best: 0 },
  order: { rounds: 0, perfect: 0 },
  mara: { runs: 0, best: {}, cleanAvg: null, chain: 0, chainBest: {} },
  single: 0,
  streak: { last: null, days: 0, best: 0 },
  set: { sections: EPOCHS.map(s => s.id), weak: false, dir: 'n2n', topics: ['n2n', 'name2n', 'fact', 'succ', 'year'], orderK: 5, maraMode: 'run', suggest: true }
});
function merge(base, o) {
  for (const k in o) {
    if (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k]) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) base[k] = merge(base[k], o[k]);
    else base[k] = o[k];
  }
  return base;
}
function load() { try { const raw = localStorage.getItem(STORE_KEY); return raw ? merge(DEFAULT(), JSON.parse(raw)) : DEFAULT(); } catch (e) { return DEFAULT(); } }
let S = load();
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { toast('Speichern nicht möglich'); } }

const card = id => S.cards[id] || (S.cards[id] = { l: 0, r: 0, w: 0, s: 0 });
const lvl = id => (S.cards[id] && S.cards[id].l) || 0;

function touchDay() {
  const k = dayKey();
  if (S.streak.last === k) return;
  S.streak.days = S.streak.last === dayKey(todayUTC() - 864e5) ? S.streak.days + 1 : 1;
  S.streak.last = k;
  S.streak.best = Math.max(S.streak.best, S.streak.days);
}
function streakNow() {
  if (!S.streak.last) return 0;
  return (S.streak.last === dayKey() || S.streak.last === dayKey(todayUTC() - 864e5)) ? S.streak.days : 0;
}
/* Antwort verbuchen: Level (Leitner 0–5), Fehler, Themen, Serie */
function record(id, ok, src, confId) {
  const c = card(id);
  c.s++;
  if (ok) { c.r++; c.l = Math.min(5, c.l + 1); S.right++; }
  else {
    c.w++; c.l = Math.max(0, c.l - 2);
    const e = S.err[id] || (S.err[id] = { n: 0, t: {}, c: {} });
    e.n++; e.t[src] = (e.t[src] || 0) + 1;
    if (confId && confId !== id) e.c[confId] = (e.c[confId] || 0) + 1;
  }
  S.total++;
  if (TOPICS[src]) { const t = S.topic[src] || (S.topic[src] = { n: 0, w: 0 }); t.n++; if (!ok) t.w++; }
  touchDay();
  save();
}

/* ═════════ Auswahl / Pools ═════════ */
const isWeak = e => { const c = S.cards[e.id]; if (!c) return false; return (S.err[e.id] && c.l < 5) || (c.s > 0 && c.l <= 1); };
function pool(noWeak) {
  let a = E.filter(e => S.set.sections.includes(e.ep));
  if (S.set.weak && !noWeak) { const w = a.filter(isWeak); if (w.length) a = w; }
  return a;
}
function weightedPick(list, avoid = []) {
  const cand = list.length > avoid.length + 1 ? list.filter(e => !avoid.includes(e.id)) : list;
  const w = cand.map(e => { const l = lvl(e.id); const x = S.err[e.id] ? Math.min(4, S.err[e.id].n) : 0; return (6 - l) * (6 - l) + x * 2 + 1; });
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < cand.length; i++) { r -= w[i]; if (r <= 0) return cand[i]; }
  return cand[cand.length - 1];
}
/* Falsche Antworten: eigene Verwechslungen > Nachbarn in der Liste > zeitliche Nähe */
function distractors(e, k = 3, exclude = []) {
  const conf = (S.err[e.id] && S.err[e.id].c) || {};
  const scored = E.filter(x => x.id !== e.id && !exclude.includes(x.id)).map(x => {
    let s = Math.random() * 2.5;
    if (conf[x.id]) s += 8 + conf[x.id] * 2;
    s += Math.max(0, 5 - Math.abs(x.n - e.n));
    const gap = Math.max(0, x.from - e.to, e.from - x.to) / YEAR_MS;
    s += Math.max(0, 3 - gap / 12);
    if (x.ep === e.ep) s += 1;
    return { x, s };
  }).sort((a, b) => b.s - a.s);
  return scored.slice(0, k).map(o => o.x);
}

/* ═════════ Namenserkennung ═════════
   tolerant: Groß/klein, Akzente, k/c, j/i, ae/e, lateinische Endung -us, arabische oder römische Ordnungszahl */
const ROM_N = { 1: 'i', 2: 'ii', 3: 'iii', 4: 'iv', 5: 'v' };
const canon = s => String(s).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/\b([1-5])\b/g, (_, d) => ' ' + ROM_N[d] + ' ')
  .replace(/[^a-z ]+/g, ' ')
  .replace(/ae/g, 'e').replace(/oe/g, 'e').replace(/ue/g, 'u').replace(/k/g, 'c').replace(/j/g, 'i').replace(/y/g, 'i').replace(/ph/g, 'f')
  .split(/\s+/).filter(w => w && !['der', 'die', 'kaiser'].includes(w)).map(w => w.length > 4 && w.endsWith('us') ? w.slice(0, -2) : w).join(' ');
const KEYS = [];
for (const e of E) {
  const base = e.name.replace(/\s+[IVX]+\.$/, '');
  const ks = new Set([canon(e.name), canon(base)]);
  e.alias.forEach(a => ks.add(canon(a)));
  ks.forEach(k => k && KEYS.push([k, e.id]));
}
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}
function matchName(input) {
  const q = canon(input);
  if (!q) return { kind: 'empty' };
  let ids = new Set(KEYS.filter(([k]) => k === q).map(([, id]) => id));
  if (!ids.size && q.length >= 5) {
    const tol = q.length >= 9 ? 2 : 1;
    let best = 9; const hit = [];
    for (const [k, id] of KEYS) { const d = lev(k, q); if (d <= tol) { if (d < best) { best = d; hit.length = 0; } if (d === best) hit.push(id); } }
    ids = new Set(hit);
  }
  if (ids.size === 1) return { kind: 'ok', id: [...ids][0] };
  if (ids.size > 1) return { kind: 'amb', ids: [...ids] };
  return { kind: 'none' };
}
function suggestions(input) {
  const q = canon(input);
  if (q.length < 2) return [];
  const out = new Set();
  for (const e of E) { const ks = [canon(e.name), ...e.alias.map(canon)]; if (ks.some(k => k.startsWith(q) || k.split(' ').some(w => w.startsWith(q)))) out.add(e.id); if (out.size >= 5) break; }
  return [...out].map(id => T[id]);
}

/* ═════════ Piktogramme (SVG, keine Emojis) ═════════ */
function laurel(cx = 12, cy = 12.6, R = 8.3, n = 6, rx = 1.75, ry = 0.78, a0 = 112, a1 = 238, sw = 1.1) {
  const P = (deg, side) => { const a = deg * Math.PI / 180; const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); return [side < 0 ? 2 * cx - x : x, y]; };
  const f = v => v.toFixed(2);
  let out = '';
  const [l0, l1, r0, r1] = [P(a0 - 8, 1), P(a1, 1), P(a0 - 8, -1), P(a1, -1)];
  out += `<path d="M${f(l0[0])} ${f(l0[1])}A${R} ${R} 0 0 1 ${f(l1[0])} ${f(l1[1])}M${f(r0[0])} ${f(r0[1])}A${R} ${R} 0 0 0 ${f(r1[0])} ${f(r1[1])}" fill="none" stroke="currentColor" stroke-width="${sw}"/>`;
  for (const side of [1, -1]) for (let i = 0; i < n; i++) {
    const deg = a0 + (a1 - a0) * i / (n - 1);
    const [x, y] = P(deg, side);
    let tang = deg + 90; if (side < 0) tang = 180 - tang;
    const rot = tang + (side > 0 ? -35 : 35);
    out += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" transform="rotate(${rot.toFixed(1)} ${f(x)} ${f(y)})"/>`;
  }
  return out;
}
const sv = inner => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter">${inner}</svg>`;
const IC = {
  home: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor">${laurel()}</svg>`,
  cards: sv('<rect x="3" y="6" width="13" height="15"/><polyline points="8 6 8 3 21 3 21 18 16 18"/>'),
  quiz: sv('<rect x="3" y="3" width="18" height="18"/><path d="M9 9.5a3 3 0 1 1 4 2.8c-.7.3-1 .8-1 1.6v.6"/><line x1="12" y1="17" x2="12" y2="18"/>'),
  order: sv('<rect x="3" y="3" width="6" height="5"/><rect x="3" y="10" width="6" height="5"/><rect x="3" y="17" width="6" height="4"/><line x1="12" y1="5.5" x2="21" y2="5.5"/><line x1="12" y1="12.5" x2="21" y2="12.5"/><line x1="12" y1="19" x2="21" y2="19"/>'),
  clock: sv('<circle cx="12" cy="13" r="8"/><polyline points="12 9 12 13 15 15"/><line x1="10" y1="2" x2="14" y2="2"/>'),
  chain: sv('<rect x="2" y="9" width="10" height="6" rx="3"/><rect x="12" y="9" width="10" height="6" rx="3"/>'),
  book: sv('<path d="M4 4h12v16H4z"/><path d="M16 4h4v16h-4"/><line x1="7" y1="8" x2="13" y2="8"/><line x1="7" y1="12" x2="13" y2="12"/>'),
  column: sv('<line x1="3" y1="4" x2="21" y2="4"/><line x1="5" y1="7" x2="19" y2="7"/><line x1="8" y1="7" x2="8" y2="18"/><line x1="12" y1="7" x2="12" y2="18"/><line x1="16" y1="7" x2="16" y2="18"/><line x1="4" y1="21" x2="20" y2="21"/><line x1="6" y1="18" x2="18" y2="18"/>'),
  list: sv('<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><rect x="3" y="5" width="2" height="2" fill="currentColor"/><rect x="3" y="11" width="2" height="2" fill="currentColor"/><rect x="3" y="17" width="2" height="2" fill="currentColor"/>'),
  timeline: sv('<line x1="6" y1="2" x2="6" y2="22"/><rect x="10" y="4" width="10" height="4"/><rect x="10" y="10" width="6" height="4"/><rect x="10" y="16" width="11" height="4"/>'),
  stats: sv('<line x1="3" y1="21" x2="21" y2="21"/><rect x="5" y="12" width="3" height="9"/><rect x="10.5" y="6" width="3" height="15"/><rect x="16" y="14" width="3" height="7"/>'),
  target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  save: sv('<polyline points="7 10 12 15 17 10"/><line x1="12" y1="3" x2="12" y2="15"/><polyline points="4 17 4 21 20 21 20 17"/>'),
  reset: sv('<polyline points="3 4 3 10 9 10"/><path d="M4 15a8 8 0 1 0 1.5-8.5L3 10"/>'),
  check: sv('<polyline points="4 12 10 18 20 6"/>'),
  x: sv('<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>'),
  flag: sv('<line x1="5" y1="2" x2="5" y2="22"/><path d="M5 4h13l-3 4 3 4H5"/>'),
  again: sv('<polyline points="21 4 21 10 15 10"/><path d="M20 15a8 8 0 1 1-1.5-8.5L21 10"/>')
};

/* ═════════ Sheet & Toast ═════════ */
let SA = {};
function openSheet(html, acts = {}) {
  SA = acts;
  $('#sheet-content').innerHTML = html;
  $('#sheet').hidden = false;
  $('.sheet-panel').scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function closeSheet() { $('#sheet').hidden = true; document.body.style.overflow = ''; SA = {}; }
function confirmSheet({ eyebrow, title, text, ok, cancel = 'Abbrechen', danger = true, fn }) {
  openSheet(`<span class="eyebrow ${danger ? 'red' : ''}">${eyebrow}</span>
    <h3 class="section-title" style="font-size:22px">${title}</h3>
    <p class="section-sub">${text}</p>
    <div class="btn-row"><button class="btn" data-act="no">${cancel}</button><button class="btn ${danger ? 'red' : 'gold'}" data-act="yes">${ok}</button></div>`,
    { no: closeSheet, yes: () => { closeSheet(); fn(); } });
}
let toastT;
function toast(msg, ms = 1900) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, ms);
}

/* ═════════ Steckbrief ═════════ */
function presDetail(e, opts = {}) {
  const l = lvl(e.id);
  return `
    <div class="pres-head">
      <div class="num-badge">${e.n}</div>
      <div>
        <div class="pres-name">${esc(e.name)}</div>
        <div class="pres-meta">
          <span class="tag">${years(e)}</span>
          ${dynTag(e.dyn)}
          ${opts.noLevel ? '' : `<span class="tag lvl${l}">Level ${l}/5</span>`}
        </div>
      </div>
    </div>
    <div class="full-name">${esc(e.full)}</div>
    <ul class="facts">${e.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
    <div class="vp"><span class="vp-l">Epoche</span><span>${esc(EP[e.ep].name)} · Nr. ${roman(e.n)}</span></div>
    <div class="vp"><span class="vp-l">Dauer</span><span>${years(e)} · ${fmtDur(e.days)}</span></div>
    ${e.co ? `<div class="vp"><span class="vp-l">Mitk.</span><span>${esc(e.co)}</span></div>` : ''}
    ${e.riv ? `<div class="vp"><span class="vp-l">Gegen</span><span>${esc(e.riv)}</span></div>` : ''}
    <div class="vp"><span class="vp-l">Herk.</span><span>${esc(e.born)}${e.prov !== 'unbekannt' && !e.born.includes(e.prov) ? ` · ${esc(e.prov)}` : ''}</span></div>
    <div class="vp"><span class="vp-l">Tod</span><span><b>${esc(DEATHS[e.death].short)}:</b> ${esc(e.dt)}</span></div>`;
}
const pips = id => { const b = lvl(id); return `<span class="pips">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= b ? 'on' : ''}"></i>`).join('')}</span>`; };
function showPres(id) {
  const e = T[id];
  const prev = byN(e.n - 1), next = byN(e.n + 1);
  openSheet(`${presDetail(e)}
    <div class="btn-row mt">
      <button class="btn sm" ${prev ? `data-act="goto" data-id="${prev.id}"` : 'disabled'}>← Nr. ${prev ? prev.n : ''}</button>
      <button class="btn sm" ${next ? `data-act="goto" data-id="${next.id}"` : 'disabled'}>Nr. ${next ? next.n : ''} →</button>
    </div>
    <button class="btn dark block mt" data-act="drill">${IC.target} Einzeltraining</button>`,
    { goto: el => showPres(el.dataset.id), drill: () => { closeSheet(); startDrill(id); } });
}

/* ═════════ Abschnittswahl (Epochen, in allen Lernmodi) ═════════ */
function rangeChips(noWeak) {
  const s = S.set.sections;
  const all = s.length === EPOCHS.length;
  const n = pool(noWeak).length;
  return `<div class="mini-h">Epochen</div>
    <div class="chips">
      <button class="chip ${all ? 'on' : ''}" data-act="secAll">Alle</button>
      ${EPOCHS.map(x => `<button class="chip ${s.includes(x.id) && !all ? 'on' : ''}" data-act="secToggle" data-id="${x.id}">${esc(x.short)}<span class="cnt">${E.filter(e => e.ep === x.id).length}</span></button>`).join('')}
      ${noWeak ? '' : `<button class="chip weak ${S.set.weak ? 'on' : ''}" data-act="weakToggle">Schwächen</button>`}
    </div>
    <div class="sel-info">${n} ${n === 1 ? 'Kaiser' : 'Kaiser'} ausgewählt${S.set.weak && !noWeak ? ' · nur Schwächen' : ''}</div>`;
}
function bindRange(rerenderFn) {
  A.secAll = () => { S.set.sections = EPOCHS.map(x => x.id); save(); rerenderFn(); };
  A.secToggle = el => {
    const id = el.dataset.id;
    if (S.set.sections.length === EPOCHS.length) S.set.sections = [id];
    else if (S.set.sections.includes(id)) { if (S.set.sections.length === 1) { toast('Mindestens eine Epoche'); return; } S.set.sections = S.set.sections.filter(x => x !== id); }
    else S.set.sections = [...S.set.sections, id];
    save(); rerenderFn();
  };
  A.weakToggle = () => {
    S.set.weak = !S.set.weak; save();
    if (S.set.weak && !E.some(e => S.set.sections.includes(e.ep) && isWeak(e))) toast('Noch keine Schwächen – es werden alle gezeigt');
    rerenderFn();
  };
}
const selKey = () => S.set.sections.slice().sort((a, b) => EP[a].idx - EP[b].idx).join('+');

/* ═════════ Router, Tabs, Klicks ═════════ */
const view = () => $('#view');
let A = {};
let timers = [];
const clearTimers = () => { timers.forEach(clearInterval); timers = []; };
const TABS = [['home', 'Start', IC.home], ['cards', 'Karten', IC.cards], ['quiz', 'Quiz', IC.quiz], ['sort', 'Training', IC.order], ['lexikon', 'Lexikon', IC.column]];
const tabOf = { errors: 'home', drill: 'home', sort: 'sort', marathon: 'sort', lexikon: 'lexikon', timeline: 'lexikon', stats: 'lexikon' };
let lastTrain = null, lastLex = null, curRoute = 'home';
function go(route) {
  if (!ROUTES[route]) route = 'home';
  clearTimers();
  closeSheet();
  curRoute = route;
  $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.route === (tabOf[route] || route)));
  A = {};
  ROUTES[route]();
  window.scrollTo({ top: 0 });
  try { if (location.hash !== '#' + route) history.replaceState(null, '', '#' + route); } catch (e) {}
}
const rerender = (keepScroll = true) => { const y = window.scrollY; A = {}; ROUTES[curRoute](); if (keepScroll) window.scrollTo(0, y); };

/* Gedrückt-Effekt: iOS zeigt :active kaum – selbst setzen, mind. 130 ms sichtbar */
const PRESS_SEL = '.btn, .mode, .answer, .pill, .row, .pod, .chip, .tile, .tab, .seg button, .medal, .tl-p, .sheet-close, .slot[data-act], .face.front';
let pressEl = null, pressT = 0, px = 0, py = 0;
document.addEventListener('pointerdown', ev => {
  const t = ev.target.closest(PRESS_SEL);
  if (!t || t.disabled) return;
  pressEl = t; pressT = performance.now(); px = ev.clientX; py = ev.clientY;
  t.classList.add('pressed');
}, { passive: true });
document.addEventListener('pointermove', ev => { if (pressEl && Math.hypot(ev.clientX - px, ev.clientY - py) > 10) { pressEl.classList.remove('pressed'); pressEl = null; } }, { passive: true });
const release = () => { if (!pressEl) return; const e = pressEl; pressEl = null; setTimeout(() => e.classList.remove('pressed'), Math.max(0, 130 - (performance.now() - pressT))); };
['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, release, { passive: true }));
document.addEventListener('touchstart', () => {}, { passive: true });

document.addEventListener('click', ev => {
  if (ev.target.closest('[data-close]')) { closeSheet(); return; }
  const r = ev.target.closest('[data-route]');
  const a = ev.target.closest('[data-act]');
  const el = a || r;
  if (!el || el.disabled) return;
  ev.preventDefault();
  const since = performance.now() - pressT;
  const run = () => {
    if (a) {
      const fn = (a.closest('#sheet') ? SA[a.dataset.act] : null) || A[a.dataset.act] || G[a.dataset.act];
      if (fn) fn(a, ev);
      return;
    }
    let route = r.dataset.route;
    if (r.classList.contains('tab') && route === 'sort' && lastTrain) route = lastTrain;
    if (r.classList.contains('tab') && route === 'lexikon' && lastLex) route = lastLex;
    if (route === 'sort' || route === 'marathon') lastTrain = route;
    if (route === 'lexikon' || route === 'timeline' || route === 'stats') lastLex = route;
    go(route);
  };
  if (since < 130 && el.matches(PRESS_SEL)) setTimeout(run, 130 - since); else run();
});
const G = { pres: el => showPres(el.dataset.id), drill: el => startDrill(el.dataset.id) };

/* ═════════ Startseite ═════════ */
function dailyEmperor() {
  const d = Math.floor(todayUTC() / 864e5);
  const e = E[(d * 37) % N];
  return { e, fact: e.facts[d % e.facts.length] };
}
function renderHome() {
  const points = E.reduce((s, e) => s + lvl(e.id), 0);
  const p = Math.round(100 * points / (N * 5));
  const mastered = E.filter(e => lvl(e.id) === 5).length;
  const seen = E.filter(e => S.cards[e.id] && S.cards[e.id].s).length;
  const acc = S.quiz.q ? Math.round(100 * S.quiz.r / S.quiz.q) : 0;
  const pod = dailyEmperor();
  const earned = BADGES.reduce((s, b) => s + tierOf(b), 0);
  const best = S.mara.best[EPOCHS.map(s => s.id).join('+')];
  view().innerHTML = `
    <section class="box hero">
      <div class="years-bg" aria-hidden="true">XXVII<br>CXVII<br>CCCXCV<br>CDLXXVI</div>
      <span class="eyebrow gold">27 v. Chr. – 476 n. Chr.</span>
      <h2>${N} Kaiser.<br><em>Fünf</em> Jahrhunderte.</h2>
      <p>Reihenfolge, Regierungszeiten und Fakten – von Augustus bis Romulus Augustulus.</p>
      <div class="progressbar" aria-label="Gesamtfortschritt"><div style="width:${p}%"></div></div>
      <div class="small" style="margin-top:6px;font-family:var(--mono)">Gesamtfortschritt ${p}%</div>
    </section>

    <div class="stats">
      <div class="stat gold"><div class="v">${mastered}</div><div class="l">Gemeistert</div></div>
      <div class="stat"><div class="v">${acc}<span style="font-size:15px">%</span></div><div class="l">Quiz-Quote</div></div>
      <div class="stat red"><div class="v">${streakNow()}</div><div class="l">Tage-Serie</div></div>
    </div>

    <button class="box pod mt" data-act="pres" data-id="${pod.e.id}">
      <span class="eyebrow red">Kaiser des Tages</span>
      <div class="pres-head">
        <div class="num-badge">${pod.e.n}</div>
        <div style="text-align:left">
          <div class="pres-name">${esc(pod.e.name)}</div>
          <div class="pres-meta"><span class="tag">${years(pod.e)}</span>${dynTag(pod.e.dyn)}</div>
        </div>
      </div>
      <div class="pod-fact"><b>◆</b> ${esc(pod.fact)}</div>
    </button>

    <div class="modes">
      <button class="mode dark" data-route="cards"><span class="mi">${IC.cards}</span><span><div class="mt">Karteikarten</div><div class="md">Nummer ↔ Name + Steckbrief</div></span></button>
      <button class="mode red" data-route="quiz"><span class="mi">${IC.quiz}</span><span><div class="mt">Quiz</div><div class="md">10 Fragen, 7 Themen</div></span></button>
      <button class="mode gold" data-route="sort"><span class="mi">${IC.order}</span><span><div class="mt">Ordnen</div><div class="md">Richtige Reihenfolge finden</div></span></button>
      <button class="mode" data-route="marathon"><span class="mi">${IC.clock}</span><span><div class="mt">Marathon</div><div class="md">Alle der Reihe nach – Durchlauf oder Kette</div></span></button>
      <button class="mode" data-route="errors"><span class="mi">${IC.target}</span><span><div class="mt">Fehler</div><div class="md">Analyse & einzeln lernen</div></span></button>
      <button class="mode" data-route="lexikon"><span class="mi">${IC.column}</span><span><div class="mt">Lexikon</div><div class="md">Alle Kaiser nach Epochen</div></span></button>
      <button class="mode dark" data-route="timeline"><span class="mi">${IC.timeline}</span><span><div class="mt">Zeitstrahl</div><div class="md">Von Actium bis 476 mit Ereignissen</div></span></button>
    </div>

    <section class="box mt">
      <span class="eyebrow">Tabula</span>
      <h3 class="section-title" style="font-size:20px">Dein Fortschritt</h3>
      <p class="section-sub small" style="margin:0">${seen} von ${N} gesehen · ${mastered} gemeistert (Level 5). Tippe auf eine Nummer für den Steckbrief.</p>
      ${EPOCHS.map(s => `<div class="grid-sec"><div class="mini-h">${esc(s.short)} <span class="muted">${esc(s.years)}</span></div><div class="grid47">${E.filter(e => e.ep === s.id).map(e => `<button class="tile lvl${lvl(e.id)}" data-act="pres" data-id="${e.id}" aria-label="${esc(e.name)}">${e.n}</button>`).join('')}</div></div>`).join('')}
      <div class="legend">
        <span><i class="lvl0"></i>neu</span><span><i class="lvl1"></i>schwach</span><span><i class="lvl2"></i>lernend</span>
        <span><i class="lvl3"></i>gut</span><span><i class="lvl4"></i>sicher</span><span><i class="lvl5"></i>Meister</span>
      </div>
    </section>

    <section class="box mt">
      <span class="eyebrow">Dona militaria</span>
      <h3 class="section-title" style="font-size:20px">Orden ${earned}/${BADGES.length * 3}</h3>
      <p class="section-sub small" style="margin:0">Jeder Orden hat drei Stufen: Bronze, Silber, Gold. Tippe für Details.</p>
      <div class="medals">
        ${BADGES.map((b, i) => { const t = tierOf(b); return `<button class="medal ${t ? 'won' : ''}" data-act="badge" data-i="${i}">
          <span class="disc t${t} ${b.glyph.length > 2 ? 'long' : ''}">${esc(b.glyph)}</span>
          <span class="pips3">${[1, 2, 3].map(k => `<i class="${k <= t ? 'on t' + k : ''}"></i>`).join('')}</span>
          <span class="mn">${esc(b.name)}</span>
          <span class="mp">${esc(badgeProgress(b))}</span></button>`; }).join('')}
      </div>
    </section>

    <div class="center mt">
      <span class="small muted">Quiz-Runden: ${S.quiz.rounds} · Bestwert: ${S.quiz.best || 0}/10 · Ordnen perfekt: ${S.order.perfect}/${S.order.rounds}${best && best.time ? ` · Marathon-Rekord: ${fmtTime(best.time)}` : ''}</span>
      <div class="btn-row mt"><button class="btn sm" data-act="backup">${IC.save} Backup</button><button class="btn sm" data-act="reset">${IC.reset} Zurücksetzen</button></div>
      <button class="linkish mt" data-act="about">Über diese App</button>
    </div>`;
  A.badge = el => showBadge(+el.dataset.i);
  A.backup = openBackup;
  A.reset = () => confirmSheet({ eyebrow: 'Achtung', title: 'Fortschritt löschen?', text: 'Alle Level, Quiz-Ergebnisse, Orden und deine Serie werden unwiderruflich zurückgesetzt. Tipp: Vorher ein Backup machen.', ok: 'Löschen',
    fn: () => { const keep = S.set; S = DEFAULT(); S.set = keep; save(); renderHome(); toast('Fortschritt gelöscht'); } });
  A.about = () => openSheet(`<span class="eyebrow">Über diese App</span>
    <h3 class="section-title" style="font-size:22px">Imperator</h3>
    <p class="section-sub">Lernhilfe zu den römischen Kaisern von Augustus (27 v. Chr.) bis zum Ende Westroms 476. Ab der Reichsteilung 395 sind West- und Ostkaiser enthalten – zusammen ${N} Kaiser.</p>
    <p class="note">Nummeriert sind alle allgemein anerkannten Augusti, auch Mitkaiser und Tetrarchen. Usurpatoren und Gegenkaiser (z. B. Postumus, Carausius, Magnentius, Vetranio, Konstantin III.) stehen im Steckbrief. Die Reihenfolge folgt den Epochen und Dynastien gängiger Kaiserlisten; ab 395 erst der Westen, dann Ostrom. Regierungszeit = selbstständige Herrschaft; frühere Mitkaiserschaft steht unter „Mitk.“. Bei vielen Kaisern des 3. Jahrhunderts sind die Daten nur ungefähr bekannt. Version ${APP_VERSION}.</p>`);
}

/* ═════════ Backup ═════════ */
const encodeState = () => 'SPQR1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function decodeState(code) {
  const c = String(code).trim().replace(/\s+/g, '');
  if (!c.startsWith('SPQR1:')) throw new Error('Kein gültiger Backup-Code.');
  const o = JSON.parse(decodeURIComponent(escape(atob(c.slice(6)))));
  if (!o || typeof o !== 'object' || !o.cards) throw new Error('Backup-Code ist beschädigt.');
  return merge(DEFAULT(), o);
}
function openBackup() {
  const code = encodeState();
  openSheet(`
    <span class="eyebrow">${IC.save} Backup</span>
    <h3 class="section-title" style="font-size:22px">Fortschritt sichern</h3>
    <p class="section-sub">Kopiere den Code und bewahre ihn z. B. in den Notizen auf. Damit stellst du deinen Fortschritt nach dem Löschen der App oder auf einem neuen iPhone wieder her.</p>
    <textarea class="code" id="exp" readonly rows="4">${esc(code)}</textarea>
    <button class="btn dark block mt" data-act="copy">Code kopieren</button>
    <div class="divider"></div>
    <h3 class="section-title" style="font-size:22px">Wiederherstellen</h3>
    <p class="section-sub">Füge einen Backup-Code ein. Der aktuelle Fortschritt wird dabei ersetzt.</p>
    <textarea class="code" id="imp" rows="4" placeholder="SPQR1:…"></textarea>
    <button class="btn gold block mt" data-act="imp">Wiederherstellen</button>`, {
    copy: async () => {
      const ta = $('#exp');
      try { await navigator.clipboard.writeText(code); toast('Code kopiert'); }
      catch (e) { ta.focus(); ta.select(); ta.setSelectionRange(0, code.length); toast('Code markiert – jetzt kopieren'); }
    },
    imp: () => {
      let ns;
      try { ns = decodeState($('#imp').value); } catch (e) { toast(e.message && e.message.length < 60 ? e.message : 'Ungültiger Code', 2600); return; }
      S = ns; save(); closeSheet(); go('home'); toast('Fortschritt wiederhergestellt');
    }
  });
}

/* ═════════ Karteikarten ═════════ */
let cur = null, sessionCount = 0;
function renderCards() {
  const list = pool();
  if (!cur || !list.includes(cur)) cur = weightedPick(list);
  const e = cur;
  const dir = S.set.dir;
  const front = dir === 'n2n'
    ? `<div class="q">Wer war Kaiser Nummer …</div>
       <div class="big-num">${e.n}</div>
       <div class="roman-num">${roman(e.n)}</div>`
    : `<div class="q">Welche Nummer hat …</div>
       <div class="big-name">${esc(e.name)}</div>
       <div class="tag">${esc(EP[e.ep].short)}</div>`;
  view().innerHTML = `
    <h2 class="section-title">Karteikarten</h2>
    <div class="seg">
      <button data-act="dir" data-d="n2n" class="${dir === 'n2n' ? 'on' : ''}">Nr. → Name</button>
      <button data-act="dir" data-d="name2n" class="${dir === 'name2n' ? 'on' : ''}">Name → Nr.</button>
    </div>
    ${rangeChips()}
    <div class="card-scene">
      <div class="flip" id="flip">
        <div class="face front" data-act="flip" role="button" aria-label="Karte umdrehen"><div class="spqr-corner">SPQR</div>${front}<div class="tap-hint">Tippen zum Umdrehen</div></div>
        <div class="face back">${presDetail(e)}</div>
      </div>
    </div>
    <div class="card-count">Diese Session: ${sessionCount} Karten · ${list.length} im Stapel</div>
    <div class="btn-row" id="gradeRow" style="visibility:hidden">
      <button class="btn red" data-act="grade" data-ok="0">${IC.x} Nochmal</button>
      <button class="btn green" data-act="grade" data-ok="1">${IC.check} Gewusst</button>
    </div>`;
  A.dir = el => { S.set.dir = el.dataset.d; save(); renderCards(); };
  bindRange(() => { cur = null; rerender(); });
  A.flip = () => {
    const f = $('#flip');
    f.classList.remove('anim'); void f.offsetWidth; f.classList.add('anim');
    setTimeout(() => { f.classList.add('flipped'); $('#gradeRow').style.visibility = 'visible'; }, 140);
  };
  A.grade = el => {
    record(e.id, el.dataset.ok === '1', 'card');
    sessionCount++;
    cur = weightedPick(pool(), [e.id]);
    renderCards();
    window.scrollTo({ top: 0 });
  };
}

/* ═════════ Quiz ═════════ */
let quiz = null;
const QLEN = 10;
const personOpts = (e, wrong) => shuffle([{ label: e.name, ok: true }, ...wrong.map(x => ({ label: x.name, ok: false, conf: x.id }))]);
const isRomanTok = w => /^[IVX]+\.?$/.test(w);
function redact(text, e) {
  let s = esc(text);
  const toks = new Set();
  [e.name, ...e.alias].forEach(n => n.split(/\s+/).forEach(w => { w = w.replace(/[.,]$/, ''); if (w.length > 2 && !isRomanTok(w) && !['der', 'Große', 'Grosse'].includes(w)) toks.add(w); }));
  [...toks].sort((a, b) => b.length - a.length).forEach(w => {
    const suf = w.length >= 5 ? '[a-zäöüß]*' : 's?';
    const re = new RegExp(`(^|[^A-Za-zÄÖÜäöüß])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=${suf}(?:[^A-Za-zÄÖÜäöüß]|$))`, 'g');
    s = s.replace(re, '$1<span class="redact">▇▇▇▇</span>');
  });
  return s;
}
const topicApplies = (e, k) => k === 'succ' ? e.pres.length > 0 && e.pres.every(p => succCount[p] === 1)
  : k === 'year' ? e.uniqYears.length > 0
  : k === 'dyn' ? e.dyn !== 'none'
  : k === 'death' ? e.death !== 'unklar' : true;
const dynMid = {};
Object.keys(DYN).forEach(k => { const l = E.filter(e => e.dyn === k); if (l.length) dynMid[k] = l.reduce((s, e) => s + e.y0, 0) / l.length; });
function makeQ(e, k) {
  if (k === 'n2n') return { e, topic: k, html: `Wer war <u>Kaiser Nr. ${e.n}</u>?<small>${roman(e.n)}</small>`, opts: personOpts(e, distractors(e)) };
  if (k === 'name2n') {
    const nums = new Set([e.n]);
    const conf = Object.keys((S.err[e.id] && S.err[e.id].c) || {}).map(id => T[id]).filter(Boolean);
    conf.forEach(x => { if (nums.size < 3) nums.add(x.n); });
    for (const d of shuffle([-1, 1, -2, 2, -3, 3, 4, -4, 5, -5])) { const v = e.n + d; if (v >= 1 && v <= N) nums.add(v); if (nums.size >= 4) break; }
    const opts = shuffle([...nums].map(v => ({ label: `Nr. ${v}`, ok: v === e.n, conf: v === e.n ? null : byN(v).id })));
    return { e, topic: k, html: `Welche Nummer hat <u>${esc(e.name)}</u> in der Kaiserliste?`, opts };
  }
  if (k === 'fact') return { e, topic: k, html: `Auf welchen Kaiser trifft das zu?<small>${esc(EP[e.ep].name)}</small><span class="fact">${redact(pick(e.facts), e)}</span>`, opts: personOpts(e, distractors(e)) };
  if (k === 'succ') {
    const prev = e.pres.map(id => T[id]);
    const names = prev.map(p => `${esc(p.name)} (Nr. ${p.n})`).join(' und ');
    return { e, topic: k, html: `Wer folgte als Kaiser direkt auf <u>${names}</u>?`, opts: personOpts(e, distractors(e, 3, e.pres)) };
  }
  if (k === 'year') {
    const y = pick(e.uniqYears);
    return { e, topic: k, html: `Wer regierte im Jahr <u>${YQ(y)}</u>?<small>In diesem Jahr gab es nur einen Kaiser.</small>`, opts: personOpts(e, distractors(e)) };
  }
  if (k === 'dyn') {
    const others = Object.keys(dynMid).filter(d => d !== e.dyn && d !== 'none')
      .map(d => ({ d, s: Math.abs(dynMid[d] - e.y0) / 60 + Math.random() * 2 })).sort((a, b) => a.s - b.s).slice(0, 3).map(o => o.d);
    return { e, topic: k, html: `Zu welcher Dynastie gehörte <u>${esc(e.name)}</u> (${years(e)})?`,
      opts: shuffle([{ label: DYN[e.dyn].name, ok: true }, ...others.map(d => ({ label: DYN[d].name, ok: false }))]) };
  }
  const common = ['nat', 'mord', 'kampf', 'suizid', 'hinr'].filter(d => d !== e.death);
  const rare = ['gefangen', 'unfall'].filter(d => d !== e.death);
  const sc = shuffle(common);
  const wrong = sc.slice(0, 2).concat(shuffle([...sc.slice(2), ...rare]).slice(0, 1));
  return { e, topic: 'death', html: `Wie starb <u>${esc(e.name)}</u> (${years(e)})?`,
    opts: shuffle([{ label: DEATHS[e.death].name, ok: true }, ...wrong.map(d => ({ label: DEATHS[d].name, ok: false }))]) };
}
function newQuiz(customIds) {
  const list = customIds ? customIds.map(id => T[id]) : pool();
  const topics = S.set.topics.length ? S.set.topics : ['n2n'];
  const qs = [], used = new Set();
  let guard = 0;
  while (qs.length < QLEN && guard++ < 800) {
    const e = weightedPick(list, qs.slice(-3).map(q => q.e.id));
    if (list.length >= QLEN && qs.some(q => q.e.id === e.id) && guard < 500) continue;
    let ks = topics.filter(k => topicApplies(e, k));
    if (!ks.length) { if (guard < 600) continue; ks = ['n2n']; }
    const k = pick(ks);
    if (used.has(e.id + k) && guard < 650) continue;
    used.add(e.id + k);
    qs.push(makeQ(e, k));
  }
  quiz = { qs, i: 0, results: [], custom: customIds || null, len: qs.length };
}
const qDots = (n, i, res) => `<span class="q-dots">${Array.from({ length: n }, (_, k) => `<i class="${k < res.length ? (res[k] ? 'ok' : 'no') : k === i ? 'cur' : ''}"></i>`).join('')}</span>`;
const answersHTML = q => `<div class="answers" id="answers">${q.opts.map((o, k) => `<button class="answer" data-act="ans" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${esc(o.label)}</span></button>`).join('')}</div>`;
function markAnswers(q, k) {
  $('#answers').classList.add('locked');
  $$('#answers .answer').forEach((b, j) => b.classList.add(q.opts[j].ok ? 'correct' : j === k ? 'wrong' : 'dim'));
}
function renderQuiz() {
  if (!quiz) newQuiz();
  if (quiz.i >= quiz.len) return renderQuizResult();
  const q = quiz.qs[quiz.i];
  view().innerHTML = `
    <h2 class="section-title">Quiz</h2>
    <div class="mini-h" style="margin-top:2px">Themen</div>
    <div class="chips wrap">${Object.entries(TOPICS).map(([k, v]) => `<button class="chip ${S.set.topics.includes(k) ? 'on' : ''}" data-act="topic" data-k="${k}">${v}</button>`).join('')}</div>
    ${quiz.custom ? `<div class="sel-info">Fehler-Training · ${quiz.custom.length} Kaiser <button class="linkish" data-act="qNormal">beenden</button></div>` : rangeChips()}
    <div class="q-top"><span>FRAGE ${quiz.i + 1}/${quiz.len}</span>${qDots(quiz.len, quiz.i, quiz.results)}</div>
    <div class="box">
      <div class="qtype">${TOPICS[q.topic]}</div>
      <div class="question">${q.html}</div>
      ${answersHTML(q)}
    </div>
    <div id="fb"></div>`;
  A.topic = el => {
    const k = el.dataset.k, s = S.set;
    if (s.topics.includes(k)) { if (s.topics.length === 1) { toast('Mindestens ein Thema auswählen'); return; } s.topics = s.topics.filter(x => x !== k); }
    else s.topics = [...s.topics, k];
    save(); newQuiz(quiz && quiz.custom); rerender();
  };
  A.qNormal = () => { newQuiz(); renderQuiz(); };
  if (!quiz.custom) bindRange(() => { if (pool().length < 4) toast('Wenige Kaiser – Antworten kommen auch aus anderen Epochen'); newQuiz(); rerender(); });
  A.ans = el => {
    const k = +el.dataset.k, o = q.opts[k];
    markAnswers(q, k);
    record(q.e.id, o.ok, q.topic, o.conf);
    S.quiz.q++; if (o.ok) S.quiz.r++;
    quiz.results.push(o.ok); save();
    $('#fb').innerHTML = `
      <div class="box feedback ${o.ok ? 'fb-ok' : 'fb-no'}">
        <div class="verdict">${o.ok ? '✓ Richtig!' : '✗ Leider falsch'}</div>
        ${presDetail(q.e, { noLevel: true })}
      </div>
      <button class="btn dark block mt" data-act="nextQ">${quiz.i + 1 < quiz.len ? 'Nächste Frage →' : 'Ergebnis ansehen'}</button>`;
    $('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  A.nextQ = () => { quiz.i++; renderQuiz(); window.scrollTo({ top: 0 }); };
}
function renderQuizResult() {
  const score = quiz.results.filter(Boolean).length;
  if (!quiz.saved) {
    S.quiz.rounds++;
    if (quiz.len === QLEN) { S.quiz.best = Math.max(S.quiz.best || 0, score); if (score === QLEN) S.quiz.perfect++; }
    quiz.saved = true; save();
  }
  const msg = score === quiz.len ? 'Perfekt – ein Triumph!' : score >= quiz.len * .8 ? 'Stark – fast senatsreif.' : score >= quiz.len / 2 ? 'Solide. Weiter so!' : 'Rom wurde auch nicht an einem Tag erbaut.';
  const wrong = [...new Map(quiz.qs.filter((_, i) => !quiz.results[i]).map(q => [q.e.id, q.e])).values()];
  view().innerHTML = `
    <h2 class="section-title">Ergebnis</h2>
    <div class="box center">
      <span class="eyebrow">Runde abgeschlossen</span>
      <div class="result-big">${score}/${quiz.len}</div>
      <p style="font-weight:800;font-size:18px;margin:12px 0 0">${msg}</p>
    </div>
    ${wrong.length ? `<div class="box"><span class="eyebrow">Einzeln lernen</span><div class="list">${wrong.map(e => `
      <button class="row" data-act="drill" data-id="${e.id}"><span class="num-badge sm">${e.n}</span><span class="info"><div class="nm">${esc(e.name)}</div><div class="yr">${years(e)} · ${esc(dynName(e))}</div></span><span class="go">→</span></button>`).join('')}</div></div>` : ''}
    <div class="btn-row mt"><button class="btn" data-route="errors">${IC.target} Fehler</button><button class="btn red" data-act="again">Neue Runde</button></div>`;
  A.again = () => { newQuiz(quiz.custom); renderQuiz(); };
}

/* ═════════ Fehleranalyse & Einzeltraining ═════════ */
function errorList() {
  return Object.entries(S.err).filter(([id]) => T[id]).map(([id, x]) => {
    const c = S.cards[id] || { r: 0, w: 0, l: 0 };
    return { e: T[id], x, c, fixed: c.l >= 4,
      conf: Object.entries(x.c).filter(([o]) => T[o]).sort((a, b) => b[1] - a[1]),
      errs: Object.entries(x.t).sort((a, b) => b[1] - a[1]) };
  }).sort((a, b) => a.fixed - b.fixed || b.x.n - a.x.n);
}
function renderErrors() {
  const list = errorList();
  const open = list.filter(x => !x.fixed);
  const totalNo = list.reduce((s, x) => s + x.x.n, 0);
  const rateBars = rows => `<div class="sbars">${rows.map(r => `
    <div class="sbar"><div class="sb-l">${esc(r.k)}</div><div class="sb-track"><div class="sb-fill R" style="width:${Math.max(3, r.rate)}%"></div></div><div class="sb-v">${r.rate}%</div></div>`).join('')}</div>`;
  const typeRows = Object.entries(S.topic).filter(([k, v]) => TOPICS[k] && v.n).map(([k, v]) => ({ k: TOPICS[k], rate: pct(v.w, v.n) })).sort((a, b) => b.rate - a.rate);
  const secRows = EPOCHS.map(s => { let n = 0, w = 0; E.filter(e => e.ep === s.id).forEach(e => { const c = S.cards[e.id]; if (c) { n += c.s; w += c.w; } }); return { k: s.short, rate: pct(w, n), n }; }).filter(r => r.n).sort((a, b) => b.rate - a.rate);
  const pairs = {};
  list.forEach(x => x.conf.forEach(([o, n]) => { const key = [x.e.id, o].sort().join('|'); pairs[key] = (pairs[key] || 0) + n; }));
  const pairRows = Object.entries(pairs).sort((a, b) => b[1] - a[1]).slice(0, 6);
  view().innerHTML = `
    <h2 class="section-title">Fehleranalyse</h2>
    <p class="section-sub">Wo hakt es? Tippe einen Kaiser an, um ihn einzeln zu lernen.</p>
    <div class="stats" style="margin-top:0">
      <div class="stat red"><div class="v">${open.length}</div><div class="l">Baustellen</div></div>
      <div class="stat"><div class="v">${totalNo}</div><div class="l">Fehler gesamt</div></div>
      <div class="stat gold"><div class="v">${S.total ? pct(S.right, S.total) : 0}<span style="font-size:15px">%</span></div><div class="l">Trefferquote</div></div>
    </div>
    ${!list.length ? `<div class="box mt center"><span class="eyebrow">Keine Fehler</span><p class="section-sub" style="margin:8px 0 0">Bisher noch keine Fehler gespeichert. Lerne ein paar Runden – dann zeigt dir diese Seite, wen du verwechselst.</p></div>` : `
    ${open.length ? `<button class="btn red block mt" data-act="errQuiz">Quiz nur mit meinen Fehlern (${Math.min(open.length, 12)})</button>` : ''}
    <section class="box mt">
      <span class="eyebrow red">Häufigste Fehler</span>
      <div class="list mt">${list.slice(0, 20).map(x => `
        <button class="row err-row ${x.fixed ? 'fixed' : ''}" data-act="drill" data-id="${x.e.id}">
          <span class="num-badge sm">${x.e.n}</span>
          <span class="info">
            <div class="nm">${esc(x.e.name)}</div>
            <div class="yr">${years(x.e)} · ${x.x.n}× falsch · ${x.c.r || 0}× richtig</div>
            <div class="err-tags">${x.errs.slice(0, 3).map(([k, n]) => `<span class="tag">${esc(SRC_LABEL[k] || k)} ${n}×</span>`).join('')}</div>
            ${x.conf.length ? `<div class="conf">verwechselt mit: <b>${x.conf.slice(0, 2).map(([o, n]) => `${esc(T[o].name)} (${n}×)`).join(', ')}</b></div>` : ''}
          </span>
          <span class="go">${x.fixed ? '✓' : '→'}</span>
        </button>`).join('')}</div>
    </section>
    ${pairRows.length ? `<section class="box mt"><span class="eyebrow">Verwechslungen</span><h3 class="sub-h">Häufigste Paare</h3>
      <div class="list">${pairRows.map(([k, n]) => { const [a, b] = k.split('|').map(id => T[id]); return `<div class="pair"><b>${esc(a.name)}</b> <span class="muted">Nr. ${a.n}</span><span class="vs">↔</span><b>${esc(b.name)}</b> <span class="muted">Nr. ${b.n}</span><span class="cnt">${n}×</span></div>`; }).join('')}</div></section>` : ''}
    ${typeRows.length ? `<section class="box mt"><span class="eyebrow">Fragetypen</span><h3 class="sub-h">Fehlerquote je Quiz-Thema</h3>${rateBars(typeRows)}</section>` : ''}
    ${secRows.length ? `<section class="box mt"><span class="eyebrow">Epochen</span><h3 class="sub-h">Fehlerquote je Epoche</h3>${rateBars(secRows)}</section>` : ''}`}
    <section class="box mt"><span class="eyebrow">Einzeltraining</span><h3 class="sub-h">Beliebiger Kaiser</h3>
      <input class="search" id="sq" type="search" placeholder="Name, Nummer oder Jahr…" autocomplete="off" style="margin-bottom:0"><div class="list" id="sres" style="margin-top:10px"></div></section>`;
  A.errQuiz = () => { newQuiz(open.slice(0, 12).map(x => x.e.id)); go('quiz'); };
  $('#sq').addEventListener('input', ev => {
    const q = ev.target.value.trim();
    $('#sres').innerHTML = q ? E.filter(e => matches(e, q)).slice(0, 6).map(e => `<button class="row" data-act="drill" data-id="${e.id}"><span class="num-badge sm">${e.n}</span><span class="info"><div class="nm">${esc(e.name)}</div><div class="yr">${years(e)} · ${esc(dynName(e))}</div></span><span class="go">→</span></button>`).join('') : '';
  });
}
let drill = null;
function startDrill(id) {
  const e = T[id];
  const ks = shuffle(Object.keys(TOPICS).filter(k => topicApplies(e, k) && k !== 'succ')).slice(0, 4);
  drill = { id, step: 'learn', qs: ks.map(k => makeQ(e, k)), i: 0, results: [] };
  go('drill');
}
function renderDrill() {
  if (!drill) return go('errors');
  const e = T[drill.id];
  const errLink = `<button class="linkish" data-route="errors" style="padding-left:0">← Fehleranalyse</button>`;
  if (drill.step === 'learn') {
    const conf = Object.entries((S.err[e.id] && S.err[e.id].c) || {}).sort((a, b) => b[1] - a[1]).map(([o]) => T[o]).filter(Boolean);
    const neigh = [byN(e.n - 1), byN(e.n + 1)].filter(Boolean);
    const sameName = E.filter(x => x.id !== e.id && x.name.split(' ')[0] === e.name.split(' ')[0]);
    const same = E.filter(x => x.id !== e.id && x.from <= e.to && x.to >= e.from).slice(0, 2);
    const nv = [];
    [...conf, ...sameName, ...neigh, ...same].forEach(x => { if (!nv.includes(x) && nv.length < 4) nv.push(x); });
    const why = x => conf.includes(x) ? 'schon verwechselt' : sameName.includes(x) ? 'gleicher Name' : Math.abs(x.n - e.n) === 1 ? (x.n < e.n ? 'Nr. davor' : 'Nr. danach') : 'gleichzeitig Kaiser';
    const prev = byN(e.n - 1), next = byN(e.n + 1);
    view().innerHTML = `
      ${errLink}
      <h2 class="section-title">Einzeltraining</h2>
      <div class="box">${presDetail(e)}
        <div class="neighbors"><span>${prev ? `← Nr. ${prev.n} ${esc(prev.name)}` : ''}</span><span>${next ? `Nr. ${next.n} ${esc(next.name)} →` : ''}</span></div>
      </div>
      ${nv.length ? `<div class="box mt fb-warn"><span class="eyebrow red">Nicht verwechseln</span>
        <div class="list">${nv.map(x => `<div class="pair"><b>${esc(x.name)}</b><span class="muted">Nr. ${x.n} · ${years(x)} · ${why(x)}</span></div>`).join('')}
        <div class="pair"><b>${esc(e.name)}</b><span class="muted">Nr. ${e.n} · ${years(e)}</span><span class="cnt">← gesucht</span></div></div></div>` : ''}
      <button class="btn dark block mt" data-act="dGo">Ich hab's mir gemerkt – abfragen (${drill.qs.length})</button>`;
    A.dGo = () => { drill.step = 'quiz'; renderDrill(); window.scrollTo({ top: 0 }); };
    return;
  }
  if (drill.i < drill.qs.length) {
    const q = drill.qs[drill.i];
    view().innerHTML = `
      ${errLink}
      <h2 class="section-title">Einzeltraining</h2>
      <div class="q-top"><span>${esc(e.name).toUpperCase()}</span><span>${drill.i + 1}/${drill.qs.length}</span></div>
      <div class="box"><div class="qtype">${TOPICS[q.topic]}</div><div class="question">${q.html}</div>${answersHTML(q)}</div>
      <div id="fb"></div>`;
    A.ans = el => {
      const k = +el.dataset.k, o = q.opts[k];
      markAnswers(q, k);
      record(q.e.id, o.ok, q.topic, o.conf);
      drill.results.push(o.ok);
      $('#fb').innerHTML = `<div class="verdict mt">${o.ok ? '✓ Richtig' : '✗ Falsch – ' + esc(q.opts.find(x => x.ok).label)}</div>
        <button class="btn dark block mt" data-act="dNext">${drill.i + 1 < drill.qs.length ? 'Weiter →' : 'Auswertung'}</button>`;
    };
    A.dNext = () => { drill.i++; renderDrill(); window.scrollTo({ top: 0 }); };
    return;
  }
  const score = drill.results.filter(Boolean).length;
  if (!drill.saved) { drill.saved = true; S.single++; save(); }
  const nextErr = errorList().find(x => !x.fixed && x.e.id !== e.id);
  view().innerHTML = `
    ${errLink}
    <h2 class="section-title">Einzeltraining</h2>
    <div class="box center ${score === drill.qs.length ? 'fb-ok' : ''}">
      <span class="eyebrow">${esc(e.name)}</span>
      <div class="result-big">${score}/${drill.qs.length}</div>
      <p style="font-weight:800;font-size:18px;margin:12px 0 0">${score === drill.qs.length ? 'Sitzt! Level jetzt ' + lvl(e.id) + '/5' : 'Noch nicht ganz – nochmal?'}</p>
    </div>
    <div class="btn-row mt">
      <button class="btn" data-act="dAgain">${IC.again} Nochmal</button>
      ${nextErr ? `<button class="btn red" data-act="drill" data-id="${nextErr.e.id}">Nächster Fehler →</button>` : `<button class="btn green" data-route="errors">Fertig</button>`}
    </div>`;
  A.dAgain = () => startDrill(e.id);
}

/* ═════════ Training: Ordnen ═════════ */
const trainSeg = active => `<div class="seg">
  <button data-route="sort" class="${active === 'sort' ? 'on' : ''}">${IC.order} Ordnen</button>
  <button data-route="marathon" class="${active === 'marathon' ? 'on' : ''}">${IC.clock} Marathon</button></div>`;
let sortGame = null;
function newSort() {
  let list = pool();
  if (new Set(list.map(e => e.y0)).size < S.set.orderK) list = pool(true);
  if (new Set(list.map(e => e.y0)).size < S.set.orderK) list = E;
  const out = [], ys = new Set();
  for (const e of shuffle(list)) { if (ys.has(e.y0)) continue; out.push(e); ys.add(e.y0); if (out.length === S.set.orderK) break; }
  sortGame = { items: out, placed: [], checked: false, key: selKey() + S.set.orderK };
}
function renderSort() {
  if (!sortGame || sortGame.key !== selKey() + S.set.orderK) newSort();
  const g = sortGame, size = g.items.length;
  const correct = g.items.slice().sort((a, b) => a.from - b.from || a.n - b.n);
  view().innerHTML = `
    <h2 class="section-title">Training</h2>
    ${trainSeg('sort')}
    <p class="section-sub">Tippe die Kaiser in der Reihenfolge ihres Regierungsantritts an – vom frühesten zum spätesten.</p>
    <div class="chips">${[4, 5, 7].map(s => `<button data-act="size" data-s="${s}" class="chip ${S.set.orderK === s ? 'on' : ''}">${s} Namen</button>`).join('')}</div>
    ${rangeChips()}
    <div class="slots">${Array.from({ length: size }, (_, i) => {
      const e = g.placed[i];
      let cls = e ? 'filled' : '', real = '';
      if (g.checked && e) { cls += correct[i] === e ? ' ok' : ' no'; real = `<span class="real">ab ${Y(e.y0)}</span>`; }
      return `<div class="slot ${cls}" ${e && !g.checked ? `data-act="unplace" data-i="${i}"` : ''}><span class="pos">${roman(i + 1)}</span><span class="nm">${e ? esc(e.name) : '<span class="muted" style="font-weight:600">frei</span>'}</span>${real}</div>`;
    }).join('')}</div>
    <div class="pool" ${g.checked ? 'style="display:none"' : ''}>${g.items.map(e => `<button class="pill ${g.placed.includes(e) ? 'used' : ''}" data-act="place" data-id="${e.id}">${esc(e.name)}</button>`).join('')}</div>
    <div id="sortFb" class="mt"></div>
    ${g.checked ? `<button class="btn dark block" data-act="newSort">Neue Runde →</button>`
      : `<div class="btn-row"><button class="btn" data-act="undo" ${g.placed.length ? '' : 'disabled'}>↶ Zurück</button><button class="btn gold" data-act="check" ${g.placed.length === size ? '' : 'disabled'}>Prüfen</button></div>`}`;
  if (g.checked) {
    const ok = g.placed.every((e, i) => e === correct[i]);
    $('#sortFb').innerHTML = `<div class="box ${ok ? 'fb-ok' : 'fb-warn'}" style="margin-bottom:16px">
      <div style="font-weight:900;text-transform:uppercase">${ok ? '✓ Perfekte Reihenfolge!' : 'Richtige Reihenfolge:'}</div>
      ${ok ? '' : `<ol style="margin:8px 0 0;padding-left:22px;line-height:1.6">${correct.map(e => `<li><b>${esc(e.name)}</b> <span class="muted" style="font-family:var(--mono);font-size:13px">Nr. ${e.n} · ab ${Y(e.y0)}</span></li>`).join('')}</ol>`}
    </div>`;
  }
  A.place = el => { const e = T[el.dataset.id]; if (!g.checked && !g.placed.includes(e)) g.placed.push(e); rerender(); };
  A.unplace = el => { g.placed.splice(+el.dataset.i, 1); rerender(); };
  A.size = el => { S.set.orderK = +el.dataset.s; save(); newSort(); rerender(); };
  bindRange(() => { newSort(); rerender(); });
  A.undo = () => { g.placed.pop(); rerender(); };
  A.check = () => {
    g.checked = true;
    const ok = g.placed.every((e, i) => e === correct[i]);
    S.order.rounds++; if (ok) S.order.perfect++;
    g.placed.forEach((e, i) => record(e.id, e === correct[i], 'order'));
    rerender();
  };
  A.newSort = () => { newSort(); renderSort(); window.scrollTo({ top: 0 }); };
}

/* ═════════ Training: Marathon (Durchlauf & Kette) ═════════ */
const maraModeSeg = () => `<div class="mini-h">Variante</div><div class="chips">
  <button class="chip ${S.set.maraMode === 'run' ? 'on' : ''}" data-act="mm" data-m="run">Durchlauf</button>
  <button class="chip ${S.set.maraMode === 'chain' ? 'on' : ''}" data-act="mm" data-m="chain">Kette</button></div>`;
const bindMaraMode = () => { A.mm = el => { S.set.maraMode = el.dataset.m; save(); renderMarathon(); }; };
const maraQ = e => `<div class="mara-q"><span class="num-badge">${e.n}</span><span><small>${esc(EP[e.ep].name)}</small>Wer war <b>Kaiser Nr. ${e.n}</b>?</span></div>`;
const wrongMsg = id => id ? `✗ ${T[id].name} war Nr. ${T[id].n}` : '✗ Nicht erkannt – Tippfehler?';
const ambMsg = (r, e) => r.ids.includes(e.id) ? `Mehrdeutig – welcher? Bitte mit Ordnungszahl (z. B. ${e.name})` : `Mehrdeutig (${r.ids.map(id => T[id].name).join(', ')}) – bitte genauer`;
const shake = input => { input.value = ''; input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake'); };
function bindSugg(input, box, onPick) {
  input.addEventListener('input', () => {
    if (!S.set.suggest) { box.innerHTML = ''; return; }
    box.innerHTML = suggestions(input.value).map(e => `<button type="button" class="chip" data-act="sugPick" data-n="${esc(e.name)}">${esc(e.name)}</button>`).join('');
  });
  A.sugPick = el => onPick(el.dataset.n);
}
const hintText = (e, h) => h === 1 ? `Regierte: ${years(e)}` : h === 2 ? `Dynastie: ${dynName(e)}` : `Beginnt mit: ${e.name.slice(0, 3)}…`;

let mara = null;
function newMarathon() { mara = { key: selKey(), seq: pool(true), i: 0, errors: 0, hints: 0, shown: 0, hint: 0, triesHere: 0, start: 0, end: 0, gaveUp: false, log: [] }; }
function startClock(m) {
  if (!m.start) m.start = Date.now();
  if (!timers.length) timers.push(setInterval(() => { const t = $('#mTime'); if (t) t.textContent = fmtTime(Date.now() - m.start); }, 500));
}
function renderMarathon() {
  if (S.set.maraMode === 'chain') return renderChain();
  clearTimers();
  if (!mara || mara.key !== selKey()) newMarathon();
  const m = mara;
  if (m.end) return renderMarathonResult();
  const e = m.seq[m.i];
  const best = S.mara.best[m.key];
  view().innerHTML = `
    <h2 class="section-title">Training</h2>
    ${trainSeg('marathon')}
    ${maraModeSeg()}
    <p class="section-sub">Durchlauf: Nenne alle gewählten Kaiser der Reihe nach – Fehler werden gezählt. Deutsche oder lateinische Schreibweise, Ordnungszahl als I/II/III oder 1/2/3.</p>
    ${rangeChips(true)}
    <div class="stats" style="margin-top:0">
      <div class="stat"><div class="v" id="mTime">${m.start ? fmtTime(Date.now() - m.start) : '0:00'}</div><div class="l">Zeit</div></div>
      <div class="stat gold"><div class="v">${m.i}/${m.seq.length}</div><div class="l">Geschafft</div></div>
      <div class="stat red"><div class="v" id="mErr">${m.errors}</div><div class="l">Fehler</div></div>
    </div>
    ${best && best.time ? `<div class="small muted center" style="margin-top:8px;font-family:var(--mono)">Rekord: ${fmtTime(best.time)}${best.clean ? ' (fehlerfrei)' : ` (${best.err} Fehler)`}</div>` : ''}
    <div class="box mt">
      ${maraQ(e)}
      ${m.hint ? `<div class="hint">${esc(hintText(e, m.hint))}</div>` : ''}
      <form id="mForm" autocomplete="off"><input class="search" id="mIn" type="text" placeholder="Name eingeben…" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="go"></form>
      <div class="sugg" id="sugg"></div>
      <div class="btn-row">
        <button class="btn sm" data-act="mHint">Tipp</button>
        <button class="btn sm" data-act="mSkip">Auflösen</button>
        <button class="btn sm ${S.set.suggest ? 'gold' : ''}" data-act="mSug">Vorschläge ${S.set.suggest ? 'an' : 'aus'}</button>
      </div>
      <button class="btn sm red block mt" data-act="mQuit">${IC.flag} Aufgeben</button>
    </div>
    ${m.log.length ? `<div class="box mt"><span class="eyebrow">Bisher</span><div class="mlog">${m.log.slice().reverse().map(x => `<span class="mchip ${x.ok ? '' : 'miss'}"><b>${T[x.id].n}</b> ${esc(T[x.id].name)}</span>`).join('')}</div></div>` : ''}`;
  const input = $('#mIn');
  bindMaraMode();
  bindRange(() => { newMarathon(); rerender(); });
  const submit = raw => {
    const r = matchName(raw);
    if (r.kind === 'empty') return;
    startClock(m);
    if (r.kind === 'amb') { toast(ambMsg(r, e), 2600); return; }
    if (r.kind === 'ok' && r.id === e.id) return advance(true);
    if (r.kind === 'none') { toast(wrongMsg(null), 2000); shake(input); return; }
    m.errors++; m.triesHere++;
    record(e.id, false, 'mara', r.id);
    toast(wrongMsg(r.id), 2400);
    shake(input); $('#sugg').innerHTML = '';
    $('#mErr').textContent = m.errors;
  };
  const advance = (ok, revealed) => {
    startClock(m);
    const clean = ok && m.triesHere === 0 && m.hint === 0;
    if (revealed) { m.errors++; m.shown++; record(e.id, false, 'mara'); toast(`Nr. ${e.n}: ${e.name}`, 2200); }
    else if (m.triesHere === 0) record(e.id, clean, 'mara');
    if (m.hint) m.hints++;
    m.log.push({ id: e.id, ok: clean });
    m.i++; m.hint = 0; m.triesHere = 0;
    if (m.i >= m.seq.length) m.end = Date.now();
    renderMarathon();
    const ni = $('#mIn'); if (ni) ni.focus();
  };
  bindSugg(input, $('#sugg'), submit);
  $('#mForm').onsubmit = ev => { ev.preventDefault(); submit(input.value); };
  A.mHint = () => { if (m.hint < 3) m.hint++; renderMarathon(); };
  A.mSkip = () => advance(false, true);
  A.mSug = () => { S.set.suggest = !S.set.suggest; save(); renderMarathon(); };
  A.mQuit = () => confirmSheet({ eyebrow: 'Marathon', title: 'Wirklich aufgeben?', text: `Du hast ${m.i} von ${m.seq.length} geschafft. Der Lauf wird beendet und zählt nicht als abgeschlossen.`, ok: 'Aufgeben', cancel: 'Weiterlaufen',
    fn: () => { m.gaveUp = true; m.end = Date.now(); if (!m.start) m.start = m.end; renderMarathon(); } });
  setTimeout(() => input.focus(), 50);
  if (m.start) startClock(m);
}
function renderMarathonResult() {
  clearTimers();
  const m = mara, time = m.end - m.start;
  const perfect = !m.gaveUp && m.errors === 0 && m.hints === 0 && m.shown === 0;
  if (!m.saved) {
    m.saved = true;
    if (!m.gaveUp) {
      S.mara.runs++;
      const b = S.mara.best[m.key];
      if (!b || (perfect && !b.clean) || (perfect === !!b.clean && time < b.time)) { S.mara.best[m.key] = { time, err: m.errors, clean: perfect }; m.record = true; }
      if (perfect && m.seq.length >= 10) { const avg = time / 1000 / m.seq.length; if (S.mara.cleanAvg == null || avg < S.mara.cleanAvg) S.mara.cleanAvg = +avg.toFixed(2); }
    }
    save();
  }
  const missed = m.log.filter(x => !x.ok).map(x => T[x.id]);
  const rest = m.gaveUp ? m.seq.slice(m.i) : [];
  const row = e => `<button class="row" data-act="pres" data-id="${e.id}"><span class="num-badge sm">${e.n}</span><span class="info"><div class="nm">${esc(e.name)}</div><div class="yr">${years(e)} · ${esc(dynName(e))}</div></span></button>`;
  view().innerHTML = `
    <h2 class="section-title">Training</h2>
    ${trainSeg('marathon')}
    <div class="box center">
      <span class="eyebrow ${m.gaveUp ? 'red' : ''}">${m.gaveUp ? 'Aufgegeben' : 'Marathon beendet'}</span>
      <div class="result-big">${m.gaveUp ? `${m.i}/${m.seq.length}` : fmtTime(time)}</div>
      <p style="font-weight:800;font-size:18px;margin:12px 0 0">${m.gaveUp ? `Nach ${fmtTime(time)} · ${m.errors} Fehler` : perfect ? (m.record ? 'Fehlerfrei – neuer Rekord!' : 'Fehlerfrei! Ave!') : `${m.errors} Fehler · ${missed.length} nicht auf Anhieb`}</p>
    </div>
    ${missed.length ? `<div class="box"><span class="eyebrow">Üben</span><div class="list">${missed.map(row).join('')}</div></div>` : ''}
    ${rest.length ? `<div class="box"><span class="eyebrow">Noch offen</span><div class="list">${rest.slice(0, 8).map(row).join('')}</div>${rest.length > 8 ? `<p class="note">… und ${rest.length - 8} weitere</p>` : ''}</div>` : ''}
    <button class="btn red block mt" data-act="maraAgain">Nochmal laufen</button>`;
  A.maraAgain = () => { newMarathon(); renderMarathon(); };
}
let chain = null;
function newChain() { chain = { key: selKey(), seq: pool(true), i: 0, round: 1, far: 0, reveal: null, done: false }; }
function renderChain() {
  clearTimers();
  if (!chain || chain.key !== selKey()) newChain();
  const g = chain;
  const best = S.mara.chainBest[g.key] || 0;
  const head = `
    <h2 class="section-title">Training</h2>
    ${trainSeg('marathon')}
    ${maraModeSeg()}
    <p class="section-sub">Kette: So weit du kommst. Beim ersten Fehler siehst du die nächsten 3 – dann geht's von vorne los.</p>
    ${rangeChips(true)}
    <div class="stats" style="margin-top:0">
      <div class="stat"><div class="v">${g.round}</div><div class="l">Runde</div></div>
      <div class="stat gold"><div class="v">${g.i}/${g.seq.length}</div><div class="l">Diese Runde</div></div>
      <div class="stat red"><div class="v">${Math.max(best, g.far)}</div><div class="l">Rekord</div></div>
    </div>`;
  const soFar = g.i ? `<div class="box mt"><span class="eyebrow">Deine Kette</span><div class="mlog">${g.seq.slice(0, g.i).map(e => `<span class="mchip"><b>${e.n}</b> ${esc(e.name)}</span>`).join('')}</div></div>` : '';
  bindMaraMode();
  bindRange(() => { newChain(); rerender(); });
  if (g.done) {
    view().innerHTML = head + `
      <div class="box mt center fb-ok"><span class="eyebrow">Kette komplett</span>
        <div class="result-big">${g.seq.length}/${g.seq.length}</div>
        <p style="font-weight:800;font-size:18px;margin:12px 0 0">${g.round === 1 ? 'Im ersten Anlauf – ein Triumph!' : `Geschafft in ${g.round} Runden.`}</p></div>
      <button class="btn red block mt" data-act="cAgain">Neue Kette</button>`;
    A.cAgain = () => { newChain(); renderChain(); };
    return;
  }
  if (g.reveal !== null) {
    const next = g.seq.slice(g.reveal, g.reveal + 3);
    view().innerHTML = head + `
      <div class="box mt fb-warn"><span class="eyebrow red">Hier hakt's</span>
        <h3 class="sub-h">Merke dir die nächsten ${next.length}:</h3>
        <div class="list">${next.map((e, k) => `<div class="row chain-next ${k === 0 ? 'first' : ''}"><span class="num-badge sm">${e.n}</span><span class="info"><div class="nm">${esc(e.name)}</div><div class="yr">${years(e)} · ${esc(dynName(e))}</div></span></div>`).join('')}</div></div>
      <button class="btn dark block mt" data-act="cRestart">↻ Von vorne beginnen</button>
      ${soFar}`;
    A.cRestart = () => { g.i = 0; g.reveal = null; g.round++; renderChain(); window.scrollTo({ top: 0 }); };
    return;
  }
  const e = g.seq[g.i];
  view().innerHTML = head + `
    <div class="box mt">
      ${maraQ(e)}
      <form id="cForm" autocomplete="off"><input class="search" id="cIn" type="text" placeholder="Name eingeben…" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="go"></form>
      <div class="sugg" id="sugg"></div>
      <div class="btn-row">
        <button class="btn sm red" data-act="cDunno">Weiß nicht</button>
        <button class="btn sm ${S.set.suggest ? 'gold' : ''}" data-act="cSug">Vorschläge ${S.set.suggest ? 'an' : 'aus'}</button>
      </div>
    </div>
    ${soFar}`;
  const input = $('#cIn');
  const fail = () => { g.reveal = g.i; renderChain(); window.scrollTo({ top: 0 }); };
  const submit = raw => {
    const r = matchName(raw);
    if (r.kind === 'empty') return;
    if (r.kind === 'amb') { toast(ambMsg(r, e), 2600); return; }
    if (r.kind === 'none') { toast(wrongMsg(null), 2000); shake(input); return; }
    if (r.id === e.id) {
      if (g.i >= g.far) record(e.id, true, 'mara');
      g.i++; g.far = Math.max(g.far, g.i);
      if (g.far > (S.mara.chainBest[g.key] || 0)) S.mara.chainBest[g.key] = g.far;
      S.mara.chain = Math.max(S.mara.chain, g.far);
      if (g.i >= g.seq.length) g.done = true;
      save(); renderChain();
      const ni = $('#cIn'); if (ni) ni.focus();
      return;
    }
    toast(wrongMsg(r.id), 2400);
    record(e.id, false, 'mara', r.id);
    fail();
  };
  bindSugg(input, $('#sugg'), submit);
  $('#cForm').onsubmit = ev => { ev.preventDefault(); submit(input.value); };
  A.cDunno = () => { record(e.id, false, 'mara'); fail(); };
  A.cSug = () => { S.set.suggest = !S.set.suggest; save(); renderChain(); };
  setTimeout(() => input.focus(), 50);
}

/* ═════════ Lexikon, Zeitstrahl, Statistik ═════════ */
const lexSeg = active => `<div class="seg">
  <button data-route="lexikon" class="${active === 'lexikon' ? 'on' : ''}">${IC.list} Liste</button>
  <button data-route="timeline" class="${active === 'timeline' ? 'on' : ''}">${IC.timeline} Zeit</button>
  <button data-route="stats" class="${active === 'stats' ? 'on' : ''}">${IC.stats} Statistik</button></div>`;
function matches(e, q) {
  q = q.trim();
  if (!q) return true;
  if (/^\d{1,2}$/.test(q)) return e.n === +q;
  if (/^[IVXLC]+$/.test(q) && q.length > 1) return roman(e.n) === q;
  const ym = q.match(/^(\d{1,3})\s*(v\.?\s*chr\.?)?$/i);
  if (ym) { const y = ym[2] ? -+ym[1] : +ym[1]; return e.spans.some(s => s.a.y <= y && s.b.y >= y); }
  const hay = canon([e.name, e.alias.join(' '), e.full, dynName(e), EP[e.ep].name, e.born, e.prov, e.co || '', e.riv || '', e.dt, e.facts.join(' ')].join(' '));
  return canon(q).split(' ').every(w => hay.includes(w));
}
let lexQuery = '';
function renderLexikon() {
  view().innerHTML = `
    <h2 class="section-title">Lexikon</h2>
    ${lexSeg('lexikon')}
    <input class="search" id="q" type="search" placeholder="Name, Nummer, Jahr, Stichwort…" value="${esc(lexQuery)}" autocomplete="off">
    <div class="list" id="lexList"></div>`;
  const draw = () => {
    let html = '';
    for (const ep of EPOCHS) {
      const all = E.filter(e => e.ep === ep.id);
      const items = all.filter(e => matches(e, lexQuery));
      if (!items.length) continue;
      html += `<div class="epoch-h">${esc(ep.name)}<small>${esc(ep.years)}</small></div>
        <div class="era-act"><span class="muted small">${items.length === all.length ? `Nr. ${all[0].n}–${all[all.length - 1].n} · ${all.length} Kaiser` : `${items.length} Treffer`}</span>
          <button class="chip" data-act="secGo" data-go="cards" data-s="${ep.id}">Lernen</button>
          <button class="chip" data-act="secGo" data-go="quiz" data-s="${ep.id}">Quiz</button></div>`;
      let lastDyn = null;
      const labelOf = e => ep.id === 'ew' && e.dyn === 'le' ? 'Ostrom · Leonidische Dynastie' : ep.id === 'ew' ? 'Westrom' : DYN[e.dyn].name;
      const multi = new Set(all.map(labelOf)).size > 1;
      for (const e of items) {
        const label = labelOf(e);
        if (multi && label !== lastDyn) { html += `<div class="era-sep"><span>${esc(label)}</span></div>`; lastDyn = label; }
        html += `
          <button class="row" data-act="pres" data-id="${e.id}">
            <span class="num-badge sm">${e.n}</span>
            <span class="info"><div class="nm">${esc(e.name)}</div><div class="yr">${years(e)} · ${esc(DEATHS[e.death].short)}</div></span>
            ${pips(e.id)}
          </button>`;
      }
    }
    $('#lexList').innerHTML = html || '<p class="muted center">Nichts gefunden.</p>';
  };
  A.secGo = el => {
    S.set.sections = [el.dataset.s]; S.set.weak = false; save();
    if (el.dataset.go === 'quiz') { if (pool().length < 4) toast('Kleine Epoche – Antworten kommen auch aus anderen'); quiz = null; } else cur = null;
    go(el.dataset.go);
  };
  $('#q').addEventListener('input', ev => { lexQuery = ev.target.value; draw(); });
  draw();
}
const yearMs = y => parseD(`${y < 0 ? '-' + (-y) : y}-01-01`).ms;
function renderTimeline() {
  const maxD = Math.max(...E.map(e => e.days));
  const items = [...E.map(e => ({ k: 't', d: e.from, e })), ...EVENTS.map(x => ({ k: 'v', d: yearMs(x[0]) + 1, x }))]
    .sort((a, b) => a.d - b.d || (a.k === 'v' ? -1 : 1));
  let era = 0, html = '';
  for (const it of items) {
    while (era < ERAS.length && yearMs(ERAS[era][0]) <= it.d) { html += `<div class="tl-era"><span>${esc(ERAS[era][1])}</span></div>`; era++; }
    if (it.k === 'v') { html += `<div class="tl-ev"><span class="tl-dia"></span><span class="tl-y">${YQ(it.x[0])}</span><span class="tl-t">${esc(it.x[1])}</span></div>`; continue; }
    const e = it.e, d = DYN[e.dyn];
    html += `
      <button class="tl-p" data-act="pres" data-id="${e.id}">
        <span class="num-badge sm">${e.n}</span>
        <span class="tl-body">
          <span class="tl-name">${esc(e.name)}</span>
          <span class="tl-years">${years(e)} · ${fmtDur(e.days)}</span>
          <span class="tl-bar" style="width:${Math.max(3, 100 * e.days / maxD).toFixed(1)}%;background:${d.color}"></span>
        </span>
      </button>`;
  }
  const used = Object.keys(DYN).filter(k => E.some(e => e.dyn === k));
  view().innerHTML = `
    <h2 class="section-title">Zeitstrahl</h2>
    ${lexSeg('timeline')}
    <p class="section-sub">Sortiert nach Regierungsantritt. Balkenlänge = Regierungsdauer, Farbe = Dynastie.</p>
    <div class="legend-parties">${used.map(dynTag).join('')}</div>
    <div class="tl">${html}<div class="tl-end">◆ 476 – Ende Westroms</div></div>`;
}
function renderStats() {
  const count = (arr, key) => { const m = new Map(); arr.forEach(x => { const k = key(x); if (k == null) return; [].concat(k).forEach(kk => { if (!m.has(kk)) m.set(kk, []); m.get(kk).push(x); }); }); return [...m.entries()].map(([k, v]) => ({ k, v, n: v.length })).sort((a, b) => b.n - a.n || String(a.k).localeCompare(String(b.k))); };
  const bars = (rows, o = {}) => { const max = Math.max(...rows.map(r => r.n), 1); return `<div class="sbars ${o.wide ? 'wide' : ''}">${rows.map(r => `
    <div class="sbar"><div class="sb-l">${esc(r.k)}</div>
      <div class="sb-track"><div class="sb-fill ${o.cls || ''}" style="width:${Math.max(4, 100 * r.n / max)}%;${r.c ? 'background:' + r.c : ''}"></div></div>
      <div class="sb-v">${o.fmt ? o.fmt(r.n) : r.n}</div>
      ${o.names ? `<div class="sb-names">${r.v.map(x => esc(x.name || x)).join(' · ')}</div>` : ''}</div>`).join('')}</div>`; };
  /* Namen */
  const nameTok = count(E, e => [...new Set(e.name.split(' ').filter(w => !isRomanTok(w)))]).filter(r => r.n > 1).slice(0, 10);
  const fullTok = count(E, e => [...new Set(e.full.replace(/\(.*?\)/g, '').replace(/[„“]/g, '').split(/\s+/).filter(w => w.length > 3))]).slice(0, 8);
  /* Dynastien */
  const dyns = count(E, e => e.dyn).map(r => ({ ...r, k: DYN[r.k].name, c: DYN[r.k].color }));
  const dynYears = count(E, e => e.dyn).filter(r => r.k !== 'none').map(r => {
    const a = Math.min(...r.v.map(e => e.from)), b = Math.max(...r.v.map(e => e.to));
    return { k: DYN[r.k].name, c: DYN[r.k].color, n: Math.round((b - a) / YEAR_MS) };
  }).sort((a, b) => b.n - a.n);
  /* Dauer */
  const buckets = [['< 1 Jahr', 0, 365], ['1–5 Jahre', 365, 1826], ['5–10 Jahre', 1826, 3652], ['10–20 Jahre', 3652, 7305], ['> 20 Jahre', 7305, 1e9]]
    .map(([k, lo, hi]) => { const v = E.filter(e => e.days >= lo && e.days < hi); return { k, v, n: v.length }; });
  const sorted = E.slice().sort((a, b) => b.days - a.days);
  const longest = sorted[0], minD = Math.min(...E.map(e => e.days));
  const shortest = E.filter(e => e.days === minD);
  const avgY = (E.reduce((s, e) => s + e.days, 0) / N / 365.25).toFixed(1).replace('.', ',');
  const longList = sorted.slice(0, 6).map(e => ({ k: e.name, n: e.days }));
  /* Tod */
  const deathRows = count(E, e => e.death).map(r => ({ ...r, k: DEATHS[r.k].name, cls: ['mord', 'hinr', 'kampf', 'suizid', 'gefangen'].includes(r.k) ? 'R' : r.k === 'nat' ? 'G' : '' }));
  const violent = E.filter(e => ['mord', 'hinr', 'kampf', 'suizid', 'gefangen'].includes(e.death)).length;
  const natural = E.filter(e => e.death === 'nat').length;
  const murdered = E.filter(e => e.death === 'mord').length;
  /* Herkunft */
  const regions = count(E, e => e.prov);
  /* Jahrhunderte */
  const cent = y => y < 0 ? '1. Jh. v. Chr.' : `${Math.floor((y - 1) / 100) + 1}. Jh.`;
  const centRows = count(E, e => cent(e.y0)).sort((a, b) => (a.k.includes('v.') ? -1 : parseInt(a.k)) - (b.k.includes('v.') ? -1 : parseInt(b.k)));
  /* Rekordjahr */
  const yearCounts = [...YEAR_MAP.entries()].map(([y, l]) => ({ y, n: new Set(l.map(e => e.id)).size, l })).sort((a, b) => b.n - a.n || a.y - b.y);
  const topYear = yearCounts[0];
  const kpi = (v, l, cls = '') => `<div class="stat ${cls}"><div class="v">${v}</div><div class="l">${l}</div></div>`;
  const bigDeath = (v, l, cls) => `<div class="rec-box ${cls || ''}"><div class="rv">${v}</div><div class="rl">${l}</div></div>`;
  view().innerHTML = `
    <h2 class="section-title">Statistik</h2>
    ${lexSeg('stats')}
    <div class="stats" style="margin-top:0">${kpi(N, 'Kaiser', 'gold')}${kpi(avgY, 'Ø Jahre')}${kpi(murdered, 'ermordet', 'red')}</div>

    <section class="box mt"><span class="eyebrow red">Todesarten</span><h3 class="sub-h">Wie endeten die Kaiser?</h3>
      <div class="recs">${bigDeath(violent, `<b>gewaltsam</b> gestorben<br>(ermordet, hingerichtet, gefallen, Selbstmord, Gefangenschaft)`)}${bigDeath(natural, '<b>natürlich</b> gestorben<br>(Alter, Krankheit, Seuche)')}</div>
      <h3 class="sub-h mt">Im Einzelnen</h3>${bars(deathRows, { names: true, wide: true })}
      <p class="note">„Ungeklärt“: Die Quellen widersprechen sich oder schweigen – etwa bei Gordian III., Valentinian II. oder Romulus Augustulus.</p></section>

    <section class="box mt"><span class="eyebrow">Dynastien</span><h3 class="sub-h">Kaiser je Dynastie</h3>${bars(dyns, { wide: true })}
      <h3 class="sub-h mt">Dauer der Dynastie</h3>${bars(dynYears, { wide: true, fmt: n => n + ' J.' })}
      <p class="note">Dauer = erster Regierungsantritt bis letztes Regierungsende innerhalb der Dynastie.</p></section>

    <section class="box mt"><span class="eyebrow">Regierungsdauer</span><h3 class="sub-h">Wie lange regierten sie?</h3>${bars(buckets, { names: true, fmt: n => n + '×' })}
      <div class="recs mt">
        <div class="rec-box"><div class="rv">${(longest.days / 365.25).toFixed(1).replace('.', ',')} J.</div><div class="rl">Längste Regierung<br><b>${esc(longest.name)}</b></div></div>
        <div class="rec-box"><div class="rv">~${Math.max(1, Math.round(minD / 7))} Wo.</div><div class="rl">Kürzeste Regierung<br><b>${shortest.map(e => esc(e.name)).join(' & ')}</b></div></div>
        <div class="rec-box"><div class="rv">${topYear.n}</div><div class="rl">Kaiser in einem Jahr<br><b>${YQ(topYear.y)}</b></div></div>
        <div class="rec-box"><div class="rv">${avgY} J.</div><div class="rl">Durchschnittliche<br><b>Regierungsdauer</b></div></div>
      </div>
      <h3 class="sub-h mt">Längste Regierungen</h3>${bars(longList, { cls: 'R', wide: true, fmt: n => (n / 365.25).toFixed(1).replace('.', ',') + ' J' })}
      <p class="note">Gezählt wird die selbstständige Herrschaft; Theodosius II. war zusätzlich schon sechs Jahre Mitkaiser seines Vaters.</p></section>

    <section class="box mt"><span class="eyebrow">Namen</span><h3 class="sub-h">Häufigste Kaisernamen</h3>${bars(nameTok, { names: true })}
      <h3 class="sub-h mt">Häufigste Namensbestandteile</h3>${bars(fullTok)}
      <p class="note">„Flavius“ wurde in der Spätantike fast zum Titel; im 3. Jahrhundert nannten sich viele Kaiser „Marcus Aurelius“ – nach dem Vorbild der Antonine.</p></section>

    <section class="box mt"><span class="eyebrow">Herkunft</span><h3 class="sub-h">Herkunftsregion</h3>${bars(regions, { names: true, wide: true })}
      <p class="note">„Balkan“ umfasst Illyricum, Pannonien, Moesien, Dalmatien und Thrakien – die Heimat vieler Soldatenkaiser. Bei vielen Kindern auf dem Thron und Kurzzeitkaisern ist der Geburtsort unbekannt.</p></section>

    <section class="box mt"><span class="eyebrow">Zeit</span><h3 class="sub-h">Regierungsantritte je Jahrhundert</h3>${bars(centRows, { cls: 'G', fmt: n => n + '×' })}</section>

    <section class="box mt"><span class="eyebrow">Kurioses</span><h3 class="sub-h">Gut zu wissen</h3>
      <ul class="facts">${TRIVIA.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`;
}

/* ═════════ Orden ═════════ */
const nSec = () => EPOCHS.filter(s => E.filter(e => e.ep === s.id).every(e => lvl(e.id) === 5)).length;
const BADGES = [
  { name: 'Legionär', desc: 'Antworten insgesamt', tiers: [100, 500, 2000], val: () => S.total, glyph: 'Σ' },
  { name: 'Tribun', desc: 'Kaiser mindestens auf Level 3', tiers: [10, 40, N], val: () => E.filter(e => lvl(e.id) >= 3).length, glyph: 'III' },
  { name: 'Triumphator', desc: 'Kaiser auf Level 5', tiers: [5, 30, N], val: () => E.filter(e => lvl(e.id) === 5).length, glyph: 'V' },
  { name: 'Chronist', desc: 'Epochen komplett auf Level 5', tiers: [1, 5, EPOCHS.length], val: nSec, glyph: '§' },
  { name: 'Quaestor', desc: 'Quizfragen beantwortet', tiers: [50, 250, 1000], val: () => S.quiz.q, glyph: '?' },
  { name: 'Corona aurea', desc: 'Perfekte Quizrunden (10/10)', tiers: [1, 5, 20], val: () => S.quiz.perfect, glyph: 'X' },
  { name: 'Annalist', desc: 'Richtig geordnete Runden', tiers: [5, 25, 100], val: () => S.order.perfect, glyph: 'I·II' },
  { name: 'Via Appia', desc: 'Beendete Marathon-Durchläufe', tiers: [1, 5, 20], val: () => S.mara.runs, glyph: 'M' },
  { name: 'Sine errore', desc: 'Fehlerfreier Durchlauf mit mindestens 10 Kaisern, ohne Tipp und Auflösen', tiers: [1, 2, 3],
    val: () => S.mara.cleanAvg == null ? 0 : S.mara.cleanAvg <= 4 ? 3 : S.mara.cleanAvg <= 8 ? 2 : 1, glyph: '0',
    prog: () => S.mara.cleanAvg == null ? 'noch keiner' : `${String(S.mara.cleanAvg).replace('.', ',')} s/Kaiser`,
    tierText: ['geschafft', 'höchstens 8 s je Kaiser', 'höchstens 4 s je Kaiser'] },
  { name: 'Catena', desc: 'Längste Kette im Marathon', tiers: [10, 30, N], val: () => S.mara.chain, glyph: '∞' },
  { name: 'Gladiator', desc: 'Abgeschlossene Einzeltrainings', tiers: [3, 15, 50], val: () => S.single, glyph: 'I' },
  { name: 'Constantia', desc: 'Tage-Serie (Bestwert)', tiers: [3, 7, 30], val: () => S.streak.best, glyph: 'D' }
];
const TIER = ['Bronze', 'Silber', 'Gold'];
const tierOf = b => { const v = b.val(); return b.tiers.filter(x => v >= x).length; };
const badgeProgress = b => { if (b.prog) return b.prog(); const v = b.val(), t = tierOf(b); return t >= 3 ? `${v} · Gold` : `${v}/${b.tiers[t]}`; };
function showBadge(i) {
  const b = BADGES[i], v = b.val(), tr = tierOf(b);
  openSheet(`<span class="eyebrow">Orden</span>
    <h3 class="section-title" style="font-size:22px">${esc(b.name)}</h3>
    <p class="section-sub">${esc(b.desc)}</p>
    <div class="tiers">${TIER.map((n, k) => `<div class="tier-row ${k < tr ? 'got' : ''}"><span class="disc ${k < tr ? 't' + (k + 1) : ''}">${esc(b.glyph)}</span>
      <span><b>${n}</b><br><span class="small" style="font-family:var(--mono)">${b.tierText ? esc(b.tierText[k]) : `${Math.min(v, b.tiers[k])}/${b.tiers[k]}`}</span></span>
      ${k < tr ? '<span class="tick">✓</span>' : ''}</div>`).join('')}</div>`);
}

/* ═════════ Routen & Start ═════════ */
const ROUTES = { home: renderHome, cards: renderCards, quiz: renderQuiz, sort: renderSort, marathon: renderMarathon, lexikon: renderLexikon, timeline: renderTimeline, stats: renderStats, errors: renderErrors, drill: renderDrill };

function intro() {
  const el = $('#intro');
  if (!el) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T0 = performance.now(), C_START = 2550, C_END = 3950, OUT = reduce ? 1200 : 4600;
  let raf, done = false, last = -1, finished = false;
  const tick = now => {
    const t = now - T0;
    if (t >= C_START && !done) {
      const k = Math.min(1, (t - C_START) / (C_END - C_START));
      const ease = 1 - Math.pow(1 - k, 3);
      const i = Math.min(N - 1, Math.round(ease * (N - 1)));
      if (i !== last) { last = i; const x = E[i]; $('#inNum').textContent = roman(x.n); $('#inName').textContent = x.name; $('#inYears').textContent = years(x); }
      if (k >= 1) { done = true; $('.in-counter').classList.add('done'); }
    }
    if (t < OUT) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  const finish = fast => {
    if (finished) return; finished = true;
    cancelAnimationFrame(raf);
    if (fast) el.style.transitionDuration = '.35s';
    el.classList.add('out');
    setTimeout(() => { el.remove(); document.body.classList.remove('intro-on'); }, fast ? 380 : 620);
  };
  const t1 = setTimeout(() => finish(false), OUT);
  el.addEventListener('click', () => { clearTimeout(t1); finish(true); });
}

function init() {
  S.set.sections = S.set.sections.filter(id => EP[id]);
  if (!S.set.sections.length) S.set.sections = EPOCHS.map(s => s.id);
  S.set.topics = S.set.topics.filter(k => TOPICS[k]);
  if (!S.set.topics.length) S.set.topics = ['n2n'];
  $('#tabbar').innerHTML = TABS.map(([r, l, ic]) => `<button data-route="${r}" class="tab"><span class="ti">${ic}</span><span>${l}</span></button>`).join('');
  const topbar = $('.topbar');
  const setHead = () => document.documentElement.style.setProperty('--head-h', topbar.offsetHeight + 'px');
  setHead(); window.addEventListener('resize', setHead); window.addEventListener('load', setHead);
  window.addEventListener('orientationchange', () => setTimeout(setHead, 300));
  if (window.ResizeObserver) new ResizeObserver(setHead).observe(topbar);
  setTimeout(setHead, 600);
  window.addEventListener('hashchange', () => { const r = location.hash.slice(1); if (ROUTES[r] && r !== curRoute) go(r); });
  const start = location.hash.slice(1);
  go(ROUTES[start] && start !== 'drill' ? start : 'home');
  intro();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
document.addEventListener('DOMContentLoaded', init);
