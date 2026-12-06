/* [Qoder-dot11] m8-factoring — Toán 8 KNTT Chương II Bài 9 "Phân tích đa thức thành nhân tử".
 * Mọi hình đều vẽ từ model thuần của widget "m8-factoring/factor-lab": mỗi ô hình mang
 * data-c / data-left đúng hệ số, mỗi dòng công thức là chuỗi do model sinh ra, và model đã
 * khai triển lại từng tích trước khi vẽ. Số liệu, ví dụ, câu chữ và phản hồi đều tự soạn;
 * chỉ định nghĩa và tên ba cách làm là theo sách (trang in 42–47). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-factoring/factor-lab'].model;
  var TT = M.T, MI = M.MINUS, DOT = ' \u00b7 ', ARR = ' \u2192 ';
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8';
  var ORANGE = '#c2410c', PURPLE = '#6d28d9', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function F(x, y, s, size, fill, anchor) {
    return T(x, y, s, s, { size: size || 20, weight: 800, fill: fill || INK, anchor: anchor || 'middle' });
  }
  function L(x, y, vi, en, size, fill, anchor) {
    return T(x, y, vi, en, { size: size || 16, weight: 700, fill: fill || MUTED, anchor: anchor || 'middle' });
  }
  function box(x, y, w, h, fill, stroke, cls) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill +
      '" stroke="' + stroke + '" stroke-width="2.5"' + (cls ? ' class="' + cls + '"' : '') + '/>';
  }
  function pick(o, k, v) { var n = {}, x; for (x in o) n[x] = o[x]; n[k] = v; return n; }
  /** một hàng ô hạng tử; dải teal là nhân tử chung, phần còn lại rộng theo |hệ số|. */
  function tiles(ts, o) {
    var lay = M.tileLayout(ts, o), s = '';
    lay.items.forEach(function (it) {
      s += '<rect x="' + it.x + '" y="' + it.y + '" width="' + it.w + '" height="' + it.h + '" rx="8" fill="' +
        (it.sign < 0 ? '#fee2e2' : '#dbeafe') + '" stroke="' + (it.sign < 0 ? RED : BLUE) +
        '" stroke-width="2.5" class="tile" data-c="' + it.coef + '" data-left="' + it.left +
        '" data-u="' + it.u + '" data-band="' + it.band + '"/>';
      if (it.band) {
        s += '<rect x="' + it.x + '" y="' + it.y + '" width="' + it.band + '" height="' + it.h + '" rx="8" fill="#99f6e4" stroke="' + TEAL + '" stroke-width="2.5" class="band" data-band="' + it.band + '"/>';
        s += F(it.x + it.band / 2, it.y + it.h / 2 + 6, it.bandLabel, 17, TEAL);
        s += F(it.x + it.band + (it.w - it.band) / 2, it.y + it.h / 2 + 6, it.leftLabel, 17, INK);
      } else {
        s += F(it.x + it.w / 2, it.y + it.h / 2 + 6, it.label, 17, INK);
      }
    });
    return { svg: s, lay: lay };
  }
  /** hàng ô căn giữa tại cx. */
  function rowC(ts, o, cx, y) {
    var meas = M.tileLayout(ts, pick(pick(o, 'x0', 0), 'y0', 0));
    return tiles(ts, pick(pick(o, 'x0', Math.round(cx - meas.width / 2)), 'y0', y));
  }
  function bandOf(f, size) { return 10 * M.factorText(f).length + (size || 16); }
  function eqOf(r) { var p = String(r.text).split(' = '); return { left: p[0], right: p.slice(1).join(' = ') }; }

  /* ---------- các đối tượng model dùng để vẽ (mọi chữ trong hình lấy từ đây) ---------- */
  var t6 = [TT(6, { y: 3 }), TT(2, { y: 1 })], po6 = M.pullOut(t6);
  var tX = [TT(1, { x: 3 }), TT(1, { x: 1 })], poX = M.pullOut(tX);
  var tP = [TT(4, { p: 1 }), TT(-3, { x: 1, p: 1 })], poP = M.pullOut(tP);
  var tQ = [TT(2, { q: 1 }), TT(-2, { y: 1, q: 1 })], poQ = M.pullOut(tQ);
  var tA = [TT(10, { a: 3 }), TT(-6, { a: 2 })], poA = M.pullOut(tA);
  var t12 = [TT(2, { x: 2 }), TT(1, { x: 1 })], po2 = M.pullOut(t12), mx2 = M.mix(t12);
  var tProd = [TT(1, { x: 2 }), TT(-2, { x: 1, y: 1 })], poPr = M.pullOut(tProd);
  var tSum = [TT(1, { x: 2 }), TT(1, {})];
  var gwA = M.groupWays(M.LAB.group[0], 0), gwB = M.groupWays(M.LAB.group[0], 1), gwF = M.groupWays(M.LAB.group[1], 0);
  var gwF2 = M.groupWays(M.LAB.group[1], 1), gwC0 = M.groupWays(M.LAB.group[2], 0), gwC1 = M.groupWays(M.LAB.group[2], 1);
  var t3 = [TT(1, { x: 3 }), TT(-1, { x: 1 })], mx3x = M.mix(t3);
  var fm9 = M.form('a2-b2', [TT(1, { x: 1 })], [TT(3, {})]);
  var fm4 = M.form('a2-b2', [TT(1, { x: 1 })], [TT(2, {})]);
  var fm8 = M.form('a3-b3', [TT(1, { x: 1 })], [TT(2, {})]);
  var fmFour = M.form('a2-b2', [TT(1, { x: 1 }), TT(-1, { y: 1 })], [TT(3, {})]);
  var mx3 = M.mix([TT(3, { x: 3 }), TT(-12, { x: 1 })]);
  var fb2 = M.form('a-b2', [TT(2, { x: 1 })], [TT(3, {})]);
  var fb3 = M.form('a3+b3', [TT(1, { x: 1 })], [TT(3, {})]);
  var lost = M.mul([TT(2, { y: 1 })], [TT(3, { y: 2 })]);
  var cut = M.squareCut(5, 2), fr = M.frame(15, 9);

  /* ---------- 1. hook ---------- */
  var figHook = card(
    F(200, 34, '2x' + M.SUP[2] + ' + x = 0', 26, INK) +
    L(200, 62, 'Đoán được mấy số x?', 'How many values of x?', 17, MUTED) +
    rowC(t12, { u: 34, h: 42, gap: 10 }, 108, 94).svg +
    arrow(166, 115, 214, 115, MUTED, 4) +
    rowC(t12, { u: 26, h: 42, gap: 10, band: 44, factor: po2.factor }, 300, 94).svg +
    F(200, 172, mx2.text, 24, GREEN) +
    L(200, 200, 'một tích bằng 0 thì có thừa số bằng 0', 'a zero product has a zero factor', 16, MUTED),
    226);

  /* ---------- 3. why: cụm 1, tích hay tổng ---------- */
  var picProduct = card(
    F(200, 28, poPr.text.split(' = ')[0], 22, INK) +
    rowC(tProd, { u: 30, h: 40, gap: 10 }, 200, 44).svg +
    arrow(200, 96, 200, 116, MUTED, 4) +
    rowC(tProd, { u: 28, h: 42, gap: 10, band: bandOf(poPr.factor, 18) }, 200, 122).svg +
    F(200, 192, poPr.text.split(' = ')[1], 24, GREEN),
    206);
  var picNotYet = card(
    F(200, 28, M.polyText(tSum), 22, INK) +
    rowC([TT(1, { x: 1 }), TT(1, { x: 1 })], { u: 34, h: 44, gap: 0 }, 150, 52).svg +
    '<rect x="86" y="44" width="128" height="60" rx="14" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="8 6"/>' +
    F(234, 84, '+', 24, RED) +
    rowC([TT(1, {})], { u: 40, h: 44, gap: 0 }, 286, 52).svg +
    F(200, 136, M.polyText(tSum) + ' = x' + DOT + 'x + 1', 20, INK) +
    L(200, 166, 'dấu cộng đứng ngoài tích', 'the plus sits outside the product', 16, RED),
    196);
  var picBothWays = card(
    F(104, 96, fm9.text.split(' = ')[0], 22, INK) +
    F(300, 96, fm9.text.split(' = ')[1], 20, GREEN) +
    arrow(146, 62, 252, 62, GREEN, 4) + L(200, 50, 'phân tích', 'factorise', 16, GREEN) +
    arrow(252, 140, 146, 140, ORANGE, 4) + L(200, 166, 'khai triển', 'expand', 16, ORANGE),
    190);
  /* ---------- cụm 2, đặt nhân tử chung ---------- */
  var pic6y = card(
    F(200, 28, po6.text.split(' = ')[0], 22, INK) +
    rowC(t6, { u: 30, h: 40, gap: 10 }, 200, 42).svg +
    arrow(200, 92, 200, 110, MUTED, 4) +
    rowC(t6, { u: 26, h: 44, gap: 10, band: bandOf(po6.factor, 18) }, 200, 116).svg +
    F(200, 190, po6.text.split(' = ')[1], 24, GREEN),
    204);
  var picLost = card(
    F(200, 30, '2y(' + M.mono(lost[0]) + ')', 22, INK) +
    arrow(200, 44, 200, 62, MUTED, 4) +
    rowC(lost, { u: 40, h: 44, gap: 10 }, 130, 68).svg +
    '<rect x="250" y="68" width="88" height="44" rx="8" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"/>' +
    F(294, 96, '+ 2y', 20, RED) +
    '<path d="M262,76 L326,104 M326,76 L262,104" stroke="' + RED + '" stroke-width="3.5" stroke-linecap="round"/>' +
    L(200, 140, 'ô 2y bị mất thật', 'the 2y tile is really gone', 16, RED) +
    F(200, 178, po6.back, 20, GREEN),
    194);
  var picXcube = card(
    F(200, 28, poX.text.split(' = ')[0], 22, INK) +
    rowC(tX, { u: 34, h: 44, gap: 10, band: bandOf(poX.factor, 18) }, 200, 46).svg +
    F(200, 116, poX.text.split(' = ')[1], 24, GREEN) +
    L(200, 146, 'x² + 1 không rút tiếp được', 'x² + 1 factors no further', 16, MUTED) +
    F(200, 180, poX.back, 19, TEAL),
    196);
  var picBracket = card(
    F(200, 28, poP.text.split(' = ')[0], 20, INK) +
    rowC(tP, { u: 20, h: 44, gap: 10, band: bandOf(poP.factor, 16) }, 200, 44).svg +
    F(200, 116, poP.text.split(' = ')[1], 22, GREEN) +
    L(200, 146, 'nhân tử chung là cả ngoặc', 'the shared factor is a bracket', 16, MUTED) +
    F(200, 180, poP.back, 18, TEAL),
    196);
  var picQ = card(
    F(200, 28, poQ.text.split(' = ')[0], 19, INK) +
    rowC(tQ, { u: 22, h: 44, gap: 10, band: bandOf(poQ.factor, 16) }, 200, 44).svg +
    F(200, 116, poQ.text.split(' = ')[1], 21, GREEN) +
    L(200, 146, 'ngoặc sau vẫn còn số 1', 'the second bracket keeps its 1', 16, MUTED) +
    F(200, 180, poQ.back, 16, TEAL),
    196);
  var picA = card(
    F(200, 28, poA.text.split(' = ')[0], 22, INK) +
    rowC(tA, { u: 20, h: 40, gap: 10 }, 200, 42).svg +
    arrow(200, 92, 200, 110, MUTED, 4) +
    rowC(tA, { u: 16, h: 44, gap: 10, band: bandOf(poA.factor, 18) }, 200, 116).svg +
    F(200, 190, poA.text.split(' = ')[1], 24, GREEN),
    204);
  /* ---------- cụm 3, nhóm hạng tử ---------- */
  function groupPic(g, h) {
    var lay = M.tileLayout(g.terms, { x0: 0, y0: 0, u: 26, h: 40, gap: 10, maxW: 360 });
    var r = rowC(g.terms, { u: 26, h: 40, gap: 10, maxW: 360 }, 200, 40);
    var s = F(200, 26, String(g.text).split(' = ')[0], 19, MUTED) + r.svg, items = r.lay.items, eq = String(g.text).split(' = ');
    [[0, 1], [2, 3]].forEach(function (pr, gi) {
      var a = items[pr[0]], b = items[pr[1]], col = gi ? ORANGE : PURPLE;
      s += '<path d="M' + a.x + ' ' + (a.y + a.h + 3) + ' v9 h' + (b.x + b.w - a.x) + ' v-9" fill="none" stroke="' + col + '" stroke-width="3" class="brace"/>';
      s += F((a.x + b.x + b.w) / 2, a.y + a.h + 36, M.factorText(g.groups[gi].factor), 17, col);
    });
    s += F(200, (h || 208) - 62, String(g.raw).split(' = ')[1], 19, INK);
    s += F(200, (h || 208) - 32, String(g.step).split(' = ')[1], 19, g.flipped ? ORANGE : INK);
    s += F(200, (h || 208) - 12, eq[1], 22, GREEN);
    return card(s, h || 208);
  }
  var picGroupA = groupPic(gwA, 206);
  var picGroupB = groupPic(gwB, 206);
  var picFlip = groupPic(gwF, 206);
  /** thẻ hình cho HAI cách nhóm của cùng một đa thức: một hàng ô + hai dòng tích. */
  function twoWays(g0, g1, h) {
    var s = F(200, 26, String(g0.text).split(' = ')[0], 20, INK) +
      rowC(g0.terms, { u: 24, h: 36, gap: 8, maxW: 356 }, 200, 40).svg;
    [g0, g1].forEach(function (g, i) {
      var y = (h || 224) - 96 + i * 60, col = i ? ORANGE : PURPLE;
      s += F(200, y, String(g.raw).split(' = ')[1], 18, col);
      s += F(200, y + 26, String(g.text).split(' = ')[1], 21, GREEN);
    });
    return card(s, h || 224);
  }
  var picWaysMix = twoWays(gwF, gwF2, 224);
  var picWaysAbc = twoWays(gwC0, gwC1, 224);
  /* ---------- cụm 4, hằng đẳng thức ---------- */
  var picSquare = (function () {
    var u = 22, x0 = 30, y0 = 34;
    var s = '';
    cut.before.forEach(function (p) {
      s += '<rect x="' + (x0 + p.x * u) + '" y="' + (y0 + p.y * u) + '" width="' + p.w * u + '" height="' + p.h * u +
        '" rx="4" fill="' + (p.hole ? '#fee2e2' : '#dbeafe') + '" stroke="' + (p.hole ? RED : BLUE) +
        '" stroke-width="2.5" class="piece" data-side="' + p.w + '" data-area="' + p.area + '"/>';
      s += F(x0 + (p.x + p.w / 2) * u, y0 + (p.y + p.h / 2) * u + 6, String(p.area), 18, p.hole ? RED : INK);
    });
    s += F(63, 26, String(cut.a), 16, BLUE);
    s += F(x0 + (cut.a - cut.b / 2) * u + 2, 26, String(cut.b), 16, RED);
    s += arrow(190, 92, 218, 92, MUTED, 4);
    var x1 = 226;
    cut.after.forEach(function (p) {
      s += '<rect x="' + (x1 + p.x * u - cut.b * u) + '" y="' + (y0 + p.y * u) + '" width="' + p.w * u + '" height="' + p.h * u +
        '" rx="4" fill="' + (p.id === 'move' ? '#bbf7d0' : '#dbeafe') + '" stroke="' + (p.id === 'move' ? GREEN : BLUE) +
        '" stroke-width="2.5" class="piece" data-side="' + p.w + '" data-area="' + p.area + '"/>';
      s += F(x1 + (p.x + p.w / 2) * u - cut.b * u, y0 + p.h * u / 2 + 6, String(p.area), 18, INK);
    });
    s += F(x1 + cut.rect.w * u / 2 - cut.b * u, y0 - 8, cut.rect.w + ' = ' + cut.a + ' + ' + cut.b, 15, INK);
    s += F(200, 176, fm4.text, 22, GREEN);
    s += L(200, 200, cut.area + ' ô = ' + cut.rect.w + DOT + cut.rect.h, cut.area + ' cells = ' + cut.rect.w + DOT + cut.rect.h, 15, MUTED);
    return card(s, 224);
  })();
  var picCube = card(
    F(200, 30, fm8.text.split(' = ')[0], 22, INK) +
    L(200, 58, '8 = 2³ nên b = 2', '8 = 2³, so b = 2', 16, MUTED) +
    F(200, 92, M.FORMS['a3-b3'].vi, 17, PURPLE) +
    F(200, 124, fm8.text.split(' = ')[1], 21, GREEN) +
    F(200, 158, 'x = 3: ' + M.value([TT(1, { x: 3 }), TT(-8, {})], { x: 3 }) + ' = ' +
      M.value(fm8.product[0], { x: 3 }) + DOT + M.value(fm8.product[1], { x: 3 }), 18, INK) +
    L(200, 186, 'thử số để chắc', 'a number check', 15, MUTED),
    210);
  var picFour = card(
    F(200, 28, fmFour.text.split(' = ')[0], 20, INK) +
    F(200, 62, '(' + M.polyText(fmFour.A) + ')' + M.SUP[2] + ' ' + MI + ' 3' + M.SUP[2], 20, ORANGE) +
    L(200, 92, 'ba hạng tử đầu là bình phương của x − y', 'the first three terms are (x − y)²', 15, MUTED) +
    F(200, 128, M.FORMS['a2-b2'].vi, 17, PURPLE) +
    F(200, 162, fmFour.text.split(' = ')[1], 19, GREEN) +
    F(200, 192, 'x = 5, y = 1: ' + M.value(fmFour.poly, { x: 5, y: 1 }) + ' = ' +
      M.value(fmFour.product[0], { x: 5, y: 1 }) + DOT + M.value(fmFour.product[1], { x: 5, y: 1 }), 17, INK),
    206);
  /** ba mẫu hằng đẳng thức mà câu check bên dưới gọi tên, kèm hai phép thế do model tính. */
  var picForms = card(
    L(200, 24, 'Ba mẫu cần gọi tên', 'the three patterns to name', 15, MUTED) +
    F(200, 66, M.FORMS['a-b2'].vi, 17, PURPLE) +
    F(200, 94, M.FORMS['a+b2'].vi, 17, PURPLE) +
    F(200, 122, M.FORMS['a3+b3'].vi, 17, PURPLE) +
    arrow(200, 132, 200, 146, MUTED, 4) +
    F(200, 174, fb2.text, 20, INK) +
    F(200, 206, fb3.text, 19, GREEN),
    224);
  /* ---------- cụm 5, phương trình tích ---------- */
  var picSplit2 = card(
    F(200, 28, mx2.text.split(' = ')[0], 22, INK) +
    rowC(t12, { u: 34, h: 42, gap: 10 }, 200, 42).svg +
    arrow(200, 94, 200, 112, MUTED, 4) +
    rowC(t12, { u: 28, h: 44, gap: 10, band: bandOf(mx2.step1.factor, 18) }, 200, 118).svg +
    F(200, 188, mx2.text.split(' = ')[1] + ' = 0', 24, GREEN),
    202);
  var picBranch = card(
    F(200, 26, 'x' + DOT + '(2x + 1) = 0', 21, INK) +
    '<path d="M200,36 L200,52 M200,52 L104,52 L104,68 M200,52 L296,52 L296,68" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
    box(34, 68, 140, 46, '#f1f5f9', BLUE) + F(104, 96, 'x = 0', 20, INK) +
    box(226, 68, 148, 46, '#f1f5f9', BLUE) + F(300, 96, '2x + 1 = 0', 19, INK) +
    F(300, 138, 'x = ' + MI + '1/2', 20, GREEN) +
    L(104, 138, 'thừa số thứ nhất', 'the first factor', 15, MUTED) +
    L(200, 168, 'thử ' + MI + '1/2: 2' + DOT + '1/4 ' + MI + ' 1/2 = 0', 'check ' + MI + '1/2: 2' + DOT + '1/4 ' + MI + ' 1/2 = 0', 16, GREEN) +
    L(200, 204, 'tại x = 1, hai thừa số đều khác 0', 'at x = 1 neither factor is zero', 15, MUTED),
    224);
  /* ---------- cụm 6, phối hợp: rút chung rồi mới tìm mẫu ---------- */
  var picX3x = card(
    F(200, 26, mx3x.text.split(' = ')[0], 21, INK) +
    rowC(t3, { u: 26, h: 36, gap: 10, band: bandOf(mx3x.step1.factor, 14) }, 200, 38).svg +
    arrow(200, 82, 200, 96, MUTED, 4) +
    F(200, 120, mx3x.step1.text.split(' = ')[1], 19, INK) +
    F(200, 154, mx3x.text.split(' = ')[1], 21, GREEN),
    170);

  /* ---------- 4. summary ---------- */
  var figMap = '<svg viewBox="0 0 460 604" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="460" height="604" rx="18" fill="#f8fafc"/>' +
    box(108, 26, 244, 60, '#e0e7ff', PURPLE) +
    L(230, 52, 'Viết tổng thành tích', 'a sum becomes a product', 18, INK) +
    '<path d="M230,86 L230,104 M230,104 L85,104 L85,128 M230,104 L230,128 M230,104 L375,104 L375,128" fill="none" stroke="' + PURPLE + '" stroke-width="3"/>' +
    box(20, 128, 132, 96, '#f1f5f9', TEAL) +
    L(86, 152, '1. Nhân tử chung', 'common factor', 15, TEAL) +
    F(86, 204, eqOf(po6).right, 16, INK) +
    box(164, 128, 132, 96, '#f1f5f9', PURPLE) +
    L(230, 152, '2. Nhóm hạng tử', 'grouping', 15, PURPLE) +
    F(230, 204, eqOf(gwA).right, 16, INK) +
    box(308, 128, 132, 96, '#f1f5f9', ORANGE) +
    L(374, 152, '3. Hằng đẳng thức', 'identity', 15, ORANGE) +
    F(374, 204, eqOf(fm4).right, 16, INK) +
    '<path d="M86,224 L86,250 L230,250 L374,250 L374,224 M230,250 L230,268" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
    box(106, 268, 248, 92, '#f1f5f9', BLUE) +
    L(230, 292, '4. Phối hợp cả ba', 'use all three', 16, BLUE) +
    F(230, 322, mx3.text.split(' = ')[0], 17, INK) +
    F(230, 348, eqOf(mx3).right, 17, GREEN) +
    '<path d="M230,360 L230,386" stroke="' + MUTED + '" stroke-width="3"/>' +
    box(56, 386, 348, 116, '#fef2f2', RED) +
    L(230, 412, 'Tích bằng 0 thì có thừa số bằng 0', 'a zero product has a zero factor', 16, RED) +
    F(230, 448, eqOf(mx2).right + ' = 0', 19, INK) +
    F(230, 480, 'x = 0 hoặc x = ' + MI + '1/2', 18, GREEN) +
    L(230, 540, 'Nhân ngược lại để kiểm tra', 'multiply back to check', 16, MUTED) +
    F(230, 572, po6.back, 17, TEAL) +
    '</svg>';

  var kpTich = card(F(200, 40, fm9.text.split(' = ')[0], 22, INK) + F(200, 74, ARR, 20, MUTED) +
    F(200, 110, fm9.text.split(' = ')[1], 22, GREEN), 136);
  var kpOne = card(rowC(t6, { u: 26, h: 40, gap: 10, band: bandOf(po6.factor, 16) }, 200, 30).svg +
    F(200, 104, po6.text.split(' = ')[1], 22, GREEN), 126);
  var kpSign = card(F(200, 36, String(gwF.raw).split(' = ')[1], 19, MUTED) +
    F(200, 70, String(gwF.step).split(' = ')[1], 20, ORANGE) +
    F(200, 104, eqOf(gwF).right, 22, GREEN), 126);
  var kpForm = card(F(200, 34, fm8.text.split(' = ')[0], 22, INK) +
    F(200, 66, M.FORMS['a3-b3'].vi, 16, PURPLE) +
    F(200, 100, fm8.text.split(' = ')[1], 19, GREEN), 126);
  var kpZero = card(F(200, 34, eqOf(mx2).right + ' = 0', 21, INK) +
    F(200, 68, 'x = 0', 19, GREEN) + F(200, 100, 'x = ' + MI + '1/2', 19, GREEN), 120);

  /* ---------- 6. apply ---------- */
  var figFrame = (function () {
    var u = 9, x0 = 26, y0 = 26;
    var s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + fr.a * u + '" height="' + fr.a * u +
      '" rx="4" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5" class="piece" data-side="' + fr.a + '"/>' +
      '<rect x="' + (x0 + fr.band * u) + '" y="' + (y0 + fr.band * u) + '" width="' + fr.b * u + '" height="' + fr.b * u +
      '" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5" class="piece" data-side="' + fr.b + '"/>';
    s += F(x0 + fr.a * u / 2, y0 - 8, fr.a + ' m', 16, GREEN);
    s += F(x0 + fr.a * u / 2, y0 + (fr.band + fr.b / 2) * u + 6, fr.b + ' m', 16, BLUE);
    s += F(x0 + (fr.band / 2) * u, y0 + fr.band * u / 2 + 5, String(fr.band), 14, INK);
    s += F(300, 60, '15' + M.SUP[2] + ' ' + MI + ' 9' + M.SUP[2], 21, INK);
    s += F(300, 96, '= (15 + 9)(15 ' + MI + ' 9)', 19, PURPLE);
    s += F(300, 130, '= 24' + DOT + '6 = 144 m' + M.SUP[2], 19, GREEN);
    s += L(300, 164, 'diện tích phần sân', 'area of the yard', 16, MUTED);
    return card(s, 200);
  })();

  KL.registerLesson({
    id: 'm8-factoring',
    version: 3,
    minutes: 34,
    owner: 'Qoder-dot11',
    title: { vi: 'Phân tích đa thức thành nhân tử', en: 'Factoring a polynomial into factors' },
    ref: { vi: 'Toán 8 · Chương II Bài 9', en: 'Maths 8 · Chapter II, Lesson 9' },
    summary: {
      vi: 'Ba cách viết đa thức thành tích, kể cả vì sao 2x² + x = 0 tìm được hết hai nghiệm.',
      en: 'Three ways to rewrite a polynomial as a product, and why 2x² + x = 0 gives both roots.'
    },

    terms: [
      { vi: 'phân tích đa thức thành nhân tử', en: 'factorising a polynomial',
        note: { vi: 'biến đổi đa thức đó thành một tích của những đa thức', en: 'rewriting the polynomial as a product of polynomials' } },
      { vi: 'thừa số', en: 'factor', note: { vi: 'tên gọi khác của nhân tử, chỉ các thành phần của một tích', en: 'another name for a factor, the parts that are multiplied' } },
      { vi: 'đặt nhân tử chung', en: 'taking out a common factor',
        note: { vi: 'rút nhân tử chung ra ngoài ngoặc, ví dụ 6y³ + 2y = 2y(3y² + 1)', en: 'pull the shared factor outside a bracket, as in 6y³ + 2y = 2y(3y² + 1)' } },
      { vi: 'nhóm các hạng tử', en: 'grouping the terms',
        note: { vi: 'ghép từng cặp để mỗi cặp có nhân tử chung giống nhau', en: 'pair the terms so each pair shares the same factor' } },
      { vi: 'dùng hằng đẳng thức', en: 'using an identity',
        note: { vi: 'nhận ra đa thức rồi viết theo mẫu đã học', en: 'recognise the polynomial and write it from a known pattern' } },
      { vi: 'nhân tử chung', en: 'common factor',
        note: { vi: 'phần giống nhau của mọi hạng tử: hệ số ước chung, biến lấy số mũ nhỏ nhất', en: 'what every term shares: the gcd of coefficients, each variable at its smallest power' } },
      { vi: 'khai triển', en: 'expand', note: { vi: 'viết một tích hay một luỹ thừa thành tổng các hạng tử', en: 'write a product or a power as a sum of terms' } },
      { vi: 'phương trình tích', en: 'product equation',
        note: { vi: 'phương trình có một vế là tích, vế kia bằng 0', en: 'an equation with a product on one side and 0 on the other' } },
      { vi: 'nghiệm', en: 'solution', note: { vi: 'giá trị của biến làm cho đẳng thức đúng', en: 'a value of the variable that makes the statement true' } }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Toán 8 Kết nối tri thức: phân tích đa thức thành nhân tử', en: 'Vietnamese Math 8: factoring a polynomial into factors' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('toán 8 kết nối tri thức bài phân tích đa thức thành nhân tử') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Ba cách phân tích: đặt nhân tử chung, hằng đẳng thức, nhóm', en: 'Three methods in Vietnamese: common factor, identity, grouping' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('toán 8 đặt nhân tử chung dùng hằng đẳng thức nhóm các hạng tử') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đặt nhân tử chung và nhóm hạng tử (tiếng Anh)', en: 'Common factor and factoring by grouping' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('factoring by taking out common factor and grouping') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Giải phương trình tích a·b = 0 (tiếng Anh)', en: 'Zero product: solving equations by factoring' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('zero product property solving by factoring') }
    ],

    steps: {
      /* ---------- 1 ---------- */
      hook: {
        scenario: {
          vi: 'Tan học, Minh đố Hà: "Tớ tìm được hết mọi số x thoả 2x² + x = 0, không cần thử số nào cả." Hà không tin, vì phương trình có số mũ 2 mà.',
          en: 'School is out and Minh dares Ha: "I can name every x that works in 2x² + x = 0 without guessing a single number." Ha does not believe him, because the equation has a square in it.'
        },
        figure: { svg: figHook, alt: {
          vi: 'Hai ô hạng tử 2x² và x, mũi tên sang hai ô mới mỗi ô gồm dải nhân tử chung x và phần còn lại 2x cùng 1',
          en: 'Two tiles for the terms 2x² and x, an arrow to two new tiles each made of a shared strip x and the remainder 2x and 1'
        } },
        prompt: { vi: 'Theo con, Hà đoán được bao nhiêu số x?', en: 'How many values of x can Ha name?' },
        options: [
          { text: { vi: 'Chỉ một số là x = 0', en: 'Only one, x = 0' } },
          { text: { vi: 'Hai số, là 0 và ' + MI + '1/2', en: 'Two, namely 0 and ' + MI + '1/2' } },
          { text: { vi: 'Không có số nào cả', en: 'Not a single one' } },
          { text: { vi: 'Vô số, vì x thay đổi được', en: 'Infinitely many, since x can change' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Minh chỉ làm một bước biến đổi, viết 2x² + x thành x(2x + 1). Một tích bằng 0 khi có thừa số bằng 0, nên x = 0 hoặc 2x + 1 = 0, tức là x = ' + MI + '1/2. Bài này dạy cách viết đa thức thành tích để làm được bước đó.',
          en: 'Minh made one move, rewriting 2x² + x as x(2x + 1). A product is zero when one of its factors is zero, so x = 0 or 2x + 1 = 0, which means x = ' + MI + '1/2. This lesson is about writing a polynomial as a product so you can do that move.'
        }
      },

      /* ---------- 2 ---------- */
      explore: {
        intro: {
          vi: 'Phòng nhân tử cho con nhìn thấy điều sách viết. Chọn đa thức, bấm Rút nhân tử chung và coi dải xanh cổ vịt giống hệt nhau hiện trên mọi ô. Bốn nhiệm vụ dưới đây tự sáng khi con làm xong.',
          en: 'The factor room shows what the book writes. Pick a polynomial, press Take out the common factor and watch the identical teal strip appear on every tile. The four tasks below tick themselves once you have done them.'
        },
        widget: 'm8-factoring/factor-lab',
        tasks: [
          { id: 'pull-common', auto: true, text: {
            vi: 'Rút nhân tử chung của hai đa thức khác nhau ở tab Nhân tử chung.',
            en: 'Take the common factor out of two different polynomials in the Common factor tab.' } },
          { id: 'pair-group', auto: true, text: {
            vi: 'Bấm Đổi cách nhóm cho tới khi thử xong cả hai cách của một đa thức.',
            en: 'Press Change grouping until you have tried both ways on one polynomial.' } },
          { id: 'find-pattern', auto: true, text: {
            vi: 'Ở tab Mẫu, bấm Tìm mẫu cho hai đa thức.',
            en: 'In the Pattern tab, press Find the pattern for two polynomials.' } },
          { id: 'check-product', auto: true, text: {
            vi: 'Với hai đa thức ở tab Mẫu, bấm thêm Kiểm tra tích để nhân ngược lại.',
            en: 'For two polynomials in the Pattern tab, press Check the product to multiply back.' } }
        ]
      },

      /* ---------- 3 ---------- */
      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Sách Toán 8 định nghĩa: phân tích đa thức thành nhân tử, hay thừa số hoá, là biến đổi đa thức đó thành một tích của những đa thức. Ba cách làm chỉ khác nhau ở chỗ lấy gì.',
            en: 'The grade 8 book defines it: factoring a polynomial into factors, also called expressing it as factors, means transforming that polynomial into a product of polynomials. The three methods differ only in what is taken out.'
          } },
          { type: 'chain', title: { vi: 'Tích hay tổng?', en: 'A product or a sum?' }, items: [
            { svg: picProduct, alt: {
                vi: 'Hai ô x² và −2xy rồi hai ô mới gồm dải nhân tử chung x và phần còn lại x cùng −2y',
                en: 'Two tiles x² and ' + MI + '2xy, then two tiles made of a shared strip x and the remainder x and ' + MI + '2y' },
              text: { vi: 'Hai hạng tử x² và ' + MI + '2xy đều chia hết cho x nên rút được x ra ngoài. Kết quả là một tích.',
                en: 'Both x² and ' + MI + '2xy divide by x, so x comes outside. The result is a product.' } },
            { svg: picNotYet, alt: {
                vi: 'Hai ô x cạnh nhau nằm trong khung nét đứt, còn ô 1 đứng ngoài khung với dấu cộng màu đỏ',
                en: 'Two x tiles inside a dashed frame, while a tile 1 stands outside it with a red plus sign' },
              text: { vi: 'Viết x² thành x' + DOT + 'x chưa phải phân tích, vì dấu cộng vẫn đứng ngoài tích.',
                en: 'Writing x² as x' + DOT + 'x is not factoring, because the plus still sits outside.' } },
            { svg: picBothWays, alt: {
                vi: 'Mũi tên xanh từ x² − 9 sang (x + 3)(x − 3) và mũi tên cam ngược lại ghi khai triển',
                en: 'A green arrow from x² ' + MI + ' 9 to (x + 3)(x ' + MI + ' 3) and an orange arrow back labelled expand' },
              text: { vi: 'Khai triển đi ngược đường này. Phân tích gom tổng thành tích, khai triển mở tích thành tổng.',
                en: 'Expanding walks this road backwards. Factoring gathers a sum into a product, expanding opens a product into a sum.' } }
          ] },
          { type: 'check', question: {
            id: 'c-tich', type: 'mcq', skills: ['concept'],
            prompt: { vi: 'Đẳng thức nào là phân tích đa thức thành nhân tử?', en: 'Which statement is factoring a polynomial into factors?' },
            options: [
              { text: { vi: 'x² ' + MI + ' 9 = (x + 3)(x ' + MI + ' 3)', en: 'x² ' + MI + ' 9 = (x + 3)(x ' + MI + ' 3)' }, correct: true,
                feedback: { vi: 'Vế trái là một đa thức, vế phải là tích của hai đa thức.', en: 'Left is one polynomial, right is a product of two polynomials.' } },
              { text: { vi: '(x + 3)(x ' + MI + ' 3) = x² ' + MI + ' 9', en: '(x + 3)(x ' + MI + ' 3) = x² ' + MI + ' 9' },
                feedback: { vi: 'Hai vế bằng nhau thật, nhưng đây là khai triển vì vế phải mới là tổng.', en: 'The sides are equal, but this is expanding: the sum is on the right now.' } },
              { text: { vi: 'x² + 3 = x' + DOT + 'x + 3', en: 'x² + 3 = x' + DOT + 'x + 3' },
                gate: {
                  prompt: { vi: 'Trong x' + DOT + 'x + 3, phép tính làm cuối cùng là gì?', en: 'In x' + DOT + 'x + 3, which operation is done last?' },
                  options: [
                    { text: { vi: 'Phép cộng, nên nó là một tổng', en: 'Addition, so it is a sum' }, correct: true },
                    { text: { vi: 'Phép nhân x' + DOT + 'x, nên nó là một tích', en: 'The multiplication x' + DOT + 'x, so it is a product' } },
                    { text: { vi: 'Phép cộng, nhưng có x' + DOT + 'x nên vẫn là tích', en: 'Addition, but it contains x' + DOT + 'x, so it is a product' } }
                  ]
                },
                feedback: { vi: 'Dấu cộng cuối cùng đứng ngoài nên vế phải chưa phải là tích.', en: 'The last plus sits outside, so the right side is not a product.' } },
              { text: { vi: 'x² ' + MI + ' 4x = x(x ' + MI + ' 4) + 1', en: 'x² ' + MI + ' 4x = x(x ' + MI + ' 4) + 1' },
                feedback: { vi: 'Có phần tử cộng thêm ở cuối, vế phải không phải một tích.', en: 'A term is added at the end, so the right side is not a product.' } }
            ],
            explain: {
              vi: 'Định nghĩa chỉ đường đi: đa thức ở vế trái, tích của các đa thức ở vế phải. Vì thế cùng một đẳng thức viết ngược lại chỉ là khai triển.',
              en: 'The definition fixes the direction: polynomial on the left, product of polynomials on the right. Written the other way round, the same statement is just expanding.'
            }
          } },

          { type: 'chain', title: { vi: 'Rút hết, kể cả số 1', en: 'Take everything out, even the 1' }, items: [
            { svg: pic6y, alt: {
                vi: 'Hai ô 6y³ và 2y, bên dưới là hai ô có dải nhân tử chung 2y và phần còn lại 3y² cùng 1',
                en: 'Two tiles 6y³ and 2y, below them two tiles with a shared strip 2y and the remainder 3y² and 1' },
              text: { vi: '6y³ và 2y có chung 2y. Rút 2y ra, ô thứ nhất còn 3y², ô thứ hai còn đúng số 1.',
                en: '6y³ and 2y share 2y. Take it out and the first tile keeps 3y², the second keeps only 1.' } },
            { svg: picLost, alt: {
                vi: 'Ô 6y³ đứng một mình bên cạnh ô 2y bị gạch chéo, bên dưới là phép nhân ngược cho lại 6y³ cộng 2y',
                en: 'A single tile 6y³ beside a crossed-out tile 2y, below the check that multiplies back to 6y³ plus 2y' },
              text: { vi: 'Quên số 1 thì khai triển lại chỉ ra 6y³, hạng tử 2y bốc hơi.',
                en: 'Forget that 1 and multiplying back gives only 6y³; the term 2y has evaporated.' } },
            { svg: picXcube, alt: {
                vi: 'Hai ô x³ và x với dải nhân tử chung x, bên dưới là x(x² + 1) và phép kiểm tra',
                en: 'Two tiles x³ and x with the shared strip x, below them x(x² + 1) and the check' },
              text: { vi: 'x³ + x = x(x² + 1). Ngoặc sau không phân tích tiếp được vì x² + 1 không có nhân tử chung.',
                en: 'x³ + x = x(x² + 1). The second bracket goes no further since x² + 1 shares no factor.' } },
            { svg: picBracket, alt: {
                vi: 'Hai ô 4(x − y) và −3x(x − y) với dải nhân tử chung là cả ngoặc (x − y)',
                en: 'Two tiles 4(x ' + MI + ' y) and ' + MI + '3x(x ' + MI + ' y) with a shared strip that is the whole bracket (x ' + MI + ' y)' },
              text: { vi: 'Nhân tử chung có thể là cả một ngoặc. 4(x ' + MI + ' y) ' + MI + ' 3x(x ' + MI + ' y) = (x ' + MI + ' y)(4 ' + MI + ' 3x).',
                en: 'The common factor can be a whole bracket. 4(x ' + MI + ' y) ' + MI + ' 3x(x ' + MI + ' y) = (x ' + MI + ' y)(4 ' + MI + ' 3x).' } },
            { svg: picQ, alt: {
                vi: 'Hai ô 2(x + y) và −2y(x + y) với dải nhân tử chung 2(x + y), bên dưới là tích và phép kiểm tra',
                en: 'Two tiles 2(x + y) and ' + MI + '2y(x + y) sharing the strip 2(x + y), below the product and the check' },
              text: { vi: 'Rút 2(x + y) khỏi 2(x + y) ' + MI + ' 2y(x + y), ô thứ hai còn số 1: 2(x + y)(1 ' + MI + ' y).',
                en: 'Take 2(x + y) out of 2(x + y) ' + MI + ' 2y(x + y) and the second tile keeps 1: 2(x + y)(1 ' + MI + ' y).' } }
          ] },
          { type: 'callout', kind: 'myth', text: {
            vi: '**Ngộ nhận:** rút hết một hạng tử thì hạng tử đó biến mất. Đúng ra nó còn lại 1, vì 2y = 2y' + DOT + '1. Sót số 1 là lỗi hay gặp nhất của cách đặt nhân tử chung.',
            en: '**Misconception:** taking a whole term out makes it disappear. In fact a 1 stays behind, because 2y = 2y' + DOT + '1. Dropping that 1 is the most common error with a common factor.'
          } },
          { type: 'check', question: {
            id: 'c-common', type: 'mcq', skills: ['compute', 'reason'],
            figure: { svg: picA, alt: {
              vi: 'Hai ô 10a³ và −6a², bên dưới là hai ô có dải chung 2a² và phần còn lại 5a cùng 3, dòng cuối ghi tích',
              en: 'Two tiles 10a³ and ' + MI + '6a², below them two tiles with the shared strip 2a² and the remainder 5a and 3' } },
            prompt: { vi: 'Phân tích 10a³ ' + MI + ' 6a² thành nhân tử chung đầy đủ.', en: 'Factor 10a³ ' + MI + ' 6a² taking out the whole common factor.' },
            options: [
              { text: { vi: '2a²(5a ' + MI + ' 3)', en: '2a²(5a ' + MI + ' 3)' }, correct: true,
                feedback: { vi: 'Ước chung của 10 và 6 là 2, a lấy số mũ nhỏ nhất là 2.', en: 'gcd of 10 and 6 is 2, and a keeps its smallest power 2.' } },
              { text: { vi: '2a(5a² ' + MI + ' 3a), vẫn còn a trong ngoặc', en: '2a(5a² ' + MI + ' 3a), an a is still inside' },
                feedback: { vi: 'Rút chưa hết: hai hạng tử trong ngoặc còn chia hết cho a.', en: 'Not finished: both terms in the bracket still divide by a.' } },
              { text: { vi: 'a²(10a ' + MI + ' 6), hai hệ số còn chia hết cho 2', en: 'a²(10a ' + MI + ' 6), both coefficients still divide by 2' },
                feedback: { vi: '10 và 6 còn ước chung là 2, nên nhân tử chung chưa rút hết.', en: '10 and 6 still share 2, so the common factor is not fully taken.' } },
              { text: { vi: '2a²(5a ' + MI + ' 6)', en: '2a²(5a ' + MI + ' 6)' },
                feedback: { vi: '2a²' + DOT + '6 = 12a², đa thức ban đầu chỉ có 6a².', en: '2a²' + DOT + '6 = 12a², but the original had only 6a².' } }
            ],
            variants: [
              { prompt: { vi: 'Hương viết 15u²v + 20uv² = 5uv(3u + 4v). Bạn ấy đúng hay sai?', en: 'Huong wrote 15u²v + 20uv² = 5uv(3u + 4v). Is she right?' },
                options: [
                  { text: { vi: 'Đúng, nhân lại được 15u²v + 20uv²', en: 'Right, multiplying back gives 15u²v + 20uv²' }, correct: true,
                    feedback: { vi: '5uv' + DOT + '3u = 15u²v và 5uv' + DOT + '4v = 20uv².', en: '5uv' + DOT + '3u = 15u²v and 5uv' + DOT + '4v = 20uv².' } },
                  { text: { vi: 'Sai, nhân tử chung phải có đủ u² và v²', en: 'Wrong, the factor needs u² and v² both' },
                    feedback: { vi: 'Hạng tử 20uv² không chia hết cho u², nên u² không phải nhân tử chung.', en: '20uv² is not divisible by u², so u² cannot be shared.' } },
                  { text: { vi: 'Sai, còn sót nhân tử chung 5 trong ngoặc', en: 'Wrong, a 5 is still shared inside the bracket' },
                    feedback: { vi: '3 và 4 không chia hết cho 5, trong ngoặc hết nhân tử chung.', en: 'Neither 3 nor 4 divides by 5, so nothing is left to pull out.' } }
                ],
                explain: { vi: 'Ước chung của 15 và 20 là 5, u lấy mũ 1, v lấy mũ 1, nên 5uv là đủ.', en: 'gcd(15, 20) = 5, u at its smallest power 1, v at 1, so 5uv is exactly right.' } },
              { prompt: { vi: 'Phân tích 12y³ ' + MI + ' 4y thành nhân tử chung đầy đủ.', en: 'Factor 12y³ ' + MI + ' 4y taking out the whole common factor.' },
                options: [
                  { text: { vi: '4y(3y² ' + MI + ' 1)', en: '4y(3y² ' + MI + ' 1)' }, correct: true,
                    feedback: { vi: '4y' + DOT + '3y² = 12y³ và 4y' + DOT + '1 = 4y.', en: '4y' + DOT + '3y² = 12y³ and 4y' + DOT + '1 = 4y.' } },
                  { text: { vi: '4y(3y²)', en: '4y(3y²)' },
                    feedback: { vi: 'Nhân lại chỉ được 12y³, hạng tử ' + MI + '4y mất tích.', en: 'Multiplying back gives 12y³ only; the term ' + MI + ' 4y vanished.' } },
                  { text: { vi: '2y(6y² ' + MI + ' 2), chưa hết ước chung', en: '2y(6y² ' + MI + ' 2), the gcd is not finished' },
                    feedback: { vi: '6 và 2 còn chia hết cho 2, ngoặc vẫn có nhân tử chung.', en: '6 and 2 still divide by 2, so the bracket shares a factor.' } },
                  { text: { vi: '4(3y³ ' + MI + ' y), còn y trong ngoặc', en: '4(3y³ ' + MI + ' y), a y is still inside' },
                    feedback: { vi: 'Đúng là cả hai hạng tử còn chia hết cho y, nên phải rút y ra nữa.', en: 'Both terms still divide by y, so that y must come out too.' } }
                ],
                explain: { vi: 'Ước chung của 12 và 4 là 4, y lấy mũ nhỏ nhất 1, nên nhân tử chung là 4y và ngoặc còn 3y² ' + MI + ' 1.', en: 'gcd(12, 4) = 4 and the smallest power of y is 1, so the factor is 4y leaving 3y² ' + MI + ' 1.' } }
            ],
            explain: {
              vi: 'Nhân tử chung lấy ước chung lớn nhất của hệ số, mỗi biến xuất hiện ở mọi hạng tử lấy với số mũ nhỏ nhất. Rút xong mà trong ngoặc còn nhân tử chung nghĩa là chưa rút hết.',
              en: 'The common factor uses the greatest common divisor of the coefficients, and each variable that appears in every term at its smallest power. If the bracket still shares a factor, you have not finished.'
            }
          } },

          { type: 'chain', title: { vi: 'Nhóm hai cặp rồi đặt chung', en: 'Pair the terms, then share' }, items: [
            { svg: picGroupA, alt: {
                vi: 'Bốn ô x², −xy, 2x, −2y với hai ngoặc cặp màu tím và cam, mỗi cặp rút ra một nhân tử chung',
                en: 'Four tiles x², ' + MI + 'xy, 2x, ' + MI + '2y under two pair braces, each pair giving one factor' },
              text: { vi: 'Cách thứ nhất: nhóm (x² ' + MI + ' xy) với (2x ' + MI + ' 2y). Mỗi cặp rút ra một nhân tử chung và hai ngoặc trùng nhau.',
                en: 'First way: group (x² ' + MI + ' xy) with (2x ' + MI + ' 2y). Each pair gives a factor and the two brackets match.' } },
            { svg: picGroupB, alt: {
                vi: 'Bốn ô đổi chỗ x², 2x, −xy, −2y với cặp thứ hai ngược dấu phải đổi thành −y',
                en: 'Four reordered tiles x², 2x, ' + MI + 'xy, ' + MI + '2y where the second pair flips sign to ' + MI + 'y' },
              text: { vi: 'Cách thứ hai: đổi chỗ hạng tử rồi nhóm (x² + 2x) với (' + MI + 'xy ' + MI + ' 2y). Tích ra y nguyên, chỉ khác thứ tự.',
                en: 'Second way: swap terms, group (x² + 2x) with (' + MI + 'xy ' + MI + ' 2y). Same product, only a different order.' } },
            { svg: picFlip, alt: {
                vi: 'Bốn ô 3x², 6x, −4x, −8 với cặp thứ hai bị ngược dấu nên phải viết thành −4(x + 2)',
                en: 'Four tiles 3x², 6x, ' + MI + '4x, ' + MI + '8 where the second pair needs the sign flip ' + MI + '4(x + 2)' },
              text: { vi: 'Cặp sau ngược dấu. Phải viết 4(' + MI + 'x ' + MI + ' 2) = ' + MI + '4(x + 2), dấu trừ mang theo cả ngoặc.',
                en: 'The later pair runs backwards. Write 4(' + MI + 'x ' + MI + ' 2) as ' + MI + '4(x + 2); the minus carries the whole bracket.' } },
            { svg: picWaysMix, alt: {
                vi: 'Bốn ô 3x², 6x, −4x, −8 rồi hai dòng: cặp 3x với 6x, cặp kia là x với 2, hai tích đổi chỗ cho nhau',
                en: 'Four tiles 3x², 6x, ' + MI + '4x, ' + MI + '8, then two lines: the first pairs 3x with 6x, the second pairs x with 2, giving swapped products' },
              text: { vi: 'Đổi chỗ rồi nhóm chéo: x(3x ' + MI + ' 4) + 2(3x ' + MI + ' 4) = (x + 2)(3x ' + MI + ' 4).',
                en: 'Swap and group across: x(3x ' + MI + ' 4) + 2(3x ' + MI + ' 4) = (x + 2)(3x ' + MI + ' 4).' } },
            { svg: picWaysAbc, alt: {
                vi: 'Bốn ô a², ab, ac, bc với hai dòng nhóm khác nhau, cả hai đều ra thừa số a + b và a + c',
                en: 'Four tiles a², ab, ac, bc under two different groupings, both giving the factors a + b and a + c' },
              text: { vi: 'Bốn hạng tử a² + ab + ac + bc: cách nào cũng ra (a + b) và (a + c).',
                en: 'Four terms a² + ab + ac + bc: either way gives (a + b) and (a + c).' } }
          ] },
          { type: 'callout', kind: 'warning', text: {
            vi: '**Cẩn thận:** khi đặt dấu trừ trước ngoặc, mọi hạng tử trong ngoặc phải đổi dấu. Nhóm sai dấu thì khai triển lại sẽ ra đa thức khác, con biết ngay mình hỏng.',
            en: '**Careful:** when a minus stands in front of a bracket, every term inside it must change sign. Group with the wrong sign and multiplying back gives a different polynomial, so the mistake shows itself.'
          } },
          { type: 'check', question: {
            id: 'c-group', type: 'mcq', skills: ['reason'],
            prompt: { vi: 'Bạn Hoa nhóm 3x² + 6x ' + MI + ' 4x ' + MI + ' 8 thành 3x(x + 2) + 4(' + MI + 'x ' + MI + ' 2) rồi viết = (3x + 4)(x + 2). Sai ở đâu?',
              en: 'Hoa grouped 3x² + 6x ' + MI + ' 4x ' + MI + ' 8 as 3x(x + 2) + 4(' + MI + 'x ' + MI + ' 2), then wrote (3x + 4)(x + 2). Where is the mistake?' },
            options: [
              { text: { vi: 'Dấu ở bước cuối, đúng là (3x ' + MI + ' 4)(x + 2)', en: 'The sign in the last step; it should be (3x ' + MI + ' 4)(x + 2)' }, correct: true,
                feedback: { vi: '4(' + MI + 'x ' + MI + ' 2) = ' + MI + '4(x + 2), nên nhân tử thứ hai là 3x ' + MI + ' 4.', en: '4(' + MI + 'x ' + MI + ' 2) = ' + MI + '4(x + 2), so the other factor is 3x ' + MI + ' 4.' } },
              { text: { vi: 'Không sai, hai ngoặc sau giống nhau rồi', en: 'Nothing wrong, the two brackets already match' },
                gate: {
                  prompt: { vi: 'Muốn hai ngoặc trùng nhau, viết 4(' + MI + 'x ' + MI + ' 2) thành gì?', en: 'To make the brackets match, how do you rewrite 4(' + MI + 'x ' + MI + ' 2)?' },
                  options: [
                    { text: { vi: MI + '4(x + 2)', en: MI + '4(x + 2)' }, correct: true },
                    { text: { vi: '4(x + 2)', en: '4(x + 2)' } },
                    { text: { vi: MI + '4(x ' + MI + ' 2)', en: MI + '4(x ' + MI + ' 2)' } }
                  ]
                },
                feedback: { vi: 'Hai ngoặc chỉ đối nhau, chưa trùng nhau nên chưa đặt chung được.', en: 'The brackets are opposites, not the same, so they cannot be shared yet.' } },
              { text: { vi: 'Phải nhóm (3x² + 6x) với (' + MI + '4x ' + MI + ' 8) là sai nguyên tắc', en: 'Grouping (3x² + 6x) with (' + MI + '4x ' + MI + ' 8) breaks the rule' },
                feedback: { vi: 'Cách nhóm đó hoàn toàn được phép; lỗi chỉ nằm ở dấu khi đặt chung.', en: 'That grouping is perfectly allowed; only the sign went wrong.' } },
              { text: { vi: 'Phải rút nhân tử chung 3 của cả bốn hạng tử trước đã', en: 'A common factor 3 must come out of all four terms first' },
                feedback: { vi: 'Bốn hạng tử không có nhân tử chung nào ngoài 1, vì 4 và 8 không chia hết cho 3.', en: 'The four terms share nothing but 1, since 4 and 8 are not divisible by 3.' } }
            ],
            explain: {
              vi: 'Nhóm là đổi chỗ và đóng ngoặc, giá trị không đổi. Nhưng muốn hai ngoặc trùng nhau thì cặp ngược dấu phải đổi dấu cả ngoặc, và dấu trừ đó nhảy ra trước ngoặc.',
              en: 'Grouping rearranges and brackets the terms without changing the value. For the two brackets to match, the backwards pair must flip the whole bracket, and that minus moves in front of it.'
            }
          } },

          { type: 'chain', title: { vi: 'Không nhân tử chung thì tìm mẫu', en: 'No common factor? Find a pattern' }, items: [
            { svg: picSquare, alt: {
                vi: 'Hình vuông 5 cạnh tô xanh khoét góc vuông 2 cạnh, ghép lại thành chữ nhật 7 nhân 3 gồm 21 ô',
                en: 'A 5 by 5 square with a 2 by 2 corner cut out, rearranged into a 7 by 3 rectangle of 21 cells' },
              text: { vi: 'x² ' + MI + ' 4 không có nhân tử chung, nhưng nó là hiệu hai bình phương với a = x, b = 2.',
                en: 'x² ' + MI + ' 4 has no common factor, yet it is a difference of squares with a = x and b = 2.' } },
            { svg: picCube, alt: {
                vi: 'Mẫu a³ − b³ viết lại với b = 2 ra (x − 2)(x² + 2x + 4), kèm phép thử tại x = 3',
                en: 'The pattern a³ ' + MI + ' b³ with b = 2 gives (x ' + MI + ' 2)(x² + 2x + 4), plus a check at x = 3' },
              text: { vi: 'x³ ' + MI + ' 8 là hiệu hai lập phương vì 8 = 2³. Lấy a = x, b = 2 rồi thế vào mẫu.',
                en: 'x³ ' + MI + ' 8 is a difference of cubes because 8 = 2³. Set a = x, b = 2 and fill the pattern.' } },
            { svg: picFour, alt: {
                vi: 'Bốn hạng tử gom thành (x − y)² − 3² rồi tách ra hai ngoặc (x − y + 3)(x − y − 3)',
                en: 'Four terms gathered into (x ' + MI + ' y)² ' + MI + ' 3², then split into (x ' + MI + ' y + 3)(x ' + MI + ' y ' + MI + ' 3)' },
              text: { vi: 'Bốn hạng tử: gom ba hạng tử đầu thành (x ' + MI + ' y)², rồi dùng hiệu hai bình phương với b = 3.',
                en: 'Four terms: gather the first three into (x ' + MI + ' y)², then use the difference of squares with b = 3.' } }
          ] },
          { type: 'check', question: {
            id: 'c-identity', type: 'mcq', skills: ['apply', 'compute'],
            figure: { svg: picForms, alt: {
              vi: 'Bảng ba hằng đẳng thức: bình phương của một hiệu, bình phương của một tổng, tổng hai lập phương, bên dưới là hai phép thế 4x² − 12x + 9 và x³ + 27',
              en: 'Three identity lines: square of a difference, square of a sum, sum of cubes, with the two substitutions below' } },
            prompt: { vi: 'Phân tích 4x² ' + MI + ' 12x + 9 thành tích.', en: 'Factor 4x² ' + MI + ' 12x + 9 into a product.' },
            options: [
              { text: { vi: '(2x ' + MI + ' 3)²', en: '(2x ' + MI + ' 3)²' }, correct: true,
                feedback: { vi: '(2x)' + M.SUP[2] + ' ' + MI + ' 2' + DOT + '(2x)' + DOT + '3 + 3² = 4x² ' + MI + ' 12x + 9.', en: '(2x)' + M.SUP[2] + ' ' + MI + ' 2' + DOT + '(2x)' + DOT + '3 + 3² = 4x² ' + MI + ' 12x + 9.' } },
              { text: { vi: '(2x + 3)²', en: '(2x + 3)²' },
                feedback: { vi: 'Bình phương của một tổng cho +12x, đề bài có ' + MI + '12x.', en: 'A square of a sum gives +12x, the question has ' + MI + '12x.' } },
              { text: { vi: '(2x ' + MI + ' 3)(2x + 3)', en: '(2x ' + MI + ' 3)(2x + 3)' },
                feedback: { vi: 'Tích đó là hiệu hai bình phương, ra 4x² ' + MI + ' 9, mất hẳn hạng tử 12x.', en: 'That is a difference of squares: 4x² ' + MI + ' 9, and the 12x term disappears.' } },
              { text: { vi: '(4x ' + MI + ' 3)², bình phương 4x ra 16x² chứ không phải 4x²', en: '(4x ' + MI + ' 3)², since (4x)² is 16x² not 4x²' },
                feedback: { vi: '(4x)² = 16x², lớn gấp bốn lần đa thức đã cho.', en: '(4x)² = 16x², four times the polynomial you were given.' } }
            ],
            variants: [
              { prompt: { vi: 'Viết x³ + 27 thành tích.', en: 'Write x³ + 27 as a product.' },
                options: [
                  { text: { vi: '(x + 3)(x² ' + MI + ' 3x + 9)', en: '(x + 3)(x² ' + MI + ' 3x + 9)' }, correct: true,
                    feedback: { vi: 'Nhân ra x³ + 3x² ' + MI + ' 3x² ' + MI + ' 9x + 9x + 27 = x³ + 27.', en: 'It expands to x³ + 3x² ' + MI + ' 3x² ' + MI + ' 9x + 9x + 27 = x³ + 27.' } },
                  { text: { vi: '(x + 3)(x² + 3x + 9)', en: '(x + 3)(x² + 3x + 9)' },
                    feedback: { vi: 'Ba hạng tử 3x² cộng dồn, nhân ra thừa 6x².', en: 'The 3x² terms add up instead of cancelling, leaving an extra 6x².' } },
                  { text: { vi: '(x ' + MI + ' 3)(x² + 3x + 9)', en: '(x ' + MI + ' 3)(x² + 3x + 9)' },
                    feedback: { vi: 'Đó là mẫu hiệu hai lập phương, cho x³ ' + MI + ' 27 chứ không phải x³ + 27.', en: 'That is the difference pattern, which gives x³ ' + MI + ' 27, not x³ + 27.' } },
                  { text: { vi: '(x + 3)' + M.SUP[2] + ', tổng hai lập phương không phải bình phương', en: '(x + 3)², a sum of cubes is not a square' },
                    feedback: { vi: '(x + 3)² = x² + 6x + 9, mất hẳn bậc ba.', en: '(x + 3)² = x² + 6x + 9, the cube is gone.' } }
                ],
                explain: { vi: 'Mẫu tổng hai lập phương có ngoặc hai là a² ' + MI + ' ab + b², dấu trừ nằm ở giữa.', en: 'The sum of cubes pattern has a² ' + MI + ' ab + b² as its second bracket, with the minus in the middle.' } },
              { prompt: { vi: 'Phân tích 2x² ' + MI + ' 8 thành tích, rút hết nhân tử chung rồi dùng mẫu.', en: 'Factor 2x² ' + MI + ' 8 fully: take the factor out, then use a pattern.' },
                options: [
                  { text: { vi: '2(x + 2)(x ' + MI + ' 2)', en: '2(x + 2)(x ' + MI + ' 2)' }, correct: true,
                    feedback: { vi: '(x + 2)(x ' + MI + ' 2) = x² ' + MI + ' 4, nhân 2 thì về đúng 2x² ' + MI + ' 8.', en: '(x + 2)(x ' + MI + ' 2) = x² ' + MI + ' 4, and times 2 that is 2x² ' + MI + ' 8.' } },
                  { text: { vi: '2(x² ' + MI + ' 4), trong ngoặc còn phân tích được nữa', en: '2(x² ' + MI + ' 4), the bracket still factors' },
                    feedback: { vi: 'x² ' + MI + ' 4 là hiệu hai bình phương, tách tiếp được.', en: 'x² ' + MI + ' 4 is a difference of squares and splits again.' } },
                  { text: { vi: '2(x ' + MI + ' 2)' + M.SUP[2], en: '2(x ' + MI + ' 2)²' },
                    feedback: { vi: '(x ' + MI + ' 2)² = x² ' + MI + ' 4x + 4, thừa hạng tử ' + MI + '4x.', en: '(x ' + MI + ' 2)² = x² ' + MI + ' 4x + 4, which carries an extra ' + MI + ' 4x.' } },
                  { text: { vi: '(2x + 4)(x ' + MI + ' 4), nhân ra thừa hạng tử x', en: '(2x + 4)(x ' + MI + ' 4), expanding leaves extra x terms' },
                    feedback: { vi: '(2x + 4)(x ' + MI + ' 4) = 2x² ' + MI + ' 4x ' + MI + ' 16, khác đa thức đã cho.', en: '(2x + 4)(x ' + MI + ' 4) = 2x² ' + MI + ' 4x ' + MI + ' 16, not the polynomial given.' } }
                ],
                explain: { vi: 'Rút 2 trước, được x² ' + MI + ' 4 = (x + 2)(x ' + MI + ' 2). Dừng lại ở 2(x² ' + MI + ' 4) là chưa hết.', en: 'Take out 2 first, leaving x² ' + MI + ' 4 = (x + 2)(x ' + MI + ' 2). Stopping at 2(x² ' + MI + ' 4) is not finished.' } }
            ],
            explain: {
              vi: 'Ba hạng tử mà đầu và cuối là bình phương, ở giữa gấp đôi tích hai căn, thì đó là bình phương của một hiệu. Luôn nhân ngược lại để chắc.',
              en: 'Three terms whose ends are squares and whose middle is twice the product of the two roots form a square of a difference. Multiply back to be certain.'
            }
          } },

          { type: 'chain', title: { vi: 'Vì sao tìm được hết x', en: 'Why every x turns up' }, items: [
            { svg: picSplit2, alt: {
                vi: 'Hai ô 2x² và x với dải nhân tử chung x, bên dưới là x(2x + 1) = 0',
                en: 'Two tiles 2x² and x with the shared strip x, below them x(2x + 1) = 0' },
              text: { vi: 'Viết 2x² + x thành x(2x + 1). Phương trình trở thành một tích bằng 0.',
                en: 'Rewrite 2x² + x as x(2x + 1). The equation is now a product equal to zero.' } },
            { svg: picBranch, alt: {
                vi: 'Tích x(2x + 1) = 0 rẽ hai nhánh, một nhánh ghi x = 0, nhánh kia ghi nghiệm −1/2 kèm phép thử',
                en: 'The product x(2x + 1) = 0 splits into two branches, one reads x = 0, the other the root ' + MI + '1/2 with a check' },
              text: { vi: 'Một tích bằng 0 khi có thừa số bằng 0, nên chỉ hai nhánh là x = 0 và 2x + 1 = 0.',
                en: 'A product is zero when one factor is zero, so there are only two branches, x = 0 and 2x + 1 = 0.' } }
          ] },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo:** nghi ngờ đáp án nào thì khai triển tích đó ra. Hai vế trả lại cùng một đa thức thì phép phân tích chắc chắn đúng, không cần hỏi ai.',
            en: '**Tip:** doubt an answer, so expand its product. When both sides hand back the same polynomial, the factoring is certainly right and you need not ask anyone.'
          } }
        ]
      },

      /* ---------- 4 ---------- */
      summary: {
        figure: { svg: figMap, alt: {
          vi: 'Bản đồ bốn ô: nhân tử chung, nhóm hạng tử, hằng đẳng thức rồi phối hợp, phía dưới là ô đỏ tích bằng 0 cho hai nghiệm',
          en: 'A map of four boxes, common factor, grouping, identity then combining, with a red zero-product box underneath giving two roots'
        } },
        keyPoints: [
          { svg: kpTich, alt: { vi: 'Đa thức x² − 9 đổi thành tích (x + 3)(x − 3)', en: 'The polynomial x² ' + MI + ' 9 becomes the product (x + 3)(x ' + MI + ' 3)' },
            text: { vi: 'Phân tích là viết đa thức thành tích các đa thức.', en: 'Factoring writes a polynomial as a product of polynomials.' } },
          { svg: kpOne, alt: { vi: 'Hai ô có dải nhân tử chung 2y, ô thứ hai chỉ còn số 1', en: 'Two tiles with the shared strip 2y, the second one left with only 1' },
            text: { vi: 'Rút hết một hạng tử thì còn lại số 1.', en: 'Take a whole term out and 1 stays.' } },
          { svg: kpSign, alt: { vi: 'Ba dòng: cặp chưa đổi dấu, cặp đã đổi dấu, rồi tích hai ngoặc', en: 'Three lines: the pair before flipping, after flipping, then the product of two brackets' },
            text: { vi: 'Nhóm ngược dấu thì đổi dấu cả ngoặc.', en: 'A backwards pair flips its whole bracket.' } },
          { svg: kpForm, alt: { vi: 'x³ − 8 kèm mẫu hiệu hai lập phương và tích kết quả', en: 'x³ ' + MI + ' 8 with the difference of cubes pattern and the product' },
            text: { vi: 'Không nhân tử chung thì thử hằng đẳng thức.', en: 'No common factor? Try an identity.' } },
          { svg: picX3x, alt: {
              vi: 'Hai ô x³ và −x có dải chung x, bên dưới là x(x² − 1) rồi x(x + 1)(x − 1)',
              en: 'Two tiles x³ and ' + MI + 'x sharing the strip x, below them x(x² ' + MI + ' 1) then x(x + 1)(x ' + MI + ' 1)' },
            text: { vi: 'Rút nhân tử chung trước, hằng đẳng thức sau.', en: 'Common factor first, identity second.' } },
          { svg: kpZero, alt: { vi: 'Tích x(2x + 1) bằng 0 cho hai nghiệm 0 và −1/2', en: 'The product x(2x + 1) equal to zero gives the two roots 0 and ' + MI + '1/2' },
            text: { vi: 'Tích bằng 0 khi một thừa số bằng 0.', en: 'A product is zero when a factor is zero.' } }
        ],
        links: [
          { lesson: 'm8-identities', note: {
            vi: 'Bình phương của một tổng, bình phương của một hiệu và hiệu hai bình phương chính là những mẫu con nhận ra ở cách thứ ba.',
            en: 'The square of a sum, the square of a difference and the difference of squares are exactly the patterns the third method looks for.' } },
          { lesson: 'm8-cubes', note: {
            vi: 'Lập phương của một tổng và một hiệu cho con viết ngay x³ ' + MI + ' 8 = (x ' + MI + ' 2)(x² + 2x + 4) mà không phải thử.',
            en: 'The cube of a sum and of a difference let you write x³ ' + MI + ' 8 = (x ' + MI + ' 2)(x² + 2x + 4) straight away.' } }
        ]
      },

      /* ---------- 5 ---------- */
      practice: {
        questions: [
          { id: 'p-factor', type: 'mcq', kind: 'explain', skills: ['concept'],
            prompt: { vi: 'Đẳng thức nào là phân tích đa thức thành nhân tử?', en: 'Which statement is factoring a polynomial into factors?' },
            options: [
              { text: { vi: 'x² ' + MI + ' 25 = (x + 5)(x ' + MI + ' 5)', en: 'x² ' + MI + ' 25 = (x + 5)(x ' + MI + ' 5)' }, correct: true,
                feedback: { vi: 'Vế trái là đa thức, vế phải là tích của hai đa thức.', en: 'Left side is a polynomial, right side is a product of polynomials.' } },
              { text: { vi: '(x + 5)(x ' + MI + ' 5) = x² ' + MI + ' 25, tích đứng ở vế trái', en: '(x + 5)(x ' + MI + ' 5) = x² ' + MI + ' 25, the product is on the left' },
                feedback: { vi: 'Đó là khai triển, chiều ngược lại của phân tích.', en: 'That is expanding, the reverse direction of factoring.' } },
              { text: { vi: 'x² + 5 = x' + DOT + 'x + 5', en: 'x² + 5 = x' + DOT + 'x + 5' },
                feedback: { vi: 'Vế phải vẫn là tổng vì dấu cộng đứng ngoài tích.', en: 'The right side is still a sum, the plus is outside.' } },
              { text: { vi: 'x² ' + MI + ' 10x = x(x ' + MI + ' 10) + 2', en: 'x² ' + MI + ' 10x = x(x ' + MI + ' 10) + 2' },
                feedback: { vi: 'Số 2 cộng thêm làm vế phải không còn là một tích.', en: 'The extra + 2 stops the right side being a product.' } }
            ],
            explain: { vi: 'Nhìn hướng đi của đẳng thức. Đa thức đứng một mình ở vế trái và tích đứng ở vế phải thì mới là phân tích.', en: 'Look at the direction. A lone polynomial on the left and a product on the right is what factoring means.' } },

          { id: 'p-forget', type: 'mcq', kind: 'find-error', skills: ['reason', 'compute'],
            prompt: { vi: 'Tuấn viết 6y³ + 2y = 2y(3y²). Con chỉ chỗ sai của bạn ấy.', en: 'Tuan wrote 6y³ + 2y = 2y(3y²). Point out his mistake.' },
            hint: { vi: 'Nhân ngược 2y với từng số hạng trong ngoặc rồi đối chiếu với đề bài.', en: 'Multiply 2y by each piece inside the bracket, then compare with the question.' },
            options: [
              { text: { vi: 'Ngoặc sau thiếu 1, đúng là 2y(3y² + 1)', en: 'The bracket is missing its 1; it is 2y(3y² + 1)' }, correct: true,
                feedback: { vi: '2y' + DOT + '3y² = 6y³ và 2y' + DOT + '1 = 2y, đủ hai hạng tử.', en: '2y' + DOT + '3y² = 6y³ and 2y' + DOT + '1 = 2y, both terms are back.' } },
              { text: { vi: 'Không sai, vì 2y' + DOT + '3y² đã bằng đúng 6y³ rồi', en: 'Nothing wrong, since 2y' + DOT + '3y² already equals 6y³' },
                feedback: { vi: 'Bằng mỗi hạng tử đầu, hạng tử 2y thì mất.', en: 'It matches the first term only; the term 2y is gone.' } },
              { text: { vi: 'Sai dấu, đúng là 2y(3y² ' + MI + ' 1)', en: 'The sign is wrong, it is 2y(3y² ' + MI + ' 1)' },
                feedback: { vi: '2y' + DOT + '(' + MI + '1) = ' + MI + '2y, trong khi đề bài cộng 2y.', en: '2y' + DOT + '(' + MI + '1) = ' + MI + '2y, but the question adds 2y.' } },
              { text: { vi: 'Sai nhân tử chung, phải là y(6y² + 2)', en: 'Wrong common factor, it should be y(6y² + 2)' },
                feedback: { vi: 'Đó mới chỉ rút y. Hệ số 6 và 2 còn ước chung là 2.', en: 'That only takes y out. The numbers 6 and 2 still share 2.' } }
            ],
            variants: [
              { prompt: { vi: 'Lan viết 9a²b ' + MI + ' 3a = 3a(3ab). Sai ở đâu?', en: 'Lan wrote 9a²b ' + MI + ' 3a = 3a(3ab). What is wrong?' },
                options: [
                  { text: { vi: 'Thiếu 1, đúng là 3a(3ab ' + MI + ' 1)', en: 'A 1 is missing; it is 3a(3ab ' + MI + ' 1)' }, correct: true,
                    feedback: { vi: '3a' + DOT + '(' + MI + '1) = ' + MI + '3a, đúng hạng tử cuối.', en: '3a' + DOT + '(' + MI + '1) = ' + MI + '3a, which is the last term.' } },
                  { text: { vi: 'Thừa 3, đúng là a(9ab ' + MI + ' 3)', en: 'One 3 too many; it is a(9ab ' + MI + ' 3)' },
                    feedback: { vi: 'a(9ab ' + MI + ' 3) vẫn đúng giá trị nhưng trong ngoặc còn số 3, chưa rút hết.', en: 'a(9ab ' + MI + ' 3) is still correct in value, but a 3 is left inside the bracket.' } },
                  { text: { vi: 'Không sai vì 3a' + DOT + '3ab = 9a²b', en: 'Nothing wrong because 3a' + DOT + '3ab = 9a²b' },
                    feedback: { vi: 'Nhân lại chỉ ra 9a²b, hạng tử ' + MI + '3a bốc hơi.', en: 'Multiplying back gives 9a²b only; the term ' + MI + ' 3a evaporates.' } }
                ],
                explain: { vi: '3a' + DOT + '(3ab ' + MI + ' 1) = 9a²b ' + MI + ' 3a. Rút hết hạng tử 3a thì trong ngoặc còn ' + MI + '1.', en: '3a' + DOT + '(3ab ' + MI + ' 1) = 9a²b ' + MI + ' 3a. Take the whole term out and a ' + MI + '1 remains.' } },
              { prompt: { vi: 'Viết 10a³ ' + MI + ' 6a² thành nhân tử chung đầy đủ.', en: 'Write 10a³ ' + MI + ' 6a² with the whole common factor taken out.' },
                options: [
                  { text: { vi: '2a²(5a ' + MI + ' 3)', en: '2a²(5a ' + MI + ' 3)' }, correct: true,
                    feedback: { vi: '2a²' + DOT + '5a = 10a³, 2a²' + DOT + '3 = 6a².', en: '2a²' + DOT + '5a = 10a³ and 2a²' + DOT + '3 = 6a².' } },
                  { text: { vi: '2a(5a² ' + MI + ' 3a)', en: '2a(5a² ' + MI + ' 3a)' },
                    feedback: { vi: 'Ngoặc còn chia hết cho a, nghĩa là chưa rút hết.', en: 'Both bracket terms still divide by a, so the job is unfinished.' } },
                  { text: { vi: 'a²(10a ' + MI + ' 6)', en: 'a²(10a ' + MI + ' 6)' },
                    feedback: { vi: '10 và 6 còn ước chung 2, nhân tử chung phải là 2a².', en: '10 and 6 still share 2, so the factor is 2a².' } },
                  { text: { vi: '2a²(5a ' + MI + ' 3) + a, thêm hạng tử ngoài tích', en: '2a²(5a ' + MI + ' 3) + a, an extra term outside' },
                    feedback: { vi: 'Còn dấu cộng ngoài tích thì chưa phải một tích, giá trị cũng thừa mất a.', en: 'A plus outside the bracket means it is not a product, and the value gains an extra a.' } }
                ],
                explain: { vi: 'Ước chung của 10 và 6 là 2; a xuất hiện ở cả hai hạng tử với số mũ nhỏ nhất là 2.', en: 'gcd(10, 6) = 2; a appears in both terms at the smallest power 2.' } }
            ],
            explain: { vi: 'Sau khi rút, hãy nhân ngược lại. Thiếu hạng tử nào thì hạng tử đó đã bị bỏ mất số 1.', en: 'After taking the factor out, multiply back. Whichever term is missing lost its 1.' } },

          { id: 'p-bracket', type: 'mcq', kind: 'explain', skills: ['concept', 'apply'],
            figure: { svg: picBracket, alt: {
              vi: 'Hai ô 4(x − y) và −3x(x − y) với dải nhân tử chung là cả ngoặc (x − y)',
              en: 'Two tiles 4(x ' + MI + ' y) and ' + MI + '3x(x ' + MI + ' y) with a shared strip that is the bracket (x ' + MI + ' y)' } },
            prompt: { vi: 'Nhân tử chung của 4(x ' + MI + ' y) ' + MI + ' 3x(x ' + MI + ' y) là đa thức nào?',
              en: 'Which polynomial is the common factor of 4(x ' + MI + ' y) ' + MI + ' 3x(x ' + MI + ' y)?' },
            options: [
              { text: { vi: 'x ' + MI + ' y', en: 'x ' + MI + ' y' }, correct: true,
                feedback: { vi: 'Cả hai hạng tử đều chứa nguyên ngoặc (x ' + MI + ' y).', en: 'Both terms contain the whole bracket (x ' + MI + ' y).' } },
              { text: { vi: '4 ' + MI + ' 3x', en: '4 ' + MI + ' 3x' },
                gate: {
                  prompt: { vi: 'Hạng tử 4(x ' + MI + ' y) có chứa nhân tử 4 ' + MI + ' 3x không?', en: 'Does the term 4(x ' + MI + ' y) contain the factor 4 ' + MI + ' 3x?' },
                  options: [
                    { text: { vi: 'Không, nên 4 ' + MI + ' 3x không là nhân tử chung', en: 'No, so 4 ' + MI + ' 3x is not a common factor' }, correct: true },
                    { text: { vi: 'Có, vì số 4 có trong 4 ' + MI + ' 3x', en: 'Yes, since the 4 appears in 4 ' + MI + ' 3x' } },
                    { text: { vi: 'Không, nhưng 4 ' + MI + ' 3x vẫn là nhân tử chung vì đứng ngoài ngoặc', en: 'No, but 4 ' + MI + ' 3x is still the common factor since it sits outside the bracket' } }
                  ]
                },
                feedback: { vi: 'Đó là phần còn lại, không phải phần chung của hai hạng tử.', en: 'That is what is left over, not what the terms share.' } },
              { text: { vi: '3x', en: '3x' },
                feedback: { vi: 'Hạng tử đầu 4(x ' + MI + ' y) không có x.', en: 'The first term 4(x ' + MI + ' y) has no x.' } },
              { text: { vi: '(x ' + MI + ' y)(4 ' + MI + ' 3x), đây là cả tích chứ không riêng nhân tử chung', en: '(x ' + MI + ' y)(4 ' + MI + ' 3x), that is the whole product, not the shared factor' },
                feedback: { vi: 'Cái này là kết quả cuối, đề bài chỉ hỏi nhân tử chung.', en: 'That is the final answer; the question asks only for the shared factor.' } }
            ],
            explain: { vi: 'Nhân tử chung có thể là một đa thức. Nhìn mắt thường thấy (x ' + MI + ' y) xuất hiện nguyên vẹn ở cả hai hạng tử.', en: 'A common factor may itself be a polynomial. The bracket (x ' + MI + ' y) appears whole in both terms.' } },

          { id: 'p-flip', type: 'mcq', kind: 'what-if', skills: ['reason'],
            prompt: { vi: 'Bỏ dấu trừ ở hạng tử cuối thì 3x² + 6x ' + MI + ' 4x + 8 còn nhóm ra tích hai ngoặc như cũ không?',
              en: 'Drop the minus on the last term: does 3x² + 6x ' + MI + ' 4x + 8 still group into a product of two brackets?' },
            hint: { vi: 'Rút nhân tử chung từng cặp như cũ, rồi xem hai ngoặc còn giống hệt nhau không.', en: 'Factor each pair as before, then check whether the two brackets are still identical.' },
            options: [
              { text: { vi: 'Không, ' + MI + '4x + 8 chỉ rút ra được 4(' + MI + 'x + 2), lệch dấu với (x + 2)', en: 'No, ' + MI + '4x + 8 gives only 4(' + MI + 'x + 2), the wrong sign next to (x + 2)' }, correct: true,
                feedback: { vi: 'Đúng: hai ngoặc (x + 2) và (' + MI + 'x + 2) khác nhau nên không đặt chung được.', en: 'Right: the brackets (x + 2) and (' + MI + 'x + 2) differ, so nothing can be shared.' } },
              { text: { vi: 'Còn, vì đổi dấu một hạng tử không làm thay đổi cách nhóm', en: 'Yes, because one sign change cannot affect the grouping' },
                feedback: { vi: 'Nhóm ra tích chỉ khi hai ngoặc trùng nhau; đổi dấu là ngoặc đổi theo.', en: 'Grouping gives a product only when the brackets match; change a sign and the bracket changes too.' } },
              { text: { vi: 'Còn, vì 3x² + 6x ' + MI + ' 4x + 8 = 3x² + 2x + 8 rồi đặt nhân tử chung 2', en: 'Yes, since 3x² + 6x ' + MI + ' 4x + 8 = 3x² + 2x + 8 and then 2 is a common factor' },
                feedback: { vi: '3x² + 2x + 8 không có nhân tử chung vì 3 không chia hết cho 2.', en: '3x² + 2x + 8 shares no factor, because 3 is not divisible by 2.' } },
              { text: { vi: 'Không, vì hai cặp hạng tử khi đó chẳng còn nhân tử chung nào', en: 'No, because then neither pair has a common factor left' },
                feedback: { vi: 'Từng cặp vẫn rút được: 3x² + 6x = 3x(x + 2) và ' + MI + '4x + 8 = 4(' + MI + 'x + 2).', en: 'Each pair still factors: 3x² + 6x = 3x(x + 2) and ' + MI + '4x + 8 = 4(' + MI + 'x + 2).' } }
            ],
            explain: {
              vi: 'Cặp đầu không đổi: 3x² + 6x = 3x(x + 2). Cặp cuối thì ' + MI + '4x + 8 = 4(' + MI + 'x + 2), dấu của x ngược với (x + 2) nên hết ngoặc chung. Nhóm chéo cũng tắc: 3x² ' + MI + ' 4x + 6x + 8 = x(3x ' + MI + ' 4) + 2(3x + 4). Gom lại thành 3x² + 2x + 8 thì vô lí, vì không tìm được hai số nguyên có tích 3' + DOT + '8 = 24 và tổng 2.',
              en: 'The first pair is unchanged: 3x² + 6x = 3x(x + 2). The last pair becomes ' + MI + '4x + 8 = 4(' + MI + 'x + 2), whose x has the opposite sign, so the shared bracket is gone. Cross-grouping fails too: 3x² ' + MI + ' 4x + 6x + 8 = x(3x ' + MI + ' 4) + 2(3x + 4). And 3x² + 2x + 8 cannot be factored, since no two integers have product 3' + DOT + '8 = 24 and sum 2.'
            } },

          { id: 'p-sort', type: 'classify', kind: 'explain', skills: ['concept'],
            prompt: { vi: 'Xếp mỗi đa thức vào cách nên làm đầu tiên.', en: 'Put each polynomial in the method to try first.' },
            buckets: [
              { id: 'common', label: { vi: 'Đặt nhân tử chung', en: 'Common factor' } },
              { id: 'identity', label: { vi: 'Dùng hằng đẳng thức', en: 'Use an identity' } },
              { id: 'group', label: { vi: 'Nhóm các hạng tử', en: 'Group the terms' } }
            ],
            items: [
              { text: { vi: '8x² + 4x', en: '8x² + 4x' }, bucket: 'common',
                feedback: { vi: 'Cả hai hạng tử có chung 4x, nên rút 4x(x + 1).', en: 'Both terms share 4x, giving 4x(x + 1).' } },
              { text: { vi: 'x² ' + MI + ' 49', en: 'x² ' + MI + ' 49' }, bucket: 'identity',
                feedback: { vi: 'Không có nhân tử chung, nhưng đây là hiệu hai bình phương.', en: 'No common factor, but it is a difference of squares.' } },
              { text: { vi: 'xy + x + 3y + 3', en: 'xy + x + 3y + 3' }, bucket: 'group',
                feedback: { vi: 'Bốn hạng tử không chung nhau, nhóm hai cặp được (x + 3)(y + 1).', en: 'Nothing shared by all four; pairing gives (x + 3)(y + 1).' } },
              { text: { vi: '27x³ ' + MI + ' 1', en: '27x³ ' + MI + ' 1' }, bucket: 'identity',
                feedback: { vi: '27x³ = (3x)³ và 1 = 1³, hiệu hai lập phương.', en: '27x³ = (3x)³ and 1 = 1³, a difference of cubes.' } },
              { text: { vi: 'x³ ' + MI + ' 5x²', en: 'x³ ' + MI + ' 5x²' }, bucket: 'common',
                feedback: { vi: 'Chung x², rút ra x²(x ' + MI + ' 5).', en: 'They share x², so x²(x ' + MI + ' 5).' } },
              { text: { vi: 'a² + ab + ac + bc', en: 'a² + ab + ac + bc' }, bucket: 'group',
                feedback: { vi: 'Nhóm (a² + ab) với (ac + bc) được (a + b)(a + c).', en: 'Group (a² + ab) with (ac + bc) to get (a + b)(a + c).' } },
              { text: { vi: '4x² + 12x + 9', en: '4x² + 12x + 9' }, bucket: 'identity',
                feedback: { vi: 'Đó là (2x + 3)² vì 12x = 2' + DOT + '2x' + DOT + '3.', en: 'It is (2x + 3)² since 12x = 2' + DOT + '2x' + DOT + '3.' } }
            ],
            explain: { vi: 'Luôn nhìn nhân tử chung trước, vì nó gọn nhất. Không có thì mới xét số hạng để nhận ra mẫu, bốn hạng trở lên thì nhóm.', en: 'Look for a common factor first because it is the cheapest move. Without one, count the terms: two or three may fit a pattern, four or more suggests grouping.' } },

          { id: 'p-identity', type: 'mcq', kind: 'explain', skills: ['apply'],
            prompt: { vi: 'Phân tích x² ' + MI + ' 2xy + y² ' + MI + ' 9 thành tích.', en: 'Factor x² ' + MI + ' 2xy + y² ' + MI + ' 9 into a product.' },
            options: [
              { text: { vi: '(x ' + MI + ' y + 3)(x ' + MI + ' y ' + MI + ' 3)', en: '(x ' + MI + ' y + 3)(x ' + MI + ' y ' + MI + ' 3)' }, correct: true,
                feedback: { vi: 'Ba hạng tử đầu là (x ' + MI + ' y)², rồi dùng a² ' + MI + ' b² với b = 3.', en: 'The first three terms are (x ' + MI + ' y)², then a² ' + MI + ' b² with b = 3.' } },
              { text: { vi: '(x ' + MI + ' y + 3)' + M.SUP[2], en: '(x ' + MI + ' y + 3)²' },
                feedback: { vi: 'Bình phương đó cho +6(x ' + MI + ' y), đa thức đã cho không có hạng tử này.', en: 'That square adds 6(x ' + MI + ' y), which the polynomial does not have.' } },
              { text: { vi: '(x + y + 3)(x + y ' + MI + ' 3), dấu của 2xy bị ngược', en: '(x + y + 3)(x + y ' + MI + ' 3), the sign of 2xy comes out wrong' },
                feedback: { vi: 'Tích đó khai triển thành x² + 2xy + y² ' + MI + ' 9, hạng tử giữa mang dấu cộng.', en: 'It expands to x² + 2xy + y² ' + MI + ' 9, with the middle term positive.' } },
              { text: { vi: '(x ' + MI + ' y)(x ' + MI + ' y) ' + MI + ' 9, vẫn còn phép trừ ngoài tích', en: '(x ' + MI + ' y)(x ' + MI + ' y) ' + MI + ' 9, a subtraction still outside the product' },
                feedback: { vi: 'Đây chưa phải là một tích của các đa thức.', en: 'This is not yet a product of polynomials.' } }
            ],
            explain: { vi: 'Nhóm ba hạng tử thành bình phương của một hiệu, rồi coi 9 là 3² và dùng hiệu hai bình phương. Hai cách làm nối nhau chứ không loại nhau.', en: 'Gather three terms into a square of a difference, read 9 as 3² and use the difference of squares. The methods chain together.' } },

          { id: 'p-roots', type: 'numeric', kind: 'compute', skills: ['compute', 'apply'],
            figure: { svg: picBranch, alt: {
              vi: 'Tích x(2x + 1) = 0 rẽ hai nhánh x = 0 và 2x + 1 = 0 với nghiệm −1/2',
              en: 'The product x(2x + 1) = 0 splits into x = 0 and 2x + 1 = 0 giving the root ' + MI + '1/2' } },
            prompt: { vi: 'Phương trình 2x² + x = 0 có hai nghiệm. Nhập nghiệm khác 0.', en: 'The equation 2x² + x = 0 has two roots. Enter the one that is not 0.' },
            hint: { vi: 'Đặt nhân tử chung ra ngoài trước, rồi giải tiếp thừa số còn lại.', en: 'Take the common factor out first, then finish solving the other factor.' },
            answer: -0.5, tolerance: 0.0001,
            commonErrors: [
              { value: 0, feedback: { vi: 'x = 0 đúng là một nghiệm, nhưng đề bài hỏi nghiệm còn lại.', en: 'x = 0 is indeed a root, but the question asks for the other one.' } },
              { value: -2, feedback: { vi: 'Từ 2x + 1 = 0 phải trừ 1 rồi chia 2, được x = ' + MI + '1/2 chứ không phải ' + MI + '2.', en: 'From 2x + 1 = 0 subtract 1 then divide by 2 to get x = ' + MI + '1/2, not ' + MI + '2.' } },
              { value: 0.5, feedback: { vi: 'Thử x = 1/2: 2' + DOT + '1/4 + 1/2 = 1, khác 0. Quên dấu trừ.', en: 'Try x = 1/2: 2' + DOT + '1/4 + 1/2 = 1, not 0. The minus went missing.' } },
              { value: -1, feedback: { vi: 'Thử x = ' + MI + '1: 2' + DOT + '1 ' + MI + ' 1 = 1, khác 0.', en: 'Try x = ' + MI + '1: 2' + DOT + '1 ' + MI + ' 1 = 1, not 0.' } }
            ],
            wrongFeedback: { vi: 'Viết 2x² + x = x(2x + 1) trước đã, rồi cho từng thừa số bằng 0.', en: 'First write 2x² + x as x(2x + 1), then set each factor to zero.' },
            explain: { vi: 'x(2x + 1) = 0 cho x = 0 hoặc 2x + 1 = 0. Nghiệm khác 0 là x = ' + MI + '1/2, thử lại: 2' + DOT + '1/4 ' + MI + ' 1/2 = 0.',
              en: 'x(2x + 1) = 0 gives x = 0 or 2x + 1 = 0. The other root is x = ' + MI + '1/2, and 2' + DOT + '1/4 ' + MI + ' 1/2 = 0.' } },

          { id: 'p-connect', type: 'mcq', kind: 'connect', skills: ['reason'],
            prompt: { vi: 'Bài hằng đẳng thức đã học cho con cách kiểm tra x² ' + MI + ' 4 = (x + 2)(x ' + MI + ' 2) như thế nào?',
              en: 'How does the identities lesson help you check x² ' + MI + ' 4 = (x + 2)(x ' + MI + ' 2)?' },
            options: [
              { text: { vi: 'Nhân hai ngoặc ra theo mẫu hiệu hai bình phương thì được lại x² ' + MI + ' 4', en: 'Multiply the brackets with the difference of squares pattern and x² ' + MI + ' 4 comes back' }, correct: true,
                feedback: { vi: '(x + 2)(x ' + MI + ' 2) = x² ' + MI + ' 2² = x² ' + MI + ' 4.', en: '(x + 2)(x ' + MI + ' 2) = x² ' + MI + ' 2² = x² ' + MI + ' 4.' } },
              { text: { vi: 'Cộng hai ngoặc lại rồi so sánh với đa thức ban đầu', en: 'Add the two brackets together and compare with the polynomial' },
                feedback: { vi: 'Cộng thì không ra đa thức đã cho; phải nhân.', en: 'Adding never returns the polynomial; you must multiply.' } },
              { text: { vi: 'Thay x = 2 vào hai vế thì hai vế bằng nhau, vậy đẳng thức đúng với mọi x', en: 'Both sides agree at x = 2, so the identity holds for every x' },
                feedback: { vi: 'Một giá trị chỉ là một phép thử. Muốn chắc, hãy khai triển cả tích.', en: 'One value is only a spot check. To be sure, expand the whole product.' } },
              { text: { vi: 'Bài hằng đẳng thức không liên quan gì vì bài này không có bình phương của một tổng', en: 'The identities lesson is unrelated because no square of a sum appears here' },
                feedback: { vi: 'x² ' + MI + ' 4 chính là hiệu hai bình phương, một trong các mẫu đã học.', en: 'x² ' + MI + ' 4 is exactly a difference of squares, one of the patterns you learned.' } }
            ],
            explain: { vi: 'Phân tích và khai triển là hai chiều của cùng một hằng đẳng thức. Chiều nào cũng dùng được mẫu cũ.', en: 'Factoring and expanding are the two directions of one and the same identity. Either direction uses the pattern you already know.' } }
        ]
      },

      /* ---------- 6 ---------- */
      apply: {
        intro: {
          vi: 'Ngoài đời, viết thành tích giúp tính nhanh. Cái sân vuông có bể vuông ở giữa, bộ bàn xếp mua theo lô, quả bóng bay lên rồi rơi xuống, cả ba đều rút được về một phép nhân.',
          en: 'Outside class, writing a product makes arithmetic fast. A square yard with a square pond, chairs bought in sets and a ball thrown up all shrink to one multiplication.'
        },
        figure: { svg: figFrame, alt: {
          vi: 'Hình vuông cạnh 15 m vẽ đúng tỉ lệ, trong đó có ô vuông cạnh 9 m, dải sân xung quanh rộng 3 m',
          en: 'A square of side 15 m drawn to scale with an inner square of side 9 m, the yard strip around it 3 m wide'
        } },
        questions: [
          { id: 'a-path', type: 'mcq', kind: 'real-world', skills: ['visual', 'apply'],
            prompt: { vi: 'Sân trường hình vuông cạnh 15 m, giữa sân là bể nước hình vuông cạnh 9 m như hình trên. Diện tích phần sân quanh bể là bao nhiêu mét vuông?',
              en: 'The school yard is a square of side 15 m and a square water tank of side 9 m sits in the middle, as above. How many square metres of yard are left around the tank?' },
            options: [
              { text: { vi: '(15 + 9)(15 ' + MI + ' 9) = 144', en: '(15 + 9)(15 ' + MI + ' 9) = 144' }, correct: true,
                feedback: { vi: '15² ' + MI + ' 9² là hiệu hai bình phương, 24' + DOT + '6 = 144.', en: '15² ' + MI + ' 9² is a difference of squares: 24' + DOT + '6 = 144.' } },
              { text: { vi: '(15 ' + MI + ' 9)' + M.SUP[2] + ' = 36, chỉ là ô trong góc', en: '(15 ' + MI + ' 9)² = 36, only the small square' },
                feedback: { vi: '(15 ' + MI + ' 9)² = 6² = 36, bé hơn diện tích bể nước kia.', en: '(15 ' + MI + ' 9)² = 6² = 36, smaller than the tank itself.' } },
              { text: { vi: '15² + 9² = 306, coi như cộng hai diện tích', en: '15² + 9² = 306, adding the two areas instead' },
                feedback: { vi: 'Phần sân là hiệu hai diện tích, không phải tổng.', en: 'The yard is a difference of areas, not a sum.' } },
              { text: { vi: '15' + DOT + '9 = 135, lấy cạnh ngoài nhân cạnh trong', en: '15' + DOT + '9 = 135, outer side times inner side' },
                feedback: { vi: 'Nhân hai cạnh cho diện tích một hình chữ nhật khác, không phải phần sân.', en: 'That multiplies two sides of a different rectangle, not the yard strip.' } }
            ],
            explain: { vi: 'Diện tích phần sân bằng 15² ' + MI + ' 9². Dùng hiệu hai bình phương thì 15² ' + MI + ' 9² = (15 + 9)(15 ' + MI + ' 9) = 24' + DOT + '6 = 144 m², tính nhẩm được vì không phải bình phương số lớn.',
              en: 'The yard area is 15² ' + MI + ' 9². As a difference of squares it becomes (15 + 9)(15 ' + MI + ' 9) = 24' + DOT + '6 = 144 m², easy mental maths since no big square is needed.' } },

          { id: 'a-bill', type: 'numeric', kind: 'real-world', skills: ['compute', 'apply'],
            prompt: { vi: 'Trường mua 18 bộ bàn ghế, mỗi bộ có 1 bàn giá 250 nghìn và 2 ghế giá 75 nghìn một chiếc. Tổng số tiền là bao nhiêu nghìn đồng?',
              en: 'A school buys 18 desk sets. Each set has one desk costing 250 thousand and two chairs at 75 thousand each. How many thousand dong in total?' },
            answer: 7200, tolerance: 0, unit: { vi: 'nghìn đồng', en: 'thousand dong' },
            commonErrors: [
              { value: 5850, feedback: { vi: '5850 = 18' + DOT + '(250 + 75), con mới tính một chiếc ghế của mỗi bộ.', en: '5850 = 18' + DOT + '(250 + 75), only one chair per set was counted.' } },
              { value: 4500, feedback: { vi: '4500 = 18' + DOT + '250, mới chỉ có tiền bàn, chưa có ghế.', en: '4500 = 18' + DOT + '250, desks only, no chairs yet.' } },
              { value: 8100, feedback: { vi: '8100 = 18' + DOT + '450, tức là lấy ghế 100 nghìn. Ghế chỉ 75 nghìn.', en: '8100 = 18' + DOT + '450, which prices a chair at 100 thousand instead of 75.' } }
            ],
            wrongFeedback: { vi: 'Viết tổng tiền thành 18' + DOT + '(250 + 2' + DOT + '75) rồi rút nhân tử chung 18.', en: 'Write the bill as 18' + DOT + '(250 + 2' + DOT + '75) and take the common factor 18 out.' },
            explain: { vi: 'Tiền một bộ là 250 + 2' + DOT + '75 = 400 nghìn. Tổng tiền là 18' + DOT + '400 = 7200 nghìn đồng. Đặt nhân tử chung 18 ra ngoài khiến phép nhân trở nên tròn số.',
              en: 'One set costs 250 + 2' + DOT + '75 = 400 thousand. The bill is 18' + DOT + '400 = 7200 thousand dong. Sharing the factor 18 turns the multiplication into round numbers.' } },

          { id: 'a-ball', type: 'mcq', kind: 'what-if', skills: ['apply', 'reason'],
            prompt: { vi: 'Độ cao của quả bóng so với mặt đất là h = 20t ' + MI + ' 5t² (mét, giây). Nếu gió làm mất hạng tử ' + MI + '5t², tức h = 20t, thì bóng còn chạm đất nữa không?',
              en: 'A ball flies up with height h = 20t ' + MI + ' 5t² (metres, seconds). If the wind removes the ' + MI + '5t² term so that h = 20t, does the ball ever come back to the ground?' },
            hint: { vi: 'Cho 20t bằng 0 rồi đếm xem có bao nhiêu thời điểm bóng chạm đất.', en: 'Set 20t to 0 and count how many moments put the ball on the ground.' },
            options: [
              { text: { vi: 'Không, vì 20t = 0 chỉ tại t = 0, độ cao chỉ tăng', en: 'No, since 20t = 0 only at t = 0 and the height keeps growing' }, correct: true,
                feedback: { vi: 'Hạng tử ' + MI + '5t² chính là cái làm bóng rơi. Mất nó thì không còn nghiệm nào khác 0.', en: 'The term ' + MI + '5t² is what brings the ball down. Without it there is no root beyond 0.' } },
              { text: { vi: 'Còn, vẫn ở giây thứ 4 như cũ vì 20' + DOT + '4 = 80', en: 'Yes, still at 4 seconds, since 20' + DOT + '4 = 80' },
                feedback: { vi: 'Tại t = 4, h = 20' + DOT + '4 = 80 m, bóng ở trên cao chứ chưa rơi.', en: 'At t = 4, h = 20' + DOT + '4 = 80 m, so the ball is still up in the air.' } },
              { text: { vi: 'Còn, vì 20t là tích nên có thừa số bằng 0', en: 'Yes, because 20t is a product and one factor can be zero' },
                gate: {
                  prompt: { vi: '20t = 0 chỉ tại t = 0. Thời điểm t = 0 là lúc nào?', en: '20t = 0 only at t = 0. What moment is t = 0?' },
                  options: [
                    { text: { vi: 'Lúc vừa ném bóng lên', en: 'The moment the ball is thrown' }, correct: true },
                    { text: { vi: 'Lúc bóng rơi chạm đất', en: 'The moment the ball lands' } },
                    { text: { vi: 'Lúc bóng lên cao nhất', en: 'The moment the ball is highest' } }
                  ]
                },
                feedback: { vi: '20t = 0 chỉ khi t = 0, vì thừa số 20 không bao giờ bằng 0.', en: '20t = 0 only when t = 0, because the factor 20 is never zero.' } },
              { text: { vi: 'Không xác định được vì chưa biết bóng nặng bao nhiêu', en: 'Cannot tell, since the weight of the ball is unknown' },
                feedback: { vi: 'Công thức h đã đủ để trả lời, không cần khối lượng.', en: 'The formula for h is enough; mass is not needed.' } }
            ],
            explain: { vi: 'Với công thức gốc, h = 5t(4 ' + MI + ' t) nên bóng chạm đất tại t = 0 và t = 4. Bỏ ' + MI + '5t² thì chỉ còn tích 20t, thừa số 20 không bao giờ bằng 0, vì vậy không còn nghiệm nào khác.',
              en: 'For the real formula, h = 5t(4 ' + MI + ' t), so the ball is on the ground at t = 0 and t = 4. Drop the ' + MI + '5t² term and only 20t is left; the factor 20 is never zero, so no other root exists.' } },

          { id: 'a-connect', type: 'mcq', kind: 'connect', skills: ['reason'],
            prompt: { vi: 'Bài lập phương dạy a³ ' + MI + ' b³ = (a ' + MI + ' b)(a² + ab + b²). Điều đó nói gì về x³ ' + MI + ' 27?',
              en: 'The cubes lesson taught a³ ' + MI + ' b³ = (a ' + MI + ' b)(a² + ab + b²). What does that say about x³ ' + MI + ' 27?' },
            figure: {
              svg: "<svg viewBox=\"0 0 400 450\" role=\"img\" aria-label=\"Sơ đồ nối hiệu hai lập phương với phân tích x³ − 27\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"218\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Hiệu hai lập</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"76\" font-size=\"22\">phương</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"99\" font-size=\"18\">Earlier: Difference of cubes</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"131\" font-size=\"22\">a³ − b³ = (a − b)(a² + ab +</text><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"159\" font-size=\"22\">b²)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"191\" font-size=\"22\">Mẫu tổng quát</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"214\" font-size=\"18\">General pattern</text></g><path d=\"M200,238 L200,266 M193,257 L200,266 L207,257\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"272\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"306\" font-size=\"22\">Phân tích thành nhân tử</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"329\" font-size=\"18\">Factoring x³ − 27</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"363\" font-size=\"24\">x³ − 27 = x³ − (?)³</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"395\" font-size=\"22\">Tìm a = x và b = ?</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"418\" font-size=\"18\">Match a = x and b = ?</text></g></svg>",
              alt: { vi: 'Nhận ra 27 là lập phương của số nào để áp dụng ngay mẫu hiệu hai lập phương.', en: 'Recognise 27 as a cube to apply the difference-of-cubes pattern directly.' }
            },
            options: [
              { text: { vi: 'Lấy b = 3 vì 27 = 3³, được (x ' + MI + ' 3)(x² + 3x + 9)', en: 'Take b = 3 since 27 = 3³, giving (x ' + MI + ' 3)(x² + 3x + 9)' }, correct: true,
                feedback: { vi: 'Đúng mẫu với a = x, b = 3.', en: 'Exactly the pattern with a = x and b = 3.' } },
              { text: { vi: 'Lấy b = 9 vì 9' + DOT + '3 = 27, được (x ' + MI + ' 9)(x² + 9x + 81)', en: 'Take b = 9 since 9' + DOT + '3 = 27, giving (x ' + MI + ' 9)(x² + 9x + 81)' },
                feedback: { vi: 'b phải là số mà lập phương của nó bằng 27, tức 3³ chứ không phải 9' + DOT + '3.', en: 'b is the number whose cube is 27, namely 3³, not 9' + DOT + '3.' } },
              { text: { vi: 'Không dùng được mẫu nào vì x³ ' + MI + ' 27 có hai hạng tử', en: 'No pattern fits, because x³ ' + MI + ' 27 has only two terms' },
                feedback: { vi: 'Hai hạng tử chính là dấu hiệu của hiệu hai lập phương, không phải đường cụt.', en: 'Two terms are the sign of a difference of cubes, not a dead end.' } },
              { text: { vi: 'Phải dùng hiệu hai bình phương vì 27 gần 25 = 5²', en: 'Use the difference of squares because 27 is close to 25 = 5²' },
                feedback: { vi: 'Gần thì không thế vào mẫu được; 27 không phải số chính phương.', en: 'Being close is not enough; 27 is not a perfect square.' } }
            ],
            explain: { vi: 'Nhận ra 27 = 3³ là nửa việc, nửa còn lại là thế đúng a = x, b = 3 vào mẫu. Khai triển lại tích thì được x³ ' + MI + ' 27.',
              en: 'Seeing 27 = 3³ is half the job; the other half is substituting a = x and b = 3 into the pattern. Expanding the product returns x³ ' + MI + ' 27.' } }
        ]
      },

      /* ---------- 7 ---------- */
      review: {
        cards: [
          { id: 'f8-def', front: { vi: 'Phân tích đa thức thành nhân tử là gì?', en: 'What is factoring a polynomial into factors?' },
            back: { vi: 'Là biến đổi đa thức đó thành một tích của những đa thức. Viết ngược lại, từ tích ra tổng, là khai triển.', en: 'It is transforming that polynomial into a product of polynomials. Going the other way, from product to sum, is expanding.' } },
          { id: 'f8-common', front: { vi: 'Tìm nhân tử chung của một đa thức thế nào?', en: 'How do you find the common factor of a polynomial?' },
            back: { vi: 'Lấy ước chung lớn nhất của các hệ số, rồi mỗi biến xuất hiện ở mọi hạng tử lấy với số mũ nhỏ nhất.', en: 'Take the greatest common divisor of the coefficients, then each variable present in every term at its smallest power.' } },
          { id: 'f8-one', front: { vi: 'Rút 2y khỏi hạng tử 2y thì trong ngoặc còn gì?', en: 'After taking 2y out of the term 2y, what is left in the bracket?' },
            back: { vi: 'Còn số 1, vì 2y = 2y' + DOT + '1. Quên mất số 1 là làm mất cả hạng tử.', en: 'The number 1, because 2y = 2y' + DOT + '1. Forgetting it loses the whole term.' } },
          { id: 'f8-group', front: { vi: 'Khi nào thì nên nhóm hạng tử?', en: 'When should you group terms?' },
            back: { vi: 'Khi cả đa thức không có nhân tử chung. Ghép từng cặp để hai ngoặc trùng nhau rồi đặt chung.', en: 'When no factor is shared by all terms. Pair the terms so the two brackets match, then share the bracket.' } },
          { id: 'f8-sign', front: { vi: 'Cặp hạng tử ra ngoặc ngược dấu thì xử lý thế nào?', en: 'What if a pair gives the bracket with the opposite sign?' },
            back: { vi: 'Đổi dấu cả ngoặc, ví dụ 4(' + MI + 'x ' + MI + ' 2) = ' + MI + '4(x + 2), rồi mới đặt nhân tử chung.', en: 'Flip the whole bracket, for instance 4(' + MI + 'x ' + MI + ' 2) = ' + MI + '4(x + 2), before taking the factor out.' } },
          { id: 'f8-form', front: { vi: 'Dấu hiệu nào báo nên dùng hằng đẳng thức?', en: 'What signals an identity?' },
            back: { vi: 'Hai hạng tử là bình phương hoặc lập phương, hoặc ba hạng tử khớp mẫu a² ± 2ab + b².', en: 'Two terms that are squares or cubes, or three terms matching a² ± 2ab + b².' } },
          { id: 'f8-check', front: { vi: 'Làm sao tự kiểm tra phép phân tích?', en: 'How can you check your own factoring?' },
            back: { vi: 'Khai triển tích ra. Được lại đúng đa thức ban đầu thì phép phân tích chắc chắn đúng.', en: 'Expand the product. If the original polynomial comes back, the factoring is certainly right.' } },
          { id: 'f8-zero', front: { vi: 'Vì sao viết thành tích lại giúp giải phương trình?', en: 'Why does writing a product help you solve an equation?' },
            back: { vi: 'Vì một tích bằng 0 khi có ít nhất một thừa số bằng 0, nên chỉ cần giải hai phương trình nhỏ.', en: 'Because a product is zero when at least one factor is zero, so you only solve two small equations.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
