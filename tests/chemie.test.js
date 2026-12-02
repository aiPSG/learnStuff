// Run with: node tests/chemie.test.js
// Erzeugt viele ChemQuest-Aufgaben und prüft Stimmigkeit und Fachdaten.
global.window = globalThis;
require('../js/visuals.js');
require('../chemie/draw.js');
require('../chemie/topics.js');
const T = globalThis.ChemTopics.list, C = globalThis.ChemTopics._check, D = globalThis.ChemDraw;
let fails = 0, total = 0;
const bad = (m) => { fails++; if (fails < 30) console.error('✗ ' + m); };
const strip = (h) => String(h).replace(/<[^>]+>/g, ' ');

// Teilchenbilder: Teilchen dürfen sich nie überlappen
for (let i = 0; i < 300; i++) for (const st of ['fest', 'fluessig', 'gas']) {
  const svg = D.particles(st, { still: true });
  const pts = [...svg.matchAll(/cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map((m) => [+m[1], +m[2], +m[3]]);
  for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) if (Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1]) < pts[a][2] * 2 - 0.01) { bad(`Teilchen überlappen im Zustand ${st}`); a = pts.length; break; }
  if (st === 'fluessig' && pts.length < 16) bad('zu wenige Teilchen in der Flüssigkeit: ' + pts.length);
}

// Fachdaten
C.SUBST.forEach(([n, m, b]) => { if (!(m < b)) bad(`${n}: Schmelztemperatur ${m} nicht unter Siedetemperatur ${b}`); });
if (C.GHS.length !== 9 || new Set(C.GHS.map((g) => g[0])).size !== 9) bad('Es müssen genau 9 verschiedene GHS-Piktogramme sein');
C.GHS.forEach((g) => { if (!/polygon/.test(D.ghs(g[0])) || D.ghs(g[0]).length < 200) bad('Piktogramm fehlt: ' + g[0]); });
[[-10, 0, 100, 'fest'], [50, 0, 100, 'flüssig'], [150, 0, 100, 'gasförmig'], [20, -114, 78, 'flüssig'], [-190, -219, -183, 'flüssig'], [-170, -219, -183, 'gasförmig']].forEach(([t, m, b, e]) => { if (C.stateAt(m, b, t) !== e) bad(`Zustand bei ${t} °C falsch`); });

for (const t of T) {
  if (!t.goal || !t.learn.length) bad(`Thema ${t.id}: Ziel/Lernkarten fehlen`);
  t.gens.forEach((gen, gi) => {
    for (let i = 0; i < 300; i++) {
      total++;
      const q = gen();
      const tag = `Thema ${t.id} gen ${gi}`;
      const all = strip([q.prompt, q.visual, q.explain, (q.options || []).join(' '), (q.items || []).join(' ')].join(' '));
      if (/undefined|NaN|\[object/.test(all)) { bad(`${tag}: undefined/NaN: ${all.slice(0, 120)}`); continue; }
      if (q.type === 'mc') {
        if (q.options.length < 2 || q.options.length > 4) bad(`${tag}: ${q.options.length} Optionen`);
        if (new Set(q.options).size !== q.options.length) bad(`${tag}: doppelte Optionen`);
        if (!(q.correct >= 0 && q.correct < q.options.length)) bad(`${tag}: falscher Index`);
      } else if (q.type === 'multi') {
        if (!q.correct.length || q.correct.length === q.options.length) bad(`${tag}: Mehrfachauswahl ohne echte Wahl`);
        if (new Set(q.options).size !== q.options.length) bad(`${tag}: doppelte Optionen`);
      } else if (q.type === 'order') {
        if (q.items.length < 3 || new Set(q.items).size !== q.items.length) bad(`${tag}: Reihenfolge ungültig`);
      } else if (q.type === 'hotspot') {
        const n = (q.svg.match(new RegExp(`data-part="${q.answer}"`, 'g')) || []).length;
        if (n !== 1) bad(`${tag}: Lösung ${q.answer} ${n}× im Bild`);
      } else if (q.type === 'num') {
        if (!Number.isFinite(q.answer)) bad(`${tag}: keine Zahl`);
        if (q.visual && /class="curve"/.test(q.visual) && !new RegExp(`>${String(q.answer).replace('-', '−')}</text>`).test(q.visual)) bad(`${tag}: Antwort ${q.answer} liegt nicht auf einer beschrifteten Linie`);
      } else if (q.type === 'sliders') {
        q.sliders.forEach((sl, k) => {
          if (sl.answer < sl.min || sl.answer > sl.max) bad(`${tag}: Lösung außerhalb des Reglers`);
          if (Math.abs(((sl.answer - sl.min) / sl.step) % 1) > 1e-9) bad(`${tag}: Lösung nicht im Raster`);
          if (k === 0 && q.sliders.every((x) => x.start === x.answer)) bad(`${tag}: Regler stehen schon richtig`);
        });
        if (!/<svg/.test(q.render(q.sliders.map((s) => s.answer)))) bad(`${tag}: Zeichnung fehlt`);
      } else if (q.type !== 'write') bad(`${tag}: unbekannter Typ ${q.type}`);
    }
  });
}
for (const t of T) { const f = globalThis.ChemTopics.FAQ[t.id]; if (!f || !f.length) bad('FAQ Thema ' + t.id); }
console.log(`${fails ? '✗' : '✓'} ${total} ChemQuest-Aufgaben erzeugt und geprüft – ${fails} Fehler`);
process.exit(fails ? 1 : 0);
