import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import LocaleHtmlLang from "@/components/LocaleHtmlLang";
import { NL_GUIDES, NL_GUIDE_SLUGS } from "@/content/nlGuides";

const SITE_URL = "https://www.effluxa.com";

type GuideMeta = {
  eyebrow: string;
  crumb: string;
  signalNav: string;
  signalHeading: string;
  signalLead: string;
};

const GUIDE_META: Record<string, GuideMeta> = {
  "dubbele-facturen-vinden": {
    eyebrow: "Gids · Crediteuren",
    crumb: "Dubbele facturen vinden",
    signalNav: "Controlepunten",
    signalHeading: "De 7 controlepunten",
    signalLead:
      "Elk controlepunt is een vraag die u op de export kunt toetsen. Een match is een controlepunt, nog geen dubbele betaling.",
  },
  "financiele-lekkage-audit": {
    eyebrow: "Gids · Financiële controle",
    crumb: "Financieel lekkage-audit",
    signalNav: "Signalen",
    signalHeading: "Zes signalen om te toetsen",
    signalLead:
      "De audit toetst 32 deterministische regels in zes gebieden. Dit zijn de signalen die daarbij het eerst opvallen.",
  },
};

const DEFAULT_META: GuideMeta = {
  eyebrow: "Gids",
  crumb: "Gids",
  signalNav: "Signalen",
  signalHeading: "Signalen om te toetsen",
  signalLead: "Elk signaal is een controlepunt, nog geen bewezen lek.",
};

type RelatedLink = { href: string; label: string; note: string };

const OTHER_GUIDE_LINKS: Record<string, RelatedLink> = {
  "dubbele-facturen-vinden": {
    href: "/nl/gids/financiele-lekkage-audit",
    label: "Financieel lekkage-audit: wat het is en wat het niet kan",
    note: "De bredere blik: welke signalen een audit opspoort en hoe u de uitkomst gebruikt.",
  },
  "financiele-lekkage-audit": {
    href: "/nl/gids/dubbele-facturen-vinden",
    label: "Dubbele facturen vinden: 7 controlepunten",
    note: "Verdieping bij een van de patronen die de audit opspoort.",
  },
};

const RELATED_LINKS: RelatedLink[] = [
  {
    href: "/instant",
    label: "Gratis controle zonder account",
    note: "Eén bestand, de drie belangrijkste bevindingen en de bron erbij.",
  },
  {
    href: "/tools",
    label: "Gratis instrumenten",
    note: "Dubbele facturen vinden, prijsontwikkeling en software-overlap in de browser.",
  },
  {
    href: "/resources/accounts-payable-audit-checklist",
    label: "Accounts payable audit checklist (EN)",
    note: "De 32 controlepunten in het Engels, gegroepeerd per controlegebied.",
  },
  {
    href: "/partners/white-label",
    label: "White-label voor kantoren",
    note: "Dezelfde controle onder uw kantoornaam; met partnercredits betaalt u € 70–79 per controle.",
  },
  {
    href: "/methodology",
    label: "Methodiek en grenzen",
    note: "Welke regels gelden, hoe bewijs wordt vastgelegd en wat de analyse niet kan.",
  },
  {
    href: "/nl",
    label: "Effluxa in het Nederlands",
    note: "Terug naar de Nederlandse startpagina.",
  },
];

const PRODUCT_FACTS: Array<[string, string]> = [
  ["Gratis controle", "Zonder account op effluxa.com/instant: één bestand en de drie belangrijkste bevindingen."],
  ["Volledige controle", "€ 149 per bestand, met volledig rapport, bewijs en PDF-export."],
  ["Pro", "€ 99 per maand of € 990 per jaar."],
  ["Agency", "€ 399 per maand: klantwerkruimtes, teamleden en white-label."],
  ["Partnercredits", "€ 395 voor 5 controles (€ 79 per stuk), € 750 voor 10 (€ 75) en € 1.750 voor 25 (€ 70)."],
  ["Kantoren", "Kantoren factureren doorgaans € 199–399 per klantcontrole; met partnercredits betaalt u € 70–79 per controle."],
  ["Talen", "Engels, Duits en Nederlands."],
];

const cardStyle: CSSProperties = {
  padding: "26px",
  borderRadius: "22px",
  background: "rgba(255,255,255,0.045)",
  border: "1px solid rgba(148,163,184,0.2)",
};

const h2Style: CSSProperties = {
  fontSize: "26px",
  lineHeight: 1.2,
  fontWeight: 900,
  letterSpacing: "-0.6px",
};

const eyebrowStyle: CSSProperties = {
  fontSize: "12px",
  fontWeight: 900,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
};

export function generateStaticParams() {
  return NL_GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const guide = NL_GUIDES[params.slug];
  if (!guide) return {};

  const pageUrl = `${SITE_URL}/nl/gids/${guide.slug}`;
  const title = `${guide.title} | Effluxa`;

  return {
    title,
    description: guide.description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title,
      description: guide.description,
      url: pageUrl,
      siteName: "Effluxa",
      locale: "nl_NL",
      type: "article",
    },
  };
}

export default function NlGuidePage({ params }: { params: { slug: string } }) {
  const guide = NL_GUIDES[params.slug];
  if (!guide) notFound();

  const pageUrl = `${SITE_URL}/nl/gids/${guide.slug}`;
  const meta = GUIDE_META[guide.slug] ?? DEFAULT_META;
  const otherGuide = OTHER_GUIDE_LINKS[guide.slug];
  const relatedLinks = otherGuide ? [otherGuide, ...RELATED_LINKS] : RELATED_LINKS;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      inLanguage: "nl",
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      author: { "@type": "Organization", name: "Effluxa", url: SITE_URL },
      publisher: { "@type": "Organization", name: "Effluxa", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "nl",
      mainEntity: guide.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startpagina", item: `${SITE_URL}/nl` },
        { "@type": "ListItem", position: 2, name: "Gidsen", item: `${SITE_URL}/nl/gids` },
        { "@type": "ListItem", position: 3, name: guide.title, item: pageUrl },
      ],
    },
  ];

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <LocaleHtmlLang lang="nl" />

      <section style={{ maxWidth: "980px", margin: "0 auto", padding: "32px 24px 70px" }}>
        <PublicHeader locale="nl" />

        <article style={{ maxWidth: "860px", marginTop: "48px" }}>
          <nav
            aria-label="Kruimelpad"
            style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", fontSize: "13px", lineHeight: 1.5, color: "#94a3b8" }}
          >
            <Link href="/nl" style={{ color: "#c7d2fe", fontWeight: 700 }}>
              Startpagina
            </Link>
            <span aria-hidden="true">/</span>
            <span>Gidsen</span>
            <span aria-hidden="true">/</span>
            <span style={{ color: "#cbd5e1" }}>{meta.crumb}</span>
          </nav>

          <header style={{ marginTop: "30px" }}>
            <div className="eyebrow" style={eyebrowStyle}>
              {meta.eyebrow}
            </div>
            <h1
              className="landing-hero-title"
              style={{ marginTop: "14px", fontSize: "48px", lineHeight: 1.06, letterSpacing: "-1.6px", fontWeight: 950 }}
            >
              {guide.h1}
            </h1>
            <p style={{ marginTop: "18px", fontSize: "18px", lineHeight: 1.7, color: "#cbd5e1", maxWidth: "780px" }}>
              {guide.intro}
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "24px" }}>
              <Link href="/instant" className="primary-button" style={{ padding: "14px 22px" }}>
                Gratis controle starten
              </Link>
              <Link href="/nl/sample-audit" className="instant-ghost">
                Voorbeeldrapport bekijken
              </Link>
            </div>
            <p style={{ marginTop: "12px", fontSize: "13.5px", lineHeight: 1.6 }}>
              Gratis controle zonder account · 32 deterministische regels · Volledige controle € 149 per bestand ·
              Voorbeeldrapport met synthetische cijfers
            </p>
            <nav
              aria-label="Inhoud van deze gids"
              style={{ marginTop: "26px", display: "flex", flexWrap: "wrap", gap: "8px" }}
            >
              {[
                ["#waarom", "Waarom dit telt"],
                ["#signalen", meta.signalNav],
                ["#werkwijze", "Werkwijze"],
                ["#vragen", "Vragen"],
                ["#beperking", "Grenzen"],
                ["#product", "Product en prijzen"],
                ["#faq", "Veelgestelde vragen"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  style={{
                    padding: "8px 13px",
                    borderRadius: "999px",
                    border: "1px solid rgba(148,163,184,0.25)",
                    background: "rgba(255,255,255,0.04)",
                    color: "#cbd5e1",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  {label}
                </a>
              ))}
            </nav>
          </header>

          <section id="waarom" style={{ ...cardStyle, marginTop: "34px" }}>
            <h2 style={h2Style}>Waarom dit telt</h2>
            <p style={{ marginTop: "12px", fontSize: "15.5px", lineHeight: 1.8 }}>{guide.whyItMatters}</p>
          </section>

          <section id="signalen" style={{ ...cardStyle, marginTop: "22px" }}>
            <h2 style={h2Style}>{meta.signalHeading}</h2>
            <p style={{ marginTop: "10px", fontSize: "14.5px", lineHeight: 1.7 }}>{meta.signalLead}</p>
            <ol
              style={{
                listStyle: "none",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
                gap: "12px",
                marginTop: "18px",
              }}
            >
              {guide.signals.map((signal, index) => (
                <li
                  key={signal}
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                    padding: "16px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.035)",
                    border: "1px solid rgba(148,163,184,0.16)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "0 0 26px",
                      width: "26px",
                      height: "26px",
                      borderRadius: "999px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(99,102,241,0.16)",
                      border: "1px solid rgba(129,140,248,0.35)",
                      color: "#c7d2fe",
                      fontSize: "12px",
                      fontWeight: 900,
                    }}
                  >
                    {index + 1}
                  </span>
                  <span style={{ fontSize: "14.5px", lineHeight: 1.65, color: "#e2e8f0" }}>{signal}</span>
                </li>
              ))}
            </ol>
          </section>

          <section id="werkwijze" style={{ ...cardStyle, marginTop: "22px" }}>
            <h2 style={h2Style}>Werkwijze in {guide.workflow.length} stappen</h2>
            <p style={{ marginTop: "10px", fontSize: "14.5px", lineHeight: 1.7 }}>
              Van de export die u al heeft naar een onderbouwde beslissing per kandidaat.
            </p>
            <ol style={{ listStyle: "none", display: "grid", marginTop: "16px" }}>
              {guide.workflow.map((step, index) => (
                <li
                  key={step}
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start",
                    padding: "14px 0",
                    borderTop: index === 0 ? "none" : "1px solid rgba(148,163,184,0.12)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "0 0 28px",
                      width: "28px",
                      height: "28px",
                      borderRadius: "999px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(37,99,235,0.18)",
                      border: "1px solid rgba(96,165,250,0.34)",
                      color: "#bfdbfe",
                      fontSize: "12.5px",
                      fontWeight: 900,
                    }}
                  >
                    {index + 1}
                  </span>
                  <span style={{ fontSize: "14.5px", lineHeight: 1.7, color: "#e2e8f0" }}>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section
            id="vragen"
            style={{
              marginTop: "22px",
              padding: "26px",
              borderRadius: "22px",
              background: "#0f172a",
              border: "1px solid rgba(148,163,184,0.18)",
            }}
          >
            <h2 style={h2Style}>Vragen voordat u handelt</h2>
            <p style={{ marginTop: "10px", fontSize: "14.5px", lineHeight: 1.7 }}>
              Beantwoord deze vragen per kandidaat voordat u een bedrag als lek behandelt of iemand aanspreekt.
            </p>
            <ul style={{ listStyle: "none", display: "grid", gap: "10px", marginTop: "16px" }}>
              {guide.questions.map((question) => (
                <li key={question} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "0 0 22px",
                      width: "22px",
                      height: "22px",
                      marginTop: "2px",
                      borderRadius: "999px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(148,163,184,0.28)",
                      color: "#c7d2fe",
                      fontSize: "12px",
                      fontWeight: 900,
                    }}
                  >
                    ?
                  </span>
                  <span style={{ fontSize: "15px", lineHeight: 1.65, color: "#e2e8f0" }}>{question}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="beperking"
            aria-label="Belangrijke beperking"
            style={{
              marginTop: "22px",
              padding: "22px 26px",
              borderRadius: "18px",
              background: "#fff7ed",
              border: "1px solid #fed7aa",
            }}
          >
            <p style={{ fontSize: "12px", fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
              Belangrijke beperking
            </p>
            <p style={{ fontSize: "14.5px", lineHeight: 1.75 }}>{guide.caveat}</p>
          </section>

          <section
            id="product"
            style={{
              marginTop: "34px",
              padding: "28px",
              borderRadius: "24px",
              background: "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(124,58,237,0.18))",
              border: "1px solid rgba(129,140,248,0.36)",
            }}
          >
            <div className="eyebrow" style={eyebrowStyle}>
              Zo werkt Effluxa
            </div>
            <h2 style={{ ...h2Style, marginTop: "10px" }}>Van bestand naar controleerbare bevinding</h2>
            <p style={{ marginTop: "12px", fontSize: "15.5px", lineHeight: 1.8, maxWidth: "760px" }}>
              Effluxa is een AI-financieel lekkage-audit. U uploadt een crediteurenoverzicht, betalingsrun, bankexport of
              managementrapportage als PDF, CSV, XLSX of XLS; DATEV- en FEC-exporten worden ook ingelezen. AI-extractie leest
              het bestand en 32 deterministische regels bepalen de bevindingen. Elke bevinding noemt de bronregel of -pagina,
              het bedrag, de berekeningswijze, de betrouwbaarheid en een aanbeveling.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: "12px",
                marginTop: "20px",
              }}
            >
              {PRODUCT_FACTS.map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    padding: "16px 18px",
                    borderRadius: "16px",
                    background: "rgba(11,16,32,0.35)",
                    border: "1px solid rgba(148,163,184,0.18)",
                  }}
                >
                  <div style={{ fontSize: "11px", fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase", color: "#94a3b8" }}>
                    {label}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "14.5px", lineHeight: 1.55, color: "#f8fafc", fontWeight: 700 }}>
                    {value}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center", marginTop: "22px" }}>
              <Link href="/instant" className="primary-button" style={{ padding: "14px 22px", fontSize: "14.5px" }}>
                Gratis controle starten
              </Link>
              <Link href="/nl/sample-audit" className="instant-ghost" style={{ fontSize: "14px" }}>
                Voorbeeldrapport bekijken
              </Link>
              <Link href="/partners/white-label" className="instant-ghost" style={{ fontSize: "14px" }}>
                White-label voor kantoren
              </Link>
            </div>
            <p style={{ marginTop: "18px", fontSize: "13px", lineHeight: 1.65 }}>
              Effluxa is een product van NeedAIHelp, Maricka 26, 11000 Belgrado, Servië. Oprichter: Bosko Vasiljevic. Vragen:{" "}
              <a href="mailto:support@effluxa.com" style={{ color: "#93c5fd", fontWeight: 800 }}>
                support@effluxa.com
              </a>
              . Beschikbaar in het Engels, Duits en Nederlands.
            </p>
          </section>

          <section id="faq" style={{ marginTop: "38px" }}>
            <h2 style={h2Style}>Veelgestelde vragen</h2>
            <div style={{ display: "grid", gap: "12px", marginTop: "16px" }}>
              {guide.faq.map((item) => (
                <div
                  key={item.q}
                  style={{
                    padding: "20px 22px",
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.045)",
                    border: "1px solid rgba(148,163,184,0.2)",
                  }}
                >
                  <h3 style={{ fontSize: "17px", lineHeight: 1.45, fontWeight: 900 }}>{item.q}</h3>
                  <p style={{ marginTop: "8px", fontSize: "14.5px", lineHeight: 1.75 }}>{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="verder-lezen" style={{ marginTop: "38px" }}>
            <h2 style={h2Style}>Verder lezen</h2>
            <p style={{ marginTop: "10px", fontSize: "14.5px", lineHeight: 1.7 }}>
              De volgende stap, een voorbeeldrapport of de bredere methode.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
                gap: "12px",
                marginTop: "16px",
              }}
            >
              {relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: "block",
                    padding: "18px 20px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(148,163,184,0.18)",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                    <span style={{ fontSize: "14.5px", fontWeight: 900, color: "#f8fafc" }}>{item.label}</span>
                    <span aria-hidden="true" style={{ color: "#93c5fd", fontWeight: 900 }}>
                      →
                    </span>
                  </span>
                  <span style={{ display: "block", marginTop: "6px", fontSize: "13.5px", lineHeight: 1.6, color: "#cbd5e1" }}>
                    {item.note}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <p style={{ marginTop: "28px", fontSize: "13px", lineHeight: 1.65, maxWidth: "760px" }}>
            Deze gids is algemene voorlichting over financiële controle en geen juridisch, fiscaal of administratief advies.
            Bevestig belangrijke bevindingen altijd in de bronstukken voordat u actie onderneemt.
          </p>
        </article>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <PublicFooter locale="nl" />
    </main>
  );
}
