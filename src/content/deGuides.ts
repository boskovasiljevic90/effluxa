/**
 * German guide content for /de/ratgeber/[slug].
 *
 * Kept as plain data so the page, sitemap and any future hub can share one
 * source of truth. Product facts shown next to these guides live in the page
 * component and follow src/lib/effluxaProductKnowledge.ts.
 */
export type DeGuide = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  whyItMatters: string;
  signals: string[];
  workflow: string[];
  questions: string[];
  caveat: string;
  faq: { q: string; a: string }[];
};

export const DE_GUIDES: Record<string, DeGuide> = {
  "doppelte-rechnungen-finden": {
    slug: "doppelte-rechnungen-finden",
    title: "Doppelte Rechnungen finden: 7 Prüfschritte",
    h1: "Doppelte Rechnungen finden: 7 Prüfschritte für Kreditoren",
    description:
      "So finden Sie doppelte Rechnungen in Kreditorendateien: 7 Prüfschritte, typische Signale und die entscheidenden Fragen, die Sie vor jeder Korrektur klären sollten.",
    intro:
      "Doppelte Rechnungen finden Sie, indem Sie jede Zahlung anhand von Lieferant, Rechnungsnummer, Datum, Betrag, Währung und Zahlungsstatus prüfen – nicht anhand einer einzelnen Spalte. Die meisten Dubletten fallen nicht als exakte Kopie auf, sondern als nahezu gleiche Buchung mit anderer Referenz, geteiltem Betrag oder fehlender Gutschrift. Eine belastbare Prüfung beginnt deshalb bei der Quellzeile und endet mit einem dokumentierten Ergebnis, nicht mit einem Verdacht.",
    whyItMatters:
      "Doppelte Rechnungen sind selten spektakulär, aber sie summieren sich: eine zweite Zahlung für dieselbe Leistung, ein geteilter Betrag unter der Freigabegrenze oder eine Gutschrift, die nie verrechnet wurde. Das bindet Liquidität und verzerrt die Kreditorenalterung. Eine strukturierte Prüfung macht aus einem diffusen Verdacht eine kurze, abarbeitbare Liste und schützt das Team davor, jede Auffälligkeit als Fehler zu behandeln. Wenn Sie dieselben Kriterien jedes Quartal anwenden, zeigt sich außerdem, ob dieselbe Kontrolllücke wiederkehrt.",
    signals: [
      "Gleicher Lieferant, gleiche Rechnungsnummer, gleicher oder ähnlicher Betrag – die Zeile erscheint zweimal im Export, in derselben oder in einer anderen Periode.",
      "Zwei Buchungen mit identischem Betrag und demselben Lieferanten, aber abweichender Referenz und nur wenigen Tagen Abstand.",
      "Ein Betrag knapp unter einer Freigabegrenze, der mehrfach in kurzen Abständen auftaucht – ein Hinweis auf eine geteilte Rechnung.",
      "Eine Gutschrift, ein Storno oder eine Korrektur fehlt in den Daten, obwohl die passende Rechnung doppelt gebucht wurde.",
      "Dieselbe Rechnung erscheint in zwei Dateien, etwa im Kreditorenbuch und im separaten Zahlungslauf, oder in zwei Perioden.",
      "Rundbeträge oder wiederkehrende Zahlungen ohne klare Leistungsbeschreibung, die sich mit anderen Posten überschneiden.",
    ],
    workflow: [
      "Legen Sie den Umfang fest: Gesellschaft, Zeitraum, Währung und die vorliegenden Dateien – Kreditorenliste, Zahlungslauf, Bankexport und offene Posten. Notieren Sie Lücken, bevor Sie suchen.",
      "Exportieren Sie die Daten so, dass Lieferant, Rechnungsnummer, Rechnungs- und Buchungsdatum, Betrag, Währung, Steuer und Zahlungsstatus erhalten bleiben. CSV, XLSX oder XLS eignen sich für den Abgleich am besten; PDFs lassen sich nur seitenweise prüfen.",
      "Normalisieren Sie die Felder: Datumsformate, Dezimaltrennzeichen, Währung und Schreibweisen der Lieferanten. Sonst erzeugen Sie Dubletten, die keine sind – oder übersehen echte.",
      "Suchen Sie zuerst exakt (Lieferant, Rechnungsnummer, Betrag), dann unscharf (Lieferant, Betrag, Datumfenster von 45 Tagen, abweichende Referenz). Halten Sie Treffer als Kandidaten fest, statt Zeilen zu löschen oder zu saldieren.",
      "Prüfen Sie jeden Kandidaten an der Quelle: Zahlungsstatus, Gutschriften, Storno, Freigabe, Bestellung und bei geteilten Beträgen die zweite Teilleistung. Öffnen Sie die Quellzeile oder Seite, nicht nur die Trefferliste.",
      "Dokumentieren Sie das Ergebnis je Kandidat: bestätigt, nicht bestätigt oder unklar, mit zuständiger Person und nächstem Schritt. Trennen Sie den Betrag im Risiko sauber von einer bereits verrechneten oder zurückgeholten Summe.",
      "Wiederholen Sie die Prüfung in der nächsten Periode mit denselben Kriterien und vergleichen Sie die offenen Punkte. So unterscheiden Sie eine einmalige Dublette von einer Kontrolllücke, die wiederkehrt.",
    ],
    questions: [
      "Beziehen sich beide Zeilen auf dieselbe Gesellschaft, denselben Zeitraum und dieselbe Währung?",
      "Ist die zweite Buchung eine Gutschrift, ein Storno, eine Teilleistung oder eine Korrektur?",
      "Gibt es für jede Zeile eine Freigabe, einen Zahlungsbeleg oder eine Bestellreferenz?",
      "Kann der Lieferant bestätigen, welche Rechnung gültig ist und welche Zahlung tatsächlich geleistet wurde?",
      "Ist der Betrag bereits verrechnet, zurückgefordert oder als offener Posten vorgemerkt – oder besteht er nur als Prüfsignal?",
    ],
    caveat:
      "Ein Treffer ist ein Prüfsignal, kein Beweis für eine doppelte Zahlung. Effluxa ist eine Screening-Prüfung mit Belegen, kein Prüfungsurteil und keine Rechts-, Steuer- oder Buchhaltungsberatung. Befunde sind Prüfsignale, die eine menschliche Prüfung an der Quelldatei brauchen; Ersparnisse sind weder garantiert noch zurückgeholt, solange sie nicht bestätigt und realisiert sind. Die Zahlen im Beispielbericht sind synthetisch und keine Kundenergebnisse.",
    faq: [
      {
        q: "Gilt eine Rechnung mit gleichem Betrag, aber anderer Rechnungsnummer als Dublette?",
        a: "Nicht automatisch. Ein gleicher Betrag bei gleichem Lieferanten und ähnlichem Datum ist ein Prüfsignal, keine Dublette. Erst wenn Referenz, Leistung, Bestellung oder Gutschrift den zweiten Vorgang nicht erklären, sollten Sie den Fall als mögliche doppelte Zahlung weiterverfolgen.",
      },
      {
        q: "Welchen Zeitraum sollte ich für nahezu doppelte Rechnungen ansetzen?",
        a: "Effluxa prüft nahezu doppelte Rechnungen innerhalb eines Fensters von 45 Tagen. Für Ihre eigene Prüfung sollte das Fenster zu Ihrem Rechnungszyklus passen: Zu weit gefasst erzeugt es viele Fehlalarme, zu eng übersieht es Dubletten über Periodengrenzen.",
      },
      {
        q: "Was ist zu tun, wenn eine doppelte Rechnung bereits bezahlt wurde?",
        a: "Dann wird aus dem Prüfsignal ein konkreter Vorgang: Rechnung und Zahlungsbeleg sichern, den Lieferanten um Klärung oder Gutschrift bitten und den Fall als offene Forderung dokumentieren. Stimmen Sie eine Korrektur mit Ihrer Buchhaltung ab; die Prüfung selbst holt kein Geld zurück.",
      },
      {
        q: "Was ist der Unterschied zwischen einer doppelten und einer geteilten Rechnung?",
        a: "Eine doppelte Rechnung ist derselbe Vorgang, der zweimal erfasst oder bezahlt wird. Eine geteilte Rechnung wird in mehrere Beträge zerlegt, häufig unter einer Freigabegrenze. Beide binden Liquidität, erfordern aber unterschiedliche Rückfragen: bei der Dublette nach der zweiten Zahlung, bei der Teilung nach Freigabe und Leistungsnachweis.",
      },
    ],
  },
  "finanzleckage-audit": {
    slug: "finanzleckage-audit",
    title: "Finanzleckage-Audit: was es ist und was es nicht kann",
    h1: "Finanzleckage-Audit: was es ist, wie es funktioniert und was es nicht kann",
    description:
      "Finanzleckage-Audit: Definition, Ablauf und Grenzen. So prüft Effluxa Kreditoren, Zahlungen und Management-Pakete auf Leckagen – mit Beleg, Rechenweg und Konfidenz.",
    intro:
      "Ein Finanzleckage-Audit ist eine dateibasierte Prüfung Ihrer Finanzdaten auf Muster, bei denen Geld ohne erkennbaren Gegenwert oder ohne ausreichende Kontrolle abfließt: doppelte Zahlungen, Preisänderungen, geänderte Bankdaten, ungenutzte Abonnements oder offene Gutschriften. Es ersetzt kein Prüfungsurteil. Es liefert eine sortierte, belegte Arbeitsliste, die Sie mit Buchhaltung und Fachbereichen durchgehen und in der nächsten Periode mit denselben Kriterien wiederholen können.",
    whyItMatters:
      "Leckage ist ein weiter Begriff, und genau darin liegt das Problem: Ohne klare Definition prüft jede Abteilung etwas anderes, und am Ende traut niemand der Zahl. Ein Finanzleckage-Audit legt Umfang, Belegstandard und Grenzen vor der ersten Datei fest. Es trennt ein Screening mit Belegen von einem Prüfungsurteil, macht Befunde über Perioden vergleichbar und zeigt, welche Kontrolllücke sich lohnt – ohne aus jedem Muster sofort einen Betrugsverdacht zu machen.",
    signals: [
      "Zahlungen wiederholen sich über Läufe, Perioden oder Gesellschaften, ohne passende Gutschrift oder Korrektur.",
      "Lieferantenpreise steigen zwischen zwei datierten Ständen, ohne dass eine Vereinbarung oder ein neuer Vertrag sichtbar ist.",
      "Bankverbindungen ändern sich kurz vor einer Zahlung, oder die neue IBAN ist nur per E-Mail bestätigt.",
      "Spesen, Überstunden oder Kreditkartenposten liegen außerhalb der Richtlinie oder wurden nicht freigegeben.",
      "Langsam drehender Bestand, offene Gutschriften oder überfällige Forderungen stehen ohne Verantwortlichen in den Daten.",
      "Die Prüfung hängt an der Tabelle einer Person, wird nicht regelmäßig wiederholt und liefert Befunde ohne Quellzeile, Rechenweg oder Konfidenz.",
    ],
    workflow: [
      "Definieren Sie den Umfang: Gesellschaft, Zeitraum, Währung und Dateitypen. Legen Sie fest, ob das Ergebnis ein erster Überblick oder eine tiefere Prüfung sein soll und wer es nutzen darf.",
      "Sammeln Sie die Dateien, die Sie ohnehin exportieren: Kreditorenliste, Zahlungslauf, Bankexport, Spesenbericht und Management-Paket. Unterstützt werden PDF, CSV, XLSX und XLS, einschließlich DATEV- und FEC-Exporten.",
      "Laden Sie die Dateien bei Effluxa hoch. Die KI-Extraktion liest die Belege; 32 deterministische Regeln entscheiden, welche Befunde entstehen – nicht das Sprachmodell. Jeder Befund nennt Quellzeile oder -seite, Betrag, Rechenweg, Konfidenz und eine Empfehlung.",
      "Gehen Sie die Befunde nach Wert sortiert durch und prüfen Sie jeden gegen das Quelldokument: Stimmt die Zeile, ist die Leistung belegt, gibt es Gutschrift oder Freigabe? Markieren Sie den Befund als zutreffend, nicht zutreffend oder unklar.",
      "Trennen Sie Betrag im Risiko von bestätigtem Verlust und bereits realisierter Ersparnis. Ein Muster ist ein Prüfsignal; erst die menschliche Prüfung an Belegen macht daraus einen belastbaren Vorgang.",
      "Vergeben Sie je bestätigtem Befund eine verantwortliche Person, eine Frist und die nächste Maßnahme – etwa Rückfrage beim Lieferanten, Korrektur der Stammdaten oder eine neue Freigaberegel. Halten Sie das Ergebnis im Bericht fest.",
      "Wiederholen Sie das Audit in der nächsten Periode mit denselben Kriterien und vergleichen Sie die offene Liste: Was ist neu, was kehrt zurück, was ist erledigt? Ein einzelnes Audit belegt eine Datei, nicht den Prozess.",
    ],
    questions: [
      "Welche Gesellschaft, welcher Zeitraum, welche Währung und welche Dateien gehören zum Umfang – und wer hat den Export freigegeben?",
      "Handelt es sich um eine Screening-Prüfung mit Belegen oder um ein Prüfungsurteil? Wer darf sich auf das Ergebnis stützen?",
      "Zeigt jeder Befund Quelle, Betrag, Rechenweg und Konfidenz – und was fehlt, um ihn zu belegen?",
      "Wer prüft welchen Befund bis wann, und wo wird das Ergebnis festgehalten?",
      "Welche Maßnahme folgt, und wann bestätigt die nächste Prüfung, ob sie gewirkt hat?",
    ],
    caveat:
      "Ein Finanzleckage-Audit ist eine Screening-Prüfung mit Belegen, kein Prüfungsurteil und keine Rechts-, Steuer- oder Buchhaltungsberatung. Befunde sind Prüfsignale, die eine menschliche Prüfung an der Quelldatei brauchen; ohne Vertrag, Bestellung, Gutschrift oder Bankbestätigung bleibt ein Muster eine offene Frage. Es werden keine Ersparnisse garantiert oder zurückgeholt. Die Zahlen im Beispielbericht sind synthetisch und dienen nur der Veranschaulichung.",
    faq: [
      {
        q: "Ist ein Finanzleckage-Audit dasselbe wie eine Betriebsprüfung oder Jahresabschlussprüfung?",
        a: "Nein. Eine Betriebsprüfung oder Jahresabschlussprüfung gibt ein Prüfungsurteil ab und folgt eigenen Standards. Ein Finanzleckage-Audit ist eine Screening-Prüfung mit Belegen: Es zeigt Muster und offene Fragen, die Sie anschließend mit Buchhaltung, Steuerberatung oder Wirtschaftsprüfung klären.",
      },
      {
        q: "Welche Dateien brauche ich für ein aussagekräftiges Finanzleckage-Audit?",
        a: "Am besten ein Paket aus Kreditorenliste, Zahlungslauf, Bankexport sowie – wenn vorhanden – Spesenbericht und Management-Paket für denselben Zeitraum. Eine Datei liefert einen ersten Überblick; je vollständiger das Paket, desto besser lässt sich ein Muster belegen. Unterstützt werden PDF, CSV, XLSX und XLS, inklusive DATEV und FEC.",
      },
      {
        q: "Wie funktioniert die Prüfung bei Effluxa technisch?",
        a: "Die KI-Extraktion liest Ihre Dateien und wandelt sie in strukturierte Datensätze um. Darauf wendet Effluxa 32 deterministische Regeln an. Jeder Befund enthält Quellzeile oder -seite, Betrag, Rechenweg, Konfidenz und eine Empfehlung. Das Sprachmodell entscheidet nicht, ob ein Befund entsteht – das tun die Regeln.",
      },
      {
        q: "Was kann ein Finanzleckage-Audit nicht leisten?",
        a: "Es kann nicht beurteilen, was nicht in den Dateien steht: Verträge, Bestellungen, Gutschriften oder Bankbestätigungen müssen Sie selbst beibringen. Es ist kein Prüfungsurteil und keine Rechts-, Steuer- oder Buchhaltungsberatung und garantiert oder holt keine Ersparnisse zurück. Jeder Befund bleibt ein Prüfsignal, bis ein Mensch ihn an der Quelle bestätigt.",
      },
    ],
  },
};

export const DE_GUIDE_SLUGS = Object.keys(DE_GUIDES);
