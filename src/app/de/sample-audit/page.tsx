import type { Metadata } from "next";
import LocalizedSampleReport, { type SampleCopy } from "@/components/LocalizedSampleReport";

export const metadata: Metadata = {
  title: "Beispiel einer Effluxa-Prüfung",
  description: "Beispielbericht mit synthetischen Daten: Leckage-Score, Risikoniveau, Befunde und Empfehlungen aus einer Kundendatei.",
  alternates: { canonical: "https://www.effluxa.com/de/sample-audit", languages: { de: "https://www.effluxa.com/de/sample-audit", en: "https://www.effluxa.com/sample-audit" } },
  openGraph: {
    title: "Beispiel einer Effluxa-Prüfung",
    description: "Beispielbericht mit synthetischen Daten: Leckage-Score, Risikoniveau, Befunde und Empfehlungen aus einer Kundendatei.",
    url: "https://www.effluxa.com/de/sample-audit",
    siteName: "Effluxa",
    locale: "de_DE",
    type: "article",
  },
};

const copy: SampleCopy = {
  lang: "de",
  title: "Beispiel: Effluxa-Prüfung",
  subtitle: "So sieht ein Bericht aus, bevor Sie ein Konto anlegen oder eine Datei hochladen.",
  disclaimer: "Nur ein Beispiel. Die Zahlen und Befunde sind synthetische Demonstrationswerte — kein Kundenergebnis, keine bestätigte Ersparnis und keine Garantie.",
  stats: [["Leckage-Score", "78/100"], ["Risikoniveau", "Hoch"], ["Mögliche Ersparnis", "18.420 €"], ["Konfidenz", "Mittel"]],
  summaryTitle: "Zusammenfassung",
  summaryBody: "Effluxa hat mehrere Muster erkannt: Lieferantenkonzentration, wiederkehrende Softwarekosten, mögliche doppelte Zahlungen und schwache Ausgabenkontrolle. Die stärkste Chance liegt in der Konsolidierung von Lieferanten und Abonnements.",
  findingsTitle: "Wichtigste Befunde",
  findings: ["Hohe Lieferantenkonzentration bei Software", "Mögliches Risiko doppelter Zahlungen über Rechnungsstapel hinweg", "Wiederkehrende Abonnements ohne klaren Verantwortlichen", "Cashflow-Druck durch kurze Zahlungsziele"],
  actionsTitle: "Empfohlene Maßnahmen",
  actions: ["Die zehn größten Lieferanten nach Ausgaben prüfen", "Überlappende Abonnements zusammenführen", "Doppelte Rechnungen vor Zahlung markieren", "Längere Zahlungsziele mit Hauptlieferanten verhandeln"],
  cta: "Kostenlose Prüfung starten",
  ctaNote: "Eine Datei, keine Einrichtung, kein Konto nötig.",
};

export default function DeSamplePage() {
  return <LocalizedSampleReport copy={copy} />;
}
