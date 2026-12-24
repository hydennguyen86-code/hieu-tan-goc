/* [Opus] b6-cells - Tế bào: đơn vị cơ sở của sự sống (KHTN 6, Bài 18–19). Original text and drawings (no textbook text or pictures).
 * Scope follows SGK KHTN 6 Kết nối tri thức: Bài 18 (tế bào là gì, hình dạng, kích thước) and Bài 19 (màng tế bào, tế bào chất,
 * nhân / vùng nhân; tế bào nhân sơ, nhân thực; tế bào động vật, thực vật: thành tế bào, lục lạp, không bào lớn).
 * The cells are drawn by the lab's helpers in lessons/b6-cells/widgets.js, so the pictures match the lab.
 * Picture classes (tests count them): "cell cell-animal|plant|bacteria" one whole cell; "part part-<id>" one drawn part
 *   (part-chloro one chloroplast, part-mito one mitochondrion, part-wall, part-membrane, part-cytoplasm, part-nucleus,
 *   part-nucleoid, part-vacuole); "nucleus-membrane" the ring of a nucleus (never around a nucleoid); "leader" one label line;
 *   "size-mark size-<id>" a size on the ruler; "mini" one small cell in the "made of cells" picture.
 * Facts checked 24/12/2026: pollen grain about 0.03 mm https://pmc.ncbi.nlm.nih.gov/articles/PMC12018789/ ; red blood cell 7–8 µm
 *   https://book.bionumbers.org/how-big-is-a-human-cell/ ; yeast about 5 µm and E. coli about 2 µm https://bionumbers.hms.harvard.edu/
 *   (BNID 101796, 102065); soap ruptures the membrane of many bacteria https://medicine.yale.edu/news-article/why-soap-works/ ;
 *   onion-scale cells have no chloroplasts https://www.edubiosim.de/en/learning/microscopy/zellen/ ; plants and algae have
 *   chloroplasts https://www.ncbi.nlm.nih.gov/books/NBK26819/
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['b6-cells/cell-builder'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', PURPLE = '#6d28d9', PINK = '#be185d', ORANGE = '#c2410c', BLUE = '#0369a1', RED = '#dc2626';
  var cell = D.cell, at = D.anchor, leader = D.leader;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, color, size, anchor) {
    size = size || 23;
    return D.T(x, y, vi, en, size, color || INK, anchor);
  }
  function n1(v) { return +(+v).toFixed(1); }
  var ALL = { animal: M.required('animal'), plant: M.required('plant'), bacteria: M.required('bacteria') };

  /* ---------- small drawings ---------- */
  function zoom(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }
  function elephant(cx, ground) {
    var c = '#94a3b8', s = '#475569';
    var out = '';
    [-34, -16, 10, 28].forEach(function (dx) { out += '<rect x="' + (cx + dx - 7) + '" y="' + (ground - 30) + '" width="14" height="30" rx="4" fill="' + c + '" stroke="' + s + '" stroke-width="2.5"/>'; });
    out += '<ellipse cx="' + cx + '" cy="' + (ground - 44) + '" rx="52" ry="32" fill="' + c + '" stroke="' + s + '" stroke-width="2.5"/>';
    out += '<path d="M' + (cx + 50) + ',' + (ground - 52) + ' q14,6 10,22" fill="none" stroke="' + s + '" stroke-width="3" stroke-linecap="round"/>';
    out += '<path d="M' + (cx - 66) + ',' + (ground - 50) + ' q-12,22 -4,42" fill="none" stroke="' + c + '" stroke-width="12" stroke-linecap="round"/>';
    out += '<circle cx="' + (cx - 54) + '" cy="' + (ground - 64) + '" r="24" fill="' + c + '" stroke="' + s + '" stroke-width="2.5"/>';
    out += '<ellipse cx="' + (cx - 40) + '" cy="' + (ground - 62) + '" rx="15" ry="21" fill="#cbd5e1" stroke="' + s + '" stroke-width="2.5"/>';
    out += '<circle cx="' + (cx - 64) + '" cy="' + (ground - 70) + '" r="3" fill="' + INK + '"/>';
    return out;
  }
  function mouse(cx, ground) {
    var c = '#a8a29e', s = '#57534e';
    return '<path d="M' + (cx + 18) + ',' + (ground - 8) + ' q22,4 30,-14" fill="none" stroke="' + s + '" stroke-width="2.5" stroke-linecap="round"/>' +
      '<ellipse cx="' + cx + '" cy="' + (ground - 11) + '" rx="22" ry="12" fill="' + c + '" stroke="' + s + '" stroke-width="2.5"/>' +
      '<circle cx="' + (cx - 20) + '" cy="' + (ground - 14) + '" r="9" fill="' + c + '" stroke="' + s + '" stroke-width="2.5"/>' +
      '<circle cx="' + (cx - 16) + '" cy="' + (ground - 25) + '" r="6" fill="#e7e5e4" stroke="' + s + '" stroke-width="2"/>' +
      '<circle cx="' + (cx - 24) + '" cy="' + (ground - 16) + '" r="1.8" fill="' + INK + '"/>';
  }
  function leafShape(cx, cy, len, half) {
    var x0 = cx - len / 2, x1 = cx + len / 2;
    return '<path d="M' + x0 + ',' + cy + ' Q' + cx + ',' + (cy - 2 * half) + ' ' + x1 + ',' + cy + ' Q' + cx + ',' + (cy + 2 * half) + ' ' + x0 + ',' + cy + ' Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<path d="M' + x0 + ',' + cy + ' L' + x1 + ',' + cy + '" stroke="' + GREEN + '" stroke-width="2"/>';
  }
  function kid(cx, cy) {
    return '<path d="M' + (cx - 22) + ',' + (cy + 62) + ' Q' + (cx - 22) + ',' + (cy + 22) + ' ' + cx + ',' + (cy + 22) + ' Q' + (cx + 22) + ',' + (cy + 22) + ' ' + (cx + 22) + ',' + (cy + 62) + ' Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + (cx - 18) + ',' + (cy - 3) + ' Q' + cx + ',' + (cy - 26) + ' ' + (cx + 18) + ',' + (cy - 3) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx - 18) + ',' + (cy - 3) + ' Z" fill="' + INK + '"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + (cy + 2) + '" r="2.2" fill="' + INK + '"/><circle cx="' + (cx + 6) + '" cy="' + (cy + 2) + '" r="2.2" fill="' + INK + '"/>';
  }
  function miniPlant(x, y) {   // a tiny plant cell for a group of cells
    return '<g class="mini"><rect x="' + (x - 13) + '" y="' + (y - 10) + '" width="26" height="20" rx="3" fill="#ecfccb" stroke="' + D.COL.wall + '" stroke-width="2.5"/>' +
      '<circle cx="' + (x - 5) + '" cy="' + (y - 2) + '" r="3" fill="#16a34a"/><circle cx="' + (x + 6) + '" cy="' + (y + 3) + '" r="3" fill="#16a34a"/></g>';
  }
  function miniAnimal(x, y) {
    return '<g class="mini"><circle cx="' + x + '" cy="' + y + '" r="12" fill="#fce7f3" stroke="' + PINK + '" stroke-width="2.5"/>' +
      '<circle cx="' + (x + 1) + '" cy="' + (y - 1) + '" r="4.5" fill="' + D.COL.nucleus + '" stroke="' + PURPLE + '" stroke-width="1.5"/></g>';
  }

  /* ---------- hook ---------- */
  var figHook = card(
    zoom(120, 62, 42) + zoom(300, 62, 42) +
    T(120, 76, '?', '?', { size: 38, weight: 800, fill: RED }) + T(300, 76, '?', '?', { size: 38, weight: 800, fill: RED }) +
    '<path d="M120,104 L130,128 M300,104 L300,172" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 5"/>' +
    elephant(140, 206) + mouse(306, 206) +
    '<line x1="16" y1="206" x2="384" y2="206" stroke="#cbd5e1" stroke-width="3"/>' +
    lab(130, 232, 'voi', 'elephant', INK) + lab(300, 232, 'chuột', 'mouse', INK), 272);

  /* ---------- why: chain 1 (what a cell is, shapes, sizes) ---------- */
  var picLife = (function () {
    var s = '';
    s += leafShape(70, 40, 84, 16) + '<g transform="translate(200 30) scale(0.75)">' + kid(0, 0) + '</g>' + cell('bacteria', ALL.bacteria, 316, 40, 0.3);
    s += arrow(70, 64, 70, 90, MUTED, 3) + arrow(200, 80, 200, 93, MUTED, 3) + arrow(330, 60, 330, 90, MUTED, 3);
    s += zoom(70, 144, 48) + zoom(200, 144, 48) + zoom(330, 144, 48);
    [[-27, -11], [0, -11], [27, -11], [-27, 11], [0, 11], [27, 11]].forEach(function (p) { s += miniPlant(70 + p[0], 144 + p[1]); });
    [[-13, -21], [13, -21], [-26, 0], [0, 0], [26, 0], [-13, 21], [13, 21]].forEach(function (p) { s += miniAnimal(200 + p[0], 144 + p[1]); });
    s += cell('bacteria', ALL.bacteria, 316, 144, 0.36);
    s += lab(70, 218, 'lá cây', 'leaf', GREEN) + lab(200, 218, 'người', 'human', PINK) + lab(330, 218, 'vi khuẩn', 'bacterium', ORANGE);
    return card(s, 258);
  })();

  var picJobs = (function () {
    var s = cell('animal', ALL.animal, 200, 116, 0.62);
    s += '<circle cx="36" cy="116" r="6" fill="#f59e0b"/><circle cx="54" cy="108" r="6" fill="#f59e0b"/><circle cx="54" cy="126" r="6" fill="#f59e0b"/>';
    s += arrow(70, 116, 132, 116, GREEN, 4);
    s += arrow(266, 116, 330, 116, MUTED, 4) + '<circle cx="348" cy="108" r="5" fill="#94a3b8"/><circle cx="364" cy="122" r="5" fill="#94a3b8"/><circle cx="346" cy="128" r="5" fill="#94a3b8"/>';
    s += lab(96, 30, 'lấy chất vào', 'takes in food', GREEN) + lab(304, 30, 'thải chất ra', 'gives out waste', MUTED);
    s += arrow(200, 172, 200, 192, PURPLE, 3);
    s += cell('animal', ALL.animal, 166, 216, 0.22) + cell('animal', ALL.animal, 234, 216, 0.22);
    s += lab(200, 264, 'lớn, chia đôi', 'grows, splits', PURPLE);
    return card(s, 304);
  })();

  var picShapes = (function () {
    var s = '';
    /* skin: flat cells laid like tiles */
    [[34, 78, 22], [70, 78, 18], [30, 112, 18], [64, 112, 22]].forEach(function (c, i) {
      var x = c[0], y = c[1], w = c[2];
      s += '<path class="mini" d="M' + (x - w) + ',' + (y - 8) + ' L' + (x - 4) + ',' + (y - 16) + ' L' + (x + w) + ',' + (y - 10) + ' L' + (x + w - 2) + ',' + (y + 12) + ' L' + (x - 6) + ',' + (y + 16) + ' L' + (x - w + 2) + ',' + (y + 8) + ' Z" fill="#fce7f3" stroke="' + PINK + '" stroke-width="2.5"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + D.COL.nucleus + '" stroke="' + PURPLE + '" stroke-width="1.5"/>';
      void i;
    });
    /* nerve cell: a body with short branches and one long fibre */
    var nx = 152, ny = 62;
    s += '<path d="M' + nx + ',' + ny + ' l-22,-18 m22,18 l20,-20 m-20,20 l-26,4 m26,-4 l24,6 M' + nx + ',' + ny + ' L' + nx + ',150 l-14,12 m14,-12 l0,16 m0,-16 l14,12" fill="none" stroke="#7c3aed" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle class="mini" cx="' + nx + '" cy="' + ny + '" r="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/><circle cx="' + nx + '" cy="' + ny + '" r="5" fill="' + D.COL.nucleus + '" stroke="' + PURPLE + '" stroke-width="1.5"/>';
    s += cell('bacteria', ALL.bacteria, 234, 96, 0.34) + cell('plant', ALL.plant, 346, 96, 0.38);
    s += '<path d="M152,184 V230 M340,138 V230" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 5"/>';
    s += lab(68, 196, 'da người', 'skin', PINK) + lab(152, 254, 'thần kinh', 'nerve', '#7c3aed') + lab(248, 196, 'vi khuẩn', 'bacterium', ORANGE) + lab(340, 254, 'lá cây', 'leaf', GREEN);
    return card(s, 294);
  })();

  /** A label with a line to the point p. side: 'above' (label above the point: the line leaves from under the English line),
   *  'below' (label below the point: the line leaves from above the Vietnamese line), 'left' (text ends at lx, line leaves
   *  from its right), 'right' (text starts at lx, line leaves from its left). The line never crosses the label text. */
  function tag(p, lx, ly, vi, en, color, size, side) {
    size = size || 23;
    var sx = lx, sy, anchor = 'middle';
    if (side === 'above') sy = ly + Math.round(size * 1.15) + 6;
    else if (side === 'below') sy = ly - Math.round(size * 0.85) - 4;
    else if (side === 'left') { anchor = 'end'; sx = lx + 10; sy = ly - Math.round(size * 0.35); }
    else { anchor = 'start'; sx = lx - 10; sy = ly - Math.round(size * 0.35); }
    return leader(sx, sy, p, color) + lab(lx, ly, vi, en, color, size, anchor);
  }
  var pt = D.pt, edge = D.edge;

  /* labels on two levels, each with its own line to its size bar */
  var picSizes = (function () {
    var y = 192, s = D.ruler(y);
    var xb = M.rulerX(Math.sqrt(10)), xc = M.rulerX(Math.sqrt(1000)), xe = M.rulerX(1000), top = y - 36;
    [[xb, 128], [xc, 66], [xe, 128]].forEach(function (l) { s += '<line class="leader" x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[0] + '" y2="' + top + '" stroke="' + MUTED + '" stroke-width="2"/>'; });
    s += lab(76, 94, 'vi khuẩn', 'bacteria', ORANGE) + lab(xc, 32, 'tế bào người, cây', 'human, plant cells', PINK) + lab(326, 94, 'trứng cá', 'fish egg', INK);
    s += lab(104, 264, 'kính hiển vi', 'microscope', PURPLE) + lab(306, 264, 'mắt thường', 'naked eye', GREEN);
    return card(s, 304);
  })();

  /* ---------- why: chain 2 (the three main parts) ---------- */
  var A1 = { x: 146, y: 118, k: 0.92 };
  function animalAt(A) { return cell('animal', ALL.animal, A.x, A.y, A.k); }
  var picMembrane = (function () {
    var s = animalAt(A1);
    s += '<circle cx="20" cy="166" r="5" fill="#f59e0b"/>' + arrow(28, 162, 82, 138, GREEN, 4);
    s += arrow(92, 92, 50, 68, MUTED, 4);
    s += tag(at('animal', 'membrane', A1.x, A1.y, A1.k), 234, 34, 'màng tế bào', 'cell membrane', PINK, 23, 'right');
    s += lab(38, 200, 'vào', 'in', GREEN) + lab(38, 34, 'ra', 'out', MUTED);
    return card(s, 240);
  })();
  var A0 = { x: 106, y: 118, k: 0.92 };
  var picCyto = card(animalAt(A0) + tag(at('animal', 'cytoplasm', A0.x, A0.y, A0.k), 230, 120, 'tế bào chất', 'cytoplasm', '#a16207', 23, 'right'), 240);
  var A2 = { x: 200, y: 134, k: 0.94 };
  var picNucleus = card(animalAt(A2) +
    tag(at('animal', 'nucleus', A2.x, A2.y, A2.k), 62, 34, 'nhân', 'nucleus', PURPLE, 23, 'above') +
    tag(at('animal', 'dna', A2.x, A2.y, A2.k), 214, 244, 'vật chất di truyền', 'genetic material', PURPLE, 23, 'below'), 284);
  var picProEu = (function () {
    var B = { x: 84, y: 124, k: 0.62 }, E = { x: 300, y: 124, k: 0.62 };
    var s = cell('bacteria', ALL.bacteria, B.x, B.y, B.k) + cell('animal', ALL.animal, E.x, E.y, E.k);
    s += tag(pt(10, -12, B.x, B.y, B.k), 72, 30, 'vùng nhân', 'nucleoid', PURPLE, 23, 'above');
    s += tag(at('animal', 'nucleus', E.x, E.y, E.k), 296, 30, 'màng nhân', 'nuclear membrane', PURPLE, 23, 'above');
    s += lab(100, 206, 'nhân sơ', 'prokaryotic', ORANGE) + lab(300, 206, 'nhân thực', 'eukaryotic', PINK);
    return card(s, 246);
  })();

  /* ---------- why: chain 3 (animal and plant cells) ---------- */
  var picPair = card(
    cell('animal', ALL.animal, 100, 96, 0.68) + cell('plant', ALL.plant, 296, 96, 0.72) +
    lab(100, 190, 'động vật', 'animal', PINK) + lab(298, 190, 'thực vật', 'plant', GREEN), 230);

  var PB = { x: 290, y: 132, k: 0.92 };
  function plantAt(P) { return cell('plant', ALL.plant, P.x, P.y, P.k); }
  var picWall = card(plantAt(PB) +
    tag(at('plant', 'membrane', PB.x, PB.y, PB.k), 86, 30, 'màng tế bào', 'cell membrane', '#4d7c0f', 23, 'above') +
    tag(at('plant', 'wall', PB.x, PB.y, PB.k), 94, 228, 'thành tế bào', 'cell wall', GREEN, 23, 'below'), 268);
  var picChloro = (function () {
    var PB = { x: 290, y: 142, k: 0.92 };
    var c = D.LAYOUT.plant.chloro[0], pc = pt(c[0], c[1], PB.x, PB.y, PB.k);
    var sun = '<g class="sun"><circle cx="44" cy="60" r="18" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
    for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; sun += '<line x1="' + n1(44 + 23 * Math.cos(a)) + '" y1="' + n1(60 + 23 * Math.sin(a)) + '" x2="' + n1(44 + 33 * Math.cos(a)) + '" y2="' + n1(60 + 33 * Math.sin(a)) + '" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>'; }
    sun += '</g>';
    return card(plantAt(PB) + sun + arrow(80, 82, 178, 120, '#eab308', 4, '6 5') +
      tag(pc, 326, 28, 'lục lạp', 'chloroplast', GREEN, 23, 'above') + lab(74, 142, 'ánh sáng', 'light', '#a16207'), 226);
  })();
  var PV = { x: 200, y: 92, k: 0.94 };
  var picVacuole = card(plantAt(PV) + tag(pt(46, 14, PV.x, PV.y, PV.k), 236, 208, 'không bào lớn', 'large vacuole', BLUE, 23, 'below'), 248);
  /* c-chloro: an onion-scale cell with nucleus and mitochondria, no chloroplasts. Its outer edge is only dashed: what lies there is the question */
  var picOnion = (function () {
    var s = '<rect class="edge-open" x="20" y="20" width="360" height="168" rx="18" fill="#fdf4ff" stroke="#a21caf" stroke-width="3" stroke-dasharray="8 6"/>';
    s += D.nucleus(110, 88, 1.45) + lab(110, 150, 'nhân', 'nucleus', PURPLE);
    s += D.mito(230, 58, 1.5) + D.mito(326, 66, 1.5) + D.mito(270, 104, 1.5) + lab(276, 150, 'ti thể', 'mitochondria', ORANGE);
    s += lab(200, 218, 'không có lục lạp', 'no chloroplasts', GREEN);
    return card(s, 258);
  })();

  /* ---------- summary ---------- */
  var picParts3 = (function () {
    var C = { x: 110, y: 108, k: 0.88 }, s = cell('animal', ALL.animal, C.x, C.y, C.k);
    s += tag(at('animal', 'membrane', C.x, C.y, C.k), 232, 36, 'màng tế bào', 'cell membrane', PINK, 23, 'right');
    s += tag(at('animal', 'cytoplasm', C.x, C.y, C.k), 232, 116, 'tế bào chất', 'cytoplasm', '#a16207', 23, 'right');
    s += tag(at('animal', 'nucleus-b', C.x, C.y, C.k), 102, 216, 'nhân', 'nucleus', PURPLE, 23, 'below');
    return card(s, 256);
  })();

  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 622" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="622" rx="16" fill="#f8fafc"/>';
    function box(x, y, w, h, color) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="' + color + '" stroke-width="3"/>'; }
    s += '<path d="M200,180 V190 M200,250 V260 M200,388 V400 M200,528 V540" stroke="#94a3b8" stroke-width="3"/>';
    /* top: the three main parts (cell on the right, labels on the left) */
    var C = { x: 310, y: 94, k: 0.64 };
    s += box(8, 10, 384, 170, '#f9a8d4') + cell('animal', ALL.animal, C.x, C.y, C.k);
    s += tag(edge(Math.PI + 0.75, C.x, C.y, C.k), 190, 38, 'màng tế bào', 'membrane', PINK, 23, 'left');
    s += tag(pt(-14, 52, C.x, C.y, C.k), 190, 142, 'tế bào chất', 'cytoplasm', '#a16207', 23, 'left');
    s += tag(at('animal', 'nucleus-l', C.x, C.y, C.k), 190, 90, 'nhân', 'nucleus', PURPLE, 23, 'left');
    /* centre */
    s += '<rect x="110" y="190" width="180" height="60" rx="18" fill="#fce7f3" stroke="' + PINK + '" stroke-width="4"/>' +
      D.T(200, 217, 'TẾ BÀO', 'CELLS', 23, '#831843');
    /* prokaryotic and eukaryotic */
    s += box(8, 260, 384, 128, '#fdba74') + cell('bacteria', ALL.bacteria, 90, 302, 0.42) + cell('animal', ALL.animal, 298, 302, 0.42);
    s += lab(104, 354, 'nhân sơ', 'prokaryotic', ORANGE) + lab(298, 354, 'nhân thực', 'eukaryotic', PINK);
    /* animal and plant */
    s += box(8, 400, 384, 128, '#86efac') + cell('animal', ALL.animal, 104, 442, 0.42) + cell('plant', ALL.plant, 298, 442, 0.4);
    s += lab(104, 494, 'động vật', 'animal', PINK) + lab(298, 494, 'thực vật', 'plant', GREEN);
    /* size */
    s += box(8, 540, 384, 74, '#c4b5fd');
    s += '<circle cx="44" cy="572" r="16" fill="#fff" stroke="' + PURPLE + '" stroke-width="4"/><line x1="56" y1="584" x2="72" y2="600" stroke="' + PURPLE + '" stroke-width="6" stroke-linecap="round"/>';
    s += lab(232, 570, 'hầu hết 1–100 µm', 'mostly 1–100 µm', PURPLE);
    return s + '</svg>';
  })();

  /* ---------- apply: the textbook's model of a cell (bag of jelly, with or without a box) ---------- */
  var picModel = (function () {
    function bag(cx, cy) {
      return '<path d="M' + (cx - 54) + ',' + (cy - 44) + ' L' + (cx + 54) + ',' + (cy - 44) + ' Q' + (cx + 62) + ',' + (cy + 10) + ' ' + (cx + 50) + ',' + (cy + 48) + ' Q' + cx + ',' + (cy + 60) + ' ' + (cx - 50) + ',' + (cy + 48) + ' Q' + (cx - 62) + ',' + (cy + 10) + ' ' + (cx - 54) + ',' + (cy - 44) + ' Z" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' +
        '<line x1="' + (cx - 54) + '" y1="' + (cy - 36) + '" x2="' + (cx + 54) + '" y2="' + (cy - 36) + '" stroke="#a16207" stroke-width="3"/>' +
        '<circle cx="' + (cx - 14) + '" cy="' + (cy + 6) + '" r="16" fill="' + D.COL.nucleus + '" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
        '<ellipse cx="' + (cx + 26) + '" cy="' + (cy - 8) + '" rx="12" ry="6" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2"/>' +
        '<ellipse cx="' + (cx + 22) + '" cy="' + (cy + 26) + '" rx="12" ry="6" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2"/>';
    }
    var s = '<rect x="22" y="28" width="156" height="140" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="4"/>' + bag(100, 100) + bag(296, 100);
    s += lab(100, 200, 'túi trong hộp', 'bag in a box', BLUE) + lab(296, 200, 'chỉ có túi', 'bag only', '#a16207');
    return card(s, 240);
  })();

  /* ---------- apply a-green: real visual of Earth from space zooming into a green leaf (no text-box answer leak) ---------- */
  var picEarthGreen = (function () {
    var s = '<rect x="12" y="12" width="376" height="170" rx="12" fill="#0f172a"/>';
    /* stars */
    [[34, 34], [68, 52], [44, 146], [190, 32], [220, 154], [356, 36], [364, 148]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="#e2e8f0"/>';
    });
    /* Earth globe with green forested continents */
    s += '<circle cx="118" cy="98" r="64" fill="#2563eb" stroke="#93c5fd" stroke-width="3"/>';
    s += '<path d="M78,74 Q96,52 126,64 Q142,74 134,94 Q122,108 102,104 Q82,102 78,74 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>';
    s += '<path d="M126,112 Q148,104 160,122 Q156,144 134,148 Q116,142 126,112 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>';
    s += '<path d="M76,122 Q88,118 94,132 Q84,144 74,134 Z" fill="#4ade80"/>';
    /* zoom lines from green forest to a leaf inset with "?" */
    s += '<path d="M134,82 L246,50 M134,94 L246,144" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += zoom(298, 98, 56);
    s += leafShape(298, 118, 74, 16);
    s += T(298, 84, '?', '?', { size: 32, weight: 800, fill: RED });
    s += lab(118, 212, 'Trái Đất', 'Earth', BLUE) + lab(298, 212, 'xanh do đâu?', 'why green?', GREEN);
    return card(s, 252);
  })();

  /* ---------- Added 12/12/2026 (idea only from OpenSciEd Middle School Science (version and unit not checked), CC BY-NC 4.0, https://www.openscied.org/; Tự soạn theo SGK KHTN 6 (Kết nối tri thức), Bài 18–19; words and pictures our own) ---------- */
  /* apply after a-handwash: a plant above and below the soil line; leaf-cell inset with chloroplasts, root-cell inset with
     wall, nucleus and large vacuole but NO chloroplasts and a "?". Labels only "Lá" and "Rễ" (no "dark"/"light": it would answer) */
  var picRootCell = (function () {
    var K = 0.42, LC = { x: 296, y: 60 }, RC = { x: 286, y: 164 };
    var s = '<rect x="12" y="114" width="376" height="96" fill="#f3e4cd"/><line x1="12" y1="114" x2="388" y2="114" stroke="#92400e" stroke-width="3"/>';
    s += '<path d="M110,114 V38" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round"/>' +
      leafShape(84, 62, 52, 12) + leafShape(136, 82, 52, 12) + leafShape(90, 98, 44, 10);
    s += '<g class="roots" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round">' +
      '<path d="M110,114 V190"/><path d="M110,132 Q90,146 76,170"/><path d="M110,140 Q132,156 146,182"/><path d="M110,160 Q98,174 90,196"/><path d="M110,166 Q122,180 128,200"/></g>';
    s += '<rect x="236" y="22" width="140" height="76" rx="10" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<rect x="230" y="126" width="152" height="76" rx="10" fill="#fff" stroke="#92400e" stroke-width="3"/>';
    s += '<g class="leaf-cell">' + cell('plant', ALL.plant, LC.x, LC.y, K) + '</g>';
    s += '<g class="root-cell">' + cell('plant', ALL.plant.filter(function (p) { return p !== 'chloro'; }), RC.x, RC.y, K) + '</g>';
    s += '<path d="M150,80 L236,60" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      '<path d="M146,182 L230,164" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += lab(164, 34, 'Lá', 'Leaf', GREEN) + lab(42, 144, 'Rễ', 'Root', '#78350f') + lab(358, 176, '?', '?', ORANGE, 30);
    return card(s, 220);
  })();

  KL.registerLesson({
    id: 'b6-cells',
    version: 6,
    minutes: 35,
    summary: q('Con voi to hơn con chuột hàng nghìn lần. Vậy tế bào của voi có to hơn tế bào của chuột không?',
      'An elephant is thousands of times bigger than a mouse. So are an elephant\'s cells bigger than a mouse\'s?'),

    terms: [
      { vi: 'tế bào', en: 'cell', note: q('đơn vị rất nhỏ cấu tạo nên mọi cơ thể sống', 'the tiny unit that every living thing is made of') },
      { vi: 'màng tế bào', en: 'cell membrane', note: q('lớp bao bọc tế bào chất, cho các chất đi vào, đi ra', 'the layer around the cytoplasm that lets substances in and out') },
      { vi: 'tế bào chất', en: 'cytoplasm', note: q('vùng giữa màng tế bào và nhân, nơi diễn ra phần lớn hoạt động trao đổi chất', 'the part between the membrane and the nucleus, where most of the cell\'s chemistry happens') },
      { vi: 'nhân / vùng nhân', en: 'nucleus / nucleoid', note: q('nơi chứa vật chất di truyền, điều khiển mọi hoạt động sống của tế bào', 'where the genetic material is; it controls the life of the cell') },
      { vi: 'tế bào nhân sơ / tế bào nhân thực', en: 'prokaryotic cell / eukaryotic cell', note: q('nhân sơ chưa có màng nhân (vi khuẩn); nhân thực có nhân hoàn chỉnh', 'prokaryotic: no nuclear membrane (bacteria); eukaryotic: a real nucleus') },
      { vi: 'thành tế bào', en: 'cell wall', note: q('lớp bọc ngoài màng tế bào ở thực vật và nhiều vi khuẩn, giữ hình dạng và bảo vệ tế bào', 'the layer outside the membrane in plants and many bacteria; it keeps the shape and protects the cell') },
      { vi: 'lục lạp', en: 'chloroplast', note: q('bào quan chứa diệp lục, nơi diễn ra quang hợp; có ở thực vật và tảo', 'the part with chlorophyll where photosynthesis happens; found in plants and algae') },
      { vi: 'không bào', en: 'vacuole', note: q('tế bào thực vật có không bào lớn chứa sắc tố, chất thải, chất dự trữ; tế bào động vật có không bào nhỏ hoặc không có', 'plant cells have a large one holding pigments, waste or stored food; animal cells have small ones or none') },
      { vi: 'ti thể', en: 'mitochondrion (plural: mitochondria)' },
      { vi: 'kính hiển vi', en: 'microscope' },
      { vi: 'micromet (µm)', en: 'micrometre (µm)', note: q('1 mm = 1 000 µm', '1 mm = 1 000 µm') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Bùi Loan_Khoa học tự nhiên', verified: '2026-12-16',
        title: { vi: 'Hướng dẫn làm mô hình tế bào thực vật và động vật', en: 'Step-by-step plant and animal cell model guide' },
        url: 'https://www.youtube.com/watch?v=d1coc58HYWo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cấu tạo tế bào, nhân sơ vs nhân thực, thực vật vs động vật', en: 'Cell parts, prokaryotes vs eukaryotes, plant vs animal' },
        url: 'https://www.youtube.com/watch?v=8VYybv3t9r8' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Chức năng màng, tế bào chất, nhân và thành tế bào, lục lạp', en: 'Functions of membrane, cytoplasm, nucleus, cell wall' },
        url: 'https://www.youtube.com/watch?v=LcxjVWi8WpM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tế bào động vật và thực vật (tiếng Anh)', 'Animal cells and plant cells (English)'),
        url: search('animal cell vs plant cell for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tế bào nhân sơ và nhân thực (tiếng Anh)', 'Prokaryotic and eukaryotic cells (English)'),
        url: search('prokaryotic vs eukaryotic cells simple') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Giả sử một con voi nặng hơn một con chuột khoảng 100 000 lần. Cơ thể cả hai đều được làm từ những đơn vị rất nhỏ gọi là tế bào.',
          'Suppose an elephant weighs about 100 000 times more than a mouse. Both bodies are made of very small units called cells.'),
        figure: { svg: figHook, alt: q('Một con voi và một con chuột đứng trên mặt đất. Phía trên mỗi con có một vòng phóng to chứa dấu hỏi.', 'An elephant and a mouse on the ground. Above each one is a zoom circle with a question mark.') },
        prompt: q('Tế bào của voi so với tế bào của chuột thế nào?', 'How do an elephant\'s cells compare with a mouse\'s cells?'),
        options: [
          { text: q('To hơn rất nhiều, vì voi to hơn', 'Much bigger, because the elephant is bigger') },
          { text: q('Gần như cùng cỡ, voi có nhiều tế bào hơn', 'About the same size; the elephant has more cells') },
          { text: q('Voi không có tế bào, chỉ vật nhỏ mới có', 'Elephants have no cells; only small things do') }
        ],
        answer: 1,
        reveal: q('Tế bào của voi và của chuột có cỡ gần như nhau, phần lớn chỉ khoảng 10–100 µm (1 mm = 1 000 µm). Voi to vì có **nhiều tế bào hơn** hẳn, chứ không phải vì tế bào to hơn. Mọi cơ thể sống, từ vi khuẩn tới cá voi, đều được cấu tạo từ **tế bào**.',
          'Elephant cells and mouse cells are about the same size, mostly only about 10–100 µm (1 mm = 1 000 µm). The elephant is big because it has **far more cells**, not bigger ones. Every living thing, from bacteria to whales, is made of **cells**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('**Trò 1:** lắp từng loại tế bào rồi bấm “Kiểm tra”. **Trò 2:** đoán trước rồi mới xem thước. Lần đầu mà sai, con làm đúng một ca mới rồi quay lại.',
          '**Game 1:** build each kind of cell, then press “Check”. **Game 2:** predict before you see the ruler. If a first try is wrong, get a new case right, then come back.'),
        widget: 'b6-cells/cell-builder',
        tasks: [
          { id: 'animal', auto: true, text: q('Lắp đúng **tế bào động vật** ngay lần kiểm tra đầu.', 'Build the **animal cell** right on your first check.') },
          { id: 'plant', auto: true, text: q('Lắp đúng **tế bào thực vật** ngay lần kiểm tra đầu.', 'Build the **plant cell** right on your first check.') },
          { id: 'bacteria', auto: true, text: q('Lắp đúng **tế bào vi khuẩn** ngay lần kiểm tra đầu.', 'Build the **bacterial cell** right on your first check.') },
          { id: 'chloro', auto: true, text: q('Thử thêm lục lạp vào tế bào động vật và đoán đúng kết quả ngay lần đầu.', 'Try adding chloroplasts to an animal cell and predict the result right the first time.') },
          { id: 'size', auto: true, text: q('Ở trò 2, đoán đúng ngay lần đầu cho cả vi khuẩn và trứng cá.', 'In game 2, predict right the first time for both the bacterium and the fish egg.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở trò chơi, mỗi loại tế bào cần một bộ thành phần riêng. Trước hết, ta xem tế bào là gì và to cỡ nào.',
            'In the game, each kind of cell needs its own set of parts. First, let us see what a cell is and how big it is.') },
          { type: 'chain', title: q('Tế bào là gì, to cỡ nào?', 'What is a cell, and how big is it?'), items: [
            { svg: picLife, alt: q('Một chiếc lá, một bạn nhỏ và một vi khuẩn. Phóng to lá thấy 6 tế bào hình hộp, phóng to da người thấy 7 tế bào tròn, còn vi khuẩn chỉ là một tế bào.', 'A leaf, a child and a bacterium. Zooming into the leaf shows 6 box-shaped cells, into the skin 7 round cells; the bacterium is just one cell.'),
              text: q('Lá cây, cơ thể người hay vi khuẩn đều được cấu tạo từ **tế bào**. Vi khuẩn chỉ có một tế bào.', 'Leaves, the human body and bacteria are all made of **cells**. A bacterium is just one cell.') },
            { svg: picJobs, alt: q('Một tế bào lấy chất dinh dưỡng vào, thải chất thải ra, lớn lên rồi chia thành hai tế bào.', 'A cell takes in food, gives out waste, grows and splits into two cells.'),
              text: q('Tế bào tự lấy chất, lớn lên, thải chất thải, sinh sản, nên là **đơn vị cơ bản của sự sống**.', 'A cell takes in food, grows, gets rid of waste and reproduces, so it is **the basic unit of life**.') },
            { svg: picShapes, alt: q('Bốn loại tế bào: tế bào da dẹt xếp sát nhau, tế bào thần kinh có nhánh dài, vi khuẩn hình que, tế bào lá hình hộp.', 'Four kinds of cells: flat skin cells packed together, a nerve cell with long branches, a rod-shaped bacterium, a box-shaped leaf cell.'),
              text: q('Mỗi loại tế bào có hình dạng riêng, hợp với chức năng. Tế bào thần kinh có nhánh dài để truyền tin.', 'Each kind of cell has its own shape that suits its job. A nerve cell has long branches to pass on signals.') },
            { svg: picSizes, alt: q('Thước cỡ: vi khuẩn 1–10 µm, tế bào người và cây 10–100 µm, trứng cá khoảng 1 mm.', 'Size ruler: bacteria 1–10 µm, human and plant cells 10–100 µm, a fish egg about 1 mm.'),
              text: q('Hầu hết tế bào chỉ 1–100 µm, cần kính hiển vi. Trứng cá chưa thụ tinh khoảng 1 mm, mắt thường thấy được.', 'Most cells are 1–100 µm and need a microscope. An unfertilised fish egg is about 1 mm, visible to the eye.') }
          ] },
          { type: 'check', question: { id: 'c-eye', type: 'mcq',
            prompt: q('Vài quả trứng cá chưa thụ tinh nằm trên chiếc thìa, ngay cạnh mu bàn tay. Vì sao mắt thường thấy rõ từng quả trứng cá mà không thấy từng tế bào da tay?', 'Unfertilised fish eggs sit on a spoon right beside the back of a hand. Why can your naked eye see each fish egg but not each skin cell?'),
            options: [
              { text: q('Trứng cá khoảng 1 mm, lớn hơn ngưỡng mắt thấy', 'A fish egg is about 1 mm, above the eye limit'), correct: true, feedback: q('Mắt thường thấy vật từ khoảng 0,1 mm trở lên. Tế bào da chỉ vài chục µm nên phải dùng kính hiển vi.', 'The eye sees things from about 0.1 mm up. A skin cell is only tens of µm, so it needs a microscope.') },
              { text: q('Da tay là lớp liền khối, không làm từ tế bào', 'Skin is a solid sheet, not made of cells'), feedback: q('Da là một phần của cơ thể sống. Mọi cơ thể sống được cấu tạo từ gì?', 'Skin is part of a living body. What is every living thing made of?') },
              { text: q('Trứng cá chưa thụ tinh không phải một tế bào', 'An unfertilised fish egg is not a single cell'), feedback: q('Trứng cá chưa thụ tinh đúng là một tế bào. Con so nó với tế bào da xem khác nhau điều gì.', 'An unfertilised fish egg really is a single cell. Compare it with a skin cell: what is different?') },
              { text: q('Tế bào da hoàn toàn trong suốt nên không thấy', 'Skin cells are fully see-through so we miss them'), feedback: q('Màu sắc không phải lí do chính. Con xem lại thước cỡ ở trên.', 'Colour is not the main reason. Look at the size ruler above again.') }
            ],
            explain: q('Ngưỡng mắt thường là khoảng 0,1 mm (100 µm). Trứng cá chưa thụ tinh cỡ 1 mm vượt ngưỡng này, còn tế bào da nhỏ hơn nhiều.', 'The naked-eye limit is about 0.1 mm (100 µm). An unfertilised fish egg at 1 mm is above it; skin cells are far below.') } },
          { type: 'callout', kind: 'myth', text: q('**“Con vật to thì tế bào cũng to.”** Không đúng. Tế bào của voi và của chuột có cỡ gần như nhau. Voi to vì có nhiều tế bào hơn rất nhiều.',
            '**“A big animal has big cells.”** Not true. Elephant cells and mouse cells are about the same size. The elephant is big because it has far more cells.') },
          { type: 'callout', kind: 'warning', text: q('Muốn xem tế bào bằng kính hiển vi, con hãy làm cùng bố mẹ hoặc thầy cô. Lam kính bằng thuỷ tinh mỏng, dễ vỡ và sắc, cầm nhẹ ở mép. Không chiếu đèn mạnh hay ánh nắng thẳng vào mắt qua kính.',
            'To look at cells with a microscope, do it with a parent or teacher. Glass slides are thin, break easily and are sharp, so hold them gently by the edges. Never point strong light or sunlight into your eye through the lens.') },
          { type: 'chain', title: q('Tế bào gồm những thành phần nào?', 'What is a cell made of?'), items: [
            { svg: picMembrane, alt: q('Một tế bào động vật, viền ngoài được chú thích là màng tế bào. Một hạt chất dinh dưỡng đi vào, một hạt chất thải đi ra qua màng.', 'An animal cell; its outer edge is labelled cell membrane. A bit of food goes in and a bit of waste comes out through it.'),
              text: q('**Màng tế bào** bao bọc tế bào chất và cho các chất đi vào, đi ra. Mọi tế bào đều có màng.', 'The **cell membrane** wraps the cytoplasm and lets substances in and out. Every cell has one.') },
            { svg: picCyto, alt: q('Cùng tế bào đó, phần nền màu hồng nhạt giữa màng và nhân được chú thích là tế bào chất.', 'The same cell; the pale pink part between the membrane and the nucleus is labelled cytoplasm.'),
              text: q('**Tế bào chất** nằm giữa màng và nhân. Phần lớn hoạt động trao đổi chất của tế bào diễn ra ở đây.', 'The **cytoplasm** lies between the membrane and the nucleus. Most of the cell\'s chemistry happens here.') },
            { svg: picNucleus, alt: q('Cùng tế bào đó, quả cầu tím có viền được chú thích là nhân, sợi bên trong là vật chất di truyền.', 'The same cell; the purple ball with a rim is labelled nucleus, the thread inside is the genetic material.'),
              text: q('**Nhân** chứa vật chất di truyền, là trung tâm điều khiển mọi hoạt động sống của tế bào.', 'The **nucleus** holds the genetic material and controls everything the cell does.') },
            { svg: picProEu, alt: q('Bên trái là vi khuẩn: sợi vật chất di truyền nằm thẳng trong tế bào chất, không có màng bao, gọi là vùng nhân. Bên phải là tế bào động vật có nhân được màng nhân bao bọc.', 'Left: a bacterium, its genetic thread lies loose in the cytoplasm with no membrane around it: the nucleoid. Right: an animal cell whose nucleus has a nuclear membrane.'),
              text: q('Khi vật chất di truyền chưa có màng bao, đó là **tế bào nhân sơ**; có màng nhân là **tế bào nhân thực**.', 'With no membrane around the genetic material, a cell is **prokaryotic**; with a nuclear membrane, it is **eukaryotic**.') }
          ] },
          { type: 'check', question: { id: 'c-nucleoid', type: 'mcq',
            prompt: q('Soi nước ao bằng kính hiển vi điện tử, ta thấy một tế bào không có ti thể và vật chất di truyền nằm trần ở vùng nhân. Đó là loại tế bào nào?', 'Under an electron microscope, a pond-water cell has no mitochondria and its genetic thread lies bare in a nucleoid. What kind of cell is it?'),
            options: [
              { text: q('Tế bào nhân sơ, như vi khuẩn', 'A prokaryotic cell, like a bacterium'), correct: true, feedback: q('Tế bào nhân sơ chưa có màng nhân và không có bào quan có màng như ti thể; vi khuẩn thuộc nhóm này.', 'A prokaryotic cell has no nuclear membrane and no membrane-bound organelles like mitochondria; bacteria belong to this group.') },
              { text: q('Tế bào nhân thực, như tế bào da', 'A eukaryotic cell, like a skin cell'), feedback: q('Tế bào nhân thực có nhân được màng nhân bao bọc và có ti thể. Mẫu này thiếu cả hai.', 'A eukaryotic cell has a membrane-wrapped nucleus and mitochondria. This specimen lacks both.') },
              { text: q('Tế bào thực vật, như tế bào lá', 'A plant cell, like a leaf cell'), feedback: q('Tế bào thực vật là tế bào nhân thực, có màng nhân hoàn chỉnh và có ti thể.', 'Plant cells are eukaryotic, with a complete nuclear membrane and mitochondria.') },
              { text: q('Tế bào đã chết nên mất màng nhân', 'A dead cell with no nuclear membrane left'), feedback: q('Vùng nhân không phải nhân bị vỡ. Có những tế bào sống bình thường với cấu tạo này.', 'A nucleoid is not a broken nucleus. Some cells live perfectly well with this structure.') }
            ],
            explain: q('Không có màng nhân và không có bào quan có màng như ti thể là dấu hiệu của tế bào nhân sơ.', 'Having no nuclear membrane and no membrane-bound organelles like mitochondria marks a prokaryotic cell.') } },
          { type: 'callout', kind: 'myth', text: q('**“Tế bào nào cũng có nhân.”** Không đúng. Vi khuẩn là tế bào nhân sơ nên chỉ có vùng nhân, chưa có màng nhân; ngay trong cơ thể người, tế bào hồng cầu trưởng thành cũng không có nhân.',
            '**“Every cell has a nucleus.”** Not true. Bacteria are prokaryotic with only a nucleoid and no nuclear membrane; even in the human body, mature red blood cells have no nucleus.') },
          { type: 'chain', title: q('Tế bào động vật và tế bào thực vật', 'Animal cells and plant cells'), items: [
            { svg: picPair, alt: q('Tế bào động vật hình tròn không đều và tế bào thực vật hình hộp, cạnh nhau. Tế bào thực vật có thêm lớp vỏ xanh, các hạt lục lạp và một không bào lớn.', 'An irregular round animal cell next to a box-shaped plant cell. The plant cell also has a green outer layer, chloroplasts and one large vacuole.'),
              text: q('Cả hai đều là tế bào nhân thực, đều có màng tế bào, tế bào chất, nhân và ti thể.', 'Both are eukaryotic cells, with a cell membrane, cytoplasm, a nucleus and mitochondria.') },
            { svg: picWall, alt: q('Tế bào thực vật có hai lớp viền: lớp ngoài dày màu xanh là thành tế bào, đường viền ngay bên trong là màng tế bào.', 'A plant cell with two outlines: the thick green outer layer is the cell wall, the line just inside it is the cell membrane.'),
              text: q('**Thành tế bào** là lớp vỏ cứng bọc ngoài màng ở thực vật, giúp bảo vệ và giữ hình dạng tế bào.', 'The **cell wall** is a stiff outer layer around a plant cell\'s membrane that protects it and holds its shape.') },
            { svg: picChloro, alt: q('Mặt Trời chiếu vào tế bào thực vật. Các hạt màu xanh trong tế bào được chú thích là lục lạp.', 'The sun shines on a plant cell. The green grains inside are labelled chloroplasts.'),
              text: q('**Lục lạp** chứa chất diệp lục, hấp thụ ánh sáng mặt trời để thực vật quang hợp tạo chất hữu cơ.', '**Chloroplasts** hold chlorophyll, which absorbs sunlight so plants can photosynthesise food.') },
            { svg: picVacuole, alt: q('Tế bào thực vật có một túi lớn màu xanh dương ở giữa, được chú thích là không bào lớn.', 'A plant cell with a big light-blue sac in the middle, labelled large vacuole.'),
              text: q('Tế bào thực vật có **không bào lớn** chứa nước, chất dự trữ; động vật chỉ có không bào nhỏ hoặc không.', 'Plant cells have a **large vacuole** for water and storage; animal cells have only small vacuoles or none.') }
          ] },
          { type: 'check', question: { id: 'c-chloro', type: 'mcq',
            prompt: q('Tế bào vảy hành có nhân, có ti thể, không có lục lạp, nên Nam đoán đó là tế bào động vật. Tìm thêm phần nào thì biết Nam đoán sai?', 'An onion-scale cell has a nucleus and mitochondria but no chloroplasts, so Nam guesses it is an animal cell. Finding which part shows he is wrong?'),
            figure: { svg: picOnion, alt: q('Sơ đồ tế bào có nhân, ba ti thể, không có lục lạp; mép ngoài vẽ nét đứt.', 'Sketch of a cell with a nucleus, three mitochondria and no chloroplasts; its outer edge is dashed.') },
            options: [
              { text: q('Thành tế bào nằm ngoài màng', 'A cell wall outside the membrane'), correct: true, feedback: q('Đúng. Tế bào động vật không có thành tế bào. Không phải tế bào thực vật nào cũng có lục lạp.', 'Right. Animal cells have no cell wall. Not every plant cell has chloroplasts.') },
              { text: q('Màng nhân bao quanh nhân', 'A membrane around the nucleus'), feedback: q('Tế bào động vật có phần này không? Nếu có thì nó không giúp phân biệt.', 'Do animal cells have this part? If so, it cannot tell the two apart.') },
              { text: q('Tế bào chất nằm trong màng', 'Cytoplasm inside the membrane'), feedback: q('Phần này có ở mọi tế bào. Con tìm phần chỉ một bên có.', 'Every cell has this part. Look for one that only one side has.') }
            ],
            explain: q('Muốn phân biệt, chọn phần mà một loại có còn loại kia không có. Lục lạp cũng gặp ở tảo, không chỉ ở thực vật.', 'To tell cells apart, pick a part that one kind has and the other lacks. Chloroplasts are found in algae too, not only in plants.') } },
          { type: 'callout', kind: 'myth', text: q('**“Chỉ thực vật có thành tế bào, động vật không có không bào.”** Chưa đúng. Nhiều vi khuẩn cũng có thành tế bào; tế bào động vật vẫn có thể có không bào nhỏ (chỉ không có không bào lớn).',
            '**“Only plants have cell walls, and animal cells have zero vacuoles.”** Not quite. Many bacteria also have cell walls; animal cells can have small vacuoles (just no large central vacuole).') },
          { type: 'callout', kind: 'model', text: q('Hình tế bào trong bài là sơ đồ phẳng, phóng to hàng nghìn lần. Tế bào thật có dạng khối và có thêm nhiều bào quan khác chưa vẽ ở đây.',
            'The cells in this lesson are flat sketches, enlarged thousands of times. Real cells are 3D and have many more parts than shown here.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ: ở giữa là tế bào. Trên: một tế bào có chú thích màng tế bào, tế bào chất, nhân. Dưới là hai hàng: vi khuẩn nhân sơ và tế bào nhân thực; tế bào động vật và tế bào thực vật. Dưới cùng: kính lúp, hầu hết tế bào chỉ 1–100 µm.',
            'Map: cells in the centre. Top: a cell labelled membrane, cytoplasm, nucleus. Below, two rows: a prokaryotic bacterium and a eukaryotic cell; an animal cell and a plant cell. Bottom: a magnifier, most cells are only 1–100 µm.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picLife, alt: q('Lá cây, người và vi khuẩn đều làm từ tế bào.', 'Leaves, people and bacteria are all made of cells.'),
            text: q('Mọi cơ thể sống đều được cấu tạo từ tế bào.', 'Every living thing is made of cells.') },
          { svg: picParts3, alt: q('Một tế bào có chú thích màng tế bào, tế bào chất và nhân.', 'A cell labelled cell membrane, cytoplasm and nucleus.'),
            text: q('Ba thành phần chính là màng tế bào, tế bào chất, nhân.', 'The three main parts: cell membrane, cytoplasm, nucleus.') },
          { svg: picProEu, alt: q('Vi khuẩn chỉ có vùng nhân, tế bào động vật có nhân.', 'A bacterium has only a nucleoid; an animal cell has a nucleus.'),
            text: q('Tế bào nhân sơ chỉ có vùng nhân, không có màng nhân.', 'Prokaryotic cells have only a nucleoid, no nuclear membrane.') },
          { svg: picPair, alt: q('Tế bào động vật và tế bào thực vật cạnh nhau.', 'An animal cell and a plant cell side by side.'),
            text: q('Tế bào thực vật có thêm các phần giữ dáng, quang hợp, dự trữ.', 'Plant cells have extra parts for support, photosynthesis and storage.') },
          { svg: picSizes, alt: q('Thước cỡ từ 1 µm đến 1 mm.', 'A size ruler from 1 µm to 1 mm.'),
            text: q('Hầu hết tế bào rất nhỏ, phải xem bằng kính hiển vi.', 'Most cells are tiny and need a microscope.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Lớp 7 con sẽ thấy lục lạp trong tế bào lá dùng ánh sáng để tạo ra chất hữu cơ, gọi là quang hợp.', 'In grade 7 you will see how chloroplasts in leaf cells use light to make food: photosynthesis.') },
          { lesson: 'b6-cell-division', note: q('Bài sau: tế bào lớn lên rồi phân chia, nhờ vậy cơ thể lớn lên.', 'Next lesson: cells grow and then divide, and that is how bodies grow.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi thành phần vào đúng nhóm.', 'Put each part in the right group.'),
            buckets: [
              { id: 'both', label: q('Có ở cả tế bào động vật và thực vật', 'In both animal and plant cells') },
              { id: 'plant', label: q('Chỉ có ở tế bào thực vật', 'Only in plant cells') }
            ],
            items: [
              { text: q('Màng tế bào', 'Cell membrane'), bucket: 'both', feedback: q('Mọi tế bào đều có màng tế bào, kể cả vi khuẩn.', 'Every cell has a membrane, even bacteria.') },
              { text: q('Tế bào chất', 'Cytoplasm'), bucket: 'both', feedback: q('Tế bào nào cũng có tế bào chất, nơi diễn ra phần lớn hoạt động trao đổi chất.', 'Every cell has cytoplasm, where most of its chemistry happens.') },
              { text: q('Nhân', 'Nucleus'), bucket: 'both', feedback: q('Tế bào động vật và thực vật đều là tế bào nhân thực, có nhân.', 'Animal and plant cells are both eukaryotic, with a nucleus.') },
              { text: q('Ti thể', 'Mitochondria'), bucket: 'both', feedback: q('Ti thể có ở cả tế bào động vật và tế bào thực vật.', 'Mitochondria are found in both animal and plant cells.') },
              { text: q('Thành tế bào', 'Cell wall'), bucket: 'plant', feedback: q('Thành tế bào giúp tế bào thực vật giữ hình dạng. Tế bào động vật chỉ có màng.', 'The wall keeps a plant cell\'s shape. Animal cells only have a membrane.') },
              { text: q('Lục lạp', 'Chloroplasts'), bucket: 'plant', feedback: q('Lục lạp giúp cây quang hợp. Tế bào động vật không có lục lạp.', 'Chloroplasts let plants photosynthesise. Animal cells have none.') },
              { text: q('Không bào lớn', 'Large vacuole'), bucket: 'plant', feedback: q('Không bào lớn là đặc điểm của tế bào thực vật; động vật chỉ có không bào nhỏ hoặc không có.', 'A large vacuole is a feature of plant cells; animal cells have only small vacuoles or none.') }
            ],
            explain: q('Tế bào thực vật có thêm thành tế bào, lục lạp và không bào lớn.', 'Plant cells also have a cell wall, chloroplasts and a large vacuole.') },

          { id: 'p-wall-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nặn tế bào da người chỉ có tế bào chất và nhân, không có lớp bọc nào. Lan nói: “Chỉ tế bào thực vật mới có lớp bọc.” Lan nhầm ở đâu?', 'Lan models a human skin cell with only cytoplasm and a nucleus, and no covering at all. She says, “Only plant cells have a covering.” What is her mistake?'),
            options: [
              { text: q('Tế bào động vật vẫn có màng tế bào', 'Animal cells still have a cell membrane'), correct: true, feedback: q('Đúng chỗ nhầm rồi. Mọi tế bào đều có màng tế bào; tế bào động vật chỉ không có thành tế bào bọc ngoài màng.', 'That is the mistake. Every cell has a membrane; animal cells only lack the outer wall.') },
              { text: q('Tế bào động vật cũng có thành tế bào', 'Animal cells also have a cell wall'), feedback: q('Tế bào động vật đúng là không có thành tế bào. Vậy lớp nào giữ tế bào chất ở bên trong?', 'Animal cells truly have no cell wall. So which layer holds the cytoplasm in?') },
              { text: q('Tế bào thực vật không có màng tế bào', 'Plant cells have no cell membrane'), feedback: q('Tế bào thực vật có cả hai lớp: màng tế bào bên trong và thành tế bào bên ngoài.', 'Plant cells have both layers: a cell membrane inside and a cell wall outside.') },
              { text: q('Lan làm đúng, không cần lớp bọc ngoài', 'Lan is right; no outer layer is needed'), feedback: q('Không có lớp bọc nào thì tế bào chất được giữ lại bằng gì?', 'With no covering at all, what would hold the cytoplasm in?') }
            ],
            explain: q('Màng tế bào có ở mọi tế bào; thành tế bào là lớp bọc thêm bên ngoài màng ở thực vật và nhiều vi khuẩn.', 'Every cell has a membrane; the cell wall is an extra layer outside it in plants and many bacteria.') },

          { id: 'p-no-wall', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu tế bào thực vật đột ngột mất thành tế bào thì bó rau tươi cắm trong lọ nước sẽ ra sao?', 'If plant cells suddenly lost their cell wall, what would happen to a bunch of leafy greens in a jar of water?'),
            options: [
              { text: q('Mềm oặt, không đứng thẳng được', 'Floppy and unable to stand upright'), correct: true, feedback: q('Thành tế bào giữ hình dạng từng tế bào nên thân rau đứng thẳng dù không có xương. Mất thành, thân rau sẽ mềm oặt.', 'The wall keeps each cell\'s shape so stems stand upright without bones. Without it, they turn floppy.') },
              { text: q('Không còn tự quang hợp được nữa', 'It could no longer photosynthesise'), feedback: q('Quang hợp diễn ra trong lục lạp, không phải ở thành tế bào. Lục lạp vẫn còn.', 'Photosynthesis happens in chloroplasts, not in the wall. They would still be there.') },
              { text: q('Tế bào mất hết tế bào chất', 'The cells would lose all cytoplasm'), feedback: q('Màng tế bào mới là lớp giữ tế bào chất bên trong. Màng vẫn còn nên tế bào chất chưa mất.', 'The membrane holds the cytoplasm in. It would still be there.') }
            ],
            explain: q('Thành tế bào giữ hình dạng từng tế bào, giúp thân và lá đứng vững.', 'The cell wall holds each cell\'s shape, helping stems and leaves stand firm.') },

          { id: 'p-which-eye', type: 'mcq', kind: 'predict',
            prompt: q('Mắt thấy được vật từ 0,1 mm. Kính lúp của Lan làm vật trông to gấp 10 lần. Mẫu nào dùng kính lúp này là đủ thấy?', 'The eye can see things from 0.1 mm. Lan\'s magnifying glass makes things look 10 times bigger. Which sample can be seen with it?'),
            options: [
              { text: q('Mẫu A: hạt phấn 0,03 mm', 'Sample A: pollen, 0.03 mm'), correct: true, feedback: q('Đúng. Qua kính, hạt phấn trông như cỡ 0,3 mm, trên mức 0,1 mm. Mắt chỉ thấy nó như một chấm nhỏ.', 'Right. Through the glass it looks like 0.3 mm, above 0.1 mm. You would see just a tiny dot.') },
              { text: q('Mẫu B: nấm men 0,005 mm', 'Sample B: yeast, 0.005 mm'), feedback: q('Con nhân cỡ mẫu này với 10 rồi so với 0,1 mm.', 'Multiply this size by 10, then compare it with 0.1 mm.') },
              { text: q('Mẫu C: hồng cầu 0,008 mm', 'Sample C: blood cell, 0.008 mm'), feedback: q('Gần được, nhưng con nhân với 10 rồi so kĩ các chữ số sau dấu phẩy.', 'Close, but multiply by 10 and compare the decimal places carefully.') },
              { text: q('Mẫu D: vi khuẩn 0,002 mm', 'Sample D: bacterium, 0.002 mm'), feedback: q('Con nhân cỡ mẫu này với 10. Kết quả đã tới 0,1 mm chưa?', 'Multiply this size by 10. Does it reach 0.1 mm?') }
            ],
            explain: q('Cỡ nhìn qua kính bằng cỡ thật nhân số lần phóng to. Chưa tới 0,1 mm thì cần kính hiển vi.', 'Size seen = real size times the magnification. If it is still under 0.1 mm, you need a microscope.') },

          { id: 'p-size-order', type: 'order', kind: 'explain',
            prompt: q('Xếp từ nhỏ nhất đến lớn nhất.', 'Put these in order from smallest to largest.'),
            items: [
              { text: q('Vi khuẩn', 'A bacterium') },
              { text: q('Tế bào da người', 'A human skin cell') },
              { text: q('Trứng cá', 'A fish egg') },
              { text: q('Con chim ruồi', 'A hummingbird') }
            ],
            wrongFeedback: q('So từng cặp, nhớ đổi về cùng một đơn vị trước.', 'Compare them in pairs, after changing to the same unit.'),
            explain: q('Vi khuẩn nhỏ hơn tế bào người. Trứng cá chưa thụ tinh là một tế bào lớn (~1 mm). Cả con chim ruồi gồm rất nhiều tế bào nên dài vài cm.', 'Bacteria are smaller than human cells. An unfertilised fish egg is one big cell (~1 mm). A whole hummingbird is made of many cells and is a few cm long.') },

          { id: 'p-cells-in-mm', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một tế bào lá dài 50 µm. Bao nhiêu tế bào như thế xếp nối nhau thì dài đúng 1 mm? (1 mm = 1 000 µm)', 'Suppose a leaf cell is 50 µm long. How many of them in a row make exactly 1 mm? (1 mm = 1 000 µm)'),
            answer: 20, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 50000, feedback: q('Con đã nhân 1 000 với 50. Mỗi tế bào chiếm 50 µm của đoạn 1 000 µm, nên phải chia.', 'You multiplied 1 000 by 50. Each cell takes up 50 µm of the 1 000 µm, so divide.') },
              { value: 2, feedback: q('Có lẽ con đổi 1 mm thành 100 µm. Thật ra 1 mm = 1 000 µm.', 'Maybe you used 1 mm = 100 µm. In fact 1 mm = 1 000 µm.') },
              { value: 200, feedback: q('Có lẽ con đổi 1 mm thành 10 000 µm. Thật ra 1 mm = 1 000 µm.', 'Maybe you used 1 mm = 10 000 µm. In fact 1 mm = 1 000 µm.') }
            ],
            wrongFeedback: q('Đổi 1 mm ra µm rồi chia cho độ dài một tế bào.', 'Change 1 mm into µm, then divide by the length of one cell.'),
            explain: q('1 000 : 50 = 20 tế bào. Chỉ 1 mm mà đã xếp được 20 tế bào lá.', '1 000 ÷ 50 = 20 cells. Just 1 mm already holds 20 leaf cells.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Ở lớp, các bạn làm hai mô hình tế bào (xem hình): một túi nylon đựng thạch đặt trong hộp nhựa cứng, và một túi nylon đựng thạch để riêng không có hộp.',
          'In class, students build two model cells (see the figure): one zip bag of jelly inside a stiff plastic box, and one zip bag of jelly left on its own.'),
        figure: { svg: picModel, alt: q('Bên trái là túi nylon đặt trong hộp nhựa, bên phải là túi nylon để riêng. Trong mỗi túi có một quả tròn tím và hai miếng màu cam.', 'Left: a zip bag inside a plastic box. Right: a zip bag on its own. Each bag holds a purple ball and two orange pieces.') },
        questions: [
          { id: 'a-model', type: 'mcq', kind: 'real-world',
            prompt: q('Trong mô hình túi đặt trong hộp nhựa ở hình trên, chiếc hộp nhựa cứng bọc ngoài túi nylon giống thành phần nào của tế bào thực vật?', 'In the bag-in-a-box model shown above, which part of a plant cell is the stiff plastic box around the bag like?'),
            options: [
              { text: q('Thành tế bào', 'The cell wall'), correct: true, feedback: q('Hộp nhựa cứng bọc ngoài túi, giữ hình dạng giống như thành tế bào bọc ngoài màng tế bào.', 'The stiff box goes around the bag and keeps its shape, like the wall around the membrane.') },
              { text: q('Màng tế bào', 'The cell membrane'), feedback: q('Lớp mềm bọc sát phần thạch mới giống màng tế bào. Hộp nhựa có mềm không?', 'The soft layer right around the jelly is like the membrane. Is the box soft?') },
              { text: q('Tế bào chất', 'The cytoplasm'), feedback: q('Phần thạch bên trong túi mới giống tế bào chất.', 'The jelly inside the bag is the cytoplasm.') },
              { text: q('Nhân', 'The nucleus'), feedback: q('Nhân là một phần nằm bên trong, như quả tròn trong túi, không phải lớp bọc ngoài.', 'The nucleus is inside, like the round piece in the bag, not the outer layer.') }
            ],
            explain: q('Túi giống màng tế bào, thạch giống tế bào chất, hộp nhựa giống thành tế bào.', 'Bag = membrane, jelly = cytoplasm, plastic box = cell wall.') },

          { id: 'a-stack', type: 'mcq', kind: 'real-world',
            prompt: q('Giữa mô hình túi đặt trong hộp nhựa và mô hình chỉ có túi ở hình trên, loại nào xếp chồng lên nhau chặt và gọn hơn?', 'Between the bag-in-a-box model and the bag-only model shown above, which stacks more neatly and tightly?'),
            options: [
              { text: q('Túi trong hộp, vì hộp giữ hình dạng', 'The bag in the box: the box keeps the shape'), correct: true, feedback: q('Hộp cứng không bị bẹp nên xếp sát nhau gọn gàng, giống tế bào thực vật xếp sát nhau trong lá, trong thân.', 'The stiff box does not squash, so they pack neatly, like plant cells packed in leaves and stems.') },
              { text: q('Túi để riêng, vì túi mềm dễ ép', 'The bag alone: soft bags squeeze in'), feedback: q('Con thử nghĩ: túi mềm bị đè lên thì hình dạng của nó ra sao?', 'Think about it: what happens to the shape of a soft bag when something presses on it?') },
              { text: q('Như nhau, vì bên trong túi giống hệt nhau', 'The same: the insides are exactly alike'), feedback: q('Bên trong giống nhau, nhưng lớp ngoài khác nhau. Khi xếp chồng, lớp nào chạm vào nhau?', 'The insides match, but the outer layers do not. Which layers touch when you stack them?') }
            ],
            explain: q('Thành tế bào giữ hình dạng nên tế bào thực vật xếp sát nhau và cây đứng vững.', 'The wall keeps the shape, so plant cells pack tightly and plants stand firm.') },

          { id: 'a-green', type: 'mcq', kind: 'connect',
            figure: {
              svg: picEarthGreen,
              alt: q('Quả địa cầu Trái Đất nhìn từ vũ trụ với các lục địa màu xanh lá và vòng phóng to chỉ vào một chiếc lá kèm dấu hỏi.', 'Earth seen from space with green forested continents and a zoom circle pointing to a leaf with a question mark.')
            },
            prompt: q('Nhìn từ vũ trụ, nhiều vùng đất liền trên Trái Đất phủ màu xanh lá. Màu xanh đó chủ yếu đến từ bào quan nào?', 'Seen from space, much of the land on Earth looks green. Which cell organelle mostly gives that green colour?'),
            options: [
              { text: q('Lục lạp chứa diệp lục trong lá cây', 'Chloroplasts with chlorophyll in leaves'), correct: true, feedback: q('Lục lạp chứa sắc tố diệp lục màu xanh. Hàng tỉ tỉ tế bào lá có lục lạp làm cho rừng, đồng ruộng xanh.', 'Chloroplasts hold green chlorophyll. Countless leaf cells full of them make forests and fields green.') },
              { text: q('Thành tế bào cứng có màu xanh', 'Stiff green plant cell walls'), feedback: q('Thành tế bào giữ hình dạng tế bào, không tạo màu xanh. Chất nào trong lá có màu xanh?', 'The wall keeps the cell\'s shape; it does not make the green. Which substance in a leaf is green?') },
              { text: q('Nước biển xanh phản chiếu lên đất liền', 'Blue-green sea water reflecting on land'), feedback: q('Nước biển không nhuộm xanh đất liền. Màu xanh là của thảm cây cối phủ trên đất.', 'The sea does not colour the land. The green comes from the plants covering it.') }
            ],
            explain: q('Màu xanh của lá là màu của sắc tố diệp lục trong lục lạp ở tế bào thực vật.', 'Leaves are green because of chlorophyll inside chloroplasts of plant cells.') },

          { id: 'a-handwash', type: 'mcq', kind: 'real-world',
            prompt: q('Xà phòng cuốn trôi vi khuẩn, và còn có thể làm rách màng tế bào của nhiều vi khuẩn. Khi màng bị rách, vi khuẩn sẽ ra sao?', 'Soap washes bacteria away, and it can also tear the cell membrane of many bacteria. What happens to a bacterium with a torn membrane?'),
            options: [
              { text: q('Chất bên trong thoát ra, vi khuẩn chết', 'Its contents leak out and it dies'), correct: true, feedback: q('Đúng. Màng bao bọc và kiểm soát chất ra vào. Mất màng, tế bào không sống được.', 'Right. The membrane holds the cell in and controls what passes. Without it the cell cannot live.') },
              { text: q('Vẫn sống, vì còn thành tế bào bọc ngoài', 'It lives on: it still has a cell wall'), feedback: q('Thành tế bào giữ hình dạng. Nó có kiểm soát chất ra vào thay cho màng không?', 'The wall keeps the shape. Does it control what goes in and out, as the membrane does?') },
              { text: q('Vẫn sống, vì vi khuẩn vốn không có nhân', 'It lives on: bacteria have no nucleus'), feedback: q('Đúng là vi khuẩn không có nhân. Nhưng màng tế bào làm việc gì, có liên quan tới nhân không?', 'True, bacteria have no nucleus. But what does the membrane do, and does that depend on a nucleus?') }
            ],
            explain: q('Mọi tế bào đều cần màng tế bào nguyên vẹn. Rửa tay bằng xà phòng trước khi ăn, dù tay trông sạch.', 'Every cell needs a whole membrane. Wash with soap before eating, even if your hands look clean.') },

          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science (version and unit not checked), CC BY-NC 4.0; Tự soạn theo SGK KHTN 6, Bài 18–19; words and pictures our own) */
          { id: 'b6-cl-apply-root-cell', type: 'mcq', kind: 'real-world',
            figure: { svg: picRootCell, alt: q('Cây xanh có lá ở trên với ô phóng to tế bào có lục lạp và rễ ở dưới với ô phóng to tế bào không có lục lạp kèm dấu hỏi.', 'Plant showing leaves above with a chloroplast-filled cell inset and roots below with a chloroplast-free cell inset plus a question mark.') },
            prompt: q('Khi quan sát tế bào rễ cây dưới đất qua kính hiển vi (cùng thầy cô), ta thấy có thành tế bào và không bào lớn nhưng không có lục lạp. Vì sao?', 'Looking at an underground root cell under a microscope (with your teacher), you see a cell wall and large vacuole but no chloroplasts. Why?'),
            options: [
              { text: q('Rễ nằm trong đất tối, không nhận ánh sáng để quang hợp', 'Roots grow in dark soil and get no light for photosynthesis'), correct: true, feedback: q('Đúng! Lục lạp cần ánh sáng mặt trời để quang hợp; rễ nằm dưới đất tối nên chuyên hút nước chứ không quang hợp.', 'Right! Chloroplasts need sunlight for photosynthesis; underground roots stay in the dark and focus on absorbing water instead.') },
              { text: q('Vì tế bào rễ còn non, lớn lên sẽ có lục lạp', 'Because root cells are still young and will grow chloroplasts later'), feedback: q('Rễ già cũng không có lục lạp. Con nghĩ xem lục lạp cần gì để làm việc.', 'Old roots have no chloroplasts either. What do chloroplasts need to do their job?') },
              { text: q('Vì rễ cây là tế bào nhân sơ không có màng nhân', 'Because root cells are prokaryotic with no nuclear membrane'), feedback: q('Tế bào thực vật (kể cả tế bào rễ) đều là tế bào nhân thực có nhân hoàn chỉnh.', 'Plant cells, including root cells, are eukaryotic cells with a true nucleus.') }
            ],
            explain: q('Tế bào rễ là tế bào thực vật nhưng nằm trong đất tối, không nhận ánh sáng mặt trời để quang hợp nên không có lục lạp.', 'Root cells are plant cells that live underground without sunlight for photosynthesis, so they do not have chloroplasts.') }
        ],
        mission: q('Làm hai mô hình tế bào bằng đồ có sẵn: một túi nylon có khoá kéo đựng nước hoặc đất nặn làm tế bào động vật; một túi như thế đặt trong hộp nhựa làm tế bào thực vật. Thêm hạt đậu làm nhân, giấy xanh vo tròn làm lục lạp (chỉ ở tế bào thực vật). Xếp chồng thử xem cái nào gọn hơn.',
          'Make two model cells from things at home: a zip bag with water or modelling clay as an animal cell, and the same bag inside a plastic box as a plant cell. Add a bean as the nucleus and balls of green paper as chloroplasts (plant cell only). Try stacking them and see which is neater.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'unit', front: q('Vì sao tế bào được gọi là đơn vị cơ bản của sự sống?', 'Why is the cell called the basic unit of life?'),
            back: q('Mọi cơ thể sống đều được cấu tạo từ tế bào, và mỗi tế bào tự làm được các hoạt động sống như lớn lên, sinh sản.', 'Every living thing is made of cells, and each cell can carry out life processes such as growing and reproducing.') },
          { id: 'three-parts', front: q('Kể ba thành phần chính của tế bào và việc của mỗi phần.', 'Name the three main parts of a cell and the job of each.'),
            back: q('Màng tế bào bao bọc, trao đổi chất với môi trường; tế bào chất là nơi diễn ra phần lớn trao đổi chất; nhân điều khiển mọi hoạt động.', 'Membrane: wraps the cell and exchanges substances; cytoplasm: where most chemistry happens; nucleus: controls everything.'),
            figure: { svg: picParts3, alt: q('Tế bào có chú thích ba thành phần chính.', 'A cell with its three main parts labelled.') } },
          { id: 'pro-eu', front: q('Tế bào nhân sơ khác tế bào nhân thực ở điểm nào?', 'How is a prokaryotic cell different from a eukaryotic one?'),
            back: q('Nhân sơ chưa có màng nhân, vật chất di truyền nằm ở vùng nhân (như vi khuẩn). Nhân thực có nhân hoàn chỉnh.', 'Prokaryotic: no nuclear membrane, the genetic material is in a nucleoid (like bacteria). Eukaryotic: a complete nucleus.') },
          { id: 'plant-extra', front: q('Tế bào thực vật có những gì mà tế bào động vật không có?', 'What do plant cells have that animal cells do not?'),
            back: q('Thành tế bào, lục lạp và không bào lớn.', 'A cell wall, chloroplasts and a large vacuole.'),
            figure: { svg: picPair, alt: q('Tế bào động vật và tế bào thực vật.', 'An animal cell and a plant cell.') } },
          { id: 'wall-membrane', front: q('Màng tế bào và thành tế bào có phải là một không?', 'Are the cell membrane and the cell wall the same thing?'),
            back: q('Không. Mọi tế bào có màng tế bào. Thành tế bào là lớp thêm bên ngoài màng, có ở tế bào thực vật và nhiều vi khuẩn.', 'No. Every cell has a membrane. The wall is an extra layer outside it, found in plant cells and many bacteria.') },
          { id: 'tiny', front: q('Vì sao phần lớn tế bào phải xem bằng kính hiển vi? Cho một ví dụ tế bào thấy được bằng mắt.', 'Why do most cells need a microscope? Give one cell you can see with the eye.'),
            back: q('Vì hầu hết chỉ khoảng 1–100 µm, nhỏ hơn 0,1 mm. Trứng cá chưa thụ tinh khoảng 1 mm thì thấy được.', 'Most are only about 1–100 µm, below 0.1 mm. An unfertilised fish egg, about 1 mm, can be seen.') },
          { id: 'big-animal', front: q('Voi to hơn chuột vì tế bào của voi to hơn. Đúng hay sai?', 'An elephant is bigger than a mouse because its cells are bigger. True or false?'),
            back: q('Sai. Tế bào của hai con gần như cùng cỡ; voi có nhiều tế bào hơn rất nhiều.', 'False. Their cells are about the same size; the elephant has far more of them.') },
          { id: 'hooke', front: q('Ai là người đầu tiên đặt tên “tế bào”, và ông đã nhìn thấy gì?', 'Who first named the “cell”, and what did he see?'),
            back: q('Năm 1665, Robert Hooke dùng kính hiển vi tự chế xem một mẩu vỏ cây và thấy nhiều ô nhỏ như những chiếc hộp.', 'In 1665 Robert Hooke looked at a piece of tree bark with a home-made microscope and saw many tiny box-like spaces.') },
          { id: 'to-division', front: q('Nhờ đâu cơ thể con lớn lên?', 'What makes your body grow?'),
            back: q('Tế bào lớn lên rồi phân chia, số tế bào tăng. Bài sau học kĩ hơn.', 'Cells grow, then divide, so there are more of them. The next lesson explains how.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b6-cells", [
 {
  "q": "c-eye",
  "img": "fish-eggs-and-hand",
  "h": 225,
  "alt": {
   "vi": "Một bàn tay cầm chiếc thìa sứ trắng đựng trứng cá nhỏ màu cam trên mặt bàn gỗ sáng.",
   "en": "A hand holding a white ceramic spoon of tiny orange fish eggs above a light wooden table."
  }
 },
 {
  "q": "p-no-wall",
  "img": "crisp-leafy-vegetables",
  "h": 225,
  "alt": {
   "vi": "Một bó rau cải xanh tươi có thân thẳng đứng cắm trong lọ thuỷ tinh chứa nước trên mặt bàn bếp gỗ.",
   "en": "A fresh bunch of crisp upright green leafy vegetables standing in a clear glass jar of water on a wooden kitchen counter."
  }
 },
 {
  "q": "a-handwash",
  "img": "student-washing-hands",
  "h": 225,
  "alt": {
   "vi": "Hai bàn tay có bọt xà phòng trắng đang rửa dưới vòi nước chảy ở bồn rửa.",
   "en": "Two hands with white soap foam being washed under a running tap at a sink."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
