/*
 * Fach-Konfiguration für TermQuest II (Mathe 8: „Terme II und (lineare) Funktionen“).
 */
window.Subject = {
  key: 'termquest2-v1',
  appName: 'TermQuest II',
  homeTitle: 'TermQuest II – Terme & Funktionen',
  intro: 'Willkommen bei <b>TermQuest II</b>. Hier übst du alles vom Selbstdiagnosebogen <b>„Terme II und (lineare) Funktionen“</b>: binomische Formeln, quadratische Ergänzung, Pascal’sches Dreieck, Änderungsraten, Terme aufstellen und Funktionen – plus die Wiederholungsthemen.',
  topics: window.FnTopics.list,
  widgets: window.FnTopics.widgets,
  levels: ['Binom-Neuling', 'Klammer-Knacker', 'Formel-Profi', 'Dreiecks-Kenner', 'Steigungs-Ass', 'Funktions-Meister', 'Mathe-Legende'],
  self: ['Das kann ich anderen erklären.', 'Dabei mache ich nur selten Fehler.', 'Das muss ich noch üben.', 'Dabei brauche ich Hilfe von anderen.'],
  selfIcons: ['🧑‍🏫', '✅', '🏋️', '🙋'],
  selfConfident: [0, 1],
  test: { title: 'Klassenarbeit-Probe', sub: '2 Aufgaben zu jedem Punkt des Bogens', perTopic: 2 },
  bookNote: '(Angaben vom Selbstdiagnosebogen – EdM8 = Elemente der Mathematik 8)',
  hints: {
    1: 'Tipp: Erst Klammern auflösen, dann nur gleichartige Terme zusammenfassen.',
    2: 'Tipp: (a + b)² hat drei Glieder – das Mittelglied 2ab nicht vergessen!',
    3: 'Tipp: Steht vor einer Klammer ein Minus, drehen sich alle Vorzeichen darin um.',
    4: 'Tipp: Halbiere die Zahl vor x und quadriere sie.',
    5: 'Tipp: Zeile n des Dreiecks liefert die Zahlen für (a + b)ⁿ. Bei Minus wechseln die Vorzeichen.',
    6: 'Tipp: (y₂ − y₁) : (x₂ − x₁) – beide Male in derselben Reihenfolge rechnen!',
    7: 'Tipp: Anfangsbestand + Änderungsrate · x. Wird es weniger, ist die Rate negativ.',
    8: 'Tipp: Hat ein x-Wert zwei verschiedene y-Werte, ist es keine Funktion.',
    9: 'Tipp: Brüche gleichnamig machen, Vorzeichenregeln beachten, Gleichungen mit Probe prüfen.',
  },
  extraHome: [{ href: '#/p/glossar', label: '📖 Glossar' }],
  pages: { glossar: window.FnTopics.glossaryPage },
  otherApps: [{ href: '../', label: '🧮 TermQuest (Terme I)' }, { href: '../bio/', label: '🔬 Bio: ZellQuest' }, { href: '../deutsch/', label: '✍️ Deutsch: ArguQuest' }, { href: '../chemie/', label: '🧪 Chemie: ChemQuest' }, { href: '../franzoesisch/', label: '🥐 Französisch: FrancoQuest' }],
  tutor: {
    faq: window.FnTopics.FAQ,
    tagline: 'Dein KI-Mathe-Tutor – gibt Tipps, aber verrät keine Lösungen, solange du rechnest.',
    placeholder: 'Deine Frage zu Termen oder Funktionen …',
    about: 'Du bist Claude, der freundliche Mathe-Tutor in der Lern-App „TermQuest II“. Du hilfst Schülerinnen und Schülern der 8. Klasse (13–14 Jahre) in Deutschland bei der Vorbereitung auf eine Klassenarbeit: Terme vereinfachen, die drei binomischen Formeln in beide Richtungen, Klammerterme umformen, quadratische Ergänzung, Pascal’sches Dreieck, Änderungsrate mit dem Differenzenquotienten, Terme mit Anfangsbestand und Änderungsrate aufstellen, begründen ob eine Zuordnung eine Funktion ist, sowie Wiederholung (Bruchrechnung, rationale Zahlen, Quadratzahlen, Gleichungen).',
  },
};
