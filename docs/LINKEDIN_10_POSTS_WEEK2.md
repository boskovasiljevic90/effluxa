# 10 LinkedIn postova — nedelja 7–11. decembar 2026

Za nalog **Bosko Vasiljevic** (Founder and CEO, Effluxa).

**Hashtagovi su sada unutar teksta** — kopiraš ceo blok od `---` do `---` i objaviš, bez vraćanja unazad.

## Pravila (podsetnik)

- Link ide u **prvi komentar**, ne u telo posta.
- Prve dve linije odlučuju — na telefonu se vidi ~210 znakova.
- Hashtagovi su već na kraju svakog posta, 3–5 po postu.
- Vreme objave: **08:30–09:30** i **16:30–17:30** po Beogradu.
- Odgovaraj na komentare u roku od par sati.

---

## PONEDELJAK 07.12. — 1/10 (08:30)

**Tema:** month-end close checklist

> Before you close the month, five checks take less time than one argument about a variance.
>
> 1. Duplicate invoice check. Vendor + reference + amount, then the near-duplicates: same vendor, amount within 1%, different reference, within 45 days.
> 2. Split-invoice check. Look for batches just under the approval threshold in the same week, same vendor, same order.
> 3. Bank-detail change check. Any vendor whose payment details changed in the last 90 days, before a payment went out.
> 4. Unit-price creep. Match vendor + item across two periods and compare unit price, not line total.
> 5. Unapplied credits. Money the client already has, sitting unallocated.
>
> Every one of these is a query over data you already have. None requires a new system.
>
> The reason they get skipped is not knowledge. It is that the file is 4,000 rows and the month closes on Friday.
>
> #accounting #finance #monthend #audit #SME

**Prvi komentar:** `A free check that runs these on one file, no account: https://www.effluxa.com/instant`

---

## PONEDELJAK 07.12. — 2/10 (16:30)

**Tema:** zašto svi AI audit demoi izgledaju isto

> Every AI audit demo looks the same: a nice dashboard, a big number, and a sentence like "our model identified €47,000 in potential savings".
>
> Three questions separate a demo from something you can use monthly:
>
> — Can you show me the source row for that number?
> — If I run the same file next month, do I get the same result?
> — What does the tool refuse to decide?
>
> If the answer to any of them is vague, the demo is a story, not a control.
>
> The unglamorous part of this product is that every finding carries a page or row, a confidence and a calculation basis, and the audit logic is deterministic rules rather than a model's opinion.
>
> Boring is auditable. Auditable is what survives a review.
>
> #audit #AI #finance #accounting #internalcontrols

**Prvi komentar:** `A labelled sample report, so you can judge the evidence format: https://www.effluxa.com/sample-audit`

---

## UTORAK 08.12. — 3/10 (08:30)

**Tema:** zašto €149 i zašto javne cene

> We price a full audit at €149, one file, one-off. Here is the reasoning, because "contact us for pricing" is one of the reasons finance buyers stop trusting a vendor.
>
> The cost to run it is small: extraction plus 32 rules, a few cents to a fraction of a euro depending on file size. So the price is set by what the output is worth, not by cost-plus.
>
> What it is worth: one recovered duplicate, one avoided price increase, or one hour of a reviewer's time saved. €149 is below all three.
>
> What it is not: a substitute for an audit engagement, which costs thousands and carries a signature. Different product, different price.
>
> Pro is €99/month for firms that want it every month, Agency €399/month per firm. Public, no call required, monthly cancel.
>
> If the price does not fit your volume, I would rather you use the free check and leave than buy something you will not use.
>
> #pricing #SaaS #accounting #finance #transparency

**Prvi komentar:** `Full pricing, no call: https://www.effluxa.com/#pricing`

---

## UTORAK 08.12. — 4/10 (16:30)

**Tema:** kontrola promene bankovnih podataka dobavljača

> The most expensive line in accounts payable is usually not the invoice. It is the changed bank details.
>
> The pattern is consistent:
>
> — a supplier emails a change of bank details, often mid-thread or from a lookalike domain
> — the change happens close to a payment run
> — the next payment goes to the new account
> — nobody calls the number they already had, because the email looked right
>
> Three controls that actually work:
>
> 1. Any bank-detail change requires a callback to a number on file, not a number in the email.
> 2. A change inside 10 days before a scheduled payment is flagged automatically, not reviewed as a formality.
> 3. The first payment after a change is released only on secondary confirmation.
>
> What software can do is flag the timing and the exception. What software cannot do is make the phone call.
>
> #accountspayable #fraud #finance #controls #accounting

**Prvi komentar:** `Run the free check on one file: https://www.effluxa.com/instant`


---

## SREDA 09.12. — 5/10 (08:30)

**Tema:** cross-period poređenje

> A one-off audit tells you what is wrong. A comparison tells you whether anything changed.
>
> Most review work stops at the first step. Someone runs a check, finds twelve items, fixes them, and next year runs the same check on a fresh file with no memory of the last one.
>
> The useful question is not "are there duplicates". It is "are there more duplicates than last month, in the same vendor, at the same threshold".
>
> That needs three things:
>
> — the same rules run on both periods
> — findings tracked as open, resolved or dismissed
> — a count you can put next to the prior month without re-explaining the method
>
> Without that, every review starts from zero, and improvement is impossible to demonstrate.
>
> #finance #reporting #audit #SME #accounting

**Prvi komentar:** `How the rule set and comparison work: https://www.effluxa.com/methodology`

---

## SREDA 09.12. — 6/10 (16:30)

**Tema:** zašto objavljujemo stranicu sa limitima

> We publish a page listing what our product cannot do. Some people think that is strange marketing.
>
> It is the opposite. A finance buyer's first question is "where will this be wrong", and the answer decides whether the tool gets used once or every month.
>
> So the page says it plainly:
>
> — not an audit opinion
> — cannot judge a contract it was not given
> — does not do bookkeeping
> — some calls stay human
> — when extraction is incomplete, the report is labelled as limited data, not issued as a clean result
>
> The last one matters most. A tool that quietly returns "no findings" when it failed is worse than no tool, because it produces false comfort with a clean-looking PDF.
>
> Saying this upfront costs us some sales and saves us the ones we would lose anyway.
>
> #trust #SaaS #audit #finance #product

**Prvi komentar:** `The limits page, in full: https://www.effluxa.com/methodology`

---

## ČETVRTAK 10.12. — 7/10 (08:30)

**Tema:** fractional CFO / partner ugao

> If you are a fractional CFO, your bottleneck is not analysis. It is the first pass over client files before the analysis can start.
>
> You get an AP export, a management pack and a spreadsheet on a Monday. The client wants a view by Thursday. The actual reading takes a day you do not have.
>
> One way to buy that day back: run a fixed rule set over the file first, get a ranked list with evidence, then spend your time on the twelve items worth discussing instead of the four thousand rows.
>
> Two things to be careful about:
>
> — the client's judgement stays with you; the report is a screening layer
> — make sure the tool lets you dismiss findings, or you will spend the saved day re-reviewing false positives
>
> The economics: one saved day per client per month is more than the cost of the software, if you have more than a handful of clients.
>
> #fractionalCFO #finance #accounting #consulting #SME

**Prvi komentar:** `How fractional CFOs use it across a client book: https://www.effluxa.com/use-cases/financial-leakage-review-for-fractional-cfos`

---

## ČETVRTAK 10.12. — 8/10 (16:30)

**Tema:** šta je ovaj alat otkrio o sopstvenom test paketu

> We built a synthetic financial pack to test our own engine, because real client files are not ours to publish.
>
> 53 accounts-payable rows. We knew every duplicate we planted. What we did not expect was how many the first version missed.
>
> First run: 3 of 5 duplicates, and two price increases spotted. The misses were not model failures. They were rule design:
>
> — our near-duplicate window was 30 days; the planted pair sat 45 days apart
> — the price-rise threshold was 20%; the planted rise was 18%
> — one duplicate had a different spelling of the vendor name
>
> The fix was not a better model. It was tighter normalisation and honest thresholds, and a rule that looks at the cents, not the rounded euros.
>
> Lesson that generalises: in audit tooling, most "AI misses" are specification misses.
>
> #AI #audit #testing #finance #accounting

**Prvi komentar:** `The labelled sample this produced: https://www.effluxa.com/sample-audit`

---

## PETAK 11.12. — 9/10 (08:30)

**Tema:** follow-up rezultat (transparentno)

> Update on the outreach experiment I posted two weeks ago, because I said I would report either way.
>
> First 45 cold emails: 45 delivered, 0 bounced, 1 reply, 1 unsubscribe honoured the same day.
>
> Follow-ups went out this week with a different first paragraph: the review stays yours, only the first pass gets shorter.
>
> What I am watching is not opens. Opens from a new domain are mostly noise. What matters is replies that ask a question, because that is the only signal that the offer landed.
>
> If the follow-ups produce nothing, I will change the offer, not the channel. The list is right, the deliverability is right, so the remaining variable is the message.
>
> Posting the number next week too, whatever it is.
>
> #marketing #SaaS #startup #sales #finance

**Prvi komentar:** (bez linka — ovaj post ne prodaje)

---

## PETAK 11.12. — 10/10 (16:30)

**Tema:** filozofija besplatnih alata

> Why give away the core check for free?
>
> Three reasons, only one of which is marketing.
>
> 1. A free check answers the only question that matters before a purchase: does this find anything in a file like mine. No demo can answer that, because the file is the demo.
> 2. It filters honestly. Someone whose file is clean should not buy the paid audit, and a free check lets them leave without a sales conversation.
> 3. The tools are cheap to run and get better every time someone runs a real file through them.
>
> What we do not do: hide the result behind an email gate, or show a fake "3 issues found" teaser. If the file is clean, the answer is clean.
>
> The paid product starts where the free check stops: the full rule set, ranked findings with evidence, recurring comparison and sharing.
>
> #SaaS #product #freemium #finance #accounting

**Prvi komentar:** `Try the free check on one file: https://www.effluxa.com/instant`

---

## Brzi pregled

| Dan | Vreme | Tema |
|---|---|---|
| Pon 07.12. | 08:30 | Month-end checklist (5 provera) |
| Pon 07.12. | 16:30 | Zašto svi AI audit demoi izgledaju isto |
| Uto 08.12. | 08:30 | Zašto €149 i javne cene |
| Uto 08.12. | 16:30 | Promena bankovnih podataka dobavljača |
| Sre 09.12. | 08:30 | Cross-period poređenje |
| Sre 09.12. | 16:30 | Zašto objavljujemo limite |
| Čet 10.12. | 08:30 | Fractional CFO ugao |
| Čet 10.12. | 16:30 | Šta je test paket otkrio o nama |
| Pet 11.12. | 08:30 | Follow-up rezultat |
| Pet 11.12. | 16:30 | Zašto dajemo besplatnu proveru |
