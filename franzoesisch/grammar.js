/*
 * FrancoQuest – Grammatik-Kern: Verben, passé composé, imparfait, Bildszenen.
 */
(function (root) {
  'use strict';
  const R = root.Rand;

  // Personen: [Anzeige, Konjugations-Person, Geschlecht/Zahl für être-Angleichung]
  // g: 'm' | 'f' | 'mp' | 'fp' | '?' (beides möglich) | '?p' (Plural, beides möglich) | '??' (vous: alles möglich)
  const PERS = [
    ['je', 0, '?'], ['tu', 1, '?'], ['il', 2, 'm'], ['elle', 2, 'f'], ['on', 2, 'm'], ['nous', 3, '?p'], ['vous', 4, '??'], ['ils', 5, 'mp'], ['elles', 5, 'fp'],
    ['Paul', 2, 'm'], ['Léa', 2, 'f'], ['Tom et Hugo', 5, 'mp'], ['Léa et Emma', 5, 'fp'],
  ];
  const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
  const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
  const IMP_END = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];

  // [Infinitiv, deutsch, Hilfsverb ('a' | 'e'), Partizip, imparfait-Stamm]
  const VERBS = [
    ['regarder', 'schauen, ansehen', 'a', 'regardé', 'regard'], ['parler', 'sprechen', 'a', 'parlé', 'parl'], ['jouer', 'spielen', 'a', 'joué', 'jou'],
    ['manger', 'essen', 'a', 'mangé', 'mange'], ['chercher', 'suchen', 'a', 'cherché', 'cherch'], ['écouter', 'zuhören', 'a', 'écouté', 'écout'],
    ['trouver', 'finden', 'a', 'trouvé', 'trouv'], ['aimer', 'lieben, mögen', 'a', 'aimé', 'aim'], ['habiter', 'wohnen', 'a', 'habité', 'habit'],
    ['danser', 'tanzen', 'a', 'dansé', 'dans'], ['nager', 'schwimmen', 'a', 'nagé', 'nage'], ['visiter', 'besichtigen', 'a', 'visité', 'visit'],
    ['travailler', 'arbeiten', 'a', 'travaillé', 'travaill'], ['chanter', 'singen', 'a', 'chanté', 'chant'], ['acheter', 'kaufen', 'a', 'acheté', 'achet'],
    ['commencer', 'anfangen', 'a', 'commencé', 'commenç'],
    ['finir', 'beenden', 'a', 'fini', 'finiss'], ['choisir', 'wählen', 'a', 'choisi', 'choisiss'], ['dormir', 'schlafen', 'a', 'dormi', 'dorm'],
    ['attendre', 'warten', 'a', 'attendu', 'attend'], ['vendre', 'verkaufen', 'a', 'vendu', 'vend'], ['entendre', 'hören', 'a', 'entendu', 'entend'], ['répondre', 'antworten', 'a', 'répondu', 'répond'],
    ['avoir', 'haben', 'a', 'eu', 'av'], ['être', 'sein', 'a', 'été', 'ét'], ['faire', 'machen', 'a', 'fait', 'fais'], ['voir', 'sehen', 'a', 'vu', 'voy'],
    ['prendre', 'nehmen', 'a', 'pris', 'pren'], ['mettre', 'legen, stellen', 'a', 'mis', 'mett'], ['dire', 'sagen', 'a', 'dit', 'dis'], ['écrire', 'schreiben', 'a', 'écrit', 'écriv'],
    ['lire', 'lesen', 'a', 'lu', 'lis'], ['boire', 'trinken', 'a', 'bu', 'buv'], ['pouvoir', 'können', 'a', 'pu', 'pouv'], ['vouloir', 'wollen', 'a', 'voulu', 'voul'],
    ['aller', 'gehen, fahren', 'e', 'allé', 'all'], ['venir', 'kommen', 'e', 'venu', 'ven'], ['partir', 'abfahren, weggehen', 'e', 'parti', 'part'],
    ['sortir', 'ausgehen', 'e', 'sorti', 'sort'], ['arriver', 'ankommen', 'e', 'arrivé', 'arriv'], ['rester', 'bleiben', 'e', 'resté', 'rest'],
    ['tomber', 'fallen', 'e', 'tombé', 'tomb'], ['entrer', 'hineingehen', 'e', 'entré', 'entr'], ['rentrer', 'nach Hause kommen', 'e', 'rentré', 'rentr'],
    ['monter', 'hinaufgehen', 'e', 'monté', 'mont'], ['descendre', 'hinuntergehen', 'e', 'descendu', 'descend'],
  ];
  const verb = (inf) => VERBS.find((v) => v[0] === inf);
  const ETRE_VERBS = VERBS.filter((v) => v[2] === 'e').map((v) => v[0]);

  const startsVowel = (w) => /^[aeiouyàâéèêëîïôûh]/i.test(w);
  // „je“ + Vokal → „j'“
  const subj = (s, next) => (s === 'je' && startsVowel(next) ? "j'" : s + ' ');

  // Angleichung des Partizips bei être
  function agreed(part, g) {
    switch (g) {
      case 'm': return [part];
      case 'f': return [part + 'e'];
      case 'mp': return [part + 's'];
      case 'fp': return [part + 'es'];
      case '?': return [part, part + 'e'];
      case '?p': return [part + 's', part + 'es'];
      default: return [part, part + 'e', part + 's', part + 'es'];
    }
  }

  /** passé composé: alle richtigen Formen (mehrere, wenn das Geschlecht offen ist) */
  function pc(p, inf) {
    const [s, k, g] = p, v = verb(inf);
    const aux = (v[2] === 'e' ? ETRE : AVOIR)[k];
    const parts = v[2] === 'e' ? agreed(v[3], g) : [v[3]];
    return parts.map((pt) => `${subj(s, aux)}${aux} ${pt}`);
  }

  /** imparfait: Stamm + Endung, mit -ger/-cer-Regel und Elision */
  function imp(p, inf) {
    const [s, k] = p, v = verb(inf);
    let stem = v[4];
    const end = IMP_END[k];
    if (end[0] === 'i' && /ge$/.test(stem)) stem = stem.slice(0, -1);      // mangeais, aber mangions
    if (end[0] === 'i' && /ç$/.test(stem)) stem = stem.slice(0, -1) + 'c';  // commençais, aber commencions
    const form = stem + end;
    return `${subj(s, form)}${form}`;
  }

  // ---------- Bildszenen ----------
  const POS = {
    arriere: { fr: "À l'arrière-plan", de: 'im Hintergrund', x: 180, y: 52, s: 34 },
    gauche: { fr: 'À gauche', de: 'links', x: 60, y: 120, s: 46 },
    centre: { fr: 'Au centre', de: 'in der Mitte', x: 180, y: 122, s: 44 },
    droite: { fr: 'À droite', de: 'rechts', x: 300, y: 120, s: 46 },
    premier: { fr: 'Au premier plan', de: 'im Vordergrund', x: 180, y: 196, s: 56 },
  };
  // [französisch mit Artikel, Emoji, deutsch]
  const THINGS = [
    ['une maison', '🏠', 'ein Haus'], ['un arbre', '🌳', 'ein Baum'], ['un pont', '🌉', 'eine Brücke'], ['une église', '⛪', 'eine Kirche'],
    ['un château', '🏰', 'ein Schloss'], ['une montagne', '⛰️', 'ein Berg'], ['un bateau', '⛵', 'ein Boot'], ['un chien', '🐕', 'ein Hund'],
    ['un chat', '🐈', 'eine Katze'], ['un oiseau', '🐦', 'ein Vogel'], ['des fleurs', '🌷', 'Blumen'], ['un vélo', '🚲', 'ein Fahrrad'],
    ['une voiture', '🚗', 'ein Auto'], ['une vache', '🐄', 'eine Kuh'], ['un cheval', '🐎', 'ein Pferd'], ['une fille', '👧', 'ein Mädchen'],
    ['un garçon', '👦', 'ein Junge'], ['une tente', '⛺', 'ein Zelt'], ['une fontaine', '⛲', 'ein Brunnen'], ['un sapin', '🌲', 'eine Tanne'],
  ];
  function randomScene() {
    const things = R.shuffle(THINGS).slice(0, 5);
    const keys = Object.keys(POS);
    const sc = {};
    keys.forEach((k, i) => { sc[k] = things[i]; });
    return sc;
  }
  function sceneSVG(sc, opts) {
    opts = opts || {};
    let g = '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs>' +
      '<rect width="360" height="240" fill="url(#sky)"/><path d="M0 86 Q90 74 180 84 T360 82 V240 H0 Z" fill="#bbf7d0"/><path d="M0 150 Q120 140 240 152 T360 148 V240 H0 Z" fill="#86efac"/>';
    if (opts.grid) g += '<g class="sc-grid"><line x1="120" y1="86" x2="120" y2="160"/><line x1="240" y1="86" x2="240" y2="160"/><line x1="0" y1="86" x2="360" y2="86"/><line x1="0" y1="160" x2="360" y2="160"/></g>';
    const area = { arriere: [0, 0, 360, 86], gauche: [0, 86, 120, 74], centre: [120, 86, 120, 74], droite: [240, 86, 120, 74], premier: [0, 160, 360, 80] };
    Object.entries(POS).forEach(([k, p]) => {
      const t = sc[k];
      const [ax, ay, aw, ah] = area[k];
      g += `<g class="sc-pos" data-part="${k}"><rect class="sc-hit" x="${ax}" y="${ay}" width="${aw}" height="${ah}"/>` +
        (t ? `<text x="${p.x}" y="${p.y}" font-size="${p.s}" text-anchor="middle" dominant-baseline="middle">${t[1]}</text>` : '') +
        (opts.labels ? `<text class="sc-lab" x="${ax + aw / 2}" y="${ay + ah - 6}" text-anchor="middle">${p.fr.replace(/^À /, 'à ').replace(/^Au /, 'au ')}</text>` : '') + '</g>';
    });
    return `<svg class="scene" viewBox="0 0 360 240" role="img" aria-label="Bild">${g}</svg>`;
  }
  /** Beispiel-Beschreibung einer Szene (abwechselnd „il y a“ und „on voit“) */
  function describe(sc) {
    const order = ['premier', 'arriere', 'centre', 'gauche', 'droite'];
    return order.map((k, i) => `${POS[k].fr}, ${i % 2 ? 'on voit' : 'il y a'} ${sc[k][0]}.`);
  }

  root.FrGrammar = { PERS, AVOIR, ETRE, IMP_END, VERBS, ETRE_VERBS, verb, pc, imp, subj, startsVowel, POS, THINGS, randomScene, sceneSVG, describe };
})(window);
