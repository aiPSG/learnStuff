/*
 * ChemQuest – „Checkliste zur 1. Klassenarbeit Chemie 8“:
 * Sicherheit, Gefahrensymbole, Teilchenmodell, Aggregatzustände, Schmelz-Siedekurven, Stoffeigenschaften.
 */
(function (root) {
  'use strict';

  const R = root.Rand, D = root.ChemDraw, esc = root.Visuals.esc;
  const { TRANS, STATE_NAME } = D;

  // ---------- Helfer ----------
  function mcFrom(prompt, correct, wrongs, explain, extra) {
    const uniq = [...new Set(wrongs.filter((w) => w !== correct))].slice(0, 3);
    const opts = R.shuffle([correct].concat(uniq));
    return Object.assign({ type: 'mc', prompt, options: opts, correct: opts.indexOf(correct), explain }, extra || {});
  }
  function tf(statement, truth, explain) {
    return { type: 'mc', prompt: 'Richtig oder falsch?', visual: `<div class="scenario statement">„${statement}“</div>`, options: ['✔ Richtig', '✘ Falsch'], correct: truth ? 0 : 1, explain: (truth ? '<b>Richtig.</b> ' : '<b>Falsch.</b> ') + explain, optionStyle: 'tf' };
  }
  const pickN = (arr, n) => R.shuffle(arr).slice(0, n);
  const fromPool = (pool) => () => { const x = R.pick(pool); return x.length === 3 ? tf(x[0], x[1], x[2]) : mcFrom(x[0], x[1], x[2], x[3], x[4]); };
  const scenario = (t) => `<div class="scenario">${t}</div>`;
  const deg = (v) => String(v).replace('-', '−') + ' °C';

  // ---------- 1 · Sicherheit ----------
  const RULES = [
    'Im Chemieraum wird nicht gegessen und nicht getrunken.',
    'Bei Versuchen trägt man eine Schutzbrille.',
    'Lange Haare werden zusammengebunden.',
    'Versuche führt man nur nach Anweisung der Lehrkraft durch.',
    'Chemikalien werden niemals probiert.',
    'Gerüche prüft man, indem man sie vorsichtig zufächelt.',
    'Beim Erhitzen zeigt die Öffnung des Reagenzglases nie auf Personen.',
    'Unfälle und Verletzungen meldet man sofort der Lehrkraft.',
    'Chemikalienreste entsorgt man nach Anweisung – nicht einfach in den Ausguss.',
    'Der Arbeitsplatz bleibt sauber und aufgeräumt; Taschen gehören nicht auf den Tisch.',
    'Einen brennenden Gasbrenner lässt man nie unbeaufsichtigt.',
    'Nach dem Experimentieren wäscht man sich die Hände.',
    'Chemikalien werden nie in Getränkeflaschen oder andere Lebensmittelgefäße gefüllt.',
    'Man muss wissen, wo Not-Aus-Schalter, Feuerlöscher, Löschdecke und Augendusche sind.',
  ];
  const FAKE = [
    'Chemikalien darf man anfassen, wenn sie ungefährlich aussehen.',
    'Zum Riechen hält man die Nase direkt über das Gefäß.',
    'Die Schutzbrille braucht man nur, wenn etwas erhitzt wird.',
    'Kleine Verletzungen muss man nicht melden.',
    'Wenn die Lehrkraft kurz draußen ist, darf man eigene Versuche ausprobieren.',
    'Chemikalienreste gießt man immer sofort in den Ausguss.',
    'Ein Schluck aus der eigenen Wasserflasche am Labortisch ist erlaubt.',
  ];
  const WRONG_DOING = [
    ['Lena beugt sich über das Becherglas und atmet tief ein, um den Geruch zu prüfen.', 'Gerüche fächelt man vorsichtig zu – nie direkt einatmen.'],
    ['Tim isst in der Pause am Labortisch sein Pausenbrot.', 'Im Chemieraum wird nicht gegessen und getrunken – Chemikalien könnten an die Hände oder ins Essen gelangen.'],
    ['Mia erhitzt ein Reagenzglas und hält die Öffnung in Richtung ihres Nachbarn.', 'Die Öffnung zeigt nie auf Personen – heiße Flüssigkeit kann herausspritzen.'],
    ['Jonas hat sich an einer Glasscherbe leicht geschnitten und sagt niemandem etwas.', 'Jede Verletzung sofort der Lehrkraft melden.'],
    ['Aylin hat ihre Schutzbrille auf die Stirn geschoben, weil sie drückt.', 'Die Schutzbrille gehört vor die Augen, solange experimentiert wird.'],
    ['Ben gießt die Reste aus seinem Reagenzglas einfach ins Waschbecken.', 'Reste entsorgt man nach Anweisung der Lehrkraft in die richtigen Behälter.'],
    ['Lisa hat lange offene Haare und beugt sich über den brennenden Gasbrenner.', 'Lange Haare zusammenbinden – sie können Feuer fangen.'],
    ['Paul probiert vorsichtig, ob das weiße Pulver salzig schmeckt.', 'Chemikalien werden niemals probiert – auch nicht „nur ein bisschen“.'],
  ];
  const EQUIP = [
    ['Chemikalien sind dir ins Auge gespritzt. Was benutzt du?', 'die Augendusche', ['die Löschdecke', 'den Feuerlöscher', 'den Not-Aus-Schalter']],
    ['Die Kleidung einer Mitschülerin hat Feuer gefangen. Was hilft?', 'die Löschdecke oder die Notdusche', ['die Augendusche', 'ein Becherglas Wasser aus dem Abzug', 'den Gasbrenner zudrehen']],
    ['Womit unterbrichst du im Notfall Strom und Gas im Raum?', 'mit dem Not-Aus-Schalter', ['mit dem Lichtschalter', 'mit der Augendusche', 'mit dem Feuerlöscher']],
    ['Was holst du bei einer kleinen Schnittwunde?', 'den Erste-Hilfe-Kasten – und Bescheid sagen', ['die Augendusche', 'den Feuerlöscher', 'nichts, das heilt von allein']],
  ];
  const SIGNS = [
    ['Welche Farbe haben Gebotszeichen (z. B. „Augenschutz benutzen“)?', 'blau', ['rot', 'grün', 'gelb'], 'Gebotszeichen sind blau und rund: Das musst du tun.'],
    ['Welche Farbe haben Verbotszeichen (z. B. „Essen und Trinken verboten“)?', 'rot', ['blau', 'grün', 'gelb'], 'Verbotszeichen haben einen roten Rand und einen roten Balken.'],
    ['Welche Farbe haben Rettungszeichen (z. B. „Augenspüleinrichtung“, „Notausgang“)?', 'grün', ['rot', 'blau', 'gelb'], 'Rettungszeichen sind grün: Hier findest du Hilfe.'],
    ['Welche Farbe haben Warnzeichen?', 'gelb (Dreieck)', ['blau', 'grün', 'rot'], 'Warnzeichen sind gelbe Dreiecke mit schwarzem Rand.'],
  ];
  const topic1 = {
    id: 1, emoji: '🥽', color: '#0ea5e9', title: 'Sicherheit im Chemieraum',
    goal: 'Ich kann die Regelungen zur Sicherheit im Chemieunterricht benennen.',
    book: 'AB Sicherheitsbestimmungen im Chemieunterricht',
    learn: [
      { title: 'Die wichtigsten Regeln', html: `<ul class="steps">${RULES.slice(0, 8).map((r) => `<li>${r}</li>`).join('')}</ul>` },
      { title: 'Noch mehr Regeln', html: `<ul class="steps">${RULES.slice(8).map((r) => `<li>${r}</li>`).join('')}</ul>
        <p class="tip">💡 Vergleiche mit dem Arbeitsblatt „Sicherheitsbestimmungen“ aus deinem Unterricht – dort stehen die Regeln eurer Schule.</p>` },
      { title: 'Sicherheitseinrichtungen', html: `<table class="nice-table"><tr><td>👁️ Augendusche</td><td>Chemikalien im Auge ausspülen</td></tr><tr><td>🧯 Feuerlöscher</td><td>Brände löschen</td></tr>
        <tr><td>🟥 Löschdecke / Notdusche</td><td>brennende Kleidung löschen</td></tr><tr><td>🔴 Not-Aus-Schalter</td><td>Strom und Gas sofort abschalten</td></tr><tr><td>🩹 Erste-Hilfe-Kasten</td><td>kleine Verletzungen versorgen</td></tr></table>
        <p><b>Sicherheitszeichen:</b> 🔵 Gebot (blau) · 🔴 Verbot (rot) · 🟢 Rettung (grün) · ⚠️ Warnung (gelb)</p>` },
    ],
    gens: [
      () => { const [txt, why] = R.pick(WRONG_DOING); return mcFrom('Was ist hier falsch?', why, pickN(WRONG_DOING.filter((w) => w[1] !== why).map((w) => w[1]), 3), why, { visual: scenario(txt), optionStyle: 'wide' }); },
      () => { const ok = pickN(RULES, R.int(2, 3)); const opts = R.shuffle(ok.concat(pickN(FAKE, 6 - ok.length))); return { type: 'multi', prompt: 'Welche Sätze sind <b>echte Sicherheitsregeln</b>?', options: opts, correct: opts.map((o, i) => (RULES.includes(o) ? i : -1)).filter((i) => i >= 0), optionStyle: 'wide', explain: 'Echte Regeln: ' + ok.join(' ') }; },
      () => { const r = R.chance(0.6); return tf(r ? R.pick(RULES) : R.pick(FAKE), r, r ? 'Das ist eine wichtige Sicherheitsregel.' : 'Das ist gefährlich und verboten!'); },
      () => { const [q, ok, w] = R.pick(EQUIP); return mcFrom(q, ok, w, `Richtig: ${ok}.`); },
      fromPool(SIGNS),
      () => mcFrom('Dir ist eine Chemikalie auf die Haut gekommen. Was tust du?', 'Sofort mit viel Wasser spülen und der Lehrkraft Bescheid sagen', ['Abwarten, ob es brennt', 'Mit einem Tuch verreiben', 'Nichts sagen, damit es keinen Ärger gibt'], 'Sofort spülen und Bescheid sagen – die Lehrkraft weiß, was als Nächstes zu tun ist.', { optionStyle: 'wide' }),
    ],
  };

  // ---------- 2 · Gefahrensymbole ----------
  const GHS = [
    ['GHS01', 'Explodierende Bombe', 'explosionsgefährlich', 'kann bei Schlag, Reibung, Feuer oder Hitze explodieren', 'Feuerwerkskörper, Sprengstoffe'],
    ['GHS02', 'Flamme', 'entzündbar', 'fängt leicht Feuer – von Zündquellen fernhalten', 'Brennspiritus, Benzin, Aceton'],
    ['GHS03', 'Flamme über einem Kreis', 'brandfördernd (oxidierend)', 'kann einen Brand verursachen oder verstärken', 'Sauerstoff, Kaliumpermanganat'],
    ['GHS04', 'Gasflasche', 'Gas unter Druck', 'kann beim Erhitzen explodieren; tiefkalte Gase verursachen Kälteverbrennungen', 'Gasflaschen mit Sauerstoff oder Stickstoff'],
    ['GHS05', 'Ätzwirkung', 'ätzend', 'zerstört Haut und Augen und greift Metalle an', 'Rohrreiniger, konzentrierte Salzsäure, Natronlauge'],
    ['GHS06', 'Totenkopf mit gekreuzten Knochen', 'giftig (akute Giftigkeit)', 'schon kleine Mengen können zu schweren Vergiftungen oder zum Tod führen', 'Methanol, manche Pflanzenschutzmittel'],
    ['GHS07', 'Ausrufezeichen', 'gesundheitsschädlich / reizend', 'kann Haut, Augen oder Atemwege reizen, Allergien auslösen oder gesundheitsschädlich sein', 'manche Reinigungs- und Klebstoffe'],
    ['GHS08', 'Gesundheitsgefahr', 'schwer gesundheitsschädlich', 'kann langfristig schwere Schäden verursachen, z. B. Krebs oder Schäden der Lunge', 'Benzin, Lampenöl'],
    ['GHS09', 'Umwelt', 'umweltgefährlich', 'giftig für Wasserlebewesen – nicht in den Ausguss!', 'Kupfersulfat, Benzin'],
  ];
  const sym = (g, s) => `<div class="ghs-wrap">${D.ghs(g[0], s || 110)}</div>`;
  const topic2 = {
    id: 2, emoji: '⚠️', color: '#e11d48', title: 'Gefahrensymbole',
    goal: 'Ich kann die Gefahrensymbole benennen und ihre Bedeutung erklären.',
    book: 'AB Labormemory',
    learn: [
      { title: 'Die neun Gefahrenpiktogramme', html: `<p>Gefährliche Stoffe tragen einen <b>roten Rahmen in Rautenform</b> mit einem schwarzen Symbol (weltweites GHS-System).</p>
        <div class="ghs-grid">${GHS.map((g) => `<div class="ghs-card">${D.ghs(g[0], 72)}<b>${g[2]}</b><small>${g[1]}</small></div>`).join('')}</div>
        <p class="fig-note">Vereinfacht nachgezeichnet – vergleiche mit dem Labormemory aus dem Unterricht.</p>` },
      { title: 'Was bedeuten sie?', html: `<table class="nice-table">${GHS.map((g) => `<tr><td>${D.ghs(g[0], 44)}</td><td><b>${g[2]}</b>: ${g[3]}.<br><small>z. B. ${g[4]}</small></td></tr>`).join('')}</table>` },
      { title: 'Labormemory 🃏', html: '<div class="memory"></div>', widget: 'memory' },
    ],
    gens: [
      () => { const g = R.pick(GHS); return mcFrom('Was bedeutet dieses Gefahrensymbol?', g[2], pickN(GHS.filter((x) => x !== g).map((x) => x[2]), 3), `${g[1]}: <b>${g[2]}</b> – ${g[3]}.`, { visual: sym(g) }); },
      () => { const g = R.pick(GHS); return mcFrom('Wie heißt dieses Symbol?', g[1], pickN(GHS.filter((x) => x !== g).map((x) => x[1]), 3), `Das ist „${g[1]}“ (${g[2]}).`, { visual: sym(g) }); },
      () => { const g = R.pick(GHS); const others = pickN(GHS.filter((x) => x !== g), 2); const opts = R.shuffle([g].concat(others)); return { type: 'mc', prompt: `Welches Symbol bedeutet <b>${g[2]}</b>?`, options: opts.map((x) => D.ghs(x[0], 84)), correct: opts.indexOf(g), optionStyle: 'svg', explain: `${g[1]}: ${g[3]}.` }; },
      () => { const g = R.pick(GHS); return mcFrom(`Auf einer Flasche ist dieses Symbol. Was musst du beachten?`, g[3].charAt(0).toUpperCase() + g[3].slice(1) + '.', pickN(GHS.filter((x) => x !== g).map((x) => x[3].charAt(0).toUpperCase() + x[3].slice(1) + '.'), 3), `${g[2]}: z. B. ${g[4]}.`, { visual: sym(g, 90), optionStyle: 'wide' }); },
      fromPool([
        ['Gefahrenpiktogramme haben einen roten Rahmen in Rautenform.', true, 'Rote Raute, weißer Hintergrund, schwarzes Symbol.'],
        ['Das Ausrufezeichen bedeutet „explosionsgefährlich“.', false, 'Das Ausrufezeichen steht für gesundheitsschädlich/reizend. Explosionsgefährlich ist die explodierende Bombe.'],
        ['Stoffe mit dem Umwelt-Symbol darf man in den Ausguss gießen.', false, 'Gerade diese Stoffe schaden Wasserlebewesen – sie gehören in besondere Sammelbehälter.'],
        ['Ein Stoff kann mehrere Gefahrensymbole tragen.', true, 'Benzin ist z. B. entzündbar, gesundheitsschädlich und umweltgefährlich.'],
      ]),
    ],
  };

  // ---------- 3 · Teilchenmodell ----------
  const TM = [
    'Alle Stoffe bestehen aus kleinsten Teilchen.',
    'Die Teilchen eines Stoffes sind untereinander gleich – Teilchen verschiedener Stoffe unterscheiden sich (z. B. in Größe und Masse).',
    'Zwischen den Teilchen ist leerer Raum.',
    'Die Teilchen sind ständig in Bewegung.',
    'Je höher die Temperatur, desto schneller bewegen sich die Teilchen.',
    'Zwischen den Teilchen wirken Anziehungskräfte.',
  ];
  const TM_TF = [
    ['Zwischen den Teilchen eines Stoffes ist Luft.', false, 'Zwischen den Teilchen ist <b>leerer Raum</b> – Luft besteht ja selbst aus Teilchen.'],
    ['Beim Erwärmen werden die Teilchen größer.', false, 'Die Teilchen selbst bleiben gleich groß. Sie bewegen sich schneller, dadurch werden die <b>Abstände</b> größer.'],
    ['Die Teilchen eines Feststoffs bewegen sich nicht.', false, 'Auch im Feststoff schwingen die Teilchen hin und her – nur an ihrem festen Platz.'],
    ['Je wärmer ein Stoff ist, desto schneller bewegen sich seine Teilchen.', true, 'Temperatur ist ein Maß für die Teilchenbewegung.'],
    ['Die Teilchen von Schwefel sind gelb.', false, 'Einzelne Teilchen haben keine Farbe. Die Farbe ist eine Eigenschaft des ganzen Stoffes.'],
    ['Wasserteilchen und Alkoholteilchen sind verschieden.', true, 'Teilchen verschiedener Stoffe unterscheiden sich, z. B. in Größe und Masse.'],
    ['Das Teilchenmodell ist ein Modell – es vereinfacht die Wirklichkeit.', true, 'Teilchen sind keine echten kleinen Kugeln. Das Modell hilft aber, viele Beobachtungen zu erklären.'],
  ];
  const topic3 = {
    id: 3, emoji: '⚛️', color: '#8b5cf6', title: 'Das Teilchenmodell',
    goal: 'Ich kann das Teilchenmodell erläutern.',
    book: 'S. 34–36, 41',
    learn: [
      { title: 'Die Aussagen des Teilchenmodells', html: `<ol class="steps">${TM.map((t) => `<li>${t}</li>`).join('')}</ol>` },
      { title: 'Ein Modell ist nicht die Wirklichkeit', html: `<p>Teilchen sind viel zu klein, um sie zu sehen. Wir stellen sie als <b>Kugeln</b> dar – das ist ein <b>Modell</b>. Es erklärt viele Beobachtungen, hat aber Grenzen.</p>
        <ul class="steps"><li>❌ Teilchen werden beim Erwärmen <b>nicht größer</b> – nur ihre Abstände.</li><li>❌ Teilchen haben <b>keine Farbe</b> und schmelzen nicht.</li><li>❌ Zwischen den Teilchen ist <b>keine Luft</b>, sondern nichts.</li></ul>` },
      { title: 'Temperatur = Teilchenbewegung 🌡️', html: '<div class="thermo"></div>', widget: 'thermo' },
    ],
    gens: [
      () => mcFrom('Welche Aussage gehört zum Teilchenmodell?', R.pick(TM), ['Beim Erwärmen werden die Teilchen größer.', 'Zwischen den Teilchen befindet sich Luft.', 'Die Teilchen eines Feststoffs stehen völlig still.', 'Die Teilchen haben die Farbe des Stoffes.'], 'Die anderen Sätze sind typische Fehlvorstellungen.', { optionStyle: 'wide' }),
      fromPool(TM_TF), fromPool(TM_TF),
      () => { const ok = pickN(TM, 3); const bad = pickN(['Beim Erwärmen werden die Teilchen größer.', 'Zwischen den Teilchen befindet sich Luft.', 'Die Teilchen eines Feststoffs bewegen sich nicht.', 'Jedes Teilchen hat die Farbe des Stoffes.'], 3); const opts = R.shuffle(ok.concat(bad)); return { type: 'multi', prompt: 'Welche Aussagen gehören zum <b>Teilchenmodell</b>?', options: opts, correct: opts.map((o, i) => (TM.includes(o) ? i : -1)).filter((i) => i >= 0), optionStyle: 'wide', explain: 'Richtig sind die Aussagen des Teilchenmodells; die anderen sind Fehlvorstellungen.' }; },
      () => mcFrom('Was passiert mit den Teilchen, wenn man einen Stoff erwärmt?', 'Sie bewegen sich schneller, ihre Abstände werden größer.', ['Sie werden größer.', 'Sie werden mehr.', 'Sie bleiben stehen.'], 'Die Teilchen selbst ändern sich nicht – sie bewegen sich schneller und brauchen mehr Platz.', { optionStyle: 'wide' }),
    ],
  };

  // ---------- 4 · Aggregatzustände & Übergänge ----------
  const TR_KEYS = Object.keys(TRANS);
  const EVERYDAY = [
    ['Eis schmilzt in der Sonne.', 'schmelzen'], ['Wasser gefriert im Gefrierfach zu Eis.', 'erstarren'], ['Kerzenwachs wird nach dem Auspusten wieder fest.', 'erstarren'],
    ['Eine Pfütze trocknet in der Sonne.', 'verdampfen'], ['Wasser kocht im Topf.', 'verdampfen'], ['Der Badezimmerspiegel beschlägt beim Duschen.', 'kondensieren'],
    ['An kalten Fensterscheiben bilden sich Wassertropfen.', 'kondensieren'], ['Trockeneis (festes Kohlenstoffdioxid) verschwindet als Nebel, ohne zu schmelzen.', 'sublimieren'],
    ['An einem kalten Wintermorgen bildet sich Raureif an Gräsern.', 'resublimieren'], ['Butter wird in der heißen Pfanne flüssig.', 'schmelzen'],
  ];
  const topic4 = {
    id: 4, emoji: '🧊', color: '#06b6d4', title: 'Aggregatzustände & Übergänge',
    goal: 'Ich kann die drei Aggregatzustände und ihre Übergänge benennen.',
    book: 'S. 24 / AB Aggregatzustände',
    learn: [
      { title: 'Fest – flüssig – gasförmig', html: `<div class="three-states">${['fest', 'fluessig', 'gas'].map((s) => `<div><b>${STATE_NAME[s]}</b>${D.particles(s)}</div>`).join('')}</div>
        <p>Viele Stoffe können in allen drei <b>Aggregatzuständen</b> vorkommen – Wasser z. B. als Eis, Wasser und Wasserdampf.</p>` },
      { title: 'Die sechs Übergänge', html: `${D.stateDiagram({ labels: true })}<table class="nice-table">${TR_KEYS.map((k) => `<tr><td><b>${TRANS[k][2]}</b></td><td>${STATE_NAME[TRANS[k][0]]} → ${STATE_NAME[TRANS[k][1]]}</td></tr>`).join('')}</table>` },
      { title: 'Energie rein oder raus?', html: `<div class="two-col"><div class="info-box"><b>Wärme wird zugeführt 🔥</b><p>Schmelzen, Verdampfen, Sublimieren</p></div><div class="info-box cold"><b>Wärme wird abgegeben ❄️</b><p>Erstarren, Kondensieren, Resublimieren</p></div></div>
        <p class="tip">💡 Verdunsten: Eine Flüssigkeit geht <b>unterhalb</b> ihrer Siedetemperatur langsam in den gasförmigen Zustand über (Pfütze, Wäsche).</p>` },
    ],
    gens: [
      () => { const k = R.pick(TR_KEYS); return mcFrom(`Wie heißt der Übergang von <b>${STATE_NAME[TRANS[k][0]]}</b> nach <b>${STATE_NAME[TRANS[k][1]]}</b>?`, TRANS[k][2], pickN(TR_KEYS.filter((x) => x !== k).map((x) => TRANS[x][2]), 3), `${STATE_NAME[TRANS[k][0]]} → ${STATE_NAME[TRANS[k][1]]}: ${TRANS[k][2]}.`); },
      () => { const k = R.pick(TR_KEYS); return { type: 'hotspot', prompt: `Tippe auf den Pfeil für das <b>${TRANS[k][2]}</b>.`, svg: D.stateDiagram(), answer: k, answerLabel: `${TRANS[k][2]} (${STATE_NAME[TRANS[k][0]]} → ${STATE_NAME[TRANS[k][1]]})`, explain: `${TRANS[k][2]}: von ${STATE_NAME[TRANS[k][0]]} nach ${STATE_NAME[TRANS[k][1]]}.` }; },
      () => { const [txt, k] = R.pick(EVERYDAY); return mcFrom('Welcher Übergang findet hier statt?', TRANS[k][2], pickN(TR_KEYS.filter((x) => x !== k).map((x) => TRANS[x][2]), 3), `${TRANS[k][2]}: ${STATE_NAME[TRANS[k][0]]} → ${STATE_NAME[TRANS[k][1]]}.`, { visual: scenario(txt) }); },
      () => { const opts = TR_KEYS.map((k) => TRANS[k][2]); const ok = ['schmelzen', 'verdampfen', 'sublimieren']; const wantWarm = R.chance(0.5); return { type: 'multi', prompt: `Bei welchen Übergängen muss Wärme <b>${wantWarm ? 'zugeführt' : 'abgegeben'}</b> werden?`, options: opts, correct: TR_KEYS.map((k, i) => (ok.includes(k) === wantWarm ? i : -1)).filter((i) => i >= 0), explain: 'Zugeführt: Schmelzen, Verdampfen, Sublimieren. Abgegeben: Erstarren, Kondensieren, Resublimieren.' }; },
      () => mcFrom('Was ist der Unterschied zwischen Verdunsten und Sieden?', 'Verdunsten passiert unterhalb der Siedetemperatur langsam an der Oberfläche, Sieden bei der Siedetemperatur in der ganzen Flüssigkeit.', ['Es gibt keinen Unterschied.', 'Beim Verdunsten wird der Stoff fest.', 'Sieden passiert nur bei Wasser.'], 'Beide führen zum gasförmigen Zustand – aber unter verschiedenen Bedingungen.', { optionStyle: 'wide' }),
    ],
  };

  // ---------- 5 · Aggregatzustände im Teilchenmodell darstellen ----------
  const DESC = {
    fest: 'Die Teilchen sind dicht gepackt, regelmäßig angeordnet und schwingen nur auf ihren Plätzen.',
    fluessig: 'Die Teilchen liegen nah beieinander, sind aber ungeordnet und gegeneinander verschiebbar.',
    gas: 'Die Teilchen haben große Abstände und bewegen sich schnell und frei im ganzen Raum.',
  };
  const topic5 = {
    id: 5, emoji: '🔵', color: '#3b82f6', title: 'Aggregatzustände im Teilchenmodell',
    goal: 'Ich kann die Aggregatzustände mithilfe des Teilchenmodells darstellen.',
    book: 'S. 41',
    learn: [
      { title: 'So sehen die Zustände im Modell aus', html: `<div class="three-states">${['fest', 'fluessig', 'gas'].map((s) => `<div><b>${STATE_NAME[s]}</b>${D.particles(s)}<small>${DESC[s]}</small></div>`).join('')}</div>` },
      { title: 'Zeichnen wie in der Klassenarbeit ✏️', html: `<ul class="steps"><li><b>fest</b>: Kreise in Reihen, die sich berühren – wie Eierkarton.</li><li><b>flüssig</b>: Kreise nah beieinander, aber durcheinander und mit kleinen Lücken.</li>
        <li><b>gasförmig</b>: wenige Kreise, weit verteilt, gern mit Bewegungspfeilen.</li><li>Alle Kreise eines Stoffes <b>gleich groß</b> zeichnen!</li></ul>` },
      { title: 'Schieb die Temperatur 🌡️', html: '<div class="thermo"></div>', widget: 'thermo' },
    ],
    gens: [
      () => { const s = R.pick(['fest', 'fluessig', 'gas']); const opts = R.shuffle(['fest', 'fluessig', 'gas']); return { type: 'mc', prompt: `Welches Bild zeigt einen Stoff im Zustand <b>${STATE_NAME[s]}</b>?`, options: opts.map((x) => D.particles(x, { still: true })), correct: opts.indexOf(s), optionStyle: 'svg', explain: DESC[s] }; },
      () => { const s = R.pick(['fest', 'fluessig', 'gas']); const order = R.shuffle(['fest', 'fluessig', 'gas']); return { type: 'hotspot', prompt: `Tippe auf das Gefäß mit dem Stoff im Zustand <b>${STATE_NAME[s]}</b>.`, svg: `<div class="hs-states">${order.map((x) => `<div data-part="${x}">${D.particles(x)}</div>`).join('')}</div>`, answer: s, answerLabel: STATE_NAME[s], explain: DESC[s] }; },
      () => { const s = R.pick(['fest', 'fluessig', 'gas']); return mcFrom('Welcher Zustand ist das?', STATE_NAME[s], ['fest', 'fluessig', 'gas'].filter((x) => x !== s).map((x) => STATE_NAME[x]), DESC[s], { visual: `<div class="ghs-wrap">${D.particles(s)}</div>` }); },
      () => { const s = R.pick(['fest', 'fluessig', 'gas']); return mcFrom(`Welche Beschreibung passt zum Zustand <b>${STATE_NAME[s]}</b>?`, DESC[s], ['fest', 'fluessig', 'gas'].filter((x) => x !== s).map((x) => DESC[x]).concat(['Die Teilchen sind größer als bei den anderen Zuständen.']), DESC[s], { optionStyle: 'wide' }); },
      () => { const k = R.pick(['schmelzen', 'verdampfen', 'kondensieren', 'erstarren']); const [a, b] = TRANS[k]; return mcFrom(`Was passiert beim <b>${TRANS[k][2]}</b> mit den Teilchen?`, { schmelzen: 'Sie bewegen sich stärker, verlassen ihre festen Plätze und werden verschiebbar.', verdampfen: 'Sie werden so schnell, dass sie sich voneinander lösen; die Abstände werden sehr groß.', kondensieren: 'Sie werden langsamer und rücken eng zusammen.', erstarren: 'Sie werden langsamer und ordnen sich auf festen Plätzen an.' }[k], ['Die Teilchen schmelzen selbst.', 'Es entstehen neue Teilchen.', 'Die Teilchen werden kleiner.'], `${STATE_NAME[a]} → ${STATE_NAME[b]}: Die Teilchen bleiben gleich, nur ihre Bewegung und Anordnung ändern sich.`, { optionStyle: 'wide' }); },
    ],
  };

  // ---------- 6 · Phänomene erklären ----------
  const PHEN = [
    ['Ein Luftballon sitzt über einer Flasche mit etwas Alkohol. Beim Erwärmen bläht er sich auf.', 'Der Alkohol verdampft. Die Teilchen bewegen sich schneller und haben große Abstände – das Gas braucht viel mehr Platz.', ['Die Alkoholteilchen werden beim Erwärmen größer.', 'Beim Erwärmen entstehen neue Alkoholteilchen.', 'Die Wärme ist ein Gas, das in den Ballon strömt.']],
    ['Ein Teebeutel färbt heißes Wasser schneller als kaltes.', 'In heißem Wasser bewegen sich die Teilchen schneller und vermischen sich daher schneller (Diffusion).', ['Die Teeteilchen werden in heißem Wasser größer.', 'Kaltes Wasser besteht nicht aus Teilchen.', 'In heißem Wasser stehen die Teilchen still.']],
    ['Der Duft eines Parfüms verteilt sich nach und nach im ganzen Raum.', 'Die Duftteilchen bewegen sich ständig und verteilen sich zwischen den Teilchen der Luft (Diffusion).', ['Die Duftteilchen werden größer, bis sie den Raum füllen.', 'Die Luft trägt die Duftteilchen nur, wenn ein Fenster offen ist.', 'Die Duftteilchen vermehren sich in der Luft.']],
    ['Nasse Wäsche trocknet auf der Leine.', 'Einzelne schnelle Wasserteilchen lösen sich von der Oberfläche und gehen in die Luft über (Verdunsten).', ['Das Wasser wird von der Wäsche aufgefressen.', 'Die Wasserteilchen werden immer kleiner, bis sie verschwinden.', 'Das Wasser verwandelt sich in Stoff.']],
    ['Kommt man im Winter in einen warmen Raum, beschlägt die Brille.', 'Wasserdampfteilchen aus der warmen Luft treffen auf die kalte Brille, werden langsamer und lagern sich als Tröpfchen an (Kondensieren).', ['Die Brille schwitzt.', 'Die Kälte der Brille ist ein Gas, das sichtbar wird.', 'Die Glasteilchen werden nass.']],
    ['Luft in einer verschlossenen Spritze lässt sich zusammendrücken, Wasser fast gar nicht.', 'In Gasen sind die Abstände zwischen den Teilchen groß, in Flüssigkeiten sehr klein.', ['Luftteilchen sind weich, Wasserteilchen hart.', 'In der Luft gibt es keine Teilchen.', 'Wasserteilchen sind größer als die Spritze.']],
    ['Bahnschienen haben kleine Lücken zwischen den einzelnen Stücken.', 'Im Sommer schwingen die Teilchen stärker, ihre Abstände werden größer – die Schienen dehnen sich aus und brauchen Platz.', ['Die Eisenteilchen werden im Sommer größer.', 'Die Lücken sind nur zum Sparen von Material da.', 'Im Sommer kommen neue Eisenteilchen hinzu.']],
    ['Die Flüssigkeit in einem Thermometer steigt, wenn es wärmer wird.', 'Die Teilchen der Flüssigkeit bewegen sich schneller und brauchen mehr Platz – die Flüssigkeit dehnt sich aus.', ['Die Flüssigkeitsteilchen werden größer.', 'Die Wärme schiebt neue Flüssigkeit nach.', 'Die Teilchen werden leichter und steigen auf.']],
    ['Zucker „verschwindet“ in heißem Tee.', 'Die Zuckerteilchen lösen sich voneinander und verteilen sich zwischen den Wasserteilchen.', ['Der Zucker wird zerstört.', 'Die Zuckerteilchen schmelzen.', 'Die Zuckerteilchen werden unsichtbar klein, weil sie schrumpfen.']],
    ['50 ml Wasser und 50 ml Alkohol ergeben zusammen weniger als 100 ml.', 'Die Teilchen sind verschieden groß – kleinere Teilchen schieben sich in die Lücken zwischen den größeren.', ['Ein Teil der Flüssigkeit verschwindet für immer.', 'Die Teilchen werden beim Mischen kleiner.', 'Man hat sich beim Abmessen geirrt – es müssen 100 ml sein.']],
  ];
  const topic6 = {
    id: 6, emoji: '🎈', color: '#f59e0b', title: 'Phänomene erklären',
    goal: 'Ich kann naturwissenschaftliche Phänomene mithilfe des Teilchenmodells erklären.',
    book: 'AB Versuch: Stoffe bestehen aus Teilchen',
    learn: [
      { title: 'Der Luftballon-Versuch 🎈', html: `<div class="scenario">Über eine Flasche mit wenig Alkohol wird ein Luftballon gestülpt. Stellt man die Flasche in heißes Wasser, bläht sich der Ballon auf.</div>
        <div class="two-col"><div class="info-box"><b>vorher</b>${D.particles('fluessig', { color: 'lila' })}<p>Alkohol flüssig: Teilchen dicht beieinander.</p></div><div class="info-box"><b>nachher</b>${D.particles('gas', { color: 'lila' })}<p>Alkohol gasförmig: Teilchen schnell, große Abstände – brauchen viel mehr Platz.</p></div></div>
        <p class="tip">⚠️ Die Teilchen werden <b>nicht größer</b> – nur ihre <b>Abstände</b>!</p>` },
      { title: 'So erklärst du ein Phänomen', html: `<ol class="steps"><li><b>Beobachtung</b> beschreiben: Was sieht man?</li><li><b>Teilchen</b> nennen: Welche Teilchen sind beteiligt?</li><li><b>Bewegung und Abstände</b>: Werden die Teilchen schneller/langsamer? Werden die Abstände größer/kleiner?</li><li><b>Folge</b>: Deshalb …</li></ol>
        <div class="law-box">„Beim Erwärmen bewegen sich die Alkoholteilchen schneller. Der Alkohol verdampft, die Abstände zwischen den Teilchen werden größer. <b>Deshalb</b> braucht der Alkohol mehr Platz und der Ballon bläht sich auf.“</div>` },
      { title: 'Diffusion', html: `<p><b>Diffusion</b> ist die selbstständige Vermischung von Stoffen durch die Eigenbewegung der Teilchen – je wärmer, desto schneller.</p><ul class="steps"><li>Duft verteilt sich im Raum</li><li>Tee färbt das Wasser</li><li>Tinte verteilt sich in Wasser (in warmem schneller!)</li></ul>` },
    ],
    gens: [
      () => { const [txt, ok, w] = R.pick(PHEN); return mcFrom('Welche Erklärung mit dem Teilchenmodell ist richtig?', ok, w, ok, { visual: scenario(txt), optionStyle: 'wide' }); },
      () => { const [txt, ok, w] = R.pick(PHEN); return mcFrom('Erkläre mit dem Teilchenmodell. Welche Erklärung stimmt?', ok, w, ok, { visual: scenario(txt), optionStyle: 'wide' }); },
      () => ({ type: 'write', prompt: 'Erkläre mit dem Teilchenmodell: Warum bläht sich ein Luftballon mit Alkohol beim Erwärmen auf?', minWords: 15,
        criteria: ['Ich nenne die Teilchen (Alkoholteilchen).', 'Ich beschreibe: Teilchen bewegen sich schneller.', 'Ich beschreibe: Abstände werden größer / Alkohol wird gasförmig.', 'Ich schreibe NICHT, dass die Teilchen größer werden.'],
        models: ['Beim Erwärmen bewegen sich die Alkoholteilchen schneller. Der Alkohol verdampft, die Abstände zwischen den Teilchen werden sehr groß. Deshalb braucht der gasförmige Alkohol viel mehr Platz und der Luftballon bläht sich auf.'], explain: 'Beobachtung → Teilchen → Bewegung und Abstände → Folge.' }),
      () => ({ type: 'order', prompt: 'Bringe die Erklärung für den Luftballon-Versuch in die richtige Reihenfolge.', items: ['Die Flasche mit Alkohol wird erwärmt.', 'Die Alkoholteilchen bewegen sich schneller.', 'Der Alkohol verdampft, die Abstände zwischen den Teilchen werden größer.', 'Der gasförmige Alkohol braucht mehr Platz – der Ballon bläht sich auf.'], explain: 'Ursache → Teilchenbewegung → Abstände → Beobachtung.' }),
      () => { const [txt] = R.pick(PHEN.filter((p) => /Tee|Duft/.test(p[0]))); return mcFrom('Wie heißt dieser Vorgang?', 'Diffusion', ['Kondensation', 'Sublimation', 'Erstarren'], 'Diffusion: Teilchen vermischen sich von selbst durch ihre Eigenbewegung.', { visual: scenario(txt) }); },
    ],
  };

  // ---------- 7 & 8 · Schmelz-Siedekurven ----------
  const SUBST = [
    ['Wasser', 0, 100], ['Ethanol (Alkohol)', -114, 78], ['Quecksilber', -39, 357], ['Eisen', 1538, 2862], ['Kochsalz', 801, 1465],
    ['Sauerstoff', -219, -183], ['Stickstoff', -210, -196], ['Blei', 327, 1749], ['Schwefel', 115, 445], ['Zinn', 232, 2602], ['Kupfer', 1085, 2562],
  ];
  function niceCurve() {
    const step = R.pick([10, 20]);
    const mp = R.int(-3, 6) * step;
    const bp = mp + R.int(3, 7) * step;
    return { mp, bp, step };
  }
  const SEG = {
    A: ['Der Stoff ist fest und wird erwärmt.', 'fest'], B: ['Der Stoff schmilzt (fest und flüssig gleichzeitig).', 'schmilzt'],
    C: ['Der Stoff ist flüssig und wird erwärmt.', 'flüssig'], D: ['Der Stoff siedet (flüssig und gasförmig gleichzeitig).', 'siedet'], E: ['Der Stoff ist gasförmig und wird erwärmt.', 'gasförmig'],
  };
  const ASK_SEG = { A: 'in dem der Stoff nur <b>fest</b> ist', B: 'in dem der Stoff <b>schmilzt</b>', C: 'in dem der Stoff nur <b>flüssig</b> ist', D: 'in dem der Stoff <b>siedet</b>', E: 'in dem der Stoff nur <b>gasförmig</b> ist' };
  function stateAt(mp, bp, t) { return t < mp ? 'fest' : t < bp ? 'flüssig' : 'gasförmig'; }
  const topic7 = {
    id: 7, emoji: '📉', color: '#10b981', title: 'Schmelz-Siedekurve lesen',
    goal: 'Ich kann anhand einer Schmelz-Siedekurve den Siedepunkt und den Schmelzpunkt eines Stoffes bestimmen.',
    book: 'AB Aggregatzustände',
    learn: [
      { title: 'So liest du die Kurve', html: `${D.curve({ mp: 0, bp: 100, step: 20, letters: true, marks: true })}
        <table class="nice-table">${Object.entries(SEG).map(([k, [t]]) => `<tr><td><b>${k}</b></td><td>${t}</td></tr>`).join('')}</table>
        <p class="tip">💡 Die <b>waagerechten Stücke</b> verraten die Temperaturen: das erste ist die <b>Schmelztemperatur</b>, das zweite die <b>Siedetemperatur</b>.</p>` },
      { title: 'Warum bleibt die Temperatur gleich?', html: `<p>Während des Schmelzens und Siedens wird weiter Wärme zugeführt – trotzdem steigt die Temperatur nicht. Die Energie wird gebraucht, um die <b>Anziehungskräfte zwischen den Teilchen</b> zu überwinden.</p>
        <p>Erst wenn alles geschmolzen bzw. verdampft ist, steigt die Temperatur weiter.</p>` },
      { title: 'Schmelz- und Siedetemperaturen', html: `<table class="nice-table"><tr><th>Stoff</th><th>schmilzt bei</th><th>siedet bei</th></tr>${SUBST.map(([n, m, b]) => `<tr><td>${n}</td><td>${deg(m)}</td><td>${deg(b)}</td></tr>`).join('')}</table>
        <p class="tip">Schmelz- und Siedetemperatur sind <b>Kennzeichen eines Stoffes</b> – man kann Stoffe daran erkennen.</p>` },
    ],
    gens: [
      () => { const c = niceCurve(); const which = R.chance(0.5); return { type: 'num', prompt: `Lies ab: Bei welcher Temperatur ${which ? '<b>schmilzt</b>' : '<b>siedet</b>'} der Stoff? (in °C)`, visual: D.curve(c), answer: which ? c.mp : c.bp, explain: `Das ${which ? 'erste' : 'zweite'} waagerechte Stück liegt bei ${deg(which ? c.mp : c.bp)}.` }; },
      () => { const c = niceCurve(); return { type: 'num', prompt: 'Lies die <b>Siedetemperatur</b> ab (in °C).', visual: D.curve(c), answer: c.bp, explain: `Zweites waagerechtes Stück: ${deg(c.bp)}. (Schmelztemperatur: ${deg(c.mp)})` }; },
      () => { const c = niceCurve(); const k = R.pick(Object.keys(ASK_SEG)); return { type: 'hotspot', prompt: `Tippe auf den Abschnitt, ${ASK_SEG[k]}.`, svg: D.curve(Object.assign({ parts: true, letters: true }, c)), answer: k, answerLabel: `Abschnitt ${k}`, explain: `${k}: ${SEG[k][0]}` }; },
      () => { const [n, m, b] = R.pick(SUBST); let t; do { t = R.pick([-200, -150, -100, -50, -20, 0, 20, 50, 100, 200, 500, 1000, 1500, 2000]); } while (t === m || t === b); const st = stateAt(m, b, t); return mcFrom(`<b>${n}</b> schmilzt bei ${deg(m)} und siedet bei ${deg(b)}. Welchen Aggregatzustand hat ${n.split(' ')[0]} bei <b>${deg(t)}</b>?`, st, ['fest', 'flüssig', 'gasförmig'].filter((x) => x !== st), `${deg(t)} liegt ${t < m ? 'unter der Schmelztemperatur → fest' : t < b ? 'zwischen Schmelz- und Siedetemperatur → flüssig' : 'über der Siedetemperatur → gasförmig'}.`); },
      () => mcFrom('Warum bleibt die Temperatur beim Schmelzen gleich, obwohl weiter erwärmt wird?', 'Die Energie wird gebraucht, um die Anziehungskräfte zwischen den Teilchen zu überwinden.', ['Das Thermometer ist dann kaputt.', 'Die Teilchen werden in dieser Zeit größer.', 'Die Wärme geht verloren, ohne etwas zu bewirken.'], 'Erst wenn alle Teilchen ihre festen Plätze verlassen haben, steigt die Temperatur weiter.', { optionStyle: 'wide' }),
      () => mcFrom('Welcher Stoff ist bei Raumtemperatur (20 °C) flüssig?', R.pick(['Wasser', 'Ethanol (Alkohol)', 'Quecksilber']), pickN(['Eisen', 'Kochsalz', 'Sauerstoff', 'Stickstoff', 'Schwefel', 'Kupfer'], 3), 'Flüssig ist ein Stoff, wenn 20 °C zwischen Schmelz- und Siedetemperatur liegen: Wasser (0/100), Ethanol (−114/78), Quecksilber (−39/357).'),
    ],
  };

  const topic8 = {
    id: 8, emoji: '✏️', color: '#14b8a6', title: 'Schmelz-Siedekurve zeichnen',
    goal: 'Ich kann anhand von gegebenen Schmelz- und Siedepunkten eines Stoffes eine Schmelz-Siedekurve zeichnen.',
    book: 'AB Aggregatzustände',
    learn: [
      { title: 'Schritt für Schritt', html: `<ol class="steps"><li>Achsen zeichnen: <b>Zeit</b> nach rechts, <b>Temperatur in °C</b> nach oben, gleichmäßig beschriften.</li>
        <li>Schmelz- und Siedetemperatur an der Temperaturachse markieren.</li><li>Kurve von unten links: <b>ansteigen</b> bis zur Schmelztemperatur.</li>
        <li><b>Waagerecht</b> bei der Schmelztemperatur (Schmelzen).</li><li><b>Ansteigen</b> bis zur Siedetemperatur.</li><li><b>Waagerecht</b> bei der Siedetemperatur (Sieden), dann wieder ansteigen.</li></ol>` },
      { title: 'Beispiel: Ethanol (−114 °C / 78 °C)', html: D.curve({ mp: -114, bp: 78, yMin: -160, yMax: 120, step: 40, letters: true, marks: true }) + '<p class="tip">💡 Die Achse muss nicht bei 0 anfangen – wähle Werte, die zu deinem Stoff passen.</p>' },
      { title: 'Probier es aus 🎚️', html: '<div class="curve-builder"></div>', widget: 'builder' },
    ],
    gens: [
      () => { const c = niceCurve(); const lo = c.mp - 4 * c.step, hi = c.bp + 3 * c.step; return { type: 'sliders', prompt: `„Zeichne“ die Schmelz-Siedekurve: Schmelztemperatur <b>${deg(c.mp)}</b>, Siedetemperatur <b>${deg(c.bp)}</b>. Stelle die Höhe der beiden waagerechten Stücke ein.`,
        sliders: [{ label: '1. waagerechtes Stück (Schmelzen)', min: lo + c.step, max: hi - 2 * c.step, step: c.step, start: lo + c.step, answer: c.mp, unit: '°C' }, { label: '2. waagerechtes Stück (Sieden)', min: lo + 2 * c.step, max: hi - c.step, step: c.step, start: hi - c.step, answer: c.bp, unit: '°C' }],
        render: (v) => D.curve({ mp: Math.min(v[0], v[1] - 1), bp: v[1], yMin: lo, yMax: hi, step: c.step }), solutionText: `Schmelzen bei ${deg(c.mp)}, Sieden bei ${deg(c.bp)}:`, explain: 'Das erste waagerechte Stück liegt bei der Schmelztemperatur, das zweite bei der Siedetemperatur.' }; },
      () => { const c = niceCurve(); const wrong = [{ mp: c.bp, bp: c.bp + 2 * c.step }, { mp: c.mp - 2 * c.step, bp: c.bp }, { mp: c.mp, bp: c.bp + 2 * c.step }]; const opts = R.shuffle([c].concat(wrong.slice(0, 2))); const yMin = c.mp - 4 * c.step, yMax = c.bp + 4 * c.step;
        return { type: 'mc', prompt: `Welche Kurve passt zu einem Stoff mit Schmelztemperatur <b>${deg(c.mp)}</b> und Siedetemperatur <b>${deg(c.bp)}</b>?`, options: opts.map((o) => D.curve({ mp: o.mp, bp: o.bp, yMin, yMax, step: c.step })), correct: opts.indexOf(c), optionStyle: 'svg', explain: 'Die waagerechten Stücke müssen genau bei der Schmelz- und bei der Siedetemperatur liegen.' }; },
      () => ({ type: 'order', prompt: 'In welcher Reihenfolge verläuft die Schmelz-Siedekurve beim Erhitzen?', items: ['Feststoff wird wärmer (Kurve steigt)', 'Schmelzen (waagerecht)', 'Flüssigkeit wird wärmer (Kurve steigt)', 'Sieden (waagerecht)', 'Gas wird wärmer (Kurve steigt)'], explain: 'steigen – waagerecht – steigen – waagerecht – steigen.' }),
      () => { const [n, m, b] = R.pick(SUBST.filter((s) => Math.abs(s[2]) < 500)); return mcFrom(`Du zeichnest die Kurve für <b>${n}</b> (${deg(m)} / ${deg(b)}). Wo liegt das erste waagerechte Stück?`, `bei ${deg(m)}`, [`bei ${deg(b)}`, 'bei 0 °C', 'bei 100 °C'].filter((x) => x !== `bei ${deg(m)}`), `Das erste waagerechte Stück ist das Schmelzen – bei ${deg(m)}.`); },
      () => mcFrom('Was ist beim Zeichnen der Temperaturachse wichtig?', 'Gleichmäßige Abstände und eine Beschriftung, die Schmelz- und Siedetemperatur enthält', ['Sie muss immer bei 0 °C beginnen.', 'Die Abstände dürfen beliebig sein.', 'Man braucht keine Einheit.'], 'Gleichmäßige Skala, Einheit °C, und der Bereich muss zu den Temperaturen des Stoffes passen.', { optionStyle: 'wide' }),
    ],
  };

  // ---------- 9 · Stoffeigenschaften ----------
  const PROPS = [
    ['elektrische Leitfähigkeit', 'Man baut den Stoff in einen Stromkreis mit einem Lämpchen ein.', 'Kupfer, Eisen, Graphit leiten; Holz, Glas, Kunststoff nicht.'],
    ['Magnetismus', 'Man hält einen Magneten an den Stoff.', 'Eisen, Nickel und Cobalt werden angezogen; Kupfer und Aluminium nicht.'],
    ['Löslichkeit in Wasser', 'Man gibt den Stoff in Wasser und rührt um.', 'Zucker und Kochsalz lösen sich; Sand und Öl nicht.'],
    ['Brennbarkeit', 'Man hält eine kleine Probe vorsichtig in die Flamme.', 'Holz, Papier und Alkohol brennen; Glas und Sand nicht.'],
    ['Härte', 'Man versucht, den Stoff mit einem anderen Stoff zu ritzen (Ritzprobe).', 'Diamant ist sehr hart, Kreide ist weich.'],
    ['Verformbarkeit', 'Man versucht, den Stoff zu biegen oder zu hämmern.', 'Kupferdraht lässt sich biegen, Glas zerbricht.'],
    ['Wärmeleitfähigkeit', 'Man stellt einen Löffel aus dem Stoff in heißes Wasser und fühlt, ob das Ende warm wird.', 'Metalle leiten Wärme gut, Holz und Kunststoff schlecht.'],
    ['Dichte', 'Man prüft, ob der Stoff in Wasser schwimmt oder sinkt (oder bestimmt Masse und Volumen).', 'Holz schwimmt, Eisen sinkt.'],
    ['Schmelztemperatur', 'Man erhitzt den Stoff und misst, bei welcher Temperatur er flüssig wird.', 'Wasser schmilzt bei 0 °C, Eisen bei 1538 °C.'],
    ['Geruch', 'Man fächelt sich vorsichtig etwas Luft über der Probe zu.', 'Essig riecht stechend, Wasser riecht nicht.'],
  ];
  const STECKBRIEF = [
    ['silbrig glänzend · wird vom Magneten angezogen · leitet Strom · schmilzt bei 1538 °C', 'Eisen'],
    ['rötlich glänzend · leitet Strom sehr gut · wird nicht vom Magneten angezogen', 'Kupfer'],
    ['gelb · fest · schmilzt bei 115 °C · brennt mit blauer Flamme', 'Schwefel'],
    ['farblos · flüssig · schmilzt bei 0 °C · siedet bei 100 °C', 'Wasser'],
    ['weiße Kristalle · löst sich gut in Wasser · schmilzt bei 801 °C', 'Kochsalz'],
    ['farblos · flüssig · riecht typisch · brennbar · siedet bei 78 °C', 'Ethanol (Alkohol)'],
    ['silbrig · bei Raumtemperatur flüssig · leitet Strom', 'Quecksilber'],
    ['grauschwarz · leitet Strom · ist aber kein Metall · färbt auf Papier ab', 'Graphit'],
  ];
  const PROP_TF = [
    ['Im Labor prüft man den Geschmack eines Stoffes durch Probieren.', false, 'Niemals! Geschmacksproben sind im Labor verboten.'],
    ['Alle Metalle werden von einem Magneten angezogen.', false, 'Nur Eisen, Nickel und Cobalt (und Stoffe, die sie enthalten). Kupfer und Aluminium nicht.'],
    ['Alle Metalle leiten elektrischen Strom.', true, 'Elektrische Leitfähigkeit ist eine gemeinsame Eigenschaft aller Metalle.'],
    ['Man kann Stoffe an ihren Eigenschaften erkennen.', true, 'Ein Stoff ist durch eine bestimmte Kombination von Eigenschaften gekennzeichnet (Steckbrief).'],
    ['Die Form eines Gegenstandes ist eine Stoffeigenschaft.', false, 'Ein Löffel und ein Nagel können aus demselben Stoff sein – die Form gehört zum Gegenstand, nicht zum Stoff.'],
    ['Schmelz- und Siedetemperatur sind typische Stoffeigenschaften.', true, 'Jeder reine Stoff hat seine eigenen Werte.'],
  ];
  const topic9 = {
    id: 9, emoji: '🔎', color: '#f97316', title: 'Stoffeigenschaften',
    goal: 'Ich kann verschiedene Stoffeigenschaften und Beispiele dafür benennen.',
    book: 'S. 22 und 23, 41',
    learn: [
      { title: 'Stoff oder Gegenstand?', html: `<p>Ein <b>Gegenstand</b> (Löffel, Nagel, Münze) besteht aus einem <b>Stoff</b> (Eisen, Kupfer …). Stoffeigenschaften gehören zum Stoff – egal, welche Form der Gegenstand hat.</p>
        <div class="law-box">Löffel und Nagel aus Eisen: verschiedene Gegenstände, <b>gleicher Stoff</b>, gleiche Eigenschaften.</div>` },
      { title: 'Eigenschaften und wie man sie prüft', html: `<table class="nice-table"><tr><th>Eigenschaft</th><th>So prüfst du</th><th>Beispiele</th></tr>${PROPS.map(([p, how, ex]) => `<tr><td><b>${p}</b></td><td>${how}</td><td>${ex}</td></tr>`).join('')}</table>
        <p>Mit den Sinnen: <b>Farbe</b>, <b>Glanz</b>, <b>Geruch</b> (zufächeln!), Aggregatzustand. <b>Nie</b> den Geschmack prüfen!</p>` },
      { title: 'Stoffe erkennen: der Steckbrief', html: `<p>Kein Stoff wird durch <b>eine</b> Eigenschaft erkannt – erst die <b>Kombination</b> verrät ihn:</p><div class="law-box"><b>Eisen:</b> silbrig glänzend · magnetisch · leitet Strom · schmilzt bei 1538 °C</div>
        <p class="tip">Typisch für <b>alle Metalle</b>: Metallglanz, leiten Strom und Wärme, sind verformbar. Magnetisch sind aber nur wenige!</p>` },
    ],
    gens: [
      () => { const [p, how] = R.pick(PROPS); return mcFrom('Welche Eigenschaft wird hier untersucht?', p, pickN(PROPS.filter((x) => x[0] !== p).map((x) => x[0]), 3), `${how} → ${p}.`, { visual: scenario(how) }); },
      () => { const [txt, s] = R.pick(STECKBRIEF); return mcFrom('Welcher Stoff passt zu diesem Steckbrief?', s, pickN(STECKBRIEF.filter((x) => x[1] !== s).map((x) => x[1]), 3), `Die Kombination der Eigenschaften passt zu ${s}.`, { visual: scenario(txt) }); },
      () => { const opts = ['Metallglanz', 'leiten elektrischen Strom', 'leiten Wärme gut', 'sind verformbar', 'werden vom Magneten angezogen', 'lösen sich in Wasser', 'sind brennbar']; return { type: 'multi', prompt: 'Welche Eigenschaften haben <b>alle Metalle</b>?', options: opts, correct: [0, 1, 2, 3], explain: 'Alle Metalle glänzen, leiten Strom und Wärme und sind verformbar. Magnetisch sind nur Eisen, Nickel und Cobalt.' }; },
      fromPool(PROP_TF),
      () => { const [p, , ex] = R.pick(PROPS); const parts = ex.split(';')[0]; return mcFrom(`Nenne ein Beispiel für die Eigenschaft <b>${p}</b>. Welche Aussage passt?`, parts.trim() + '.', pickN(PROPS.filter((x) => x[0] !== p).map((x) => x[2].split(';')[0].trim() + '.'), 3), ex, { optionStyle: 'wide' }); },
    ],
  };

  const TOPICS = [topic1, topic2, topic3, topic4, topic5, topic6, topic7, topic8, topic9];

  // ---------- Lern-Widgets ----------
  const S = () => root.Sound, FX = () => root.FX;
  const WIDGETS = {
    thermo(el) {
      const box = el.querySelector('.thermo');
      box.innerHTML = `<p>Wasser bei <b class="tv">20 °C</b> → <b class="ts">flüssig</b></p><div class="thermo-view"></div>
        <input type="range" min="-30" max="130" step="5" value="20" class="xslider" aria-label="Temperatur">`;
      const inp = box.querySelector('input'), view = box.querySelector('.thermo-view');
      let last = null;
      const upd = () => {
        const t = +inp.value; const st = t < 0 ? 'fest' : t < 100 ? 'fluessig' : 'gas';
        box.querySelector('.tv').textContent = deg(t); box.querySelector('.ts').textContent = STATE_NAME[st];
        if (st !== last) { view.innerHTML = D.particles(st); if (last) { S().play('swoosh'); FX().pop(view); } last = st; }
        view.style.setProperty('--speed', (1.6 - (t + 30) / 160).toFixed(2) + 's');
      };
      inp.addEventListener('input', () => { upd(); S().play('tick'); });
      upd();
    },
    memory(el) {
      const box = el.querySelector('.memory');
      const deal = () => {
        const g = pickN(GHS, 4);
        const cards = R.shuffle(g.map((x) => ({ k: x[0], html: D.ghs(x[0], 60) })).concat(g.map((x) => ({ k: x[0], html: `<b>${x[2]}</b>` }))));
        box.innerHTML = `<div class="mem-grid">${cards.map((c, i) => `<button class="mem-card" data-i="${i}" data-k="${c.k}" data-silent><span class="mem-back">?</span><span class="mem-front">${c.html}</span></button>`).join('')}</div><div class="row-btns"><button class="btn small ghost" data-n>🔄 Neu mischen</button></div>`;
        let open = [], found = 0;
        box.querySelectorAll('.mem-card').forEach((b) => b.addEventListener('click', () => {
          if (b.classList.contains('open') || open.length === 2) return;
          b.classList.add('open'); open.push(b); S().play('tap');
          if (open.length === 2) {
            const [a, c] = open;
            if (a.dataset.k === c.dataset.k) { a.classList.add('done'); c.classList.add('done'); open = []; found++; S().play('correct'); FX().burstAt(c, 20); if (found === 4) { S().play('fanfare'); FX().confetti(); } }
            else setTimeout(() => { a.classList.remove('open'); c.classList.remove('open'); open = []; S().play('wrong'); }, 900);
          }
        }));
        box.querySelector('[data-n]').addEventListener('click', () => { S().play('swoosh'); deal(); });
      };
      deal();
    },
    builder(el) {
      const box = el.querySelector('.curve-builder');
      box.innerHTML = `<div class="sl-view"></div><label class="sl-row">Schmelztemperatur: <b class="m1"></b><input type="range" min="-60" max="100" step="10" value="0" class="b1"></label>
        <label class="sl-row">Siedetemperatur: <b class="m2"></b><input type="range" min="0" max="200" step="10" value="100" class="b2"></label>`;
      const b1 = box.querySelector('.b1'), b2 = box.querySelector('.b2');
      const upd = () => { let mp = +b1.value, bp = +b2.value; if (bp <= mp) { bp = mp + 10; b2.value = bp; } box.querySelector('.m1').textContent = deg(mp); box.querySelector('.m2').textContent = deg(bp); box.querySelector('.sl-view').innerHTML = D.curve({ mp, bp, yMin: -100, yMax: 240, step: 40, marks: true, letters: true }); };
      [b1, b2].forEach((b) => b.addEventListener('input', () => { upd(); S().play('tick'); }));
      upd();
    },
  };

  // ---------- Glossar & Fragen-Knöpfe ----------
  const GLOSSAR = [
    ['Teilchenmodell', 'Modellvorstellung: Alle Stoffe bestehen aus kleinsten, ständig bewegten Teilchen mit leerem Raum dazwischen.'],
    ['Aggregatzustand', 'Zustandsform eines Stoffes: fest, flüssig oder gasförmig.'],
    ['Schmelzen', 'Übergang von fest nach flüssig.'], ['Erstarren', 'Übergang von flüssig nach fest.'], ['Verdampfen', 'Übergang von flüssig nach gasförmig (bei der Siedetemperatur: Sieden).'],
    ['Verdunsten', 'Übergang von flüssig nach gasförmig unterhalb der Siedetemperatur.'], ['Kondensieren', 'Übergang von gasförmig nach flüssig.'],
    ['Sublimieren', 'Übergang von fest direkt nach gasförmig.'], ['Resublimieren', 'Übergang von gasförmig direkt nach fest.'],
    ['Schmelztemperatur', 'Temperatur, bei der ein Stoff schmilzt (Schmelzpunkt).'], ['Siedetemperatur', 'Temperatur, bei der ein Stoff siedet (Siedepunkt).'],
    ['Schmelz-Siedekurve', 'Diagramm Temperatur über Zeit beim Erhitzen; die waagerechten Stücke zeigen Schmelz- und Siedetemperatur.'],
    ['Diffusion', 'Selbstständige Vermischung von Stoffen durch die Eigenbewegung ihrer Teilchen.'],
    ['Stoffeigenschaft', 'Merkmal eines Stoffes, z. B. Farbe, Leitfähigkeit, Löslichkeit, Schmelztemperatur.'],
    ['Steckbrief', 'Zusammenstellung der Eigenschaften, an denen man einen Stoff erkennt.'],
    ['Elektrische Leitfähigkeit', 'Ein Stoff lässt elektrischen Strom durch (z. B. Metalle, Graphit).'],
    ['Löslichkeit', 'Ob und wie gut sich ein Stoff in einem anderen (z. B. Wasser) löst.'],
    ['Dichte', 'Wie schwer ein bestimmtes Volumen eines Stoffes ist; entscheidet, ob etwas in Wasser schwimmt.'],
    ['GHS', 'Weltweit einheitliches System der Gefahrenpiktogramme (rote Raute, schwarzes Symbol).'],
    ...GHS.map((g) => [`Symbol: ${g[1]}`, `${g[2].charAt(0).toUpperCase() + g[2].slice(1)} – ${g[3]}.`]),
    ['Schutzbrille', 'Schützt die Augen bei allen Versuchen.'], ['Augendusche', 'Zum Ausspülen von Chemikalien aus den Augen.'], ['Not-Aus-Schalter', 'Schaltet im Notfall Strom und Gas im Raum ab.'],
  ];
  const FAQ = {
    1: [['Welche Sicherheitsregeln sind am wichtigsten?', 'Schutzbrille tragen, nicht essen und trinken, Chemikalien nie probieren, Gerüche zufächeln, Reagenzglas nie auf Personen richten, nur nach Anweisung experimentieren, Unfälle sofort melden.'], ['Wofür ist die Augendusche?', 'Wenn Chemikalien ins Auge gelangen, spült man sie damit sofort aus – und sagt der Lehrkraft Bescheid.']],
    2: [['Woran erkenne ich ein Gefahrensymbol?', 'Rote Raute, weißer Hintergrund, schwarzes Symbol (GHS-Piktogramm).'], ['Was ist der Unterschied zwischen „Flamme“ und „Flamme über Kreis“?', 'Flamme: Der Stoff selbst ist entzündbar. Flamme über Kreis: Der Stoff fördert einen Brand (oxidierend), z. B. Sauerstoff.'], ['Was bedeutet das Ausrufezeichen?', 'Gesundheitsschädlich oder reizend – z. B. für Haut, Augen oder Atemwege.']],
    3: [['Was sagt das Teilchenmodell?', 'Alle Stoffe bestehen aus kleinsten Teilchen. Die Teilchen eines Stoffes sind gleich, dazwischen ist leerer Raum, sie bewegen sich ständig – je wärmer, desto schneller.'], ['Werden Teilchen beim Erwärmen größer?', 'Nein! Sie bewegen sich schneller, dadurch werden ihre Abstände größer.']],
    4: [['Wie heißen die Übergänge?', 'Schmelzen (fest→flüssig), Erstarren (flüssig→fest), Verdampfen (flüssig→gasförmig), Kondensieren (gasförmig→flüssig), Sublimieren (fest→gasförmig), Resublimieren (gasförmig→fest).'], ['Was ist Verdunsten?', 'Eine Flüssigkeit geht unterhalb ihrer Siedetemperatur langsam in den gasförmigen Zustand über.']],
    5: [['Wie zeichne ich die Aggregatzustände im Teilchenmodell?', 'Fest: Kreise in ordentlichen Reihen, die sich berühren. Flüssig: nah beieinander, aber ungeordnet. Gasförmig: wenige Kreise weit verteilt.']],
    6: [['Wie erkläre ich den Luftballon-Versuch?', 'Beim Erwärmen bewegen sich die Alkoholteilchen schneller, der Alkohol verdampft und die Abstände werden größer. Das Gas braucht mehr Platz – der Ballon bläht sich auf.'], ['Was ist Diffusion?', 'Die selbstständige Vermischung von Stoffen durch die Bewegung der Teilchen, z. B. Duft im Raum.']],
    7: [['Wie lese ich Schmelz- und Siedetemperatur ab?', 'An den waagerechten Stücken: das erste ist die Schmelztemperatur, das zweite die Siedetemperatur.'], ['Warum ist die Kurve dort waagerecht?', 'Die zugeführte Energie wird gebraucht, um die Anziehungskräfte zwischen den Teilchen zu überwinden – die Temperatur steigt solange nicht.']],
    8: [['Wie zeichne ich eine Schmelz-Siedekurve?', 'Achsen (Zeit, Temperatur in °C) zeichnen, Temperaturen markieren; dann: steigen – waagerecht bei der Schmelztemperatur – steigen – waagerecht bei der Siedetemperatur – steigen.']],
    9: [['Welche Stoffeigenschaften gibt es?', 'Farbe, Glanz, Geruch, Aggregatzustand, Härte, Verformbarkeit, Löslichkeit, elektrische und Wärmeleitfähigkeit, Magnetismus, Brennbarkeit, Dichte, Schmelz- und Siedetemperatur.'], ['Sind alle Metalle magnetisch?', 'Nein! Nur Eisen, Nickel und Cobalt. Gemeinsam ist allen Metallen: Glanz, Leitfähigkeit für Strom und Wärme, Verformbarkeit.']],
  };
  function glossaryPage(main) { root.Glossary.page(main, GLOSSAR, 'Alle Fachbegriffe für die Chemie-Klassenarbeit.'); }

  root.ChemTopics = { list: TOPICS, widgets: WIDGETS, FAQ, glossaryPage, _check: { SUBST, GHS, stateAt } };
})(window);
