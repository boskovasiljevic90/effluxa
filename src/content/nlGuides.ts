export type NlGuide = {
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

export const NL_GUIDES: Record<string, NlGuide> = {
  "dubbele-facturen-vinden": {
    slug: "dubbele-facturen-vinden",
    title: "Dubbele facturen vinden: 7 controlepunten",
    h1: "Dubbele facturen vinden: 7 controlepunten voor crediteuren",
    description:
      "Zo vindt en controleert u dubbele facturen: zeven controlepunten voor crediteuren, een werkwijze van zeven stappen en de bewijzen die u per match moet nalopen.",
    intro:
      "Dubbele facturen vindt u door factuurregels te vergelijken op leverancier, factuurnummer, bedrag, valuta en datum, en elke match te toetsen aan de onderliggende factuur, creditnota en betaling. Een dubbele betaling ontstaat bijvoorbeeld doordat dezelfde factuur in twee batches of perioden terechtkomt, een creditnota niet wordt verwerkt of een handmatige herboeking over het hoofd wordt gezien. Hieronder staan zeven controlepunten en een werkwijze die u kunt uitvoeren met de export die u al heeft.",
    whyItMatters:
      "Een dubbele factuur kost u twee keer: u betaalt te veel en u verliest tijd aan uitzoeken en eventueel terugvorderen. De crediteurenadministratie is bovendien de plek waar de signalen het eerst samenkomen, omdat factuur, betaling en leverancier in dezelfde export of hetzelfde pakket staan. Wie alleen op factuurnummer zoekt, mist de bijna-duplicaten waarbij de referentie is aangepast of de factuur is gesplitst. Een vaste set controlepunten maakt de controle herhaalbaar en houdt een signaal apart van een bewezen dubbele betaling.",
    signals: [
      "Exacte duplicaten: dezelfde leverancier, hetzelfde factuurnummer, hetzelfde bedrag en dezelfde valuta in twee regels, twee bestanden of twee perioden.",
      "Bijna-duplicaten: dezelfde leverancier en een bedrag binnen een kleine marge, met een factuurdatum binnen 45 dagen van de andere regel en een afwijkend of afgekapt referentienummer.",
      "Gesplitste facturen: twee of meer facturen van dezelfde leverancier rond dezelfde datum die samen net onder een goedkeuringsdrempel blijven.",
      "Creditnota's en correcties: een creditnota die niet is verwerkt, een ontbrekende tegenboeking of een handmatige herboeking waardoor dezelfde factuur opnieuw openstaat.",
      "Terugkerende bedragen: dezelfde ronde bedragen of abonnementen die in opeenvolgende perioden meer dan één keer worden gefactureerd.",
      "Betalingen over bestanden heen: de factuur staat in het crediteurenoverzicht, maar de betaling in een aparte betalingsrun of bankexport — of andersom.",
      "Zwakke referenties: factuurnummers met voorvoegsels, spaties of een andere schrijfwijze, en handmatige invoer zonder inkooporder of ontvangstbevestiging.",
    ],
    workflow: [
      "Bepaal de scope: welke rechtspersoon, welke periode, welke valuta en welke bestanden u gebruikt — crediteurenoverzicht, betalingsrun en bankexport. Houd bij elke regel de bronregel of -pagina bij.",
      "Exporteer zo schoon mogelijk als CSV, XLSX of XLS; PDF's worden per pagina gelezen. DATEV- en FEC-exporten worden ook ingelezen.",
      "Normaliseer vóór het vergelijken: verwijder overbodige spaties, maak hoofdletters en leestekens gelijk, strip voorvoegsels van factuurnummers en houd valuta en bedrag gescheiden.",
      "Zoek eerst exacte duplicaten op leverancier, factuurnummer, bedrag en valuta. Markeer de regels en verwijder of verreken niets.",
      "Doe daarna een lossere controle op bijna-duplicaten: dezelfde leverancier, een bedrag binnen een kleine marge, een datum binnen 45 dagen van de eerste regel en een vergelijkbare referentie. Beoordeel onterechte treffers zoals een creditnota, een gesplitste factuur of een abonnement.",
      "Toets elke kandidaat aan de bron: factuur, inkooporder, ontvangstbevestiging, creditnota en bankbetaling. Effluxa geeft u per bevinding de bronregel of -pagina, het bedrag, de berekeningswijze, de betrouwbaarheid en een aanbeveling; leg vast of de match onderbouwd, niet onderbouwd of onduidelijk is, en wie dat besliste.",
      "Verwerk de uitkomst: crediteer of start een terugvordering waar dat is onderbouwd, wijs een eigenaar en deadline toe en herhaal de controle in de volgende periode om te zien of dezelfde zwakte terugkomt.",
    ],
    questions: [
      "Gaan de regels over dezelfde rechtspersoon, dezelfde valuta en dezelfde periode?",
      "Is de tweede regel een creditnota, een tegenboeking, een gesplitste betaling of een correctie?",
      "Hebben beide regels een eigen factuur, inkooporder, ontvangstbevestiging en betalingsreferentie?",
      "Klopt de omschrijving met één levering, of gaat het om twee aparte leveringen?",
      "Kan de leverancier of de budgethouder bevestigen welke factuur geldig is, en is dat vastgelegd?",
    ],
    caveat:
      "Dit is een screening met bewijs, geen controleverklaring en geen juridisch, fiscaal of administratief advies. Een match is een signaal dat menselijke controle vraagt: toets altijd de factuur, creditnota en betaling voordat u een bedrag als dubbele betaling behandelt, iets terugvordert of een leverancier aanspreekt. Effluxa garandeert geen besparingen en haalt geen bedragen terug; wat u terugkrijgt, hangt af van wat u met de bevindingen doet. De cijfers in het voorbeeldrapport zijn synthetisch en vormen geen klantresultaat.",
    faq: [
      {
        q: "Hoe vind ik dubbele facturen in een Excel- of CSV-bestand?",
        a: "Exporteer uw crediteurenadministratie of betalingen met leverancier, factuurnummer, datum, bedrag, valuta en betaalstatus. Vergelijk eerst exact op leverancier, factuurnummer, bedrag en valuta en doe daarna een lossere controle op bijna-duplicaten. Effluxa leest CSV, XLSX, XLS en PDF in en past 32 deterministische regels toe; de gratis controle op /instant geeft de drie belangrijkste bevindingen zonder account.",
      },
      {
        q: "Wat is het verschil tussen een dubbele factuur en een dubbele betaling?",
        a: "Een dubbele factuur staat twee keer in de administratie; een dubbele betaling betekent dat dezelfde factuur twee keer is betaald. De eerste vraagt om een controle in de crediteurenadministratie, de tweede om bevestiging met de bankexport en de betalingsreferentie. Een factuur kan ook twee keer geboekt staan zonder dat er twee keer is betaald.",
      },
      {
        q: "Zijn alle matches echt fouten?",
        a: "Nee. Een creditnota, een gesplitste factuur, een abonnement of een handmatige correctie kan dezelfde kenmerken hebben. Daarom is elke match een controlepunt en geen conclusie: u beoordeelt hem aan de hand van de brondocumenten en legt vast wat u hebt geconcludeerd.",
      },
      {
        q: "Kan Effluxa dubbele facturen automatisch crediteren of terugvorderen?",
        a: "Nee. Effluxa levert een rapport met per bevinding de bronregel of -pagina, het bedrag, de berekeningswijze, de betrouwbaarheid en een aanbeveling. De opvolging — crediteren, terugvorderen of een leverancier aanspreken — doet u zelf of samen met uw accountant. De volledige controle kost € 149 per bestand; de gratis controle op /instant geeft de drie belangrijkste bevindingen zonder account.",
      },
    ],
  },
  "financiele-lekkage-audit": {
    slug: "financiele-lekkage-audit",
    title: "Financieel lekkage-audit: wat het is en wat het niet kan",
    h1: "Financieel lekkage-audit: wat het is, hoe het werkt en wat het niet kan",
    description:
      "Financieel lekkage audit (financial leakage audit): wat het is, welke signalen het opspoort, hoe de analyse werkt en wat het niet kan. Geen controleverklaring.",
    intro:
      "Een financieel lekkage-audit is een systematische screening van uw financiële bestanden op geld dat ongemerkt uit de organisatie wegloopt: dubbele betalingen, onbedoelde prijsstijgingen, gewijzigde bankgegevens, ongebruikte abonnementen en zwakke controles. U uploadt wat u al heeft — crediteurenoverzicht, betalingsrun, bankexport of managementrapportage — en krijgt een lijst van bevindingen, elk met bron, bedrag, berekeningswijze en betrouwbaarheid. Het is een beslissingsinstrument dat menselijke controle voorbereidt, geen controleverklaring en geen garantie op besparing.",
    whyItMatters:
      "Lekkage hoeft niet uit één groot incident te bestaan. Het zit vaak in terugkerende kleine bedragen: een abonnement dat niemand meer gebruikt, een prijsverhoging die niet is opgemerkt, een factuur die twee keer langs de goedkeuring kwam. Omdat die bedragen verspreid staan over leveranciers, perioden en bestanden, vallen ze niet op in een maandoverzicht. In het Engels heet dit een financial leakage audit; de vraag is dezelfde: waar loopt geld weg zonder dat iemand het merkt of erop stuurt? Een vaste auditroutine maakt die patronen zichtbaar, geeft elke bevinding een eigenaar en laat u vergelijken of dezelfde zwakte volgende periode terugkomt.",
    signals: [
      "Dubbele en gesplitste betalingen: exacte duplicaten, bijna-duplicaten binnen een venster van 45 dagen, facturen die net onder een goedkeuringsdrempel blijven en terugkerende ronde bedragen.",
      "Leveranciers en inkoop: een bankwijziging kort vóór betaling, een materiële prijsstijging zonder nieuwe overeenkomst, leveranciersconcentratie en overlappende software.",
      "Debiteuren en cash: posten boven de kredietlimiet, materieel achterstallige vorderingen, niet-toegewezen creditnota's, cashkosten en financieringskosten.",
      "Personeel en declaraties: overwerk boven beleid of zonder goedkeuring, hotelkosten boven het dagmaximum, dubbele declaraties en persoonlijke uitgaven of uitgaven buiten het beleid.",
      "Voorraad en activa: traaglopende voorraad, negatieve of onmogelijke voorraadstanden en een tekort in de voorziening.",
      "Financiering en risico: uitzonderingen op convenanten, niet-afgedekte valutaposities boven beleid, vorderingen op de directie of gelieerde partijen en afwijkingen op brutomarge en EBITDA.",
    ],
    workflow: [
      "Bepaal het doel en de scope: welke rechtspersoon, welke periode en welke valuta, en welke vraag de audit moet beantwoorden — een eenmalige scan, een controle vóór betaling of een maandelijkse routine.",
      "Verzamel de bestanden die u al heeft: crediteurenoverzicht, betalingsrun, bankexport en managementrapportage. Eén bestand geeft een eerste signaal; een volledige set geeft een sterker resultaat.",
      "Upload als PDF, CSV, XLSX of XLS; DATEV- en FEC-exporten worden ook ingelezen. U heeft geen inrichting of ERP-koppeling nodig.",
      "Laat AI-extractie de gegevens uit het bestand halen en pas de 32 deterministische regels toe. Het model leest het bestand; de regels bepalen de bevindingen.",
      "Lees het rapport: elke bevinding noemt de bronregel of -pagina, het bedrag, de berekeningswijze, de betrouwbaarheid en een aanbeveling. Begin bij de bevindingen met de hoogste exposure en de laagste betrouwbaarheid.",
      "Toets elke bevinding aan de onderliggende documenten — factuur, contract, inkooporder, creditnota of bankrekening — en markeer ze als onderbouwd, niet onderbouwd of onduidelijk. Leg vast wie de beslissing nam.",
      "Wijs per bevinding een eigenaar en deadline toe, voer de actie uit en herhaal de audit in de volgende periode. Zo ziet u wat nieuw is, wat terugkomt en wat niet meer opvalt.",
    ],
    questions: [
      "Welke rechtspersoon, periode en valuta dekt de audit, en wie heeft de bestanden aangeleverd?",
      "Is de bevinding een signaal of een bewezen verlies, en welke brondocumenten zijn al gecontroleerd?",
      "Welke controles konden niet worden uitgevoerd omdat een contract, creditnota of bankbevestiging ontbrak?",
      "Wie is eigenaar van elke bevinding, wanneer moet die afgerond zijn en hoe wordt de afhandeling vastgelegd?",
      "Wat moet de volgende periode anders, zodat dezelfde zwakte niet terugkomt?",
    ],
    caveat:
      "Een financieel lekkage-audit zoals Effluxa die uitvoert is een screening met bewijs, geen controleverklaring en geen juridisch, fiscaal of administratief advies. Elke bevinding is een signaal dat menselijke controle vraagt: bevestig of weerleg ze aan de hand van de bronstukken voordat u actie onderneemt. Effluxa garandeert geen besparingen en haalt geen bedragen terug; wat een audit oplevert, hangt af van de opvolging. De cijfers in het voorbeeldrapport zijn synthetisch en vormen geen klantresultaat.",
    faq: [
      {
        q: "Wat is het verschil tussen een financieel lekkage-audit en een accountantscontrole?",
        a: "Een accountantscontrole toetst de jaarrekening en leidt tot een controleverklaring. Een financieel lekkage-audit is een screening van bestaande bestanden op patronen die op lekken kunnen wijzen, met per bevinding de bron en de berekening. Effluxa geeft geen controleverklaring en geen juridisch, fiscaal of administratief advies.",
      },
      {
        q: "Welke bestanden en formaten heb ik nodig?",
        a: "Een crediteurenoverzicht, betalingsrun, bankexport of managementrapportage is genoeg om te starten. Upload als PDF, CSV, XLSX of XLS; DATEV- en FEC-exporten worden ook ingelezen. Hoe completer de set, hoe kleiner de kans dat het rapport als beperkte data moet worden bestempeld.",
      },
      {
        q: "Wat kost een financieel lekkage-audit?",
        a: "De gratis controle op /instant geeft zonder account de drie belangrijkste bevindingen. De volledige controle kost € 149 per bestand. Voor doorlopende controles is Pro € 99 per maand of € 990 per jaar; Agency is € 399 per maand met klantwerkruimtes, teamleden en white-label. Kantoren kunnen partnercredits kopen: € 395 voor 5 controles (€ 79 per stuk), € 750 voor 10 (€ 75 per stuk) en € 1.750 voor 25 (€ 70 per stuk).",
      },
      {
        q: "Is een financieel lekkage-audit ook geschikt voor kleine bedrijven?",
        a: "Ja, als er een export beschikbaar is. De vraag is niet de omvang van het bedrijf, maar of de uitgaven en betalingen in een bestand staan dat u kunt aanleveren. Voor kleine organisaties kan een eenmalige controle volstaan; grotere organisaties herhalen de audit per periode of per entiteit.",
      },
    ],
  },
};

export const NL_GUIDE_SLUGS = Object.keys(NL_GUIDES);
