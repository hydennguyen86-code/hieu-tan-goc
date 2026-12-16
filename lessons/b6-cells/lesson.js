/* [Opus] b6-cells - Tế bào: đơn vị cơ sở của sự sống (KHTN 6, Bài 18–19). Original text and drawings (no textbook text or pictures).
 * Scope follows SGK KHTN 6 Kết nối tri thức: Bài 18 (tế bào là gì, hình dạng, kích thước) and Bài 19 (màng tế bào, tế bào chất,
 * nhân / vùng nhân; tế bào nhân sơ, nhân thực; tế bào động vật, thực vật: thành tế bào, lục lạp, không bào lớn).
 * The cells are drawn by the lab's helpers in lessons/b6-cells/widgets.js, so the pictures match the lab.
 * Picture classes (tests count them): "cell cell-animal|plant|bacteria" one whole cell; "part part-<id>" one drawn part
 *   (part-chloro one chloroplast, part-mito one mitochondrion, part-wall, part-membrane, part-cytoplasm, part-nucleus,
 *   part-nucleoid, part-vacuole); "nucleus-membrane" the ring of a nucleus (never around a nucleoid); "leader" one label line;
 *   "size-mark size-<id>" a size on the ruler; "mini" one small cell in the "made of cells" picture.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['b6-cells/cell-builder'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', PURPLE = '#6d28d9', PINK = '#be185d', ORANGE = '#c2410c', BLUE = '#0369a1', RED = '#dc2626';
  var cell = D.cell, at = D.anchor, leader = D.leader;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK, anchor: anchor }); }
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
    lab(130, 232, 'voi', 'elephant', INK, 18) + lab(300, 232, 'chuột', 'mouse', INK, 18), 260);

  /* ---------- why: chain 1 (what a cell is, shapes, sizes) ---------- */
  var picLife = (function () {
    var s = '';
    s += leafShape(70, 40, 84, 16) + kid(200, 18) + cell('bacteria', ALL.bacteria, 316, 40, 0.3);
    s += arrow(70, 64, 70, 90, MUTED, 3) + arrow(200, 82, 200, 94, MUTED, 3) + arrow(330, 60, 330, 90, MUTED, 3);
    s += zoom(70, 144, 48) + zoom(200, 144, 48) + zoom(330, 144, 48);
    [[-27, -11], [0, -11], [27, -11], [-27, 11], [0, 11], [27, 11]].forEach(function (p) { s += miniPlant(70 + p[0], 144 + p[1]); });
    [[-13, -21], [13, -21], [-26, 0], [0, 0], [26, 0], [-13, 21], [13, 21]].forEach(function (p) { s += miniAnimal(200 + p[0], 144 + p[1]); });
    s += cell('bacteria', ALL.bacteria, 316, 144, 0.36);
    s += lab(70, 216, 'lá cây', 'leaf', GREEN, 18) + lab(200, 216, 'người', 'human', PINK, 18) + lab(330, 216, 'vi khuẩn', 'bacterium', ORANGE, 18);
    return card(s, 246);
  })();

  var picJobs = (function () {
    var s = cell('animal', ALL.animal, 200, 100, 0.62);
    s += '<circle cx="36" cy="100" r="6" fill="#f59e0b"/><circle cx="54" cy="92" r="6" fill="#f59e0b"/><circle cx="54" cy="110" r="6" fill="#f59e0b"/>';
    s += arrow(70, 100, 132, 100, GREEN, 4);
    s += arrow(266, 100, 330, 100, MUTED, 4) + '<circle cx="348" cy="92" r="5" fill="#94a3b8"/><circle cx="364" cy="106" r="5" fill="#94a3b8"/><circle cx="346" cy="112" r="5" fill="#94a3b8"/>';
    s += lab(70, 34, 'lấy chất vào', 'takes in food', GREEN, 18) + lab(330, 34, 'thải chất ra', 'gives out waste', MUTED, 18);
    s += arrow(200, 156, 200, 176, PURPLE, 3);
    s += cell('animal', ALL.animal, 166, 200, 0.22) + cell('animal', ALL.animal, 234, 200, 0.22);
    s += lab(316, 200, 'lớn lên, sinh sản', 'grows, divides', PURPLE, 18);
    return card(s, 236);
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
    s += cell('bacteria', ALL.bacteria, 234, 96, 0.34) + cell('plant', ALL.plant, 352, 96, 0.38);
    s += lab(52, 196, 'da người', 'skin', PINK, 18) + lab(152, 196, 'thần kinh', 'nerve', '#7c3aed', 18) + lab(252, 196, 'vi khuẩn', 'bacterium', ORANGE, 18) + lab(352, 196, 'lá cây', 'leaf', GREEN, 18);
    return card(s, 226);
  })();

  /** A label with a line to the point p. side: 'above' (label above the point: the line leaves from under the English line),
   *  'below' (label below the point: the line leaves from above the Vietnamese line), 'left' (text ends at lx, line leaves
   *  from its right), 'right' (text starts at lx, line leaves from its left). The line never crosses the label text. */
  function tag(p, lx, ly, vi, en, color, size, side) {
    size = size || 18;
    var sx = lx, sy, anchor = 'middle';
    if (side === 'above') sy = ly + Math.round(size * 1.05) + 6;
    else if (side === 'below') sy = ly - Math.round(size * 0.8) - 4;
    else if (side === 'left') { anchor = 'end'; sx = lx + 6; sy = ly - Math.round(size * 0.35); }
    else { anchor = 'start'; sx = lx - 6; sy = ly - Math.round(size * 0.35); }
    return leader(sx, sy, p, color) + lab(lx, ly, vi, en, color, size, anchor);
  }
  var pt = D.pt, edge = D.edge;

  var picSizes = (function () {
    var y = 150, s = D.ruler(y);
    var xb = M.rulerX(Math.sqrt(10)), xc = M.rulerX(Math.sqrt(1000)), xe = M.rulerX(1000);
    s += '<line class="leader" x1="50" y1="52" x2="' + xb + '" y2="' + (y - 26) + '" stroke="' + MUTED + '" stroke-width="2"/>';
    s += '<line class="leader" x1="182" y1="52" x2="' + xc + '" y2="' + (y - 26) + '" stroke="' + MUTED + '" stroke-width="2"/>';
    s += '<line class="leader" x1="300" y1="52" x2="' + n1(xe + 6) + '" y2="' + (y - 26) + '" stroke="' + MUTED + '" stroke-width="2"/>';
    s += lab(50, 24, 'vi khuẩn', 'bacteria', ORANGE, 18) + lab(182, 24, 'tế bào người, cây', 'human, plant cells', PINK, 18) + lab(300, 24, 'trứng cá', 'fish egg', INK, 18);
    s += lab(105, 210, 'cần kính hiển vi', 'needs a microscope', PURPLE, 18) + lab(276, 210, 'mắt thường thấy', 'seen by the eye', GREEN, 18);
    return card(s, 240);
  })();

  /* ---------- why: chain 2 (the three main parts) ---------- */
  var A1 = { x: 160, y: 116, k: 0.95 };
  function animalAt(A) { return cell('animal', ALL.animal, A.x, A.y, A.k); }
  var picMembrane = (function () {
    var s = animalAt(A1);
    s += '<circle cx="22" cy="164" r="5" fill="#f59e0b"/>' + arrow(30, 160, 92, 136, GREEN, 4);
    s += arrow(102, 90, 56, 66, MUTED, 4);
    s += tag(at('animal', 'membrane', A1.x, A1.y, A1.k), 262, 44, 'màng tế bào', 'cell membrane', PINK, 18, 'right');
    s += lab(40, 198, 'vào', 'in', GREEN, 18) + lab(40, 40, 'ra', 'out', MUTED, 18);
    return card(s, 236);
  })();
  var picCyto = card(animalAt(A1) + tag(at('animal', 'cytoplasm', A1.x, A1.y, A1.k), 272, 120, 'tế bào chất', 'cytoplasm', '#a16207', 18, 'right'), 236);
  var A2 = { x: 128, y: 120, k: 0.95 };
  var picNucleus = card(animalAt(A2) +
    tag(at('animal', 'nucleus', A2.x, A2.y, A2.k), 56, 36, 'nhân', 'nucleus', PURPLE, 18, 'above') +
    tag(at('animal', 'dna', A2.x, A2.y, A2.k), 226, 118, 'vật chất di truyền', 'genetic material', PURPLE, 18, 'right'), 236);
  var picProEu = (function () {
    var B = { x: 92, y: 110, k: 0.62 }, E = { x: 300, y: 110, k: 0.62 };
    var s = cell('bacteria', ALL.bacteria, B.x, B.y, B.k) + cell('animal', ALL.animal, E.x, E.y, E.k);
    s += tag(pt(10, -12, B.x, B.y, B.k), 62, 26, 'vùng nhân', 'nucleoid', PURPLE, 18, 'above');
    s += tag(at('animal', 'nucleus', E.x, E.y, E.k), 262, 26, 'nhân', 'nucleus', PURPLE, 18, 'above');
    s += lab(92, 176, 'nhân sơ', 'prokaryotic', ORANGE, 18) + lab(300, 176, 'nhân thực', 'eukaryotic', PINK, 18);
    s += lab(92, 216, 'không màng nhân', 'no nuclear membrane', MUTED, 18) + lab(300, 216, 'có màng nhân', 'nuclear membrane', MUTED, 18);
    return card(s, 246);
  })();

  /* ---------- why: chain 3 (animal and plant cells) ---------- */
  var picPair = card(
    cell('animal', ALL.animal, 100, 96, 0.68) + cell('plant', ALL.plant, 296, 96, 0.72) +
    lab(100, 186, 'tế bào động vật', 'animal cell', PINK, 18) + lab(296, 186, 'tế bào thực vật', 'plant cell', GREEN, 18), 220);

  var PB = { x: 236, y: 124, k: 1 };
  function plantAt(P) { return cell('plant', ALL.plant, P.x, P.y, P.k); }
  var picWall = card(plantAt(PB) +
    tag(at('plant', 'membrane', PB.x, PB.y, PB.k), 64, 28, 'màng tế bào', 'cell membrane', '#4d7c0f', 18, 'above') +
    tag(at('plant', 'wall', PB.x, PB.y, PB.k), 64, 216, 'thành tế bào', 'cell wall', GREEN, 18, 'below'), 248);
  var picChloro = (function () {
    var c = D.LAYOUT.plant.chloro[3], pc = pt(c[0], c[1], PB.x, PB.y, PB.k);
    var sun = '<g class="sun"><circle cx="44" cy="60" r="18" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
    for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; sun += '<line x1="' + n1(44 + 23 * Math.cos(a)) + '" y1="' + n1(60 + 23 * Math.sin(a)) + '" x2="' + n1(44 + 33 * Math.cos(a)) + '" y2="' + n1(60 + 33 * Math.sin(a)) + '" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>'; }
    sun += '</g>';
    return card(plantAt(PB) + sun + arrow(74, 88, 120, 110, '#eab308', 4, '6 5') +
      tag(pc, 352, 22, 'lục lạp', 'chloroplast', GREEN, 18, 'above') + lab(60, 150, 'ánh sáng', 'light', '#a16207', 18), 240);
  })();
  var PV = { x: 160, y: 118, k: 1 };
  var picVacuole = card(plantAt(PV) + tag(pt(50, 6, PV.x, PV.y, PV.k), 282, 130, 'không bào lớn', 'large vacuole', BLUE, 18, 'right'), 236);
  var picWrongAnimal = card(cell('animal', ALL.animal.concat(['chloro']), 200, 104, 0.95) +
    lab(200, 216, 'hình của bạn Nam', 'Nam\'s drawing', MUTED, 18), 240);

  /* ---------- summary ---------- */
  var picParts3 = (function () {
    var C = { x: 120, y: 108, k: 0.9 }, s = cell('animal', ALL.animal, C.x, C.y, C.k);
    s += tag(at('animal', 'membrane', C.x, C.y, C.k), 250, 44, 'màng tế bào', 'cell membrane', PINK, 18, 'right');
    s += tag(at('animal', 'cytoplasm', C.x, C.y, C.k), 250, 112, 'tế bào chất', 'cytoplasm', '#a16207', 18, 'right');
    s += tag(at('animal', 'nucleus-b', C.x, C.y, C.k), 111, 216, 'nhân', 'nucleus', PURPLE, 18, 'below');
    return card(s, 244);
  })();

  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 476" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="476" rx="16" fill="#f8fafc"/>';
    function box(x, y, w, h, color) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="' + color + '" stroke-width="3"/>'; }
    s += '<path d="M200,160 L200,176 M150,226 L102,240 M250,226 L298,240 M200,226 L200,398" stroke="#94a3b8" stroke-width="3"/>';
    /* top: the three main parts (cell on the right, labels on the left, lines go round the mitochondria) */
    var C = { x: 304, y: 86, k: 0.6 };
    s += box(8, 10, 384, 150, '#f9a8d4') + cell('animal', ALL.animal, C.x, C.y, C.k);
    s += tag(edge(Math.PI + 0.75, C.x, C.y, C.k), 196, 40, 'màng tế bào', 'membrane', PINK, 18, 'left');
    s += tag(pt(-68, 14, C.x, C.y, C.k), 196, 90, 'tế bào chất', 'cytoplasm', '#a16207', 18, 'left');
    s += tag(at('animal', 'nucleus-l', C.x, C.y, C.k), 196, 136, 'nhân / vùng nhân', 'nucleus / nucleoid', PURPLE, 18, 'left');
    /* centre */
    s += '<rect x="110" y="176" width="180" height="50" rx="18" fill="#fce7f3" stroke="' + PINK + '" stroke-width="4"/>' +
      T(200, 201, 'TẾ BÀO', 'CELLS', { size: 20, weight: 800, fill: '#831843' });
    /* bottom left: prokaryotic and eukaryotic */
    s += box(8, 240, 188, 146, '#fdba74') + cell('bacteria', ALL.bacteria, 56, 292, 0.36) + cell('animal', ALL.animal, 160, 292, 0.3);
    s += lab(102, 346, 'nhân sơ · nhân thực', 'prokaryotic · eukaryotic', ORANGE, 18);
    /* bottom right: animal and plant */
    s += box(204, 240, 188, 146, '#86efac') + cell('animal', ALL.animal, 250, 292, 0.32) + cell('plant', ALL.plant, 342, 292, 0.33);
    s += lab(298, 346, 'động vật · thực vật', 'animal · plant', GREEN, 18);
    /* bottom: size */
    s += box(8, 398, 384, 68, '#c4b5fd');
    s += '<circle cx="46" cy="428" r="16" fill="#fff" stroke="' + PURPLE + '" stroke-width="4"/><line x1="58" y1="440" x2="74" y2="456" stroke="' + PURPLE + '" stroke-width="6" stroke-linecap="round"/>';
    s += lab(226, 426, 'hầu hết chỉ 1–100 µm', 'most are only 1–100 µm', PURPLE, 18);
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
    var s = '<rect x="22" y="30" width="156" height="140" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="4"/>' + bag(100, 102) + bag(296, 102);
    s += lab(100, 202, 'túi trong hộp nhựa', 'bag in a plastic box', BLUE, 18) + lab(296, 202, 'chỉ có túi', 'bag only', '#a16207', 18);
    return card(s, 232);
  })();

  /* ---------- Added 12/12/2026 (idea only from OpenSciEd Middle School Science (version and unit not checked), CC BY-NC 4.0, https://www.openscied.org/; Tự soạn theo SGK KHTN 6 (Kết nối tri thức), Bài 18–19; words and pictures our own) ---------- */
  /* apply after a-handwash: a plant above and below the soil line; leaf-cell inset with chloroplasts, root-cell inset with
     wall, nucleus and large vacuole but NO chloroplasts and a "?". Labels only "Lá" and "Rễ" (no "dark"/"light": it would answer) */
  var picRootCell = (function () {
    var K = 0.42, LC = { x: 296, y: 60 }, RC = { x: 296, y: 164 };
    var s = '<rect x="12" y="114" width="376" height="96" fill="#d6b48a"/><line x1="12" y1="114" x2="388" y2="114" stroke="#92400e" stroke-width="3"/>';
    s += '<path d="M110,114 V38" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round"/>' +
      leafShape(84, 62, 52, 12) + leafShape(136, 82, 52, 12) + leafShape(90, 98, 44, 10);
    s += '<g class="roots" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round">' +
      '<path d="M110,114 V190"/><path d="M110,132 Q90,146 76,170"/><path d="M110,140 Q132,156 146,182"/><path d="M110,160 Q98,174 90,196"/><path d="M110,166 Q122,180 128,200"/></g>';
    s += '<rect x="236" y="22" width="140" height="76" rx="10" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<rect x="236" y="126" width="140" height="76" rx="10" fill="#fff" stroke="#92400e" stroke-width="3"/>';
    s += '<g class="leaf-cell">' + cell('plant', ALL.plant, LC.x, LC.y, K) + '</g>';
    s += '<g class="root-cell">' + cell('plant', ALL.plant.filter(function (p) { return p !== 'chloro'; }), RC.x, RC.y, K) + '</g>';
    s += '<path d="M150,80 L236,60" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      '<path d="M146,182 L236,164" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += lab(40, 40, 'Lá', 'Leaf', GREEN, 19) + lab(48, 150, 'Rễ', 'Root', '#fff', 19) + lab(362, 176, '?', '?', ORANGE, 30);
    return card(s, 220);
  })();

  KL.registerLesson({
    id: 'b6-cells',
    version: 5,
    minutes: 35,
    summary: q('Con voi to hơn con chuột hàng nghìn lần. Vậy tế bào của voi có to hơn tế bào của chuột không?',
      'An elephant is thousands of times bigger than a mouse. So are an elephant\'s cells bigger than a mouse\'s?'),

    terms: [
      { vi: 'tế bào', en: 'cell', note: q('đơn vị rất nhỏ cấu tạo nên mọi cơ thể sống', 'the tiny unit that every living thing is made of') },
      { vi: 'màng tế bào', en: 'cell membrane', note: q('lớp bao bọc tế bào chất, cho các chất đi vào, đi ra', 'the layer around the cytoplasm that lets substances in and out') },
      { vi: 'tế bào chất', en: 'cytoplasm', note: q('vùng giữa màng tế bào và nhân, nơi diễn ra phần lớn hoạt động trao đổi chất', 'the part between the membrane and the nucleus, where most of the cell\'s chemistry happens') },
      { vi: 'nhân / vùng nhân', en: 'nucleus / nucleoid', note: q('nơi chứa vật chất di truyền, điều khiển mọi hoạt động sống của tế bào', 'where the genetic material is; it controls the life of the cell') },
      { vi: 'tế bào nhân sơ / tế bào nhân thực', en: 'prokaryotic cell / eukaryotic cell', note: q('nhân sơ chưa có màng nhân (vi khuẩn); nhân thực có nhân hoàn chỉnh', 'prokaryotic: no nuclear membrane (bacteria); eukaryotic: a real nucleus') },
      { vi: 'thành tế bào', en: 'cell wall', note: q('lớp bọc ngoài màng tế bào ở thực vật, giữ hình dạng và bảo vệ tế bào', 'the layer outside the membrane in plants; it keeps the shape and protects the cell') },
      { vi: 'lục lạp', en: 'chloroplast', note: q('bào quan chứa diệp lục, nơi tế bào thực vật quang hợp', 'the part with chlorophyll where a plant cell photosynthesises') },
      { vi: 'không bào', en: 'vacuole', note: q('tế bào thực vật có không bào lớn chứa sắc tố, chất thải, chất dự trữ', 'plant cells have a large one holding pigments, waste or stored food') },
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
        scenario: q('Một con voi nặng hơn một con chuột khoảng một trăm nghìn lần. Cơ thể cả hai đều được làm từ những đơn vị rất nhỏ gọi là tế bào.',
          'An elephant weighs about a hundred thousand times more than a mouse. Both bodies are made of very small units called cells.'),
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
        intro: q('**Trò 1:** con chọn một loại tế bào rồi bấm thêm các thành phần để lắp cho đủ. Bấm “Kiểm tra”, máy sẽ báo thiếu gì, thừa gì. **Trò 2:** con xem kích thước tế bào trên thước, mỗi vạch gấp 10 lần vạch trước.',
          '**Game 1:** choose a kind of cell, then press parts to build it. Press “Check” and the machine says what is missing or does not belong. **Game 2:** see cell sizes on a ruler where each mark is 10 times the one before.'),
        widget: 'b6-cells/cell-builder',
        tasks: [
          { id: 'animal', auto: true, text: q('Lắp đúng một **tế bào động vật** rồi bấm Kiểm tra.', 'Build a correct **animal cell** and press Check.') },
          { id: 'plant', auto: true, text: q('Lắp đúng một **tế bào thực vật**. Tế bào này có thêm những gì?', 'Build a correct **plant cell**. What extra parts does it have?') },
          { id: 'bacteria', auto: true, text: q('Lắp đúng một **tế bào vi khuẩn**. Vi khuẩn có nhân không?', 'Build a correct **bacterial cell**. Does a bacterium have a nucleus?') },
          { id: 'chloro', auto: true, text: q('Thử thêm lục lạp vào tế bào động vật rồi bấm Kiểm tra. Máy nói gì?', 'Try adding chloroplasts to an animal cell, then press Check. What does the machine say?') },
          { id: 'size', auto: true, text: q('Ở trò 2, con xem vi khuẩn và trứng cá. Cái nào thấy được bằng mắt thường?', 'In game 2, look at a bacterium and a fish egg. Which can you see with the naked eye?') }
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
            { svg: picSizes, alt: q('Thước kích thước, mỗi vạch gấp 10 lần vạch trước: 1 µm, 10 µm, 100 µm, 1 mm, 1 cm. Vi khuẩn khoảng 1–10 µm, tế bào người và cây khoảng 10–100 µm, đều nằm trong vùng cần kính hiển vi. Trứng cá khoảng 1 mm, nằm trong vùng mắt thường thấy được.', 'A size ruler where each mark is 10 times the one before: 1 µm, 10 µm, 100 µm, 1 mm, 1 cm. Bacteria are about 1–10 µm, human and plant cells about 10–100 µm, both in the microscope zone. A fish egg is about 1 mm, in the naked-eye zone.'),
              text: q('Hầu hết tế bào rất nhỏ, khoảng 1–100 µm, phải dùng kính hiển vi. Trứng cá khoảng 1 mm, mắt thường thấy được.', 'Most cells are tiny, about 1–100 µm, and need a microscope. A fish egg is about 1 mm, so the eye can see it.') }
          ] },
          { type: 'check', question: { id: 'c-eye', type: 'mcq',
            prompt: q('Vì sao con thấy được trứng cá bằng mắt thường, còn tế bào da tay thì không?', 'Why can you see a fish egg with the naked eye, but not a skin cell on your hand?'),
            options: [
              { text: q('Trứng cá khoảng 1 mm, đủ lớn để mắt thấy', 'A fish egg is about 1 mm, big enough to see'), correct: true, feedback: q('Mắt thường thấy vật từ khoảng 0,1 mm trở lên. Tế bào da chỉ vài chục µm nên phải dùng kính hiển vi.', 'The eye sees things from about 0.1 mm up. A skin cell is only tens of µm, so it needs a microscope.') },
              { text: q('Da tay không được cấu tạo từ tế bào', 'Skin is not made of cells'), feedback: q('Da cũng là một phần cơ thể sống nên cũng được cấu tạo từ tế bào, chỉ là các tế bào quá nhỏ.', 'Skin is part of a living body, so it is made of cells too. They are just too small to see.') },
              { text: q('Trứng cá không phải là một tế bào', 'A fish egg is not a cell'), feedback: q('Trứng cá chính là một tế bào lớn. Đây là một trong số rất ít tế bào thấy được bằng mắt thường.', 'A fish egg is one big cell. It is one of the very few cells you can see with the naked eye.') },
              { text: q('Tế bào da trong suốt nên mắt không nhìn ra', 'Skin cells are see-through, so the eye misses them'), feedback: q('Màu sắc không phải lí do chính. Tế bào da quá nhỏ, chỉ vài chục µm, nhỏ hơn mức mắt thấy được.', 'Colour is not the main reason. A skin cell is far too small, only tens of µm, below what the eye can see.') }
            ],
            explain: q('Vật nhỏ hơn khoảng 0,1 mm (100 µm) thì phải dùng kính hiển vi mới thấy. Hầu hết tế bào nhỏ hơn mức đó.', 'Things smaller than about 0.1 mm (100 µm) need a microscope. Most cells are smaller than that.') } },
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
              text: q('Vi khuẩn là **tế bào nhân sơ**, chỉ có vùng nhân, không màng nhân. Động vật, thực vật có **tế bào nhân thực**.', 'A bacterium is a **prokaryotic cell**: only a nucleoid, no nuclear membrane. Animals and plants have **eukaryotic cells**.') }
          ] },
          { type: 'check', question: { id: 'c-nucleoid', type: 'mcq',
            prompt: q('Một tế bào không có màng nhân, vật chất di truyền nằm ở vùng nhân. Đó là loại tế bào nào?', 'A cell has no nuclear membrane; its genetic material lies in a nucleoid. What kind of cell is it?'),
            options: [
              { text: q('Tế bào nhân sơ, như vi khuẩn', 'A prokaryotic cell, like a bacterium'), correct: true, feedback: q('Tế bào nhân sơ chưa có nhân hoàn chỉnh, vật chất di truyền nằm ở vùng nhân. Vi khuẩn là tế bào nhân sơ.', 'A prokaryotic cell has no complete nucleus; its genetic material lies in a nucleoid. Bacteria are prokaryotic.') },
              { text: q('Tế bào nhân thực, như tế bào da', 'A eukaryotic cell, like a skin cell'), feedback: q('Tế bào nhân thực có nhân hoàn chỉnh, được màng nhân bao bọc. Tế bào này lại không có màng nhân.', 'A eukaryotic cell has a complete nucleus with a nuclear membrane. This cell has none.') },
              { text: q('Tế bào thực vật, vì có lục lạp', 'A plant cell, because it has chloroplasts'), feedback: q('Tế bào thực vật là tế bào nhân thực, có màng nhân. Đề bài cũng không nói gì tới lục lạp.', 'Plant cells are eukaryotic, with a nuclear membrane. The question says nothing about chloroplasts.') },
              { text: q('Tế bào đã chết nên mất nhân', 'A dead cell that has lost its nucleus'), feedback: q('Vùng nhân không phải là nhân bị hỏng. Vi khuẩn sống bình thường với vùng nhân của mình.', 'A nucleoid is not a broken nucleus. Bacteria live perfectly well with theirs.') }
            ],
            explain: q('Có màng nhân là tế bào nhân thực; chỉ có vùng nhân là tế bào nhân sơ.', 'A nuclear membrane means eukaryotic; only a nucleoid means prokaryotic.') } },
          { type: 'callout', kind: 'myth', text: q('**“Tế bào nào cũng có nhân.”** Không đúng. Tế bào vi khuẩn không có màng nhân. Vật chất di truyền của vi khuẩn nằm ở vùng nhân, ngay trong tế bào chất.',
            '**“Every cell has a nucleus.”** Not true. A bacterial cell has no nuclear membrane. Its genetic material lies in the nucleoid, right in the cytoplasm.') },
          { type: 'chain', title: q('Tế bào động vật và tế bào thực vật', 'Animal cells and plant cells'), items: [
            { svg: picPair, alt: q('Tế bào động vật hình tròn không đều và tế bào thực vật hình hộp, cạnh nhau. Tế bào thực vật có thêm lớp vỏ xanh, các hạt lục lạp và một không bào lớn.', 'An irregular round animal cell next to a box-shaped plant cell. The plant cell also has a green outer layer, chloroplasts and one large vacuole.'),
              text: q('Cả hai đều là tế bào nhân thực, đều có màng tế bào, tế bào chất, nhân và ti thể.', 'Both are eukaryotic cells, with a cell membrane, cytoplasm, a nucleus and mitochondria.') },
            { svg: picWall, alt: q('Tế bào thực vật có hai lớp viền: lớp ngoài dày màu xanh là thành tế bào, đường viền ngay bên trong là màng tế bào.', 'A plant cell with two outlines: the thick green outer layer is the cell wall, the line just inside it is the cell membrane.'),
              text: q('**Thành tế bào** bọc bên ngoài màng tế bào, giữ hình dạng và bảo vệ tế bào. Nhờ đó cây cứng cáp.', 'The **cell wall** surrounds the cell membrane, keeps the cell\'s shape and protects it. It makes plants sturdy.') },
            { svg: picChloro, alt: q('Mặt Trời chiếu vào tế bào thực vật. Các hạt màu xanh trong tế bào được chú thích là lục lạp.', 'The sun shines on a plant cell. The green grains inside are labelled chloroplasts.'),
              text: q('**Lục lạp** chứa diệp lục, hấp thụ ánh sáng để quang hợp. Tế bào động vật không có lục lạp.', '**Chloroplasts** hold chlorophyll, which absorbs light for photosynthesis. Animal cells have no chloroplasts.') },
            { svg: picVacuole, alt: q('Tế bào thực vật có một túi lớn màu xanh dương ở giữa, được chú thích là không bào lớn.', 'A plant cell with a big light-blue sac in the middle, labelled large vacuole.'),
              text: q('Tế bào thực vật có **không bào lớn**, chứa sắc tố, chất thải hoặc chất dự trữ tuỳ loại tế bào.', 'Plant cells have a **large vacuole** that holds pigments, waste or stored food, depending on the cell.') }
          ] },
          { type: 'check', question: { id: 'c-chloro', type: 'mcq',
            prompt: q('Bạn Nam vẽ một tế bào da người có hai lục lạp màu xanh. Nam sai ở đâu?', 'Nam drew a human skin cell with two green chloroplasts. What is wrong?'),
            figure: { svg: picWrongAnimal, alt: q('Một tế bào động vật có nhân, ti thể và hai lục lạp màu xanh.', 'An animal cell with a nucleus, mitochondria and two green chloroplasts.') },
            options: [
              { text: q('Tế bào động vật không có lục lạp', 'Animal cells have no chloroplasts'), correct: true, feedback: q('Chỉ tế bào thực vật mới có lục lạp. Vì vậy động vật không tự quang hợp được mà phải ăn thức ăn.', 'Only plant cells have chloroplasts. That is why animals cannot make their own food and must eat.') },
              { text: q('Nam vẽ thiếu thành tế bào bên ngoài', 'Nam forgot the cell wall outside'), feedback: q('Tế bào động vật không có thành tế bào, nên không vẽ thành là đúng.', 'Animal cells have no cell wall, so leaving it out is right.') },
              { text: q('Lục lạp phải nằm ở trong nhân', 'Chloroplasts belong inside the nucleus'), feedback: q('Lục lạp nằm trong tế bào chất của tế bào thực vật, không nằm trong nhân. Tế bào da thì không có lục lạp.', 'Chloroplasts sit in the cytoplasm of plant cells, not in the nucleus. A skin cell has none.') }
            ],
            explain: q('Thành tế bào, lục lạp, không bào lớn là ba thứ có ở tế bào thực vật mà tế bào động vật không có.', 'The cell wall, chloroplasts and the large vacuole are found in plant cells but not in animal cells.') } },
          { type: 'callout', kind: 'myth', text: q('**“Màng tế bào và thành tế bào là một.”** Không phải. Mọi tế bào đều có màng tế bào. Thành tế bào là lớp bọc thêm bên ngoài màng, có ở tế bào thực vật.',
            '**“The cell membrane and the cell wall are the same thing.”** No. Every cell has a membrane. The wall is an extra layer outside the membrane, found in plant cells.') },
          { type: 'callout', kind: 'model', text: q('Hình tế bào trong bài là sơ đồ phẳng, phóng to hàng nghìn lần. Tế bào thật có dạng khối và có thêm nhiều bào quan khác chưa vẽ ở đây.',
            'The cells in this lesson are flat sketches, enlarged thousands of times. Real cells are 3D and have many more parts than shown here.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ: ở giữa là tế bào. Trên: một tế bào có chú thích màng tế bào, tế bào chất, nhân hoặc vùng nhân. Dưới trái: vi khuẩn nhân sơ và tế bào nhân thực. Dưới phải: tế bào động vật và tế bào thực vật. Dưới cùng: kính lúp, hầu hết tế bào chỉ 1–100 µm.',
            'Map: cells in the centre. Top: a cell labelled membrane, cytoplasm, nucleus or nucleoid. Bottom left: a prokaryotic bacterium and a eukaryotic cell. Bottom right: an animal cell and a plant cell. Bottom: a magnifier, most cells are only 1–100 µm.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picLife, alt: q('Lá cây, người và vi khuẩn đều làm từ tế bào.', 'Leaves, people and bacteria are all made of cells.'),
            text: q('Mọi cơ thể sống đều được cấu tạo từ tế bào.', 'Every living thing is made of cells.') },
          { svg: picParts3, alt: q('Một tế bào có chú thích màng tế bào, tế bào chất và nhân.', 'A cell labelled cell membrane, cytoplasm and nucleus.'),
            text: q('Ba thành phần chính là màng tế bào, tế bào chất, nhân.', 'The three main parts: cell membrane, cytoplasm, nucleus.') },
          { svg: picProEu, alt: q('Vi khuẩn chỉ có vùng nhân, tế bào động vật có nhân.', 'A bacterium has only a nucleoid; an animal cell has a nucleus.'),
            text: q('Tế bào nhân sơ chỉ có vùng nhân, không có màng nhân.', 'Prokaryotic cells have only a nucleoid, no nuclear membrane.') },
          { svg: picPair, alt: q('Tế bào động vật và tế bào thực vật cạnh nhau.', 'An animal cell and a plant cell side by side.'),
            text: q('Tế bào thực vật có thêm thành tế bào, lục lạp, không bào lớn.', 'Plant cells also have a cell wall, chloroplasts and a large vacuole.') },
          { svg: picSizes, alt: q('Thước kích thước từ 1 µm đến 1 cm.', 'A size ruler from 1 µm to 1 cm.'),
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
              { text: q('Không bào lớn', 'Large vacuole'), bucket: 'plant', feedback: q('Không bào lớn là đặc điểm của tế bào thực vật.', 'A large vacuole is a feature of plant cells.') }
            ],
            explain: q('Tế bào thực vật có thêm thành tế bào, lục lạp và không bào lớn.', 'Plant cells also have a cell wall, chloroplasts and a large vacuole.') },

          { id: 'p-wall-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Lan nói: “Tế bào động vật không có lớp bọc ngoài nào, vì chỉ tế bào thực vật mới có thành tế bào.” Lan sai ở đâu?', 'Lan says: “Animal cells have no outer layer at all, because only plant cells have a cell wall.” What is wrong?'),
            options: [
              { text: q('Tế bào động vật vẫn có màng tế bào', 'Animal cells still have a cell membrane'), correct: true, feedback: q('Đúng chỗ sai rồi. Mọi tế bào đều có màng tế bào. Tế bào động vật chỉ thiếu thành tế bào.', 'That is the mistake. Every cell has a membrane; animal cells only lack the wall.') },
              { text: q('Tế bào động vật cũng có thành tế bào', 'Animal cells also have a cell wall'), feedback: q('Lan nói đúng chỗ này, tế bào động vật không có thành tế bào. Cái Lan quên là màng tế bào.', 'Lan is right here: animal cells have no wall. What she forgot is the membrane.') },
              { text: q('Tế bào thực vật không có thành tế bào', 'Plant cells have no cell wall'), feedback: q('Tế bào thực vật có thành tế bào bọc ngoài màng, giúp giữ hình dạng tế bào.', 'Plant cells do have a wall outside the membrane that keeps their shape.') },
              { text: q('Lan nói đúng, không có gì sai cả', 'Lan is right; nothing is wrong'), feedback: q('Nếu không có lớp bọc nào, tế bào chất sẽ tràn ra ngoài. Màng tế bào làm việc này ở mọi tế bào.', 'With no outer layer, the cytoplasm would spill out. The membrane does this job in every cell.') }
            ],
            explain: q('Màng tế bào có ở mọi tế bào; thành tế bào là lớp bọc thêm ở tế bào thực vật.', 'Every cell has a membrane; the wall is an extra layer in plant cells.') },

          { id: 'p-no-wall', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu tế bào thực vật không có thành tế bào thì thân cây rau sẽ ra sao?', 'If plant cells had no cell wall, what would a vegetable stem be like?'),
            options: [
              { text: q('Mềm oặt, khó đứng thẳng', 'Floppy, hard to stand up'), correct: true, feedback: q('Thành tế bào giữ hình dạng tế bào nên cây cứng cáp dù không có xương. Thiếu thành, thân cây sẽ mềm oặt.', 'The wall keeps each cell\'s shape, so plants are sturdy without bones. Without it, stems would flop.') },
              { text: q('Không quang hợp được nữa', 'It could no longer photosynthesise'), feedback: q('Quang hợp diễn ra trong lục lạp, không phải ở thành tế bào. Lục lạp vẫn còn.', 'Photosynthesis happens in chloroplasts, not in the wall. They would still be there.') },
              { text: q('Tế bào không còn tế bào chất', 'The cells would lose their cytoplasm'), feedback: q('Màng tế bào mới là lớp giữ tế bào chất. Màng vẫn còn nên tế bào chất không mất.', 'The membrane holds the cytoplasm in. It would still be there.') }
            ],
            explain: q('Thành tế bào giữ hình dạng, bảo vệ tế bào và giúp cây cứng cáp.', 'The cell wall keeps the shape, protects the cell and keeps the plant sturdy.') },

          { id: 'p-which-eye', type: 'mcq', kind: 'predict',
            prompt: q('Thứ nào dưới đây con có thể thấy bằng mắt thường, không cần kính hiển vi?', 'Which of these can you see with the naked eye, without a microscope?'),
            options: [
              { text: q('Một quả trứng cá', 'A fish egg'), correct: true, feedback: q('Trứng cá là một tế bào lớn, khoảng 1 mm, lớn hơn mức 0,1 mm mà mắt thấy được.', 'A fish egg is one big cell, about 1 mm, more than the 0.1 mm the eye can see.') },
              { text: q('Một con vi khuẩn', 'A bacterium'), feedback: q('Vi khuẩn chỉ khoảng 1–10 µm, nhỏ hơn 0,1 mm rất nhiều.', 'A bacterium is only about 1–10 µm, far below 0.1 mm.') },
              { text: q('Một tế bào lá', 'A leaf cell'), feedback: q('Tế bào lá khoảng 10–100 µm, vẫn nhỏ hơn mức mắt thường thấy được.', 'A leaf cell is about 10–100 µm, still below what the eye can see.') },
              { text: q('Một lục lạp', 'A chloroplast'), feedback: q('Lục lạp nằm bên trong tế bào lá nên còn nhỏ hơn cả tế bào lá.', 'A chloroplast sits inside a leaf cell, so it is even smaller than the cell.') }
            ],
            explain: q('Rất ít tế bào đủ lớn để mắt thường thấy được, như trứng cá; hầu hết phải dùng kính hiển vi.', 'Very few cells are big enough to see, like fish eggs; most need a microscope.') },

          { id: 'p-size-order', type: 'order', kind: 'explain',
            prompt: q('Xếp từ nhỏ nhất đến lớn nhất.', 'Put these in order from smallest to largest.'),
            items: [
              { text: q('Vi khuẩn', 'A bacterium') },
              { text: q('Tế bào da người', 'A human skin cell') },
              { text: q('Trứng cá', 'A fish egg') },
              { text: q('Con chim ruồi', 'A hummingbird') }
            ],
            wrongFeedback: q('Vi khuẩn chỉ vài µm, tế bào người khoảng 10–100 µm, trứng cá khoảng 1 mm, còn chim ruồi dài vài cm.', 'A bacterium is a few µm, a human cell about 10–100 µm, a fish egg about 1 mm, and a hummingbird a few cm long.'),
            explain: q('Vi khuẩn nhỏ hơn tế bào người. Trứng cá là một tế bào lớn. Chim ruồi gồm rất nhiều tế bào.', 'Bacteria are smaller than human cells. A fish egg is one big cell. A hummingbird is made of a great many cells.') },

          { id: 'p-cells-in-mm', type: 'numeric', kind: 'compute',
            prompt: q('Một tế bào lá dài khoảng 50 µm. Bao nhiêu tế bào như thế xếp nối nhau thì dài 1 mm? (1 mm = 1 000 µm)', 'A leaf cell is about 50 µm long. How many of them in a row make 1 mm? (1 mm = 1 000 µm)'),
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
        intro: q('Ở lớp, các bạn làm mô hình tế bào bằng túi nylon có khoá kéo đựng thạch và rau củ nhỏ. Một túi được đặt trong hộp nhựa, một túi để riêng.',
          'In class, students build model cells from zip bags holding jelly and small vegetables. One bag is put in a plastic box, the other is left on its own.'),
        figure: { svg: picModel, alt: q('Bên trái là túi nylon đặt trong hộp nhựa, bên phải là túi nylon để riêng. Trong mỗi túi có một quả tròn tím và hai miếng màu cam.', 'Left: a zip bag inside a plastic box. Right: a zip bag on its own. Each bag holds a purple ball and two orange pieces.') },
        questions: [
          { id: 'a-model', type: 'mcq', kind: 'real-world',
            prompt: q('Trong mô hình tế bào thực vật, hộp nhựa bọc ngoài túi nylon giống thành phần nào?', 'In the plant cell model, which part is the plastic box around the bag like?'),
            options: [
              { text: q('Thành tế bào', 'The cell wall'), correct: true, feedback: q('Hộp nhựa cứng bọc ngoài túi, giữ hình dạng giống như thành tế bào bọc ngoài màng tế bào.', 'The stiff box goes around the bag and keeps its shape, like the wall around the membrane.') },
              { text: q('Màng tế bào', 'The cell membrane'), feedback: q('Túi nylon mới giống màng tế bào. Hộp nhựa là lớp thêm bên ngoài túi.', 'The bag is the membrane. The box is an extra layer outside it.') },
              { text: q('Tế bào chất', 'The cytoplasm'), feedback: q('Phần thạch bên trong túi mới giống tế bào chất.', 'The jelly inside the bag is the cytoplasm.') },
              { text: q('Nhân', 'The nucleus'), feedback: q('Nhân là một phần nằm bên trong, như quả tròn trong túi, không phải lớp bọc ngoài.', 'The nucleus is inside, like the round piece in the bag, not the outer layer.') }
            ],
            explain: q('Túi giống màng tế bào, thạch giống tế bào chất, hộp nhựa giống thành tế bào.', 'Bag = membrane, jelly = cytoplasm, plastic box = cell wall.') },

          { id: 'a-stack', type: 'mcq', kind: 'real-world',
            prompt: q('Hai mô hình đó, loại nào xếp chồng lên nhau chặt và gọn hơn?', 'Which of the two models stacks more neatly and tightly?'),
            options: [
              { text: q('Túi trong hộp, vì hộp giữ hình dạng', 'The bag in the box: the box keeps the shape'), correct: true, feedback: q('Hộp cứng không bị bẹp nên xếp sát nhau gọn gàng, giống tế bào thực vật xếp sát nhau trong lá, trong thân.', 'The stiff box does not squash, so they pack neatly, like plant cells packed in leaves and stems.') },
              { text: q('Túi để riêng, vì túi mềm dễ ép', 'The bag alone: soft bags squeeze in'), feedback: q('Túi mềm bị đè thì bẹp, phình sang hai bên nên chồng lên nhau không gọn.', 'Soft bags flatten and bulge when pressed, so they do not stack neatly.') },
              { text: q('Như nhau, vì bên trong túi giống hệt nhau', 'The same: the insides are exactly alike'), feedback: q('Bên trong giống nhau nhưng lớp bọc ngoài khác nhau. Lớp ngoài cứng quyết định cách xếp.', 'The insides match, but the outer layers do not. The stiff outer layer decides how they stack.') }
            ],
            explain: q('Thành tế bào giữ hình dạng nên tế bào thực vật xếp sát nhau và cây đứng vững.', 'The wall keeps the shape, so plant cells pack tightly and plants stand firm.') },

          { id: 'a-green', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                KL.svg.t(200, 45, 'Tế bào lá có lục lạp', 'Leaf cells have chloroplasts', { size: 22, weight: 700, fill: '#15803d' }) +
                KL.svg.arrow(200, 86, 200, 108, '#b45309', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
                KL.svg.t(200, 143, 'Diệp lục hấp thụ ánh sáng', 'Chlorophyll absorbs light', { size: 22, weight: 700, fill: '#b45309' }) +
                KL.svg.arrow(200, 184, 200, 206, '#0369a1', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
                KL.svg.t(200, 241, 'Quang hợp (Sinh học 7)', 'Photosynthesis (Grade 7)', { size: 22, weight: 700, fill: '#0369a1' }) +
                KL.svg.t(200, 316, 'Diệp lục làm lá có màu xanh', 'Chlorophyll makes leaves green', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Quang hợp lớp 7: tế bào lá có lục lạp chứa chất diệp lục màu xanh giúp cây hấp thụ ánh sáng quang hợp.', 'Bridge diagram to Grade 7 Photosynthesis: leaf cells contain green chloroplasts with chlorophyll that trap light for photosynthesis.')
            },
            prompt: q('Nhìn từ vũ trụ, nhiều vùng đất liền trên Trái Đất có màu xanh lá. Màu xanh đó chủ yếu do đâu?', 'Seen from space, much of the land on Earth looks green. Where does that green mostly come from?'),
            options: [
              { text: q('Lục lạp trong tế bào lá cây', 'Chloroplasts in leaf cells'), correct: true, feedback: q('Lục lạp chứa diệp lục màu xanh. Hàng tỉ tỉ tế bào lá có lục lạp làm cho rừng, đồng ruộng xanh.', 'Chloroplasts hold green chlorophyll. Countless leaf cells full of them make forests and fields green.') },
              { text: q('Thành tế bào của cây màu xanh', 'Green plant cell walls'), feedback: q('Thành tế bào giữ hình dạng tế bào. Màu xanh đến từ diệp lục trong lục lạp.', 'The wall keeps the cell\'s shape. The green comes from chlorophyll in chloroplasts.') },
              { text: q('Nước biển phản chiếu lên đất', 'Sea water reflecting onto land'), feedback: q('Nước biển không nhuộm xanh đất liền. Màu xanh là của cây cối phủ trên đất.', 'The sea does not colour the land. The green is the plants covering it.') }
            ],
            explain: q('Màu xanh của lá là màu của diệp lục trong lục lạp, và chỉ tế bào thực vật mới có lục lạp.', 'Leaves are green because of chlorophyll in chloroplasts, and only plant cells have chloroplasts.') },

          { id: 'a-handwash', type: 'mcq', kind: 'real-world',
            prompt: q('Bàn tay trông sạch nhưng cô vẫn dặn rửa tay bằng xà phòng trước khi ăn. Vì sao?', 'Your hands look clean, yet you are told to wash them with soap before eating. Why?'),
            options: [
              { text: q('Vi khuẩn quá nhỏ, mắt không thấy được', 'Bacteria are too small to see'), correct: true, feedback: q('Vi khuẩn chỉ khoảng 1–10 µm, nhỏ hơn rất nhiều so với mức mắt thường thấy được. Tay trông sạch vẫn có thể có vi khuẩn.', 'Bacteria are only about 1–10 µm, far below what the eye can see. Clean-looking hands can still carry them.') },
              { text: q('Vi khuẩn không phải là sinh vật sống', 'Bacteria are not living things'), feedback: q('Vi khuẩn là sinh vật, mỗi con là một tế bào nhân sơ. Chúng sống và sinh sản được.', 'Bacteria are living things; each one is a prokaryotic cell that can live and reproduce.') },
              { text: q('Xà phòng làm tế bào da to ra', 'Soap makes skin cells bigger'), feedback: q('Xà phòng không làm tế bào to ra. Rửa tay để loại bỏ vi khuẩn bám trên da.', 'Soap does not make cells bigger. We wash to remove bacteria on the skin.') }
            ],
            explain: q('Không thấy bằng mắt không có nghĩa là không có. Nhiều vi khuẩn chỉ thấy được qua kính hiển vi.', 'Not seeing them does not mean they are not there. Many bacteria can only be seen with a microscope.') },

          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science (version and unit not checked), CC BY-NC 4.0; Tự soạn theo SGK KHTN 6, Bài 18–19; words and pictures our own) */
          { id: 'b6-cl-apply-root-cell', type: 'mcq', kind: 'real-world',
            figure: { svg: picRootCell, alt: q('Cây xanh có lá ở trên với ô phóng to tế bào có lục lạp và rễ ở dưới với ô phóng to tế bào không có lục lạp kèm dấu hỏi.', 'Plant showing leaves above with a chloroplast-filled cell inset and roots below with a chloroplast-free cell inset plus a question mark.') },
            prompt: q('Khi quan sát tế bào rễ cây dưới đất qua kính hiển vi (cùng thầy cô), ta thấy có thành tế bào và không bào lớn nhưng không có lục lạp. Vì sao?', 'Looking at an underground root cell under a microscope (with your teacher), you see a cell wall and large vacuole but no chloroplasts. Why?'),
            options: [
              { text: q('Rễ nằm trong đất tối, không nhận ánh sáng để quang hợp', 'Roots grow in dark soil and get no light for photosynthesis'), correct: true, feedback: q('Đúng! Lục lạp cần ánh sáng mặt trời để quang hợp; rễ nằm dưới đất tối nên chuyên hút nước chứ không quang hợp.', 'Right! Chloroplasts need sunlight for photosynthesis; underground roots stay in the dark and focus on absorbing water instead.') },
              { text: q('Vì tế bào rễ còn non, lớn lên sẽ có lục lạp', 'Because root cells are still young and will grow chloroplasts later'), feedback: q('Dù rễ non hay già, rễ vẫn nằm trong đất tối không có ánh sáng, nên có lục lạp cũng không quang hợp được.', 'Whether young or mature, roots stay in dark soil with no sunlight, so chloroplasts would not be able to photosynthesise anyway.') },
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
            back: q('Không. Mọi tế bào có màng tế bào. Thành tế bào là lớp thêm bên ngoài màng, có ở tế bào thực vật.', 'No. Every cell has a membrane. The wall is an extra layer outside it, found in plant cells.') },
          { id: 'tiny', front: q('Vì sao phần lớn tế bào phải xem bằng kính hiển vi? Cho một ví dụ tế bào thấy được bằng mắt.', 'Why do most cells need a microscope? Give one cell you can see with the eye.'),
            back: q('Vì hầu hết chỉ khoảng 1–100 µm, nhỏ hơn 0,1 mm. Trứng cá khoảng 1 mm thì thấy được.', 'Most are only about 1–100 µm, below 0.1 mm. A fish egg, about 1 mm, can be seen.') },
          { id: 'big-animal', front: q('Voi to hơn chuột vì tế bào của voi to hơn. Đúng hay sai?', 'An elephant is bigger than a mouse because its cells are bigger. True or false?'),
            back: q('Sai. Tế bào của hai con gần như cùng cỡ; voi có nhiều tế bào hơn rất nhiều.', 'False. Their cells are about the same size; the elephant has far more of them.') },
          { id: 'hooke', front: q('Ai là người đầu tiên đặt tên “tế bào”, và ông đã nhìn thấy gì?', 'Who first named the “cell”, and what did he see?'),
            back: q('Năm 1665, Robert Hooke dùng kính hiển vi tự chế xem một mẩu vỏ cây và thấy nhiều ô nhỏ như những chiếc hộp.', 'In 1665 Robert Hooke looked at a piece of tree bark with a home-made microscope and saw many tiny box-like spaces.') },
          { id: 'to-division', front: q('Cơ thể con lớn lên mỗi năm nhờ đâu? Bài nào học tiếp?', 'How does your body grow each year? Which lesson comes next?'),
            back: q('Nhờ tế bào lớn lên và phân chia thành nhiều tế bào hơn. Con học ở bài Sự lớn lên và sinh sản của tế bào.', 'Cells grow and divide into more cells. You learn this in How cells grow and divide.') }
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
   "vi": "Vài quả trứng cá nhỏ màu cam đặt trên chiếc thìa sứ trắng ngay cạnh mu bàn tay sạch trên mặt bàn gỗ sáng.",
   "en": "Tiny orange fish eggs on a white ceramic spoon next to the back of a clean human hand on a wooden table."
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
   "vi": "Một học sinh THCS Việt Nam đang xoa xà phòng tạo bọt trắng rửa hai bàn tay dưới vòi nước sạch ở bồn rửa của trường.",
   "en": "A Vietnamese middle school student washing both hands with white soap foam under running water at a school sink."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
