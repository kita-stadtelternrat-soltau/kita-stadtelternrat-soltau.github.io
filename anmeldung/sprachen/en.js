/* English. Only text: colours, pictures and links come from the German version in texte.js. */
ANMELDUNG.texte.en = {
  seitentitel: 'Kita registration 2027, step by step',
  dach: 'Kita registration 2027',
  titel: 'Through the form, together.',
  unter: 'From 6 to 20 January 2027 you register your child with the City of Soltau for a place in a crèche (Krippe), kindergarten or after-school care (Hort). We go through the form with you step by step.',
  zeitraum: '6–20 January 2027',
  status: {
    vorher: 'Starts in {n} days',
    morgen: 'Starts tomorrow',
    offen: 'The form is open. {n} days left.',
    offen1: 'The form is open. Tomorrow is the last day.',
    letzter: 'Today is the last day!',
    vorbei: 'Registration for 2027 is closed. Decisions arrive by post in spring.'
  },
  knopf: {
    start: 'Let’s go',
    weiter: 'Next',
    zurueck: 'Back',
    formular: 'Open the city’s form',
    formularBald: 'The form goes online on 6 January',
    stadt: 'Go to the city’s page',
    teilen: 'Share link',
    kopiert: 'Link copied',
    alle: 'Everything on one page',
    einzeln: 'Step by step',
    nochmal: 'Play again',
    vonVorn: 'Start again'
  },
  schrittVon: 'Step {i} of {n}',
  sprache: 'Language',
  hinweisUebersetzung: 'This translation is here to help you. Only the German version is binding. Words from the city’s form stay in German so you can find them there.',
  angebot: 'This guide is also available in English.',
  offenLassen: 'Tip: keep this guide open while you fill in the form. The form opens in a new tab.',
  hinweisStadt: 'We are the Kita parents’ council (Stadtelternrat), not the city. What the City of Soltau says is what counts.',
  beispiel: 'Example',
  vorlageLink: 'Get the city’s template',
  beispielHinweis: 'This is roughly what the form looks like. The pictures are recreated; the real form is only online from 6 January.',

  schritte: [
    {
      dach: 'Before you start', titel: 'Three things you need to know',
      punkte: [
        { t: 'Two weeks', d: 'The city’s form is online from 6 to 20 January 2027. After that it is gone.' },
        { t: 'Not a race', d: 'It doesn’t matter who clicks first. Sending it on 6 January or on 19 January makes no difference.' },
        { t: 'The deadline is strict', d: 'If you miss 20 January, you are not part of the regular allocation. Put the date in your calendar.' }
      ]
    },
    {
      dach: 'Get ready', titel: 'Have these ready',
      text: 'Tick off what you already have. Then the form takes about fifteen minutes.',
      liste: [
        'The employer certificate (<bdi lang="de">Arbeitgeberbescheinigung</bdi>) for every parent who works, studies or is in training',
        'Your child’s name and date of birth – this also works before the birth',
        'Your preferred Kita and two alternatives',
        'The care hours you need, for example 8 am to 4 pm',
        'Name, date of birth and Kita of any siblings',
        'Your email address and phone number'
      ],
      listeFertig: 'Got everything? Then let’s go.',
      link: { text: 'All Kitas in Soltau with phone and email' }
    },
    {
      dach: 'The most important paper', titel: 'The employer certificate',
      text: 'Places are given out according to criteria, and work is one of the most important. That is why this certificate matters so much.',
      punkte: [
        { t: 'Get the template', d: 'You can download and print the template from the city.' },
        { t: 'Have it filled in', d: 'Your employer fills it in and signs it. If you study or are in training, your university or training company does this.' },
        { t: 'Photo or PDF', d: 'Take a clear photo of the certificate or scan it.' },
        { t: 'Hand it in by 20 January', d: 'Upload it in the form or hand it in at the town hall (Rathaus) to Ms Seban, who is responsible for Kitas at the city.' }
      ],
      warnung: 'If the certificate arrives after 20 January, it does not count.',
      tipp: 'Employers often need a few days. Best to ask right after New Year.'
    },
    {
      dach: 'Form · Part A', titel: 'Your details as parents',
      text: 'Be precise here. These answers decide your points in the allocation.',
      punkte: [
        { t: 'Single parent or living together', d: 'Single parents (<bdi lang="de">Alleinerziehend</bdi>) get special consideration. Only tick this if it is true.' },
        { t: 'Work', d: 'Click <bdi lang="de">Ja</bdi> (yes) if you work, study or are in training. New fields will then open.' },
        { t: 'Working hours', d: 'Mini-job (<bdi lang="de">geringfügig</bdi>) up to 15 hours, part-time (<bdi lang="de">halbtags</bdi>) 16 to 27, full-time (<bdi lang="de">ganztags</bdi>) from 28 hours. Be honest – this is checked against the certificate.' },
        { t: 'Upload', d: 'The employer certificate goes into the field <bdi lang="de">Dokument hochladen</bdi>.' },
        { t: 'The second parent', d: 'If you live together, also fill in the second parent’s details, with their own certificate. If both of you work, you get clearly more points.' }
      ]
    },
    {
      dach: 'Form · Part B', titel: 'Your child',
      punkte: [
        { t: 'Not born yet?', d: 'That’s fine. Just enter <bdi lang="de">Baby</bdi> as the first name. After the birth, send the name and date of birth to the city in writing.' },
        { t: 'Vaccinations', d: 'Often optional in the form. By the time your child starts at the Kita at the latest, you need proof of measles protection.' },
        { t: 'Already with a childminder?', d: 'Then enter that under <bdi lang="de">Bisherige Einrichtung</bdi> (previous care).' }
      ]
    },
    {
      dach: 'Form · Part C', titel: 'Where and how long',
      punkte: [
        { t: 'Start date', d: 'Usually 1 August, when the new Kita year begins.' },
        { t: 'Preferred Kita plus alternatives', d: 'Choose your preferred Kita from the list. Always give a second and third choice in case the first one is full.' },
        { t: 'Care hours', d: 'As many hours as you really need, for example 8 am to 4 pm.' },
        { t: 'Does it fit together?', d: 'If you work full-time, choose a full-day place. Working part-time and asking for a full-day place is possible, but you should explain why.' }
      ]
    },
    {
      dach: 'Form · Part D', titel: 'Siblings',
      text: 'Does a brother or sister already go to a Kita in Soltau? Then enter their name, date of birth and Kita.',
      punkte: [
        { t: 'Don’t miss these points', d: 'A sibling often brings bonus points, especially at the same Kita. That keeps the way short for the family.' }
      ]
    },
    {
      dach: 'Form · Part E', titel: 'Last details and send',
      punkte: [
        { t: 'Special needs', d: 'Support needs, allergies, speech therapy: anything the Kita should know.' },
        { t: 'Tick and send', d: 'Tick the data protection box and click <bdi lang="de">Senden</bdi> (send). Done.' }
      ],
      tipp: 'Take a screenshot before you send. Usually there is no confirmation by post.'
    },
    {
      dach: 'Done', titel: 'What happens next?',
      punkte: [
        { t: 'Wait', d: 'After 20 January the city reviews all registrations. Hearing nothing for a few weeks is normal.' },
        { t: 'The decision comes by post', d: 'In 2026 the decisions arrived by mid-March. Expect roughly the same.' },
        { t: 'Plan B for under-threes', d: 'If a crèche place doesn’t work out, a childminder (Kindertagespflege) is a good alternative.' },
        { t: 'Questions?', d: 'Stuck somewhere? Write to us by email or WhatsApp, or give us a call. We are happy to help.' }
      ]
    }
  ],

  bild: {
    kalenderStart: 'Starts 6 January',
    kalenderFrist: 'Ends 20 January',
    spanne: '6–20',
    monat: 'January 2027',
    tage: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    zettel: ['Get template', 'Have it filled in', 'Photo or PDF', 'Upload'],
    eltern: { status: 'Only if it’s true', job: 'Yes, if you work', umfang: 'Be honest', upload: 'The certificate goes here', zweiter: 'With their own certificate' },
    kind: { name: 'Works before birth too', masern: 'Optional, proof later', vorher: 'Childminder goes here' },
    betreuung: { datum: 'Usually 1 August', wahl: 'Always name three Kitas', zeit: 'As long as you need' },
    geschwister: { kita: 'Often brings bonus points' },
    absenden: { besonders: 'Allergies, support needs …', senden: 'Take a screenshot first' },
    zeit: [
      { d: '20 January', t: 'Registration closes' },
      { d: 'by mid-March', t: 'Decision by post' },
      { d: '1 August', t: 'Start at the Kita' }
    ]
  },

  warten: {
    titel: 'Our guide is coming back.',
    unter: 'From 6 January 2027 we will take you through the City of Soltau’s registration form step by step, right here – click by click and in six languages. You can register your child from 6 to 20 January.',
    knopf: 'What you can do now',
    vorschauDach: 'Here from 6 January',
    vorschauTitel: 'This is what the guide looks like',
    vorschauText: 'Nine steps from the first click to sending the form. For every part of the form we show you what goes where.',
    jetztDach: 'Get ready now',
    jetztTitel: 'What you can do now',
    jetzt: [
      { t: 'Get the employer certificate', d: 'This takes the longest. Get the city’s template and give it to your employer right after New Year.' },
      { t: 'Choose your Kitas', d: 'Pick your preferred Kita and two more, in case the first one is full.' },
      { t: 'Note the dates', d: 'The form is open from 6 to 20 January. It doesn’t matter who clicks first, but after the 20th it is closed.' }
    ],
    kitasLink: 'See all Kitas in Soltau',
    fragen: 'Questions before then? Get in touch.'
  },

  kontakt: { titel: 'We are here for you', mail: 'Write an email', whatsapp: 'WhatsApp', telefon: 'Call' },
  fertig: 'Good luck with your registration!',
  gruss: 'Your Kita-Stadtelternrat Soltau'
};
