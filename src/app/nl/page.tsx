import type { Metadata } from "next";
import LocaleLanding, { type LocaleContent } from "@/components/LocaleLanding";

export const metadata: Metadata = {
  title: "Effluxa — financiële lekken in klantbestanden vinden",
  description:
    "Upload één klantbestand en krijg een onderbouwde lijst van financiële lekken: dubbele facturen, prijsstijgingen, gewijzigde bankgegevens. Gratis controle, zonder account.",
  alternates: {
    canonical: "https://www.effluxa.com/nl",
    languages: {
      en: "https://www.effluxa.com/",
      de: "https://www.effluxa.com/de",
      nl: "https://www.effluxa.com/nl",
    },
  },
};

const content: LocaleContent = {
  lang: "nl",
  eyebrow: "Voor boekhouders, administratiekantoren en CFO-teams",
  title: "Vind het geld dat uit het klantbestand verdwijnt.",
  lead:
    "Upload een factuuroverzicht, betalingsrun of managementrapportage. Effluxa geeft een op waarde gesorteerde lijst van mogelijke lekken — dubbele facturen, gesplitste facturen, prijswijzigingen, gewijzigde bankgegevens — met per bevinding de bronregel en de berekening.",
  primaryCta: "Gratis controle starten",
  secondaryCta: "Voorbeeldrapport bekijken",
  secondaryHref: "/sample-audit",
  sampleLabel: "Voorbeeldrapport: synthetische data, duidelijk gelabeld.",
  steps: [
    ["1. Bestand uploaden", "PDF, CSV, XLSX of XLS — precies het bestand dat u al heeft. Geen koppeling nodig."],
    ["2. Controle ontvangen", "Bevindingen op waarde gesorteerd, met bron, betrouwbaarheid en rekenwijze. Meestal binnen enkele minuten."],
    ["3. Zelf beslissen", "Elke bevinding openen, bevestigen of afwijzen. De beoordeling blijft van u."],
  ],
  offerTitle: "Wat u krijgt",
  offerBody:
    "Een screening met bewijs, geen controleverklaring en geen fiscaal advies. Elke bevinding noemt de bronregel of pagina, de betrouwbaarheid en de rekenwijze, zodat een professional hem in seconden kan bevestigen of afwijzen.",
  pricingTitle: "Prijzen",
  pricingNote: "Alle prijzen in euro. De gratis controle vereist geen account. Gepubliceerde prijzen, december 2026.",
  prices: [
    ["Gratis controle", "€ 0", "Eén bestand, drie belangrijkste bevindingen, zonder account."],
    ["Volledige controle", "€ 149", "Eenmalig, één bestand, volledig rapport met bewijs."],
    ["Pro", "€ 99 / maand", "Doorlopende controles voor uw eigen klanten."],
    ["Agency", "€ 399 / maand", "Klantwerkruimtes, 10 white-label controles per maand."],
  ],
  limitsTitle: "Wat de controle niet is",
  limits: [
    "Geen controleverklaring, geen fiscaal of juridisch advies.",
    "Geen oordeel over contracten die niet in het bestand zitten.",
    "Geen boekhouding, geen boekingen.",
    "Sommige beslissingen blijven menselijk: of een prijsstijging is afgesproken of een factuur al is gecrediteerd.",
  ],
  partnerTitle: "Voor kantoren: white-label",
  partnerBody:
    "Dezelfde controle, onder uw kantoornaam. Uw klant ziet onze merknaam niet, u factureert. Vanaf € 79 per controle, zonder abonnement.",
  partnerCta: "White-label programma bekijken",
  footnote:
    "Effluxa is een product van NeedAIHelp, Maricka 26, 11000 Belgrado, Servië. Contact: support@effluxa.com. Privacyvoorwaarden en algemene voorwaarden gelden voor alle controles.",
};

export default function NlPage() {
  return <LocaleLanding content={content} />;
}
