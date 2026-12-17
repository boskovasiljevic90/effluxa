import type { Metadata } from "next";
import LocaleLanding, { type LocaleContent } from "@/components/LocaleLanding";

export const metadata: Metadata = {
  title: "Effluxa — financiële lekken in klantbestanden vinden",
  description:
    "Upload één klantbestand en krijg een onderbouwde lijst van financiële lekken: dubbele facturen, prijsstijgingen, gewijzigde bankgegevens.",
  alternates: {
    canonical: "https://www.effluxa.com/nl",
    languages: { en: "https://www.effluxa.com/", de: "https://www.effluxa.com/de", nl: "https://www.effluxa.com/nl" },
  },
  openGraph: {
    title: "Effluxa — financiële lekken in klantbestanden vinden",
    description: "Upload één klantbestand en krijg een onderbouwde lijst van financiële lekken: dubbele facturen, prijsstijgingen, gewijzigde bankgegevens.",
    url: "https://www.effluxa.com/nl",
    siteName: "Effluxa",
    locale: "nl_NL",
    type: "website",
  },
};

const content: LocaleContent = {
  lang: "nl",
  eyebrow: "Voor boekhouders, administratiekantoren en CFO-teams",
  title: "Vind het geld dat uit het klantbestand verdwijnt.",
  lead:
    "Upload het bestand dat u al heeft: factuuroverzicht, betalingsrun of managementrapportage. Effluxa geeft een op waarde gesorteerde lijst van mogelijke lekken — dubbele facturen, gesplitste facturen, prijswijzigingen, gewijzigde bankgegevens — met per bevinding de bronregel en de berekening.",
  primaryCta: "Gratis controle starten",
  secondaryCta: "Voorbeeldrapport bekijken",
  sampleLabel: "Voorbeeldrapport met synthetische data",
  heroNote: "Gratis controle zonder account. Volledige controle € 149, alleen als het nuttig is.",
  videoCaption: "40 seconden uitleg: bestand uploaden, bevindingen lezen, bron controleren.",
  videoSrc: "/video/effluxa-demo-nl.mp4",
  videoPoster: "/video/effluxa-demo-nl-poster.jpg",
  sampleHref: "/nl/sample-audit",
  reportImage: "/brand/report-preview-nl.jpg",
  facts: [
    ["32", "Deterministische regels voor dubbele betalingen, prijswijzigingen, cashflow en controle-uitzonderingen"],
    ["Geen inrichting", "PDF, CSV, XLSX of XLS — precies het bestand dat u al heeft"],
    ["Per bevinding", "Bron, betrouwbaarheid en rekenwijze"],
    ["Maandelijks", "Wat nieuw is, terugkomt of niet meer opvalt"],
  ],
  howTitle: "Gebouwd voor terugkerende financiële controles",
  steps: [
    ["Bestanden uploaden", "PDF-facturen, CSV-exporten, XLSX-overzichten en declaraties."],
    ["Lekken opsporen", "Gemiste betalingen, dubbele facturen, leveranciersconcentratie en afwijkingen."],
    ["Klanten beheren", "Controles aan klanten koppelen en besparingen, risico en trends volgen."],
    ["Rapporten exporteren", "Gebrande PDF's, CSV-bestanden en klantportfolio's voor belanghebbenden."],
  ],
  toolsTitle: "Gratis controle-instrumenten",
  toolsLead: "Elk instrument werkt in de browser. Niets wordt geüpload tenzij u het zelf start.",
  tools: [
    ["Dubbele facturen vinden", "Toon dubbele facturen en betalingen in een CSV-bestand.", "/tools/duplicate-invoice-finder"],
    ["Prijsontwikkeling per leverancier", "Vergelijk twee exporten en zie welke prijzen stegen.", "/tools/vendor-price-creep-checker"],
    ["Software-overlap", "Dubbele tools en overlappende abonnementen vinden.", "/tools/software-overlap-scanner"],
    ["Alle instrumenten", "De volledige lijst gratis controles bekijken.", "/tools"],
  ],
  pricingTitle: "Prijzen",
  pricingLead: "Begin gratis. Voor een volledige controle betaalt u eenmalig, voor doorlopende controles maandelijks.",
  freeTitle: "Gratis controle",
  freeBody: "Eén bestand, de drie belangrijkste bevindingen, zonder account. Daarna beslist u of de volledige controle nuttig is.",
  freeCta: "Gratis controle starten",
  plans: [
    ["Volledige controle", "€ 149", "eenmalig", "Eén bestand, volledig rapport met bewijs, PDF-export."],
    ["Pro", "€ 99", "per maand", "Doorlopende controles voor uw eigen klanten."],
    ["Agency", "€ 399", "per maand", "Klantwerkruimtes, 10 white-label controles per maand."],
  ],
  pricingNote: "Prijzen in euro, december 2026. Jaarlijkse betaling is voordeliger; belastingen worden bij betaling berekend.",
  partnerTitle: "Voor kantoren: white-label",
  partnerBody:
    "Dezelfde controle onder uw kantoornaam. Uw klant ziet onze merknaam niet, u factureert — vanaf € 79 per controle, zonder abonnement.",
  partnerCta: "White-label programma bekijken",
  guides: {
    title: "Gidsen: lekken in klantbestanden vinden",
    links: [
      ["Dubbele facturen vinden: 7 controlepunten voor crediteuren", "/nl/gids/dubbele-facturen-vinden"],
      ["Financieel lekkage-audit: wat het is, hoe het werkt en wat het niet kan", "/nl/gids/financiele-lekkage-audit"],
    ],
  },
  faqTitle: "Veelgestelde vragen",
  faq: [
    ["Is dit een controleverklaring?", "Nee. Het is een screening met bewijs, geen controleverklaring en geen fiscaal of juridisch advies."],
    ["Welke bestanden worden ondersteund?", "PDF, CSV, XLSX en XLS. Ook DATEV-exporten en Franse FEC-bestanden worden ingelezen."],
    ["Wie ziet de data?", "Alleen u en het Effluxa-team dat de verwerking uitvoert. Bestanden worden niet gebruikt om modellen te trainen."],
    ["Wat als een bevinding niet klopt?", "U kunt hem afwijzen. Elke bevinding bevat de bron, zodat u hem in seconden kunt controleren."],
  ],
  disclaimer:
    "Effluxa is een product van NeedAIHelp, Maricka 26, 11000 Belgrado, Servië. Contact: support@effluxa.com. De analyse is een screening- en beslissingsinstrument; belangrijke bevindingen moeten vóór actie worden gecontroleerd.",
};

export default function NlPage() {
  return <LocaleLanding content={content} />;
}
