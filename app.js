'use strict';
/* ---------- Helfer ---------- */
const PREVIEW = new URLSearchParams(location.search).has('vorschau'); // alles offen, eigener Spielstand
const KEY = PREVIEW ? 'muff-vorschau' : 'muff-v1';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const shift = (day, n) => { const d = new Date(day + 'T12:00'); d.setDate(d.getDate() + n); return dayStr(d); };
const diffDays = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const monday = (day = dayStr()) => shift(day, -((new Date(day + 'T12:00').getDay() + 6) % 7));
function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

/* ---------- Spielstand ---------- */
const FRESH = { v: 1, xp: 0, paprika: 20, hearts: 5, heartTs: 0, streak: 0, best: 0, lastDay: '', freezes: 1, done: {}, srs: {}, days: {}, claimed: {}, ach: {}, owned: [], outfit: '', bonus: [], sound: true, speak: true, intro: false, league: '' };
let S = load();
function load() { try { return { ...structuredClone(FRESH), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return structuredClone(FRESH); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Speichern hat nicht geklappt. Ist der private Modus an?'); } }
const day = (d = dayStr()) => S.days[d] ||= { xp: 0, sessions: 0, perfect: 0, typed: 0, listen: 0, review: 0, spoken: 0, combo: 0 };
const HEART_MS = 30 * 60e3;
function hearts() {
  if (S.hearts < 5 && S.heartTs) {
    const n = Math.floor((Date.now() - S.heartTs) / HEART_MS);
    if (n > 0) { S.hearts = Math.min(5, S.hearts + n); S.heartTs = S.hearts < 5 ? S.heartTs + n * HEART_MS : 0; save(); }
  }
  return S.hearts;
}
function setHearts(n) { n = Math.max(0, Math.min(5, n)); if (n < S.hearts && !S.heartTs) S.heartTs = Date.now(); if (n === 5) S.heartTs = 0; S.hearts = n; save(); }
function liveStreak() { // gilt die Serie heute noch?
  if (!S.lastDay) return 0;
  const missed = diffDays(S.lastDay, dayStr()) - 1;
  return missed <= S.freezes ? S.streak : 0;
}
function bumpStreak() {
  const t = dayStr(); if (S.lastDay === t) return false;
  const missed = S.lastDay ? diffDays(S.lastDay, t) - 1 : 0;
  if (!S.lastDay || missed > S.freezes) S.streak = 1;
  else { if (missed > 0) S.freezes -= missed; S.streak++; }
  S.lastDay = t; S.best = Math.max(S.best, S.streak); return true;
}

/* ---------- Wiederholen kurz vorm Vergessen ---------- */
const STEPS = [0, 1, 2, 4, 8, 16, 35, 80];
function learn(id, ok) {
  const t = dayStr(), r = S.srs[id] ||= { l: 0, due: t, ok: 0, no: 0 };
  if (ok) { r.ok++; if (r.up !== t) { if (r.due <= t || !r.up) r.l = Math.min(7, r.l + 1); r.up = t; r.due = shift(t, STEPS[r.l]); } }
  else { r.no++; r.l = Math.max(0, r.l - 2); r.due = t; r.up = ''; }
}
const known = () => Object.keys(S.srs).filter(id => ITEMS[id]);
const dueIds = () => known().filter(id => S.srs[id].due <= dayStr()).sort((a, b) => S.srs[a].l - S.srs[b].l);

/* ---------- Pfad ---------- */
const NODES = [];
UNITS.forEach(u => {
  const n = u.bonus ? 2 : 3, size = Math.ceil(u.list.length / n);
  u.chunks = Array.from({ length: n }, (_, i) => u.list.slice(i * size, (i + 1) * size));
  u.nodes = [...u.chunks.map((_, k) => ({ id: `${u.id}:l${k}`, u, type: 'lesson', k, icon: ['⭐', '💪', '🔥'][k], name: `Lektion ${k + 1}` })),
    { id: u.id + ':s', u, type: 'story', icon: '📖', name: 'Geschichte: ' + u.story.title }, { id: u.id + ':t', u, type: 'test', icon: '🏆', name: 'Prüfung' }];
  if (!u.bonus) NODES.push(...u.nodes);
});
const nowNode = () => NODES.find(n => !S.done[n.id]);
function isOpen(n) {
  if (PREVIEW || S.done[n.id]) return true;
  if (n.u.bonus) { if (!S.bonus.includes(n.u.id)) return false; return n.u.nodes.find(x => !S.done[x.id]) === n; }
  return nowNode() === n;
}
const unitDone = u => !!S.done[u.id + ':t'];

/* ---------- Ton ---------- */
let PACK = { texts: {}, audio: {} };
const player = new Audio(), clips = new Map();
let actx, unlocked = false, playSeq = 0;
document.addEventListener('pointerup', () => {
  if (unlocked) return; unlocked = true;
  player.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; player.play().catch(() => { });
  try { actx = new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch { }
}, true);
function clip(id) {
  if (!clips.has(id)) clips.set(id, (async () => {
    const src = PACK.audio[id] || `audio/${id}.m4a`, r = await fetch(src);
    if (!r.ok) throw Error(r.status);
    const b = await r.blob(); return URL.createObjectURL(src.startsWith('data:') ? b : new Blob([b], { type: 'audio/mp4' }));
  })().catch(e => { clips.delete(id); throw e; }));
  return clips.get(id);
}
async function say(id, hu, slow) {
  const seq = ++playSeq;
  try {
    const url = await clip(id); if (seq !== playSeq) return;
    player.src = url; player.defaultPlaybackRate = player.playbackRate = slow ? .65 : 1; await player.play();
  } catch (e) {
    if (seq !== playSeq || e.name === 'AbortError' || !window.speechSynthesis) return;
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(hu); u.lang = 'hu-HU'; u.rate = slow ? .55 : .9; speechSynthesis.speak(u);
  }
}
function hush() { playSeq++; player.pause(); window.speechSynthesis?.cancel(); }
function beep(kind) {
  if (!S.sound || !actx) return;
  const seqs = { ok: [[660, 0], [880, .09]], no: [[220, 0], [175, .13]], win: [[523, 0], [659, .12], [784, .24], [1047, .36]], tap: [[520, 0]] }[kind];
  seqs.forEach(([f, t]) => {
    const o = actx.createOscillator(), g = actx.createGain(), s = actx.currentTime + t; o.type = kind === 'no' ? 'triangle' : 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(kind === 'tap' ? .04 : .16, s + .015); g.gain.exponentialRampToValueAtTime(.0001, s + (kind === 'tap' ? .07 : .24)); o.connect(g).connect(actx.destination); o.start(s); o.stop(s + .3);
  });
}

/* ---------- Oberfläche: Bausteine ---------- */
const muff = (m, o = S.outfit) => muffSVG(m, o);
function toast(t) { $('.toast')?.remove(); const e = el(`<div class="toast" role="status">${esc(t)}</div>`); document.body.append(e); setTimeout(() => e.remove(), 3200); }
function confetti() { for (let i = 0; i < 60; i++) { const c = el('<i class="conf"></i>'); c.style.cssText = `left:${Math.random() * 100}%;background:${pick(['#58b62c', '#ff9600', '#ff6fa5', '#1cb0f6', '#f5b700'])};animation-duration:${1.6 + Math.random() * 1.8}s;animation-delay:${Math.random() * .5}s`; document.body.append(c); setTimeout(() => c.remove(), 4200); } }
function sheet(html, handlers = {}, sticky) {
  const m = el(`<div class="modal"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`);
  const close = () => m.remove();
  m.onclick = e => { const b = e.target.closest('[data-a]'); if (b) { const r = handlers[b.dataset.a]?.(b, m); if (r !== false) close(); } else if (e.target === m && !sticky) close(); };
  document.body.append(m); return m;
}
let tab = 'pfad';
const TABS = [['pfad', '🏠', 'Lernen'], ['ueben', '🧠', 'Üben'], ['aufgaben', '🎯', 'Aufgaben'], ['liga', '🏅', 'Liga'], ['laden', '🌶️', 'Laden'], ['profil', '🐷', 'Profil']];
function render(scroll) {
  const y = scrollY, st = liveStreak(), h = hearts(), due = dueIds().length;
  $('#app').innerHTML = `<header class="top"><div class="wrap">
    <button class="stat ${S.lastDay === dayStr() ? '' : 'off'}" data-go="profil" aria-label="Serie: ${st} Tage">🔥 ${st}</button>
    <button class="stat" data-go="laden" aria-label="${S.paprika} Paprika">🌶️ ${S.paprika}</button>
    <button class="stat" data-go="profil" aria-label="${S.xp} XP">⚡ ${S.xp}</button>
    <button class="stat" id="hh" aria-label="${h} Herzen">❤️ ${h}</button></div></header>
    <main class="page wrap">${{ pfad: vPath, ueben: vPractice, aufgaben: vQuests, liga: vLeague, laden: vShop, profil: vProfile }[tab]()}</main>
    <nav class="nav"><div class="wrap">${TABS.map(([id, i, n]) => `<button data-go="${id}" class="${tab === id ? 'on' : ''}" ${tab === id ? 'aria-current="page"' : ''}><span>${i}</span>${n}${id === 'ueben' && due ? `<i>${due}</i>` : ''}</button>`).join('')}</div></nav>`;
  $('#hh').onclick = heartInfo;
  if (tab === 'pfad' && scroll !== false) { const n = $('.node.now'); n ? n.scrollIntoView({ block: 'center' }) : scrollTo(0, 0); } else scrollTo(0, scroll === false ? y : 0);
}
document.addEventListener('click', e => {
  const b = e.target.closest('#app [data-go],#app [data-node],#app [data-tip],#app [data-do]'); if (!b) return;
  const d = b.dataset;
  if (d.go) { tab = d.go; render(); }
  else if (d.node) openNode(d.node);
  else if (d.tip) showTip(UNITS.find(u => u.id === d.tip));
  else ACT[d.do]?.(d.v, b);
});

/* ---------- Pfad ---------- */
function vPath() {
  const order = [], bonus = id => UNITS.find(u => u.id === id);
  UNITS.filter(u => !u.bonus).forEach(u => { order.push(u); ({ paris: 'bayern', biber: 'streit', high: 'fluchen' })[u.id] && order.push(bonus({ paris: 'bayern', biber: 'streit', high: 'fluchen' }[u.id])); });
  const now = nowNode(), xs = [0, 46, 64, 28, -30], moods = ['grumpy', 'happy', 'sleep', 'shock', 'angry'];
  return order.map((u, i) => {
    const buyable = u.bonus && !S.bonus.includes(u.id) && !PREVIEW, started = u.nodes.some(isOpen), dir = i % 2 ? -1 : 1;
    return `<section class="unit ${started || buyable ? '' : 'locked'}" style="--c:${u.color}">
      <div class="banner"><div><small>${esc(u.when)}${u.bonus ? ' · Extra-Kurs' : ''}</small><h2>${u.icon} ${esc(u.title)}</h2></div><button data-tip="${u.id}" aria-label="Spickzettel zu ${esc(u.title)}">📒</button></div>
      ${buyable ? `<div class="card center"><p>${esc(u.memory)}</p><button class="btn" data-do="bonus" data-v="${u.id}">Freischalten für 🌶️ ${u.price}</button></div>` :
        `<div class="nodes">${u.nodes.map((n, j) => { const open = isOpen(n), done = S.done[n.id], cur = n === now || (u.bonus && open && !done && !PREVIEW); return `<button class="node ${open ? '' : 'lock'} ${n === now ? 'now' : ''}" style="--x:${xs[j] * dir}px" data-node="${n.id}" aria-label="${esc(n.name)}${done ? ', geschafft' : open ? '' : ', noch gesperrt'}">${cur ? '<span class="start">LOS!</span>' : ''}${open ? (done && n.type === 'lesson' ? '✓' : n.icon) : '🔒'}</button>`; }).join('')}
        <div class="side" style="${dir > 0 ? 'left:0' : 'right:0'}" aria-hidden="true">${muff(started ? moods[i % 5] : 'sleep')}</div></div>`}
    </section>`;
  }).join('') + `<div class="card center"><div style="width:120px;margin:auto">${muff('happy')}</div><h2>Folytatása következik …</h2><p class="soft">Fortsetzung folgt. Euer nächstes Jahr schreibt ihr selbst.</p></div>`;
}
function openNode(id) {
  const n = UNITS.flatMap(u => u.nodes).find(x => x.id === id);
  if (!isOpen(n)) return toast('Noch gesperrt. Eins nach dem anderen, du Muff.');
  const first = n.type === 'lesson' && n.k === 0 && !S.done[n.id];
  sheet(`${first ? '' : `<div class="center" style="font-size:44px">${n.icon}</div>`}<h2>${esc(n.name)}</h2>
    <p class="center">${first ? esc(n.u.memory) : { lesson: S.done[n.id] ? 'Schon geschafft. Nochmal schadet nie.' : `Neu: ${n.u.chunks[n.k]?.map(i => `<b>${esc(i.hu)}</b>`).join(', ')}`, story: 'Ein kurzes Gespräch zum Zuhören, danach ein paar Fragen.', test: 'Zwölf Aufgaben aus dem ganzen Kapitel. Höchstens drei Fehler.' }[n.type]}</p>
    <button class="btn" data-a="go">${S.done[n.id] ? 'Nochmal' : 'Los geht’s'}</button>`, { go: () => { startNode(n); } });
}
function showTip(u) { sheet(`<h2>📒 ${esc(u.title)}</h2><div class="tip">${u.tip}</div><button class="btn" data-a="x">Verstanden</button>`, { x() { } }); }
function heartInfo() {
  const h = hearts(), min = S.heartTs ? Math.max(1, Math.ceil((HEART_MS - (Date.now() - S.heartTs)) / 6e4)) : 0;
  sheet(`<div class="muff-h">${muff(h ? 'grumpy' : 'angry')}</div><h2>${'❤️'.repeat(h)}${'🤍'.repeat(5 - h)}</h2><p class="center">${h === 5 ? 'Alles voll. Ab in die nächste Lektion.' : `Nächstes Herz in ${min} Minuten. Schneller geht es mit Üben: Eine Runde macht alle Herzen voll.`}</p>
  ${h < 5 ? '<button class="btn" data-a="p">Üben und auffüllen</button>' : ''}<button class="link" data-a="x">Schließen</button>`, { p: startReview, x() { } });
}

/* ---------- Üben ---------- */
function vPractice() {
  const k = known(), due = dueIds(), strong = k.filter(i => S.srs[i].l >= 4).length;
  const words = k.map(i => ITEMS[i]).sort((a, b) => S.srs[a.id].l - S.srs[b.id].l);
  return `<h1>Üben</h1><p class="soft">Muff merkt sich, was du wann vergisst, und fragt genau kurz davor nach.</p>
  <div class="card"><div class="row"><div style="width:92px">${muff(due.length ? 'angry' : 'happy')}</div><div class="grow"><h3>${k.length ? (due.length ? `${due.length} fällig` : 'Heute nichts fällig') : 'Noch nichts gelernt'}</h3><p class="soft">${k.length ? 'Eine Runde kostet keine Herzen und füllt sie wieder auf.' : 'Mach zuerst deine erste Lektion.'}</p></div></div>
  <button class="btn" data-do="review" ${k.length ? '' : 'disabled'}>${due.length ? 'Jetzt wiederholen' : 'Trotzdem üben'}</button></div>
  <div class="grid"><button class="btn ghost" data-do="listen" ${k.length > 3 ? '' : 'disabled'}>👂 Nur hören</button><button class="btn ghost" data-do="talk" ${k.length > 3 ? '' : 'disabled'}>🎙️ Nur sprechen</button></div>
  ${k.length ? `<h2 style="margin-top:26px">Deine Wörter</h2><p class="soft">${k.length} von ${Object.keys(ITEMS).length} gelernt, ${strong} sitzen richtig fest</p>
  ${words.map(w => `<div class="row" style="padding:9px 0;border-bottom:2px solid var(--line)"><button class="spk" data-do="say" data-v="${w.id}" aria-label="${esc(w.hu)} anhören">🔊</button><div class="grow"><b>${esc(w.hu)}</b><div class="soft">${esc(w.de)}</div></div><span aria-label="Stärke ${Math.min(4, Math.ceil(S.srs[w.id].l / 1.8))} von 4" style="letter-spacing:2px;color:var(--green)">${'●'.repeat(Math.min(4, Math.ceil(S.srs[w.id].l / 1.8))).padEnd(4, '○')}</span></div>`).join('')}` : ''}`;
}

/* ---------- Aufgaben und Erfolge ---------- */
const QUESTS = [
  ['xp', 30, 'Sammle 30 XP', '⚡'], ['sessions', 2, 'Schließe 2 Runden ab', '📚'], ['perfect', 1, 'Schaff eine Runde ohne Fehler', '💯'],
  ['typed', 6, 'Schreib 6 Antworten richtig', '⌨️'], ['listen', 5, 'Versteh 5 Sätze nur vom Hören', '👂'], ['review', 1, 'Mach eine Übungsrunde', '🧠'], ['spoken', 1, 'Sprich einen Satz laut nach', '🎙️'], ['combo', 8, 'Schaff 8 richtige am Stück', '🔥']];
function quests(d = dayStr()) { let h = [...d].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); const p = QUESTS.filter(q => q[0] !== 'spoken' || S.speak), out = [p[0]], rest = p.slice(1); while (out.length < 3) { out.push(rest.splice(h % rest.length, 1)[0]); h = (h * 1103515245 + 12345) >>> 0; } return out; }
const weekDays = () => Array.from({ length: 7 }, (_, i) => shift(monday(), i));
const weekCount = () => weekDays().filter(d => S.days[d]?.sessions).length;
function claimQuests() {
  const d = dayStr(), won = [];
  quests().forEach(q => { const k = d + q[0]; if (!S.claimed[k] && day()[q[0]] >= q[1]) { S.claimed[k] = 1; S.paprika += 10; won.push(q[2]); } });
  const w = 'w' + monday(); if (!S.claimed[w] && weekCount() >= 5) { S.claimed[w] = 1; S.paprika += 40; won.push('Wochen-Challenge: 5 Tage gelernt'); }
  Object.keys(S.claimed).forEach(k => { if (diffDays(k.replace(/^w/, '').slice(0, 10), d) > 14) delete S.claimed[k]; });
  return won;
}
const ACH = [
  ['erste', '🐷', 'Vom Muff zum Magyar', 'Erste Lektion geschafft', () => Object.keys(S.done).length > 0],
  ['peter', '🍾', 'Größer als Peter', 'Neujahr überstanden', () => S.done['neujahr:t']],
  ['oma', '🍲', 'Omas Liebling', 'Den Esstisch gemeistert', () => S.done['grosseltern:t']],
  ['frosch', '🐸', 'Froschmülleimer-Vertraute', 'Die Fotos bleiben geheim', () => S.done['park:t']],
  ['zahn', '🦷', 'Oberschwester', 'Eine Woche Pflege auf Ungarisch', () => S.done['zahn:t']],
  ['biber', '🦫', 'Biberbezwingerin', 'Es war nur eine Flasche', () => S.done['biber:t']],
  ['buda', '🌉', 'Fast schon Budapesterin', 'Budapest abgeschlossen', () => S.done['budapest:t']],
  ['s3', '🔥', 'Drei Tage am Stück', 'Serie von 3 Tagen', () => S.best >= 3], ['s7', '🔥', 'Eine Woche durchgezogen', 'Serie von 7 Tagen', () => S.best >= 7], ['s21', '✈️', 'Länger als Brasilien', 'Serie von 22 Tagen', () => S.best >= 22],
  ['w50', '🧠', 'Fünfzig Wörter', '50 Wörter und Sätze gelernt', () => known().length >= 50], ['w200', '📚', 'Wandelndes Wörterbuch', '200 Wörter und Sätze gelernt', () => known().length >= 200],
  ['perfekt', '💯', 'Koscher', 'Eine Runde ohne Fehler', () => Object.values(S.days).some(d => d.perfect)],
  ['bayern', '🥨', 'Ausgebayert', 'Den Bayern-Kurs bestanden', () => S.done['bayern:t']],
  ['fluch', '🤬', 'Kurva jó!', 'Den Fluchkurs bestanden', () => S.done['fluchen:t']],
  ['alles', '💌', 'Unser ganzes Jahr', 'Alle Kapitel abgeschlossen', () => !nowNode()]];
function claimAch() { return ACH.filter(a => !S.ach[a[0]] && a[4]()).map(a => { S.ach[a[0]] = dayStr(); S.paprika += 15; return a; }); }
function vQuests() {
  const t = day(), wc = weekCount();
  return `<h1>Aufgaben</h1><div class="card"><h3>Heute</h3>${quests().map(q => `<div class="row" style="margin-top:14px"><span style="font-size:28px" aria-hidden="true">${q[3]}</span><div class="grow">${q[2]}<div class="bar"><i style="width:${Math.min(100, t[q[0]] / q[1] * 100)}%"></i></div></div><span class="soft">${S.claimed[dayStr() + q[0]] ? '✅' : `${Math.min(t[q[0]], q[1])}/${q[1]}`}</span></div>`).join('')}<p class="soft">Jede Aufgabe bringt 🌶️ 10.</p></div>
  <div class="card"><h3>Wochen-Challenge</h3><p>Lerne an 5 Tagen diese Woche. Dafür gibt es 🌶️ 40.</p><div class="bar"><i style="width:${Math.min(100, wc / 5 * 100)}%"></i></div><p class="soft">${wc} von 5 Tagen</p></div>
  <h2 style="margin-top:26px">Erfolge</h2>${ACH.map(a => `<div class="row" style="margin:14px 0"><span class="badge ${S.ach[a[0]] ? '' : 'off'}" aria-hidden="true">${a[1]}</span><div><b>${a[2]}</b><div class="soft">${a[3]}${S.ach[a[0]] ? ' ✅' : ''}</div></div></div>`).join('')}`;
}

/* ---------- Liga (erfunden, bis auf Bayern) ---------- */
function board() {
  const wk = monday(), frac = Math.min(1, (Date.now() - new Date(wk + 'T00:00')) / 6048e5), seed = new Date(wk + 'T12:00').getDate();
  const bots = [['🦫', 'Der Biber', 210], ['🍾', 'Peter (1,65 m)', 165], ['🐸', 'Froschmülleimer', 120], ['🐷', 'Muff', 80], ['🧴', 'Plastikflasche', 45]].map(([i, n, x], k) => ({ i, n, xp: Math.floor((x + (seed * (k + 3)) % 23) * frac) }));
  const me = { i: '👑', n: 'Paula', me: 1, xp: weekDays().reduce((a, d) => a + (S.days[d]?.xp || 0), 0) };
  return [...[...bots, me].sort((a, b) => b.xp - a.xp || (b.me || 0) - (a.me || 0)), { i: '🥨', n: 'Bayern', xp: 0 }];
}
function vLeague() {
  return `<h1>Mangalica-Liga</h1><p class="soft">Jeden Montag geht es von vorn los. Deine Gegner sind erfunden. Bayern ist wirklich so schlecht.</p><div class="card">${board().map((p, i) => `<div class="row" style="padding:11px 8px;border-radius:12px;${p.me ? 'background:var(--sel)' : ''}"><b style="width:24px">${i + 1}</b><span style="font-size:26px" aria-hidden="true">${p.i}</span><b class="grow">${p.n}${p.n === 'Bayern' ? '<div class="soft">Steigt ab. Jede Woche.</div>' : ''}</b><span>${p.xp} XP</span></div>`).join('')}</div>`;
}

/* ---------- Laden ---------- */
function vShop() {
  const item = (icon, name, text, act, v, price, own) => `<div class="card row"><span style="${icon.startsWith('<') ? 'width:76px' : 'font-size:38px'};flex:none">${icon}</span><div class="grow"><b>${name}</b><div class="soft">${text}</div></div>${own || `<button class="btn small" data-do="${act}" data-v="${v}" ${S.paprika < price ? 'disabled' : ''} aria-label="${name} für ${price} Paprika kaufen">🌶️ ${price}</button>`}</div>`;
  return `<h1>Laden</h1><p class="soft">Du hast 🌶️ ${S.paprika}. Paprika gibt es für Lektionen, Aufgaben und Erfolge.</p>
  ${item('❤️', 'Herzen auffüllen', 'Üben ist gratis und bringt mehr.', 'hearts', '', 25, hearts() === 5 ? '<span class="soft">Voll</span>' : '')}
  ${item('🧊', 'Serienschutz', `Rettet deine Serie, wenn du einen Tag vergisst. Du hast ${S.freezes} von 2.`, 'freeze', '', 30, S.freezes >= 2 ? '<span class="soft">Voll</span>' : '')}
  <h2 style="margin-top:24px">Extra-Kurse</h2>${UNITS.filter(u => u.bonus).map(u => item(u.icon, esc(u.title), `${u.list.length} Wörter und Sätze`, 'bonus', u.id, u.price, S.bonus.includes(u.id) ? '<span class="soft">Offen</span>' : '')).join('')}
  <h2 style="margin-top:24px">Muffs Kleiderschrank</h2>${Object.entries(OUTFITS).map(([id, o]) => item(muffSVG('grumpy', id), o.name, o.de, 'buy', id, o.price, S.owned.includes(id) ? `<button class="btn small ghost" data-do="wear" data-v="${id}">${S.outfit === id ? 'Ausziehen' : 'Anziehen'}</button>` : '')).join('')}`;
}
const pay = n => { if (S.paprika < n) { toast('Zu wenig Paprika. Lern was, du Muff.'); return false; } S.paprika -= n; return true; };
const ACT = {
  review: () => startReview(), listen: () => startReview('listen'), talk: () => startReview('speak'), say: v => say(v, ITEMS[v].hu),
  hearts() { if (S.hearts < 5 && pay(25)) { setHearts(5); render(false); } },
  freeze() { if (S.freezes < 2 && pay(30)) { S.freezes++; save(); render(false); } },
  bonus(v) { const u = UNITS.find(x => x.id === v); if (!S.bonus.includes(v) && pay(u.price)) { S.bonus.push(v); save(); confetti(); toast(`„${u.title}“ ist offen. Du findest es auf dem Lernpfad.`); render(false); } },
  buy(v) { if (!S.owned.includes(v) && pay(OUTFITS[v].price)) { S.owned.push(v); S.outfit = v; save(); render(false); toast('Muff findet es furchtbar. Also perfekt.'); } },
  wear(v) { S.outfit = S.outfit === v ? '' : v; save(); render(false); },
  set(v, b) { S[v] = b.checked; save(); },
  bavaria(_, b) { b.checked = false; b.closest('.row').classList.remove('shake'); void b.offsetWidth; b.closest('.row').classList.add('shake'); toast(pick(['Soha! Niemals.', 'Diese Einstellung ist von Johannes gesperrt.', 'Baden-Württemberg jobb.', 'Büdös vagy!'])); },
  backup, restore, reset() { sheet(`<div>${muff('shock')}</div><h2>Wirklich alles löschen?</h2><p class="center">Serie, Wörter und Paprika sind dann für immer weg.</p><button class="btn" data-a="n">Nein, behalten</button><button class="link" data-a="y" style="color:var(--red)">Ja, alles löschen</button>`, { n() { }, y() { S = structuredClone(FRESH); S.intro = true; save(); render(); } }); }
};

/* ---------- Profil ---------- */
function vProfile() {
  const wd = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], mem = UNITS.filter(u => !u.bonus && unitDone(u));
  return `<div class="row"><div style="width:110px">${muff('happy')}</div><div class="grow"><h1>Paula</h1><p class="soft">Lernt Ungarisch, damit Johannes nicht mehr heimlich lästern kann.</p></div></div>
  <div class="card"><h3>🔥 ${liveStreak()} ${liveStreak() === 1 ? 'Tag' : 'Tage'} am Stück</h3><div class="week" style="margin-top:12px">${weekDays().map((d, i) => `<span>${wd[i]}<b class="${S.days[d]?.sessions ? 'on' : ''} ${d === dayStr() ? 'today' : ''}">${S.days[d]?.sessions ? '✓' : ''}</b></span>`).join('')}</div></div>
  <div class="grid"><div class="card num" style="margin:0"><b>⚡ ${S.xp}</b><span class="soft">XP gesamt</span></div><div class="card num" style="margin:0"><b>🧠 ${known().length}</b><span class="soft">gelernt</span></div><div class="card num" style="margin:0"><b>🏆 ${S.best}</b><span class="soft">längste Serie</span></div><div class="card num" style="margin:0"><b>🏅 ${Object.keys(S.ach).length}/${ACH.length}</b><span class="soft">Erfolge</span></div></div>
  <h2 style="margin-top:26px">Unser Jahr</h2>${mem.length ? mem.map(u => `<div class="card"><small class="soft">${esc(u.when)}</small><h3>${u.icon} ${esc(u.title)}</h3><p>${esc(u.memory)}</p>${(window.FOTOS || []).includes(u.id) ? `<img class="photo" src="fotos/${u.id}.jpg" alt="Erinnerung: ${esc(u.title)}" loading="lazy">` : ''}</div>`).join('') : '<p class="soft">Jedes geschaffte Kapitel landet hier als Erinnerung.</p>'}
  <h2 style="margin-top:26px">Einstellungen</h2><div class="card">
  <label class="row"><span class="grow">Töne bei richtig und falsch</span><input class="sw" type="checkbox" data-do="set" data-v="sound" ${S.sound ? 'checked' : ''}></label><hr style="border:1px solid var(--line)">
  <label class="row"><span class="grow">Sprechübungen</span><input class="sw" type="checkbox" data-do="set" data-v="speak" ${S.speak ? 'checked' : ''}></label><hr style="border:1px solid var(--line)">
  <label class="row"><span class="grow">Ich mag Bayern</span><input class="sw" type="checkbox" data-do="bavaria"></label></div>
  <div class="card"><h3>Tägliche Erinnerung</h3><p class="soft">Legt einen täglichen Termin in deinem Kalender an.</p><div class="row">${['08', '13', '19'].map(h => `<a class="btn small ghost grow" href="erinnerung-${h}.ics" target="_blank" rel="noopener">${+h} Uhr</a>`).join('')}</div></div>
  <div class="card"><h3>Lernstand sichern</h3><p class="soft">Alles liegt nur auf diesem Gerät. Ein Code hilft beim Umzug auf ein neues Handy.</p><button class="btn ghost" data-do="backup">Code erstellen</button><button class="btn ghost" data-do="restore" style="margin-top:10px">Code einlösen</button><button class="link" data-do="reset">Alles zurücksetzen</button></div>
  <p class="soft center">Von Johannes für Paula. Nicht koscher, aber mit Liebe.</p>`;
}
function backup() {
  const code = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(S))));
  sheet(`<h2>Dein Code</h2><textarea class="field" rows="4" readonly aria-label="Sicherungscode">${code}</textarea><p class="soft">Schick ihn dir selbst oder speichere ihn in den Notizen.</p><button class="btn" data-a="c">Kopieren</button><button class="link" data-a="x">Schließen</button>`, {
    c(_, m) { const t = $('textarea', m); t.select(); (navigator.clipboard?.writeText(code) || Promise.reject()).then(() => toast('Kopiert.'), () => toast(document.execCommand('copy') ? 'Kopiert.' : 'Bitte von Hand kopieren.')); return false; }, x() { }
  });
}
function restore() {
  sheet(`<h2>Code einlösen</h2><p class="soft">Ersetzt deinen jetzigen Lernstand.</p><textarea class="field" rows="4" aria-label="Sicherungscode einfügen"></textarea><button class="btn" data-a="g" style="margin-top:12px">Übernehmen</button><button class="link" data-a="x">Abbrechen</button>`, {
    g(_, m) { try { const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob($('textarea', m).value.trim()), c => c.charCodeAt(0)))); if (o.v !== 1 || typeof o.srs !== 'object') throw 0; S = { ...structuredClone(FRESH), ...o }; save(); render(); toast('Lernstand ist wieder da.'); } catch { toast('Der Code stimmt nicht.'); return false; } }, x() { }
  });
}

/* ---------- Antworten bewerten ---------- */
const norm = s => s.normalize('NFC').toLowerCase().replace(/[-–]/g, '').replace(/[.,!?…„“”"’'()]/g, ' ').replace(/\s+/g, ' ').trim();
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const noPron = s => s.split(' ').filter((w, _, a) => a.length < 2 || !['én', 'te', 'mi', 'ti', 'ők', 'ő'].includes(w)).join(' ');
function lev(a, b) { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; }
function grade(input, it, strict) {
  const x = norm(input), c = (strict ? [it.hu] : [it.hu, ...it.alts]).map(norm);
  if (c.includes(x)) return { ok: true };
  if (!strict && c.some(y => noPron(y) === noPron(x))) return { ok: true };
  if (Object.values(ITEMS).some(o => o !== it && norm(o.hu) === x)) return { ok: false }; // anderes gelerntes Wort, z. B. hat statt hát
  if (c.some(y => plain(y) === plain(x))) return { ok: true, almost: 'Fast perfekt. Achte auf die Striche und Punkte.' };
  if (c.some(y => [...y.split(' ')].sort().join() === [...x.split(' ')].sort().join())) return { ok: true, almost: 'Richtige Wörter. So herum klingt es natürlicher:' };
  for (const y of c) { // Tippfehler nur im Wortstamm verzeihen, denn die Endung trägt die Bedeutung
    const a = x.split(' '), b = y.split(' '); if (a.length !== b.length) continue;
    const bad = b.map((w, i) => i).filter(i => plain(a[i]) !== plain(b[i]));
    if (bad.length === 1) { const p = plain(a[bad[0]]), q = plain(b[bad[0]]); if (q.length >= 5 && lev(p, q) === 1 && p.slice(-3) === q.slice(-3)) return { ok: true, almost: 'Kleiner Tippfehler. Richtig ist:' }; }
  }
  return { ok: false };
}

/* ---------- Runden zusammenstellen ---------- */
const ex = (t, it, o = {}) => ({ t, it, ...o });
const production = it => it.hu.split(' ').length >= 3 ? ex('bank', it) : ex('type', it);
function reviewEx(it, mode) {
  if (mode === 'speak') return ex('speak', it);
  if (mode === 'listen') return ex(Math.random() < .5 || (S.srs[it.id]?.l || 0) < 2 ? 'listenPick' : 'dictate', it);
  const l = S.srs[it.id]?.l || 0, words = it.hu.split(' ').length;
  if (l < 2) return pick([ex('huDe', it), ex('deHu', it), ex('listenPick', it)]);
  return pick(words >= 3 ? [ex('bank', it), ex('cloze', it), ex('dictate', it)] : [ex('type', it), ex('type', it), ex('dictate', it)]);
}
function lessonSteps(n) {
  const its = n.u.chunks[n.k], redo = S.done[n.id], q = [];
  if (!redo) for (let i = 0; i < its.length; i += 2) {
    const g = its.slice(i, i + 2); g.forEach(x => q.push(ex('intro', x)));
    shuffle(g).forEach((x, j) => q.push(ex(j ? 'listenPick' : 'huDe', x)));
    if (i === 2) q.push({ t: 'match', its: its.slice(0, 4) });
  } else q.push({ t: 'match', its: shuffle(its).slice(0, 5) });
  const quiz = n.u.quiz[n.k]; if (quiz) q.push({ t: 'quiz', quiz });
  const old = shuffle(dueIds().filter(id => !its.some(x => x.id === id)).slice(0, 8)).slice(0, 2).map(id => reviewEx(ITEMS[id]));
  const prod = shuffle(its).map(production), longest = [...its].sort((a, b) => b.hu.length - a.hu.length)[0];
  q.push(...shuffle([...prod, ...old])); if (S.speak) q.splice(q.length - 3, 0, ex('speak', longest));
  q.push(ex('dictate', pick(its.filter(x => x !== longest)))); if (redo) q.push(...shuffle(its).slice(0, 4).map(x => ex(x.sentence ? 'cloze' : 'deHu', x)));
  return q;
}
function testSteps(n) {
  const l = shuffle(n.u.list).slice(0, 10), s = l.map((it, i) => it.hu.split(' ').length >= 3 ? ex(['bank', 'cloze', 'dictate'][i % 3], it) : ex(['type', 'listenPick', 'type', 'dictate'][i % 4], it));
  shuffle(n.u.quiz).slice(0, 2).forEach((quiz, i) => s.splice(4 + i * 5, 0, { t: 'quiz', quiz })); return s;
}
function startNode(n) { run({ node: n, kind: n.type, q: n.type === 'lesson' ? lessonSteps(n) : n.type === 'test' ? testSteps(n) : storySteps(n) }); }
const storySteps = n => [{ t: 'story', u: n.u }, ...n.u.story.q.map(quiz => ({ t: 'quiz', quiz: { ...quiz, w: 'Hör dir die Geschichte ruhig nochmal an.' }, story: true })), ...shuffle(n.u.lines.filter(l => l.hu.split(' ').length >= 3)).slice(0, 2).map(l => ex('bank', { ...l, alts: [], extra: true, unit: n.u.id }))];
function startReview(mode) {
  const due = dueIds(), rest = shuffle(known().filter(i => !due.includes(i))).sort((a, b) => S.srs[a].l - S.srs[b].l), ids = [...due, ...rest].slice(0, mode === 'speak' ? 6 : 12);
  if (!ids.length) return toast('Mach zuerst eine Lektion.');
  run({ kind: 'review', mode, q: shuffle(ids).map(i => reviewEx(ITEMS[i], mode)) });
}

/* ---------- Lektion ---------- */
let L = null;
const PRAISE = ['Na gut. Stimmt.', 'Grummel. Richtig.', 'Jó! Gut!', 'Ungern, aber: perfekt.', 'Kóser.', 'Nem rossz! Nicht schlecht!', 'Johannes hätte es auch so gesagt.', 'Kurva jó!', 'Besser als jeder Bayer.', 'Oma wäre stolz.'];
const ROAST = ['Büdös vagy! Du stinkst!', 'Das war ja fast bayerisch.', 'Ez nem kóser. Das ist nicht koscher.', 'Das nimmt nicht mal der Froschmülleimer.', 'Peter wusste das. Besoffen.', 'Da hat der Biber reingebissen.', 'Nem, te muff!', 'Gefühlt wie Johannes: nichts gemerkt.'];
function run(o) {
  document.querySelectorAll('.modal').forEach(m => m.remove());
  L = { i: 0, wrong: 0, right: 0, combo: 0, best: 0, bonus: 0, seen: {}, done: 0, t0: Date.now(), ...o };
  L.free = L.kind === 'review'; L.root = el('<div class="lesson" role="dialog" aria-label="Lektion"></div>'); document.body.append(L.root); document.body.style.overflow = 'hidden';
  L.q.forEach(e => { const x = e.it; x && clip(x.id).catch(() => { }); });
  if (L.node?.type === 'story') L.node.u.lines.forEach(x => clip(x.id).catch(() => { }));
  if (!L.free && hearts() === 0) rescue(); else step();
}
function quit() { hush(); stopRec(); L?.root.remove(); L = null; document.body.style.overflow = ''; render(); }
function askQuit() {
  if (!L.done) return quit();
  sheet(`<div>${muff('angry')}</div><h2>Jetzt schon gehen?</h2><p class="center">Diese Runde zählt dann nicht. Ez nem kóser.</p><button class="btn" data-a="s">Weitermachen</button><button class="link" data-a="q" style="color:var(--red)">Aufhören</button>`, { s() { }, q: quit });
}
function rescue() { // Herzen leer: nicht aussperren, sondern üben lassen
  const pool = known().length >= 4 ? shuffle(known().sort((a, b) => S.srs[a].l - S.srs[b].l).slice(0, 10)).map(i => ITEMS[i]) : L.q.filter(e => e.it && !e.it.extra).map(e => e.it);
  const its = [...new Set(pool)].slice(0, 5);
  sheet(`<div>${muff('angry')}</div><h2>Herzen leer. Büdös vagy!</h2><p class="center">Keine Panik, du fliegst nicht raus. Fünf kurze Wiederholungen, dann hast du wieder drei Herzen und machst genau hier weiter.</p><button class="btn" data-a="r">Herzen zurückholen</button><button class="link" data-a="q">Aufhören</button>`, {
    r() { const r = its.map(it => ex(pick(['huDe', 'deHu', 'listenPick']), it, { rescue: true })); if (r.length) r[r.length - 1].last = true; else setHearts(3); L.q.splice(L.i, 0, ...r); step(); }, q: quit
  }, true);
}
function step() {
  hush(); const e = L.q[L.i]; if (!e) return finish();
  const total = L.q.length;
  L.root.innerHTML = `<div class="wrap lhead"><button class="x" aria-label="Beenden">✕</button><div class="bar" role="progressbar" aria-valuenow="${L.i}" aria-valuemax="${total}"><i style="width:${Math.max(3, L.i / total * 100)}%"></i></div><b>${L.free || e.rescue ? '🧠' : '❤️ ' + S.hearts}</b></div>
    <div class="lbody"><div class="wrap">${e.retry ? '<div class="kick">🔁 Nochmal von vorhin</div>' : e.rescue ? '<div class="kick">❤️ Herzen zurückholen</div>' : ''}<div id="ex"></div></div></div><div class="lfoot"><div class="wrap"><div id="fb" aria-live="polite"></div><button class="btn" id="go" disabled>Prüfen</button><div id="sub"></div></div></div>`;
  $('.x', L.root).onclick = askQuit;
  L.check = null; L.state = 'answer'; $('#go').onclick = go; EX[e.t](e, $('#ex'), $('#go'));
}
function go() { const b = $('#go'); if (!b || b.disabled) return; if (L.state === 'done') { L.i++; if (!L.free && S.hearts === 0 && !L.q[L.i]?.rescue) return rescue(); step(); } else if (L.check) judge(L.check()); }
const next = () => { L.i++; step(); };
function judge(r) {
  const e = L.q[L.i], it = e.it, first = !e.retry && !e.rescue, foot = $('.lfoot'), b = $('#go');
  L.state = 'done'; L.done++; $('#sub').innerHTML = '';
  $('#ex').querySelectorAll('button:not(.spk),input').forEach(x => x.disabled = true);
  const d = day();
  if (r.ok) {
    L.combo++; L.best = Math.max(L.best, L.combo); d.combo = Math.max(d.combo, L.combo);
    if (first) L.right++;
    if (['type', 'dictate'].includes(e.t)) { d.typed++; if (first) L.bonus++; }
    if (['listenPick', 'dictate'].includes(e.t)) d.listen++;
  } else { L.combo = 0; if (first) L.wrong++; if (!L.free && !e.rescue) setHearts(S.hearts - 1); if (!e.rescue) L.q.push({ ...e, retry: true }); }
  if (it && !it.extra && !(r.ok && e.retry)) learn(it.id, r.ok); // Wiederholung in derselben Runde zählt nicht als gekonnt
  if (e.last) setHearts(3);
  save(); beep(r.ok ? 'ok' : 'no'); if (navigator.vibrate && !r.ok) navigator.vibrate(60);
  if (!L.free && !e.rescue) $('.lhead b', L.root).textContent = '❤️ ' + S.hearts;
  foot.className = 'lfoot ' + (r.ok ? (r.almost ? 'almost' : 'ok') : 'no');
  const sol = r.sol ?? (it ? it.hu : ''), combo = r.ok && L.combo && L.combo % 5 === 0 ? `${L.combo} am Stück! ` : '';
  $('#fb').innerHTML = `<div class="fb"><div>${muff(r.ok ? 'happy' : 'angry').replace('class="', 'style="display:block" class="')}</div><div><h3>${combo}${esc(r.almost && r.ok ? 'Fast!' : pick(r.ok ? PRAISE : ROAST))}</h3>${r.almost ? `<p>${esc(r.almost)}</p>` : ''}${!r.ok || r.almost ? `<p><b>${esc(sol)}</b></p>` : ''}${it && e.t !== 'huDe' && (e.t !== 'deHu') ? `<p>${esc(it.de)}</p>` : !r.ok && it ? `<p>${esc(it.hu)} = ${esc(it.de)}</p>` : ''}${r.why ? `<p>${esc(r.why)}</p>` : ''}</div></div>`;
  b.textContent = 'Weiter'; b.disabled = false; b.className = 'btn' + (r.ok ? '' : ' red'); b.focus({ preventScroll: true });
  if (!r.ok && ['type', 'bank'].includes(e.t)) { // Muttersprachler hat das letzte Wort
    const o = el('<button class="link" style="color:inherit">Johannes sagt, das stimmt auch</button>'); $('#sub').append(o);
    o.onclick = () => { L.q.pop(); if (first) { L.wrong--; L.right++; } if (!L.free && !e.rescue) setHearts(S.hearts + 1); if (it && !it.extra) { S.srs[it.id].no--; S.srs[it.id].l++; learn(it.id, true); } save(); L.i++; step(); };
  }
  if (it && ['type', 'bank', 'deHu', 'cloze'].includes(e.t)) setTimeout(() => L?.state === 'done' && L.q[L.i] === e && say(it.id, it.hu), 330);
}
const spk = (cls = '') => `<button class="spk ${cls}" data-s="${cls.includes('slow') ? 1 : ''}" aria-label="${cls.includes('slow') ? 'Langsam anhören' : 'Anhören'}">${cls.includes('slow') ? '🐌' : '🔊'}</button>`;
const bindSpk = (box, it) => box.querySelectorAll('.spk').forEach(b => b.onclick = () => say(it.id, it.hu, b.dataset.s));
function others(it, key, n) {
  const u = UNITS.find(x => x.id === it.unit), same = u.list.filter(x => x.id !== it.id && x[key] !== it[key]), near = same.filter(x => x.sentence === !!it.sentence);
  const list = [...shuffle(near), ...shuffle(same)], out = []; for (const x of list) if (!out.some(y => y[key] === x[key])) out.push(x); return out.slice(0, n);
}
function options(box, btn, opts, right, o = {}) { // opts: [{label,val,audio}]
  const wrap = el(`<div class="opts" role="radiogroup"></div>`); let sel = null;
  shuffle(opts).forEach((x, i) => {
    const b = el(`<button class="opt" role="radio" aria-checked="false"><kbd aria-hidden="true">${i + 1}</kbd><span>${esc(x.label)}</span></button>`); b.val = x.val;
    b.onclick = () => { if (L.state === 'done') return; wrap.querySelectorAll('.opt').forEach(y => { y.classList.remove('sel'); y.setAttribute('aria-checked', 'false'); }); b.classList.add('sel'); b.setAttribute('aria-checked', 'true'); sel = x; btn.disabled = false; beep('tap'); if (x.audio) say(x.audio.id, x.audio.hu); };
    wrap.append(b);
  });
  box.append(wrap);
  L.check = () => { const ok = sel.val === right; wrap.querySelectorAll('.opt').forEach(b => { if (b.val === right) b.classList.add('right'); else if (b.val === sel.val) b.classList.add('wrong'); }); return { ok, sol: o.sol, why: o.why }; };
}
const ACC = 'áéíóöőúüű';
function field(box, btn, place) {
  box.append(el(`<div><input class="field" lang="hu" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${place}" aria-label="${place}"><div class="keys">${[...ACC].map(c => `<button type="button" aria-label="${c} einfügen">${c}</button>`).join('')}</div></div>`));
  const f = $('input', box); f.oninput = () => btn.disabled = !f.value.trim();
  box.querySelectorAll('.keys button').forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { const s = f.selectionStart ?? f.value.length; f.setRangeText(b.textContent, s, f.selectionEnd ?? s, 'end'); f.focus(); f.oninput(); }; });
  setTimeout(() => f.focus({ preventScroll: true }), 60); return f;
}
const lowerFirst = (w, i) => i || /^(Paul|Johannes|Péter|Baden|Bajor|Párizs|Duna|Brazília)/.test(w) ? w : w[0].toLowerCase() + w.slice(1);
const toks = s => s.replace(/[.,!?…]/g, '').split(/\s+/).map(lowerFirst);

const EX = {
  intro(e, box, btn) {
    const it = e.it;
    box.innerHTML = `<div class="kick">✨ Neu</div><div class="newword"><div class="muff-n">${muff(pick(['grumpy', 'happy']))}</div><div class="hu" lang="hu">${esc(it.hu)}</div><div class="de">${esc(it.de)}</div><div class="listen" style="margin:20px 0">${spk()}${spk('slow')}</div>${it.note ? `<div class="note">${esc(it.note)}</div>` : ''}<p class="soft">Sprich es einmal laut nach.</p></div>`;
    box.querySelectorAll('.spk').forEach(b => b.style.cssText = 'width:62px;height:56px;font-size:26px'); bindSpk(box, it); say(it.id, it.hu);
    btn.textContent = 'Weiter'; btn.disabled = false; btn.onclick = next;
  },
  huDe(e, box, btn) {
    const it = e.it; box.innerHTML = `<h1>Was heißt das?</h1><div class="say">${muff('grumpy')}<div class="bubble row">${spk()}<span lang="hu">${esc(it.hu)}</span></div></div>`; bindSpk(box, it); say(it.id, it.hu);
    options(box, btn, [it, ...others(it, 'de', 2)].map(x => ({ label: x.de, val: x.de })), it.de, { sol: it.de });
  },
  deHu(e, box, btn) {
    const it = e.it; box.innerHTML = `<h1>Wie sagt man das auf Ungarisch?</h1><div class="say">${muff('grumpy')}<div class="bubble">${esc(it.de)}</div></div>`;
    options(box, btn, [it, ...others(it, 'hu', 2)].map(x => ({ label: x.hu, val: x.hu, audio: x })), it.hu);
  },
  listenPick(e, box, btn) {
    const it = e.it; box.innerHTML = `<h1>Was hörst du?</h1><div class="listen">${spk('big')}${spk('slow')}</div>`; bindSpk(box, it); say(it.id, it.hu);
    options(box, btn, [it, ...others(it, 'hu', 2)].map(x => ({ label: x.hu, val: x.hu })), it.hu);
  },
  type(e, box, btn) {
    const it = e.it; box.innerHTML = `<h1>Schreib es auf Ungarisch</h1><div class="say">${muff('grumpy')}<div class="bubble">${esc(it.de)}</div></div>`;
    const f = field(box, btn, 'Auf Ungarisch'); L.check = () => grade(f.value, it);
  },
  dictate(e, box, btn) {
    const it = e.it; box.innerHTML = `<h1>Schreib, was du hörst</h1><div class="listen">${spk('big')}${spk('slow')}</div>`; bindSpk(box, it); say(it.id, it.hu);
    const f = field(box, btn, 'Was hast du gehört?'); L.check = () => grade(f.value, it, true);
  },
  bank(e, box, btn) {
    const it = e.it, right = toks(it.hu), u = UNITS.find(x => x.id === it.unit), low = right.map(norm);
    const pool = shuffle([...new Set([...u.list, ...u.lines].flatMap(x => toks(x.hu)))].filter(w => !low.includes(norm(w))));
    const all = shuffle([...right, ...pool.slice(0, right.length > 5 ? 2 : 3)]), chosen = [];
    box.innerHTML = `<h1>Bau den Satz auf Ungarisch</h1><div class="say">${muff('grumpy')}<div class="bubble">${esc(it.de)}</div></div><div class="answer" aria-label="Dein Satz"></div><div class="bank"></div>`;
    const ans = $('.answer', box), bank = $('.bank', box);
    const draw = () => { ans.innerHTML = ''; chosen.forEach(k => { const b = el(`<button class="tok">${esc(all[k])}</button>`); b.onclick = () => { if (L.state === 'done') return; chosen.splice(chosen.indexOf(k), 1); draw(); }; ans.append(b); }); [...bank.children].forEach((b, k) => { b.classList.toggle('used', chosen.includes(k)); b.disabled = chosen.includes(k); }); btn.disabled = !chosen.length; };
    all.forEach((w, k) => { const b = el(`<button class="tok">${esc(w)}</button>`); b.onclick = () => { chosen.push(k); beep('tap'); draw(); }; bank.append(b); });
    L.check = () => { const r = grade(chosen.map(k => all[k]).join(' '), it); return r; };
  },
  cloze(e, box, btn) {
    const it = e.it, ws = it.hu.split(' '), clean = w => w.replace(/[.,!?…]/g, '');
    const names = /^(Paul|Johannes|Péter|Baden)/, k = ws.map((w, i) => i).filter(i => !names.test(ws[i])).sort((a, b) => clean(ws[b]).length - clean(ws[a]).length)[0] ?? 0;
    const right = lowerFirst(clean(ws[k]), 0), u = UNITS.find(x => x.id === it.unit);
    const wrong = shuffle([...new Set(u.list.flatMap(x => toks(x.hu)))].filter(w => !names.test(w) && !toks(it.hu).map(norm).includes(norm(w)))).sort((a, b) => Math.abs(a.length - right.length) - Math.abs(b.length - right.length)).slice(0, 2);
    box.innerHTML = `<h1>Was fehlt?</h1><div class="say">${muff('grumpy')}<div class="bubble"><span lang="hu">${ws.map((w, i) => i === k ? `<span class="gap" aria-label="Lücke">&nbsp;</span>${esc(w.slice(clean(w).length))}` : esc(w)).join(' ')}</span><div class="soft">${esc(it.de)}</div></div></div>`;
    options(box, btn, [right, ...wrong].map(w => ({ label: w, val: w })), right);
  },
  quiz(e, box, btn) {
    const q = e.quiz; box.innerHTML = `<div class="kick">${e.story ? '📖 Zur Geschichte' : '📒 Grammatik'}</div><h1>${esc(q.q)}</h1>`;
    options(box, btn, q.o.map(x => ({ label: x, val: x })), q.o[0], { sol: q.o[0], why: q.w });
  },
  match(e, box, btn) {
    box.innerHTML = '<h1>Finde die Paare</h1><div class="pairs"></div>'; $('.lfoot').style.visibility = 'hidden';
    const g = $('.pairs', box), a = shuffle(e.its), b = shuffle(e.its); let sel = null, left = e.its.length;
    a.forEach((x, i) => [[x, 'hu'], [b[i], 'de']].forEach(([y, k]) => {
      const o = el(`<button class="opt" lang="${k}">${esc(y[k])}</button>`); o.onclick = () => {
        if (k === 'hu') say(y.id, y.hu);
        if (!sel || sel.k === k) { sel?.o.classList.remove('sel'); sel = { o, y, k }; o.classList.add('sel'); return; }
        const p = sel; sel = null; p.o.classList.remove('sel');
        if (p.y === y) { [p.o, o].forEach(z => { z.classList.add('gone'); z.disabled = true; }); beep('ok'); if (!--left) { L.done++; setTimeout(() => L && L.q[L.i] === e && next(), 550); } }
        else { beep('no'); [p.o, o].forEach(z => { z.classList.add('wrong', 'shake'); setTimeout(() => z.classList.remove('wrong', 'shake'), 400); }); }
      }; g.append(o);
    }));
  },
  story(e, box, btn) {
    const u = e.u; let i = 0; box.innerHTML = `<div class="kick">📖 Geschichte</div><h1>${esc(u.story.title)}</h1><div id="lines"></div><p class="soft">Tipp auf einen Satz, um die Übersetzung zu sehen.</p>`;
    const add = () => { const l = u.lines[i++], n = el(`<div class="line">${spk()}<div class="b"><div class="who">${esc(l.who)}</div><div lang="hu">${esc(l.hu)}</div><div class="d" hidden>${esc(l.de)}</div></div></div>`); bindSpk(n, l); $('.b', n).onclick = () => { const d = $('.d', n); d.hidden = !d.hidden; }; $('#lines').append(n); say(l.id, l.hu); n.scrollIntoView({ block: 'center', behavior: 'smooth' }); btn.textContent = i < u.lines.length ? 'Weiter' : 'Zu den Fragen'; };
    btn.disabled = false; btn.onclick = () => i < u.lines.length ? add() : (L.done++, next()); add();
  },
  speak(e, box, btn) {
    const it = e.it; box.innerHTML = `<h1>Sprich es nach</h1><div class="say">${muff('grumpy')}<div class="bubble"><div class="row">${spk()}<span lang="hu">${esc(it.hu)}</span></div><div class="soft">${esc(it.de)}</div></div></div><div class="center"><button class="btn small" id="rec">🎙️ Aufnehmen</button><div id="cmp" style="margin-top:20px" hidden><p>Vergleich dich mit dem Original:</p><div class="listen"><button class="btn small ghost" id="mine">▶️ Du</button><button class="btn small ghost" id="orig">▶️ Original</button></div><p class="soft">Und, wie war’s?</p><div class="grid"><button class="btn ghost" id="meh">Nochmal</button><button class="btn" id="good">Passt!</button></div></div></div>`;
    bindSpk(box, it); say(it.id, it.hu); btn.hidden = true;
    const skip = el('<button class="link">Kann gerade nicht sprechen</button>'); $('#sub').append(skip); skip.onclick = () => { stopRec(); next(); };
    const rb = $('#rec', box); let url;
    rb.onclick = async () => {
      if (REC) return stopRec(); hush(); rb.disabled = true;
      try {
        const st = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!L || L.q[L.i] !== e) return st.getTracks().forEach(t => t.stop());
        const m = new MediaRecorder(st), parts = []; m.ondataavailable = x => parts.push(x.data);
        m.onstop = () => { st.getTracks().forEach(t => t.stop()); clearTimeout(m.tm); REC = null; if (!L || L.q[L.i] !== e) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(parts, { type: m.mimeType })); rb.textContent = '🎙️ Neu aufnehmen'; rb.classList.remove('red'); $('#cmp', box).hidden = false; };
        REC = m; m.start(); m.tm = setTimeout(stopRec, 8000); rb.textContent = '⏹️ Stopp'; rb.classList.add('red');
      } catch { toast('Kein Zugriff aufs Mikrofon. Dann sprich es einfach laut.'); $('#cmp', box).hidden = false; $('#mine', box).disabled = true; }
      rb.disabled = false;
    };
    $('#mine', box).onclick = () => { if (!url) return; playSeq++; player.src = url; player.playbackRate = player.defaultPlaybackRate = 1; player.play().catch(() => { }); }; $('#orig', box).onclick = () => say(it.id, it.hu);
    $('#meh', box).onclick = () => { say(it.id, it.hu, true); }; $('#good', box).onclick = () => { stopRec(); day().spoken++; L.done++; save(); beep('ok'); next(); };
  }
};
let REC = null; function stopRec() { if (REC && REC.state !== 'inactive') REC.stop(); }

/* ---------- Ende einer Runde ---------- */
function finish() {
  const n = L.node, d = day(), scored = L.right + L.wrong, perfect = scored > 2 && L.wrong === 0, failed = L.kind === 'test' && L.wrong > 3;
  const xp = failed ? 5 : ({ lesson: 10, story: 10, test: 20, review: 10 }[L.kind]) + Math.min(10, L.bonus) + (perfect ? 5 : 0), firstTime = n && !S.done[n.id];
  const pap = failed ? 0 : L.kind === 'test' && firstTime ? 20 : 5;
  S.xp += xp; S.paprika += pap; d.xp += xp; d.sessions++; if (perfect) d.perfect++; if (L.kind === 'review') { d.review++; setHearts(5); }
  if (n && !failed) S.done[n.id] = (S.done[n.id] || 0) + 1;
  const newDay = bumpStreak(), won = claimQuests(), ach = claimAch(); save();
  const min = Math.max(1, Math.round((Date.now() - L.t0) / 6e4)), acc = scored ? Math.round(L.right / scored * 100) : 100;
  hush(); L.root.remove(); L = null; document.body.style.overflow = '';
  const pages = [`<div>${muff(failed ? 'angry' : 'happy')}</div><h1>${failed ? 'Knapp daneben. Büdös vagy!' : pick(perfect ? ['Fehlerfrei. Muff ist fassungslos.', 'Tökéletes! Perfekt!'] : ['Geschafft!', 'Kész! Fertig!', 'Nem rossz, te muff!'])}</h1><p>${failed ? 'Mehr als drei Fehler. Üb kurz und versuch es nochmal.' : n?.type === 'test' ? `„${esc(n.u.title)}“ ist bestanden. Die Erinnerung liegt jetzt in deinem Profil.` : ''}</p><div class="grid"><div class="card num" style="margin:0"><b>⚡ ${xp}</b><span class="soft">XP</span></div><div class="card num" style="margin:0"><b>🌶️ ${pap}</b><span class="soft">Paprika</span></div><div class="card num" style="margin:0"><b>🎯 ${acc} %</b><span class="soft">auf Anhieb richtig</span></div><div class="card num" style="margin:0"><b>⏱️ ${min} min</b><span class="soft">gelernt</span></div></div>`];
  if (newDay) pages.push(`<div style="font-size:96px;line-height:1.2">🔥</div><h1>${S.streak} ${S.streak === 1 ? 'Tag' : 'Tage'} am Stück</h1><p>${S.streak === 1 ? 'Der Anfang ist gemacht. Morgen wieder?' : S.streak === 22 ? 'Länger als Johannes in Brasilien war.' : 'Fünf Minuten am Tag reichen. Bis morgen.'}</p>`);
  if (won.length) pages.push(`<div style="font-size:84px">🎯</div><h1>Aufgabe erledigt</h1>${won.map(w => `<p>✅ ${esc(w)}</p>`).join('')}<p class="soft">Die Paprika sind auf deinem Konto.</p>`);
  ach.forEach(a => pages.push(`<div style="font-size:90px">${a[1]}</div><h1>${esc(a[2])}</h1><p>${esc(a[3])}</p><p class="soft">Neuer Erfolg, dazu 🌶️ 15.</p>`));
  if (!failed) { confetti(); beep('win'); } else beep('no');
  tab = 'pfad'; screens(pages, () => render());
}
function screens(pages, end, labels = []) {
  let i = 0; const f = el('<div class="full"></div>'); document.body.append(f);
  const show = () => { f.innerHTML = `<div class="mid">${pages[i]}</div><button class="btn">${labels[i] || 'Weiter'}</button>`; f.lastElementChild.onclick = () => { if (++i < pages.length) show(); else { f.remove(); end(); } }; f.lastElementChild.focus({ preventScroll: true }); }; show();
}

/* ---------- Tastatur am Laptop ---------- */
document.addEventListener('keydown', e => {
  if (!L || $('.modal')) return;
  if (e.key === 'Enter') { const g = $('#go'); if (e.target.closest('button') && e.target.id !== 'go' && (!g || g.disabled || g.hidden)) return; e.preventDefault(); $('#go')?.click(); }
  else if (/^[1-4]$/.test(e.key) && e.target.tagName !== 'INPUT') $('#ex')?.querySelectorAll('.opts .opt')[e.key - 1]?.click();
});

/* iPhone: Lektion an den sichtbaren Bereich anpassen, damit die Tastatur den Knopf nicht verdeckt */
function fit() { const v = window.visualViewport; if (!L || !v) return; const kb = innerHeight - v.height > 120; Object.assign(L.root.style, kb ? { top: v.offsetTop + 'px', height: v.height + 'px', bottom: 'auto' } : { top: '', height: '', bottom: '' }); L.root.classList.toggle('kb', kb); }
window.visualViewport?.addEventListener('resize', fit); window.visualViewport?.addEventListener('scroll', fit);

/* ---------- Start ---------- */
function onboarding() {
  screens([
    `<div>${muff('grumpy')}</div><h1>Szia, Paula.</h1><p>Ich bin Muff. Wollschwein, Ungar, schlecht gelaunt. Johannes hat mich geschickt, damit du endlich verstehst, was er am Esstisch mit seinen Großeltern redet.</p>`,
    `<div>${muff('happy')}</div><h1>Euer Jahr, auf Ungarisch</h1><p>Du lernst dich durch alles, was ihr zusammen erlebt habt. Von Peter an Neujahr bis Budapest. Fünf Minuten am Tag reichen.</p>`,
    `<div>${muff('angry')}</div><h1>Drei Regeln</h1><p><b>1.</b> Sprich laut mit, auch wenn jemand guckt.</p><p><b>2.</b> Fehler sind okay. Ich beleidige dich trotzdem.</p><p><b>3.</b> Baden-Württemberg ist besser als Bayern.</p>`
  ], () => { S.intro = true; save(); render(); }, ['Szia, Muff', 'Klingt gut', 'Einverstanden']);
}
function installFirst() { // Homescreen-App und Safari haben auf dem iPhone getrennte Speicher
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), app = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!ios || app || S.intro) return false;
  const f = el(`<div class="full"><div class="mid"><div>${muff('grumpy')}</div><h1>Zuerst auf den Homescreen</h1><p>Sonst vergisst dein iPhone irgendwann deinen Fortschritt.</p><div class="card" style="text-align:left"><p><b>1.</b> Tipp in Safari unten auf ••• und dann auf „Teilen“. Bei älteren iPhones ist es direkt das Quadrat mit dem Pfeil.</p><p><b>2.</b> Wähle „Zum Home-Bildschirm“.</p><p><b>3.</b> Öffne „Muff“ von dort und fang an.</p></div></div><button class="link">Trotzdem hier im Browser lernen</button></div>`);
  f.lastElementChild.onclick = () => { f.remove(); onboarding(); }; document.body.append(f); return true;
}
(async () => {
  try { const r = await fetch('aufnahmen.json', { cache: 'no-cache' }); if (r.ok) PACK = { texts: {}, audio: {}, ...await r.json() }; } catch { }
  for (const [id, hu] of Object.entries(PACK.texts)) { const it = ITEMS[id] || UNITS.flatMap(u => u.lines).find(l => l.id === id); if (it) { it.hu = hu; if ('sentence' in it) it.sentence = hu.trim().split(/\s+/).length >= 3; } }
  if (PREVIEW) S.intro = true;
  render(); if (!S.intro && !installFirst()) onboarding();
  navigator.storage?.persist?.(); if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => r.active.postMessage('audio')).catch(() => { });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !L && !$('.full') && !$('.modal')) render(false); });
})();
