// Run with: node tests/franzoesisch.test.js
// 1) Konjugation gegen bekannte, richtige Formen prüfen.  2) Viele Aufgaben erzeugen und prüfen.
global.window = globalThis;
require('../js/visuals.js');
require('../franzoesisch/grammar.js');
const G = globalThis.FrGrammar;
let fails = 0, total = 0;
const bad = (m) => { fails++; if (fails < 40) console.error('✗ ' + m); };
const P = (s) => G.PERS.find((p) => p[0] === s);
const eqSet = (got, exp, label) => { const a = [].concat(got).sort().join(' | '), b = [].concat(exp).sort().join(' | '); if (a !== b) bad(`${label}: ${a}  ≠  ${b}`); };

// passé composé
eqSet(G.pc(P('je'), 'regarder'), ["j'ai regardé"], 'pc je regarder');
eqSet(G.pc(P('nous'), 'faire'), ['nous avons fait'], 'pc nous faire');
eqSet(G.pc(P('elle'), 'aller'), ['elle est allée'], 'pc elle aller');
eqSet(G.pc(P('ils'), 'partir'), ['ils sont partis'], 'pc ils partir');
eqSet(G.pc(P('elles'), 'venir'), ['elles sont venues'], 'pc elles venir');
eqSet(G.pc(P('je'), 'arriver'), ['je suis arrivé', 'je suis arrivée'], 'pc je arriver');
eqSet(G.pc(P('Léa et Emma'), 'rester'), ['Léa et Emma sont restées'], 'pc Léa et Emma rester');
eqSet(G.pc(P('tu'), 'prendre'), ['tu as pris'], 'pc tu prendre');
eqSet(G.pc(P('vous'), 'boire'), ['vous avez bu'], 'pc vous boire');
eqSet(G.pc(P('il'), 'être'), ['il a été'], 'pc il être');
eqSet(G.pc(P('on'), 'voir'), ['on a vu'], 'pc on voir');
// imparfait
eqSet(G.imp(P('je'), 'être'), ["j'étais"], 'imp je être');
eqSet(G.imp(P('nous'), 'manger'), ['nous mangions'], 'imp nous manger');
eqSet(G.imp(P('il'), 'manger'), ['il mangeait'], 'imp il manger');
eqSet(G.imp(P('je'), 'commencer'), ['je commençais'], 'imp je commencer');
eqSet(G.imp(P('vous'), 'commencer'), ['vous commenciez'], 'imp vous commencer');
eqSet(G.imp(P('ils'), 'faire'), ['ils faisaient'], 'imp ils faire');
eqSet(G.imp(P('nous'), 'voir'), ['nous voyions'], 'imp nous voir');
eqSet(G.imp(P('tu'), 'boire'), ['tu buvais'], 'imp tu boire');
eqSet(G.imp(P('je'), 'aller'), ["j'allais"], 'imp je aller');
eqSet(G.imp(P('je'), 'habiter'), ["j'habitais"], 'imp je habiter');
eqSet(G.imp(P('elles'), 'finir'), ['elles finissaient'], 'imp elles finir');
eqSet(G.imp(P('vous'), 'avoir'), ['vous aviez'], 'imp vous avoir');
eqSet(G.imp(P('je'), 'écrire'), ["j'écrivais"], 'imp je écrire');
eqSet(G.imp(P('nous'), 'nager'), ['nous nagions'], 'imp nous nager');
eqSet(G.imp(P('tu'), 'nager'), ['tu nageais'], 'imp tu nager');
eqSet(G.imp(P('il'), 'prendre'), ['il prenait'], 'imp il prendre');

if (typeof globalThis.FrTopics === 'undefined') { try { require('../franzoesisch/topics.js'); } catch (e) { if (!/Cannot find module/.test(e.message)) throw e; } }
const T = globalThis.FrTopics ? globalThis.FrTopics.list : [];
const strip = (h) => String(h).replace(/<[^>]+>/g, ' ');
for (const t of T) {
  if (!t.goal || !t.learn.length) bad(`Thema ${t.id}: Ziel/Lernkarten fehlen`);
  t.gens.forEach((gen, gi) => {
    for (let i = 0; i < 300; i++) {
      total++;
      const q = gen();
      const tag = `Thema ${t.id} gen ${gi}`;
      const all = strip([q.prompt, q.visual, q.explain, (q.options || []).join(' '), (q.items || []).join(' '), (q.answers || []).join(' ')].join(' '));
      if (/undefined|NaN|\[object/.test(all)) { bad(`${tag}: undefined/NaN: ${all.slice(0, 140)}`); continue; }
      if (/  /.test((q.answers || []).join('|') + (q.options || []).join('|'))) bad(`${tag}: doppeltes Leerzeichen`);
      if (q.type === 'mc') {
        if (q.options.length < 2 || q.options.length > 4) bad(`${tag}: ${q.options.length} Optionen`);
        if (new Set(q.options).size !== q.options.length) bad(`${tag}: doppelte Optionen: ${q.options.join(' | ')}`);
        if (!(q.correct >= 0 && q.correct < q.options.length)) bad(`${tag}: falscher Index`);
      } else if (q.type === 'text') {
        if (!q.answers || !q.answers.length || q.answers.some((a) => !a.trim())) bad(`${tag}: keine Lösung`);
      } else if (q.type === 'multi') {
        if (!q.correct.length || q.correct.length === q.options.length) bad(`${tag}: Mehrfachauswahl ohne echte Wahl`);
      } else if (q.type === 'order') {
        if (q.items.length < 3 || new Set(q.items).size !== q.items.length) bad(`${tag}: Reihenfolge ungültig: ${q.items.join(' | ')}`);
      } else if (q.type === 'hotspot') {
        const n = (q.svg.match(new RegExp(`data-part="${q.answer}"`, 'g')) || []).length;
        if (n !== 1) bad(`${tag}: Lösung ${q.answer} ${n}× im Bild`);
      } else if (q.type !== 'write') bad(`${tag}: unbekannter Typ ${q.type}`);
    }
  });
}
if (globalThis.FrTopics) for (const t of T) { const f = globalThis.FrTopics.FAQ[t.id]; if (!f || !f.length) bad('FAQ Thema ' + t.id); }
console.log(`${fails ? '✗' : '✓'} Konjugation geprüft, ${total} FrancoQuest-Aufgaben erzeugt – ${fails} Fehler`);
process.exit(fails ? 1 : 0);
