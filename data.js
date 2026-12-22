/* Content for the Hisaab trail. Plain data, no logic. */
(() => {
const H = window.H = window.H || {};

H.STOPS = [
 {id:'tea',name:'The Tea Stall',x:70,y:482,built:true,line:'What money is, what a business is, and how one day of selling turns into profit.',topics:['Business money and personal money','What a business owns, owes and uses up','Income, expenses and profit','Why profit and cash are not the same']},
 {id:'bridge',name:'Balance Bridge',x:272,y:428,built:true,line:'The one equation behind every set of accounts in the world.',topics:['Assets, liabilities and capital','Why every deal changes two things','Drawings and money owed to you']},
 {id:'cross',name:'Two-Way Crossing',x:94,y:368,built:true,line:'Debits and credits, finally making sense.',topics:['Debit and credit','T-accounts','Rules for each kind of account']},
 {id:'journal',name:'Journal House',x:268,y:306,built:true,line:'Turning bills and receipts into a neat written record.',topics:['Bills, receipts and vouchers','Journal entries and the cash book','Posting to the ledger and balancing it']},
 {id:'rock',name:'Trial Balance Rock',x:98,y:246,built:true,line:'Checking that the books add up, and hunting the mistakes that hide.',topics:['Trial balance','Errors that a trial balance cannot catch','Matching the cash book with the bank']},
 {id:'bazaar',name:'Year-End Bazaar',x:262,y:190,built:true,line:'Closing the year and telling its story in final accounts.',topics:['Trading and profit and loss account','Balance sheet','Depreciation, accruals and prepayments']},
 {id:'factory',name:'Factory Valley',x:116,y:132,built:true,line:'What things really cost to make, and how managers decide.',topics:['Cost sheets: material, labour, overheads','Break-even and margin of safety','Budgets and decisions']},
 {id:'summit',name:'The Summit',x:226,y:66,built:true,line:'Three high paths: tax, audit, and reading the health of a company.',topics:['Tax: VAT, income tax and TDS in Nepal','Audit: evidence, checks and controls','Analysis: ratios, cash flow and NFRS reporting']}
];

H.BADGES = [
 {id:'tea',name:'Tea Stall keeper',how:'Finish The Tea Stall',c:'#f1a637'},
 {id:'bridge',name:'Bridge builder',how:'Finish Balance Bridge',c:'#2f8f7a'},
 {id:'cross',name:'Crossing guide',how:'Finish Two-Way Crossing',c:'#3d6fb6'},
 {id:'journal',name:'Record keeper',how:'Finish Journal House',c:'#7a5a3a'},
 {id:'rock',name:'Error hunter',how:'Finish Trial Balance Rock',c:'#b5583a'},
 {id:'bazaar',name:'Year-end closer',how:'Finish Year-End Bazaar',c:'#c2477a'},
 {id:'factory',name:'Cost master',how:'Finish Factory Valley',c:'#6d7f2a'},
 {id:'summit',name:'Summit reached',how:'Finish The Summit',c:'#103f39'},
 {id:'puzzle',name:'Puzzle solver',how:'Solve a daily puzzle',c:'#e0543f'},
 {id:'streak3',name:'Three-day walker',how:'Visit three days in a row',c:'#5a6fd6'},
 {id:'tools',name:'Tool explorer',how:'Try four money tools',c:'#8a5cc2'},
 {id:'words',name:'Word collector',how:'Look up ten words',c:'#2b7fb3'}
];

H.PRINCIPLES = [
 'Spend less than you earn, and know where every rupee goes. Everything else in money is built on these two habits.',
 'Profit is an opinion, cash is a fact. A business can show a profit and still run out of cash.',
 'Pay yourself first. Move savings aside on the day income arrives, not at the end of the month.',
 'Every transaction has two sides. If you can see both, you can never be confused by a set of accounts.',
 'Never sign for a loan until you know the total you will pay back, not just the monthly amount.',
 'Keep business money and personal money in separate pockets. Mixing them hides the truth from you.',
 'A receipt is a memory that never fades. Keep the paper, and the numbers will defend you.',
 'Small fees and interest compound quietly. So do small savings. Make time work for you, not against you.',
 'Read a balance sheet like a photograph and a profit and loss account like a film.',
 'If an investment promises high returns with no risk, the risk is that you will lose your money.'
];

H.PUZ = [
 {q:'A shop buys a scooter for deliveries. Is the scooter an asset or an expense?',o:['Asset','Expense','Liability'],a:0,why:'It will serve the shop for years, so it is an asset. Only its wear each year, called depreciation, becomes an expense.'},
 {q:'Ram sells goods worth NPR 5,000 and the customer will pay next month. Has Ram earned income today?',o:['Yes','No, only when cash arrives'],a:0,why:'Income is earned when the sale happens. The customer now owes Ram, which is an asset called a receivable.'},
 {q:'Which one is a liability for a business?',o:['Cash in hand','Money owed to a supplier','Furniture'],a:1,why:'Money the business must pay back is a liability. Cash and furniture are things it owns.'},
 {q:'A loan of NPR 1,00,000 at 10% simple interest for 2 years. How much interest?',o:['NPR 10,000','NPR 20,000','NPR 21,000'],a:1,why:'Simple interest = principal × rate × time = 1,00,000 × 10% × 2 = 20,000. Compound interest would be 21,000.'},
 {q:'Cost price NPR 200, selling price NPR 250. What is the profit margin?',o:['20%','25%','50%'],a:0,why:'Margin is profit divided by selling price: 50 ÷ 250 = 20%. Markup, profit over cost, would be 25%.'},
 {q:'An owner takes NPR 2,000 from the shop for household rent. What is this called?',o:['Expense','Drawings','Liability'],a:1,why:'Money the owner takes for personal use is drawings. It reduces capital and is not a business expense.'},
 {q:'Assets are NPR 80,000 and liabilities are NPR 30,000. What is the capital?',o:['NPR 1,10,000','NPR 50,000','NPR 30,000'],a:1,why:'Capital = assets − liabilities = 80,000 − 30,000 = 50,000.'},
 {q:'A bill of NPR 1,000 before VAT, at Nepal\'s standard 13% rate. What is the total?',o:['NPR 1,013','NPR 1,130','NPR 1,300'],a:1,why:'VAT = 13% of 1,000 = 130, so the total is 1,130.'},
 {q:'Rent for next month is paid today. For this month\'s accounts, it is…',o:['An expense of this month','A prepaid expense, an asset','A liability'],a:1,why:'It belongs to next month, so today it is a prepaid expense, an asset, until that month arrives.'},
 {q:'Which document does a seller give a buyer as proof of a sale?',o:['Invoice','Cheque','Deposit slip'],a:0,why:'An invoice, or bill, records what was sold, the price and any tax. It is a source document for accounts.'},
 {q:'Fixed costs NPR 9,000, price per unit NPR 50, variable cost per unit NPR 20. Break-even units?',o:['180','300','450'],a:1,why:'Each unit contributes 50 − 20 = 30. 9,000 ÷ 30 = 300 units.'},
 {q:'Money saved at 8% a year roughly doubles in about…',o:['5 years','9 years','16 years'],a:1,why:'The rule of 72: 72 ÷ 8 ≈ 9 years. It is a handy estimate, not an exact figure.'},
 {q:'A machine costs NPR 50,000, lasts 5 years, with no scrap value. Straight-line depreciation each year?',o:['NPR 5,000','NPR 10,000','NPR 12,500'],a:1,why:'(50,000 − 0) ÷ 5 = 10,000 each year.'},
 {q:'In the trial balance, debit total and credit total should be…',o:['Equal','Debit bigger','Credit bigger'],a:0,why:'Every entry has equal debits and credits, so the totals must agree. If they do not, there is an error to find.'},
 {q:'Which of these would NOT be caught by a trial balance?',o:['A missing half of an entry','An entry recorded twice in full','A wrong addition in one account'],a:1,why:'Recording a whole entry twice adds equal debits and credits, so the totals still agree. These are errors that hide.'},
 {q:'A customer owes your business money. In accounting, that customer is a…',o:['Creditor','Debtor','Shareholder'],a:1,why:'A debtor owes you. A creditor is someone you owe.'},
 {q:'Current ratio = current assets ÷ current liabilities. Current assets 60,000, current liabilities 30,000. Ratio?',o:['0.5','2','30,000'],a:1,why:'60,000 ÷ 30,000 = 2. The business has two rupees of short-term assets for each rupee it owes soon.'},
 {q:'Which is a revenue (income) for a tea stall?',o:['Loan received','Sale of tea','Owner\'s new capital'],a:1,why:'Only earnings from business activity are income. A loan must be repaid and capital belongs to the owner.'},
 {q:'Salary of NPR 15,000 for this month is still unpaid at month end. It is…',o:['Ignored until paid','An outstanding expense, a liability','An asset'],a:1,why:'The expense belongs to this month even though it is unpaid, so it is recorded with a liability to pay it.'},
 {q:'The person who checks a company\'s accounts and gives an independent opinion is the…',o:['Auditor','Cashier','Tax officer'],a:0,why:'An auditor examines the records and evidence, then reports whether the accounts give a true and fair view.'}
];

H.GLOSS = [
 ['Account','A record of all the changes in one item, such as cash, sales or rent.','The stall keeps a cash account and a sales account.','Basics'],
 ['Accounting equation','Assets = Liabilities + Capital. It is true for every business at every moment.','Assets 30,310 = Liabilities 10,000 + Capital 20,310.','Basics'],
 ['Accrual','Recording income and expenses when they happen, not when cash moves.','December\'s unpaid electricity bill is an expense of December.','Year end'],
 ['Asset','Something the business owns or controls that will bring it benefit.','Cash, a kettle, a delivery scooter, money customers owe.','Basics'],
 ['Audit','An independent check of a business\'s accounts and the evidence behind them.','An auditor checks that sales in the books match the invoices.','Expert'],
 ['Bad debt','Money a customer owes that will never be paid, written off as a loss.','A customer who owed NPR 3,000 closes his shop and disappears.','Year end'],
 ['Balance sheet','A statement of assets, liabilities and capital on one date. A photograph of the business.','Prepared on Ashadh end, the last day of Nepal\'s fiscal year.','Year end'],
 ['Bank reconciliation','Matching the cash book with the bank statement and explaining any differences.','A cheque issued but not yet cashed by the receiver.','Records'],
 ['Break-even point','The level of sales where income exactly covers all costs, with no profit or loss.','1,200 cups a month at the tea stall.','Cost'],
 ['Budget','A plan for income and spending over a coming period.','Maya plans to spend NPR 12,000 on milk next month.','Cost'],
 ['Capital','What the owner has put into the business, plus profits kept, minus drawings.','Maya\'s NPR 20,000 savings.','Basics'],
 ['Cash book','A book that records all cash and bank receipts and payments.','Every rupee in and out of the jar is written here.','Records'],
 ['Cash flow','The movement of cash in and out of a business over a period.','More cash came in from sales than went out to suppliers.','Expert'],
 ['Contribution','Selling price minus variable cost. It pays fixed costs first, then becomes profit.','A cup sells for 25 and costs 10 in milk, tea and sugar: contribution 15.','Cost'],
 ['Cost price','What the business paid to buy or make something.','A packet of biscuits bought for NPR 40.','Basics'],
 ['Credit (Cr)','The right-hand side of an account. It records increases in liabilities, capital and income.','A loan received is credited to the loan account.','Records'],
 ['Creditor','A person or business the business owes money to.','The sugar supplier who has not been paid yet.','Basics'],
 ['Current assets','Assets expected to turn into cash within a year.','Cash, stock and money customers owe.','Expert'],
 ['Debit (Dr)','The left-hand side of an account. It records increases in assets and expenses.','Buying a kettle is debited to the equipment account.','Records'],
 ['Debtor','A person or business that owes money to the business.','The regular who said, "I\'ll pay tomorrow."','Basics'],
 ['Depreciation','The share of an asset\'s cost used up each year as it wears out.','A NPR 50,000 machine lasting 5 years: NPR 10,000 a year.','Year end'],
 ['Double entry','Every transaction is recorded in at least two accounts, with equal debits and credits.','Cash up and loan up when money is borrowed.','Records'],
 ['Drawings','Money or goods the owner takes from the business for personal use.','Maya takes NPR 500 for her brother\'s gift.','Basics'],
 ['EMI','Equated monthly instalment: a fixed monthly loan payment covering interest and principal.','A scooter loan repaid at NPR 4,500 a month.','Money'],
 ['Expense','A cost used up in earning income during a period.','Milk, rent, wages, electricity.','Basics'],
 ['Fiscal year','The 12-month period a business reports on. In Nepal it runs from Shrawan 1 to Ashadh end.','Accounts for 2082/83 close on the last day of Ashadh.','Expert'],
 ['Fixed cost','A cost that stays the same whatever the level of sales.','Monthly rent of the stall.','Cost'],
 ['Gross profit','Sales minus the cost of the goods sold, before other expenses.','Tea sales 50,000 minus tea, milk and sugar 20,000.','Year end'],
 ['Income','Value earned from the business\'s activities. Also called revenue.','Sales of tea and sel roti.','Basics'],
 ['Interest','The price paid for using borrowed money, or earned on money saved.','10% a year on a cooperative loan.','Money'],
 ['Inventory','Goods held for sale or for use in making goods. Also called stock.','Tea leaves and sugar on the shelf.','Basics'],
 ['Invoice','A document from seller to buyer listing goods, prices and tax. A source document.','A supplier\'s bill for 20 kg of sugar.','Records'],
 ['Journal','The book of first entry, where transactions are written in date order as debits and credits.','Dr Equipment 6,000; Cr Cash 6,000.','Records'],
 ['Ledger folio (L.F.)','A column in the journal for the page number of the ledger account an entry was posted to. It shows the entry has been posted.','Purchases A/c is on ledger page 7, so L.F. shows 7.','Records'],
 ['Narration','A short note under a journal entry that explains it, starting with "Being…".','(Being goods purchased on credit from Himal Traders.)','Records'],
 ['Compound entry','A journal entry with more than one debit or more than one credit. The debits still equal the credits.','Fridge 30,000 Dr; To Cash 10,000; To Himal Traders 20,000.','Records'],
 ['Debit note','A note a buyer sends a seller when returning goods, saying the seller\'s account is being debited.','Maya returns NPR 1,000 of damp sugar to Himal Traders.','Records'],
 ['Credit note','A note a seller sends a buyer when accepting returned goods or reducing a bill.','Himal Traders accepts the returned sugar and sends a credit note.','Records'],
 ['Ledger','The book that collects all entries for each account in one place.','The cash ledger shows every cash movement.','Records'],
 ['Liability','An amount the business owes to others.','A cooperative loan, unpaid bills.','Basics'],
 ['Margin','Profit as a share of the selling price.','Sell at 250, cost 200: margin 20%.','Money'],
 ['Markup','Profit as a share of the cost price.','Sell at 250, cost 200: markup 25%.','Money'],
 ['Net profit','What is left after all expenses are taken from income.','Income 1,710 minus expenses 900 = 810.','Year end'],
 ['NFRS','Nepal Financial Reporting Standards, the rules for how companies in Nepal prepare financial statements.','Listed companies in Nepal report under NFRS.','Expert'],
 ['PAN','Permanent Account Number, the tax identity number given by the Inland Revenue Department.','Every registered business shows its PAN on bills.','Expert'],
 ['Prepaid expense','An expense paid in advance for a future period. It is an asset until used.','Next month\'s rent paid today.','Year end'],
 ['Profit and loss account','A statement of income and expenses over a period, showing profit or loss. A film of the business.','Shows how the stall did over the whole year.','Year end'],
 ['Ratio analysis','Comparing figures from the accounts to judge health, such as profitability or ability to pay debts.','Current ratio of 2 means two rupees of short-term assets for each rupee owed.','Expert'],
 ['Receipt','A document showing that money was received.','The cooperative gives Maya a receipt for her loan repayment.','Records'],
 ['Suspense account','A temporary account that holds the difference when a trial balance does not agree, until the error is found and fixed.','A 900 difference is parked in suspense while the books are checked.','Records'],
 ['Error of omission','A transaction left out of the books completely. The trial balance still agrees, so it hides.','NPR 900 of milk bought for cash and never recorded.','Records'],
 ['Error of principle','Recording an item in the wrong type of account, such as an asset as an expense. The trial balance still agrees.','A fridge debited to Purchases instead of Equipment.','Records'],
 ['Error of commission','Posting the right amount to the wrong account of the same type. The trial balance still agrees.','Rent debited to the Wages account.','Records'],
 ['Transposition error','Swapping two digits, such as 2,100 written as 1,200. The difference is always divisible by 9.','2,100 − 1,200 = 900, and 900 ÷ 9 = 100.','Records'],
 ['Compensating error','Two separate mistakes of the same amount on opposite sides that cancel out, so the trial balance agrees.','Sales over-added by 500 and Purchases over-added by 500.','Records'],
 ['Closing stock','Goods still unsold at the end of the year. It reduces the cost of goods sold and appears as an asset.','NPR 15,000 of tea, sugar and biscuits left on the shelf on Ashadh end.','Year end'],
 ['Cost of goods sold','Opening stock + purchases + direct costs − closing stock. What the goods actually sold cost the business.','0 + 1,90,000 + 5,000 − 15,000 = 1,80,000.','Year end'],
 ['Carriage inwards','The cost of bringing purchased goods to the business. It is added to the cost of goods.','Jeep hire to bring sugar sacks from the wholesaler.','Year end'],
 ['Outstanding expense','An expense of this year that is still unpaid at year end. Added to the expense and shown as a liability.','Ashadh\'s electricity bill, paid in Shrawan.','Year end'],
 ['Accrued income','Income earned this year but not yet received. Added to income and shown as an asset.','Bank interest earned in Ashadh, credited in Shrawan.','Year end'],
 ['Income received in advance','Money received for something to be delivered next year. Taken out of this year\'s income and shown as a liability.','A hotel pays in Ashadh for tea at a Shrawan function.','Year end'],
 ['Prime cost','Direct materials + direct labour + direct expenses. The costs you can trace straight to each product.','Tea, spices, pouches and the packer\'s pay: NPR 56,000.','Cost'],
 ['Overheads','Costs that help production but cannot be traced to one unit, such as rent, power or supervision.','Workshop rent, electricity and machine depreciation.','Cost'],
 ['Cost sheet','A statement that builds up the total and per-unit cost of a product, step by step.','2,000 packets cost NPR 72,000: NPR 36 each.','Cost'],
 ['Margin of safety','How far sales can fall before the business reaches break-even.','Selling 2,000 with break-even at 942: a margin of 1,058 packets.','Cost'],
 ['Variance','The difference between a budgeted figure and the actual one. Favourable if it helps profit, adverse if it hurts.','Materials budget 46,000, actual 49,000: 3,000 adverse.','Cost'],
 ['Input VAT','VAT a business pays on its purchases. It can usually be set off against the VAT it collects.','13% VAT paid on tea leaves bought for packing.','Expert'],
 ['Output VAT','VAT a registered business charges on its sales and collects for the government.','13% VAT added to each shop\'s bill for masala tea.','Expert'],
 ['Audit opinion','The auditor\'s conclusion on whether the financial statements give a true and fair view. A clean one is called unmodified.','"In our opinion, the financial statements present fairly…"','Expert'],
 ['Internal control','Checks a business builds into its daily work to prevent and catch errors and fraud, such as splitting duties.','One person collects cash; another records it.','Expert'],
 ['Gearing','How much of a business is funded by borrowing compared with the owner\'s money. Measured by the debt to equity ratio.','Loan 10,000 ÷ capital 89,400 = 0.11: low gearing.','Expert'],
 ['ICAN','The Institute of Chartered Accountants of Nepal, the professional body that trains and regulates chartered accountants in Nepal.','Auditors of companies in Nepal are members of ICAN.','Expert'],
 ['Simple interest','Interest worked out only on the original amount.','1,00,000 at 10% for 2 years: 20,000.','Money'],
 ['Compound interest','Interest earned on the original amount and on interest already added.','1,00,000 at 10% for 2 years: 21,000.','Money'],
 ['TDS','Tax deducted at source: tax taken out of a payment before it is paid and sent to the government.','Tax deducted from a salary or rent payment.','Expert'],
 ['Trial balance','A list of all ledger balances, to check that total debits equal total credits.','Debits 45,000 and credits 45,000: the books agree.','Records'],
 ['Variable cost','A cost that rises and falls with the level of sales.','Milk and sugar for each cup.','Cost'],
 ['VAT','Value Added Tax, charged on sales by registered businesses. The standard rate in Nepal is 13%.','A NPR 1,000 bill becomes NPR 1,130.','Expert'],
 ['Voucher','A document that supports an entry in the books, such as a bill or receipt.','The milk seller\'s receipt is the voucher for milk expense.','Records'],
 ['Working capital','Current assets minus current liabilities. The money available to run daily business.','60,000 − 30,000 = 30,000.','Expert']
];

/* The Tea Stall */
H.TEA = {
 biz:[
  {t:'Maya puts NPR 20,000 of her savings into the stall.',a:'yes',why:'This is the stall\'s starting money. Accountants call what the owner puts in capital.'},
  {t:'She buys a kettle for the stall for NPR 2,500.',a:'yes',why:'The kettle is used to run the stall, so it belongs in the stall\'s books.'},
  {t:'She buys a movie ticket for herself, paid from her own purse.',a:'no',why:'Her personal spending stays out. The stall is treated as its own person, separate from Maya.'},
  {t:'A customer pays NPR 40 for two cups of tea.',a:'yes',why:'Selling tea is exactly what the stall is for.'},
  {t:'Maya takes NPR 500 out of the stall\'s cash jar to buy her brother a gift.',a:'yes',why:'A sneaky one. The gift is personal, but money left the stall, so it is recorded. It has a special name, waiting for you at Balance Bridge.'}
 ],
 bins:[{k:'own',n:'Owns',d:'Things the stall has'},{k:'owe',n:'Owes',d:'Money it must pay back'},{k:'used',n:'Used up',d:'Spent to run the day'}],
 items:[
  {t:'Kettle',k:'own',h:'The kettle stays and keeps working for the stall.'},
  {t:'Cash in the jar',k:'own',h:'The cash belongs to the stall, ready to spend.'},
  {t:'Wooden benches',k:'own',h:'Benches last for years. The stall has them.'},
  {t:'Loan from the cooperative',k:'owe',h:'A loan has to be paid back, so the stall owes it.'},
  {t:'Sugar bought, not paid yet',k:'owe',h:'The supplier still waits for money, so the stall owes it.'},
  {t:'Milk used today',k:'used',h:'The milk went into today\'s tea. It is used up.'},
  {t:'This month\'s rent',k:'used',h:'Rent buys one month of space, then it is gone.'},
  {t:'Helper\'s wages',k:'used',h:'Wages pay for work already done. Nothing is left to keep.'}
 ],
 day:[
  {s:'Morning rush',t:'Morning rush: 30 cups of tea at NPR 25 each.',o:[750,-750,550],a:750,why:'30 × 25 = 750, and it comes into the jar.'},
  {s:'Milk for the day',t:'Maya pays NPR 400 cash for the day\'s milk.',o:[400,0,-400],a:-400,why:'Cash leaves the jar to pay for milk.'},
  {s:'Sel roti',t:'12 plates of sel roti at NPR 30 each.',o:[420,360,-360],a:360,why:'12 × 30 = 360 comes in.'},
  {s:'Helper\'s wage',t:'Her helper gets the daily wage of NPR 500.',o:[500,-50,-500],a:-500,why:'Wages are paid out of the jar.'},
  {s:'Cups on credit',t:'A regular takes 4 cups (NPR 100) and says, "I\'ll pay tomorrow."',o:[100,0,-100],a:0,why:'No cash moved. The sale still happened, though, and now he owes the stall NPR 100.'},
  {s:'Evening crowd',t:'Evening crowd by the lake: 20 cups at NPR 25 each.',o:[500,-500,45],a:500,why:'20 × 25 = 500 comes in.'}
 ],
 jar:3000
};

/* Balance Bridge. d = [assets, liabilities, capital] */
H.BRIDGE = {
 start:[20000,0,20000],
 tx:[
  {t:'She buys a kettle and two benches for NPR 6,000 in cash.',o:[{l:'Cash down 6,000 and equipment up 6,000',d:[0,0,0]},{l:'Assets up 6,000 and capital up 6,000',d:[6000,0,6000]},{l:'Assets down 6,000 and capital down 6,000',d:[-6000,0,-6000]}],a:0,why:'One asset turned into another. Cash went down, equipment went up, and the total stays NPR 20,000.'},
  {t:'She borrows NPR 10,000 from the local cooperative.',o:[{l:'Assets up 10,000 and capital up 10,000',d:[10000,0,10000]},{l:'Assets up 10,000 and liabilities up 10,000',d:[10000,10000,0]},{l:'Liabilities up 10,000 only',d:[0,10000,0]}],a:1,why:'Cash came in, and so did a debt. The cooperative wants it back, so it sits with liabilities, not with Maya\'s capital.'},
  {t:'She buys NPR 2,000 of sugar and tea leaves on credit.',o:[{l:'Assets up 2,000 and liabilities up 2,000',d:[2000,2000,0]},{l:'Assets down 2,000 and liabilities up 2,000',d:[-2000,2000,0]},{l:'Assets up 2,000 and capital down 2,000',d:[2000,0,-2000]}],a:0,why:'She has more stock, an asset, and owes the supplier, a liability. Nothing was paid yet.'},
  {t:'The stall earns a profit of NPR 810 from its first day.',o:[{l:'Assets up 810 and liabilities up 810',d:[810,810,0]},{l:'Assets up 810 and capital up 810',d:[810,0,810]},{l:'Capital up 810 only',d:[0,0,810]}],a:1,why:'Profit belongs to the owner, so it adds to capital. The extra cash and the NPR 100 the regular owes add to assets.'},
  {t:'Maya takes NPR 500 from the jar to buy her brother a gift.',o:[{l:'Assets down 500 and liabilities down 500',d:[-500,-500,0]},{l:'Assets down 500 only',d:[-500,0,0]},{l:'Assets down 500 and capital down 500',d:[-500,0,-500]}],a:2,why:'This is drawings: the owner taking value out for personal use. It reduces her capital. It is not an expense of the stall.'},
  {t:'She pays the sugar supplier the NPR 2,000 she owed.',o:[{l:'Assets down 2,000 and capital down 2,000',d:[-2000,0,-2000]},{l:'Assets down 2,000 and liabilities down 2,000',d:[-2000,-2000,0]},{l:'Liabilities down 2,000 and capital up 2,000',d:[0,-2000,2000]}],a:1,why:'Cash went out and the debt disappeared. Both sides fall together, so the bridge stays level.'}
 ],
 kinds:[
  {t:'Money in the stall\'s bank account',a:'A',why:'Bank money belongs to the business. It is an asset.'},
  {t:'An overdraft the bank allowed',a:'L',why:'An overdraft is money borrowed from the bank, so it is owed back.'},
  {t:'The NPR 100 the regular still owes',a:'A',why:'Money customers owe you is an asset, called a debtor or receivable.'},
  {t:'An unpaid electricity bill',a:'L',why:'The electricity office is waiting to be paid. That is a liability.'},
  {t:'Maya\'s original NPR 20,000',a:'C',why:'What the owner puts in is capital.'},
  {t:'A gas stove bought for the stall',a:'A',why:'The stove will work for the stall for years. It is an asset.'}
 ]
};
/* The Summit: tax, audit, analysis */
H.SUMMIT = {
 tax:[
  {t:'Maya is VAT-registered. This month she buys tea and pouches for NPR 46,000 plus 13% VAT (5,980), and sells packets for NPR 90,000 plus 13% VAT (11,700). How much VAT does she pay the government?',o:['NPR 11,700','NPR 5,720','NPR 17,680'],a:1,why:'Output VAT 11,700 minus input VAT 5,980 = 5,720. VAT is charged on the value she added, not on the whole sale. She collected it from customers, so it was never her money.'},
  {t:'Maya rents the packing room from a landlord for NPR 8,000 a month. The law requires her to deduct tax at source (TDS) of 10% on rent. How much does the landlord receive?',o:['NPR 8,000','NPR 7,200','NPR 7,040'],a:1,why:'She deducts 10% (800), pays the landlord 7,200 and deposits the 800 with the Inland Revenue Department in the landlord\'s name. The landlord can see it against their PAN.'},
  {t:'Which of these is an indirect tax?',o:['Income tax on Maya\'s profit','VAT on her packets','TDS on her helper\'s salary'],a:1,why:'VAT is collected by the seller but paid, in the end, by the customer. That makes it indirect. Income tax and TDS on salary fall on the person who earns.'}
 ],
 audit:[
  {t:'The accounts show NPR 40,000 in the bank. Which is the strongest evidence for an auditor?',o:['Maya says so, and she is honest','The figure in her cash book','A confirmation sent by the bank directly to the auditor'],a:2,why:'Evidence from an independent outside source, sent straight to the auditor, is the most reliable. The cash book is Maya\'s own record, the very thing being checked.'},
  {t:'Maya\'s helper collects the cash from shops and also writes up the cash book. What is the risk?',o:['None, if the helper is trusted','Cash could be taken and the record changed to hide it','The cash book will be untidy'],a:1,why:'When one person both handles and records money, mistakes and fraud can hide. Splitting the duties is a basic internal control.'},
  {t:'The auditor finds the accounts give a true and fair view in all material respects. What is the opinion called?',o:['Unmodified (a clean opinion)','Adverse opinion','Disclaimer of opinion'],a:0,why:'An unmodified opinion is the one every business hopes for. An adverse opinion means the accounts are seriously wrong; a disclaimer means the auditor could not get enough evidence.'}
 ],
 ratios:[
  {t:'From Year-End Bazaar: sales NPR 4,20,000 and gross profit 2,40,000. What is the gross profit margin?',o:['22%','57%','175%'],a:1,why:'2,40,000 ÷ 4,20,000 × 100 = 57.1%. For each 100 rupees of sales, 57 are left after the cost of the goods.'},
  {t:'Current assets: stock 15,000 + debtors 2,500 + bank 40,000 + cash 17,800 = 75,300. Current liabilities: creditors 8,000. Current ratio?',o:['0.11','2','9.4'],a:2,why:'75,300 ÷ 8,000 = 9.4. She can pay short-term debts more than nine times over.'},
  {t:'A bank reads that current ratio of 9.4. What would a wise banker say?',o:['Safe to lend, but too much cash sits idle','The business is about to fail','The figure is impossible'],a:0,why:'Very safe for lenders, yet NPR 57,800 in cash and bank earns almost nothing. A ratio is a question, not an answer: too low is risky, too high can be wasteful.'},
  {t:'Loan NPR 10,000, owner\'s capital 89,400. What does the debt to equity ratio of 0.11 show?',o:['Low gearing: little borrowing','High gearing: heavy borrowing','A loss for the year'],a:0,why:'Only 11 paisa of debt for each rupee of the owner\'s money. Low gearing means low risk, and room to borrow for growth.'}
 ]
};

/* Factory Valley: costing, break-even, budgets */
H.FACTORY = {
 kind:[
  {t:'Tea leaves and spices that go into each packet',o:['Direct material','Direct labour','Overhead'],a:0,why:'It becomes part of the product, and you can measure it per packet.'},
  {t:'The printed pouch each packet is sealed in',o:['Direct material','Direct labour','Overhead'],a:0,why:'Packing material that goes out with each product is a direct material.'},
  {t:'The packer, paid NPR 5 for every packet filled',o:['Direct material','Direct labour','Overhead'],a:1,why:'Pay that can be traced to each unit made is direct labour.'},
  {t:'Rent of the small packing room',o:['Direct material','Direct labour','Overhead'],a:2,why:'Rent supports all production. It can\'t be traced to one packet, so it is an overhead.'},
  {t:'Depreciation of the sealing machine',o:['Direct material','Direct labour','Overhead'],a:2,why:'The machine helps make every packet but becomes part of none. Its wear is a factory overhead.'}
 ],
 behave:[
  {t:'Pouches, NPR 3 each',o:['Fixed','Variable'],a:1,why:'Make twice as many packets and you need twice as many pouches.'},
  {t:'Rent of NPR 8,000 a month',o:['Fixed','Variable'],a:0,why:'The rent is the same whether Maya packs 500 or 2,500 packets.'},
  {t:'The packer\'s NPR 5 per packet',o:['Fixed','Variable'],a:1,why:'Paid per packet, so it rises and falls with output.'},
  {t:'Machine depreciation of NPR 1,000 a month',o:['Fixed','Variable'],a:0,why:'With straight-line depreciation, the charge is the same each month.'}
 ],
 sheet:{
  steps:[
   {t:'For 2,000 packets: tea and spices NPR 40,000, pouches 6,000, packer\'s pay 10,000. What is the prime cost?',o:['NPR 46,000','NPR 56,000','NPR 67,000'],a:1,why:'Prime cost = direct materials 46,000 + direct labour 10,000 = 56,000.'},
   {t:'Add factory overheads (rent 8,000, electricity 2,000, machine depreciation 1,000) and office and delivery costs of 5,000. What does one packet cost?',o:['NPR 28','NPR 33.50','NPR 36'],a:2,why:'Total cost 56,000 + 11,000 + 5,000 = 72,000. Divided by 2,000 packets = NPR 36 each.'},
   {t:'Maya wants a profit of 25% on cost. What should one packet sell for?',o:['NPR 40','NPR 45','NPR 48'],a:1,why:'25% of 36 is 9, so 36 + 9 = 45. As a margin on the selling price, that is 20%.'}
  ]
 },
 price:45, vc:28, fixed:16000,
 order:{t:'A hotel chain offers to buy 500 extra packets at NPR 35 each, below the full cost of NPR 36. Maya has spare time and room to make them. Should she accept?',o:['No, she would lose NPR 1 on each packet','Yes, profit rises by NPR 3,500','It makes no difference'],a:1,why:'The fixed costs are already paid by the normal sales. Each extra packet only costs the variable NPR 28, so it adds 35 − 28 = 7. On 500 packets, that is NPR 3,500 more profit. Full cost can mislead short-term decisions.'},
 vars:[
  {t:'Sales: budget NPR 90,000, actual NPR 96,000',o:['Favourable','Adverse'],a:0,why:'Sales came in 6,000 higher than planned, which helps profit.'},
  {t:'Materials: budget NPR 46,000, actual NPR 49,000',o:['Favourable','Adverse'],a:1,why:'Materials cost 3,000 more than planned, which hurts profit. Was it higher prices, or more waste?'},
  {t:'Electricity: budget NPR 2,000, actual NPR 1,700',o:['Favourable','Adverse'],a:0,why:'Spending 300 less than planned helps profit.'}
 ]
};

/* Year-End Bazaar: final accounts */
H.BAZAAR = {
 where:[
  {t:'Purchases of tea leaves, sugar and milk',o:['Trading account','Profit and loss account','Balance sheet'],a:0,why:'The cost of the goods you sell belongs in the trading account, where gross profit is found.'},
  {t:'Sales of tea and snacks',o:['Trading account','Profit and loss account','Balance sheet'],a:0,why:'Sales start the trading account. Everything else is measured against them.'},
  {t:'Rent of the stall',o:['Trading account','Profit and loss account','Balance sheet'],a:1,why:'Rent is a running cost of the business, not part of the goods. It goes to profit and loss.'},
  {t:'The fridge',o:['Trading account','Profit and loss account','Balance sheet'],a:2,why:'The fridge is still owned at year end, so it is an asset on the balance sheet. Only its yearly wear, depreciation, goes to profit and loss.'},
  {t:'Depreciation on the fridge',o:['Trading account','Profit and loss account','Balance sheet'],a:1,why:'Depreciation is the share of the fridge used up this year. It is an expense in profit and loss.'},
  {t:'Loan from the cooperative',o:['Trading account','Profit and loss account','Balance sheet'],a:2,why:'Money still owed is a liability on the balance sheet. Only the interest on it is an expense.'},
  {t:'Closing stock of tea and sugar',o:['Trading account only','Balance sheet only','Both: trading account and balance sheet'],a:2,why:'Closing stock reduces this year\'s cost of goods in the trading account, and it is also an asset you still own on the balance sheet.'}
 ],
 adj:[
  {t:'Ashadh\'s electricity bill of NPR 800 will be paid in Shrawan, after the year ends.',o:['Ignore it until it is paid','Add 800 to electricity and show 800 as a liability','Show 800 as an asset'],a:1,why:'It is an outstanding expense. The electricity was used this year, so it is this year\'s expense, and the stall owes it.'},
  {t:'Maya paid Shrawan\'s rent of NPR 6,000 early, in Ashadh.',o:['Take 6,000 off rent and show it as an asset','Add 6,000 to rent','Show 6,000 as a liability'],a:0,why:'It is a prepaid expense. It belongs to next year, so it comes out of this year\'s rent and sits as an asset until Shrawan.'},
  {t:'The bank owes NPR 500 of interest for this year, credited only in Shrawan.',o:['Ignore it until received','Show it as a liability','Add 500 to income and show it as an asset'],a:2,why:'It is accrued income. It was earned this year, so it counts now, and the bank owes it to the stall.'},
  {t:'A hotel paid NPR 3,000 in Ashadh for tea at its Shrawan function.',o:['Count 3,000 as this year\'s income','Take 3,000 out of income and show it as a liability','Show it as an asset'],a:1,why:'It is income received in advance. The tea hasn\'t been served yet, so the stall owes the service: a liability.'}
 ],
 sales:420000, open:0, purch:190000, carr:5000, close:15000,
 exp:[['Rent',72000],['Helper\'s salary',60000],['Electricity',9600],['Interest on loan',1100],['Depreciation: fridge',3000],['Depreciation: equipment',900]],
 cap0:20000, draw:24000,
 bs:[['Fridge (30,000 − 3,000)',27000,'a'],['Capital (see below)',89400,'l'],['Equipment (6,000 − 900)',5100,'a'],['Loan from cooperative',10000,'l'],['Closing stock',15000,'a'],['Himal Traders (creditor)',8000,'l'],['Debtors',2500,'a'],['Bank',40000,'a'],['Cash',17800,'a']]
};

/* Trial Balance Rock: trial balance, errors, bank reconciliation */
H.ROCK = {
 tb:[['Cash',12110,'dr'],['Bank',9000,'dr'],['Capital',20000,'cr'],['Equipment',36000,'dr'],['Loan from cooperative',10000,'cr'],['Purchases',8000,'dr'],['Himal Traders',28000,'cr'],['Sales',14110,'cr'],['Rent',6000,'dr'],['Wages',500,'dr'],['Drawings',500,'dr']],
 errs:[
  {t:'Maya bought NPR 900 of milk for cash and never wrote it down anywhere.',a:'no',n:'Error of omission',why:'Nothing was recorded on either side, so the totals still agree. The trial balance cannot see what is missing.'},
  {t:'Wages of NPR 500 were posted to the Wages account, but she forgot to post them to Cash.',a:'yes',n:'One-sided posting',why:'Only one side was recorded, so debits are 500 more than credits. The trial balance catches it.'},
  {t:'Rent of NPR 6,000 was debited to the Wages account by mistake.',a:'no',n:'Error of commission',why:'The amount sits on the right side, just in the wrong account of the same kind. The totals still agree.'},
  {t:'The fridge, NPR 30,000, was debited to Purchases instead of Equipment.',a:'no',n:'Error of principle',why:'An asset was treated as an expense. Both sides are still equal, so it hides. It would wrongly reduce profit, though.'},
  {t:'The Sales account was added up wrongly, showing NPR 100 too much.',a:'yes',n:'Casting (adding) error',why:'One account total is wrong, so credits exceed debits by 100. The trial balance catches it.'},
  {t:'A NPR 4,500 sale was written as NPR 5,400 in the journal, and posted that way to both accounts.',a:'no',n:'Error of original entry',why:'Both sides carry the same wrong number, so the totals agree. Only checking the bill would reveal it.'}
 ],
 posts:[['Cash sale, Poush 14','Cash Dr','2,100','2,100'],['Cash sale, Poush 14','Sales Cr','2,100','1,200'],['Rent paid, Poush 8','Rent Dr','6,000','6,000'],['Rent paid, Poush 8','Bank Cr','6,000','6,000']],
 fix:{o:['Add NPR 900 to the credit side of the Sales account','Pass a new entry: Cash Dr 900, To Sales 900','Add NPR 900 to the debit side of the Sales account'],a:0,why:'Only the Sales posting is wrong. Cash was recorded correctly, so a new two-sided entry would overstate cash. Correct the one side that was short. If the error had been parked in a suspense account, you would credit Sales and debit Suspense.'},
 brs:[
  {t:'Rent cheque of NPR 6,000 written by Maya, but the landlord has not cashed it yet.',a:'up',why:'Maya\'s cash book already shows the money gone. The bank hasn\'t paid it yet, so the bank balance is higher.'},
  {t:'A cheque of NPR 2,000 that Maya deposited has not been cleared by the bank yet.',a:'down',why:'Maya counted it as banked. The bank hasn\'t added it yet, so the bank balance is lower.'},
  {t:'The bank took NPR 150 in service charges. Maya didn\'t know.',a:'down',why:'Only the bank has recorded the charge, so its balance is lower.'},
  {t:'The bank added NPR 750 of interest. Maya didn\'t know.',a:'up',why:'Only the bank has recorded the interest, so its balance is higher.'}
 ],
 cb:9000
};

/* Journal House: journal entries, source documents, posting */
H.JOURNAL = {
 docs:[
  {t:'Maya sells tea for cash and hands the customer a slip.',o:['Cash memo','Debit note','Deposit slip'],a:0,why:'A cash memo is the proof of a cash sale.'},
  {t:'Himal Traders sends sugar on credit, with a bill listing the goods and price.',o:['Receipt','Invoice (bill)','Cheque counterfoil'],a:1,why:'An invoice records a credit sale or purchase: what, how much and the price.'},
  {t:'Maya pays cash into the stall\'s bank account.',o:['Deposit slip','Credit note','Invoice'],a:0,why:'The bank stamps a deposit (pay-in) slip as proof of cash paid in.'},
  {t:'Maya pays rent by cheque and keeps the stub in her cheque book.',o:['Cash memo','Cheque counterfoil','Debit note'],a:1,why:'The counterfoil is her own record of a cheque she wrote.'},
  {t:'Maya returns damp sugar to Himal Traders.',o:['Credit note','Receipt','Debit note'],a:2,why:'The buyer sends a debit note when returning goods. The seller replies with a credit note.'}
 ],
 accts:['Cash','Bank','Purchases','Sales','Rent','Himal Traders','Hotel Fewa'],
 tx:[
  {d:'Poush 1',t:'Maya opens a bank account and deposits NPR 15,000 of the stall\'s cash.',amt:15000,dr:'Bank',cr:'Cash',n:'Being cash deposited into the bank',why:'Bank balance grows: debit Bank. Cash goes out of the jar: credit Cash. Moving money between your own pockets is called a contra entry.'},
  {d:'Poush 3',t:'She buys tea leaves and sugar worth NPR 8,000 on credit from Himal Traders.',amt:8000,dr:'Purchases',cr:'Himal Traders',n:'Being goods purchased on credit from Himal Traders',why:'Goods bought to use in sales go to Purchases: debit. Himal Traders gave on credit and is now owed: credit Himal Traders.'},
  {d:'Poush 5',t:'Hotel Fewa orders tea for a function, NPR 4,500, to be paid later.',amt:4500,dr:'Hotel Fewa',cr:'Sales',n:'Being goods sold on credit to Hotel Fewa',why:'Hotel Fewa received and now owes the stall: debit Hotel Fewa. Income is earned: credit Sales.'},
  {d:'Poush 8',t:'She pays this month\'s rent of NPR 6,000 by cheque.',amt:6000,dr:'Rent',cr:'Bank',n:'Being rent paid by cheque',why:'Rent is an expense: debit Rent. A cheque takes money from the bank: credit Bank, not Cash.'},
  {d:'Poush 10',t:'Hotel Fewa pays the NPR 4,500 it owed, in cash.',amt:4500,dr:'Cash',cr:'Hotel Fewa',n:'Being cash received from Hotel Fewa',why:'Cash comes in: debit Cash. Hotel Fewa no longer owes: credit Hotel Fewa.'}
 ],
 compound:{t:'Poush 12: Maya buys a fridge for NPR 30,000. She pays NPR 10,000 in cash, and Himal Traders allows the rest on credit.',
  o:[
   {dr:[['Fridge',30000]],cr:[['Cash',10000],['Himal Traders',20000]]},
   {dr:[['Fridge',10000],['Himal Traders',20000]],cr:[['Cash',30000]]},
   {dr:[['Fridge',30000]],cr:[['Cash',30000]]}
  ],a:0,why:'One debit, two credits. The fridge comes in for the full 30,000. Cash gives 10,000 and Himal Traders gives the other 20,000 on credit. Debits 30,000 = credits 30,000.'},
 post:[
  {t:'The Poush 3 entry: Purchases A/c Dr 8,000, To Himal Traders A/c 8,000. How is it written in the Himal Traders account?',o:['Credit side: By Purchases A/c 8,000','Debit side: To Purchases A/c 8,000','Credit side: By Himal Traders A/c 8,000'],a:0,why:'Himal Traders was credited, so it goes on the credit side, and you name the other account: By Purchases A/c.'},
  {t:'The same entry, in the Purchases account?',o:['Credit side: By Himal Traders A/c 8,000','Debit side: To Himal Traders A/c 8,000','Debit side: To Purchases A/c 8,000'],a:1,why:'Purchases was debited, so the debit side, naming the other account: To Himal Traders A/c.'},
  {t:'The Poush 8 entry: Rent A/c Dr 6,000, To Bank A/c 6,000. How is it written in the Bank account?',o:['Debit side: To Rent A/c 6,000','Credit side: By Bank A/c 6,000','Credit side: By Rent A/c 6,000'],a:2,why:'Bank was credited, so the credit side: By Rent A/c 6,000.'}
 ]
};

/* Two-Way Crossing: debit and credit */
H.CROSS = {
 sides:[
  {t:'Cash',a:'dr',k:'Asset',why:'Cash is an asset. Assets grow on the debit side.'},
  {t:'Loan from the cooperative',a:'cr',k:'Liability',why:'A loan is a liability. Liabilities grow on the credit side.'},
  {t:'Rent',a:'dr',k:'Expense',why:'Rent is an expense. Expenses grow on the debit side.'},
  {t:'Sales of tea',a:'cr',k:'Income',why:'Sales are income. Income grows on the credit side.'},
  {t:'Maya\'s capital',a:'cr',k:'Capital',why:'Capital is what the stall owes its owner, so it grows on the credit side.'},
  {t:'Drawings',a:'dr',k:'Drawings',why:'Drawings reduce capital, so they sit on the opposite side to capital: the debit side.'},
  {t:'Kettle and benches',a:'dr',k:'Asset',why:'Equipment is an asset. It grows on the debit side.'},
  {t:'Unpaid sugar supplier',a:'cr',k:'Liability',why:'Money owed to a supplier is a liability. It grows on the credit side.'}
 ],
 accts:['Cash','Capital','Equipment','Loan','Sales','Wages','Drawings'],
 tx:[
  {t:'Maya starts the stall with NPR 20,000 of her savings.',amt:20000,dr:'Cash',cr:'Capital',why:'Cash, an asset, goes up: debit Cash. Capital goes up: credit Capital.'},
  {t:'She buys a kettle and benches for NPR 6,000 in cash.',amt:6000,dr:'Equipment',cr:'Cash',why:'Equipment comes in: debit Equipment. Cash goes out: credit Cash.'},
  {t:'She borrows NPR 10,000 from the cooperative.',amt:10000,dr:'Cash',cr:'Loan',why:'Cash comes in: debit Cash. A liability grows: credit Loan.'},
  {t:'She sells tea and sel roti for NPR 1,610 in cash.',amt:1610,dr:'Cash',cr:'Sales',why:'Cash comes in: debit Cash. Income is earned: credit Sales.'},
  {t:'She pays her helper NPR 500 in wages.',amt:500,dr:'Wages',cr:'Cash',why:'An expense grows: debit Wages. Cash goes out: credit Cash.'},
  {t:'She takes NPR 500 from the jar for her brother\'s gift.',amt:500,dr:'Drawings',cr:'Cash',why:'The owner takes value out: debit Drawings. Cash goes out: credit Cash.'}
 ]
};
})();
