import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import LocaleHtmlLang from "@/components/LocaleHtmlLang";
import { DE_GUIDES, DE_GUIDE_SLUGS } from "@/content/deGuides";

const BASE_URL = "https://www.effluxa.com";

type GuideUi = {
  eyebrow: string;
  signalsTitle: string;
  workflowTitle: string;
  questionsTitle: string;
  caveatTitle: string;
  productTitle: string;
  productLead: string;
  ctaTitle: string;
  ctaBody: string;
};

const GUIDE_UI: Record<string, GuideUi> = {
  "doppelte-rechnungen-finden": {
    eyebrow: "Ratgeber · Kreditorenprüfung",
    signalsTitle: "Woran Sie doppelte Rechnungen erkennen",
    workflowTitle: "7 Prüfschritte für Kreditoren",
    questionsTitle: "Fragen, die Sie vor der Korrektur klären sollten",
    caveatTitle: "Grenzen der Prüfung",
    productTitle: "Wie Effluxa doppelte Rechnungen findet",
    productLead:
      "Effluxa ist ein KI-Finanzleckage-Audit. Sie laden die Dateien hoch, die Sie ohnehin exportieren; die Prüfung liefert belegte Befunde statt einer Blackbox-Punktzahl.",
    ctaTitle: "Prüfen Sie Ihre Kreditorendatei auf doppelte Rechnungen.",
    ctaBody:
      "Laden Sie Kreditorenliste, Zahlungslauf oder Bankexport hoch. Die kostenlose Prüfung zeigt die drei wichtigsten Befunde; die vollständige Prüfung kostet 149 € pro Datei.",
  },
  "finanzleckage-audit": {
    eyebrow: "Ratgeber · Definition und Methode",
    signalsTitle: "Typische Signale für Finanzleckagen",
    workflowTitle: "So läuft ein Finanzleckage-Audit ab",
    questionsTitle: "Fragen vor dem Start",
    caveatTitle: "Was das Audit nicht kann",
    productTitle: "Wie Effluxa das Audit umsetzt",
    productLead:
      "Effluxa ist ein KI-Finanzleckage-Audit. Die KI-Extraktion liest Ihre Dateien, 32 deterministische Regeln entscheiden über die Befunde – und jeder Befund kommt mit Beleg, Rechenweg und Empfehlung.",
    ctaTitle: "Starten Sie mit einer Datei, die Sie ohnehin haben.",
    ctaBody:
      "Die kostenlose Prüfung zeigt Leckage-Score, Risikoniveau und die drei wichtigsten Befunde. Der vollständige Bericht mit allen Belegen kostet 149 € pro Datei.",
  },
};

const FALLBACK_UI: GuideUi = {
  eyebrow: "Ratgeber",
  signalsTitle: "Typische Signale",
  workflowTitle: "So gehen Sie vor",
  questionsTitle: "Fragen vor dem Handeln",
  caveatTitle: "Grenzen der Prüfung",
  productTitle: "Wie Effluxa arbeitet",
  productLead:
    "Effluxa ist ein KI-Finanzleckage-Audit. Sie laden die Dateien hoch, die Sie ohnehin exportieren; die Prüfung liefert belegte Befunde statt einer Blackbox-Punktzahl.",
  ctaTitle: "Starten Sie mit einer Datei, die Sie ohnehin haben.",
  ctaBody:
    "Die kostenlose Prüfung zeigt Leckage-Score, Risikoniveau und die drei wichtigsten Befunde. Der vollständige Bericht mit allen Belegen kostet 149 € pro Datei.",
};

const FACTS: Array<{ label: string; body: string }> = [
  {
    label: "Was Sie hochladen",
    body: "Kreditorenliste, Zahlungslauf, Bankexport oder Management-Paket – als PDF, CSV, XLSX oder XLS, inklusive DATEV- und FEC-Exporten.",
  },
  {
    label: "Wie die Prüfung entsteht",
    body: "Die KI-Extraktion liest die Dateien und wandelt sie in strukturierte Datensätze um. 32 deterministische Regeln entscheiden, welche Befunde entstehen – nicht das Sprachmodell.",
  },
  {
    label: "Was jeder Befund enthält",
    body: "Quellzeile oder -seite, Betrag, Rechenweg, Konfidenz und eine Empfehlung. So lässt sich jeder Befund in Sekunden an der Quelldatei prüfen.",
  },
  {
    label: "Kostenlose Prüfung",
    body: "Ohne Konto unter effluxa.com/instant: eine Datei hochladen und Leckage-Score, Risikoniveau sowie die drei wichtigsten Befunde ansehen. Die vollständige Prüfung kostet 149 € pro Datei.",
  },
  {
    label: "Sprachen",
    body: "Deutsch, Englisch und Niederländisch für Website, Video-Tutorial und Assistent. Der generierte Prüfbericht ist standardmäßig englischsprachig.",
  },
];

const PLANS: Array<{
  name: string;
  price: string;
  cadence: string;
  points: string;
  cta?: { href: string; label: string };
}> = [
  {
    name: "Kostenlose Prüfung",
    price: "0 €",
    cadence: "ohne Konto",
    points: "Eine Datei, Leckage-Score, Risikoniveau und die drei wichtigsten Befunde.",
    cta: { href: "/instant", label: "Kostenlos prüfen" },
  },
  {
    name: "Vollständige Prüfung",
    price: "149 €",
    cadence: "pro Datei",
    points: "Alle Befunde mit Quelle, Rechenweg, Konfidenz und Empfehlung sowie PDF-Bericht.",
  },
  {
    name: "Pro",
    price: "99 €",
    cadence: "pro Monat oder 990 € pro Jahr",
    points: "Laufende Prüfungen für die eigenen Finanzen – mit vollem Berichtszugriff und Periodenvergleich.",
  },
  {
    name: "Agency",
    price: "399 €",
    cadence: "pro Monat",
    points: "Mandantenarbeitsbereiche, Teamplätze und White-Label-Berichte für Kanzleien und Beratungen.",
  },
];

const OTHER_GUIDE_BODY: Record<string, string> = {
  "doppelte-rechnungen-finden":
    "7 Prüfschritte, typische Signale und die Fragen, die Sie vor jeder Korrektur klären sollten.",
  "finanzleckage-audit":
    "Definition, Ablauf, 32 Regeln und klare Grenzen: was ein Finanzleckage-Audit leistet und was nicht.",
};

export function generateStaticParams() {
  return DE_GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const guide = DE_GUIDES[params.slug];
  if (!guide) return {};

  const url = `${BASE_URL}/de/ratgeber/${guide.slug}`;
  const title = `${guide.title} | Effluxa`;

  return {
    title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: guide.description,
      url,
      siteName: "Effluxa",
      locale: "de_DE",
      type: "article",
    },
  };
}

export default function DeGuidePage({ params }: { params: { slug: string } }) {
  const guide = DE_GUIDES[params.slug];
  if (!guide) notFound();

  const ui = GUIDE_UI[guide.slug] ?? FALLBACK_UI;
  const canonicalUrl = `${BASE_URL}/de/ratgeber/${guide.slug}`;
  const otherGuideSlug = DE_GUIDE_SLUGS.find((slug) => slug !== guide.slug);
  const otherGuide = otherGuideSlug ? DE_GUIDES[otherGuideSlug] : undefined;

  const relatedLinks = [
    ...(otherGuide
      ? [
          {
            href: `/de/ratgeber/${otherGuide.slug}`,
            title: otherGuide.title,
            body: OTHER_GUIDE_BODY[otherGuide.slug] ?? otherGuide.description,
          },
        ]
      : []),
    {
      href: "/resources/accounts-payable-audit-checklist",
      title: "Accounts-Payable-Checkliste (englisch)",
      body: "32 Kontrollen vor der Zahlung, aufgeteilt in sechs Kontrollbereiche – die englischsprachige Checkliste von Effluxa.",
    },
    {
      href: "/tools",
      title: "Kostenlose Prüfwerkzeuge",
      body: "Doppelte Rechnungen, Preisentwicklung und Software-Überschneidungen direkt im Browser prüfen – ohne Upload.",
    },
    {
      href: "/partners/white-label",
      title: "White-Label für Kanzleien",
      body: "Mandantenprüfungen unter Ihrem Kanzleinamen, mit Partner-Credits ab 79 € pro Prüfung.",
    },
    {
      href: "/methodology",
      title: "Methodik und Grenzen",
      body: "Das vollständige Regelset, der Belegstandard und die Grenzen der Prüfung.",
    },
    {
      href: "/de",
      title: "Effluxa auf Deutsch",
      body: "Die deutsche Startseite mit Preisen, Beispielbericht und häufigen Fragen.",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.h1,
      description: guide.description,
      inLanguage: "de",
      author: { "@type": "Organization", name: "Effluxa", url: BASE_URL },
      publisher: { "@type": "Organization", name: "Effluxa", url: BASE_URL },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
      url: canonicalUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "de",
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
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${BASE_URL}/de` },
        { "@type": "ListItem", position: 2, name: "Ratgeber", item: `${BASE_URL}/de/ratgeber` },
        { "@type": "ListItem", position: 3, name: guide.title, item: canonicalUrl },
      ],
    },
  ];

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <LocaleHtmlLang lang="de" />

      <section style={{ maxWidth: "980px", margin: "0 auto", padding: "32px 24px 70px" }}>
        <PublicHeader locale="de" />

        <nav
          aria-label="Pfadnavigation"
          style={{ marginTop: "44px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", fontSize: "13.5px", color: "#94a3b8" }}
        >
          <Link href="/de" style={{ color: "#93c5fd" }}>
            Startseite
          </Link>
          <span aria-hidden="true">/</span>
          <span>Ratgeber</span>
          <span aria-hidden="true">/</span>
          <span style={{ color: "#cbd5e1" }}>{guide.title}</span>
        </nav>

        <article style={{ marginTop: "22px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>
            {ui.eyebrow}
          </div>
          <h1
            className="landing-hero-title"
            style={{ marginTop: "14px", fontSize: "50px", lineHeight: 1.05, letterSpacing: "-1.8px", fontWeight: 950 }}
          >
            {guide.h1}
          </h1>
          <p style={{ marginTop: "18px", fontSize: "18px", lineHeight: 1.7, color: "#cbd5e1", maxWidth: "800px" }}>
            {guide.intro}
          </p>

          <div style={{ marginTop: "26px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "14px 22px" }}>
              Kostenlose Prüfung starten
            </Link>
            <Link href="/de/sample-audit" className="instant-ghost">
              Beispielbericht ansehen
            </Link>
          </div>
          <p style={{ marginTop: "12px", fontSize: "13.5px", color: "#94a3b8" }}>
            Kostenlose Prüfung ohne Konto · Vollständige Prüfung 149 € pro Datei · Beispielbericht mit synthetischen Zahlen
          </p>

          <nav
            aria-label="Inhalt dieses Ratgebers"
            style={{ marginTop: "26px", display: "flex", flexWrap: "wrap", gap: "8px" }}
          >
            {[
              ["#warum", "Warum es zählt"],
              ["#signale", "Signale"],
              ["#ablauf", "Ablauf"],
              ["#fragen", "Fragen"],
              ["#grenzen", "Grenzen"],
              ["#produkt", "Produkt und Preise"],
              ["#faq", "Häufige Fragen"],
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

          <section
            id="warum"
            style={{
              marginTop: "34px",
              padding: "26px",
              borderRadius: "22px",
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(148,163,184,0.2)",
            }}
          >
            <h2 style={{ fontSize: "26px", fontWeight: 900 }}>Warum das wichtig ist</h2>
            <p style={{ marginTop: "12px", color: "#e2e8f0", lineHeight: 1.8 }}>{guide.whyItMatters}</p>
          </section>

          <section id="signale" style={{ marginTop: "34px" }}>
            <h2 style={{ fontSize: "30px", fontWeight: 900, letterSpacing: "-0.8px" }}>{ui.signalsTitle}</h2>
            <div
              style={{
                marginTop: "16px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))",
                gap: "14px",
              }}
            >
              {guide.signals.map((signal, index) => (
                <div
                  key={signal}
                  style={{
                    padding: "20px 22px",
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.045)",
                    border: "1px solid rgba(148,163,184,0.2)",
                  }}
                >
                  <div style={{ fontSize: "12px", fontWeight: 900, letterSpacing: "1.2px", textTransform: "uppercase", color: "#a5b4fc" }}>
                    Signal {index + 1}
                  </div>
                  <p style={{ marginTop: "8px", color: "#e2e8f0", lineHeight: 1.7, fontSize: "15px" }}>{signal}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="ablauf" style={{ marginTop: "38px" }}>
            <h2 style={{ fontSize: "30px", fontWeight: 900, letterSpacing: "-0.8px" }}>{ui.workflowTitle}</h2>
            <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7, maxWidth: "780px" }}>
              Die Reihenfolge ist bewusst konservativ: erst prüfen und belegen, dann korrigieren. Jeder Schritt lässt sich
              auch ohne Effluxa gehen – die Prüfung soll Ihnen nur die Suche abnehmen.
            </p>
            <div
              style={{
                marginTop: "18px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
                gap: "14px",
              }}
            >
              {guide.workflow.map((step, index) => (
                <div
                  key={step}
                  style={{
                    padding: "22px",
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.045)",
                    border: "1px solid rgba(148,163,184,0.2)",
                    gridColumn: index === guide.workflow.length - 1 ? "1 / -1" : undefined,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "10px",
                        background: "#111a35",
                        border: "1px solid rgba(129,140,248,0.4)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 950,
                        fontSize: "14px",
                        color: "#c7d2fe",
                      }}
                    >
                      {index + 1}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: "13.5px", color: "#94a3b8" }}>
                      Schritt {index + 1} von {guide.workflow.length}
                    </span>
                  </div>
                  <p style={{ marginTop: "12px", color: "#e2e8f0", lineHeight: 1.72, fontSize: "15px" }}>{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="fragen"
            style={{
              marginTop: "30px",
              padding: "26px",
              borderRadius: "22px",
              background: "#0f172a",
              border: "1px solid rgba(148,163,184,0.22)",
            }}
          >
            <h2 style={{ fontSize: "26px", fontWeight: 900 }}>{ui.questionsTitle}</h2>
            <ul style={{ marginTop: "14px", paddingLeft: "22px", color: "#cbd5e1", lineHeight: 1.85 }}>
              {guide.questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </section>

          <section
            id="grenzen"
            style={{
              marginTop: "26px",
              padding: "24px 26px",
              borderRadius: "20px",
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(251,191,36,0.35)",
            }}
          >
            <div style={{ fontSize: "12px", fontWeight: 900, letterSpacing: "1.2px", textTransform: "uppercase", color: "#fbbf24" }}>
              Wichtig
            </div>
            <h2 style={{ marginTop: "6px", fontSize: "23px", fontWeight: 900 }}>{ui.caveatTitle}</h2>
            <p style={{ marginTop: "10px", color: "#fef3c7", lineHeight: 1.8 }}>{guide.caveat}</p>
            <p style={{ marginTop: "10px", fontSize: "13.5px", color: "#fcd34d", lineHeight: 1.65 }}>
              Die Zahlen im{" "}
              <Link href="/de/sample-audit" style={{ color: "#fde68a", textDecoration: "underline" }}>
                Beispielbericht
              </Link>{" "}
              sind synthetisch und keine Kundenergebnisse.
            </p>
          </section>

          <section id="produkt" style={{ marginTop: "44px" }}>
            <div className="eyebrow" style={{ color: "#c7d2fe" }}>
              Produkt und Preise
            </div>
            <h2 style={{ marginTop: "10px", fontSize: "30px", fontWeight: 900, letterSpacing: "-0.8px" }}>{ui.productTitle}</h2>
            <p style={{ marginTop: "12px", color: "#e2e8f0", lineHeight: 1.75, maxWidth: "820px" }}>{ui.productLead}</p>

            <div
              style={{
                marginTop: "20px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
                gap: "14px",
              }}
            >
              {FACTS.map((fact, index) => (
                <div
                  key={fact.label}
                  style={{
                    padding: "20px 22px",
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.045)",
                    border: "1px solid rgba(148,163,184,0.2)",
                    gridColumn: index === FACTS.length - 1 ? "1 / -1" : undefined,
                  }}
                >
                  <div style={{ fontWeight: 900, fontSize: "14.5px", color: "#f8fafc" }}>{fact.label}</div>
                  <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.7, fontSize: "14.5px" }}>{fact.body}</p>
                </div>
              ))}
            </div>

            <h3 style={{ marginTop: "30px", fontSize: "22px", fontWeight: 900 }}>Preise im Überblick</h3>
            <div
              style={{
                marginTop: "14px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))",
                gap: "14px",
              }}
            >
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  style={{
                    padding: "22px",
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.045)",
                    border: "1px solid rgba(148,163,184,0.22)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ fontWeight: 900, fontSize: "16px", color: "#f8fafc" }}>{plan.name}</div>
                  <div style={{ marginTop: "8px", fontSize: "30px", fontWeight: 950, letterSpacing: "-1px", color: "#f8fafc" }}>
                    {plan.price}
                  </div>
                  <div style={{ marginTop: "2px", color: "#94a3b8", fontSize: "13px" }}>{plan.cadence}</div>
                  <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.65, fontSize: "14px" }}>{plan.points}</p>
                  {plan.cta ? (
                    <div style={{ marginTop: "auto", paddingTop: "16px" }}>
                      <Link href={plan.cta.href} className="instant-ghost">
                        {plan.cta.label}
                      </Link>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: "14px",
                padding: "22px 24px",
                borderRadius: "20px",
                background: "rgba(37,99,235,0.10)",
                border: "1px solid rgba(129,140,248,0.4)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: "18px", flexWrap: "wrap", alignItems: "center" }}>
                <div style={{ maxWidth: "640px" }}>
                  <h3 style={{ fontSize: "19px", fontWeight: 900 }}>Für Kanzleien: Partner-Credits und White-Label</h3>
                  <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.7 }}>
                    Mandantenprüfungen ohne Abonnement: 5 Prüfungen für 395 € (79 € pro Prüfung), 10 Prüfungen für 750 €
                    (75 € pro Prüfung) oder 25 Prüfungen für 1.750 € (70 € pro Prüfung). Übliche Abrechnung durch Kanzleien:
                    199–399 € pro Mandantenprüfung.
                  </p>
                </div>
                <Link href="/partners/white-label" className="instant-ghost">
                  White-Label-Programm ansehen
                </Link>
              </div>
            </div>

            <p style={{ marginTop: "14px", fontSize: "13px", color: "#94a3b8", lineHeight: 1.65 }}>
              Preise in Euro; Steuern werden an der Kasse berechnet. Website, Video-Tutorial und Assistent sind auf Deutsch,
              Englisch und Niederländisch verfügbar; der generierte Prüfbericht ist standardmäßig englischsprachig. Einen
              übersetzten Beispielbericht finden Sie unter{" "}
              <Link href="/de/sample-audit" style={{ color: "#93c5fd" }}>
                Beispiel einer Effluxa-Prüfung
              </Link>
              .
            </p>
            <p style={{ marginTop: "8px", fontSize: "13px", color: "#94a3b8", lineHeight: 1.65 }}>
              Effluxa ist ein Produkt von NeedAIHelp mit Sitz in Belgrad (Serbien). Gründer: Bosko Vasiljevic. Kontakt:{" "}
              <a href="mailto:support@effluxa.com" style={{ color: "#93c5fd" }}>
                support@effluxa.com
              </a>
              .
            </p>
          </section>

          <section id="faq" style={{ marginTop: "44px" }}>
            <h2 style={{ fontSize: "30px", fontWeight: 900, letterSpacing: "-0.8px" }}>Häufige Fragen</h2>
            <div style={{ marginTop: "16px", display: "grid", gap: "12px" }}>
              {guide.faq.map((item) => (
                <div
                  key={item.q}
                  style={{
                    padding: "22px 24px",
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.045)",
                    border: "1px solid rgba(148,163,184,0.2)",
                  }}
                >
                  <h3 style={{ fontSize: "17.5px", fontWeight: 900, lineHeight: 1.4 }}>{item.q}</h3>
                  <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.75, fontSize: "15px" }}>{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            style={{
              marginTop: "42px",
              padding: "30px",
              borderRadius: "24px",
              background: "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(124,58,237,0.18))",
              border: "1px solid rgba(129,140,248,0.36)",
              textAlign: "center",
            }}
          >
            <h2 style={{ fontSize: "29px", fontWeight: 950, letterSpacing: "-0.6px" }}>{ui.ctaTitle}</h2>
            <p style={{ marginTop: "10px", color: "#e2e8f0", lineHeight: 1.7, maxWidth: "720px", marginLeft: "auto", marginRight: "auto" }}>
              {ui.ctaBody}
            </p>
            <div style={{ marginTop: "20px", display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "15px 24px" }}>
                Kostenlose Prüfung starten
              </Link>
              <Link href="/de/sample-audit" className="instant-ghost">
                Beispielbericht ansehen
              </Link>
            </div>
            <p style={{ marginTop: "12px", fontSize: "13px", color: "#94a3b8" }}>
              Kein Konto nötig. Der Beispielbericht enthält synthetische Zahlen und keine Kundenergebnisse.
            </p>
          </section>

          <section id="weiterlesen" style={{ marginTop: "44px" }}>
            <h2 style={{ fontSize: "26px", fontWeight: 900 }}>Weiterlesen</h2>
            <div className="home-tools" style={{ marginTop: "16px" }}>
              {relatedLinks.map((link) => (
                <Link key={link.href} href={link.href} className="home-tool-card">
                  <div className="home-tool-title">{link.title}</div>
                  <p>{link.body}</p>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PublicFooter locale="de" />
    </main>
  );
}
