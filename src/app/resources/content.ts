export type ResourceContent = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  whyItMatters: string;
  signals: string[];
  workflow: string[];
  questions: string[];
  caveat: string;
};

export const RESOURCE_CONTENT: Record<string, ResourceContent> = {
  "duplicate-invoice-audit": {
    slug: "duplicate-invoice-audit",
    eyebrow: "Financial control guide",
    title: "How to run a duplicate-invoice audit from the files you already have",
    description:
      "A practical, evidence-first checklist for reviewing possible duplicate invoices in PDF, CSV and Excel exports.",
    intro:
      "Duplicate invoices are easy to suspect and easy to misclassify. A reliable review starts with the source rows, then checks vendor, invoice number, date, amount, currency and payment status before anyone calls a payment a loss.",
    whyItMatters:
      "A duplicate-invoice review is valuable because it turns a vague concern into a small, reviewable queue. The purpose is not to label every matching row as fraud; it is to surface the combinations that deserve a human check before payment or reconciliation is closed.",
    signals: [
      "The same vendor and invoice number appear more than once.",
      "Two rows share a vendor, amount and nearby invoice date but use different references.",
      "Credit notes, reversals or payments are missing from an otherwise matching pair.",
      "The same invoice appears in more than one file, period or payment run.",
      "Currency, tax, rounding or split-payment differences explain part of the apparent match.",
    ],
    workflow: [
      "Start with a payment or accounts-payable export that contains vendor, reference, date and amount fields.",
      "Group possible matches conservatively instead of deleting or netting rows automatically.",
      "Open the source evidence for each candidate and check payment status, credit notes and approval context.",
      "Assign a control owner and record whether the candidate is supported, not supported or unclear.",
      "Repeat the review on the next period to see whether the same control weakness is recurring.",
    ],
    questions: [
      "Do the matching rows refer to the same legal entity and currency?",
      "Was one row a credit note, reversal, split payment or correction?",
      "Is there a payment reference or approval trail for each row?",
      "Can the vendor confirm which invoice is valid?",
    ],
    caveat:
      "A matching row is a review signal, not proof of a duplicate payment. Confirm the underlying documents and payment records before changing a ledger or claiming recovered cash.",
  },
  "vendor-price-creep-audit": {
    slug: "vendor-price-creep-audit",
    eyebrow: "Spend control guide",
    title: "How to find vendor price creep across two reporting periods",
    description:
      "A practical way to compare vendor prices, quantities and recurring charges without starting with a procurement integration.",
    intro:
      "Price creep is usually gradual: the same supplier, product or service becomes more expensive across renewals, purchase orders or recurring invoices. Comparing two periods makes the discussion specific, but the comparison still needs contract, quantity and scope context.",
    whyItMatters:
      "A useful price-creep review separates a real unit-price change from a change in volume, tax, currency, service scope or timing. That distinction gives a finance lead a defensible question to take to the vendor instead of an unsupported savings claim.",
    signals: [
      "The same vendor and item have a higher unit price in the newer period.",
      "A recurring charge increased while the quantity or service scope stayed similar.",
      "A renewal or indexation clause is not visible in the supporting data.",
      "Several categories from the same vendor rise together, suggesting a contract-level change.",
      "The total amount rose because of volume rather than price, which should not be labelled price creep.",
    ],
    workflow: [
      "Collect at least two comparable periods with vendor, item, quantity, unit price and currency where possible.",
      "Normalise units, tax treatment and currency before comparing prices.",
      "Separate unit-price movement from volume and mix movement.",
      "Check the contract, renewal notice, purchase order and approval context.",
      "Assign the supplier conversation or internal review as a control action and verify the outcome later.",
    ],
    questions: [
      "Did the unit price change, or did only the quantity change?",
      "Was the service or product scope different between periods?",
      "Is there an agreed indexation or renewal clause?",
      "Would a volume commitment, consolidation or renegotiation change the decision?",
    ],
    caveat:
      "A higher amount is not automatically supplier overcharging. Validate scope, currency, tax and contract terms before presenting a vendor as the cause of a loss.",
  },
  "recurring-software-spend-audit": {
    slug: "recurring-software-spend-audit",
    eyebrow: "Subscription control guide",
    title: "How to audit recurring software spend before it becomes permanent overhead",
    description:
      "A file-first checklist for finding overlapping, ownerless or unused software subscriptions in expense and card exports.",
    intro:
      "Software spend often grows one renewal at a time. An audit should identify recurring merchants, overlapping tools and unclear ownership, then ask the people using the tools to confirm business need before any cancellation decision.",
    whyItMatters:
      "The most useful output is not a list of subscriptions. It is a decision queue: which charge is recurring, who owns it, what business purpose it serves, when it renews and what evidence would support keeping, changing or cancelling it.",
    signals: [
      "The same merchant or tool appears on multiple cards or cost centres.",
      "Several tools appear to serve the same workflow or team need.",
      "A recurring charge has no clear owner, cost centre or renewal context.",
      "The plan tier or seat count changed without a matching usage or headcount explanation.",
      "A subscription continues after a team, project or vendor relationship changed.",
    ],
    workflow: [
      "Start with a card, expense or accounts-payable export covering enough periods to reveal recurring charges.",
      "Group merchants and normalise naming so renewals are not hidden by invoice variations.",
      "Ask the owner to confirm purpose, seats, renewal date and alternatives.",
      "Record the decision and owner as a control action instead of assuming an unused charge.",
      "Compare the next period to verify whether the recurring pattern changed.",
    ],
    questions: [
      "Who owns this subscription and can confirm its business purpose?",
      "How many seats or licences are actually needed?",
      "Is there another tool covering the same workflow?",
      "What is the renewal date and cancellation notice period?",
    ],
    caveat:
      "A recurring charge is not waste simply because it repeats. Confirm usage, contractual obligations and business continuity before cancelling or reducing a subscription.",
  },
  "cash-flow-working-capital-audit": {
    slug: "cash-flow-working-capital-audit",
    eyebrow: "Cash-flow control guide",
    title: "How to review cash-flow pressure and working-capital leakage from a finance export",
    description:
      "An evidence-first checklist for reviewing receivables, payables, inventory, payment terms and financing pressure without an integration project.",
    intro:
      "Cash-flow pressure is often visible before a business misses a payment, but the signal is spread across receivables aging, payables timing, inventory, customer credits and short-term financing. A useful review connects those records without turning a timing issue into a loss claim.",
    whyItMatters:
      "Working capital affects the room a business has to operate, invest and negotiate. The goal of a first-pass review is to identify the specific balances, terms or process gaps that deserve an owner and a decision, not to produce a false-precision cash forecast.",
    signals: [
      "Receivables are aging while payment terms or collection ownership are unclear.",
      "Customer credits, unapplied cash or disputed balances remain open across periods.",
      "Inventory is slow-moving, overstocked or exposed to write-off without a documented review.",
      "Supplier terms are shorter than customer collection cycles, creating avoidable timing pressure.",
      "Interest, fees or short-term financing costs rise without a clear operational explanation.",
    ],
    workflow: [
      "Start with a dated receivables, payables, inventory or cash export that identifies the period and currency.",
      "Separate confirmed balances from aging, timing and policy signals that need context.",
      "Compare customer terms, supplier terms, collection actions and inventory movement together where the file supports it.",
      "Assign one owner to each material review item and record the evidence needed to close it.",
      "Repeat the review in the next period and compare the open control queue, not only the headline cash balance.",
    ],
    questions: [
      "Which overdue balances have a named owner and a next collection action?",
      "Are customer credits or unapplied receipts hiding the true collection picture?",
      "Does inventory aging reflect a real demand issue, a data cut-off or a provisioning policy?",
      "What changed in payment terms, financing cost or cash conversion since the last period?",
    ],
    caveat:
      "Aged or open balances are not automatically bad debt or realised loss. Confirm cut-off, disputes, terms and accounting treatment with the responsible finance professional before acting.",
  },
  "accounting-firm-client-leakage-review": {
    slug: "accounting-firm-client-leakage-review",
    eyebrow: "Advisor workflow guide",
    title: "A repeatable financial-leakage review for accounting and fractional-CFO client portfolios",
    description:
      "A practical operating model for standardising first-pass leakage reviews across client files while keeping evidence, ownership and limitations visible.",
    intro:
      "An accounting or fractional-CFO firm does not need a new integration for every client to start a useful leakage conversation. It needs a safe intake, a consistent review scope, traceable evidence and a follow-up workflow that can be repeated in the next period.",
    whyItMatters:
      "A standardised first pass lets an advisor spend more time on judgement and client decisions instead of rebuilding the same spreadsheet review. The operating advantage comes from repeatability and trust: each finding should show what was observed, how strong the evidence is and who owns the next check.",
    signals: [
      "Different client files use inconsistent vendor, category, period or payment fields.",
      "A possible finding cannot be traced back to a source row, page, period or calculation basis.",
      "Client recommendations are delivered without an owner, due date or verification note.",
      "One-off audits are not compared with the next period, so recurring control weaknesses stay invisible.",
      "Estimated opportunities are presented as recovered savings before the client confirms an outcome.",
    ],
    workflow: [
      "Agree with the client on a redacted, supported file and one initial review question.",
      "Use the same intake fields across clients: period, currency, file type, scope and known limitations.",
      "Review evidence-backed findings and separate potential exposure from confirmed outcomes.",
      "Share a client-safe summary, assign the next control action and record the responsible owner.",
      "Return to the next reporting period and compare recurring, new and no-longer-detected control signals.",
    ],
    questions: [
      "Can the client approve a redacted file and identify the reporting period before upload?",
      "Which first review question is valuable enough to discuss with the decision-maker?",
      "What evidence and owner are required before a finding can be marked actioned?",
      "How will the firm distinguish a potential opportunity from verified recovered value?",
    ],
    caveat:
      "A repeatable screening workflow supports professional judgement; it does not replace bookkeeping, reconciliation, tax work, procurement approval or the advisor's responsibility to validate the source data.",
  },
  "what-is-a-financial-leakage-audit": {
    slug: "what-is-a-financial-leakage-audit",
    eyebrow: "Definition guide",
    title: "What is a financial leakage audit? Definition, method and limits",
    description:
      "A financial leakage audit is a file-based review of payments, vendors, expenses and balances for control gaps. What it covers, how it works and what it cannot prove.",
    intro:
      "A financial leakage audit is a structured review of a company's financial records — payables, payments, bank activity, expenses and management packs — for money leaving the business without a supporting purpose or control. It tests those records against known control patterns and returns each possible finding with its source row or page, amount, calculation basis, confidence and recommended action.",
    whyItMatters:
      "Leakage is a broad term, and that breadth causes trouble when nobody agrees what is being reviewed. A clear definition fixes the scope, evidence standard and limit of the conclusion before anyone opens a file: it separates a screening review from an audit opinion and makes the same questions repeatable next period.",
    signals: [
      "Payments repeat across runs or vendors without a matching credit note or adjustment.",
      "Vendor prices or bank details change without a dated agreement or callback record.",
      "Expenses, overtime or card spend fall outside policy or lack approval.",
      "Unapplied credits, aged balances or slow-moving stock sit with no owner.",
      "The review depends on one person's spreadsheet and is not run the same way each month.",
      "Findings arrive as certainties, with no source row, calculation basis or confidence.",
    ],
    workflow: [
      "Define the scope: entity, period, currency, file types and whether the output is a first-pass screen or a deeper review.",
      "Collect the files already exported: AP ledger, payment run, bank statement, vendor master, expense or payroll export and management pack. PDF, CSV, XLSX and XLS are supported, including DATEV and FEC.",
      "Keep the source location intact — page, row or sheet — and state gaps in the data before testing.",
      "Apply Effluxa's 32 deterministic rules, with AI extraction to read the documents; the rules decide the findings, not the language model. The rule set is at /methodology.",
      "Review each finding against the underlying document and mark it supported, not supported or unclear; then assign an owner and due date, keeping exposure separate from confirmed loss.",
      "A format sample is at /sample-audit; its figures are synthetic and labelled 'Illustrative sample only'.",
      "Repeat next period and compare the open control queue; one review proves the file, not the process.",
    ],
    questions: [
      "Which entity, period, currency and file types are in scope?",
      "Is this a screening review with evidence, or an audit opinion? Who may rely on it?",
      "Does every finding show its source, amount, calculation basis and confidence?",
      "Who verifies each finding, and where is the outcome recorded?",
      "What action follows, and when will the next review confirm change?",
    ],
    caveat:
      "This kind of financial leakage audit is a screening review with evidence, not an audit opinion, and not legal, tax or accounting advice. Findings are review signals that need human verification; no saving is guaranteed or recovered until the business confirms it.",
  },
  "how-to-detect-duplicate-invoices-in-csv-and-excel": {
    slug: "how-to-detect-duplicate-invoices-in-csv-and-excel",
    eyebrow: "Practical data guide",
    title: "How to detect duplicate invoices in CSV and Excel files",
    description:
      "How to detect duplicate invoices in CSV and Excel exports: the columns to compare, how to normalise vendor names and references, and what to verify before acting.",
    intro:
      "To detect duplicate invoices in CSV or Excel, compare rows on vendor, invoice reference, amount, currency and date, group likely matches, then check each group against payment status and credit notes. The arithmetic is simple; separating a real second payment from a credit note, a split invoice or a recurring charge is not.",
    whyItMatters:
      "A spreadsheet finds identical rows in seconds, but it also flags matches that mean nothing and misses duplicates that differ by a space, an accent or a rounded amount. A defined method keeps the output reviewable and leaves a trail others can follow; for the wider control questions, see /resources/duplicate-invoice-audit.",
    signals: [
      "The same vendor and invoice number appear twice at the same or a similar amount.",
      "Two rows share a vendor, a similar reference or description, an almost identical amount and a close date.",
      "Invoice numbers differ only by a prefix, suffix, slash, spacing or one character.",
      "The same invoice appears in two files, sheets or payment runs.",
      "A payment exists with no matching invoice, or an invoice is marked paid twice.",
      "Credit notes, reversals or split payments are not linked to the rows they relate to.",
    ],
    workflow: [
      "Export the AP ledger or payment list with vendor, invoice number, invoice date, amount, currency, description, payment status and payment date; keep the source row.",
      "Normalise first: trim spaces, standardise case and punctuation in vendor names, strip prefixes from invoice numbers, and keep currency separate from amount.",
      "Check exact duplicates on vendor, invoice reference, amount and currency. Flag the rows; do not delete them.",
      "Run a looser near-duplicate pass: same vendor, amount within a small tolerance, close dates and similar references. Set the tolerance, and resolve false positives such as a credit note, a split invoice or a recurring charge.",
      "Verify each candidate against the invoice, purchase order, receiving record and bank payment; record supported, not supported or unclear and who decided.",
      "Use /tools/duplicate-invoice-finder for a browser-based pass on a CSV ledger, or /instant for a free screen of the whole file under Effluxa's 32 rules; for the full AP control list, see /resources/accounts-payable-audit-checklist.",
    ],
    questions: [
      "Do the rows refer to the same legal entity and currency?",
      "Is one row a credit note, reversal, split payment or correction?",
      "Is there a payment reference and an approval for each row?",
      "Does the description support one purchase or two separate deliveries?",
      "Can the vendor or the budget owner confirm which invoice is valid?",
    ],
    caveat:
      "A matching row is a review signal, not proof of a duplicate payment. Confirm the underlying invoice, credit note and bank record before changing a ledger, challenging a vendor or claiming a recovery.",
  },
  "accounts-payable-audit-checklist": {
    slug: "accounts-payable-audit-checklist",
    eyebrow: "AP control checklist",
    title: "Accounts payable audit checklist: 32 controls to test before payment",
    description:
      "An accounts payable audit checklist of 32 controls to test before payment, grouped into six control areas, with the evidence and follow-up each control needs.",
    intro:
      "An accounts payable audit checklist is a fixed set of controls tested against the payables ledger, payment run and vendor master before payment. Effluxa applies 32 deterministic rules across the six areas below, and every finding shows its source row or page, amount, calculation basis, confidence and recommended action.",
    whyItMatters:
      "Most accounts payable leakage comes from controls never tested on the rows that matter. A fixed list stops the review depending on who runs it, gives each exception an owner and makes periods comparable.",
    signals: [
      "Duplicate and split payments (5 controls): exact duplicates; near-duplicates with close dates; split invoices below approval threshold; recurring round-value payments; weekend payments.",
      "Vendor and purchasing (7 controls): bank-detail change before payment; material vendor price increase; related-party price increase; operating costs above budget; software licence waste; overlapping software tools; legacy ERP cost.",
      "Receivables and cash (5 controls): receivable over credit limit or overdue; unapplied credit note; other unapplied credits; customer concentration with credit risk; AP balance over 90 days.",
      "Payroll and expenses (6 controls): overtime above policy or unapproved; warehouse or operations overtime trend; hotel above nightly cap; personal or leisure expense; duplicate expense claim; corporate-card item above review threshold.",
      "Inventory and assets (4 controls): slow-moving or negative stock; aged inventory provision gap; inventory write-off or provision cost review; director or related-party receivable.",
      "Financing and risk (5 controls): debt covenant exception or leverage above target; financing fees or penalties; late-payment, tax and FX leakage; unhedged FX commitment above policy; gross-margin and EBITDA variance.",
    ],
    workflow: [
      "Fix scope: entity, period, currency and files — AP ledger, payment run, vendor master, expense export, bank statement or management pack.",
      "Export in CSV, XLSX or XLS where possible; PDFs are read by page. DATEV and FEC are supported.",
      "Run all 32 controls on a clean extract, or use /instant for a free check with score, risk level and top three findings; Full AI Audit is €149 per file.",
      "Check high-value flags against source documents, assign owners and due dates, and record closing evidence; keep proven items apart from exposure.",
      "Repeat next period to see which failures recur. /sample-audit shows the format; its figures are synthetic ('Illustrative sample only').",
    ],
    questions: [
      "Which entity, period and currency does the checklist cover, and who approved the extract?",
      "For each duplicate or split flag, is there a credit note, second approval or separate delivery?",
      "Which controls cannot be tested from the files supplied, and what is missing?",
      "Who owns each exception, by when, and how is closure evidenced?",
    ],
    caveat:
      "These 32 controls are a screening checklist with evidence, not an audit opinion or legal, tax or accounting advice. A flag needs a human check and is not proof of loss; no saving is recovered until the business confirms it.",
  },
  "duplicate-payment-detection-software-buyers-guide": {
    slug: "duplicate-payment-detection-software-buyers-guide",
    eyebrow: "Buyer's guide",
    title: "Duplicate payment detection software: how to choose (buyer's guide)",
    description:
      "How to choose duplicate payment detection software: file types, exact and near-duplicate logic, evidence trails, pricing models and the limits to test before you buy.",
    intro:
      "Duplicate payment detection software finds invoices, expense claims or payments that may have been recorded or paid more than once and returns them for a person to check. Fit matters more than the feature list: can it read your files, does each finding show enough evidence to verify, and do you need a one-off review or a recurring control?",
    whyItMatters:
      "The wrong tool turns a simple question into an integration project, a per-seat licence or matches with no rows behind them. Testing a real file, checking the evidence standard and comparing the pricing model avoids paying for coverage you cannot use.",
    signals: [
      "You must connect an ERP or bank account before you can test a file.",
      "Detection stops at exact invoice-number matches, with no near-duplicate logic.",
      "Findings show a total but no source row or page, calculation basis or confidence.",
      "Pricing is per seat or per implementation, quoted only after a discovery call.",
      "Sales material presents findings as confirmed losses or guaranteed savings.",
    ],
    workflow: [
      "Define the job — one-off review, pre-payment check or monthly control — and the files and formats you can supply.",
      "Shortlist by data access and formats: file-only or ERP-connected, with PDF, CSV, XLSX, XLS, DATEV and FEC support.",
      "Test a real or redacted file. Effluxa's free check at /instant gives a score, risk level and top three findings without an account; /sample-audit shows the format with synthetic figures ('Illustrative sample only').",
      "Score the evidence — source row or page, amount, calculation basis, confidence, recommended action — and check scope: exact, near-duplicate, duplicate expense claims, cross-file matches. Ask what it does not test.",
      "Compare annual cost at your volume: €149 for a Full AI Audit on one file, €99/month (€990/year) for Pro, €399/month for Agency with client workspaces, team seats and white-label reviews, or partner credits: €395 for 5 reviews (€79 each), €750 for 10 (€75 each) and €1,750 for 25 (€70 each).",
      "Confirm limits and data terms in writing: a screening review, not an audit opinion; human verification; retention and deletion; and English, German and Dutch coverage. Questions go to support@effluxa.com.",
    ],
    questions: [
      "Can it detect near-duplicates and split invoices, or only exact invoice-number matches?",
      "Does every finding show its source row or page, amount, calculation basis and confidence?",
      "What does a year of use cost at your expected volume, and what happens when you stop?",
      "Which findings need human verification, and will the vendor state that in writing?",
    ],
    caveat:
      "Duplicate payment detection software returns review signals, not proof of fraud or a confirmed overpayment; a person must verify each candidate against the invoice, credit note and payment record. No tool guarantees savings or recovers money, and a report is not an audit opinion or legal, tax or accounting advice.",
  },
  "white-label-client-review-for-accounting-firms": {
    slug: "white-label-client-review-for-accounting-firms",
    eyebrow: "Partner practice guide",
    title: "White-label client file reviews for accounting firms: process and pricing",
    description:
      "How accounting firms run white-label client file reviews: scope, process, report branding, partner credit pricing and how to bill each review at €199–399.",
    intro:
      "A white-label client file review lets an accounting firm run Effluxa's financial-leakage review on a client's file and deliver the report under its own name. The firm uploads the file, checks the evidence and bills the client; Effluxa returns a ranked, evidence-linked report, usually within the hour.",
    whyItMatters:
      "A file review gives a firm a new billable service from data clients already have, with no integration and nothing new to learn. It is often called a white-label audit report for accounting firms; in Effluxa's terms it is a screening review with evidence, not an audit opinion, and the firm sets the fee while the credit cost stays fixed.",
    signals: [
      "A client has an AP ledger, payment run, bank export or management pack but no one testing it.",
      "The firm reviews management accounts and wants to add a control review.",
      "A client asks whether a duplicate invoice or unusual vendor payment was missed.",
      "The firm wants a standard first-pass service under its own name without building a tool.",
      "The client can approve a redacted file with a clear period and currency.",
    ],
    workflow: [
      "Agree scope and consent: entity, period, currency, files and one or two questions; confirm approval and redact what is not needed.",
      "Create the partner workspace and upload one client file — PDF, CSV, XLSX or XLS, including DATEV and FEC; the client needs no account.",
      "Effluxa returns the report under the firm's name and logo, usually within the hour; interface, reports and emails are in English, German and Dutch.",
      "Quality-check before sending, then send the report as the firm's own service; mark each finding supported, not supported or unclear, and keep a review signal apart from an audit finding. The firm sets the fee, typically €199–399 per review.",
      "Choose Agency at €399 per month for client workspaces, team seats and white-label reviews, or credit packs: €395 for 5 reviews (€79 each), €750 for 10 (€75 each) and €1,750 for 25 (€70 each); credits never expire.",
      "The first review is free: request a sample review at /partners/white-label before buying credits. Support: support@effluxa.com; Effluxa is a product by NeedAIHelp, based in Belgrade and founded by Bosko Vasiljevic.",
    ],
    questions: [
      "Does the client approve the file and understand this is a screening review, not an audit opinion?",
      "Which questions should the first review answer, and who at the firm checks each finding?",
      "Does the fee cover the credit cost and the firm's review time?",
      "How will the firm show what changed in the next period?",
    ],
    caveat:
      "The white-label report is a screening review with evidence, not an audit opinion or legal, tax or accounting advice. The firm remains responsible for the client relationship and for verifying findings; no saving is guaranteed or recovered until the client confirms it.",
  },
};

export const RESOURCE_SLUGS = Object.keys(RESOURCE_CONTENT);

export function getResource(slug: string) {
  return RESOURCE_CONTENT[slug];
}
