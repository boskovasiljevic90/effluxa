import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import TutorialPlayer, { type TutorialChapter } from "@/components/TutorialPlayer";
import { getUiLocale } from "@/lib/locale.server";

export const metadata: Metadata = {
  title: "Video tutorial — every Effluxa feature | Effluxa",
  description:
    "A chapter-by-chapter walkthrough of Effluxa: the free check, the full audit, every report section, exports and sharing, plans, Agency client workspaces, partner credits, free tools and the Advisor. English, German and Dutch.",
  alternates: { canonical: "https://www.effluxa.com/how-it-works" },
  openGraph: {
    title: "Video tutorial — every Effluxa feature",
    description: "A chapter-by-chapter walkthrough of Effluxa: the free check, the full audit, every report section, exports and sharing, plans, Agency client workspaces, partner credits, free tools and the Advisor. English, German and Dutch.",
    url: "https://www.effluxa.com/how-it-works",
    siteName: "Effluxa",
    locale: "en_US",
    type: "website",
  },
};

const CHAPTERS: Record<string, TutorialChapter[]> = {
  en: [
    { start: 0, title: 'The free check' },
    { start: 48.8, title: 'Account and dashboard' },
    { start: 93.5, title: 'Export and share a report' },
    { start: 133.9, title: 'Findings, evidence and actions' },
    { start: 173.2, title: 'Plans and billing' },
    { start: 212.7, title: 'Free tools' },
    { start: 251.6, title: 'The Advisor' },
    { start: 278.0, title: 'Security, billing and next step' },
    { start: 310.9, title: 'Agency client workspaces' },
    { start: 343.0, title: 'Partner credits and white-label' },
    { start: 376.9, title: 'Notifications, formats and mobile' },
    { start: 410.5, title: 'Team and roles' },
    { start: 428.1, title: 'On a phone' },
    { start: 445.8, title: 'Formats and controls' },
  ],
  de: [
    { start: 0, title: 'Die kostenlose Prüfung' },
    { start: 49.1, title: 'Konto und Dashboard' },
    { start: 94.2, title: 'Bericht exportieren und teilen' },
    { start: 135.1, title: 'Befunde, Belege und Maßnahmen' },
    { start: 174.7, title: 'Tarife und Abrechnung' },
    { start: 214.7, title: 'Kostenlose Werkzeuge' },
    { start: 254.0, title: 'Der Advisor' },
    { start: 280.8, title: 'Sicherheit, Abrechnung und nächster Schritt' },
    { start: 314.0, title: 'Agentur-Kundenarbeitsbereiche' },
    { start: 346.6, title: 'Partner-Credits und White-Label' },
    { start: 380.8, title: 'Benachrichtigungen, Formate und Mobil' },
    { start: 414.8, title: 'Team und Rollen' },
    { start: 432.8, title: 'Auf dem Telefon' },
    { start: 450.9, title: 'Formate und Kontrollen' },
  ],
  nl: [
    { start: 0, title: 'De gratis controle' },
    { start: 49.1, title: 'Account en dashboard' },
    { start: 94.2, title: 'Rapport exporteren en delen' },
    { start: 135.1, title: 'Bevindingen, bewijs en acties' },
    { start: 174.7, title: 'Plannen en facturatie' },
    { start: 214.7, title: 'Gratis instrumenten' },
    { start: 254.0, title: 'De Advisor' },
    { start: 280.8, title: 'Beveiliging, facturatie en volgende stap' },
    { start: 314.0, title: 'Agency-klantwerkruimtes' },
    { start: 346.6, title: 'Partnercredits en white-label' },
    { start: 380.8, title: 'Meldingen, formaten en mobiel' },
    { start: 414.8, title: 'Team en rollen' },
    { start: 432.8, title: 'Op de telefoon' },
    { start: 450.9, title: 'Formaten en controles' },
  ],
};

const COPY = {
  en: {
    eyebrow: "Video tutorial",
    title: "Every feature, screen by screen.",
    lead: "14 chapters, 8 minutes. The free check, the full audit with every report section, exports and sharing, plans, Agency client workspaces, partner credits, free tools and the Advisor. Narration in English, German and Dutch.",
    chapters: "Chapters",
    note: "Each chapter is a separate recording of the real product. Click a chapter to jump to that point.",
    cta: "Run the free check",
    sample: "Sample audit report", tools: "Free tools", whiteLabel: "White-label for firms",
  },
  de: {
    eyebrow: "Video-Tutorial",
    title: "Jede Funktion, Bildschirm für Bildschirm.",
    lead: "14 Kapitel, 8 Minuten. Kostenlose Prüfung, vollständige Prüfung mit allen Berichtsabschnitten, Export und Teilen, Tarife, Agentur-Kundenarbeitsbereiche, Partner-Credits, kostenlose Werkzeuge und der Advisor. Narration auf Englisch, Deutsch und Niederländisch.",
    chapters: "Kapitel",
    note: "Jedes Kapitel ist eine eigene Aufnahme des echten Produkts. Klicken Sie ein Kapitel an, um dorthin zu springen.",
    cta: "Kostenlose Prüfung starten",
    sample: "Beispielbericht", tools: "Kostenlose Werkzeuge", whiteLabel: "White-Label für Kanzleien",
  },
  nl: {
    eyebrow: "Video-tutorial",
    title: "Elke functie, scherm voor scherm.",
    lead: "14 hoofdstukken, 8 minuten. Gratis controle, volledige controle met alle rapportsecties, export en delen, plannen, Agency-klantwerkruimtes, partnercredits, gratis instrumenten en de Advisor. Narratie in Engels, Duits en Nederlands.",
    chapters: "Hoofdstukken",
    note: "Elk hoofdstuk is een aparte opname van het echte product. Klik op een hoofdstuk om daarheen te springen.",
    cta: "Gratis controle starten",
    sample: "Voorbeeldrapport", tools: "Gratis instrumenten", whiteLabel: "White-label voor kantoren",
  },
} as const;

const TOTAL: Record<string, string> = { en: "7:46", de: "7:51", nl: "7:51" };

export default function HowItWorksPage({ searchParams }: { searchParams?: { lang?: string } }) {
  const locale = getUiLocale();
  const requested = searchParams?.lang;
  const lang = requested === "de" || requested === "nl" ? requested : locale;
  const copy = COPY[lang];

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1060px", margin: "0 auto", padding: "32px 24px 90px" }}>
        <PublicHeader locale={locale} />
        <div style={{ maxWidth: "820px", marginTop: "54px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>{copy.eyebrow}</div>
          <h1 className="landing-hero-title" style={{ marginTop: "14px", fontSize: "52px", lineHeight: 1.04, letterSpacing: "-1.8px", fontWeight: 950 }}>
            {copy.title}
          </h1>
          <p style={{ marginTop: "18px", fontSize: "19px", lineHeight: 1.7, color: "#cbd5e1" }}>{copy.lead}</p>
          <p style={{ marginTop: "8px", color: "#93c5fd", fontWeight: 800, fontSize: "13.5px" }}>{TOTAL[lang]}</p>
        </div>

        <div style={{ marginTop: "30px", maxWidth: "900px" }}>
          <TutorialPlayer lang={lang} chapters={CHAPTERS[lang]} captions={{ chapters: copy.chapters, note: copy.note, cta: copy.cta }} />
          <p style={{ marginTop: "22px", color: "#94a3b8", fontSize: "13.5px" }}>
            <Link href={lang === "de" ? "/de/sample-audit" : lang === "nl" ? "/nl/sample-audit" : "/sample-audit"} style={{ color: "#93c5fd" }}>{copy.sample}</Link>
            {" · "}
            <Link href="/tools" style={{ color: "#93c5fd" }}>{copy.tools}</Link>
            {" · "}
            <Link href="/partners/white-label" style={{ color: "#93c5fd" }}>{copy.whiteLabel}</Link>
          </p>
        </div>

        <PublicFooter locale={locale} />
      </section>
    </main>
  );
}
