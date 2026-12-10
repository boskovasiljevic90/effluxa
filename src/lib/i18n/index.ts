/**
 * Product-wide localisation for the app UI (not the marketing site).
 *
 * Locale resolution order: explicit cookie set by the language switcher, then
 * the account's saved language, then English. Dictionaries fall back to English
 * key by key, so a partially translated surface never renders a raw key.
 */
export const APP_LOCALES = ["en", "de", "nl"] as const;
export type AppLocale = (typeof APP_LOCALES)[number];

export const LOCALE_COOKIE = "effluxa_locale";

export function isAppLocale(value?: string | null): value is AppLocale {
  return value === "en" || value === "de" || value === "nl";
}

export function normalizeAppLocale(value?: string | null): AppLocale {
  if (!value) return "en";
  const lower = value.toLowerCase();
  if (lower.startsWith("de")) return "de";
  if (lower.startsWith("nl")) return "nl";
  return "en";
}

export function localeLabel(locale: AppLocale) {
  return locale === "de" ? "Deutsch" : locale === "nl" ? "Nederlands" : "English";
}

export function reportLanguageName(locale: AppLocale) {
  return locale === "de" ? "German" : locale === "nl" ? "Dutch" : "English";
}

type Dict = Record<string, string>;

const EN: Dict = {
  "nav.dashboard": "Dashboard",
  "nav.reports": "Reports",
  "nav.clients": "Clients",
  "nav.controls": "Controls",
  "nav.upload": "Upload Audit",
  "nav.notifications": "Notifications",
  "nav.settings": "Settings",
  "nav.team": "Team",
  "nav.logout": "Logout",
  "nav.partner": "Partner",
  "nav.language": "Language",

  "report.notFound": "Report not found.",
  "report.eyebrow": "Financial leakage audit",
  "report.client": "Client",
  "report.fullAudit": "Full audit",
  "report.preview": "Preview",
  "report.leakageScore": "Leakage score",
  "report.leakageScoreHelp": "Higher scores indicate more leakage risk to review.",
  "report.estimatedSavings": "Estimated savings",
  "report.locked": "Locked",
  "report.unlockToReveal": "Unlock the full audit to reveal the opportunity.",
  "report.conservativeOpportunity": "Conservative opportunity identified in this file.",
  "report.riskLevel": "Risk level",
  "report.confidence": "Confidence",
  "report.reportAccess": "Report access",
  "report.full": "Full",
  "report.allVisible": "All available findings are visible.",
  "report.unlockToContinue": "Unlock the full audit to continue.",
  "report.executiveOverview": "Executive overview",
  "report.whatFound": "What {brand} found",
  "report.quantifiedMap": "Quantified review map",
  "report.whatRulesQuantified": "What the rules quantified",
  "report.quickWins": "Quick Wins",
  "report.highCostCategories": "High Cost Categories",
  "report.duplicateRisks": "Duplicate Payment Risks",
  "report.cashFlow": "Cash Flow Observations",
  "report.cfoSummary": "CFO Summary",
  "report.keyFindings": "Key Findings",
  "report.topVendors": "Top Vendors",
  "report.recommendations": "AI Recommendations",
  "report.insufficientData": "Insufficient data",
  "report.unlockToView": "Unlock to view",
  "report.includedInFullAudit": "Included in full audit",
  "report.limitedData": "Limited-data report",
  "report.disclaimer":
    "This report is a screening review with evidence and is not an audit opinion, tax or accounting advice.",
  "report.generatedWith": "Generated with the Effluxa audit engine.",
  "report.sharedTitle": "Shared AI Financial Leak Audit",

  "share.notFound": "Shared report not found",
  "share.notFoundHelp": "This link may be invalid or no longer available.",
  "share.executiveSummary": "Executive Summary",
  "share.leakageScore": "Leakage Score",
  "share.estimatedSavings": "Estimated Savings Opportunity",
  "share.riskLevel": "Risk Level",
  "share.quickWins": "Quick Wins",
  "share.highCostCategories": "High Cost Categories",
  "share.duplicateRisks": "Duplicate Payment Risks",
  "share.cashFlow": "Cash Flow Observations",
  "share.cfoSummary": "CFO Summary",
  "share.keyFindings": "Key Findings",
  "share.topVendors": "Top Vendors",
  "share.recommendations": "AI Recommendations",

  "upload.title": "Upload a financial file",
  "upload.subtitle": "PDF invoice pack, AP ledger, bank statement, CSV or Excel export. Everything stays private until analysis.",
  "settings.title": "Account settings",
  "settings.subtitle": "Manage your firm, plan, notifications and access.",

  "common.loading": "Loading…",
  "common.export": "Export",
  "common.download": "Download",
  "common.share": "Share",
  "common.copyLink": "Copy link",
  "common.open": "Open",
  "common.back": "Back",
  "common.close": "Close",
  "common.save": "Save",
  "common.cancel": "Cancel",
  "common.delete": "Delete",
  "common.confirm": "Confirm",
  "report.metrics.potentialDuplicate": "Potential duplicate exposure",
  "report.metrics.avoidableCost": "Avoidable-cost run-rate",
  "report.metrics.workingCapital": "Working-capital exposure",
  "report.metrics.controlRisk": "Control-risk exposure",
  "report.evidenceKicker": "Evidence-backed findings",
  "report.verifiedFindings": "Verified control findings",
  "report.instances": "{count} instances",
  "report.savingsTitle": "Estimated Savings Opportunity",
  "report.delete": "Delete Report",
  "report.downloadPdf": "Download Full Audit PDF",
  "report.share": "Share report",
  "report.verifiedLabel": "Verified",
  "dash.eyebrow": "Workspace overview",
  "dash.welcome": "Welcome back",
  "dash.subtitle": "Run a leakage review, see what changed since the last period, and keep every file in one place.",
  "dash.firstAudit": "First audit",
  "dash.firstAuditTitle": "Run your first audit in about two minutes",
  "dash.step1": "Upload",
  "dash.step1Body": "PDF invoices, bank statement, CSV or Excel export.",
  "dash.step2": "Review",
  "dash.step3": "Export",
  "dash.metric.audits": "Audits",
  "dash.metric.avgScore": "Average score",
  "dash.metric.savings": "Savings identified",
  "dash.metric.plan": "Plan status",
  "dash.metric.acrossAll": "Across all files",
  "dash.metric.noAudits": "No audits yet",
  "dash.recent": "Recent audits",
  "dash.gettingStarted": "Getting started",
  "dash.newAudit": "New audit",
  "dash.uploadFile": "Upload financial file",
  "dash.reviewNext": "Review next",
  "dash.viewReport": "View report",

};

const DE: Dict = {
  "nav.dashboard": "Dashboard",
  "nav.reports": "Berichte",
  "nav.clients": "Mandanten",
  "nav.controls": "Maßnahmen",
  "nav.upload": "Prüfung hochladen",
  "nav.notifications": "Benachrichtigungen",
  "nav.settings": "Einstellungen",
  "nav.team": "Team",
  "nav.logout": "Abmelden",
  "nav.partner": "Partner",
  "nav.language": "Sprache",

  "report.notFound": "Bericht nicht gefunden.",
  "report.eyebrow": "Prüfung auf Finanzleckagen",
  "report.client": "Mandant",
  "report.fullAudit": "Vollständige Prüfung",
  "report.preview": "Vorschau",
  "report.leakageScore": "Leckage-Score",
  "report.leakageScoreHelp": "Höhere Werte bedeuten mehr zu prüfendes Leckagerisiko.",
  "report.estimatedSavings": "Mögliche Ersparnis",
  "report.locked": "Gesperrt",
  "report.unlockToReveal": "Schalten Sie die vollständige Prüfung frei, um das Potenzial zu sehen.",
  "report.conservativeOpportunity": "Konservativ geschätztes Potenzial in dieser Datei.",
  "report.riskLevel": "Risikoniveau",
  "report.confidence": "Konfidenz",
  "report.reportAccess": "Berichtszugriff",
  "report.full": "Vollständig",
  "report.allVisible": "Alle verfügbaren Befunde sind sichtbar.",
  "report.unlockToContinue": "Schalten Sie die vollständige Prüfung frei, um fortzufahren.",
  "report.executiveOverview": "Zusammenfassung für Entscheider",
  "report.whatFound": "Was {brand} gefunden hat",
  "report.quantifiedMap": "Quantifizierte Prüfmatrix",
  "report.whatRulesQuantified": "Was die Regeln quantifiziert haben",
  "report.quickWins": "Schnelle Erfolge",
  "report.highCostCategories": "Hochkosten-Kategorien",
  "report.duplicateRisks": "Risiken doppelter Zahlungen",
  "report.cashFlow": "Cashflow-Beobachtungen",
  "report.cfoSummary": "CFO-Zusammenfassung",
  "report.keyFindings": "Wichtigste Befunde",
  "report.topVendors": "Top-Lieferanten",
  "report.recommendations": "Empfohlene Maßnahmen",
  "report.insufficientData": "Unzureichende Daten",
  "report.unlockToView": "Zur Ansicht freischalten",
  "report.includedInFullAudit": "In der vollständigen Prüfung enthalten",
  "report.limitedData": "Bericht mit begrenzter Datenlage",
  "report.disclaimer":
    "Dieser Bericht ist eine Screening-Prüfung mit Belegen und kein Prüfungsurteil, keine Steuer- oder Buchhaltungsberatung.",
  "report.generatedWith": "Erstellt mit der Effluxa-Prüfungsengine.",
  "report.sharedTitle": "Geteilte KI-Prüfung auf Finanzleckagen",

  "share.notFound": "Geteilter Bericht nicht gefunden",
  "share.notFoundHelp": "Dieser Link ist möglicherweise ungültig oder nicht mehr verfügbar.",
  "share.executiveSummary": "Zusammenfassung",
  "share.leakageScore": "Leckage-Score",
  "share.estimatedSavings": "Mögliche Ersparnis",
  "share.riskLevel": "Risikoniveau",
  "share.quickWins": "Schnelle Erfolge",
  "share.highCostCategories": "Hochkosten-Kategorien",
  "share.duplicateRisks": "Risiken doppelter Zahlungen",
  "share.cashFlow": "Cashflow-Beobachtungen",
  "share.cfoSummary": "CFO-Zusammenfassung",
  "share.keyFindings": "Wichtigste Befunde",
  "share.topVendors": "Top-Lieferanten",
  "share.recommendations": "Empfohlene Maßnahmen",

  "upload.title": "Finanzdatei hochladen",
  "upload.subtitle": "PDF-Rechnungspaket, Kreditorenbuch, Kontoauszug, CSV- oder Excel-Export. Alles bleibt privat bis zur Analyse.",
  "settings.title": "Kontoeinstellungen",
  "settings.subtitle": "Verwalten Sie Firma, Tarif, Benachrichtigungen und Zugriff.",

  "common.loading": "Wird geladen…",
  "common.export": "Exportieren",
  "common.download": "Herunterladen",
  "common.share": "Teilen",
  "common.copyLink": "Link kopieren",
  "common.open": "Öffnen",
  "common.back": "Zurück",
  "common.close": "Schließen",
  "common.save": "Speichern",
  "common.cancel": "Abbrechen",
  "common.delete": "Löschen",
  "common.confirm": "Bestätigen",
  "report.metrics.potentialDuplicate": "Risiko doppelter Zahlungen",
  "report.metrics.avoidableCost": "Vermeidbare Kosten pro Monat",
  "report.metrics.workingCapital": "Working-Capital-Risiko",
  "report.metrics.controlRisk": "Kontrollrisiko",
  "report.evidenceKicker": "Belegte Befunde",
  "report.verifiedFindings": "Geprüfte Kontrollbefunde",
  "report.instances": "{count} Vorfälle",
  "report.savingsTitle": "Mögliche Ersparnis",
  "report.delete": "Bericht löschen",
  "report.downloadPdf": "Vollständige Prüfung als PDF",
  "report.share": "Bericht teilen",
  "report.verifiedLabel": "Geprüft",
  "dash.eyebrow": "Arbeitsbereich-Übersicht",
  "dash.welcome": "Willkommen zurück",
  "dash.subtitle": "Prüfen Sie eine Datei, sehen Sie die Veränderung zur Vorperiode und behalten Sie jede Datei an einem Ort.",
  "dash.firstAudit": "Erste Prüfung",
  "dash.firstAuditTitle": "Erste Prüfung in etwa zwei Minuten",
  "dash.step1": "Hochladen",
  "dash.step1Body": "PDF-Rechnungen, Kontoauszug, CSV- oder Excel-Export.",
  "dash.step2": "Prüfen",
  "dash.step3": "Exportieren",
  "dash.metric.audits": "Prüfungen",
  "dash.metric.avgScore": "Durchschnitts-Score",
  "dash.metric.savings": "Erkannte Ersparnis",
  "dash.metric.plan": "Tarifstatus",
  "dash.metric.acrossAll": "Über alle Dateien",
  "dash.metric.noAudits": "Noch keine Prüfungen",
  "dash.recent": "Letzte Prüfungen",
  "dash.gettingStarted": "Erste Schritte",
  "dash.newAudit": "Neue Prüfung",
  "dash.uploadFile": "Finanzdatei hochladen",
  "dash.reviewNext": "Als Nächstes prüfen",
  "dash.viewReport": "Bericht ansehen",

};

const NL: Dict = {
  "nav.dashboard": "Dashboard",
  "nav.reports": "Rapporten",
  "nav.clients": "Klanten",
  "nav.controls": "Acties",
  "nav.upload": "Controle uploaden",
  "nav.notifications": "Meldingen",
  "nav.settings": "Instellingen",
  "nav.team": "Team",
  "nav.logout": "Uitloggen",
  "nav.partner": "Partner",
  "nav.language": "Taal",

  "report.notFound": "Rapport niet gevonden.",
  "report.eyebrow": "Controle op financiële lekken",
  "report.client": "Klant",
  "report.fullAudit": "Volledige controle",
  "report.preview": "Voorbeeld",
  "report.leakageScore": "Lekkagescore",
  "report.leakageScoreHelp": "Hogere scores betekenen meer lekkagerisico om te controleren.",
  "report.estimatedSavings": "Mogelijke besparing",
  "report.locked": "Vergrendeld",
  "report.unlockToReveal": "Ontgrendel de volledige controle om het potentieel te zien.",
  "report.conservativeOpportunity": "Conservatief geschat potentieel in dit bestand.",
  "report.riskLevel": "Risiconiveau",
  "report.confidence": "Betrouwbaarheid",
  "report.reportAccess": "Rapporttoegang",
  "report.full": "Volledig",
  "report.allVisible": "Alle beschikbare bevindingen zijn zichtbaar.",
  "report.unlockToContinue": "Ontgrendel de volledige controle om door te gaan.",
  "report.executiveOverview": "Samenvatting voor beslissers",
  "report.whatFound": "Wat {brand} heeft gevonden",
  "report.quantifiedMap": "Gekwantificeerde controlemap",
  "report.whatRulesQuantified": "Wat de regels hebben gekwantificeerd",
  "report.quickWins": "Snelle successen",
  "report.highCostCategories": "Categorieën met hoge kosten",
  "report.duplicateRisks": "Risico's op dubbele betalingen",
  "report.cashFlow": "Cashflow-observaties",
  "report.cfoSummary": "CFO-samenvatting",
  "report.keyFindings": "Belangrijkste bevindingen",
  "report.topVendors": "Top-leveranciers",
  "report.recommendations": "Aanbevolen acties",
  "report.insufficientData": "Onvoldoende data",
  "report.unlockToView": "Ontgrendel om te bekijken",
  "report.includedInFullAudit": "Inbegrepen in volledige controle",
  "report.limitedData": "Rapport met beperkte data",
  "report.disclaimer":
    "Dit rapport is een screening met bewijs en geen controleverklaring, fiscaal of boekhoudadvies.",
  "report.generatedWith": "Gegenereerd met de Effluxa-auditengine.",
  "report.sharedTitle": "Gedeelde AI-controle op financiële lekken",

  "share.notFound": "Gedeeld rapport niet gevonden",
  "share.notFoundHelp": "Deze link is mogelijk ongeldig of niet meer beschikbaar.",
  "share.executiveSummary": "Samenvatting",
  "share.leakageScore": "Lekkagescore",
  "share.estimatedSavings": "Mogelijke besparing",
  "share.riskLevel": "Risiconiveau",
  "share.quickWins": "Snelle successen",
  "share.highCostCategories": "Categorieën met hoge kosten",
  "share.duplicateRisks": "Risico's op dubbele betalingen",
  "share.cashFlow": "Cashflow-observaties",
  "share.cfoSummary": "CFO-samenvatting",
  "share.keyFindings": "Belangrijkste bevindingen",
  "share.topVendors": "Top-leveranciers",
  "share.recommendations": "Aanbevolen acties",

  "upload.title": "Financieel bestand uploaden",
  "upload.subtitle": "PDF-factuurpakket, crediteurenboek, bankafschrift, CSV- of Excel-export. Alles blijft privé tot de analyse.",
  "settings.title": "Accountinstellingen",
  "settings.subtitle": "Beheer uw kantoor, plan, meldingen en toegang.",

  "common.loading": "Laden…",
  "common.export": "Exporteren",
  "common.download": "Downloaden",
  "common.share": "Delen",
  "common.copyLink": "Link kopiëren",
  "common.open": "Openen",
  "common.back": "Terug",
  "common.close": "Sluiten",
  "common.save": "Opslaan",
  "common.cancel": "Annuleren",
  "common.delete": "Verwijderen",
  "common.confirm": "Bevestigen",
  "report.metrics.potentialDuplicate": "Risico op dubbele betalingen",
  "report.metrics.avoidableCost": "Vermijdbare kosten per maand",
  "report.metrics.workingCapital": "Working-capitalrisico",
  "report.metrics.controlRisk": "Controlerisico",
  "report.evidenceKicker": "Onderbouwde bevindingen",
  "report.verifiedFindings": "Gecontroleerde controlebevindingen",
  "report.instances": "{count} gevallen",
  "report.savingsTitle": "Mogelijke besparing",
  "report.delete": "Rapport verwijderen",
  "report.downloadPdf": "Volledige controle als PDF",
  "report.share": "Rapport delen",
  "report.verifiedLabel": "Gecontroleerd",
  "dash.eyebrow": "Werkruimte-overzicht",
  "dash.welcome": "Welkom terug",
  "dash.subtitle": "Controleer een bestand, zie wat er sinds de vorige periode veranderde en bewaar elk bestand op één plek.",
  "dash.firstAudit": "Eerste controle",
  "dash.firstAuditTitle": "Eerste controle in ongeveer twee minuten",
  "dash.step1": "Uploaden",
  "dash.step1Body": "PDF-facturen, bankafschrift, CSV- of Excel-export.",
  "dash.step2": "Controleren",
  "dash.step3": "Exporteren",
  "dash.metric.audits": "Controles",
  "dash.metric.avgScore": "Gemiddelde score",
  "dash.metric.savings": "Gevonden besparing",
  "dash.metric.plan": "Planstatus",
  "dash.metric.acrossAll": "Over alle bestanden",
  "dash.metric.noAudits": "Nog geen controles",
  "dash.recent": "Recente controles",
  "dash.gettingStarted": "Aan de slag",
  "dash.newAudit": "Nieuwe controle",
  "dash.uploadFile": "Financieel bestand uploaden",
  "dash.reviewNext": "Volgende controleren",
  "dash.viewReport": "Rapport bekijken",

};

const DICTS: Record<AppLocale, Dict> = { en: EN, de: DE, nl: NL };

export function t(locale: AppLocale, key: string, params?: Record<string, string>): string {
  const dict = DICTS[locale] || EN;
  let value = dict[key] ?? EN[key] ?? key;
  if (params) {
    for (const [name, replacement] of Object.entries(params)) {
      value = value.replaceAll(`{${name}}`, replacement);
    }
  }
  return value;
}

/** Locale for a given account, honouring an explicit cookie override. */
export function resolveAccountLocale({
  cookieLocale,
  accountLanguage,
}: {
  cookieLocale?: string | null;
  accountLanguage?: string | null;
}): AppLocale {
  if (isAppLocale(cookieLocale)) return cookieLocale;
  return normalizeAppLocale(accountLanguage);
}
