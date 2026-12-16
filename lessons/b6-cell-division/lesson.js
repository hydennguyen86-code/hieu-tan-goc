/* [Opus] b6-cell-division - How cells grow and divide (Science 6, Lesson 20, KNTT).
 * All words, questions and pictures are original (no textbook text or figures). Terms follow the textbook:
 * tế bào con, tế bào mẹ, tế bào trưởng thành, trao đổi chất, sự sinh sản (phân chia) của tế bào, sinh vật đa bào / đơn bào.
 * Pictures: every normal cell is <g class="cell"> with exactly one <circle class="nuc">; a cell caught mid-division
 * (nucleus already divided, cytoplasm not yet) is <g class="cell2"> with two nuclei. Tests can count these.
 * Cell counts drawn: doubling picture 1, 2, 4, 8; tissue picture 4 and 16. Numbers in pictures are computed with the
 * widget model (cellsAfter), so the pictures and the widget always agree.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b6-cell-division/divider'].model;
  var INK = '#1e293b', MUTED = '#64748b', IND = '#4f46e5', PUR = '#6d28d9', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BLUE = '#2563eb';
  var FILL = '#e0e7ff', NUC = '#7c3aed', NEWF = '#bbf7d0';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function line(x1, y1, x2, y2, color, w, dash) {
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' fill="none"/>';
  }
  function box(x, y, w, h, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function f1(v) { return +v.toFixed(1); }

  /* ---------- cell kit ---------- */
  /** a round cell with one nucleus; the nucleus is about a third of the cell radius */
  function rcell(cx, cy, r, fill, stroke) {
    return '<g class="cell"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || FILL) + '" stroke="' + (stroke || IND) + '" stroke-width="2.5"/>' +
      '<circle class="nuc" cx="' + cx + '" cy="' + cy + '" r="' + f1(r * 0.32) + '" fill="' + NUC + '"/></g>';
  }
  /** a box-shaped cell (cells packed in a tissue) with one nucleus */
  function bcell(cx, cy, w, h, fill, stroke) {
    var m = Math.min(w, h);
    return '<g class="cell"><rect x="' + f1(cx - w / 2) + '" y="' + f1(cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + f1(m * 0.3) + '" fill="' + (fill || FILL) + '" stroke="' + (stroke || IND) + '" stroke-width="2"/>' +
      '<circle class="nuc" cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(Math.max(2.5, m * 0.18)) + '" fill="' + NUC + '"/></g>';
  }
  /** a cell caught mid-division: the nucleus has already divided (two nuclei), the cytoplasm not yet */
  function cell2(cx, cy, rx, ry, nr, fill, stroke) {
    var d = rx * 0.45;
    return '<g class="cell2"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || FILL) + '" stroke="' + (stroke || IND) + '" stroke-width="2.5"/>' +
      '<circle class="nuc" cx="' + f1(cx - d) + '" cy="' + cy + '" r="' + nr + '" fill="' + NUC + '"/><circle class="nuc" cx="' + f1(cx + d) + '" cy="' + cy + '" r="' + nr + '" fill="' + NUC + '"/></g>';
  }
  /** a grid of cols × rows box cells, top-left corner (x, y), slot size s (cells fill the slot minus a small gap) */
  function grid(x, y, cols, rows, s, fill, stroke) {
    var out = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) out += bcell(x + (c + 0.5) * s, y + (r + 0.5) * s, s - 3, s - 3, fill, stroke);
    return out;
  }
  function badge(x, y, k) {
    return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + PUR + '"/>' + T(x, y + 6, String(k), String(k), { size: 18, weight: 800, fill: '#fff' });
  }

  /* ---------- hook: a baby and the same child years later ---------- */
  var picHook = (function () {
    var G = 222, PX = 1.3;                    // 1 cm = 1.3 px
    var babyL = 50 * PX, kidH = 142 * PX;      // 50 cm at birth; about 142 cm now ("almost three times")
    var s = '<path d="M14,' + G + ' L386,' + G + '" stroke="#a8a29e" stroke-width="3"/>';
    // baby lying on a mat, head on the left
    var bx = 26;
    s += '<rect x="' + (bx - 6) + '" y="' + (G - 8) + '" width="' + (babyL + 12) + '" height="8" rx="3" fill="#fde68a"/>' +
      '<ellipse cx="' + f1(bx + babyL * 0.62) + '" cy="' + (G - 20) + '" rx="' + f1(babyL * 0.38) + '" ry="12" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' +
      '<circle cx="' + (bx + 13) + '" cy="' + (G - 22) + '" r="13" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>';
    s += line(bx, G + 0 - 46, bx + babyL, G - 46, ORANGE, 2.5) + line(bx, G - 52, bx, G - 40, ORANGE, 2.5) + line(bx + babyL, G - 52, bx + babyL, G - 40, ORANGE, 2.5) +
      lab(bx + babyL / 2, G - 60, '50 cm', '50 cm', ORANGE, 18);
    // the child standing
    var kx = 182, top = G - kidH, hr = 15;
    s += '<circle cx="' + kx + '" cy="' + f1(top + hr) + '" r="' + hr + '" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>' +
      '<rect x="' + (kx - 18) + '" y="' + f1(top + 2 * hr + 2) + '" width="36" height="' + f1(kidH * 0.36) + '" rx="8" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      line(kx - 18, f1(top + 2 * hr + 10), kx - 30, f1(top + 2 * hr + 48), '#b45309', 6) + line(kx + 18, f1(top + 2 * hr + 10), kx + 30, f1(top + 2 * hr + 48), '#b45309', 6);
    var hip = top + 2 * hr + 2 + kidH * 0.36;
    s += '<path d="M' + (kx - 9) + ',' + f1(hip - 4) + ' L' + (kx - 9) + ',' + G + ' M' + (kx + 9) + ',' + f1(hip - 4) + ' L' + (kx + 9) + ',' + G + '" stroke="#334155" stroke-width="9" stroke-linecap="round"/>';
    s += line(kx - 46, f1(top), kx - 46, G, ORANGE, 2.5) + line(kx - 52, f1(top), kx - 40, f1(top), ORANGE, 2.5) + line(kx - 52, G, kx - 40, G, ORANGE, 2.5) +
      lab(kx - 54, f1(top + kidH * 0.32), 'gần × 3', 'almost × 3', ORANGE, 18, 'end');
    // magnifier: is each cell three times bigger?
    var mx = 318, my = 92, mr = 52;
    s += '<circle cx="' + mx + '" cy="' + my + '" r="' + mr + '" fill="#fff" stroke="' + MUTED + '" stroke-width="5"/>' +
      line(mx + 37, my + 37, mx + 62, my + 62, MUTED, 9) + rcell(mx - 14, my + 4, 22) + T(mx + 24, my + 16, '?', '?', { size: 40, weight: 800, fill: PUR });
    s += line(kx + 22, f1(top + 70), mx - 50, my + 18, '#cbd5e1', 2, '5 4');
    s += lab(mx, my + mr + 30, 'tế bào?', 'cells?', PUR, 18);
    return pic(s, 238);
  })();

  /* ---------- chain 1: a cell grows ---------- */
  var picGrow = (function () {
    var Y = 140;
    var s = rcell(58, Y, 22) + arrow(88, Y, 118, Y, MUTED, 4) + rcell(162, Y, 34) + arrow(202, Y, 240, Y, MUTED, 4) + rcell(304, Y, 54);
    s += lab(58, 222, 'tế bào con', 'daughter cell', INK, 18) + lab(162, 222, 'đang lớn', 'growing', INK, 18) + lab(304, 222, 'trưởng thành', 'mature', INK, 18);
    // labels on the mature cell: nucleus and cytoplasm
    s += line(222, 84, 294, Y - 10, MUTED, 2) + lab(200, 62, 'nhân', 'nucleus', NUC, 18);
    s += line(330, 60, 330, Y - 34, MUTED, 2) + lab(330, 34, 'tế bào chất', 'cytoplasm', IND, 18);
    return pic(s, 252);
  })();

  var picLimit = (function () {
    var Y = 112, R = 50, r = f1(R / Math.SQRT2);   // each daughter has half the area of the parent cell
    var s = '<circle cx="96" cy="' + Y + '" r="' + (R + 9) + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + rcell(96, Y, R);
    s += lab(96, 30, 'kích thước nhất định', 'a certain size', ORANGE, 18);
    s += arrow(166, Y, 214, Y, MUTED, 4);
    s += rcell(f1(258), Y, r) + rcell(f1(258 + 2 * r), Y, r);
    s += lab(96, 206, 'tế bào mẹ', 'parent cell', INK, 18) + lab(f1(258 + r), 206, '2 tế bào con', '2 daughter cells', INK, 18);
    return pic(s, 236);
  })();

  /* ---------- chain 2: how a cell divides ---------- */
  var picSplit = (function () {
    var Y = 104;
    var s = rcell(56, Y, 40) + arrow(102, Y, 128, Y, MUTED, 4) + cell2(188, Y, 50, 38, 11) + arrow(244, Y, 266, Y, MUTED, 4) +
      rcell(298, Y, 28) + rcell(354, Y, 28);
    s += badge(56, 40, 1) + badge(188, 40, 2) + badge(326, 40, 3);
    s += badge(30, 172, 1) + lab(52, 178, 'tế bào mẹ lớn đủ', 'the parent cell is big enough', INK, 18, 'start');
    s += badge(30, 216, 2) + lab(52, 222, 'nhân chia trước', 'the nucleus divides first', NUC, 18, 'start');
    s += badge(30, 260, 3) + lab(52, 266, 'tế bào chất chia sau', 'then the cytoplasm divides', IND, 18, 'start');
    return pic(s, 296);
  })();

  /** 1 → 2 → 4 → 8: groups of touching box cells, each group the result of one more division */
  var picDouble = (function () {
    var S = 28, Y = 104, shapes = [[1, 1], [1, 2], [2, 2], [4, 2]], x = 14, s = '', cx = [];
    shapes.forEach(function (g, i) {
      var w = g[0] * S, h = g[1] * S;
      s += grid(x, Y - h / 2, g[0], g[1], S);
      cx.push(x + w / 2);
      s += T(x + w / 2, 178, String(M.cellsAfter(i)), String(M.cellsAfter(i)), { size: 26, weight: 800, fill: PUR });
      x += w;
      if (i < 3) {
        s += arrow(x + 9, Y, x + 41, Y, MUTED, 4) + lab(x + 25, 66, 'lần ' + (i + 1), ['1st', '2nd', '3rd'][i], MUTED, 18);
        x += 50;
      }
    });
    s += lab(200, 214, 'số tế bào', 'number of cells', PUR, 18);
    return pic(s, 238);
  })();

  /** table: divisions n = 0..5 and the number of cells 2^n */
  var picPowers = (function () {
    var x0 = 132, cw = 42, s = '';
    s += '<rect x="12" y="20" width="376" height="104" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + line(12, 72, 388, 72, '#cbd5e1', 2) + line(124, 20, 124, 124, '#cbd5e1', 2);
    s += '<rect x="' + (x0 + 3 * cw) + '" y="21" width="' + cw + '" height="102" fill="#ede9fe"/>';
    s += lab(22, 46, 'Số lần chia', 'Divisions', INK, 18, 'start') + lab(22, 98, 'Số tế bào', 'Cells', PUR, 18, 'start');
    for (var n = 0; n <= 5; n++) {
      var x = x0 + n * cw + cw / 2;
      s += T(x, 54, String(n), String(n), { size: 20, weight: 800, fill: INK }) + T(x, 106, String(M.cellsAfter(n)), String(M.cellsAfter(n)), { size: 20, weight: 800, fill: PUR });
    }
    s += lab(200, 166, 'sau n lần: 2ⁿ tế bào', 'after n divisions: 2ⁿ cells', PUR, 22);
    s += T(200, 214, '2³ = 2 · 2 · 2 = 8', '2³ = 2 · 2 · 2 = 8', { size: 22, weight: 800, fill: INK });
    return pic(s, 236);
  })();

  /* ---------- chain 3: why it matters ---------- */
  var picBody = (function () {
    var s = grid(38, 100, 2, 2, 26) + arrow(112, 126, 152, 126, MUTED, 4) + grid(168, 52, 4, 4, 32);
    s += lab(64, 186, 'lúc nhỏ', 'young', INK, 18) + T(64, 86, String(M.cellsAfter(2)), String(M.cellsAfter(2)), { size: 22, weight: 800, fill: PUR });
    s += lab(232, 208, 'lúc lớn', 'grown', INK, 18) + T(232, 40, String(M.cellsAfter(4)), String(M.cellsAfter(4)), { size: 22, weight: 800, fill: PUR });
    s += lab(310, 104, 'nhiều hơn', 'more cells', GREEN, 18, 'start') + lab(310, 150, 'to hơn', 'bigger cells', GREEN, 18, 'start');
    return pic(s, 236);
  })();

  /** a single-celled living thing: an oval cell with short hairs, small and then bigger */
  function oneCell(cx, cy, rx, ry) {
    var s = '';
    for (var a = 0; a < 360; a += 20) {
      var t = a * Math.PI / 180, x1 = cx + rx * Math.cos(t), y1 = cy + ry * Math.sin(t), x2 = cx + (rx + 7) * Math.cos(t), y2 = cy + (ry + 7) * Math.sin(t);
      s += line(f1(x1), f1(y1), f1(x2), f1(y2), '#0f766e', 2);
    }
    return s + '<g class="cell"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.5"/>' +
      '<circle class="nuc" cx="' + cx + '" cy="' + cy + '" r="' + f1(ry * 0.36) + '" fill="' + NUC + '"/></g>';
  }
  var picSingle = (function () {
    var s = oneCell(96, 110, 34, 22) + arrow(156, 110, 196, 110, MUTED, 4) + oneCell(290, 110, 64, 42);
    s += lab(96, 200, 'mới sinh ra', 'just formed', INK, 18) + lab(290, 200, 'to ra', 'bigger', INK, 18);
    s += lab(200, 34, 'chỉ một tế bào', 'just one cell', '#0f766e', 18);
    return pic(s, 228);
  })();

  /** skin as rows of box cells. gap: cells missing at the top (a scratch); fresh: those slots filled with new green cells */
  var SKIN = { cols: 6, rows: 4, w: 27, h: 22, gap: [[0, 2], [0, 3], [1, 2], [1, 3], [0, 1], [0, 4]] };
  function skin(x, y, mode) {
    var s = '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="' + (SKIN.cols * SKIN.w + 8) + '" height="' + (SKIN.rows * SKIN.h + 8) + '" rx="6" fill="#fde2e4"/>';
    for (var r = 0; r < SKIN.rows; r++) for (var c = 0; c < SKIN.cols; c++) {
      var hole = SKIN.gap.some(function (g) { return g[0] === r && g[1] === c; });
      if (hole && mode === 'scratch') continue;
      var fresh = hole && mode === 'healed';
      s += bcell(x + (c + 0.5) * SKIN.w, y + (r + 0.5) * SKIN.h, SKIN.w - 3, SKIN.h - 3, fresh ? NEWF : '#ffedd5', fresh ? GREEN : '#c2410c');
    }
    return s;
  }
  var picScratch = (function () {
    var s = skin(20, 86, 'scratch') + arrow(198, 130, 222, 130, MUTED, 4) + skin(232, 86, 'healed');
    s += lab(101, 46, 'bị xước', 'scratched', RED, 18) + lab(313, 46, 'vài ngày sau', 'a few days later', GREEN, 18);
    s += lab(101, 210, 'mất vài tế bào', 'a few cells lost', INK, 18) + lab(313, 210, 'tế bào mới lấp đầy', 'new cells fill it', GREEN, 18);
    return pic(s, 238);
  })();

  var picReplace = (function () {
    var x = 40, w = 30, h = 24, s = '';
    // top: old flat cells (no longer alive) flaking away
    for (var c = 0; c < 5; c++) {
      if (c === 2) continue;
      s += '<rect x="' + (x + c * w + 2) + '" y="62" width="' + (w - 4) + '" height="10" rx="4" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2"/>';
    }
    s += '<rect x="' + (x + 2 * w + 6) + '" y="30" width="' + (w - 4) + '" height="10" rx="4" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2" transform="rotate(-14 ' + (x + 2 * w + 19) + ' 35)"/>';
    // living rows
    for (var r = 0; r < 3; r++) for (var k = 0; k < 5; k++) s += bcell(x + (k + 0.5) * w, 88 + r * h, w - 3, h - 3, '#ffedd5', '#c2410c');
    // the bottom row: two cells dividing, nucleus already doubled
    s += cell2(x + 1.5 * w, 88 + 3 * h, 14, 10, 3.2, '#ffedd5', '#c2410c') + cell2(x + 3.5 * w, 88 + 3 * h, 14, 10, 3.2, '#ffedd5', '#c2410c');
    for (var j = 0; j < 5; j++) if (j !== 1 && j !== 3) s += bcell(x + (j + 0.5) * w, 88 + 3 * h, w - 3, h - 3, '#ffedd5', '#c2410c');
    s += arrow(x + 5 * w + 18, 160, x + 5 * w + 18, 74, GREEN, 4);
    s += lab(214, 40, 'tế bào chết bong ra', 'dead cells flake off', MUTED, 18, 'start');
    s += lab(214, 124, 'được đẩy lên', 'pushed up', GREEN, 18, 'start');
    s += lab(214, 176, 'tế bào mới sinh ra', 'new cells are made', PUR, 18, 'start');
    s += lab(200, 224, 'người lớn đã thôi cao', 'an adult who no longer grows taller', INK, 18);
    return pic(s, 248);
  })();

  /* ---------- summary map ---------- */
  var mapPic = (function () {
    var s = box(8, 8, 384, 212, IND) + lab(200, 32, 'Tế bào lớn lên rồi phân chia', 'A cell grows, then divides', IND, 18);
    var Y = 132;
    s += rcell(40, Y, 16) + arrow(62, Y, 92, Y, MUTED, 3.5) + rcell(128, Y, 30) + arrow(164, Y, 186, Y, MUTED, 3.5) + cell2(228, Y, 38, 28, 8) +
      arrow(272, Y, 296, Y, MUTED, 3.5) + rcell(322, Y, 21) + rcell(364, Y, 21);
    s += lab(78, 182, 'lớn lên', 'grows', INK, 18) + lab(178, 80, 'nhân chia trước', 'nucleus first', NUC, 18) + lab(312, 182, 'tế bào chất sau', 'then cytoplasm', IND, 18);
    // doubling
    s += box(8, 230, 188, 232, PUR) + lab(102, 254, 'Gấp đôi', 'Doubling', PUR, 18);
    [1, 2, 4, 8].forEach(function (k, i) {
      var S = 16, y = 294 + i * 26, x = 118 - k * S / 2;
      s += T(26, y + 7, String(k), String(k), { size: 18, weight: 800, fill: PUR });
      for (var j = 0; j < k; j++) s += bcell(x + (j + 0.5) * S, y, S - 2, S - 2);
    });
    s += T(102, 418, 'n lần: 2ⁿ', 'n times: 2ⁿ', { size: 22, weight: 800, fill: PUR });
    // meaning
    s += box(204, 230, 188, 232, GREEN) + lab(298, 254, 'Ý nghĩa', 'Why it matters', GREEN, 18);
    s += grid(242, 300, 1, 1, 22) + arrow(272, 311, 300, 311, MUTED, 3) + grid(310, 289, 2, 2, 22);
    s += lab(298, 358, 'cơ thể lớn lên', 'the body grows', INK, 18);
    for (var c = 0; c < 6; c++) s += bcell(244 + c * 22, 398, 19, 19, c === 2 || c === 3 ? NEWF : '#ffedd5', c === 2 || c === 3 ? GREEN : '#c2410c');
    s += lab(298, 432, 'thay tế bào hỏng', 'replaces damaged cells', GREEN, 18);
    return pic(s, 470);
  })();

  KL.registerLesson({
    id: 'b6-cell-division',
    version: 4,
    minutes: 35,
    summary: q('Lúc mới sinh con dài khoảng 50 cm, giờ con cao gần gấp ba. Tế bào trong người con có to gấp ba không, hay có chuyện gì khác?',
      'You were about 50 cm long at birth and now you are almost three times as tall. Did your cells get three times bigger, or did something else happen?'),

    terms: [
      { vi: 'tế bào con', en: 'daughter cell', note: q('tế bào mới tạo ra khi một tế bào phân chia, lúc đầu còn nhỏ', 'a new cell made when a cell divides; small at first') },
      { vi: 'tế bào mẹ', en: 'parent cell', note: q('tế bào phân chia để tạo ra hai tế bào con', 'the cell that divides to make two daughter cells') },
      { vi: 'tế bào trưởng thành', en: 'mature cell', note: q('tế bào đã lớn đến kích thước nhất định', 'a cell that has grown to a certain size') },
      { vi: 'trao đổi chất', en: 'metabolism', note: q('tế bào lấy chất cần thiết và thải chất thừa, nhờ đó lớn lên', 'the cell takes in what it needs and gets rid of waste, which lets it grow') },
      { vi: 'sự sinh sản (phân chia) của tế bào', en: 'cell division', note: q('một tế bào chia thành hai tế bào con', 'one cell splits into two daughter cells') },
      { vi: 'nhân', en: 'nucleus' },
      { vi: 'tế bào chất', en: 'cytoplasm' },
      { vi: 'sinh vật đa bào', en: 'multicellular organism', note: q('cơ thể gồm nhiều tế bào', 'a living thing made of many cells') },
      { vi: 'sinh vật đơn bào', en: 'single-celled organism', note: q('cơ thể chỉ có một tế bào', 'a living thing made of just one cell') },
      { vi: 'sinh trưởng', en: 'growth', note: q('cơ thể lớn lên về kích thước và khối lượng', 'the body getting bigger and heavier') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-16',
        title: { vi: 'Tế bào lớn lên, phân chia 2ⁿ và giúp cơ thể trưởng thành', en: 'Cell growth, 2^n division, and how bodies grow and heal' },
        url: 'https://www.youtube.com/watch?v=WGn_I2jMOAs' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Quá trình lớn lên, phân chia và ý nghĩa với cơ thể sống', en: 'Cell growth, division steps, and role in body growth' },
        url: 'https://www.youtube.com/watch?v=kQT5EX9oVbg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhân chia trước, tế bào chất chia sau và ý nghĩa phân chia', en: 'Nucleus then cytoplasm division and growth significance' },
        url: 'https://www.youtube.com/watch?v=UdAzq2FogzM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tế bào phân chia (tiếng Anh, cho học sinh)', 'Cell division for kids'), url: search('cell division for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tế bào phân chia quay nhanh (tiếng Anh)', 'Cell division time-lapse'), url: search('cell division time lapse microscope') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Lúc mới sinh, con chỉ dài khoảng 50 cm. Bây giờ con đã cao gần gấp ba. Cơ thể con được xây nên từ rất nhiều tế bào.',
          'When you were born you were only about 50 cm long. Now you are almost three times as tall. Your body is built from a huge number of cells.'),
        figure: { svg: picHook, alt: q('Bên trái: em bé nằm, dài 50 cm. Giữa: bạn nhỏ đứng, cao gần gấp ba. Bên phải: kính lúp soi một tế bào có dấu hỏi.', 'Left: a baby lying down, 50 cm long. Middle: a child standing, almost three times as tall. Right: a magnifying glass on one cell with a question mark.') },
        prompt: q('Cơ thể con lớn lên như vậy chủ yếu là nhờ đâu?', 'What mainly made your body grow like that?'),
        options: [
          { text: q('Mỗi tế bào trong người to ra gấp ba', 'Every cell in your body got three times bigger') },
          { text: q('Tế bào lớn lên rồi phân chia, số tế bào tăng', 'Cells grew and divided, so there are more cells') },
          { text: q('Cơ thể chỉ chứa thêm nhiều nước hơn', 'Your body just holds more water') }
        ],
        answer: 1,
        reveal: q('Chủ yếu nhờ **số tế bào tăng lên**. Một tế bào chỉ lớn đến một kích thước nhất định rồi **phân chia** thành hai tế bào con. Các tế bào con lại lớn lên và phân chia tiếp, nên số tế bào cứ gấp đôi.',
          'Mainly because **the number of cells went up**. A cell only grows to a certain size, then **divides** into two daughter cells. The daughter cells grow and divide again, so the number of cells keeps doubling.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Bấm **Lớn lên** để tế bào to ra, bấm **Phân chia** để mọi tế bào cùng chia đôi. Bảng bên dưới đếm số lần phân chia và số tế bào. Trò **Đố nhanh** hỏi cần mấy lần chia.',
          'Press **Grow** to make the cells bigger and **Divide** to split every cell in two. The table counts the divisions and the cells. The **Quick quiz** asks how many divisions you need.'),
        widget: 'b6-cell-division/divider',
        tasks: [
          { id: 'grow-limit', auto: true, text: q('Bấm **Lớn lên** hai lần liền. Tế bào có to ra mãi không?', 'Press **Grow** twice in a row. Does the cell keep getting bigger?') },
          { id: 'first-split', auto: true, text: q('Bấm **Phân chia** và nhìn kĩ. Nhân hay tế bào chất chia trước?', 'Press **Divide** and watch closely. Which divides first, the nucleus or the cytoplasm?') },
          { id: 'three', auto: true, text: q('Cho tế bào lớn lên và phân chia đủ 3 lần. Có 6 hay 8 tế bào?', 'Let the cells grow and divide 3 times. Are there 6 cells or 8?') },
          { id: 'reach', auto: true, text: q('Ở **Đố nhanh**, tìm số lần phân chia ít nhất để từ 1 tế bào có từ 100 tế bào trở lên.', 'In the **Quick quiz**, find the fewest divisions to get from 1 cell to 100 cells or more.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Tế bào lớn lên', 'A cell grows'), items: [
            { svg: picGrow, alt: q('Ba tế bào to dần: tế bào con nhỏ, tế bào đang lớn, tế bào trưởng thành. Cả nhân màu tím và tế bào chất đều to ra.', 'Three cells getting bigger: a small daughter cell, a growing cell, a mature cell. Both the purple nucleus and the cytoplasm get bigger.'),
              text: q('Tế bào con mới hình thành còn nhỏ. Nhờ **trao đổi chất**, tế bào chất và nhân to dần, thành **tế bào trưởng thành**.', 'A newly formed daughter cell is small. Thanks to **metabolism**, both its cytoplasm and its nucleus grow, and it becomes a **mature cell**.') },
            { svg: picLimit, alt: q('Tế bào mẹ đã lớn chạm vòng nét đứt là kích thước nhất định. Mũi tên chỉ sang hai tế bào con nhỏ hơn nằm sát nhau.', 'A parent cell that has grown up to a dashed ring marking a certain size. An arrow points to two smaller daughter cells side by side.'),
              text: q('Tế bào không lớn mãi. Lớn đến một kích thước nhất định, **tế bào mẹ** phân chia thành **hai tế bào con**.', 'A cell does not grow forever. Once it reaches a certain size, the **parent cell** divides into **two daughter cells**.') }
          ] },
          { type: 'chain', title: q('Tế bào phân chia', 'A cell divides'), items: [
            { svg: picSplit, alt: q('Ba bước: 1, tế bào mẹ lớn đủ có một nhân; 2, tế bào dài ra và có hai nhân; 3, tế bào chất chia đôi thành hai tế bào con, mỗi tế bào một nhân.', 'Three steps: 1, a big enough parent cell with one nucleus; 2, the cell stretches and has two nuclei; 3, the cytoplasm splits into two daughter cells, each with one nucleus.'),
              text: q('Khi phân chia, **nhân chia trước** thành hai nhân. Sau đó **tế bào chất chia** đôi, mỗi tế bào con có một nhân.', 'When a cell divides, **the nucleus divides first** into two nuclei. Then **the cytoplasm divides**, so each daughter cell has one nucleus.') },
            { svg: picDouble, alt: q('Bốn nhóm tế bào nối bằng mũi tên lần 1, lần 2, lần 3: 1 tế bào, 2 tế bào, 4 tế bào, 8 tế bào.', 'Four groups of cells joined by arrows for division 1, 2 and 3: 1 cell, 2 cells, 4 cells, 8 cells.'),
              text: q('Mỗi lần phân chia, **mọi** tế bào đều chia đôi. Số tế bào gấp đôi: 1 → 2 → 4 → 8.', 'At each division **every** cell splits in two. The number of cells doubles: 1 → 2 → 4 → 8.') },
            { svg: picPowers, alt: q('Bảng: số lần phân chia 0, 1, 2, 3, 4, 5 ứng với số tế bào 1, 2, 4, 8, 16, 32. Dưới bảng: sau n lần có 2ⁿ tế bào; 2³ = 2 · 2 · 2 = 8.', 'Table: 0, 1, 2, 3, 4, 5 divisions give 1, 2, 4, 8, 16, 32 cells. Below: after n divisions there are 2ⁿ cells; 2³ = 2 · 2 · 2 = 8.'),
              text: q('Từ 1 tế bào, sau n lần phân chia có **2ⁿ** tế bào. Sau 3 lần là 2³ = 8.', 'Starting from 1 cell, after n divisions there are **2ⁿ** cells. After 3 divisions: 2³ = 8.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Sau 3 lần phân chia có 6 tế bào.”** Sai. Mỗi lần, **mọi** tế bào đều chia đôi, chứ không phải chỉ thêm 2 tế bào. Vì thế số tế bào gấp đôi: 2, 4, 8.',
            '**“After 3 divisions there are 6 cells.”** Wrong. Each time, **every** cell splits in two; it is not just 2 more cells. So the number doubles: 2, 4, 8.') },
          { type: 'check', question: { id: 'c-four', type: 'mcq', kind: 'predict',
            prompt: q('Một tế bào phân chia 4 lần liên tiếp. Lúc đó có bao nhiêu tế bào?', 'One cell divides 4 times in a row. How many cells are there then?'),
            options: [
              { text: q('16 tế bào', '16 cells'), correct: true,
                feedback: q('Chính xác: 1 → 2 → 4 → 8 → 16, tức là 2⁴ = 16.', 'Right: 1 → 2 → 4 → 8 → 16, that is 2⁴ = 16.') },
              { text: q('8 tế bào', '8 cells'),
                feedback: q('8 là 2 · 4, hoặc là sau 3 lần. Đếm lại đủ 4 lần gấp đôi: 1 → 2 → 4 → 8 → 16.', '8 is 2 · 4, or the count after 3 divisions. Count 4 doublings: 1 → 2 → 4 → 8 → 16.') },
              { text: q('5 tế bào', '5 cells'),
                feedback: q('Con đã cộng thêm 1 mỗi lần. Nhưng mỗi tế bào chia thành hai, nên số tế bào gấp đôi.', 'You added 1 each time. But every cell splits in two, so the number doubles.') },
              { text: q('32 tế bào', '32 cells'),
                feedback: q('32 là sau 5 lần (2⁵). Với 4 lần chỉ có 4 lần gấp đôi.', '32 is after 5 divisions (2⁵). Four divisions mean only four doublings.') }
            ],
            explain: q('Sau n lần phân chia, từ 1 tế bào có 2ⁿ tế bào: lấy 2 nhân với chính nó n lần.', 'After n divisions, 1 cell becomes 2ⁿ cells: multiply 2 by itself n times.') } },

          { type: 'chain', title: q('Ý nghĩa', 'Why it matters'), items: [
            { svg: picBody, alt: q('Bên trái: một mảnh cơ thể lúc nhỏ có 4 tế bào. Mũi tên. Bên phải: lúc lớn có 16 tế bào, mỗi tế bào to hơn một chút.', 'Left: a piece of a young body with 4 cells. Arrow. Right: when grown it has 16 cells, each a little bigger.'),
              text: q('Cơ thể **đa bào** lớn lên chủ yếu nhờ tế bào tăng cả **số lượng** và **kích thước**.', 'A **multicellular** body grows mainly because its cells increase in both **number** and **size**.') },
            { svg: picSingle, alt: q('Một sinh vật chỉ có một tế bào hình bầu dục, có lông nhỏ quanh viền: lúc mới sinh ra nhỏ, sau đó to ra.', 'A living thing made of one oval cell with tiny hairs around it: small when just formed, then bigger.'),
              text: q('Sinh vật **đơn bào** chỉ có một tế bào, nên nó lớn lên là do tế bào đó to ra.', 'A **single-celled** organism has only one cell, so it grows by that cell getting bigger.') },
            { svg: picScratch, alt: q('Hai mảng da gồm các tế bào. Bên trái: bị xước, mất vài tế bào ở trên. Bên phải: vài ngày sau, tế bào mới màu xanh đã lấp đầy chỗ xước.', 'Two patches of skin made of cells. Left: scratched, a few cells missing at the top. Right: a few days later, new green cells have filled the gap.'),
              text: q('Tế bào sinh sản tạo tế bào mới, thay cho tế bào bị tổn thương. Nhờ vậy vết xước nhỏ lành lại.', 'Cells divide to make new cells that replace damaged ones. That is how a small scratch heals.') },
            { svg: picReplace, alt: q('Mặt cắt da của người lớn: hàng trên là tế bào già, chết màu xám đang bong ra; hàng dưới cùng có tế bào đang phân chia; mũi tên xanh chỉ tế bào mới được đẩy lên.', 'A slice of an adult\'s skin: the top row is grey old, dead cells flaking off; the bottom row has cells dividing; a green arrow shows new cells being pushed up.'),
              text: q('Khi cơ thể đã ngừng lớn, tế bào vẫn tiếp tục sinh sản để thay tế bào già, tế bào chết.', 'Even after the body stops growing, cells keep dividing to replace old and dead cells.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cơ thể lớn lên chỉ vì tế bào to ra.”** Chưa đúng. Tế bào chỉ lớn đến một kích thước nhất định. Cơ thể đa bào lớn lên chủ yếu nhờ **số tế bào tăng** rất nhiều.',
            '**“A body grows only because its cells get bigger.”** Not quite. A cell grows only up to a certain size. A multicellular body grows mainly because **the number of cells** goes up hugely.') },
          { type: 'callout', kind: 'myth', text: q('**“Chia mãi thì tế bào con nhỏ dần đến tí xíu.”** Không phải vậy. Sau mỗi lần phân chia, tế bào con lại lớn lên đến kích thước nhất định rồi mới chia tiếp.',
            '**“If cells keep dividing, they get tinier and tinier.”** Not so. After each division, the daughter cells grow back to a certain size before they divide again.') },
          { type: 'check', question: { id: 'c-adult', type: 'mcq', kind: 'explain',
            prompt: q('Bố con đã 40 tuổi, không cao thêm nữa. Tế bào da của bố còn sinh sản không?', 'Your dad is 40 and no longer grows taller. Do his skin cells still divide?'),
            options: [
              { text: q('Còn, để thay tế bào già và bị tổn thương', 'Yes, to replace old and damaged cells'), correct: true,
                feedback: q('Đúng thế. Ngừng cao nhưng da vẫn bong tế bào chết, vẫn có vết xước cần lành, nên tế bào vẫn sinh sản.', 'Exactly. He has stopped growing taller, but his skin still sheds dead cells and heals scratches, so its cells still divide.') },
              { text: q('Không, người lớn thì tế bào ngừng phân chia', 'No, an adult\'s cells stop dividing'),
                feedback: q('Nếu tế bào ngừng chia hẳn thì vết xước của người lớn sẽ không bao giờ lành. Thực tế vẫn lành.', 'If the cells stopped dividing for good, an adult\'s scratches would never heal. In real life they do heal.') },
              { text: q('Còn, để bố cao thêm thật chậm mỗi năm', 'Yes, to make him grow taller very slowly'),
                feedback: q('Bố đã ngừng cao. Tế bào sinh sản lúc này là để thay thế tế bào, không phải để cao thêm.', 'He has stopped growing taller. His cells divide now to replace cells, not to make him taller.') }
            ],
            explain: q('Sinh sản tế bào giúp cơ thể lớn lên, và cả khi đã ngừng lớn vẫn thay tế bào già, chết, bị tổn thương.', 'Cell division helps the body grow, and even after growth stops it replaces old, dead and damaged cells.') } },
          { type: 'callout', kind: 'tip', text: q('Không phải tế bào nào cũng sinh sản. Ở người, **tế bào thần kinh** đã trưởng thành thì không phân chia nữa. Ở thực vật, chỉ tế bào ở **mô phân sinh** (đầu rễ, chồi) mới sinh sản.',
            'Not every cell can divide. In people, mature **nerve cells** no longer divide. In plants, only the cells of the **meristems** (root tips, buds) can divide.') },
          { type: 'callout', kind: 'model', text: q('Máy ở bước 2 là **mô hình** đơn giản: mọi tế bào chia cùng lúc và không tế bào nào chết. Trong cơ thể thật, tế bào chia không cùng lúc, và có tế bào chết đi.',
            'The machine in step 2 is a simple **model**: every cell divides at the same moment and none die. In a real body, cells divide at different times, and some die.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ. Ô trên: tế bào con lớn lên, nhân chia trước thành hai nhân, tế bào chất chia sau thành hai tế bào con. Ô trái: số tế bào gấp đôi 1, 2, 4, 8, sau n lần có 2ⁿ. Ô phải: ý nghĩa, cơ thể lớn lên và thay tế bào hỏng.',
            'Map. Top box: a daughter cell grows, the nucleus divides first into two, then the cytoplasm divides into two daughter cells. Left box: the number of cells doubles 1, 2, 4, 8, giving 2ⁿ after n divisions. Right box: why it matters, the body grows and damaged cells are replaced.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picGrow, alt: q('Tế bào con nhỏ to dần thành tế bào trưởng thành.', 'A small daughter cell grows into a mature cell.'),
            text: q('Tế bào con lớn dần nhờ trao đổi chất, thành tế bào trưởng thành.', 'A daughter cell grows through metabolism into a mature cell.') },
          { svg: picSplit, alt: q('Tế bào mẹ lớn đủ; nhân chia trước; tế bào chất chia sau thành hai tế bào con.', 'A big enough parent cell; the nucleus divides first; then the cytoplasm divides into two daughter cells.'),
            text: q('Lớn đủ thì phân chia: nhân chia trước, tế bào chất chia sau.', 'Big enough, it divides: nucleus first, then cytoplasm.') },
          { svg: picPowers, alt: q('Bảng số lần phân chia và số tế bào: 1, 2, 4, 8, 16, 32.', 'Table of divisions and cells: 1, 2, 4, 8, 16, 32.'),
            text: q('Mỗi lần phân chia, số tế bào gấp đôi; sau n lần có 2ⁿ.', 'Each division doubles the cells; after n divisions there are 2ⁿ.') },
          { svg: picBody, alt: q('Lúc nhỏ 4 tế bào, lúc lớn 16 tế bào to hơn.', 'Young: 4 cells. Grown: 16 slightly bigger cells.'),
            text: q('Cơ thể đa bào lớn lên nhờ tế bào tăng số lượng, kích thước.', 'A multicellular body grows as its cells increase in number and size.') },
          { svg: picScratch, alt: q('Vết xước trên da được tế bào mới lấp đầy.', 'A scratch in the skin filled by new cells.'),
            text: q('Tế bào sinh sản để thay tế bào già, chết, bị tổn thương.', 'Cells divide to replace old, dead and damaged cells.') }
        ],
        links: [
          { lesson: 'b6-cells', note: q('Ở bài trước con đã biết tế bào có ba thành phần chính: màng tế bào, tế bào chất và nhân. Bài này cho thấy khi tế bào phân chia, nhân chia trước rồi tế bào chất mới chia.',
            'In the last lesson you learned the three main parts of a cell: the cell membrane, the cytoplasm and the nucleus. This lesson shows that when a cell divides, the nucleus divides first and then the cytoplasm.') },
          { lesson: 'b7-growth', note: q('Lên lớp 7, con sẽ học cây dài ra và to ra ở đâu: đó là những chỗ có mô phân sinh, nơi tế bào còn phân chia.',
            'In grade 7 you will learn where a plant gets longer and wider: at its meristems, the places where cells still divide.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: q('Xếp những việc xảy ra với một tế bào con theo đúng thứ tự.', 'Put what happens to a daughter cell in the right order.'),
            items: [
              { text: q('Tế bào con mới hình thành, còn nhỏ', 'A daughter cell is newly formed and small') },
              { text: q('Tế bào lớn dần nhờ trao đổi chất', 'The cell grows through metabolism') },
              { text: q('Tế bào đạt kích thước nhất định', 'The cell reaches a certain size') },
              { text: q('Nhân phân chia thành hai nhân', 'The nucleus divides into two') },
              { text: q('Tế bào chất phân chia, tạo hai tế bào con', 'The cytoplasm divides, making two daughter cells') }
            ],
            wrongFeedback: q('Tế bào phải lớn lên trước, đủ lớn mới phân chia. Khi phân chia, nhân chia trước rồi tế bào chất mới chia.', 'A cell must grow first and divide only when it is big enough. When it divides, the nucleus goes first, then the cytoplasm.'),
            explain: q('Lớn lên, rồi phân chia (nhân trước, tế bào chất sau), rồi hai tế bào con lại lớn lên. Vòng này lặp lại mãi.', 'Grow, then divide (nucleus first, cytoplasm second), then the two daughter cells grow again. The cycle repeats.') },

          { id: 'p-six', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: “Mỗi lần phân chia có 2 tế bào, nên 3 lần là 2 · 3 = 6 tế bào.” Minh sai ở đâu?', 'Minh says: “Each division makes 2 cells, so 3 divisions make 2 · 3 = 6 cells.” What is Minh\'s mistake?'),
            options: [
              { text: q('Mọi tế bào đều chia đôi, nên là 2 · 2 · 2', 'Every cell splits, so it is 2 · 2 · 2'), correct: true,
                feedback: q('Lần 2 có 2 tế bào cùng chia, lần 3 có 4 tế bào cùng chia. Số tế bào là 2 · 2 · 2 = 8.', 'At division 2, two cells divide; at division 3, four cells divide. So there are 2 · 2 · 2 = 8 cells.') },
              { text: q('Minh đúng, 3 lần phân chia sẽ ra 6 tế bào', 'Minh is right: 3 divisions give 6 cells'),
                feedback: q('Thử ở máy bước 2: sau 3 lần bảng ghi 8, không phải 6.', 'Try the machine in step 2: after 3 divisions the table shows 8, not 6.') },
              { text: q('Phải cộng cả tế bào mẹ: 6 + 1 = 7', 'Add the parent cell too: 6 + 1 = 7'),
                feedback: q('Tế bào mẹ đã chia thành hai tế bào con, không còn đứng riêng để cộng thêm.', 'The parent cell has become the two daughter cells; it is not still there to add on.') },
              { text: q('Phải nhân 3 với 3, ra 9 tế bào', 'Multiply 3 by 3 to get 9 cells'),
                feedback: q('3 là số lần chia, không phải số tế bào mỗi lần tạo ra. Mỗi tế bào chỉ chia thành hai.', '3 is the number of divisions, not how many cells each one makes. Each cell splits into just two.') }
            ],
            explain: q('Số tế bào gấp đôi sau mỗi lần, nên sau n lần là 2ⁿ, không phải 2 · n.', 'The number of cells doubles each time, so after n divisions it is 2ⁿ, not 2 · n.') },

          { id: 'p-five', type: 'numeric', kind: 'compute',
            prompt: q('Một tế bào phân chia liên tiếp 5 lần. Cuối cùng có bao nhiêu tế bào?', 'One cell divides 5 times in a row. How many cells are there at the end?'),
            answer: 32, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 10, feedback: q('10 là 2 · 5. Số tế bào gấp đôi mỗi lần, nên phải là 2 · 2 · 2 · 2 · 2.', '10 is 2 · 5. The number doubles each time, so it is 2 · 2 · 2 · 2 · 2.') },
              { value: 16, feedback: q('16 là sau 4 lần. Con còn thiếu một lần gấp đôi.', '16 is after 4 divisions. You are one doubling short.') },
              { value: 25, feedback: q('25 là 5². Ở đây cơ số là 2 (mỗi tế bào chia đôi), số mũ là 5.', '25 is 5². Here the base is 2 (each cell splits in two) and the power is 5.') },
              { value: 64, feedback: q('64 là sau 6 lần. Đếm lại: 2, 4, 8, 16, 32 là đủ 5 lần.', '64 is after 6 divisions. Count again: 2, 4, 8, 16, 32 is 5 divisions.') }
            ],
            hint: q('Viết dãy gấp đôi: 1 → 2 → 4 → …, đếm đủ 5 mũi tên.', 'Write the doubling chain 1 → 2 → 4 → … and count 5 arrows.'),
            wrongFeedback: q('Bắt đầu từ 1 và gấp đôi đúng 5 lần.', 'Start from 1 and double exactly 5 times.'),
            explain: q('2⁵ = 2 · 2 · 2 · 2 · 2 = 32 tế bào.', '2⁵ = 2 · 2 · 2 · 2 · 2 = 32 cells.') },

          { id: 'p-reach', type: 'numeric', kind: 'compute',
            prompt: q('Từ 1 tế bào, cần ít nhất mấy lần phân chia để có từ 100 tế bào trở lên?', 'Starting from 1 cell, what is the fewest number of divisions to get 100 cells or more?'),
            answer: 7, tolerance: 0, unit: q('lần', 'divisions'),
            commonErrors: [
              { value: 6, feedback: q('Sau 6 lần chỉ có 2⁶ = 64 tế bào, chưa tới 100.', 'After 6 divisions there are only 2⁶ = 64 cells, fewer than 100.') },
              { value: 50, feedback: q('100 : 2 = 50 là coi mỗi lần chỉ thêm 2 tế bào. Thật ra số tế bào gấp đôi nên tăng rất nhanh.', '100 ÷ 2 = 50 treats each division as just 2 more cells. In fact the number doubles, so it grows very fast.') },
              { value: 8, feedback: q('8 lần cho 256 tế bào, đủ rồi nhưng chưa phải ít nhất: 7 lần đã có 128.', '8 divisions give 256 cells: enough, but not the fewest. 7 divisions already give 128.') }
            ],
            hint: q('Gấp đôi liên tiếp: 1, 2, 4, 8, 16, 32, 64, … Dừng ở số đầu tiên không nhỏ hơn 100.', 'Keep doubling: 1, 2, 4, 8, 16, 32, 64, … Stop at the first number that is not below 100.'),
            wrongFeedback: q('Đếm số lần gấp đôi cho tới khi số tế bào lần đầu tiên từ 100 trở lên.', 'Count the doublings until the number of cells first reaches 100 or more.'),
            explain: q('2⁶ = 64 còn ít hơn 100, 2⁷ = 128 đã đủ. Vậy cần ít nhất 7 lần.', '2⁶ = 64 is still under 100 and 2⁷ = 128 is enough. So at least 7 divisions are needed.') },

          { id: 'p-no-divide', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu tế bào của con chỉ lớn lên mà không bao giờ phân chia thì sao?', 'What if your cells only grew and never divided?'),
            options: [
              { text: q('Cơ thể khó lớn, vết xước khó lành', 'You would hardly grow; scratches would not heal'), correct: true,
                feedback: q('Tế bào chỉ lớn đến một kích thước nhất định. Không chia thì số tế bào không tăng và không có tế bào mới để thay chỗ hỏng.', 'A cell only grows to a certain size. Without dividing, the number of cells cannot rise and there are no new cells to fix damage.') },
              { text: q('Cơ thể vẫn lớn bình thường, vì tế bào to mãi', 'You would grow normally, as cells grow forever'),
                feedback: q('Tế bào không to mãi được. Ở máy bước 2, bấm Lớn lên lần thứ hai thì tế bào không to thêm.', 'Cells cannot grow forever. In the step 2 machine, pressing Grow a second time does nothing.') },
              { text: q('Cơ thể lớn nhanh hơn, vì đỡ mất công chia', 'You would grow faster, with no time spent dividing'),
                feedback: q('Phân chia không làm chậm sự lớn lên. Chính phân chia làm số tế bào tăng, cơ thể mới lớn.', 'Dividing does not slow growth down. Dividing is what raises the number of cells, so the body can grow.') }
            ],
            explain: q('Lớn lên và phân chia đi cùng nhau: tế bào lớn đủ rồi chia, hai tế bào con lại lớn lên.', 'Growing and dividing go together: a cell grows big enough, divides, and the two daughters grow again.') },

          { id: 'p-grow-or-divide', type: 'classify', kind: 'explain',
            prompt: q('Mỗi việc sau thuộc sự lớn lên hay sự phân chia của tế bào?', 'Is each event part of cell growth or of cell division?'),
            buckets: [
              { id: 'grow', label: q('Tế bào lớn lên', 'The cell grows') },
              { id: 'divide', label: q('Tế bào phân chia', 'The cell divides') }
            ],
            items: [
              { text: q('Tế bào chất và nhân to dần ra', 'The cytoplasm and nucleus get bigger'), bucket: 'grow',
                feedback: q('Các thành phần to ra, tế bào vẫn là một. Đó là lớn lên.', 'The parts get bigger but it is still one cell. That is growth.') },
              { text: q('Khối lượng tế bào tăng nhờ trao đổi chất', 'The cell gets heavier through metabolism'), bucket: 'grow',
                feedback: q('Trao đổi chất giúp tế bào tăng kích thước và khối lượng.', 'Metabolism lets the cell increase in size and mass.') },
              { text: q('Tế bào con nhỏ thành tế bào trưởng thành', 'A small daughter cell becomes a mature cell'), bucket: 'grow',
                feedback: q('Tế bào con lớn dần thành tế bào trưởng thành, số tế bào chưa đổi.', 'The daughter cell grows into a mature cell; the number of cells stays the same.') },
              { text: q('Một tế bào mẹ tạo thành hai tế bào con', 'One parent cell becomes two daughter cells'), bucket: 'divide',
                feedback: q('Từ một thành hai, đó là phân chia (sinh sản) của tế bào.', 'One becomes two: that is cell division (cell reproduction).') },
              { text: q('Nhân tách thành hai nhân', 'The nucleus splits into two nuclei'), bucket: 'divide',
                feedback: q('Đây là bước đầu của phân chia: nhân chia trước.', 'This is the first step of division: the nucleus goes first.') },
              { text: q('Số tế bào tăng gấp đôi', 'The number of cells doubles'), bucket: 'divide',
                feedback: q('Chỉ phân chia mới làm số tế bào tăng.', 'Only division increases the number of cells.') }
            ],
            explain: q('Lớn lên làm tế bào to ra; phân chia làm số tế bào tăng.', 'Growth makes a cell bigger; division makes more cells.') },

          { id: 'p-connect-parts', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>' +
                KL.svg.t(200, 45, 'Tế bào mẹ: 3 phần chính', 'Parent cell: 3 main parts', { size: 22, weight: 700, fill: '#7c3aed' }) +
                KL.svg.arrow(200, 86, 200, 108, '#dc2626', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>' +
                KL.svg.t(200, 143, 'Bước 1: nhân chia đôi', 'Step 1: the nucleus divides', { size: 22, weight: 700, fill: '#dc2626' }) +
                KL.svg.arrow(200, 184, 200, 206, '#15803d', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                KL.svg.t(200, 241, 'Bước 2: thành 2 tế bào con', 'Step 2: two new cells', { size: 22, weight: 700, fill: '#15803d' }) +
                KL.svg.t(200, 316, 'Mỗi tế bào con đều có nhân', 'Each new cell gets a nucleus', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Tế bào: từ tế bào mẹ gồm 3 phần chính, nhân chia đôi trước rồi tế bào chất tách thành 2 tế bào con.', 'Bridge diagram to Cells: from a parent cell with 3 main parts, the nucleus divides first, then cytoplasm splits into 2 daughter cells.')
            },
            prompt: q('Ở bài trước con đã học ba thành phần chính của tế bào: màng tế bào, tế bào chất, nhân. Khi tế bào phân chia, thành phần nào chia trước?', 'Last lesson you met the three main parts of a cell: the cell membrane, the cytoplasm and the nucleus. When a cell divides, which part divides first?'),
            options: [
              { text: q('Nhân', 'The nucleus'), correct: true,
                feedback: q('Nhân chia trước thành hai nhân, nên sau đó mỗi tế bào con đều có nhân của riêng mình.', 'The nucleus divides first into two, so afterwards each daughter cell has its own nucleus.') },
              { text: q('Tế bào chất', 'The cytoplasm'),
                feedback: q('Tế bào chất chia sau. Nếu nó chia trước thì một tế bào con sẽ không có nhân.', 'The cytoplasm divides second. If it went first, one daughter cell would have no nucleus.') },
              { text: q('Màng tế bào', 'The cell membrane'),
                feedback: q('Màng thắt lại khi tế bào chất chia, tức là ở bước sau, không phải đầu tiên.', 'The membrane pinches in when the cytoplasm divides, which is the later step, not the first.') },
              { text: q('Cả ba cùng lúc', 'All three at once'),
                feedback: q('Không cùng lúc. Ở máy bước 2, con thấy tế bào có hai nhân trước khi tách đôi.', 'Not at once. In the step 2 machine, the cell shows two nuclei before it splits.') }
            ],
            explain: q('Nhân điều khiển hoạt động của tế bào, nên nhân chia trước để tế bào con nào cũng có một nhân.', 'The nucleus controls the cell, so it divides first and every daughter cell gets one.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Tế bào lớn lên và sinh sản ngay trong cơ thể con mỗi ngày: khi con cao thêm, khi vết xước lành, cả khi người lớn đã thôi cao.',
          'Cells grow and divide inside your body every day: as you get taller, as a scratch heals, and even in adults who no longer grow.'),
        figure: { svg: picScratch, alt: q('Vết xước trên da: mất vài tế bào; vài ngày sau tế bào mới lấp đầy.', 'A scratch in the skin: a few cells lost; a few days later new cells fill the gap.') },
        questions: [
          { id: 'a-scratch', type: 'mcq', kind: 'real-world',
            prompt: q('Con bị xước nhẹ ở đầu gối. Một tuần sau, da đã liền lại. Phần da mới ở đâu ra?', 'You get a light scratch on your knee. A week later the skin has closed up. Where did the new skin come from?'),
            options: [
              { text: q('Tế bào quanh vết xước sinh sản, lấp chỗ hỏng', 'Cells round the scratch divided and filled it'), correct: true,
                feedback: q('Tế bào ở mép vết xước lớn lên và phân chia, tạo tế bào mới thay cho tế bào bị tổn thương.', 'Cells at the edge of the scratch grew and divided, making new cells to replace the damaged ones.') },
              { text: q('Các tế bào cũ quanh đó phình to ra để lấp kín', 'The old cells nearby swelled up to fill it'),
                feedback: q('Tế bào chỉ lớn đến một kích thước nhất định, không phình mãi để lấp vết xước.', 'A cell only grows to a certain size; it cannot keep swelling to fill a scratch.') },
              { text: q('Da cũ tự dính liền lại, không cần tế bào mới', 'The old skin sticks back without new cells'),
                feedback: q('Tế bào ở chỗ xước đã mất hoặc hỏng. Phải có tế bào mới do sinh sản tạo ra.', 'The cells in the scratch were lost or damaged. New cells, made by division, are needed.') }
            ],
            explain: q('Sinh sản tế bào thay thế tế bào bị tổn thương, nhờ đó vết thương nhỏ tự lành.', 'Cell division replaces damaged cells, which is how small wounds heal by themselves.') },

          { id: 'a-breakfast', type: 'mcq', kind: 'real-world',
            prompt: q('Lan muốn cao nhanh nên bỏ bữa sáng nhưng tập thể dục thật nhiều. Cách này có tốt không?', 'Lan wants to grow taller fast, so she skips breakfast but exercises a lot. Is that a good plan?'),
            options: [
              { text: q('Chưa tốt: tế bào cần chất để lớn và chia', 'No: cells need food to grow and divide'), correct: true,
                feedback: q('Tế bào lớn lên nhờ trao đổi chất, cần chất từ thức ăn. Ăn đủ chất và tập vừa sức mới giúp cơ thể cao lớn.', 'Cells grow through metabolism, which needs food. Eating well and exercising sensibly together help you grow.') },
              { text: q('Tốt: chỉ cần tập nhiều là tế bào chia nhanh', 'Yes: lots of exercise makes cells divide fast'),
                feedback: q('Tập luyện có ích, nhưng thiếu thức ăn thì tế bào không có chất để lớn lên và phân chia.', 'Exercise helps, but without food the cells have nothing to grow and divide with.') },
              { text: q('Tốt: nhịn ăn thì tế bào nhỏ lại, dễ chia hơn', 'Yes: going hungry shrinks cells so they divide more'),
                feedback: q('Tế bào chỉ phân chia khi đã lớn đủ. Nhịn ăn làm tế bào khó lớn, không giúp chia nhanh hơn.', 'Cells divide only once they are big enough. Going hungry makes it harder for them to grow, not easier to divide.') }
            ],
            explain: q('Muốn cao lớn tối đa cần ăn uống đủ chất và tập luyện hợp lí, vì tế bào cần chất để lớn lên và sinh sản.', 'To grow as tall as you can, eat well and exercise sensibly, because cells need nutrients to grow and divide.') },

          { id: 'a-soup', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử một vi khuẩn trong bát canh để ngoài trời cứ 20 phút lại phân chia một lần. Sau 1 giờ có bao nhiêu vi khuẩn?', 'Suppose a bacterium in a bowl of soup left out on the table divides once every 20 minutes. How many bacteria are there after 1 hour?'),
            options: [
              { text: q('8 vi khuẩn', '8 bacteria'), correct: true,
                feedback: q('1 giờ có 3 lần 20 phút, tức 3 lần phân chia: 2³ = 8.', '1 hour holds 3 lots of 20 minutes, so 3 divisions: 2³ = 8.') },
              { text: q('3 vi khuẩn', '3 bacteria'),
                feedback: q('3 là số lần phân chia, chưa phải số vi khuẩn. Mỗi lần số vi khuẩn gấp đôi.', '3 is the number of divisions, not the number of bacteria. Each division doubles them.') },
              { text: q('6 vi khuẩn', '6 bacteria'),
                feedback: q('6 là 2 · 3. Số vi khuẩn gấp đôi mỗi lần: 2, 4, 8.', '6 is 2 · 3. The number doubles each time: 2, 4, 8.') },
              { text: q('60 vi khuẩn', '60 bacteria'),
                feedback: q('60 là số phút, không phải số vi khuẩn. Hãy đếm xem có mấy lần 20 phút.', '60 is the number of minutes, not bacteria. Count how many lots of 20 minutes there are.') }
            ],
            explain: q('Vi khuẩn là sinh vật đơn bào, phân chia là sinh thêm vi khuẩn. Để càng lâu, số vi khuẩn gấp đôi càng nhiều lần, nên thức ăn thừa cần cất tủ lạnh.', 'A bacterium is a single cell, so dividing makes more bacteria. The longer food sits out, the more doublings happen, so leftovers belong in the fridge.') }
        ],
        mission: q('**Gấp giấy như tế bào chia đôi:** lấy một tờ giấy, gấp đôi 1 lần, 2 lần, 3 lần. Sau mỗi lần, nhìn mép giấy đếm số lớp và ghi vào bảng. Số lớp có giống số tế bào sau 1, 2, 3 lần phân chia không?',
          '**Fold paper like dividing cells:** take a sheet of paper and fold it in half once, twice, three times. After each fold, count the layers at the edge and write them in a table. Do they match the number of cells after 1, 2 and 3 divisions?')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'grow', front: q('Tế bào con lớn lên thành tế bào trưởng thành nhờ đâu?', 'What lets a daughter cell grow into a mature cell?'),
            back: q('Nhờ trao đổi chất, tế bào chất và nhân to dần, kích thước và khối lượng tế bào tăng.', 'Metabolism: the cytoplasm and nucleus grow, so the cell gets bigger and heavier.'),
            figure: { svg: picGrow, alt: q('Tế bào con nhỏ to dần thành tế bào trưởng thành.', 'A small daughter cell growing into a mature cell.') } },
          { id: 'when', front: q('Khi nào thì tế bào phân chia?', 'When does a cell divide?'),
            back: q('Khi tế bào lớn đến một kích thước nhất định. Một tế bào mẹ tạo thành hai tế bào con.', 'When it has grown to a certain size. One parent cell makes two daughter cells.') },
          { id: 'order', front: q('Khi tế bào phân chia, phần nào chia trước, phần nào chia sau?', 'When a cell divides, which part goes first and which second?'),
            back: q('Nhân chia trước thành hai nhân, rồi tế bào chất chia sau. Mỗi tế bào con có một nhân.', 'The nucleus divides first into two, then the cytoplasm. Each daughter cell gets one nucleus.') },
          { id: 'power', front: q('Từ 1 tế bào, sau n lần phân chia có bao nhiêu tế bào? Cho ví dụ.', 'Starting from 1 cell, how many cells are there after n divisions? Give an example.'),
            back: q('2ⁿ tế bào. Ví dụ sau 3 lần: 2³ = 8, sau 5 lần: 2⁵ = 32.', '2ⁿ cells. For example, after 3 divisions 2³ = 8; after 5 divisions 2⁵ = 32.') },
          { id: 'six-myth', front: q('Vì sao sau 3 lần phân chia không phải là 6 tế bào?', 'Why are there not 6 cells after 3 divisions?'),
            back: q('Vì mỗi lần, mọi tế bào đều chia đôi, nên số tế bào gấp đôi: 2, 4, 8.', 'Because each time every cell splits in two, so the number doubles: 2, 4, 8.') },
          { id: 'body', front: q('Cơ thể đa bào lớn lên chủ yếu nhờ đâu?', 'What mainly makes a multicellular body grow?'),
            back: q('Nhờ tế bào tăng cả số lượng và kích thước, chứ không chỉ tế bào to ra.', 'Its cells increase in both number and size, not just in size.') },
          { id: 'meaning', front: q('Người lớn đã thôi cao, tế bào còn sinh sản để làm gì?', 'An adult no longer grows taller. Why do their cells still divide?'),
            back: q('Để thay tế bào già, tế bào chết và tế bào bị tổn thương, ví dụ khi vết xước lành.', 'To replace old, dead and damaged cells, for example when a scratch heals.') },
          { id: 'to-cells', front: q('Ba thành phần chính của tế bào (bài trước) là gì? Khi phân chia, phần nào chia trước?', 'What are the three main parts of a cell (last lesson)? When a cell divides, which goes first?'),
            back: q('Màng tế bào, tế bào chất, nhân. Khi phân chia, nhân chia trước.', 'The cell membrane, the cytoplasm and the nucleus. When a cell divides, the nucleus goes first.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b6-cell-division", [
 {
  "q": "c-adult",
  "img": "adult-father-park",
  "h": 225,
  "alt": {
   "vi": "Một người bố Việt Nam khoảng 40 tuổi mặc áo phông mỉm cười đứng trên lối đi rợp bóng cây trong công viên.",
   "en": "A smiling forty-year-old Vietnamese father in a casual shirt standing on a sunny tree-lined park path."
  }
 },
 {
  "q": "a-breakfast",
  "img": "morning-jogging-student",
  "h": 225,
  "alt": {
   "vi": "Một nữ sinh THCS Việt Nam mặc đồ thể thao đang chạy bộ dọc lối đi trong công viên vào buổi sáng nắng nhẹ.",
   "en": "A Vietnamese middle school girl in sportswear jogging along a sunny park path in the early morning."
  }
 },
 {
  "q": "a-soup",
  "img": "soup-bowl-outdoors",
  "h": 225,
  "alt": {
   "vi": "Một bát sứ trắng đựng canh rau để mở nắp trên chiếc bàn gỗ ngoài trời dưới ánh nắng ấm.",
   "en": "A white ceramic bowl of Vietnamese vegetable soup sitting uncovered on an outdoor wooden table in warm sunlight."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
