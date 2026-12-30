/* Texte des Anmelde-Guides, in allen Sprachen.
   Begriffe, die so im Formular der Stadt stehen, bleiben in jeder Sprache deutsch
   und stehen in <bdi lang="de">…</bdi>: Das Formular gibt es nur auf Deutsch.
   {n} und {i} werden beim Anzeigen ersetzt. */

window.ANMELDUNG = {
  start: '2027-01-06',
  ende: '2027-01-20',
  formular: 'https://www.soltau.de/home/familie-gesundheit-bildung-soziales/kinder/kitaanmeldung.aspx',
  bescheinigung: 'https://www.soltau.de/ResourceImage.aspx?raid=45623',

  sprachen: [
    { code: 'de', name: 'Deutsch' },
    { code: 'en', name: 'English' },
    { code: 'tr', name: 'Türkçe' },
    { code: 'ar', name: 'العربية', rtl: true },
    { code: 'uk', name: 'Українська' },
    { code: 'ru', name: 'Русский' }
  ],

  texte: {}
};

/* ───────────────────────────── Deutsch ───────────────────────────── */
ANMELDUNG.texte.de = {
  seitentitel: 'Kita-Anmeldung 2027 Schritt für Schritt',
  dach: 'Kita-Anmeldung 2027',
  titel: 'Gemeinsam durchs Formular.',
  unter: 'Vom 6. bis 20. Januar 2027 meldet ihr euer Kind bei der Stadt Soltau für Krippe, Kindergarten oder Hort an. Wir gehen das Formular Schritt für Schritt mit euch durch.',
  zeitraum: '6.–20. Januar 2027',
  status: {
    vorher: 'Noch {n} Tage bis zum Start',
    morgen: 'Morgen geht’s los',
    offen: 'Das Formular ist offen. Noch {n} Tage.',
    offen1: 'Das Formular ist offen. Morgen ist der letzte Tag.',
    letzter: 'Heute ist der letzte Tag!',
    vorbei: 'Die Anmeldung für 2027 ist vorbei. Die Bescheide kommen im Frühjahr per Post.'
  },
  knopf: {
    start: 'Los geht’s',
    weiter: 'Weiter',
    zurueck: 'Zurück',
    formular: 'Zum Formular der Stadt',
    formularBald: 'Das Formular ist ab 6. Januar online',
    stadt: 'Zur Seite der Stadt',
    teilen: 'Link teilen',
    kopiert: 'Link kopiert',
    alle: 'Alles auf einer Seite',
    einzeln: 'Schritt für Schritt',
    nochmal: 'Nochmal abspielen',
    vonVorn: 'Nochmal von vorn'
  },
  schrittVon: 'Schritt {i} von {n}',
  sprache: 'Sprache',
  hinweisUebersetzung: '',
  angebot: 'Diesen Guide gibt es auch auf Deutsch.',
  offenLassen: 'Tipp: Lasst diesen Guide offen, während ihr das Formular ausfüllt. Es öffnet sich in einem neuen Tab.',
  hinweisStadt: 'Wir sind der Stadtelternrat, nicht die Stadt. Verbindlich ist, was die Stadt Soltau sagt.',
  beispiel: 'Beispielansicht',
  vorlageLink: 'Zur Vorlage der Stadt',
  beispielHinweis: 'So ungefähr sieht das Formular aus. Die Bilder sind nachgebaut, das echte Formular ist erst ab 6. Januar online.',

  schritte: [
    {
      id: 'regeln', farbe: 'rot', bild: 'kalender',
      dach: 'Vorab', titel: 'Drei Dinge, die ihr wissen müsst',
      punkte: [
        { t: 'Zwei Wochen Zeit', d: 'Das Formular der Stadt ist vom 6. bis 20. Januar 2027 online. Danach ist es weg.' },
        { t: 'Kein Wettrennen', d: 'Es zählt nicht, wer zuerst klickt. Ob ihr am 6. oder am 19. Januar abschickt, ist egal.' },
        { t: 'Die Frist ist hart', d: 'Wer den 20. Januar verpasst, ist nicht im normalen Vergabeverfahren. Tragt euch den Termin ein.' }
      ]
    },
    {
      id: 'bereit', farbe: 'orange', bild: 'liste',
      dach: 'Vorbereiten', titel: 'Das legt ihr euch bereit',
      text: 'Hakt ab, was ihr schon habt. Dann geht das Formular in einer Viertelstunde.',
      liste: [
        'Die <bdi lang="de">Arbeitgeberbescheinigung</bdi>, für jeden Elternteil, der arbeitet, studiert oder eine Ausbildung macht',
        'Name und Geburtsdatum eures Kindes, das geht auch schon vor der Geburt',
        'Eure Wunsch-Kita und zwei Ausweichmöglichkeiten',
        'Die Betreuungszeit, die ihr braucht, zum Beispiel 8 bis 16 Uhr',
        'Name, Geburtsdatum und Kita von Geschwisterkindern',
        'Eure E-Mail-Adresse und Telefonnummer'
      ],
      listeFertig: 'Alles da? Dann kann’s losgehen.',
      link: { text: 'Alle Soltauer Kitas mit Telefon und E-Mail', href: '../#kitas' }
    },
    {
      id: 'bescheinigung', farbe: 'gelb', bild: 'zettel',
      dach: 'Der wichtigste Zettel', titel: 'Die Arbeit\u00ADgeber\u00ADbescheinigung',
      text: 'Die Plätze werden nach Kriterien vergeben, und Berufstätigkeit ist eins der wichtigsten. Darum zählt diese Bescheinigung so viel.',
      punkte: [
        { t: 'Vorlage holen', d: 'Die Vorlage gibt es bei der Stadt zum Herunterladen und Ausdrucken.', link: 'bescheinigung' },
        { t: 'Ausfüllen lassen', d: 'Euer Arbeitgeber füllt sie aus und unterschreibt. Bei Studium oder Ausbildung macht das die Hochschule oder der Betrieb.' },
        { t: 'Foto oder PDF', d: 'Fotografiert die Bescheinigung gut lesbar ab oder scannt sie ein.' },
        { t: 'Bis 20. Januar abgeben', d: 'Im Formular hochladen oder im Rathaus bei Frau Seban abgeben, sie ist bei der Stadt für die Kitas zuständig.' }
      ],
      warnung: 'Kommt die Bescheinigung nach dem 20. Januar, zählt sie nicht.',
      tipp: 'Arbeitgeber brauchen oft ein paar Tage. Fragt am besten gleich nach Neujahr.'
    },
    {
      id: 'eltern', farbe: 'gruen', bild: 'formEltern',
      dach: 'Formular · Teil A', titel: 'Eure Daten als Eltern',
      text: 'Seid hier genau. Diese Angaben entscheiden über die Punkte bei der Vergabe.',
      punkte: [
        { t: 'Alleinerziehend oder zusammenlebend', d: 'Alleinerziehende werden besonders berücksichtigt. Kreuzt das nur an, wenn es stimmt.' },
        { t: 'Berufstätigkeit', d: 'Klickt auf <bdi lang="de">Ja</bdi>, wenn ihr arbeitet, studiert oder in Ausbildung seid. Dann öffnen sich neue Felder.' },
        { t: 'Beschäftigungsumfang', d: 'Geringfügig bis 15 Stunden, halbtags 16 bis 27, ganztags ab 28 Stunden. Ehrlich angeben, das wird mit der Bescheinigung abgeglichen.' },
        { t: 'Hochladen', d: 'Beim Feld <bdi lang="de">Dokument hochladen</bdi> kommt die Arbeitgeberbescheinigung rein.' },
        { t: 'Der zweite Elternteil', d: 'Lebt ihr zusammen, füllt auch die Daten des zweiten Elternteils aus, mit eigener Bescheinigung. Arbeiten beide, gibt das deutlich mehr Punkte.' }
      ]
    },
    {
      id: 'kind', farbe: 'tuerkis', bild: 'formKind',
      dach: 'Formular · Teil B', titel: 'Euer Kind',
      punkte: [
        { t: 'Noch nicht geboren?', d: 'Geht trotzdem. Tragt beim Vornamen einfach <bdi lang="de">Baby</bdi> ein. Nach der Geburt reicht ihr Name und Geburtsdatum schriftlich bei der Stadt nach.' },
        { t: 'Impfungen', d: 'Im Formular oft freiwillig. Spätestens bei der Aufnahme in die Kita braucht ihr den Nachweis über den Masernschutz.' },
        { t: 'Schon bei einer Tagesmutter?', d: 'Dann tragt das unter <bdi lang="de">Bisherige Einrichtung</bdi> ein.' }
      ]
    },
    {
      id: 'betreuung', farbe: 'hellblau', bild: 'formBetreuung',
      dach: 'Formular · Teil C', titel: 'Wo und wie lange',
      punkte: [
        { t: 'Datum des Eintritts', d: 'Meistens der 1. August, dann beginnt das neue Kita-Jahr.' },
        { t: 'Wunsch-Kita plus Ausweichmöglichkeiten', d: 'Wählt eure Wunsch-Kita aus der Liste. Gebt unbedingt eine zweite und dritte Wahl an, falls die erste voll ist.' },
        { t: 'Betreuungszeit', d: 'So viele Stunden, wie ihr wirklich braucht, zum Beispiel 8 bis 16 Uhr.' },
        { t: 'Passt das zusammen?', d: 'Wer ganztags arbeitet, kreuzt einen Ganztagsplatz an. Halbtags arbeiten und einen Ganztagsplatz wollen geht, sollte aber gut begründet sein.' }
      ]
    },
    {
      id: 'geschwister', farbe: 'blau', bild: 'formGeschwister',
      dach: 'Formular · Teil D', titel: 'Geschwisterkinder',
      text: 'Geht schon ein Geschwisterkind in eine Soltauer Kita? Dann tragt Name, Geburtsdatum und Kita ein.',
      punkte: [
        { t: 'Lasst die Punkte nicht liegen', d: 'Ein Geschwisterkind bringt oft Bonuspunkte, besonders wenn es in dieselbe Kita geht. So bleiben die Wege für die Familie kurz.' }
      ]
    },
    {
      id: 'absenden', farbe: 'rot', bild: 'formAbsenden',
      dach: 'Formular · Teil E', titel: 'Letzte Angaben und absenden',
      punkte: [
        { t: 'Besonderheiten', d: 'Förderbedarf, Allergien, Logopädie: alles, was die Kita wissen sollte.' },
        { t: 'Haken und Senden', d: 'Den Haken beim Datenschutz setzen und auf <bdi lang="de">Senden</bdi> klicken. Fertig.' }
      ],
      tipp: 'Macht vor dem Absenden einen Screenshot. Eine Bestätigung per Post gibt es meistens nicht.'
    },
    {
      id: 'danach', farbe: 'gelb', bild: 'zeitstrahl',
      dach: 'Geschafft', titel: 'Und wie geht’s weiter?',
      punkte: [
        { t: 'Abwarten', d: 'Nach dem 20. Januar wertet die Stadt alle Anmeldungen aus. Wenn ihr ein paar Wochen nichts hört, ist das normal.' },
        { t: 'Der Bescheid kommt per Post', d: '2026 kamen die Bescheide bis Mitte März. Plant ungefähr damit.' },
        { t: 'Plan B für unter Dreijährige', d: 'Klappt es mit der Krippe nicht, ist die Kindertagespflege bei einer Tagesmutter oder einem Tagesvater eine gute Alternative.' },
        { t: 'Fragen?', d: 'Hakt es irgendwo? Schreibt uns, per E-Mail, WhatsApp oder Telefon. Wir helfen gern.' }
      ],
      kontakt: true
    }
  ],

  bild: {
    kalenderStart: 'Start am 6. Januar',
    kalenderFrist: 'Schluss am 20. Januar',
    spanne: '6.–20.',
    monat: 'Januar 2027',
    tage: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
    zettel: ['Vorlage holen', 'Ausfüllen lassen', 'Foto oder PDF', 'Hochladen'],
    eltern: { status: 'Nur wenn es stimmt', job: 'Ja, wenn ihr arbeitet', umfang: 'Ehrlich angeben', upload: 'Hier kommt die Bescheinigung rein', zweiter: 'Mit eigener Bescheinigung' },
    kind: { name: 'Geht auch vor der Geburt', masern: 'Freiwillig, Nachweis später', vorher: 'Tagesmutter hier eintragen' },
    betreuung: { datum: 'Meist der 1. August', wahl: 'Immer drei Kitas angeben', zeit: 'So lange, wie ihr braucht' },
    geschwister: { kita: 'Bringt oft Bonuspunkte' },
    absenden: { besonders: 'Allergien, Förderbedarf …', senden: 'Vorher Screenshot machen' },
    zeit: [
      { d: '20. Januar', t: 'Anmeldeschluss' },
      { d: 'bis Mitte März', t: 'Bescheid per Post' },
      { d: '1. August', t: 'Start in der Kita' }
    ]
  },

  // Bis zum Start der Anmeldung steht hier nur die Ankündigung
  warten: {
    titel: 'Unser Guide kommt wieder.',
    unter: 'Ab 6. Januar 2027 gehen wir hier das Anmeldeformular der Stadt Soltau Schritt für Schritt mit euch durch, zum Durchklicken und in sechs Sprachen. Anmelden könnt ihr euer Kind vom 6. bis 20. Januar.',
    knopf: 'Was ihr jetzt schon tun könnt',
    vorschauDach: 'Ab 6. Januar hier',
    vorschauTitel: 'So sieht der Guide aus',
    vorschauText: 'Neun Schritte vom ersten Klick bis zum Absenden. Zu jedem Teil des Formulars zeigen wir euch, was wo hingehört.',
    jetztDach: 'Schon mal vorbereiten',
    jetztTitel: 'Was ihr jetzt schon tun könnt',
    jetzt: [
      { t: 'Arbeitgeberbescheinigung besorgen', d: 'Die braucht am längsten. Holt euch die Vorlage der Stadt und gebt sie gleich nach Neujahr bei eurem Arbeitgeber ab.' },
      { t: 'Kitas aussuchen', d: 'Überlegt euch eure Wunsch-Kita und zwei weitere, falls die erste voll ist.' },
      { t: 'Den Zeitraum eintragen', d: 'Das Formular ist vom 6. bis 20. Januar offen. Es zählt nicht, wer zuerst klickt, aber nach dem 20. ist Schluss.' }
    ],
    kitasLink: 'Zu den Kitas in Soltau',
    fragen: 'Fragen schon vorher? Meldet euch.'
  },

  kontakt: { titel: 'Wir sind für euch da', mail: 'E-Mail schreiben', whatsapp: 'WhatsApp', telefon: 'Anrufen' },
  fertig: 'Viel Erfolg bei der Anmeldung!',
  gruss: 'Euer Kita-Stadtelternrat Soltau'
};
