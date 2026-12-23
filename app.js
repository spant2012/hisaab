/* Router, trail map, home, glossary, progress and start-up. */
(() => {
const H = window.H;
const A = H.acts = H.acts || {};
const $ = H.$;
H.BADGES.find(b => b.id === 'words').how = 'Mark ten words as learned';
const CAT = {Basics:'Basics', Records:'Records', 'Year end':'Year end', Cost:'Cost and decisions', Money:'Personal money', Expert:'Tax, audit, analysis'};

const status = i => {
 const s = H.STOPS[i];
 if (H.S.done[s.id]) return 'done';
 const prevDone = i === 0 || H.S.done[H.STOPS[i - 1].id];
 if (prevDone) return s.built ? 'open' : 'soon';
 return 'locked';
};
const stateLabel = (i, st) => ({done:'Finished. Play again any time', open:'Open now', soon:'Being built next', locked:'Opens after ' + (H.STOPS[i - 1] || {}).name})[st];

/* ---------- map ---------- */
function trailPath(p) {
 let d = `M${p[0].x} ${p[0].y}`;
 for (let i = 0; i < p.length - 1; i++) {
  const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
  d += ` C${b.x + (c.x - a.x) / 5} ${b.y + (c.y - a.y) / 5} ${c.x - (e.x - b.x) / 5} ${c.y - (e.y - b.y) / 5} ${c.x} ${c.y}`;
 }
 return d;
}
const tree = (x, y, s) => `<g><rect x="${x - 1.4 * s}" y="${y}" width="${2.8 * s}" height="${6 * s}" fill="#5b3b22"/><path d="M${x} ${y - 18 * s} L${x + 8 * s} ${y + 1} L${x - 8 * s} ${y + 1}Z" fill="var(--tree)"/><path d="M${x} ${y - 18 * s} L${x + 8 * s} ${y + 1} L${x + 1.5 * s} ${y + 1}Z" fill="#00000026"/></g>`;
/* ---------- hero landscape + trail list ---------- */
const PTS = [[326,362],[468,340],[364,322],[480,292],[384,262],[470,230],[400,196],[432,150]];
function curve(p) {
 let d = `M${p[0][0]} ${p[0][1]}`;
 for (let i = 0; i < p.length - 1; i++) {
  const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
  d += ` C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
 }
 return d;
}
const pine = (x, y, s, f) => `<path d="M${x} ${y - 22 * s} L${x + 7 * s} ${y - 8 * s} L${x + 4 * s} ${y - 8 * s} L${x + 9 * s} ${y} L${x - 9 * s} ${y} L${x - 4 * s} ${y - 8 * s} L${x - 7 * s} ${y - 8 * s}Z" fill="${f}"/>`;
function drawMap() {
 const dots = H.STOPS.map((s, i) => {
  const st = status(i), [x, y] = PTS[i];
  if (st === 'done') return `<circle cx="${x}" cy="${y}" r="5" fill="#f1a637"/>`;
  if (st === 'open') return `<circle class="glow" cx="${x}" cy="${y}" r="9" fill="#f1a637" opacity=".35"/><circle cx="${x}" cy="${y}" r="6.5" fill="#fff" stroke="#f1a637" stroke-width="3"/>`;
  return `<circle cx="${x}" cy="${y}" r="3.6" fill="#ffffff" opacity=".75"/>`;
 }).join('');
 const doneN = H.STOPS.filter(s => H.S.done[s.id]).length;
 const walked = Math.max(1, Math.min(8, doneN + 1));
 const trees = [[40,372,1.1],[62,380,.8],[120,396,1],[214,404,.9],[600,392,1.1],[626,384,.8],[700,404,1.2],[744,396,.9],[560,410,.8],[268,416,.7]].map(t => pine(t[0], t[1], t[2], 'var(--tree)')).join('');
 $('#map').innerHTML = `<defs>
  <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset=".75" stop-color="var(--sky2)"/></linearGradient>
  <radialGradient id="hsun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="var(--orb)" stop-opacity=".9"/><stop offset=".35" stop-color="var(--orb)" stop-opacity=".35"/><stop offset="1" stop-color="var(--orb)" stop-opacity="0"/></radialGradient>
  <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky2)" stop-opacity="0"/><stop offset="1" stop-color="var(--sky2)" stop-opacity=".85"/></linearGradient>
  <linearGradient id="peak" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--far)"/><stop offset="1" stop-color="var(--far2)"/></linearGradient>
  <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--h2)"/><stop offset="1" stop-color="var(--h3)"/></linearGradient>
 </defs>
 <rect width="800" height="440" fill="url(#hsky)"/>
 <circle cx="590" cy="120" r="120" fill="url(#hsun)"/><circle cx="590" cy="120" r="26" fill="var(--orb)"/>
 <g fill="var(--star)">${[[60,40],[150,70],[230,30],[700,50],[760,110],[520,40],[330,60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>
 <g class="clouds" fill="#ffffff" opacity=".55"><ellipse cx="150" cy="110" rx="60" ry="9"/><ellipse cx="190" cy="102" rx="34" ry="8"/><ellipse cx="660" cy="190" rx="70" ry="8"/></g>
 <path d="M0 250 L70 210 L130 226 L200 170 L260 196 L330 150 L380 172 L432 118 L476 160 L520 146 L590 196 L650 176 L720 214 L800 190 V440 H0Z" fill="url(#peak)" opacity=".9"/>
 <path d="M432 118 L418 140 L428 136 L434 146 L442 134 L452 142Z M200 170 L190 184 L198 181 L204 188 L210 182Z M330 150 L320 164 L328 161 L334 168 L340 161Z" fill="var(--snow)"/>
 <path d="M432 118 L476 160 L462 158 L446 140 L442 134Z" fill="#00000012"/>
 <rect y="170" width="800" height="110" fill="url(#haze)"/>
 <path d="M0 300 C120 262 230 286 330 270 C430 254 520 280 620 262 C700 248 760 258 800 252 V440 H0Z" fill="var(--h1)"/>
 <path d="M0 352 C140 322 260 350 400 336 C540 322 660 346 800 326 V440 H0Z" fill="url(#fg)"/>
 <path d="M0 406 C160 388 330 410 480 398 C620 388 720 404 800 396 V440 H0Z" fill="var(--h3)"/>
 <path d="M520 352 C560 342 640 344 690 352 C650 362 560 364 520 352Z" fill="var(--lake)" opacity=".85"/><path d="M548 352 H600 M620 355 H664" stroke="#ffffff88" stroke-width="1.5" stroke-linecap="round"/>
 ${trees}
 <path d="${curve(PTS)}" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
 <path d="${curve(PTS.slice(0, walked))}" fill="none" stroke="#f1a637" stroke-width="2.5" stroke-linecap="round" opacity=".9"/>
 ${dots}
 <path d="M432 118 V96" stroke="#5b3b22" stroke-width="1.6"/><path d="M432 96 L446 100 L432 104Z" fill="#e0543f"/>`;
}
function drawTrail() {
 $('#trailList').innerHTML = H.STOPS.map((s, i) => {
  const st = status(i);
  const note = st === 'done' ? 'Finished' : st === 'open' ? (H.S.lesson[s.id] && H.S.lesson[s.id].scene > 0 ? 'In progress' : 'Open now') : st === 'soon' ? 'Coming soon' : 'Locked';
  return `<li class="tl ${st}"><button data-act="stop" data-id="${s.id}"><span class="node" aria-hidden="true">${st === 'done' ? '<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : i + 1}</span><span class="tx"><b>${s.name}</b><span>${s.line}</span></span><em>${note}</em></button></li>`;
 }).join('');
}

/* ---------- home ---------- */
const ring = (k, t) => { const c = 2 * Math.PI * 26, p = k / t; return `<svg class="ringv" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="32" cy="32" r="26" fill="none" stroke="#f1a637" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" fill="var(--ink)">${k}/${t}</text></svg>`; };
function drawHome() {
 drawMap(); drawTrail();
 const done = H.STOPS.filter(s => H.S.done[s.id]).length;
 const nextI = H.STOPS.findIndex((s, i) => status(i) === 'open');
 const soonI = H.STOPS.findIndex((s, i) => status(i) === 'soon');
 const nx = H.STOPS[nextI];
 const inProg = nx && H.S.lesson[nx.id] && H.S.lesson[nx.id].scene > 0;
 const label = nx ? (inProg ? 'Carry on' : done ? 'Next stop' : 'First stop') : done === 8 ? 'Trail complete' : 'Next stop opens soon';
 const name = nx ? nx.name : done === 8 ? 'Summit reached' : H.STOPS[soonI] ? H.STOPS[soonI].name : 'The Summit';
 $('#cont').innerHTML = `<div class="controw">${ring(done, 8)}<div><div class="muted small">${label}</div><h3>${name}</h3></div></div>
  ${nx ? `<a class="go" href="#play-${nx.id}">${inProg ? 'Continue' : 'Start'}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>` : done === 8 ? `<a class="go" href="#progress">See your badges</a>` : `<button class="go" disabled>Coming soon</button>`}
  <p class="muted small meta">${H.num(H.S.coins)} coins · ${H.S.streak} ${H.S.streak === 1 ? 'day' : 'days in a row'}</p>`;
 const d = H.dayNo(), p = H.S.puzzle && H.S.puzzle.day === d ? H.S.puzzle : null, solved = p && p.solved;
 const g = H.GLOSS[(d * 7) % H.GLOSS.length];
 $('#doors').innerHTML = `
  <button class="door" data-act="openpuz"><span class="dic">${H.medal('puzzle', '#e0543f')}</span><span><b>Today's puzzle</b><span>${solved ? 'Solved. A new one arrives tomorrow' : 'One question, 20 coins'}</span></span></button>
  <button class="door" data-act="quizopen"><span class="dic">${H.medal('summit', '#14a3b8')}</span><span><b>Quick quiz</b><span>${H.S.quizzes ? 'Best score ' + H.S.quizBest + ' of 5' : 'Five questions, mixed topics'}</span></span></button>
  <a class="door" href="#tools"><span class="dic">${H.medal('tools', '#8a5cc2')}</span><span><b>Money tools</b><span>Loans, savings, VAT, break-even</span></span></a>
  <a class="door" href="#words" data-act="wordof" data-w="${g[0]}"><span class="dic">${H.medal('words', '#2b7fb3')}</span><span><b>Word of the day</b><span>${g[0]}</span></span></a>
  <a class="door" href="#expert"><span class="dic">${H.medal('rock', '#6d5dfc')}</span><span><b>Expert practice</b><span>Ratio case study and exam-style questions</span></span></a>
  <a class="door" href="#sheets"><span class="dic">${H.medal('journal', '#0e9f8f')}</span><span><b>Worksheets for class</b><span>Printable A4 sheets with answers</span></span></a>
  ${H.isStandalone && H.isStandalone() ? '' : `<button class="door" data-act="install"><span class="dic appdic">${H.appIcon()}</span><span><b>Get the app</b><span>Keep it on your home screen, works offline</span></span></button>`}`;
 $('#principle').textContent = H.PRINCIPLES[d % H.PRINCIPLES.length];
}

function drawPuzzle() {
 const box = $('#puzzle'); if (!box) return;
 const d = H.dayNo(), q = H.PUZ[d % H.PUZ.length];
 let p = H.S.puzzle; if (p.day !== d) p = H.S.puzzle = {day:d, pick:null, first:true, solved:false};
 const ok = p.solved;
 box.innerHTML = `<div class="state">Today's puzzle · 20 coins on the first try</div>
 <div class="q" style="font-size:19px">${q.q}</div>
 <div class="opts" style="grid-template-columns:minmax(0,1fr)">${q.o.map((o, i) => `<button class="opt ${p.pick !== null ? (i === q.a && ok ? 'right' : i === p.pick && !ok ? 'wrong' : '') : ''}" data-act="puz" data-v="${i}" ${ok ? 'disabled' : ''}>${o}</button>`).join('')}</div>
 ${p.pick !== null ? `<div class="fb ${ok ? 'ok' : 'no'}" role="status"><b>${ok ? (p.first ? 'Solved, +20 coins' : 'Solved') : 'Not quite. Try again'}</b>${ok ? q.why + ' A new puzzle arrives tomorrow.' : ''}</div>` : ''}`;
}
A.openpuz = () => {
 $('#sheet').innerHTML = `<div class="scrim" data-act="close"><div class="sheet" role="dialog" aria-modal="true" aria-label="Today's puzzle"><div id="puzzle"></div><div class="row"><button class="ghost" data-act="close">Close</button></div></div></div>`;
 drawPuzzle(); const f = $('#sheet .opt:not([disabled])') || $('#sheet .ghost'); f && f.focus();
};
A.puz = el => {
 const d = H.dayNo(), q = H.PUZ[d % H.PUZ.length], p = H.S.puzzle, i = +el.dataset.v;
 p.pick = i; const ok = i === q.a; H.tone(ok);
 if (ok) { p.solved = true; if (p.first) H.gain(20); H.badge('puzzle'); } else p.first = false;
 drawPuzzle(); H.save();
};
A.wordof = el => { gq = el.dataset.w; gc = 'All'; };

/* ---------- quick quiz ---------- */
let qz = null;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sheet = (label, html) => { $('#sheet').innerHTML = `<div class="scrim" data-act="close"><div class="sheet" role="dialog" aria-modal="true" aria-label="${label}">${html}</div></div>`; };
A.quizopen = () => {
 const today = H.dayNo() % H.PUZ.length;
 qz = {list: shuffle(H.PUZ.map((_, i) => i).filter(i => i !== today)).slice(0, 5), i: 0, score: 0, pick: null};
 drawQuiz();
};
function drawQuiz() {
 if (qz.i >= qz.list.length) {
  const s = qz.score, best = s > H.S.quizBest; H.S.quizzes = (H.S.quizzes || 0) + 1; if (best) H.S.quizBest = s; H.save();
  const msg = s === 5 ? 'A perfect round.' : s >= 3 ? 'Nicely done.' : 'Every round teaches something.';
  sheet('Quick quiz', `<div class="qzend"><div class="qzscore"><b>${s}</b><span>of 5</span></div><h3>${msg}</h3><p class="muted">${best && H.S.quizzes > 1 ? 'That is your new best score. ' : ''}You earned ${s * 5} coins.</p></div><div class="row"><button class="ghost" data-act="close">Close</button><button class="go" data-act="quizopen">Play again</button></div>`);
  return;
 }
 const q = H.PUZ[qz.list[qz.i]], picked = qz.pick !== null, ok = picked && qz.pick === q.a;
 sheet('Quick quiz', `<div class="qzhead"><span>Question ${qz.i + 1} of 5</span><span>${qz.score} right</span></div>
  <div class="dots">${qz.list.map((_, i) => `<i class="${i <= qz.i ? 'on' : ''}"></i>`).join('')}</div>
  <div class="q" style="font-size:19px">${q.q}</div>
  <div class="opts" style="grid-template-columns:minmax(0,1fr)">${q.o.map((o, i) => `<button class="opt ${picked ? (i === q.a ? 'right' : i === qz.pick ? 'wrong' : '') : ''}" data-act="qzpick" data-v="${i}" ${picked ? 'disabled' : ''}>${o}</button>`).join('')}</div>
  ${picked ? `<div class="fb ${ok ? 'ok' : 'no'}" role="status"><b>${ok ? 'Right' : 'Not this time'}</b>${q.why}</div><div class="row"><button class="go" data-act="qznext">${qz.i === 4 ? 'See your score' : 'Next question'}</button></div>` : `<div class="row"><button class="ghost" data-act="close">Close</button></div>`}`);
 const f = $('#sheet .opt:not([disabled])') || $('#sheet .go'); f && f.focus();
}
A.qzpick = el => { const q = H.PUZ[qz.list[qz.i]]; qz.pick = +el.dataset.v; const ok = qz.pick === q.a; H.tone(ok); if (ok) { qz.score++; H.gain(5); } drawQuiz(); };
A.qznext = () => { qz.i++; qz.pick = null; drawQuiz(); };

/* ---------- flashcards ---------- */
let fc = null;
A.fcopen = () => {
 const pool = H.GLOSS.filter(g => gc === 'All' || g[3] === gc), fresh = pool.filter(g => !H.S.words[g[0]]);
 fc = {list: shuffle(fresh.length ? fresh : pool).slice(0, 12), i: 0, flip: false, known: 0};
 drawFC();
};
function drawFC() {
 if (fc.i >= fc.list.length) { sheet('Flashcards', `<div class="qzend"><div class="qzscore"><b>${fc.known}</b><span>of ${fc.list.length}</span></div><h3>Words you knew</h3><p class="muted">Words you marked are saved as learned in the glossary.</p></div><div class="row"><button class="ghost" data-act="close">Close</button><button class="go" data-act="fcopen">New set</button></div>`); return; }
 const g = fc.list[fc.i];
 sheet('Flashcards', `<div class="qzhead"><span>Card ${fc.i + 1} of ${fc.list.length}</span><span>${CAT[g[3]]}</span></div>
  <button class="fcard ${fc.flip ? 'flip' : ''}" data-act="fcflip" aria-label="${fc.flip ? 'Show the word' : 'Show the meaning'}"><span class="fin"><span class="ff"><b>${g[0]}</b><small>Tap to see the meaning</small></span><span class="fb2"><b>${g[0]}</b><span>${g[1]}</span><em>${g[2]}</em></span></span></button>
  <div class="row fcrow"><button class="ghost" data-act="fcnext" data-k="0">Not yet</button><button class="go" data-act="fcnext" data-k="1">I know it</button></div>`);
}
A.fcflip = () => { fc.flip = !fc.flip; H.$('#sheet .fcard').classList.toggle('flip', fc.flip); };
A.fcnext = el => {
 if (el.dataset.k === '1') { const w = fc.list[fc.i][0]; if (!H.S.words[w]) { H.S.words[w] = 1; if (Object.keys(H.S.words).length === 10) H.badge('words'); } fc.known++; H.tone(true); }
 fc.i++; fc.flip = false; H.save(); drawFC(); if (H.current === 'words') drawTerms();
};

/* ---------- sheet ---------- */
A.stop = el => {
 const i = H.STOPS.findIndex(s => s.id === el.dataset.id), s = H.STOPS[i], st = status(i);
 const can = s.built && st !== 'locked';
 $('#sheet').innerHTML = `<div class="scrim" data-act="close"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="shT">
  <div class="state">Stop ${i + 1} of 8 · ${stateLabel(i, st)}</div><h2 id="shT">${s.name}</h2><p class="muted">${s.line}</p>
  <ul>${s.topics.map(t => `<li>${t}</li>`).join('')}</ul>
  <div class="row"><button class="ghost" data-act="close">Close</button>${can ? `<a class="go" href="#play-${s.id}" data-act="close">${st === 'done' ? 'Play again' : 'Play this stop'}</a>` : `<button class="go" disabled>${st === 'soon' ? 'Coming soon' : 'Not open yet'}</button>`}</div></div></div>`;
 const g = $('#sheet .go:not([disabled])') || $('#sheet .ghost'); g && g.focus();
};
A.close = (el, e) => { if (el.classList.contains('scrim') && e.target !== el) return; $('#sheet').innerHTML = ''; if (H.current === 'trail') drawHome(); };

/* ---------- glossary ---------- */
let gq = '', gc = 'All';
function drawWords() {
 const cats = ['All', ...Object.keys(CAT)];
 $('#gcats').innerHTML = cats.map(c => `<button data-act="gcat" data-c="${c}" aria-pressed="${c === gc}">${c === 'All' ? 'All words' : CAT[c]}</button>`).join('');
 drawTerms();
 requestAnimationFrame(() => H.slidePill($('#gcats'), $('#gcats [aria-pressed=true]')));
}
function drawTerms() {
 const q = gq.trim().toLowerCase();
 const list = H.GLOSS.filter(g => (gc === 'All' || g[3] === gc) && (!q || (g[0] + ' ' + g[1]).toLowerCase().includes(q))).sort((a, b) => a[0].localeCompare(b[0]));
 const learned = Object.keys(H.S.words).length;
 $('#wcount').textContent = `${list.length} ${list.length === 1 ? 'word' : 'words'} · ${learned} learned`;
 const openAll = q && list.length <= 3;
 $('#terms').innerHTML = list.length ? list.map(g => { const k = H.S.words[g[0]]; return `<details class="term" ${openAll ? 'open' : ''}><summary><span><b>${g[0]}</b><small>${CAT[g[3]]}</small></span>${k ? '<em class="got">Learned</em>' : ''}</summary><p>${g[1]}</p><p class="ex">${g[2]}</p><button class="ghost" data-act="learn" data-w="${g[0]}" aria-pressed="${!!k}">${k ? 'Learned' : 'I know this'}</button></details>`; }).join('') : `<div class="card"><h3>No word matches "${gq.replace(/[<>&"]/g, '')}"</h3><p class="muted">Try a shorter word, or pick All words.</p></div>`;
}
A.gcat = el => { gc = el.dataset.c; drawWords(); };
A.learn = el => {
 const w = el.dataset.w; H.openWord = w;
 if (H.S.words[w]) delete H.S.words[w]; else { H.S.words[w] = 1; H.tone(true); if (Object.keys(H.S.words).length === 10) H.badge('words'); }
 H.save(); drawTerms(); H.$$('#terms details').forEach(d => { if (d.querySelector('[data-w]').dataset.w === H.openWord) d.open = true; });
};
document.addEventListener('input', e => { if (e.target.id === 'gsearch') { gq = e.target.value; drawTerms(); } });

/* ---------- progress ---------- */
let armed = false;
function drawProgress() {
 const done = H.STOPS.filter(s => H.S.done[s.id]).length, c = 2 * Math.PI * 44, b = Object.keys(H.S.badges).length;
 $('#phero').innerHTML = `<div class="pring"><svg viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="44" fill="none" stroke="#ffffff22" stroke-width="9"/>${done ? `<circle cx="52" cy="52" r="44" fill="none" stroke="#f1a637" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c * done / 8} ${c}" transform="rotate(-90 52 52)"/>` : ''}</svg><div><b>${done}</b><span>of 8</span></div></div>
  <div class="ptext"><h3>${done === 8 ? 'Summit reached' : done ? 'Stops finished' : 'Your walk begins'}</h3><p>${done === 8 ? 'You walked the whole trail.' : 'Next: ' + (H.STOPS.find((s, i) => status(i) === 'open') || H.STOPS[done] || H.STOPS[0]).name}</p></div>
  <div class="pstats">${[[H.num(H.S.coins), 'Coins'], [H.S.streak, H.S.streak === 1 ? 'Day' : 'Days in a row'], [Object.keys(H.S.words).length, 'Words'], [b + '/' + H.BADGES.length, 'Badges']].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
 $('#shelf').innerHTML = H.BADGES.map(x => { const got = H.S.badges[x.id]; return `<div class="bdg ${got ? '' : 'off'}">${H.medal(x.id, x.c)}<b>${x.name}</b><span>${got ? 'Earned' : x.how}</span></div>`; }).join('');
 $('#stoplist').innerHTML = H.STOPS.map((s, i) => {
  const st = status(i);
  const note = st === 'done' ? 'Finished' : st === 'open' ? 'Open now' : st === 'soon' ? 'Coming soon' : 'Locked';
  return `<li class="tl ${st}"><button data-act="stop" data-id="${s.id}"><span class="node" aria-hidden="true">${st === 'done' ? '<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : i + 1}</span><span class="tx"><b>${s.name}</b><span>${s.topics.length} topics</span></span><em>${note}</em></button></li>`;
 }).join('');
 $('#wipe').textContent = armed ? 'Tap again to erase everything' : 'Start over';
}
A.wipe = () => {
 if (!armed) { armed = true; drawProgress(); setTimeout(() => { armed = false; if (H.current === 'progress') drawProgress(); }, 4000); return; }
 armed = false; const snd = H.S.sound; H.S = structuredClone(H.BASE); H.S.sound = snd; H.S.streak = 1; H.S.last = H.today(); H.save(); H.updateTop(); drawProgress(); H.toast('Progress erased. A fresh walk begins.');
};

/* ---------- router ---------- */
const VIEWS = ['trail', 'lesson', 'tools', 'words', 'progress', 'sheets', 'ws', 'expert'];
function route() {
 let h = location.hash.replace('#', '') || 'trail';
 let view = h, id = null;
 if (h.startsWith('play-')) { id = h.slice(5); const i = H.STOPS.findIndex(s => s.id === id); if (!H.LESSONS[id] || i < 0 || status(i) === 'locked') { view = 'trail'; id = null; } else view = 'lesson'; }
 if (h.startsWith('ws-')) { id = h.slice(3); view = H.WS && H.WS[id] ? 'ws' : 'sheets'; H.wsId = id; }
 if (!VIEWS.includes(view)) view = 'trail';
 H.current = view === 'lesson' ? id : view; document.body.dataset.view = view;
 VIEWS.forEach(v => { const el = $('#v-' + v); el.hidden = v !== view; if (v === view) { el.classList.remove('view'); void el.offsetWidth; el.classList.add('view'); } });
 const tab = ['lesson', 'sheets', 'ws', 'expert'].includes(view) ? 'trail' : view;
 H.$$('[data-nav]').forEach(a => a.dataset.nav === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 H.$$('.tabs [data-nav]').forEach(a => { if (a.dataset.nav === tab && H._lastTab !== tab) { a.classList.toggle('anim', false); void a.offsetWidth; a.classList.toggle('anim', true); } });
 H._lastTab = tab;
 requestAnimationFrame(() => { H.slidePill($('.tabs'), $('.tabs [aria-current=page]')); H.slidePill($('.nav'), $('.nav [aria-current=page]')); });
 $('#sheet').innerHTML = '';
 if (view === 'trail') drawHome();
 if (view === 'lesson') H.renderLesson(id);
 if (view === 'tools') H.renderTools();
 if (view === 'words') { const i = $('#gsearch'); if (i) i.value = gq; drawWords(); }
 if (view === 'progress') drawProgress();
 if (view === 'sheets') H.drawSheets();
 if (view === 'ws') H.drawWS(id);
 if (view === 'expert') H.drawExpert();
 window.scrollTo(0, 0);
 H.save();
}
H.route = route;
A.opentool = el => { H.S.tool = el.dataset.id; H.save(); };
A.sound = () => { H.S.sound = !H.S.sound; drawSound(); H.save(); if (H.S.sound) H.tone(true); };
function drawTheme() {
 const dark = H.S.theme !== 'light', b = $('#themebtn');
 document.documentElement.dataset.theme = dark ? 'dark' : 'light';
 const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#05070d' : '#f6f7fb';
 if (b) { b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');  }
}
A.theme = () => { H.S.theme = H.S.theme === 'light' ? 'dark' : 'light'; document.documentElement.classList.add('themefade'); drawTheme(); H.save(); setTimeout(() => document.documentElement.classList.remove('themefade'), 450); };
function drawSound() { const b = $('#snd'); b.setAttribute('aria-pressed', H.S.sound); b.setAttribute('aria-label', H.S.sound ? 'Sound on' : 'Sound off'); $('#wave').style.display = H.S.sound ? '' : 'none'; $('#mute').style.display = H.S.sound ? 'none' : ''; }

document.addEventListener('click', e => {
 const el = e.target.closest('[data-act]'); if (!el) return;
 const f = A[el.dataset.act]; if (f) f(el, e);
});
document.addEventListener('keydown', e => {
 if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-act][tabindex]:not(button):not(a)')) { e.preventDefault(); const f = A[e.target.dataset.act]; if (f) f(e.target, e); }
 if (e.key === 'Escape' && $('#sheet').innerHTML) $('#sheet').innerHTML = '';
});
addEventListener('hashchange', route);

addEventListener('resize', () => { H.slidePill($('.tabs'), $('.tabs [aria-current=page]')); H.slidePill($('.nav'), $('.nav [aria-current=page]')); H.slidePill($('#toolnav'), $('#toolnav [aria-pressed=true]')); H.slidePill($('#gcats'), $('#gcats [aria-pressed=true]')); });
function start(d) {
 H.S = Object.assign(structuredClone(H.BASE), H.load(), (d && d.S) || {});
 const t = H.today();
 if (H.S.last !== t) {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
  H.S.streak = H.S.last === ys ? H.S.streak + 1 : 1; H.S.last = t;
 }
 if (H.S.streak >= 3) H.badge('streak3');
 H.updateTop(); drawSound(); drawTheme(); route();
 window.claude?.hot?.snapshot?.(() => ({S:H.S}));
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
})();
