import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { getUiLocale } from "@/lib/locale.server";
import { TOOL_COPY } from "@/lib/i18n/tools";
import DuplicateInvoiceFinderClient from "./DuplicateInvoiceFinderClient";

export const metadata: Metadata = {
  title: "Free duplicate invoice finder — check a ledger in your browser | Effluxa",
  description:
    "Upload an invoice or payment ledger CSV and find exact and near-duplicate invoices instantly. Runs entirely in your browser — no upload, no account, no AI.",
  alternates: { canonical: "https://www.effluxa.com/tools/duplicate-invoice-finder" },
  openGraph: {
    title: "Free duplicate invoice finder | Effluxa",
    description:
      "Find exact and near-duplicate invoices in a CSV ledger. Local, private, free.",
    url: "https://www.effluxa.com/tools/duplicate-invoice-finder",
    siteName: "Effluxa",
    type: "website",
  },
};


export default function Page() {
  const locale = getUiLocale();
  const copy = TOOL_COPY[locale].duplicate;
  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1060px", margin: "0 auto", padding: "32px 24px 60px" }}>
        <PublicHeader locale={locale} />

        <div style={{ maxWidth: "820px", marginTop: "52px" }}>
          <div
            style={{
              display: "inline-flex",
              padding: "9px 16px",
              borderRadius: "999px",
              background: "rgba(37,99,235,0.18)",
              color: "#c7d2fe",
              fontWeight: 800,
              border: "1px solid rgba(129,140,248,0.42)",
            }}
          >
            {copy.badge}
          </div>

          <h1 className="landing-hero-title" style={{ marginTop: "22px", fontSize: "56px", lineHeight: 1.03, letterSpacing: "-2px", fontWeight: 950 }}>
            {copy.title}
          </h1>

          <p style={{ marginTop: "20px", fontSize: "19px", lineHeight: 1.65, color: "#cbd5e1" }}>
            {copy.lead}
          </p>
        </div>

        <div style={{ marginTop: "36px" }}>
          <DuplicateInvoiceFinderClient locale={locale} />
        </div>

        <div style={{ marginTop: "60px" }}>
          <h2 style={{ fontSize: "30px", fontWeight: 950 }}>{locale === "de" ? "So prüfen Sie das Ergebnis" : locale === "nl" ? "Zo beoordeelt u het resultaat" : "How to review the result"}</h2>
          <div style={{ marginTop: "20px", display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
            {copy.steps.map(([title, body], index) => (
              <div key={title} style={{ padding: "22px", borderRadius: "20px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.2)" }}>
                <div style={{ fontWeight: 950, color: "#c7d2fe" }}>0{index + 1}</div>
                <div style={{ fontWeight: 900, marginTop: "8px" }}>{title}</div>
                <p style={{ color: "#94a3b8", marginTop: "8px", lineHeight: 1.65 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "44px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
          <Link href="/resources/duplicate-invoice-audit" className="instant-ghost">{locale === "de" ? "Vollständige Checkliste für doppelte Rechnungen lesen" : locale === "nl" ? "Volledige checklist dubbele facturen lezen" : "Read the full duplicate-invoice checklist"}</Link>
          <Link href="/instant" className="instant-ghost">
            {locale === "de" ? "KI-Prüfung für die ganze Datei starten" : locale === "nl" ? "AI-controle op het hele bestand starten" : "Run an AI screen on the whole file"}
          </Link>
        </div>
      
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                name: copy.card?.name || "Duplicate invoice finder",
                url: "https://www.effluxa.com/tools/duplicate-invoice-finder",
                applicationCategory: "FinanceApplication",
                operatingSystem: "Any (browser)",
                browserRequirements: "Runs entirely in the browser; no upload",
                description: copy.lead,
                offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", name: "Free tool" },
                isPartOf: { "@type": "WebSite", name: "Effluxa", url: "https://www.effluxa.com" },
              },
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: copy.title,
                description: copy.lead,
                step: copy.steps.map(([stepName, stepText], index) => ({
                  "@type": "HowToStep",
                  position: index + 1,
                  name: stepName,
                  text: stepText,
                })),
              },
            ]),
          }}
        />
</section>

      <PublicFooter locale={locale} />
    </main>
  );
}
