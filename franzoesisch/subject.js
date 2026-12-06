/*
 * Fach-Konfiguration für FrancoQuest (Französisch-Arbeit: Bild beschreiben, Verneinung, passé composé + imparfait).
 */
window.Subject = {
  key: 'francoquest-v1',
  appName: 'FrancoQuest',
  homeTitle: 'FrancoQuest – Bild beschreiben & Vergangenheit',
  intro: 'Bienvenue bei <b>FrancoQuest</b>! Hier übst du alles für deine <b>Französisch-Arbeit</b>: ein Bild beschreiben, die Verneinung, das <b>passé composé</b> und das <b>imparfait</b>. Tippe auf 🔊, um französische Sätze zu hören.',
  topics: window.FrTopics.list,
  widgets: window.FrTopics.widgets,
  lang: 'fr',
  speechLang: 'fr-FR',
  textKeys: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'ô', 'î', 'ï', 'œ', "'"],
  levels: ['Débutant', 'Petit artiste', 'Pinceau d’or', 'Maître du passé', 'Roi de la négation', 'Grand peintre', 'Légende française'],
  self: ['Das kann ich gut.', 'Das kann ich teilweise.', 'Das kann ich noch nicht.'],
  selfIcons: ['😀', '😐', '☹️'],
  selfConfident: [0],
  test: { title: 'Klassenarbeit-Probe', sub: '2 Aufgaben zu jedem Thema', perTopic: 2 },
  bookNote: '',
  hints: {
    1: 'Tipp: Ce tableau est de … · Il date de … · Il s’appelle … · Il montre …',
    2: 'Tipp: au premier plan, à l’arrière-plan, au centre, à gauche, à droite.',
    3: 'Tipp: Farben stehen nach dem Nomen und passen sich an (une maison blanche).',
    4: 'Tipp: Vorstellen → Positionen → Farben/Licht → Stimmung/Meinung.',
    5: 'Tipp: ne + Verb + pas – im passé composé um das Hilfsverb. un/une/des → de.',
    6: 'Tipp: Bewegungsverben mit être – dann Angleichung (elle est allée).',
    7: 'Tipp: nous-Form ohne -ons + -ais, -ais, -ait, -ions, -iez, -aient.',
    8: 'Tipp: Beschreibung/Gewohnheit → imparfait, plötzliches Ereignis → passé composé.',
  },
  extraHome: [{ href: '#/p/glossar', label: '📖 Vokabeln' }],
  pages: { glossar: window.FrTopics.glossaryPage },
  otherApps: [{ href: '../', label: '🧮 TermQuest' }, { href: '../funktionen/', label: '📈 TermQuest II' }, { href: '../bio/', label: '🔬 ZellQuest' }, { href: '../deutsch/', label: '✍️ ArguQuest' }, { href: '../chemie/', label: '🧪 ChemQuest' }],
  tutor: {
    faq: window.FrTopics.FAQ,
    tagline: 'Dein KI-Französisch-Tutor – erklärt auf Deutsch, verrät aber keine Lösungen, solange du die Aufgabe bearbeitest.',
    placeholder: 'Deine Frage zu Bildbeschreibung, Verneinung oder Vergangenheit …',
    about: 'Du bist Claude, der freundliche Französisch-Tutor in der Lern-App „FrancoQuest“. Du hilfst Schülerinnen und Schülern der 7./8. Klasse (12–13 Jahre, 2.–3. Lernjahr Französisch) in Deutschland bei der Vorbereitung auf eine Französisch-Arbeit: ein Bild beschreiben (Ce tableau est de …, au premier plan, à l’arrière-plan, au centre, à gauche, à droite, il y a, on voit, Farben, Licht, Stimmung, Meinung mit parce que), die Verneinung (ne … pas/plus/jamais/rien/personne, pas de), das passé composé (avoir/être, Partizipien, Angleichung) und das imparfait (Bildung, Gebrauch im Vergleich zum passé composé). Erkläre auf Deutsch, gib französische Beispielsätze und halte den Wortschatz auf Anfängerniveau.',
  },
};
