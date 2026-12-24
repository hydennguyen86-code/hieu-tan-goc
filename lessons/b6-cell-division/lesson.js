/* [Opus] b6-cell-division - How cells grow and divide (Science 6, Lesson 20, KNTT).
 * All words, questions and pictures are original (no textbook text or figures). Terms follow the textbook:
 * tế bào con, tế bào mẹ, tế bào trưởng thành, trao đổi chất, sự sinh sản (phân chia) của tế bào, sinh vật đa bào / đơn bào.
 * Pictures: every normal cell is <g class="cell"> with exactly one <circle class="nuc">; a cell caught mid-division
 * (nucleus already divided, cytoplasm not yet) is <g class="cell2"> with two nuclei. Tests can count these.
 * Cell counts drawn: doubling picture 1, 2, 4; tissue picture 2 and 8 (no number printed). Numbers in pictures are computed
 * with the widget model (cellsAfter), so the pictures and the widget always agree.
 * Checked 2026-12-24: red blood cells live about 120 days, are made by stem cells in the bone marrow, have no nucleus and
 * cannot divide: https://med.libretexts.org/Bookshelves/Anatomy_and_Physiology/Anatomy_and_Physiology_(Boundless)/16%3A_Cardiovascular_System_-_Blood/16.2%3A_Red_Blood_Cells/16.2C%3A_RBC_Life_Cycle
 */
(function (root) {
  'use strict';
  var KL = root.KL, arrow = KL.svg.arrow;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var size = opts.size || 23, enSize = Math.max(18, Math.round(size * 0.8)), gap = Math.ceil(size * 1.15);
    var a = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '"' + (opts.fill ? ' fill="' + opts.fill + '"' : '') + (opts.weight ? ' font-weight="' + opts.weight + '"' : '');
    var two = !!en && en !== vi;
    var out = '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>';
    if (two) out += '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + enSize + '">' + esc(en) + '</text>';
    return out + '</g>';
  }
  var M = KL.widgets['b6-cell-division/divider'].model;
  var INK = '#1e293b', MUTED = '#64748b', IND = '#4f46e5', PUR = '#6d28d9', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BLUE = '#2563eb';
  var FILL = '#e0e7ff', NUC = '#7c3aed', NEWF = '#bbf7d0';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK, anchor: anchor }); }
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
    return '<circle cx="' + x + '" cy="' + y + '" r="18" fill="' + PUR + '"/>' + T(x, y + 7, String(k), String(k), { size: 23, weight: 800, fill: '#fff' });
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
    s += line(bx, G - 46, bx + babyL, G - 46, ORANGE, 2.5) + line(bx, G - 52, bx, G - 40, ORANGE, 2.5) + line(bx + babyL, G - 52, bx + babyL, G - 40, ORANGE, 2.5) +
      lab(bx + babyL / 2, G - 60, '50 cm', '50 cm', ORANGE, 23);
    // the child standing
    var kx = 182, top = G - kidH, hr = 15;
    s += '<circle cx="' + kx + '" cy="' + f1(top + hr) + '" r="' + hr + '" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>' +
      '<rect x="' + (kx - 18) + '" y="' + f1(top + 2 * hr + 2) + '" width="36" height="' + f1(kidH * 0.36) + '" rx="8" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      line(kx - 18, f1(top + 2 * hr + 10), kx - 30, f1(top + 2 * hr + 48), '#b45309', 6) + line(kx + 18, f1(top + 2 * hr + 10), kx + 30, f1(top + 2 * hr + 48), '#b45309', 6);
    var hip = top + 2 * hr + 2 + kidH * 0.36;
    s += '<path d="M' + (kx - 9) + ',' + f1(hip - 4) + ' L' + (kx - 9) + ',' + G + ' M' + (kx + 9) + ',' + f1(hip - 4) + ' L' + (kx + 9) + ',' + G + '" stroke="#334155" stroke-width="9" stroke-linecap="round"/>';
    s += line(kx - 46, f1(top), kx - 46, G, ORANGE, 2.5) + line(kx - 52, f1(top), kx - 40, f1(top), ORANGE, 2.5) + line(kx - 52, G, kx - 40, G, ORANGE, 2.5) +
      lab(kx - 54, f1(top + kidH * 0.28), 'gần × 3', 'almost × 3', ORANGE, 23, 'end');
    // magnifier: is each cell three times bigger?
    var mx = 318, my = 92, mr = 52;
    s += '<circle cx="' + mx + '" cy="' + my + '" r="' + mr + '" fill="#fff" stroke="' + MUTED + '" stroke-width="5"/>' +
      line(mx + 37, my + 37, mx + 62, my + 62, MUTED, 9) + rcell(mx - 17, my + 4, 21) + T(mx + 26, my + 16, '?', '?', { size: 40, weight: 800, fill: PUR });
    s += line(kx + 22, f1(top + 70), mx - 50, my + 18, '#cbd5e1', 2, '5 4');
    s += lab(mx, my + mr + 34, 'tế bào?', 'cells?', PUR, 23);
    return pic(s, 248);
  })();

  /* ---------- chain 1: a cell grows ---------- */
  var picGrow = (function () {
    var Y = 148;
    var s = rcell(58, Y, 22) + arrow(88, Y, 118, Y, MUTED, 4) + rcell(162, Y, 34) + arrow(202, Y, 240, Y, MUTED, 4) + rcell(304, Y, 54);
    s += lab(84, 226, 'tế bào con', 'daughter cell', INK, 23) + lab(176, 284, 'đang lớn', 'growing', INK, 23) + lab(302, 226, 'trưởng thành', 'mature', INK, 23);
    // labels on the mature cell: nucleus and cytoplasm
    s += line(244, 86, 294, Y - 10, MUTED, 2) + lab(194, 58, 'nhân', 'nucleus', NUC, 23);
    s += line(314, 68, 314, Y - 34, MUTED, 2) + lab(312, 34, 'tế bào chất', 'cytoplasm', IND, 23);
    return pic(s, 324);
  })();

  var picLimit = (function () {
    var Y = 122, R = 50, r = f1(R / Math.SQRT2);   // each daughter has half the area of the parent cell
    var s = '<circle cx="96" cy="' + Y + '" r="' + (R + 9) + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + rcell(96, Y, R);
    s += lab(200, 32, 'kích thước nhất định', 'a certain size', ORANGE, 23);
    s += arrow(166, Y, 214, Y, MUTED, 4);
    s += rcell(f1(258), Y, r) + rcell(f1(258 + 2 * r), Y, r);
    s += lab(96, 212, 'tế bào mẹ', 'parent cell', INK, 23) + lab(f1(258 + r), 212, '2 tế bào con', '2 daughter cells', INK, 23);
    return pic(s, 260);
  })();

  /* ---------- chain 2: how a cell divides ---------- */
  var picSplit = (function () {
    var Y = 104;
    var s = rcell(56, Y, 40) + arrow(102, Y, 128, Y, MUTED, 4) + cell2(188, Y, 50, 38, 11) + arrow(244, Y, 266, Y, MUTED, 4) +
      rcell(298, Y, 28) + rcell(354, Y, 28);
    s += badge(56, 38, 1) + badge(188, 38, 2) + badge(326, 38, 3);
    s += badge(30, 174, 1) + lab(57, 180, 'tế bào mẹ lớn đủ', 'parent cell is big enough', INK, 23, 'start');
    s += badge(30, 228, 2) + lab(57, 234, 'nhân chia trước', 'nucleus divides first', NUC, 23, 'start');
    s += badge(30, 282, 3) + lab(57, 288, 'tế bào chất chia sau', 'cytoplasm divides second', IND, 23, 'start');
    return pic(s, 336);
  })();

  /** the parent cell becomes the two daughters: 2 cells in all, not 3 */
  var picOneTwo = pic(rcell(66, 74, 44) + arrow(120, 74, 178, 74, MUTED, 4) + rcell(232, 74, 34) + rcell(330, 74, 34) +
    lab(88, 156, '1 tế bào mẹ', '1 parent cell', INK, 23) + lab(284, 156, '2 tế bào con', '2 daughter cells', GREEN, 23), 200);

  /** 1 → 2 → 4: groups of touching box cells, stopping at 2 divisions so 8 is not spoiled before practice/apply */
  var picDouble = (function () {
    var S = 34, Y = 112, shapes = [[1, 1], [1, 2], [2, 2]], x = 44, s = '';
    shapes.forEach(function (g, i) {
      var w = g[0] * S, h = g[1] * S;
      s += grid(x, Y - h / 2, g[0], g[1], S);
      s += T(x + w / 2, 186, String(M.cellsAfter(i)), String(M.cellsAfter(i)), { size: 26, weight: 800, fill: PUR });
      x += w;
      if (i < 2) {
        s += arrow(x + 12, Y, x + 68, Y, MUTED, 4) + lab(x + 40, 52, 'lần ' + (i + 1), ['1st', '2nd'][i], MUTED, 23);
        x += 80;
      }
    });
    s += lab(200, 224, 'số tế bào', 'number of cells', PUR, 23);
    return pic(s, 270);
  })();

  /** table: divisions n = 0..2 and the number of cells 2^n (stops at 2 so 8, 16, 32 are not spoiled) */
  var picPowers = (function () {
    var x0 = 194, cw = 64, s = '';
    s += '<rect x="12" y="14" width="376" height="136" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="' + (x0 + 2 * cw) + '" y="15" width="' + (388 - x0 - 2 * cw - 1) + '" height="134" fill="#ede9fe"/>' + line(12, 82, 388, 82, '#cbd5e1', 2) + line(188, 14, 188, 150, '#cbd5e1', 2);
    s += lab(22, 42, 'Số lần chia', 'Divisions', INK, 23, 'start') + lab(22, 110, 'Số tế bào', 'Cells', PUR, 23, 'start');
    for (var n = 0; n <= 2; n++) {
      var x = x0 + n * cw + cw / 2;
      s += T(x, 57, String(n), String(n), { size: 23, weight: 800, fill: INK }) + T(x, 125, String(M.cellsAfter(n)), String(M.cellsAfter(n)), { size: 23, weight: 800, fill: PUR });
    }
    s += lab(200, 186, 'sau n lần: 2ⁿ tế bào', 'after n divisions: 2ⁿ cells', PUR, 23);
    s += T(200, 248, '2² = 2 · 2 = 4', '2² = 2 · 2 = 4', { size: 23, weight: 800, fill: INK });
    return pic(s, 268);
  })();

  /* ---------- chain 3: why it matters ---------- */
  var picBody = (function () {
    var s = grid(40, 92, 1, 2, 26) + arrow(92, 118, 132, 118, MUTED, 4) + grid(150, 58, 2, 4, 30);
    s += lab(60, 208, 'lúc nhỏ', 'young', INK, 23) + lab(192, 208, 'lúc lớn', 'grown', INK, 23);
    s += lab(250, 94, 'nhiều hơn', 'more cells', GREEN, 23, 'start') + lab(250, 154, 'to hơn', 'bigger', GREEN, 23, 'start');
    return pic(s, 254);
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
    var s = oneCell(96, 122, 34, 22) + arrow(156, 122, 196, 122, MUTED, 4) + oneCell(290, 122, 64, 42);
    s += lab(96, 204, 'mới sinh ra', 'just formed', INK, 23) + lab(290, 204, 'to ra', 'bigger', INK, 23);
    s += lab(200, 34, 'chỉ một tế bào', 'just one cell', '#0f766e', 23);
    return pic(s, 252);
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
    var s = skin(20, 92, 'scratch') + arrow(198, 136, 222, 136, MUTED, 4) + skin(232, 92, 'healed');
    s += lab(101, 36, 'bị xước', 'scratched', RED, 23) + lab(300, 36, 'vài ngày sau', 'a few days later', GREEN, 23);
    s += lab(103, 214, 'mất tế bào', 'cells lost', INK, 23) + lab(312, 214, 'tế bào mới', 'new cells', GREEN, 23);
    return pic(s, 262);
  })();

  var picReplace = (function () {
    var x = 22, w = 26, h = 22, s = '';
    // top: old flat cells (no longer alive) flaking away
    for (var c = 0; c < 5; c++) {
      if (c === 2) continue;
      s += '<rect x="' + (x + c * w + 2) + '" y="62" width="' + (w - 4) + '" height="10" rx="4" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2"/>';
    }
    s += '<rect x="' + (x + 2 * w + 4) + '" y="30" width="' + (w - 4) + '" height="10" rx="4" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2" transform="rotate(-14 ' + (x + 2 * w + 15) + ' 35)"/>';
    // living rows
    for (var r = 0; r < 3; r++) for (var k = 0; k < 5; k++) s += bcell(x + (k + 0.5) * w, 88 + r * h, w - 3, h - 3, '#ffedd5', '#c2410c');
    // the bottom row: two cells dividing, nucleus already doubled
    s += cell2(x + 1.5 * w, 88 + 3 * h, 12, 9, 2.8, '#ffedd5', '#c2410c') + cell2(x + 3.5 * w, 88 + 3 * h, 12, 9, 2.8, '#ffedd5', '#c2410c');
    for (var j = 0; j < 5; j++) if (j !== 1 && j !== 3) s += bcell(x + (j + 0.5) * w, 88 + 3 * h, w - 3, h - 3, '#ffedd5', '#c2410c');
    s += arrow(x + 5 * w + 16, 156, x + 5 * w + 16, 74, GREEN, 4);
    s += lab(186, 36, 'chết, bong ra', 'dead cells flake', MUTED, 23, 'start');
    s += lab(186, 108, 'được đẩy lên', 'pushed up', GREEN, 23, 'start');
    s += lab(186, 168, 'tế bào mới', 'new cells form', PUR, 23, 'start');
    s += lab(200, 232, 'người lớn đã thôi cao', 'adult no longer grows', INK, 23);
    return pic(s, 278);
  })();

  /* ---------- practice figure: the cytoplasm pinches while the one nucleus is still whole -> ? ---------- */
  var picPinch = pic('<g class="pinch"><path d="M100,48 C130,18 184,44 184,96 C184,148 130,174 100,144 C70,174 16,148 16,96 C16,44 70,18 100,48 Z" fill="' + FILL + '" stroke="' + IND + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle class="nuc" cx="56" cy="96" r="24" fill="' + NUC + '"/></g>' + arrow(200, 96, 256, 96, MUTED, 4) +
    [50, 142].map(function (y) { return '<circle cx="326" cy="' + y + '" r="42" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + T(326, y + 11, '?', '?', { size: 32, weight: 800, fill: PUR }); }).join('') +
    lab(118, 212, 'nhân chưa chia', 'nucleus not divided', NUC, 23), 256);

  /* ---------- summary map ---------- */
  var mapPic = (function () {
    var s = box(8, 8, 384, 248, IND) + lab(200, 34, 'Tế bào lớn lên rồi chia', 'Cell grows, then divides', IND, 23);
    var Y = 158;
    s += rcell(40, Y, 16) + arrow(62, Y, 92, Y, MUTED, 3.5) + rcell(128, Y, 30) + arrow(164, Y, 186, Y, MUTED, 3.5) + cell2(228, Y, 38, 28, 8) +
      arrow(272, Y, 296, Y, MUTED, 3.5) + rcell(322, Y, 21) + rcell(364, Y, 21);
    s += lab(78, 212, 'lớn lên', 'grows', INK, 23) + lab(220, 92, 'nhân chia trước', 'nucleus first', NUC, 23) + lab(274, 212, 'tế bào chất sau', 'then cytoplasm', IND, 23);
    // doubling (1, 2, 4 so 8 is not spoiled before practice/apply)
    s += box(8, 268, 188, 250, PUR) + lab(102, 294, 'Gấp đôi', 'Doubling', PUR, 23);
    [1, 2, 4].forEach(function (k, i) {
      var S = 20, y = 350 + i * 32, x = 114 - k * S / 2;
      s += T(32, y + 7, String(k), String(k), { size: 23, weight: 800, fill: PUR });
      for (var j = 0; j < k; j++) s += bcell(x + (j + 0.5) * S, y, S - 2, S - 2);
    });
    s += T(102, 468, 'n lần: 2ⁿ', 'n times: 2ⁿ', { size: 23, weight: 800, fill: PUR });
    // meaning
    s += box(204, 268, 188, 250, GREEN) + lab(298, 294, 'Ý nghĩa', 'Why it matters', GREEN, 23);
    s += grid(242, 338, 1, 1, 22) + arrow(272, 349, 300, 349, MUTED, 3) + grid(310, 333, 2, 2, 22);
    s += lab(298, 400, 'cơ thể to ra', 'body grows', INK, 23);
    for (var c = 0; c < 6; c++) s += bcell(244 + c * 22, 446, 19, 19, c === 2 || c === 3 ? NEWF : '#ffedd5', c === 2 || c === 3 ? GREEN : '#c2410c');
    s += lab(298, 480, 'thay tế bào', 'replaces cells', GREEN, 23);
    return pic(s, 528);
  })();

  KL.registerLesson({
    id: 'b6-cell-division',
    version: 5,
    minutes: 35,
    summary: q('Trẻ sơ sinh dài khoảng 50 cm, học sinh lớp 6 cao gần gấp ba. Tế bào trong cơ thể có to gấp ba không, hay có chuyện gì khác?',
      'A newborn is about 50 cm long and a grade 6 student is almost three times as tall. Did the cells get three times bigger, or did something else happen?'),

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
        scenario: q('Trẻ sơ sinh thường dài khoảng 50 cm. Học sinh lớp 6 thường cao gần gấp ba. Cơ thể người gồm rất nhiều tế bào.',
          'A newborn is usually about 50 cm long. A grade 6 student is usually almost three times as tall. A human body is made of a huge number of cells.'),
        figure: { svg: picHook, alt: q('Bên trái: em bé nằm, dài 50 cm. Giữa: học sinh lớp 6 đứng, cao gần gấp ba. Bên phải: kính lúp soi một tế bào có dấu hỏi.', 'Left: a baby lying down, 50 cm long. Middle: a grade 6 student standing, almost three times as tall. Right: a magnifying glass on one cell with a question mark.') },
        prompt: q('Cơ thể lớn lên như vậy chủ yếu là nhờ đâu?', 'What mainly makes a body grow like that?'),
        options: [
          { text: q('Mỗi tế bào đều to ra gấp ba', 'Every cell grew three times bigger') },
          { text: q('Số tế bào tăng nhờ phân chia', 'Cells divided to make more cells') },
          { text: q('Cơ thể giữ thêm nhiều nước hơn', 'The body just holds more water') }
        ],
        answer: 1,
        reveal: q('Chủ yếu nhờ **số tế bào tăng lên**. Một tế bào chỉ lớn đến một kích thước nhất định rồi **phân chia** thành hai tế bào con. Các tế bào con lại lớn lên và phân chia tiếp, nên số tế bào cứ gấp đôi.',
          'Mainly because **the number of cells went up**. A cell only grows to a certain size, then **divides** into two daughter cells. The daughter cells grow and divide again, so the number of cells keeps doubling.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Bấm **Lớn lên** hoặc **Phân chia**. Trước mỗi bước quan trọng, máy **chờ con đoán** rồi mới chạy. Chỉ lần đoán đầu của mỗi ca được tính. Trò **Đố nhanh** hỏi cần ít nhất mấy lần phân chia.',
          'Press **Grow** or **Divide**. Before each key step the machine **waits for your guess**, then runs. Only your first guess in each case counts. The **Quick quiz** asks for the fewest divisions.'),
        widget: 'b6-cell-division/divider',
        tasks: [
          { id: 'grow-limit', auto: true, text: q('Bấm **Lớn lên**. Đoán đúng ngay lần đầu cỡ tế bào sẽ thay đổi thế nào.', 'Press **Grow**. On your first guess, get right how the size of the cell will change.') },
          { id: 'first-split', auto: true, text: q('Bấm **Phân chia**. Đoán đúng ngay lần đầu điều xảy ra bên trong tế bào.', 'Press **Divide**. On your first guess, get right what happens inside the cell.') },
          { id: 'three', auto: true, text: q('Cho tế bào lớn lên và phân chia tới **lần thứ 3**, đoán đúng ngay số tế bào. Đoán sai thì thử ca mới **3 tế bào**.', 'Grow and divide up to the **3rd division** and guess the number of cells right first time. If you are wrong, try the new case with **3 cells**.') },
          { id: 'reach', auto: true, text: q('Ở **Đố nhanh**, đoán đúng ngay lần đầu số lần phân chia ít nhất để từ 3 tế bào có từ 50 tế bào trở lên.', 'In the **Quick quiz**, get on the first try the fewest divisions to go from 3 cells to 50 cells or more.') }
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
            { svg: picDouble, alt: q('Ba nhóm tế bào nối bằng mũi tên lần 1, lần 2: 1 tế bào, 2 tế bào, 4 tế bào.', 'Three groups of cells joined by arrows for division 1 and 2: 1 cell, 2 cells, 4 cells.'),
              text: q('Mỗi lần phân chia, **mọi** tế bào đều chia đôi. Số tế bào gấp đôi: 1 → 2 → 4.', 'At each division **every** cell splits in two. The number of cells doubles: 1 → 2 → 4.') },
            { svg: picPowers, alt: q('Bảng: số lần phân chia 0, 1, 2 ứng với số tế bào 1, 2, 4. Dưới bảng: sau n lần có 2ⁿ tế bào; 2² = 2 · 2 = 4.', 'Table: 0, 1, 2 divisions give 1, 2, 4 cells. Below: after n divisions there are 2ⁿ cells; 2² = 2 · 2 = 4.'),
              text: q('Từ 1 tế bào, sau n lần phân chia có **2ⁿ** tế bào. Sau 2 lần là 2² = 4.', 'Starting from 1 cell, after n divisions there are **2ⁿ** cells. After 2 divisions: 2² = 4.') }
          ] },
          { type: 'figure', svg: picOneTwo, alt: q('Một tế bào mẹ, mũi tên, rồi hai tế bào con nhỏ hơn, mỗi tế bào một nhân.', 'One parent cell, an arrow, then two smaller daughter cells with one nucleus each.') },
          { type: 'callout', kind: 'myth', text: q('**“Chia xong có tế bào mẹ và hai tế bào con, tất cả 3 tế bào.”** Sai. Tế bào mẹ tách thành hai tế bào con, nên chỉ có 2 tế bào.',
            '**“After dividing there are the parent and two daughters, 3 cells.”** Wrong. The parent cell becomes the two daughter cells, so there are just 2.') },
          { type: 'check', question: { id: 'c-four', type: 'mcq', kind: 'predict',
            prompt: q('Một tế bào phân chia 4 lần liên tiếp. Lúc đó có bao nhiêu tế bào?', 'One cell divides 4 times in a row. How many cells are there then?'),
            options: [
              { text: q('16 tế bào', '16 cells'), correct: true,
                feedback: q('Đúng. Bắt đầu từ 1 và gấp đôi đủ 4 lần.', 'Right. Start from 1 and double 4 times.') },
              { text: q('8 tế bào', '8 cells'),
                feedback: q('Con lấy 2 nhân với số lần chia. Thử vẽ từng lần: mọi tế bào đều chia đôi.', 'You multiplied 2 by the number of divisions. Draw each one: every cell splits in two.') },
              { text: q('5 tế bào', '5 cells'),
                feedback: q('Con đã cộng thêm 1 mỗi lần. Nhưng mỗi tế bào chia thành hai, nên số tế bào gấp đôi.', 'You added 1 each time. But every cell splits in two, so the number doubles.') },
              { text: q('32 tế bào', '32 cells'),
                feedback: q('Con gấp đôi quá số lần đề cho. Đếm lại số mũi tên, bắt đầu từ 1.', 'You doubled more times than the question says. Count the arrows again, starting from 1.') }
            ],
            explain: q('Sau n lần phân chia, từ 1 tế bào có 2ⁿ tế bào: lấy 2 nhân với chính nó n lần.', 'After n divisions, 1 cell becomes 2ⁿ cells: multiply 2 by itself n times.') } },

          { type: 'chain', title: q('Ý nghĩa', 'Why it matters'), items: [
            { svg: picBody, alt: q('Bên trái: một mảnh cơ thể lúc nhỏ, ít tế bào. Mũi tên. Bên phải: lúc lớn có nhiều tế bào hơn, mỗi tế bào cũng to hơn một chút.', 'Left: a piece of a young body with few cells. Arrow. Right: when grown it has more cells, each a little bigger too.'),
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
            prompt: q('Hồng cầu của bố không tự phân chia và chỉ sống khoảng 4 tháng. Vì sao máu của bố vẫn luôn có đủ hồng cầu?', 'Dad\'s red blood cells cannot divide and live only about 4 months. Why does his blood always have enough of them?'),
            options: [
              { text: q('Có tế bào khác phân chia để tạo hồng cầu mới', 'Other cells divide to make new red blood cells'), correct: true,
                feedback: q('Đúng. Trong tuỷ xương có những tế bào chia liên tục để tạo hồng cầu mới.', 'Right. Cells in the bone marrow keep dividing to make new red blood cells.') },
              { text: q('Hồng cầu già to ra để làm thay phần đã mất', 'Old red blood cells swell to replace the lost ones'),
                feedback: q('Tế bào có to mãi được không? Và hồng cầu già rồi cũng chết.', 'Can a cell keep swelling? And old red blood cells die too.') },
              { text: q('Người lớn thôi cao nên không cần hồng cầu mới', 'Adults stopped growing, so they need none'),
                feedback: q('Thôi cao thì hồng cầu vẫn già và chết đi. Phần đã mất lấy đâu ra?', 'Even without growing taller, red blood cells age and die. Where do the replacements come from?') }
            ],
            explain: q('Khi đã thôi cao, trong cơ thể vẫn có tế bào phân chia mỗi ngày để thay tế bào đã chết.', 'Even after we stop growing taller, some cells divide every day to replace those that died.') } },
          { type: 'callout', kind: 'tip', text: q('Không phải tế bào nào cũng sinh sản. Ở người, **tế bào thần kinh** và **hồng cầu trưởng thành** không chia nữa. Ở cây, chỉ tế bào ở **mô phân sinh** (đầu rễ, chồi) mới sinh sản.',
            'Not every cell divides. In humans, mature **nerve cells** and **red blood cells** no longer divide. In plants, only **meristem** cells (root tips, buds) divide.') },
          { type: 'callout', kind: 'model', text: q('Máy ở bước 2 là **mô hình** đơn giản: mọi tế bào chia cùng lúc và không tế bào nào chết. Trong cơ thể thật, tế bào chia không cùng lúc, và có tế bào chết đi.',
            'The machine in step 2 is a simple **model**: every cell divides at the same moment and none die. In a real body, cells divide at different times, and some die.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ. Ô trên: tế bào con lớn lên, nhân chia trước thành hai nhân, tế bào chất chia sau thành hai tế bào con. Ô trái: số tế bào gấp đôi 1, 2, 4, sau n lần có 2ⁿ. Ô phải: ý nghĩa, cơ thể to ra và thay tế bào hỏng.',
            'Map. Top box: a daughter cell grows, the nucleus divides first into two, then the cytoplasm divides into two daughter cells. Left box: the number of cells doubles 1, 2, 4, giving 2ⁿ after n divisions. Right box: why it matters, the body grows and damaged cells are replaced.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picGrow, alt: q('Tế bào con nhỏ to dần thành tế bào trưởng thành.', 'A small daughter cell grows into a mature cell.'),
            text: q('Tế bào con lớn dần nhờ trao đổi chất, thành tế bào trưởng thành.', 'A daughter cell grows through metabolism into a mature cell.') },
          { svg: picSplit, alt: q('Tế bào mẹ lớn đủ; nhân chia trước; tế bào chất chia sau thành hai tế bào con.', 'A big enough parent cell; the nucleus divides first; then the cytoplasm divides into two daughter cells.'),
            text: q('Lớn đủ thì phân chia: nhân chia trước, tế bào chất chia sau.', 'Big enough, it divides: nucleus first, then cytoplasm.') },
          { svg: picPowers, alt: q('Bảng số lần phân chia và số tế bào: 1, 2, 4.', 'Table of divisions and cells: 1, 2, 4.'),
            text: q('Mỗi lần phân chia, số tế bào gấp đôi; sau n lần có 2ⁿ.', 'Each division doubles the cells; after n divisions there are 2ⁿ.') },
          { svg: picBody, alt: q('Lúc nhỏ ít tế bào, lúc lớn nhiều tế bào hơn và to hơn.', 'Young: few cells. Grown: more cells, slightly bigger.'),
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
            prompt: q('An chụp một tế bào qua kính hiển vi, rồi làm lẫn 5 tấm ảnh. Dựa vào điều nhìn thấy, xếp ảnh theo thứ tự thời gian.', 'An photographed one cell through a microscope, then mixed up the 5 photos. Use what each one shows to put them in time order.'),
            items: [
              { text: q('Một tế bào nhỏ, một nhân nhỏ', 'One small cell with one small nucleus') },
              { text: q('Một tế bào cỡ vừa, một nhân', 'One medium cell with one nucleus') },
              { text: q('Một tế bào to nhất, một nhân to', 'One cell at its biggest, with one big nucleus') },
              { text: q('Một tế bào to, bên trong có hai nhân', 'One big cell with two nuclei inside') },
              { text: q('Hai tế bào nhỏ nằm cạnh nhau, mỗi tế bào một nhân', 'Two small cells side by side, one nucleus each') }
            ],
            wrongFeedback: q('Con nhìn hai điều trong mỗi ảnh: tế bào to cỡ nào, có mấy nhân. Ảnh nào phải có trước thì ảnh sau mới xảy ra được?', 'Look at two things in each photo: how big the cell is and how many nuclei it has. Which photo must come before the next can happen?'),
            explain: q('Tế bào to dần, nhân tách đôi, rồi cả tế bào tách đôi. Hai tế bào con có thể lại lớn lên và chia tiếp.', 'The cell grows, its nucleus splits, then the whole cell splits. The two daughter cells may grow and divide again.') },

          { id: 'p-six', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: “Mỗi lần phân chia có 2 tế bào, nên 3 lần là 2 · 3 = 6 tế bào.” Minh sai ở đâu?', 'Minh says: “Each division makes 2 cells, so 3 divisions make 2 · 3 = 6 cells.” What is Minh\'s mistake?'),
            options: [
              { text: q('Mọi tế bào đều chia đôi, nên là 2 · 2 · 2', 'Every cell splits in two, so 2 · 2 · 2'), correct: true,
                feedback: q('Lần 2 có 2 tế bào cùng chia, lần 3 có 4 tế bào cùng chia. Vậy số tế bào là 2 · 2 · 2 (tức 2³).', 'At division 2, two cells divide; at division 3, four cells divide. So there are 2 · 2 · 2 (or 2³) cells.') },
              { text: q('Minh nói đúng, 3 lần phân chia ra 6 tế bào', 'Minh is right: 3 divisions make 6 cells'),
                feedback: q('Thử lại ở máy bước 2: sau 3 lần, bảng ghi mấy tế bào?', 'Try the machine in step 2 again: how many cells does the table show after 3 divisions?') },
              { text: q('Phải cộng thêm tế bào mẹ ban đầu: 6 + 1 = 7', 'Add the starting parent cell too: 6 + 1 = 7'),
                feedback: q('Tế bào mẹ đã chia thành hai tế bào con, không còn đứng riêng để cộng thêm.', 'The parent cell has become the two daughter cells; it is not still there to add on.') },
              { text: q('Phải lấy 3 nhân với 3, được 9 tế bào', 'Multiply 3 by 3 to get 9 cells'),
                feedback: q('3 là số lần chia, không phải số tế bào mỗi lần tạo ra. Mỗi tế bào chỉ chia thành hai.', '3 is the number of divisions, not how many cells each one makes. Each cell splits into just two.') }
            ],
            explain: q('Số tế bào gấp đôi sau mỗi lần, nên sau n lần là 2ⁿ, không phải 2 · n.', 'The number of cells doubles each time, so after n divisions it is 2ⁿ, not 2 · n.') },

          { id: 'p-five', type: 'numeric', kind: 'compute',
            prompt: q('Một tế bào phân chia liên tiếp 5 lần. Cuối cùng có bao nhiêu tế bào?', 'One cell divides 5 times in a row. How many cells are there at the end?'),
            answer: 32, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 10, feedback: q('Con lấy 2 nhân với số lần chia. Mỗi lần, mọi tế bào đều chia đôi chứ không chỉ thêm 2.', 'You multiplied 2 by the number of divisions. Each time every cell splits in two, not just 2 more.') },
              { value: 16, feedback: q('Con gấp đôi thiếu lần. Đánh số từng mũi tên rồi đếm lại.', 'You did not double enough times. Number each arrow and count again.') },
              { value: 25, feedback: q('Con lấy 5 nhân 5. Mỗi tế bào tách thành mấy tế bào con?', 'You worked out 5 times 5. How many daughter cells does each cell split into?') },
              { value: 64, feedback: q('Con gấp đôi quá số lần đề cho. Đánh số từng mũi tên rồi đếm lại.', 'You doubled too many times. Number each arrow and count again.') }
            ],
            hint: q('Viết dãy gấp đôi: 1 → 2 → 4 → …, đếm đủ 5 mũi tên.', 'Write the doubling chain 1 → 2 → 4 → … and count 5 arrows.'),
            wrongFeedback: q('Bắt đầu từ 1 và gấp đôi đúng 5 lần.', 'Start from 1 and double exactly 5 times.'),
            explain: q('2⁵ = 2 · 2 · 2 · 2 · 2 = 32 tế bào.', '2⁵ = 2 · 2 · 2 · 2 · 2 = 32 cells.') },

          { id: 'p-reach', type: 'numeric', kind: 'compute',
            prompt: q('Từ 1 tế bào, cần ít nhất mấy lần phân chia để có từ 100 tế bào trở lên?', 'Starting from 1 cell, what is the fewest number of divisions to get 100 cells or more?'),
            answer: 7, tolerance: 0, unit: q('lần', 'divisions'),
            commonErrors: [
              { value: 6, feedback: q('Con tính lại xem sau chừng ấy lần đã đủ 100 tế bào chưa.', 'Work out again whether that many divisions reach 100 cells.') },
              { value: 50, feedback: q('Con đang coi mỗi lần chỉ thêm 2 tế bào. Mọi tế bào đều chia đôi thì số tế bào tăng thế nào?', 'You are treating each division as just 2 more cells. If every cell splits, how does the number grow?') },
              { value: 8, feedback: q('Số lần này đủ, nhưng đề hỏi ít nhất. Bớt đi một lần thì còn đủ không?', 'That is enough, but the question asks for the fewest. Is one fewer still enough?') }
            ],
            hint: q('Viết dãy gấp đôi từ 1, đánh số từng mũi tên, dừng khi lần đầu tới 100 trở lên.', 'Write the doubling chain from 1, number each arrow, and stop when you first reach 100 or more.'),
            wrongFeedback: q('Đếm số lần gấp đôi cho tới khi số tế bào lần đầu tiên từ 100 trở lên.', 'Count the doublings until the number of cells first reaches 100 or more.'),
            explain: q('2⁶ = 64 còn ít hơn 100, 2⁷ = 128 đã đủ. Vậy cần ít nhất 7 lần.', '2⁶ = 64 is still under 100 and 2⁷ = 128 is enough. So at least 7 divisions are needed.') },

          { id: 'p-no-divide', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử các tế bào trong một cây non chỉ lớn lên mà không bao giờ phân chia. Điều gì sẽ xảy ra?', 'Suppose the cells in a young plant only grew and never divided. What would happen?'),
            options: [
              { text: q('Cây sớm ngừng lớn vì tế bào có giới hạn cỡ', 'It soon stops growing: cells have a size limit'), correct: true,
                feedback: q('Đúng. Số tế bào không tăng, mà mỗi tế bào chỉ lớn tới một cỡ, nên cây không lớn tiếp được.', 'Right. The number of cells does not rise and each cell only grows so far, so the plant cannot keep growing.') },
              { text: q('Cây vẫn cao lớn bình thường nhờ tế bào to mãi', 'The plant still grows tall as cells grow forever'),
                feedback: q('Tế bào có to mãi được không? Nhớ lại máy bước 2, khi tế bào đã trưởng thành mà con vẫn bấm Lớn lên.', 'Can a cell grow forever? Remember the step 2 machine when you pressed Grow on a mature cell.') },
              { text: q('Cây lớn nhanh hơn nhờ không phân chia', 'The plant grows faster without dividing'),
                feedback: q('Phân chia không làm chậm sự lớn lên. Chính phân chia làm số tế bào tăng để cây cao lớn.', 'Dividing does not slow growth down. Dividing is what raises the number of cells so the plant can grow.') }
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
                feedback: q('Đây là bước đầu của phân chia: nhân tách thành hai.', 'This is the first step of division: the nucleus splits into two.') },
              { text: q('Số tế bào tăng gấp đôi', 'The number of cells doubles'), bucket: 'divide',
                feedback: q('Chỉ phân chia mới làm số tế bào tăng.', 'Only division increases the number of cells.') }
            ],
            explain: q('Lớn lên làm tế bào to ra; phân chia làm số tế bào tăng.', 'Growth makes a cell bigger; division makes more cells.') },

          { id: 'p-connect-parts', type: 'mcq', kind: 'connect',
            figure: {
              svg: picPinch,
              alt: q('Tế bào đang thắt lại ở giữa, chỉ có một nhân nằm ở nửa trái. Mũi tên chỉ sang hai tế bào con mang dấu hỏi.', 'A cell pinching in the middle with its one nucleus in the left half. An arrow points to two daughter cells marked with question marks.')
            },
            prompt: q('Giả sử tế bào chất chia đôi khi nhân chưa kịp chia. Hai tế bào con sẽ thế nào?', 'Suppose the cytoplasm splits in two before the nucleus has divided. What will the two daughter cells be like?'),
            options: [
              { text: q('Chỉ một tế bào con có nhân', 'Only one daughter cell has a nucleus'), correct: true,
                feedback: q('Đúng. Có một nhân mà chia cho hai tế bào thì một bên phải thiếu.', 'Right. One nucleus shared by two cells means one side must go without.') },
              { text: q('Cả hai tế bào con đều có nhân', 'Both of the daughter cells have a nucleus'),
                feedback: q('Lúc ấy trong tế bào có mấy nhân? Con chia thử cho hai bên.', 'How many nuclei are in the cell at that moment? Try sharing them out.') },
              { text: q('Cả hai tế bào con đều mất nhân', 'Both daughter cells have lost the nucleus'),
                feedback: q('Nhân chưa chia nhưng vẫn còn đó. Nó sẽ nằm ở đâu?', 'The nucleus has not divided, but it is still there. Where will it be?') },
              { text: q('Mỗi tế bào con có đúng nửa nhân', 'Each daughter cell has half a nucleus'),
                feedback: q('Đề nói nhân chưa chia. Vậy nhân còn nguyên hay đã tách đôi?', 'The nucleus has not divided. So is it whole or in halves?') }
            ],
            explain: q('Nhân chứa vật chất di truyền. Nhân chia xong rồi tế bào mới tách, nên tế bào con nào cũng có đủ.', 'The nucleus holds the genetic material. It divides before the cell splits, so every daughter cell gets a full set.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Tế bào lớn lên và sinh sản trong cơ thể người mỗi ngày: khi cơ thể lớn lên, khi vết xước lành, cả khi người lớn đã thôi cao.',
          'Cells grow and divide inside the human body every day: as the body grows, as a scratch heals, and even in adults who no longer grow.'),
        figure: { svg: picScratch, alt: q('Vết xước trên da: mất vài tế bào; vài ngày sau tế bào mới lấp đầy.', 'A scratch in the skin: a few cells lost; a few days later new cells fill the gap.') },
        questions: [
          { id: 'a-scratch', type: 'mcq', kind: 'real-world',
            prompt: q('Hai vết thương ở cùng một chỗ trên da: một vết xước nhỏ, một vết rộng hơn nhiều. Vì sao vết rộng thường lâu liền hơn?', 'Two wounds are on the same patch of skin: a small scratch and a much wider one. Why does the wider one usually take longer to close?'),
            options: [
              { text: q('Cần thêm nhiều lượt phân chia mới đủ tế bào lấp', 'It takes many more rounds of division to fill it'), correct: true,
                feedback: q('Đúng. Mỗi lượt lớn lên và phân chia đều mất thời gian, mà chỗ trống lớn cần nhiều tế bào hơn.', 'Right. Each round of growing and dividing takes time, and a bigger gap needs more cells.') },
              { text: q('Tế bào ở vết rộng phải to ra gấp nhiều lần', 'Cells near a wide wound must grow far bigger'),
                feedback: q('Tế bào chỉ lớn tới một cỡ nhất định. Vậy chỗ trống được lấp bằng cách nào?', 'A cell only grows to a certain size. So how does the gap get filled?') },
              { text: q('Quanh vết rộng, tế bào không phân chia nữa', 'Cells around a wide wound no longer divide'),
                feedback: q('Nếu không tế bào nào chia thì vết ấy có liền được không?', 'If no cells divided, could that wound ever close?') }
            ],
            explain: q('Vết xước nhỏ: rửa sạch, che lại. Vết rộng, sâu hoặc chảy máu nhiều: gọi người lớn ngay, có thể phải đi khám.', 'Small scratch: clean and cover it. Wide, deep or bleeding a lot: call an adult at once; it may need a doctor.') },

          { id: 'a-breakfast', type: 'mcq', kind: 'real-world',
            prompt: q('Đang tuổi lớn, Lan hay bỏ bữa sáng nhưng vẫn tập thể thao rất nhiều. Cách này có giúp cơ thể lớn khoẻ không?', 'While growing, Lan often skips breakfast yet still exercises a lot. Does this help her body grow well?'),
            options: [
              { text: q('Chưa tốt: tế bào cần đủ chất để lớn và chia', 'No: cells need food to grow and divide well'), correct: true,
                feedback: q('Tế bào lớn lên nhờ trao đổi chất, cần đủ chất dinh dưỡng. Ăn uống đủ chất cùng giấc ngủ và vận động hợp lí giúp cơ thể lớn khoẻ.', 'Cells grow through metabolism and need nutrients. Eating well together with good sleep and sensible exercise helps the body grow well.') },
              { text: q('Tốt: cứ tập thật nhiều là tế bào tự chia nhanh', 'Yes: lots of exercise makes cells divide fast'),
                feedback: q('Vận động có ích, nhưng thiếu năng lượng và chất dinh dưỡng thì tế bào thiếu nguyên liệu để lớn lên và phân chia.', 'Exercise helps, but without enough food and nutrients the cells lack materials to grow and divide.') },
              { text: q('Tốt: tế bào tự có đủ chất, không cần thức ăn', 'Yes: cells make all they need without any food'),
                feedback: q('Tế bào lấy chất để lớn lên từ đâu? Con xem lại trao đổi chất ở đầu bài.', 'Where do cells get what they need to grow? Look back at metabolism at the start.') }
            ],
            explain: q('Chiều cao còn phụ thuộc di truyền, giấc ngủ và vận động. Ăn đủ chất giúp tế bào có nguyên liệu để lớn lên và sinh sản khoẻ mạnh.', 'Height also depends on genetics, sleep and exercise. Eating well gives cells the materials they need to grow and divide healthily.') },

          { id: 'a-soup', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử một vi khuẩn trong bát canh để quên trên bàn cứ 20 phút lại phân chia một lần. Sau 1 giờ có bao nhiêu vi khuẩn?', 'Suppose a bacterium in a bowl of soup left out on the table divides once every 20 minutes. How many bacteria are there after 1 hour?'),
            options: [
              { text: q('8 vi khuẩn', '8 bacteria'), correct: true,
                feedback: q('1 giờ có 3 lần 20 phút, tức 3 lần phân chia: 2³ = 8.', '1 hour holds 3 lots of 20 minutes, so 3 divisions: 2³ = 8.') },
              { text: q('3 vi khuẩn', '3 bacteria'),
                feedback: q('3 là số lần phân chia, chưa phải số vi khuẩn. Mỗi lần số vi khuẩn gấp đôi.', '3 is the number of divisions, not the number of bacteria. Each division doubles them.') },
              { text: q('6 vi khuẩn', '6 bacteria'),
                feedback: q('6 là 2 · 3. Số vi khuẩn gấp đôi sau mỗi lần phân chia.', '6 is 2 · 3. The number doubles after each division.') },
              { text: q('60 vi khuẩn', '60 bacteria'),
                feedback: q('60 là số phút, không phải số vi khuẩn. Hãy đếm xem có mấy lần 20 phút.', '60 is the number of minutes, not bacteria. Count how many lots of 20 minutes there are.') }
            ],
            explain: q('Vi khuẩn là sinh vật đơn bào, mỗi lần phân chia lại gấp đôi số lượng. Thức ăn thừa cần cất tủ lạnh; nếu để ngoài lâu đã ôi thiu thì phải bỏ đi, không nếm thử.', 'A bacterium is a single cell, so each division doubles the count. Keep leftovers in the fridge; food left out too long should be thrown away, never tasted.') }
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
            back: q('2ⁿ tế bào. Ví dụ sau 2 lần: 2² = 4.', '2ⁿ cells. For example, after 2 divisions: 2² = 4.') },
          { id: 'six-myth', front: q('Vì sao sau 3 lần phân chia không phải là 6 tế bào?', 'Why are there not 6 cells after 3 divisions?'),
            back: q('Vì mỗi lần mọi tế bào đều chia đôi, nên số tế bào gấp đôi liên tiếp (2ⁿ), không phải cộng thêm 2.', 'Because every cell splits in two each time, so the count doubles repeatedly (2ⁿ), not adding 2.') },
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
   "vi": "Một bát sứ trắng đựng canh rau, không đậy, đặt trên mặt bàn gỗ.",
   "en": "A white ceramic bowl of vegetable soup, uncovered, on a wooden table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
