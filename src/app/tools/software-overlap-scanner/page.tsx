import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { getUiLocale } from "@/lib/locale.server";
import { TOOL_COPY } from "@/lib/i18n/tools";
import SoftwareOverlapScannerClient from "./SoftwareOverlapScannerClient";

export const metadata: Metadata = {
  title: "Free software overlap scanner — find duplicate SaaS tools | Effluxa",
  description:
    "Upload a SaaS subscription export and find overlapping tools, unused seats and spend you can review. Runs entirely in your browser, nothing uploaded.",
  alternates: { canonical: "https://www.effluxa.com/tools/software-overlap-scanner" },
  openGraph: {
    title: "Free software overlap scanner | Effluxa",
    description: "Find overlapping SaaS subscriptions and unused seats in your own export.",
    url: "https://www.effluxa.com/tools/software-overlap-scanner",
    siteName: "Effluxa",
    type: "website",
  },
};

export default function Page() {
  const locale = getUiLocale();
  const copy = TOOL_COPY[locale].overlap;
  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1060px", margin: "0 auto", padding: "32px 24px 60px" }}>
        <PublicHeader locale={locale} />

        <div style={{ maxWidth: "820px", marginTop: "52px" }}>
          <div style={{ display: "inline-flex", padding: "9px 16px", borderRadius: "999px", background: "rgba(37,99,235,0.18)", color: "#c7d2fe", fontWeight: 800, border: "1px solid rgba(129,140,248,0.42)" }}>
            {copy.badge}
          </div>

          <h1 className="landing-hero-title" style={{ marginTop: "22px", fontSize: "52px", lineHeight: 1.04, letterSpacing: "-2px", fontWeight: 950 }}>
            {copy.title}
          </h1>

          <p style={{ marginTop: "20px", fontSize: "19px", lineHeight: 1.65, color: "#cbd5e1" }}>
            {copy.lead}
          </p>
        </div>

        <div style={{ marginTop: "34px" }}>
          <SoftwareOverlapScannerClient locale={locale} />
        </div>

        <div style={{ marginTop: "44px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
          <Link href="/resources/recurring-software-spend-audit" className="instant-ghost">{locale === "de" ? "Checkliste für Softwarekosten lesen" : locale === "nl" ? "Checklist softwarekosten lezen" : "Read the software-spend checklist"}</Link>
          <Link href="/tools" className="instant-ghost">{locale === "de" ? "Alle kostenlosen Werkzeuge" : locale === "nl" ? "Alle gratis instrumenten" : "All free tools"}</Link>
        </div>
      </section>

      <PublicFooter locale={locale} />
    </main>
  );
}
