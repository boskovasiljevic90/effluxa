import type { Metadata } from "next";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import TutorialPlayer, { type TutorialChapter } from "@/components/TutorialPlayer";

export const metadata: Metadata = {
  title: "How Effluxa works — complete video tutorial (32 chapters)",
  description:
    "The complete Effluxa tutorial in English, German and Dutch: free check, full audit, report sections, Pro, Agency, partner white-label, tools, Advisor, billing and data rules.",
  alternates: {
    canonical: "https://www.effluxa.com/how-it-works",
    languages: {
      en: "https://www.effluxa.com/how-it-works",
      de: "https://www.effluxa.com/how-it-works?lang=de",
      nl: "https://www.effluxa.com/how-it-works?lang=nl",
    },
  },
};

const CHAPTERS: Record<string, TutorialChapter[]> = {
  en: [
    { start: 0, title: 'What this tutorial covers' },
    { start: 34.8, title: 'The free check, without an account' },
    { start: 88.0, title: 'Create an account and open the dashboard' },
    { start: 137.9, title: 'The full audit, section by section' },
    { start: 251.6, title: 'The upload, from file to finished report' },
    { start: 293.1, title: 'Notifications, alerts and preferences' },
    { start: 321.5, title: 'Sharing with clients and exporting' },
    { start: 360.4, title: 'Pro: recurring audits and period comparison' },
    { start: 404.1, title: 'Agency: client workspaces and team seats' },
    { start: 435.0, title: 'Agency in practice: clients, history and team' },
    { start: 471.3, title: 'Partner: credit packs and white-label reports' },
    { start: 517.0, title: 'Partner: buying credits and starting' },
    { start: 553.4, title: 'Free tools you can use right now' },
    { start: 595.8, title: 'The free tools, with real rows' },
    { start: 631.0, title: 'The Advisor, and where to get help' },
    { start: 670.4, title: 'A real conversation with the Advisor' },
    { start: 706.5, title: 'Data, security and limits' },
    { start: 748.1, title: 'Effluxa on a phone' },
    { start: 776.2, title: 'Login, password reset and account lifecycle' },
    { start: 804.2, title: 'What you can upload, and what happens to it' },
    { start: 835.2, title: 'Examples by industry' },
    { start: 860.1, title: 'Start with one file' },
    { start: 887.9, title: 'The finding types, one by one' },
    { start: 939.4, title: 'Manual review versus Effluxa' },
    { start: 979.2, title: 'The questions people actually ask' },
    { start: 1038.9, title: 'Selling the review as your own service' },
    { start: 1079.5, title: 'Security and data handling in detail' },
    { start: 1110.3, title: 'Team seats and who can do what' },
    { start: 1137.6, title: 'Getting data in and reports out' },
    { start: 1167.2, title: 'Which plan fits' },
    { start: 1210.8, title: 'Your first week, step by step' },
    { start: 1248.3, title: 'That is Effluxa' },
  ],
  de: [
    { start: 0, title: 'Was dieses Tutorial abdeckt' },
    { start: 42.7, title: 'Die kostenlose Prüfung, ohne Konto' },
    { start: 104.8, title: 'Konto anlegen und das Dashboard öffnen' },
    { start: 165.3, title: 'Die vollständige Prüfung, Abschnitt für Abschnitt' },
    { start: 294.1, title: 'Der Upload, von der Datei bis zum fertigen Bericht' },
    { start: 343.7, title: 'Benachrichtigungen, Hinweise und Einstellungen' },
    { start: 378.9, title: 'Teilen mit Mandanten und Export' },
    { start: 424.2, title: 'Pro: wiederkehrende Prüfungen und Periodenvergleich' },
    { start: 476.3, title: 'Agency: Kundenarbeitsbereiche und Teamplätze' },
    { start: 509.9, title: 'Agency in der Praxis: Mandanten, Historie und Team' },
    { start: 550.7, title: 'Partner: Credit-Pakete und White-Label-Berichte' },
    { start: 604.9, title: 'Partner: Credits kaufen und starten' },
    { start: 645.1, title: 'Kostenlose Werkzeuge, die Sie sofort nutzen können' },
    { start: 692.5, title: 'Die kostenlosen Werkzeuge, mit echten Zeilen' },
    { start: 737.5, title: 'Der Advisor und wo Sie Hilfe bekommen' },
    { start: 786.4, title: 'Ein echtes Gespräch mit dem Advisor' },
    { start: 830.6, title: 'Daten, Sicherheit und Grenzen' },
    { start: 877.9, title: 'Effluxa auf dem Telefon' },
    { start: 909.0, title: 'Login, Passwort-Reset und Kontolebenszyklus' },
    { start: 940.4, title: 'Was Sie hochladen können und was damit passiert' },
    { start: 974.8, title: 'Beispiele nach Branche' },
    { start: 999.4, title: 'Starten Sie mit einer Datei' },
    { start: 1033.2, title: 'Die Befundtypen, einzeln erklärt' },
    { start: 1094.8, title: 'Manuelle Prüfung gegen Effluxa' },
    { start: 1143.4, title: 'Die Fragen, die wirklich gestellt werden' },
    { start: 1210.1, title: 'Die Prüfung als eigene Leistung verkaufen' },
    { start: 1257.9, title: 'Sicherheit und Datenverarbeitung im Detail' },
    { start: 1295.0, title: 'Teamplätze und wer was darf' },
    { start: 1324.8, title: 'Daten hinein, Berichte hinaus' },
    { start: 1357.6, title: 'Welcher Tarif passt' },
    { start: 1403.4, title: 'Ihre erste Woche, Schritt für Schritt' },
    { start: 1444.8, title: 'Das ist Effluxa' },
  ],
  nl: [
    { start: 0, title: 'Wat deze tutorial behandelt' },
    { start: 41.9, title: 'De gratis controle, zonder account' },
    { start: 102.3, title: 'Account aanmaken en het dashboard openen' },
    { start: 160.3, title: 'De volledige controle, sectie voor sectie' },
    { start: 287.7, title: 'De upload, van bestand tot afgerond rapport' },
    { start: 335.5, title: 'Meldingen, waarschuwingen en voorkeuren' },
    { start: 366.3, title: 'Delen met klanten en exporteren' },
    { start: 408.9, title: 'Pro: terugkerende controles en periodevergelijking' },
    { start: 459.1, title: 'Agency: klantwerkruimtes en teamleden' },
    { start: 489.7, title: 'Agency in de praktijk: klanten, historie en team' },
    { start: 527.2, title: 'Partner: creditpakketten en white-label rapporten' },
    { start: 577.9, title: 'Partner: credits kopen en starten' },
    { start: 615.6, title: 'Gratis instrumenten die u nu kunt gebruiken' },
    { start: 658.7, title: 'De gratis instrumenten, met echte regels' },
    { start: 701.3, title: 'De Advisor en waar u hulp krijgt' },
    { start: 746.8, title: 'Een echt gesprek met de Advisor' },
    { start: 789.2, title: 'Data, beveiliging en grenzen' },
    { start: 835.8, title: 'Effluxa op de telefoon' },
    { start: 866.2, title: 'Inloggen, wachtwoord reset en accountlevenscyclus' },
    { start: 897.2, title: 'Wat u kunt uploaden en wat ermee gebeurt' },
    { start: 932.6, title: 'Voorbeelden per branche' },
    { start: 958.1, title: 'Begin met één bestand' },
    { start: 989.2, title: 'De bevindingstypen, één voor één' },
    { start: 1053.0, title: 'Handmatige controle versus Effluxa' },
    { start: 1098.2, title: 'De vragen die mensen echt stellen' },
    { start: 1164.2, title: 'De controle verkopen als uw eigen dienst' },
    { start: 1210.7, title: 'Beveiliging en dataverwerking in detail' },
    { start: 1244.5, title: 'Teamleden en wie wat mag' },
    { start: 1271.9, title: 'Data erin, rapporten eruit' },
    { start: 1302.4, title: 'Welk plan past' },
    { start: 1350.6, title: 'Uw eerste week, stap voor stap' },
    { start: 1389.5, title: 'Dat is Effluxa' },
  ],
};

const COPY = {
  en: {
    eyebrow: "Complete video tutorial · no account needed",
    title: "How Effluxa works, every screen and every plan.",
    lead:
      "32 chapters, 21 minutes. The free check, the full audit with every report section, upload and processing, Pro and period comparison, Agency client workspaces, partner credits and white-label reports, the free tools, the Advisor, billing, data rules and a first-week plan.",
    chapters: "Chapters",
    note: "Narrated walkthrough with the live product. Prices in euro, December 2026.",
    cta: "Run the free check",
    after:
      "Every chapter maps to a page: the free check is /instant, the sample report is /sample-audit, plans are on the pricing page, and the partner programme is at /partners/white-label.",
  },
  de: {
    eyebrow: "Vollständiges Video-Tutorial · ohne Konto",
    title: "So funktioniert Effluxa, jeder Bildschirm und jeder Tarif.",
    lead:
      "32 Kapitel, 24 Minuten. Kostenlose Prüfung, vollständige Prüfung mit allen Berichtsabschnitten, Upload und Verarbeitung, Pro und Periodenvergleich, Agency-Kundenarbeitsbereiche, Partner-Credits und White-Label-Berichte, kostenlose Werkzeuge, Advisor, Abrechnung, Datenregeln und ein Plan für die erste Woche.",
    chapters: "Kapitel",
    note: "Kommentierter Durchlauf am Live-Produkt. Preise in Euro, Dezember 2026.",
    cta: "Kostenlose Prüfung starten",
    after:
      "Jedes Kapitel gehört zu einer Seite: kostenlose Prüfung unter /instant, Beispielbericht unter /de/sample-audit, Tarife auf der Preisseite, Partnerprogramm unter /partners/white-label.",
  },
  nl: {
    eyebrow: "Complete video-tutorial · geen account nodig",
    title: "Hoe Effluxa werkt, elk scherm en elk plan.",
    lead:
      "32 hoofdstukken, 23 minuten. Gratis controle, volledige controle met alle rapportsecties, upload en verwerking, Pro en periodevergelijking, Agency-klantwerkruimtes, partnercredits en white-label rapporten, gratis instrumenten, Advisor, facturatie, dataregels en een plan voor de eerste week.",
    chapters: "Hoofdstukken",
    note: "Ingesproken uitleg met het live product. Prijzen in euro, december 2026.",
    cta: "Gratis controle starten",
    after:
      "Elk hoofdstuk hoort bij een pagina: gratis controle op /instant, voorbeeldrapport op /nl/sample-audit, plannen op de prijzenpagina, partnerprogramma op /partners/white-label.",
  },
};

export default function HowItWorksPage({ searchParams }: { searchParams?: { lang?: string } }) {
  const lang = searchParams?.lang === "de" ? "de" : searchParams?.lang === "nl" ? "nl" : "en";
  const copy = COPY[lang];

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1120px", margin: "0 auto", padding: "32px 24px 80px" }}>
        <PublicHeader locale={lang} />

        <div style={{ marginTop: "54px", maxWidth: "900px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>{copy.eyebrow}</div>
          <h1 style={{ marginTop: "14px", fontSize: "52px", lineHeight: 1.04, letterSpacing: "-2px", fontWeight: 950 }}>{copy.title}</h1>
          <p style={{ marginTop: "18px", fontSize: "20px", lineHeight: 1.65, color: "#cbd5e1" }}>{copy.lead}</p>
        </div>

        <div style={{ marginTop: "34px" }}>
          <TutorialPlayer lang={lang} chapters={CHAPTERS[lang]} captions={copy} />
        </div>

        <p style={{ marginTop: "26px", color: "#94a3b8", fontSize: "13.5px", lineHeight: 1.7, maxWidth: "900px" }}>{copy.after}</p>

        <PublicFooter locale={lang} />
      </section>
    </main>
  );
}
