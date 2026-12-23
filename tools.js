/* Money tools: calculators with an advisor's note under each. */
(() => {
const H = window.H;
const A = H.acts = H.acts || {};
const n = H.num, npr = H.npr;

const icon = {
 emi:'<path d="M5 20h22M7 20V12l9-6 9 6v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M13 20v-5h6v5" fill="none" stroke="currentColor" stroke-width="2.2"/>',
 save:'<path d="M6 16a10 8 0 0 1 20 0v4a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M13 9h6M16 4v5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 interest:'<path d="M6 24 L12 17 L17 20 L26 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 8h6v6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 vat:'<rect x="7" y="4" width="18" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M11 10h10M11 15h10M11 20h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 margin:'<path d="M5 16 L16 5 h10 v10 L15 26z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="21" cy="10" r="2" fill="currentColor"/>',
 be:'<path d="M5 26 L27 8 M5 18 L27 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="17" cy="16" r="3" fill="currentColor"/>',
 dep:'<path d="M6 7 V25 H26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M10 10 L15 15 L19 13 L25 21" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
 budget:'<circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16 6 V16 L24 22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
};
H.toolIcon = id => `<svg viewBox="0 0 32 32" aria-hidden="true">${icon[id]}</svg>`;

const C1 = '#103f39', C2 = '#f1a637', C3 = '#e0543f', C4 = '#2f8f7a';
const figs = a => `<div class="figs">${a.map(([l, v]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
const legend = a => `<div class="legend">${a.map(([l, c]) => `<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>`;
const cols = (rows, colors, first, last) => {
 const max = Math.max(...rows.map(r => r.reduce((s, x) => s + Math.max(0, x), 0)), 1);
 return `<div class="cols" aria-hidden="true">${rows.map(r => `<div style="height:${r.reduce((s, x) => s + Math.max(0, x), 0) / max * 100}%">${r.map((x, i) => `<i style="height:${Math.max(0, x) / Math.max(1, r.reduce((s, y) => s + Math.max(0, y), 0)) * 100}%;background:${colors[i]}"></i>`).join('')}</div>`).join('')}</div><div class="axis"><span>${first}</span><span>${last}</span></div>`;
};
const split = parts => { const t = parts.reduce((s, p) => s + Math.max(0, p[0]), 0) || 1; return `<div class="split">${parts.map(([v, c]) => `<i style="width:${Math.max(0, v) / t * 100}%;background:${c}"></i>`).join('')}</div>`; };

H.TOOLS = [
 {id:'emi', name:'Loan EMI', blurb:'Monthly payment and total interest on any loan', f:[
   {k:'p', l:'Loan amount', u:'NPR', min:10000, max:5000000, step:10000, d:500000},
   {k:'rate', l:'Interest rate', u:'% a year', min:1, max:24, step:0.25, d:11},
   {k:'yrs', l:'Time to repay', u:'years', min:1, max:30, step:1, d:5}],
  calc: v => {
   const r = v.rate / 1200, m = Math.max(1, Math.round(v.yrs * 12));
   const emi = r ? v.p * r * Math.pow(1 + r, m) / (Math.pow(1 + r, m) - 1) : v.p / m;
   const total = emi * m, int = total - v.p;
   let bal = v.p; const yrs = [];
   for (let y = 0; y < Math.ceil(m / 12); y++) { let pi = 0, ii = 0; for (let k = 0; k < 12 && y * 12 + k < m; k++) { const i = bal * r; ii += i; pi += emi - i; bal -= emi - i; } yrs.push([pi, ii]); }
   return `<div class="kl">You pay every month</div><div class="key">${npr(emi)}</div>
   ${figs([['Total interest', npr(int)], ['Total you repay', npr(total)], ['Interest share', H.pct(int / total * 100)]])}
   <details class="more"><summary>See the breakdown</summary>${split([[v.p, C1], [int, C2]])}${legend([['Loan amount', C1], ['Interest', C2]])}
   <h4 style="margin:22px 0 2px">What each year's payments go to</h4><p class="muted small" style="margin:0">Early payments are mostly interest. Later ones mostly repay the loan.</p>
   ${cols(yrs, [C1, C2], 'Year 1', 'Year ' + yrs.length)}
   </details>
   ${H.advisor('Advisor\'s note', `Before signing, compare the total you repay, not just the monthly amount. Stretching this loan from ${v.yrs} to ${v.yrs + 2} years would lower the EMI but add about ${npr(longer(v) - int)} more interest. Paying a little extra each month shortens a loan sharply.`)}`;
  }},
 {id:'save', name:'Savings growth', blurb:'How regular saving grows with interest', f:[
   {k:'s0', l:'Money you start with', u:'NPR', min:0, max:1000000, step:1000, d:10000},
   {k:'d', l:'Saved every month', u:'NPR', min:0, max:100000, step:500, d:3000},
   {k:'rate', l:'Interest rate', u:'% a year', min:0, max:15, step:0.25, d:7},
   {k:'yrs', l:'For how long', u:'years', min:1, max:40, step:1, d:10}],
  calc: v => {
   const r = v.rate / 1200; let bal = v.s0, dep = v.s0; const rows = [];
   for (let m = 1; m <= v.yrs * 12; m++) { bal = bal * (1 + r) + v.d; dep += v.d; if (m % 12 === 0) rows.push([dep, bal - dep]); }
   const dbl = v.rate > 0 ? 72 / v.rate : 0;
   return `<div class="kl">After ${v.yrs} years you would have</div><div class="key">${npr(bal)}</div>
   ${figs([['You put in', npr(dep)], ['Interest earned', npr(bal - dep)], ['Interest share', H.pct(bal ? (bal - dep) / bal * 100 : 0)]])}
   <details class="more"><summary>See the breakdown</summary>${cols(rows, [C1, C2], 'Year 1', 'Year ' + v.yrs)}${legend([['What you saved', C1], ['Interest on top', C2]])}
   </details>
   ${H.advisor('Advisor\'s note', (dbl ? `The rule of 72: at ${H.pct(v.rate, 2)} a year, money roughly doubles in about ${Math.round(dbl)} years. ` : '') + 'Notice how the gold part grows faster near the end. Time does more work than the amount, so starting early matters more than starting big. Interest income may be taxed, and real returns depend on inflation.')}`;
  }},
 {id:'interest', name:'Simple vs compound', blurb:'Why interest on interest matters', f:[
   {k:'p', l:'Amount', u:'NPR', min:1000, max:2000000, step:1000, d:100000},
   {k:'rate', l:'Interest rate', u:'% a year', min:1, max:24, step:0.5, d:10},
   {k:'yrs', l:'Years', u:'years', min:1, max:30, step:1, d:10}],
  calc: v => {
   const si = v.p * v.rate * v.yrs / 100, ci = v.p * (Math.pow(1 + v.rate / 100, v.yrs) - 1);
   const rows = []; for (let y = 1; y <= v.yrs; y++) rows.push([y, v.p * v.rate * y / 100, v.p * (Math.pow(1 + v.rate / 100, y) - 1)]);
   const show = rows.filter((r, i) => rows.length <= 8 || i % Math.ceil(rows.length / 8) === 0 || i === rows.length - 1);
   return `<div class="kl">Compound earns this much more</div><div class="key">${npr(ci - si)}</div>
   <details class="more"><summary>See the breakdown</summary><div class="bars"><div class="hbar"><span>Simple</span><div style="width:${Math.max(30, si / ci * 100)}%;background:${C1}">${npr(si)}</div></div><div class="hbar"><span>Compound</span><div style="width:100%;background:${C2};color:#3a2400">${npr(ci)}</div></div></div>
   <div class="scroll"><table><thead><tr><th>Year</th><th>Simple interest</th><th>Compound interest</th><th>Gap</th></tr></thead><tbody>${show.map(r => `<tr><td>${r[0]}</td><td>${n(r[1])}</td><td>${n(r[2])}</td><td>${n(r[2] - r[1])}</td></tr>`).join('')}</tbody></table></div>
   </details>
   ${H.advisor('Advisor\'s note', 'Simple interest is worked out on the original amount only. Compound interest is also charged on interest already added, so it snowballs. It helps you when you save and hurts you when you borrow, especially on credit cards and late payments.')}`;
  }},
 {id:'vat', name:'VAT 13%', blurb:'Add VAT to a price or take it out of a total', mode:['Add VAT', 'Remove VAT'], f:[
   {k:'a', l:'Amount', u:'NPR', min:0, max:1000000, step:100, d:10000},
   {k:'rate', l:'VAT rate', u:'%', min:0, max:30, step:0.5, d:13}],
  calc: (v, mode) => {
   const add = mode === 0, rt = v.rate / 100;
   const base = add ? v.a : v.a / (1 + rt), vat = base * rt, total = base + vat;
   return `<div class="kl">${add ? 'Total with VAT' : 'Price before VAT'}</div><div class="key">${npr(add ? total : base)}</div>
   ${figs([['Price before VAT', npr(base)], ['VAT at ' + H.pct(v.rate, 2), npr(vat)], ['Total bill', npr(total)]])}
   ${split([[base, C1], [vat, C2]])}${legend([['Price', C1], ['VAT', C2]])}
   ${H.advisor('Advisor\'s note', 'Nepal\'s standard VAT rate is 13%. Only VAT-registered businesses may charge it, and some basic goods and services are exempt. To take VAT out of a total, divide by 1.13. Do not simply subtract 13%, which gives the wrong answer.')}`;
  }},
 {id:'margin', name:'Profit and margin', blurb:'Profit, margin, markup and the right price', f:[
   {k:'cp', l:'Cost price', u:'NPR', min:1, max:100000, step:1, d:200},
   {k:'sp', l:'Selling price', u:'NPR', min:1, max:150000, step:1, d:250},
   {k:'tm', l:'Margin you want', u:'%', min:1, max:90, step:1, d:30}],
  calc: v => {
   const pr = v.sp - v.cp, mg = pr / v.sp * 100, mk = pr / v.cp * 100, need = v.cp / (1 - v.tm / 100);
   return `<div class="kl">${pr >= 0 ? 'Profit on each sale' : 'Loss on each sale'}</div><div class="key" style="color:${pr < 0 ? 'var(--bad)' : 'inherit'}">${npr(pr)}</div>
   ${figs([['Margin (of price)', H.pct(mg)], ['Markup (on cost)', H.pct(mk)], ['Price for ' + v.tm + '% margin', npr(need)]])}
   ${split([[Math.min(v.cp, v.sp), C1], [Math.max(0, pr), C2]])}${legend([['Cost', C1], ['Profit', C2]])}
   ${H.advisor('Advisor\'s note', 'Margin and markup are easy to mix up. Margin is profit as a share of the selling price; markup is profit as a share of cost. A 50% markup is only a 33% margin. When someone quotes a percentage, always ask: of what?')}`;
  }},
 {id:'be', name:'Break-even', blurb:'How many sales before you make a profit', f:[
   {k:'fc', l:'Fixed costs a month', u:'NPR', min:0, max:1000000, step:500, d:18000},
   {k:'p', l:'Price per unit', u:'NPR', min:1, max:10000, step:1, d:25},
   {k:'vc', l:'Variable cost per unit', u:'NPR', min:0, max:10000, step:1, d:10},
   {k:'tp', l:'Profit you want a month', u:'NPR', min:0, max:1000000, step:500, d:12000}],
  calc: v => {
   const c = v.p - v.vc;
   if (c <= 0) return `<div class="kl">No break-even point</div><div class="key warn">Price is too low</div><p>Each unit costs at least as much as it sells for, so more sales only make a bigger loss. Raise the price or cut the variable cost.</p>`;
   const be = v.fc / c, tu = (v.fc + v.tp) / c;
   return `<div class="kl">Units to break even each month</div><div class="key">${n(Math.ceil(be))}</div>
   ${figs([['Each unit contributes', npr(c)], ['Break-even sales', npr(Math.ceil(be) * v.p)], ['Units for your target', n(Math.ceil(tu))], ['About a day (30 days)', n(Math.ceil(tu / 30)) + ' units']])}
   <div class="chart" id="bechart" data-be="${be}" data-tu="${tu}"></div>
   ${legend([['Sales income', C4], ['Total cost', C3], ['Fixed cost', '#8a9a94']])}
   ${H.advisor('Advisor\'s note', `Each unit adds ${npr(c)} towards fixed costs. The first ${n(Math.ceil(be))} units each month pay the rent and wages; only after that does each sale become profit. That is why cutting a fixed cost, or raising contribution by even one rupee, moves break-even so much.`)}`;
  }},
 {id:'dep', name:'Depreciation', blurb:'Straight line and reducing balance, side by side', f:[
   {k:'cost', l:'Cost of the asset', u:'NPR', min:1000, max:10000000, step:1000, d:150000},
   {k:'scrap', l:'Value at the end', u:'NPR', min:0, max:5000000, step:1000, d:15000},
   {k:'life', l:'Useful life', u:'years', min:1, max:30, step:1, d:5},
   {k:'wdv', l:'Reducing balance rate', u:'% a year', min:1, max:60, step:1, d:25}],
  calc: v => {
   const sl = Math.max(0, v.cost - v.scrap) / v.life; let bs = v.cost, bw = v.cost; const rows = [];
   for (let y = 1; y <= v.life; y++) { const dw = bw * v.wdv / 100; const ds = Math.min(sl, Math.max(0, bs - v.scrap)); bs -= ds; bw -= dw; rows.push([y, ds, bs, dw, bw]); }
   return `<div class="kl">Straight line, each year</div><div class="key">${npr(sl)}</div>
   ${figs([['Straight-line rate', H.pct(sl / v.cost * 100)], ['Year 1, reducing balance', npr(rows[0][3])], ['Book value after ' + v.life + ' yrs, reducing balance', npr(bw)]])}
<details class="more"><summary>See the breakdown</summary>   <h4 style="margin:20px 0 2px">Book value at the end of each year</h4>
   <div class="pairs" aria-hidden="true">${rows.map(r => `<div><i style="height:${r[2] / v.cost * 100}%;background:${C1}"></i><i style="height:${r[4] / v.cost * 100}%;background:${C2}"></i></div>`).join('')}</div><div class="axis"><span>Year 1</span><span>Year ${v.life}</span></div>
   ${legend([['Book value, straight line', C1], ['Book value, reducing balance', C2]])}
   <div class="scroll" style="margin-top:14px"><table><thead><tr><th>Year</th><th>SL charge</th><th>SL value</th><th>RB charge</th><th>RB value</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${n(r[1])}</td><td>${n(r[2])}</td><td>${n(r[3])}</td><td>${n(r[4])}</td></tr>`).join('')}</tbody></table></div>
   </details>
   ${H.advisor('Advisor\'s note', 'Straight line spreads the cost evenly. Reducing balance charges more in the early years, when an asset is newest and most useful. For tax in Nepal, assets are grouped into pools with set rates, so the tax figure can differ from the figure in your books.')}`;
  }},
 {id:'budget', name:'Monthly budget', blurb:'Split income between needs, wants and savings', f:[
   {k:'inc', l:'Monthly income', u:'NPR', min:1000, max:1000000, step:1000, d:40000},
   {k:'need', l:'Needs (rent, food, bills)', u:'%', min:0, max:100, step:1, d:50},
   {k:'want', l:'Wants (outings, shopping)', u:'%', min:0, max:100, step:1, d:30},
   {k:'save', l:'Savings and debt repayment', u:'%', min:0, max:100, step:1, d:20}],
  calc: v => {
   const t = v.need + v.want + v.save;
   return `<div class="kl">Set aside first, every month</div><div class="key">${npr(v.inc * v.save / 100)}</div>
   ${t !== 100 ? `<p class="warn">Your shares add up to ${t}%. Adjust them to make 100%.</p>` : ''}
   ${figs([['Needs', npr(v.inc * v.need / 100)], ['Wants', npr(v.inc * v.want / 100)], ['Savings', npr(v.inc * v.save / 100)], ['Saved in a year', npr(v.inc * v.save / 100 * 12)]])}
   ${split([[v.need, C1], [v.want, C3], [v.save, C2]])}${legend([['Needs', C1], ['Wants', C3], ['Savings', C2]])}
   ${H.advisor('Advisor\'s note', '50, 30 and 20 is a starting point, not a law. The habit that matters: move the savings out on the day income arrives. What is left can then be spent without worry. Keep about three to six months of needs as an emergency fund before investing.')}`;
  }}
];
function longer(v) { const r = v.rate / 1200, m = (v.yrs + 2) * 12; const e = r ? v.p * r * Math.pow(1 + r, m) / (Math.pow(1 + r, m) - 1) : v.p / m; return e * m - v.p; }

const vals = t => { const s = H.S.tools[t.id] = H.S.tools[t.id] || {}; const o = {}; t.f.forEach(f => { o[f.k] = typeof s[f.k] === 'number' ? s[f.k] : f.d; }); return o; };
const mode = t => (H.S.tools[t.id] && H.S.tools[t.id]._m) || 0;

H.renderTools = () => {
 const t = H.TOOLS.find(x => x.id === H.S.tool) || H.TOOLS[0];
 H.$('#toolnav').innerHTML = H.TOOLS.map(x => `<button data-act="tool" data-id="${x.id}" aria-pressed="${x.id === t.id}"><i>${H.toolIcon(x.id)}</i><span>${x.name}</span></button>`).join('');
 const v = vals(t);
 H.$('#toolbody').innerHTML = `<button class="backtools" data-act="toolsup"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>All 8 tools</button><div class="rhero" id="toolhero" aria-live="polite"></div><div class="card tin"><div class="tinh"><span class="tico">${H.toolIcon(t.id)}</span><div><h3>${t.name}</h3><p class="muted small">${t.blurb}</p></div></div>
  ${t.mode ? `<div class="seg" role="group">${t.mode.map((m, i) => `<button data-act="tmode" data-v="${i}" aria-pressed="${mode(t) === i}">${m}</button>`).join('')}</div>` : ''}
  <div class="mini" id="toolmini" aria-hidden="true"></div>
  ${t.f.map(f => `<div class="field"><label for="f-${t.id}-${f.k}"><span>${f.l}</span></label><div class="inp"><input type="number" inputmode="decimal" id="f-${t.id}-${f.k}" data-k="${f.k}" value="${v[f.k]}" min="0" step="${f.step}"><span>${f.u}</span></div>${f.u === 'NPR' ? `<small class="inwords" data-w="${f.k}">${H.inWords(v[f.k])}</small>` : ''}<input type="range" aria-label="${f.l}" data-k="${f.k}" min="${f.min}" max="${f.max}" step="${f.step}" value="${Math.min(f.max, Math.max(f.min, v[f.k]))}"></div>`).join('')}
  <button class="ghost" data-act="treset">Reset to example</button></div>
  <div class="card res" id="toolres"></div>`;
 H.$$('#toolbody input[type=range]').forEach(fill);
 H.slidePill(H.$('#toolnav'), H.$('#toolnav [aria-pressed=true]'));

 if (window.IntersectionObserver) { if (H._tio) H._tio.disconnect(); H._tio = new IntersectionObserver(es => { const m = H.$('#toolmini'); if (m) m.classList.toggle('show', !es[0].isIntersecting); }, { rootMargin: '-80px 0px 0px 0px' }); H._tio.observe(H.$('#toolhero')); }
 calcNow();
};
function calcNow() {
 const t = H.TOOLS.find(x => x.id === H.S.tool) || H.TOOLS[0];
 const tmp = document.createElement('div'); tmp.innerHTML = t.calc(vals(t), mode(t));
 const hero = H.$('#toolhero'); hero.innerHTML = '<span class="scan" aria-hidden="true"></span>'; hero.classList.remove('sweep'); void hero.offsetWidth; hero.classList.add('sweep');
 for (const el of [...tmp.children]) { if (el.matches('details, .chart, .advisor, .scroll, h4, .cols, .axis, .pairs') ) break; hero.appendChild(el); }
 H.$('#toolres').innerHTML = ''; [...tmp.children].forEach(el => H.$('#toolres').appendChild(el));
 hero.insertAdjacentHTML('beforeend', `<button class="copyres" data-act="copyres" aria-label="Copy this result"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 4H7a3 3 0 0 0-3 3v9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Copy</span></button>`);
 H.$$('#toolbody .inwords').forEach(el => { el.textContent = H.inWords(vals(t)[el.dataset.w]); });
 const kl = H.$('#toolhero .kl'), key = H.$('#toolhero .key'), mini = H.$('#toolmini');
 if (mini && kl && key) mini.innerHTML = '<span></span><b></b>', mini.firstChild.textContent = kl.textContent, mini.lastChild.textContent = key.textContent;
 drawBE();
}
function drawBE() {
 const box = H.$('#bechart'); if (!box) return;
 const v = vals(H.TOOLS.find(x => x.id === 'be'));
 const be = +box.dataset.be, tu = +box.dataset.tu, X = Math.max(be * 2, tu * 1.15, 10);
 const W = 600, Ht = 280, l = 12, r = 12, tp = 16, b = 30;
 const Y = Math.max(X * v.p, v.fc + X * v.vc);
 const sx = u => l + u / X * (W - l - r), sy = y => Ht - b - y / Y * (Ht - tp - b);
 const bx = sx(be), by = sy(be * v.p);
 box.innerHTML = `<svg viewBox="0 0 ${W} ${Ht}" role="img" aria-label="Break-even chart: sales line crosses the cost line at ${n(Math.ceil(be))} units">
  <path d="M${sx(0)} ${sy(0)} L${sx(be)} ${by} L${sx(be)} ${sy(be * (v.vc) + v.fc)}Z" fill="#e0543f22"/>
  <path d="M${sx(be)} ${by} L${sx(X)} ${sy(X * v.p)} L${sx(X)} ${sy(v.fc + X * v.vc)}Z" fill="#2f8f7a26"/>
  <path d="M${l} ${Ht - b} H${W - r}" stroke="var(--line)" stroke-width="2"/>
  <path d="M${sx(0)} ${sy(v.fc)} H${sx(X)}" stroke="#8a9a94" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M${sx(0)} ${sy(v.fc)} L${sx(X)} ${sy(v.fc + X * v.vc)}" stroke="${C3}" stroke-width="3.5" fill="none"/>
  <path d="M${sx(0)} ${sy(0)} L${sx(X)} ${sy(X * v.p)}" stroke="${C4}" stroke-width="3.5" fill="none"/>
  <path d="M${bx} ${by} V${Ht - b}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 4"/>
  <circle cx="${bx}" cy="${by}" r="8" fill="${C2}" stroke="var(--surface)" stroke-width="3"/>
  <text x="${bx + (bx > W * .6 ? -12 : 12)}" y="${by - 12}" text-anchor="${bx > W * .6 ? 'end' : 'start'}" font-family="Manrope,sans-serif" font-weight="800" font-size="16" fill="var(--ink)">Break-even: ${n(Math.ceil(be))} units</text>
  <text x="${sx(X * .2)}" y="${sy(v.fc + X * .2 * v.vc) + 28}" font-family="Inter,sans-serif" font-weight="600" font-size="14" fill="${C3}">Loss</text>
  <text x="${sx(X * .9)}" y="${sy(X * .9 * v.p) + 30}" text-anchor="end" font-family="Inter,sans-serif" font-weight="600" font-size="14" fill="${C4}">Profit</text>
  <text x="${l}" y="${Ht - 8}" font-family="Inter,sans-serif" font-size="13" fill="var(--muted)">0 units</text>
  <text x="${W - r}" y="${Ht - 8}" text-anchor="end" font-family="Inter,sans-serif" font-size="13" fill="var(--muted)">${n(X)} units</text></svg>`;
}

function fill(el) { const p = (el.value - el.min) / ((el.max - el.min) || 1) * 100; el.style.setProperty('--fill', Math.max(0, Math.min(100, p)) + '%'); }
function used(id) { if (H.S.used[id]) return; H.S.used[id] = 1; if (Object.keys(H.S.used).length >= 4) H.badge('tools'); }

document.addEventListener('input', e => {
 const k = e.target.dataset && e.target.dataset.k; if (!k || !e.target.closest('#toolbody')) return;
 const t = H.TOOLS.find(x => x.id === H.S.tool); const v = parseFloat(e.target.value);
 if (!isFinite(v) || v < 0) return;
 H.S.tools[t.id][k] = v;
 H.$$(`#toolbody [data-k="${k}"]`).forEach(el => { if (el !== e.target) el.value = el.type === 'range' ? Math.min(+el.max, Math.max(+el.min, v)) : v; if (el.type === 'range') fill(el); });
 used(t.id); calcNow(); H.save();
});
A.tool = el => { const tb = H.$('#toolbody'); tb.classList.add('loading'); H.S.tool = el.dataset.id; H.renderTools(); H.save(); clearTimeout(H._tload); H._tload = setTimeout(() => tb.classList.remove('loading'), 520); const top = H.$('#toolbody').getBoundingClientRect().top + scrollY - 84; scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
A.toolsup = () => { const top = H.$('#toolnav').getBoundingClientRect().top + scrollY - 100; scrollTo({ top: Math.max(0, top), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
A.tmode = el => { const t = H.TOOLS.find(x => x.id === H.S.tool); H.S.tools[t.id]._m = +el.dataset.v; used(t.id); H.renderTools(); H.save(); };
A.treset = () => { H.S.tools[H.S.tool] = {}; H.renderTools(); H.save(); };


A.copyres = () => {
 const t = H.TOOLS.find(x => x.id === H.S.tool) || H.TOOLS[0], h = H.$('#toolhero');
 const lines = [t.name, (h.querySelector('.kl')?.textContent || '') + ': ' + (h.querySelector('.key')?.textContent || '')];
 h.querySelectorAll('.figs div').forEach(d => lines.push((d.querySelector('span')?.textContent || '') + ': ' + (d.querySelector('b')?.textContent || '')));
 const txt = lines.join('\n') + '\n(Hisaab trail)';
 const done = () => { H.toast('Result copied'); const b = H.$('.copyres span'); if (b) b.textContent = 'Copied'; };
 if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => H.toast('Copy is not allowed here'));
 else H.toast('Copy is not allowed here');
};
})();
