/* Playable stops. Each stop is a list of scenes that read from H.S.lesson[id]. */
(() => {
const H = window.H;
H.acts = H.acts || {};
const A = H.acts;
const T = H.TEA, B = H.BRIDGE;

const fresh = {
 tea: () => ({scene:0, biz:{i:0, pick:null, first:true}, sort:{placed:{}, miss:{}, pick:null, msg:null, bad:null}, day:{i:0, jar:T.jar, pick:null, first:true, log:[]}, reveal:false}),
 bridge: () => ({scene:0, tx:{i:0, pick:null, first:true, v:B.start.slice()}, kind:{i:0, pick:null, first:true}}),
 cross: () => ({scene:0, side:{i:0, pick:null, first:true}, tx:{i:0, dr:null, cr:null, checked:false, first:true, posted:0}, bal:{pick:null, first:true}}),
 summit: () => ({scene:0, tax:{i:0, pick:null, first:true}, audit:{i:0, pick:null, first:true}, ratios:{i:0, pick:null, first:true}}),
 factory: () => ({scene:0, kind:{i:0, pick:null, first:true}, behave:{i:0, pick:null, first:true}, steps:{i:0, pick:null, first:true}, be:{n:600, found:false}, order:{i:0, pick:null, first:true}, vars:{i:0, pick:null, first:true}}),
 bazaar: () => ({scene:0, where:{i:0, pick:null, first:true}, nums:{i:0, pick:null, first:true}, adj:{i:0, pick:null, first:true}, bs:{side:{}, checked:false, first:true}}),
 rock: () => ({scene:0, tb:{side:{}, checked:false, first:true}, err:{i:0, pick:null, first:true}, hunt:{pick:null, first:true, fix:null, ffirst:true}, brs:{i:0, pick:null, first:true}}),
 journal: () => ({scene:0, doc:{i:0, pick:null, first:true}, tx:{i:0, dr:null, cr:null, checked:false, first:true, done:0}, comp:{pick:null, first:true}, post:{i:0, pick:null, first:true}})
};
const L = id => (H.S.lesson[id] = H.S.lesson[id] || fresh[id]());

/* ---------- art ---------- */
const stallArt = `<svg class="art" viewBox="0 0 640 300" role="img" aria-label="Maya's tea stall by the lake, with mountains behind">
 <defs><linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient>
 <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lake)"/><stop offset="1" stop-color="#3f86a8"/></linearGradient></defs>
 <rect width="640" height="300" fill="url(#lk)"/><circle cx="540" cy="58" r="26" fill="var(--orb)"/>
 <path d="M0 150 L70 100 L120 124 L210 52 L262 92 L300 70 L360 120 L440 76 L520 126 L640 88 V200 H0Z" fill="var(--far2)"/>
 <path d="M0 160 L90 110 L150 136 L250 40 L330 112 L420 72 L520 124 L640 96 V210 H0Z" fill="var(--far)"/>
 <path d="M250 40 L232 72 L246 66 L254 76 L264 64 L274 72Z M420 72 L408 92 L418 88 L425 94 L432 88Z" fill="var(--snow)"/>
 <rect y="172" width="640" height="40" fill="url(#wat)"/><path d="M30 182 H130 M60 194 H220 M380 188 H560 M470 200 H600" stroke="#ffffff66" stroke-width="2" stroke-linecap="round"/>
 <path d="M520 178 l22 0 l-6 8 h-12z" fill="#d6473a"/><path d="M531 178 v-14" stroke="#5b3b22" stroke-width="2"/>
 <rect y="205" width="640" height="95" fill="var(--h2)"/><rect y="250" width="640" height="50" fill="var(--h3)"/>
 <ellipse cx="325" cy="254" rx="180" ry="8" fill="#00000026"/>
 <rect x="190" y="130" width="270" height="120" rx="6" fill="#c98a4c"/><rect x="190" y="130" width="270" height="10" fill="#00000022"/>
 <path d="M200 150 H450 M200 172 H450 M200 230 H450" stroke="#a86f38" stroke-width="2"/>
 <path d="M175 132 L205 88 H445 L475 132Z" fill="#d6473a"/>
 <path d="M220 88 L205 132 M265 88 L255 132 M310 88 L305 132 M355 88 L355 132 M400 88 L405 132 M440 88 L455 132" stroke="#ffffff99" stroke-width="10"/>
 <path d="M175 132 H475 V138 H175Z" fill="#a8362b"/>
 <rect x="255" y="58" width="140" height="34" rx="9" fill="#fff6e3" stroke="#8a5a2c" stroke-width="3"/>
 <text x="325" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="18" fill="#5a3a1c">Maya's Tea</text>
 <rect x="190" y="190" width="270" height="14" fill="#8a5a2c"/>
 <rect x="230" y="160" width="46" height="30" rx="8" fill="#3c4a52"/><path d="M276 168 q16 -2 18 10" fill="none" stroke="#3c4a52" stroke-width="5"/><rect x="246" y="152" width="14" height="10" rx="3" fill="#3c4a52"/><rect x="236" y="164" width="10" height="20" rx="3" fill="#ffffff33"/>
 <path class="steam" d="M246 148 q-8 -14 0 -26 q8 -12 0 -26" fill="none" stroke="#ffffffcc" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 8"><animate attributeName="stroke-dashoffset" from="0" to="-56" dur="3s" repeatCount="indefinite"/></path>
 <path d="M262 146 q8 -14 0 -26 q-8 -12 0 -24" fill="none" stroke="#ffffffaa" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 8"><animate attributeName="stroke-dashoffset" from="0" to="-56" dur="3.6s" repeatCount="indefinite"/></path>
 ${[330,355,380].map(x=>`<rect x="${x}" y="172" width="16" height="18" rx="3" fill="#ffffffcc"/><rect x="${x+2}" y="178" width="12" height="11" rx="2" fill="#b0702e"/>`).join('')}
 <rect x="418" y="158" width="30" height="32" rx="7" fill="#f1a637" stroke="#c47a0b" stroke-width="2"/><text x="433" y="180" text-anchor="middle" font-size="14" font-weight="800" fill="#5a3a1c">रु</text>
 <rect x="80" y="232" width="90" height="10" rx="3" fill="#8a5a2c"/><rect x="88" y="242" width="8" height="20" fill="#6b4422"/><rect x="154" y="242" width="8" height="20" fill="#6b4422"/>
 <rect x="490" y="232" width="90" height="10" rx="3" fill="#8a5a2c"/><rect x="498" y="242" width="8" height="20" fill="#6b4422"/><rect x="564" y="242" width="8" height="20" fill="#6b4422"/>
 <circle cx="530" cy="194" r="12" fill="#6b4422"/><rect x="516" y="206" width="28" height="28" rx="10" fill="#2f6fd6"/>
 <circle cx="112" cy="198" r="11" fill="#3b2a1f"/><rect x="99" y="209" width="26" height="26" rx="10" fill="#e0543f"/>
</svg>`;

const jarArt = v => {
 const h = Math.max(6, Math.min(100, v / 4500 * 100)) * 1.2;
 return `<svg class="jar" viewBox="0 0 120 150" aria-hidden="true"><rect x="38" y="6" width="44" height="14" rx="4" fill="#c47a0b"/><clipPath id="jc"><path d="M30 22 H90 Q104 30 104 52 V126 Q104 144 86 144 H34 Q16 144 16 126 V52 Q16 30 30 22Z"/></clipPath><path d="M30 22 H90 Q104 30 104 52 V126 Q104 144 86 144 H34 Q16 144 16 126 V52 Q16 30 30 22Z" fill="var(--surface2)"/><rect clip-path="url(#jc)" x="10" y="${144-h}" width="100" height="${h}" fill="#f1a637" style="transition:y .6s,height .6s"/>${[0,1,2,3].map(i=>`<ellipse clip-path="url(#jc)" cx="${34+i*18}" cy="${148-h+8}" rx="9" ry="3.5" fill="#c47a0b"/>`).join('')}<path d="M30 22 H90 Q104 30 104 52 V126 Q104 144 86 144 H34 Q16 144 16 126 V52 Q16 30 30 22Z" fill="none" stroke="var(--muted)" stroke-width="2.5"/><path d="M28 42 V120" stroke="#ffffff99" stroke-width="5" stroke-linecap="round"/></svg>`;
};

/* tilt in degrees; values [A,L,C] */
const scaleArt = (v, tilt) => {
 const t = Math.max(-11, Math.min(11, tilt));
 return `<div class="scalebox"><svg viewBox="0 0 400 200" role="img" aria-label="A balance bridge. Assets on the left, liabilities plus capital on the right">
 <defs><linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lake)"/><stop offset="1" stop-color="#2f6f8f"/></linearGradient></defs>
 <rect y="150" width="400" height="50" rx="0" fill="url(#riv)"/><path d="M40 168 H120 M200 180 H330" stroke="#ffffff55" stroke-width="2" stroke-linecap="round"/>
 <path d="M0 150 Q40 120 90 150Z M310 150 Q360 120 400 150Z" fill="var(--h2)"/>
 <path d="M188 60 L176 150 H224 L212 60Z" fill="#8a5a2c"/><path d="M200 60 L212 60 L224 150 H200Z" fill="#00000022"/>
 <g class="scale-beam" data-t="${t}" style="transform:rotate(0deg)">
  <rect x="40" y="54" width="320" height="12" rx="6" fill="#5b3b22"/>
  <path d="M70 66 L52 104 M70 66 L88 104 M330 66 L312 104 M330 66 L348 104" stroke="var(--muted)" stroke-width="2"/>
  <path d="M38 104 Q70 128 102 104Z" fill="#2f8f7a"/><path d="M298 104 Q330 128 362 104Z" fill="#e0543f"/>
  <g transform="rotate(${-t} 70 96)"><rect x="22" y="72" width="96" height="26" rx="13" fill="var(--surface)"/><text x="70" y="90" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="14" fill="var(--ink)">${H.num(v[0])}</text></g>
  <g transform="rotate(${-t} 330 96)"><rect x="282" y="72" width="96" height="26" rx="13" fill="var(--surface)"/><text x="330" y="90" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="14" fill="var(--ink)">${H.num(v[1] + v[2])}</text></g>
 </g>
 <circle cx="200" cy="60" r="9" fill="#f1a637" stroke="#c47a0b" stroke-width="2"/>
 <text x="70" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="13" fill="var(--ink)">Assets</text>
 <text x="330" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="13" fill="var(--ink)">Liabilities + Capital</text>
 </svg></div>`;
};
const eqTiles = v => `<div class="eq"><div><b>${H.num(v[0])}</b><span>Assets</span></div><div><b>${H.num(v[1])}</b><span>Liabilities</span></div><div><b>${H.num(v[2])}</b><span>Capital</span></div></div>`;

const fb = (ok, first, why, wrongMsg) => `<div class="fb ${ok ? 'ok' : 'no'}" role="status"><b>${ok ? (first ? 'Right, +10 coins' : 'Right') : (wrongMsg || 'Not quite. Try another one')}</b>${ok ? why : ''}</div>`;
const next = (label, act = 'lnext') => `<div class="row"><button class="go" data-act="${act}">${label}</button></div>`;

/* ---------- The Tea Stall ---------- */
const tea = [
 () => `${stallArt}<h2>Maya's tea stall</h2>
 <p>Maya has saved NPR 20,000. She opens a small tea stall by the lake, with a kettle, two benches and a jar for cash.</p>
 <p>Business is good, but her notebook is a mess. She asks you to keep the stall's <b>hisaab</b>: the record of every rupee that comes and goes.</p>${next('Help Maya')}`,
 () => {
  const b = L('tea').biz, q = T.biz[b.i];
  if (!q) return `<h2>Nicely sorted</h2><p>You just used one of the oldest ideas in accounting. The business is treated as its own person, separate from its owner. Maya and her stall keep separate books, even though she runs it.</p>${H.advisor('Advisor\'s note','Accountants call this the business entity concept. It is why a shopkeeper who takes goods home for the family still records it, even though "it\'s my own shop".')}${next('Next game')}`;
  const ok = b.pick === q.a;
  const btn = (v, l) => `<button class="opt ${b.pick ? (v === q.a && ok ? 'right' : v === b.pick && !ok ? 'wrong' : '') : ''}" data-act="tbiz" data-v="${v}" ${ok ? 'disabled' : ''}>${l}</button>`;
  return `<h2>Does it go in the stall's books?</h2><div class="count">Card ${b.i + 1} of ${T.biz.length}</div>
  <div class="q">${q.t}</div><div class="opts">${btn('yes','Yes, record it')}${btn('no','No, leave it out')}</div>
  ${b.pick ? fb(ok, b.first, q.why) : ''}${ok ? next(b.i + 1 < T.biz.length ? 'Next card' : 'Finish', 'tbizn') : ''}`;
 },
 () => {
  const s = L('tea').sort, left = T.items.map((x, i) => i).filter(i => !s.placed[i]), all = !left.length;
  return `<h2>Sort the stall's things</h2>
  <p class="muted">${all ? 'Every item has a home.' : 'Drag each card into a basket, or tap a card and then tap a basket.'}</p>
  ${all ? '' : `<div class="pool">${left.map(i => `<button class="chip ${s.pick === i ? 'sel' : ''}" data-i="${i}">${T.items[i].t}</button>`).join('')}</div>`}
  <div class="bins">${T.bins.map(b => `<button class="bin ${s.bad === b.k ? 'shake' : ''}" data-act="tbin" data-b="${b.k}"><b>${b.n}</b><small>${b.d}</small>${T.items.map((x, i) => s.placed[i] && x.k === b.k ? `<span>${x.t}</span>` : '').join('')}</button>`).join('')}</div>
  ${s.msg ? `<div class="fb ${s.msg.ok ? 'ok' : 'no'}" role="status"><b>${s.msg.title}</b>${s.msg.text}</div>` : ''}
  ${all ? `<div class="callout"><b class="t">Their proper names</b>What the stall owns are its <b>assets</b>. What it owes are its <b>liabilities</b>. What it uses up to run the day are its <b>expenses</b>. Accountants everywhere use these three words.</div>${next('Open the stall for a day')}` : ''}`;
 },
 () => {
  const d = L('tea').day, q = T.day[d.i];
  const jar = `<div class="jarwrap">${jarArt(d.jar)}<div><div class="muted small">Cash in the jar</div><div class="big" id="jarnum">${H.npr(d.jar)}</div><div class="muted small">Started the day with ${H.npr(T.jar)}</div></div></div>`;
  const log = d.log.length ? `<ul class="log">${d.log.map(l => `<li><span>${l.t}</span><b>${H.sgn(l.v)}</b></li>`).join('')}</ul>` : '';
  if (!q) return `<h2>Closing time</h2>${jar}<p>The lake is quiet and the kettle is cool. Let's see how the day went.</p>${next('Count the day')}${log}`;
  const ok = d.pick === q.a;
  return `<h2>A day at the stall</h2><div class="count">Moment ${d.i + 1} of ${T.day.length}. What happens to the cash jar?</div>${jar}
  <div class="q">${q.t}</div>
  <div class="opts">${q.o.map(v => `<button class="opt ${d.pick !== null ? (v === q.a && ok ? 'right' : v === d.pick && !ok ? 'wrong' : '') : ''}" data-act="tday" data-v="${v}" ${ok ? 'disabled' : ''}>${H.sgn(v)}</button>`).join('')}</div>
  ${d.pick !== null ? fb(ok, d.first, q.why, 'Not quite. Look again') : ''}${ok ? next(d.i + 1 < T.day.length ? 'Next moment' : 'Close the stall', 'tdayn') : ''}${log}`;
 },
 () => {
  const sales = 1710, exp = 900, profit = 810, cash = L('tea').day.jar - T.jar;
  const bar = (l, v, c) => `<div class="hbar"><span>${l}</span><div style="width:${Math.max(32, v / sales * 100)}%;background:${c}">${H.npr(v)}</div></div>`;
  const r = L('tea').reveal;
  return `<h2>Maya made a profit of NPR 810</h2>
  <p>Everything she sold is her <b>income</b>. Milk and wages are her <b>expenses</b>. What is left over is <b>profit</b>.</p>
  <div class="bars">${bar('Income', sales, '#237556')}${bar('Expenses', exp, '#e0543f')}${bar('Profit', profit, '#c47a0b')}</div>
  <div class="callout"><b class="t">Wait. The profit is NPR 810, but the jar only grew by NPR ${H.num(cash)}. Where did NPR ${H.num(profit - cash)} go?</b>
  ${r ? `<p style="margin:0">It never came in. The regular who said "I'll pay tomorrow" still owes it. The sale counts today and the cash arrives later.</p>` : `<button class="ghost" data-act="treveal">Show me</button>`}</div>
  ${r ? H.advisor('Advisor\'s note', 'Profit and cash are different things. Many businesses that look profitable on paper close because the cash never arrived. Watch both.') + next('Finish this stop') : ''}`;
 },
 () => `<div class="badgeline">${H.medal('tea', '#f1a637')}<div><h2>Tea Stall keeper</h2><p class="muted" style="margin:6px 0 0">Badge earned, plus 50 coins. You can now tell business money from personal money, and assets, liabilities and expenses apart.</p></div></div>
 <div class="callout"><b class="t">Around the next bend: Balance Bridge</b>Every rupee in the stall came from somewhere. Some came from Maya, some from a lender. That is why the two sides of the bridge always weigh exactly the same. And the NPR 500 Maya took for the gift? It has a name, and it is waiting for you there.</div>
 <div class="row"><button class="ghost" data-act="lreplay">Play again</button><a class="go" href="#play-bridge">Walk to Balance Bridge</a></div>`
];

/* ---------- Balance Bridge ---------- */
const bridge = [
 () => {
  const v = B.start;
  return `${scaleArt(v, 0)}<h2>The bridge that never tips</h2>
  <p>On day one, Maya's stall had NPR 20,000 in cash. All of it came from Maya. So the stall <b>owns</b> 20,000, and it <b>owes</b> that 20,000 to Maya.</p>
  ${eqTiles(v)}
  <div class="callout"><b class="t">Assets = Liabilities + Capital</b>What a business owns always equals what it owes to outsiders plus what it owes to its owner. This is the accounting equation. Your job is to keep the bridge level as Maya's story moves on.</div>${next('Start crossing')}`;
 },
 () => {
  const x = L('bridge').tx, q = B.tx[x.i];
  if (!q) {
   const v = x.v;
   return `${scaleArt(v, 0)}<h2>Six stories, still perfectly level</h2>${eqTiles(v)}
   <p>Check it: ${H.num(v[1])} + ${H.num(v[2])} = ${H.num(v[0])}. Every story changed <b>two</b> numbers, and the bridge never tipped. Accountants call this the <b>dual aspect</b>.</p>
   ${H.advisor('Advisor\'s note','When a set of accounts confuses you, ask two questions about each transaction: what came in, and where did it come from? The answer always has two sides.')}${next('One more game')}`;
  }
  const picked = x.pick !== null ? q.o[x.pick] : null;
  const ok = x.pick === q.a;
  const preview = picked ? x.v.map((n, i) => n + picked.d[i]) : x.v;
  const tilt = picked ? (preview[1] + preview[2] - preview[0]) / 500 : 0;
  return `${scaleArt(ok ? x.v : preview, ok ? 0 : tilt)}
  <div class="count">Story ${x.i + 1} of ${B.tx.length}. Which change keeps the books true?</div>
  <div class="q">${q.t}</div>
  <div class="opts">${q.o.map((o, i) => `<button class="opt ${x.pick !== null ? (i === q.a && ok ? 'right' : i === x.pick && !ok ? 'wrong' : '') : ''}" data-act="bopt" data-v="${i}" ${ok ? 'disabled' : ''}>${o.l}</button>`).join('')}</div>
  ${picked ? fb(ok, x.first, q.why, Math.abs(tilt) > 0.01 ? 'The bridge tipped. Try another' : 'Level, but not the true story. Try another') : ''}
  ${ok ? eqTiles(x.v) + next(x.i + 1 < B.tx.length ? 'Next story' : 'See the bridge', 'boptn') : ''}`;
 },
 () => {
  const k = L('bridge').kind, q = B.kinds[k.i];
  if (!q) return `<h2>You can read both sides now</h2><p>Assets on one side. Liabilities and capital on the other. Every balance sheet in the world, from a tea stall to a bank, is laid out this way.</p>${next('Finish this stop')}`;
  const ok = k.pick === q.a;
  const names = {A:'Asset', L:'Liability', C:'Capital'};
  return `<h2>Which side of the bridge?</h2><div class="count">Item ${k.i + 1} of ${B.kinds.length}</div><div class="q">${q.t}</div>
  <div class="opts">${Object.keys(names).map(v => `<button class="opt ${k.pick ? (v === q.a && ok ? 'right' : v === k.pick && !ok ? 'wrong' : '') : ''}" data-act="bkind" data-v="${v}" ${ok ? 'disabled' : ''}>${names[v]}</button>`).join('')}</div>
  ${k.pick ? fb(ok, k.first, q.why) : ''}${ok ? next(k.i + 1 < B.kinds.length ? 'Next item' : 'Done', 'bkindn') : ''}`;
 },
 () => `<div class="badgeline">${H.medal('bridge', '#2f8f7a')}<div><h2>Bridge builder</h2><p class="muted" style="margin:6px 0 0">Badge earned, plus 50 coins. You know the accounting equation, drawings and the dual aspect.</p></div></div>
 <div class="callout"><b class="t">Around the next bend: Two-Way Crossing</b>Every story you solved had two sides. Accountants gave those two sides names over 500 years ago: debit and credit. Here is a puzzle to carry with you: when Maya's cash goes up, accountants <i>debit</i> it. Why would anyone call more money a debit?</div>
 <div class="row"><button class="ghost" data-act="lreplay">Play again</button><a class="go" href="#play-cross">Walk to Two-Way Crossing</a></div>`
];


/* ---------- Two-Way Crossing ---------- */
const X = H.CROSS;
const crossArt = `<svg class="art" viewBox="0 0 640 280" role="img" aria-label="A river crossing with stepping stones. The left bank is signed Debit, the right bank Credit">
 <defs><linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient>
 <linearGradient id="cr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--lake)"/><stop offset="1" stop-color="#3f86a8"/></linearGradient></defs>
 <rect width="640" height="280" fill="url(#cs)"/>
 <path d="M0 120 L80 70 L140 96 L230 36 L300 92 L380 54 L470 100 L560 60 L640 90 V180 H0Z" fill="var(--far)"/>
 <path d="M230 36 L214 64 L226 58 L233 66 L242 57 L250 63Z M380 54 L368 74 L378 70 L385 76 L392 70Z" fill="var(--snow)"/>
 <path d="M0 150 C120 130 220 150 270 160 L250 280 H0Z" fill="var(--h1)"/>
 <path d="M640 150 C520 132 420 150 370 160 L390 280 H640Z" fill="var(--h1)"/>
 <path d="M270 160 C300 150 340 150 370 160 L390 280 H250Z" fill="url(#cr)"/>
 <path d="M282 190 H300 M330 220 H356 M300 250 H322" stroke="#ffffff77" stroke-width="2" stroke-linecap="round"/>
 ${[[262,206],[292,226],[322,212],[352,232],[382,214]].map(([x,y])=>`<ellipse cx="${x}" cy="${y+4}" rx="17" ry="6" fill="#0003"/><ellipse cx="${x}" cy="${y}" rx="17" ry="8" fill="#9aa7a3"/><ellipse cx="${x-4}" cy="${y-2}" rx="8" ry="3" fill="#ffffff55"/>`).join('')}
 <path d="M0 210 C90 196 180 214 250 224 L240 280 H0Z" fill="var(--h2)"/><path d="M640 210 C550 196 460 214 390 224 L400 280 H640Z" fill="var(--h2)"/>
 <rect x="118" y="120" width="8" height="90" fill="#6b4422"/><rect x="62" y="108" width="120" height="42" rx="10" fill="#103f39"/>
 <text x="122" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="19" fill="#fff">Debit · Dr</text>
 <text x="122" y="164" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="13" fill="var(--ink)">left side</text>
 <rect x="514" y="120" width="8" height="90" fill="#6b4422"/><rect x="458" y="108" width="120" height="42" rx="10" fill="#c47a0b"/>
 <text x="518" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="19" fill="#fff">Credit · Cr</text>
 <text x="518" y="164" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="13" fill="var(--ink)">right side</text>
 <circle cx="292" cy="206" r="9" fill="#6b4422"/><rect x="282" y="214" width="20" height="10" rx="4" fill="#e0543f"/>
</svg>`;

const ledger = n => {
 const acc = {};
 X.tx.slice(0, n).forEach((t, i) => {
  (acc[t.dr] = acc[t.dr] || {dr:[], cr:[]}).dr.push({a:t.amt, o:t.cr, i});
  (acc[t.cr] = acc[t.cr] || {dr:[], cr:[]}).cr.push({a:t.amt, o:t.dr, i});
 });
 return acc;
};
const tacc = (name, a, hi, bal) => {
 const side = (list, pre) => list.map(e => `<span class="${e.i === hi ? 'new' : ''}"><em>${pre} ${e.o}</em>${H.num(e.a)}</span>`).join('');
 let extra = '';
 if (bal) {
  const d = a.dr.reduce((s, e) => s + e.a, 0), c = a.cr.reduce((s, e) => s + e.a, 0), t = Math.max(d, c);
  extra = `<div class="tb"><div>${d < c ? `<span class="new"><em>To Bal. c/d</em>${H.num(c - d)}</span>` : ''}<span class="bal"><em>Total</em>${H.num(t)}</span></div><div>${c < d ? `<span class="new"><em>By Bal. c/d</em>${H.num(d - c)}</span>` : ''}<span class="bal"><em>Total</em>${H.num(t)}</span></div></div>`;
 }
 return `<div class="tacc"><h4>${name} account</h4><div class="lab"><span>Dr</span><span>Cr</span></div><div class="tb"><div>${side(a.dr, 'To')}</div><div>${side(a.cr, 'By')}</div></div>${extra}</div>`;
};
const ledgerGrid = (n, hi) => { const acc = ledger(n); return `<div class="tgrid">${X.accts.filter(k => acc[k]).map(k => tacc(k, acc[k], hi)).join('')}</div>`; };

const cross = [
 () => `${crossArt}<h2>Two banks of one river</h2>
 <p>At Balance Bridge you saw that every story changes two things. Accountants record those two changes on the two sides of an account, drawn like a letter T.</p>
 <p>The left side is called <b>debit</b> (Dr). The right side is called <b>credit</b> (Cr). That is all the words first meant: left and right. Debit does not mean bad, and credit does not mean good.</p>
 <div class="tgrid" style="max-width:300px">${tacc('Cash', {dr:[{a:20000, o:'Capital', i:-1}], cr:[{a:6000, o:'Equipment', i:-1}]}, -2)}</div>
 ${H.advisor('Advisor\'s note','This way of keeping books was written down by Luca Pacioli in Venice in 1494, and the world still uses it. Every transaction goes to at least two accounts, and the debits always equal the credits.')}${next('Learn the sides')}`,
 () => {
  const q = L('cross').side, it = X.sides[q.i];
  if (!it) return `<h2>Two short words to remember</h2>
  <div class="memo"><div style="background:#103f39"><b>DEA</b><span>Debit makes these grow: <br>Drawings, Expenses, Assets</span></div><div style="background:#c47a0b"><b>LIC</b><span>Credit makes these grow: <br>Liabilities, Income, Capital</span></div></div>
  <p>To make any of them <b>shrink</b>, use the other side. Cash going out is a credit to Cash.</p>
  ${H.advisor('Advisor\'s note','You may also meet the traditional golden rules. Personal accounts: debit the receiver, credit the giver. Real accounts: debit what comes in, credit what goes out. Nominal accounts: debit expenses and losses, credit incomes and gains. Both methods give exactly the same entries.')}${next('Start posting')}`;
  const ok = q.pick === it.a;
  const btn = (v, l) => `<button class="opt ${q.pick ? (v === it.a && ok ? 'right' : v === q.pick && !ok ? 'wrong' : '') : ''}" data-act="xside" data-v="${v}" ${ok ? 'disabled' : ''}>${l}</button>`;
  return `<h2>Which side makes it grow?</h2><div class="count">Account ${q.i + 1} of ${X.sides.length}</div>
  <div class="q">${it.t}<div class="muted small" style="font-family:Inter,sans-serif;font-weight:600;margin-top:4px">${ok ? it.k : 'An increase in this account goes on the…'}</div></div>
  <div class="opts">${btn('dr','Debit, the left side')}${btn('cr','Credit, the right side')}</div>
  ${q.pick ? fb(ok, q.first, it.why) : ''}${ok ? next(q.i + 1 < X.sides.length ? 'Next account' : 'See the pattern', 'xsiden') : ''}`;
 },
 () => {
  const x = L('cross').tx, t = X.tx[x.i];
  if (!t) return `<h2>Six entries, all posted</h2><p>Each story went to two accounts, once on the left and once on the right. This is double entry.</p>${ledgerGrid(X.tx.length, -1)}${next('Balance the cash')}`;
  const okD = x.dr === t.dr, okC = x.cr === t.cr, done = x.checked && okD && okC;
  const slot = (k, lab) => { const v = x[k], ok = k === 'dr' ? okD : okC; const cls = x.checked ? (ok ? 'right' : 'wrong') : v ? 'full' : (k === 'dr' || x.dr) ? 'next' : ''; return `<button class="slot ${cls}" data-act="xslot" data-k="${k}" ${done ? 'disabled' : ''}><small>${lab}</small><b>${v || 'Tap an account'}</b></button>`; };
  return `<h2>Post the entry</h2><div class="count">Entry ${x.i + 1} of ${X.tx.length}. Pick the account to debit, then the one to credit.</div>
  <div class="q">${t.t}</div>
  <div class="slots">${slot('dr', 'Debit (Dr)')}${slot('cr', 'Credit (Cr)')}</div>
  ${done ? '' : `<div class="achips">${X.accts.map(a => `<button data-act="xacct" data-a="${a}">${a}</button>`).join('')}</div>`}
  ${x.checked ? `<div class="fb ${done ? 'ok' : 'no'}" role="status"><b>${done ? (x.first ? 'Posted, +10 coins' : 'Posted') : !okD && !okC ? 'Both sides need another look' : !okD ? 'The credit is right. Check the debit' : 'The debit is right. Check the credit'}</b>${done ? t.why : 'Ask: what came in or grew, and what went out or was given?'}</div>` : ''}
  ${done ? next(x.i + 1 < X.tx.length ? 'Next entry' : 'See the ledger', 'xtxn') : `<div class="row"><button class="go" data-act="xcheck" ${x.dr && x.cr ? '' : 'disabled'}>Check</button></div>`}
  ${x.posted ? `<details class="more" ${done ? 'open' : ''}><summary>Maya's ledger so far</summary>${ledgerGrid(x.posted, done ? x.i : -1)}</details>` : ''}`;
 },
 () => {
  const b = L('cross').bal, acc = ledger(X.tx.length), ok = b.pick === 0;
  const o = ['NPR 24,610, a debit balance', 'NPR 31,610, a debit balance', 'NPR 24,610, a credit balance'];
  return `<h2>How much cash is left?</h2><p>Add each side of the Cash account. The difference is the <b>balance</b>.</p>
  <div class="tgrid" style="max-width:340px">${tacc('Cash', acc.Cash, -1, ok)}</div>
  <div class="opts" style="margin-top:14px">${o.map((l, i) => `<button class="opt ${b.pick !== null ? (i === 0 && ok ? 'right' : i === b.pick && !ok ? 'wrong' : '') : ''}" data-act="xbal" data-v="${i}" ${ok ? 'disabled' : ''}>${l}</button>`).join('')}</div>
  ${b.pick !== null ? fb(ok, b.first, 'Debits total 31,610 and credits total 7,000. The bigger side is debit, so Cash has a debit balance of 24,610. To close the account, write it on the smaller side as "Balance c/d" (carried down), and both sides total 31,610.', 'Not quite. Total each side first') : ''}
  ${ok ? next('Check the whole book') : ''}`;
 },
 () => {
  const rows = [['Cash', 24610, 0], ['Equipment', 6000, 0], ['Wages', 500, 0], ['Drawings', 500, 0], ['Capital', 0, 20000], ['Loan', 0, 10000], ['Sales', 0, 1610]];
  return `<h2>Debits 31,610. Credits 31,610.</h2><p>List every account's balance, debits in one column and credits in the other. Because every entry had equal sides, the totals agree.</p>
  <div class="scroll"><table><thead><tr><th>Account</th><th>Debit (NPR)</th><th>Credit (NPR)</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1] ? H.num(r[1]) : ''}</td><td>${r[2] ? H.num(r[2]) : ''}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>31,610</b></td><td><b>31,610</b></td></tr></tbody></table></div>
  <div class="callout" style="margin-top:16px"><b class="t">You just made a trial balance</b>It is the accountant's first check that the books add up. You will meet it properly at Trial Balance Rock, along with the clever mistakes it cannot catch.</div>${next('Finish this stop')}`;
 },
 () => `<div class="badgeline">${H.medal('cross', '#3d6fb6')}<div><h2>Crossing guide</h2><p class="muted" style="margin:6px 0 0">Badge earned, plus 50 coins. You can tell debit from credit, post to T-accounts and balance an account.</p></div></div>
 <div class="callout"><b class="t">Around the next bend: Journal House</b>Maya's ledger is neat now, but here is a problem. A month later, she can't remember in what order things happened, or why. Accountants solved this centuries ago with a book that records every story in date order before it ever reaches the ledger. It even has its own little sentence: "Cash A/c Dr, To Capital A/c."</div>
 <div class="row"><button class="ghost" data-act="lreplay">Play again</button><a class="go" href="#play-journal">Walk to Journal House</a></div>`
];

A.xside = el => { const q = L('cross').side, it = X.sides[q.i]; q.pick = el.dataset.v; const ok = q.pick === it.a; H.tone(ok); if (ok && q.first) H.gain(10); if (!ok) q.first = false; re(); };
A.xsiden = () => { const q = L('cross').side; q.i++; q.pick = null; q.first = true; re(); };
A.xacct = el => { const x = L('cross').tx; if (x.checked) { x.checked = false; } const a = el.dataset.a; if (!x.dr) x.dr = a; else if (!x.cr) x.cr = a; else x.cr = a; re(); };
A.xslot = el => { const x = L('cross').tx; x[el.dataset.k] = null; x.checked = false; re(); };
A.xcheck = () => {
 const x = L('cross').tx, t = X.tx[x.i]; x.checked = true; const ok = x.dr === t.dr && x.cr === t.cr; H.tone(ok);
 if (ok) { if (x.first) H.gain(10); x.posted = x.i + 1; } else x.first = false;
 re();
};
A.xtxn = () => { const x = L('cross').tx; x.i++; x.dr = null; x.cr = null; x.checked = false; x.first = true; re(); };
A.xbal = el => { const b = L('cross').bal; b.pick = +el.dataset.v; const ok = b.pick === 0; H.tone(ok); if (ok && b.first) H.gain(10); if (!ok) b.first = false; re(); };


/* ---------- Journal House ---------- */
const J = H.JOURNAL;
const houseArt = `<svg class="art" viewBox="0 0 640 280" role="img" aria-label="A wooden house on the hillside with an open book on its sign">
 <defs><linearGradient id="js" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient></defs>
 <rect width="640" height="280" fill="url(#js)"/><circle cx="90" cy="60" r="24" fill="var(--orb)"/>
 <path d="M0 140 L90 84 L160 116 L260 48 L340 108 L430 70 L520 112 L640 80 V200 H0Z" fill="var(--far)"/>
 <path d="M260 48 L244 76 L256 70 L264 78 L273 69 L281 75Z" fill="var(--snow)"/>
 <path d="M0 180 C160 150 380 170 640 150 V280 H0Z" fill="var(--h1)"/><path d="M0 230 C200 210 420 236 640 214 V280 H0Z" fill="var(--h2)"/>
 <ellipse cx="330" cy="236" rx="150" ry="9" fill="#00000026"/>
 <rect x="215" y="120" width="230" height="114" fill="#d9a066"/><rect x="215" y="120" width="230" height="114" fill="none" stroke="#8a5a2c" stroke-width="3"/>
 <path d="M215 150 H445 M215 180 H445 M215 210 H445" stroke="#b9824a" stroke-width="2"/>
 <path d="M196 124 L330 50 L464 124Z" fill="#103f39"/><path d="M330 50 L464 124 L440 124 L330 64Z" fill="#00000030"/>
 <rect x="305" y="168" width="44" height="66" rx="4" fill="#6b4422"/><circle cx="340" cy="202" r="3" fill="#f1a637"/>
 ${[238,390].map(x=>`<rect x="${x}" y="150" width="34" height="32" rx="3" fill="#fff6df" stroke="#8a5a2c" stroke-width="3"/><path d="M${x+17} 150 V182 M${x} 166 H${x+34}" stroke="#8a5a2c" stroke-width="2"/>`).join('')}
 <rect x="286" y="88" width="88" height="44" rx="8" fill="#fff6df" stroke="#8a5a2c" stroke-width="3"/>
 <path d="M300 98 Q315 94 330 100 Q345 94 360 98 V122 Q345 118 330 124 Q315 118 300 122Z" fill="#fff" stroke="#103f39" stroke-width="2"/><path d="M330 100 V124 M306 106 H324 M306 112 H324 M336 106 H354 M336 112 H350" stroke="#103f39" stroke-width="1.6"/>
 <rect x="470" y="196" width="60" height="8" rx="3" fill="#8a5a2c"/><rect x="476" y="204" width="6" height="18" fill="#6b4422"/><rect x="518" y="204" width="6" height="18" fill="#6b4422"/>
 <circle cx="498" cy="178" r="10" fill="#3b2a1f"/><rect x="487" y="188" width="22" height="16" rx="8" fill="#e0543f"/>
</svg>`;

const jrow = (e, hi) => {
 const dr = e.dr.map((x, k) => `<tr class="${hi ? 'hi' : ''}"><td>${k === 0 ? e.d : ''}</td><td class="p">${x[0]} A/c Dr</td><td class="mid lf">${e.lf || ''}</td><td>${H.num(x[1])}</td><td></td></tr>`).join('');
 const cr = e.cr.map((x, k) => `<tr class="${hi ? 'hi' : ''}"><td></td><td class="p"><span class="to">To ${x[0]} A/c</span>${k === e.cr.length - 1 && e.n ? `<span class="nar">(${e.n})</span>` : ''}</td><td class="mid lf">${e.lf || ''}</td><td></td><td>${H.num(x[1])}</td></tr>`).join('');
 return dr + cr;
};
const jtable = (rows, hiLast) => `<div class="scroll"><table class="jtable"><thead><tr><th>Date</th><th style="text-align:left">Particulars</th><th class="lf">L.F.</th><th>Dr</th><th>Cr</th></tr></thead><tbody>${rows.map((e, i) => jrow(e, hiLast && i === rows.length - 1)).join('')}</tbody></table></div>`;
const toJ = t => ({d:t.d, dr:[[t.dr, t.amt]], cr:[[t.cr, t.amt]], n:t.n});
const jopt = e => `<span class="l">${e.dr.map(x => `${x[0]} A/c Dr ${H.num(x[1])}`).join('<br>')}</span>${e.cr.map(x => `<span class="l to">To ${x[0]} A/c ${H.num(x[1])}</span>`).join('')}`;

const journal = [
 () => `${houseArt}<h2>The book of first entry</h2>
 <p>Maya's ledger was neat, but a month later she could not remember in what order things happened, or why. So before anything reaches the ledger, accountants write it in the <b>journal</b>: every transaction, in date order, with a short reason.</p>
 ${jtable([{d:'Mangsir 1', dr:[['Cash', 20000]], cr:[['Capital', 20000]], n:'Being capital introduced by Maya', lf:'1, 2'}])}
 <p class="muted small">Read it as: debit Cash 20,000, credit Capital 20,000. The words in brackets are the <b>narration</b>. L.F. is the ledger page each side was posted to.</p>
 ${H.advisor('Advisor\'s note','Every journal entry rests on a document: a bill, a receipt, a cheque stub. Auditors call this the audit trail. If there is no paper, there should be no entry.')}${next('Find the paper')}`,
 () => {
  const q = L('journal').doc, it = J.docs[q.i];
  if (!it) return `<h2>Every entry has a paper behind it</h2><p>Cash memos, invoices, deposit slips, cheque counterfoils, debit and credit notes: accountants call these <b>source documents</b> or <b>vouchers</b>. They are the evidence for each line in the journal.</p>${next('Open the journal')}`;
  const ok = q.pick === it.a;
  return `<h2>Which paper proves it?</h2><div class="count">Story ${q.i + 1} of ${J.docs.length}</div><div class="q">${it.t}</div>
  <div class="opts">${it.o.map((o, i) => `<button class="opt ${q.pick !== null ? (i === it.a && ok ? 'right' : i === q.pick && !ok ? 'wrong' : '') : ''}" data-act="jdoc" data-v="${i}" ${ok ? 'disabled' : ''}>${o}</button>`).join('')}</div>
  ${q.pick !== null ? fb(ok, q.first, it.why) : ''}${ok ? next(q.i + 1 < J.docs.length ? 'Next story' : 'Done', 'jdocn') : ''}`;
 },
 () => {
  const x = L('journal').tx, t = J.tx[x.i];
  const written = J.tx.slice(0, x.done).map(toJ);
  if (!t) return `<h2>A month in the journal</h2><p>Five stories, written in date order, each with its two sides and its reason. Months later, anyone can read exactly what happened.</p>${jtable(written)}${next('Try a harder one')}`;
  const okD = x.dr === t.dr, okC = x.cr === t.cr, done = x.checked && okD && okC;
  const slot = (k, lab) => { const v = x[k], ok = k === 'dr' ? okD : okC; const cls = x.checked ? (ok ? 'right' : 'wrong') : v ? 'full' : (k === 'dr' || x.dr) ? 'next' : ''; return `<button class="slot ${cls}" data-act="jslot" data-k="${k}" ${done ? 'disabled' : ''}><small>${lab}</small><b>${v ? (k === 'cr' ? 'To ' : '') + v + ' A/c' : 'Tap an account'}</b></button>`; };
  return `<h2>Write the entry</h2><div class="count">${t.d} · entry ${x.i + 1} of ${J.tx.length}</div>
  <div class="q">${t.t}</div>
  <div class="slots">${slot('dr', 'Debit (Dr)')}${slot('cr', 'Credit (Cr)')}</div>
  ${done ? '' : `<div class="achips">${J.accts.map(a => `<button data-act="jacct" data-a="${a}">${a}</button>`).join('')}</div>`}
  ${x.checked ? `<div class="fb ${done ? 'ok' : 'no'}" role="status"><b>${done ? (x.first ? 'Written, +10 coins' : 'Written') : !okD && !okC ? 'Both sides need another look' : !okD ? 'The credit is right. Check the debit' : 'The debit is right. Check the credit'}</b>${done ? t.why : 'Ask: who or what received, and who or what gave?'}</div>` : ''}
  ${done ? next(x.i + 1 < J.tx.length ? 'Next entry' : 'Read the month', 'jtxn') : `<div class="row"><button class="go" data-act="jcheck" ${x.dr && x.cr ? '' : 'disabled'}>Check</button></div>`}
  ${written.length || done ? `<details class="more" ${done ? 'open' : ''}><summary>Maya's journal so far</summary>${jtable(done ? written.concat([toJ(t)]) : written, done)}</details>` : ''}`;
 },
 () => {
  const c = L('journal').comp, q = J.compound, ok = c.pick === q.a;
  return `<h2>One story, three accounts</h2><p class="muted">Sometimes one transaction touches more than two accounts. Pick the correct <b>compound entry</b>.</p>
  <div class="q">${q.t}</div>
  <div class="opts" style="grid-template-columns:minmax(0,1fr)">${q.o.map((o, i) => `<button class="opt jopt ${c.pick !== null ? (i === q.a && ok ? 'right' : i === c.pick && !ok ? 'wrong' : '') : ''}" data-act="jcomp" data-v="${i}" ${ok ? 'disabled' : ''}>${jopt(o)}</button>`).join('')}</div>
  ${c.pick !== null ? fb(ok, c.first, q.why, 'Not quite. Check what came in and who gave it') : ''}
  ${ok ? jtable([{d:'Poush 12', dr:q.o[0].dr, cr:q.o[0].cr, n:'Being fridge bought, part cash and part on credit'}]) + next('Post to the ledger') : ''}`;
 },
 () => {
  const p = L('journal').post, q = J.post[p.i];
  if (!q) {
   const acc = {}; const add = (k, side, a, o) => { (acc[k] = acc[k] || {dr:[], cr:[]})[side].push({a, o, i:-1}); };
   J.tx.forEach(t => { add(t.dr, 'dr', t.amt, t.cr); add(t.cr, 'cr', t.amt, t.dr); });
   return `<h2>From the journal to the ledger</h2><p>Each journal line goes to its own account in the ledger. The side stays the same, and you write the name of the <b>other</b> account: "To" on the debit side, "By" on the credit side.</p>
   <div class="tgrid">${['Bank', 'Himal Traders', 'Hotel Fewa', 'Purchases'].map(k => tacc(k, acc[k], -2)).join('')}</div>
   <p class="muted small" style="margin-top:10px">Hotel Fewa's account is now empty on balance: it ordered 4,500 and paid 4,500.</p>${next('Finish this stop')}`;
  }
  const ok = p.pick === q.a;
  return `<h2>Post it to the ledger</h2><div class="count">Question ${p.i + 1} of ${J.post.length}</div><div class="q">${q.t}</div>
  <div class="opts" style="grid-template-columns:minmax(0,1fr)">${q.o.map((o, i) => `<button class="opt ${p.pick !== null ? (i === q.a && ok ? 'right' : i === p.pick && !ok ? 'wrong' : '') : ''}" data-act="jpost" data-v="${i}" ${ok ? 'disabled' : ''}>${o}</button>`).join('')}</div>
  ${p.pick !== null ? fb(ok, p.first, q.why) : ''}${ok ? next(p.i + 1 < J.post.length ? 'Next question' : 'See the ledger', 'jpostn') : ''}`;
 },
 () => `<div class="badgeline">${H.medal('journal', '#7a5a3a')}<div><h2>Record keeper</h2><p class="muted" style="margin:6px 0 0">Badge earned, plus 50 coins. You can match source documents, write journal entries with narrations, handle a compound entry and post to the ledger.</p></div></div>
 <div class="callout"><b class="t">Around the next bend: Trial Balance Rock</b>At the end of Poush, Maya's trial balance agrees to the last rupee. Debits equal credits. And yet NPR 900 of milk she paid for was never written down anywhere. How can the books balance perfectly and still be wrong?</div>
 <div class="row"><button class="ghost" data-act="lreplay">Play again</button><a class="go" href="#play-rock">Walk to Trial Balance Rock</a></div>`
];

A.jdoc = el => { const q = L('journal').doc, it = J.docs[q.i]; q.pick = +el.dataset.v; const ok = q.pick === it.a; H.tone(ok); if (ok && q.first) H.gain(10); if (!ok) q.first = false; re(); };
A.jdocn = () => { const q = L('journal').doc; q.i++; q.pick = null; q.first = true; re(); };
A.jacct = el => { const x = L('journal').tx; x.checked = false; const a = el.dataset.a; if (!x.dr) x.dr = a; else x.cr = a; re(); };
A.jslot = el => { const x = L('journal').tx; x[el.dataset.k] = null; x.checked = false; re(); };
A.jcheck = () => { const x = L('journal').tx, t = J.tx[x.i]; x.checked = true; const ok = x.dr === t.dr && x.cr === t.cr; H.tone(ok); if (ok) { if (x.first) H.gain(10); } else x.first = false; re(); };
A.jtxn = () => { const x = L('journal').tx; x.done = x.i + 1; x.i++; x.dr = null; x.cr = null; x.checked = false; x.first = true; re(); };
A.jcomp = el => { const c = L('journal').comp; c.pick = +el.dataset.v; const ok = c.pick === J.compound.a; H.tone(ok); if (ok && c.first) H.gain(20); if (!ok) c.first = false; re(); };
A.jpost = el => { const p = L('journal').post, q = J.post[p.i]; p.pick = +el.dataset.v; const ok = p.pick === q.a; H.tone(ok); if (ok && p.first) H.gain(10); if (!ok) p.first = false; re(); };
A.jpostn = () => { const p = L('journal').post; p.i++; p.pick = null; p.first = true; re(); };


/* ---------- Trial Balance Rock ---------- */
const R = H.ROCK;
const rockArt = `<svg class="art" viewBox="0 0 640 280" role="img" aria-label="A great rock on a ridge, with a balance scale carved on its face">
 <defs><linearGradient id="rs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient>
 <linearGradient id="rk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9a49a"/><stop offset="1" stop-color="#6f6a62"/></linearGradient></defs>
 <rect width="640" height="280" fill="url(#rs)"/><circle cx="560" cy="58" r="22" fill="var(--orb)"/>
 <path d="M0 130 L70 90 L140 112 L220 56 L300 104 L380 70 L470 108 L560 74 L640 100 V200 H0Z" fill="var(--far2)"/>
 <path d="M0 170 C140 140 300 160 640 140 V280 H0Z" fill="var(--h1)"/><path d="M0 230 C180 206 420 236 640 210 V280 H0Z" fill="var(--h2)"/>
 <ellipse cx="320" cy="236" rx="160" ry="10" fill="#00000030"/>
 <path d="M180 236 C170 180 200 120 260 96 C300 80 360 82 400 104 C450 130 470 190 460 236Z" fill="url(#rk)"/>
 <path d="M400 104 C450 130 470 190 460 236 H380 C400 190 410 140 400 104Z" fill="#00000026"/>
 <path d="M230 130 C250 110 280 100 300 100" stroke="#ffffff44" stroke-width="5" fill="none" stroke-linecap="round"/>
 <g stroke="#3d3a35" stroke-width="5" fill="none" stroke-linecap="round"><path d="M320 120 V196 M290 200 H350 M262 136 H378"/><path d="M262 136 L248 166 H276Z M378 136 L364 166 H392Z" stroke-width="3"/></g>
 <circle cx="320" cy="120" r="7" fill="#f1a637"/>
 <path d="M196 236 l10 -18 l10 18 M440 236 l8 -14 l8 14" fill="var(--h3)"/>
 <circle cx="520" cy="200" r="10" fill="#3b2a1f"/><rect x="509" y="210" width="22" height="26" rx="9" fill="#e0543f"/><circle cx="528" cy="204" r="6" fill="none" stroke="#103f39" stroke-width="2.5"/><path d="M532 208 l6 6" stroke="#103f39" stroke-width="3" stroke-linecap="round"/>
</svg>`;

const rock = [
 () => `${rockArt}<h2>The rock that checks the books</h2>
 <p>At the end of each period, accountants list every ledger balance in two columns: debit balances on the left, credit balances on the right. This list is the <b>trial balance</b>.</p>
 <p>If every entry had two equal sides, the two columns must total the same. If they don't, there is a mistake somewhere. And if they do… there may <i>still</i> be one.</p>
 ${H.advisor('Advisor\'s note','A trial balance proves arithmetic, not truth. It is the first check, never the last. Good accountants trust a trial balance the way a good doctor trusts a normal temperature: reassuring, but not the whole story.')}${next('Build Maya\'s trial balance')}`,
 () => {
  const t = L('rock').tb, n = R.tb.length, all = Object.keys(t.side).length === n;
  const dr = R.tb.reduce((s, r, i) => s + (t.side[i] === 'dr' ? r[1] : 0), 0), cr = R.tb.reduce((s, r, i) => s + (t.side[i] === 'cr' ? r[1] : 0), 0);
  const wrong = R.tb.filter((r, i) => t.side[i] && t.side[i] !== r[2]).length, ok = t.checked && all && !wrong;
  return `<h2>Build the trial balance</h2><p class="muted">Maya's ledger balances at the end of Poush. Put each one in the debit or credit column. Remember DEA and LIC.</p>
  <div class="totals"><div><b>${H.num(dr)}</b><span>Debit total</span></div><div><b>${H.num(cr)}</b><span>Credit total</span></div><div class="diff ${all && dr === cr ? 'zero' : ''}"><b>${H.num(Math.abs(dr - cr))}</b><span>Difference</span></div></div>
  <div class="tbrows">${R.tb.map((r, i) => `<div class="tbr ${t.checked && t.side[i] ? (t.side[i] === r[2] ? 'good' : 'bad') : ''}"><b>${r[0]}</b><span>${H.num(r[1])}</span><div class="sw">${['dr', 'cr'].map(s => `<button data-act="rside" data-i="${i}" data-s="${s}" aria-pressed="${t.side[i] === s}" ${ok ? 'disabled' : ''}>${s === 'dr' ? 'Dr' : 'Cr'}</button>`).join('')}</div></div>`).join('')}</div>
  ${t.checked ? `<div class="fb ${ok ? 'ok' : 'no'}" role="status"><b>${ok ? (t.first ? 'Agreed at NPR 72,110, +20 coins' : 'Agreed at NPR 72,110') : wrong + (wrong === 1 ? ' balance is' : ' balances are') + ' on the wrong side'}</b>${ok ? 'Assets, expenses and drawings on the debit side. Liabilities, capital and income on the credit side.' : 'The red rows need moving. Ask what kind of account each one is.'}</div>` : ''}
  ${ok ? next('Hunt for hidden errors') : `<div class="row"><button class="go" data-act="rcheck" ${all ? '' : 'disabled'}>${all ? 'Check the trial balance' : (n - Object.keys(t.side).length) + ' left to place'}</button></div>`}`;
 },
 () => {
  const e = L('rock').err, q = R.errs[e.i];
  if (!q) return `<h2>Four errors hid from the trial balance</h2><p>Omission, commission, principle and original entry all leave the debits equal to the credits. That is why accountants also check bills, bank statements and stock counts.</p>
  ${H.advisor('Advisor\'s note','Here is a detective\'s trick. If the difference in a trial balance divides exactly by 9, look for two swapped digits, like 2,100 written as 1,200. If it is exactly double some amount, look for an item posted on the wrong side.')}${next('Play detective')}`;
  const ok = e.pick === q.a;
  const btn = (v, l) => `<button class="opt ${e.pick ? (v === q.a && ok ? 'right' : v === e.pick && !ok ? 'wrong' : '') : ''}" data-act="rerr" data-v="${v}" ${ok ? 'disabled' : ''}>${l}</button>`;
  return `<h2>Will the trial balance catch it?</h2><div class="count">Mistake ${e.i + 1} of ${R.errs.length}</div><div class="q">${q.t}</div>
  <div class="opts">${btn('yes', 'Yes, the totals will differ')}${btn('no', 'No, it hides')}</div>
  ${e.pick ? fb(ok, e.first, `<b style="display:inline;font-size:inherit">${q.n}.</b> ${q.why}`) : ''}${ok ? next(e.i + 1 < R.errs.length ? 'Next mistake' : 'See which ones hid', 'rerrn') : ''}`;
 },
 () => {
  const h = L('rock').hunt;
  const found = h.pick === 1, fixed = h.fix === R.fix.a;
  return `<h2>The case of the missing 900</h2>
  <div class="totals" style="position:static"><div><b>72,110</b><span>Debit total</span></div><div><b>71,210</b><span>Credit total</span></div><div class="diff"><b>900</b><span>Difference</span></div></div>
  <p style="margin-top:12px">Credits are short by 900, and 900 ÷ 9 = 100. A swapped-digit clue. Compare the journal with what was posted. Tap the posting that is wrong.</p>
  <div class="scroll"><table class="posttab wrapt"><thead><tr><th>Transaction</th><th>Posted to</th><th>Journal</th><th>Ledger</th></tr></thead><tbody>${R.posts.map((p, i) => `<tr data-act="rhunt" data-v="${i}" tabindex="0" role="button" aria-label="${p[0]}, ${p[1]}, journal ${p[2]}, ledger ${p[3]}" style="cursor:pointer;${h.pick === i ? (found ? 'background:var(--okbg)' : 'background:var(--badbg)') : ''}"><td>${p[0]}</td><td>${p[1]}</td><td>${p[2]}</td><td class="${found && i === 1 ? 'miss' : ''}">${p[3]}</td></tr>`).join('')}</tbody></table></div>
  ${h.pick !== null ? `<div class="fb ${found ? 'ok' : 'no'}" role="status"><b>${found ? (h.first ? 'Found it, +10 coins' : 'Found it') : 'Those two numbers match. Keep looking'}</b>${found ? 'The sale of 2,100 was posted to Sales as 1,200. The digits were swapped, and the credit side came up 900 short.' : ''}</div>` : ''}
  ${found ? `<h4 style="margin:20px 0 8px">How should Maya fix it?</h4><div class="opts" style="grid-template-columns:minmax(0,1fr)">${R.fix.o.map((o, i) => `<button class="opt ${h.fix !== null ? (i === R.fix.a && fixed ? 'right' : i === h.fix && !fixed ? 'wrong' : '') : ''}" data-act="rfix" data-v="${i}" ${fixed ? 'disabled' : ''}>${o}</button>`).join('')}</div>
  ${h.fix !== null ? fb(fixed, h.ffirst, R.fix.why) : ''}` : ''}
  ${fixed ? next('One more check: the bank') : ''}`;
 },
 () => {
  const b = L('rock').brs, q = R.brs[b.i];
  if (!q) {
   const rows = [['Balance as per Maya\'s cash book', 9000], ['Add: cheque issued, not yet cashed', 6000], ['Add: interest credited by the bank', 750], ['Less: cheque deposited, not yet cleared', -2000], ['Less: bank charges', -150]];
   return `<h2>The two balances now agree</h2><p>This is a <b>bank reconciliation statement</b>. It starts from one balance and explains every difference to reach the other.</p>
   <div class="scroll"><table class="wrapt"><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1] < 0 ? '(' + H.num(-r[1]) + ')' : H.num(r[1])}</td></tr>`).join('')}<tr><td><b>Balance as per bank statement</b></td><td><b>13,600</b></td></tr></tbody></table></div>
   ${H.advisor('Advisor\'s note','Maya still needs to enter the bank charges and the interest in her own cash book, because they really happened. The two cheques need nothing: they will clear on their own in a few days. Reconcile every month. It is the single best habit for catching errors and fraud early.')}${next('Finish this stop')}`;
  }
  const ok = b.pick === q.a;
  const btn = (v, l) => `<button class="opt ${b.pick ? (v === q.a && ok ? 'right' : v === b.pick && !ok ? 'wrong' : '') : ''}" data-act="rbrs" data-v="${v}" ${ok ? 'disabled' : ''}>${l}</button>`;
  return `<h2>Why doesn't the bank agree?</h2>
  <p class="muted">Maya's cash book says she has <b>NPR 9,000</b> in the bank. The bank statement says <b>NPR 13,600</b>. Find out why, one item at a time.</p>
  <div class="count">Item ${b.i + 1} of ${R.brs.length}. Compared with Maya's cash book, the bank's balance is…</div><div class="q">${q.t}</div>
  <div class="opts">${btn('up', 'Higher because of this')}${btn('down', 'Lower because of this')}</div>
  ${b.pick ? fb(ok, b.first, q.why) : ''}${ok ? next(b.i + 1 < R.brs.length ? 'Next item' : 'Reconcile', 'rbrsn') : ''}`;
 },
 () => `<div class="badgeline">${H.medal('rock', '#b5583a')}<div><h2>Error hunter</h2><p class="muted" style="margin:6px 0 0">Badge earned, plus 50 coins. You can build a trial balance, tell which errors hide, track down a transposition and reconcile a bank account.</p></div></div>
 <div class="callout"><b class="t">Around the next bend: Year-End Bazaar</b>Maya's books are now true to the rupee. So, did the stall make money this year? Here's a puzzle to carry with you: she paid NPR 30,000 for the fridge, but the fridge will serve her for years. Should all 30,000 count against this year's profit?</div>
 <div class="row"><button class="ghost" data-act="lreplay">Play again</button><a class="go" href="#play-bazaar">Walk to Year-End Bazaar</a></div>`
];

A.rside = el => { const t = L('rock').tb; t.side[+el.dataset.i] = el.dataset.s; if (t.checked) t.checked = false; re(); };
A.rcheck = () => { const t = L('rock').tb; t.checked = true; const ok = R.tb.every((r, i) => t.side[i] === r[2]); H.tone(ok); if (ok) { if (t.first) H.gain(20); } else t.first = false; re(); };
A.rerr = el => { const e = L('rock').err, q = R.errs[e.i]; e.pick = el.dataset.v; const ok = e.pick === q.a; H.tone(ok); if (ok && e.first) H.gain(10); if (!ok) e.first = false; re(); };
A.rerrn = () => { const e = L('rock').err; e.i++; e.pick = null; e.first = true; re(); };
A.rhunt = el => { const h = L('rock').hunt; if (h.pick === 1) return; h.pick = +el.dataset.v; const ok = h.pick === 1; H.tone(ok); if (ok && h.first) H.gain(10); if (!ok) h.first = false; re(); };
A.rfix = el => { const h = L('rock').hunt; h.fix = +el.dataset.v; const ok = h.fix === R.fix.a; H.tone(ok); if (ok && h.ffirst) H.gain(10); if (!ok) h.ffirst = false; re(); };
A.rbrs = el => { const b = L('rock').brs, q = R.brs[b.i]; b.pick = el.dataset.v; const ok = b.pick === q.a; H.tone(ok); if (ok && b.first) H.gain(10); if (!ok) b.first = false; re(); };
A.rbrsn = () => { const b = L('rock').brs; b.i++; b.pick = null; b.first = true; re(); };


/* ---------- generic one-at-a-time quiz ---------- */
const QZ = {};
const quiz = (key, list, title, count, nextLabel, doneHtml) => {
 QZ[key] = list;
 const q = L(cur())[key], it = list[q.i];
 if (!it) return doneHtml();
 const ok = q.pick === it.a;
 return `<h2>${title}</h2><div class="count">${count} ${q.i + 1} of ${list.length}</div><div class="q">${it.t}</div>
 <div class="opts" style="grid-template-columns:minmax(0,1fr)">${it.o.map((o, i) => `<button class="opt ${q.pick !== null ? (i === it.a && ok ? 'right' : i === q.pick && !ok ? 'wrong' : '') : ''}" data-act="gq" data-k="${key}" data-v="${i}" ${ok ? 'disabled' : ''}>${o}</button>`).join('')}</div>
 ${q.pick !== null ? fb(ok, q.first, it.why) : ''}${ok ? next(q.i + 1 < list.length ? nextLabel : 'Done', 'gqn" data-k="' + key) : ''}`;
};
A.gq = el => { const k = el.dataset.k, q = L(cur())[k], it = QZ[k][q.i]; q.pick = +el.dataset.v; const ok = q.pick === it.a; H.tone(ok); if (ok && q.first) H.gain(10); if (!ok) q.first = false; re(); };
A.gqn = el => { const q = L(cur())[el.dataset.k]; q.i++; q.pick = null; q.first = true; re(); };

/* ---------- Year-End Bazaar ---------- */
const Z = H.BAZAAR;
const cogs = Z.open + Z.purch + Z.carr - Z.close, gp = Z.sales - cogs, texp = Z.exp.reduce((s, e) => s + e[1], 0), np = gp - texp, cap = Z.cap0 + np - Z.draw;
const bazaarArt = `<svg class="art" viewBox="0 0 640 280" role="img" aria-label="An evening market with striped stalls and strings of lights">
 <defs><linearGradient id="bz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3d63"/><stop offset="1" stop-color="#e79a6b"/></linearGradient></defs>
 <rect width="640" height="280" fill="url(#bz)"/>
 <path d="M0 140 L90 96 L160 120 L250 62 L330 112 L420 80 L520 116 L640 90 V200 H0Z" fill="#3d4f78"/>
 <path d="M250 62 L236 86 L247 81 L254 88 L262 80 L270 85Z" fill="#dfe6f0"/>
 <rect y="196" width="640" height="84" fill="#5a4a3a"/><rect y="196" width="640" height="10" fill="#00000030"/>
 ${[[40,'#e0543f'],[200,'#f1a637'],[360,'#2f8f7a'],[520,'#c2477a']].map(([x,c],k)=>`<g><rect x="${x+8}" y="140" width="96" height="60" fill="#d9a066"/><rect x="${x+8}" y="176" width="96" height="10" fill="#8a5a2c"/><path d="M${x} 142 L${x+16} 112 H${x+96} L${x+112} 142Z" fill="${c}"/><path d="M${x+20} 112 L${x+12} 142 M${x+44} 112 L${x+40} 142 M${x+68} 112 L${x+70} 142 M${x+92} 112 L${x+98} 142" stroke="#ffffff88" stroke-width="7"/>${[0,1,2].map(j=>`<circle cx="${x+30+j*24}" cy="170" r="7" fill="${['#f1a637','#e0543f','#93c49c'][(j+k)%3]}"/>`).join('')}</g>`).join('')}
 <path d="M0 96 Q160 130 320 96 T640 96" fill="none" stroke="#ffffff66" stroke-width="1.5"/>
 ${Array.from({length:16},(_,i)=>{const x=20+i*40,y=96+Math.sin((x/640)*Math.PI*2)*-17+ (Math.abs(Math.sin(x/640*Math.PI*2))*0);return `<circle cx="${x}" cy="${y+12*Math.sin(x/320*Math.PI)}" r="4.5" fill="${['#ffd17a','#fff6df','#ff9f80'][i%3]}"/>`}).join('')}
 <circle cx="300" cy="228" r="11" fill="#3b2a1f"/><rect x="288" y="239" width="24" height="30" rx="10" fill="#e0543f"/>
 <rect x="318" y="226" width="34" height="26" rx="4" fill="#fff6df"/><path d="M324 234 H346 M324 240 H346 M324 246 H340" stroke="#103f39" stroke-width="2"/>
</svg>`;
const row = (l, v, cls = '') => `<tr class="${cls}"><td>${l}</td><td>${v === '' ? '' : v < 0 ? '(' + H.num(-v) + ')' : H.num(v)}</td></tr>`;
const tradingT = () => `<table class="stmt"><caption>Trading account, year ending Ashadh end</caption><tbody>
 ${row('Sales', Z.sales)}${row('Opening stock', Z.open, 'in')}${row('Add: purchases', Z.purch, 'in')}${row('Add: carriage inwards', Z.carr, 'in')}${row('Less: closing stock', -Z.close, 'in')}${row('Cost of goods sold', -cogs)}${row('Gross profit', gp, 'key')}</tbody></table>`;
const plT = () => `<table class="stmt"><caption>Profit and loss account, same year</caption><tbody>
 ${row('Gross profit', gp)}${Z.exp.map(e => row('Less: ' + e[0].toLowerCase(), -e[1], 'in')).join('')}${row('Total expenses', -texp)}${row('Net profit', np, 'key')}</tbody></table>`;

const NUMS = [
 {t:`Sales NPR 4,20,000. Opening stock nil, purchases 1,90,000, carriage inwards 5,000, closing stock 15,000. What did the goods sold cost?`,o:['NPR 1,80,000','NPR 1,95,000','NPR 2,10,000'],a:0,why:'Cost of goods sold = 0 + 1,90,000 + 5,000 − 15,000 = 1,80,000. The 15,000 still on the shelf was not sold, so it comes off.'},
 {t:'So what is the gross profit?',o:['NPR 2,25,000','NPR 2,40,000','NPR 4,20,000'],a:1,why:'Sales 4,20,000 − cost of goods sold 1,80,000 = 2,40,000.'},
 {t:'The fridge cost NPR 30,000 and should last 10 years with no scrap value. Straight-line depreciation for this year?',o:['NPR 30,000','NPR 10,000','NPR 3,000'],a:2,why:'30,000 ÷ 10 years = 3,000 a year. Only this year\'s share is an expense. The other 27,000 stays on the balance sheet as an asset. That answers the riddle from Trial Balance Rock.'},
 {t:`Expenses: rent 72,000, helper's salary 60,000, electricity 9,600, loan interest 1,100, depreciation 3,000 on the fridge and 900 on equipment. Net profit?`,o:['NPR 93,400','NPR 97,300','NPR 2,40,000'],a:0,why:`Total expenses 1,46,600. Gross profit 2,40,000 − 1,46,600 = 93,400.`}
];

const bazaar = [
 () => `${bazaarArt}<h2>Closing the year at the bazaar</h2>
 <p>It's the last day of Ashadh, the end of Nepal's fiscal year. Maya closes her books and asks two questions every business asks.</p>
 <div class="memo"><div style="background:#103f39"><b>Did I make money?</b><span>The <b>trading</b> and <b>profit and loss</b> accounts. A film of the whole year.</span></div><div style="background:#c47a0b"><b>What do I own and owe?</b><span>The <b>balance sheet</b>. A photograph on one day.</span></div></div>
 ${H.advisor('Advisor\'s note','Together these are the final accounts, or financial statements. Banks read them before lending, the tax office before assessing, and a buyer before paying for a business. They are the business\'s report card to the world.')}${next('Sort the year\'s items')}`,
 () => quiz('where', Z.where, 'Where does it go?', 'Item', 'Next item', () => `<h2>Three homes for every number</h2><p>The cost of goods goes to the <b>trading account</b>. Running costs go to <b>profit and loss</b>. What is still owned or owed goes to the <b>balance sheet</b>.</p>${next('Work out the profit')}`),
 () => quiz('nums', NUMS, 'Find Maya\'s profit', 'Step', 'Next step', () => `<h2>Net profit: NPR 93,400</h2><p>Here are Maya's statements, step by step. This is the vertical layout. Many textbooks show the same figures in a T-shape with debit and credit sides, and the answer is the same.</p>${tradingT()}${plT()}${H.advisor('Advisor\'s note','Gross profit tells you whether your pricing works. Net profit tells you whether the whole business works. Maya\'s gross margin is 57% and her net margin is 22%. Watch both every year, and ask why they move.')}${next('Four tricky leftovers')}`),
 () => quiz('adj', Z.adj, 'Four tricky leftovers', 'Adjustment', 'Next one', () => `<h2>The matching principle</h2><p>Income and expenses belong to the year they <b>relate to</b>, not the year cash moves. Outstanding and prepaid expenses, accrued income and income received in advance all fix that timing. These four were extra practice, so Maya's figures above stay the same.</p>${next('Build the balance sheet')}`),
 () => {
  const b = L('bazaar').bs, n = Z.bs.length, all = Object.keys(b.side).length === n;
  const a = Z.bs.reduce((s, r, i) => s + (b.side[i] === 'a' ? r[1] : 0), 0), l = Z.bs.reduce((s, r, i) => s + (b.side[i] === 'l' ? r[1] : 0), 0);
  const wrong = Z.bs.filter((r, i) => b.side[i] && b.side[i] !== r[2]).length, ok = b.checked && all && !wrong;
  return `<h2>Build the balance sheet</h2><p class="muted">Put each item on the right side. Assets on one side; liabilities and capital on the other.</p>
  <div class="totals"><div><b>${H.num(a)}</b><span>Assets</span></div><div><b>${H.num(l)}</b><span>Liabilities + capital</span></div><div class="diff ${all && a === l ? 'zero' : ''}"><b>${H.num(Math.abs(a - l))}</b><span>Difference</span></div></div>
  <div class="tbrows">${Z.bs.map((r, i) => `<div class="tbr ${b.checked && b.side[i] ? (b.side[i] === r[2] ? 'good' : 'bad') : ''}"><b>${r[0]}</b><span>${H.num(r[1])}</span><div class="sw">${[['a', 'Asset'], ['l', 'L + C']].map(([s, t]) => `<button data-act="zside" data-i="${i}" data-s="${s}" aria-pressed="${b.side[i] === s}" ${ok ? 'disabled' : ''} style="min-width:62px">${t}</button>`).join('')}</div></div>`).join('')}</div>
  <table class="stmt"><caption>Capital (see below)</caption><tbody>${row('Opening capital', Z.cap0)}${row('Add: net profit', np, 'in')}${row('Less: drawings', -Z.draw, 'in')}${row('Closing capital', cap, 'tot')}</tbody></table>
  ${b.checked ? `<div class="fb ${ok ? 'ok' : 'no'}" role="status"><b>${ok ? (b.first ? 'Balanced at NPR 1,07,400, +20 coins' : 'Balanced at NPR 1,07,400') : wrong + (wrong === 1 ? ' item is' : ' items are') + ' on the wrong side'}</b>${ok ? 'The profit you found flowed into capital, and that is what made the balance sheet balance. The statements are all connected.' : 'Ask: does the stall own it, or does it owe it?'}</div>` : ''}
  ${ok ? H.advisor('Advisor\'s note','Notice the fridge appears at 27,000, not 30,000. That is its book value: cost less depreciation so far. Balance sheets show what assets are worth to the business, not what they would sell for today.') + next('Finish this stop') : `<div class="row"><button class="go" data-act="zcheck" ${all ? '' : 'disabled'}>${all ? 'Check the balance sheet' : (n - Object.keys(b.side).length) + ' left to place'}</button></div>`}`;
 },
 () => `<div class="badgeline">${H.medal('bazaar', '#c2477a')}<div><h2>Year-end closer</h2><p class="muted" style="margin:6px 0 0">Badge earned, plus 50 coins. You can prepare a trading account, profit and loss account and balance sheet, with depreciation and year-end adjustments.</p></div></div>
 <div class="callout"><b class="t">Around the next bend: Factory Valley</b>Maya's masala tea is so popular that she wants to sell it in packets. Tea, spices, a sealing machine, a packing helper, electricity, a share of rent… So what does <i>one</i> packet really cost? And how many must she sell before the machine pays for itself?</div>
 <div class="row"><button class="ghost" data-act="lreplay">Play again</button><a class="go" href="#play-factory">Walk to Factory Valley</a></div>`
];
A.zside = el => { const b = L('bazaar').bs; b.side[+el.dataset.i] = el.dataset.s; b.checked = false; re(); };
A.zcheck = () => { const b = L('bazaar').bs; b.checked = true; const ok = Z.bs.every((r, i) => b.side[i] === r[2]); H.tone(ok); if (ok) { if (b.first) H.gain(20); } else b.first = false; re(); };


/* ---------- Factory Valley ---------- */
const F = H.FACTORY, fBE = F.fixed / (F.price - F.vc);
const factoryArt = `<svg class="art" viewBox="0 0 640 280" role="img" aria-label="A small packing workshop in a green valley, with a conveyor of tea packets">
 <defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient></defs>
 <rect width="640" height="280" fill="url(#fs)"/>
 <path d="M0 150 C90 80 170 70 250 130 C330 70 420 60 520 120 C570 90 610 90 640 110 V220 H0Z" fill="var(--far)"/>
 <path d="M0 190 C120 160 260 200 640 170 V280 H0Z" fill="var(--h1)"/><path d="M0 240 C200 220 420 246 640 226 V280 H0Z" fill="var(--h2)"/>
 ${[[60,176],[100,172],[560,168],[596,174]].map(([x,y])=>`<path d="M${x} ${y-24} L${x+10} ${y} H${x-10}Z" fill="var(--tree)"/>`).join('')}
 <ellipse cx="320" cy="238" rx="170" ry="9" fill="#00000026"/>
 <path d="M170 236 V150 L220 176 V150 L270 176 V130 H420 V236Z" fill="#e9e3d6"/><path d="M170 150 L220 176 V150 L270 176 V130" fill="none" stroke="#8a8174" stroke-width="3"/>
 <rect x="420" y="96" width="22" height="140" fill="#c9bfae"/><rect x="420" y="96" width="22" height="10" fill="#e0543f"/>
 <path d="M431 90 q10 -18 26 -14 q14 -16 30 -6" fill="none" stroke="#ffffffcc" stroke-width="8" stroke-linecap="round"/>
 <rect x="290" y="150" width="110" height="34" rx="6" fill="#103f39"/><text x="345" y="173" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" fill="#f1a637">Maya's Masala</text>
 <rect x="190" y="196" width="60" height="40" fill="#6b4422"/><rect x="300" y="196" width="60" height="28" fill="#cfe6ee" stroke="#8a8174" stroke-width="2"/>
 <rect x="440" y="218" width="190" height="10" rx="5" fill="#3c4a52"/><circle cx="452" cy="232" r="5" fill="#3c4a52"/><circle cx="618" cy="232" r="5" fill="#3c4a52"/>
 ${[462,500,538,576].map(x=>`<rect x="${x}" y="196" width="26" height="22" rx="4" fill="#c47a0b"/><rect x="${x+4}" y="202" width="18" height="8" rx="2" fill="#fff6df"/>`).join('')}
</svg>`;
const sheetT = () => {
 const r = (l, v, cls = '') => `<tr class="${cls}"><td>${l}</td><td>${H.num(v)}</td><td>${(v / 2000).toLocaleString('en-IN', {maximumFractionDigits:2})}</td></tr>`;
 return `<div class="scroll"><table class="stmt"><caption>Cost sheet: 2,000 packets, one month</caption><thead><tr><th style="text-align:left">Item</th><th>Total</th><th>Per packet</th></tr></thead><tbody>
 ${r('Tea and spices', 40000, 'in')}${r('Pouches', 6000, 'in')}${r('Packer\'s pay', 10000, 'in')}${r('Prime cost', 56000, 'tot')}
 ${r('Rent', 8000, 'in')}${r('Electricity', 2000, 'in')}${r('Machine depreciation', 1000, 'in')}${r('Works (factory) cost', 67000, 'tot')}
 ${r('Office and delivery', 5000, 'in')}${r('Total cost', 72000, 'key')}${r('Profit at 25% on cost', 18000, 'in')}${r('Sales value', 90000, 'tot')}</tbody></table></div>`;
};
const beView = n => {
 const p = n * (F.price - F.vc) - F.fixed, max = 3000, at = Math.abs(n - Math.ceil(fBE)) <= 15;
 const w = Math.min(100, Math.abs(p) / 35000 * 100);
 return `<div class="bebar"><i class="${p >= 0 ? 'p' : ''}" style="width:${w}%"></i><b style="${w < 45 ? 'color:var(--ink);text-shadow:none' : ''}">${p >= 0 ? 'Profit ' : 'Loss '}${H.npr(p)}</b></div>
 <div class="muted small">${n.toLocaleString('en-IN')} packets a month · each adds NPR ${F.price - F.vc} after its own costs${at ? ' · <b style="color:var(--sage)">this is break-even</b>' : ''}</div>`;
};

const factory = [
 () => `${factoryArt}<h2>What does one packet really cost?</h2>
 <p>Maya's masala tea is famous by the lake, so she rents a small room and buys a sealing machine to sell it in 100-gram packets. Before choosing a price, she must know her <b>cost</b>.</p>
 <p>Financial accounting looked back at the year. <b>Cost and management accounting</b> looks inside and ahead: what things cost, and what to do next.</p>
 ${H.advisor('Advisor\'s note','Many small businesses struggle not for lack of customers, but because they price below their true cost without knowing it. A cost sheet is the cure.')}${next('Sort the costs')}`,
 () => quiz('kind', F.kind, 'Material, labour or overhead?', 'Cost', 'Next cost', () => `<h2>Three elements of cost</h2><p>Every product cost is built from <b>materials</b>, <b>labour</b> and <b>overheads</b>. The first two can be traced to each packet; overheads are shared.</p>${next('Fixed or variable?')}`),
 () => quiz('behave', F.behave, 'Does it grow with output?', 'Cost', 'Next cost', () => `<h2>Fixed and variable</h2><p>A <b>variable cost</b> moves with every packet made. A <b>fixed cost</b> stays the same each month, whatever the output. This one idea unlocks break-even and almost every pricing decision.</p>${next('Build the cost sheet')}`),
 () => quiz('steps', F.sheet.steps, 'Build the cost sheet', 'Step', 'Next step', () => `<h2>One packet costs NPR 36</h2>${sheetT()}${H.advisor('Advisor\'s note','Notice how the cost per packet depends on volume. At 1,000 packets the fixed costs would be shared by half as many, and each packet would cost more. Always ask: cost at what level of output?')}${next('Find break-even')}`),
 () => {
  const b = L('factory').be, n = b.n;
  return `<h2>Slide to break-even</h2>
  <p>Each packet sells for NPR 45 and costs NPR 28 in materials and the packer's pay. That leaves <b>NPR 17</b>, the <b>contribution</b>, to pay the monthly fixed costs of <b>NPR 16,000</b>. Move the slider and find where loss turns into profit.</p>
  <div class="bebox"><label for="fvslide" class="small" style="font-weight:700">Packets sold in a month</label>
  <input type="range" id="fvslide" min="0" max="3000" step="1" value="${n}" aria-label="Packets sold in a month">
  <div id="beview">${beView(n)}</div></div>
  ${b.found ? `<div class="fb ok" role="status"><b>Break-even: 942 packets a month</b>16,000 ÷ 17 = 941.2, so 942 packets. At her normal 2,000 packets, her margin of safety is 1,058 packets: sales could fall by more than half before she makes a loss.</div>${next('A tricky order')}` : `<p class="muted small">Get within 15 packets of break-even to continue.</p>`}`;
 },
 () => quiz('order', [F.order], 'The tricky order', 'Decision', 'Next', () => `<h2>Contribution makes decisions</h2><p>Full cost (NPR 36) is right for setting normal prices. But for an extra order with spare capacity, only the extra costs matter. Managers call this <b>marginal costing</b>.</p>${H.advisor('Advisor\'s note','One warning: if the hotel\'s low price became known to her regular shops, they might ask for it too. Numbers make the decision clearer, but judgement still makes it.')}${next('Check the budget')}`),
 () => quiz('vars', F.vars, 'Budget versus actual', 'Line', 'Next line', () => `<h2>Variances tell a story</h2><p>A <b>budget</b> is a plan in numbers. Each month Maya compares it with what really happened. The differences, called <b>variances</b>, point to where she should look: a supplier raising prices, waste in packing, or a great sales month.</p>${next('Finish this stop')}`),
 () => `<div class="badgeline">${H.medal('factory', '#6d7f2a')}<div><h2>Cost master</h2><p class="muted" style="margin:6px 0 0">Badge earned, plus 50 coins. You can classify costs, build a cost sheet, price with a markup, find break-even, judge a special order and read variances.</p></div></div>
 <div class="callout"><b class="t">Around the next bend: The Summit</b>Maya's packets now sell in shops across the valley. Three new questions arrive at once. Must she register for VAT? Should someone independent check her books? And a bank, ready to lend, asks just one thing: "Show us your ratios." The last climb has three paths.</div>
 <div class="row"><button class="ghost" data-act="lreplay">Play again</button><a class="go" href="#play-summit">Climb to The Summit</a></div>`
];
document.addEventListener('input', e => {
 if (e.target.id !== 'fvslide') return;
 const b = L('factory').be; b.n = +e.target.value;
 const v = H.$('#beview'); if (v) v.innerHTML = beView(b.n);
 if (!b.found && Math.abs(b.n - Math.ceil(fBE)) <= 15) { b.found = true; H.tone(true); H.gain(20); re(); const s = H.$('#fvslide'); s && s.focus(); }
 H.save();
});


/* ---------- The Summit ---------- */
const SM = H.SUMMIT;
const summitArt = `<svg class="art" viewBox="0 0 640 280" role="img" aria-label="A snowy summit at sunrise with prayer flags and three paths climbing to the top">
 <defs><linearGradient id="ss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ed0ea"/><stop offset="1" stop-color="#ffd9b0"/></linearGradient></defs>
 <rect width="640" height="280" fill="url(#ss)"/><circle cx="520" cy="70" r="30" fill="#ffd17a"/><circle cx="520" cy="70" r="50" fill="#ffd17a" opacity=".25"/>
 <path d="M0 220 L120 150 L200 180 L320 40 L440 170 L520 140 L640 190 V280 H0Z" fill="#9dbdd0"/>
 <path d="M320 40 L280 96 L300 90 L314 104 L330 86 L346 100 L362 90Z" fill="#fff"/><path d="M320 40 L440 170 L380 170 L348 100 L362 90Z" fill="#00000018"/>
 <path d="M0 250 C150 220 300 240 640 220 V280 H0Z" fill="var(--h2)"/>
 <path d="M150 260 C200 200 270 160 318 48" fill="none" stroke="#fff6df" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>
 <path d="M320 262 C318 190 322 120 320 48" fill="none" stroke="#fff6df" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>
 <path d="M490 260 C440 200 370 160 322 48" fill="none" stroke="#fff6df" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>
 <path d="M320 40 V12" stroke="#6b4422" stroke-width="2.5"/><path d="M320 12 L338 18 L320 24Z" fill="#e0543f"/>
 <path d="M250 60 Q285 74 320 46 Q355 74 392 58" fill="none" stroke="#7a6a5a" stroke-width="1"/>
 ${['#2f6fd6','#fff','#d6473a','#2e9a5b','#f2c230','#2f6fd6','#fff','#d6473a'].map((c,i)=>{const x=258+i*17,y=62+Math.sin(i/7*Math.PI)*-8+ (i<4?i*-2:(7-i)*-2);return `<rect x="${x}" y="${y}" width="9" height="11" fill="${c}" stroke="#0002" stroke-width=".5"/>`}).join('')}
 <text x="150" y="252" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" fill="#fff">Tax</text>
 <text x="320" y="254" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" fill="#fff">Audit</text>
 <text x="490" y="252" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" fill="#fff">Analysis</text>
</svg>`;
const pathBar = on => `<div class="paths">${[['tax', 'Tax'], ['audit', 'Audit'], ['ratios', 'Analysis']].map(([k, n], i) => { const st = L('summit')[k]; const done = st.i >= SM[k].length; return `<div class="${done ? 'done' : on === i ? 'on' : ''}"><b>${n}</b>${done ? 'Climbed' : on === i ? 'You are here' : 'Ahead'}</div>`; }).join('')}</div>`;
const certName = () => (H.S.certName || '').slice(0, 40);
const summit = [
 () => `${summitArt}<h2>Three paths to the top</h2>
 <p>Maya's packets now sell across the valley, and three new worlds open up. The <b>tax</b> office has rules for her. An <b>auditor</b> may check her books. A bank wants to <b>analyse</b> her figures before lending. Climb all three paths to reach the summit.</p>
 ${pathBar(-1)}
 ${H.advisor('Advisor\'s note','These three paths are where accountants spend their working lives: advising on tax, auditing for the public, and analysing businesses for owners, banks and investors. Everything below the summit was preparation for this.')}${next('Take the tax path')}`,
 () => pathBar(0) + quiz('tax', SM.tax, 'The tax path', 'Question', 'Next question', () => `<h2>Tax path climbed</h2><p>Businesses act as the government's collectors: they charge VAT and deduct TDS, then pass the money on. Keeping that money separate, and depositing it on time, protects the business from fines.</p>${H.advisor('Advisor\'s note','The rates here (13% VAT, 10% TDS on rent) are as published by Nepal\'s Inland Revenue Department at the time of writing. Tax rates and registration limits can change with each year\'s budget, so always check the department\'s current notices before acting.')}${next('Take the audit path')}`),
 () => pathBar(1) + quiz('audit', SM.audit, 'The audit path', 'Question', 'Next question', () => `<h2>Audit path climbed</h2><p>An audit is an independent check that the accounts give a true and fair view. Auditors look for evidence, test controls and then give their opinion. Companies in Nepal must have their accounts audited by a registered auditor each year.</p>${next('Take the analysis path')}`),
 () => {
  const done = L('summit').ratios.i >= SM.ratios.length;
  if (!done) return pathBar(2) + quiz('ratios', SM.ratios, 'The analysis path', 'Question', 'Next question', () => '');
  const tiles = [['Gross margin', '57.1%', 'Strong pricing'], ['Net margin', '22.2%', 'Healthy after all costs'], ['Current ratio', '9.4', 'Very safe, some idle cash'], ['Debt to equity', '0.11', 'Low borrowing']];
  return pathBar(2) + `<h2>Maya's health check</h2><p>Four numbers tell a banker most of what they need about Maya's business.</p>
  <div class="figs">${tiles.map(t => `<div><b>${t[1]}</b><span>${t[0]}<br>${t[2]}</span></div>`).join('')}</div>
  ${H.advisor('Advisor\'s note','Companies in Nepal prepare their statements under NFRS, which adds a statement of cash flows and a statement of changes in equity. Read all of them together, compare with last year and with similar businesses, and remember: ratios point to questions; people and context give the answers.')}${next('Step onto the summit')}`;
 },
 () => `<div class="cert" role="img" aria-label="Certificate of completion">
  ${H.medal('summit', '#f1a637')}<small>The Hisaab trail</small><h3>Summit reached</h3>
  <p>${certName() ? `<b style="color:#fff;font-size:20px">${certName().replace(/[<>&"]/g, '')}</b><br>` : ''}walked every stop, from one tea stall to tax, audit and analysis.</p></div>
  <div class="field" style="max-width:420px"><label for="certname">Your name for the certificate</label><div class="inp"><input type="text" id="certname" maxlength="40" autocomplete="off" value="${certName().replace(/"/g, '&quot;')}" style="flex:1;border:0;background:transparent;font-size:17px;font-weight:700;min-height:48px;outline:none"></div></div>
  <h3 style="margin:18px 0 6px">Where this trail leads</h3>
  <div class="careers">
   <div><b>Accountant</b><span>Keeps and explains the books of a business, like you did for Maya.</span></div>
   <div><b>Auditor</b><span>Checks other people's accounts and gives an independent opinion.</span></div>
   <div><b>Tax consultant</b><span>Helps people and companies follow tax law and plan well.</span></div>
   <div><b>Financial analyst</b><span>Reads statements and ratios to judge businesses and investments.</span></div>
   <div><b>Chartered accountant</b><span>In Nepal, qualified through ICAN, and trusted to sign audit reports.</span></div>
  </div>
  ${H.advisor('A last word from the advisor','You now understand more about money than most adults. Keep the habits: separate pockets, a record for every rupee, both sides of every story, and a calm look at the numbers before every decision. Come back for the daily puzzle, and use the money tools whenever life hands you a loan, a price or a plan.')}
  <div class="row"><button class="ghost" data-act="lreplay">Climb again</button><a class="go" href="#progress">See all my badges</a></div>`
];
document.addEventListener('input', e => { if (e.target.id !== 'certname') return; H.S.certName = e.target.value.slice(0, 40); H.save(); const p = H.$('.cert p'); if (p) { const v = certName(); p.innerHTML = (v ? '<b style="color:#fff;font-size:20px"></b><br>' : '') + 'walked every stop, from one tea stall to tax, audit and analysis.'; if (v) p.firstChild.textContent = v; } });

H.LESSONS = {tea:{name:'The Tea Stall', scenes:tea}, bridge:{name:'Balance Bridge', scenes:bridge}, cross:{name:'Two-Way Crossing', scenes:cross}, journal:{name:'Journal House', scenes:journal}, rock:{name:'Trial Balance Rock', scenes:rock}, bazaar:{name:'Year-End Bazaar', scenes:bazaar}, factory:{name:'Factory Valley', scenes:factory}, summit:{name:'The Summit', scenes:summit}};
H.lessonState = L;

H.renderLesson = id => {
 const les = H.LESSONS[id], st = L(id);
 H.$('#lessonTitle').textContent = les.name;
 H.$('#lessonStep').textContent = 'Step ' + (Math.min(st.scene, les.scenes.length - 1) + 1) + ' of ' + les.scenes.length;
 H.$('#dots').innerHTML = les.scenes.map((_, i) => `<i class="${i <= st.scene ? 'on' : ''}"></i>`).join('');
 H.$('#stage').innerHTML = les.scenes[Math.min(st.scene, les.scenes.length - 1)]();
 const beam = H.$('#stage .scale-beam'); if (beam) requestAnimationFrame(() => requestAnimationFrame(() => { beam.style.transform = 'rotate(' + beam.dataset.t + 'deg)'; }));
 H.save();
};
const cur = () => H.current;
const re = () => H.renderLesson(cur());
const top = () => { const p = H.$('#lesson'); if (p) window.scrollTo(0, 0); };

A.lnext = () => {
 const id = cur(), les = H.LESSONS[id], st = L(id);
 st.scene = Math.min(les.scenes.length - 1, st.scene + 1);
 if (st.scene === les.scenes.length - 1 && !H.S.done[id]) { H.S.done[id] = H.today(); H.gain(50); H.badge(id); }
 re(); top();
};
A.lreplay = () => { const id = cur(); H.S.lesson[id] = fresh[id](); re(); top(); };

A.tbiz = el => { const b = L('tea').biz, q = T.biz[b.i]; b.pick = el.dataset.v; const ok = b.pick === q.a; H.tone(ok); if (ok && b.first) H.gain(10); if (!ok) b.first = false; re(); };
A.tbizn = () => { const b = L('tea').biz; b.i++; b.pick = null; b.first = true; re(); };
A.tbin = el => {
 const s = L('tea').sort;
 if (s.pick === null) { s.msg = {ok:false, title:'Pick a card first', text:'Tap one of the cards above, then tap its basket.'}; re(); return; }
 H.drop(s.pick, el.dataset.b);
};
H.drop = (i, bin) => {
 const s = L('tea').sort, it = T.items[i];
 s.bad = null;
 if (it.k === bin) { s.placed[i] = 1; s.pick = null; if (!s.miss[i]) H.gain(10); s.msg = {ok:true, title:s.miss[i] ? 'There it goes' : 'Right, +10 coins', text:it.h}; H.tone(true); }
 else { s.miss[i] = 1; s.bad = bin; s.msg = {ok:false, title:`"${it.t}" doesn't belong there`, text:'Ask yourself: does the stall still have it, must it pay it back, or is it gone?'}; H.tone(false); }
 re();
};
H.pickChip = i => { const s = L('tea').sort; s.pick = s.pick === i ? null : i; s.msg = null; s.bad = null; re(); };
A.tday = el => {
 const d = L('tea').day, q = T.day[d.i], v = +el.dataset.v; d.pick = v; const ok = v === q.a; H.tone(ok);
 if (ok) { if (d.first) H.gain(10); const from = d.jar; d.jar += v; d.log.push({t:q.s, v}); re(); countUp(from, d.jar); }
 else { d.first = false; re(); }
};
A.tdayn = () => { const d = L('tea').day; d.i++; d.pick = null; d.first = true; re(); };
A.treveal = () => { L('tea').reveal = true; re(); };

A.bopt = el => {
 const x = L('bridge').tx, q = B.tx[x.i], i = +el.dataset.v; x.pick = i; const ok = i === q.a; H.tone(ok);
 if (ok) { if (x.first) H.gain(10); x.v = x.v.map((n, k) => n + q.o[i].d[k]); } else x.first = false;
 re();
};
A.boptn = () => { const x = L('bridge').tx; x.i++; x.pick = null; x.first = true; re(); };
A.bkind = el => { const k = L('bridge').kind, q = B.kinds[k.i]; k.pick = el.dataset.v; const ok = k.pick === q.a; H.tone(ok); if (ok && k.first) H.gain(10); if (!ok) k.first = false; re(); };
A.bkindn = () => { const k = L('bridge').kind; k.i++; k.pick = null; k.first = true; re(); };

let anim;
function countUp(from, to) {
 const el = H.$('#jarnum'); if (!el || from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const t0 = performance.now(); cancelAnimationFrame(anim);
 const step = t => { const k = Math.min(1, (t - t0) / 650); const e = 1 - Math.pow(1 - k, 3); el.textContent = H.npr(from + (to - from) * e); if (k < 1) anim = requestAnimationFrame(step); };
 anim = requestAnimationFrame(step);
}

/* drag and drop for the sorting game */
let drag = null;
document.addEventListener('pointerdown', e => {
 const c = e.target.closest('.chip'); if (!c) return;
 drag = {i:+c.dataset.i, x:e.clientX, y:e.clientY, el:c, g:null, id:e.pointerId};
 try { c.setPointerCapture(e.pointerId); } catch (_) {}
});
document.addEventListener('pointermove', e => {
 if (!drag || e.pointerId !== drag.id) return;
 if (!drag.g && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { drag.g = drag.el.cloneNode(true); drag.g.classList.add('ghostchip', 'sel'); document.body.appendChild(drag.g); drag.el.style.opacity = .35; }
 if (drag.g) {
  drag.g.style.left = e.clientX + 'px'; drag.g.style.top = e.clientY + 'px';
  H.$$('.bin').forEach(b => b.classList.remove('hot'));
  const t = document.elementFromPoint(e.clientX, e.clientY), b = t && t.closest('.bin'); if (b) b.classList.add('hot');
 }
});
const endDrag = e => {
 if (!drag || e.pointerId !== drag.id) return;
 const d = drag; drag = null;
 if (d.g) { d.g.remove(); d.el.style.opacity = ''; const t = document.elementFromPoint(e.clientX, e.clientY), b = t && t.closest('.bin'); if (b) H.drop(d.i, b.dataset.b); else re(); }
 else H.pickChip(d.i);
};
document.addEventListener('pointerup', endDrag);
document.addEventListener('pointercancel', () => { if (drag && drag.g) { drag.g.remove(); drag.el.style.opacity = ''; } drag = null; });
document.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c && e.detail === 0) H.pickChip(+c.dataset.i); });
})();
