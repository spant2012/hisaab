/* Worksheets for teachers, expert practice and the install helper */
(() => {
const H = window.H, A = H.acts = H.acts || {};
const $ = s => document.querySelector(s);

/* ---------- worksheets: one A4 sheet per stop ---------- */
H.WS = {
 tea: {aim: 'Tell business money from personal money, and work out a day\'s profit.', q: [
  ['Sita runs a tea stall. Today she sold tea worth NPR 3,200. She spent NPR 1,100 on milk, tea leaves and sugar, and NPR 300 on gas. What is her profit for the day?', 'NPR 3,200 − 1,100 − 300 = NPR 1,800.', 2],
  ['Write asset, expense, liability or income next to each: (a) the stove (b) milk used today (c) money borrowed from a cousin (d) today\'s tea sales.', '(a) asset (b) expense (c) liability (d) income.', 3],
  ['Sita takes NPR 500 from the stall\'s cash box to buy a school bag for her son. Is this a business expense? Explain.', 'No. It is personal use, called drawings. It lowers her capital, not the profit.', 3],
  ['A customer drinks tea worth NPR 200 and promises to pay next week. Has Sita earned income today?', 'Yes. Income is earned when the sale happens. The customer now owes her NPR 200 (a receivable).', 2],
  ['Sita\'s profit was NPR 1,800, but her cash box has only NPR 1,500 more than this morning. Give one reason why.', 'Any one: a sale on credit has not been paid yet; she took money out for herself; she paid for stock that will be used tomorrow.', 3],
  ['Complete: Income − Expenses = ______. If income is NPR 5,000 and profit is NPR 1,200, what were the expenses?', 'Profit. Expenses = 5,000 − 1,200 = NPR 3,800.', 2]],
  notes: ['Time: about 40 minutes.', 'Start (5 min): ask the class what someone needs to run a tea stall, and sort the answers into "owns", "owes" and "uses up".', 'Main (25 min): questions 1 to 4 in pairs, then discuss question 5 together.', 'Close (10 min): each student writes one sentence on why profit is not the same as cash.', 'Watch for: students calling the stove an expense, and mixing the owner\'s money with the stall\'s.']},
 bridge: {aim: 'Use the accounting equation and see how each deal changes two things.', q: [
  ['Write the accounting equation.', 'Assets = Liabilities + Capital.', 1],
  ['Ram starts a shop with NPR 50,000 of his own money and a bank loan of NPR 30,000. What are his total assets?', 'NPR 80,000 (all in cash at the start).', 2],
  ['Show what happens to assets, liabilities and capital: (a) buys furniture for cash NPR 10,000 (b) buys goods on credit NPR 8,000 (c) pays NPR 5,000 to that supplier.', '(a) Furniture up 10,000, cash down 10,000, total assets unchanged. (b) Assets up 8,000, liabilities up 8,000. (c) Cash down 5,000, liabilities down 5,000.', 4],
  ['Assets are NPR 1,20,000 and liabilities are NPR 45,000. What is the capital?', 'NPR 75,000.', 2],
  ['Ram takes NPR 4,000 from the shop for personal use. What happens to the equation?', 'Cash (an asset) falls by 4,000 and capital falls by 4,000 as drawings. Both sides still match.', 3],
  ['True or false: every transaction changes at least two things in the equation.', 'True.', 1]],
  notes: ['Time: about 40 minutes.', 'Start: draw three columns on the board, Assets, Liabilities and Capital, and run one deal through them together.', 'Main: questions 2 to 5 in pairs, filling in the three columns for each deal.', 'Close: ask a student to explain why buying furniture for cash does not change total assets.', 'Watch for: students who think a cash purchase of an asset makes the business richer.']},
 cross: {aim: 'Know which side is debit and which is credit, and use T-accounts.', q: [
  ['On which side of an account is debit written?', 'The left side.', 1],
  ['Debit or credit to increase each: (a) Cash (b) Capital (c) Bank loan (d) Rent expense (e) Sales.', '(a) Debit (b) Credit (c) Credit (d) Debit (e) Credit.', 3],
  ['Bought a computer for cash, NPR 60,000. Name the two accounts and the side of each.', 'Computer account, debit NPR 60,000. Cash account, credit NPR 60,000.', 2],
  ['Paid salary NPR 15,000 from the bank. Name the two accounts and the side of each.', 'Salary account, debit. Bank account, credit.', 2],
  ['Draw a T-account for Cash: capital brought in NPR 40,000, rent paid NPR 8,000, cash sales NPR 12,000. What is the balance?', 'Debit side 40,000 + 12,000 = 52,000. Credit side 8,000. Debit balance NPR 44,000.', 4],
  ['Does "credit" mean good news for the business? Explain.', 'No. Debit and credit only mean left and right.', 1]],
  notes: ['Time: about 40 minutes.', 'Start: teach the memory aid DEAD CLIC. Debit for Drawings, Expenses, Assets. Credit for Liabilities, Income, Capital.', 'Main: questions 2 to 5. Let students draw the T on paper for question 5.', 'Close: quick fire, call out an account and the class shows left or right hand.', 'Watch for: the belief that debit is bad and credit is good.']},
 journal: {aim: 'Record transactions in the journal with a narration.', q: [
  ['What is a journal?', 'The book of first entry. Each transaction is recorded in date order with the debit, the credit and a short narration.', 2],
  ['Jan 1: started business with cash NPR 1,00,000. Write the journal entry.', 'Cash A/c Dr 1,00,000. To Capital A/c 1,00,000. (Being business started with cash.)', 2],
  ['Jan 3: bought goods on credit from Hari, NPR 20,000.', 'Purchases A/c Dr 20,000. To Hari A/c 20,000. (Being goods bought on credit.)', 2],
  ['Jan 5: sold goods for cash, NPR 15,000.', 'Cash A/c Dr 15,000. To Sales A/c 15,000. (Being goods sold for cash.)', 2],
  ['Jan 8: paid Hari NPR 12,000 in cash.', 'Hari A/c Dr 12,000. To Cash A/c 12,000. (Being part payment made to Hari.)', 2],
  ['What is a compound entry? Give one example.', 'One entry with more than one debit or credit. Example: Rent A/c Dr 5,000 and Electricity A/c Dr 2,000, To Cash A/c 7,000.', 3]],
  notes: ['Time: about 45 minutes.', 'Start: show one complete entry on the board, with date, Dr line, "To" line, amounts and narration.', 'Main: questions 2 to 5 on a ruled journal page. Check that every entry has a narration.', 'Close: students swap books and check each other\'s debits and credits.', 'Watch for: missing narrations, and writing "To" on the debit line.']},
 rock: {aim: 'Prepare a trial balance and know which errors it can and cannot find.', q: [
  ['What does a trial balance check?', 'That the total of debit balances equals the total of credit balances.', 1],
  ['Prepare a trial balance: Cash 25,000, Capital 60,000, Purchases 30,000, Sales 40,000, Furniture 35,000, Creditors 10,000, Rent 5,000, Debtors 15,000.', 'Debit: Cash, Purchases, Furniture, Rent, Debtors = 1,10,000. Credit: Capital, Sales, Creditors = 1,10,000. Totals agree.', 5],
  ['A sale of NPR 4,000 was not recorded anywhere. Will the trial balance still agree?', 'Yes. An error of omission leaves both sides equal.', 2],
  ['Furniture bought for NPR 8,000 was debited to the Purchases account. Name this error.', 'An error of principle: a long-term asset was treated as an expense.', 2],
  ['A debtor balance of NPR 2,500 was written as NPR 5,200 in the trial balance. What happens?', 'The trial balance will not agree. The debit side is NPR 2,700 too high.', 2],
  ['Name two errors that a trial balance cannot find.', 'Any two: omission, commission, principle, compensating errors, complete reversal of entries.', 2]],
  notes: ['Time: about 45 minutes.', 'Start: remind students that every debit has a matching credit, so the totals should agree.', 'Main: question 2 as a table, then questions 3 to 6.', 'Close: discuss why a trial balance that agrees can still hide mistakes.', 'Watch for: putting Sales or Capital on the debit side.']},
 bazaar: {aim: 'Work out gross and net profit and sort items for the balance sheet.', q: [
  ['Write the formula for gross profit.', 'Gross profit = Sales − Cost of goods sold.', 1],
  ['Opening stock 10,000, purchases 50,000, closing stock 12,000, sales 75,000. Find the cost of goods sold and the gross profit.', 'Cost of goods sold = 10,000 + 50,000 − 12,000 = 48,000. Gross profit = 75,000 − 48,000 = NPR 27,000.', 4],
  ['Expenses are salary 8,000, rent 6,000 and depreciation 3,000. Using question 2, what is the net profit?', '27,000 − 17,000 = NPR 10,000.', 2],
  ['Where does closing stock appear in the balance sheet?', 'Under current assets.', 1],
  ['Rent of NPR 1,000 for this year is still unpaid at the year end. How is it treated?', 'Add it to this year\'s rent expense, and show NPR 1,000 outstanding rent as a current liability.', 3],
  ['Classify each: building, bank overdraft, debtors, capital, a loan due in five years.', 'Building: non-current asset. Bank overdraft: current liability. Debtors: current asset. Capital: owner\'s equity. Five-year loan: non-current liability.', 4]],
  notes: ['Time: about 45 minutes.', 'Start: show a simple income statement and balance sheet side by side.', 'Main: questions 2 and 3 as a worked statement, then questions 4 to 6.', 'Close: ask why unpaid rent still counts as this year\'s expense.', 'Watch for: subtracting closing stock twice, or adding it to purchases.']},
 factory: {aim: 'Use fixed and variable costs to find contribution and break-even.', q: [
  ['Explain fixed and variable costs, with one example of each.', 'Fixed costs stay the same whatever the output, like rent. Variable costs rise with output, like raw materials.', 2],
  ['A noodle maker has fixed costs of NPR 24,000 a month. Each packet sells for NPR 30 and costs NPR 18 to make. Find the contribution per packet and the break-even point.', 'Contribution = 30 − 18 = NPR 12. Break-even = 24,000 ÷ 12 = 2,000 packets.', 4],
  ['What is the profit if they sell 3,000 packets?', '3,000 × 12 − 24,000 = NPR 12,000.', 2],
  ['Materials 40,000, direct labour 25,000, direct expenses 5,000. Find the prime cost.', 'NPR 70,000.', 1],
  ['Using question 2, what is the margin of safety at sales of 3,000 packets?', '3,000 − 2,000 = 1,000 packets, which is a third of sales.', 2],
  ['The price rises to NPR 33 and the variable cost stays at NPR 18. What is the new break-even point?', '24,000 ÷ 15 = 1,600 packets.', 2]],
  notes: ['Time: about 40 minutes.', 'Start: ask which costs of a noodle factory would change if it made twice as many packets.', 'Main: questions 2, 3, 5 and 6 as one story. Let students check with the break-even tool on the site.', 'Close: discuss why a higher price lowers the break-even point.', 'Watch for: dividing fixed costs by the price instead of the contribution.']},
 summit: {aim: 'Work with VAT, read key ratios and know what an auditor does.', q: [
  ['What is the standard VAT rate in Nepal?', '13%.', 1],
  ['A price before VAT is NPR 20,000. Find the VAT and the total.', 'VAT = NPR 2,600. Total = NPR 22,600.', 2],
  ['A bill including VAT is NPR 11,300. What was the price before VAT?', '11,300 ÷ 1.13 = NPR 10,000.', 2],
  ['Current assets are NPR 90,000 and current liabilities NPR 45,000. Find the current ratio.', '2 : 1.', 2],
  ['Sales are NPR 2,00,000 and net profit NPR 20,000. Find the net profit margin.', '20,000 ÷ 2,00,000 × 100 = 10%.', 2],
  ['In one sentence, what does an auditor do?', 'An auditor independently checks the accounts and gives an opinion on whether they show a true and fair view.', 2]],
  notes: ['Time: about 40 minutes.', 'Start: bring a real shop bill and find the VAT line on it.', 'Main: questions 2 to 5. Students can check VAT answers with the VAT tool on the site.', 'Close: ask why a bank would care about a business\'s current ratio.', 'Watch for: taking 13% of the total to remove VAT, instead of dividing by 1.13.']}
};

H.drawSheets = () => {
 $('#sheetlist').innerHTML = H.STOPS.map((s, i) => `<a class="door" href="#ws-${s.id}"><span class="wsnum">${i + 1}</span><span><b>${s.name}</b><span>${H.WS[s.id].aim}</span></span></a>`).join('');
};
let wsShow = false;
H.drawWS = id => {
 const s = H.STOPS.find(x => x.id === id), w = H.WS[id]; if (!s || !w) { location.hash = '#sheets'; return; }
 const i = H.STOPS.indexOf(s), marks = w.q.reduce((t, q) => t + q[2], 0);
 $('#wsbody').innerHTML = `<div class="wsbar noprint"><a class="ghost" href="#sheets">All worksheets</a><span><button class="ghost" data-act="wsans" aria-pressed="${wsShow}">${wsShow ? 'Hide answers' : 'Show answers and notes'}</button><button class="go small" data-act="wsprint">Print</button></span></div>
 <article class="paper">
  <header><div class="pbrand">Hisaab trail · Worksheet ${i + 1}</div><h2>${s.name}</h2><p class="paim">${w.aim}</p>
   <div class="pmeta"><span>Name</span><span>Class</span><span>Date</span><span>Marks: ____ / ${marks}</span></div></header>
  <ol class="pq">${w.q.map(q => `<li><p>${q[0]} <em>[${q[2]}]</em></p><div class="lines"></div>${wsShow ? `<p class="pans"><b>Answer:</b> ${q[1]}</p>` : ''}</li>`).join('')}</ol>
  ${wsShow ? `<section class="pnotes"><h3>Teacher notes</h3><ul>${w.notes.map(n => `<li>${n}</li>`).join('')}</ul></section>` : ''}
  <footer>Examples use Nepali rupees. Students can practise this topic at the ${s.name} stop.</footer>
 </article>`;
};
A.wsans = () => { wsShow = !wsShow; H.drawWS(H.wsId); };
A.wsprint = () => { try { window.print(); } catch (e) { H.toast('Printing is not allowed here. Open the site in your browser to print.'); } };

/* ---------- expert practice ---------- */
H.CASE = {
 name: 'Himal Traders',
 pl: [['Sales', 1200000], ['Cost of goods sold', 840000], ['Gross profit', 360000], ['Operating expenses', 210000], ['Interest', 30000], ['Net profit before tax', 120000]],
 bs: [['Inventory', 150000], ['Debtors', 100000], ['Cash', 50000], ['Current assets', 300000], ['Non-current assets', 700000], ['Current liabilities', 150000], ['Long-term loan', 300000], ['Owner\'s equity', 550000]],
 q: [
  ['Current ratio', 'Current assets ÷ current liabilities', 2, 0.01, '3,00,000 ÷ 1,50,000 = 2. The business has two rupees of short-term assets for each rupee it owes soon.', ''],
  ['Quick ratio', '(Current assets − inventory) ÷ current liabilities', 1, 0.01, '(3,00,000 − 1,50,000) ÷ 1,50,000 = 1. Without selling stock, it can just cover what it owes soon.', ''],
  ['Gross margin', 'Gross profit ÷ sales × 100', 30, 0.1, '3,60,000 ÷ 12,00,000 × 100 = 30%.', '%'],
  ['Net margin', 'Net profit ÷ sales × 100', 10, 0.1, '1,20,000 ÷ 12,00,000 × 100 = 10%.', '%'],
  ['Debt to equity', 'Long-term loan ÷ owner\'s equity', 0.55, 0.01, '3,00,000 ÷ 5,50,000 = 0.55. Lenders fund a little over half as much as the owner.', ''],
  ['Inventory turnover', 'Cost of goods sold ÷ inventory', 5.6, 0.05, '8,40,000 ÷ 1,50,000 = 5.6 times a year, so stock sits for about 65 days.', 'times'],
  ['Return on capital employed', '(Net profit + interest) ÷ (equity + long-term loan) × 100', 17.6, 0.2, '(1,20,000 + 30,000) ÷ (5,50,000 + 3,00,000) × 100 = 17.6%.', '%'],
  ['Interest cover', '(Net profit + interest) ÷ interest', 5, 0.05, '1,50,000 ÷ 30,000 = 5 times. Profit covers the interest five times over.', 'times']]
};
H.EXPQ = [
 {q: 'The owner takes goods costing NPR 8,000 from the shop for personal use. Which entry is right?', o: ['Drawings Dr, Purchases Cr', 'Purchases Dr, Drawings Cr', 'Drawings Dr, Sales Cr'], a: 0, why: 'The goods were bought for resale, so Purchases is reduced (credited) and the owner\'s Drawings rise (debited) at cost.'},
 {q: 'A machine costs NPR 50,000. Depreciation is 20% a year on the reducing balance. What is the charge in year two?', o: ['NPR 10,000', 'NPR 8,000', 'NPR 9,000'], a: 1, why: 'Year one: 20% of 50,000 = 10,000, leaving 40,000. Year two: 20% of 40,000 = 8,000.'},
 {q: 'Insurance paid in advance for next year appears in this year\'s balance sheet as:', o: ['A current liability', 'An expense', 'A current asset'], a: 2, why: 'It is paid but not yet used, so the business is owed that cover. It is a prepaid expense, a current asset.'},
 {q: 'Which error will stop the trial balance from agreeing?', o: ['A sale left out entirely', 'The sales day book added up short', 'Furniture posted to Purchases'], a: 1, why: 'If the sales book is undercast, the Sales account gets less credit while each debtor is posted correctly, so the totals differ.'},
 {q: 'The bank statement shows charges of NPR 500 that are not in the cash book. Starting from the cash book balance, you should:', o: ['Add 500', 'Deduct 500', 'Ignore it'], a: 1, why: 'The bank has already taken the money, so the cash book balance is too high by 500.'},
 {q: 'Closing stock is overstated by NPR 5,000. What happens to this year\'s profit?', o: ['Overstated by 5,000', 'Understated by 5,000', 'No effect'], a: 0, why: 'Higher closing stock lowers the cost of goods sold, so profit rises by the same amount.'},
 {q: 'Fixed costs are NPR 2,00,000 and the contribution margin ratio is 40%. What are break-even sales?', o: ['NPR 80,000', 'NPR 5,00,000', 'NPR 2,40,000'], a: 1, why: 'Break-even sales = fixed costs ÷ contribution margin ratio = 2,00,000 ÷ 0.4 = 5,00,000.'},
 {q: 'A business has a current ratio of 2.5 but a quick ratio of 0.8. This most likely means:', o: ['It holds a lot of inventory', 'It has too much cash', 'It has no debtors'], a: 0, why: 'The gap between the two ratios is inventory. Most of its short-term assets are stock that still has to be sold.'}
];
H.drawExpert = () => {
 const c = H.CASE, ex = H.S.expert || (H.S.expert = {r: {}, m: {}});
 const f = n => H.num(n);
 const done = Object.keys(ex.r).filter(k => ex.r[k]).length + Object.keys(ex.m).filter(k => ex.m[k] === H.EXPQ[k].a).length;
 $('#expbody').innerHTML = `<div class="expscore"><b>${done}</b><span>of ${c.q.length + H.EXPQ.length} solved</span></div>
 <div class="card expcase"><h3>Case study: ${c.name}</h3><p class="muted">Use these figures for one year to work out each ratio. Type your answer and check it.</p>
  <div class="exptables"><table><caption>Income statement (NPR)</caption>${c.pl.map(r => `<tr><td>${r[0]}</td><td>${f(r[1])}</td></tr>`).join('')}</table>
  <table><caption>Balance sheet (NPR)</caption>${c.bs.map(r => `<tr><td>${r[0]}</td><td>${f(r[1])}</td></tr>`).join('')}</table></div>
  <ol class="expq">${c.q.map((q, i) => { const st = ex.r[i]; return `<li class="${st === true ? 'ok' : st === false ? 'no' : ''}"><div class="eqh"><b>${q[0]}</b><small>${q[1]}</small></div>
   <div class="eqr"><input type="number" inputmode="decimal" step="any" id="ex${i}" aria-label="${q[0]}" placeholder="Your answer" value="${ex.v && ex.v[i] !== undefined ? ex.v[i] : ''}"><span>${q[5]}</span><button class="go small" data-act="excheck" data-i="${i}">Check</button></div>
   ${st === true ? `<p class="fb ok"><b>Right</b>${q[4]}</p>` : st === false ? `<p class="fb no"><b>Not yet</b>Look at the formula and try again.</p>` : ''}</li>`; }).join('')}</ol></div>
 <h3 class="sub">Exam-style questions</h3>
 <div class="expmcq">${H.EXPQ.map((q, i) => { const p = ex.m[i], picked = p !== undefined; return `<div class="card"><p class="q" style="font-size:18px">${i + 1}. ${q.q}</p><div class="opts" style="grid-template-columns:minmax(0,1fr)">${q.o.map((o, j) => `<button class="opt ${picked ? (j === q.a ? 'right' : j === p ? 'wrong' : '') : ''}" data-act="expick" data-i="${i}" data-v="${j}" ${picked ? 'disabled' : ''}>${o}</button>`).join('')}</div>${picked ? `<div class="fb ${p === q.a ? 'ok' : 'no'}"><b>${p === q.a ? 'Right' : 'Not this time'}</b>${q.why}</div>` : ''}</div>`; }).join('')}</div>
 <p class="resetrow"><span class="muted small">Answers are saved on this device.</span><button class="linkbtn" data-act="exreset">Clear my answers</button></p>`;
};
A.excheck = el => {
 const i = +el.dataset.i, q = H.CASE.q[i], inp = $('#ex' + i), v = parseFloat(inp && inp.value);
 if (!isFinite(v)) { H.toast('Type a number first'); return; }
 const ok = Math.abs(v - q[2]) <= q[3] + 1e-9; const ex = H.S.expert;
 if (ok && ex.r[i] !== true) H.gain(10);
 ex.r[i] = ok; (ex.v = ex.v || {})[i] = v; H.tone(ok); H.save(); H.drawExpert(); checkExpertBadge();
};
A.expick = el => {
 const i = +el.dataset.i, v = +el.dataset.v, ex = H.S.expert; if (ex.m[i] !== undefined) return;
 ex.m[i] = v; const ok = v === H.EXPQ[i].a; H.tone(ok); if (ok) H.gain(10); H.save(); H.drawExpert(); checkExpertBadge();
};
A.exreset = () => { H.S.expert = {r: {}, m: {}}; H.save(); H.drawExpert(); };
function checkExpertBadge() { const ex = H.S.expert; const n = Object.values(ex.r).filter(Boolean).length + Object.keys(ex.m).filter(k => ex.m[k] === H.EXPQ[k].a).length; if (n === H.CASE.q.length + H.EXPQ.length) H.toast('Every expert question solved. Well done.'); }

/* ---------- install as an app ---------- */
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
addEventListener('appinstalled', () => { deferred = null; H.toast('Hisaab trail is on your home screen'); });
H.isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
A.install = async () => {
 if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch (e) {} deferred = null; return; }
 $('#sheet').innerHTML = `<div class="scrim" data-act="close"><div class="sheet" role="dialog" aria-modal="true" aria-label="Get the app"><div class="appicon">${H.appIcon()}</div><h3 style="text-align:center;margin:8px 0 4px">Keep Hisaab trail on your phone</h3><p class="muted" style="text-align:center">It opens like an app and works without internet once you have visited it.</p>
  <ol class="steps"><li><b>Android (Chrome):</b> tap the ⋮ menu, then <b>Install app</b> or <b>Add to Home screen</b>.</li><li><b>iPhone (Safari):</b> tap the Share button, then <b>Add to Home Screen</b>.</li><li><b>Computer (Chrome or Edge):</b> click the install icon at the right of the address bar.</li></ol>
  <p class="muted small" style="text-align:center">If you opened it inside another app, open it in your browser first.</p><div class="row"><button class="go" data-act="close">Got it</button></div></div></div>`;
};
H.appIcon = () => '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="aig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="#070b16"/><path d="M10 48 L26 22 L34 34 L41 25 L54 48Z" fill="url(#aig)"/><circle cx="46" cy="17" r="5" fill="#f1a637"/></svg>';
let top = true; try { top = window.top === window; } catch (e) { top = false; }
if (top && 'serviceWorker' in navigator && location.protocol === 'https:') { addEventListener('load', () => { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }); }
})();
