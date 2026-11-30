# 10 LinkedIn postova — nedelja 30.11.2026

Za nalog **Bosko Vasiljevic** (Founder and CEO, Effluxa).

## Pravila objavljivanja

- **Bez linkova u tekstu posta.** LinkedIn smanjuje doseg postovima sa eksternim linkom. Link ide u **prvi komentar**, koji napišeš odmah posle objave.
- Prve dve linije su najvažnije — preko telefona se vidi samo ~210 znakova.
- Bez emoji rojeva i bez „🚀". Poneki emoji je u redu, ali ne kao ukras.
- 3–5 hashtagova na kraju, isti set nedeljno radi bolje od nasumičnog.
- Ne taguj ljude koji nisu u razgovoru.
- Ako neko komentariše — odgovori u roku od par sati, to je jedini deo koji LinkedIn nagrađuje.
- Vreme objave: **08:30–09:30** i **16:30–17:30** po Beogradu.

**Set hashtagova:** `#accounting #finance #audit #SME #AI`

---

## PONEDELJAK — 1/10 (danas, ~13:00)

**Tema:** teardown na sintetičkom paketu

> We built a deliberately messy financial pack to test our audit engine.
>
> 53 accounts-payable rows. Five duplicate pairs. €4,839 of exposure a reviewer would have to chase by hand.
>
> The pattern is boring and that is the point:
>
> — the same invoice number appears twice, three weeks apart
> — two rows share a vendor and amount within 1%, with different references
> — three invoices sit just under the €10,000 approval threshold, in the same week, for the same order
> — one supplier raised a unit price 18% with no new agreement
>
> None of this is fraud. All of it is money that leaves the business quietly while everyone is busy closing the month.
>
> The pack was synthetic (we built it ourselves, and it is labelled as such). The rules that caught it are not. 32 deterministic checks, each one producing a finding with a source row, a confidence and a calculation basis.
>
> The interesting part is not that AI reads invoices. It is that a rule-based pass over the same file finds the same things every month, so the next period is comparable.

**Prvi komentar:** `See a labelled sample audit with the evidence behind each finding: https://www.effluxa.com/sample-audit`

---

## UTORAK — 2/10 (08:30)

**Tema:** ručna metoda za duplikate (korisno i bez proizvoda)

> If you have ever suspected a duplicate invoice, here is the 5-minute version of how to check without trusting anyone's AI.
>
> 1. Normalise before you compare. "ACME Ltd" and "Acme Limited" are the same supplier; strip punctuation and case.
> 2. Compare vendor + invoice reference + amount. That catches the lazy duplicates.
> 3. Then look for near-duplicates: same vendor, amount within 1%, different reference, dated within 45 days. A resend with a new number lives here.
> 4. Check credit notes before calling anything a loss. Half of the "duplicates" I have seen were already credited.
> 5. Do it for the whole period, not the sample you happened to open.
>
> Step 5 is where manual review always breaks. Not because people are careless, but because nobody has the hours.
>
> If you run this and find nothing, you have spent five minutes and gained certainty. That is a good trade.

**Prvi komentar:** `Free tool that does checks 1–3 locally in your browser, no upload: https://www.effluxa.com/tools/duplicate-invoice-finder`

---

## UTORAK — 3/10 (16:30)

**Tema:** zašto file-first, bez integracije

> Every finance tool starts with "connect your accounting system".
>
> Then the project takes three months, IT gets involved, the client says no, and the deadline moves.
>
> Most of the work I care about does not need an integration. It needs the file the accountant already has: an AP ledger export, a bank statement, a management pack, a spreadsheet nobody wants to open.
>
> Upload that, run a fixed set of checks, get a ranked list with evidence. No connection, no pilot, no implementation.
>
> Integration is the right answer once a workflow is proven. It is the wrong first step when the question is simply: is there anything in this file worth chasing?

**Prvi komentar:** `Run the free check on one file you already have: https://www.effluxa.com/instant`

---

## SREDA — 4/10 (08:30)

**Tema:** 32 pravila, koja curenja pokrivaju

> Financial leakage does not announce itself. It shows up as patterns across records that nobody joined together.
>
> The checks we run are deliberately unexciting:
>
> — duplicate and near-duplicate invoices
> — invoices split under an approval threshold
> — vendor bank details changed days before a payment
> — a unit price that moved between two dated records
> — overlapping software with no owner
> — overtime above policy or without approval
> — receivables past a credit limit
> — inventory with no movement for 180 days
> — a covenant exception recorded in the debt schedule
>
> 32 rules across nine categories. Each one either matches the extracted records or it does not — and every match has to carry its evidence.
>
> The dullness is the feature. A reviewer can dismiss a false positive in ten seconds if the source row is right there.

**Prvi komentar:** `The rule set by category and the evidence standard: https://www.effluxa.com/methodology`

---

## SREDA — 5/10 (16:30)

**Tema:** two-sided — šta audit ne može

> A post about what our product cannot do, because you will find out anyway and I would rather tell you first.
>
> Effluxa is not an audit opinion. It is not a review engagement, tax advice or accounting advice.
>
> It cannot judge what it was not given. If the contract, the purchase order or the credit note is not in the file, a finding stays a review signal, not a conclusion.
>
> It does not do bookkeeping, reconciliations or filings.
>
> And some calls stay human: whether an expense was personal, whether a price rise was agreed, whether a duplicate was already credited.
>
> What it does is narrower and still useful: it finds the rows that deserve that human judgement, and shows the evidence so the judgement takes minutes instead of hours.
>
> Tools that pretend to replace judgement get used once. Tools that shorten it get used every month.

**Prvi komentar:** `The full method and limits page: https://www.effluxa.com/methodology`

---

## ČETVRTAK — 6/10 (08:30)

**Tema:** vendor price creep

> A supplier raising prices by 4% is normal. The problem is when nobody notices it happened twice.
>
> Price creep rarely looks like a big event. It looks like:
>
> — the same SKU, a new rate, no new agreement
> — a "service fee" line added to an unchanged invoice
> — a quantity quietly adjusted so the total looks stable
> — a renewal that auto-increases and is never renegotiated
>
> To catch it without a tool: export two periods, match vendor + item, compare unit price (not line total), and rank by impact on the quantity you actually bought.
>
> The trap is comparing totals. A total can stay flat while the unit price rises and the volume falls.

**Prvi komentar:** `Free tool that compares two exports and ranks the increases: https://www.effluxa.com/tools/vendor-price-creep-checker`

---

## ČETVRTAK — 7/10 (16:30)

**Tema:** najčešća zamerka — „imamo svoj proces"

> The most common reply to our outreach is some version of: "we already have a review process in place."
>
> Good. That is the correct answer, and it is not the objection it looks like.
>
> A firm with a review process does not need a tool that replaces it. It needs the first pass over the rows nobody has time to open — the 4,000-line AP export, the expense dump, the invoice batch that arrives on the 28th.
>
> The review stays yours. The judgement stays yours. What changes is how long it takes to find the twelve rows worth reviewing.
>
> If your process already covers everything and takes no time, you do not need software. If it covers everything except the part you never get to, that is a different conversation.

**Prvi komentar:** `One file, about a minute, no account: https://www.effluxa.com/instant`

---

## PETAK — 8/10 (08:30)

**Tema:** novi besplatni alat

> New free tool: a software overlap scanner.
>
> Export your SaaS subscriptions to CSV, and it flags:
>
> — categories where you pay for two tools that do the same job
> — unused seats (licensed vs active users)
> — the monthly amount worth reviewing
>
> It runs entirely in your browser. No upload, no account, nothing sent to a model.
>
> Why build it: overlapping SaaS is the quietest leak in most finance stacks. Two tools, two owners, two renewals, nobody looking at both.
>
> The tool does not decide what to cancel. It shows you where to look, and what the number is if you do.

**Prvi komentar:** `Run the software overlap scanner: https://www.effluxa.com/tools/software-overlap-scanner`

---

## PETAK — 9/10 (13:00)

**Tema:** gde LLM pomaže, a gde ne

> Honest division of labour in an AI audit:
>
> The language model is good at reading a messy file and turning it into structured records. Invoices in five layouts, a PDF export, an Excel sheet with merged cells. That work used to be a person's afternoon.
>
> The language model is not the right place for the audit logic. If you ask it "are there duplicates", you get an answer you cannot reproduce, audit or compare against last month.
>
> So: model extracts, rules decide. Every finding is a deterministic match with a source row, a confidence and a calculation basis. Run the same file next month and you get the same result, which is the only way to measure whether a control improved.
>
> The interesting engineering problem is not the prompt. It is making the extracted records good enough that the rules can be trusted.

**Prvi komentar:** `Rule set and evidence standard: https://www.effluxa.com/methodology`

---

## PETAK — 10/10 (17:00)

**Tema:** transparentno o prvih 45 mejlova

> What I learned sending 45 cold emails for a finance product, in numbers:
>
> 45 delivered. 0 bounced. 1 reply. 1 unsubscribe honoured within the hour.
>
> The reply was a polite no: "we already have our own review processes in place."
>
> What that tells me:
>
> 1. Deliverability is not the problem. The emails arrived.
> 2. The offer is not obvious enough yet. A busy accountant should know in five seconds whether this applies to them.
> 3. "We already do this" is the real competitor. Not other software.
>
> What I changed: the first paragraph now says the review stays theirs and only the first pass gets shorter. Follow-ups go out this week with that framing.
>
> If the next 45 produce the same result, the problem is the offer, not the channel. I will say so here either way.

**Prvi komentar:** (bez linka — ovaj post ne prodaje)

---

## Šta mi treba od tebe

1. Objavi **post 1 danas** (tekst je iznad). Link ide u prvi komentar.
2. Ostale objavi po rasporedu; možeš i sve unapred kroz Buffer free.
3. Ako neko komentariše, pošalji mi komentar — napišem odgovor u istom tonu.
