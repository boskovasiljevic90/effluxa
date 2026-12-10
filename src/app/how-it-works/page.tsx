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
    { start: 44.6, title: 'The free check, without an account' },
    { start: 112.4, title: 'Create an account and open the dashboard' },
    { start: 176.2, title: 'The full audit, section by section' },
    { start: 320.3, title: 'The upload, from file to finished report' },
    { start: 373.2, title: 'Notifications, alerts and preferences' },
    { start: 408.8, title: 'Sharing with clients and exporting' },
    { start: 457.3, title: 'Pro: recurring audits and period comparison' },
    { start: 512.2, title: 'Agency: client workspaces and team seats' },
    { start: 551.0, title: 'Agency in practice: clients, history and team' },
    { start: 595.9, title: 'Partner: credit packs and white-label reports' },
    { start: 653.0, title: 'Partner: buying credits and starting' },
    { start: 701.1, title: 'Free tools you can use right now' },
    { start: 755.0, title: 'The free tools, with real rows' },
    { start: 798.6, title: 'The Advisor, and where to get help' },
    { start: 847.4, title: 'A real conversation with the Advisor' },
    { start: 891.4, title: 'Data, security and limits' },
    { start: 943.7, title: 'Effluxa on a phone' },
    { start: 979.1, title: 'Login, password reset and account lifecycle' },
    { start: 1013.1, title: 'What you can upload, and what happens to it' },
    { start: 1051.4, title: 'Examples by industry' },
    { start: 1082.2, title: 'Start with one file' },
    { start: 1118.2, title: 'The finding types, one by one' },
    { start: 1182.7, title: 'Manual review versus Effluxa' },
    { start: 1232.5, title: 'The questions people actually ask' },
    { start: 1307.8, title: 'Selling the review as your own service' },
    { start: 1358.7, title: 'Security and data handling in detail' },
    { start: 1396.8, title: 'Team seats and who can do what' },
    { start: 1431.8, title: 'Getting data in and reports out' },
    { start: 1469.3, title: 'Which plan fits' },
    { start: 1524.3, title: 'Your first week, step by step' },
    { start: 1572.7, title: 'That is Effluxa' },
  ],
  de: [
    { start: 0, title: 'Was dieses Tutorial abdeckt' },
    { start: 53.2, title: 'Die kostenlose Prüfung, ohne Konto' },
    { start: 133.7, title: 'Konto anlegen und das Dashboard öffnen' },
    { start: 210.7, title: 'Die vollständige Prüfung, Abschnitt für Abschnitt' },
    { start: 372.4, title: 'Der Upload, von der Datei bis zum fertigen Bericht' },
    { start: 434.4, title: 'Benachrichtigungen, Hinweise und Einstellungen' },
    { start: 478.3, title: 'Teilen mit Mandanten und Export' },
    { start: 535.0, title: 'Pro: wiederkehrende Prüfungen und Periodenvergleich' },
    { start: 599.3, title: 'Agency: Kundenarbeitsbereiche und Teamplätze' },
    { start: 641.0, title: 'Agency in der Praxis: Mandanten, Historie und Team' },
    { start: 693.7, title: 'Partner: Credit-Pakete und White-Label-Berichte' },
    { start: 761.8, title: 'Partner: Credits kaufen und starten' },
    { start: 813.1, title: 'Kostenlose Werkzeuge, die Sie sofort nutzen können' },
    { start: 871.8, title: 'Die kostenlosen Werkzeuge, mit echten Zeilen' },
    { start: 927.8, title: 'Der Advisor und wo Sie Hilfe bekommen' },
    { start: 987.2, title: 'Ein echtes Gespräch mit dem Advisor' },
    { start: 1041.5, title: 'Daten, Sicherheit und Grenzen' },
    { start: 1101.1, title: 'Effluxa auf dem Telefon' },
    { start: 1141.8, title: 'Login, Passwort-Reset und Kontolebenszyklus' },
    { start: 1180.6, title: 'Was Sie hochladen können und was damit passiert' },
    { start: 1224.3, title: 'Beispiele nach Branche' },
    { start: 1254.6, title: 'Starten Sie mit einer Datei' },
    { start: 1298.2, title: 'Die Befundtypen, einzeln erklärt' },
    { start: 1374.8, title: 'Manuelle Prüfung gegen Effluxa' },
    { start: 1436.3, title: 'Die Fragen, die wirklich gestellt werden' },
    { start: 1520.0, title: 'Die Prüfung als eigene Leistung verkaufen' },
    { start: 1580.8, title: 'Sicherheit und Datenverarbeitung im Detail' },
    { start: 1627.6, title: 'Teamplätze und wer was darf' },
    { start: 1664.5, title: 'Daten hinein, Berichte hinaus' },
    { start: 1705.1, title: 'Welcher Tarif passt' },
    { start: 1762.6, title: 'Ihre erste Woche, Schritt für Schritt' },
    { start: 1815.2, title: 'Das ist Effluxa' },
  ],
  nl: [
    { start: 0, title: 'Wat deze tutorial behandelt' },
    { start: 53.2, title: 'De gratis controle, zonder account' },
    { start: 133.5, title: 'Account aanmaken en het dashboard openen' },
    { start: 207.0, title: 'De volledige controle, sectie voor sectie' },
    { start: 368.2, title: 'De upload, van bestand tot afgerond rapport' },
    { start: 429.2, title: 'Meldingen, waarschuwingen en voorkeuren' },
    { start: 468.8, title: 'Delen met klanten en exporteren' },
    { start: 521.9, title: 'Pro: terugkerende controles en periodevergelijking' },
    { start: 584.7, title: 'Agency: klantwerkruimtes en teamleden' },
    { start: 623.4, title: 'Agency in de praktijk: klanten, historie en team' },
    { start: 672.7, title: 'Partner: creditpakketten en white-label rapporten' },
    { start: 736.9, title: 'Partner: credits kopen en starten' },
    { start: 787.0, title: 'Gratis instrumenten die u nu kunt gebruiken' },
    { start: 840.3, title: 'De gratis instrumenten, met echte regels' },
    { start: 892.7, title: 'De Advisor en waar u hulp krijgt' },
    { start: 949.2, title: 'Een echt gesprek met de Advisor' },
    { start: 1003.2, title: 'Data, beveiliging en grenzen' },
    { start: 1063.4, title: 'Effluxa op de telefoon' },
    { start: 1102.8, title: 'Inloggen, wachtwoord reset en accountlevenscyclus' },
    { start: 1142.4, title: 'Wat u kunt uploaden en wat ermee gebeurt' },
    { start: 1187.0, title: 'Voorbeelden per branche' },
    { start: 1218.2, title: 'Begin met één bestand' },
    { start: 1259.6, title: 'De bevindingstypen, één voor één' },
    { start: 1340.1, title: 'Handmatige controle versus Effluxa' },
    { start: 1397.3, title: 'De vragen die mensen echt stellen' },
    { start: 1482.1, title: 'De controle verkopen als uw eigen dienst' },
    { start: 1543.5, title: 'Beveiliging en dataverwerking in detail' },
    { start: 1585.6, title: 'Teamleden en wie wat mag' },
    { start: 1620.7, title: 'Data erin, rapporten eruit' },
    { start: 1659.7, title: 'Welk plan past' },
    { start: 1721.4, title: 'Uw eerste week, stap voor stap' },
    { start: 1769.9, title: 'Dat is Effluxa' },
  ],
};

const COPY = {
  en: {
    eyebrow: "Complete video tutorial · no account needed",
    title: "How Effluxa works, every screen and every plan.",
    lead:
      "32 chapters, 27 minutes. The free check, the full audit with every report section, upload and processing, Pro and period comparison, Agency client workspaces, partner credits and white-label reports, the free tools, the Advisor, billing, data rules and a first-week plan.",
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
      "32 Kapitel, 31 Minuten. Kostenlose Prüfung, vollständige Prüfung mit allen Berichtsabschnitten, Upload und Verarbeitung, Pro und Periodenvergleich, Agency-Kundenarbeitsbereiche, Partner-Credits und White-Label-Berichte, kostenlose Werkzeuge, Advisor, Abrechnung, Datenregeln und ein Plan für die erste Woche.",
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
      "32 hoofdstukken, 30 minuten. Gratis controle, volledige controle met alle rapportsecties, upload en verwerking, Pro en periodevergelijking, Agency-klantwerkruimtes, partnercredits en white-label rapporten, gratis instrumenten, Advisor, facturatie, dataregels en een plan voor de eerste week.",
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
