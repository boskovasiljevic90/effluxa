import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

export const metadata: Metadata = {
  title: "Pricing — free check, €149 audit, Pro and Agency | Effluxa",
  description:
    "Effluxa pricing: free check without an account, Full AI Audit €149 per file, Pro €99/month (€990/year), Agency €399/month (€3,990/year) and partner credit packs €395–€1,750.",
  alternates: { canonical: "https://www.effluxa.com/pricing" },
  openGraph: {
    title: "Pricing — free check, €149 audit, Pro and Agency",
    description:
      "Free check without an account, Full AI Audit €149 per file, Pro €99/month, Agency €399/month, partner credits from €395 per pack.",
    url: "https://www.effluxa.com/pricing",
    siteName: "Effluxa",
    locale: "en_US",
    type: "website",
  },
};

const plans = [
  { name: "Free check", price: "€0", cadence: "one file, no account", features: ["One file, evidence-linked screen", "No email, no card, no account", "Runs in minutes", "Upgrade to the full audit only if useful"], cta: "Start the free check", href: "/instant" },
  { name: "Full AI Audit", price: "€149", cadence: "per file, one-off", features: ["Complete report with every finding", "Source row and calculation basis per finding", "PDF export and share link", "Priority processing"], cta: "Unlock a full audit", href: "/signup?plan=full_audit" },
  { name: "Pro", price: "€99", cadence: "per month · €990/year", features: ["Unlimited audits", "Report downloads and sharing", "Period comparison", "Priority processing and support"], cta: "Start Pro", href: "/signup?plan=pro" },
  { name: "Agency", price: "€399", cadence: "per month · €3,990/year", features: ["Client workspaces and team seats", "White-label client reviews", "Portfolio intelligence across clients", "Executive exports and monthly summaries"], cta: "Start Agency", href: "/signup?plan=agency" },
];

const faq = [
  { q: "Is the free check really free?", a: "Yes. Upload one file and see a ranked, evidence-linked screen with no account, no email and no card. The full report is a one-off €149 unlock only if the evidence is useful." },
  { q: "What does the €149 full audit include?", a: "The complete report for one file: leakage score, risk level, potential savings, every verified finding with its source row or page, confidence and calculation basis, plus PDF export and a client share link." },
  { q: "What is included in Pro?", a: "Pro is €99 per month or €990 per year: unlimited audits, report downloads, period comparison, sharing and priority processing for a finance lead or fractional CFO running reviews every month." },
  { q: "What does Agency add over Pro?", a: "Agency is €399 per month or €3,990 per year: separate client workspaces, team seats, white-label client reviews and portfolio intelligence, built for accounting firms that bill client file reviews." },
  { q: "How do partner credits work?", a: "Partners buy credits in packs — 5 reviews €395 (€79 each), 10 reviews €750 (€75 each), 25 reviews €1,750 (€70 each). A credit is spent only when a client report is unlocked; firms typically bill €199–399 per client review." },
  { q: "Is there a refund or guarantee?", a: "The free check costs nothing, so you can test before paying. The report is a screening review with evidence, not an audit opinion; whether findings are worth acting on is a human decision." },
];

export default function PricingPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Effluxa",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url: "https://www.effluxa.com",
      offers: [
        { "@type": "Offer", name: "Free check", price: "0", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Full AI Audit", price: "149", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Pro", price: "99", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Agency", price: "399", priceCurrency: "EUR" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px 90px" }}>
        <PublicHeader />
        <div style={{ marginTop: "56px", maxWidth: "780px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>Pricing</div>
          <h1 className="landing-hero-title" style={{ marginTop: "14px", fontSize: "54px", lineHeight: 1.04, letterSpacing: "-2px", fontWeight: 950 }}>
            Pay only when the evidence is worth it.
          </h1>
          <p style={{ marginTop: "16px", fontSize: "19px", lineHeight: 1.7, color: "#cbd5e1" }}>
            Start free, unlock one audit at a time, or subscribe when reviews become a monthly habit.
          </p>
        </div>

        <div style={{ marginTop: "38px", display: "grid", gap: "18px", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
          {plans.map((plan) => (
            <div key={plan.name} style={{ padding: "26px", borderRadius: "20px", border: "1px solid rgba(148,163,184,0.22)", background: "rgba(255,255,255,0.045)", display: "flex", flexDirection: "column" }}>
              <div style={{ fontWeight: 900, fontSize: "19px" }}>{plan.name}</div>
              <div style={{ marginTop: "10px", fontSize: "34px", fontWeight: 950, letterSpacing: "-1px" }}>{plan.price}</div>
              <div style={{ color: "#94a3b8", fontSize: "13px", marginTop: "2px" }}>{plan.cadence}</div>
              <ul style={{ marginTop: "16px", paddingLeft: "18px", color: "#cbd5e1", lineHeight: 1.75, fontSize: "14px", flex: 1 }}>
                {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <Link href={plan.href} className="primary-button" style={{ display: "inline-flex", marginTop: "18px", padding: "13px 20px", justifyContent: "center" }}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "30px", padding: "22px 24px", borderRadius: "18px", background: "rgba(37,99,235,0.12)", border: "1px solid rgba(129,140,248,0.35)" }}>
          <div style={{ fontWeight: 900 }}>Partner credits</div>
          <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.7 }}>
            5 reviews €395 (€79 each) · 10 reviews €750 (€75 each) · 25 reviews €1,750 (€70 each). Uploading is free; a credit is
            spent only when a client report is unlocked. <Link href="/partners/white-label" style={{ color: "#93c5fd", fontWeight: 700 }}>Partner programme →</Link>
          </p>
        </div>

        <div style={{ marginTop: "50px", maxWidth: "780px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 950 }}>Questions</h2>
          <div style={{ marginTop: "18px", display: "grid", gap: "16px" }}>
            {faq.map((item) => (
              <div key={item.q}>
                <div style={{ fontWeight: 900 }}>{item.q}</div>
                <p style={{ marginTop: "6px", color: "#cbd5e1", lineHeight: 1.7 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PublicFooter />
      </section>
    </main>
  );
}
