/* [Opus] m3-numbers-10000 - Các số đến 10 000 (lớp 3). Original text and figures.
 * Pictures that tests can count (shapes come from the widget model, see widgets.js):
 *   <g class="cube"> = 1 000, <g class="flat"> = 100, <g class="rod"> = 10, <rect class="unit"> = 1 (each with data-place);
 *   the house: <rect class="room" data-place>, <text class="dg" data-place>; number lines: <circle class="pin" data-value>,
 *   <line class="mark" data-value>, <path class="to-mark" data-to>; money: <rect class="note" data-value>.
 * Every reading written in this file is model.readVi / model.readEn of that number; every rounding is model.round. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m3-numbers-10000/block-lab'].model, SH = M.shapes;
  var TH = M.place('thousands'), HU = M.place('hundreds'), TE = M.place('tens'), ON = M.place('ones');
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', HI = '#fde047';
  var F = M.format;

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function num(x, y, s, size, fill, anchor) {   // a number: same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(s) + '</text>';
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 7 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 26 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 7 * k + '" stroke-linecap="round"/>'; }
  function rect(x, y, w, h, fill, stroke, sw, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 10 : rx) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (sw || 3) + '"/>'; }
  var LBL = { size: 24, weight: 800 };
  function lbl(x, y, vi, en, fill) { return T(x, y, vi, en, { size: LBL.size, weight: LBL.weight, fill: fill || INK }); }

  /* ---------- hook: the dictation ---------- */
  var picHook = card(
    '<path d="M24,10 H376 a14,14 0 0 1 14,14 V80 a14,14 0 0 1 -14,14 H220 l-20,18 l-4,-18 H24 a14,14 0 0 1 -14,-14 V24 a14,14 0 0 1 14,-14 Z" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' +
    T(200, 46, 'hai nghìn không trăm linh năm', 'two thousand five', { size: 24, weight: 800, fill: INK }) +
    ['205', '2 005', '20 005'].map(function (s, i) { var x = 12 + i * 130; return rect(x, 130, 116, 66, '#ffffff', BLUE, 3, 12) + num(x + 58, 174, s, 30, INK); }).join(''), 220);

  /* ---------- chain 1: 10 make 1 ---------- */
  var picTenOnes = card((function () {
    var s = '', i;
    /* same scale: each one-cube is exactly one cell of the rod (22 x 22) */
    for (i = 0; i < 10; i++) s += SH.unit(90 + i * 22, 30, 22);   // 10 one-cubes side by side: exactly as long as the rod
    return s + arrow(200, 60, 200, 88, MUTED) + SH.rod(90, 96, 22, true) +
      lbl(100, 158, '10 đơn vị', '10 ones', ON.ink) + num(200, 160, '=', 32, MUTED) + lbl(300, 158, '1 chục', '1 ten', TE.ink);
  })(), 200);
  var picTenTens = card((function () {
    var s = '', i;
    for (i = 0; i < 10; i++) s += SH.rod(20 + i * 16, 14, 12);
    return s + arrow(190, 74, 232, 74, MUTED) + SH.flat(252, 14, 12) +
      lbl(100, 168, '10 chục', '10 tens', TE.ink) + lbl(312, 168, '1 trăm', '1 hundred', HU.ink);
  })(), 210);
  var picTenHundreds = card((function () {
    var s = '', i;
    /* same scale: each flat is exactly the size of the cube's front face (50 x 50, cells of 5) */
    for (i = 0; i < 10; i++) s += SH.flat(10 + (i % 5) * 54, 24 + Math.floor(i / 5) * 56, 5);
    return s + arrow(284, 77, 312, 77, MUTED) + SH.cube(322, 52, 5, 12) +
      lbl(136, 166, '10 trăm', '10 hundreds', HU.ink) + lbl(332, 166, '1 nghìn', '1 thousand', TH.ink);
  })(), 210);
  var picTenThousands = card((function () {
    var s = '', i;
    for (i = 0; i < 10; i++) s += SH.cube(14 + (i % 5) * 35, 40 + Math.floor(i / 5) * 44, 2.8, 7);
    return s + arrow(196, 70, 234, 70, MUTED) + rect(246, 34, 146, 70, TH.fill, TH.ink, 4, 12) + num(319, 82, '10 000', 34, TH.ink) +
      lbl(100, 160, '10 nghìn', '10 thousands', TH.ink) + lbl(319, 160, 'mười nghìn', 'ten thousand', TH.ink);
  })(), 210);

  /* ---------- chain 2: building 5 327 ---------- */
  var COLX = { thousands: 90, hundreds: 221, tens: 292, ones: 359 };   // centres of the block columns in blocksCard
  /* four place columns, every block drawn to ONE scale (a one-cube is 6 x 6, a rod 6 x 60, a flat and a cube face 60 x 60),
   * standing on the same floor (y = 200): cubes in two towers (filled side by side, up to 3 high), flats one above the other, ones in rows of 5.
   * Enough room for the lesson pictures: up to 6 cubes, 3 flats, 4 rods, 10 ones. */
  function blocksCard(n, zeroRed) {
    var b = M.blocks(n), s = '', i, U = 6;
    var REG = { thousands: [4, 172], hundreds: [180, 82], tens: [266, 52], ones: [322, 74] };
    M.PLACES.forEach(function (p) { var r = REG[p.id]; s += rect(r[0], 6, r[1], 200, p.fill, p.ink, 2, 10).replace('/>', ' stroke-opacity=".45"/>'); });
    for (i = 0; i < b.thousands; i++) s += SH.cube(14 + (i % 2) * 82, 140 - Math.floor(i / 2) * 60, U, 14);
    for (i = 0; i < b.hundreds; i++) s += SH.flat(191, 140 - i * 66, U);
    for (i = 0; i < b.tens; i++) s += SH.rod(278 + i * 12, 140, U);
    for (i = 0; i < b.ones; i++) s += SH.unit(330 + (i % 5) * 12, 194 - Math.floor(i / 5) * 12, U);
    M.PLACES.forEach(function (p) { s += num(COLX[p.id], 240, String(b[p.id]), 34, zeroRed && b[p.id] === 0 ? RED : p.ink); });
    return card(s, 254);
  }
  var picBlocks5327 = blocksCard(5327);
  var picHouse5327 = card(M.houseSvg(5327, { y: 4 }) + num(200, 202, '5 327', 40, INK), 216);
  /* one row per part of the number: the digits in a box, then how that part is read */
  function readRows(rows) {
    return rows.map(function (r, i) {
      var y = 50 + i * 66, c = r.place;
      return rect(14, y - 36, 84, 50, r.hi ? HI : c.fill, c.ink, 3, 8) + num(56, y, r.d, 32, c.ink) +
        T(116, y - 6, r.vi, r.en, { size: 26, weight: 800, fill: INK, anchor: 'start' });
    }).join('');
  }
  var picRead5327 = card(readRows([
    { d: '5', place: TH, vi: 'năm nghìn', en: 'five thousand' },
    { d: '3', place: HU, vi: 'ba trăm', en: 'three hundred' },
    { d: '27', place: TE, vi: 'hai mươi bảy', en: 'twenty-seven' }]), 216);
  var picExpand = card((function () {
    var parts = M.expand(5327), cols = [TH, HU, TE, ON], widths = [100, 72, 56, 44], gap = 32;
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + gap * 3, x = 200 - total / 2, s = num(200, 52, '5 327 =', 38, INK);
    parts.forEach(function (v, i) {
      s += rect(x, 80, widths[i], 58, cols[i].fill, cols[i].ink, 3, 10) + num(x + widths[i] / 2, 119, F(v), 28, cols[i].ink);
      if (i < 3) s += num(x + widths[i] + gap / 2, 120, '+', 30, MUTED);
      x += widths[i] + gap;
    });
    return s + T(200, 184, 'tách theo từng hàng', 'split by place', { size: 24, weight: 700, fill: MUTED });
  })(), 220);

  /* ---------- chain 3: an empty place is written 0 ---------- */
  var picBlocks2005 = blocksCard(2005, true);
  var picHouse2005 = card(M.houseSvg(2005, { y: 4, hi: ['hundreds', 'tens'] }) + num(200, 202, '2 005', 40, INK), 216);
  var picRead2005 = card(readRows([
    { d: '2', place: TH, vi: 'hai nghìn', en: 'two thousand' },
    { d: '0', place: HU, vi: 'không trăm', en: '(zero hundreds)', hi: true },
    { d: '05', place: TE, vi: 'linh năm', en: 'five' }]), 216);
  var picThreeCards = card((function () {
    var c = [['205', '3 chữ số', '3 digits', false], ['2 005', '4 chữ số', '4 digits', true], ['20 005', '5 chữ số', '5 digits', false]], s = '';
    c.forEach(function (k, i) {
      var x = 12 + i * 130, cx = x + 58;
      s += rect(x, 20, 116, 66, k[3] ? '#dcfce7' : '#fff', k[3] ? GREEN : RED, k[3] ? 5 : 3, 12) + num(cx, 65, k[0], 28, INK) +
        lbl(cx, 124, k[1], k[2], k[3] ? GREEN : MUTED) + (k[3] ? tick(cx - 18, 176) : cross(cx - 13, 166));
    });
    return s;
  })(), 210);

  /* ---------- chain 4: comparing ---------- */
  function boxRow(n, y, colour) {
    var s = String(n), out = '';
    for (var i = 0; i < s.length; i++) {
      var x = 380 - (s.length - i) * 48;
      out += rect(x, y, 44, 54, '#fff', colour, 3, 7) + num(x + 22, y + 40, s[i], 34, INK);
    }
    return out;
  }
  var picDigitsCount = card(boxRow(999, 16, BLUE) + T(20, 50, '3 chữ số', '3 digits', { size: 24, weight: 800, fill: BLUE, anchor: 'start' }) +
    boxRow(1000, 90, ORANGE) + T(20, 124, '4 chữ số', '4 digits', { size: 24, weight: 800, fill: ORANGE, anchor: 'start' }) +
    num(200, 200, '999 < 1 000', 36, INK), 220);
  /* 5 099 over 5 100 in place columns, labels on top */
  var picColumns = card((function () {
    var A = 5099, B = 5100, s = '';
    M.PLACES.forEach(function (p, i) {
      var x = 8 + i * 96, cx = x + 48, hiCol = p.id === M.firstDiff(A, B);
      s += rect(x, 6, 96, 54, p.fill, p.ink, 3, 0) + M.label(cx, 30, p.vi, p.en, 22, 15, p.ink);
      [[A, 60], [B, 112]].forEach(function (r) {
        s += '<rect x="' + x + '" y="' + r[1] + '" width="96" height="52" fill="' + (hiCol ? HI : '#fff') + '" stroke="' + p.ink + '" stroke-width="3"/>' + num(cx, r[1] + 39, String(M.digitAt(r[0], p.id)), 34, INK);
      });
    });
    s += num(56, 196, '5 = 5', 24, MUTED) + num(152, 196, '0 < 1', 24, RED);
    return s + num(200, 238, '5 099 < 5 100', 34, INK);
  })(), 250);
  var picBlocksCompare = card((function () {
    var s = '', i;
    for (i = 0; i < 9; i++) s += SH.rod(14 + i * 13, 24, 9);
    for (i = 0; i < 9; i++) s += SH.unit(140 + (i % 3) * 12, 70 + Math.floor(i / 3) * 12, 9);   // same 9 x 9 as one rod cell
    s += SH.flat(258, 24, 9);
    return s + num(93, 152, '99', 36, TE.ink) + num(222, 92, '<', 52, RED) + num(303, 152, '100', 36, HU.ink) +
      T(200, 198, '9 chục 9 đơn vị < 1 trăm', '9 tens 9 ones < 1 hundred', { size: 22, weight: 800, fill: INK });
  })(), 232);

  /* ---------- chain 5: rounding ---------- */
  function fx(n) { return +(40 + 320 * n / 10000).toFixed(1); }
  var picFullLine = card((function () {
    var s = '<rect x="' + fx(4000) + '" y="96" width="' + (fx(5000) - fx(4000)) + '" height="28" fill="' + HI + '"/>' +
      '<line x1="24" y1="110" x2="376" y2="110" stroke="' + INK + '" stroke-width="3"/>';
    for (var k = 0; k <= 10; k++) {
      var big = k % 5 === 0 || k === 4, d = big ? 14 : 9;
      s += '<line class="kmark" data-value="' + k * 1000 + '" x1="' + fx(k * 1000) + '" y1="' + (110 - d) + '" x2="' + fx(k * 1000) + '" y2="' + (110 + d) + '" stroke="' + INK + '" stroke-width="' + (big ? 4 : 2.5) + '"/>';
    }
    s += num(fx(0), 150, '0', 22, INK) + num(fx(4000) - 4, 150, '4 000', 22, INK, 'end') + num(fx(5000) + 4, 150, '5 000', 22, INK, 'start') + num(fx(10000), 150, '10 000', 22, INK);
    s += '<line x1="' + fx(4350) + '" y1="56" x2="' + fx(4350) + '" y2="101" stroke="' + RED + '" stroke-width="3"/><circle class="pin" data-value="4350" cx="' + fx(4350) + '" cy="110" r="8" fill="' + RED + '" stroke="#fff" stroke-width="2.5"/>' +
      num(fx(4350), 48, '4 350', 26, RED);
    return s;
  })(), 170);
  var picZoom = card(M.lineSvg(4350, 100, { y: 6 }), 152);
  var picRoundUp = card(M.lineSvg(4350, 100, { y: 6, result: true }), 152);
  var picRule = card((function () {
    var s = '<text x="200" y="58" text-anchor="middle" font-size="48" font-weight="800" fill="' + INK + '">4 3<tspan fill="' + ORANGE + '" text-decoration="underline">5</tspan>0</text>';
    for (var d = 0; d < 10; d++) {
      var x = 12 + d * 38, upd = d >= 5;
      s += rect(x, 86, 34, 46, upd ? '#ffedd5' : '#dbeafe', d === 5 ? RED : upd ? ORANGE : BLUE, d === 5 ? 5 : 2.5, 7) + num(x + 17, 119, String(d), 26, upd ? ORANGE : BLUE);
    }
    return s + T(104, 170, 'làm tròn xuống', 'round down', { size: 22, weight: 800, fill: BLUE }) + T(296, 170, 'làm tròn lên', 'round up', { size: 22, weight: 800, fill: ORANGE });
  })(), 206);
  var picTens = card(M.lineSvg(4347, 10, { y: 6, result: true }), 152);

  /* ---------- summary map: the whole lesson around 10 000 ---------- */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, stroke, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="368" height="240" rx="20" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 184, y + 146, title[0], title[1], { size: 24, weight: 800, fill: INK }) + T(x + 184, y + 202, sum[0], sum[1], { size: 26, weight: 800, fill: ink });
    }
    var s = '<svg viewBox="0 0 400 1140" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1140" fill="#f8fafc"/>', i, inner = '';
    s += '<circle cx="200" cy="60" r="46" fill="' + TH.fill + '" stroke="' + TH.ink + '" stroke-width="4"/>' + num(200, 69, '10 000', 24, TH.ink);
    for (i = 0; i < 10; i++) inner += SH.rod(68 + i * 11, 144, 7);
    inner += arrow(192, 179, 230, 179, MUTED) + SH.flat(242, 144, 7);
    s += cell(16, 124, inner, ['10 nhỏ đổi 1 lớn', '10 small make 1 big'], ['10 chục = 1 trăm', '10 tens = 1 hundred'], TE.ink, HU.ink);
    inner = '';
    M.PLACES.forEach(function (p, k) { var x = 70 + k * 66; inner += rect(x, 408, 60, 72, p.fill, p.ink, 3, 8) + num(x + 30, 460, String(M.digitAt(5327, p.id)), 42, p.ink); });
    s += cell(16, 378, inner, ['Mỗi hàng một chữ số', 'One digit per place'], ['5 327', '5 327'], TH.ink, INK);
    inner = '<text x="200" y="682" text-anchor="middle" font-size="42" font-weight="800" fill="' + INK + '">5 <tspan fill="' + RED + '">0</tspan>99</text>' +
      '<text x="200" y="734" text-anchor="middle" font-size="42" font-weight="800" fill="' + INK + '">5 <tspan fill="' + RED + '">1</tspan>00</text>';
    s += cell(16, 632, inner, ['So từ hàng nghìn', 'Compare from the left'], ['5 099 < 5 100', '5 099 < 5 100'], BLUE, BLUE);
    inner = '<line x1="65" y1="956" x2="335" y2="956" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="90" y1="940" x2="90" y2="972" stroke="' + INK + '" stroke-width="5"/><line x1="310" y1="940" x2="310" y2="972" stroke="' + INK + '" stroke-width="5"/>' +
      '<line x1="200" y1="944" x2="200" y2="968" stroke="' + INK + '" stroke-width="3" stroke-dasharray="5 4"/>' +
      '<circle cx="200" cy="956" r="9" fill="' + RED + '"/>' + arrow(208, 928, 305, 928, GREEN) + num(200, 914, '4 350', 24, RED) +
      num(90, 1000, '4 300', 22, INK) + num(310, 1000, '4 400', 22, GREEN);
    s += cell(16, 886, inner, ['Từ 5 thì làm tròn lên', '5 or more: round up'], ['4 350 → 4 400', '4 350 → 4 400'], ORANGE, GREEN);
    return s + '</svg>';
  })();

  /* ---------- apply: five notes of 1 000 make 5 000 (plain drawn notes, not real banknotes; not the a-money answer) ---------- */
  var figNotes = card((function () {
    var s = '', i;
    for (i = 0; i < 5; i++) {
      var x = 6 + i * 78, y = 30;
      s += '<rect class="note" data-value="1000" x="' + x + '" y="' + y + '" width="74" height="38" rx="5" fill="#ede9fe" stroke="' + TH.ink + '" stroke-width="2.5"/>' + num(x + 37, y + 26, '1 000', 20, TH.ink);
    }
    return s + num(200, 116, '=', 36, MUTED) +
      '<rect class="note" data-value="5000" x="110" y="136" width="180" height="56" rx="7" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + num(200, 176, '5 000', 32, GREEN);
  })(), 220);

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 4, CC BY 4.0; words and pictures our own) ---------- */
  /* why, after "Building 5 327": the same digit 6 in the tens (4 062) and in the hundreds (4 602) */
  var picPlaceTable = card((function () {
    var heads = [['Nghìn', 'Thousands'], ['Trăm', 'Hundreds'], ['Chục', 'Tens'], ['Đơn vị', 'Ones']], rows = [[4, 0, 6, 2], [4, 6, 0, 2]], s = '';
    heads.forEach(function (h, c) { var x = 16 + c * 92; s += rect(x, 12, 92, 50, '#eff6ff', '#2563eb', 2, 0) + '<g class="bi-svg"><text class="vi" x="' + (x + 46) + '" text-anchor="middle" fill="' + INK + '" font-weight="800" y="34" font-size="22">' + h[0] + '</text><text class="en" x="' + (x + 46) + '" text-anchor="middle" fill="' + INK + '" font-weight="800" y="54" font-size="16">' + h[1] + '</text></g>'; });
    rows.forEach(function (r, k) {
      r.forEach(function (d, c) {
        var x = 16 + c * 92, y = 62 + k * 48, hi = d === 6;
        s += '<rect class="cell" data-row="' + k + '" data-col="' + c + '" x="' + x + '" y="' + y + '" width="92" height="48" fill="' + (hi ? (k ? '#ffedd5' : '#dbeafe') : '#fff') + '" stroke="#2563eb" stroke-width="2"/>' + num(x + 46, y + 34, String(d), 26, INK);
      });
    });
    return s + num(200, 202, '60 < 600', 26, GREEN);
  })(), 220);
  /* apply, after a-steps: 4 095 and + 300, the result hidden as ? ? ? ? */
  var picStepsMore = card((function () {
    var s = '';
    [4, 0, 9, 5].forEach(function (d, i) { var x = 24 + i * 60; s += rect(x, 30, 52, 52, '#fff', BLUE, 3, 8) + num(x + 26, 66, String(d), 26, INK) + rect(x, 130, 52, 52, '#fff7ed', ORANGE, 3, 8) + num(x + 26, 166, '?', 26, ORANGE); });
    return s + arrow(284, 70, 284, 150, ORANGE, 4) + num(300, 118, '+ 300', 26, ORANGE, 'start');
  })(), 210);
  /* apply, after a-school: three plain cards, none highlighted */
  var picTrees = card(T(200, 36, 'Số cây trồng', 'Trees planted', { size: 22, weight: 800, fill: INK }) +
    ['3 480', '3 408', '3 840'].map(function (v, i) { var x = 16 + i * 126; return rect(x, 82, 116, 76, '#ffffff', '#2563eb', 3, 12) + num(x + 58, 130, v, 26, INK); }).join(''), 190);

  KL.registerLesson({
    id: 'm3-numbers-10000',
    version: 7,
    minutes: 20,
    summary: q('Cô đọc “hai nghìn không trăm linh năm”, con viết thế nào? Cùng xây số bằng khối đếm đến 10 000.', 'The teacher says “two thousand five”. How do you write it? Build numbers up to 10 000 with blocks.'),

    terms: [
      { vi: 'hàng nghìn', en: 'thousands place' },
      { vi: 'hàng trăm', en: 'hundreds place' },
      { vi: 'hàng chục', en: 'tens place' },
      { vi: 'hàng đơn vị', en: 'ones place' },
      { vi: 'số có bốn chữ số', en: 'four-digit number' },
      { vi: 'mười nghìn (10 000)', en: 'ten thousand (10 000)' },
      { vi: 'so sánh', en: 'compare' },
      { vi: 'làm tròn số', en: 'rounding', note: q('thay bằng số tròn chục, tròn trăm gần nhất', 'swap for the nearest round ten or hundred') },
      { vi: 'tia số', en: 'number line' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: hàng nghìn, trăm, chục, đơn vị và chữ số 0', en: 'Cartoon: thousands, hundreds, tens, ones and the zero' },
        url: 'https://www.youtube.com/watch?v=Ydqfpq0iisw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đếm khối lập phương để lập, đọc, viết số có bốn chữ số', en: 'Counting cubes to build, read and write four-digit numbers' },
        url: 'https://www.youtube.com/watch?v=uKfPxfI1fZg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'So sánh số đến 10 000 từ hàng nghìn sang phải', en: 'Comparing numbers to 10 000 from the thousands' },
        url: 'https://www.youtube.com/watch?v=PQVraAtmN2E' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Giá trị theo hàng với khối đếm (tiếng Anh)', 'Place value with base-ten blocks'),
        url: search('place value thousands hundreds tens ones base ten blocks grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Làm tròn đến chục, trăm gần nhất (tiếng Anh)', 'Rounding to the nearest ten and hundred'),
        url: search('rounding to the nearest ten and hundred number line grade 3') }
    ],

    steps: {
      hook: {
        scenario: q('Giờ chính tả số. Cô đọc: “hai nghìn không trăm linh năm”. Bạn Minh viết 205.', 'Number dictation. The teacher says “two thousand five” (in Vietnamese: “two thousand, zero hundreds, and five”). Minh writes 205.'),
        figure: { svg: picHook, alt: q('Lời cô đọc “hai nghìn không trăm linh năm” và ba thẻ số: 205, 2 005, 20 005.', 'The teacher says “two thousand five”, and three number cards: 205, 2 005, 20 005.') },
        prompt: q('Con viết số cô đọc thế nào?', 'How would you write the number?'),
        options: [
          { text: q('205', '205') },
          { text: q('2 005', '2 005') },
          { text: q('20 005', '20 005') }
        ],
        answer: 1,
        reveal: q('Số đúng là 2 005. “Hai nghìn” cần hàng nghìn, nên số có 4 chữ số.\nHàng trăm và hàng chục không có gì, ta ghi 0 vào hai hàng đó.', 'The right number is 2 005. “Two thousand” needs a thousands place, so the number has 4 digits.\nThere is nothing in the hundreds and tens places, so we write 0 in both.')
      },

      explore: {
        intro: q('Có hai chế độ. Ở **Khối đếm**, con thêm, bớt, đổi khối để xem số và cách đọc. Ở **Làm tròn**, con đưa số lên tia số. Bấm các nút to nhé.', 'There are two views. **Blocks**: add, take away and trade blocks, then watch the number and how it is read. **Rounding**: put a number on the number line. Press the big buttons.'),
        widget: 'm3-numbers-10000/block-lab',
        tasks: [
          { id: 'trade', auto: true, text: q('Chọn cột đơn vị, thêm đến 10 khối. Rồi bấm “Đổi 10 đơn vị lấy 1 chục”. Số có đổi không?', 'Choose the ones column and add blocks up to 10. Then press “Trade 10 ones for 1 ten”. Does the number change?') },
          { id: 'build-2005', auto: true, text: q('Xếp khối để được số 2 005. Phòng trăm và phòng chục ghi gì? Đọc số ra sao?', 'Build the number 2 005. What is in the hundreds and tens rooms? How is it read?') },
          { id: 'ten-thousand', auto: true, text: q('Bấm “9 999” rồi thêm một đơn vị nữa. Đổi liền mấy lần để được 10 000?', 'Press “9 999”, then add one more unit. How many trades in a row until you reach 10 000?') },
          { id: 'round-4350', auto: true, text: q('Ở chế độ “Làm tròn”, chọn 4 350 và “Đến hàng trăm”, rồi bấm “Làm tròn”. Được số nào?', 'In “Rounding”, pick 4 350 and “To the nearest hundred”, then press “Round it”. What do you get?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Đếm bằng khối: cứ **mười khối nhỏ** đổi được **một khối lớn**.', 'Counting with blocks: **ten small blocks** trade for **one bigger block**.') },
          { type: 'chain', title: q('Mười đổi một', 'Ten make one'), items: [
            { svg: picTenOnes, alt: q('10 khối đơn vị xếp thành 1 thanh chục.', '10 one-cubes make 1 ten rod.'),
              text: q('10 đơn vị đổi được 1 chục.', '10 ones make 1 ten.') },
            { svg: picTenTens, alt: q('10 thanh chục ghép thành 1 tấm trăm.', '10 ten rods make 1 hundred flat.'),
              text: q('10 chục đổi được 1 trăm.', '10 tens make 1 hundred.') },
            { svg: picTenHundreds, alt: q('Mười tấm trăm chồng lên thành một khối nghìn.', 'Ten hundred flats stack into one thousand cube.'),
              text: q('Trăm cũng đổi theo luật “mười đổi một”.', 'Hundreds follow the same ten-for-one rule.') },
            { svg: picTenThousands, alt: q('10 khối nghìn là mười nghìn, viết 10 000.', '10 thousand cubes are ten thousand, written 10 000.'),
              text: q('10 nghìn là **mười nghìn**, viết 10 000.', '10 thousands is **ten thousand**, written 10 000.') }
          ] },
          { type: 'check', question: { id: 'c-trade', type: 'mcq',
            prompt: q('Con có 10 tấm trăm. Đổi được mấy khối nghìn?', 'You have 10 hundred flats. How many thousand cubes can you trade them for?'),
            options: [
              { text: q('1 khối', '1 cube'), correct: true, feedback: q('Đúng rồi. 10 trăm là 1 nghìn, như 10 chục là 1 trăm.', 'Yes. 10 hundreds make 1 thousand, just like 10 tens make 1 hundred.') },
              { text: q('10 khối', '10 cubes'), feedback: q('10 khối nghìn là 10 000, nhiều gấp 10 lần. Con nhớ 10 trăm đổi được mấy nghìn nhé.', '10 thousand-blocks make 10 000, ten times too many. Remember how many thousands 10 hundreds make.') },
              { text: q('100 khối', '100 cubes'), feedback: q('Mỗi khối nghìn đã dùng hết cả 10 tấm trăm rồi, con đếm lại xem đổi được mấy khối.', 'One thousand-block already uses all 10 hundred-flats, so recount how many blocks you get.') }
            ],
            explain: q('Mười khối của một hàng đổi được một khối của hàng liền trên.', 'Ten blocks of one place trade for one block of the next place up.') } },
          { type: 'chain', title: q('Xây số 5 327', 'Building 5 327'), items: [
            { svg: picBlocks5327, alt: q('5 khối nghìn, 3 tấm trăm, 2 thanh chục, 7 khối đơn vị.', '5 thousand cubes, 3 hundred flats, 2 ten rods, 7 one-cubes.'),
              text: q('5 nghìn, 3 trăm, 2 chục, 7 đơn vị.', '5 thousands, 3 hundreds, 2 tens, 7 ones.') },
            { svg: picHouse5327, alt: q('Ngôi nhà 4 phòng: nghìn 5, trăm 3, chục 2, đơn vị 7. Số 5 327.', 'A house with 4 rooms: thousands 5, hundreds 3, tens 2, ones 7. The number 5 327.'),
              text: q('Mỗi hàng ghi một chữ số, thành số 5 327.', 'Each place holds one digit: 5 327.') },
            { svg: picRead5327, alt: q('5 đọc là năm nghìn, 3 là ba trăm, 27 là hai mươi bảy.', '5 is read five thousand, 3 is three hundred, 27 is twenty-seven.'),
              text: q('Đọc từ trái sang: **năm nghìn ba trăm hai mươi bảy**.', 'Read from the left: **five thousand three hundred twenty-seven**.') },
            { svg: picExpand, alt: q('5 327 = 5 000 + 300 + 20 + 7, mỗi số một màu theo hàng.', '5 327 = 5 000 + 300 + 20 + 7, each part in its place colour.'),
              text: q('Viết thành tổng: 5 000 + 300 + 20 + 7.', 'As a sum: 5 000 + 300 + 20 + 7.') }
          ] },
          { type: 'figure', id: 'm3-n10k-fig-place-table', svg: picPlaceTable,
            alt: q('Bảng bốn hàng nghìn, trăm, chục, đơn vị so sánh hai số 4 062 và 4 602, nổi bật chữ số 6 ở hàng chục bằng 60 và hàng trăm bằng 600.', 'Place-value table comparing 4 062 and 4 602, highlighting 6 in the tens as 60 and 6 in the hundreds as 600.'),
            caption: q('Cùng chữ số 6, đứng ở hàng trăm lớn hơn hàng chục.', 'The same digit 6 is worth more in the hundreds than in the tens.') },
          { type: 'chain', title: q('Hàng trống thì ghi 0', 'An empty place is written 0'), items: [
            { svg: picBlocks2005, alt: q('2 khối nghìn, không có tấm trăm, không có thanh chục, 5 khối đơn vị.', '2 thousand cubes, no hundred flats, no ten rods, 5 one-cubes.'),
              text: q('Không có tấm trăm, không có thanh chục.', 'No hundred flats and no ten rods.') },
            { svg: picHouse2005, alt: q('Ngôi nhà: nghìn 2, trăm 0, chục 0, đơn vị 5. Số 2 005.', 'The house: thousands 2, hundreds 0, tens 0, ones 5. The number 2 005.'),
              text: q('Phòng trống vẫn ghi số 0, thành 2 005.', 'Empty rooms still get a 0: 2 005.') },
            { svg: picRead2005, alt: q('2 đọc là hai nghìn, 0 đọc là không trăm, 05 đọc là linh năm.', '2 is read two thousand; the 0 hundreds is said in Vietnamese; 05 is five.'),
              text: q('Đọc “không trăm”, rồi “linh năm”.', 'In Vietnamese we say “zero hundreds”, then “and five”.') },
            { svg: picThreeCards, alt: q('205 có 3 chữ số (sai), 2 005 có 4 chữ số (đúng), 20 005 có 5 chữ số (sai).', '205 has 3 digits (wrong), 2 005 has 4 digits (right), 20 005 has 5 digits (wrong).'),
              text: q('Số có hàng nghìn thì có 4 chữ số: 2 005.', 'A thousands number has 4 digits: 2 005.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hàng trăm là 0 thì khỏi đọc.”** Sai. 3 012 đọc là “ba nghìn không trăm mười hai”.', '**“A 0 in the hundreds is not read.”** In Vietnamese it is: 3 012 is “three thousand, zero hundreds, twelve”.') },
          { type: 'callout', kind: 'tip', text: q('Nhớ cách đọc: 21 là “hai mươi **mốt**”, 15 là “mười **lăm**”, 305 là “ba trăm **linh** năm”.', 'Reading tips in Vietnamese: 21 ends in “mot”, 15 ends in “lam”, and 305 uses “linh” for the empty tens.') },
          { type: 'chain', title: q('So sánh hai số', 'Comparing two numbers'), items: [
            { svg: picDigitsCount, alt: q('999 có 3 chữ số, 1 000 có 4 chữ số. 999 < 1 000.', '999 has 3 digits, 1 000 has 4 digits. 999 < 1 000.'),
              text: q('Số nhiều chữ số hơn thì lớn hơn.', 'More digits means a bigger number.') },
            { svg: picColumns, alt: q('5 099 và 5 100 xếp theo hàng. Hàng nghìn 5 = 5, hàng trăm 0 < 1.', '5 099 and 5 100 in place columns. Thousands 5 = 5, hundreds 0 < 1.'),
              text: q('Cùng 4 chữ số thì so từ hàng nghìn sang phải.', 'Same number of digits: compare from the thousands, left to right.') },
            { svg: picBlocksCompare, alt: q('9 thanh chục và 9 khối đơn vị là 99, ít hơn 1 tấm trăm là 100.', '9 ten rods and 9 ones make 99, less than 1 hundred flat, 100.'),
              text: q('Nhiều số 9 vẫn ít hơn 1 trăm.', 'Lots of nines are still less than 1 hundred.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“5 099 lớn hơn 5 100 vì có nhiều chữ số 9.”** Sai. Hàng nghìn bằng nhau, hàng trăm 0 < 1, nên 5 099 < 5 100.', '**“5 099 is bigger than 5 100 because it has more nines.”** No. The thousands are equal, and in the hundreds 0 < 1, so 5 099 < 5 100.') },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: q('3 870 và 3 807, số nào lớn hơn?', 'Which is bigger: 3 870 or 3 807?'),
            options: [
              { text: q('3 870', '3 870'), correct: true, feedback: q('Đúng. Hàng nghìn, hàng trăm bằng nhau. Hàng chục 7 > 0.', 'Right. Thousands and hundreds are equal. In the tens, 7 > 0.') },
              { text: q('3 807', '3 807'), feedback: q('Chữ số 7 ở cuối chỉ là 7 đơn vị. Con so hàng chục trước, 7 chục lớn hơn 0 chục.', 'The 7 at the end is only 7 ones. Compare the tens first: 7 tens beat 0 tens.') },
              { text: q('Bằng nhau', 'They are equal'), feedback: q('Cùng các chữ số nhưng đứng ở hàng khác nhau, nên giá trị khác nhau.', 'Same digits, but in different places, so the values are different.') }
            ],
            explain: q('So từ trái sang phải. Hàng đầu tiên khác nhau quyết định số nào lớn hơn.', 'Compare from left to right. The first place that differs decides.') } },
          { type: 'chain', title: q('Làm tròn số', 'Rounding'), items: [
            { svg: picFullLine, alt: q('Tia số từ 0 đến 10 000 có vạch mỗi nghìn. 4 350 nằm giữa 4 000 và 5 000.', 'A number line from 0 to 10 000 with a mark at every thousand. 4 350 is between 4 000 and 5 000.'),
              text: q('4 350 nằm giữa 4 000 và 5 000.', '4 350 is between 4 000 and 5 000.') },
            { svg: picZoom, alt: q('Phóng to đoạn 4 300 đến 4 400. 4 350 nằm đúng vạch giữa.', 'Zoom in on 4 300 to 4 400. 4 350 is right on the middle mark.'),
              text: q('Phóng to lên, 4 350 ở chính giữa 4 300 và 4 400.', 'Zoom in: 4 350 is exactly halfway between 4 300 and 4 400.') },
            { svg: picRoundUp, alt: q('Mũi tên từ 4 350 sang 4 400. Ở giữa thì làm tròn lên.', 'An arrow from 4 350 to 4 400. Halfway rounds up.'),
              text: q('Ở chính giữa thì làm tròn lên thành 4 400.', 'Halfway rounds up: 4 400.') },
            { svg: picRule, alt: q('Ở số 4 350, chữ số hàng chục là 5. Từ 0 đến 4 thì làm tròn xuống, từ 5 đến 9 thì làm tròn lên.', 'In 4 350 the tens digit is 5. Digits 0 to 4 round down; 5 to 9 round up.'),
              text: q('Chữ số hàng chục từ 5 trở lên thì làm tròn lên.', 'A tens digit of 5 or more rounds up.') },
            { svg: picTens, alt: q('Khi làm tròn đến hàng chục, 4 347 nằm giữa 4 340 và 4 350, gần 4 350 hơn.', 'Rounding to tens: 4 347 is between 4 340 and 4 350, nearer to 4 350.'),
              text: q('Đến hàng chục thì nhìn hàng đơn vị, 4 347 thành 4 350.', 'For tens, look at the ones: 4 347 becomes 4 350.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Làm tròn 4 350 đến hàng trăm được 4 300.”** Sai. Chữ số hàng chục là 5 nên phải làm tròn lên thành 4 400.', '**“4 350 rounded to the nearest hundred is 4 300.”** No. The tens digit is 5, so it rounds up: 4 400.') },
          { type: 'check', question: { id: 'c-round', type: 'mcq',
            prompt: q('Làm tròn 2 961 đến hàng trăm thì được số nào?', 'Round 2 961 to the nearest hundred. What do you get?'),
            options: [
              { text: q('3 000', '3 000'), correct: true, feedback: q('Đúng. Hàng chục là 6, nên làm tròn lên. 2 900 thêm 1 trăm là 3 000.', 'Yes. The tens digit is 6, so round up. 2 900 plus 1 hundred is 3 000.') },
              { text: q('2 900', '2 900'), feedback: q('Hàng chục là 6, từ 5 trở lên phải làm tròn lên, không phải xuống.', 'The tens digit is 6. 5 or more rounds up, not down.') },
              { text: q('2 960', '2 960'), feedback: q('2 960 là làm tròn đến hàng chục. Câu này hỏi đến hàng trăm.', '2 960 is rounding to the nearest ten. This asks for the nearest hundred.') }
            ],
            explain: q('Làm tròn đến hàng trăm thì nhìn chữ số hàng chục. Từ 5 trở lên làm tròn lên, bé hơn 5 làm tròn xuống.', 'To the nearest hundred: look at the tens digit. 5 or more goes up, less than 5 goes down.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ quanh số 10 000. Bốn ô: 10 thanh chục đổi 1 tấm trăm; số 5 327 mỗi hàng một chữ số; 5 099 < 5 100 so từ hàng nghìn; 4 350 làm tròn lên 4 400.', 'A map around 10 000. Four boxes: 10 ten rods trade for 1 hundred flat; 5 327 with one digit per place; 5 099 < 5 100, compare from the left; 4 350 rounds up to 4 400.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-ops-10000', note: q('Ở bài sau, cộng trừ có nhớ chính là đổi 10 khối nhỏ lấy 1 khối lớn.', 'Next lesson: carrying when you add is trading 10 small blocks for 1 big one.') },
          { lesson: 'm4-big-numbers', note: q('Lên lớp 4, con học thêm hàng chục nghìn, trăm nghìn, vẫn theo cách mười đổi một.', 'Grade 4: more places (ten thousands, hundred thousands), still ten make one.') }
        ],
        keyPoints: [
          { svg: picTenTens, alt: q('10 thanh chục thành 1 tấm trăm.', '10 ten rods make 1 hundred flat.'), text: q('10 khối nhỏ đổi 1 khối lớn.', '10 small blocks make 1 big one.') },
          { svg: picHouse5327, alt: q('Ngôi nhà 4 phòng ghi 5 327.', 'The 4-room house showing 5 327.'), text: q('Mỗi hàng ghi một chữ số.', 'Each place holds one digit.') },
          { svg: picHouse2005, alt: q('Ngôi nhà ghi 2 005, hai phòng giữa là 0.', 'The house showing 2 005, with 0 in the two middle rooms.'), text: q('Hàng trống vẫn ghi 0.', 'An empty place still gets a 0.') },
          { svg: picColumns, alt: q('5 099 và 5 100 so theo cột, hàng trăm 0 < 1.', '5 099 and 5 100 compared by columns, hundreds 0 < 1.'), text: q('So từ hàng nghìn sang phải.', 'Compare from the thousands, left to right.') },
          { svg: picRoundUp, alt: q('4 350 làm tròn lên 4 400.', '4 350 rounds up to 4 400.'), text: q('Từ 5 trở lên thì làm tròn lên.', '5 or more: round up.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-read', type: 'mcq', kind: 'explain',
            prompt: q('Số 1 015 đọc là gì?', 'How is 1 015 read in Vietnamese?'),
            options: [
              { text: q('một nghìn không trăm mười lăm', 'one thousand, zero hundreds, fifteen'), correct: true, feedback: q('Đúng. Hàng trăm là 0 vẫn đọc “không trăm”, và 15 là “mười lăm”.', 'Right. A 0 hundreds is still said, and 15 is “muoi lam”.') },
              { text: q('một nghìn mười lăm', 'one thousand fifteen'), feedback: q('Thiếu “không trăm”. Sau “nghìn”, hàng trăm là 0 vẫn phải đọc.', '“Zero hundreds” is missing. After “thousand”, a 0 hundreds must still be said in Vietnamese.') },
              { text: q('một nghìn không trăm mười năm', 'one thousand, zero hundreds, ten five'), feedback: q('Số 5 đứng sau “mười” đọc là “lăm”: mười lăm.', 'In Vietnamese, a 5 after “ten” is said “lam”: “muoi lam”.') }
            ],
            explain: q('Đọc số có bốn chữ số từ hàng nghìn, rồi hàng trăm (kể cả “không trăm”), đến hàng chục và đơn vị.', 'A four-digit number: read the thousands, then the hundreds (even zero hundreds), then tens and ones.') },

          { id: 'p-write', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nghe “hai nghìn không trăm linh năm” và viết 205. Lan sai ở đâu?', 'Lan hears “two thousand five” and writes 205. What went wrong?'),
            options: [
              { text: q('Chữ số 2 phải ở hàng nghìn, viết là 2 005', 'The 2 must be in the thousands: 2 005'), correct: true, feedback: q('Đúng. 205 là “hai trăm linh năm”. Số nghìn cần 4 chữ số, nên hàng trăm, hàng chục ghi 0.', 'Yes. 205 is two hundred five. A thousands number needs 4 digits, so the hundreds and tens get 0.') },
              { text: q('Lan đúng, vì chữ số 0 không cần viết', 'Lan is right: skip the zeros'), feedback: q('Bỏ chữ số 0 thì số 2 tụt xuống hàng trăm. 205 chỉ là hai trăm linh năm.', 'Drop the zeros and the 2 slides down to the hundreds. 205 is just two hundred five.') },
              { text: q('Phải viết 20 005 cho đủ các số 0', 'It should be 20 005, with all the zeros'), feedback: q('20 005 có 5 chữ số, là hai mươi nghìn. Hai nghìn chỉ có 4 chữ số.', '20 005 has 5 digits: twenty thousand. Two thousand has only 4 digits.') }
            ],
            explain: q('Mỗi hàng một chữ số. Hàng nào trống thì ghi 0 để giữ chỗ.', 'One digit per place. An empty place gets a 0 to hold its spot.') },

          { id: 'p-expand', type: 'mcq', kind: 'explain',
            prompt: q('7 000 + 40 + 3 là số nào?', 'Which number is 7 000 + 40 + 3?'),
            options: [
              { text: q('7 043', '7 043'), correct: true, feedback: q('Đúng. 7 nghìn, 0 trăm, 4 chục, 3 đơn vị. Hàng trăm trống nên ghi 0.', 'Right. 7 thousands, 0 hundreds, 4 tens, 3 ones. The hundreds are empty, so write 0.') },
              { text: q('7 430', '7 430'), feedback: q('7 430 có 4 trăm và 3 chục. Nhưng tổng chỉ có 40, tức 4 chục.', '7 430 has 4 hundreds and 3 tens. But the sum has only 40, that is 4 tens.') },
              { text: q('743', '743'), feedback: q('743 chỉ là bảy trăm bốn mươi ba. Thiếu chữ số 0 ở hàng trăm.', '743 is just seven hundred forty-three. The 0 in the hundreds is missing.') }
            ],
            explain: q('Đặt từng phần vào đúng hàng. Hàng không có phần nào thì ghi 0.', 'Put each part in its place. A place with no part gets 0.') },

          { id: 'p-compare', type: 'mcq', kind: 'explain',
            prompt: q('Nam nói: “5 099 > 5 100 vì có nhiều chữ số 9”. Con thấy sao?', 'Nam says: “5 099 > 5 100 because it has more nines.” What do you think?'),
            options: [
              { text: q('Sai, vì hàng trăm 0 < 1', 'Wrong, because in the hundreds 0 < 1'), correct: true, feedback: q('Đúng. Hàng nghìn bằng nhau, còn hàng trăm 0 < 1 nên 5 099 < 5 100.', 'Right. The thousands are equal. In the hundreds 0 < 1, so 5 099 < 5 100.') },
              { text: q('Nam đúng, vì 9 lớn hơn 1', 'Nam is right: 9 is bigger than 1'), feedback: q('Chữ số 9 ở hàng chục, đơn vị. Con phải so hàng trăm trước.', 'The nines are in the tens and ones. The hundreds must be compared first.') },
              { text: q('Sai, vì 5 100 nhiều chữ số hơn', 'Wrong, because 5 100 has more digits'), feedback: q('Hai số đều có 4 chữ số. Con hãy so sánh chữ số ở hàng trăm của hai số nhé.', 'Both numbers have 4 digits. Compare the hundreds digits of the two numbers.') }
            ],
            explain: q('Cùng số chữ số thì so từng hàng từ trái sang phải.', 'Same number of digits: compare place by place from the left.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các số từ bé đến lớn.', 'Put the numbers in order, smallest first.'),
            items: [
              { text: q('999', '999') },
              { text: q('1 009', '1 009') },
              { text: q('1 090', '1 090') },
              { text: q('1 900', '1 900') },
              { text: q('9 001', '9 001') }
            ],
            wrongFeedback: q('Số 3 chữ số đứng đầu. Các số 4 chữ số thì so hàng nghìn, rồi hàng trăm, rồi hàng chục.', 'The 3-digit number comes first. For the 4-digit ones, compare thousands, then hundreds, then tens.'),
            explain: q('999 ít chữ số nhất. 1 009, 1 090, 1 900 cùng hàng nghìn, nên so hàng trăm rồi hàng chục.', '999 has the fewest digits. 1 009, 1 090 and 1 900 share the thousands, so compare hundreds, then tens.') },

          { id: 'p-round-sort', type: 'classify', kind: 'explain',
            prompt: q('Làm tròn đến hàng trăm, mỗi số thành số nào?', 'Round to the nearest hundred. Where does each number go?'),
            buckets: [ { id: 'down', label: q('4 300', '4 300') }, { id: 'up', label: q('4 400', '4 400') } ],
            items: [
              { text: q('4 320', '4 320'), bucket: 'down', feedback: q('Hàng chục là 2, bé hơn 5 nên làm tròn xuống 4 300.', 'Tens digit 2 is less than 5: round down to 4 300.') },
              { text: q('4 349', '4 349'), bucket: 'down', feedback: q('Hàng chục là 4, bé hơn 5 nên làm tròn xuống 4 300. Không xét chữ số 9 ở hàng đơn vị.', 'Tens digit 4 is less than 5: round down to 4 300. The 9 in the ones does not count here.') },
              { text: q('4 350', '4 350'), bucket: 'up', feedback: q('Hàng chục là 5, đúng chính giữa nên làm tròn lên 4 400.', 'Tens digit 5, exactly halfway: round up to 4 400.') },
              { text: q('4 381', '4 381'), bucket: 'up', feedback: q('Hàng chục là 8 nên làm tròn lên 4 400.', 'Tens digit 8: round up to 4 400.') },
              { text: q('4 301', '4 301'), bucket: 'down', feedback: q('Hàng chục là 0 nên gần 4 300 hơn.', 'Tens digit 0: nearer to 4 300.') },
              { text: q('4 399', '4 399'), bucket: 'up', feedback: q('Hàng chục là 9 nên làm tròn lên 4 400.', 'Tens digit 9: round up to 4 400.') }
            ],
            explain: q('Làm tròn đến hàng trăm thì chỉ nhìn chữ số hàng chục, từ 0 đến 4 làm tròn xuống, từ 5 đến 9 làm tròn lên.', 'Rounding to hundreds looks only at the tens digit: 0 to 4 go down, 5 to 9 go up.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Có 3 999. Nếu thêm 1 đơn vị nữa thì được số nào?', 'You have 3 999. What if you add 1 more one?'),
            options: [
              { text: q('4 000', '4 000'), correct: true, feedback: q('Đúng. Đơn vị đủ 10 đổi 1 chục, chục đủ 10 đổi 1 trăm, trăm đủ 10 đổi 1 nghìn.', 'Yes. 10 ones make a ten, 10 tens make a hundred, 10 hundreds make a thousand.') },
              { text: q('3 990', '3 990'), feedback: q('Hàng đơn vị thành 0 nhưng quên đổi 10 đơn vị lên hàng chục. Thêm vào thì số không thể nhỏ đi.', 'The ones became 0, but the 10 ones were not traded up. Adding cannot make a number smaller.') },
              { text: q('10 000', '10 000'), feedback: q('10 000 là 9 999 thêm 1. Con đếm tiếp một số từ 3 999 nhé.', '10 000 is 1 more than 9 999. Count on one from 3 999.') }
            ],
            explain: q('Hàng nào đủ 10 thì đổi lên hàng trên. Có thể đổi liền mấy lần.', 'Any place that reaches 10 trades up. It can happen several times in a row.') },

          { id: 'p-round-tens', type: 'numeric', kind: 'compute',
            prompt: q('Làm tròn 6 284 đến hàng chục.', 'Round 6 284 to the nearest ten.'),
            answer: 6280, tolerance: 0,
            commonErrors: [
              { value: 6290, feedback: q('Hàng đơn vị là 4, bé hơn 5, nên làm tròn xuống, không lên.', 'The ones digit is 4, less than 5, so round down, not up.') },
              { value: 6300, feedback: q('6 300 là làm tròn đến hàng trăm. Câu này hỏi đến hàng chục.', '6 300 is rounding to the nearest hundred. This asks for the nearest ten.') }
            ],
            wrongFeedback: q('6 284 nằm giữa 6 280 và 6 290. Con nhìn chữ số hàng đơn vị nhé.', '6 284 is between 6 280 and 6 290. Look at the ones digit.'),
            explain: q('Hàng đơn vị là 4, bé hơn 5, nên 6 284 làm tròn xuống thành 6 280.', 'The ones digit is 4, less than 5, so 6 284 rounds down to 6 280.') }
        ]
      },

      apply: {
        intro: q('Số có bốn chữ số có ở khắp nơi: tiền, số bước chân, số học sinh.', 'Four-digit numbers are everywhere: money, steps, the number of pupils.'),
        figure: { svg: figNotes,
          alt: q('5 tờ 1 000 đồng xếp một hàng, bằng 5 000 đồng (hình vẽ đơn giản).', 'Five 1 000 dong notes in a row make 5 000 dong (simple drawing).'),
          caption: q('5 tờ 1 000 đồng là 5 000 đồng.', 'Five 1 000 dong notes make 5 000 dong.') },
        questions: [
          { id: 'a-money', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối mệnh giá tiền với cấu tạo hàng nghìn và chục nghìn\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài Tiền Việt Nam</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Money lesson</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">1 tờ 10 000 đồng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">1 note of 10 000 dong</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Đổi sang các tờ 1 000 đồng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Change into 1 000 dong notes</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Cấu tạo số đến 10 000</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Place value to 10 000</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">10 nghìn = ? × 1 nghìn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">10 thousand = ? × 1 thousand</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Đổi 10 000 ra các tờ 1 000</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Change 10 000 into 1 000 notes</text></g></svg>", alt: {"vi":"Sơ đồ đổi một tờ 10 000 đồng sang các tờ 1 000 đồng, gắn với cấu tạo số đến 10 000.","en":"Diagram changing one 10 000 dong note into 1 000 dong notes, linked to place value to 10 000."} },
            prompt: q('Mẹ đổi 1 tờ 10 000 đồng lấy các tờ 1 000 đồng. Mẹ được mấy tờ?', 'Mum changes one 10 000 dong note into 1 000 dong notes. How many notes does she get?'),
            options: [
              { text: q('10 tờ', '10 notes'), correct: true, feedback: q('Đúng. 10 nghìn là 10 000, nên đổi được 10 tờ 1 000 đồng.', 'Right. 10 thousands is 10 000, so she gets ten 1 000 dong notes.') },
              { text: q('100 tờ', '100 notes'), feedback: q('100 tờ 1 000 đồng là 100 nghìn đồng, nhiều quá. Con đếm xem mấy nghìn bằng 10 000 nhé.', '100 notes of 1 000 dong make 100 thousand dong, far too much. Count how many thousands make 10 000.') },
              { text: q('1 000 tờ', '1 000 notes'), feedback: q('Con nhầm số tờ với mệnh giá rồi. Con tính xem mấy tờ 1 000 đồng bằng 10 000 nhé.', 'You mixed up the note count and value. Work out how many 1 000-dong notes make 10 000.') }
            ],
            explain: q('10 nghìn = 10 000. Mười cái 1 000 gộp lại là mười nghìn.', '10 thousands = 10 000. Ten lots of 1 000 make ten thousand.') },

          { id: 'a-steps', type: 'mcq', kind: 'real-world',
            prompt: q('Hôm qua con đi 4 095 bước, hôm nay 4 509 bước. Hôm nào đi nhiều hơn?', 'Yesterday you walked 4 095 steps, today 4 509. Which day had more steps?'),
            options: [
              { text: q('Hôm nay', 'Today'), correct: true, feedback: q('Đúng. Hàng nghìn bằng nhau, hàng trăm 5 > 0, nên 4 509 > 4 095.', 'Right. The thousands are equal; in the hundreds 5 > 0, so 4 509 > 4 095.') },
              { text: q('Hôm qua, vì có số 9 lớn', 'Yesterday, it has a big 9'), feedback: q('Số 9 ở hàng chục. Con so hàng trăm trước: 0 trăm ít hơn 5 trăm.', 'The 9 is in the tens. Compare the hundreds first: 0 hundreds is less than 5 hundreds.') },
              { text: q('Bằng nhau, cùng chữ số', 'The same, same digits'), feedback: q('Cùng các chữ số 4, 0, 5, 9 nhưng xếp khác hàng, nên hai số khác nhau.', 'Same digits 4, 0, 5, 9, but in different places, so the numbers differ.') }
            ],
            explain: q('So từ hàng nghìn sang phải. Hàng khác nhau đầu tiên quyết định.', 'Compare from the thousands to the right. The first different place decides.') },
          { id: 'm3-n10k-apply-steps-more', type: 'mcq', kind: 'real-world',
            prompt: q('Hôm qua con đi 4 095 bước. Hôm nay đi nhiều hơn hôm qua 300 bước. Hôm nay đi bao nhiêu bước?', 'Yesterday you walked 4 095 steps. Today you walked 300 more steps. How many steps today?'),
            figure: { svg: picStepsMore, alt: q('Hàng trên ghi bốn ô chữ số 4 0 9 5, bên cạnh có mũi tên cộng 300 trỏ xuống hàng dưới gồm bốn ô dấu hỏi.', 'Top row shows digits 4 0 9 5 with a + 300 arrow pointing down to four question-mark boxes below.') },
            options: [
              { text: q('4 395 bước', '4 395 steps'), correct: true, feedback: q('Đúng rồi. Thêm 300 là tăng 3 ở hàng trăm: 0 trăm thành 3 trăm, được 4 395 bước.', 'Right. Adding 300 increases the hundreds by 3: 0 hundreds becomes 3 hundreds, giving 4 395 steps.') },
              { text: q('4 098 bước', '4 098 steps'), feedback: q('Chưa đúng. Con đã cộng 3 vào hàng đơn vị. 300 là 3 trăm, cần cộng vào hàng trăm.', 'Not yet. You added 3 to the ones. 300 is 3 hundreds, so add it to the hundreds place.') },
              { text: q('7 095 bước', '7 095 steps'), feedback: q('Chưa đúng. Con đã cộng 3 vào hàng nghìn. 300 là 3 trăm, hàng nghìn vẫn giữ là 4.', 'Not yet. You added 3 to the thousands. 300 is 3 hundreds, so the thousands digit stays 4.') }
            ],
            explain: q('4 095 + 300 = 4 395. Cộng 300 chỉ làm hàng trăm tăng thêm 3, các hàng khác giữ nguyên.', '4 095 + 300 = 4 395. Adding 300 raises only the hundreds digit by 3 while other digits stay.') },

          { id: 'a-school', type: 'numeric', kind: 'real-world',
            prompt: q('Trường con có 1 847 học sinh. Làm tròn đến hàng trăm thì khoảng bao nhiêu học sinh?', 'Your school has 1 847 pupils. Rounded to the nearest hundred, about how many is that?'),
            answer: 1800, tolerance: 0,
            unit: q('học sinh', 'pupils'),
            commonErrors: [
              { value: 1900, feedback: q('Con đang nhìn số 7 ở hàng đơn vị. Làm tròn đến hàng trăm phải nhìn hàng chục là 4, bé hơn 5.', 'You looked at the 7 in the ones. For hundreds, look at the tens: 4, less than 5.') },
              { value: 1850, feedback: q('1 850 là làm tròn đến hàng chục. Câu này hỏi đến hàng trăm.', '1 850 is rounding to the nearest ten. This asks for the nearest hundred.') },
              { value: 2000, feedback: q('2 000 là làm tròn đến hàng nghìn. Hàng trăm thì 1 847 ở giữa 1 800 và 1 900.', '2 000 is rounding to thousands. For hundreds, 1 847 is between 1 800 and 1 900.') }
            ],
            wrongFeedback: q('1 847 nằm giữa 1 800 và 1 900. Con nhìn chữ số hàng chục.', '1 847 is between 1 800 and 1 900. Look at the tens digit.'),
            explain: q('Hàng chục là 4, bé hơn 5 nên làm tròn xuống còn khoảng 1 800 học sinh.', 'The tens digit is 4, less than 5, so round down: about 1 800 pupils.') },
          { id: 'm3-n10k-apply-trees-compare', type: 'mcq', kind: 'real-world',
            prompt: q('Ba trường trồng được 3 480 cây, 3 408 cây và 3 840 cây. Trường nào trồng nhiều nhất?', 'Three schools planted 3 480, 3 408 and 3 840 trees. Which school planted the most trees?'),
            figure: { svg: picTrees, alt: q('Ba thẻ số ghi 3 480, 3 408 và 3 840 dưới tiêu đề số cây trồng.', 'Three cards showing 3 480, 3 408, and 3 840 under the title Trees planted.') },
            options: [
              { text: q('Trường trồng 3 840 cây', 'The school with 3 840 trees'), correct: true, feedback: q('Đúng rồi. Cả ba số đều có 3 nghìn, nhưng 3 840 có 8 trăm, lớn hơn 4 trăm.', 'Right. All three have 3 thousands, but 3 840 has 8 hundreds, more than 4 hundreds.') },
              { text: q('Trường trồng 3 480 cây', 'The school with 3 480 trees'), feedback: q('Chưa đúng. Số 3 480 có 4 trăm, con hãy tìm số có chữ số hàng trăm lớn hơn nhé.', 'Not quite. 3 480 has 4 hundreds, so look for the number with a larger hundreds digit.') },
              { text: q('Trường trồng 3 408 cây', 'The school with 3 408 trees'), feedback: q('Chưa đúng. Con đừng nhìn chữ số cuối. So từ hàng nghìn: 3 408 có 4 trăm, 0 chục, là số bé nhất.', 'Not yet. Do not look at the last digit. Compare from the thousands: 3 408 has 4 hundreds and 0 tens, the smallest.') }
            ],
            explain: q('So từ hàng nghìn sang phải: 3 408 < 3 480 < 3 840.', 'Compare from the thousands left to right: 3 408 < 3 480 < 3 840.') }
        ],
        mission: q('Con tìm 3 số có bốn chữ số ở nhà (trên lịch, hoá đơn, vỏ hộp). Đọc to từng số cho bố mẹ nghe, rồi làm tròn đến hàng trăm.', 'Find 3 four-digit numbers at home (on a calendar, a bill, a box). Read each one aloud to your parents, then round it to the nearest hundred.')
      },

      review: {
        cards: [
          { id: 'ten-make-one', front: q('10 trăm bằng mấy? Vì sao?', 'What do 10 hundreds make? Why?'),
            back: q('10 trăm = 1 nghìn = 1 000. Mười khối nhỏ đổi được một khối lớn.', '10 hundreds = 1 thousand = 1 000. Ten small blocks trade for one bigger block.'),
            figure: { svg: picTenHundreds, alt: q('10 tấm trăm thành 1 khối nghìn.', '10 hundred flats make 1 thousand cube.') } },
          { id: 'zero-holds', front: q('Vì sao 2 005 phải có hai chữ số 0?', 'Why does 2 005 need two zeros?'),
            back: q('Hàng trăm và hàng chục trống. Chữ số 0 giữ chỗ để số 2 đứng đúng hàng nghìn.', 'The hundreds and tens are empty. The zeros hold their spots so the 2 stays in the thousands.') },
          { id: 'read-1015', front: q('Đọc số 1 015 thế nào?', 'How do you read 1 015 in Vietnamese?'),
            back: q('Một nghìn không trăm mười lăm. Hàng trăm là 0 vẫn đọc “không trăm”.', 'One thousand, zero hundreds, fifteen. In Vietnamese a 0 hundreds is still said.') },
          { id: 'compare', front: q('5 099 và 5 100, số nào lớn hơn? Vì sao?', 'Which is bigger, 5 099 or 5 100? Why?'),
            back: q('5 100 lớn hơn. Hàng nghìn bằng nhau, hàng trăm 1 > 0.', '5 100. The thousands are equal, and in the hundreds 1 > 0.') },
          { id: 'round-mid', front: q('Làm tròn 4 350 đến hàng trăm được số nào?', 'What is 4 350 rounded to the nearest hundred?'),
            back: q('4 400. Chữ số hàng chục là 5, nên làm tròn lên.', '4 400. The tens digit is 5, so it rounds up.'),
            figure: { svg: picRoundUp, alt: q('4 350 trên tia số, mũi tên sang 4 400.', '4 350 on the number line, arrow to 4 400.') } },
          { id: 'after-9999', front: q('Số liền sau 9 999 là số nào?', 'What number comes right after 9 999?'),
            back: q('10 000, đọc là mười nghìn. Đó là số bé nhất có năm chữ số.', '10 000, ten thousand. It is the smallest five-digit number.') },
          { id: 'next-lesson', front: q('Đổi 10 đơn vị lấy 1 chục giúp gì khi cộng?', 'How does trading 10 ones for 1 ten help when adding?'),
            back: q('Hàng nào cộng lại đủ 10 thì đổi 1 sang hàng trên. Đó chính là “nhớ 1”.', 'When a place adds up to 10 or more, trade 1 to the next place. That is “carrying 1”.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-numbers-10000", {
 "figures": {
  "p-read": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"18\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"56\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nghìn</text><text class=\"en en-swap\" x=\"56\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"80\" lengthAdjust=\"spacingAndGlyphs\">Thousands</text></g><rect x=\"8\" y=\"62\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"56\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">1</text><rect x=\"104\" y=\"18\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"152\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trăm</text><text class=\"en en-swap\" x=\"152\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"78\" lengthAdjust=\"spacingAndGlyphs\">Hundreds</text></g><rect x=\"104\" y=\"62\" width=\"96\" height=\"58\" fill=\"#ffedd5\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"152\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">0</text><rect x=\"200\" y=\"18\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"248\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"en en-swap\" x=\"248\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tens</text></g><rect x=\"200\" y=\"62\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"248\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">1</text><rect x=\"296\" y=\"18\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"344\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đv</text><text class=\"en en-swap\" x=\"344\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ones</text></g><rect x=\"296\" y=\"62\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"344\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">5</text><rect x=\"76\" y=\"140\" width=\"248\" height=\"54\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đọc số này thế nào?</text><text class=\"en\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">How do you read this?</text></g></svg>",
   "alt": {
    "vi": "Bảng 4 hàng của số 1 015 với chữ số 0 nổi bật",
    "en": "4-place table for 1 015 highlighting 0"
   }
  },
  "p-write": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"14\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"56\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nghìn</text><text class=\"en en-swap\" x=\"56\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"80\" lengthAdjust=\"spacingAndGlyphs\">Thousands</text></g><rect x=\"8\" y=\"58\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"56\" y=\"98\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"104\" y=\"14\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"152\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trăm</text><text class=\"en en-swap\" x=\"152\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"78\" lengthAdjust=\"spacingAndGlyphs\">Hundreds</text></g><rect x=\"104\" y=\"58\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"152\" y=\"98\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"200\" y=\"14\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"248\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"en en-swap\" x=\"248\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tens</text></g><rect x=\"200\" y=\"58\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"248\" y=\"98\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"296\" y=\"14\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"344\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đv</text><text class=\"en en-swap\" x=\"344\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ones</text></g><rect x=\"296\" y=\"58\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"344\" y=\"98\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"10\" y=\"130\" width=\"128\" height=\"72\" rx=\"10\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"74\" y=\"158\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">Lan viết:</text><text class=\"en en-swap\" x=\"74\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Lan wrote:</text></g><text x=\"74\" y=\"190\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">205</text><rect x=\"144\" y=\"130\" width=\"194\" height=\"72\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"241\" y=\"160\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">Hai nghìn không</text><text class=\"en en-swap\" x=\"241\" y=\"160\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">Two thousand</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"241\" y=\"188\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">trăm linh năm</text><text class=\"en en-swap\" x=\"241\" y=\"188\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">five</text></g><circle cx=\"366\" cy=\"166\" r=\"22\" fill=\"#ea580c\"/><text x=\"366\" y=\"175\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Bảng 4 hàng và bài Lan viết 205 cho 2 005",
    "en": "4-place table with Lan writing 205 for 2 005"
   }
  },
  "p-expand": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"26\" y=\"34\" width=\"108\" height=\"56\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"80\" y=\"70\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">7 000</text><rect x=\"156\" y=\"34\" width=\"88\" height=\"56\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"70\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">40</text><rect x=\"266\" y=\"34\" width=\"88\" height=\"56\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"310\" y=\"70\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">3</text><line x1=\"200\" y1=\"98\" x2=\"200\" y2=\"126\" stroke=\"#1e293b\" stroke-width=\"3\"/><polygon points=\"200,134 196.4,126 203.6,126\" fill=\"#1e293b\"/><rect x=\"114\" y=\"140\" width=\"172\" height=\"54\" rx=\"12\" fill=\"#fff\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Ba thẻ 7 000, 40, 3 gộp vào số 4 chữ số",
    "en": "Three cards 7 000, 40, 3 combining into 4-digit number"
   }
  },
  "p-compare": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"70\" y=\"34\" width=\"200\" height=\"148\" rx=\"14\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><rect x=\"134\" y=\"42\" width=\"38\" height=\"132\" rx=\"6\" fill=\"#ffedd5\"/><text x=\"115\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">5</text><text x=\"153\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">0</text><text x=\"191\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">9</text><text x=\"229\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">9</text><text x=\"115\" y=\"152\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">5</text><text x=\"153\" y=\"152\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">1</text><text x=\"191\" y=\"152\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">0</text><text x=\"229\" y=\"152\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">0</text><circle cx=\"328\" cy=\"108\" r=\"26\" fill=\"#ea580c\"/><text x=\"328\" y=\"118\" text-anchor=\"middle\" font-size=\"33\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "So sánh thẳng cột 5 099 và 5 100 tại hàng trăm",
    "en": "Vertical compare of 5 099 and 5 100 at hundreds"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"30\" y=\"68\" width=\"144\" height=\"84\" rx=\"12\" fill=\"#1e293b\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"102\" y=\"120\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fde047\">3 999</text><line x1=\"184\" y1=\"110\" x2=\"232\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"240,110 232,113.6 232,106.4\" fill=\"#ea580c\"/><text x=\"212\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">+ 1</text><rect x=\"250\" y=\"68\" width=\"120\" height=\"84\" rx=\"12\" fill=\"#fff\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><text x=\"310\" y=\"120\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Đồng hồ số 3 999 cộng thêm 1",
    "en": "Counter 3 999 plus 1"
   }
  },
  "p-round-tens": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><line x1=\"40\" y1=\"128\" x2=\"360\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"114\" x2=\"54\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"200\" y1=\"116\" x2=\"200\" y2=\"140\" stroke=\"#475569\" stroke-width=\"2.5\"/><line x1=\"346\" y1=\"114\" x2=\"346\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"54\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">6 280</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">6 285</text><text x=\"346\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">6 290</text><circle cx=\"171\" cy=\"128\" r=\"9\" fill=\"#dc2626\"/><text x=\"171\" y=\"94\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">6 284</text><circle cx=\"344\" cy=\"46\" r=\"20\" fill=\"#ea580c\"/><text x=\"344\" y=\"54\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Tia số 6 280 đến 6 290 với chấm đỏ tại 6 284",
    "en": "Number line 6 280 to 6 290 with dot at 6 284"
   }
  },
  "a-steps": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"42\" width=\"148\" height=\"134\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"94\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hôm qua</text><text class=\"en\" x=\"94\" y=\"95\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Yesterday</text></g><text x=\"94\" y=\"124\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">4 095</text><g class=\"bi-svg\"><text class=\"vi\" x=\"94\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">bước</text><text class=\"en en-swap\" x=\"94\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">steps</text></g><circle cx=\"200\" cy=\"109\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text><rect x=\"232\" y=\"42\" width=\"148\" height=\"134\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hôm nay</text><text class=\"en\" x=\"306\" y=\"95\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Today</text></g><text x=\"306\" y=\"124\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">4 509</text><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">bước</text><text class=\"en en-swap\" x=\"306\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">steps</text></g></svg>",
   "alt": {
    "vi": "Hai đồng hồ bước chân 4 095 và 4 509",
    "en": "Two step counters 4 095 and 4 509"
   }
  }
 },
 "prompts": {
  "p-write": "Lan nghe hai nghìn không trăm linh năm và viết 205. Lan sai ở đâu?"
 },
 "optionPics": {
  "p-expand": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">7 043</text></svg>",
    "alt": {
     "vi": "Thẻ số 7 043",
     "en": "Card 7 043"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">743</text></svg>",
    "alt": {
     "vi": "Thẻ số 743",
     "en": "Card 743"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">7 403</text></svg>",
    "alt": {
     "vi": "Thẻ số 7 403",
     "en": "Card 7 403"
    }
   }
  ]
 },
 "cards": {
  "zero-holds": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"18\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"56\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nghìn</text><text class=\"en en-swap\" x=\"56\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"80\" lengthAdjust=\"spacingAndGlyphs\">Thousands</text></g><rect x=\"8\" y=\"62\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"56\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">2</text><rect x=\"104\" y=\"18\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"152\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trăm</text><text class=\"en en-swap\" x=\"152\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"78\" lengthAdjust=\"spacingAndGlyphs\">Hundreds</text></g><rect x=\"104\" y=\"62\" width=\"96\" height=\"58\" fill=\"#ffedd5\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"152\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">0</text><rect x=\"200\" y=\"18\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"248\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"en en-swap\" x=\"248\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tens</text></g><rect x=\"200\" y=\"62\" width=\"96\" height=\"58\" fill=\"#ffedd5\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"248\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">0</text><rect x=\"296\" y=\"18\" width=\"96\" height=\"44\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"344\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đv</text><text class=\"en en-swap\" x=\"344\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ones</text></g><rect x=\"296\" y=\"62\" width=\"96\" height=\"58\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"344\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">5</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"164\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Số 0 giữ chỗ hàng trống</text><text class=\"en\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Zero holds empty hundreds and tens</text></g></svg>",
   "alt": {
    "vi": "Số 2 005 với hai số 0 giữ chỗ hàng trăm và chục",
    "en": "Number 2 005 with zeros holding hundreds and tens"
   }
  },
  "compare": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"150\" y=\"24\" width=\"46\" height=\"106\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"120\" y=\"66\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">5</text><text x=\"173\" y=\"66\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">0</text><text x=\"220\" y=\"66\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">9</text><text x=\"260\" y=\"66\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">9</text><text x=\"120\" y=\"114\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">5</text><text x=\"173\" y=\"114\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">1</text><text x=\"220\" y=\"114\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">0</text><text x=\"260\" y=\"114\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">0</text><line x1=\"50\" y1=\"88\" x2=\"138\" y2=\"88\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"146,88 136,83 136,93\" fill=\"#2563eb\"/><rect x=\"292\" y=\"54\" width=\"88\" height=\"50\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"336\" y=\"88\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">0 &lt; 1</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">So từng hàng từ trái sang phải</text><text class=\"en\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Compare left to right: 0 &lt; 1</text></g></svg>",
   "alt": {
    "vi": "So sánh 5 099 và 5 100 từ trái sang phải: 0 < 1",
    "en": "Comparing 5 099 and 5 100 left to right: 0 < 1"
   }
  },
  "after-9999": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"26\" y=\"72\" width=\"124\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"88\" y=\"118\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">9 999</text><line x1=\"158\" y1=\"108\" x2=\"214\" y2=\"108\" stroke=\"#64748b\" stroke-width=\"3.5\"/><polygon points=\"222,108 214,111.6 214,104.4\" fill=\"#16a34a\"/><text x=\"190\" y=\"90\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">+ 1</text><rect x=\"232\" y=\"72\" width=\"144\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"304\" y=\"118\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">10 000</text></svg>",
   "alt": {
    "vi": "9 999 cộng 1 thành 10 000",
    "en": "9 999 plus 1 makes 10 000"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Trường có 1 847 học sinh. Vì sao làm tròn đến hàng trăm lại là 1 800 mà không phải 1 900?",
   "en": "A school has 1 847 students. Why does rounding to the nearest hundred give 1 800 instead of 1 900?"
  },
  "points": [
   {
    "vi": "Hàng chục của 1 847 là 4, bé hơn 5.",
    "en": "The tens digit of 1 847 is 4, which is less than 5."
   },
   {
    "vi": "Trên tia số, 1 847 gần 1 800 hơn 1 900 nên làm tròn xuống.",
    "en": "On the number line, 1 847 is closer to 1 800 than 1 900."
   }
  ],
  "model": {
   "vi": "Chữ số hàng chục là 4, bé hơn 5. Trên tia số, 1 847 gần 1 800 hơn nên làm tròn xuống 1 800.",
   "en": "The tens digit is 4, which is less than 5. On the number line, 1 847 is closer to 1 800, so it rounds down to 1 800."
  },
  "explain": {
   "vi": "Muốn làm tròn đến hàng trăm, con xem chữ số hàng chục (từ 0 đến 4 làm tròn xuống, từ 5 đến 9 làm tròn lên).",
   "en": "To round to the nearest hundred, check the tens digit: 0 to 4 rounds down, and 5 to 9 rounds up."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><line x1=\"40\" y1=\"128\" x2=\"360\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"114\" x2=\"54\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"200\" y1=\"116\" x2=\"200\" y2=\"140\" stroke=\"#475569\" stroke-width=\"2.5\"/><line x1=\"346\" y1=\"114\" x2=\"346\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"54\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">1 800</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">1 850</text><text x=\"346\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">1 900</text><circle cx=\"191\" cy=\"128\" r=\"9\" fill=\"#dc2626\"/><text x=\"191\" y=\"94\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">1 847</text><circle cx=\"344\" cy=\"46\" r=\"20\" fill=\"#ea580c\"/><text x=\"344\" y=\"54\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Tia số 1 800 đến 1 900 với chấm đỏ tại 1 847",
    "en": "Number line 1 800 to 1 900 with dot at 1 847"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
