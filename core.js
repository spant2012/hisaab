/* Shared helpers: state, formatting, sound, coins, badges, toasts. */
(() => {
const H = window.H = window.H || {};
H.$ = (s, r = document) => r.querySelector(s);
H.$$ = (s, r = document) => [...r.querySelectorAll(s)];
H.num = n => Math.round(n).toLocaleString('en-IN');
H.npr = n => 'NPR ' + Math.round(Math.abs(n)).toLocaleString('en-IN');
H.sgn = n => n > 0 ? '+ ' + H.npr(n) : n < 0 ? '− ' + H.npr(n) : 'No change';
H.pct = (n, d = 1) => (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toLocaleString('en-IN') + '%';
H.today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
H.dayNo = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

const KEY = 'hisaab.v2';
H.BASE = {coins:0, done:{}, badges:{}, sound:true, streak:0, last:'', puzzle:{}, tools:{}, used:{}, words:{}, lesson:{}, tool:'emi', theme:'dark', quizBest:0, quizzes:0};
H.load = () => {
 try {
  const v = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (v) return v;
  const old = JSON.parse(localStorage.getItem('hisaab.v1') || 'null');
  if (old) return {coins: old.coins || 0, done: old.done || {}, badges: old.done && old.done.tea ? {tea: H.today()} : {}, sound: old.sound !== false};
 } catch (e) {}
 return {};
};
H.save = () => { try { localStorage.setItem(KEY, JSON.stringify(H.S)); } catch (e) {} };

let ac;
H.tone = ok => {
 if (!H.S.sound) return;
 try {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  const t = ac.currentTime;
  (ok ? [523.25, 659.25, 783.99] : [196, 174.6]).forEach((f, i) => {
   const o = ac.createOscillator(), g = ac.createGain(), s = t + i * (ok ? .07 : .12);
   o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
   g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(ok ? .06 : .04, s + .02);
   g.gain.exponentialRampToValueAtTime(.0001, s + .7);
   o.connect(g).connect(ac.destination); o.start(s); o.stop(s + .75);
  });
 } catch (e) {}
 try { navigator.vibrate && navigator.vibrate(ok ? 18 : [30, 40, 30]); } catch (e) {}
};

H.toast = (t, big) => {
 const box = H.$('#toasts'); if (!box) return;
 const el = document.createElement('div');
 el.className = 'toast' + (big ? ' gold' : '');
 while (box.children.length > 1) box.firstChild.remove();
 el.textContent = t; box.appendChild(el);
 setTimeout(() => el.remove(), 2700);
};
H.reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
H.updateTop = () => {
 const c = H.$('#coinN'); if (!c) return;
 const to = H.S.coins, from = H._coinShown ?? to; H._coinShown = to;
 if (from === to || H.reduced() || Math.abs(to - from) > 5000) { c.textContent = H.num(to); return; }
 cancelAnimationFrame(H._coinRaf); const t0 = performance.now(), dur = 700;
 const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); c.textContent = H.num(Math.round(from + (to - from) * e)); if (k < 1) H._coinRaf = requestAnimationFrame(step); };
 H._coinRaf = requestAnimationFrame(step);
};
/* a glass pill that slides to the active item of a menu */
H._pp = {};
H.slidePill = (box, el) => {
 if (!box) return; const key = box.id || box.className;
 let p = box.querySelector(':scope > .slpill');
 if (!p) { p = document.createElement('span'); p.className = 'slpill'; p.setAttribute('aria-hidden', 'true'); box.prepend(p); const prev = H._pp[key]; if (prev) { p.style.transition = 'none'; Object.assign(p.style, prev); void p.offsetWidth; p.style.transition = ''; } }
 if (!el || !el.offsetWidth) { p.style.opacity = 0; return; }
 const st = {width: el.offsetWidth + 'px', height: el.offsetHeight + 'px', transform: `translate(${el.offsetLeft}px,${el.offsetTop}px)`, opacity: 1};
 Object.assign(p.style, st); H._pp[key] = st;
};
H.gain = n => { H.S.coins += n; H.updateTop(); const c = H.$('#coinpill'); if (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } H.save(); };
H.badge = id => {
 if (H.S.badges[id]) return;
 H.S.badges[id] = H.today();
 const b = H.BADGES.find(x => x.id === id);
 if (b) H.toast('Badge earned: ' + b.name, true);
 H.save();
};

/* A badge medallion, drawn the same everywhere */
H.medal = (id, c) => {
 const icons = {
  tea:'<rect x="29" y="36" width="24" height="20" rx="5" fill="#fff"/><path d="M53 41 q9 0 7 8 q-2 5 -7 4" fill="none" stroke="#fff" stroke-width="3"/><path d="M35 30 q-3 -5 0 -9 M44 30 q3 -5 0 -9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
  bridge:'<path d="M22 52 Q44 26 66 52" fill="none" stroke="#fff" stroke-width="4"/><path d="M20 54 H68" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M30 44 V54 M44 38 V54 M58 44 V54" stroke="#fff" stroke-width="2.5"/>',
  cross:'<path d="M24 38 H58 M50 30 L58 38 L50 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 52 H30 M38 44 L30 52 L38 60" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  journal:'<rect x="26" y="24" width="30" height="40" rx="4" fill="#fff"/><path d="M32 34 H50 M32 41 H50 M32 48 H44" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round"/><path d="M62 26 L50 56 L47 60 L48 55 L59 25Z" fill="#f1a637" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>',
  rock:'<circle cx="40" cy="40" r="13" fill="none" stroke="#fff" stroke-width="5"/><path d="M50 50 L62 62" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M34 40 h12 M40 34 v12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  bazaar:'<path d="M22 36 L44 22 L66 36Z" fill="#fff"/><path d="M26 36 V62 H62 V36" fill="none" stroke="#fff" stroke-width="4"/><path d="M36 62 V48 H52 V62" fill="#fff"/><path d="M22 36 q5 6 11 0 q5 6 11 0 q5 6 11 0 q5 6 11 0" fill="none" stroke="#fff" stroke-width="3"/>',
  factory:'<path d="M22 64 V40 L34 48 V40 L46 48 V30 H56 V64Z" fill="#fff"/><rect x="58" y="22" width="8" height="42" fill="#fff"/><path d="M62 18 q4 -6 10 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="28" y="54" width="6" height="6" fill="' + c + '"/><rect x="40" y="54" width="6" height="6" fill="' + c + '"/>',
  summit:'<path d="M18 64 L38 32 L46 44 L54 30 L70 64Z" fill="#fff"/><path d="M54 30 V14" stroke="#f1a637" stroke-width="3"/><path d="M54 14 L66 18 L54 22Z" fill="#f1a637"/>',
  puzzle:'<path d="M30 30 h10 a5 5 0 1 1 8 0 h10 v10 a5 5 0 1 1 0 8 v10 h-28z" fill="#fff"/>',
  streak3:'<path d="M44 24 C54 36 58 42 52 54 C48 62 38 62 35 54 C32 46 40 42 38 34 C44 38 46 32 44 24Z" fill="#fff"/>',
  tools:'<rect x="28" y="24" width="32" height="40" rx="6" fill="#fff"/><rect x="33" y="29" width="22" height="9" rx="2" fill="' + c + '"/><g fill="' + c + '"><circle cx="37" cy="46" r="2.6"/><circle cx="44" cy="46" r="2.6"/><circle cx="51" cy="46" r="2.6"/><circle cx="37" cy="55" r="2.6"/><circle cx="44" cy="55" r="2.6"/><circle cx="51" cy="55" r="2.6"/></g>',
  words:'<path d="M24 30 Q34 26 44 31 Q54 26 64 30 V60 Q54 56 44 61 Q34 56 24 60Z" fill="#fff"/><path d="M44 31 V61" stroke="' + c + '" stroke-width="2"/>'
 };
 return '<svg viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="42" fill="' + c + '"/><circle cx="44" cy="44" r="34" fill="none" stroke="#ffffff77" stroke-width="2"/><path d="M14 30 A34 34 0 0 1 60 12" fill="none" stroke="#ffffff55" stroke-width="3" stroke-linecap="round"/>' + (icons[id] || '') + '</svg>';
};

H.advisor = (title, text) => '<details class="advisor"><summary><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#103f39"/><path d="M13 30 L22 13 L31 30" fill="none" stroke="#f1a637" stroke-width="3" stroke-linejoin="round"/><path d="M17 24 H27" stroke="#f1a637" stroke-width="3"/></svg><b>' + title + '</b><i aria-hidden="true"></i></summary><p>' + text + '</p></details>';


/* Indian/Nepali number words: 500000 -> "5 lakh" */
H.inWords = n => {
 n = Math.round(+n || 0); if (n < 1000) return '';
 const f = (v, u) => (Math.round(v * 100) / 100).toLocaleString('en-IN', {maximumFractionDigits: 2}) + ' ' + u;
 if (n >= 1e7) return f(n / 1e7, 'crore');
 if (n >= 1e5) return f(n / 1e5, 'lakh');
 return f(n / 1e3, 'thousand');
};
})();
