import type { AppLocale } from "@/lib/i18n";

type ToolStrings = {
  badge: string;
  title: string;
  lead: string;
  steps: Array<[string, string]>;
  cta: string;
  card: { name: string; body: string; tag: string };
};

export const TOOL_COPY: Record<AppLocale, {
  indexTitle: string;
  indexLead: string;
  indexEyebrow: string;
  duplicate: ToolStrings;
  price: ToolStrings;
  overlap: ToolStrings;
  instant: { name: string; body: string; tag: string };
  sample: { name: string; body: string; tag: string };
}> = {
  en: {
    indexEyebrow: "Free tools",
    indexTitle: "Start with the file you already have.",
    indexLead: "No demo call, no integration project and no account for the first check. Use a tool, see real output, and pay only when the evidence is worth acting on.",
    duplicate: {
      badge: "Free tool · runs in your browser · nothing uploaded",
      title: "Find duplicate invoices in a ledger CSV.",
      lead: "Exact duplicates, same vendor and amount with a different reference, and matches inside a 45-day window. No account, no upload, no AI model reading your data.",
      steps: [
        ["Export the ledger", "Any accounts-payable export with vendor, amount, invoice reference and date columns works."],
        ["Check the mapping", "The tool detects the columns. Correct the mapping if a header is ambiguous."],
        ["Review each match", "A duplicate row is a review signal. Confirm payment status, credit notes and approval before acting."],
      ],
      cta: "Open the tool",
      card: { name: "Duplicate invoice finder", body: "Find exact and near-duplicate invoices in an accounts-payable CSV. Runs locally in your browser.", tag: "Live · free" },
    },
    price: {
      badge: "Free tool · runs in your browser · nothing uploaded",
      title: "See which vendor prices increased.",
      lead: "Compare two exports from different dates and see which unit prices rose, by how much, and on which items. No account, no upload.",
      steps: [
        ["Compare two periods", "Paste or drop both exports with vendor, item and unit price columns."],
        ["Rank the increases", "The tool ranks the increases by estimated impact on your spend."],
        ["Start the conversation", "Use the list as a supplier negotiation starting point, not as proof of overcharging."],
      ],
      cta: "Open the tool",
      card: { name: "Vendor price increase checker", body: "Compare two exports and see which vendor unit prices increased, ranked by estimated impact. Runs locally in your browser.", tag: "Live · free" },
    },
    overlap: {
      badge: "Free tool · runs in your browser · nothing uploaded",
      title: "Find overlapping software and unused seats.",
      lead: "Drop a subscription export and see where two tools do the same job, and where seats are paid for but not used. No account, no upload.",
      steps: [
        ["Export subscriptions", "Any SaaS or software subscription export with tool name, category, seats and cost."],
        ["Group and compare", "The tool groups tools by category and flags duplicates across vendors."],
        ["Verify before cancelling", "Check contracts and renewal dates before removing a tool your team still uses."],
      ],
      cta: "Open the tool",
      card: { name: "Software overlap scanner", body: "Find overlapping SaaS tools and unused seats in a subscription export. Runs locally in your browser.", tag: "Live · free" },
    },
    instant: { name: "Financial file leakage check", body: "Upload one PDF, CSV or Excel pack and get a real, evidence-linked screen across 32 financial-control rules.", tag: "Live · free" },
    sample: { name: "Sample audit report", body: "See the structure of a complete Effluxa audit before using your own data.", tag: "Live · sample" },
  },
  de: {
    indexEyebrow: "Kostenlose Werkzeuge",
    indexTitle: "Starten Sie mit der Datei, die Sie schon haben.",
    indexLead: "Kein Demo-Termin, kein Integrationsprojekt und kein Konto für die erste Prüfung. Werkzeug nutzen, echtes Ergebnis sehen und nur zahlen, wenn die Belege es wert sind.",
    duplicate: {
      badge: "Kostenloses Werkzeug · läuft im Browser · kein Upload",
      title: "Doppelte Rechnungen in einer Kreditorendatei finden.",
      lead: "Exakte Duplikate, gleicher Lieferant und Betrag mit anderer Referenz sowie Treffer in einem 45-Tage-Fenster. Kein Konto, kein Upload, kein KI-Modell liest Ihre Daten.",
      steps: [
        ["Ledger exportieren", "Jeder Kreditorenexport mit Lieferant, Betrag, Rechnungsreferenz und Datum funktioniert."],
        ["Zuordnung prüfen", "Das Werkzeug erkennt die Spalten. Korrigieren Sie die Zuordnung, wenn eine Spalte unklar ist."],
        ["Treffer prüfen", "Eine doppelte Zeile ist ein Prüfsignal. Prüfen Sie Zahlungsstatus, Gutschriften und Freigabe vor jeder Aktion."],
      ],
      cta: "Werkzeug öffnen",
      card: { name: "Doppelte Rechnungen finden", body: "Exakte und nahezu doppelte Rechnungen in einer Kreditorendatei finden. Läuft lokal im Browser.", tag: "Live · kostenlos" },
    },
    price: {
      badge: "Kostenloses Werkzeug · läuft im Browser · kein Upload",
      title: "Sehen Sie, welche Lieferantenpreise gestiegen sind.",
      lead: "Vergleichen Sie zwei Exporte aus verschiedenen Zeiträumen und sehen Sie, welche Stückpreise gestiegen sind, um wie viel und bei welchen Artikeln. Kein Konto, kein Upload.",
      steps: [
        ["Zwei Perioden vergleichen", "Fügen Sie beide Exporte mit Lieferant, Artikel und Stückpreis ein."],
        ["Anstiege sortieren", "Das Werkzeug sortiert die Anstiege nach geschätzter Auswirkung auf Ihre Ausgaben."],
        ["Gespräch beginnen", "Nutzen Sie die Liste als Ausgangspunkt für Verhandlungen, nicht als Beweis für Überzahlung."],
      ],
      cta: "Werkzeug öffnen",
      card: { name: "Preisentwicklung prüfen", body: "Zwei Exporte vergleichen und sehen, welche Lieferantenpreise gestiegen sind, sortiert nach Auswirkung. Läuft lokal im Browser.", tag: "Live · kostenlos" },
    },
    overlap: {
      badge: "Kostenloses Werkzeug · läuft im Browser · kein Upload",
      title: "Überlappende Software und ungenutzte Plätze finden.",
      lead: "Fügen Sie einen Abo-Export ein und sehen Sie, wo zwei Tools dieselbe Aufgabe erfüllen und wo Plätze bezahlt, aber nicht genutzt werden. Kein Konto, kein Upload.",
      steps: [
        ["Abos exportieren", "Jeder SaaS- oder Software-Export mit Toolname, Kategorie, Plätzen und Kosten."],
        ["Gruppieren und vergleichen", "Das Werkzeug gruppiert Tools nach Kategorie und markiert Duplikate über Anbieter hinweg."],
        ["Vor Kündigung prüfen", "Prüfen Sie Verträge und Verlängerungstermine, bevor Sie ein genutztes Tool entfernen."],
      ],
      cta: "Werkzeug öffnen",
      card: { name: "Software-Überschneidungen", body: "Überlappende SaaS-Tools und ungenutzte Plätze in einem Abo-Export finden. Läuft lokal im Browser.", tag: "Live · kostenlos" },
    },
    instant: { name: "Prüfung auf Finanzleckagen", body: "Eine PDF-, CSV- oder Excel-Datei hochladen und eine belegte Prüfung über 32 Finanzkontrollregeln erhalten.", tag: "Live · kostenlos" },
    sample: { name: "Beispiel-Prüfbericht", body: "Struktur einer vollständigen Effluxa-Prüfung ansehen, bevor Sie eigene Daten nutzen.", tag: "Live · Beispiel" },
  },
  nl: {
    indexEyebrow: "Gratis instrumenten",
    indexTitle: "Begin met het bestand dat u al heeft.",
    indexLead: "Geen demogesprek, geen integratieproject en geen account voor de eerste controle. Gebruik een instrument, zie echte output en betaal pas als het bewijs het waard is.",
    duplicate: {
      badge: "Gratis instrument · werkt in de browser · niets geüpload",
      title: "Dubbele facturen in een crediteurenbestand vinden.",
      lead: "Exacte duplicaten, dezelfde leverancier en hetzelfde bedrag met een andere referentie, en treffers binnen 45 dagen. Geen account, geen upload, geen AI-model dat uw data leest.",
      steps: [
        ["Exporteer het grootboek", "Elke crediteuren-export met leverancier, bedrag, factuurreferentie en datum werkt."],
        ["Controleer de toewijzing", "Het instrument herkent de kolommen. Corrigeer de toewijzing als een kolom onduidelijk is."],
        ["Beoordeel elke treffer", "Een dubbele regel is een signaal. Controleer betaalstatus, creditnota's en goedkeuring."],
      ],
      cta: "Instrument openen",
      card: { name: "Dubbele facturen vinden", body: "Exacte en bijna-dubbele facturen in een crediteurenbestand vinden. Werkt lokaal in de browser.", tag: "Live · gratis" },
    },
    price: {
      badge: "Gratis instrument · werkt in de browser · niets geüpload",
      title: "Zie welke leveranciersprijzen stegen.",
      lead: "Vergelijk twee exports uit verschillende periodes en zie welke stukprijzen stegen, met hoeveel en bij welke artikelen. Geen account, geen upload.",
      steps: [
        ["Vergelijk twee periodes", "Plak of sleep beide exports met leverancier, artikel en stukprijs."],
        ["Rangschik de stijgingen", "Het instrument rangschikt stijgingen op geschatte impact op uw uitgaven."],
        ["Start het gesprek", "Gebruik de lijst als startpunt voor onderhandeling, niet als bewijs van overbetaling."],
      ],
      cta: "Instrument openen",
      card: { name: "Prijsontwikkeling controleren", body: "Vergelijk twee exports en zie welke leveranciersprijzen stegen, gerangschikt op impact. Werkt lokaal in de browser.", tag: "Live · gratis" },
    },
    overlap: {
      badge: "Gratis instrument · werkt in de browser · niets geüpload",
      title: "Overlappende software en ongebruikte plaatsen vinden.",
      lead: "Sleep een abonnementenexport erin en zie waar twee tools hetzelfde doen en waar plaatsen betaald maar niet gebruikt worden. Geen account, geen upload.",
      steps: [
        ["Exporteer abonnementen", "Elke SaaS- of software-export met toolnaam, categorie, plaatsen en kosten."],
        ["Groepeer en vergelijk", "Het instrument groepeert tools per categorie en markeert duplicaten tussen leveranciers."],
        ["Controleer voor opzeggen", "Controleer contracten en verlengdata voordat u een tool verwijdert die nog gebruikt wordt."],
      ],
      cta: "Instrument openen",
      card: { name: "Software-overlap", body: "Overlappende SaaS-tools en ongebruikte plaatsen in een abonnementenexport vinden. Werkt lokaal in de browser.", tag: "Live · gratis" },
    },
    instant: { name: "Controle op financiële lekken", body: "Upload één PDF-, CSV- of Excel-bestand en krijg een onderbouwde controle over 32 financiële controleregels.", tag: "Live · gratis" },
    sample: { name: "Voorbeeld controlerapport", body: "Bekijk de structuur van een volledige Effluxa-controle voordat u eigen data gebruikt.", tag: "Live · voorbeeld" },
  },
};
