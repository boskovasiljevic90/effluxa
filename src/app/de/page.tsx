import type { Metadata } from "next";
import LocaleLanding, { type LocaleContent } from "@/components/LocaleLanding";

export const metadata: Metadata = {
  title: "Effluxa — Finanzleckagen in Kundendateien finden",
  description:
    "Eine Kundendatei hochladen und eine belegbasierte Liste der Finanzleckagen erhalten: doppelte Rechnungen, Preiserhöhungen, geänderte Bankdaten.",
  alternates: {
    canonical: "https://www.effluxa.com/de",
    languages: { en: "https://www.effluxa.com/", de: "https://www.effluxa.com/de", nl: "https://www.effluxa.com/nl" },
  },
  openGraph: {
    title: "Effluxa — Finanzleckagen in Kundendateien finden",
    description: "Eine Kundendatei hochladen und eine belegbasierte Liste der Finanzleckagen erhalten: doppelte Rechnungen, Preiserhöhungen, geänderte Bankdaten.",
    url: "https://www.effluxa.com/de",
    siteName: "Effluxa",
    locale: "de_DE",
    type: "website",
  },
};

const content: LocaleContent = {
  lang: "de",
  eyebrow: "Für Buchhaltungen, Steuerberatungen und CFO-Teams",
  title: "Finden Sie das Geld, das aus der Kundendatei verschwindet.",
  lead:
    "Laden Sie die Datei hoch, die Sie ohnehin haben: Rechnungsliste, Zahlungslauf oder Reporting-Paket. Effluxa liefert eine nach Wert sortierte Liste möglicher Leckagen — doppelte Rechnungen, geteilte Rechnungen, Preisänderungen, geänderte Bankdaten — jeweils mit Quelldatei und Rechenweg.",
  primaryCta: "Kostenlose Prüfung starten",
  secondaryCta: "Beispielbericht ansehen",
  sampleLabel: "Beispielbericht mit synthetischen Daten",
  heroNote: "Kostenlose Prüfung ohne Konto. Vollständige Prüfung 149 €, nur wenn sie nützlich ist.",
  videoCaption: "40-Sekunden-Überblick mit Erklärung: Datei hochladen, Befunde lesen, Quelle prüfen.",
  videoSrc: "/video/effluxa-demo-de.mp4",
  videoPoster: "/video/effluxa-demo-de-poster.jpg",
  sampleHref: "/de/sample-audit",
  reportImage: "/brand/report-preview-de.jpg",
  facts: [
    ["32", "Deterministische Regeln für doppelte Zahlungen, Preisänderungen, Cashflow und Kontrollausnahmen"],
    ["Keine Einrichtung", "PDF, CSV, XLSX oder XLS — genau die Datei, die Sie schon haben"],
    ["Pro Befund", "Quelle, Konfidenz und Rechenweg"],
    ["Monatlich", "Was neu ist, wiederkehrt oder nicht mehr auffällt"],
  ],
  howTitle: "Gebaut für wiederkehrende Finanzprüfungen",
  steps: [
    ["Dateien hochladen", "PDF-Rechnungen, CSV-Exporte, XLSX-Auswertungen und Spesenberichte."],
    ["Leckagen erkennen", "Übersehene Zahlungen, doppelte Rechnungen, Lieferantenkonzentration und Anomalien."],
    ["Mandanten verwalten", "Prüfungen Mandanten zuordnen und Ersparnisse, Risiko und Trends verfolgen."],
    ["Berichte exportieren", "Gebrandete PDFs, CSV-Dateien und Mandantenportfolios für Stakeholder."],
  ],
  toolsTitle: "Kostenlose Prüfwerkzeuge",
  toolsLead: "Jedes Werkzeug läuft im Browser. Nichts wird hochgeladen, solange Sie es nicht selbst starten.",
  tools: [
    ["Doppelte Rechnungen finden", "Weisen Sie doppelte Rechnungen und Zahlungen in einer CSV nach.", "/tools/duplicate-invoice-finder"],
    ["Preisentwicklung je Lieferant", "Zwei Exporte vergleichen und sehen, welche Preise gestiegen sind.", "/tools/vendor-price-creep-checker"],
    ["Software-Überschneidungen", "Doppelte Tools und überlappende Abonnements finden.", "/tools/software-overlap-scanner"],
    ["Alle Werkzeuge", "Die vollständige Liste kostenloser Prüfungen ansehen.", "/tools"],
  ],
  pricingTitle: "Preise",
  pricingLead: "Kostenlos anfangen. Für eine vollständige Prüfung zahlen Sie einmalig, für laufende Prüfungen monatlich.",
  freeTitle: "Kostenlose Prüfung",
  freeBody: "Eine Datei, die drei wichtigsten Befunde, ohne Konto. Danach entscheiden Sie, ob die vollständige Prüfung nützlich ist.",
  freeCta: "Kostenlose Prüfung starten",
  plans: [
    ["Vollständige Prüfung", "149 €", "einmalig", "Eine Datei, vollständiger Bericht mit Belegen, PDF-Export."],
    ["Pro", "99 €", "pro Monat", "Laufende Prüfungen für Ihre eigenen Mandanten."],
    ["Agency", "399 €", "pro Monat", "Kundenarbeitsbereiche, 10 White-Label-Prüfungen pro Monat."],
  ],
  pricingNote: "Preise in Euro, Stand Dezember 2026. Jährliche Zahlung ist günstiger; Steuern werden an der Kasse berechnet.",
  partnerTitle: "Für Kanzleien: White-Label",
  partnerBody:
    "Dieselbe Prüfung unter Ihrem Kanzleinamen. Ihr Mandant sieht unsere Marke nicht, Sie stellen die Rechnung — ab 79 € pro Prüfung, ohne Abonnement.",
  partnerCta: "White-Label-Programm ansehen",
  guides: {
    title: "Ratgeber: Leckagen in Kundendateien finden",
    links: [
      ["Doppelte Rechnungen finden: 7 Prüfschritte für Kreditoren", "/de/ratgeber/doppelte-rechnungen-finden"],
      ["Finanzleckage-Audit: was es ist, wie es funktioniert und was es nicht kann", "/de/ratgeber/finanzleckage-audit"],
    ],
  },
  faqTitle: "Häufige Fragen",
  faq: [
    ["Ist das ein Prüfungsurteil?", "Nein. Es ist eine Screening-Prüfung mit Belegen, kein Prüfungsurteil und keine Steuer- oder Rechtsberatung."],
    ["Welche Dateien werden unterstützt?", "PDF, CSV, XLSX und XLS. Auch DATEV-Exporte und französische FEC-Dateien werden eingelesen."],
    ["Wer sieht die Daten?", "Nur Sie und das Effluxa-Team, das die Verarbeitung betreibt. Dateien werden nicht zum Training von Modellen verwendet."],
    ["Was passiert bei einen falschen Befund?", "Sie können ihn verwerfen. Jeder Befund enthält die Quelle, damit er in Sekunden geprüft werden kann."],
  ],
  disclaimer:
    "Effluxa ist ein Produkt von NeedAIHelp, Maricka 26, 11000 Belgrad, Serbien. Kontakt: support@effluxa.com. Die Analyse ist ein Screening- und Entscheidungshilfewerkzeug; wichtige Befunde sollten vor Maßnahmen geprüft werden.",
};

export default function DePage() {
  return <LocaleLanding content={content} />;
}
