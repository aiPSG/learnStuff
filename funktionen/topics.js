/*
 * TermQuest II – Selbstdiagnosebogen „Terme II und (lineare) Funktionen“ (Klasse 8).
 * Nutzt die Term-Aufgaben aus TermQuest (js/topics.js) für Vereinfachen/Klammern weiter
 * und ergänzt binomische Formeln, quadratische Ergänzung, Pascal'sches Dreieck,
 * Änderungsraten, Terme aufstellen und Funktionen.
 */
(function (root) {
  'use strict';

  const R = root.Rand, M = root.MathTerm, esc = root.Visuals.esc;
  const TQ = root.Topics.list;                       // TermQuest-Themen (Wiederverwendung)
  const { sumStr, monoStr } = root.Topics.helpers;

  // ---------- Helfer ----------
  const m = (s) => `<span class="m">${s}</span>`;
  const fmt = (n) => M.fmtNum(n).replace('-', '−');
  const simp = (s) => M.simplify(s);
  const pretty = (s) => M.pretty(s);
  function mcFrom(prompt, correct, wrongs, explain, extra) {
    const uniq = [...new Set(wrongs.filter((w) => w !== correct))].slice(0, 3);
    const opts = R.shuffle([correct].concat(uniq));
    return Object.assign({ type: 'mc', prompt, options: opts, correct: opts.indexOf(correct), explain }, extra || {});
  }
  function tf(statement, truth, explain) {
    return { type: 'mc', prompt: 'Richtig oder falsch?', visual: `<div class="scenario statement">„${statement}“</div>`, options: ['✔ Richtig', '✘ Falsch'], correct: truth ? 0 : 1, explain: (truth ? '<b>Richtig.</b> ' : '<b>Falsch.</b> ') + explain, optionStyle: 'tf' };
  }
  const fromPool = (pool) => () => { const x = R.pick(pool); return x.length === 3 ? tf(x[0], x[1], x[2]) : mcFrom(x[0], x[1], x[2], x[3]); };
  const big = (s) => `<div class="big-math">${m(s)}</div>`;
  const scenario = (t) => `<div class="scenario">${t}</div>`;
  const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
  const wrap = (s) => (/[+−-]/.test(s.slice(1)) ? `(${s})` : s);

  // ---------- Koordinatensystem als SVG ----------
  // opts: { x:[min,max], y:[min,max], fns:[f], lines:[[x1,y1,x2,y2]], pts:[{x,y,label}], tri:[x1,y1,x2,y2], curves:[svgpath-gen] }
  function plot(opts) {
    const [x0, x1] = opts.x, [y0, y1] = opts.y, W = 320, H = 320, pad = 22;
    const sx = (x) => pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad);
    const sy = (y) => H - pad - ((y - y0) / (y1 - y0)) * (H - 2 * pad);
    let g = '';
    const stepX = (x1 - x0) > 16 ? 2 : 1, stepY = (y1 - y0) > 16 ? 2 : 1;
    for (let x = Math.ceil(x0); x <= x1; x += 1) g += `<line class="pg" x1="${sx(x)}" y1="${sy(y0)}" x2="${sx(x)}" y2="${sy(y1)}"/>`;
    for (let y = Math.ceil(y0); y <= y1; y += 1) g += `<line class="pg" x1="${sx(x0)}" y1="${sy(y)}" x2="${sx(x1)}" y2="${sy(y)}"/>`;
    g += `<line class="pa" x1="${sx(x0)}" y1="${sy(0)}" x2="${sx(x1)}" y2="${sy(0)}"/><line class="pa" x1="${sx(0)}" y1="${sy(y0)}" x2="${sx(0)}" y2="${sy(y1)}"/>`;
    for (let x = Math.ceil(x0); x <= x1 - 0.5; x += stepX) if (x !== 0) g += `<text class="pt" x="${sx(x)}" y="${sy(0) + 13}">${fmt(x)}</text>`;
    for (let y = Math.ceil(y0); y <= y1 - 0.5; y += stepY) if (y !== 0) g += `<text class="pt" x="${sx(0) - 9}" y="${sy(y) + 4}">${fmt(y)}</text>`;
    g += `<text class="pt axl" x="${sx(x1) - 6}" y="${sy(0) - 6}">x</text><text class="pt axl" x="${sx(0) + 9}" y="${sy(y1) + 10}">y</text>`;
    const clipId = 'c' + Math.random().toString(36).slice(2, 8);
    g += `<defs><clipPath id="${clipId}"><rect x="${pad}" y="${pad}" width="${W - 2 * pad}" height="${H - 2 * pad}"/></clipPath></defs><g clip-path="url(#${clipId})">`;
    (opts.fns || []).forEach((f) => {
      let d = '';
      for (let i = 0; i <= 200; i++) { const x = x0 + ((x1 - x0) * i) / 200; const y = f(x); if (Number.isFinite(y)) d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1); }
      g += `<path class="pf" d="${d}"/>`;
    });
    (opts.paths || []).forEach((p) => { g += p(sx, sy); });
    (opts.lines || []).forEach(([a, b, c, d2]) => { g += `<line class="pf" x1="${sx(a)}" y1="${sy(b)}" x2="${sx(c)}" y2="${sy(d2)}"/>`; });
    if (opts.tri) { const [a, b, c, d2] = opts.tri; g += `<path class="ptri" d="M${sx(a)} ${sy(b)} L${sx(c)} ${sy(b)} L${sx(c)} ${sy(d2)}"/><line class="psec" x1="${sx(a)}" y1="${sy(b)}" x2="${sx(c)}" y2="${sy(d2)}"/>`; }
    g += '</g>';
    (opts.pts || []).forEach((p) => { g += `<circle class="pp" cx="${sx(p.x)}" cy="${sy(p.y)}" r="5"/>${p.label ? `<text class="plab" x="${sx(p.x) + 8}" y="${sy(p.y) - 8}">${p.label}</text>` : ''}`; });
    return `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="Koordinatensystem">${g}</svg>`;
  }

  // Pfeildiagramm: from/to sind Listen, arrows [[i,j],…]
  function arrows(from, to, arr, labels) {
    const H = 50 + Math.max(from.length, to.length) * 44, W = 300;
    const top = 34; // Platz für die Mengen-Namen über den Ellipsen
    const yA = (i, n) => top + 6 + (i + 0.5) * ((H - top - 14) / n);
    let g = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#7c3aed"/></marker></defs>`;
    const cy = (top + H) / 2, ry = (H - top) / 2;
    g += `<ellipse class="aset" cx="60" cy="${cy}" rx="46" ry="${ry}"/><ellipse class="aset" cx="240" cy="${cy}" rx="46" ry="${ry}"/>`;
    g += `<text class="atit" x="60" y="22">${labels[0]}</text><text class="atit" x="240" y="22">${labels[1]}</text>`;
    arr.forEach(([i, j]) => { g += `<line class="arr" x1="84" y1="${yA(i, from.length)}" x2="214" y2="${yA(j, to.length)}" marker-end="url(#ah)"/>`; });
    from.forEach((t, i) => { g += `<text class="ael" x="60" y="${yA(i, from.length) + 5}">${t}</text>`; });
    to.forEach((t, j) => { g += `<text class="ael" x="240" y="${yA(j, to.length) + 5}">${t}</text>`; });
    return `<svg class="arrows" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Pfeildiagramm">${g}</svg>`;
  }

  // ---------- Binome ----------
  // A = c1·v1, B = c2·v2 (v2 darf leer sein)
  function binParts() {
    const v1 = R.pick(['x', 'a', 'x', 'a', 'y']);
    const c1 = R.pick([1, 1, 2, 3]);
    const v2 = R.pick(['', '', 'b', 'y']).replace(v1, '');
    const c2 = v2 ? R.int(1, 4) : R.int(1, 9);
    return { A: monoStr(c1, v1), B: monoStr(c2, v2), c1, c2, v1, v2 };
  }
  const FORM = ['1. binomische Formel: (a + b)² = a² + 2ab + b²', '2. binomische Formel: (a − b)² = a² − 2ab + b²', '3. binomische Formel: (a + b)(a − b) = a² − b²'];
  function binExpr(k, A, B) { return k === 0 ? `(${A} + ${B})²` : k === 1 ? `(${A} − ${B})²` : `(${A} + ${B})(${A} − ${B})`; }
  const sq = (s) => (s.length > 1 ? `(${s})²` : `${s}²`);
  function binSteps(k, A, B) {
    const two = `2 · ${A} · ${B}`;
    return k === 0 ? `${sq(A)} + ${two} + ${sq(B)}` : k === 1 ? `${sq(A)} − ${two} + ${sq(B)}` : `${sq(A)} − ${sq(B)}`;
  }

  // ---------- 1 · Terme vereinfachen (aus TermQuest) ----------
  const topic1 = {
    id: 1, emoji: '🧺', color: '#3b82f6', title: 'Terme vereinfachen',
    goal: 'Ich kann Terme vereinfachen.',
    book: 'Info EdM S. 71 · Übungen: EdM S. 72, A. 1–4, 7, 8',
    learn: [
      { title: 'Kurz wiederholt', html: `<ul class="steps"><li><b>Gleichartige Terme</b> zusammenfassen: ${m('3x + 5y − x + 2y = 2x + 7y')}</li>
        <li><b>Produkte</b>: Zahlen und Variablen getrennt multiplizieren: ${m('3a · 4ab = 12a²b')}</li>
        <li><b>Minusklammer</b>: alle Vorzeichen umdrehen: ${m('5 − (2x − 3) = 8 − 2x')}</li>
        <li><b>Ausmultiplizieren</b>: ${m('3(x + 4) = 3x + 12')}</li></ul>
        <p class="tip">💡 Ausführliche Erklärungen und noch mehr Übungen findest du in <b>TermQuest</b> (Themen 5–9).</p>` },
    ],
    gens: [...TQ[4].gens.slice(0, 2), TQ[5].gens[0], TQ[5].gens[1], TQ[5].gens[3], TQ[6].gens[0], TQ[7].gens[0]],
  };

  // ---------- 2 · Binomische Formeln ----------
  const topic2 = {
    id: 2, emoji: '🧮', color: '#8b5cf6', title: 'Binomische Formeln',
    goal: 'Ich kann die drei binomischen Formeln in beide Richtungen anwenden.',
    book: 'EdM8 S. 56–57, A. 3–9; S. 59, A. 4–6',
    learn: [
      { title: 'Die drei Formeln', html: `<div class="law-box">${m('(a + b)² = a² + 2ab + b²')}<small>1. binomische Formel</small></div>
        <div class="law-box">${m('(a − b)² = a² − 2ab + b²')}<small>2. binomische Formel</small></div>
        <div class="law-box">${m('(a + b)(a − b) = a² − b²')}<small>3. binomische Formel</small></div>
        <p class="tip">⚠️ Häufigster Fehler: ${m('(x + 3)² ≠ x² + 9')} – das <b>Mittelglied 2ab</b> nicht vergessen!</p>` },
      { title: 'Vorwärts: ausmultiplizieren', html: `<p>Finde heraus, was <b>a</b> und was <b>b</b> ist – dann einsetzen:</p>
        <div class="law-box">${m('(2x + 3)²')} → a = 2x, b = 3<br>${m('= (2x)² + 2 · 2x · 3 + 3²')}<br>${m('= 4x² + 12x + 9')}</div>` },
      { title: 'Rückwärts: faktorisieren', html: `<ol class="steps"><li>Sind zwei Glieder <b>Quadrate</b>? → a und b bestimmen.</li><li>Gibt es ein <b>Mittelglied</b> 2ab? → 1. oder 2. Formel (Vorzeichen!).</li><li>Nur <b>zwei Quadrate mit Minus</b> dazwischen? → 3. Formel.</li></ol>
        <div class="law-box">${m('x² + 10x + 25 = (x + 5)²')}<br>${m('9a² − 4b² = (3a + 2b)(3a − 2b)')}</div>` },
      { title: 'Ausprobieren 🎲', html: '<div class="binom-demo"></div>', widget: 'binom' },
    ],
    gens: [
      () => { const { A, B } = binParts(); const k = R.int(0, 2); const e = binExpr(k, A, B); return { type: 'term', prompt: 'Multipliziere mit einer binomischen Formel aus.', visual: big(e), expected: e, simplified: true, explain: `${FORM[k]}<br>${m(e + ' = ' + binSteps(k, A, B))}<br>${m('= ' + simp(e))}` }; },
      () => { const { A, B } = binParts(); const k = R.int(0, 2); const e = binExpr(k, A, B); return { type: 'term', prompt: 'Multipliziere mit einer binomischen Formel aus.', visual: big(e), expected: e, simplified: true, explain: `${FORM[k]}<br>${m(e + ' = ' + binSteps(k, A, B))}<br>${m('= ' + simp(e))}` }; },
      () => { const { A, B } = binParts(); const k = R.int(0, 2); const e = binExpr(k, A, B); const x = simp(e); return { type: 'term', prompt: 'Faktorisiere: Schreibe den Term als Produkt.', visual: big(x), expected: e, factored: true, solution: pretty(e), explain: `${FORM[k]} rückwärts: a = ${m(A)}, b = ${m(B)}.<br>${m(x + ' = ' + e)}` }; },
      () => { const { A, B } = binParts(); const k = R.int(0, 2); const e = binExpr(k, A, B); const x = simp(e); return { type: 'term', prompt: 'Faktorisiere mit einer binomischen Formel.', visual: big(x), expected: e, factored: true, solution: pretty(e), explain: `${FORM[k]} rückwärts: a = ${m(A)}, b = ${m(B)}.<br>${m(x + ' = ' + e)}` }; },
      () => { const { A, B } = binParts(); const k = R.int(0, 2); const e = binExpr(k, A, B); return mcFrom('Welche binomische Formel hilft hier?', FORM[k], FORM.filter((_, i) => i !== k), `${m(e)} passt zur ${FORM[k].split(':')[0]}.`, { visual: big(R.chance(0.5) ? e : simp(e)), optionStyle: 'wide' }); },
      () => {
        const n = R.int(2, 9), v = R.pick(['x', 'a']), minus = R.chance(0.5), s = minus ? '−' : '+';
        const e = `(${v} ${s} ${n})²`;
        return mcFrom('Welches Ergebnis ist richtig?', simp(e), [`${v}² ${s} ${n * n}`, `${v}² ${s} ${n}${v} ${s} ${n * n}`, `${v}² ${s} ${2 * n}${v} ${s} ${2 * n}`, `${v}² ${s} ${2 * n}${v} − ${n * n}`].map(pretty),
          `${m(e + ' = ' + v + '² ' + s + ' 2 · ' + n + v + ' + ' + n * n)} – das Mittelglied ${m('2ab')} darf nicht fehlen, und ${m('b²')} ist immer positiv.`, { visual: big(e) });
      },
    ],
  };

  // ---------- 3 · Klammerterme umformen ----------
  function klammerQ() {
    const t = R.int(0, 4);
    const a = R.int(2, 6), b = R.int(2, 5), c = R.nonZero(-6, 6), d = R.int(1, 5), n = R.int(1, 5);
    let e;
    if (t === 0) e = `${a}x − ${b}(${sumStr([[R.int(2, 4), 'x'], [c, '']])})`;
    else if (t === 1) e = `(x + ${n})² − (x − ${d})(x + ${d})`;
    else if (t === 2) e = `${b}(a − ${n})² + ${a}a`;
    else if (t === 3) e = `(x + ${n})(x − ${d}) − x(x + ${a})`;
    else e = `${a}y² − (y − ${n})²`;
    return { type: 'term', prompt: 'Vereinfache so weit wie möglich.', visual: big(e), expected: e, simplified: true,
      explain: `Erst die Klammern auflösen (Minusklammer, Ausmultiplizieren, binomische Formel), dann zusammenfassen:<br>${m(e + ' = ' + simp(e))}` };
  }
  const KL_RULE = [
    ['Welche Regel brauchst du bei 5 − (2x − 7) zuerst?', 'Minusklammer auflösen (Vorzeichen umdrehen)', ['Binomische Formel', 'Ausklammern', 'Pascal’sches Dreieck'], 'Vor der Klammer steht ein Minus – alle Vorzeichen in der Klammer drehen sich um.'],
    ['Welche Regel brauchst du bei (3a − 2)² zuerst?', 'Binomische Formel', ['Minusklammer auflösen (Vorzeichen umdrehen)', 'Ausklammern', 'Gleichartige Terme zusammenfassen'], 'Ein Binom zum Quadrat → 2. binomische Formel.'],
    ['Welche Regel brauchst du bei 4x(2x + 5) zuerst?', 'Ausmultiplizieren (Distributivgesetz)', ['Binomische Formel', 'Minusklammer auflösen (Vorzeichen umdrehen)', 'Pascal’sches Dreieck'], 'Ein Faktor vor der Klammer → jeden Summanden mit 4x multiplizieren.'],
    ['Welche Regel brauchst du bei (x + 4)(x − 4) zuerst?', 'Binomische Formel', ['Ausmultiplizieren jeder mit jedem ist falsch', 'Minusklammer auflösen (Vorzeichen umdrehen)', 'Ausklammern'], '3. binomische Formel: x² − 16. (Jeder mit jedem geht auch – nur länger.)'],
    ['Welche Regel brauchst du bei 6x² + 9x zuerst, wenn du ein Produkt willst?', 'Ausklammern', ['Binomische Formel', 'Minusklammer auflösen (Vorzeichen umdrehen)', 'Ausmultiplizieren (Distributivgesetz)'], 'Gemeinsamer Faktor 3x: 6x² + 9x = 3x(2x + 3).'],
  ];
  const KL_ERR = [
    ['3x − 4(3x + 2)', '−9x − 8', ['−9x + 8', '15x + 2', '−9x + 2'], 'Das Minus gehört zur 4: −4 · 3x = −12x und −4 · 2 = −8. Dann 3x − 12x = −9x.'],
    ['2 − (x − 5)', '7 − x', ['−3 − x', '−x − 3', '2 − x − 5'], 'Minusklammer: −(x − 5) = −x + 5, also 2 + 5 − x = 7 − x.'],
    ['(x + 1)² − x²', '2x + 1', ['1', 'x² + 1', '2x² + 2x + 1'], '(x + 1)² = x² + 2x + 1; minus x² bleibt 2x + 1.'],
    ['x(x − 3) − (x − 3)', 'x² − 4x + 3', ['x² − 2x − 3', 'x² − 3x − 3', 'x² − 4x − 3'], 'x² − 3x − x + 3 = x² − 4x + 3.'],
  ];
  const topic3 = {
    id: 3, emoji: '🧩', color: '#0ea5e9', title: 'Klammerterme umformen',
    goal: 'Ich kann verschiedene Arten von Klammertermen erkennen und vereinfachen bzw. umformen, z. B. Minusklammern, Ausmultiplizieren, binomische Formeln.',
    book: 'EdM8 S. 57, A. 13',
    learn: [
      { title: 'Welche Klammer ist das?', html: `<table class="nice-table"><tr><th>Du siehst …</th><th>Das tust du</th></tr>
        <tr><td>${m('− ( … )')}</td><td>Minusklammer: alle Vorzeichen umdrehen</td></tr><tr><td>${m('3x( … )')}</td><td>ausmultiplizieren</td></tr>
        <tr><td>${m('( … )( … )')}</td><td>jeder mit jedem – oder 3. binomische Formel</td></tr><tr><td>${m('( … )²')}</td><td>1. oder 2. binomische Formel</td></tr></table>` },
      { title: 'Schritt für Schritt', html: `<div class="law-box">${m('3x − 4(3x + 2)')}<br>${m('= 3x − 12x − 8')}<small>−4 mal jeden Summanden – das Minus wandert mit!</small>${m('= −9x − 8')}</div>
        <div class="law-box">${m('(x + 2)² − (x − 1)(x + 1)')}<br>${m('= x² + 4x + 4 − (x² − 1)')}<small>Binom in Klammern lassen, weil davor ein Minus steht!</small>${m('= x² + 4x + 4 − x² + 1 = 4x + 5')}</div>` },
    ],
    gens: [klammerQ, klammerQ, klammerQ, fromPool(KL_RULE), () => { const [e, ok, w, why] = R.pick(KL_ERR); return mcFrom('Welches Ergebnis ist richtig?', ok, w, why, { visual: big(e) }); }, TQ[6].gens[0], TQ[8].gens[0]],
  };

  // ---------- 4 · Quadratische Ergänzung ----------
  const topic4 = {
    id: 4, emoji: '🧱', color: '#10b981', title: 'Quadratische Ergänzung',
    goal: 'Ich kann Terme durch eine quadratische Ergänzung so ergänzen, dass man eine binomische Formel anwenden kann.',
    book: 'EdM8 S. 59, A. 6 b, e, g–i; A. 9',
    learn: [
      { title: 'Was fehlt zum Binom?', html: `<p>Bei ${m('a² + 2ab + b²')} gehören immer drei Teile zusammen. Fehlt einer, kannst du ihn ergänzen:</p>
        <div class="law-box">${m('x² + 6x + __')}<br>2ab = 6x mit a = x → b = 3 → es fehlt ${m('b² = 9')}<br>${m('x² + 6x + 9 = (x + 3)²')}</div>
        <p class="tip">💡 Merke: <b>Halbiere die Zahl vor x und quadriere sie.</b> ${m('x² + 10x')} → 10 : 2 = 5 → 5² = 25.</p>` },
      { title: 'Mit zwei Variablen', html: `<div class="law-box">${m('x² + 2xy + __')}<br>a = x, 2ab = 2xy → b = y → es fehlt ${m('y²')}</div>
        <div class="law-box">${m('4a² + __ + 9b²')}<br>a = 2a, b = 3b → Mittelglied ${m('2 · 2a · 3b = 12ab')} (oder −12ab)</div>` },
      { title: 'Ergänzer 🎲', html: '<div class="qe-demo"></div>', widget: 'qe' },
    ],
    gens: [
      () => { const h = R.nonZero(-9, 9), v = R.pick(['x', 'a', 'y']); const e = `${v}² ${h < 0 ? '−' : '+'} ${Math.abs(2 * h)}${v} + __`; return { type: 'num', prompt: 'Welche Zahl musst du ergänzen, damit eine binomische Formel entsteht?', visual: big(e), answer: h * h, explain: `Halbiere ${Math.abs(2 * h)}: ${Math.abs(h)}. Quadriere: ${h * h}.<br>${m(`${v}² ${h < 0 ? '−' : '+'} ${Math.abs(2 * h)}${v} + ${h * h} = (${v} ${h < 0 ? '−' : '+'} ${Math.abs(h)})²`)}` }; },
      () => { const h = R.int(2, 8) * R.sign(); const v = 'x'; return mcFrom(`Wie lautet das Binom zu ${m(`x² ${h < 0 ? '−' : '+'} ${Math.abs(2 * h)}x + ${h * h}`)}?`, pretty(`(x ${h < 0 ? '-' : '+'} ${Math.abs(h)})^2`), [`(x ${h < 0 ? '+' : '-'} ${Math.abs(h)})^2`, `(x ${h < 0 ? '-' : '+'} ${Math.abs(2 * h)})^2`, `(x + ${Math.abs(h)})(x - ${Math.abs(h)})`].map(pretty), `Halbe Zahl vor x: ${Math.abs(h)}, Vorzeichen übernehmen.`, { visual: '' }); },
      () => {
        const { A, B } = binParts(); const minus = R.chance(0.3);
        const full = simp(`(${A} ${minus ? '-' : '+'} ${B})^2`);
        const parts = full.replace(/ − /g, ' + −').split(' + ');
        const miss = R.pick([1, 2]);
        const shown = parts.map((p, i) => (i === miss ? '__' : p));
        const txt = shown.join(' + ').replace(/\+ −/g, '− ');
        const exp = parts[miss];
        const alt = miss === 1 ? (exp.startsWith('−') ? exp.slice(1) : '−' + exp) : null;
        return { type: 'term', prompt: 'Ergänze das fehlende Glied, sodass eine binomische Formel entsteht.', visual: big(txt), expected: exp, accept: alt ? [alt] : [], simplified: true, solution: exp + (alt ? ` (oder ${alt})` : ''),
          explain: `a = ${m(A)}, b = ${m(B)}: ${m(`${sq(A)} ${minus ? '−' : '+'} 2 · ${A} · ${B} + ${sq(B)}`)}${alt ? '<br>Beim Mittelglied passen + und − (1. oder 2. binomische Formel).' : ''}` };
      },
      () => { const y = R.pick(['y', 'b']); return { type: 'term', prompt: 'Ergänze mithilfe der quadratischen Ergänzung.', visual: big(`x² + 2x${y} + __`), expected: `${y}^2`, simplified: true, explain: `a = x und 2ab = 2x${y} → b = ${y}. Es fehlt ${m(y + '²')}: ${m(`x² + 2x${y} + ${y}² = (x + ${y})²`)}` }; },
      () => { const h = R.int(2, 9); return mcFrom(`Welche Ergänzung macht ${m(`x² + ${2 * h}x + __`)} zu einem Binom?`, String(h * h), [String(2 * h), String(4 * h * h), String(h), String(h * h * 2)], `${2 * h} : 2 = ${h}, ${h}² = ${h * h}.`); },
    ],
  };

  // ---------- 5 · Pascal'sches Dreieck ----------
  const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i; return Math.round(r); };
  const row = (n) => Array.from({ length: n + 1 }, (_, k) => choose(n, k));
  function triangle(nMax, hole) {
    let h = '<div class="pascal">';
    for (let n = 0; n <= nMax; n++) h += `<div class="prow"><span class="pn">n = ${n}</span>${row(n).map((v, k) => (hole && hole[0] === n && hole[1] === k ? '<b class="phole">?</b>' : `<span>${v}</span>`)).join('')}</div>`;
    return h + '</div>';
  }
  const PAS_TF = [
    ['Jede Zahl im Pascal’schen Dreieck ist die Summe der beiden Zahlen darüber.', true, 'So entsteht jede neue Zeile.'],
    ['Für (a + b)⁴ brauchst du die Zeile 1 4 6 4 1.', true, 'Die Zeile n = 4 liefert die Koeffizienten.'],
    ['Bei (a − b)³ sind alle Vorzeichen positiv.', false, 'Die Vorzeichen wechseln: a³ − 3a²b + 3ab² − b³.'],
    ['Die Hochzahlen von a werden von links nach rechts kleiner.', true, 'a³, a², a, 1 – und die von b werden größer.'],
    ['In jeder Zeile stehen am Rand immer Einsen.', true, 'Ganz links und ganz rechts steht immer 1.'],
  ];
  const topic5 = {
    id: 5, emoji: '🔺', color: '#f59e0b', title: 'Pascal’sches Dreieck',
    goal: 'Ich kann Terme mithilfe des Pascal’schen Dreiecks umformen.',
    book: 'EdM S. 61, A. 3',
    learn: [
      { title: 'So entsteht das Dreieck', html: `${triangle(5)}<p>Am Rand stehen Einsen. Jede andere Zahl ist die <b>Summe der beiden Zahlen darüber</b>: 1 + 3 = 4, 3 + 3 = 6.</p>` },
      { title: '(a + b)ⁿ ausmultiplizieren', html: `<p>Die Zeile n liefert die <b>Koeffizienten</b>. Die Hochzahl von a nimmt ab, die von b nimmt zu:</p>
        <div class="law-box">${m('(a + b)³ = 1a³ + 3a²b + 3ab² + 1b³')}<small>Zeile n = 3: 1 3 3 1</small></div>
        <div class="law-box">${m('(a − b)³ = a³ − 3a²b + 3ab² − b³')}<small>Bei Minus wechseln die Vorzeichen: + − + −</small></div>
        <div class="law-box">${m('(x + 2)³ = x³ + 3·x²·2 + 3·x·2² + 2³ = x³ + 6x² + 12x + 8')}<small>Zahlen mitpotenzieren!</small></div>` },
    ],
    gens: [
      () => { const n = R.int(3, 6), k = R.int(1, n - 1); return { type: 'num', prompt: 'Welche Zahl gehört an die Stelle des Fragezeichens?', visual: triangle(n, [n, k]), answer: choose(n, k), explain: `${choose(n - 1, k - 1)} + ${choose(n - 1, k)} = ${choose(n, k)} – die Summe der beiden Zahlen darüber.` }; },
      () => { const n = R.pick([3, 4]), minus = R.chance(0.4); const e = `(a ${minus ? '−' : '+'} b)${n === 3 ? '³' : '^4'}`; return { type: 'term', prompt: 'Multipliziere mithilfe des Pascal’schen Dreiecks aus.', visual: big(pretty(e)), expected: e, simplified: true, explain: `Zeile n = ${n}: ${row(n).join(' ')}${minus ? ', Vorzeichen abwechselnd' : ''}.<br>${m(simp(e))}` }; },
      () => { const c = R.int(1, 3), minus = R.chance(0.3); const e = `(x ${minus ? '−' : '+'} ${c})³`; return { type: 'term', prompt: 'Multipliziere aus.', visual: big(e), expected: e, simplified: true, explain: `Zeile 1 3 3 1, die Zahl mitpotenzieren:<br>${m(`x³ ${minus ? '−' : '+'} 3·x²·${c} + 3·x·${c}² ${minus ? '−' : '+'} ${c}³`)}<br>${m('= ' + simp(e))}` }; },
      () => { const n = R.int(3, 7); return mcFrom(`Welche Zeile brauchst du für ${m('(a + b)' + M.sup(n))}?`, row(n).join(' '), [row(n - 1).join(' '), row(n + 1).join(' '), row(n).map((v, i) => (i === 1 || i === n - 1 ? v + 1 : v)).join(' ')], `Für die Hochzahl ${n} brauchst du die Zeile n = ${n}.`); },
      () => { const n = R.int(4, 6), k = R.int(1, n - 1); return { type: 'num', prompt: `Welcher Koeffizient steht in ${m('(a + b)' + M.sup(n))} vor ${m('a' + (n - k > 1 ? M.sup(n - k) : '') + 'b' + (k > 1 ? M.sup(k) : ''))}?`, answer: choose(n, k), explain: `Zeile n = ${n}: ${row(n).join(' ')}. Bei b${k > 1 ? M.sup(k) : ''} ist es die ${k + 1}. Zahl: ${choose(n, k)}.` }; },
      fromPool(PAS_TF),
    ],
  };

  // ---------- 6 · Änderungsrate ----------
  const RATES = [-4, -3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3, 4, -5, 5];
  function ratePoints() {
    const mm = R.pick(RATES);
    let x1, x2;
    do { x1 = R.int(-3, 6); x2 = R.int(-3, 6); } while (x1 === x2 || ((x2 - x1) * mm) % 1 !== 0);
    const y1 = R.int(-3, 6), y2 = y1 + mm * (x2 - x1);
    return { x1, y1, x2, y2, mm };
  }
  const RATE_CTX = [
    (a, b, h) => [`Um ${8} Uhr ist es ${fmt(a)} °C, um ${8 + h} Uhr ${fmt(b)} °C.`, 'Wie groß ist die mittlere Änderungsrate in °C pro Stunde?', '°C pro Stunde'],
    (a, b, h) => [`Ein Wasserbecken enthält ${a * 10} Liter. Nach ${h} Minuten sind es ${b * 10} Liter.`, 'Wie viele Liter pro Minute ändert sich die Wassermenge im Mittel?', 'Liter pro Minute'],
    (a, b, h) => [`Eine Kerze ist ${a + 20} cm lang. Nach ${h} Stunden ist sie noch ${b + 20} cm lang.`, 'Wie groß ist die Änderungsrate in cm pro Stunde?', 'cm pro Stunde'],
  ];
  const RATE_MC = [
    ['Wie berechnet man die Änderungsrate zwischen P₁(x₁|y₁) und P₂(x₂|y₂)?', '(y₂ − y₁) : (x₂ − x₁)', ['(x₂ − x₁) : (y₂ − y₁)', '(y₂ + y₁) : (x₂ + x₁)', 'y₂ − y₁'], 'Differenzenquotient: Änderung von y geteilt durch Änderung von x.'],
    ['Was bedeutet eine negative Änderungsrate?', 'Die Werte nehmen ab.', ['Die Werte nehmen zu.', 'Die Werte bleiben gleich.', 'Man hat sich verrechnet.'], 'Negativ = es geht abwärts, z. B. eine Kerze wird kürzer.'],
    ['Was bedeutet eine Änderungsrate von 0?', 'Der Wert bleibt gleich.', ['Der Wert wird null.', 'Der Wert verdoppelt sich.', 'Der Wert fällt stark.'], 'Keine Änderung – der Graph verläuft waagerecht.'],
    ['Was beschreibt die Änderungsrate bei einem linearen Graphen?', 'Die Steigung der Geraden', ['Den Schnittpunkt mit der y-Achse', 'Die Länge der Geraden', 'Den größten y-Wert'], 'Bei einer Geraden ist die Änderungsrate überall gleich – die Steigung m.'],
  ];
  const topic6 = {
    id: 6, emoji: '📈', color: '#ef4444', title: 'Änderungsrate',
    goal: 'Ich kann die Änderungsrate zwischen zwei Punkten mithilfe des Differenzenquotienten berechnen.',
    book: 'AB „Die Sprache der Graphen – Änderungsraten bestimmen“ (vom 16.11.), S. 99, A. 1–3',
    learn: [
      { title: 'Der Differenzenquotient', html: `<div class="law-box">${m('Änderungsrate = (y₂ − y₁) : (x₂ − x₁)')}<small>„Wie stark ändert sich y, wenn x um 1 wächst?“</small></div>
        ${plot({ x: [-1, 6], y: [-1, 9], fns: [], tri: [1, 2, 4, 8], pts: [{ x: 1, y: 2, label: 'P₁(1|2)' }, { x: 4, y: 8, label: 'P₂(4|8)' }] })}
        <p>${m('(8 − 2) : (4 − 1) = 6 : 3 = 2')} – pro Schritt nach rechts geht es <b>2 nach oben</b>.</p>` },
      { title: 'Vorzeichen beachten', html: `<div class="law-box">P₁(3|3), P₂(2|8): ${m('(8 − 3) : (2 − 3) = 5 : (−1) = −5')}</div>
        <ul class="steps"><li><b>positiv</b> → steigt</li><li><b>negativ</b> → fällt</li><li><b>0</b> → bleibt gleich</li></ul>
        <p class="tip">💡 Immer beide Male in derselben Reihenfolge rechnen: erst Punkt 2, dann Punkt 1.</p>` },
      { title: 'Im Alltag', html: `<p>Änderungsraten haben eine <b>Einheit</b>:</p><div class="law-box">Um 8 Uhr 3 °C, um 12 Uhr 15 °C:<br>${m('(15 − 3) : (12 − 8) = 12 : 4 = 3')} → <b>3 °C pro Stunde</b></div>` },
    ],
    gens: [
      () => { const p = ratePoints(); return { type: 'num', prompt: `Berechne die Änderungsrate zwischen ${m(`P₁(${fmt(p.x1)}|${fmt(p.y1)})`)} und ${m(`P₂(${fmt(p.x2)}|${fmt(p.y2)})`)}.`, answer: p.mm, explain: `${m(`(${fmt(p.y2)} − ${wrap(fmt(p.y1))}) : (${fmt(p.x2)} − ${wrap(fmt(p.x1))}) = ${fmt(p.y2 - p.y1)} : ${wrap(fmt(p.x2 - p.x1))} = ${fmt(p.mm)}`)}` }; },
      () => { const p = ratePoints(); const lo = Math.min(p.y1, p.y2, 0) - 1, hi = Math.max(p.y1, p.y2, 0) + 1; return { type: 'num', prompt: 'Lies die Punkte ab und berechne die Änderungsrate.', visual: plot({ x: [Math.min(p.x1, p.x2, 0) - 1, Math.max(p.x1, p.x2, 0) + 1], y: [lo, hi], lines: [], tri: [p.x1, p.y1, p.x2, p.y2], pts: [{ x: p.x1, y: p.y1, label: 'P₁' }, { x: p.x2, y: p.y2, label: 'P₂' }] }), answer: p.mm, explain: `P₁(${fmt(p.x1)}|${fmt(p.y1)}), P₂(${fmt(p.x2)}|${fmt(p.y2)}): ${m(`${fmt(p.y2 - p.y1)} : ${wrap(fmt(p.x2 - p.x1))} = ${fmt(p.mm)}`)}` }; },
      () => { const h = R.pick([2, 3, 4]), mm = R.nonZero(-4, 4); const a = R.int(0, 10) + (mm < 0 ? -mm * h : 0), b = a + mm * h; /* nie negative Liter */ const [txt, q, unit] = R.pick(RATE_CTX)(a, b, h); const real = unit.startsWith('Liter') ? mm * 10 : mm; return { type: 'num', prompt: q, visual: scenario(txt), answer: real, explain: `(Endwert − Anfangswert) : Zeit = <b>${fmt(real)} ${unit}</b>${real < 0 ? ' – negativ, weil es weniger wird.' : '.'}` }; },
      () => { const a = R.int(1, 3), b = a + R.int(1, 3); return { type: 'num', prompt: `Wie groß ist die mittlere Änderungsrate von ${m('f(x) = x²')} zwischen ${m('x = ' + a)} und ${m('x = ' + b)}?`, visual: plot({ x: [-1, b + 1], y: [-1, b * b + 2], fns: [(x) => x * x], tri: [a, a * a, b, b * b], pts: [{ x: a, y: a * a }, { x: b, y: b * b }] }), answer: a + b, explain: `${m(`(${b * b} − ${a * a}) : (${b} − ${a}) = ${b * b - a * a} : ${b - a} = ${a + b}`)}` }; },
      fromPool(RATE_MC),
    ],
  };

  // ---------- 7 · Term aufstellen ----------
  const CTX = [
    () => { const L = R.pick([16, 18, 20, 24, 30]), h = R.pick([2, 3, 4]), r = R.pick([2, 3, 4, 5]); return { txt: `Eine Kerze ist zu Beginn ${L} cm lang und brennt in ${h} Stunden ${r * h} cm ab.`, b: L, mm: -r, x: 'Zeit in Stunden', y: 'Länge in cm', unitB: 'cm', unitM: 'cm pro Stunde' }; },
    () => { const G = R.pick([5, 8, 10, 12]), p = R.pick([2, 3, 4]); return { txt: `Ein Handyvertrag kostet ${G} € Grundgebühr im Monat und ${p} € für jedes zusätzliche Gigabyte.`, b: G, mm: p, x: 'Anzahl zusätzlicher Gigabyte', y: 'Kosten in €', unitB: '€', unitM: '€ pro GB' }; },
    () => { const V = R.pick([200, 300, 400, 500]), r = R.pick([10, 20, 25]); return { txt: `Aus einem Tank mit ${V} Litern Wasser werden pro Minute ${r} Liter abgepumpt.`, b: V, mm: -r, x: 'Zeit in Minuten', y: 'Wassermenge in Litern', unitB: 'Liter', unitM: 'Liter pro Minute' }; },
    () => { const G = R.pick([3, 4, 5]), p = R.pick([2, 3]); return { txt: `Eine Taxifahrt kostet ${G} € Grundpreis und ${p} € pro Kilometer.`, b: G, mm: p, x: 'gefahrene Kilometer', y: 'Preis in €', unitB: '€', unitM: '€ pro km' }; },
    () => { const s = R.pick([4, 5, 6]), w = R.pick([2, 3]); return { txt: `Eine Sonnenblume ist ${s} cm hoch und wächst jede Woche ${w} cm.`, b: s, mm: w, x: 'Zeit in Wochen', y: 'Höhe in cm', unitB: 'cm', unitM: 'cm pro Woche' }; },
    () => { const S = R.pick([20, 30, 40, 50]), w = R.pick([5, 10]); return { txt: `Mia hat ${S} € gespart und legt jede Woche ${w} € dazu.`, b: S, mm: w, x: 'Zeit in Wochen', y: 'Erspartes in €', unitB: '€', unitM: '€ pro Woche' }; },
  ];
  const termOf = (c) => `${c.b} ${c.mm < 0 ? '−' : '+'} ${Math.abs(c.mm) === 1 ? '' : Math.abs(c.mm)}x`;
  const topic7 = {
    id: 7, emoji: '🕯️', color: '#14b8a6', title: 'Term aufstellen',
    goal: 'Ich kann zu einer gegebenen Zuordnung einen passenden Term aufstellen, indem der Anfangsbestand und die Änderungsrate vorkommen.',
    book: 'AB „Die Sprache der Graphen – Termdarstellungen“ (vom 16.11.), S. 102, A. 3–5, 7–9',
    learn: [
      { title: 'Anfangsbestand + Änderungsrate · x', html: `<div class="law-box">${m('y = Anfangsbestand + Änderungsrate · x')}</div>
        <ul class="steps"><li><b>Anfangsbestand</b>: Wie viel ist es <b>zu Beginn</b> (bei x = 0)?</li><li><b>Änderungsrate</b>: Um wie viel ändert es sich <b>pro Einheit</b> (pro Stunde, pro km …)? Wird es weniger → <b>negativ</b>.</li></ul>` },
      { title: 'Beispiel: die Kerze 🕯️', html: `<div class="scenario">Eine Kerze ist zu Beginn 20 cm lang und brennt innerhalb der nächsten zwei Stunden 12 cm ab.</div>
        <ul class="steps"><li>Anfangsbestand: <b>20 cm</b></li><li>Änderungsrate: 12 cm in 2 h → ${m('−12 : 2 = −6')} cm pro Stunde</li></ul>
        <div class="law-box">${m('Länge = 20 − 6x')}<small>x = Zeit in Stunden</small></div>
        ${plot({ x: [-0.5, 4], y: [-2, 22], fns: [(x) => 20 - 6 * x], pts: [{ x: 0, y: 20, label: '(0|20)' }, { x: 2, y: 8, label: '(2|8)' }] })}` },
      { title: 'Was kann man damit rechnen?', html: `<ul class="steps"><li><b>Wert nach x Einheiten</b>: einsetzen. Nach 1,5 h: ${m('20 − 6 · 1,5 = 11')} cm</li><li><b>Wann ist ein Wert erreicht?</b> Gleichung lösen: ${m('20 − 6x = 0')} → ${m('x = 3⅓')} h</li></ul>` },
    ],
    gens: [
      () => { const c = R.pick(CTX)(); const t = termOf(c); return { type: 'term', prompt: `Gib einen Term an, der den Zusammenhang beschreibt. Verwende ${m('x')} für: ${c.x}.`, visual: scenario(c.txt), expected: t, simplified: false, solution: t, explain: `Anfangsbestand ${c.b} ${c.unitB}, Änderungsrate ${fmt(c.mm)} ${c.unitM}: ${m(c.y + ' = ' + t)}` }; },
      () => { const c = R.pick(CTX)(); const t = termOf(c); return mcFrom('Welcher Term beschreibt den Zusammenhang?', t, [`${Math.abs(c.mm)} ${c.mm < 0 ? '−' : '+'} ${c.b}x`, `${c.b} ${c.mm < 0 ? '+' : '−'} ${Math.abs(c.mm)}x`, `${c.b}x ${c.mm < 0 ? '−' : '+'} ${Math.abs(c.mm)}`], `Anfangsbestand ${c.b} steht allein, die Änderungsrate ${fmt(c.mm)} gehört zum x.`, { visual: scenario(c.txt + ` (x = ${c.x})`) }); },
      () => { const c = R.pick(CTX)(); const ask = R.chance(0.5); return { type: 'num', prompt: ask ? 'Wie groß ist der <b>Anfangsbestand</b>?' : 'Wie groß ist die <b>Änderungsrate</b> (mit Vorzeichen)?', visual: scenario(c.txt), answer: ask ? c.b : c.mm, explain: ask ? `Zu Beginn: ${c.b} ${c.unitB}.` : `Änderungsrate: ${fmt(c.mm)} ${c.unitM}${c.mm < 0 ? ' – negativ, weil es weniger wird' : ''}.` }; },
      () => { const c = R.pick(CTX)(); const x = R.int(2, 5); const val = c.b + c.mm * x; return { type: 'num', prompt: `Berechne den Wert für ${m('x = ' + x)}.`, visual: scenario(c.txt) + big('y = ' + termOf(c)), answer: val, explain: `${m(`${c.b} ${c.mm < 0 ? '−' : '+'} ${Math.abs(c.mm)} · ${x} = ${fmt(val)}`)} ${c.unitB}` }; },
      () => { const b = R.int(1, 6) * (R.chance(0.3) ? -1 : 1), mm = R.nonZero(-3, 3); const t = `${b} ${mm < 0 ? '−' : '+'} ${Math.abs(mm) === 1 ? '' : Math.abs(mm)}x`; return { type: 'term', prompt: 'Gib den Term der Geraden an (Anfangswert + Änderungsrate · x).', visual: plot({ x: [-1, 5], y: [Math.min(b, b + 4 * mm) - 2, Math.max(b, b + 4 * mm) + 2], fns: [(x) => b + mm * x], pts: [{ x: 0, y: b }, { x: 1, y: b + mm }] }), expected: t, simplified: false, solution: t, explain: `Bei x = 0 liest du ${fmt(b)} ab, pro Schritt nach rechts geht es ${fmt(mm)}: ${m('y = ' + t)}` }; },
      () => { const L = 20; return { type: 'term', prompt: `Eine Kerze ist zu Beginn 20 cm lang und brennt innerhalb der nächsten zwei Stunden 12 cm ab. Gib einen Term für die Länge an (${m('x')} = Zeit in Stunden).`, expected: `${L} - 6x`, simplified: false, solution: '20 − 6x', explain: 'Anfangsbestand 20 cm, Änderungsrate −12 : 2 = −6 cm pro Stunde → 20 − 6x. (Aufgabe vom Selbstdiagnosebogen)' }; },
    ],
  };

  // ---------- 8 · Funktion oder nicht? ----------
  function tableQ() {
    const isF = R.chance(0.5);
    const xs = R.shuffle([-2, -1, 0, 1, 2, 3, 4]).slice(0, 5);
    const rows = xs.map((x) => [x, R.int(-4, 9)]);
    if (isF) { if (R.chance(0.5)) rows[R.int(1, 4)][1] = rows[0][1]; }
    else { const i = R.int(1, 4); rows[i][0] = rows[0][0]; rows[i][1] = rows[0][1] + R.pick([1, 2, 3]); }
    const order = R.shuffle(rows);
    const tbl = `<table class="nice-table wtab"><tr><th>x</th>${order.map((r) => `<td>${fmt(r[0])}</td>`).join('')}</tr><tr><th>y</th>${order.map((r) => `<td>${fmt(r[1])}</td>`).join('')}</tr></table>`;
    return { type: 'mc', prompt: 'Ist diese Zuordnung eine <b>Funktion</b>?', visual: tbl, options: ['Ja, eine Funktion', 'Nein, keine Funktion'], correct: isF ? 0 : 1, optionStyle: 'tf',
      explain: isF ? 'Jeder x-Wert hat genau einen y-Wert. (Dass ein y-Wert doppelt vorkommt, ist erlaubt!)' : `Der x-Wert ${fmt(rows[0][0])} hat zwei verschiedene y-Werte – das darf bei einer Funktion nicht sein.` };
  }
  function arrowQ() {
    const kind = R.pick(['f', 'f', 'two', 'none']);
    const X = ['1', '2', '3', '4'], Y = ['a', 'b', 'c', 'd'];
    const arr = X.map((_, i) => [i, R.int(0, 3)]);
    if (kind === 'two') { const i = R.int(0, 3); arr.push([i, (arr[i][1] + R.int(1, 3)) % 4]); }
    if (kind === 'none') arr.splice(R.int(0, 3), 1);
    const isF = kind === 'f';
    return { type: 'mc', prompt: 'Ist die Zuordnung von <b>X</b> nach <b>Y</b> eine Funktion?', visual: arrows(X, Y, arr, ['X', 'Y']), options: ['Ja, eine Funktion', 'Nein, keine Funktion'], correct: isF ? 0 : 1, optionStyle: 'tf',
      explain: isF ? 'Von jedem Element in X geht <b>genau ein</b> Pfeil aus.' : kind === 'two' ? 'Von einem Element in X gehen <b>zwei</b> Pfeile aus.' : 'Ein Element in X hat <b>gar keinen</b> Pfeil – jedem x muss aber ein y zugeordnet sein.' };
  }
  const GRAPHS = [
    [true, 'eine steigende Gerade', (o) => plot(Object.assign(o, { fns: [(x) => 0.5 * x + 1] }))],
    [true, 'eine Parabel', (o) => plot(Object.assign(o, { fns: [(x) => 0.4 * x * x - 2] }))],
    [true, 'eine waagerechte Gerade', (o) => plot(Object.assign(o, { fns: [() => 2] }))],
    [false, 'ein Kreis', (o) => plot(Object.assign(o, { paths: [(sx, sy) => `<circle class="pf" cx="${sx(0)}" cy="${sy(0)}" r="${sx(3) - sx(0)}" fill="none"/>`] }))],
    [false, 'eine senkrechte Gerade', (o) => plot(Object.assign(o, { lines: [[2, -5, 2, 5]] }))],
    [false, 'eine liegende Parabel', (o) => plot(Object.assign(o, { paths: [(sx, sy) => { let d = ''; for (let y = -4.5; y <= 4.5; y += 0.1) d += (d ? 'L' : 'M') + sx(0.3 * y * y - 3).toFixed(1) + ' ' + sy(y).toFixed(1); return `<path class="pf" d="${d}"/>`; }] }))],
  ];
  const ALLTAG = [
    ['Jeder Person wird ihr Geburtsdatum zugeordnet.', true, 'Jede Person hat genau ein Geburtsdatum.'],
    ['Jedem Geburtsdatum wird eine Person zugeordnet, die an diesem Tag geboren ist.', false, 'An einem Tag sind viele Menschen geboren – ein Datum hätte mehrere Personen.'],
    ['Jeder Schülerin und jedem Schüler wird die Körpergröße zugeordnet.', true, 'Jeder Mensch hat (zu einem Zeitpunkt) genau eine Körpergröße.'],
    ['Jeder Zahl wird ihr Quadrat zugeordnet.', true, 'Zu jeder Zahl gibt es genau ein Quadrat. (Dass 2 und −2 beide 4 ergeben, ist erlaubt.)'],
    ['Jeder positiven Zahl werden die Zahlen zugeordnet, deren Quadrat sie ist (z. B. 9 → 3 und −3).', false, 'Der 9 werden zwei Zahlen zugeordnet: 3 und −3.'],
    ['Jedem Tag im November wird die Höchsttemperatur in Berlin zugeordnet.', true, 'An jedem Tag gibt es genau eine Höchsttemperatur.'],
    ['Jeder Mutter werden ihre Kinder zugeordnet.', false, 'Viele Mütter haben mehrere Kinder – dann gibt es mehrere Werte.'],
    ['Jedem Auto wird sein Kennzeichen zugeordnet.', true, 'Jedes zugelassene Auto hat genau ein Kennzeichen.'],
  ];
  const FUN_TF = [
    ['Bei einer Funktion wird jedem x-Wert genau ein y-Wert zugeordnet.', true, 'Das ist die Definition einer Funktion.'],
    ['Bei einer Funktion darf ein y-Wert mehrmals vorkommen.', true, 'Verschiedene x dürfen denselben y-Wert haben – z. B. f(x) = x²: f(2) = f(−2) = 4.'],
    ['Ein Kreis ist der Graph einer Funktion.', false, 'Eine senkrechte Linie schneidet den Kreis zweimal – zu einem x gehören zwei y-Werte.'],
    ['Wenn eine senkrechte Linie den Graphen höchstens einmal schneidet, ist es eine Funktion.', true, 'Das ist der „Senkrechten-Test“.'],
    ['Eine senkrechte Gerade ist der Graph einer Funktion.', false, 'Einem einzigen x-Wert werden unendlich viele y-Werte zugeordnet.'],
  ];
  const topic8 = {
    id: 8, emoji: '🔍', color: '#a855f7', title: 'Funktion oder nicht?',
    goal: 'Ich kann begründen, ob es sich bei einer gegebenen Zuordnung um eine Funktion handelt.',
    book: 'EdM S. 79–80, A. 5–7',
    learn: [
      { title: 'Was ist eine Funktion?', html: `<div class="law-box">Eine <b>Funktion</b> ordnet <b>jedem x-Wert genau einen y-Wert</b> zu.</div>
        <ul class="steps"><li>Ein x mit <b>zwei</b> y-Werten → <b>keine</b> Funktion</li><li>Ein x <b>ohne</b> y-Wert → <b>keine</b> Funktion</li><li>Zwei x mit <b>demselben</b> y → <b>erlaubt</b>!</li></ul>` },
      { title: 'Pfeildiagramm und Tabelle', html: `<div class="two-col"><div>${arrows(['1', '2', '3'], ['a', 'b'], [[0, 0], [1, 0], [2, 1]], ['x', 'y'])}<p class="c">✅ Funktion – von jedem x genau ein Pfeil</p></div>
        <div>${arrows(['1', '2', '3'], ['a', 'b'], [[0, 0], [0, 1], [1, 0], [2, 1]], ['x', 'y'])}<p class="c">❌ keine Funktion – von 1 gehen zwei Pfeile aus</p></div></div>
        <p>In einer <b>Wertetabelle</b>: Taucht ein x-Wert zweimal mit verschiedenen y-Werten auf → keine Funktion.</p>` },
      { title: 'Der Senkrechten-Test 📏', html: `<p>Fahre mit einer <b>senkrechten Linie</b> über den Graphen. Schneidet sie ihn irgendwo <b>mehr als einmal</b>, ist es keine Funktion.</p>
        <div class="two-col"><div>${plot({ x: [-4, 4], y: [-3, 5], fns: [(x) => 0.4 * x * x - 2] })}<p class="c">✅ Parabel: Funktion</p></div><div>${plot({ x: [-4, 4], y: [-4, 4], paths: [(sx, sy) => `<circle class="pf" cx="${sx(0)}" cy="${sy(0)}" r="${sx(3) - sx(0)}" fill="none"/>`], lines: [] })}<p class="c">❌ Kreis: keine Funktion</p></div></div>` },
    ],
    gens: [tableQ, arrowQ,
      () => { const [isF, name, draw] = R.pick(GRAPHS); return { type: 'mc', prompt: 'Ist das der Graph einer <b>Funktion</b>?', visual: draw({ x: [-5, 5], y: [-5, 5] }), options: ['Ja, eine Funktion', 'Nein, keine Funktion'], correct: isF ? 0 : 1, optionStyle: 'tf', explain: `Das ist ${name}. ${isF ? 'Jede senkrechte Linie schneidet den Graphen höchstens einmal.' : 'Eine senkrechte Linie schneidet den Graphen mehrmals – ein x hat mehrere y-Werte.'}` }; },
      () => { const [s, isF, why] = R.pick(ALLTAG); return { type: 'mc', prompt: 'Ist diese Zuordnung eine Funktion?', visual: `<div class="scenario statement">${s}</div>`, options: ['Ja, eine Funktion', 'Nein, keine Funktion'], correct: isF ? 0 : 1, optionStyle: 'tf', explain: why }; },
      () => mcFrom('Warum ist eine Zuordnung <b>keine</b> Funktion, wenn ein x-Wert zwei y-Werte hat?', 'Weil jedem x-Wert genau ein y-Wert zugeordnet sein muss.', ['Weil y-Werte nie doppelt vorkommen dürfen.', 'Weil x-Werte immer positiv sein müssen.', 'Weil der Graph sonst keine Gerade ist.'], 'Die Definition verlangt: zu jedem x genau ein y. Doppelte y-Werte sind dagegen erlaubt.', { optionStyle: 'wide' }),
      fromPool(FUN_TF),
    ],
  };

  // ---------- 9 · Wiederholung ----------
  function frac(n, d) { const g = gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? fmt(n) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`; }
  function fracQ() {
    // nur echte, gekürzte Brüche als Aufgabe (keine 2/2 oder 4/8)
    const properFrac = () => { const d = R.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]); let n; do { n = R.int(1, d - 1); } while (gcd(n, d) !== 1); return [n, d]; };
    const [a, b] = properFrac(), [c, d] = properFrac();
    const op = R.pick(['+', '−', '·', ':']);
    let n, dd;
    if (op === '+') { n = a * d + c * b; dd = b * d; } else if (op === '−') { n = a * d - c * b; dd = b * d; } else if (op === '·') { n = a * c; dd = b * d; } else { n = a * d; dd = b * c; }
    const right = frac(n, dd);
    const wrongs = op === '+' || op === '−' ? [frac(op === '+' ? a + c : a - c, b + d), frac(op === '+' ? a + c : a - c, b * d), frac(n + (n > 0 ? 1 : -1), dd)] : op === '·' ? [frac(a * d, b * c), frac(a + c, b + d), frac(a * c, b + d)] : [frac(a * c, b * d), frac(b * c, a * d), frac(a + d, b + c)];
    const rule = op === '+' || op === '−' ? 'Gleichnamig machen (Hauptnenner), dann nur die Zähler verrechnen.' : op === '·' ? 'Zähler mal Zähler, Nenner mal Nenner.' : 'Mit dem Kehrwert multiplizieren.';
    return mcFrom('Berechne und kürze.', right, wrongs, `${rule} Ergebnis: ${right}`, { visual: big(`${a}/${b} ${op} ${c}/${d}`) });
  }
  function eqQ() {
    const x = R.int(-6, 9), a = R.nonZero(-5, 7), c = R.nonZero(-4, 4);
    const a2 = a === c ? a + 2 : a; const b = R.int(-9, 9); const d = a2 * x + b - c * x;
    const left = sumStr([[a2, 'x'], [b, '']]), right = sumStr([[c, 'x'], [d, '']]);
    return { type: 'num', prompt: 'Löse die Gleichung. Gib x an.', visual: big(`${left} = ${right}`), answer: x, explain: `Alle x auf eine Seite, Zahlen auf die andere: ${m(`${fmt(a2 - c)}x = ${fmt(d - b)}`)} → ${m('x = ' + fmt(x))}` };
  }
  const topic9 = {
    id: 9, emoji: '🔁', color: '#f97316', title: 'Wiederholung',
    goal: 'Wiederholungsthemen, die auch in der Arbeit vorkommen können: Bruchrechnung, Rechnen mit rationalen Zahlen, Quadratzahlen, Lösen von Gleichungen.',
    book: 'bettermarks (laut Selbstdiagnosebogen)',
    learn: [
      { title: 'Brüche', html: `<table class="nice-table"><tr><td>+ / −</td><td>gleichnamig machen, Zähler verrechnen: ${m('1/2 + 1/3 = 3/6 + 2/6 = 5/6')}</td></tr><tr><td>·</td><td>Zähler · Zähler, Nenner · Nenner: ${m('2/3 · 3/4 = 6/12 = 1/2')}</td></tr><tr><td>:</td><td>mal Kehrwert: ${m('2/3 : 4/5 = 2/3 · 5/4 = 10/12 = 5/6')}</td></tr></table><p class="tip">Am Ende immer <b>kürzen</b>!</p>` },
      { title: 'Rationale Zahlen & Quadratzahlen', html: `<ul class="steps"><li>Gleiche Vorzeichen → plus: ${m('(−3) · (−4) = 12')}</li><li>Verschiedene Vorzeichen → minus: ${m('(−12) : 3 = −4')}</li><li>Minus minus wird plus: ${m('5 − (−2) = 7')}</li></ul>
        <p>Quadratzahlen bis 20² solltest du auswendig können: ${[11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((n) => `${n}² = ${n * n}`).join(' · ')}</p>` },
      { title: 'Gleichungen lösen', html: `<div class="law-box">${m('5x − 3 = 2x + 9')}<br>${m('| − 2x  →  3x − 3 = 9')}<br>${m('| + 3   →  3x = 12')}<br>${m('| : 3   →  x = 4')}</div><p class="tip">Probe: 5 · 4 − 3 = 17 und 2 · 4 + 9 = 17 ✔</p>` },
      { title: 'Tipps zum Üben (vom Bogen)', html: `<ul class="steps"><li>Plane jetzt schon, <b>wann</b> du was übst.</li><li>Lieber an <b>mehreren Tagen</b> ein paar Aufgaben als alles an einem Tag.</li><li>Fang mit den Themen an, in denen du <b>noch nicht so fit</b> bist.</li><li>Nicht immer nur die erste Aufgabe – <b>stell dich der Herausforderung</b>!</li><li>Nicht zu viele gleiche Aufgaben hintereinander – an <b>verschiedenen Tagen</b> wiederholen.</li></ul>` },
    ],
    gens: [fracQ, fracQ,
      () => { const a = R.nonZero(-9, 9), b = R.nonZero(-9, 9), c = R.nonZero(-9, 9); const val = a * b - c; return { type: 'num', prompt: 'Berechne.', visual: big(`${wrap(fmt(a))} · ${wrap(fmt(b))} − ${wrap(fmt(c))}`), answer: val, explain: `${m(`${fmt(a * b)} − ${wrap(fmt(c))} = ${fmt(val)}`)}` }; },
      () => { const n = R.int(11, 20); return R.chance(0.5) ? { type: 'num', prompt: `Berechne ${m(n + '²')}.`, answer: n * n, explain: `${n} · ${n} = ${n * n}` } : { type: 'num', prompt: `Welche positive Zahl ergibt quadriert ${m(String(n * n))}?`, answer: n, explain: `${n}² = ${n * n}` }; },
      eqQ, eqQ,
    ],
  };

  // Großer Mix für die Probe-Arbeit kommt aus allen Themen automatisch.
  const TOPICS = [topic1, topic2, topic3, topic4, topic5, topic6, topic7, topic8, topic9];

  // ---------- Lern-Widgets ----------
  const S = () => root.Sound, FX = () => root.FX;
  const WIDGETS = {
    binom(el) {
      const box = el.querySelector('.binom-demo');
      const show = () => {
        const { A, B } = binParts(); const k = R.int(0, 2); const e = binExpr(k, A, B);
        box.innerHTML = `${big(e)}<div class="row-btns" data-silent><button class="btn small" data-s>👉 Lösung Schritt für Schritt</button><button class="btn small ghost" data-n>🎲 Neues Binom</button></div><div class="steps-out"></div>`;
        box.querySelector('[data-s]').addEventListener('click', () => {
          box.querySelector('.steps-out').innerHTML = `<div class="law-box">${FORM[k]}<br>a = ${m(A)}, b = ${m(B)}<br>${m('= ' + binSteps(k, A, B))}<br>${m('= ' + simp(e))}</div>`;
          S().play('correct'); FX().pop(box.querySelector('.steps-out'));
        });
        box.querySelector('[data-n]').addEventListener('click', () => { S().play('swoosh'); show(); });
      };
      show();
    },
    qe(el) {
      const box = el.querySelector('.qe-demo');
      const show = () => {
        const h = R.int(1, 9) * R.sign();
        box.innerHTML = `${big(`x² ${h < 0 ? '−' : '+'} ${Math.abs(2 * h)}x + __`)}<div class="row-btns" data-silent><button class="btn small" data-s>✨ Ergänzen</button><button class="btn small ghost" data-n>🎲 Neue Aufgabe</button></div><div class="steps-out"></div>`;
        box.querySelector('[data-s]').addEventListener('click', () => {
          box.querySelector('.steps-out').innerHTML = `<div class="law-box">${Math.abs(2 * h)} : 2 = ${Math.abs(h)} → ${Math.abs(h)}² = ${h * h}<br>${m(`x² ${h < 0 ? '−' : '+'} ${Math.abs(2 * h)}x + ${h * h} = (x ${h < 0 ? '−' : '+'} ${Math.abs(h)})²`)}</div>`;
          S().play('correct'); FX().pop(box.querySelector('.steps-out'));
        });
        box.querySelector('[data-n]').addEventListener('click', () => { S().play('swoosh'); show(); });
      };
      show();
    },
  };

  // ---------- Glossar & Fragen-Knöpfe ----------
  const GLOSSAR = [
    ['Binom', 'Summe oder Differenz aus zwei Gliedern, z. B. (a + b).'],
    ['1. binomische Formel', '(a + b)² = a² + 2ab + b²'], ['2. binomische Formel', '(a − b)² = a² − 2ab + b²'], ['3. binomische Formel', '(a + b)(a − b) = a² − b²'],
    ['Faktorisieren', 'Eine Summe als Produkt schreiben, z. B. x² + 6x + 9 = (x + 3)².'],
    ['Quadratische Ergänzung', 'Das fehlende Glied ergänzen, damit eine binomische Formel entsteht.'],
    ['Pascal’sches Dreieck', 'Zahlendreieck: Jede Zahl ist die Summe der beiden darüber. Zeile n liefert die Koeffizienten von (a + b)ⁿ.'],
    ['Koeffizient', 'Die Zahl vor einer Variablen, z. B. 3 in 3a²b.'],
    ['Änderungsrate', 'Wie stark sich y ändert, wenn x um 1 wächst.'],
    ['Differenzenquotient', '(y₂ − y₁) : (x₂ − x₁) – berechnet die mittlere Änderungsrate zwischen zwei Punkten.'],
    ['Anfangsbestand', 'Der Wert zu Beginn (bei x = 0).'],
    ['Zuordnung', 'Vorschrift, die Werten aus einer Menge Werte aus einer anderen Menge zuordnet.'],
    ['Funktion', 'Zuordnung, bei der jedem x-Wert genau ein y-Wert zugeordnet wird.'],
    ['Senkrechten-Test', 'Schneidet jede senkrechte Linie den Graphen höchstens einmal, ist es eine Funktion.'],
    ['Wertetabelle', 'Tabelle mit zusammengehörigen x- und y-Werten.'],
    ['Pfeildiagramm', 'Darstellung einer Zuordnung mit Pfeilen von x- zu y-Werten.'],
    ['Steigung', 'Die (konstante) Änderungsrate einer Geraden.'],
    ['Mittelglied', 'Das Glied 2ab in a² + 2ab + b² – wird beim Ausmultiplizieren oft vergessen.'],
    ['Ausmultiplizieren', 'Ein Produkt mit Klammern in eine Summe verwandeln: 3(x + 2) = 3x + 6.'],
    ['Ausklammern', 'Einen gemeinsamen Faktor vor die Klammer ziehen: 6x + 9 = 3(2x + 3).'],
    ['Hauptnenner', 'Kleinster gemeinsamer Nenner, um Brüche gleichnamig zu machen.'],
    ['Kehrwert', 'Zähler und Nenner vertauscht: Kehrwert von 3/4 ist 4/3.'],
    ['Quadratzahl', 'Eine Zahl mal sich selbst: 13² = 169.'],
    ['Äquivalenzumformung', 'Auf beiden Seiten einer Gleichung dasselbe rechnen – die Lösung bleibt gleich.'],
    ['Probe', 'Die Lösung in die Gleichung einsetzen und prüfen, ob beide Seiten gleich sind.'],
  ];
  const FAQ = {
    1: [['Wie fasse ich Terme zusammen?', 'Nur gleichartige Terme (gleiche Variablen, gleiche Hochzahlen) – die Zahlen davor addieren oder subtrahieren.'], ['Was mache ich bei einer Minusklammer?', 'Klammer weglassen und jedes Vorzeichen darin umdrehen.']],
    2: [['Wie lauten die binomischen Formeln?', '(a + b)² = a² + 2ab + b²\n(a − b)² = a² − 2ab + b²\n(a + b)(a − b) = a² − b²'], ['Warum ist (x + 3)² nicht x² + 9?', 'Weil (x + 3)² = (x + 3)(x + 3) ist – jeder mit jedem ergibt das Mittelglied 2 · x · 3 = 6x.'], ['Wie faktorisiere ich?', 'Suche zwei Quadrate (a² und b²). Gibt es ein Mittelglied 2ab → 1./2. Formel, sonst bei a² − b² die 3. Formel.']],
    3: [['Was mache ich zuerst?', 'Erst alle Klammern auflösen (Minusklammer, Ausmultiplizieren, binomische Formel), dann gleichartige Terme zusammenfassen.'], ['Warum bleibt das Binom in Klammern, wenn davor ein Minus steht?', 'Weil das Minus für das ganze Ergebnis gilt: −(x − 1)(x + 1) = −(x² − 1) = −x² + 1.']],
    4: [['Wie finde ich die quadratische Ergänzung?', 'Bei x² + bx: Halbiere b und quadriere das Ergebnis. x² + 8x → 4² = 16.'], ['Was, wenn das Mittelglied fehlt?', 'Berechne 2ab. Bei 4a² + __ + 9b²: 2 · 2a · 3b = 12ab.']],
    5: [['Wie entsteht das Pascal’sche Dreieck?', 'Am Rand stehen Einsen. Jede andere Zahl ist die Summe der beiden Zahlen darüber.'], ['Wie multipliziere ich (a + b)⁴ aus?', 'Zeile 1 4 6 4 1: a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴.'], ['Was ändert sich bei (a − b)ⁿ?', 'Die Vorzeichen wechseln: +, −, +, − …']],
    6: [['Wie berechne ich die Änderungsrate?', '(y₂ − y₁) : (x₂ − x₁). Beispiel: P₁(3|3), P₂(2|8): (8 − 3) : (2 − 3) = −5.'], ['Was bedeutet ein negatives Ergebnis?', 'Die Werte nehmen ab – der Graph fällt.']],
    7: [['Wie stelle ich den Term auf?', 'y = Anfangsbestand + Änderungsrate · x. Wird es weniger, ist die Änderungsrate negativ.'], ['Wie geht die Kerzen-Aufgabe?', '20 cm zu Beginn, 12 cm in 2 h → −6 cm pro Stunde → 20 − 6x.']],
    8: [['Was ist eine Funktion?', 'Eine Zuordnung, die jedem x-Wert genau einen y-Wert zuordnet.'], ['Woran erkenne ich am Graphen eine Funktion?', 'Senkrechten-Test: Jede senkrechte Linie schneidet den Graphen höchstens einmal.'], ['Darf ein y-Wert doppelt vorkommen?', 'Ja! Nur ein x-Wert darf nicht zwei verschiedene y-Werte haben.']],
    9: [['Wie addiere ich Brüche?', 'Gleichnamig machen (Hauptnenner), Zähler addieren, Nenner behalten, kürzen.'], ['Wie löse ich eine Gleichung?', 'Auf beiden Seiten dasselbe rechnen, bis x allein steht. Am Ende die Probe machen.']],
  };
  function glossaryPage(main) { root.Glossary.page(main, GLOSSAR, 'Alle Fachbegriffe zu Termen und Funktionen.'); }

  root.FnTopics = { list: TOPICS, widgets: WIDGETS, FAQ, glossaryPage, _h: { plot, arrows, choose, binParts, binExpr } };
})(window);
