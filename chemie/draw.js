/*
 * ChemQuest – Zeichnungen: GHS-Gefahrenpiktogramme, Teilchenmodelle, Schmelz-Siedekurven,
 * Übergänge zwischen Aggregatzuständen. Alles als SVG, ohne Bilddateien.
 */
(function (root) {
  'use strict';
  const R = root.Rand;

  // ---------- GHS-Gefahrenpiktogramme (vereinfacht nachgezeichnet) ----------
  const GHS_SYM = {
    GHS01: '<circle cx="45" cy="60" r="11"/><path d="M52 51 L58 43" stroke="#000" stroke-width="3" fill="none"/><path d="M60 40 l6 -6 M62 44 l8 -1 M57 37 l1 -8 M66 50 l7 3 M52 34 l-3 -6" stroke="#000" stroke-width="2.5"/><rect x="30" y="72" width="5" height="3"/><rect x="58" y="70" width="4" height="4"/><rect x="66" y="62" width="4" height="3"/>',
    GHS02: '<path d="M50 26 C43 37 37 42 39 54 C40 62 45 67 50 67 C57 67 62 62 62 53 C62 46 57 42 56 35 C54 40 53 44 49 46 C50 39 52 32 50 26 Z"/><rect x="35" y="70" width="30" height="4"/>',
    GHS03: '<path d="M50 26 C45 33 41 37 43 45 C44 49 47 51 50 51 C54 51 57 48 57 43 C57 39 54 36 53 31 C52 35 51 37 49 38 C50 34 51 30 50 26 Z"/><circle cx="50" cy="60" r="8.5" fill="none" stroke="#000" stroke-width="4.5"/><rect x="35" y="71" width="30" height="4"/>',
    GHS04: '<g transform="rotate(-25 50 55)"><rect x="31" y="49" width="34" height="14" rx="7"/><rect x="64" y="52" width="6" height="8" rx="1"/><rect x="69" y="50" width="3" height="12"/></g>',
    GHS05: '<g transform="rotate(30 40 34)"><rect x="36" y="22" width="7" height="20" rx="3" fill="none" stroke="#000" stroke-width="2.5"/></g><g transform="rotate(-30 60 34)"><rect x="57" y="22" width="7" height="20" rx="3" fill="none" stroke="#000" stroke-width="2.5"/></g>' +
      '<path d="M45 45 v6 M45 55 v3 M56 45 v6 M56 55 v3" stroke="#000" stroke-width="2.5"/><path d="M28 66 h18 v6 h-18 Z M33 66 q3 -4 6 0" /><path d="M55 72 q0 -8 7 -9 l6 -1 q3 0 3 3 l-1 7 Z"/>',
    GHS06: '<g stroke="#000" stroke-width="5" stroke-linecap="round"><line x1="33" y1="58" x2="67" y2="72"/><line x1="67" y1="58" x2="33" y2="72"/></g><circle cx="50" cy="43" r="12"/><rect x="43" y="50" width="14" height="9" rx="2"/><circle cx="45" cy="42" r="3.4" fill="#fff"/><circle cx="55" cy="42" r="3.4" fill="#fff"/><path d="M50 47 l-2 3 h4 Z" fill="#fff"/>',
    GHS07: '<rect x="45.5" y="28" width="9" height="28" rx="3"/><circle cx="50" cy="65" r="5"/>',
    GHS08: '<circle cx="50" cy="35" r="7"/><path d="M34 74 Q34 49 50 46 Q66 49 66 74 Z"/><path d="M50 54 l2.5 6 l6.5 0.5 l-5 4 l1.5 6.5 l-5.5 -3.5 l-5.5 3.5 l1.5 -6.5 l-5 -4 l6.5 -0.5 Z" fill="#fff"/>',
    GHS09: '<path d="M33 72 V46 M33 54 l-6 -7 M33 50 l6 -8 M33 60 l7 -5 M27 47 l-2 -5 M39 42 l3 -4" stroke="#000" stroke-width="3" fill="none"/><path d="M47 66 q9 -8 19 0 q-9 7 -19 0 Z M66 66 l6 -5 v10 Z"/><path d="M50 63 l3 3 M53 63 l-3 3" stroke="#fff" stroke-width="1.6"/><path d="M26 74 h50" stroke="#000" stroke-width="2.5"/>',
  };
  function ghs(code, size) {
    return `<svg class="ghs" viewBox="0 0 100 100" width="${size || 96}" height="${size || 96}" role="img" aria-label="Gefahrenpiktogramm"><polygon points="50,5 95,50 50,95 5,50" fill="#fff" stroke="#e60012" stroke-width="7" stroke-linejoin="round"/>${GHS_SYM[code]}</svg>`;
  }

  // ---------- Teilchenmodell ----------
  const COLORS = { blau: '#3b82f6', rot: '#ef4444', gruen: '#10b981', lila: '#8b5cf6' };
  function particles(state, opts) {
    opts = opts || {};
    const col = COLORS[opts.color || 'blau'];
    const W = 120, H = 120;
    let pts = [];
    if (state === 'fest') {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) pts.push([17 + c * 17.2, 104 - r * 17]);
    } else if (state === 'fluessig') {
      // dicht, aber ungeordnet – Teilchen dürfen sich nie überlappen (Mindestabstand = Durchmesser)
      let tries = 0;
      while (pts.length < 20 && tries < 4000) {
        tries++;
        const p = [R.int(15, 105), R.int(44, 106)];
        if (pts.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) >= 15.4)) pts.push(p);
      }
    } else {
      // wenige Teilchen mit großen Abständen; kein Platz gefunden → Teilchen weglassen statt überlappen
      let tries = 0;
      while (pts.length < 8 && tries < 2000) {
        tries++;
        const p = [R.int(16, 104), R.int(14, 104)];
        if (pts.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) >= 26)) pts.push(p);
      }
    }
    const cls = { fest: 'pt-s', fluessig: 'pt-l', gas: 'pt-g' }[state];
    const dots = pts.map(([x, y]) => `<circle class="pt ${opts.still ? '' : cls}" cx="${x}" cy="${y}" r="7.3" fill="${col}" style="animation-delay:${(-Math.random() * 2).toFixed(2)}s"/>`).join('');
    const box = `<path d="M6 8 V114 H114 V8" fill="none" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>`;
    return `<svg class="ptbox" viewBox="0 0 ${W} ${H}" role="img" aria-label="Teilchenmodell">${box}${dots}</svg>`;
  }

  // ---------- Übergänge zwischen den Aggregatzuständen ----------
  const TRANS = {
    schmelzen: ['fest', 'fluessig', 'Schmelzen'], erstarren: ['fluessig', 'fest', 'Erstarren'],
    verdampfen: ['fluessig', 'gas', 'Verdampfen'], kondensieren: ['gas', 'fluessig', 'Kondensieren'],
    sublimieren: ['fest', 'gas', 'Sublimieren'], resublimieren: ['gas', 'fest', 'Resublimieren'],
  };
  const STATE_NAME = { fest: 'fest', fluessig: 'flüssig', gas: 'gasförmig' };
  function stateDiagram(opts) {
    opts = opts || {};
    const P = { fest: [60, 190], fluessig: [260, 190], gas: [160, 40] };
    const arrow = (a, b, off) => {
      const [x1, y1] = P[a], [x2, y2] = P[b];
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off;
      return [x1 + ux * 46 + nx, y1 + uy * 34 + ny, x2 - ux * 46 + nx, y2 - uy * 34 + ny];
    };
    let g = '<defs><marker id="sdh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#475569"/></marker></defs>';
    Object.entries(TRANS).forEach(([k, [a, b, name]]) => {
      const [x1, y1, x2, y2] = arrow(a, b, 9);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const lx = mx + (-(y2 - y1) / Math.hypot(x2 - x1, y2 - y1)) * 20, ly = my + ((x2 - x1) / Math.hypot(x2 - x1, y2 - y1)) * 20;
      g += `<g class="tr" data-part="${k}"><line class="tr-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#sdh)"/><line class="hit-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` +
        (opts.labels ? `<text class="tr-lab" x="${lx}" y="${ly}">${name}</text>` : '') + '</g>';
    });
    Object.entries(P).forEach(([s, [x, y]]) => {
      g += `<g class="st"><rect x="${x - 44}" y="${y - 30}" width="88" height="60" rx="14"/><text x="${x}" y="${y + 5}">${STATE_NAME[s]}</text></g>`;
    });
    return `<svg class="statediag${opts.labels ? ' labeled' : ''}" viewBox="-30 -10 380 250" role="img" aria-label="Übergänge zwischen Aggregatzuständen">${g}</svg>`;
  }

  // ---------- Schmelz-Siedekurve (Temperatur über Zeit beim Erhitzen) ----------
  // opts: { mp, bp, yMin, yMax, step, parts (Abschnitte antippbar), letters, marks }
  function curve(opts) {
    const { mp, bp } = opts;
    const step = opts.step || 20;
    const yMin = opts.yMin != null ? opts.yMin : Math.floor((mp - 40) / step) * step;
    const yMax = opts.yMax != null ? opts.yMax : Math.ceil((bp + 40) / step) * step;
    const W = 340, H = 260, L = 52, B = 30, T = 14, Rr = 14;
    const sx = (t) => L + (t / 14) * (W - L - Rr), sy = (v) => H - B - ((v - yMin) / (yMax - yMin)) * (H - B - T);
    const t0 = mp - 0.75 * (mp - yMin), tEnd = bp + 0.6 * (yMax - bp);
    const pts = [[0, t0], [2.2, mp], [5.2, mp], [8.4, bp], [12.4, bp], [14, tEnd]];
    let g = '';
    for (let v = yMin; v <= yMax; v += step) g += `<line class="cg" x1="${L}" y1="${sy(v)}" x2="${W - Rr}" y2="${sy(v)}"/><text class="ct" x="${L - 6}" y="${sy(v) + 4}">${String(v).replace('-', '−')}</text>`;
    g += `<line class="ca" x1="${L}" y1="${H - B}" x2="${W - Rr}" y2="${H - B}"/><line class="ca" x1="${L}" y1="${T}" x2="${L}" y2="${H - B}"/>`;
    g += `<text class="cl" x="${(L + W) / 2}" y="${H - 6}">Zeit →</text><text class="cl" transform="rotate(-90 13 ${H / 2})" x="13" y="${H / 2}">Temperatur in °C</text>`;
    const seg = ['A', 'B', 'C', 'D', 'E'];
    pts.slice(0, -1).forEach(([ta, va], i) => {
      const [tb, vb] = pts[i + 1];
      const d = `M${sx(ta)} ${sy(va)} L${sx(tb)} ${sy(vb)}`;
      g += `<g class="cseg"${opts.parts ? ` data-part="${seg[i]}"` : ''}><path class="cpath" d="${d}"/>${opts.parts ? `<path class="hit-stroke wide" d="${d}"/>` : ''}` +
        (opts.letters ? `<text class="cletter" x="${(sx(ta) + sx(tb)) / 2}" y="${(sy(va) + sy(vb)) / 2 - 10}">${seg[i]}</text>` : '') + '</g>';
    });
    if (opts.marks) g += `<line class="cmark" x1="${L}" y1="${sy(mp)}" x2="${sx(2.2)}" y2="${sy(mp)}"/><line class="cmark" x1="${L}" y1="${sy(bp)}" x2="${sx(8.4)}" y2="${sy(bp)}"/>`;
    return `<svg class="curve" viewBox="0 0 ${W} ${H}" role="img" aria-label="Schmelz-Siedekurve">${g}</svg>`;
  }

  root.ChemDraw = { ghs, particles, stateDiagram, curve, TRANS, STATE_NAME };
})(window);
