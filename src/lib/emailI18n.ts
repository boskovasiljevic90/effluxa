/**
 * Transactional email copy in the account's language.
 *
 * Emails are sent from server routes and cron jobs that already load the user,
 * so the language is passed explicitly instead of guessed. English remains the
 * fallback for every missing key.
 */
export type MailLocale = "en" | "de" | "nl";

export function mailLocale(value?: string | null): MailLocale {
  const lower = (value || "").toLowerCase();
  if (lower.startsWith("de")) return "de";
  if (lower.startsWith("nl")) return "nl";
  return "en";
}

export const MAIL_COPY = {
  en: {
    resetSubject: "Reset your Effluxa password",
    resetTitle: "Reset your Effluxa password",
    resetBody: "Click the button below to create a new password.",
    resetButton: "Reset Password",
    resetExpiry: "This link expires in 30 minutes.",
    resetIgnore: "If you did not request this, you can ignore this email.",
    welcomeSubject: "Welcome to Effluxa",
    welcomeTitle: "Welcome to Effluxa",
    welcomeBody: "Your AI financial intelligence workspace is ready.",
    welcomeBody2: "Start by uploading a financial file such as an invoice, statement, CSV export, or Excel report.",
    welcomeButton: "Upload Your First Audit",
    welcomeNote: "Effluxa reports are AI-generated and provided for informational purposes only.",
    inviteSubject: "You have been invited to an Effluxa Business workspace",
    inviteTitle: "You're invited to Effluxa",
    inviteBody: "invited you to join their Effluxa Business workspace.",
    inviteBody2: "Use this same email address to create your account or log in.",
    inviteButton: "Join Workspace",
    reminderSubject: "Your first Effluxa audit is waiting",
    reminderTitle: "Your first Effluxa audit is waiting",
    reminderBody: "You created an account but have not uploaded a file yet. One file is enough to see whether the engine finds something.",
    reminderButton: "Upload a file",
    contactSubject: "We received your Effluxa message",
    contactTitle: "We received your message",
    contactBody: "Thank you for contacting Effluxa. We answer on business days.",
    contactBody2: "This is an automated confirmation, no reply is needed.",
  },
  de: {
    resetSubject: "Setzen Sie Ihr Effluxa-Passwort zurück",
    resetTitle: "Effluxa-Passwort zurücksetzen",
    resetBody: "Klicken Sie auf die Schaltfläche, um ein neues Passwort zu erstellen.",
    resetButton: "Passwort zurücksetzen",
    resetExpiry: "Dieser Link läuft in 30 Minuten ab.",
    resetIgnore: "Wenn Sie das nicht angefordert haben, ignorieren Sie diese E-Mail.",
    welcomeSubject: "Willkommen bei Effluxa",
    welcomeTitle: "Willkommen bei Effluxa",
    welcomeBody: "Ihr Arbeitsbereich für KI-Finanzanalyse ist bereit.",
    welcomeBody2: "Laden Sie eine Finanzdatei hoch: Rechnung, Kontoauszug, CSV-Export oder Excel-Bericht.",
    welcomeButton: "Erste Prüfung hochladen",
    welcomeNote: "Effluxa-Berichte werden von KI erstellt und dienen nur zur Information.",
    inviteSubject: "Einladung in einen Effluxa-Business-Arbeitsbereich",
    inviteTitle: "Sie sind zu Effluxa eingeladen",
    inviteBody: "hat Sie in den Effluxa-Business-Arbeitsbereich eingeladen.",
    inviteBody2: "Verwenden Sie dieselbe E-Mail-Adresse, um ein Konto zu erstellen oder sich anzumelden.",
    inviteButton: "Arbeitsbereich beitreten",
    reminderSubject: "Ihre erste Effluxa-Prüfung wartet",
    reminderTitle: "Ihre erste Effluxa-Prüfung wartet",
    reminderBody: "Sie haben ein Konto erstellt, aber noch keine Datei hochgeladen. Eine Datei genügt, um zu sehen, ob die Engine etwas findet.",
    reminderButton: "Datei hochladen",
    contactSubject: "Wir haben Ihre Effluxa-Nachricht erhalten",
    contactTitle: "Wir haben Ihre Nachricht erhalten",
    contactBody: "Danke, dass Sie Effluxa kontaktiert haben. Wir antworten an Werktagen.",
    contactBody2: "Dies ist eine automatische Bestätigung, eine Antwort ist nicht nötig.",
  },
  nl: {
    resetSubject: "Stel uw Effluxa-wachtwoord opnieuw in",
    resetTitle: "Effluxa-wachtwoord opnieuw instellen",
    resetBody: "Klik op de knop hieronder om een nieuw wachtwoord aan te maken.",
    resetButton: "Wachtwoord opnieuw instellen",
    resetExpiry: "Deze link verloopt in 30 minuten.",
    resetIgnore: "Als u dit niet heeft aangevraagd, kunt u deze e-mail negeren.",
    welcomeSubject: "Welkom bij Effluxa",
    welcomeTitle: "Welkom bij Effluxa",
    welcomeBody: "Uw werkruimte voor AI-financieel inzicht is klaar.",
    welcomeBody2: "Begin met het uploaden van een financieel bestand: factuur, afschrift, CSV-export of Excel-rapport.",
    welcomeButton: "Eerste controle uploaden",
    welcomeNote: "Effluxa-rapporten worden door AI gegenereerd en zijn alleen ter informatie.",
    inviteSubject: "U bent uitgenodigd voor een Effluxa Business-werkruimte",
    inviteTitle: "U bent uitgenodigd voor Effluxa",
    inviteBody: "heeft u uitgenodigd voor de Effluxa Business-werkruimte.",
    inviteBody2: "Gebruik hetzelfde e-mailadres om een account aan te maken of in te loggen.",
    inviteButton: "Werkruimte betreden",
    reminderSubject: "Uw eerste Effluxa-controle wacht",
    reminderTitle: "Uw eerste Effluxa-controle wacht",
    reminderBody: "U heeft een account aangemaakt maar nog geen bestand geüpload. Eén bestand is genoeg om te zien of de engine iets vindt.",
    reminderButton: "Bestand uploaden",
    contactSubject: "We hebben uw Effluxa-bericht ontvangen",
    contactTitle: "We hebben uw bericht ontvangen",
    contactBody: "Bedankt voor uw bericht aan Effluxa. We antwoorden op werkdagen.",
    contactBody2: "Dit is een automatische bevestiging, een antwoord is niet nodig.",
  },
} as const;

export function mailCopy(locale: MailLocale) {
  return MAIL_COPY[locale] || MAIL_COPY.en;
}
