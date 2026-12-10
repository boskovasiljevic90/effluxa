# Effluxa — 12-month scale plan

Status: operating strategy, September 2026

## Ambition and operating definition

The ambition is to build Effluxa into a global, profitable B2B product for financial-leakage audits and recurring control intelligence.

The 12-month commercial stretch target is **€2M+ annual recurring revenue run-rate**, not a promise. At the current public prices, that requires a mix such as:

- 300 Agency accounts at €299/month; and
- 1,200 Pro accounts at €79/month.

That mix is approximately €2.21M ARR and 1,500 paying organizations. A more conservative base case is 200–400 paying organizations and €0.5M–€1M ARR. These are operating targets for decisions, not customer or revenue guarantees.

## Wedge

Effluxa should not compete feature-for-feature with broad spend-management or autonomous AP platforms. The initial category to own is:

> **The fastest file-first, evidence-backed financial-leakage audit for SMEs and the accounting/fractional-CFO firms that serve them.**

The product promise:

1. Start with the files a business already has: PDF, CSV, XLSX or XLS.
2. Return a conservative, traceable leakage map quickly.
3. Show the evidence, confidence, financial context and next action for every finding.
4. Let an advisor or finance lead assign, share, export and track the action.
5. Convert a one-off audit into recurring month-over-month control monitoring.

## 12-month sequence

| Period | Product objective | Distribution objective | Operating targets |
| --- | --- | --- | --- |
| Days 0–30 | Make the first audit trustworthy, fast and easy to understand. Instrument the full funnel, remove confusing legacy telemetry, improve report evidence and privacy controls. | Recruit 10 design partners from accounting, bookkeeping and fractional-CFO firms. | 100 signups, 30 completed audits, 10 repeat audits, 5 paid pilots or serious Agency evaluations. |
| Days 31–90 | Add report sharing, white-label/export quality, action tracking, robust retries and a reliable job/status model. | Launch a partner/referral program. Give a small number of partners complimentary access with a clear expiry and referral attribution. | 10 active partners, 50 customer organizations, 5 publishable case studies, first recurring revenue. |
| Months 4–6 | Add recurring comparisons, vendor/category baselines, scheduled audits, alerts and a consented feedback loop. Add integrations only after demand is proven. | Turn each partner into a distribution node with client workspaces and a repeatable demo. | 50 active partners, 250 customer organizations, measurable week-4 retention, predictable paid conversion. |
| Months 7–9 | Build the Leakage Control Graph: documents → vendors → periods → rules → evidence → owners → outcomes. Add permissions, audit logs, API foundations and scale-safe processing. | Publish anonymized benchmark insights and an authoritative library of leakage patterns. | 100 active partners, 500 customer organizations, stable gross margin and low support burden. |
| Months 10–12 | Package the mature product into Pro, Agency and higher-value multi-entity tiers. Complete security, retention, DPA and procurement materials honestly. | Become the default audit layer recommended by finance advisors in the chosen niche. | Base case: 300–400 paid organizations. Stretch case: 1,000–1,500 paid organizations and €2M+ ARR run-rate. |

## Product priorities

### 1. Trust before breadth

Every finding needs:

- source location or source-row evidence;
- a plain-language reason;
- confidence and input-coverage indicators;
- amount/range with an explicit calculation basis;
- recommended next action and owner;
- a way for the reviewer to mark true, false, unclear or acted-on.

Effluxa must never present synthetic benchmark output as a customer guarantee, and must never invent a vendor, amount, saving or risk.

### 2. V3 as a hybrid audit engine

Keep the deterministic fast path for structured files and use the AI fallback only when coverage requires it. Add:

- file hashing and safe result caching;
- idempotent jobs and retries;
- a database-backed audit-job status instead of holding a long HTTP request open;
- model, parser and rule-version metadata on every report;
- automatic quality checks before a report is marked complete;
- a human feedback label for every reviewed finding.

This protects latency, OpenAI spend and customer trust at the same time.

### 3. From report to workflow

Detection alone is not a moat. Add:

- recurring period comparison;
- vendor and category baselines;
- action owner, due date and status;
- shareable client report with evidence;
- before/after verification of an action;
- monthly executive summary tied to actual open findings.

The product should answer not only “where might money be leaking?” but also “who is resolving it, what changed and what remains unverified?”

### 4. Advisor distribution

The Agency experience should be designed for one accounting or finance-advisory firm managing many client workspaces. Required elements are:

- fast client creation;
- reusable report branding;
- team roles and least privilege;
- client-safe sharing;
- partner referral attribution;
- a partner dashboard showing active clients, findings and follow-up status.

One successful advisor can bring ten or more organizations. That is more efficient than selling one SME at a time.

## No-budget growth system

### Weekly founder-led motion

- 50 highly personalized messages to selected finance advisors or SME finance leads;
- 10 short discovery calls or demos;
- 5 safe, real-file audits;
- 2 pilot proposals;
- 1 public teardown, benchmark explanation or case study;
- 1 product improvement tied to a repeated customer objection.

No mass spam, fake testimonials, invented savings or paid acquisition is required for the first learning cycle.

### Organic assets

Build a library around concrete problems, not generic “AI finance” claims:

- duplicate invoice detection checklist;
- vendor price-creep review;
- recurring software-spend audit;
- month-end leakage checklist;
- working-capital and overdue-receivable review;
- downloadable synthetic sample audit;
- short videos showing the real Effluxa workflow.

Every asset should lead to one action: upload a safe file, request a partner demo or invite an advisor.

### Product-led referral loop

Every useful report should make it easy to:

1. share a client-safe summary;
2. invite a finance reviewer;
3. create another client workspace;
4. start the next reporting period;
5. attribute the referral.

The free plan should demonstrate value without becoming an unlimited AI-cost subsidy. Use a small preview, strict file/usage limits, deterministic processing where possible and a paid upgrade for complete recurring work.

## Defensible moat

1. **Evidence graph:** findings are connected to source rows, vendors, periods, policies and actions.
2. **Rule library:** versioned, testable financial-control rules with transparent explanations.
3. **Outcome data:** consented feedback on which findings were valid and which actions were completed.
4. **Advisor distribution:** a partner can manage multiple client organizations in one workflow.
5. **Benchmark intelligence:** publish only aggregated/anonymized patterns, with explicit consent and no reuse of raw customer documents.
6. **Trust surface:** retention controls, deletion, access logs, clear limitations and honest security documentation.

## Metrics that determine whether the plan is working

### Product

- signup → first upload;
- upload → completed report;
- report → first shared/exported result;
- week-4 repeat audit;
- percentage of findings with evidence;
- reviewer true/false/unclear rate;
- median and p95 audit completion time by file type;
- AI cost per completed audit;
- failed and retried jobs.

### Commercial

- qualified partner conversations;
- partner activation rate;
- client organizations per active partner;
- free → paid conversion;
- Pro → Agency expansion;
- monthly logo churn and revenue churn;
- time to first customer value;
- support minutes per account;
- verified action rate, without claiming realized savings until a customer confirms them.

### Weekly decision rules

- If users upload but do not understand the report: fix report clarity before adding features.
- If they understand but do not return: add recurring monitoring and action tracking.
- If they return but do not pay: fix packaging, proof and pricing—not the landing-page colors.
- If partners bring leads but clients do not activate: improve onboarding and sample data.
- If AI cost grows faster than revenue: tighten previews, cache results and route more work through deterministic rules.

## Things we will not do in the first 12 months

- Build a generic chatbot and call it a finance platform.
- Recreate Ramp, Coupa, AppZen or Vic.ai feature-for-feature.
- Promise guaranteed savings, fraud elimination or accounting/tax advice.
- Add dozens of integrations before a customer repeatedly asks for one.
- Give unlimited free Agency access to unqualified users.
- Treat a synthetic benchmark as proof of customer ROI.
- Spend the first months on visual redesign while activation, retention and report trust are unknown.

## First execution sprint

1. Add activation and cohort metrics to the existing event model.
2. Clean or filter legacy Stripe event noise from the admin analytics now that Paddle is the billing system.
3. Build the partner landing page and referral attribution.
4. Improve the report review loop: evidence, confidence, feedback, action owner and share-safe output.
5. Add a safe audit-job/status abstraction before acquisition scales.
6. Produce three real screen-recorded demos and five problem-specific content pieces.
7. Recruit and interview the first ten advisors; use their repeated objections to decide the next product sprint.

The objective is not to look like the largest finance platform. It is to become the product that a specific finance professional recommends whenever a client asks, “Where are we losing money, and what should we check first?”
