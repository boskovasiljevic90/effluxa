import type { Metadata } from "next";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import TutorialPlayer, { type TutorialChapter } from "@/components/TutorialPlayer";

export const metadata: Metadata = {
  title: "How Effluxa works — full video tutorial",
  description:
    "Watch the complete Effluxa tutorial in English, German or Dutch: free check, full audit, Pro dashboard, Agency workspaces and partner white-label reviews.",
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
    { start: 0, title: "Everything Effluxa can do" },
    { start: 10.3, title: "Free check — no account" },
    { start: 23.6, title: "Full AI Audit — €149" },
    { start: 39.6, title: "Pro dashboard — €99 / month" },
    { start: 53.5, title: "Agency workspaces — €399 / month" },
    { start: 68.7, title: "Partner credits — white-label" },
    { start: 83.2, title: "Start with one file" },
  ],
  de: [
    { start: 0, title: "Alles, was Effluxa kann" },
    { start: 13.9, title: "Kostenlose Prüfung — kein Konto" },
    { start: 34.5, title: "Vollständige Prüfung — 149 €" },
    { start: 53.6, title: "Pro-Dashboard — 99 € / Monat" },
    { start: 68.3, title: "Agency-Arbeitsbereiche — 399 € / Monat" },
    { start: 85.6, title: "Partner-Credits — White-Label" },
    { start: 101.7, title: "Starten Sie mit einer Datei" },
  ],
  nl: [
    { start: 0, title: "Alles wat Effluxa kan" },
    { start: 11.8, title: "Gratis controle — geen account" },
    { start: 31.1, title: "Volledige controle — € 149" },
    { start: 50.0, title: "Pro-dashboard — € 99 / maand" },
    { start: 64.1, title: "Agency-werkruimtes — € 399 / maand" },
    { start: 78.3, title: "Partnercredits — white-label" },
    { start: 94.7, title: "Begin met één bestand" },
  ],
};

const COPY = {
  en: {
    eyebrow: "Video tutorial · no account needed",
    title: "How Effluxa works, end to end.",
    lead: "Seven chapters, under two minutes. Every plan: the free check, the full audit, the Pro dashboard, Agency client workspaces and partner white-label credits.",
    chapters: "Chapters",
    note: "Narrated walkthrough. Prices in euro, December 2026.",
    cta: "Run the free check",
    after: "Prefer reading? Every chapter maps to a page: the free check is /instant, the sample report is /sample-audit, plans are on the pricing page, and the partner programme is at /partners/white-label.",
  },
  de: {
    eyebrow: "Video-Tutorial · ohne Konto",
    title: "So funktioniert Effluxa, von Anfang bis Ende.",
    lead: "Sieben Kapitel, unter zwei Minuten. Jeder Tarif: kostenlose Prüfung, vollständige Prüfung, Pro-Dashboard, Agency-Arbeitsbereiche und White-Label-Credits für Partner.",
    chapters: "Kapitel",
    note: "Kommentierter Durchlauf. Preise in Euro, Dezember 2026.",
    cta: "Kostenlose Prüfung starten",
    after: "Lieber lesen? Jedes Kapitel hat eine Seite: kostenlose Prüfung unter /instant, Beispielbericht unter /de/sample-audit, Tarife auf der Preisseite und das Partnerprogramm unter /partners/white-label.",
  },
  nl: {
    eyebrow: "Video-tutorial · geen account nodig",
    title: "Hoe Effluxa werkt, van begin tot eind.",
    lead: "Zeven hoofdstukken, binnen twee minuten. Elk plan: gratis controle, volledige controle, Pro-dashboard, Agency-werkruimtes en white-label credits voor partners.",
    chapters: "Hoofdstukken",
    note: "Ingesproken uitleg. Prijzen in euro, december 2026.",
    cta: "Gratis controle starten",
    after: "Liever lezen? Elk hoofdstuk heeft een pagina: gratis controle op /instant, voorbeeldrapport op /nl/sample-audit, plannen op de prijzenpagina en het partnerprogramma op /partners/white-label.",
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
