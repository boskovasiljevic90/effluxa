import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import LocaleHtmlLang from "@/components/LocaleHtmlLang";
import { NL_GUIDES } from "@/content/nlGuides";

export const metadata: Metadata = {
  title: "Gidsen: financiële lekken en dubbele facturen | Effluxa",
  description:
    "Praktische gidsen voor crediteuren en financiële teams: dubbele facturen vinden, financiële lekken controleren en bevindingen met bewijs beoordelen.",
  alternates: { canonical: "https://www.effluxa.com/nl/gids" },
  openGraph: {
    title: "Gidsen: financiële lekken en dubbele facturen",
    description: "Praktische gidsen voor crediteuren en financiële teams: dubbele facturen vinden en financiële lekken controleren.",
    url: "https://www.effluxa.com/nl/gids",
    siteName: "Effluxa",
    locale: "nl_NL",
    type: "website",
  },
};

export default function NlGidsHub() {
  const guides = Object.values(NL_GUIDES);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Gidsen: financiële lekken en dubbele facturen",
    inLanguage: "nl",
    url: "https://www.effluxa.com/nl/gids",
    hasPart: guides.map((g) => ({
      "@type": "Article",
      headline: g.h1,
      url: `https://www.effluxa.com/nl/gids/${g.slug}`,
    })),
  };

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <LocaleHtmlLang lang="nl" />
      <section style={{ maxWidth: "980px", margin: "0 auto", padding: "32px 24px 80px" }}>
        <PublicHeader locale="nl" />
        <nav style={{ marginTop: "34px", fontSize: "14px", color: "#94a3b8" }}>
          <Link href="/nl" style={{ color: "#93c5fd" }}>Startpagina</Link> / Gidsen
        </nav>
        <div style={{ marginTop: "22px", maxWidth: "760px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>Gidsen</div>
          <h1 className="landing-hero-title" style={{ marginTop: "12px", fontSize: "48px", lineHeight: 1.05, letterSpacing: "-1.8px", fontWeight: 950 }}>
            Financiële lekken in klantbestanden vinden
          </h1>
          <p style={{ marginTop: "16px", fontSize: "18px", lineHeight: 1.7, color: "#cbd5e1" }}>
            Concrete controlepunten voor crediteuren, boekhouding en kantoren — met bewijs in plaats van aannames.
          </p>
        </div>
        <div style={{ marginTop: "30px", display: "grid", gap: "16px" }}>
          {guides.map((g) => (
            <Link key={g.slug} href={`/nl/gids/${g.slug}`} style={{ display: "block", padding: "24px 26px", borderRadius: "20px", border: "1px solid rgba(148,163,184,0.22)", background: "rgba(255,255,255,0.045)", textDecoration: "none", color: "#f8fafc" }}>
              <div style={{ fontSize: "21px", fontWeight: 900 }}>{g.h1}</div>
              <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.65 }}>{g.description}</p>
              <div style={{ marginTop: "12px", color: "#93c5fd", fontWeight: 800 }}>Gids lezen →</div>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: "34px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "14px 22px" }}>Gratis controle starten</Link>
          <Link href="/nl/sample-audit" className="instant-ghost">Voorbeeldrapport bekijken</Link>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PublicFooter locale="nl" />
      </section>
    </main>
  );
}
