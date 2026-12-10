import type { Metadata } from "next";
import LocaleLanding, { type LocaleContent } from "@/components/LocaleLanding";

export const metadata: Metadata = {
  title: "Effluxa — Finanzleckagen in Kundendateien finden",
  description:
    "Eine Kundendatei hochladen und eine belegbasierte Liste der Finanzleckagen erhalten: doppelte Rechnungen, Preiserhöhungen, geänderte Bankdaten. Kostenlose Prüfung, ohne Konto.",
  alternates: {
    canonical: "https://www.effluxa.com/de",
    languages: {
      en: "https://www.effluxa.com/",
      de: "https://www.effluxa.com/de",
      nl: "https://www.effluxa.com/nl",
    },
  },
};

const content: LocaleContent = {
  lang: "de",
  eyebrow: "Für Buchhaltungen, Steuerberatungen und CFO-Teams",
  title: "Finden Sie das Geld, das aus der Kundendatei verschwindet.",
  lead:
    "Laden Sie eine Rechnungsliste, einen Zahlungslauf oder ein Reporting-Paket hoch. Effluxa liefert eine nach Wert sortierte Liste möglicher Leckagen — doppelte Rechnungen, geteilte Rechnungen, Preisänderungen, geänderte Bankdaten — jeweils mit der Quelldatei und der Berechnungsgrundlage.",
  primaryCta: "Kostenlose Prüfung starten",
  secondaryCta: "Beispielbericht ansehen",
  secondaryHref: "/sample-audit",
  sampleLabel: "Beispielbericht: synthetische Daten, klar gekennzeichnet.",
  steps: [
    ["1. Datei hochladen", "PDF, CSV, XLSX oder XLS — genau die Datei, die Sie schon haben. Keine Integration."],
    ["2. Prüfung erhalten", "Nach Wert sortierte Befunde mit Quelle, Konfidenz und Rechenweg, in der Regel in Minuten."],
    ["3. Selbst entscheiden", "Jeden Befund prüfen, bestätigen oder verwerfen. Das Review bleibt in Ihrer Hand."],
  ],
  offerTitle: "Was Sie bekommen",
  offerBody:
    "Eine Screening-Prüfung mit Belegen, kein Prüfungsurteil und keine Steuerberatung. Jeder Befund nennt die Quellzeile oder Seite, die Konfidenz und die Berechnungsgrundlage, damit ein Fachmensch ihn in Sekunden bestätigen oder verwerfen kann.",
  pricingTitle: "Preise",
  pricingNote: "Alle Preise in Euro. Die kostenlose Prüfung benötigt kein Konto. Veröffentlichte Preise, Stand Dezember 2026.",
  prices: [
    ["Kostenlose Prüfung", "0 €", "Eine Datei, drei wichtigste Befunde, ohne Konto."],
    ["Vollständige Prüfung", "149 €", "Einmalig, eine Datei, vollständiger Bericht mit Belegen."],
    ["Pro", "99 € / Monat", "Laufende Prüfungen für Ihre eigenen Mandanten."],
    ["Agency", "399 € / Monat", "Kundenarbeitsbereiche, 10 White-Label-Prüfungen pro Monat."],
  ],
  limitsTitle: "Was die Prüfung nicht ist",
  limits: [
    "Kein Prüfungsurteil, keine Steuer- oder Rechtsberatung.",
    "Keine Beurteilung von Verträgen, die nicht in der Datei sind.",
    "Keine Buchhaltung, keine Buchungssätze.",
    "Manche Entscheidungen bleiben menschlich: ob eine Preiserhöhung vereinbart war oder ob eine Rechnung bereits gutgeschrieben wurde.",
  ],
  partnerTitle: "Für Kanzleien: White-Label",
  partnerBody:
    "Dieselbe Prüfung, unter Ihrem Kanzleinamen. Ihr Mandant sieht unsere Marke nicht, Sie stellen die Rechnung. Ab 79 € pro Prüfung, ohne Abonnement.",
  partnerCta: "White-Label-Programm ansehen",
  footnote:
    "Effluxa ist ein Produkt von NeedAIHelp, Maricka 26, 11000 Belgrad, Serbien. Kontakt: support@effluxa.com. Datenschutz und Bedingungen gelten für alle Prüfungen.",
};

export default function DePage() {
  return <LocaleLanding content={content} />;
}
