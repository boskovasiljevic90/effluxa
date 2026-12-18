import type { SeoPage } from "@/content/seoPages";

export const SEO_PAGES_EXTRA: SeoPage[] = [
  {
    slug: "vendor-price-creep-audit-for-manufacturing-companies",
    type: "use-case",
    title: "Vendor Price Creep Audit for Manufacturers | Effluxa",
    description:
      "Manufacturing suppliers drift above contract rates through pack sizes and surcharges. Pull the purchase order list, price schedules and invoices, then audit.",
    h1: "Vendor price creep audit for manufacturing companies",
    intro: [
      "Manufacturing payables are price-sensitive in a way that service businesses rarely are. A single component can carry a contract price, a surcharge line, a tooling charge and a unit-of-measure conversion, and a supplier can raise the payable rate without changing the invoice layout.",
      "Catching that drift needs the purchase order list, the supplier price schedule and the invoice history side by side. This page covers the files a manufacturing finance team already holds, the price patterns that matter, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a manufacturing finance team already holds",
        body: [
          "Start with 12 months of the purchase ledger as CSV or XLSX, the purchase order list and the supplier contracts or agreed price schedules as PDF. Add goods received notes, the vendor master with payment terms and bank details, and invoice PDFs for the highest-spend suppliers.",
          "Standard cost sheets and bill of materials files show what the business expected to pay, which is often not what the contract says. A supplier portal export is a better source than retyped rates.",
        ],
        bullets: [
          "Purchase ledger export for 12 months as CSV or XLSX",
          "Purchase order list with part numbers and agreed unit prices",
          "Supplier contracts and price schedules as PDF",
          "Goods received notes and delivery tickets",
          "Vendor master with payment terms and bank details",
        ],
      },
      {
        heading: "Where price creep appears in manufacturing payables",
        body: [
          "The plainest pattern is a unit price above the agreed schedule, applied quietly from a set invoice date. The second is a rise larger than the uplift clause allows, or applied before the contract notice period has run.",
          "Less obvious is a change in unit of measure: a pack size falls from 1,000 to 900 while the price holds, so the rate per part rises without a visible price change. Surcharges are the third pattern, where freight, energy, packaging or tooling lines are added after the quote and never challenged.",
          "Related-party suppliers deserve a separate look, because a price change between connected companies rarely goes through the same approval as an open-market purchase.",
        ],
      },
      {
        heading: "A manual price creep review a finance lead can run",
        body: [
          "Build a price history for the top 50 part numbers by annual spend: one row per invoice date, with unit price, quantity, unit of measure and any surcharge lines. Keep the currency and incoterm in the row, because a move from delivered to ex-works looks like a price change.",
          "Compare each change with the contract schedule and the notice period. Flag rises larger than the clause allows, changes that precede the contract date, and any unit-of-measure change. Then extend the check to every supplier above a spend threshold you choose.",
          "Record each exception with the invoice number, part number and clause reference. Without a clause reference, the supplier conversation becomes an opinion.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include vendor price increases, related-party price changes, duplicate payments, split invoices and vendor bank-detail changes before payment. Findings are ranked with the top 3 actions first, and each carries the source page or row, confidence and calculation basis.",
          "Effluxa cannot judge contract terms it cannot see. If the price schedule or the uplift clause is not in the uploaded files, a finding can only show that the price changed. It does not do bookkeeping, does not replace an audit opinion, does not confirm fraud and does not guarantee savings.",
          "Whether a clause was breached is a commercial or legal judgement. Whether a set of invoices is worth investigating is a question files can answer, so start with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "How much invoice history is needed?",
        a: "Twelve months covers a full purchasing cycle and is enough to see a price change repeat. Two years is better where contracts run on annual uplifts, because it shows whether a rise was applied twice.",
      },
      {
        q: "Can Effluxa compare supplier prices with our purchase orders?",
        a: "Yes, when both the invoice data and the purchase order list are uploaded. The finding shows the rows behind the difference, with confidence and calculation basis, so the buyer can check the part number first.",
      },
      {
        q: "What if the contract is not written down?",
        a: "Then the review can show that the price changed and by how much, but not whether the change was permitted. Verbal agreements and side letters need documenting before a price review can conclude anything.",
      },
      {
        q: "Does this replace our standard costing process?",
        a: "No. Effluxa screens uploaded files for leakage signals. Standard costing, variance analysis and stock valuation remain with the finance team, and Effluxa does not produce accounts or an audit opinion.",
      },
    ],
  },
  {
    slug: "duplicate-payment-review-for-professional-services-firms",
    type: "use-case",
    title: "Duplicate Payment Review for Professional Firms | Effluxa",
    description:
      "Firms pay counsel, expert and contractor invoices twice through separate matter codes. Pull the AP ledger, payment runs and matter mapping, then check.",
    h1: "Duplicate payment review for professional services firms",
    intro: [
      "Professional services firms pay for counsel, experts, contractors and disbursements, and often recharge those costs to clients at the same time. The accounts get tangled: an invoice can be paid twice through two matter codes, or a disbursement can be recharged to a client while the supplier invoice also sits unpaid in payables.",
      "Duplicate payment review here is mostly a matter of names and references. This page covers the files a practice already holds, the patterns that matter, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a professional services firm already holds",
        body: [
          "Pull 12 months of the AP ledger as CSV or XLSX, the payment run or BACS listing, supplier and counsel invoices as PDF, and the vendor master with bank details and payment terms. Add expense claim exports, credit notes and any matter or engagement code mapping.",
          "The mapping is what makes the review possible, because a duplicate can look like two legitimate payments until the matter codes are visible. Where disbursements are recharged, the disbursement ledger or billing system export is essential.",
        ],
        bullets: [
          "AP ledger export for 12 months",
          "Payment run and BACS listing",
          "Counsel, expert and supplier invoices as PDF",
          "Vendor master with bank details",
          "Expense claim export",
          "Matter or engagement code mapping",
          "Disbursement ledger or billing export",
        ],
      },
      {
        heading: "Leakage patterns specific to professional services",
        body: [
          "Duplicate counsel or expert invoices are the first pattern, often where the same chambers invoice is paid through two matter codes. The second is a payment made twice in consecutive runs because the first was never cleared against the invoice.",
          "Disbursement leakage is specific to this sector: a supplier cost is recharged to a client and also paid from the firm's own account with no recovery, or a credit note from counsel arrives and is never applied.",
          "Split invoices that stay under partner approval limits, duplicate expense claims across matters, and bank-detail changes on contractor records complete the list. Third-party costs carry more duplicate risk than time-based fees.",
        ],
      },
      {
        heading: "A manual duplicate payment review a practice can run",
        body: [
          "Normalise supplier names first, stripping LLP, Ltd, Chambers and punctuation. Then match on three keys in order: invoice reference, amount with a date within 30 days, and amount within the same matter code. Record which key matched, because each needs different evidence to resolve.",
          "Reconcile the payment run to the ledger for the top 50 suppliers, and confirm that every credit note has been applied. Review disbursements and check that each supplier cost recharged to a client has a matching payment and no open balance.",
          "Finish with approval thresholds: list every invoice within 10 per cent below the partner limit and look for repeated suppliers.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files with no integration. The rules include duplicate payments, split invoices, vendor bank-detail changes before payment, AR/AP aging and concentration, and travel and expense policy exceptions. Findings are ranked with the top 3 actions first, and each carries the source page or row, confidence and calculation basis.",
          "Effluxa does not do bookkeeping and does not reconcile the matter ledger. It cannot tell whether a disbursement is recoverable from a client, because that depends on the engagement letter, so where letters are not uploaded a finding can only flag the pattern and not the entitlement. It does not replace an audit opinion, does not confirm fraud and does not guarantee recovery.",
          "Whether a recharge is permitted is a question for the engagement partner. Whether a set of invoices is worth checking is a question files can answer, so start with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "How far back should the payment history go?",
        a: "Twelve months covers a normal billing cycle, and duplicates often repeat at the same point each year, so two years is better where available. Upload monthly files rather than one annual summary so date patterns stay visible.",
      },
      {
        q: "Can Effluxa match disbursements to client recharges?",
        a: "It compares the disbursement and billing files you upload and flags mismatches with evidence. It cannot decide whether a cost is recoverable, because that depends on the engagement terms.",
      },
      {
        q: "What if suppliers invoice under different trading names?",
        a: "Upload the vendor master with the review, because it records the trading names behind each supplier account. Where a group invoices through several entities, the finding shows the evidence so a reviewer can decide.",
      },
      {
        q: "Do we need to connect the practice management system?",
        a: "No. Effluxa is file-first: PDF, CSV, XLSX or XLS. There is no integration, bank connection or onboarding project, so a single matter or a whole office can be reviewed from exports.",
      },
    ],
  },
  {
    slug: "payroll-overtime-anomaly-review-for-hospitality-groups",
    type: "use-case",
    title: "Payroll Overtime Anomaly Review for Hospitality | Effluxa",
    description:
      "Hospitality overtime drifts when rotas, timesheets and payroll are never joined. Pull the payroll export, rota and staff list, then review the exceptions.",
    h1: "Payroll overtime anomaly review for hospitality groups",
    intro: [
      "Hospitality payroll runs on rotas, not standard hours. Kitchens, bars and front-of-house teams work split shifts, cover absences and pick up overtime at short notice, and the payroll export often lands before anyone has reconciled it to the rota. That gap is where overtime anomalies sit.",
      "Reviewing it needs the rota, the timesheets and the payroll export side by side. This page covers the files a hospitality group already holds, the overtime patterns worth checking, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a hospitality group already holds",
        body: [
          "Export the payroll journal or payroll summary by employee and period, the rota or scheduling export, timesheets or clock-in data, and the staff list from HR with contract type, contracted hours, start date and leave dates. Add tip and service charge distribution records, the bank payment listing and agency staff invoices.",
          "The staff list matters more than it looks. Overtime for a leaver, or for someone whose contracted hours changed, only becomes visible when the contract data sits beside the payroll row.",
        ],
        bullets: [
          "Payroll journal by employee and period",
          "Rota or scheduling export",
          "Timesheet or clock-in data",
          "Staff list with contracted hours and leave dates",
          "Tip and service charge distribution records",
          "Bank payment listing",
          "Agency staff invoices",
        ],
      },
      {
        heading: "Overtime patterns that matter in hospitality",
        body: [
          "Repeated overtime for the same people is the first pattern, particularly where overtime appears every week at a similar level, which usually means the rota is understaffed rather than the work being exceptional. Overtime on days not rostered, or during approved leave, is the second.",
          "Rate anomalies are the third: overtime paid at the wrong multiplier, or premium rates applied to hours already paid at a premium. Duplicate shift entries, overtime for leavers and agency hours billed for shifts the rota already covered follow.",
          "Tip and service charge distributions belong in the same review, because a distribution that does not match the hours or the tronc policy produces the same kind of leak as an overtime error.",
        ],
      },
      {
        heading: "A manual overtime review for a finance lead",
        body: [
          "Start with one pay period, not a year. Join the payroll rows to the rota by employee and date, and calculate the gap between paid hours and rostered hours. List everyone whose overtime exceeds the threshold you set, then compare the last six periods to see whether the pattern is growing or flat.",
          "Sample the top 20 overtime payments and trace each to a timesheet and a supervisor approval. Check the multiplier against the contract and the rate table, and confirm that nobody on leave received overtime.",
          "Compare agency invoices to the rota for the same period. Where an agency shift covers a gap that a rostered employee also worked, that is worth a conversation before the next invoice is paid.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files with no integration. The rules include overtime exceptions, duplicate payments, travel and expense policy exceptions and vendor price increases. Findings are ranked with the top 3 actions first, and each carries the source page or row, confidence and calculation basis.",
          "Effluxa does not verify attendance and does not replace payroll software. It cannot judge whether an overtime rate is correct under an employment contract it cannot see, and it does not calculate statutory pay, holiday accrual or national insurance. It is not an audit opinion and does not confirm fraud.",
          "Where a finding depends on a contractual entitlement or a tronc policy, that judgement stays with payroll and HR. Where the question is which periods and people to look at first, start with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa read PDF rotas?",
        a: "Yes. PDF, CSV, XLSX and XLS are all accepted, so a rota exported as PDF or a scheduling system CSV can both be uploaded with the payroll journal.",
      },
      {
        q: "Do we need to upload every site?",
        a: "Upload what covers the question. If the payroll and rota exports carry a site or department field, the findings can be reviewed site by site, which suits a group with different trading patterns.",
      },
      {
        q: "Will it detect overtime fraud?",
        a: "No. It flags anomalies and shows the evidence behind each one. Someone still has to check the timesheet, the approval and the contract before any conclusion is drawn.",
      },
      {
        q: "What about agency staff?",
        a: "Upload the agency invoices alongside the rota. The rules cover duplicate payments and vendor price increases, which is where agency billing errors usually appear.",
      },
    ],
  },
  {
    slug: "accounts-receivable-leakage-review-for-distribution-businesses",
    type: "use-case",
    title: "Accounts Receivable Leakage Review for Distributors | Effluxa",
    description:
      "Distribution cash leaks through unmatched credit notes, over-claimed rebates and unapplied receipts. Pull the sales ledger, aging and customer master.",
    h1: "Accounts receivable leakage review for distribution businesses",
    intro: [
      "A distribution business sells on credit to trade customers, and cash leaks in the gap between what is invoiced, what is credited and what is collected. Credit notes raised without a return, discounts applied past the agreed terms, rebates paid twice and receipts never allocated all reduce the same working capital line.",
      "The review starts from the AR ledger and the customer master. This page covers the files a distributor already holds, the leakage patterns that matter, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a distribution business already holds",
        body: [
          "Export 12 months of the sales ledger and the AR aging report as CSV or XLSX, the customer master with credit terms and credit limits, and the credit note and returns register. Add the price list or discount matrix, delivery notes, the bank receipt listing and rebate agreements as PDF.",
          "The aging report alone is not enough. Leakage sits in the detail behind the buckets: which credit notes were raised, which receipts were never allocated, and which customers are past terms without a hold on the account.",
        ],
        bullets: [
          "Sales ledger for 12 months as CSV or XLSX",
          "AR aging report",
          "Customer master with terms and credit limits",
          "Credit note and returns register",
          "Price list or discount matrix",
          "Delivery notes",
          "Bank receipt listing",
          "Rebate and discount agreements as PDF",
        ],
      },
      {
        heading: "Where receivables leak in distribution",
        body: [
          "Credit notes without a matching return are the clearest pattern, followed by credit notes raised repeatedly for the same customer and reason. Discounts applied above the agreed rate, or extended beyond the period in the agreement, take margin out quietly.",
          "Unapplied cash is common in distribution, because a receipt covering several invoices is often posted to one and the rest stay open. Rebates are the third area: paid twice, paid on sales later credited, or calculated on the wrong volume band.",
          "Customer concentration and aging beyond terms belong in the same review, not as fraud signals, but because they change how much of the ledger is realistically collectable and how much credit the business should extend.",
        ],
      },
      {
        heading: "A manual receivables review a finance lead can run",
        body: [
          "Age the ledger by customer and invoice, then reconcile receipts to invoices for the top 20 customers. Every open item older than the agreed terms needs a reason, not just a bucket. Match credit notes to returns or delivery notes, and list every credit note above a threshold with no supporting return.",
          "Recompute discounts and rebates for a sample of invoices against the agreement, including the period and the volume band. Then compare the customer master with the ledger: a credit limit below the outstanding balance, or terms that do not match invoice due dates, is a control finding.",
          "Close with the ten largest unallocated receipts and the ten oldest disputes. Those two lists are where the cash is.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files with no integration. The rules include AR/AP aging and concentration, duplicate payments, split invoices, vendor price increases and related-party price changes. Findings are ranked with the top 3 actions first, and each carries the source page or row, confidence and calculation basis.",
          "Effluxa does not chase debt, does not run credit control and does not agree payment plans. It cannot confirm that a balance is collectable, because that depends on the customer's circumstances. Where rebate agreements are not uploaded it cannot judge whether a rebate was calculated correctly, so the finding stops at the pattern.",
          "It is not an audit opinion, the findings are review signals and no recovery is guaranteed. Enforcement and legal recovery are for your credit and legal teams. Where the question is which accounts to review first, start with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa age the ledger for us?",
        a: "The aging rule works from the aging file and ledger you upload and flags the accounts and items worth reviewing. It does not replace your ledger or produce statutory reports.",
      },
      {
        q: "Do we need the rebate agreements?",
        a: "Yes, if you want a view on whether a rebate was calculated correctly. Without the agreement in the files, the finding can show the payment pattern but not the entitlement.",
      },
      {
        q: "What if receipts are split across many invoices?",
        a: "That is the unapplied cash pattern. Upload the receipt listing with the ledger so the rule can compare receipts with open invoices and show which ones were never allocated.",
      },
      {
        q: "Can we use it for a credit review of a customer?",
        a: "It flags concentration and aging with evidence, which helps the conversation. The credit decision itself stays with the business.",
      },
    ],
  },
  {
    slug: "supplier-bank-detail-change-review-for-construction-firms",
    type: "use-case",
    title: "Supplier Bank Detail Change Review for Contractors | Effluxa",
    description:
      "One bank-detail change before a subcontractor payment run can move a large sum. Pull the vendor master, change log and payment history, then check each.",
    h1: "Supplier bank detail change review for construction firms",
    intro: [
      "Construction payments move in large lump sums to subcontractors, plant hire firms and materials suppliers. A bank-detail change on one of those accounts, made shortly before a payment run, is among the most expensive control gaps a contractor can have, because the money leaves before anyone notices the account is wrong.",
      "Reviewing it does not need bank access. It needs the vendor master, the change log and the payment history. This page covers the files, the patterns specific to construction, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a construction firm already holds",
        body: [
          "Pull the vendor master with current bank details and any change log or audit trail, 12 months of the AP ledger as CSV or XLSX, and the payment run or BACS listings. Add supplier statements, remittance advices, subcontractor invoices and the purchase order list.",
          "Where the change was requested by email, the email trail matters. A PDF of the request with the sender, date and account details is often the only evidence of how the change was verified.",
        ],
        bullets: [
          "Vendor master with current bank details",
          "Bank-detail change log or audit trail",
          "AP ledger for 12 months",
          "Payment run or BACS listings",
          "Subcontractor and supplier invoices as PDF",
          "Supplier statements and remittance advices",
          "Email requests for changes saved as PDF",
        ],
      },
      {
        heading: "The patterns that matter before a payment run",
        body: [
          "A change on a high-value subcontractor shortly before a payment is the first pattern. The second is a duplicate vendor record: the same supplier entered twice, one record holding the old account and one the new, so payments split between them.",
          "Changes to an account in a different country or at a different bank are worth checking every time. So are changes with no callback record, changes made by someone other than the usual contact, and payments that continue to the old account after the change.",
          "Retention and final-account payments deserve separate attention, because the sums are large and the timing is predictable.",
        ],
      },
      {
        heading: "A manual bank-detail review a finance lead can run",
        body: [
          "List every bank-detail change in the last 12 months with the date, the user, the before and after details and the evidence of verification. Match each change to payments in the following 30 days and rank by value.",
          "For the top changes, confirm the verification method: a callback to a known number, a bank letter, or a portal confirmation. A change verified only by an email reply is a control exception, even if the payment reached the right place.",
          "Then search the vendor master for duplicates by name, address and tax reference, and compare bank details across records. Finish with a sample of payments to suppliers whose details changed in the same month as their first invoice.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files with no integration. The rules include vendor bank-detail changes before payment, duplicate payments, split invoices and vendor price increases. Findings are ranked with the top 3 actions first, and each carries the source page or row, confidence and calculation basis.",
          "Effluxa cannot verify that an account belongs to the supplier. It does not call the bank, does not block a payment and does not replace a payment control. Where the change log is not in the uploaded files, the rule can compare records but cannot establish when a change happened.",
          "It is not an audit opinion and does not confirm fraud. A finding is a reason to pick up the phone, not a conclusion, and if a payment has already left, recovery is a matter for your bank and legal advisers. Where the question is which changes to check first, start with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Do we need the change log?",
        a: "It makes the review far more useful. Without it, Effluxa can compare the current vendor master with the payment history but cannot show when the details changed.",
      },
      {
        q: "Can it spot duplicate supplier records?",
        a: "It compares names, addresses and bank details across the vendor master you upload and flags matches for review. A human decides whether the duplicate is a genuine second entity or a control failure.",
      },
      {
        q: "Is a bank-detail change always a problem?",
        a: "No. Suppliers change banks legitimately. The question is whether the change was verified independently before the next payment, which is why the callback evidence matters.",
      },
      {
        q: "Does Effluxa connect to our bank?",
        a: "No. It is file-first: PDF, CSV, XLSX or XLS. There is no integration, bank connection or onboarding project.",
      },
    ],
  },
  {
    slug: "inventory-write-off-review-for-retail-smes",
    type: "use-case",
    title: "Inventory Write-Off Review for Retail SMEs | Effluxa",
    description:
      "Retail write-offs hide in repeated SKUs, split approvals and provisions without a count. Pull the stock ledger, write-off schedule and count sheets.",
    h1: "Inventory write-off review for retail SMEs",
    intro: [
      "Retail stock is written off for damage, theft, obsolescence and supplier returns, and each write-off looks reasonable on its own. The review question is whether the pattern holds together: the same SKU written off every month, entries held just below an approval limit, or a provision that moves without a stock count behind it.",
      "The evidence sits in the stock ledger, the write-off schedule and the count sheets. This page covers the files a retail finance team holds, the patterns that matter, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a retail SME already holds",
        body: [
          "Export the stock ledger or inventory report as CSV or XLSX, the write-off and adjustment schedules, stock count sheets and shrinkage reports. Add purchase invoices, supplier credit notes and returns records, the provision schedule, and the sales and returns export.",
          "If the business runs a stock system, export the adjustment journal rather than a summarised shrinkage figure. The summary hides the individual entries that make a review possible.",
        ],
        bullets: [
          "Stock ledger or inventory report as CSV or XLSX",
          "Write-off and stock adjustment schedules",
          "Stock count sheets and shrinkage reports",
          "Purchase invoices and supplier credit notes",
          "Returns records",
          "Provision schedule",
          "Sales and returns export",
        ],
      },
      {
        heading: "Where write-offs leak in retail",
        body: [
          "Repeated write-offs on the same SKU are the first pattern. If a product is written off every month for damage, either the handling or the buying is wrong and the write-off is covering it. Split write-offs below an approval threshold are the second, and they show up as clusters just under the limit.",
          "The third is a write-off with no count reference. Provisions that move without a stock count, provisions reversed and rebooked in the next period, and supplier credits never claimed for damaged deliveries all reduce the same margin.",
          "Seasonal stock needs its own review, because the end of a season produces a legitimate spike that can hide entries made for other reasons.",
        ],
      },
      {
        heading: "A manual write-off review a finance lead can run",
        body: [
          "Start with the write-off schedule for 12 months: date, SKU, quantity, value, reason and approver. Group by SKU and month, and list every SKU written off in four or more periods. Then list entries within 10 per cent of the approval threshold, because clustering there is a control signal.",
          "Tie the largest write-offs to stock count sheets and the adjustment journal. For damaged goods, check whether a supplier credit note was claimed. Compare the provision movement with the count results and the prior year, and ask for the reason behind every reversal.",
          "Close with a stock ageing view: how much inventory has not sold in 90 or 180 days, and how that compares with the provision. That is the number a lender or accountant will ask about.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files with no integration. The rules include inventory provision and write-off, duplicate payments, vendor price increases and split invoices. Findings are ranked with the top 3 actions first, and each carries the source page or row, confidence and calculation basis.",
          "Effluxa does not count stock and cannot confirm that inventory exists. It does not value inventory under accounting standards and does not prepare statutory accounts. It cannot tell whether a write-off was commercially justified, only that the pattern matches something worth reviewing.",
          "It is not an audit opinion and does not confirm fraud. Counts, valuation and provisioning judgements stay with the finance team and the auditor. Where the question is which write-offs to review before the year closes, start with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "What if write-offs exist only in the stock system?",
        a: "Export the adjustment journal as CSV or XLSX. Without the individual entries, a review can only see summarised totals, which limits what any analysis can show.",
      },
      {
        q: "Can Effluxa value obsolete stock?",
        a: "No. It flags provision and write-off patterns. Valuing stock and setting a provision remain accounting judgements for the finance team.",
      },
      {
        q: "Do we need 12 months of data?",
        a: "Twelve months is the useful baseline, and two seasons are better where the business has strong seasonal peaks, because a single season of write-offs is hard to interpret.",
      },
      {
        q: "Does it replace a stock count?",
        a: "No. A stock count establishes what exists. Effluxa reviews the records after the count to see whether the adjustments follow a pattern worth investigating.",
      },
    ],
  },
  {
    slug: "pre-loan-financial-file-review-for-sme-owners",
    type: "use-case",
    title: "Pre-Loan Financial File Review for SME Owners | Effluxa",
    description:
      "Lenders ask for a financial file that holds together. Pull management accounts, ledgers, bank statements and loan agreements, then review before applying.",
    h1: "Pre-loan financial file review for SME owners",
    intro: [
      "A lender will ask an SME owner for a financial file: management accounts, a trial balance, aged debtors and creditors, bank statements, payroll, existing debt and any loan agreements with covenants. Most owners find the numbers are broadly right but the supporting file does not hold together under questioning.",
      "A pre-loan review is not an audit and does not guarantee a decision. It is a check of the file for inconsistency and leakage before the lender sees it. This page covers what to pull, the patterns lenders probe, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a lender expects to see",
        body: [
          "Pull the last two years of management accounts and trial balances as XLSX, the AP and AR ledgers and aging reports, 12 months of bank statements in CSV, the payroll summary and the fixed asset register. Add existing loan and facility agreements as PDF, the debt repayment schedule, VAT returns and tax returns.",
          "The loan agreements matter because covenant tests are defined in them. Without the agreement, a covenant review has nothing to test against.",
        ],
        bullets: [
          "Management accounts and trial balances",
          "AP and AR ledgers with aging reports",
          "Bank statements for 12 months",
          "Payroll summary and headcount",
          "Fixed asset register",
          "Loan and facility agreements as PDF",
          "Debt repayment schedule",
          "VAT and tax returns",
        ],
      },
      {
        heading: "What lenders and reviewers probe",
        body: [
          "Covenant headroom is the first calculation, so do it on your own file before the lender does. AR aging and customer concentration affect the lending case directly, because a balance that will not collect is not cash.",
          "On the payables side, duplicate payments and unrecorded liabilities change the numbers: an invoice received but absent from the ledger, or a supplier statement that disagrees with the creditor balance. Related-party payments and director loan movements are asked about in every lending interview.",
          "FX exposure on foreign-currency purchases or debt, and payroll costs that do not reconcile to headcount, round out the file.",
        ],
      },
      {
        heading: "A manual pre-loan review before you apply",
        body: [
          "Reconcile the trial balance to the ledgers and the bank statements. Age the debtors and creditors, and list every balance over 60 days with a reason. Recalculate the covenant metrics from the agreement definitions, using the same period the lender will use.",
          "List payments to related parties and directors for the last 24 months with a one-line explanation each. Compare the management accounts to the source ledgers for the three largest cost lines, because that is where differences usually appear.",
          "Finish with a two-page summary: what the numbers are, what changed, what is unusual and how it is explained. Lenders respond better to a disclosed item than to one they find themselves.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files with no integration. The rules include debt covenants, AR/AP aging and concentration, duplicate payments, related-party price changes, FX exposure and travel and expense policy exceptions. Findings are ranked with the top 3 actions first, and each carries the source page or row, confidence and calculation basis.",
          "Effluxa does not prepare accounts, does not provide lending or financial advice and does not guarantee that a facility will be approved. It cannot assess creditworthiness. It cannot judge covenant definitions it cannot see, so the loan agreement has to be uploaded for the covenant check to mean anything.",
          "It is not an audit opinion and does not confirm fraud, and the lender's decision rests on their own assessment. Where the question is whether the file is consistent before it goes out, start with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Will a review improve our chances of approval?",
        a: "It removes surprises, which helps a conversation, but no review can guarantee a credit decision. Lending depends on the lender's own assessment of risk.",
      },
      {
        q: "Do we need audited accounts?",
        a: "No. A pre-loan review works from management files. The accountant prepares the accounts and any audit opinion remains separate from this review.",
      },
      {
        q: "What if we have no formal covenant?",
        a: "Then the review focuses on aging, concentration and payables patterns instead. Where a facility agreement exists, upload it so the covenant rule has something to test.",
      },
      {
        q: "Can the lender see the findings?",
        a: "Only if you share them. The findings are yours to use for preparation and for cleaning the file before submission.",
      },
    ],
  },
  {
    slug: "year-end-control-review-for-bookkeepers",
    type: "use-case",
    title: "Year-End Control Review for Bookkeepers | Effluxa",
    description:
      "Year-end queries usually come from patterns already in the ledger. Pull the trial balance, ledgers, accruals schedule and bank reconciliations, then review.",
    h1: "Year-end control review for bookkeepers",
    intro: [
      "Year-end work for a bookkeeper is a sequence of reconciliations: bank, debtors, creditors, accruals, prepayments, VAT and fixed assets. A control review sits alongside and asks a different question: does the year's transaction data contain patterns that will become a query after the accounts are finalised?",
      "Running that review before the accountant closes the year saves corrections and awkward client conversations. This page covers the files a bookkeeper already holds, the patterns worth finding, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a bookkeeper already holds",
        body: [
          "Export the trial balance, AP and AR ledgers, bank reconciliations and statements, expense exports and the vendor master. Add payroll journals, accruals and prepayments schedules, the fixed asset register, VAT returns and the prior-year accounts as PDF.",
          "The prior year matters because a pattern that repeats across two years is a control finding rather than a one-off posting error. Where the client's accountant works from a different ledger, ask for the export they use.",
        ],
        bullets: [
          "Trial balance and prior-year accounts",
          "AP and AR ledgers",
          "Bank reconciliations and statements",
          "Expense exports",
          "Vendor master with bank details",
          "Payroll journals",
          "Accruals and prepayments schedules",
          "Fixed asset register and VAT returns",
        ],
      },
      {
        heading: "Patterns to find before the year closes",
        body: [
          "Duplicate payments and split invoices across the year are the most common finds, and they are easiest to deal with before the year closes. Vendor bank-detail changes before payment, particularly in the final quarter, come next.",
          "Accruals and prepayments are where year-end errors cluster: an accrual released without a matching invoice, a prepayment not amortised, or the same cost accrued twice. Expense policy exceptions and supplier statements that disagree with the creditor listing complete the list.",
          "Cut-off is the other classic: invoices dated after the year end but booked into the year, or goods received before it with no invoice recorded.",
        ],
      },
      {
        heading: "A manual year-end control review",
        body: [
          "Reconcile the bank for every month, not just the last one, because an unreconciled item in month four is still sitting there at year end. Then scan the ledger for duplicate invoice numbers and amounts within 30 days.",
          "Review the accruals and prepayments line by line against supporting invoices, and check that each balance was released in the right period. Reconcile the top 20 supplier statements to the creditor listing.",
          "Finish with a cut-off sample around the year-end date and an exceptions log with a document reference for each item. Send the client questions early enough that the answers land before the accountant's deadline.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files with no integration. The rules include duplicate payments, split invoices, vendor bank-detail changes before payment, travel and expense policy exceptions and AR/AP aging. Findings are ranked with the top 3 actions first, and each carries the source page or row, confidence and calculation basis.",
          "Effluxa is not bookkeeping or accounting software. It does not post journals, correct mispostings or prepare statutory accounts, and it does not replace the accountant's judgement or an audit opinion. It cannot tell whether an accrual is correct without the supporting invoice in the files.",
          "Findings are review signals, not confirmed errors. Where the question is the treatment of a specific balance, that belongs to the client's accountant. Where the question is which entries to review before the year closes, start with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa check accruals and prepayments?",
        a: "It works from the schedules and invoices you upload and flags movements that look inconsistent. Whether an accrual is correct is an accounting judgement.",
      },
      {
        q: "Does it replace the year-end accounts?",
        a: "No. It screens the files for patterns before the accountant prepares the accounts. It is not accounting software and does not produce statutory accounts.",
      },
      {
        q: "What do we upload for a client with a small ledger?",
        a: "The trial balance, both ledgers, the bank reconciliation and the vendor master are enough to start. The free check at /instant shows a score, a risk level and the top 3 findings from those files.",
      },
      {
        q: "Can we run it for many clients?",
        a: "Yes, and pricing is per firm rather than per seat: the Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month.",
      },
    ],
  },
  {
    slug: "duplicate-payment-audit-for-property-management",
    type: "use-case",
    title: "Duplicate Payment Audit for Property Management | Effluxa",
    description:
      "Property managers pay contractors and suppliers twice across buildings and client accounts. Pull the AP ledger as CSV, payment runs and vendor master, then check.",
    h1: "Duplicate payment audit for property management companies",
    intro: [
      "A duplicate payment audit for property management is a review of the accounts payable files a managing agent already holds, matched across buildings, entities and service-charge accounts to find costs paid more than once. Property management is exposed because one contractor can be paid through several client accounts and ownership entities, and the person running the payment run may be spending company money and client money.",
      "It needs the payment history, the vendor master and the invoice detail, not access to the property management system. This page covers the files, the duplicate patterns, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a property management finance team already holds",
        body: [
          "Start with 12 months of the AP ledger as CSV or XLSX, the payment run or BACS listing, and the vendor master with bank details, payment terms and the entity each supplier is billed to. Add contractor, utility and insurance invoices as PDF, plus service-charge budgets and statements.",
          "The entity dimension makes the review work: a repair paid once by the freeholder's account and again by the managing agent's account is only visible when both ledgers are in the file set.",
        ],
        bullets: [
          "AP ledger or creditor ledger for 12 months as CSV or XLSX",
          "Payment run, BACS or SEPA listing",
          "Vendor master with bank details and the entity each supplier is billed to",
          "Contractor, utility and insurance invoices as PDF",
          "Service-charge budgets, statements and apportionment schedules",
          "Credit notes and supplier statements",
        ],
      },
      {
        heading: "Where duplicate payments appear in property management",
        body: [
          "The clearest pattern is a repair or maintenance invoice paid twice: once through the service-charge account and again through the managing agent's overheads, or once by the landlord entity and once by the tenant's service charge. The reference may be identical, or differ by a suffix that hides it.",
          "A second pattern is a contractor paid per building for the same visit: a plumber attends one address and the call-out is invoiced to three blocks. Split invoices below an approval threshold, duplicate vendor records and bank-detail changes before a large run belong in the same review.",
        ],
      },
      {
        heading: "A manual duplicate payment check a finance lead can run",
        body: [
          "Export 12 months of payments by supplier and amount. Normalise supplier names, list every supplier by total value and match on invoice reference, amount and date within 30 days. Keep the entity and client account in the row, because a cross-entity duplicate costs most.",
          "Take the top 20 contractors by spend and compare invoices with work orders. Look for the same job reference billed to two blocks, repeat call-out charges with no new attendance date, and credit notes never applied. Check the bank-detail change log against payments in the following 30 days.",
          "Record each exception with the invoice number, entity, amount and evidence. A duplicate that cannot be tied to two source entries is a hunch, not a finding.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include duplicate payments, split invoices, vendor bank-detail changes before payment and vendor price increases. Findings are ranked with the top 3 actions first, each carrying the source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa is a screening review, not an audit opinion and not legal, tax or accounting advice. It cannot tell whether a payment by one entity for another was a properly recorded intra-group recharge; it does not recover money or guarantee savings, and every finding needs human verification.",
          "For one ledger, the duplicate invoice finder at /tools/duplicate-invoice-finder gives a first pass, and /sample-audit shows the report format on synthetic figures. Effluxa is available in English, German and Dutch. Whether a portfolio warrants review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Does Effluxa need access to our property management system?",
        a: "No. Export the ledger, payment run and vendor master as PDF, CSV, XLSX or XLS and upload them. There is no integration, bank connection or onboarding project.",
      },
      {
        q: "Can it catch duplicates split across entities?",
        a: "Yes, when both ledgers are uploaded. The finding shows the source rows for each payment, so a reviewer can confirm whether the second payment was a recharge or a duplicate.",
      },
      {
        q: "What about service-charge funds held for clients?",
        a: "The review covers payment records, not the client money reconciliation. Deciding which account should bear a cost, and whether the tenant was credited, stays with the property manager.",
      },
      {
        q: "How much history should we upload?",
        a: "Twelve months covers a full service-charge cycle. Two years is better where the portfolio has annual insurance renewals or a change of managing agent, because repeats cluster at the same point each year.",
      },
    ],
  },
  {
    slug: "vendor-price-creep-audit-for-food-manufacturers",
    type: "use-case",
    title: "Vendor Price Creep Audit for Food Manufacturers | Effluxa",
    description:
      "Food manufacturers absorb quiet increases in ingredient, packaging and haulage prices. Pull invoice CSVs, contract schedules and purchase orders to find the drift.",
    h1: "Vendor price creep audit for food manufacturers",
    intro: [
      "A vendor price creep audit for food manufacturers compares what suppliers were contracted to charge with what invoices and payment runs show, ingredient by ingredient and pack size by pack size. Food manufacturing runs on tight margins, so a small move in a recurring input matters across dozens of invoices.",
      "The evidence is already in the business: contracts, price schedules, purchase orders, goods received notes and invoice history. This page covers those files, the patterns, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a food manufacturer already holds",
        body: [
          "Pull 12 months of the purchase ledger as CSV or XLSX and the invoice history for the top 50 suppliers by spend. Add contracts or agreed price schedules as PDF, purchase orders, goods received notes and the vendor master.",
          "Specifications matter too. A recipe or bill of materials shows the finished product's input cost, while a specification sheet records the agreed pack size, grade and origin. Where a supplier switches grade at the same price, the invoice will not show it.",
        ],
        bullets: [
          "Purchase ledger for 12 months as CSV or XLSX",
          "Supplier contracts and agreed price schedules as PDF",
          "Purchase orders and goods received notes",
          "Invoices for the top 50 suppliers by spend",
          "Vendor master with payment terms and bank details",
          "Bill of materials, recipes and product specifications",
        ],
      },
      {
        heading: "Where price creep appears in food manufacturing payables",
        body: [
          "The plainest pattern is an invoice price above the agreed schedule, applied without a contract amendment. The second is an increase larger than the uplift clause allows, or applied before the notice period has run.",
          "Unit-of-measure changes are a standard pattern in food: a case moves from 12 units to 10, a bag from 25 kg to 20 kg, or a price quoted per kilogram is charged per pack. The headline price looks unchanged while the rate per unit rises. Surcharges for pallets, packaging or haulage are often agreed by email and never reconciled.",
        ],
      },
      {
        heading: "A manual price creep review a finance lead can run",
        body: [
          "Choose the top 50 purchased items by annual spend and build one row per invoice: delivery date, supplier, item, quantity, unit of measure, unit price and any surcharge. Compare each change against the schedule and the permitted uplift.",
          "Flag any increase above the clause, any change with no amendment behind it, and any unit-of-measure change. Recompute the cost per kilogram where pack sizes differ. Then check the surcharge lines; a surcharge on every invoice is a price increase by another name.",
          "Record each exception with the invoice reference, the item and the clause. Without the clause reference the supplier conversation becomes an opinion.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include vendor price increases, related-party price changes, duplicates, split invoices and margin compression. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot judge contract terms it cannot see. If the price schedule or uplift clause is missing, a finding can show the price changed and by how much, and nothing more. It is a screening review, not an audit opinion or legal, tax or accounting advice, and does not guarantee savings. Findings are review signals that need human verification against the contract and invoice.",
          "For two price exports, the vendor price creep checker at /tools/vendor-price-creep-checker runs in the browser. /resources/vendor-price-creep-audit covers the procedure in more depth, and /methodology explains the rules. Whether the drift warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "How do we handle recipe and pack-size changes?",
        a: "Keep the specification sheet in the upload. The review compares prices per unit or per kilogram where pack size differs; confirming the agreed specification stays a commercial judgement.",
      },
      {
        q: "Can Effluxa compare invoice prices with our purchase orders?",
        a: "Yes, when both files are uploaded. The finding shows the rows behind the difference, the calculation basis and a recommended action.",
      },
      {
        q: "What if suppliers only confirm prices by email?",
        a: "Save the email confirmation as PDF and upload it with the invoice history. Without a written schedule, the finding shows the change but not whether it was agreed.",
      },
      {
        q: "Does this replace our standard costing or margin review?",
        a: "No. Effluxa screens payable files for price signals. Standard costing, yield analysis and margin reporting stay with finance; Effluxa does not produce accounts or an audit opinion.",
      },
    ],
  },
  {
    slug: "software-spend-audit-for-law-firms",
    type: "use-case",
    title: "Software Spend Audit for Law Firms | Effluxa",
    description:
      "Law firms pay for case management, research, e-disclosure and AI tools that overlap or sit unused. Pull invoice CSVs, card spend and seat lists, then reconcile.",
    h1: "Software spend audit for law firms",
    intro: [
      "A software spend audit for law firms reviews what the practice pays for legal technology against who uses it and what the contract requires. A law firm's estate combines matter-critical systems such as case management, document management, time recording, legal research and e-disclosure with general office tools bought on partners' cards.",
      "The review works from invoices, card statements, subscription trackers and user lists, with the practice management system's user export beside them. This page covers the files, where spend leaks, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a law firm already holds",
        body: [
          "Pull 12 months of software invoices and company card or direct debit spend as CSV or XLSX. Add the subscription tracker, the vendor master and contracts or renewal notices as PDF. Then get a user list from practice management, HR or the identity provider, with starters, leavers and role.",
          "The user list is the part most firms skip. A licence count is meaningless without a headcount and a leaver list beside it, and a contractor who left last quarter may still hold a seat. Matter and client codes show which tools could be recharged.",
        ],
        bullets: [
          "Software invoices and renewal notices as PDF",
          "Company card and direct debit spend for 12 months",
          "Subscription tracker or software register",
          "User list with starters, leavers and role",
          "SSO or admin console export of active users",
          "Vendor master and matter or client codes",
        ],
      },
      {
        heading: "Where software spend leaks in law firms",
        body: [
          "Overlap is the first pattern: two research databases covering the same content, two document comparison tools, two e-disclosure platforms, or a case management system and a project tool both tracking the same matters. Partners often buy a tool for a specific matter, and the licence continues after the matter closes.",
          "Orphaned seats are the second: a fee earner leaves, the matter closes and the seat renews at the next annual cycle. Third is tier drift, where a firm is billed for a plan usage does not support. Duplicate subscriptions after a merger and tools bought on a partner's card complete the list.",
        ],
      },
      {
        heading: "A manual software spend review a practice manager can run",
        body: [
          "Group 12 months of software invoices and card spend by vendor and normalise the names. List every tool with its annual cost, contract owner, renewal date and licensed seats. From the identity provider export, count active users in the last 60 days and compare with licensed seats.",
          "List tools by job rather than by vendor: research, drafting, document comparison, matter management, billing, e-disclosure and AI assistance. Overlap appears when the list is organised by function. Tag each tool with its team and matter codes to see which costs are recoverable.",
          "Finish with renewals due in the next 90 days sorted by annual value, and check licences whose only users have left. Those are decisions to make before the invoice arrives.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include software licence waste, software tool overlap, legacy system cost, duplicates and split invoices. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot tell whether a tool is needed for a particular matter, and it does not read engagement letters. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee savings. Check seat counts in the admin console before cancelling a contract.",
          "For a quick estate check, the software overlap scanner at /tools/software-overlap-scanner runs in the browser, and /resources/recurring-software-spend-audit sets out the recurring review routine. Whether the next renewal round warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa tell which licences are unused?",
        a: "It compares the licence quantity and spend you upload with the user or active-seat export. A finding shows the seats and evidence; confirm in the admin console before cancelling.",
      },
      {
        q: "What if partners buy software on personal cards?",
        a: "Ask for those card exports separately and include them. Any export with vendor, date and amount works, but the register is only complete if partner spend is included.",
      },
      {
        q: "Does it read engagement letters for recharge rules?",
        a: "No. Effluxa does not interpret client contracts. It flags spend and evidence; deciding whether a tool is recoverable is a commercial judgement for the firm.",
      },
      {
        q: "How often should a law firm review software spend?",
        a: "At least annually before the main renewal cycle, and after any merger, team move or matter closure. A quarterly review catches seat drift sooner.",
      },
    ],
  },
  {
    slug: "accounts-payable-audit-for-freight-forwarders",
    type: "use-case",
    title: "Accounts Payable Audit for Freight Forwarders | Effluxa",
    description:
      "Freight forwarders pay carriers, overseas agents and subcontractors across currencies. Pull the AP ledger as CSV, payment runs and invoices, then check the exceptions.",
    h1: "Accounts payable audit for freight forwarders",
    intro: [
      "An accounts payable audit for freight forwarders reviews the payment files finance already holds, matched against carrier invoices, agent statements and shipment records to find where money left without a matching cost. A forwarder may pay a carrier for a client, recharge it and settle through an agent, so the same cost touches several ledgers.",
      "It works from exports of the AP ledger, the payment run, carrier and agent invoices and the vendor master. This page covers those files, the patterns, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a freight forwarder already holds",
        body: [
          "Start with 12 months of the AP ledger as CSV or XLSX, the payment run or bank listing in the settlement currency, and the vendor master with bank details, payment terms and each supplier's currency. Add carrier, agent and subcontractor invoices as PDF, supplier statements and rate cards.",
          "Shipment files close the loop: a job reference, bill of lading or air waybill number and the buy and sell rates show whether a cost was paid twice or paid and never recharged. A FEC or DATEV export can be uploaded directly.",
        ],
        bullets: [
          "AP ledger for 12 months as CSV or XLSX",
          "Payment run or bank listing",
          "Carrier, overseas agent and subcontractor invoices as PDF",
          "Vendor master with bank details and currencies",
          "Supplier statements, credit notes and rate cards",
          "Shipment files with job references and buy and sell rates",
        ],
      },
      {
        heading: "Where payables leak in freight forwarding",
        body: [
          "Duplicate carrier invoices are the first pattern, where the same shipment is billed by the carrier and again by a subcontractor, or where a consolidated statement repeats an invoice paid in a weekly run. Detention and demurrage are a second: the same container can be billed twice for overlapping days.",
          "Agent accounting is the third area: an agent settles local costs and invoices the forwarder, while the forwarder may also pay the underlying supplier directly, leaving the agent balance unreconciled. Split invoices below an approval threshold, round-sum transfers with no shipment reference and unhedged FX exposure round out the list.",
        ],
      },
      {
        heading: "A manual accounts payable audit a finance lead can run",
        body: [
          "Reconcile the payment run to the AP ledger, then reconcile the top 20 carrier and agent statements. Every difference needs a reason: duplicate invoice, missing credit note, unrecorded cost or payment on account. Reconcile in the settlement currency; an FX difference should be explained.",
          "Match invoice references, amounts and dates within 30 days, keeping the shipment or job reference in the row. For detention and demurrage, list every charge by container or job and look for overlapping periods or two parties billing the same days.",
          "Finish with agent balances aged by currency, payments with no matching cost, and bank-detail changes in the 60 days before the largest payments. Record references so the agent or carrier can be challenged in writing.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include duplicate payments, split invoices, bank-detail changes and unhedged FX exposure. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa does not reconcile agent ledgers, chase carriers or decide whether a demurrage charge is valid under the contract. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee recovered savings. Verify each finding against the shipment file and statement.",
          "For a single ledger export, the duplicate invoice finder at /tools/duplicate-invoice-finder gives a fast first pass, and /methodology explains each rule. /resources/cash-flow-working-capital-audit covers the working-capital context. Whether the payables file warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa handle multi-currency ledgers?",
        a: "Yes. Upload the ledger and payment run as exported, keeping the currency column. Findings show the amount in the source row, and the FX rule uses those signals.",
      },
      {
        q: "Do we need to connect our freight management system?",
        a: "No. Export the ledger and payment run, add invoices and statements, and upload them as PDF, CSV, XLSX or XLS. There is no integration or onboarding project.",
      },
      {
        q: "Can it reconcile overseas agent statements?",
        a: "It compares the agent statement with the payments and ledger lines you upload and flags differences with evidence. It does not maintain the agent ledger, so claims remain with your team.",
      },
      {
        q: "What if detention is billed by two parties?",
        a: "The duplicate rule can flag the same job or container reference and amount appearing twice. Confirming which party was entitled to charge needs the booking terms and shipment file.",
      },
    ],
  },
  {
    slug: "duplicate-payment-review-for-recruitment-agencies",
    type: "use-case",
    title: "Duplicate Payment Review for Recruitment Agencies | Effluxa",
    description:
      "Recruitment agencies pay contractors and umbrella firms, sometimes twice across timesheets and invoices. Pull the AP ledger, payment runs and timesheets as CSV.",
    h1: "Duplicate payment review for recruitment agencies",
    intro: [
      "A duplicate payment review for recruitment agencies checks contractor pay, umbrella invoices, expenses and supplier charges for the same cost being paid more than once. Agencies sit between clients, contractors and umbrella providers, so a single payment can arrive from a timesheet, an invoice, an expense claim and a payroll run.",
      "The review works from files the back office already produces each week. This page covers those files, the duplicate patterns, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a recruitment agency's back office holds",
        body: [
          "Pull 12 months of the AP ledger as CSV or XLSX, the weekly payment run or BACS listing, and the vendor master with bank details and payment terms. Add umbrella and PSL invoices as PDF, timesheet exports, the payroll file, expense claims and placement records.",
          "Timesheets are the key. A duplicate payment usually appears as an invoice for a week that payroll also paid, or two umbrella invoices for the same contractor and period. The bank listing shows whether the payment actually left twice.",
        ],
        bullets: [
          "AP ledger for 12 months as CSV or XLSX",
          "Weekly payment run or BACS listing",
          "Umbrella, PSL and supplier invoices as PDF",
          "Contractor timesheet export and payroll file",
          "Expense claims and advance records",
          "Vendor master and contract or placement records",
        ],
      },
      {
        heading: "Where duplicate payments appear in recruitment",
        body: [
          "The first pattern is a contractor paid twice: once through the umbrella provider's invoice and once through the agency's own payroll or a manual payment when the invoice was thought missing. The second is a timesheet row paid in consecutive weeks.",
          "Duplicate expense payments are common: a travel claim reimbursed by the agency and also included on an umbrella invoice, or a receipt claimed twice across two assignments. Split invoices below an approval limit, round-sum payments to the same contractor and bank-detail changes before a run are other signals. Duplicate vendor records after a name change hide repeats.",
        ],
      },
      {
        heading: "A manual duplicate payment review for the back office",
        body: [
          "Start with one month of the payment run and reconcile it to the AP ledger. Then match on three keys: invoice or timesheet reference, amount within 14 days, and contractor or assignment reference. Keep the pay period and umbrella provider in the row, because the same amount can be legitimate across two contractors.",
          "For the top 20 umbrella providers by spend, compare invoice lines with the timesheet export for those weeks. Flag any week paid twice, any invoice without a timesheet and any timesheet paid without an invoice. Confirm a cancelled starter was not paid.",
          "Then test the controls: list payments within 10 per cent below the approval limit and repeated round sums to the same payee. Finish with bank-detail changes in the last 60 days, recording each exception with payee, period, amount and evidence.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include duplicate payments, split invoices, bank-detail changes before payment, recurring round payments and duplicate expenses. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa does not run payroll or calculate contractor pay, tax or holiday accrual. It cannot decide whether a timesheet was authorised or a person worked the shift. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee recovered money.",
          "For a single ledger export, the duplicate invoice finder at /tools/duplicate-invoice-finder runs in the browser, /resources/duplicate-invoice-audit covers the procedure, and /sample-audit shows the report format on synthetic figures. Whether the payables file warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa match umbrella invoices to timesheets?",
        a: "It compares the invoice lines and timesheets you upload and flags mismatches with evidence. It does not connect to the timesheet or payroll system, so the files need exporting first.",
      },
      {
        q: "What if contractors are paid through our own payroll?",
        a: "Include the payroll or contractor pay file with the AP ledger and payment run. The duplicate rule then has both sources to compare, which is where the same week paid twice shows up.",
      },
      {
        q: "How often should an agency run the review?",
        a: "Monthly, on the most recent payment run, catches duplicates while they are still recoverable. A quarterly review over 12 months finds repeats and split patterns a single run misses.",
      },
      {
        q: "Does it replace our payroll or compliance checks?",
        a: "No. Effluxa screens payment records for leakage signals. Right-to-work, IR35 or employment status checks and payroll remain with your compliance and payroll teams.",
      },
    ],
  },
  {
    slug: "vendor-price-audit-for-hotel-groups",
    type: "use-case",
    title: "Vendor Price Audit for Hotel Groups | Effluxa",
    description:
      "Hotel groups buy food, linen, cleaning and maintenance across sites, and prices drift from contract. Pull invoice CSVs, purchase orders and price schedules, then check.",
    h1: "Vendor price audit for hotel groups",
    intro: [
      "A vendor price audit for hotel groups compares contracted rates for food, linen, cleaning, laundry and maintenance with what invoices and payment data show. A group buys the same categories across properties, often through a central agreement but with local ordering, so the negotiated price and the price paid can separate property by property.",
      "The file set is already in the business: contracts and price schedules, purchase orders, invoices, goods received notes and the vendor master. This page covers what to pull, where prices creep, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a hotel group already holds",
        body: [
          "Pull 12 months of the purchase ledger by property as CSV or XLSX, purchase orders, goods received notes and supplier invoices as PDF. Add central and local contracts or price schedules, the vendor master, F&B recipe costing and rebate agreements.",
          "The property dimension is essential. A group rate that holds at one hotel but not another is only visible when the ledger export carries the property or cost centre. If each property runs its own system, export each and upload them together.",
        ],
        bullets: [
          "Purchase ledger for 12 months by property as CSV or XLSX",
          "Purchase orders and goods received notes",
          "Food, beverage, linen, laundry and cleaning invoices as PDF",
          "Central and local contracts or price schedules",
          "Vendor master with bank details",
          "F&B recipe costing and rebate or volume agreements",
        ],
      },
      {
        heading: "Where prices creep in hotel purchasing",
        body: [
          "The first pattern is a price above the agreed schedule, applied with no contract amendment. The second is a unit or pack change: a case moves from 24 to 20, linen is counted per piece in the contract and per kilogram on the invoice, so the invoice looks stable while cost per use rises.",
          "Surcharges for delivery, fuel or small orders are a third, often agreed locally and never reconciled with the group agreement. Off-contract buying is the fourth: a property orders outside the group deal and the invoice arrives at list price without comparison to the central rate. Laundry weight disputes and wrongly banded rebates are the other patterns.",
        ],
      },
      {
        heading: "A manual vendor price review for a hotel group",
        body: [
          "Pick the 30 highest-spend items across the group by category and build a price history: one row per invoice, with property, supplier, quantity, unit, unit price and surcharge. Compare each change with the central schedule and the uplift clause.",
          "Recalculate the cost per unit or per kilogram where pack sizes differ, because the case price hides the movement. Compare prices across properties for the same item and supplier; a gap between two hotels on the same agreement is a question for procurement.",
          "List purchases outside the group agreement against the central rate, and reconcile rebate statements to the volume purchased. Record every exception with the invoice reference, the property and the clause.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration or bank connection. The rules include vendor price increases, related-party price changes, duplicates, split invoices and bank-detail changes before payment. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot judge contract terms it cannot see. If the central schedule or local agreement is missing, a finding can show the price changed but not whether it was permitted. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee savings. Findings are review signals, not confirmed errors.",
          "For two price exports, the vendor price creep checker at /tools/vendor-price-creep-checker runs in the browser, and /methodology explains the rules. Whether the group's purchasing warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa compare prices between properties?",
        a: "It compares the same supplier and item across uploads and flags differences. Whether a property is entitled to the same rate depends on the group agreement.",
      },
      {
        q: "What if each hotel has its own ledger?",
        a: "Export each property and upload them together. The rules work on the files provided, so a group review does not need a single consolidated system.",
      },
      {
        q: "Can it check laundry weight and piece-count charges?",
        a: "It flags price and calculation anomalies in the invoices you upload. Confirming a weight or piece count needs the delivery note and linen count, so keep those in the file set.",
      },
      {
        q: "Does it replace our F&B cost control or stocktake?",
        a: "No. Effluxa screens payable and price signals. Recipe costing, stocktakes, yield and menu margin analysis stay with property finance; Effluxa does not produce accounts or an audit opinion.",
      },
    ],
  },
  {
    slug: "software-spend-audit-for-professional-services-firms",
    type: "use-case",
    title: "Software Spend Audit for Professional Services | Effluxa",
    description:
      "Professional services firms accumulate per-seat tools, overlapping platforms and unused licences. Pull invoice CSVs, card spend, contracts and user exports, then check.",
    h1: "Software spend audit for professional services firms",
    intro: [
      "A software spend audit for professional services firms reviews subscription, licence and card spend against the people who use each tool and the contract that governs it. Consultancies, accountancies, architecture and engineering practices buy per-seat software across offices, often with a partner holding the budget and nobody owning the estate.",
      "The files sit in finance and IT: invoices, card statements, the subscription register and the identity provider's user export. This page covers what to pull, where spend leaks, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a professional services firm already holds",
        body: [
          "Pull 12 months of software invoices, contracts and renewal notices as PDF, and card spend as CSV or XLSX. Add the subscription tracker and vendor master. From IT, get the identity provider export and admin console seat counts.",
          "People data turns licence counts into a test: an HR or contractor list with joiners, leavers, office and team, plus project codes for billable tools. In a group, confirm which entity is billed for each tool, because the same product can be bought twice.",
        ],
        bullets: [
          "Software invoices, contracts and renewal notices as PDF",
          "Company card and direct debit spend for 12 months",
          "Subscription tracker or software register",
          "Identity provider or SSO user export",
          "HR and contractor list with starters, leavers and office",
          "Vendor master and client or project code mapping",
        ],
      },
      {
        heading: "Where software spend leaks in professional services",
        body: [
          "Overlap is the first pattern: a project management tool and a work management platform, two time-tracking tools, two e-signature services, two research databases, or a CRM and a business development tool for the same pipeline.",
          "Orphaned seats are the second: leavers keep licences until renewal, contractors hold seats after an engagement ends, and a team keeps a plan sized for a busy quarter. Duplicate subscriptions after an acquisition, auto-renewals above the agreed rate and shadow IT on cards are the next. Legacy platforms kept alongside their replacement run for years because nobody owns the switch-off.",
        ],
      },
      {
        heading: "A manual software spend review a finance lead can run",
        body: [
          "Group 12 months of software spend by vendor, normalise names and list every tool with annual cost, entity, contract owner, renewal date and licensed seats. Compare licensed seats with active users from the identity provider export over the last 60 days.",
          "List tools by function rather than by vendor to expose overlap, and mark each with its owning team. Check the top 20 contracts against the invoice history for a price above the agreed rate, a tier above usage or an early uplift. List renewals in the next 90 days by annual value.",
          "Finish with leavers and shadow IT: licences whose active users have all left, and subscriptions on card spend never added to the register. Record each candidate with a decision owner; a tool with no owner never gets cancelled.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include software licence waste, software tool overlap, legacy system cost, duplicates and split invoices. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot tell whether a tool is required for a particular engagement, and it does not read client contracts. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee savings. Check seat counts in the admin console and verify findings before a renewal decision.",
          "For a quick estate check, the software overlap scanner at /tools/software-overlap-scanner runs in the browser, and /resources/recurring-software-spend-audit covers the recurring routine. Whether the estate warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa see how many seats we actually use?",
        a: "It compares the licensed quantity in your invoice or register files with the user export. It does not connect to a vendor's admin console, so export active-user data first.",
      },
      {
        q: "What if different offices buy their own software?",
        a: "Include their card exports and invoices in the same upload. The rules work across the files, so a multi-office review does not need a single purchasing system.",
      },
      {
        q: "Can it spot a legacy system running alongside its replacement?",
        a: "Yes, the rules include legacy system cost and tool overlap. A finding identifies the evidence; deciding when to switch off the platform is an operational decision for IT.",
      },
      {
        q: "Do we need to connect our identity provider or ERP?",
        a: "No. Effluxa is file-first: PDF, CSV, XLSX or XLS. There is no integration, bank connection or onboarding project, so the first review runs from exports.",
      },
    ],
  },
  {
    slug: "duplicate-invoice-check-for-facilities-management",
    type: "use-case",
    title: "Duplicate Invoice Check for Facilities Management | Effluxa",
    description:
      "Facilities managers pay subcontractors per site and per job, where the same work can be invoiced twice. Pull the AP ledger, work orders and vendor master, then check.",
    h1: "Duplicate invoice check for facilities management",
    intro: [
      "A duplicate invoice check for facilities management reviews subcontractor, supplier and materials invoices against signed work orders and payment history to find the same job or cost billed twice. Facilities management runs on reactive maintenance, planned preventative maintenance (PPM), cleaning and security, and a call-out can be billed by a subcontractor, a supplier and a regional office without any seeing the others' invoices.",
      "The check does not need access to the CAFM system. It needs the AP ledger, the payment run, the invoice detail and the work-order export. This page covers the files, the duplicate patterns, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a facilities management finance team already holds",
        body: [
          "Start with 12 months of the AP ledger as CSV or XLSX, the payment run or BACS listing, and the vendor master with bank details and the contract each supplier serves. Add subcontractor invoices as PDF, supplier statements and the work-order export from the CAFM system.",
          "The work-order export turns a list of invoices into a duplicate check. A job number, site, date and approval flag let a reviewer see whether the same attendance was billed twice. A DATEV or FEC export can be uploaded directly.",
        ],
        bullets: [
          "AP ledger for 12 months as CSV or XLSX",
          "Payment run or BACS listing",
          "Subcontractor and supplier invoices as PDF",
          "Work-order or job export with job numbers and sites",
          "Vendor master with bank details and contract references",
          "Supplier statements and credit notes",
        ],
      },
      {
        heading: "Where duplicate invoices appear in facilities management",
        body: [
          "The first pattern is a reactive call-out billed twice: once by the subcontractor who attended and again by the main contractor or a regional office passing the cost through. The references differ, but the job number, site and attendance date match.",
          "Planned maintenance is the second: a PPM visit is invoiced on the monthly schedule and again as a reactive visit. Third is the duplicate across contracts: the same invoice paid under two contracts or site codes. Split invoices under an approval threshold, repeat materials charges and unapplied credit notes complete the list.",
        ],
      },
      {
        heading: "A manual duplicate invoice check a finance lead can run",
        body: [
          "Export 12 months of payments by supplier, amount and job reference. Normalise supplier names and match on invoice reference first, then amount and date within 30 days, then job number. Keep the site and contract in the row, because a duplicate across sites matters most.",
          "Take the top 20 subcontractors by spend and trace a sample of invoices to work orders. Flag any job with two invoices from different suppliers, any PPM visit billed in the same month as a reactive charge, and any materials charge on a subcontractor invoice.",
          "Finish with the controls: payments just under approval limits, repeated amounts and bank-detail changes in the last 60 days. Record each exception with invoice number, site, job reference and evidence so operations can confirm attendance.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include duplicate payments, split invoices, bank-detail changes before payment and vendor price increases. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot confirm that an engineer attended or a job was completed, and it does not reconcile the client billing side of a facilities contract. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee savings.",
          "For a single ledger, the duplicate invoice finder at /tools/duplicate-invoice-finder runs in the browser. Firms reviewing client files can run the method under their own brand through /partners/white-label. Whether the payables file is worth a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Do we need the CAFM export?",
        a: "It makes the check far stronger. Without job numbers, the rules can still find duplicate invoice references and amounts, but confirming the same attendance needs the work order.",
      },
      {
        q: "Can Effluxa match invoices across sites and contracts?",
        a: "Yes, when the ledger carries site or contract codes. Findings show the source rows so a reviewer can confirm whether the same job was billed twice.",
      },
      {
        q: "What if a subcontractor invoices under a different trading name?",
        a: "Upload the vendor master and supplier statements. Where a group trades through several entities, the finding shows the evidence so a reviewer can decide.",
      },
      {
        q: "Does this replace our scheduling or CAFM controls?",
        a: "No. Effluxa screens payment records for leakage signals. Scheduling, job completion, permits and health and safety compliance remain with operations, and Effluxa is not an audit opinion.",
      },
    ],
  },
  {
    slug: "duplicate-payment-audit-for-care-homes",
    type: "use-case",
    title: "Duplicate Payment Audit for Care Homes | Effluxa",
    description:
      "Care homes pay agency staff, suppliers and utilities from residents' funds and fee accounts. Pull AP ledger CSVs, payment runs and invoices to catch duplicate payments.",
    h1: "Duplicate payment audit for care homes",
    intro: [
      "A duplicate payment audit for care homes is a review of the accounts payable files a care provider already holds, matched across the home's own accounts, residents' funds and supplier invoices to find costs paid more than once. Care homes run several ledgers at once: operating costs, residents' personal funds, agency staffing and property maintenance, so one invoice can be paid from two of them without either payment being noticed.",
      "The review works from exports, not from the care management system. This page covers the files a care home finance team already holds, the duplicate patterns specific to the sector, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a care home finance team already holds",
        body: [
          "Start with 12 months of the AP ledger as CSV or XLSX, the payment run or BACS listing and the vendor master with bank details and payment terms. Add agency staff invoices and timesheets, utility invoices, food and consumables invoices, and the residents' funds or personal allowance ledger.",
          "The residents' funds ledger is the part most homes skip, and it is where cross-account duplicates hide: a chiropody, hairdressing or transport invoice paid from the operating account and again from a resident's funds.",
        ],
        bullets: [
          "AP ledger for 12 months as CSV or XLSX",
          "Payment run or BACS listing",
          "Vendor master with bank details and payment terms",
          "Agency staff invoices and timesheets",
          "Utility, food and consumables invoices as PDF",
          "Residents' funds or personal allowance ledger",
          "Credit notes and supplier statements",
        ],
      },
      {
        heading: "Where duplicate payments appear in care homes",
        body: [
          "Agency staffing is the first pattern: the same week's hours paid through the agency invoice and again through a manual payment when the invoice was thought missing. The bank listing shows whether the money left twice.",
          "The second is a supplier invoice paid from two accounts: the operating account and a residents' funds account, or the home's account and the group head office for multi-site operators. Monthly utility and consumables invoices mean a missed posting one month gets paid again in the next run.",
          "Split invoices below an approval threshold, duplicate vendor records after a supplier changes name, and bank-detail changes shortly before a large agency payment round out the list.",
        ],
      },
      {
        heading: "A manual duplicate payment audit a finance lead can run",
        body: [
          "Export 12 months of payments and normalise supplier names. Match on invoice reference, then amount within 30 days, then supplier name and period. Keep the source account in the row, because a cross-account duplicate costs most.",
          "Take the top 20 suppliers by spend and reconcile the payment run to the ledger. For agency staffing, compare invoice lines with the timesheet export and flag any week paid twice. Confirm every credit note has been applied.",
          "Finish with residents' funds: list every supplier payment in both the operating and funds ledgers, and ask for the recharge or refund. Record each exception with the invoice number, account, amount and evidence.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include duplicate payments, split invoices, bank-detail changes before payment and vendor price increases. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot decide whether a residents' funds payment was properly authorised, because that depends on the fund policy and the resident's consent. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee recovered money. Every finding needs human verification.",
          "For a single ledger export, the duplicate invoice finder at /tools/duplicate-invoice-finder runs in the browser, and /sample-audit shows the report format on synthetic figures. Whether the payables file warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Does Effluxa need access to our care management system?",
        a: "No. Export the ledger, payment run and vendor master as PDF, CSV, XLSX or XLS and upload them. There is no integration, bank connection or onboarding project, and the free check at /instant runs without an account.",
      },
      {
        q: "Can it match payments across residents' funds and the home's operating account?",
        a: "Yes, when both ledgers are uploaded. The finding shows the source rows for each payment, so a reviewer can confirm whether the second payment was a recharge or a duplicate.",
      },
      {
        q: "What about agency staff invoices?",
        a: "Upload the agency invoices with the timesheet export. The duplicate rule compares them with the payment run, which is where a week paid through both shows up.",
      },
      {
        q: "How far back should the review go?",
        a: "Twelve months covers a full year of fees, agency usage and utility renewals. Two years is better where the home changed suppliers or operators, because repeats cluster at the same point each year.",
      },
    ],
  },
  {
    slug: "vendor-price-creep-audit-for-restaurants",
    type: "use-case",
    title: "Vendor Price Creep Audit for Restaurants | Effluxa",
    description:
      "Restaurant suppliers drift above agreed prices via pack sizes, delivery charges or substitutions. Pull invoice CSVs, purchase orders and price lists to audit the drift.",
    h1: "Vendor price creep audit for restaurants",
    intro: [
      "A vendor price creep audit for restaurants compares the prices suppliers agreed to charge with what invoices and payment runs show, line by line across food, drink, disposables and services. Restaurants buy on tight margins, order frequently and change menus, so a price increase can hide in a pack-size change, a delivery surcharge or a substituted product.",
      "The evidence sits in files the restaurant already holds: supplier price lists, purchase orders, delivery notes and invoice history. This page covers those files, the price patterns, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a restaurant finance team already holds",
        body: [
          "Pull 12 months of the purchase ledger as CSV or XLSX, supplier price lists or agreed contracts as PDF, purchase orders and delivery notes. Add invoices for the top 50 suppliers by spend, the vendor master and any group or head office agreements for multi-site operators.",
          "Keep recipe and costing sheets out of the first pass. The audit runs on what was contracted against what was charged; menu costing is a separate question.",
        ],
        bullets: [
          "Purchase ledger for 12 months as CSV or XLSX",
          "Supplier price lists and contracts as PDF",
          "Purchase orders and delivery notes",
          "Invoices for the top 50 suppliers by spend",
          "Vendor master with payment terms and bank details",
          "Group or head office agreements for multi-site operators",
        ],
      },
      {
        heading: "Where price creep appears in restaurant purchasing",
        body: [
          "The plainest pattern is an invoice price above the agreed list, applied with no contract amendment. The second is a pack-size change: a case moves from 24 to 20, or a kilo pack becomes 900 grams, while the price holds, so the cost per portion rises without a visible price change.",
          "Delivery and fuel surcharges are the third pattern, added quietly after a quote and never challenged. Substitutions are the fourth: the agreed product is out of stock and the substitute is billed higher, or a premium line arrives against a standard order.",
          "Off-list buying by kitchen or bar staff, unit-of-measure changes such as a price per kilogram charged per pack, and promo prices that stay on the invoice after the promotion ends round out the list.",
        ],
      },
      {
        heading: "A manual price creep review a finance lead can run",
        body: [
          "Choose the top 50 purchased items by annual spend and build one row per invoice: delivery date, supplier, item, quantity, unit, unit price and any surcharge line. Compare each change against the supplier price list and the agreed uplift.",
          "Recalculate the price per unit where pack sizes differ, because the case price hides the movement. Check surcharge lines against the quote; a delivery charge on every invoice is a price increase by another name. Flag substitutions with no amendment and promo prices that outlived the promotion.",
          "Record each exception with the invoice reference, the item and the price list or quote. Without a written reference, the supplier conversation becomes an opinion.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include vendor price increases, related-party price changes, duplicate payments, split invoices and margin compression. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot judge agreements it cannot see. If the price list or the uplift clause is missing, a finding can only show the price changed and by how much. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee savings. Findings are review signals that need human verification against the price list and invoice.",
          "For two price exports, the vendor price creep checker at /tools/vendor-price-creep-checker runs in the browser, and /methodology explains each rule. Whether the supplier file warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Do we need a written price list?",
        a: "It makes the review conclusive. Without one, a finding can show that a price changed and by how much, but not whether the change was agreed. Save emailed price confirmations as PDF and upload them.",
      },
      {
        q: "Can Effluxa handle pack-size changes?",
        a: "Yes, where the invoice carries quantity and unit of measure. The review compares prices per unit, so a case moving from 24 to 20 pieces at the same price shows up as a rate increase.",
      },
      {
        q: "What about suppliers we only use occasionally?",
        a: "Include them in the ledger export. The rules run across the whole file, so a one-off supplier invoicing above the quoted rate is flagged like a weekly supplier.",
      },
      {
        q: "Does this replace our menu costing or stocktake?",
        a: "No. Effluxa screens payable and price signals. Recipe costing, waste, portion control and stocktakes stay with kitchen and finance, and Effluxa does not produce accounts or an audit opinion.",
      },
    ],
  },
  {
    slug: "software-spend-audit-for-fitness-studios",
    type: "use-case",
    title: "Software Spend Audit for Fitness Studios | Effluxa",
    description:
      "Fitness studios pay for booking, payment, marketing and member apps that overlap or sit unused. Pull invoice CSVs, card spend and user lists, then reconcile the stack.",
    h1: "Software spend audit for fitness studios",
    intro: [
      "A software spend audit for fitness studios reviews what the studio pays for booking, payments, member management, marketing and back-office tools against who uses each product and what the contract requires. A studio's stack builds quickly: a booking platform, a payment processor, a member app, an email and SMS tool, a website builder, accounting software and the add-on modules each vendor sells, often bought by different people over time.",
      "The files sit in finance and the admin consoles: invoices, card statements, the subscription register and the user or seat exports. This page covers what to pull, where spend leaks, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a fitness studio already holds",
        body: [
          "Pull 12 months of software invoices, contracts and renewal notices as PDF, and company card or direct debit spend as CSV or XLSX. Add the subscription tracker, the vendor master and, from the booking or membership platform, an export of staff logins and active members by plan.",
          "The user export is the part studios skip. Licence counts and per-member fees mean nothing without active staff and member numbers beside them, and a trainer who left last quarter may still hold a seat.",
        ],
        bullets: [
          "Software invoices, contracts and renewal notices as PDF",
          "Company card and direct debit spend for 12 months",
          "Subscription tracker or software register",
          "Staff login or seat export from the booking platform",
          "Active member counts by plan",
          "Vendor master and renewal dates",
        ],
      },
      {
        heading: "Where software spend leaks in fitness studios",
        body: [
          "Overlap is the first pattern: two booking tools kept running after a migration, two payment processors, or an email, SMS and push tool bought for the same campaign list. Add-on modules are the studio-specific version: a marketing or waitlist module billed every month but never switched on.",
          "Orphaned seats are the second: trainers and reception staff leave, and their seats renew at the next annual cycle. Tier drift is the third, where a plan was bought for a busy season and never renegotiated when member numbers settled lower.",
          "Auto-renewals above the agreed rate, duplicate subscriptions after a studio was acquired, and software on the owner's personal card that never reaches the register complete the list.",
        ],
      },
      {
        heading: "A manual software spend review a studio owner can run",
        body: [
          "Group 12 months of software invoices and card spend by vendor, normalise names and list every tool with annual cost, owner, renewal date and licensed seats. Compare licensed seats and per-member fees with active staff logins and member counts from the platform export.",
          "List tools by function rather than by vendor: booking, payments, member app, marketing, scheduling, accounting. Overlap appears when the list is organised by job. Check the top 20 contracts against the invoice history for a price above the agreed rate or a tier above usage.",
          "Finish with renewals due in the next 90 days sorted by annual value, and licences whose only users have left. Those are decisions to make before the invoice arrives.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include software licence waste, software tool overlap, legacy system cost, duplicate payments and split invoices. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot tell whether a tool improves the member experience or whether a module is needed for a specific class format. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee savings. Check seat counts in the vendor's admin console before cancelling a contract.",
          "For a quick estate check, the software overlap scanner at /tools/software-overlap-scanner runs in the browser. Whether the stack warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa tell which licences are unused?",
        a: "It compares the licensed quantity and spend in your files with the staff login or seat export. A finding shows the seats and evidence; confirm in the admin console before cancelling.",
      },
      {
        q: "What if software is bought on the owner's personal card?",
        a: "Include that card export in the upload. Any export with vendor, date and amount works, but the register is only complete when owner and manager card spend is in it.",
      },
      {
        q: "Can it check per-member fees from our booking platform?",
        a: "It compares the fees and member counts you upload with the invoice charges. The finding shows the rows behind the difference; the platform's billing terms decide what is recoverable.",
      },
      {
        q: "How often should a studio review software spend?",
        a: "Annually before the main renewal cycle, and after any expansion, class programme change or staff turnover. A quarterly check of seats catches drift sooner.",
      },
    ],
  },
  {
    slug: "accounts-payable-audit-for-independent-schools",
    type: "use-case",
    title: "Accounts Payable Audit for Independent Schools | Effluxa",
    description:
      "Independent schools pay staff, trips, suppliers and bursaries across budgets and terms. Pull the AP ledger as CSV, payment runs and invoices, then audit the exceptions.",
    h1: "Accounts payable audit for independent schools",
    intro: [
      "An accounts payable audit for independent schools reviews the payment files the bursar's office already holds, matched against invoices, purchase orders and budget codes to find costs paid twice, paid without authorisation or booked to the wrong budget. An independent school runs several spending streams in parallel: teaching resources, estates, catering, trips, lettings and bursaries, each with its own budget holder.",
      "The audit works from exports, not from the school management system. This page covers the files a school finance office holds, the patterns specific to schools, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files an independent school finance office already holds",
        body: [
          "Start with 12 months of the AP ledger as CSV or XLSX, the payment run or BACS listing and the vendor master with bank details and payment terms. Add supplier invoices as PDF, purchase orders, and the budget or cost centre mapping used by budget holders.",
          "Trips and lettings records matter beyond the main ledger: a trip deposit, a balance payment and a supplier invoice for the same trip can all sit in different spreadsheets. A DATEV or FEC export can be uploaded directly.",
        ],
        bullets: [
          "AP ledger for 12 months as CSV or XLSX",
          "Payment run or BACS listing",
          "Vendor master with bank details and payment terms",
          "Supplier invoices and purchase orders as PDF",
          "Budget or cost centre mapping",
          "Trip and lettings income and expenditure records",
          "Petty cash and school card statements",
        ],
      },
      {
        heading: "Where payables leak in independent schools",
        body: [
          "Duplicate supplier payments are the first pattern: the same invoice paid in consecutive terms because the first was never cleared, or paid from the main account and again from a trip or lettings account. Agency and supply teacher invoices are a second, where the same placement can be billed by the agency and paid through a manual payment.",
          "Trips are school-specific: a deposit and balance both paid, a supplier invoice paid alongside a staff member's card payment for the same booking, and refunds to parents issued before the supplier credit arrived.",
          "Split invoices below a budget holder's approval limit, utilities booked across two sites, and bank-detail changes before a large payment complete the list.",
        ],
      },
      {
        heading: "A manual accounts payable audit a bursar can run",
        body: [
          "Export 12 months of payments and reconcile the payment run to the AP ledger. Match on invoice reference, then amount with a date within 30 days, keeping the budget code in the row. A duplicate booked to two cost centres hides more easily than one booked to the same code.",
          "Take the top 20 suppliers by spend and trace a sample of invoices to purchase orders and budget holder sign-off. For trips, reconcile each trip's income and expenditure lines and list every supplier payment without a matching parent refund.",
          "Finish with the controls: payments within 10 per cent below approval limits, credit notes never applied and bank-detail changes in the last 60 days. Record each exception with reference, budget code and evidence.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include duplicate payments, split invoices, bank-detail changes before payment, vendor price increases and travel and expense policy exceptions. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa does not prepare statutory accounts and does not cover safeguarding, charity or governor reporting requirements. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee recovered money. Every finding needs human verification against the school's authorisation rules.",
          "For the procedure behind the review, /resources/accounts-payable-audit-checklist sets out the file list, and /methodology explains each rule. Accountants reviewing several schools can run the method under their own brand through /partners/white-label. Whether the payables file warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Does this replace our statutory audit?",
        a: "No. Effluxa screens payment files for leakage signals before or alongside the statutory audit. It does not produce accounts, an audit opinion or charity or governor reports.",
      },
      {
        q: "Can it check trip and lettings accounts?",
        a: "Yes, when the trip and lettings records are uploaded with the ledger. The findings show the rows behind each mismatch, and the bursar decides the treatment.",
      },
      {
        q: "Do we need to connect our MIS or finance system?",
        a: "No. Effluxa is file-first: PDF, CSV, XLSX or XLS. Export what the finance system already holds and upload it; there is no integration or onboarding project.",
      },
      {
        q: "What about petty cash and staff card spend?",
        a: "Include the statements and reconciliation in the upload. The rules cover expense policy exceptions and duplicate payments, which is where card and cash claims usually sit.",
      },
    ],
  },
  {
    slug: "duplicate-payment-review-for-medical-practices",
    type: "use-case",
    title: "Duplicate Payment Review for Medical Practices | Effluxa",
    description:
      "Medical practices pay suppliers, locums and services twice across lists and sites. Pull the AP ledger as CSV, payment runs and invoices, then review duplicate payments.",
    h1: "Duplicate payment review for medical practices",
    intro: [
      "A duplicate payment review for medical practices checks supplier, locum and service invoices against payment history to find the same cost paid more than once. A practice pays through several channels at once: the practice bank account, a partner's account, a primary care network or federation budget and a premises account, so one invoice can be paid from two of them without either payment being noticed.",
      "The review works from files the practice manager already holds. This page covers the files, the duplicate patterns specific to practices, a manual procedure and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a medical practice already holds",
        body: [
          "Start with 12 months of the AP ledger as CSV or XLSX, the payment run or BACS listing and the vendor master with bank details. Add supplier invoices for consumables, equipment and services as PDF, locum and agency invoices with session data, and the network or federation cost-share statements.",
          "Premises and service contracts matter too: waste, laundry, telephony and cleaning bills repeat monthly, and a missed posting one month gets paid again in the next run. A DATEV or FEC export can be uploaded directly.",
        ],
        bullets: [
          "AP ledger for 12 months as CSV or XLSX",
          "Payment run or BACS listing",
          "Vendor master with bank details",
          "Consumables, equipment and service invoices as PDF",
          "Locum and agency invoices with session data",
          "Network or federation cost-share statements",
          "Premises and service contracts",
        ],
      },
      {
        heading: "Where duplicate payments appear in medical practices",
        body: [
          "Locum staffing is the first pattern: the same session paid through the agency invoice and again through a manual payment when the invoice was thought missing. The second is a supplier invoice paid in consecutive runs because the first was never cleared.",
          "Cost-share duplication is practice-specific: a service or staff cost paid by the practice and claimed again through the network or federation share, or the same invoice paid from the practice account and the premises account.",
          "Split invoices below an approval threshold, duplicate vendor records after a supplier changes name, and bank-detail changes shortly before a large payment complete the list.",
        ],
      },
      {
        heading: "A manual duplicate payment review a practice manager can run",
        body: [
          "Export 12 months of payments and normalise supplier names, stripping Ltd, LLP and punctuation. Match on three keys in order: invoice reference, amount with a date within 30 days, and supplier name with the same period. Keep the paying account in the row, because a cross-account duplicate costs most.",
          "Take the top 20 suppliers by spend and reconcile the payment run to the ledger. For locums, compare invoice lines with the session record and flag any session paid twice. Confirm every credit note has been applied.",
          "Finish with the cost-share statements: list every cost paid by the practice that also appears on a network or federation claim, and ask for the reconciliation. Record each exception with the invoice number, account and evidence.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include duplicate payments, split invoices, bank-detail changes before payment and vendor price increases. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot decide whether a network or federation cost share was correctly allocated, because that depends on the share agreement. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee recovered money. Every finding needs human verification.",
          "For a single ledger export, the duplicate invoice finder at /tools/duplicate-invoice-finder runs in the browser, and /sample-audit shows the report format on synthetic figures. Effluxa is available in English, German and Dutch. Whether the payables file warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa match locum invoices to sessions?",
        a: "It compares the invoice lines and session data you upload and flags mismatches with evidence. It does not connect to the rota or clinical system, so the files need exporting first.",
      },
      {
        q: "What if a partner pays suppliers from a personal account?",
        a: "Include that export in the upload with the practice ledger. The duplicate rule then has both sources to compare, which is where the same invoice paid twice shows up.",
      },
      {
        q: "Can it check network or federation cost shares?",
        a: "It compares the practice payments with the share statements you upload and flags the same cost appearing twice. Whether the share was correctly calculated depends on the agreement.",
      },
      {
        q: "How often should a practice run the review?",
        a: "Quarterly on the most recent payment run catches duplicates while they are still recoverable. An annual review over 12 months finds repeats and split patterns a single run misses.",
      },
    ],
  },
  {
    slug: "vendor-price-audit-for-waste-management-companies",
    type: "use-case",
    title: "Vendor Price Audit for Waste Management Companies | Effluxa",
    description:
      "Waste firms pay hauliers, disposal sites and plant suppliers whose rates drift from contract. Pull invoice CSVs, rate cards and tonnage reports, then audit the prices.",
    h1: "Vendor price audit for waste management companies",
    intro: [
      "A vendor price audit for waste management companies compares contracted rates for haulage, disposal, tipping, plant and fuel against what invoices and payment runs show. A waste business pays a long chain of suppliers: hauliers, transfer stations, landfill and recycling sites, plant hire firms and repair workshops, and each link prices per load, per tonne, per hour or per site, so a small rate change compounds across hundreds of invoices.",
      "The evidence sits in files the finance team already holds: rate cards, invoices, weighbridge tickets and payment history. This page covers the files, the price patterns, a manual review and where Effluxa fits.",
    ],
    sections: [
      {
        heading: "The files a waste management finance team already holds",
        body: [
          "Start with 12 months of the AP ledger as CSV or XLSX, the payment run or BACS listing and the vendor master. Add haulier, tipping and disposal invoices as PDF, contract rate cards or price schedules, and weighbridge tickets or tonnage reports.",
          "Plant and fuel complete the set: plant hire invoices, workshop and parts invoices, and fuel card statements. A DATEV or FEC export can be uploaded directly.",
        ],
        bullets: [
          "AP ledger for 12 months as CSV or XLSX",
          "Payment run or BACS listing",
          "Haulier, tipping and disposal invoices as PDF",
          "Contract rate cards and price schedules",
          "Weighbridge tickets or tonnage reports",
          "Plant hire, workshop and parts invoices",
          "Fuel card statements",
        ],
      },
      {
        heading: "Where prices drift in waste management payables",
        body: [
          "The plainest pattern is a rate above the agreed card, applied quietly from a set invoice date. The second is a shift between pricing bases: a job quoted per load is invoiced per tonne, or a rate per tonne creeps up while the weighbridge ticket stays the same.",
          "Fuel surcharges are the third pattern, where the surcharge formula is applied to a higher base or continues after the index that triggered it has fallen. Waste classification is the fourth: mixed or construction waste re-billed in a higher disposal band without a reclassification record.",
          "Plant hire days billed above the hire record, workshop parts marked up beyond the agreed margin and duplicate tipping charges at two sites for one load complete the list.",
        ],
      },
      {
        heading: "A manual vendor price review a finance lead can run",
        body: [
          "Choose the top 30 suppliers by annual spend and build one row per invoice: date, supplier, site, job reference, quantity, unit, rate and any surcharge. Compare each row against the rate card and the agreed uplift.",
          "Reconcile a sample of invoices to weighbridge tickets and confirm the tonnes and the waste classification match. Recompute the fuel surcharge from the formula and the index, and compare plant hire days with the hire record.",
          "Record each exception with the invoice reference, the rate card clause and the ticket number. Without those references, the supplier conversation becomes an opinion.",
        ],
      },
      {
        heading: "Where Effluxa fits, and where it does not",
        body: [
          "Effluxa runs 32 deterministic rules on uploaded PDF, CSV, XLSX and XLS files, with no integration and no bank connection. The rules include vendor price increases, related-party price changes, duplicate payments, split invoices and bank-detail changes before payment. Findings are ranked with the top 3 actions first, each with source page or row, amount, confidence, calculation basis and a recommended action.",
          "Effluxa cannot weigh loads and does not confirm tonnage or waste classification. It cannot judge whether a surcharge formula was applied correctly without the rate card in the files. It is a screening review, not an audit opinion or legal, tax or accounting advice; it does not confirm fraud and does not guarantee savings. Findings are review signals that need human verification against the ticket and the rate card.",
          "For two price exports, the vendor price creep checker at /tools/vendor-price-creep-checker runs in the browser, and /methodology explains each rule. Whether the payables file warrants a full review starts with the free check at /instant. The Full AI Audit is €149 one-off, Pro is €99 per month and Agency is €399 per month, priced per firm.",
        ],
      },
    ],
    faq: [
      {
        q: "Can Effluxa check tonnage against weighbridge tickets?",
        a: "It compares the tickets and tonnage reports you upload with the invoice lines and flags differences with evidence. It does not weigh loads, so the ticket data has to come from your files.",
      },
      {
        q: "Can it handle per-tonne and per-load pricing?",
        a: "Yes. The review works from the files as exported, keeping the unit, rate and quantity in each row, so a change between pricing bases shows up as a rate change.",
      },
      {
        q: "Do we need the rate cards?",
        a: "It makes the review conclusive. Without them, a finding can show the rate changed and by how much, but not whether the change was agreed. Upload rate cards as PDF with the ledger.",
      },
      {
        q: "Does this replace our environmental or compliance checks?",
        a: "No. Effluxa screens payable and price signals. Permits, duty of care, waste transfer notes and environmental compliance stay with your compliance team, and Effluxa is not legal or regulatory advice.",
      },
    ],
  },
];
