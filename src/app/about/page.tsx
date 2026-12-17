import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

export const metadata: Metadata = {
  title: "About Effluxa | AI financial leak audit by NeedAIHelp",
  description:
    "Effluxa is an AI financial leak audit built by NeedAIHelp in Belgrade, Serbia. See what it checks, why evidence comes first, and what the review cannot do.",
  alternates: { canonical: "https://www.effluxa.com/about" },
  openGraph: {
    title: "About Effluxa",
    description:
      "Effluxa is an AI financial leak audit built by NeedAIHelp in Belgrade, Serbia. See what it checks, why evidence comes first, and what the review cannot do.",
    url: "https://www.effluxa.com/about",
    siteName: "Effluxa",
    locale: "en_US",
    type: "website",
  },
};

const aboutJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://www.effluxa.com/about#webpage",
    url: "https://www.effluxa.com/about",
    name: "About Effluxa",
    description:
      "Effluxa is an AI financial leak audit built by NeedAIHelp in Belgrade, Serbia. See what it checks, why evidence comes first, and what the review cannot do.",
    inLanguage: "en",
    isPartOf: { "@id": "https://www.effluxa.com/#website" },
    about: { "@id": "https://www.effluxa.com/#organization" },
    mainEntity: { "@id": "https://www.effluxa.com/#organization" },
    breadcrumb: { "@id": "https://www.effluxa.com/about#breadcrumb" },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.effluxa.com/#organization",
    name: "Effluxa",
    url: "https://www.effluxa.com",
    logo: "https://www.effluxa.com/brand/effluxa-wordmark-light.png",
    description:
      "Effluxa is an AI financial leak audit that finds duplicate payments, vendor overcharging and wasted spend in accounts payable files, with source evidence for every finding. It is a screening review, not an audit opinion.",
    founder: { "@type": "Person", name: "Bosko Vasiljevic", jobTitle: "Founder and CEO" },
    parentOrganization: { "@type": "Organization", name: "NeedAIHelp", url: "https://needai.help" },
    sameAs: ["https://www.linkedin.com/showcase/effluxa/"],
    email: "support@effluxa.com",
    address: { "@type": "PostalAddress", addressLocality: "Belgrade", addressCountry: "RS" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.effluxa.com/about#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.effluxa.com/" },
      { "@type": "ListItem", position: 2, name: "About", item: "https://www.effluxa.com/about" },
    ],
  },
];

const leakageTypes: Array<[string, string]> = [
  [
    "Duplicate and near-duplicate payments",
    "The same invoice paid twice, or a near-identical invoice in a short window. Different batch references or PDF layouts can hide the match.",
  ],
  [
    "Vendor price creep",
    "Unit prices drift up between dated invoices without a new agreement. The increase is small enough to survive a line-by-line check.",
  ],
  [
    "Overlapping software",
    "Teams pay for tools that do the same job, or for seats nobody uses. The cost is split across many small subscriptions.",
  ],
  [
    "Split invoices",
    "Invoices are split below an approval threshold, so no single invoice triggers the control. The pattern only appears when neighbouring rows are compared.",
  ],
  [
    "Bank-detail changes",
    "A vendor's bank details change shortly before a payment run. It is a control exception that should be confirmed before money moves.",
  ],
];

const evidenceFields: Array<[string, string]> = [
  ["Source", "The page for a PDF, the row for a ledger, the sheet for a workbook."],
  ["Amount", "The value at stake, labelled as an estimate where it is one."],
  ["Calculation basis", "How the amount was derived, not only the total."],
  ["Confidence", "Based on how complete the evidence is, not on how confident the language sounds."],
  ["Recommended action", "What to check or do next."],
];

const limits: Array<[string, string]> = [
  [
    "It is not an audit opinion",
    "Effluxa produces a screening review. It is not an audit, a review engagement, a tax opinion or accounting, legal or investment advice.",
  ],
  [
    "It does not do bookkeeping",
    "It does not reconcile your ledger, post entries, file taxes or replace your accounting system.",
  ],
  [
    "It does not guarantee savings",
    "Potential savings are estimates. Effluxa does not guarantee realised savings and does not claim recovered cash.",
  ],
  [
    "It cannot judge what it was not given",
    "If the contract, purchase order, credit note or bank confirmation is not in the file, the finding stays a review signal rather than a conclusion.",
  ],
  [
    "It does not make the final call",
    "Whether an expense was personal, whether a price rise was agreed or whether a duplicate was already credited is a decision a person makes.",
  ],
];

const companyFacts: Array<[string, string]> = [
  ["Company", "Effluxa, a product by NeedAIHelp"],
  ["Location", "Belgrade, Serbia"],
  ["Founder", "Bosko Vasiljevic, founder and CEO"],
  ["Product", "AI financial leak audit web app"],
  ["Inputs", "PDF, CSV, XLSX and XLS, including DATEV and FEC exports"],
  ["Method", "AI extraction plus 32 deterministic control rules"],
  ["Languages", "English, German and Dutch for the interface, reports and emails"],
];

const plans: Array<{ name: string; price: string; note: string }> = [
  {
    name: "Free check",
    price: "€0",
    note: "One file, no account required. A ranked, evidence-linked screen.",
  },
  {
    name: "Full AI Audit",
    price: "€149 per file",
    note: "The full report and PDF export for one file.",
  },
  {
    name: "Pro",
    price: "€99/month or €990/year",
    note: "Unlimited audits of your own files, report downloads, period comparison and priority processing.",
  },
  {
    name: "Agency",
    price: "€399/month",
    note: "Client workspaces, team seats and white-label client reviews.",
  },
  {
    name: "Partner credits",
    price: "€395 / €750 / €1,750",
    note: "Credit packs for 5, 10 and 25 client reviews. Typical firm billing is €199–€399 per client review.",
  },
];

export default function AboutPage() {
  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "980px", margin: "0 auto", padding: "32px 24px 70px" }}>
        <PublicHeader />

        <div style={{ maxWidth: "820px", marginTop: "52px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>Company</div>
          <h1
            className="landing-hero-title"
            style={{ marginTop: "14px", fontSize: "50px", lineHeight: 1.05, letterSpacing: "-1.8px", fontWeight: 950 }}
          >
            About Effluxa
          </h1>
          <p style={{ marginTop: "18px", fontSize: "18px", lineHeight: 1.7, color: "#cbd5e1" }}>
            Effluxa is an AI financial leak audit for finance teams, fractional CFOs and accounting firms. It reads the
            files a business already has — an accounts payable ledger, payment run, bank export or management pack — and
            returns a ranked list of leakage signals, each tied to the row or page it came from.
          </p>
          <p style={{ marginTop: "14px", fontSize: "18px", lineHeight: 1.7, color: "#cbd5e1" }}>
            It is built by NeedAIHelp in Belgrade, Serbia. The product exists because leakage rarely announces itself:
            it hides in duplicated rows, quiet price increases and subscriptions nobody owns. Effluxa brings those rows
            forward with the evidence attached, so a person can decide what is real.
          </p>
        </div>

        <div style={{ marginTop: "46px", maxWidth: "820px" }}>
          <h2 style={{ fontSize: "30px", lineHeight: 1.15, letterSpacing: "-0.9px", fontWeight: 950 }}>
            Leakage rarely announces itself
          </h2>
          <p style={{ marginTop: "12px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Accounts payable leakage shows up in patterns, not single rows. A duplicate invoice can carry a different
            reference, a price rise can be small enough to pass review, and a split invoice looks ordinary until it is
            compared with its neighbours. These are the five patterns at the centre of an Effluxa review. Each one is a
            signal to check, not a conclusion.
          </p>
        </div>

        <div className="home-tools" style={{ marginTop: "20px" }}>
          {leakageTypes.map(([title, body]) => (
            <div key={title} className="home-tool-card" style={{ cursor: "default" }}>
              <div className="home-tool-title">{title}</div>
              <p>{body}</p>
            </div>
          ))}
        </div>

        <p style={{ marginTop: "18px", color: "#94a3b8", lineHeight: 1.7, fontSize: "14.5px", maxWidth: "820px" }}>
          Each of these can be legitimate: a duplicate may already be credited, a price rise may be agreed, a bank
          change may be genuine. That is why Effluxa returns evidence rather than a verdict.
        </p>

        <div
          className="dash-card"
          style={{ marginTop: "30px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Who builds Effluxa</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Effluxa is designed, built and operated by NeedAIHelp, a Belgrade-based company that builds applied AI tools
            for finance teams. The founder is Bosko Vasiljevic.
          </p>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            The working premise is simple: finance teams already have the evidence in their exports, PDFs and ledgers.
            What they lack is the time to read every row and compare it with the one before. Effluxa does that reading,
            applies a fixed rule set and brings the rows worth a human&apos;s attention to the top.
          </p>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            The rule set, the evidence standard and the data-handling rules are published so a finance professional can
            check them before uploading a file — including a client file.
          </p>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Why evidence comes first</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            A report is only useful if a finance professional can check it. Every Effluxa finding therefore carries the
            same five pieces of evidence:
          </p>
          <ul style={{ marginTop: "12px", paddingLeft: "20px", color: "#cbd5e1", lineHeight: 1.8 }}>
            {evidenceFields.map(([label, body]) => (
              <li key={label}>
                <strong style={{ color: "#f8fafc" }}>{label}</strong> — {body}
              </li>
            ))}
          </ul>
          <p style={{ marginTop: "14px", color: "#cbd5e1", lineHeight: 1.7 }}>
            A finding is a review signal, not an accusation. Whether an expense was personal, whether a price rise was
            agreed or whether a duplicate was already credited is a decision a person makes. The report keeps potential
            exposure and estimated opportunity separate from confirmed loss or realised savings, and each finding can be
            marked true, false, unclear or acted on. That mark stays with the report.
          </p>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            The output is a shortlist for review, not a verdict about a vendor or an employee.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px" }}>
            <Link href="/sample-audit" className="instant-ghost">See how a finding is laid out</Link>
            <Link href="/methodology" className="instant-ghost">Read the methodology and limits</Link>
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>How the audit works</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Effluxa keeps reading and deciding separate. The language model reads the file; the deterministic rules
            decide the findings. A rule either matches the extracted records or it does not, and every match has to
            carry evidence.
          </p>
          <ol style={{ marginTop: "12px", paddingLeft: "22px", color: "#cbd5e1", lineHeight: 1.75 }}>
            <li style={{ marginTop: "10px" }}>
              <strong style={{ color: "#f8fafc" }}>Upload one file.</strong> An accounts payable ledger, payment run,
              bank export, expense export or management pack, as PDF, CSV, XLSX or XLS. DATEV and FEC exports are
              supported. One file is enough to start; a fuller pack gives a stronger result.
            </li>
            <li style={{ marginTop: "10px" }}>
              <strong style={{ color: "#f8fafc" }}>AI extraction.</strong> The file is parsed into structured records:
              vendors, dates, references, amounts and line items. When extraction is incomplete, the report is labelled
              as limited data and you are told what to upload instead. A limited report is never presented as a clean
              result.
            </li>
            <li style={{ marginTop: "10px" }}>
              <strong style={{ color: "#f8fafc" }}>32 deterministic control rules.</strong> The rules compare records
              across the file and surface duplicate and split payments, vendor price increases, bank-detail changes,
              overlapping software, vendor concentration, payroll and expense exceptions, inventory issues, and
              receivable and cash-pressure signals.
            </li>
            <li style={{ marginTop: "10px" }}>
              <strong style={{ color: "#f8fafc" }}>A ranked report.</strong> Each finding states the amount at stake,
              the source, the calculation basis, a confidence level and a recommended action. The report includes a
              leakage score, risk level, executive and CFO summaries, quick wins and a PDF export.
            </li>
          </ol>
          <p style={{ marginTop: "14px", color: "#cbd5e1", lineHeight: 1.7 }}>
            The interface, reports and emails are available in English, German and Dutch.
          </p>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>What Effluxa does not do</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Effluxa is deliberately narrow. These limits are part of the product, not footnotes.
          </p>
          <div style={{ display: "grid", gap: "14px", marginTop: "14px" }}>
            {limits.map(([title, body]) => (
              <div key={title} style={{ borderTop: "1px solid rgba(148,163,184,0.12)", paddingTop: "12px" }}>
                <div style={{ fontWeight: 800, fontSize: "14.5px" }}>{title}</div>
                <p style={{ marginTop: "4px", color: "#94a3b8", lineHeight: 1.65, fontSize: "14px" }}>{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Company facts</h2>
          <div
            style={{
              display: "grid",
              gap: "16px 28px",
              marginTop: "16px",
              gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            }}
          >
            {companyFacts.map(([label, value]) => (
              <div key={label}>
                <div style={{ fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "#94a3b8" }}>
                  {label}
                </div>
                <div style={{ marginTop: "3px", color: "#e2e8f0", fontSize: "14.5px", lineHeight: 1.6 }}>{value}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px" }}>
            <a href="mailto:support@effluxa.com" className="instant-ghost">support@effluxa.com</a>
            <a
              href="https://www.linkedin.com/showcase/effluxa/"
              className="instant-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Effluxa on LinkedIn
            </a>
            <Link href="/security" className="instant-ghost">Security and data handling</Link>
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Ways to use Effluxa</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Start with a free check on one file. Paid plans cover full reports, ongoing reviews and client work. All
            prices are in EUR.
          </p>
          <div style={{ display: "grid", gap: "14px", marginTop: "16px" }}>
            {plans.map((plan) => (
              <div key={plan.name} style={{ borderTop: "1px solid rgba(148,163,184,0.12)", paddingTop: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px 18px", flexWrap: "wrap", alignItems: "baseline" }}>
                  <div style={{ fontWeight: 900, fontSize: "15.5px" }}>{plan.name}</div>
                  <div style={{ color: "#c7d2fe", fontWeight: 800, fontSize: "14px" }}>{plan.price}</div>
                </div>
                <p style={{ marginTop: "4px", color: "#94a3b8", lineHeight: 1.65, fontSize: "14px" }}>{plan.note}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px" }}>
            <Link href="/instant" className="instant-ghost">Run a free check</Link>
            <Link href="/partners/white-label" className="instant-ghost">Partner credit packs</Link>
            <Link href="/#pricing" className="instant-ghost">Current plans and terms</Link>
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "26px", background: "rgba(37,99,235,0.10)", border: "1px solid rgba(129,140,248,0.45)" }}
        >
          <div style={{ fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "#c7d2fe" }}>
            Next step
          </div>
          <h2 style={{ fontSize: "26px", fontWeight: 950, marginTop: "10px" }}>See the evidence for yourself</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Run one file through the free check, or read the sample report first. The methodology and security pages set
            out the rule set, the evidence standard and the data-handling rules in full.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px", alignItems: "center" }}>
            <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "14px 20px" }}>
              Run a free check
            </Link>
            <Link href="/sample-audit" className="instant-ghost">See the sample report</Link>
            <Link href="/methodology" className="instant-ghost">How the audit works</Link>
            <Link href="/partners/white-label" className="instant-ghost">White-label for firms</Link>
            <Link href="/security" className="instant-ghost">Security and data handling</Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <PublicFooter />
    </main>
  );
}
