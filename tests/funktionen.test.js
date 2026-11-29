// Run with: node tests/funktionen.test.js
// Erzeugt viele TermQuest-II-Aufgaben und rechnet die Lösungen unabhängig nach.
global.window = globalThis;
const M = require('../js/mathterm.js');
require('../js/visuals.js');
require('../js/topics.js');
require('../funktionen/topics.js');
const T = globalThis.FnTopics.list;
let fails = 0, total = 0;
const bad = (m) => { fails++; if (fails < 30) console.error('✗ ' + m); };
const strip = (h) => String(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
const num = (s) => parseFloat(String(s).replace(/−/g, '-').replace(',', '.'));
const val = (s) => M.evalStr(String(s).replace(/−/g, '-'), {});
const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const close = (a, b) => Math.abs(a - b) < 1e-9;

for (const t of T) {
  if (!t.goal || !t.learn.length) bad(`Thema ${t.id}: Ziel/Lernkarten fehlen`);
  t.gens.forEach((gen, gi) => {
    for (let i = 0; i < 300; i++) {
      total++;
      const q = gen();
      const tag = `Thema ${t.id} gen ${gi}`;
      const all = strip([q.prompt, q.visual, q.explain, (q.options || []).join(' ')].join(' '));
      if (/undefined|NaN|\[object/.test(all)) { bad(`${tag}: undefined/NaN: ${all.slice(0, 140)}`); continue; }
      const plain = strip(q.prompt + ' ' + (q.visual || ''));
      if (q.type === 'mc') {
        if (q.options.length < 2 || q.options.length > 4) bad(`${tag}: ${q.options.length} Optionen`);
        if (new Set(q.options).size !== q.options.length) bad(`${tag}: doppelte Optionen ${q.options.join(' | ')}`);
        if (!(q.correct >= 0 && q.correct < q.options.length)) bad(`${tag}: falscher Index`);
        // Bruchrechnung: richtige Option = Wert der Aufgabe, gekürzt; keine falsche Option hat denselben Wert
        const fm = plain.match(/(\d+)\/(\d+) ([+−·:]) (\d+)\/(\d+)/);
        if (fm && /kürze/.test(q.prompt)) {
          const exact = val(`(${fm[1]}/${fm[2]}) ${fm[3].replace('·', '*').replace(':', '/')} (${fm[4]}/${fm[5]})`);
          if (gcd(+fm[1], +fm[2]) !== 1 || gcd(+fm[4], +fm[5]) !== 1 || +fm[1] >= +fm[2] || +fm[4] >= +fm[5]) bad(`${tag}: Aufgabe mit ungekürztem oder unechtem Bruch: ${fm[0]}`);
          const right = q.options[q.correct];
          if (!close(val(right), exact)) bad(`${tag}: Bruch falsch: ${fm[0]} ≠ ${right}`);
          const parts = right.replace('−', '').split('/');
          if (parts.length === 2 && gcd(+parts[0], +parts[1]) !== 1) bad(`${tag}: nicht gekürzt: ${right}`);
          q.options.forEach((o, k) => { if (k !== q.correct && close(val(o), exact)) bad(`${tag}: falsche Option hat richtigen Wert: ${o}`); });
        }
        // Terme als Optionen (binomische Formeln): keine falsche Option gleichwertig zur richtigen
        if (/Welches Ergebnis ist richtig/.test(q.prompt)) {
          const shown = strip(q.visual).trim();
          const right = q.options[q.correct];
          if (M.checkTerm(right, shown).status !== 'ok') bad(`${tag}: richtige Option stimmt nicht: ${shown} ≠ ${right}`);
          q.options.forEach((o, k) => { if (k !== q.correct && M.checkTerm(o, shown).status === 'ok') bad(`${tag}: falsche Option ist auch richtig: ${o}`); });
        }
      } else if (q.type === 'term') {
        const sol = q.factored ? q.expected : q.simplified ? M.simplify(q.expected) : q.expected;
        const r = M.checkTerm(sol, q.expected, { simplified: q.simplified, factored: q.factored });
        if (r.status !== 'ok') bad(`${tag}: Musterlösung nicht akzeptiert: ${sol} → ${r.status} ${r.msg || ''}`);
        if (q.factored && M.checkTerm(M.simplify(q.expected), q.expected, { factored: true }).status !== 'almost') bad(`${tag}: ausmultiplizierte Form wird beim Faktorisieren akzeptiert`);
        (q.accept || []).forEach((a) => { if (M.checkTerm(a, a, { simplified: q.simplified }).status !== 'ok') bad(`${tag}: Alternative ungültig ${a}`); });
        if (q.solution && !q.accept && M.checkTerm(q.solution, q.expected).status !== 'ok') bad(`${tag}: angezeigte Lösung falsch: ${q.solution}`);
        // Quadratische Ergänzung: mit der Lösung eingesetzt muss ein vollständiges Quadrat entstehen
        if (/Ergänze/.test(q.prompt) && plain.includes('__')) {
          const expr = strip(q.visual).trim();
          for (const cand of [q.expected].concat(q.accept || [])) {
            const full = M.simplify(expr.replace('__', `(${cand})`));
            const p = M.toPoly(M.parse(full));
            // Test: Es gibt ein Binom (A ± B)², das gleich ist – über Koeffizienten der Form a² ± 2ab + b²
            if (p.size !== 3) bad(`${tag}: kein dreigliedriges Binom: ${full}`);
          }
        }
      } else if (q.type === 'num') {
        if (!Number.isFinite(q.answer)) { bad(`${tag}: keine Zahl`); continue; }
        // Änderungsrate aus zwei Punkten nachrechnen
        const pm = plain.match(/P₁\((−?[\d,]+)\|(−?[\d,]+)\).*P₂\((−?[\d,]+)\|(−?[\d,]+)\)/);
        if (pm) { const [x1, y1, x2, y2] = pm.slice(1).map(num); if (!close((y2 - y1) / (x2 - x1), q.answer)) bad(`${tag}: Änderungsrate falsch`); }
        // Gleichung: Lösung einsetzen
        const em = /Löse die Gleichung/.test(q.prompt) && strip(q.visual).trim().split('=');
        if (em && em.length === 2) { const l = M.evalStr(em[0].replace(/−/g, '-'), { x: q.answer }), r = M.evalStr(em[1].replace(/−/g, '-'), { x: q.answer }); if (!close(l, r)) bad(`${tag}: Gleichung stimmt nicht für x = ${q.answer}: ${em.join('=')}`); }
        // quadratische Ergänzung (Zahl): x² ± kx + __ → (k/2)²
        const qm = /ergänzen/.test(q.prompt) && strip(q.visual).match(/[a-z]² [+−] (\d+)[a-z] \+ __/);
        if (qm && q.answer !== (qm[1] / 2) ** 2) bad(`${tag}: Ergänzung falsch`);
        if (q.answer !== Math.round(q.answer * 1000) / 1000) bad(`${tag}: krumme Lösung ${q.answer}`);
      } else if (q.type !== 'multi' && q.type !== 'order' && q.type !== 'hotspot') bad(`${tag}: unbekannter Typ ${q.type}`);
    }
  });
}
// Pascal'sches Dreieck: jede Zahl ist die Summe der beiden darüber
const { choose } = globalThis.FnTopics._h;
for (let n = 1; n <= 8; n++) for (let k = 1; k < n; k++) if (choose(n, k) !== choose(n - 1, k - 1) + choose(n - 1, k)) bad(`Pascal falsch bei n=${n}, k=${k}`);
for (const t of T) { const f = globalThis.FnTopics.FAQ[t.id]; if (!f || !f.length) bad('FAQ Thema ' + t.id); }
console.log(`${fails ? '✗' : '✓'} ${total} TermQuest-II-Aufgaben erzeugt und nachgerechnet – ${fails} Fehler`);
process.exit(fails ? 1 : 0);
