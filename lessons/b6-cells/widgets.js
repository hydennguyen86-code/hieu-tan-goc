/* [Opus] b6-cells widgets (KHTN 6, Bài 18–19): "b6-cells/cell-builder".
 *
 * Two views, all buttons (no dragging):
 *   1. "build": choose a cell (animal, plant, bacterium), press parts to add or remove them, then "Check".
 *               The machine says what is missing and what does not belong (e.g. a chloroplast in an animal cell).
 *   2. "size":  choose a thing (bacterium, animal cell, plant cell, fish egg); a ruler in micrometres (each mark is
 *               10 times the one before) shows its size and whether the naked eye can see it.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['b6-cells/cell-builder'].model
 *   PARTS                  [{ id, name: {vi,en} }] in this order: membrane, cytoplasm, nucleus, nucleoid, mito, chloro, vacuole, wall
 *   KINDS                  ['animal', 'plant', 'bacteria']
 *   required(kind)         -> part ids the cell must have
 *                             animal:   membrane, cytoplasm, nucleus, mito
 *                             plant:    membrane, cytoplasm, nucleus, mito, chloro, vacuole, wall
 *                             bacteria: membrane, cytoplasm, nucleoid
 *   optional(kind)         -> part ids that are neither needed nor wrong: bacteria ['wall'] (many bacteria have an outer
 *                             wall, but the grade-6 textbook only names membrane, cytoplasm and nucleoid); others []
 *   allowed(kind)          -> required + optional
 *   check(kind, parts)     -> { missing: [ids], wrong: [ids], ok } (ids in PARTS order; ok = nothing missing, nothing wrong)
 *   isEukaryote(kind)      -> true for animal and plant (nucleus with a nuclear membrane), false for bacteria (nucleoid)
 *   EYE_UM = 100           the naked eye sees things from about 0.1 mm = 100 µm
 *   SIZES                  [{ id, name, min, max }] in µm: bacteria 1–10, animal 10–100, plant 10–100, egg (fish egg) 1000
 *   size(id)               -> one entry of SIZES
 *   needsMicroscope(id)    -> true when even the largest of them is at most 100 µm
 *   rulerX(um)             -> x on the ruler: 40 + 70 * log10(um) (1 µm at x = 40, 1 cm = 10 000 µm at x = 320)
 *   draw                   SVG string helpers shared with lesson.js, so the pictures match the lab:
 *                          cell(kind, parts, cx, cy, k), anchor(kind, part, cx, cy, k), chloro, mito, ruler, ...
 * Picture classes (tests count them): "part part-<id>" one drawn part (each chloroplast / mitochondrion is one element
 *   with class "part part-chloro" / "part part-mito"); "cell cell-<kind>" one whole cell; "nucleus-membrane" the ring
 *   around a nucleus (never drawn for a nucleoid).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------------------------------------------------------- model */
  var PARTS = [
    { id: 'membrane', name: { vi: 'Màng tế bào', en: 'Cell membrane' } },
    { id: 'cytoplasm', name: { vi: 'Tế bào chất', en: 'Cytoplasm' } },
    { id: 'nucleus', name: { vi: 'Nhân', en: 'Nucleus' } },
    { id: 'nucleoid', name: { vi: 'Vùng nhân', en: 'Nucleoid' } },
    { id: 'mito', name: { vi: 'Ti thể', en: 'Mitochondria' } },
    { id: 'chloro', name: { vi: 'Lục lạp', en: 'Chloroplasts' } },
    { id: 'vacuole', name: { vi: 'Không bào lớn', en: 'Large vacuole' } },
    { id: 'wall', name: { vi: 'Thành tế bào', en: 'Cell wall' } }
  ];
  var IDS = PARTS.map(function (p) { return p.id; });
  var KINDS = ['animal', 'plant', 'bacteria'];
  var KIND_NAME = {
    animal: { vi: 'Tế bào động vật', en: 'Animal cell' },
    plant: { vi: 'Tế bào thực vật', en: 'Plant cell' },
    bacteria: { vi: 'Tế bào vi khuẩn', en: 'Bacterial cell' }
  };
  var REQUIRED = {
    animal: ['membrane', 'cytoplasm', 'nucleus', 'mito'],
    plant: ['membrane', 'cytoplasm', 'nucleus', 'mito', 'chloro', 'vacuole', 'wall'],
    bacteria: ['membrane', 'cytoplasm', 'nucleoid']
  };
  var OPTIONAL = { animal: [], plant: [], bacteria: ['wall'] };
  var EYE_UM = 100;
  var SIZES = [
    { id: 'bacteria', name: { vi: 'Vi khuẩn', en: 'Bacterium' }, min: 1, max: 10 },
    { id: 'animal', name: { vi: 'Tế bào động vật', en: 'Animal cell' }, min: 10, max: 100 },
    { id: 'plant', name: { vi: 'Tế bào thực vật', en: 'Plant cell' }, min: 10, max: 100 },
    { id: 'egg', name: { vi: 'Trứng cá', en: 'Fish egg' }, min: 1000, max: 1000 }
  ];

  function kindOf(k) { return KINDS.indexOf(k) >= 0 ? k : 'animal'; }
  function inOrder(list) { return IDS.filter(function (id) { return list.indexOf(id) >= 0; }); }

  var model = {
    PARTS: PARTS, KINDS: KINDS, KIND_NAME: KIND_NAME, EYE_UM: EYE_UM, SIZES: SIZES,
    part: function (id) { return PARTS[IDS.indexOf(id)] || null; },
    required: function (kind) { return REQUIRED[kindOf(kind)].slice(); },
    optional: function (kind) { return OPTIONAL[kindOf(kind)].slice(); },
    allowed: function (kind) { return inOrder(model.required(kind).concat(model.optional(kind))); },
    check: function (kind, parts) {
      parts = (parts || []).filter(function (p) { return IDS.indexOf(p) >= 0; });
      var req = model.required(kind), ok = model.allowed(kind);
      var missing = inOrder(req.filter(function (p) { return parts.indexOf(p) < 0; }));
      var wrong = inOrder(parts.filter(function (p) { return ok.indexOf(p) < 0; }));
      return { missing: missing, wrong: wrong, ok: missing.length === 0 && wrong.length === 0 };
    },
    isEukaryote: function (kind) { return kindOf(kind) !== 'bacteria'; },
    size: function (id) { return SIZES.filter(function (s) { return s.id === id; })[0] || null; },
    needsMicroscope: function (id) { var s = model.size(id); return !!s && s.max <= EYE_UM; },
    rulerX: function (um) { return +(40 + 70 * Math.log10(um)).toFixed(1); }
  };

  /* ---------------------------------------------------------------- drawing (strings, no DOM) */
  var INK = '#1e293b', MUTED = '#64748b';
  var COL = {
    cyto: { animal: '#fce7f3', plant: '#ecfccb', bacteria: '#fef3c7' },
    mem: { animal: '#be185d', plant: '#4d7c0f', bacteria: '#b45309' },
    wall: '#65a30d', wallFill: '#bef264', nucleus: '#c4b5fd', nucleusRing: '#6d28d9', dna: '#7c3aed',
    vac: '#bae6fd', vacRing: '#0284c7'
  };
  function n1(v) { return +(+v).toFixed(1); }
  function P(cx, cy, k, x, y) { return n1(cx + x * k) + ',' + n1(cy + y * k); }

  /* local shapes (centre 0,0, scale 1) */
  function blobR(th, extra) {
    var a = 92, b = 70, r = a * b / Math.sqrt(Math.pow(b * Math.cos(th), 2) + Math.pow(a * Math.sin(th), 2));
    return r * (1 + 0.04 * Math.sin(3 * th + 0.5) + 0.03 * Math.cos(5 * th)) + (extra || 0);
  }
  function blobPath(cx, cy, k, extra) {
    var d = '';
    for (var i = 0; i < 72; i++) {
      var th = i * Math.PI / 36, r = blobR(th, extra);
      d += (i ? ' L' : 'M') + P(cx, cy, k, r * Math.cos(th), r * Math.sin(th));
    }
    return d + ' Z';
  }
  function rrectPath(cx, cy, k, hw, hh, rad) {
    var x0 = cx - hw * k, y0 = cy - hh * k, w = 2 * hw * k, h = 2 * hh * k, r = rad * k;
    return 'M' + n1(x0 + r) + ',' + n1(y0) + ' H' + n1(x0 + w - r) + ' Q' + n1(x0 + w) + ',' + n1(y0) + ' ' + n1(x0 + w) + ',' + n1(y0 + r) +
      ' V' + n1(y0 + h - r) + ' Q' + n1(x0 + w) + ',' + n1(y0 + h) + ' ' + n1(x0 + w - r) + ',' + n1(y0 + h) +
      ' H' + n1(x0 + r) + ' Q' + n1(x0) + ',' + n1(y0 + h) + ' ' + n1(x0) + ',' + n1(y0 + h - r) +
      ' V' + n1(y0 + r) + ' Q' + n1(x0) + ',' + n1(y0) + ' ' + n1(x0 + r) + ',' + n1(y0) + ' Z';
  }
  /* body outline of each kind; extra = how far outside the membrane (for the wall) */
  var PLANT = { hw: 99, hh: 65, wall: 9 }, BACT = { hw: 92, hh: 34, wall: 7 };
  function outline(kind, cx, cy, k, extra) {
    extra = extra || 0;
    if (kind === 'plant') return rrectPath(cx, cy, k, PLANT.hw + extra, PLANT.hh + extra, 8 + extra);
    if (kind === 'bacteria') return rrectPath(cx, cy, k, BACT.hw + extra, BACT.hh + extra, BACT.hh + extra);
    return blobPath(cx, cy, k, extra);
  }

  /* where each part sits inside each kind of cell (local coordinates); wrong parts get a place too */
  var LAYOUT = {
    animal: { nucleus: [-10, -6], mito: [[46, -28, 25], [52, 22, -35], [-48, 34, 40]], chloro: [[-56, -28, 30], [20, 44, 0]],
      vacuole: [30, -2, 24, 18], cyto: [74, -2], mem: -0.55 },
    plant: { nucleus: [-66, -30], mito: [[-40, 47, 0], [70, -50, 0]], chloro: [[34, -50, 0], [-20, -48, 0], [-64, 28, 0], [84, -24, 90], [84, 30, 90], [16, 54, 0]],
      vacuole: [16, 6, 50, 36], cyto: [-80, 4], mem: [-99, -44], wallAt: [-103.5, 40] },
    bacteria: { nucleus: [0, 0], mito: [[60, -14, 0]], chloro: [[62, 12, 0]], vacuole: [-62, 0, 16, 14], cyto: [-66, 16], mem: [-20, -34],
      ribo: [[-72, -12], [-50, -22], [-46, 20], [50, 24], [74, -2], [48, -24], [-80, 6], [30, 26]] }
  };

  function chloro(x, y, k, rot) {   // copied from b7-photosynthesis so leaf cells look the same in both lessons
    k = k || 1;
    var s = '<g class="part part-chloro" transform="rotate(' + (rot || 0) + ' ' + n1(x) + ' ' + n1(y) + ')"><ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(15 * k) + '" ry="' + n1(8 * k) + '" fill="#16a34a" stroke="#14532d" stroke-width="2"/>';
    for (var i = -1; i <= 1; i++) s += '<rect x="' + n1(x + i * 7 * k - 2.5 * k) + '" y="' + n1(y - 4 * k) + '" width="' + n1(5 * k) + '" height="' + n1(8 * k) + '" rx="1" fill="#bbf7d0"/>';
    return s + '</g>';
  }
  function mito(x, y, k, rot) {
    k = k || 1;
    var d = 'M' + n1(x - 10 * k) + ',' + n1(y);
    for (var i = 1; i <= 6; i++) d += ' L' + n1(x - 10 * k + i * 20 * k / 6) + ',' + n1(y + (i % 2 ? -4 : 4) * k * (i === 6 ? 0 : 1));
    return '<g class="part part-mito" transform="rotate(' + (rot || 0) + ' ' + n1(x) + ' ' + n1(y) + ')"><ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(14 * k) + '" ry="' + n1(7 * k) + '" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>' +
      '<path d="' + d + '" fill="none" stroke="#c2410c" stroke-width="1.6" stroke-linejoin="round"/></g>';
  }
  function nucleus(x, y, k) {
    return '<g class="part part-nucleus"><circle class="nucleus-membrane" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(24 * k) + '" fill="' + COL.nucleus + '" stroke="' + COL.nucleusRing + '" stroke-width="' + n1(Math.max(2.5, 3.5 * k)) + '"/>' +
      '<path class="dna" d="M' + n1(x - 12 * k) + ',' + n1(y + 4 * k) + ' q' + n1(6 * k) + ',' + n1(-14 * k) + ' ' + n1(12 * k) + ',' + n1(-4 * k) + ' t' + n1(12 * k) + ',' + n1(-2 * k) + ' M' + n1(x - 8 * k) + ',' + n1(y + 12 * k) + ' q' + n1(8 * k) + ',' + n1(-8 * k) + ' ' + n1(16 * k) + ',' + n1(0) + '" fill="none" stroke="' + COL.dna + '" stroke-width="' + n1(Math.max(2, 3 * k)) + '" stroke-linecap="round"/></g>';
  }
  function nucleoid(x, y, k) {   // tangled genetic material, NO membrane around it
    var d = '';
    for (var i = 0; i <= 120; i++) {
      var t = i * Math.PI / 60;
      d += (i ? ' L' : 'M') + n1(x + (34 * Math.cos(t) + 6 * Math.cos(7 * t)) * k) + ',' + n1(y + (14 * Math.sin(t) + 5 * Math.sin(9 * t)) * k);
    }
    return '<g class="part part-nucleoid"><path d="' + d + ' Z" fill="none" stroke="' + COL.dna + '" stroke-width="' + n1(Math.max(2, 2.6 * k)) + '" stroke-linejoin="round"/></g>';
  }
  function vacuole(x, y, rx, ry, k) {
    return '<g class="part part-vacuole"><ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx * k) + '" ry="' + n1(ry * k) + '" fill="' + COL.vac + '" stroke="' + COL.vacRing + '" stroke-width="2.5"/></g>';
  }
  function flagellum(cx, cy, k) {
    var d = 'M' + P(cx, cy, k, BACT.hw, 0);
    for (var i = 1; i <= 24; i++) { var t = i / 24; d += ' L' + P(cx, cy, k, BACT.hw + 70 * t, 10 * Math.sin(t * 3 * Math.PI)); }
    return '<path class="flagellum" d="' + d + '" fill="none" stroke="#b45309" stroke-width="' + n1(Math.max(2, 3 * k)) + '" stroke-linecap="round"/>';
  }

  /** One whole cell. parts = list of part ids to draw (default: the correct ones for the kind). */
  function cell(kind, parts, cx, cy, k) {
    kind = kindOf(kind); parts = parts || model.required(kind); k = k || 1;
    var has = function (p) { return parts.indexOf(p) >= 0; }, L = LAYOUT[kind], s = '<g class="cell cell-' + kind + '">';
    var at = function (xy) { return [cx + xy[0] * k, cy + xy[1] * k]; };
    if (kind === 'bacteria') s += flagellum(cx, cy, k);
    if (has('wall')) {
      var wx = kind === 'plant' ? PLANT.wall : kind === 'bacteria' ? BACT.wall : 9;
      s += '<g class="part part-wall"><path d="' + outline(kind, cx, cy, k, wx) + '" fill="' + COL.wallFill + '" stroke="' + COL.wall + '" stroke-width="2.5"/></g>';
    }
    /* body: cytoplasm fill, membrane stroke (a dashed grey guide when there is no membrane) */
    s += '<path d="' + outline(kind, cx, cy, k) + '" fill="' + (has('cytoplasm') ? COL.cyto[kind] : '#ffffff') + '"' +
      (has('cytoplasm') ? ' class="part part-cytoplasm"' : '') + ' stroke="none"/>';
    if (kind === 'bacteria' && has('cytoplasm')) L.ribo.forEach(function (r) { var p = at(r); s += '<circle class="ribo" cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" r="' + n1(Math.max(1.6, 2.4 * k)) + '" fill="#a16207"/>'; });
    if (has('vacuole')) { var v = L.vacuole, pv = at(v); s += vacuole(pv[0], pv[1], v[2], v[3], k); }
    if (has('nucleus')) { var pn = at(L.nucleus); s += nucleus(pn[0], pn[1], k); }
    if (has('nucleoid')) { var pd = at(L.nucleus); s += nucleoid(pd[0], pd[1], kind === 'bacteria' ? k : k * 0.7); }
    if (has('mito')) L.mito.forEach(function (m) { var p = at(m); s += mito(p[0], p[1], k, m[2]); });
    if (has('chloro')) L.chloro.forEach(function (c) { var p = at(c); s += chloro(p[0], p[1], k, c[2]); });
    s += '<path d="' + outline(kind, cx, cy, k) + '" fill="none"' + (has('membrane')
      ? ' class="part part-membrane" stroke="' + COL.mem[kind] + '" stroke-width="' + n1(Math.max(2.5, 4 * k)) + '"'
      : ' stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"') + '/>';
    return s + '</g>';
  }

  /** A point ON the drawn part, for label lines: { x, y }. */
  function anchor(kind, part, cx, cy, k) {
    kind = kindOf(kind); k = k || 1;
    var L = LAYOUT[kind], xy;
    if (part === 'membrane') {
      if (kind === 'animal') { var th = L.mem; var r = blobR(th); xy = [r * Math.cos(th), r * Math.sin(th)]; } else xy = L.mem;
    } else if (part === 'wall') {
      if (kind === 'plant') xy = L.wallAt;
      else if (kind === 'bacteria') xy = [20, -(BACT.hh + BACT.wall / 2)];
      else { var t2 = -0.55, r2 = blobR(t2, 4.5); xy = [r2 * Math.cos(t2), r2 * Math.sin(t2)]; }
    } else if (part === 'cytoplasm') xy = L.cyto;
    else if (part === 'nucleus') xy = [L.nucleus[0] - 17, L.nucleus[1] - 17];       // upper-left of the nuclear membrane
    else if (part === 'nucleus-b') xy = [L.nucleus[0], L.nucleus[1] + 24];          // bottom of the nuclear membrane
    else if (part === 'nucleus-l') xy = [L.nucleus[0] - 24, L.nucleus[1]];          // left of the nuclear membrane
    else if (part === 'dna') xy = [L.nucleus[0] + 12, L.nucleus[1] - 2];            // right end of the genetic thread
    else if (part === 'nucleoid') xy = [L.nucleus[0] + 34 + 6, L.nucleus[1]];
    else if (part === 'mito') xy = L.mito[0];
    else if (part === 'chloro') xy = L.chloro[0];
    else if (part === 'vacuole') xy = [L.vacuole[0], L.vacuole[1]];
    else xy = [0, 0];
    if (part === 'nucleoid' && kind !== 'bacteria') xy = [L.nucleus[0] + 40 * 0.7, L.nucleus[1]];
    return { x: n1(cx + xy[0] * k), y: n1(cy + xy[1] * k) };
  }

  /** Bilingual label, same markup as KL.svg.t (copied so the model needs no DOM helpers). */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function T(x, y, vi, en, size, fill, anchorSide) {
    size = size || 18;
    var a = ' x="' + x + '" text-anchor="' + (anchorSide || 'middle') + '" fill="' + (fill || INK) + '" font-weight="800"';
    var out = '<g class="bi-svg"><text' + (en && en !== vi ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>';
    if (en && en !== vi) out += '<text class="en"' + a + ' y="' + (y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.8) + '">' + esc(en) + '</text>';
    return out + '</g>';
  }
  /** Label line from (lx,ly) to the point p, with a dot on the part. */
  function leader(lx, ly, p, color) {
    return '<line class="leader" x1="' + n1(lx) + '" y1="' + n1(ly) + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + (color || MUTED) + '" stroke-width="2"/>' +
      '<circle cx="' + p.x + '" cy="' + p.y + '" r="3.5" fill="' + (color || MUTED) + '"/>';
  }

  /** The size ruler, 1 µm .. 1 cm, one mark per power of 10. y = axis line. hi = SIZES id to highlight (optional). */
  var TICKS = [[1, '1 µm'], [10, '10 µm'], [100, '100 µm'], [1000, '1 mm'], [10000, '1 cm']];
  function ruler(y, hi, opts) {
    opts = opts || {};
    var s = '', xEye = model.rulerX(EYE_UM);
    s += '<rect class="zone-micro" x="30" y="' + (y - 64) + '" width="' + n1(xEye - 30) + '" height="56" rx="8" fill="#ede9fe"/>';
    s += '<rect class="zone-eye" x="' + xEye + '" y="' + (y - 64) + '" width="' + n1(372 - xEye) + '" height="56" rx="8" fill="#dcfce7"/>';
    s += '<line x1="30" y1="' + y + '" x2="372" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    TICKS.forEach(function (t) {
      var x = model.rulerX(t[0]);
      s += '<line x1="' + x + '" y1="' + (y - 8) + '" x2="' + x + '" y2="' + (y + 8) + '" stroke="' + INK + '" stroke-width="2.5"/>';
      s += T(x, y + 28, t[1], t[1], 16, INK);
    });
    SIZES.forEach(function (it) {
      if (opts.only && opts.only.indexOf(it.id) < 0) return;
      var on = hi === it.id, x1 = model.rulerX(it.min), x2 = model.rulerX(it.max), yy = y - 18;
      var col = on ? '#dc2626' : '#475569';
      if (it.id === 'plant' && !on) return;            // plant and animal cells share the same range: draw it once
      if (it.id === 'animal' && hi === 'plant') return;
      s += x2 - x1 < 2
        ? '<circle class="size-mark size-' + it.id + '" cx="' + x1 + '" cy="' + yy + '" r="7" fill="' + col + '"/>'
        : '<rect class="size-mark size-' + it.id + '" x="' + x1 + '" y="' + (yy - 6) + '" width="' + n1(x2 - x1) + '" height="12" rx="6" fill="' + col + '"/>';
    });
    return s;
  }

  /** A point on the animal-cell membrane at angle th (radians, 0 = right, positive = down). */
  function edge(th, cx, cy, k) { var r = blobR(th); return { x: n1(cx + r * Math.cos(th) * k), y: n1(cy + r * Math.sin(th) * k) }; }
  /** A point given in the cell's own coordinates. */
  function pt(x, y, cx, cy, k) { return { x: n1(cx + x * k), y: n1(cy + y * k) }; }

  model.draw = { cell: cell, anchor: anchor, edge: edge, pt: pt, chloro: chloro, mito: mito, nucleus: nucleus, nucleoid: nucleoid, vacuole: vacuole, outline: outline,
    leader: leader, ruler: ruler, T: T, LAYOUT: LAYOUT, COL: COL, TICKS: TICKS };

  /* ---------------------------------------------------------------- the lab (DOM) */
  var WHY_WRONG = {
    animal: {
      chloro: { vi: 'Tế bào động vật không có lục lạp. Vì thế động vật không tự quang hợp được mà phải ăn thức ăn.', en: 'Animal cells have no chloroplasts. That is why animals cannot photosynthesise and must eat food.' },
      wall: { vi: 'Tế bào động vật chỉ có màng tế bào, không có thành tế bào bọc ngoài.', en: 'Animal cells only have a cell membrane, with no cell wall outside it.' },
      vacuole: { vi: 'Không bào lớn là đặc điểm của tế bào thực vật.', en: 'A large vacuole is a feature of plant cells.' },
      nucleoid: { vi: 'Tế bào động vật là tế bào nhân thực, có nhân hoàn chỉnh chứ không phải vùng nhân.', en: 'An animal cell is eukaryotic: it has a real nucleus, not a nucleoid.' }
    },
    plant: {
      nucleoid: { vi: 'Tế bào thực vật là tế bào nhân thực, có nhân hoàn chỉnh chứ không phải vùng nhân.', en: 'A plant cell is eukaryotic: it has a real nucleus, not a nucleoid.' }
    },
    bacteria: {
      nucleus: { vi: 'Vi khuẩn là tế bào nhân sơ, không có màng nhân. Vật chất di truyền nằm ở vùng nhân.', en: 'A bacterium is prokaryotic: no nuclear membrane. Its genetic material lies in the nucleoid.' },
      mito: { vi: 'Tế bào nhân sơ không có bào quan có màng như ti thể.', en: 'Prokaryotic cells have no membrane-bound organelles such as mitochondria.' },
      chloro: { vi: 'Tế bào nhân sơ không có bào quan có màng như lục lạp.', en: 'Prokaryotic cells have no membrane-bound organelles such as chloroplasts.' },
      vacuole: { vi: 'Tế bào nhân sơ không có không bào lớn.', en: 'Prokaryotic cells have no large vacuole.' }
    }
  };

  function cellBuilder(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'build', kind: 'animal', parts: [], checked: false, size: 'bacteria', seen: {} };
    KL.ui.addStyle('b6-cells', '.b6c-lab .wk-btn,.b6c-lab .wk-seg button{min-height:46px;font-size:.95rem;padding:.3rem .75rem}' +
      '.b6c-pane[hidden]{display:none}.b6c-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem;align-items:center}' +
      '.b6c-fig{max-width:520px;margin:0 auto}.b6c-parts{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.3rem}' +
      '.b6c-parts button{min-height:46px;padding:.3rem .7rem;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.b6c-parts button[aria-pressed="true"]{border-color:#15803d;background:#dcfce7}');
    var wrap = h('div.b6c-lab'), redraws = [];
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      redraws.push(draw);
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function svgBox(markup, alt) {
      var div = h('div.b6c-fig', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      return div;
    }
    function btn(role, label, onclick) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: onclick }, bi(label)); }
    function names(ids) {
      return { vi: ids.map(function (id) { return model.part(id).name.vi.toLowerCase(); }).join(', '),
        en: ids.map(function (id) { return model.part(id).name.en.toLowerCase(); }).join(', ') };
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò', en: 'Choose a game' }, [
      { value: 'build', label: { vi: '1. Lắp tế bào', en: '1. Build a cell' } },
      { value: 'size', label: { vi: '2. Thước kích thước', en: '2. Size ruler' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- view 1: build a cell ---------- */
    var bPane = h('div.b6c-pane'), bFig = h('div'), bMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var partBox = h('div.b6c-parts', { role: 'group', 'data-role': 'parts' });
    bPane.appendChild(h('div.wk-controls', null, [seg({ vi: 'Loại tế bào', en: 'Kind of cell' }, KINDS.map(function (k) { return { value: k, label: KIND_NAME[k] }; }),
      function () { return st.kind; }, function (v) { st.kind = v; st.parts = []; st.checked = false; drawBuild(); }, 'kind')]));
    bPane.appendChild(bFig);
    bPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Bấm để thêm hoặc bỏ một thành phần', en: 'Press to add or remove a part' }, 'span', 'wk-label'), partBox]));
    bPane.appendChild(h('div.b6c-row', null, [
      btn('check', { vi: 'Kiểm tra', en: 'Check' }, function () { st.checked = true; drawBuild(); }),
      btn('clear', { vi: 'Làm lại', en: 'Start again' }, function () { st.parts = []; st.checked = false; drawBuild(); })
    ]));
    bPane.appendChild(bMsg);
    function togglePart(id) {
      var i = st.parts.indexOf(id);
      if (i >= 0) st.parts.splice(i, 1); else st.parts.push(id);
      st.checked = false; drawBuild();
    }
    function drawParts() {
      KL.ui.clear(partBox);
      PARTS.forEach(function (p) {
        partBox.appendChild(h('button', { type: 'button', 'data-value': p.id, 'aria-pressed': st.parts.indexOf(p.id) >= 0 ? 'true' : 'false',
          onclick: function () { togglePart(p.id); } }, bi(p.name)));
      });
    }
    function buildMsg() {
      if (!st.checked) {
        return st.parts.length ? { vi: 'Con đã chọn: ' + names(st.parts).vi + '. Bấm “Kiểm tra” khi lắp xong.', en: 'You chose: ' + names(st.parts).en + '. Press “Check” when you are done.' }
          : { vi: 'Tế bào còn trống. Con bấm các thành phần bên dưới để lắp ' + KIND_NAME[st.kind].vi.toLowerCase() + '.', en: 'The cell is empty. Press the parts below to build ' + { animal: 'an animal cell', plant: 'a plant cell', bacteria: 'a bacterial cell' }[st.kind] + '.' };
      }
      var r = model.check(st.kind, st.parts);
      if (r.ok) {
        var extra = st.kind === 'bacteria'
          ? { vi: ' Vi khuẩn là tế bào nhân sơ: chỉ có vùng nhân, không có màng nhân.', en: ' A bacterium is prokaryotic: only a nucleoid, no nuclear membrane.' }
          : st.kind === 'plant' ? { vi: ' Thành tế bào, lục lạp, không bào lớn là ba thứ tế bào động vật không có.', en: ' The cell wall, chloroplasts and the large vacuole are the three things animal cells do not have.' }
            : { vi: ' Tế bào động vật là tế bào nhân thực, có nhân được màng nhân bao bọc.', en: ' An animal cell is eukaryotic: its nucleus has a nuclear membrane.' };
        if (st.kind === 'bacteria' && st.parts.indexOf('wall') >= 0) {
          extra = { vi: extra.vi + ' Thành tế bào ở đây không sai: nhiều vi khuẩn cũng có lớp thành bọc ngoài màng, nhưng lớp 6 chưa cần học.', en: extra.en + ' The wall is not wrong here: many bacteria also have a wall outside the membrane, but grade 6 does not need it yet.' };
        }
        return { vi: 'Đúng rồi, ' + KIND_NAME[st.kind].vi.toLowerCase() + ' đã đủ thành phần.' + extra.vi, en: 'Correct: the ' + KIND_NAME[st.kind].en.toLowerCase() + ' has all its parts.' + extra.en };
      }
      var vi = [], en = [];
      if (r.wrong.length) {
        vi.push('Thừa: ' + names(r.wrong).vi + '.'); en.push('Does not belong: ' + names(r.wrong).en + '.');
        var w = WHY_WRONG[st.kind][r.wrong[0]];
        if (w) { vi.push(w.vi); en.push(w.en); }
      }
      if (r.missing.length) { vi.push('Còn thiếu: ' + names(r.missing).vi + '.'); en.push('Missing: ' + names(r.missing).en + '.'); }
      return { vi: vi.join(' '), en: en.join(' ') };
    }
    function drawBuild() {
      var cx = st.kind === 'bacteria' ? 175 : 200;
      var svg = '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="200" rx="16" fill="#f8fafc"/>' + cell(st.kind, st.parts, cx, 100, 1.05) + '</svg>';
      KL.ui.clear(bFig).appendChild(svgBox(svg, { vi: KIND_NAME[st.kind].vi + ' con đang lắp, có: ' + (st.parts.length ? names(st.parts).vi : 'chưa có gì'),
        en: 'The ' + KIND_NAME[st.kind].en.toLowerCase() + ' you are building has: ' + (st.parts.length ? names(st.parts).en : 'nothing yet') }));
      drawParts();
      KL.ui.clear(bMsg).appendChild(bi(buildMsg()));
      if (st.checked) {
        var r = model.check(st.kind, st.parts);
        if (r.ok) ctx.done(st.kind);
        if (st.kind === 'animal' && st.parts.indexOf('chloro') >= 0) ctx.done('chloro');
      }
    }

    /* ---------- view 2: the size ruler ---------- */
    var sPane = h('div.b6c-pane'), sFig = h('div'), sOut = h('div.wk-readout', { 'data-role': 'size-out' }), sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'size-msg' });
    sPane.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn vật', en: 'Choose a thing' }, SIZES.map(function (s) { return { value: s.id, label: s.name }; }),
      function () { return st.size; }, function (v) { st.size = v; drawSize(); }, 'size')]));
    sPane.appendChild(sFig); sPane.appendChild(sOut); sPane.appendChild(sMsg);
    function um(v) { return v >= 1000 ? { vi: (v / 1000) + ' mm', en: (v / 1000) + ' mm' } : { vi: v + ' µm', en: v + ' µm' }; }
    function drawSize() {
      var it = model.size(st.size), micro = model.needsMicroscope(st.size);
      var svg = '<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="150" rx="16" fill="#f8fafc"/>' +
        T(105, 30, 'kính hiển vi', 'microscope', 16, '#6d28d9') + T(290, 30, 'mắt thường', 'naked eye', 16, '#15803d') + ruler(100, st.size) + '</svg>';
      KL.ui.clear(sFig).appendChild(svgBox(svg, { vi: 'Thước từ 1 µm đến 1 cm. ' + it.name.vi + ' được tô đỏ.', en: 'A ruler from 1 µm to 1 cm. The ' + it.name.en.toLowerCase() + ' is marked in red.' }));
      KL.ui.clear(sOut);
      var range = it.min === it.max ? { vi: 'khoảng ' + um(it.min).vi, en: 'about ' + um(it.min).en } : { vi: 'khoảng ' + um(it.min).vi + ' đến ' + um(it.max).vi, en: 'about ' + um(it.min).en + ' to ' + um(it.max).en };
      sOut.appendChild(bi({ vi: it.name.vi + ': ' + range.vi, en: it.name.en + ': ' + range.en }, 'span', 'wk-value'));
      sOut.appendChild(bi(micro ? { vi: 'Cần kính hiển vi', en: 'Needs a microscope' } : { vi: 'Mắt thường thấy được', en: 'Visible to the naked eye' }, 'span', 'wk-value'));
      KL.ui.clear(sMsg).appendChild(bi(micro
        ? { vi: 'Mắt thường chỉ thấy vật từ khoảng 0,1 mm (100 µm) trở lên. Vật này nhỏ hơn hoặc chỉ cỡ mức đó, nên phải dùng kính hiển vi.', en: 'The naked eye only sees things from about 0.1 mm (100 µm) up. This is smaller than that, or at most that size, so a microscope is needed.' }
        : { vi: 'Trứng cá là một tế bào lớn, khoảng 1 mm, nên con nhìn thấy bằng mắt thường. Rất ít tế bào to như vậy.', en: 'A fish egg is one big cell, about 1 mm, so you can see it with the naked eye. Very few cells are this big.' }));
      st.seen[st.size] = true;
      if (st.seen.egg && st.seen.bacteria) ctx.done('size');
    }

    wrap.appendChild(bPane); wrap.appendChild(sPane);
    function show() {
      bPane.hidden = st.view !== 'build'; sPane.hidden = st.view !== 'size';
      if (st.view === 'build') drawBuild(); else drawSize();
    }
    show();
    return { destroy: function () {} };
  }
  cellBuilder.model = model;

  KL.registerWidget('b6-cells/cell-builder', cellBuilder);
})(typeof window !== 'undefined' ? window : globalThis);
