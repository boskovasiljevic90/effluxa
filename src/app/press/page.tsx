import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

export const metadata: Metadata = {
  title: "Press and media kit | Effluxa",
  description:
    "Boilerplate, key facts, founder bio, brand assets, citation guidance and press contact for Effluxa, an AI financial leak audit by NeedAIHelp.",
  alternates: { canonical: "https://www.effluxa.com/press" },
  openGraph: {
    title: "Press and media kit",
    description:
      "Boilerplate, key facts, founder bio, brand assets, citation guidance and press contact for Effluxa, an AI financial leak audit by NeedAIHelp.",
    url: "https://www.effluxa.com/press",
    siteName: "Effluxa",
    locale: "en_US",
    type: "website",
  },
};

const pressJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.effluxa.com/press#webpage",
    url: "https://www.effluxa.com/press",
    name: "Press and media kit",
    description:
      "Boilerplate, key facts, founder bio, brand assets, citation guidance and press contact for Effluxa, an AI financial leak audit by NeedAIHelp.",
    inLanguage: "en",
    isPartOf: { "@id": "https://www.effluxa.com/#website" },
    about: { "@id": "https://www.effluxa.com/#organization" },
    publisher: { "@id": "https://www.effluxa.com/#organization" },
    breadcrumb: { "@id": "https://www.effluxa.com/press#breadcrumb" },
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
    "@id": "https://www.effluxa.com/press#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.effluxa.com/" },
      { "@type": "ListItem", position: 2, name: "Press", item: "https://www.effluxa.com/press" },
    ],
  },
];

const boilerplate50 =
  "Effluxa is an AI financial leak audit reviewing accounts payable ledgers, payment runs, bank exports and management packs for duplicate payments, vendor overcharging, overlapping software and wasted spend. Every finding carries source evidence and a calculation basis. Effluxa is a NeedAIHelp product and a screening review, not an audit opinion.";

const boilerplate120 =
  "Effluxa is an AI financial leak audit built for SMEs, fractional CFOs, bookkeeping and accounting firms, and consultants. It reviews an accounts payable ledger, payment run, bank export or management pack, extracts structured records with AI, and applies 32 deterministic control rules to find duplicate and split invoices, vendor price increases, overlapping software subscriptions, bank-detail changes and other exceptions. Every finding carries the amount at stake, the source row or page, the calculation basis, a confidence level and a recommended action, so a finance professional can confirm or dismiss it. Effluxa is a product by NeedAIHelp, based in Belgrade, Serbia, and is available in English, German and Dutch. It is a screening review, not an audit opinion; no guaranteed savings.";

const keyFacts: Array<{ label: string; value: ReactNode }> = [
  {
    label: "Company",
    value: "Effluxa, a product by NeedAIHelp, based in Belgrade, Serbia.",
  },
  {
    label: "Founder",
    value: "Bosko Vasiljevic, founder and CEO.",
  },
  {
    label: "Product",
    value:
      "AI financial leak audit web app. Upload an accounts payable ledger, payment run, bank export or management pack and receive a ranked, evidence-linked report.",
  },
  {
    label: "Formats",
    value: "PDF, CSV, XLSX and XLS, including DATEV and FEC exports.",
  },
  {
    label: "Method",
    value:
      "AI extraction plus 32 deterministic control rules. Every finding carries the source row or page, the calculation basis, a confidence level and a recommended action.",
  },
  {
    label: "Pricing",
    value: (
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "6px" }}>
        <li>Free check — one file, no account required.</li>
        <li>Full AI Audit — €149 per file.</li>
        <li>Pro — €99 per month or €990 per year.</li>
        <li>Agency — €399 per month, with client workspaces, team seats and white-label reports.</li>
        <li>
          Partner credits — €395 for 5 client reviews, €750 for 10, €1,750 for 25. Typical firm billing is €199–€399
          per client review.
        </li>
      </ul>
    ),
  },
  {
    label: "Languages",
    value: "English, German and Dutch for the interface, reports and emails.",
  },
  {
    label: "Limits",
    value:
      "A screening review with evidence, not an audit opinion or legal, tax or accounting advice. Findings are review signals that require human verification, and Effluxa does not guarantee savings.",
  },
  {
    label: "Website",
    value: (
      <a href="https://www.effluxa.com" style={{ color: "#93c5fd", fontWeight: 700 }}>
        https://www.effluxa.com
      </a>
    ),
  },
  {
    label: "Press contact",
    value: (
      <a href="mailto:support@effluxa.com" style={{ color: "#93c5fd", fontWeight: 700 }}>
        support@effluxa.com
      </a>
    ),
  },
];

const founderBio =
  "Bosko Vasiljevic is the founder and CEO of Effluxa, a product by NeedAIHelp. He builds applied AI tools for finance teams. Effluxa screens accounts payable ledgers, payment runs, bank exports and management packs for duplicate payments, vendor overcharging and wasted spend, with source evidence behind every finding. The company is based in Belgrade, Serbia.";

const citationLine =
  "Effluxa is an AI financial leak audit that finds duplicate payments, vendor overcharging and wasted spend in accounts payable files, with source evidence for every finding; it is a screening review, not an audit opinion.";

const usageNotes: Array<[string, string]> = [
  [
    "No guaranteed savings",
    "Potential savings in an Effluxa report are estimates. The product does not guarantee realised savings, recovered cash or a financial return.",
  ],
  [
    "Label sample figures as synthetic",
    "The sample report and the screenshot above use synthetic data and are marked 'Illustrative sample only'. Do not present them as a customer result.",
  ],
  [
    "Keep the scope accurate",
    "Effluxa is a screening review with evidence, not an audit opinion and not legal, tax or accounting advice. Findings are review signals that require human verification.",
  ],
  [
    "Use the brand assets as supplied",
    "Do not recolour, stretch, crop or combine them with other marks, and do not use them to imply endorsement or partnership.",
  ],
  [
    "Check prices before publishing",
    "Prices are in EUR and plans can change. Confirm current plans and terms on the pricing section of the site.",
  ],
];

type BrandAsset = {
  title: string;
  fileName: string;
  usage: string;
  dimensions: string;
  png: string;
  svg: string;
  preview: string;
  previewBackground: string;
  previewHeight: string;
  alt: string;
};

const brandAssets: BrandAsset[] = [
  {
    title: "Wordmark",
    fileName: "effluxa-wordmark.png",
    usage: "For dark backgrounds.",
    dimensions: "520 × 120 px",
    png: "/brand/effluxa-wordmark.png",
    svg: "/brand/effluxa-wordmark.svg",
    preview: "/brand/effluxa-wordmark.svg",
    previewBackground: "#334155",
    previewHeight: "48px",
    alt: "Effluxa wordmark for dark backgrounds",
  },
  {
    title: "Wordmark, light",
    fileName: "effluxa-wordmark-light.png",
    usage: "For light backgrounds.",
    dimensions: "520 × 120 px",
    png: "/brand/effluxa-wordmark-light.png",
    svg: "/brand/effluxa-wordmark-light.svg",
    preview: "/brand/effluxa-wordmark-light.svg",
    previewBackground: "#e2e8f0",
    previewHeight: "48px",
    alt: "Effluxa wordmark for light backgrounds",
  },
  {
    title: "Mark",
    fileName: "effluxa-mark.png",
    usage: "App mark for dark surfaces and square placements.",
    dimensions: "512 × 512 px",
    png: "/brand/effluxa-mark.png",
    svg: "/brand/effluxa-mark.svg",
    preview: "/brand/effluxa-mark.svg",
    previewBackground: "#334155",
    previewHeight: "72px",
    alt: "Effluxa app mark for dark surfaces",
  },
  {
    title: "Mark, light",
    fileName: "effluxa-mark-light.png",
    usage: "App mark for light surfaces and square placements.",
    dimensions: "512 × 512 px",
    png: "/brand/effluxa-mark-light.png",
    svg: "/brand/effluxa-mark-light.svg",
    preview: "/brand/effluxa-mark-light.svg",
    previewBackground: "#e2e8f0",
    previewHeight: "72px",
    alt: "Effluxa app mark for light surfaces",
  },
];

export default function PressPage() {
  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "980px", margin: "0 auto", padding: "32px 24px 70px" }}>
        <PublicHeader />

        <div style={{ maxWidth: "820px", marginTop: "52px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>For journalists and analysts</div>
          <h1
            className="landing-hero-title"
            style={{ marginTop: "14px", fontSize: "50px", lineHeight: 1.05, letterSpacing: "-1.8px", fontWeight: 950 }}
          >
            Press and media kit
          </h1>
          <p style={{ marginTop: "18px", fontSize: "18px", lineHeight: 1.7, color: "#cbd5e1" }}>
            Resources for journalists, analysts and partners writing about Effluxa. The boilerplate, key facts, founder
            bio and citation line below are ready to use; the usage notes at the end cover what to avoid. For interviews
            or anything else, email{" "}
            <a href="mailto:support@effluxa.com" style={{ color: "#93c5fd", fontWeight: 800 }}>
              support@effluxa.com
            </a>
            .
          </p>
          <p style={{ marginTop: "12px", fontSize: "15px", lineHeight: 1.7, color: "#94a3b8" }}>
            Effluxa is a screening review with evidence, not an audit opinion. Every figure in the sample report and
            screenshot is synthetic.
          </p>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "34px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Boilerplate</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Two lengths of company description. The short version fits a brief or a caption; the longer version fits a
            company note or an article footer.
          </p>
          <div style={{ marginTop: "18px", paddingLeft: "18px", borderLeft: "3px solid rgba(129,140,248,0.55)" }}>
            <div style={{ fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "#a5b4fc" }}>
              50 words
            </div>
            <p style={{ marginTop: "8px", fontSize: "16.5px", lineHeight: 1.7, color: "#e2e8f0" }}>{boilerplate50}</p>
          </div>
          <div style={{ marginTop: "22px", paddingLeft: "18px", borderLeft: "3px solid rgba(129,140,248,0.55)" }}>
            <div style={{ fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "#a5b4fc" }}>
              120 words
            </div>
            <p style={{ marginTop: "8px", fontSize: "16.5px", lineHeight: 1.7, color: "#e2e8f0" }}>{boilerplate120}</p>
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Key facts</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            The facts below are the ones to check before publishing. Prices are in EUR.
          </p>
          <div style={{ marginTop: "14px" }}>
            <table
              aria-label="Effluxa key facts"
              style={{ width: "100%", tableLayout: "fixed", borderCollapse: "collapse", textAlign: "left" }}
            >
              <tbody>
                {keyFacts.map((fact) => (
                  <tr key={fact.label}>
                    <th
                      scope="row"
                      style={{
                        width: "110px",
                        verticalAlign: "top",
                        padding: "12px 14px 12px 0",
                        borderTop: "1px solid rgba(148,163,184,0.14)",
                        color: "#94a3b8",
                        fontSize: "13px",
                        fontWeight: 800,
                      }}
                    >
                      {fact.label}
                    </th>
                    <td
                      style={{
                        verticalAlign: "top",
                        padding: "12px 0",
                        borderTop: "1px solid rgba(148,163,184,0.14)",
                        color: "#e2e8f0",
                        fontSize: "14.5px",
                        lineHeight: 1.65,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {fact.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Founder bio</h2>
          <div style={{ marginTop: "14px", fontSize: "17px", fontWeight: 900 }}>Bosko Vasiljevic</div>
          <div style={{ marginTop: "2px", color: "#94a3b8", fontSize: "13.5px" }}>Founder and CEO, Effluxa</div>
          <p style={{ marginTop: "12px", color: "#cbd5e1", lineHeight: 1.75, fontSize: "15.5px", maxWidth: "760px" }}>
            {founderBio}
          </p>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Product preview and sample report</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            The sample report shows how an Effluxa review is structured: a leakage score, risk level, potential savings
            estimate, key findings and recommended actions. Every figure in the sample is synthetic and labelled as
            illustrative.
          </p>
          <a
            href="https://www.effluxa.com/sample-audit"
            style={{ display: "block", marginTop: "16px", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(148,163,184,0.28)" }}
          >
            <img
              src="/brand/report-preview.jpg"
              alt="Illustrative sample Effluxa audit report showing a leakage score, risk level, potential savings, key findings and recommended actions."
              style={{ display: "block", width: "100%", height: "auto" }}
              loading="lazy"
            />
          </a>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "14px", alignItems: "center" }}>
            <a href="https://www.effluxa.com/sample-audit" className="instant-ghost">
              Open the sample report
            </a>
            <span style={{ color: "#64748b", fontSize: "13px", lineHeight: 1.6 }}>
              Illustrative sample only. Synthetic figures, not a customer result.
            </span>
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Brand assets</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Use the wordmark for editorial mentions and the mark for square placements. Keep clear space around the logo
            and do not recolour, stretch or crop it. Previews show the SVG versions; PNG and SVG downloads are linked on
            each card.
          </p>
          <div
            style={{
              display: "grid",
              gap: "16px",
              marginTop: "18px",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
            }}
          >
            {brandAssets.map((asset) => (
              <div
                key={asset.fileName}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px",
                  border: "1px solid rgba(148,163,184,0.2)",
                  background: "rgba(255,255,255,0.03)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "112px",
                    padding: "20px",
                    background: asset.previewBackground,
                  }}
                >
                  <img
                    src={asset.preview}
                    alt={asset.alt}
                    style={{ display: "block", height: asset.previewHeight, width: "auto", maxWidth: "100%" }}
                    loading="lazy"
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "16px 18px 18px" }}>
                  <div style={{ fontWeight: 900, fontSize: "15px" }}>{asset.title}</div>
                  <p style={{ marginTop: "4px", color: "#94a3b8", fontSize: "13px", lineHeight: 1.55 }}>{asset.usage}</p>
                  <div style={{ marginTop: "6px", color: "#64748b", fontSize: "12px", lineHeight: 1.5 }}>
                    {asset.dimensions} · {asset.fileName}
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "auto", paddingTop: "12px" }}>
                    <a href={asset.png} download className="instant-ghost" style={{ padding: "9px 14px", fontSize: "13px" }}>
                      Download PNG
                    </a>
                    <a href={asset.svg} download className="instant-ghost" style={{ padding: "9px 14px", fontSize: "13px" }}>
                      Download SVG
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>How to cite Effluxa</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Use this one-line description when citing Effluxa in an article, report or directory listing:
          </p>
          <div
            style={{
              marginTop: "14px",
              padding: "16px 18px",
              borderRadius: "14px",
              background: "rgba(99,102,241,0.12)",
              border: "1px solid rgba(129,140,248,0.35)",
            }}
          >
            <p style={{ fontSize: "16px", lineHeight: 1.7, color: "#e2e8f0" }}>{citationLine}</p>
          </div>
          <p style={{ marginTop: "12px", color: "#94a3b8", lineHeight: 1.7, fontSize: "14px" }}>
            When linking, use the canonical site at{" "}
            <a href="https://www.effluxa.com" style={{ color: "#93c5fd", fontWeight: 800 }}>
              https://www.effluxa.com
            </a>
            . For method detail, link the{" "}
            <Link href="/methodology" style={{ color: "#93c5fd", fontWeight: 800 }}>
              methodology page
            </Link>{" "}
            or the{" "}
            <Link href="/sample-audit" style={{ color: "#93c5fd", fontWeight: 800 }}>
              sample report
            </Link>
            . Keep the final clause: it is the difference between a screening review and an audit opinion.
          </p>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Usage notes</h2>
          <ul style={{ marginTop: "12px", paddingLeft: "20px", color: "#cbd5e1", lineHeight: 1.8 }}>
            {usageNotes.map(([title, body]) => (
              <li key={title}>
                <strong style={{ color: "#f8fafc" }}>{title}.</strong> {body}
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px" }}>
            <Link href="/#pricing" className="instant-ghost">Current plans and terms</Link>
          </div>
        </div>

        <div
          className="dash-card"
          style={{ marginTop: "26px", background: "rgba(37,99,235,0.10)", border: "1px solid rgba(129,140,248,0.45)" }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>Press contact</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
            For interviews, product walkthroughs or assets in another format, email{" "}
            <a href="mailto:support@effluxa.com" style={{ color: "#93c5fd", fontWeight: 800 }}>
              support@effluxa.com
            </a>
            . Effluxa is a product by NeedAIHelp, Belgrade, Serbia.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "16px", alignItems: "center" }}>
            <a href="mailto:support@effluxa.com" className="primary-button" style={{ display: "inline-flex", padding: "14px 20px" }}>
              Email the press contact
            </a>
            <a
              href="https://www.linkedin.com/showcase/effluxa/"
              className="instant-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Effluxa on LinkedIn
            </a>
            <Link href="/about" className="instant-ghost">About Effluxa</Link>
            <Link href="/methodology" className="instant-ghost">Methodology and limits</Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pressJsonLd) }}
      />

      <PublicFooter />
    </main>
  );
}
