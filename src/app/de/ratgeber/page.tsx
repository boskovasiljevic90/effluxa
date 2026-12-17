import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import LocaleHtmlLang from "@/components/LocaleHtmlLang";
import { DE_GUIDES } from "@/content/deGuides";

export const metadata: Metadata = {
  title: "Ratgeber: Finanzleckage und doppelte Rechnungen | Effluxa",
  description:
    "Praxisratgeber für Buchhaltung und Finanzteams: doppelte Rechnungen finden, Finanzleckagen prüfen und Befunde mit Belegen bewerten.",
  alternates: { canonical: "https://www.effluxa.com/de/ratgeber" },
  openGraph: {
    title: "Ratgeber: Finanzleckage und doppelte Rechnungen",
    description: "Praxisratgeber für Buchhaltung und Finanzteams: doppelte Rechnungen finden und Finanzleckagen prüfen.",
    url: "https://www.effluxa.com/de/ratgeber",
    siteName: "Effluxa",
    locale: "de_DE",
    type: "website",
  },
};

export default function DeRatgeberHub() {
  const guides = Object.values(DE_GUIDES);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Ratgeber: Finanzleckage und doppelte Rechnungen",
    inLanguage: "de",
    url: "https://www.effluxa.com/de/ratgeber",
    hasPart: guides.map((g) => ({
      "@type": "Article",
      headline: g.h1,
      url: `https://www.effluxa.com/de/ratgeber/${g.slug}`,
    })),
  };

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <LocaleHtmlLang lang="de" />
      <section style={{ maxWidth: "980px", margin: "0 auto", padding: "32px 24px 80px" }}>
        <PublicHeader locale="de" />
        <nav style={{ marginTop: "34px", fontSize: "14px", color: "#94a3b8" }}>
          <Link href="/de" style={{ color: "#93c5fd" }}>Startseite</Link> / Ratgeber
        </nav>
        <div style={{ marginTop: "22px", maxWidth: "760px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>Ratgeber</div>
          <h1 className="landing-hero-title" style={{ marginTop: "12px", fontSize: "48px", lineHeight: 1.05, letterSpacing: "-1.8px", fontWeight: 950 }}>
            Finanzleckagen in Kundendateien finden
          </h1>
          <p style={{ marginTop: "16px", fontSize: "18px", lineHeight: 1.7, color: "#cbd5e1" }}>
            Konkrete Prüfschritte für Kreditoren, Buchhaltung und Kanzleien — mit Belegen statt Vermutungen.
          </p>
        </div>
        <div style={{ marginTop: "30px", display: "grid", gap: "16px" }}>
          {guides.map((g) => (
            <Link key={g.slug} href={`/de/ratgeber/${g.slug}`} style={{ display: "block", padding: "24px 26px", borderRadius: "20px", border: "1px solid rgba(148,163,184,0.22)", background: "rgba(255,255,255,0.045)", textDecoration: "none", color: "#f8fafc" }}>
              <div style={{ fontSize: "21px", fontWeight: 900 }}>{g.h1}</div>
              <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.65 }}>{g.description}</p>
              <div style={{ marginTop: "12px", color: "#93c5fd", fontWeight: 800 }}>Ratgeber lesen →</div>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: "34px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "14px 22px" }}>Kostenlose Prüfung starten</Link>
          <Link href="/de/sample-audit" className="instant-ghost">Beispielbericht ansehen</Link>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PublicFooter locale="de" />
      </section>
    </main>
  );
}
