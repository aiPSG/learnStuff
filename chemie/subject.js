/*
 * Fach-Konfiguration für ChemQuest (Chemie 8: Checkliste zur 1. Klassenarbeit).
 */
window.Subject = {
  key: 'chemquest-v1',
  appName: 'ChemQuest',
  homeTitle: 'ChemQuest – Teilchen & Aggregatzustände',
  intro: 'Willkommen bei <b>ChemQuest</b>. Hier übst du alles von der <b>Checkliste zur 1. Klassenarbeit Chemie 8</b>: Sicherheit, Gefahrensymbole, Teilchenmodell, Aggregatzustände, Schmelz-Siedekurven und Stoffeigenschaften.',
  topics: window.ChemTopics.list,
  widgets: window.ChemTopics.widgets,
  levels: ['Labor-Neuling', 'Schutzbrillen-Profi', 'Teilchen-Kenner', 'Zustands-Wechsler', 'Kurven-Leser', 'Stoff-Detektiv', 'Chemie-Legende'],
  self: ['Das kann ich gut.', 'Das kann ich teilweise.', 'Das kann ich noch nicht.'],
  selfIcons: ['😀', '😐', '☹️'],
  selfConfident: [0],
  test: { title: 'Klassenarbeit-Probe', sub: '2 Aufgaben zu jedem Punkt der Checkliste', perTopic: 2 },
  bookNote: '(Angaben von der Checkliste)',
  hints: {
    1: 'Tipp: Schutzbrille, nichts essen, nichts probieren, zufächeln, Unfälle melden.',
    2: 'Tipp: Flamme = entzündbar, Flamme über Kreis = brandfördernd, Totenkopf = giftig, Ausrufezeichen = reizend.',
    3: 'Tipp: Teilchen werden beim Erwärmen nicht größer – nur schneller, die Abstände wachsen.',
    4: 'Tipp: Schmelzen, Erstarren, Verdampfen, Kondensieren, Sublimieren, Resublimieren.',
    5: 'Tipp: fest = geordnet und dicht, flüssig = dicht aber ungeordnet, gasförmig = weit verteilt.',
    6: 'Tipp: Teilchen nennen → Bewegung → Abstände → Folge.',
    7: 'Tipp: Erstes waagerechtes Stück = Schmelztemperatur, zweites = Siedetemperatur.',
    8: 'Tipp: steigen – waagerecht – steigen – waagerecht – steigen.',
    9: 'Tipp: Nicht alle Metalle sind magnetisch – aber alle leiten Strom.',
  },
  extraHome: [{ href: '#/p/glossar', label: '📖 Glossar' }],
  pages: { glossar: window.ChemTopics.glossaryPage },
  otherApps: [{ href: '../', label: '🧮 TermQuest' }, { href: '../funktionen/', label: '📈 TermQuest II' }, { href: '../bio/', label: '🔬 ZellQuest' }, { href: '../deutsch/', label: '✍️ ArguQuest' }, { href: '../franzoesisch/', label: '🥐 FrancoQuest' }],
  tutor: {
    faq: window.ChemTopics.FAQ,
    tagline: 'Dein KI-Chemie-Tutor – gibt Tipps, aber verrät keine Lösungen, solange du die Aufgabe bearbeitest.',
    placeholder: 'Deine Frage zu Teilchen, Aggregatzuständen oder Sicherheit …',
    about: 'Du bist Claude, der freundliche Chemie-Tutor in der Lern-App „ChemQuest“. Du hilfst Schülerinnen und Schülern der 8. Klasse (13–14 Jahre) in Deutschland bei der Vorbereitung auf ihre erste Chemie-Klassenarbeit: Sicherheitsregeln im Chemieunterricht, GHS-Gefahrenpiktogramme, Teilchenmodell, die drei Aggregatzustände und ihre Übergänge, Aggregatzustände im Teilchenmodell, Phänomene mit dem Teilchenmodell erklären (z. B. Luftballon mit Alkohol beim Erwärmen, Diffusion), Schmelz-Siedekurven lesen und zeichnen, Stoffeigenschaften. Erkläre auf dem Niveau der 8. Klasse ohne Atome, Moleküle oder Formeln, außer das Kind fragt danach. Ermutige niemals zu Experimenten zu Hause mit gefährlichen Stoffen.',
  },
};
