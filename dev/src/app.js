import { Chess } from 'chess.js';
import { OPENINGS, BRANCHES } from './lines.js';
import { parsePgn, parseMarks } from './parse.js';

// ---------- Daten vorbereiten ----------
const PATHC = new Map();
for (const op of OPENINGS) {
  op.lines.forEach((l, i) => {
    const c = new Chess(); const path = [];
    l.moves = parsePgn(l.pgn).map(m => {
      const mv = c.move(m.san); path.push(mv.san);
      const k = path.join(' ');
      if (m.comment && !PATHC.has(k)) PATHC.set(k, { comment: m.comment, marks: parseMarks(m.marks) });
      return { san: mv.san, ann: m.ann, comment: m.comment || '', marks: m.comment ? parseMarks(m.marks) : null, key: k };
    });
    l.idx = i;
  });
}
for (const op of OPENINGS) for (const l of op.lines) for (const m of l.moves) {
  if (!m.comment && PATHC.has(m.key)) { const pc = PATHC.get(m.key); m.comment = pc.comment; m.marks = pc.marks; }
  if (!m.marks) m.marks = [];
}
const COLORS = { g: '#15803d', r: '#dc2626', b: '#2563eb', y: '#d97706' };

const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟︎' };
const DE = { K: 'K', Q: 'D', R: 'T', B: 'L', N: 'S' };
const de = san => san.replace(/[KQRBN]/g, ch => DE[ch]).replace(/=([QRBN])/, (m, p) => '=' + DE[p]);
const $ = s => document.querySelector(s);

// ---------- Fortschritt ----------
const KEY = 'eroeffnungstrainer-v1';
let PROG = {};
try { PROG = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { PROG = {}; }
const saveProg = () => { try { localStorage.setItem(KEY, JSON.stringify(PROG)); } catch (e) {} scheduleSync(); };

// ---------- Cloud-Sync (privat, nur für dich) ----------
// Zwei Wege: auf claude.ai über den Artefakt-Speicher, als eigene App über ein geheimes GitHub-Gist.
let backend = null, syncTimer = null, writing = false, pendingWrite = false, lastRemoteJson = '';
function setSync(state, text) { const el = document.getElementById('sync'); if (el) { el.textContent = text.split(' ')[0]; el.title = text; el.className = 'sync ' + state; } const f = document.getElementById('syncFull'); if (f) f.textContent = text; }
function mergeProg(a, b) { // pro Linie: neuester Eintrag gewinnt
  const out = { ...a };
  for (const k in b) { const x = out[k], y = b[k]; if (!x || (y.t || 0) > (x.t || 0) || ((y.t || 0) === (x.t || 0) && (y.ok + y.fail) > (x.ok + x.fail))) out[k] = { ...y }; }
  return out;
}
function applyRemote(remote) {
  lastRemoteJson = JSON.stringify(remote || {});
  const merged = mergeProg(PROG, remote || {});
  if (JSON.stringify(merged) !== JSON.stringify(PROG)) {
    PROG = merged; try { localStorage.setItem(KEY, JSON.stringify(PROG)); } catch (e) {}
    if (typeof renderAll === 'function' && S) { renderLineSelect(); renderAll(); }
  }
  if (JSON.stringify(PROG) !== lastRemoteJson) scheduleSync();
}
function scheduleSync() { if (!backend) return; clearTimeout(syncTimer); syncTimer = setTimeout(pushRemote, 800); }
async function pushRemote() {
  if (!backend) return;
  const json = JSON.stringify(PROG);
  if (json === lastRemoteJson) return;
  if (!navigator.onLine) { setSync('off', '📴 Offline – wird später synchronisiert'); return; }
  if (writing) { pendingWrite = true; return; }
  writing = true; setSync('busy', '☁️ Speichere…');
  try { await backend.push(PROG); lastRemoteJson = json; setSync('ok', '☁️ Synchronisiert'); }
  catch (e) { setSync('off', '⚠️ Sync fehlgeschlagen – lokal gespeichert'); }
  writing = false;
  if (pendingWrite) { pendingWrite = false; pushRemote(); }
}
async function initClaudeSync() {
  const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
  const uid = user ? await user.id() : null;
  if (!db || !uid) return false;
  const ref = db.doc('data/users/' + uid + '/progress');
  backend = { push: prog => ref.set({ prog, updated: Date.now() }) };
  const timeout = setTimeout(() => setSync('off', '⚠️ Cloud nicht erreichbar – lokal gespeichert'), 10000);
  ref.onSnapshot(snap => {
    if (!snap.metadata.fromCache) { clearTimeout(timeout); setSync('ok', '☁️ Synchronisiert'); }
    if (snap.metadata.hasPendingWrites) return;
    applyRemote((snap.exists && snap.data() && snap.data().prog) || {});
  }, () => { clearTimeout(timeout); backend = null; setSync('off', '⚠️ Nur lokal gespeichert'); });
  return true;
}
// --- GitHub-Gist ---
const GKEY = 'eroeffnungstrainer-gist';
const GDESC = 'Eröffnungstrainer – Fortschritt (automatisch, nicht löschen)';
const GFILE = 'eroeffnungstrainer-progress.json';
function gistCfg() { try { return JSON.parse(localStorage.getItem(GKEY) || 'null'); } catch (e) { return null; } }
function saveGistCfg(c) { try { c ? localStorage.setItem(GKEY, JSON.stringify(c)) : localStorage.removeItem(GKEY); } catch (e) {} }
async function gh(token, path, opts = {}) {
  const r = await fetch('https://api.github.com' + path, { ...opts, cache: 'no-store', headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', ...(opts.headers || {}) } });
  if (!r.ok) { const e = new Error('GitHub ' + r.status); e.status = r.status; throw e; }
  return r.status === 204 ? null : r.json();
}
async function findOrCreateGist(token) {
  for (let page = 1; page <= 5; page++) {
    const list = await gh(token, '/gists?per_page=100&page=' + page);
    const g = list.find(x => x.files && x.files[GFILE]);
    if (g) return g.id;
    if (list.length < 100) break;
  }
  const g = await gh(token, '/gists', { method: 'POST', body: JSON.stringify({ description: GDESC, public: false, files: { [GFILE]: { content: JSON.stringify({ prog: PROG }) } } }) });
  return g.id;
}
async function pullGist() {
  const c = gistCfg(); if (!c || !navigator.onLine) return;
  try {
    const g = await gh(c.token, '/gists/' + c.id);
    const f = g.files[GFILE];
    let content = f.content;
    if (f.truncated && f.raw_url) content = await (await fetch(f.raw_url, { cache: 'no-store' })).text();
    applyRemote((JSON.parse(content || '{}').prog) || {});
    setSync('ok', '☁️ Synchronisiert mit GitHub');
  } catch (e) {
    setSync('off', e.status === 401 ? '⚠️ Token ungültig – bitte neu verbinden' : '⚠️ GitHub nicht erreichbar – lokal gespeichert');
  }
}
function initGistSync() {
  const c = gistCfg();
  renderGistUi();
  if (!c) { setSync('off', '💾 Nur auf diesem Gerät gespeichert'); return; }
  backend = { push: prog => gh(c.token, '/gists/' + c.id, { method: 'PATCH', body: JSON.stringify({ files: { [GFILE]: { content: JSON.stringify({ prog, updated: Date.now() }) } } }) }) };
  if (!navigator.onLine) setSync('off', '📴 Offline – wird später synchronisiert'); else setSync('busy', '☁️ Verbinde mit GitHub…');
  pullGist();
}
async function connectGist(token) {
  token = token.trim(); if (!token) return;
  setSync('busy', '☁️ Verbinde mit GitHub…');
  try {
    const id = await findOrCreateGist(token);
    saveGistCfg({ token, id });
    initGistSync();
  } catch (e) {
    setSync('off', e.status === 401 ? '⚠️ Token ungültig' : e.status === 403 || e.status === 404 ? '⚠️ Token hat keine Gist-Berechtigung' : '⚠️ Verbindung fehlgeschlagen');
  }
}
function renderGistUi() {
  const box = document.getElementById('gistBox'); if (!box) return;
  box.hidden = false;
  const c = gistCfg();
  document.getElementById('gistOn').hidden = !c;
  document.getElementById('gistOff').hidden = !!c;
}
window.addEventListener('online', () => { if (gistCfg()) pullGist().then(pushRemote); else pushRemote(); });
window.addEventListener('offline', () => { if (backend) setSync('off', '📴 Offline – wird später synchronisiert'); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && gistCfg() && backend) pullGist(); });
async function initSync() {
  if (window.claude && window.claude.use) {
    setSync('busy', '☁️ Verbinde…');
    try { if (await initClaudeSync()) return; } catch (e) {}
    setSync('off', '💾 Nur lokal gespeichert'); return;
  }
  initGistSync();
}

const prog = (op, i) => (PROG[op.id + ':' + i] ||= { ok: 0, fail: 0, streak: 0 });

// ---------- Zustand ----------
const S = {
  op: OPENINGS[0], mode: 'train', lineChoice: 'auto',
  game: new Chess(), target: 0, ply: 0, phase: 'book',
  mistakes: 0, wrongHere: 0, marks: [], user: [], showMarks: true, hint: 0, selected: null, last: null,
  flash: null, busy: false, exploreLine: 0, explorePly: 0, msg: '', msgType: '', comment: ''
};
let timers = [];
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

// ---------- Brett ----------
const boardEl = $('#board'), arrowEl = $('#arrows');
const sqEls = [];
for (let i = 0; i < 64; i++) { const d = document.createElement('div'); d.className = 'sq'; boardEl.appendChild(d); sqEls.push(d); }
const orient = () => (S.op.side);
function sqAt(i) { // Anzeigeindex -> Feldname
  const r = Math.floor(i / 8), c = i % 8;
  const w = orient() === 'w';
  const file = w ? c : 7 - c, rank = w ? 8 - r : r + 1;
  return 'abcdefgh'[file] + rank;
}
function idxOf(sq) {
  const file = sq.charCodeAt(0) - 97, rank = +sq[1];
  const w = orient() === 'w';
  const c = w ? file : 7 - file, r = w ? 8 - rank : rank - 1;
  return r * 8 + c;
}
function centerOf(sq) { const i = idxOf(sq); return [i % 8 + 0.5, Math.floor(i / 8) + 0.5]; }

function renderBoard() {
  const g = S.game;
  const legalTargets = S.selected ? g.moves({ square: S.selected, verbose: true }).map(m => m.to) : [];
  const kingInCheck = g.inCheck() ? findKing(g, g.turn()) : null;
  for (let i = 0; i < 64; i++) {
    const sq = sqAt(i), el = sqEls[i];
    const file = sq.charCodeAt(0) - 97, rank = +sq[1];
    const light = (file + rank) % 2 === 1;
    let cls = 'sq ' + (light ? 'light' : 'dark');
    if (S.last && (S.last.from === sq || S.last.to === sq)) cls += ' last';
    if (S.selected === sq) cls += ' sel';
    if (legalTargets.includes(sq)) cls += g.get(sq) ? ' cap' : ' dot';
    if (S.flash && S.flash.sq.includes(sq)) cls += ' ' + S.flash.type;
    if (S.hintSq === sq) cls += ' hint';
    if (kingInCheck === sq) cls += ' check';
    el.className = cls;
    const p = g.get(sq);
    let html = p ? `<span class="pc ${p.color}">${GLYPH[p.type]}</span>` : '';
    const w = orient() === 'w';
    const r = Math.floor(i / 8), c = i % 8;
    if (c === 0) html += `<span class="co rk">${rank}</span>`;
    if (r === 7) html += `<span class="co fl">${'abcdefgh'[file]}</span>`;
    el.innerHTML = html;
  }
  // Pfeile & Markierungen
  const all = [];
  if (S.showMarks) for (const m of S.marks || []) all.push(m);
  for (const m of S.user) all.push(m);
  if (S.arrow) all.push({ from: S.arrow.from, to: S.arrow.to, color: 'g', hint: true });
  let svg = '<defs>' + Object.entries(COLORS).map(([k, c]) => `<marker id="ah-${k}" markerWidth="3" markerHeight="3" refX="1.5" refY="1.5" orient="auto"><path d="M0,0 L3,1.5 L0,3 z" fill="${c}"/></marker>`).join('') + '</defs>';
  for (const m of all) {
    const col = COLORS[m.color] || COLORS.g;
    const [x1, y1] = centerOf(m.from);
    if (!m.to) { svg += `<circle cx="${x1}" cy="${y1}" r="0.44" fill="none" stroke="${col}" stroke-width="0.08" opacity="0.85"/>`; continue; }
    const [x2, y2] = centerOf(m.to);
    const adx = Math.abs(x2 - x1), ady = Math.abs(y2 - y1);
    const knight = (adx === 1 && ady === 2) || (adx === 2 && ady === 1);
    // Springerzüge als L: erst die lange Seite, dann die kurze
    const pts = knight ? [[x1, y1], adx === 2 ? [x2, y1] : [x1, y2], [x2, y2]] : [[x1, y1], [x2, y2]];
    const seg = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
    const [sx, sy] = seg(pts[0], pts[1]);
    pts[0] = [pts[0][0] + sx * 0.2, pts[0][1] + sy * 0.2];
    const n = pts.length, [ex, ey] = seg(pts[n - 2], pts[n - 1]);
    pts[n - 1] = [pts[n - 1][0] - ex * 0.38, pts[n - 1][1] - ey * 0.38];
    svg += `<polyline points="${pts.map(q => q.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="0.16" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ah-${m.color || 'g'})" opacity="0.8"/>`;
  }
  arrowEl.innerHTML = svg;
}
function findKing(g, color) {
  for (const row of g.board()) for (const p of row) if (p && p.type === 'k' && p.color === color) return p.square;
  return null;
}

// ---------- Eingabe (Tippen + Ziehen) ----------
let drag = null;
function squareFromPoint(x, y) {
  const r = boardEl.getBoundingClientRect();
  const c = Math.floor((x - r.left) / (r.width / 8)), rr = Math.floor((y - r.top) / (r.height / 8));
  if (c < 0 || c > 7 || rr < 0 || rr > 7) return null;
  return sqAt(rr * 8 + c);
}
function canMove() {
  if (S.busy || S.mode !== 'train') return false;
  if (S.phase === 'book' || S.phase === 'free') return S.game.turn() === S.op.side && !S.game.isGameOver();
  return false;
}
let rdrag = null;
boardEl.addEventListener('contextmenu', e => e.preventDefault());
boardEl.addEventListener('pointerdown', e => {
  if (e.button === 2) {
    const sq = squareFromPoint(e.clientX, e.clientY); if (!sq) return;
    rdrag = { from: sq, color: e.shiftKey ? 'r' : e.altKey ? 'b' : e.ctrlKey || e.metaKey ? 'y' : 'g' };
    boardEl.setPointerCapture(e.pointerId); e.preventDefault(); return;
  }
  if (e.button === 0 && S.user.length) { S.user = []; renderBoard(); }
  if (!canMove()) return;
  const sq = squareFromPoint(e.clientX, e.clientY); if (!sq) return;
  const p = S.game.get(sq);
  if (S.selected && S.selected !== sq) {
    const legal = S.game.moves({ square: S.selected, verbose: true }).find(m => m.to === sq);
    if (legal) { tryMove(S.selected, sq); return; }
  }
  if (p && p.color === S.op.side) {
    S.selected = sq; renderBoard();
    const ghost = document.createElement('div');
    ghost.className = 'ghost pc ' + p.color; ghost.textContent = GLYPH[p.type];
    const size = boardEl.getBoundingClientRect().width / 8;
    ghost.style.fontSize = (size * 0.82) + 'px';
    document.body.appendChild(ghost);
    drag = { from: sq, ghost, moved: false, x0: e.clientX, y0: e.clientY, size };
    boardEl.setPointerCapture(e.pointerId);
    e.preventDefault();
  } else { S.selected = null; renderBoard(); }
});
boardEl.addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) {
    drag.moved = true; sqEls[idxOf(drag.from)].querySelector('.pc')?.classList.add('lifted');
  }
  if (drag.moved) { drag.ghost.style.left = (e.clientX - drag.size / 2) + 'px'; drag.ghost.style.top = (e.clientY - drag.size * 0.6) + 'px'; drag.ghost.style.display = 'block'; }
});
const endDrag = e => {
  if (rdrag && e.button === 2) {
    const to = squareFromPoint(e.clientX, e.clientY); const r = rdrag; rdrag = null;
    if (!to) return;
    const key = m => m.from + (m.to || '');
    const nm = { from: r.from, to: to === r.from ? null : to, color: r.color };
    const i = S.user.findIndex(m => key(m) === key(nm));
    if (i >= 0) S.user.splice(i, 1); else S.user.push(nm);
    renderBoard(); return;
  }
  if (!drag) return;
  const d = drag; drag = null; d.ghost.remove();
  if (d.moved) {
    const to = squareFromPoint(e.clientX, e.clientY);
    if (to && to !== d.from) { tryMove(d.from, to); return; }
    renderBoard();
  }
};
boardEl.addEventListener('pointerup', endDrag);
boardEl.addEventListener('pointercancel', () => { if (drag) { drag.ghost.remove(); drag = null; renderBoard(); } });

function tryMove(from, to) {
  const legal = S.game.moves({ square: from, verbose: true }).find(m => m.to === to);
  S.selected = null;
  if (!legal) { renderBoard(); return; }
  const mv = { from, to, promotion: legal.promotion ? 'q' : undefined };
  if (S.phase === 'free') return freeLearnerMove(mv);
  learnerMove(mv);
}

// ---------- Training ----------
const line = () => S.op.lines[S.target];
// ---------- Aktive Linien (Haken in der Fortschrittsliste) ----------
let BAG = [], BAG_TOTAL = 0;
function getOff() {
  try { const a = JSON.parse(localStorage.getItem(KEY + ':off:' + S.op.id) || '[]'); return new Set(a); } catch (e) { return new Set(); }
}
function setOff(set) { try { localStorage.setItem(KEY + ':off:' + S.op.id, JSON.stringify([...set])); } catch (e) {} BAG = []; }
const activeLines = () => { const off = getOff(); return S.op.lines.filter(l => !off.has(l.idx)); };
const isActive = i => !getOff().has(i);
function randomLine() { // zufällige aktive Linie, möglichst nicht dieselbe wie eben
  const ls = activeLines().map(l => l.idx); if (!ls.length) return 0;
  if (ls.length < 2) return ls[0];
  let i; do { i = ls[Math.floor(Math.random() * ls.length)]; } while (i === S.target);
  return i;
}
function pickBag() { // Zufall: jede aktive Linie einmal in zufälliger Reihenfolge, dann neu mischen
  const act = activeLines().map(l => l.idx);
  BAG = BAG.filter(i => act.includes(i));
  if (!BAG.length) {
    BAG = act.slice();
    for (let i = BAG.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [BAG[i], BAG[j]] = [BAG[j], BAG[i]]; }
    if (BAG.length > 1 && BAG[BAG.length - 1] === S.target) [BAG[0], BAG[BAG.length - 1]] = [BAG[BAG.length - 1], BAG[0]];
    BAG_TOTAL = BAG.length;
  }
  return BAG.pop();
}
function pickLine() {
  if (S.lineChoice === 'random') return pickBag();
  if (S.lineChoice !== 'auto') return +S.lineChoice;
  const ls = activeLines();
  const score = l => { const p = prog(S.op, l.idx); return Math.min(p.streak, 3) * 10 + (p.ok + p.fail === 0 ? -5 : 0) - Math.min(p.fail, 3); };
  const min = Math.min(...ls.map(score));
  const pool = ls.filter(l => score(l) <= min + 2);
  return pool[Math.floor(Math.random() * pool.length)].idx;
}
function startTraining() {
  clearTimers();
  S.mode = 'train'; S.game = new Chess(); S.ply = 0; S.phase = 'book'; S.busy = false;
  S.mistakes = 0; S.wrongHere = 0; S.hint = 0; S.selected = null; S.last = null; S.arrow = null; S.hintSq = null; S.flash = null;
  S.marks = []; S.user = [];
  S.comment = S.op.intro;
  if ((S.lineChoice === 'auto' || S.lineChoice === 'random') && !activeLines().length) {
    S.target = 0; setMsg('Keine Linie aktiv – unter „Linien“ Haken setzen.', 'warn'); renderAll(); return;
  }
  S.target = pickLine();
  setMsg(S.game.turn() === S.op.side ? 'Du beginnst.' : 'Der Bot beginnt…', 'info');
  renderAll();
  later(stepBot, 500);
}
function prefixMatches(l, ply) {
  const h = S.game.history();
  for (let i = 0; i < ply; i++) if (!l.moves[i] || l.moves[i].san !== h[i]) return false;
  return true;
}
function stepBot() {
  if (S.phase !== 'book') return;
  if (S.ply >= line().moves.length) return finishLine();
  if (S.game.turn() === S.op.side) { renderAll(); return; }
  S.busy = true; renderAll();
  later(() => {
    const m = line().moves[S.ply];
    const mv = S.game.move(m.san);
    S.last = mv; S.ply++; S.busy = false; S.arrow = null; S.hintSq = null;
    S.comment = m.comment ? `<b>${moveLabel(S.ply - 1, m.san)}</b> – ${m.comment}` : `Bot spielt <b>${moveLabel(S.ply - 1, m.san)}</b>.`;
    S.marks = m.marks; S.user = [];
    if (S.ply >= line().moves.length) return finishLine();
    setMsg('Du bist dran.', 'info');
    renderAll();
  }, 450);
}
function moveLabel(ply, san) { const n = Math.floor(ply / 2) + 1; return (ply % 2 === 0 ? n + '.' : n + '…') + de(san); }

function learnerMove(mv) {
  const res = S.game.move(mv);
  const exp = line().moves[S.ply];
  if (res.san === exp.san) return acceptMove(res, exp);
  // anderer Repertoire-Zug?
  const ply = S.ply;
  const alt = S.op.lines.find(l => l.moves[ply] && l.moves[ply].san === res.san && prefixMatches(l, ply));
  if (alt && (S.lineChoice !== 'auto' || !isActive(alt.idx))) {
    // Linie ist vorgegeben: anderer Repertoire-Zug zählt nicht als Fehler, aber gefragt ist die gewählte Linie
    S.game.undo();
    S.flash = { sq: [res.from, res.to], type: 'other' };
    setMsg(`↺ ${de(res.san)} gehört zu einer anderen Linie – hier ist die oben gezeigte gefragt.`, 'warn');
    renderAll();
    later(() => { S.flash = null; renderBoard(); }, 600);
    return;
  }
  if (alt) {
    S.target = alt.idx;
    acceptMove(res, alt.moves[ply], `Auch Repertoire – Linie gewechselt.`);
    return;
  }
  // falsch
  S.game.undo();
  S.mistakes++; S.wrongHere++;
  S.flash = { sq: [res.from, res.to], type: 'wrong' }; S.last = S.last;
  setMsg(`✗ ${de(res.san)} – nochmal.`, 'bad');
  if (S.wrongHere >= 3) showHint(2);
  else if (S.wrongHere === 2) showHint(1);
  renderAll();
  later(() => { S.flash = null; renderBoard(); }, 600);
}
function acceptMove(res, m, extra) {
  S.last = res; S.ply++; S.wrongHere = 0; S.hint = 0; S.arrow = null; S.hintSq = null;
  S.flash = { sq: [res.to], type: 'good' };
  setMsg(extra ? '✓ ' + extra : '✓ Richtig', 'good');
  S.comment = m.comment ? `<b>${moveLabel(S.ply - 1, m.san)}</b> – ${m.comment}` : `<b>${moveLabel(S.ply - 1, m.san)}</b> ✓`;
  S.marks = m.marks; S.user = [];
  renderAll();
  later(() => { S.flash = null; renderBoard(); }, 500);
  if (S.ply >= line().moves.length) { later(finishLine, 500); return; }
  later(stepBot, 250);
}
function showHint(level) {
  if (S.phase !== 'book' || S.game.turn() !== S.op.side) return;
  const exp = line().moves[S.ply];
  const tmp = new Chess(S.game.fen());
  const mv = tmp.move(exp.san);
  S.hint = Math.max(S.hint, level);
  if (S.hint >= 2) { S.arrow = { from: mv.from, to: mv.to, color: '#2e8b57' }; S.hintSq = null; setMsg(`Tipp: ${de(exp.san)}`, 'warn'); }
  else { S.hintSq = mv.from; setMsg('Tipp: Diese Figur zieht.', 'warn'); }
  renderAll();
}
function finishLine() {
  S.phase = 'done'; S.busy = false;
  const p = prog(S.op, S.target);
  if (S.mistakes === 0) { p.ok++; p.streak++; } else { p.fail++; p.streak = 0; }
  p.t = Date.now();
  saveProg();
  setMsg(S.mistakes === 0 ? `🎉 Fehlerfrei! ${'★'.repeat(Math.min(p.streak, 3))}` : `Geschafft – ${S.mistakes} Fehler.`, S.mistakes ? 'warn' : 'good');
  renderAll();
}

// ---------- Freies Spiel gegen den Bot ----------
function startFree() {
  clearTimers(); S.phase = 'free'; S.arrow = null; S.hintSq = null; S.marks = [];
  setMsg('Freies Spiel gegen den Bot.', 'info');
  renderAll();
  if (S.game.turn() !== S.op.side) later(engineReply, 300);
}
function freeLearnerMove(mv) {
  const res = S.game.move(mv); S.last = res; S.user = []; renderAll();
  if (checkEnd()) return;
  later(engineReply, 150);
}
function engineReply() {
  S.busy = true; setMsg('Bot denkt nach…', 'info'); renderAll();
  later(() => {
    const mv = search(S.game, +($('#strength').value));
    if (mv) { S.last = S.game.move(mv); }
    S.busy = false;
    if (!checkEnd()) setMsg('Du bist dran.', 'info');
    renderAll();
  }, 60);
}
function checkEnd() {
  const g = S.game;
  if (!g.isGameOver()) return false;
  if (g.isCheckmate()) setMsg(g.turn() === S.op.side ? 'Schachmatt – der Bot gewinnt.' : 'Schachmatt – du gewinnst! 🎉', g.turn() === S.op.side ? 'bad' : 'good');
  else setMsg('Remis.', 'info');
  renderAll(); return true;
}
function undoFree() {
  if (S.phase !== 'free' || S.busy) return;
  S.game.undo(); if (S.game.turn() !== S.op.side) S.game.undo();
  const h = S.game.history({ verbose: true }); S.last = h[h.length - 1] || null;
  setMsg('Zug zurückgenommen.', 'info'); renderAll();
}

// ---------- Mini-Engine ----------
const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const PST = {
  p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
  n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
  b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
  r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
  q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
  k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
};
function evaluate(g) {
  let s = 0; const b = g.board();
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = b[r][c]; if (!p) continue;
    const idx = p.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
    const v = VAL[p.type] + PST[p.type][idx];
    s += p.color === 'w' ? v : -v;
  }
  return g.turn() === 'w' ? s : -s;
}
function order(moves) {
  return moves.sort((a, b) => score(b) - score(a));
  function score(m) { let s = 0; if (m.captured) s += 10 * VAL[m.captured] - VAL[m.piece]; if (m.promotion) s += 800; if (m.san.includes('+')) s += 50; return s; }
}
let nodes = 0, deadline = 0;
function quiesce(g, alpha, beta, d) {
  const stand = evaluate(g);
  if (stand >= beta) return beta;
  if (alpha < stand) alpha = stand;
  if (d > 3) return alpha;
  const caps = order(g.moves({ verbose: true }).filter(m => m.captured));
  for (const m of caps) {
    g.move(m); const v = -quiesce(g, -beta, -alpha, d + 1); g.undo();
    if (v >= beta) return beta; if (v > alpha) alpha = v;
  }
  return alpha;
}
function negamax(g, depth, alpha, beta) {
  nodes++;
  if (g.isCheckmate()) return -99999 + (10 - depth);
  if (g.isDraw()) return 0;
  if (depth === 0) return quiesce(g, alpha, beta, 0);
  const ms = order(g.moves({ verbose: true }));
  for (const m of ms) {
    g.move(m); const v = -negamax(g, depth - 1, -beta, -alpha); g.undo();
    if (v >= beta) return beta; if (v > alpha) alpha = v;
    if (Date.now() > deadline) break;
  }
  return alpha;
}
function search(game, depth) {
  const g = new Chess(game.fen());
  let ms = order(g.moves({ verbose: true }));
  if (!ms.length) return null;
  deadline = Date.now() + 1800;
  let best = ms[0];
  for (let d = 1; d <= depth; d++) {
    let iterBest = null, bestV = -Infinity, complete = true;
    for (const m of ms) {
      g.move(m); const v = -negamax(g, d - 1, -Infinity, -bestV) + Math.random() * 6; g.undo();
      if (v > bestV) { bestV = v; iterBest = m; }
      if (Date.now() > deadline) { complete = false; break; }
    }
    if (complete || (iterBest && iterBest === ms[0])) best = iterBest || best;
    if (!complete) break;
    ms = [best, ...ms.filter(m => m !== best)];
  }
  return { from: best.from, to: best.to, promotion: best.promotion };
}

// ---------- Erkunden ----------
function startExplore() {
  clearTimers(); S.busy = false; S.mode = 'explore'; S.selected = null; S.arrow = null; S.hintSq = null; S.flash = null;
  S.exploreLine = S.lineChoice === 'auto' ? 0 : S.lineChoice === 'random' ? randomLine() : +S.lineChoice; S.explorePly = 0;
  setExplore();
}
function setExplore() {
  const l = S.op.lines[S.exploreLine];
  S.game = new Chess(); S.last = null;
  for (let i = 0; i < S.explorePly; i++) S.last = S.game.move(l.moves[i].san);
  S.user = [];
  if (S.explorePly === 0) { S.comment = S.op.intro; S.marks = []; }
  else { const m = l.moves[S.explorePly - 1]; S.marks = m.marks; S.comment = `<b>${moveLabel(S.explorePly - 1, m.san)}</b>${m.comment ? ' – ' + m.comment : ''}`; }
  setMsg(`Zug ${S.explorePly}/${l.moves.length}`, 'info');
  renderAll();
}
function exploreStep(d) {
  const l = S.op.lines[S.exploreLine];
  S.explorePly = Math.max(0, Math.min(l.moves.length, d === 'start' ? 0 : d === 'end' ? l.moves.length : S.explorePly + d));
  setExplore();
}

// ---------- Abzweigungen ----------
function branchAt(l, ply) { // Abzweigung, die mit dem Zug Nummer ply (1-basiert) entschieden wurde
  if (!l || ply < 1 || ply > l.moves.length) return null;
  const prefix = l.moves.slice(0, ply - 1).map(m => m.san).join(' ');
  const B = (BRANCHES[S.op.id] || {})[prefix];
  return B ? { B, ply, played: l.moves[ply - 1].san } : null;
}
function branchHtml(br, clickable) {
  if (!br) return '';
  const n = Object.keys(br.B.opts).length;
  const items = Object.entries(br.B.opts).map(([san, txt]) => {
    const me = san === br.played;
    const tag = me ? '<span class="tag">✓ diese Linie</span>' : clickable ? '<span class="tag go">ansehen ›</span>' : '';
    return `<li class="${me ? 'me' : ''}${!me && clickable ? ' click' : ''}" data-san="${san}"><b>${moveLabel(br.ply - 1, san)}</b> ${tag}<br>${txt}</li>`;
  }).join('');
  return `<div class="blbl">🔀 Abzweigung – ${n} Möglichkeiten</div><p>${br.B.text}</p><ul>${items}</ul>`;
}
function renderBranch() {
  const el = $('#branch'); let html = '';
  if (S.mode === 'explore') html = branchHtml(branchAt(S.op.lines[S.exploreLine], S.explorePly), true);
  else if (S.phase === 'book' || S.phase === 'done') {
    // im Training bleibt die zuletzt erreichte Abzweigung stehen, damit man sie in Ruhe lesen kann
    for (let p = S.ply; p >= 1; p--) { const br = branchAt(line(), p); if (br) { html = branchHtml(br, false); break; } }
  }
  el.innerHTML = html; el.hidden = !html;
  $('#branchBadge').hidden = !html;
}
// Erklärung: beim Lernen offen, beim Trainieren zu – dein Auf/Zu wird pro Modus gemerkt
let explMode = null;
function syncExplFold() {
  if (explMode === S.mode) return; explMode = S.mode;
  let open = S.mode === 'explore';
  try { const v = localStorage.getItem(KEY + ':expl:' + S.mode); if (v !== null) open = v === '1'; } catch (e) {}
  $('#detExpl').open = open;
}
$('#detExpl').addEventListener('toggle', () => { if (explMode === S.mode) try { localStorage.setItem(KEY + ':expl:' + S.mode, $('#detExpl').open ? '1' : '0'); } catch (e) {} });
$('#branch').addEventListener('click', e => {
  const li = e.target.closest('li.click'); if (!li || S.mode !== 'explore') return;
  const cur = S.op.lines[S.exploreLine];
  const prefix = cur.moves.slice(0, S.explorePly - 1).map(m => m.san);
  const l = S.op.lines.find(x => x.moves[S.explorePly - 1] && x.moves[S.explorePly - 1].san === li.dataset.san && prefix.every((san, i) => x.moves[i].san === san));
  if (!l) return;
  S.exploreLine = l.idx; S.lineChoice = String(l.idx); renderLineSelect(); setExplore();
});

// ---------- UI ----------
function setMsg(t, type) { S.msg = t; S.msgType = type; }
// ---------- Anzeige der gesuchten Linie ----------
function keyMoves(l) { // Züge, an denen DU dich für diese Linie entscheidest
  const out = [];
  l.moves.forEach((m, i) => {
    const learnerTurn = (i % 2 === 0) === (S.op.side === 'w');
    const prefix = l.moves.slice(0, i).map(x => x.san).join(' ');
    if (learnerTurn && (BRANCHES[S.op.id] || {})[prefix]) out.push(moveLabel(i, m.san));
  });
  return out;
}
let lastBannerKey = '';
function renderBanner() {
  const el = $('#lineBanner');
  const l = S.mode === 'explore' ? S.op.lines[S.exploreLine] : line();
  if (!l || (S.mode === 'train' && (S.lineChoice === 'auto' || S.lineChoice === 'random') && !activeLines().length)) { el.hidden = true; return; }
  el.hidden = false;
  const modeTxt = S.mode === 'explore' ? 'Lernen' : S.lineChoice === 'random' ? `Zufall · ${BAG_TOTAL - BAG.length}/${BAG_TOTAL}` : S.lineChoice === 'auto' ? 'Automatisch' : 'Gewählte Linie';
  const keys = keyMoves(l);
  el.innerHTML = `<div class="bmode">${modeTxt}</div><div class="bname">${l.name}</div>` +
    (keys.length ? `<div class="bkey">Schlüsselzug: <b>${keys.join(', ')}</b></div>` : '');
  const k = S.op.id + ':' + l.idx + ':' + S.mode;
  if (k !== lastBannerKey) { lastBannerKey = k; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
}
function renderAll() {
  renderBanner();
  syncExplFold();
  renderBoard();
  const m = $('#msg'); m.textContent = S.msg; m.className = 'msg ' + S.msgType;
  $('#comment').innerHTML = S.comment || '';
  renderBranch();
  $('#lineName').textContent = (S.mode === 'explore' ? S.op.lines[S.exploreLine] : line()).name;
  // Zugliste
  const h = S.game.history();
  let html = '';
  const curLine = S.mode === 'explore' ? S.op.lines[S.exploreLine] : line();
  h.forEach((san, i) => {
    if (i % 2 === 0) html += `<span class="num">${i / 2 + 1}.</span>`;
    const ann = (curLine.moves[i] && curLine.moves[i].san === san) ? curLine.moves[i].ann : '';
    html += `<span class="mv ${i === h.length - 1 ? 'cur' : ''}">${de(san)}${ann}</span>`;
  });
  $('#moves').innerHTML = html || '<span class="muted">Noch keine Züge</span>';
  $('#moves').scrollLeft = 1e6;
  // Buttons
  const train = S.mode === 'train';
  $('#trainCtl').hidden = !train; $('#exploreCtl').hidden = train;
  $('#btnHint').hidden = !(train && S.phase === 'book');
  $('#btnNext').hidden = !(train && S.phase !== 'book');
  $('#btnFree').hidden = !(train && S.phase === 'done');
  $('#btnUndo').hidden = !(train && S.phase === 'free');
  $('#strengthWrap').hidden = !(train && (S.phase === 'done' || S.phase === 'free'));
  $('#btnHint').disabled = S.busy || S.game.turn() !== S.op.side;
  document.querySelectorAll('.mode button').forEach(b => b.classList.toggle('on', b.dataset.mode === S.mode));
  document.querySelectorAll('.ops button').forEach(b => b.classList.toggle('on', b.dataset.op === S.op.id));
  renderProgress();
}
function stars(n) { n = Math.min(n, 3); return '★'.repeat(n) + '☆'.repeat(3 - n); }
function renderLineSelect() {
  const sel = $('#lineSel');
  sel.innerHTML = `<option value="auto">🧠 Automatisch</option><option value="random">🔀 Zufall</option>` +
    S.op.lines.map(l => `<option value="${l.idx}">${stars(prog(S.op, l.idx).streak)} ${l.name}</option>`).join('');
  sel.value = S.lineChoice;
}
function renderProgress() {
  const ls = S.op.lines;
  const mastered = ls.filter(l => prog(S.op, l.idx).streak >= 3).length;
  const off = getOff();
  $('#progSum').textContent = `★ ${mastered}/${ls.length} · ${ls.length - off.size} aktiv`;
  $('#progBar').style.width = (100 * ls.reduce((a, l) => a + Math.min(prog(S.op, l.idx).streak, 3), 0) / (ls.length * 3)) + '%';
  $('#progList').innerHTML = ls.map(l => {
    const p = prog(S.op, l.idx);
    const cur = (S.mode === 'train' ? S.target : S.exploreLine) === l.idx;
    return `<li class="${cur ? 'cur' : ''}${off.has(l.idx) ? ' off' : ''}" data-i="${l.idx}"><input type="checkbox" class="act" data-i="${l.idx}" ${off.has(l.idx) ? '' : 'checked'} title="Linie beim Üben (Automatisch/Zufall) verwenden" aria-label="Linie aktiv"><span class="st">${stars(p.streak)}</span><span class="nm">${l.name}</span><span class="ct">${p.ok}✓ ${p.fail}✗</span></li>`;
  }).join('');
}

// Öffnungs-Auswahl
$('.ops').innerHTML = OPENINGS.map(o => `<button data-op="${o.id}" title="${o.name} (${o.side === 'w' ? 'Weiß' : 'Schwarz'})"><span>${o.icon}</span>${o.short || o.name}</button>`).join('');
$('.ops').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  S.op = OPENINGS.find(o => o.id === b.dataset.op); S.lineChoice = 'auto'; BAG = [];
  try { localStorage.setItem(KEY + ':op', S.op.id); } catch (e) {}
  renderLineSelect();
  S.mode === 'train' ? startTraining() : startExplore();
});
document.querySelector('.mode').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  b.dataset.mode === 'train' ? startTraining() : startExplore();
});
$('#lineSel').addEventListener('change', e => { S.lineChoice = e.target.value; BAG = []; S.mode === 'train' ? startTraining() : startExplore(); });
$('#progList').addEventListener('click', e => {
  if (e.target.classList.contains('act')) return; // Haken: siehe change
  const li = e.target.closest('li'); if (!li) return;
  S.lineChoice = li.dataset.i; renderLineSelect();
  S.mode === 'train' ? startTraining() : startExplore();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
$('#showMarks').onchange = e => { S.showMarks = e.target.checked; renderBoard(); };
$('#btnHint').onclick = () => showHint(S.hint + 1);
$('#progList').addEventListener('change', e => {
  if (!e.target.classList.contains('act')) return;
  const off = getOff(), i = +e.target.dataset.i;
  e.target.checked ? off.delete(i) : off.add(i);
  const before = activeLines().length; setOff(off); renderAll(); renderLineSelect();
  if (S.mode === 'train' && (S.lineChoice === 'auto' || S.lineChoice === 'random') && (before === 0 || (S.phase === 'book' && S.ply === 0))) startTraining();
});
$('#actAll').onclick = () => { const was = activeLines().length; setOff(new Set()); renderAll(); if (!was && S.mode === 'train') startTraining(); };
$('#actNone').onclick = () => { setOff(new Set(S.op.lines.map(l => l.idx))); renderAll(); };
$('#dice').onclick = () => {
  const d = $('#dice'); d.classList.remove('roll'); void d.offsetWidth; d.classList.add('roll');
  S.lineChoice = String(randomLine()); renderLineSelect();
  S.mode === 'train' ? startTraining() : startExplore();
};
$('#btnNext').onclick = () => { renderLineSelect(); startTraining(); };
$('#btnRestart').onclick = () => startTraining();
$('#btnFree').onclick = startFree;
$('#btnUndo').onclick = undoFree;
$('#btnReset').onclick = () => {
  const b = $('#btnReset');
  if (b.dataset.confirm) { for (const l of S.op.lines) PROG[S.op.id + ':' + l.idx] = { ok: 0, fail: 0, streak: 0, t: Date.now() }; saveProg(); delete b.dataset.confirm; b.textContent = 'Fortschritt zurücksetzen'; renderLineSelect(); renderAll(); }
  else { b.dataset.confirm = '1'; b.textContent = 'Wirklich zurücksetzen?'; setTimeout(() => { delete b.dataset.confirm; b.textContent = 'Fortschritt zurücksetzen'; }, 3000); }
};
document.querySelectorAll('#exploreCtl button').forEach(b => b.onclick = () => {
  const d = b.dataset.d; exploreStep(d === 'start' || d === 'end' ? d : +d);
});
document.addEventListener('keydown', e => {
  if (S.mode !== 'explore') return;
  if (e.key === 'ArrowRight') exploreStep(1); if (e.key === 'ArrowLeft') exploreStep(-1);
});

// Start
try { const saved = localStorage.getItem(KEY + ':op'); if (saved) S.op = OPENINGS.find(o => o.id === saved) || S.op; } catch (e) {}
renderLineSelect();
startTraining();
initSync();
document.getElementById('gistConnect')?.addEventListener('click', () => connectGist(document.getElementById('gistToken').value));
document.getElementById('gistDisconnect')?.addEventListener('click', () => { saveGistCfg(null); backend = null; initGistSync(); });
document.getElementById('gistSyncNow')?.addEventListener('click', () => pullGist().then(pushRemote));
if ('serviceWorker' in navigator && !window.claude && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
