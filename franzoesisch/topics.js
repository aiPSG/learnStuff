/*
 * FrancoQuest – Französisch-Arbeit: Bild beschreiben, Verneinung, passé composé + imparfait.
 */
(function (root) {
  'use strict';

  const R = root.Rand, G = root.FrGrammar, esc = root.Visuals.esc;
  const { POS, THINGS } = G;

  // ---------- Helfer ----------
  function mcFrom(prompt, correct, wrongs, explain, extra) {
    const uniq = [...new Set(wrongs.filter((w) => w !== correct))].slice(0, 3);
    const opts = R.shuffle([correct].concat(uniq));
    return Object.assign({ type: 'mc', prompt, options: opts, correct: opts.indexOf(correct), explain }, extra || {});
  }
  function tf(statement, truth, explain) {
    return { type: 'mc', prompt: 'Richtig oder falsch?', visual: `<div class="scenario statement">${statement}</div>`, options: ['✔ Richtig', '✘ Falsch'], correct: truth ? 0 : 1, explain: (truth ? '<b>Richtig.</b> ' : '<b>Falsch.</b> ') + explain, optionStyle: 'tf' };
  }
  const pickN = (arr, n) => R.shuffle(arr).slice(0, n);
  const fromPool = (pool) => () => { const x = R.pick(pool); return x.length === 3 ? tf(x[0], x[1], x[2]) : mcFrom(x[0], x[1], x[2], x[3], x[4]); };
  const scenario = (t) => `<div class="scenario">${t}</div>`;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // französischer Satz mit Vorlese-Knopf
  const fr = (s) => `<span class="fr">${esc(s)}</span><button class="say" data-say="${esc(s)}" aria-label="Vorlesen" data-silent>🔊</button>`;
  const frBox = (s) => `<div class="scenario statement">${fr(s)}</div>`;
  const words = (s) => s.split(' ');

  // ---------- 1 · Wortschatz zum Bild ----------
  const PHRASES = [
    ['Das Bild ist von dem Künstler Paul Cézanne.', 'Ce tableau est de l’artiste Paul Cézanne.'],
    ['Das Bild stammt aus dem Jahr 1894.', 'Le tableau date de 1894.'],
    ['Das Bild zeigt eine schöne Landschaft.', 'Le tableau montre un beau paysage.'],
    ['Das Bild heißt „Die Brücke“.', 'Le tableau s’appelle « Le pont ».'],
    ['Man sieht einen Fluss.', 'On voit un fleuve.'],
    ['Es gibt einen kleinen Garten.', 'Il y a un petit jardin.'],
    ['Wenn man das Bild betrachtet, denkt man an Urlaub.', 'Quand on regarde ce tableau, on pense aux vacances.'],
    ['Wenn man das Bild betrachtet, ist man glücklich.', 'Quand on regarde ce tableau, on est heureux.'],
    ['Die Stimmung ist gut, weil alles ruhig ist.', 'L’ambiance est bonne parce que tout est tranquille.'],
    ['Das Licht ist schön, weil der Himmel blau ist.', 'La lumière est belle parce que le ciel est bleu.'],
    ['Die Farben sind schön.', 'Les couleurs sont belles.'],
    ['Es gibt viel Blau und Grün.', 'Il y a beaucoup de bleu et de vert.'],
  ];
  const WORD_TF = [
    ['„le tableau“ heißt „das Gemälde / Bild“.', true, 'un tableau = ein Gemälde, ein Bild.'],
    ['„le paysage“ heißt „das Land“.', false, 'le paysage = die Landschaft.'],
    ['„il y a“ heißt „es gibt“.', true, 'Il y a un pont. = Es gibt eine Brücke.'],
    ['„on voit“ heißt „man sieht“.', true, 'On voit une maison. = Man sieht ein Haus.'],
    ['„dater de“ heißt „datieren / stammen aus“.', true, 'Le tableau date de 1894.'],
    ['„l’ambiance“ heißt „der Krankenwagen“.', false, 'l’ambiance = die Stimmung, die Atmosphäre.'],
  ];
  const topic1 = {
    id: 1, emoji: '🖼️', color: '#2563eb', title: 'Le tableau – Wortschatz',
    goal: 'Ich kann ein Bild vorstellen: Titel, Künstler, Jahr und was es zeigt.',
    book: 'Vocabulaire thématique „Décrire une image“ (Buch S. 323)',
    learn: [
      { title: 'Ein Bild vorstellen', html: `<table class="nice-table">
        <tr><td>${fr('Ce tableau est de l’artiste Paul Cézanne.')}</td><td>Das Bild ist von …</td></tr>
        <tr><td>${fr('Il date de 1894.')}</td><td>Es stammt aus …</td></tr>
        <tr><td>${fr('Il s’appelle « Le pont sur la Marne à Créteil ».')}</td><td>Es heißt …</td></tr>
        <tr><td>${fr('Il montre un beau paysage.')}</td><td>Es zeigt …</td></tr></table>
        <p class="tip">💡 Tippe auf 🔊, um die Sätze auf Französisch zu hören.</p>` },
      { title: 'Was man sieht', html: `<div class="vocab-grid">${THINGS.map((t) => `<div class="vocab"><span class="emo">${t[1]}</span>${fr(t[0])}<small>${t[2]}</small></div>`).join('')}</div>
        <p class="tip">⚠️ Lerne Nomen immer <b>mit Artikel</b> – un oder une!</p>` },
      { title: 'il y a & on voit', html: `<div class="law-box">${fr('Il y a un pont.')}<small>Es gibt eine Brücke.</small></div><div class="law-box">${fr('On voit une rivière.')}<small>Man sieht einen Fluss.</small></div>
        <p>Beides bedeutet fast dasselbe – wechsle ab, dann klingt deine Beschreibung besser!</p>` },
    ],
    gens: [
      () => { const [de, f] = R.pick(PHRASES); return mcFrom('Wie sagt man das auf Französisch?', f, pickN(PHRASES.filter((p) => p[1] !== f).map((p) => p[1]), 3), fr(f), { visual: scenario(de), optionStyle: 'wide' }); },
      () => { const t = R.pick(THINGS); return mcFrom(`Was ist das auf Französisch?`, t[0], pickN(THINGS.filter((x) => x !== t).map((x) => x[0]), 3), `${t[1]} = ${fr(t[0])} (${t[2]})`, { visual: `<div class="big-emo">${t[1]}</div>` }); },
      () => { const t = R.pick(THINGS.filter((x) => /^un[e]? /.test(x[0]))); const noun = t[0].replace(/^une? /, ''); const other = t[0].startsWith('une') ? 'un ' + noun : 'une ' + noun; return mcFrom(`Welcher Artikel ist richtig? (${t[2]})`, t[0], [other], `Es heißt ${fr(t[0])}.`, { visual: `<div class="big-emo">${t[1]}</div>`, optionStyle: 'tf' }); },
      () => { const t = R.pick(THINGS); return { type: 'text', prompt: `Übersetze mit Artikel: <b>${t[2]}</b>`, visual: `<div class="big-emo">${t[1]}</div>`, answers: [t[0]], explain: `${t[1]} = ${fr(t[0])}` }; },
      fromPool(WORD_TF),
      () => { const [, f] = R.pick(PHRASES.filter((p) => p[1].split(' ').length <= 6)); const w = words(f); return { type: 'order', prompt: 'Bilde den Satz.', items: w, explain: fr(f) }; },
    ],
  };

  // ---------- 2 · Wo ist was? ----------
  const POSK = Object.keys(POS);
  const posName = (k) => POS[k].fr;
  // un/une/des → le/la/l’/les
  const defArt = (t) => (t.startsWith('des ') ? 'les ' + t.slice(4) : (G.startsVowel(t.replace(/^une? /, '')) ? 'l’' : t.startsWith('une ') ? 'la ' : 'le ') + t.replace(/^une? /, ''));
  const topic2 = {
    id: 2, emoji: '🧭', color: '#0d9488', title: 'Où est quoi? – Positionen',
    goal: 'Ich kann sagen, wo etwas auf einem Bild ist (au premier plan, à l’arrière-plan, au centre, à gauche, à droite).',
    book: 'Vocabulaire thématique (Buch S. 323)',
    learn: [
      { title: 'Die fünf Positionen', html: `${G.sceneSVG(G.randomScene(), { labels: true, grid: true })}
        <table class="nice-table">${POSK.map((k) => `<tr><td>${fr(posName(k))}</td><td>${POS[k].de}</td></tr>`).join('')}</table>` },
      { title: 'So baust du den Satz', html: `<div class="law-box">${fr('Au premier plan, il y a un chien.')}<br>${fr('À droite, on voit une maison.')}</div>
        <p class="tip">💡 Komma nach der Ortsangabe! Und: <b>à le</b> gibt es nicht – es heißt <b>au</b> (au centre, au premier plan).</p>` },
      { title: 'Probier es aus 🎲', html: '<div class="scene-demo"></div>', widget: 'sceneDemo' },
    ],
    gens: [
      () => { const sc = G.randomScene(); const k = R.pick(POSK); return { type: 'hotspot', prompt: `Tippe auf: <b>${posName(k).toLowerCase().replace(/^à/, 'à')}</b>`, svg: G.sceneSVG(sc), answer: k, answerLabel: `${posName(k)} (${POS[k].de})`, explain: `${posName(k)} = ${POS[k].de}: ${fr(`${posName(k)}, il y a ${sc[k][0]}.`)}` }; },
      () => { const sc = G.randomScene(); const k = R.pick(POSK); return mcFrom(`Qu’est-ce qu’il y a <b>${posName(k).replace(/^À/, 'à').replace(/^Au/, 'au')}</b> ?`, sc[k][0], POSK.filter((x) => x !== k).map((x) => sc[x][0]), fr(`${posName(k)}, il y a ${sc[k][0]}.`), { visual: G.sceneSVG(sc) }); },
      () => { const sc = G.randomScene(); const k = R.pick(POSK); return mcFrom(`${sc[k][0].startsWith('des ') ? 'Où sont' : 'Où est'} ${defArt(sc[k][0])} ?`, posName(k), POSK.filter((x) => x !== k).map(posName), `${posName(k)} = ${POS[k].de}.`, { visual: G.sceneSVG(sc) }); },
      () => { const sc = G.randomScene(); const k = R.pick(POSK); return { type: 'text', prompt: `Ergänze: <b>${posName(k)}, il y a ___.</b> (mit Artikel)`, visual: G.sceneSVG(sc), answers: [sc[k][0]], explain: fr(`${posName(k)}, il y a ${sc[k][0]}.`) }; },
      () => { const k = R.pick(POSK); return mcFrom(`Wie heißt „<b>${POS[k].de}</b>“?`, posName(k), POSK.filter((x) => x !== k).map(posName), `${POS[k].de} = ${fr(posName(k))}`); },
      () => { const sc = G.randomScene(); const k = R.pick(POSK); const s = `${posName(k)}, il y a ${sc[k][0]}.`; return { type: 'order', prompt: 'Bilde den Satz zum Bild.', visual: G.sceneSVG(sc), items: [posName(k) + ',', 'il y a', sc[k][0] + '.'], explain: fr(s) }; },
    ],
  };

  // ---------- 3 · Couleurs, lumière, ambiance ----------
  const COLORS = [
    ['bleu', 'bleue', 'blau', '#3b82f6'], ['vert', 'verte', 'grün', '#22c55e'], ['jaune', 'jaune', 'gelb', '#facc15'], ['rouge', 'rouge', 'rot', '#ef4444'],
    ['blanc', 'blanche', 'weiß', '#ffffff'], ['noir', 'noire', 'schwarz', '#111827'], ['gris', 'grise', 'grau', '#9ca3af'], ['marron', 'marron', 'braun', '#92400e'],
    ['violet', 'violette', 'lila', '#8b5cf6'], ['rose', 'rose', 'rosa', '#f472b6'], ['orange', 'orange', 'orange', '#f97316'],
  ];
  const NOUNS_C = [['le ciel', 'm'], ['la maison', 'f'], ['le bateau', 'm'], ['la voiture', 'f'], ['le pont', 'm'], ['la fleur', 'f'], ['le chat', 'm'], ['la porte', 'f']];
  const IMPRESS = [
    ['Quand on regarde ce tableau, on pense aux vacances.', 'Wenn man das Bild betrachtet, denkt man an Urlaub.'],
    ['Quand on regarde ce tableau, on est heureux.', 'Wenn man das Bild betrachtet, ist man glücklich.'],
    ['L’ambiance est bonne parce que tout est tranquille.', 'Die Stimmung ist gut, weil alles ruhig ist.'],
    ['La lumière est belle parce qu’il fait beau.', 'Das Licht ist schön, weil schönes Wetter ist.'],
    ['La lumière est belle parce que le ciel est bleu.', 'Das Licht ist schön, weil der Himmel blau ist.'],
    ['Les couleurs sont belles : il y a beaucoup de bleu et de vert.', 'Die Farben sind schön: Es gibt viel Blau und Grün.'],
  ];
  const sw = (hex) => `<span class="swatch-big" style="background:${hex}"></span>`;
  const topic3 = {
    id: 3, emoji: '🎨', color: '#db2777', title: 'Couleurs & ambiance',
    goal: 'Ich kann Farben, Licht und Stimmung eines Bildes beschreiben und meine Meinung begründen.',
    book: 'Vocabulaire thématique (Buch S. 323)',
    learn: [
      { title: 'Les couleurs', html: `<div class="vocab-grid">${COLORS.map((c) => `<div class="vocab">${sw(c[3])}${fr(c[0])}<small>${c[2]}${c[1] !== c[0] ? ` · weiblich: ${c[1]}` : ''}</small></div>`).join('')}</div>
        <p class="tip">⚠️ Farbadjektive stehen <b>nach</b> dem Nomen und passen sich an: ${fr('un ciel bleu')} – ${fr('une maison bleue')}. <b>marron</b> und <b>orange</b> bleiben immer gleich.</p>` },
      { title: 'Lumière & ambiance', html: `${IMPRESS.map(([f, d]) => `<div class="law-box">${fr(f)}<small>${d}</small></div>`).join('')}` },
      { title: 'parce que – parce qu’', html: `<p><b>parce que</b> = weil. Vor einem Vokal wird es zu <b>parce qu’</b>:</p><div class="law-box">${fr('parce que le ciel est bleu')}<br>${fr('parce qu’il fait beau')}</div>` },
    ],
    gens: [
      () => { const c = R.pick(COLORS.filter((x) => x[0] !== 'blanc')); return mcFrom('Welche Farbe ist das?', c[0], pickN(COLORS.filter((x) => x !== c).map((x) => x[0]), 3), `${fr(c[0])} = ${c[2]}`, { visual: `<div class="ghs-wrap">${sw(c[3])}</div>` }); },
      () => { const c = R.pick(COLORS.filter((x) => x[0] !== x[1])); const [n, g] = R.pick(NOUNS_C); const right = g === 'f' ? c[1] : c[0]; return mcFrom(`Ergänze die richtige Form: <b>${n.replace(/^l[ea] /, g === 'f' ? 'une ' : 'un ')} ___</b> (${c[2]})`, right, [g === 'f' ? c[0] : c[1]], `${g === 'f' ? 'weiblich → ' + c[1] : 'männlich → ' + c[0]}: ${fr(`${n.replace(/^l[ea] /, g === 'f' ? 'une ' : 'un ')} ${right}`)}`, { optionStyle: 'tf' }); },
      () => { const [f, d] = R.pick(IMPRESS); return mcFrom('Wie sagt man das auf Französisch?', f, pickN(IMPRESS.filter((x) => x[0] !== f).map((x) => x[0]), 3), fr(f), { visual: scenario(d), optionStyle: 'wide' }); },
      () => { const v = R.chance(0.5); return mcFrom(`Ergänze: La lumière est belle <b>___ ${v ? 'il fait beau' : 'le ciel est bleu'}</b>.`, v ? 'parce qu’' : 'parce que', [v ? 'parce que' : 'parce qu’', 'quand', 'mais'], v ? 'Vor dem Vokal i: parce qu’il fait beau.' : 'Vor dem Konsonanten l: parce que le ciel est bleu.'); },
      () => { const c = R.pick(COLORS.filter((x) => x[0] !== 'blanc')); return { type: 'text', prompt: `Wie heißt <b>${c[2]}</b> auf Französisch? (männliche Form)`, visual: `<div class="ghs-wrap">${sw(c[3])}</div>`, answers: [c[0]], explain: fr(c[0]) }; },
      fromPool([
        ['Farbadjektive stehen im Französischen meistens nach dem Nomen.', true, 'une maison blanche, un ciel bleu.'],
        ['„marron“ hat eine weibliche Form „marronne“.', false, 'marron bleibt immer gleich: une porte marron.'],
        ['„tranquille“ heißt „ruhig“.', true, 'Tout est tranquille. = Alles ist ruhig.'],
        ['„heureux“ heißt „traurig“.', false, 'heureux = glücklich.'],
      ]),
    ],
  };

  // ---------- 4 · Ein Bild beschreiben ----------
  const ERRORS = [
    ['Au premier plan, il y a un maison.', 'Au premier plan, il y a une maison.', 'Falscher Artikel: <b>une</b> maison.'],
    ['À le centre, on voit un pont.', 'Au centre, on voit un pont.', 'à + le = <b>au</b>.'],
    ['À droite, il y a une voiture rouges.', 'À droite, il y a une voiture rouge.', 'Eine Voiture → Singular: rouge.'],
    ['Ce tableau date du 1894.', 'Ce tableau date de 1894.', 'dater <b>de</b> + Jahreszahl.'],
    ['La lumière est belle parce que il fait beau.', 'La lumière est belle parce qu’il fait beau.', 'Vor Vokal: parce <b>qu’</b>il.'],
    ['À l’arrière-plan, il y a un bleu ciel.', 'À l’arrière-plan, il y a un ciel bleu.', 'Die Farbe steht <b>nach</b> dem Nomen.'],
    ['Les couleurs sont beaux.', 'Les couleurs sont belles.', 'la couleur ist weiblich → belles.'],
  ];
  function descOrder() {
    const sc = G.randomScene();
    const d = G.describe(sc);
    return { type: 'order', prompt: 'Bringe die Beschreibung in eine sinnvolle Reihenfolge: <b>Vorstellung → Was man sieht → Wirkung</b>.', visual: G.sceneSVG(sc),
      items: ['Ce tableau montre un beau paysage.', d[0], 'Les couleurs sont belles.', 'Quand on regarde ce tableau, on est heureux.'],
      explain: 'Erst das Bild vorstellen, dann beschreiben, was man sieht, dann Farben und Stimmung, am Ende deine Meinung.' };
  }
  const topic4 = {
    id: 4, emoji: '✍️', color: '#7c3aed', title: 'Décrire une image',
    goal: 'Ich kann ein Bild auf Französisch beschreiben.',
    book: 'Vocabulaire thématique „Décrire une image“ (Buch S. 323)',
    learn: [
      { title: 'Der Aufbau einer Bildbeschreibung', html: `<ol class="steps"><li><b>Vorstellen</b>: ${fr('Ce tableau s’appelle … Il est de … Il date de …')}</li>
        <li><b>Was zeigt es?</b> ${fr('Il montre un beau paysage.')}</li><li><b>Wo ist was?</b> ${fr('Au premier plan, il y a … À gauche, on voit …')}</li>
        <li><b>Farben & Licht</b>: ${fr('Les couleurs sont belles. La lumière est belle parce que …')}</li><li><b>Wirkung & Meinung</b>: ${fr('Quand on regarde ce tableau, on pense aux vacances.')}</li></ol>` },
      { title: 'Ein Beispiel', html: '<div class="scene-desc"></div>', widget: 'sceneDesc' },
      { title: 'Typische Fehler', html: `<table class="nice-table">${ERRORS.slice(0, 5).map(([w, r]) => `<tr><td class="no">❌ ${esc(w)}</td><td class="yes">✅ ${esc(r)}</td></tr>`).join('')}</table>` },
    ],
    gens: [
      descOrder,
      () => { const [w, r, why] = R.pick(ERRORS); return mcFrom('Welcher Satz ist richtig?', r, [w].concat(pickN(ERRORS.filter((e) => e[1] !== r).map((e) => e[0]), 2)), why, { optionStyle: 'wide' }); },
      () => { const sc = G.randomScene(); return { type: 'write', prompt: 'Beschreibe das Bild auf Französisch (mindestens 4 Sätze).', visual: G.sceneSVG(sc), minWords: 20, placeholder: 'Au premier plan, …',
        criteria: ['Ich nenne mindestens vier Positionen (au premier plan, à gauche …).', 'Ich verwende „il y a“ und „on voit“.', 'Alle Nomen haben den richtigen Artikel.', 'Ich schreibe etwas über Farben oder Stimmung.'],
        models: [G.describe(sc).join(' ') + ' Les couleurs sont belles. Quand on regarde ce tableau, on est heureux.'], explain: 'Positionen + il y a/on voit + Farben + Stimmung = eine vollständige Bildbeschreibung.' }; },
      () => { const sc = G.randomScene(); const d = G.describe(sc); const right = R.pick(d); const k = POSK.find((x) => right.startsWith(posName(x))); const wrongThing = sc[POSK.find((x) => x !== k)][0]; const wrong = right.replace(sc[k][0], wrongThing); return mcFrom('Welcher Satz passt zum Bild?', right, [wrong, right.replace(posName(k), posName(POSK.find((x) => x !== k && !right.includes(sc[x][0]))))], `${fr(right)}`, { visual: G.sceneSVG(sc), optionStyle: 'wide' }); },
      () => { const [, r] = R.pick(ERRORS); return { type: 'text', prompt: 'Schreibe den Satz <b>richtig</b> ab.', visual: scenario(esc(R.pick(ERRORS.filter((e) => e[1] === r))[0])), answers: [r], explain: fr(r) }; },
    ],
  };

  // ---------- 5 · Verneinung ----------
  const NEG = [
    ['Je regarde la télé.', 'pas', 'Je ne regarde pas la télé.'], ['Tu aimes le chocolat.', 'pas', 'Tu n’aimes pas le chocolat.'],
    ['Il y a un pont.', 'pas', 'Il n’y a pas de pont.'], ['Elle a un chien.', 'pas', 'Elle n’a pas de chien.'], ['Nous avons des devoirs.', 'pas', 'Nous n’avons pas de devoirs.'],
    ['On voit une maison.', 'pas', 'On ne voit pas de maison.'], ['Il y a des arbres.', 'pas', 'Il n’y a pas d’arbres.'], ['Ils habitent à Paris.', 'pas', 'Ils n’habitent pas à Paris.'],
    ['Le tableau est beau.', 'pas', 'Le tableau n’est pas beau.'], ['Vous écoutez de la musique.', 'pas', 'Vous n’écoutez pas de musique.'],
    ['Il pleut encore.', 'plus', 'Il ne pleut plus.'], ['Je joue encore au foot.', 'plus', 'Je ne joue plus au foot.'], ['Elle habite encore à Lyon.', 'plus', 'Elle n’habite plus à Lyon.'],
    ['Il joue souvent au tennis.', 'jamais', 'Il ne joue jamais au tennis.'], ['Nous allons toujours à la mer.', 'jamais', 'Nous n’allons jamais à la mer.'], ['Tu manges souvent des frites.', 'jamais', 'Tu ne manges jamais de frites.'],
    ['Je vois quelque chose.', 'rien', 'Je ne vois rien.'], ['Elle mange quelque chose.', 'rien', 'Elle ne mange rien.'], ['Ils font quelque chose.', 'rien', 'Ils ne font rien.'],
    ['Je vois quelqu’un.', 'personne', 'Je ne vois personne.'], ['Nous attendons quelqu’un.', 'personne', 'Nous n’attendons personne.'], ['Il connaît quelqu’un ici.', 'personne', 'Il ne connaît personne ici.'],
    ['J’ai regardé la télé.', 'pas', 'Je n’ai pas regardé la télé.'], ['Elle est allée au cinéma.', 'pas', 'Elle n’est pas allée au cinéma.'], ['Nous avons mangé des pommes.', 'pas', 'Nous n’avons pas mangé de pommes.'],
    ['J’ai vu quelqu’un.', 'personne', 'Je n’ai vu personne.'], ['Il a fait quelque chose.', 'rien', 'Il n’a rien fait.'], ['Tu as souvent visité Paris.', 'jamais', 'Tu n’as jamais visité Paris.'],
  ];
  const NEGW = { pas: 'ne … pas (nicht)', plus: 'ne … plus (nicht mehr)', jamais: 'ne … jamais (nie)', rien: 'ne … rien (nichts)', personne: 'ne … personne (niemand)' };
  const apo = (s) => s.replace(/’/g, "'");
  // „Je ai“ → „J’ai“ (damit falsche Antworten nicht schon an der Elision erkennbar sind)
  const elide = (s) => s.replace(/\b([Jj])e ([aeiouéèêh])/g, '$1’$2');
  function wrongNeg(neg, kind, pos) {
    const w = [];
    w.push(elide(neg.replace(/\bne |n’/, '')));                                         // ne fehlt
    const art = (pos.match(/ (une|un|des|de la|du) /) || [])[1];
    if (art && / (pas|plus|jamais) (de |d’)/.test(neg)) w.push(neg.replace(/ (pas|plus|jamais) (de |d’)/, ` $1 ${art} `));   // Artikel bleibt fälschlich
    const others = Object.keys(NEGW).filter((k) => k !== kind && k !== 'personne' && k !== 'rien');
    if (kind !== 'rien' && kind !== 'personne') w.push(neg.replace(' ' + kind, ' ' + R.pick(others)));
    if (/ (ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) /.test(neg) && /pas /.test(neg)) w.push(neg.replace(/ pas (\S+)/, ' $1 pas'));
    w.push(elide(neg.replace(/^(\S+) (ne |n’)/, '$1 ').replace(/ (pas|plus|jamais|rien|personne)/, '')));
    return [...new Set(w)].filter((x) => x !== neg && x !== pos);
  }
  const topic5 = {
    id: 5, emoji: '🚫', color: '#dc2626', title: 'La négation – Verneinung',
    goal: 'Ich kann Sätze verneinen (ne … pas, ne … plus, ne … jamais, ne … rien, ne … personne).',
    book: '',
    learn: [
      { title: 'Die Verneinung umklammert das Verb', html: `<div class="law-box"><b>ne</b> + Verb + <b>pas</b><br>${fr('Je ne regarde pas la télé.')}</div><p>Vor Vokal oder stummem h wird <b>ne → n’</b>: ${fr('Tu n’aimes pas le chocolat.')}</p>
        <table class="nice-table">${Object.entries(NEGW).map(([k, v]) => `<tr><td><b>${v.split(' (')[0]}</b></td><td>${v.split('(')[1].replace(')', '')}</td><td>${fr(NEG.find((n) => n[1] === k)[2])}</td></tr>`).join('')}</table>` },
      { title: 'Aus un/une/des wird de', html: `<p>Nach der Verneinung wird der unbestimmte Artikel (un, une, des) und der Teilungsartikel (du, de la) zu <b>de</b> (vor Vokal <b>d’</b>):</p>
        <div class="law-box">${fr('Il y a un pont.')} → ${fr('Il n’y a pas de pont.')}</div><div class="law-box">${fr('Il y a des arbres.')} → ${fr('Il n’y a pas d’arbres.')}</div>
        <p class="tip">💡 Bestimmte Artikel (le, la, les) bleiben: ${fr('Je n’aime pas le chocolat.')}</p>` },
      { title: 'Im passé composé', html: `<p>Die Verneinung umklammert das <b>Hilfsverb</b>:</p><div class="law-box">${fr('Je n’ai pas regardé la télé.')}<br>${fr('Elle n’est pas allée au cinéma.')}</div>
        <p>⚠️ Ausnahme: <b>personne</b> steht <b>nach</b> dem Partizip: ${fr('Je n’ai vu personne.')} – aber ${fr('Il n’a rien fait.')}</p>` },
    ],
    gens: [
      () => { const [pos, k, neg] = R.pick(NEG); return { type: 'text', prompt: `Verneine mit <b>${NEGW[k].split(' (')[0]}</b>.`, visual: frBox(pos), answers: [apo(neg)], explain: fr(neg) }; },
      () => { const [pos, k, neg] = R.pick(NEG); return mcFrom(`Welche Verneinung mit <b>${NEGW[k].split(' (')[0]}</b> ist richtig?`, neg, wrongNeg(neg, k, pos), fr(neg) + (/ de | d’/.test(neg) ? '<br>Nach der Verneinung: un/une/des → <b>de</b>.' : ''), { visual: frBox(pos), optionStyle: 'wide' }); },
      () => { const [, , neg] = R.pick(NEG.filter((n) => n[2].split(' ').length <= 6)); return { type: 'order', prompt: 'Bilde den verneinten Satz.', items: words(neg), explain: fr(neg) }; },
      () => { const k = R.pick(Object.keys(NEGW)); return mcFrom(`Was bedeutet <b>${NEGW[k].split(' (')[0]}</b>?`, NEGW[k].split('(')[1].replace(')', ''), Object.keys(NEGW).filter((x) => x !== k).map((x) => NEGW[x].split('(')[1].replace(')', '')), `${NEGW[k]}`); },
      () => { const v = R.pick(G.VERBS.filter((x) => !['être', 'avoir', 'pouvoir', 'vouloir'].includes(x[0]))); const p = R.pick(G.PERS.filter((x) => ['je', 'tu', 'il', 'elle', 'nous', 'ils'].includes(x[0]))); const pos = G.pc(p, v[0]); const negs = pos.map((f) => { const m = f.match(/^(\S+?)('|\s)(\S+) (.*)$/); const sub = m[2] === "'" ? 'je' : m[1]; return `${sub} ${G.startsVowel(m[3]) ? "n'" : 'ne '}${m[3]} pas ${m[4]}`; });
        return { type: 'text', prompt: `Verneine im passé composé: <b>${pos[0]}</b> (${v[1]})`, answers: negs, explain: `Die Verneinung umklammert das Hilfsverb: ${fr(negs[0])}` }; },
      fromPool([
        ['Nach „ne … pas“ wird „un“ zu „de“.', true, 'Il y a un pont. → Il n’y a pas de pont.'],
        ['Im passé composé steht „pas“ hinter dem Partizip.', false, 'pas steht hinter dem Hilfsverb: Je n’ai pas mangé.'],
        ['„ne … jamais“ bedeutet „nie“.', true, 'Il ne joue jamais. = Er spielt nie.'],
        ['Vor einem Vokal wird „ne“ zu „n’“.', true, 'Tu n’aimes pas …'],
        ['„Je n’ai vu personne.“ ist richtig.', true, 'personne steht nach dem Partizip.'],
      ]),
    ],
  };

  // ---------- 6 · passé composé ----------
  const PERS_ALL = G.PERS;
  const PERS_PRON = G.PERS.filter((p) => ['je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles'].includes(p[0]));
  const topic6 = {
    id: 6, emoji: '⏮️', color: '#ea580c', title: 'Le passé composé',
    goal: 'Ich kann das passé composé bilden (avoir/être + Partizip, Angleichung bei être).',
    book: '',
    learn: [
      { title: 'Bildung: avoir/être + Partizip', html: `<div class="law-box"><b>Hilfsverb im Präsens + participe passé</b><br>${fr('J’ai regardé.')} · ${fr('Elle est allée.')}</div>
        <table class="nice-table"><tr><th>avoir</th><th>être</th></tr>${G.AVOIR.map((a, i) => `<tr><td>${['j’', 'tu ', 'il/elle/on ', 'nous ', 'vous ', 'ils/elles '][i]}${a}</td><td>${['je ', 'tu ', 'il/elle/on ', 'nous ', 'vous ', 'ils/elles '][i]}${G.ETRE[i]}</td></tr>`).join('')}</table>` },
      { title: 'Partizipien', html: `<p><b>-er → -é</b> (regardé), <b>-ir → -i</b> (fini), <b>-re → -u</b> (attendu). Unregelmäßig:</p>
        <div class="vocab-grid">${G.VERBS.filter((v) => !/^(regard|parl|jou|mang|cherch|écout|trouv|aim|habit|dans|nag|visit|travaill|chant|achet|commenc|fin|chois|dorm|attend|vend|entend|répond|all|arriv|rest|tomb|entr|rentr|mont|descend)/.test(v[0])).map((v) => `<div class="vocab"><b>${v[0]}</b>→ ${fr(v[3])}</div>`).join('')}</div>` },
      { title: 'Verben mit être', html: `<p>Mit <b>être</b> bilden vor allem Verben der <b>Bewegung</b> (und rester, tomber, naître, mourir) das passé composé:</p><p><b>${G.ETRE_VERBS.join(', ')}</b></p>
        <div class="law-box">Bei <b>être</b> passt sich das Partizip an: ${fr('Il est allé.')} · ${fr('Elle est allée.')} · ${fr('Ils sont allés.')} · ${fr('Elles sont allées.')}</div>` },
    ],
    gens: [
      () => { const v = R.pick(G.VERBS); const p = R.pick(PERS_PRON); const ans = G.pc(p, v[0]); return { type: 'text', prompt: `Setze ins <b>passé composé</b>: <b>${p[0]}</b> (${v[0]})`, answers: ans, explain: `${v[2] === 'e' ? 'Mit être (Angleichung!)' : 'Mit avoir'}: ${fr(ans[ans.length > 1 && p[2] === 'f' ? 1 : 0])}` }; },
      () => { const v = R.pick(G.VERBS.filter((x) => x[2] === 'e')); const p = R.pick(PERS_ALL.filter((x) => /^(Paul|Léa|Tom|Léa et|ils|elles|il|elle)/.test(x[0]))); const ans = G.pc(p, v[0]); return { type: 'text', prompt: `Achtung, être! Setze ins <b>passé composé</b>: <b>${p[0]}</b> (${v[0]})`, answers: ans, explain: `Bei être passt sich das Partizip an: ${fr(ans[0])}` }; },
      () => { const v = R.pick(G.VERBS); return mcFrom(`Mit welchem Hilfsverb bildet <b>${v[0]}</b> das passé composé?`, v[2] === 'e' ? 'être' : 'avoir', [v[2] === 'e' ? 'avoir' : 'être'], `${v[0]} → ${v[2] === 'e' ? 'être (Verb der Bewegung/Veränderung)' : 'avoir'}: ${fr(G.pc(G.PERS[2], v[0])[0])}`, { optionStyle: 'tf' }); },
      () => { const v = R.pick(G.VERBS.filter((x) => !/er$/.test(x[0]) || ['aller'].includes(x[0]))); return { type: 'text', prompt: `Wie heißt das <b>participe passé</b> von <b>${v[0]}</b>?`, answers: [v[3]], explain: `${v[0]} → ${fr(v[3])}` }; },
      () => { const v = R.pick(G.VERBS.filter((x) => x[2] === 'e')); const p = R.pick(PERS_ALL.filter((x) => ['elle', 'ils', 'elles', 'Léa', 'Léa et Emma', 'Tom et Hugo'].includes(x[0]))); const right = G.pc(p, v[0])[0]; const base = right.replace(/(\S+)$/, ''); const part = v[3]; const variants = [part, part + 'e', part + 's', part + 'es'].map((x) => base + x); return mcFrom(`Welche Form ist richtig?`, right, variants, `Angleichung an <b>${p[0]}</b>: ${fr(right)}`); },
    ],
  };

  // ---------- 7 · imparfait ----------
  const topic7 = {
    id: 7, emoji: '🕰️', color: '#0891b2', title: 'L’imparfait',
    goal: 'Ich kann das imparfait bilden.',
    book: '',
    learn: [
      { title: 'Bildung', html: `<ol class="steps"><li><b>nous</b>-Form im Präsens nehmen: ${fr('nous regardons')}</li><li><b>-ons</b> abschneiden: regard-</li><li>Endungen anhängen:</li></ol>
        <table class="nice-table">${G.IMP_END.map((e, i) => `<tr><td>${['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'][i]}</td><td><b>-${e}</b></td><td>${fr(G.imp(G.PERS[[0, 1, 2, 5, 6, 7][i]], 'regarder'))}</td></tr>`).join('')}</table>` },
      { title: 'Besonderheiten', html: `<ul class="steps"><li><b>être</b> ist die einzige Ausnahme: Stamm <b>ét-</b> → ${fr('j’étais')}, ${fr('nous étions')}</li>
        <li>Andere Stämme kommen von der nous-Form: ${fr('nous faisons → je faisais')} · ${fr('nous prenons → je prenais')} · ${fr('nous buvons → je buvais')}</li>
        <li><b>-ger/-cer</b>: ${fr('je mangeais')}, aber ${fr('nous mangions')} · ${fr('je commençais')}, aber ${fr('nous commencions')}</li>
        <li>Vor Vokal: <b>j’</b> → ${fr('j’avais')}, ${fr('j’allais')}</li></ul>` },
      { title: 'Konjugations-Trainer 🎲', html: '<div class="conj-demo"></div>', widget: 'conj' },
    ],
    gens: [
      () => { const v = R.pick(G.VERBS); const p = R.pick(PERS_PRON); const a = G.imp(p, v[0]); return { type: 'text', prompt: `Setze ins <b>imparfait</b>: <b>${p[0]}</b> (${v[0]})`, answers: [a], explain: `Stamm ${v[4]}- + Endung: ${fr(a)}` }; },
      () => { const v = R.pick(G.VERBS); const p = R.pick(PERS_PRON); const a = G.imp(p, v[0]); return { type: 'text', prompt: `Setze ins <b>imparfait</b>: <b>${p[0]}</b> (${v[0]})`, answers: [a], explain: `Stamm ${v[4]}- + Endung: ${fr(a)}` }; },
      () => { const v = R.pick(G.VERBS.filter((x) => x[4] !== x[0].replace(/(er|ir|re)$/, ''))); const inf = v[0].replace(/(er|ir|re|oir)$/, ''); const near = [inf, v[4].replace(/s$/, '')].filter((x) => x.length > 1 && x !== v[4]); const fill = pickN(G.VERBS.filter((x) => x[4] !== v[4]).map((x) => x[4]), 3); return mcFrom(`Welcher Stamm ist der imparfait-Stamm von <b>${v[0]}</b>?`, v[4] + '-', [...new Set(near.concat(fill))].slice(0, 3).map((x) => x + '-'), `${v[0] === 'être' ? 'Ausnahme: ét-' : `nous-Form ohne -ons → ${v[4]}-`}`); },
      () => { const v = R.pick(G.VERBS); const p = R.pick(PERS_PRON); const right = G.imp(p, v[0]); const pcf = G.pc(p, v[0])[0]; const wrongEnd = right.replace(/(ais|ait|ions|iez|aient)$/, (e) => ({ ais: 'ait', ait: 'ais', ions: 'iez', iez: 'ions', aient: 'ait' })[e]); return mcFrom(`Welche Form ist <b>imparfait</b>? (${p[0]}, ${v[0]})`, right, [pcf, wrongEnd], `imparfait: ${fr(right)} – passé composé wäre: ${fr(pcf)}`); },
      () => { const v = R.pick(G.VERBS.filter((x) => ['être', 'faire', 'prendre', 'boire', 'voir', 'manger', 'commencer', 'avoir', 'écrire', 'lire'].includes(x[0]))); const p = R.pick(PERS_PRON); const a = G.imp(p, v[0]); return { type: 'text', prompt: `Vorsicht, besonderer Stamm! <b>imparfait</b>: <b>${p[0]}</b> (${v[0]})`, answers: [a], explain: fr(a) }; },
    ],
  };

  // ---------- 8 · passé composé oder imparfait ----------
  // [Satz mit ___, imparfait-Form, passé-composé-Form, richtig: 'i'|'p', Begründung]
  const USE = [
    ['Quand nous étions petits, nous ___ souvent au foot.', 'jouions', 'avons joué', 'i', 'Gewohnheit („souvent“) → imparfait.'],
    ['Soudain, le téléphone ___.', 'sonnait', 'a sonné', 'p', 'Plötzliches Ereignis („soudain“) → passé composé.'],
    ['Il ___ beau et les oiseaux chantaient.', 'faisait', 'a fait', 'i', 'Beschreibung (Wetter) → imparfait.'],
    ['Un jour, Paul ___ un chat dans le jardin.', 'trouvait', 'a trouvé', 'p', 'Einmalige Handlung („un jour“) → passé composé.'],
    ['Nous ___ la télé quand Maman est rentrée.', 'regardions', 'avons regardé', 'i', 'Laufende Handlung, in die etwas Neues eintritt → imparfait.'],
    ['Je lisais un livre quand tout à coup on ___ à la porte.', 'frappait', 'a frappé', 'p', 'Neue, plötzliche Handlung („tout à coup“) → passé composé.'],
    ['D’habitude, elle ___ à l’école à vélo.', 'allait', 'est allée', 'i', 'Gewohnheit („d’habitude“) → imparfait.'],
    ['Hier soir, nous ___ une pizza.', 'mangions', 'avons mangé', 'p', 'Einmalige, abgeschlossene Handlung („hier soir“) → passé composé.'],
    ['Autrefois, il y ___ un moulin ici.', 'avait', 'a eu', 'i', 'Beschreibung eines früheren Zustands („autrefois“) → imparfait.'],
    ['Le samedi, mes parents ___ toujours les courses.', 'faisaient', 'ont fait', 'i', 'Gewohnheit („le samedi“, „toujours“) → imparfait.'],
    ['La maison ___ grande et elle avait un jardin.', 'était', 'a été', 'i', 'Beschreibung → imparfait.'],
    ['Tout à coup, le chien ___.', 'partait', 'est parti', 'p', 'Plötzliches Ereignis → passé composé.'],
    ['Il était huit heures. Les enfants ___ encore.', 'dormaient', 'ont dormi', 'i', 'Situation/Hintergrund → imparfait.'],
    ['Ce matin, Léa ___ en retard.', 'arrivait', 'est arrivée', 'p', 'Einmaliges Ereignis („ce matin“) → passé composé.'],
    ['Pendant que je faisais mes devoirs, mon frère ___ à la console.', 'jouait', 'a joué', 'i', 'Zwei gleichzeitig laufende Handlungen („pendant que“) → imparfait.'],
    ['Le ciel ___ bleu et il faisait chaud.', 'était', 'a été', 'i', 'Beschreibung → imparfait.'],
    ['L’année dernière, nous ___ à Paris une fois.', 'allions', 'sommes allés', 'p', 'Einmalige Handlung („une fois“) → passé composé.'],
  ];
  const SIG_I = ['souvent', 'toujours', 'd’habitude', 'chaque jour', 'autrefois', 'pendant que'];
  const SIG_P = ['soudain', 'tout à coup', 'un jour', 'hier soir', 'une fois', 'ce matin'];
  const RULES = [
    ['Mit welcher Zeitform beschreibst du, wie etwas <b>war</b> (Wetter, Aussehen, Gefühle)?', 'imparfait', ['passé composé'], 'Beschreibungen und Zustände → imparfait.'],
    ['Welche Zeitform für eine <b>einmalige, abgeschlossene</b> Handlung?', 'passé composé', ['imparfait'], 'Hier soir, j’ai mangé une pizza.'],
    ['Welche Zeitform für <b>Gewohnheiten</b> in der Vergangenheit?', 'imparfait', ['passé composé'], 'Le samedi, je jouais au foot.'],
    ['Etwas passiert <b>plötzlich</b> und unterbricht eine Handlung. Welche Zeitform hat die plötzliche Handlung?', 'passé composé', ['imparfait'], 'Je lisais quand le téléphone a sonné.'],
    ['Welche Zeitform hat die <b>Hintergrund-Handlung</b>, die gerade lief?', 'imparfait', ['passé composé'], 'Je lisais (imparfait) quand le téléphone a sonné (passé composé).'],
  ];
  const topic8 = {
    id: 8, emoji: '⚖️', color: '#16a34a', title: 'Passé composé ou imparfait ?',
    goal: 'Ich kann entscheiden, wann ich das passé composé und wann das imparfait verwende.',
    book: '',
    learn: [
      { title: 'Die Faustregel', html: `<div class="two-col"><div class="info-box"><b>imparfait 🕰️</b><p>Wie war es? Was war üblich? Was lief gerade?</p>Beschreibung, Zustand, Gewohnheit, Hintergrund</div>
        <div class="info-box hot"><b>passé composé ⚡</b><p>Was ist passiert?</p>einmalige Handlung, neues Ereignis, Abfolge von Handlungen</div></div>
        <div class="law-box">${fr('Je lisais un livre quand le téléphone a sonné.')}<small>lief gerade (imparfait) – passiert plötzlich (passé composé)</small></div>` },
      { title: 'Signalwörter', html: `<div class="two-col"><div class="info-box"><b>meist imparfait</b><p>${SIG_I.join(' · ')}</p></div><div class="info-box hot"><b>meist passé composé</b><p>${SIG_P.join(' · ')}</p></div></div>
        <p class="tip">💡 Signalwörter helfen – aber entscheidend ist immer die Frage: Beschreibung/Hintergrund oder neues Ereignis?</p>` },
      { title: 'Eine kleine Geschichte', html: `<div class="story">${fr('Il était huit heures.')} ${fr('Il faisait beau et les oiseaux chantaient.')} ${fr('Léa lisait dans le jardin.')} ${fr('Tout à coup, un chat est arrivé.')} ${fr('Il a sauté sur la table et il a mangé le gâteau !')}</div>
        <p><span class="hl-i">imparfait</span>: Rahmen und Hintergrund · <span class="hl-p">passé composé</span>: was passiert</p>` },
    ],
    gens: [
      () => { const [s, i, p, r, why] = R.pick(USE); const right = r === 'i' ? i : p; return mcFrom('Welche Form passt?', right, [r === 'i' ? p : i], `${why}<br>${fr(s.replace('___', right))}`, { visual: scenario(esc(s).replace('___', '<span class="gap">___</span>')), optionStyle: 'tf' }); },
      () => { const [s, i, p, r, why] = R.pick(USE); const right = r === 'i' ? i : p; return mcFrom('Welche Form passt?', right, [r === 'i' ? p : i], `${why}<br>${fr(s.replace('___', right))}`, { visual: scenario(esc(s).replace('___', '<span class="gap">___</span>')), optionStyle: 'tf' }); },
      fromPool(RULES),
      () => { const want = R.chance(0.5); const opts = R.shuffle(pickN(SIG_I, 3).concat(pickN(SIG_P, 3))); return { type: 'multi', prompt: `Welche Signalwörter stehen meist mit dem <b>${want ? 'imparfait' : 'passé composé'}</b>?`, options: opts, correct: opts.map((o, i) => ((want ? SIG_I : SIG_P).includes(o) ? i : -1)).filter((i) => i >= 0), explain: `imparfait: ${SIG_I.join(', ')} · passé composé: ${SIG_P.join(', ')}` }; },
      () => { const [s, i, p, r] = R.pick(USE); const right = r === 'i' ? i : p; return { type: 'text', prompt: `Setze die richtige Form ein (${r === 'i' ? 'Hinweis: Beschreibung/Gewohnheit?' : 'Hinweis: neues Ereignis?'}). Schreibe nur die Verbform.`, visual: scenario(esc(s).replace('___', '<span class="gap">___</span>')), answers: [apo(right)], explain: fr(s.replace('___', right)) }; },
    ],
  };

  const TOPICS = [topic1, topic2, topic3, topic4, topic5, topic6, topic7, topic8];

  // ---------- Lern-Widgets ----------
  const S = () => root.Sound, FX = () => root.FX;
  const WIDGETS = {
    sceneDemo(el) {
      const box = el.querySelector('.scene-demo');
      const show = () => {
        const sc = G.randomScene();
        box.innerHTML = `${G.sceneSVG(sc)}<p class="hs-hint">👆 Tippe auf einen Bereich des Bildes.</p><div class="explore-info"></div><div class="row-btns" data-silent><button class="btn small ghost" data-n>🎲 Neues Bild</button></div>`;
        box.querySelector('.scene').addEventListener('click', (e) => {
          const g = e.target.closest('[data-part]'); if (!g) return;
          const k = g.dataset.part; const s = `${posName(k)}, il y a ${sc[k][0]}.`;
          box.querySelector('.explore-info').innerHTML = `${fr(s)}<br><small>${POS[k].de}: ${sc[k][2]}</small>`;
          S().play('select'); FX().pop(box.querySelector('.explore-info'));
        });
        box.querySelector('[data-n]').addEventListener('click', () => { S().play('swoosh'); show(); });
      };
      show();
    },
    sceneDesc(el) {
      const box = el.querySelector('.scene-desc');
      const show = () => {
        const sc = G.randomScene();
        const d = ['Ce tableau montre un beau paysage.'].concat(G.describe(sc), ['Les couleurs sont belles : il y a beaucoup de bleu et de vert.', 'Quand on regarde ce tableau, on est heureux.']);
        box.innerHTML = `${G.sceneSVG(sc)}<div class="story">${d.map(fr).join(' ')}</div><div class="row-btns" data-silent><button class="btn small" data-all>🔊 Alles vorlesen</button><button class="btn small ghost" data-n>🎲 Neues Bild</button></div>`;
        box.querySelector('[data-all]').addEventListener('click', () => S().speak(d.join(' '), null, 'fr-FR'));
        box.querySelector('[data-n]').addEventListener('click', () => { S().play('swoosh'); show(); });
      };
      show();
    },
    conj(el) {
      const box = el.querySelector('.conj-demo');
      const show = () => {
        const v = R.pick(G.VERBS);
        box.innerHTML = `<p><b>${v[0]}</b> (${v[1]})</p><table class="nice-table conj"><tr><th>imparfait</th><th>passé composé</th></tr>${PERS_PRON.filter((p) => p[0] !== 'on' && p[0] !== 'elle' && p[0] !== 'elles').map((p) => `<tr><td>${fr(G.imp(p, v[0]))}</td><td>${fr(G.pc(p, v[0]).join(' / '))}</td></tr>`).join('')}</table><div class="row-btns" data-silent><button class="btn small ghost" data-n>🎲 Neues Verb</button></div>`;
        box.querySelector('[data-n]').addEventListener('click', () => { S().play('swoosh'); show(); FX().pop(box); });
      };
      show();
    },
  };

  // ---------- Vokabel-Glossar & Fragen-Knöpfe ----------
  const GLOSSAR = [
    ['le tableau', 'das Gemälde, das Bild'], ['l’artiste', 'der Künstler / die Künstlerin'], ['le paysage', 'die Landschaft'], ['dater de', 'stammen aus (Jahr)'],
    ['montrer', 'zeigen'], ['s’appeler', 'heißen'], ['au premier plan', 'im Vordergrund'], ['à l’arrière-plan', 'im Hintergrund'], ['au centre', 'in der Mitte'],
    ['à gauche', 'links'], ['à droite', 'rechts'], ['il y a', 'es gibt'], ['on voit', 'man sieht'], ['la couleur', 'die Farbe'], ['la lumière', 'das Licht'],
    ['l’ambiance', 'die Stimmung'], ['tranquille', 'ruhig'], ['heureux / heureuse', 'glücklich'], ['parce que', 'weil'], ['le ciel', 'der Himmel'], ['le nuage', 'die Wolke'],
    ['la rivière', 'der Fluss'], ['le fleuve', 'der (große) Fluss, Strom'], ['le jardin', 'der Garten'], ['le monument', 'das Denkmal, Bauwerk'],
    ...THINGS.map((t) => [t[0], t[2]]), ...COLORS.map((c) => [c[0], c[2]]),
    ['ne … pas', 'nicht'], ['ne … plus', 'nicht mehr'], ['ne … jamais', 'nie'], ['ne … rien', 'nichts'], ['ne … personne', 'niemand'],
    ['soudain / tout à coup', 'plötzlich (→ passé composé)'], ['d’habitude', 'normalerweise (→ imparfait)'], ['autrefois', 'früher (→ imparfait)'],
  ].filter((x, i, a) => a.findIndex((y) => y[0] === x[0]) === i);
  function glossaryPage(main) { root.Glossary.page(main, GLOSSAR.map(([f, d]) => [f, `${d}<br><button class="say" data-say="${esc(f.replace('…', ''))}" aria-label="Vorlesen">🔊</button>`]), 'Vokabeln zur Bildbeschreibung und Grammatik-Wörter (Französisch → Deutsch).'); }
  const FAQ = {
    1: [['Wie stelle ich ein Bild vor?', 'Ce tableau s’appelle … Il est de l’artiste … Il date de … Il montre …'], ['Was ist der Unterschied zwischen „il y a“ und „on voit“?', 'il y a = es gibt, on voit = man sieht. Beide passen – wechsle ab!']],
    2: [['Wie heißen die Positionen?', 'au premier plan (Vordergrund), à l’arrière-plan (Hintergrund), au centre (Mitte), à gauche (links), à droite (rechts).'], ['Warum „au centre“ und nicht „à le centre“?', 'à + le wird immer zu au.']],
    3: [['Wo steht das Farbadjektiv?', 'Nach dem Nomen: un ciel bleu, une maison blanche.'], ['Wann „parce qu’“?', 'Vor einem Vokal: parce qu’il fait beau.']],
    4: [['Wie baue ich eine Bildbeschreibung auf?', 'Vorstellen (Titel, Künstler, Jahr) – was man sieht (Positionen) – Farben/Licht – Stimmung und Meinung.']],
    5: [['Wo steht die Verneinung?', 'ne vor dem Verb, pas (plus, jamais, rien, personne) danach. Im passé composé um das Hilfsverb: Je n’ai pas mangé.'], ['Warum „pas de“?', 'Nach der Verneinung werden un, une, des (und du, de la) zu de: Il n’y a pas de pont.']],
    6: [['Wann nehme ich être?', 'Bei Verben der Bewegung und Veränderung: aller, venir, partir, arriver, rester, tomber, entrer, sortir, monter, descendre …'], ['Wann wird das Partizip angeglichen?', 'Bei être: Elle est allée, Ils sont allés, Elles sont allées.']],
    7: [['Wie bilde ich das imparfait?', 'nous-Form im Präsens ohne -ons + Endungen -ais, -ais, -ait, -ions, -iez, -aient. Ausnahme: être → ét-.']],
    8: [['Wann imparfait, wann passé composé?', 'imparfait: Beschreibung, Zustand, Gewohnheit, Hintergrund. passé composé: einmalige oder plötzliche Handlung, was passiert.'], ['Welche Signalwörter gibt es?', 'imparfait: souvent, toujours, d’habitude, autrefois. passé composé: soudain, tout à coup, un jour, hier soir.']],
  };

  root.FrTopics = { list: TOPICS, widgets: WIDGETS, FAQ, glossaryPage, _check: { USE, NEG } };
})(window);
