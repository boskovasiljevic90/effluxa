import type { Metadata } from "next";
import LocalizedSampleReport, { type SampleCopy } from "@/components/LocalizedSampleReport";

export const metadata: Metadata = {
  title: "Voorbeeld van een Effluxa-controle",
  description: "Voorbeeldrapport met synthetische data: lekkagescore, risiconiveau, bevindingen en aanbevelingen uit een klantbestand.",
  alternates: { canonical: "https://www.effluxa.com/nl/sample-audit", languages: { nl: "https://www.effluxa.com/nl/sample-audit", en: "https://www.effluxa.com/sample-audit" } },
  openGraph: {
    title: "Voorbeeld van een Effluxa-controle",
    description: "Voorbeeldrapport met synthetische data: lekkagescore, risiconiveau, bevindingen en aanbevelingen uit een klantbestand.",
    url: "https://www.effluxa.com/nl/sample-audit",
    siteName: "Effluxa",
    locale: "nl_NL",
    type: "article",
  },
};

const copy: SampleCopy = {
  lang: "nl",
  title: "Voorbeeld: Effluxa-controle",
  subtitle: "Zo ziet een rapport eruit, voordat u een account aanmaakt of een bestand uploadt.",
  disclaimer: "Alleen een voorbeeld. De cijfers en bevindingen zijn synthetische demonstratiewaarden — geen klantresultaat, geen bevestigde besparing en geen garantie.",
  stats: [["Lekkagescore", "78/100"], ["Risiconiveau", "Hoog"], ["Mogelijke besparing", "€ 18.420"], ["Betrouwbaarheid", "Gemiddeld"]],
  summaryTitle: "Samenvatting",
  summaryBody: "Effluxa heeft meerdere patronen gevonden: leveranciersconcentratie, terugkerende softwarekosten, mogelijke dubbele betalingen en zwakke uitgavencontrole. De grootste kans ligt in het samenvoegen van leveranciers en abonnementen.",
  findingsTitle: "Belangrijkste bevindingen",
  findings: ["Hoge leveranciersconcentratie bij software", "Mogelijk risico op dubbele betalingen binnen factuurbatches", "Terugkerende abonnementen zonder duidelijke eigenaar", "Cashflowdruk door korte betaaltermijnen"],
  actionsTitle: "Aanbevolen acties",
  actions: ["Top 10 leveranciers op uitgaven beoordelen", "Overlappende abonnementen samenvoegen", "Dubbele facturen markeren vóór betaling", "Langere betaaltermijnen onderhandelen"],
  cta: "Gratis controle starten",
  ctaNote: "Eén bestand, geen inrichting, geen account nodig.",
};

export default function NlSamplePage() {
  return <LocalizedSampleReport copy={copy} />;
}
