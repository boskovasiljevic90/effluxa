import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { getUiLocale } from "@/lib/locale.server";
import { TOOL_COPY } from "@/lib/i18n/tools";

export const metadata: Metadata = {
  title: "Free finance file tools — duplicate invoices, vendor prices, leakage | Effluxa",
  description:
    "Free browser tools for finance teams: duplicate invoice finder, vendor price increase checker, software overlap scanner and a financial file leakage check. No account, nothing uploaded.",
  alternates: { canonical: "https://www.effluxa.com/tools" },
  openGraph: {
    title: "Free finance file tools — duplicate invoices, vendor prices, leakage",
    description: "Free browser tools for finance teams: duplicate invoice finder, vendor price increase checker, software overlap scanner and a financial file leakage check. No account, nothing uploaded.",
    url: "https://www.effluxa.com/tools",
    siteName: "Effluxa",
    locale: "en_US",
    type: "website",
  },
};

export default function ToolsPage() {
  const locale = getUiLocale();
  const copy = TOOL_COPY[locale];
  const tools = [
    { href: "/tools/duplicate-invoice-finder", ...copy.duplicate.card },
    { href: "/tools/vendor-price-creep-checker", ...copy.price.card },
    { href: "/tools/software-overlap-scanner", ...copy.overlap.card },
    { href: "/instant", ...copy.instant },
    { href: "/sample-audit", ...copy.sample },
  ];

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1060px", margin: "0 auto", padding: "32px 24px 70px" }}>
        <PublicHeader locale={locale} />

        <div style={{ maxWidth: "760px", marginTop: "54px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>{copy.indexEyebrow}</div>
          <h1 className="landing-hero-title" style={{ marginTop: "14px", fontSize: "54px", lineHeight: 1.04, letterSpacing: "-2px", fontWeight: 950 }}>
            {copy.indexTitle}
          </h1>
          <p style={{ marginTop: "18px", fontSize: "19px", lineHeight: 1.65, color: "#cbd5e1" }}>{copy.indexLead}</p>
        </div>

        <div style={{ marginTop: "38px", display: "grid", gap: "18px", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              style={{
                display: "block",
                padding: "26px",
                borderRadius: "20px",
                border: "1px solid rgba(148,163,184,0.22)",
                background: "rgba(255,255,255,0.045)",
                textDecoration: "none",
                color: "#f8fafc",
              }}
            >
              <div style={{ fontSize: "12px", fontWeight: 800, color: "#93c5fd", letterSpacing: "0.5px", textTransform: "uppercase" }}>{tool.tag}</div>
              <div style={{ marginTop: "10px", fontSize: "21px", fontWeight: 900 }}>{tool.name}</div>
              <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.65, fontSize: "14.5px" }}>{tool.body}</p>
              <div style={{ marginTop: "16px", color: "#93c5fd", fontWeight: 800 }}>{copy.duplicate.cta} →</div>
            </Link>
          ))}
        </div>
      </section>
      <PublicFooter locale={locale} />
    </main>
  );
}
