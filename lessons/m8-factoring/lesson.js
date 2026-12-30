/* [Qoder-dot11] m8-factoring — Chương trình GDPT 2018 lớp 8: "Phân tích đa thức thành nhân tử".
 * Mọi hình đều vẽ từ model thuần của widget "m8-factoring/factor-lab": mỗi ô hình mang
 * data-c / data-left đúng hệ số, mỗi dòng công thức là chuỗi do model sinh ra, và model đã
 * khai triển lại từng tích trước khi vẽ. Số liệu, ví dụ, câu chữ và phản hồi đều tự soạn. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-factoring/factor-lab'].model;
  var TT = M.T, MI = M.MINUS, DOT = ' \u00b7 ', ARR = ' \u2192 ';
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8';
  var ORANGE = '#c2410c', PURPLE = '#6d28d9', TEAL = '#0f766e';

  /* Luật 91: chữ trung lập (VI === EN) dùng <text> thường (>= 18px);
   * chữ song ngữ (VI !== EN) dùng <g class="bi-svg"> với .vi >= 21px, .en >= 18px, giãn dòng >= 1.15*fs. */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function T(x, y, vi, en, o) {
    o = o || {};
    var anchor = o.anchor || 'middle';
    var fill = o.fill || INK;
    var weight = o.weight || 700;
    if (vi === en) {
      var fs0 = Math.max(18, o.size || 20);
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs0 +
        '" font-weight="' + weight + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    var fs = Math.max(21, o.size || 21);
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor +
      '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + esc(vi) +
      '</text><text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor +
      '" font-size="' + enFs + '" font-weight="' + weight + '" fill="' + fill + '">' + esc(en) +
      '</text></g>';
  }

  function F(x, y, s, size, fill, anchor) {
    return T(x, y, s, s, { size: size || 20, weight: 800, fill: fill || INK, anchor: anchor || 'middle' });
  }
  function L(x, y, vi, en, size, fill, anchor) {
    return T(x, y, vi, en, { size: Math.max(21, size || 21), weight: 700, fill: fill || MUTED, anchor: anchor || 'middle' });
  }
  function box(x, y, w, h, fill, stroke, cls) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill +
      '" stroke="' + stroke + '" stroke-width="2.5"' + (cls ? ' class="' + cls + '"' : '') + '/>';
  }
  function pick(o, k, v) { var n = {}, x; for (x in o) n[x] = o[x]; n[k] = v; return n; }
  /** một hàng ô hạng tử; dải teal là nhân tử chung, phần còn lại (có dấu) rộng theo |hệ số|: dải nhân phần còn lại ra lại hạng tử. */
  function tiles(ts, o) {
    var lay = M.tileLayout(ts, o), s = '';
    lay.items.forEach(function (it) {
      s += '<rect x="' + it.x + '" y="' + it.y + '" width="' + it.w + '" height="' + it.h + '" rx="8" fill="' +
        (it.sign < 0 ? '#fee2e2' : '#dbeafe') + '" stroke="' + (it.sign < 0 ? RED : BLUE) +
        '" stroke-width="2.5" class="tile" data-c="' + it.coef + '" data-left="' + it.left +
        '" data-u="' + it.u + '" data-band="' + it.band + '"/>';
      if (it.band) {
        s += '<rect x="' + it.x + '" y="' + it.y + '" width="' + it.band + '" height="' + it.h + '" rx="8" fill="#99f6e4" stroke="' + TEAL + '" stroke-width="2.5" class="band" data-band="' + it.band + '"/>';
        s += F(it.x + it.band / 2, it.y + it.h / 2 + 6, it.bandLabel, 18, TEAL);
        s += F(it.x + it.band + (it.w - it.band) / 2, it.y + it.h / 2 + 6, M.termText(it.leftover), 18, INK);
      } else {
        s += F(it.x + it.w / 2, it.y + it.h / 2 + 6, it.label, 18, INK);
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
  var t12 = [TT(3, { x: 2 }), TT(1, { x: 1 })], po2 = M.pullOut(t12), mx2 = M.mix(t12);
  var tProd = [TT(1, { x: 2 }), TT(-2, { x: 1, y: 1 })], poPr = M.pullOut(tProd);
  var tSum = [TT(1, { x: 2 }), TT(1, {})];
  var gwA = M.groupWays(M.LAB.group[0], 0), gwB = M.groupWays(M.LAB.group[0], 1), gwF = M.groupWays(M.LAB.group[1], 0);
  var gwF2 = M.groupWays(M.LAB.group[1], 1), gwC0 = M.groupWays(M.LAB.group[2], 0), gwC1 = M.groupWays(M.LAB.group[2], 1);
  var t3 = [TT(1, { x: 3 }), TT(-1, { x: 1 })], mx3x = M.mix(t3);
  var fm36 = M.form('a2-b2', [TT(1, { x: 1 })], [TT(6, {})]);
  var fm4 = M.form('a2-b2', [TT(1, { x: 1 })], [TT(2, {})]);
  var fm8 = M.form('a3-b3', [TT(1, { x: 1 })], [TT(2, {})]);
  /* Ví dụ minh hoạ: ba hạng tử đầu gom thành bình phương. Câu p-identity phải tự đặt dấu trừ trước ba hạng tử cuối. */
  var fmFour = M.form('a2-b2', [TT(1, { x: 1 }), TT(-1, { y: 1 })], [TT(3, {})]);
  var mx3 = M.mix([TT(3, { x: 3 }), TT(-12, { x: 1 })]);
  var lost = M.mul([TT(2, { y: 1 })], [TT(3, { y: 2 })]);
  var cut = M.squareCut(5, 2), fr = M.frame(15, 9);

  /* ---------- 1. hook ---------- */
  var figHook = card(
    F(200, 34, '3x' + M.SUP[2] + ' + x = 0', 26, INK) +
    L(200, 66, 'Đoán được mấy số x?', 'How many values of x?', 21, MUTED) +
    rowC(t12, { u: 30, h: 42, gap: 10 }, 86, 108).svg +
    arrow(160, 129, 192, 129, MUTED, 4) +
    rowC(t12, { u: 24, h: 42, gap: 10, band: 36, factor: po2.factor }, 292, 108).svg +
    L(200, 186, 'tích bằng 0 khi thừa số bằng 0', 'zero product has a zero factor', 21, MUTED),
    226);

  /* ---------- 3. why: cụm 1, tích hay tổng ---------- */
  var picProduct = card(
    F(200, 28, poPr.text.split(' = ')[0], 22, INK) +
    rowC(tProd, { u: 30, h: 40, gap: 10 }, 200, 44).svg +
    arrow(200, 96, 200, 116, MUTED, 4) +
    rowC(tProd, { u: 28, h: 42, gap: 10, band: bandOf(poPr.factor, 18), factor: poPr.factor }, 200, 122).svg +
    F(200, 192, poPr.text.split(' = ')[1], 24, GREEN),
    208);
  var picNotYet = card(
    F(200, 28, M.polyText(tSum), 22, INK) +
    rowC([TT(1, { x: 1 }), TT(1, { x: 1 })], { u: 34, h: 44, gap: 0 }, 150, 50).svg +
    '<rect x="86" y="42" width="128" height="60" rx="14" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="8 6"/>' +
    F(234, 80, '+', 24, RED) +
    rowC([TT(1, {})], { u: 40, h: 44, gap: 0 }, 286, 50).svg +
    F(200, 134, M.polyText(tSum) + ' = x' + DOT + 'x + 1', 20, INK) +
    L(200, 168, 'dấu cộng đứng ngoài tích', 'plus sits outside the product', 21, RED),
    208);
  var picBothWays = card(
    F(96, 108, fm36.text.split(' = ')[0], 22, INK) +
    F(302, 108, fm36.text.split(' = ')[1], 20, GREEN) +
    arrow(146, 74, 252, 74, GREEN, 4) + L(200, 32, 'phân tích', 'factor', 21, GREEN) +
    arrow(252, 146, 146, 146, ORANGE, 4) + L(200, 180, 'khai triển', 'expand', 21, ORANGE),
    220);
  /* ---------- cụm 2, đặt nhân tử chung ---------- */
  var pic6y = card(
    F(200, 28, po6.text.split(' = ')[0], 22, INK) +
    rowC(t6, { u: 30, h: 40, gap: 10 }, 200, 42).svg +
    arrow(200, 92, 200, 110, MUTED, 4) +
    rowC(t6, { u: 26, h: 44, gap: 10, band: bandOf(po6.factor, 18), factor: po6.factor }, 200, 116).svg +
    F(200, 190, po6.text.split(' = ')[1], 24, GREEN),
    206);
  /* 2y(3y²) chỉ trả lại ô 6y³; khung nét đứt là chỗ của hạng tử 2y, cùng tỉ lệ bề rộng với ô 6y³. */
  var picLost = card(
    F(200, 30, '2y(3y' + M.SUP[2] + ')', 22, INK) +
    arrow(200, 44, 200, 62, MUTED, 4) +
    rowC(lost, { u: 36, h: 44, gap: 10 }, 150, 68).svg +
    '<rect x="272" y="68" width="72" height="44" rx="8" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"/>' +
    F(294, 96, '2y', 20, RED) +
    '<path d="M316,81 L334,99 M334,81 L316,99" stroke="' + RED + '" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
    L(200, 142, 'ô 2y bị mất thật', 'the 2y tile is gone', 21, RED) +
    F(200, 202, po6.back, 20, GREEN),
    220);
  var picXcube = card(
    F(200, 28, poX.text.split(' = ')[0], 22, INK) +
    rowC(tX, { u: 34, h: 44, gap: 10, band: bandOf(poX.factor, 18), factor: poX.factor }, 200, 44).svg +
    F(200, 116, poX.text.split(' = ')[1], 24, GREEN) +
    L(200, 150, 'x² + 1 không rút tiếp được', 'x² + 1 factors no further', 21, MUTED) +
    F(200, 210, poX.back, 19, TEAL),
    228);
  var picBracket = card(
    F(200, 28, poP.text.split(' = ')[0], 20, INK) +
    rowC(tP, { u: 26, h: 44, gap: 10, band: 82, factor: poP.factor }, 200, 44).svg +
    F(200, 116, poP.text.split(' = ')[1], 22, GREEN) +
    L(200, 150, 'nhân tử chung là cả ngoặc', 'shared factor is a bracket', 21, MUTED) +
    F(200, 210, poP.back, 18, TEAL),
    228);
  var picQ = card(
    F(200, 28, poQ.text.split(' = ')[0], 19, INK) +
    rowC(tQ, { u: 50, h: 44, gap: 10, band: 92, factor: poQ.factor }, 200, 44).svg +
    F(200, 116, poQ.text.split(' = ')[1], 21, GREEN) +
    L(200, 150, 'ngoặc sau vẫn còn số 1', 'second bracket keeps 1', 21, MUTED) +
    F(200, 210, poQ.back, 18, TEAL),
    228);
  /* Hình cho c-common: chỉ hiện hai ô chưa rút và dấu hỏi, không lộ đáp án 2a²(5a − 3). */
  var picA = card(
    F(200, 30, poA.text.split(' = ')[0], 22, INK) +
    rowC(tA, { u: 20, h: 42, gap: 10 }, 200, 48).svg +
    arrow(200, 102, 200, 122, MUTED, 4) +
    F(200, 154, '= ? (? ' + MI + ' ?)', 22, TEAL) +
    L(200, 188, 'Rút hết phần chung của hai ô', 'Take out the full common part', 21, MUTED),
    228);
  /* ---------- cụm 3, nhóm hạng tử ---------- */
  function groupPic(g, h) {
    var H = (h || 206) + 20;
    var r = rowC(g.terms, { u: 40, h: 40, gap: 10, maxW: 360 }, 200, 40);
    var s = F(200, 26, String(g.text).split(' = ')[0], 19, MUTED) + r.svg, items = r.lay.items, eq = String(g.text).split(' = ');
    [[0, 1], [2, 3]].forEach(function (pr, gi) {
      var a = items[pr[0]], b = items[pr[1]], col = gi ? ORANGE : PURPLE;
      s += '<path d="M' + a.x + ' ' + (a.y + a.h + 3) + ' v9 h' + (b.x + b.w - a.x) + ' v-9" fill="none" stroke="' + col + '" stroke-width="3" class="brace"/>';
      s += F((a.x + b.x + b.w) / 2, a.y + a.h + 34, M.factorText(g.groups[gi].factor), 18, col);
    });
    if (g.flipped) s += F(200, H - 76, String(g.raw).split(' = ')[1], 19, INK);   // cặp cùng dấu thì hai dòng giống hệt nhau, chỉ in một
    s += F(200, H - 46, String(g.step).split(' = ')[1], 19, g.flipped ? ORANGE : INK);
    s += F(200, H - 14, eq[1], 22, GREEN);
    return card(s, H);
  }
  var picGroupA = groupPic(gwA, 206);
  var picGroupB = groupPic(gwB, 206);
  var picFlip = groupPic(gwF, 206);
  /** thẻ hình cho HAI cách nhóm của cùng một đa thức: một hàng ô + hai dòng tích. */
  function twoWays(g0, g1, h) {
    var s = F(200, 26, String(g0.text).split(' = ')[0], 20, INK) +
      rowC(g0.terms, { u: 40, h: 36, gap: 8, maxW: 356 }, 200, 40).svg;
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
    s += F(63, 24, String(cut.a), 18, BLUE);
    s += F(x0 + (cut.a - cut.b / 2) * u + 2, 24, String(cut.b), 18, RED);
    s += arrow(147, 92, 176, 92, MUTED, 4);
    var x1 = 226;
    cut.after.forEach(function (p) {
      s += '<rect x="' + (x1 + p.x * u - cut.b * u) + '" y="' + (y0 + p.y * u) + '" width="' + p.w * u + '" height="' + p.h * u +
        '" rx="4" fill="' + (p.id === 'move' ? '#bbf7d0' : '#dbeafe') + '" stroke="' + (p.id === 'move' ? GREEN : BLUE) +
        '" stroke-width="2.5" class="piece" data-side="' + p.w + '" data-area="' + p.area + '"/>';
      s += F(x1 + (p.x + p.w / 2) * u - cut.b * u, y0 + p.h * u / 2 + 6, String(p.area), 18, INK);
    });
    s += F(x1 + cut.rect.w * u / 2 - cut.b * u, y0 - 10, cut.rect.w + ' = ' + cut.a + ' + ' + cut.b, 18, INK);
    s += F(200, 176, fm4.text, 22, GREEN);
    s += L(200, 210, cut.area + ' ô = ' + cut.rect.w + DOT + cut.rect.h, cut.area + ' cells = ' + cut.rect.w + DOT + cut.rect.h, 21, MUTED);
    return card(s, 250);
  })();
  var picCube = card(
    F(200, 30, fm8.text.split(' = ')[0], 22, INK) +
    L(200, 62, '8 = 2³ nên b = 2', '8 = 2³, so b = 2', 21, MUTED) +
    F(200, 118, M.FORMS['a3-b3'].vi, 18, PURPLE) +
    F(200, 150, fm8.text.split(' = ')[1], 21, GREEN) +
    F(200, 182, 'x = 3: ' + M.value([TT(1, { x: 3 }), TT(-8, {})], { x: 3 }) + ' = ' +
      M.value(fm8.product[0], { x: 3 }) + DOT + M.value(fm8.product[1], { x: 3 }), 18, INK) +
    L(200, 216, 'thử số để chắc', 'a number check', 21, MUTED),
    254);
  var picFour = card(
    F(200, 28, fmFour.text.split(' = ')[0], 20, INK) +
    F(200, 58, '(' + M.polyText(fmFour.A) + ')' + M.SUP[2] + ' ' + MI + ' 3' + M.SUP[2], 20, ORANGE) +
    L(200, 90, 'ba hạng tử đầu là (x ' + MI + ' y)²', 'first three terms are (x ' + MI + ' y)²', 21, MUTED) +
    F(200, 148, M.FORMS['a2-b2'].vi, 18, PURPLE) +
    F(200, 180, fmFour.text.split(' = ')[1], 19, GREEN) +
    F(200, 212, 'x = 6, y = 1: ' + M.value(fmFour.poly, { x: 6, y: 1 }) + ' = ' +
      M.value(fmFour.product[0], { x: 6, y: 1 }) + DOT + M.value(fmFour.product[1], { x: 6, y: 1 }), 18, INK),
    230);
  /** ba mẫu hằng đẳng thức tổng quát (không in đáp án của c-identity và biến thể). */
  var picForms = card(
    L(200, 30, 'Ba mẫu cần gọi tên', 'Three patterns to spot', 21, MUTED) +
    F(200, 92, M.FORMS['a-b2'].vi, 19, PURPLE) +
    F(200, 128, M.FORMS['a+b2'].vi, 19, PURPLE) +
    F(200, 164, M.FORMS['a3+b3'].vi, 18, PURPLE) +
    L(200, 200, 'Nhìn hệ số rồi ghép đúng mẫu', 'Match coefficients to a pattern', 21, TEAL),
    240);
  /* ---------- cụm 5, phương trình tích ---------- */
  var picSplit2 = card(
    F(200, 28, mx2.text.split(' = ')[0], 22, INK) +
    rowC(t12, { u: 34, h: 42, gap: 10 }, 200, 42).svg +
    arrow(200, 94, 200, 112, MUTED, 4) +
    rowC(t12, { u: 28, h: 44, gap: 10, band: bandOf(mx2.step1.factor, 18), factor: mx2.step1.factor }, 200, 118).svg +
    F(200, 188, mx2.text.split(' = ')[1] + ' = 0', 24, GREEN),
    204);
  var picBranch = card(
    F(200, 26, 'x' + DOT + '(3x + 1) = 0', 21, INK) +
    '<path d="M200,36 L200,52 M200,52 L104,52 L104,68 M200,52 L296,52 L296,68" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
    box(34, 68, 140, 46, '#f1f5f9', BLUE) + F(104, 96, 'x = 0', 20, INK) +
    box(226, 68, 148, 46, '#f1f5f9', BLUE) + F(300, 96, '3x + 1 = 0', 19, INK) +
    F(300, 144, 'x = ' + MI + '1/3', 20, GREEN) +
    L(104, 144, 'thừa số một', 'first factor', 21, MUTED) +
    L(200, 204, 'thử ' + MI + '1/3: 3' + DOT + '1/9 ' + MI + ' 1/3 = 0', 'check ' + MI + '1/3: 3' + DOT + '1/9 ' + MI + ' 1/3 = 0', 21, GREEN) +
    L(200, 262, 'tại x = 1 hai thừa số khác 0', 'at x = 1 neither factor is 0', 21, MUTED),
    302);
  /* ---------- cụm 6, phối hợp: rút chung rồi mới tìm mẫu ---------- */
  var picX3x = card(
    F(200, 26, mx3x.text.split(' = ')[0], 21, INK) +
    rowC(t3, { u: 30, h: 36, gap: 10, band: bandOf(mx3x.step1.factor, 18), factor: mx3x.step1.factor }, 200, 38).svg +
    arrow(200, 82, 200, 96, MUTED, 4) +
    F(200, 120, mx3x.step1.text.split(' = ')[1], 19, INK) +
    F(200, 154, mx3x.text.split(' = ')[1], 21, GREEN),
    172);

  /* ---------- 4. summary (viewBox <= 400 theo Luật 91) ---------- */
  var figMap = '<svg viewBox="0 0 400 724" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="724" rx="18" fill="#f8fafc"/>' +
    box(46, 18, 308, 68, '#e0e7ff', PURPLE) +
    L(200, 48, 'Viết tổng thành tích', 'a sum becomes a product', 21, INK) +
    '<path d="M200,86 L200,104 M200,104 L102,104 L102,120 M200,104 L298,104 L298,120" fill="none" stroke="' + PURPLE + '" stroke-width="3"/>' +
    box(10, 120, 184, 102, '#f1f5f9', TEAL) +
    L(102, 150, 'Nhân tử chung', 'common factor', 21, TEAL) +
    F(102, 208, eqOf(po6).right, 18, INK) +
    box(206, 120, 184, 102, '#f1f5f9', PURPLE) +
    L(298, 150, 'Nhóm hạng tử', 'grouping', 21, PURPLE) +
    F(298, 208, eqOf(gwA).right, 18, INK) +
    '<path d="M102,222 L102,238 L298,238 L298,222 M200,238 L200,252" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
    box(64, 252, 272, 98, '#f1f5f9', ORANGE) +
    L(200, 282, 'Hằng đẳng thức', 'identity pattern', 21, ORANGE) +
    F(200, 338, eqOf(fm4).right, 19, INK) +
    '<path d="M200,350 L200,368" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
    box(54, 368, 292, 124, '#f1f5f9', BLUE) +
    L(200, 398, 'Phối hợp hai cách', 'combine two methods', 21, BLUE) +
    F(200, 452, mx3.text.split(' = ')[0], 19, INK) +
    F(200, 480, eqOf(mx3).right, 19, GREEN) +
    '<path d="M200,492 L200,510" stroke="' + MUTED + '" stroke-width="3"/>' +
    box(20, 510, 360, 118, '#fef2f2', RED) +
    L(200, 540, 'Tích bằng 0 → thừa số bằng 0', 'zero product → zero factor', 21, RED) +
    F(200, 592, eqOf(mx2).right + ' = 0', 19, INK) +
    F(200, 618, 'x = 0, x = ' + MI + '1/3', 18, GREEN) +
    L(200, 656, 'Nhân ngược lại để kiểm tra', 'multiply back to check', 21, MUTED) +
    F(200, 710, po6.back, 18, TEAL) +
    '</svg>';

  var kpTich = card(F(200, 40, fm36.text.split(' = ')[0], 22, INK) + F(200, 74, ARR, 20, MUTED) +
    F(200, 110, fm36.text.split(' = ')[1], 22, GREEN), 136);
  var kpOne = card(rowC(t6, { u: 26, h: 40, gap: 10, band: bandOf(po6.factor, 16), factor: po6.factor }, 200, 30).svg +
    F(200, 104, po6.text.split(' = ')[1], 22, GREEN), 126);
  var kpSign = card(F(200, 36, String(gwF.raw).split(' = ')[1], 19, MUTED) +
    F(200, 70, String(gwF.step).split(' = ')[1], 20, ORANGE) +
    F(200, 104, eqOf(gwF).right, 22, GREEN), 126);
  var kpForm = card(F(200, 34, fm8.text.split(' = ')[0], 22, INK) +
    F(200, 66, M.FORMS['a3-b3'].vi, 18, PURPLE) +
    F(200, 100, fm8.text.split(' = ')[1], 19, GREEN), 126);
  var kpZero = card(F(200, 34, eqOf(mx2).right + ' = 0', 21, INK) +
    F(200, 68, 'x = 0', 19, GREEN) + F(200, 100, 'x = ' + MI + '1/3', 19, GREEN), 120);

  /* ---------- 6. apply ---------- */
  /* Tấm bìa vuông 15 cm khoét lỗ vuông 9 cm, đúng tỉ lệ. Không in phép tính nào để không lộ đáp án câu a-path. */
  var figFrame = (function () {
    var u = 9, x0 = 18, y0 = 32;
    var s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + fr.a * u + '" height="' + fr.a * u +
      '" rx="4" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5" class="piece" data-side="' + fr.a + '"/>' +
      '<rect x="' + (x0 + fr.band * u) + '" y="' + (y0 + fr.band * u) + '" width="' + fr.b * u + '" height="' + fr.b * u +
      '" rx="4" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="7 5" class="piece" data-side="' + fr.b + '"/>';
    s += F(x0 + fr.a * u / 2, y0 - 10, fr.a + ' cm', 18, GREEN);
    s += F(x0 + fr.a * u / 2, y0 + (fr.band + fr.b / 2) * u + 6, fr.b + ' cm', 18, BLUE);
    s += F(x0 + (fr.band / 2) * u, y0 + fr.band * u / 2 + 6, String(fr.band), 18, INK);
    s += F(278, 86, '? cm' + M.SUP[2], 26, PURPLE);
    s += L(278, 124, 'phần bìa còn lại', 'card that is left', 21, MUTED);
    return card(s, 200);
  })();

  /* Hình cho câu a-connect: khối cạnh a, khối nhỏ cạnh b (0,4 cạnh khối lớn) cắt ở góc phải; không theo tỉ lệ của 2x và 5. */
  var figCubeCut = card(
    '<polygon points="36,84 114,44 176,72 98,112" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<polygon points="36,84 98,112 98,194 36,166" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<polygon points="98,112 176,72 176,154 98,194" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<polygon points="176,72 151,61 120,77 145,88" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="5 3"/>' +
    '<polygon points="176,72 145,88 145,121 176,105" fill="#fca5a5" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="5 3"/>' +
    F(44, 208, 'a = ?', 20, BLUE) +
    F(210, 58, 'b = ?', 20, RED) +
    F(304, 88, '8x' + M.SUP[3] + ' ' + MI + ' 125', 24, INK) +
    F(296, 122, '= (?)' + M.SUP[3] + ' ' + MI + ' (?)' + M.SUP[3], 22, PURPLE) +
    L(288, 160, 'Tìm a và b trước', 'Find a and b first', 21, TEAL) +
    L(200, 236, 'không theo tỉ lệ', 'not to scale', 21, MUTED),
    274);

  KL.registerLesson({
    id: 'm8-factoring',
    version: 5,
    minutes: 34,
    owner: 'Qoder-dot11',
    title: { vi: 'Phân tích đa thức thành nhân tử', en: 'Factoring a polynomial into factors' },
    ref: { vi: 'Toán 8 · Chương II Bài 9', en: 'Maths 8 · Chapter II, Lesson 9' },
    summary: {
      vi: 'Ba cách viết đa thức thành tích, kể cả vì sao 3x² + x = 0 tìm được hết hai nghiệm.',
      en: 'Three ways to rewrite a polynomial as a product, and why 3x² + x = 0 gives both roots.'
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
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ba cách phân tích đa thức thành nhân tử', en: 'Three methods for factoring polynomials' },
        url: 'https://www.youtube.com/watch?v=DGV_fujDWb4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phân tích đa thức bằng hằng đẳng thức', en: 'Factoring polynomials using algebraic identities' },
        url: 'https://www.youtube.com/watch?v=hC3r_7HPSGU' },
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-16',
        title: { vi: 'Đặt nhân tử chung để phân tích đa thức', en: 'Factoring polynomials by common factor' },
        url: 'https://www.youtube.com/watch?v=-a8ZdiPDxGQ' },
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
          vi: 'Tan học, Minh đố Hà: "Tớ tìm được hết mọi số x thoả 3x² + x = 0, không cần thử số nào cả." Hà không tin, vì phương trình có số mũ 2 mà.',
          en: 'School is out and Minh dares Ha: "I can name every x that works in 3x² + x = 0 without guessing a single number." Ha does not believe him, because the equation has a square in it.'
        },
        figure: { svg: figHook, alt: {
          vi: 'Hai ô hạng tử 3x² và x, mũi tên sang hai ô mới mỗi ô gồm dải nhân tử chung x và phần còn lại 3x cùng 1',
          en: 'Two tiles for the terms 3x² and x, an arrow to two new tiles each made of a shared strip x and the remainder 3x and 1'
        } },
        prompt: { vi: 'Theo con, có bao nhiêu số x thoả phương trình này?', en: 'How many values of x do you think work here?' },
        options: [
          { text: { vi: 'Chỉ một số duy nhất là x = 0', en: 'Only one single value, x = 0' } },
          { text: { vi: 'Hai số là x = 0 và x = ' + MI + '1/3', en: 'Two values, x = 0 and x = ' + MI + '1/3' } },
          { text: { vi: 'Không có số thực nào thoả mãn', en: 'Not a single real value works' } },
          { text: { vi: 'Vô số giá trị vì x thay đổi được', en: 'Infinitely many since x can vary' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Minh chỉ làm một bước biến đổi, viết 3x² + x thành x(3x + 1). Một tích bằng 0 khi có thừa số bằng 0, nên x = 0 hoặc 3x + 1 = 0, tức là x = ' + MI + '1/3. Bài này dạy cách viết đa thức thành tích để làm được bước đó.',
          en: 'Minh made one move, rewriting 3x² + x as x(3x + 1). A product is zero when one of its factors is zero, so x = 0 or 3x + 1 = 0, which means x = ' + MI + '1/3. This lesson is about writing a polynomial as a product so you can do that move.'
        }
      },

      /* ---------- 2 ---------- */
      explore: {
        intro: {
          vi: 'Phòng nhân tử cho con thấy từng bước tách một đa thức thành tích. Chọn đa thức, bấm Rút nhân tử chung và coi dải xanh cổ vịt giống hệt nhau hiện trên mọi ô. Bốn nhiệm vụ dưới đây tự sáng khi con làm xong.',
          en: 'The factor room shows each step of splitting a polynomial into factors. Pick a polynomial, press Take out the common factor and watch the identical teal strip appear on every tile. The four tasks below tick themselves once you have done them.'
        },
        widget: 'm8-factoring/factor-lab',
        tasks: [
          { id: 'pull-common', auto: true, text: {
            vi: 'Ở tab Nhân tử chung, bấm Rút nhân tử chung cho hai đa thức khác nhau.',
            en: 'In the Common factor tab, press Take out the common factor for two different polynomials.' } },
          { id: 'pair-group', auto: true, text: {
            vi: 'Ở tab Nhóm hạng tử, bấm Đổi cách nhóm để xem đủ cả hai cách của một đa thức.',
            en: 'In the Grouping tab, press Change grouping to see both ways for one polynomial.' } },
          { id: 'find-pattern', auto: true, text: {
            vi: 'Ở tab Mẫu hằng đẳng thức, bấm Tìm mẫu cho hai đa thức.',
            en: 'In the Identity pattern tab, press Find the pattern for two polynomials.' } },
          { id: 'check-product', auto: true, text: {
            vi: 'Với hai đa thức ở tab Mẫu hằng đẳng thức, bấm thêm Kiểm tra tích để nhân ngược lại.',
            en: 'For two polynomials in the Identity pattern tab, press Check the product as well to multiply back.' } }
        ]
      },

      /* ---------- 3 ---------- */
      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Trong Chương trình GDPT 2018 lớp 8, phân tích đa thức thành nhân tử là biến đổi đa thức đó thành một tích của những đa thức. Ba cách làm chỉ khác nhau ở chỗ rút phần nào trước.',
            en: 'In Grade 8 algebra, factoring a polynomial into factors means transforming that polynomial into a product of polynomials. The three methods differ only in what you pull out first.'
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
                vi: 'Mũi tên xanh từ x² − 36 sang (x + 6)(x − 6) và mũi tên cam ngược lại ghi khai triển',
                en: 'A green arrow from x² ' + MI + ' 36 to (x + 6)(x ' + MI + ' 6) and an orange arrow back labelled expand' },
              text: { vi: 'Khai triển đi ngược đường này. Phân tích gom tổng thành tích, khai triển mở tích thành tổng.',
                en: 'Expanding walks this road backwards. Factoring gathers a sum into a product, expanding opens a product into a sum.' } }
          ] },
          { type: 'check', question: {
            id: 'c-tich', type: 'mcq', skills: ['concept'],
            prompt: { vi: 'Đẳng thức nào là phân tích đa thức thành nhân tử?', en: 'Which statement shows a polynomial being factored?' },
            options: [
              { text: { vi: 'x² + 5x = x(x + 5)', en: 'x² + 5x = x(x + 5)' }, correct: true,
                feedback: { vi: 'Vế trái là một đa thức, vế phải là tích của hai đa thức.', en: 'The left side is a polynomial, the right side a product of two polynomials.' } },
              { text: { vi: 'x(x + 5) = x² + 5x', en: 'x(x + 5) = x² + 5x' },
                feedback: { vi: 'Hai vế bằng nhau thật, nhưng đây là khai triển vì vế phải là một tổng.', en: 'The sides are equal, but this is expanding: the right side is a sum.' } },
              { text: { vi: 'x² + 3 = x · x + 3', en: 'x² + 3 = x · x + 3' },
                gate: {
                  prompt: { vi: 'Trong x · x + 3, phép tính làm cuối cùng là gì?', en: 'In x · x + 3, which operation is done last?' },
                  options: [
                    { text: { vi: 'Phép cộng, nên nó là một tổng', en: 'Addition, so it is a sum' }, correct: true },
                    { text: { vi: 'Phép nhân x · x, nên nó là một tích', en: 'The multiplication x · x, so it is a product' } },
                    { text: { vi: 'Phép cộng, nhưng có x · x nên vẫn là tích', en: 'Addition, but it contains x · x, so it is a product' } }
                  ]
                },
                feedback: { vi: 'Dấu cộng cuối cùng đứng ngoài nên vế phải chưa phải là tích.', en: 'The last plus sits outside, so the right side is not a product.' } },
              { text: { vi: 'x² − 4x + 1 = x(x − 4) + 1', en: 'x² − 4x + 1 = x(x − 4) + 1' },
                feedback: { vi: 'Vế phải còn cộng 1 ở cuối, nên nó vẫn là một tổng.', en: 'The right side still adds 1 at the end, so it is a sum.' } }
            ],
            explain: { vi: 'Đi từ đa thức sang tích các đa thức là phân tích. Đi ngược lại là khai triển.', en: 'Going from a polynomial to a product of polynomials is factoring. Going back is expanding.' }
          } },

          { type: 'chain', title: { vi: 'Rút hết, kể cả số 1', en: 'Take everything out, even the 1' }, items: [
            { svg: pic6y, alt: {
                vi: 'Hai ô 6y³ và 2y, bên dưới là hai ô có dải nhân tử chung 2y và phần còn lại 3y² cùng 1',
                en: 'Two tiles 6y³ and 2y, below them two tiles with a shared strip 2y and the remainder 3y² and 1' },
              text: { vi: '6y³ và 2y có chung 2y. Rút 2y ra, ô thứ nhất còn 3y², ô thứ hai còn đúng số 1.',
                en: '6y³ and 2y share 2y. Take it out and the first tile keeps 3y², the second keeps only 1.' } },
            { svg: picLost, alt: {
                vi: 'Ô 6y³ đứng một mình bên cạnh khung nét đứt 2y có dấu chéo, bên dưới là phép nhân ngược cho lại 6y³ cộng 2y',
                en: 'A single tile 6y³ beside a dashed frame 2y marked with a cross, below the check that multiplies back to 6y³ plus 2y' },
              text: { vi: 'Quên số 1 thì khai triển lại chỉ ra 6y³, hạng tử 2y bốc hơi.',
                en: 'Forget that 1 and multiplying back gives only 6y³; the term 2y has evaporated.' } },
            { svg: picXcube, alt: {
                vi: 'Hai ô x³ và x với dải nhân tử chung x, bên dưới là x(x² + 1) và phép kiểm tra',
                en: 'Two tiles x³ and x with the shared strip x, below them x(x² + 1) and the check' },
              text: { vi: 'x³ + x = x(x² + 1). Ngoặc x² + 1 không có nhân tử chung, cũng không khớp mẫu nào, nên dừng.',
                en: 'x³ + x = x(x² + 1). The bracket x² + 1 has no common factor and fits no pattern, so stop.' } },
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
              vi: 'Hai ô 10a³ và −6a², bên dưới là mũi tên dẫn tới dạng tích cần điền nhân tử chung',
              en: 'Two tiles 10a³ and ' + MI + '6a², with an arrow down to the product form waiting for the common factor' } },
            prompt: { vi: 'Phân tích 10a³ ' + MI + ' 6a² thành nhân tử chung đầy đủ.', en: 'Factor 10a³ ' + MI + ' 6a² taking out the whole common factor.' },
            options: [
              { text: { vi: '2a²(5a ' + MI + ' 3)', en: '2a²(5a ' + MI + ' 3)' }, correct: true,
                feedback: { vi: 'Ước chung của 10 và 6 là 2, a lấy số mũ nhỏ nhất là 2.', en: 'gcd of 10 and 6 is 2, and a keeps its smallest power 2.' } },
              { text: { vi: '2a(5a² ' + MI + ' 3a)', en: '2a(5a² ' + MI + ' 3a)' },
                feedback: { vi: 'Rút chưa hết: hai hạng tử trong ngoặc còn chia hết cho a.', en: 'Not finished: both terms in the bracket still divide by a.' } },
              { text: { vi: 'a²(10a ' + MI + ' 6)', en: 'a²(10a ' + MI + ' 6)' },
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
                  { text: { vi: '2y(6y² ' + MI + ' 2)', en: '2y(6y² ' + MI + ' 2)' },
                    feedback: { vi: '6 và 2 còn chia hết cho 2, ngoặc vẫn có nhân tử chung.', en: '6 and 2 still divide by 2, so the bracket shares a factor.' } },
                  { text: { vi: '4(3y³ ' + MI + ' y)', en: '4(3y³ ' + MI + ' y)' },
                    feedback: { vi: 'Cả hai hạng tử còn chia hết cho y, nên phải rút y ra nữa.', en: 'Both terms still divide by y, so that y must come out too.' } }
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
            prompt: { vi: 'Cách nhóm nào vừa đúng dấu, vừa giúp phân tích 2x² + 10x − 3x − 15 thành tích?', en: 'Which grouping keeps every sign right and helps factor 2x² + 10x − 3x − 15 into a product?' },
            options: [
              { text: { vi: '(2x² − 3x) + (10x − 15)', en: '(2x² − 3x) + (10x − 15)' }, correct: true,
                feedback: { vi: 'Hai cặp cho x(2x − 3) + 5(2x − 3) = (2x − 3)(x + 5), hai ngoặc trùng nhau ngay.', en: 'The pairs give x(2x − 3) + 5(2x − 3) = (2x − 3)(x + 5); the brackets match at once.' } },
              { text: { vi: '(2x² − 15) + (10x − 3x)', en: '(2x² − 15) + (10x − 3x)' },
                gate: {
                  prompt: { vi: 'Hai hạng tử 2x² và −15 có nhân tử chung nào khác 1 không?', en: 'Do 2x² and −15 share any factor besides 1?' },
                  options: [
                    { text: { vi: 'Không, nên cặp này không rút được gì', en: 'No, so nothing comes out of this pair' }, correct: true },
                    { text: { vi: 'Có, cả hai cùng chia hết cho 5', en: 'Yes, both divide by 5' } },
                    { text: { vi: 'Có, cả hai cùng chứa biến x', en: 'Yes, both contain x' } }
                  ]
                },
                feedback: { vi: 'Cặp đầu không có nhân tử chung nên không tạo ra ngoặc trùng với cặp sau.', en: 'The first pair shares no factor, so it cannot match the second pair.' } },
              { text: { vi: '(2x² + 10x) − (3x − 15)', en: '(2x² + 10x) − (3x − 15)' },
                feedback: { vi: 'Bỏ ngoặc sau ra −3x + 15, sai dấu của 15. Có dấu trừ đứng trước thì phải viết −(3x + 15).', en: 'Opening the second bracket gives −3x + 15, so 15 has the wrong sign. With a minus in front, write −(3x + 15).' } },
              { text: { vi: '(2x² + 10x − 3x) + (−15)', en: '(2x² + 10x − 3x) + (−15)' },
                feedback: { vi: 'Rút x ở ba hạng tử đầu thì −15 vẫn đứng ngoài, kết quả chưa phải là tích.', en: 'Taking x out of the first three terms leaves −15 outside, so it is not a product.' } }
            ],
            explain: { vi: 'Ghép hạng tử có hệ số cùng tỉ lệ: 2 : (−3) = 10 : (−15), nên cả hai cặp đều để lại 2x − 3.', en: 'Pair terms whose coefficients are in the same ratio: 2 : (−3) = 10 : (−15), so both pairs leave 2x − 3.' }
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
              vi: 'Bảng ba hằng đẳng thức tổng quát: bình phương của một hiệu, bình phương của một tổng và tổng hai lập phương',
              en: 'Three general identity patterns: square of a difference, square of a sum, and sum of cubes' } },
            prompt: { vi: 'Phân tích 4x² ' + MI + ' 12x + 9 thành tích.', en: 'Factor 4x² ' + MI + ' 12x + 9 into a product.' },
            options: [
              { text: { vi: '(2x ' + MI + ' 3)²', en: '(2x ' + MI + ' 3)²' }, correct: true,
                feedback: { vi: '(2x)' + M.SUP[2] + ' ' + MI + ' 2' + DOT + '(2x)' + DOT + '3 + 3² = 4x² ' + MI + ' 12x + 9.', en: '(2x)' + M.SUP[2] + ' ' + MI + ' 2' + DOT + '(2x)' + DOT + '3 + 3² = 4x² ' + MI + ' 12x + 9.' } },
              { text: { vi: '(2x + 3)²', en: '(2x + 3)²' },
                feedback: { vi: 'Bình phương của một tổng cho +12x, đề bài có ' + MI + '12x.', en: 'A square of a sum gives +12x, the question has ' + MI + '12x.' } },
              { text: { vi: '(2x ' + MI + ' 3)(2x + 3)', en: '(2x ' + MI + ' 3)(2x + 3)' },
                feedback: { vi: 'Tích đó là hiệu hai bình phương, ra 4x² ' + MI + ' 9, mất hẳn hạng tử 12x.', en: 'That is a difference of squares: 4x² ' + MI + ' 9, and the 12x term disappears.' } },
              { text: { vi: '(4x ' + MI + ' 3)²', en: '(4x ' + MI + ' 3)²' },
                feedback: { vi: '(4x)² = 16x², lớn gấp bốn lần đa thức đã cho.', en: '(4x)² = 16x², four times the polynomial you were given.' } }
            ],
            variants: [
              { prompt: { vi: 'Viết x³ + 27 thành tích.', en: 'Write x³ + 27 as a product.' },
                options: [
                  { text: { vi: '(x + 3)(x² ' + MI + ' 3x + 9)', en: '(x + 3)(x² ' + MI + ' 3x + 9)' }, correct: true,
                    feedback: { vi: 'Nhân ra x³ + 3x² ' + MI + ' 3x² ' + MI + ' 9x + 9x + 27 = x³ + 27.', en: 'It expands to x³ + 3x² ' + MI + ' 3x² ' + MI + ' 9x + 9x + 27 = x³ + 27.' } },
                  { text: { vi: '(x + 3)(x² + 3x + 9)', en: '(x + 3)(x² + 3x + 9)' },
                    feedback: { vi: 'Nhân ra được x³ + 6x² + 18x + 27, thừa hai hạng tử giữa.', en: 'It expands to x³ + 6x² + 18x + 27, with two extra middle terms.' } },
                  { text: { vi: '(x ' + MI + ' 3)(x² + 3x + 9)', en: '(x ' + MI + ' 3)(x² + 3x + 9)' },
                    feedback: { vi: 'Đó là mẫu hiệu hai lập phương, cho x³ ' + MI + ' 27 chứ không phải x³ + 27.', en: 'That is the difference pattern, which gives x³ ' + MI + ' 27, not x³ + 27.' } },
                  { text: { vi: '(x + 3)' + M.SUP[2], en: '(x + 3)²' },
                    feedback: { vi: '(x + 3)² = x² + 6x + 9, mất hẳn bậc ba.', en: '(x + 3)² = x² + 6x + 9, the cube is gone.' } }
                ],
                explain: { vi: 'Mẫu tổng hai lập phương có ngoặc hai là a² ' + MI + ' ab + b², dấu trừ nằm ở giữa.', en: 'The sum of cubes pattern has a² ' + MI + ' ab + b² as its second bracket, with the minus in the middle.' } },
              { prompt: { vi: 'Phân tích 2x² − 50 thành tích, rút hết nhân tử chung rồi dùng mẫu.', en: 'Factor 2x² − 50 fully: take the factor out, then use a pattern.' },
                options: [
                  { text: { vi: '2(x + 5)(x − 5)', en: '2(x + 5)(x − 5)' }, correct: true,
                    feedback: { vi: '(x + 5)(x − 5) = x² − 25, nhân 2 thì về đúng 2x² − 50.', en: '(x + 5)(x − 5) = x² − 25, and times 2 that is 2x² − 50.' } },
                  { text: { vi: '2(x² − 25)', en: '2(x² − 25)' },
                    feedback: { vi: 'x² − 25 là hiệu hai bình phương, tách tiếp được.', en: 'x² − 25 is a difference of squares and splits again.' } },
                  { text: { vi: '2(x − 5)²', en: '2(x − 5)²' },
                    feedback: { vi: '(x − 5)² = x² − 10x + 25, thừa hạng tử −10x.', en: '(x − 5)² = x² − 10x + 25, which carries an extra −10x.' } },
                  { text: { vi: '(2x + 10)(x − 10)', en: '(2x + 10)(x − 10)' },
                    feedback: { vi: '(2x + 10)(x − 10) = 2x² − 10x − 100, khác đa thức đã cho.', en: '(2x + 10)(x − 10) = 2x² − 10x − 100, not the polynomial given.' } }
                ],
                explain: { vi: 'Rút 2 trước, được x² − 25 = (x + 5)(x − 5). Dừng lại ở 2(x² − 25) là chưa hết.', en: 'Take out 2 first, leaving x² − 25 = (x + 5)(x − 5). Stopping at 2(x² − 25) is not finished.' } }
            ],
            explain: {
              vi: 'Ba hạng tử mà đầu và cuối là bình phương, ở giữa gấp đôi tích hai căn, thì đó là bình phương của một hiệu. Luôn nhân ngược lại để chắc.',
              en: 'Three terms whose ends are squares and whose middle is twice the product of the two roots form a square of a difference. Multiply back to be certain.'
            }
          } },

          { type: 'chain', title: { vi: 'Vì sao tìm được hết x', en: 'Why every x turns up' }, items: [
            { svg: picSplit2, alt: {
                vi: 'Hai ô 3x² và x với dải nhân tử chung x, bên dưới là x(3x + 1) = 0',
                en: 'Two tiles 3x² and x with the shared strip x, below them x(3x + 1) = 0' },
              text: { vi: 'Viết 3x² + x thành x(3x + 1). Phương trình trở thành một tích bằng 0.',
                en: 'Rewrite 3x² + x as x(3x + 1). The equation is now a product equal to zero.' } },
            { svg: picBranch, alt: {
                vi: 'Tích x(3x + 1) = 0 rẽ hai nhánh, một nhánh ghi x = 0, nhánh kia ghi nghiệm −1/3 kèm phép thử',
                en: 'The product x(3x + 1) = 0 splits into two branches, one reads x = 0, the other the root ' + MI + '1/3 with a check' },
              text: { vi: 'Một tích bằng 0 khi có thừa số bằng 0, nên chỉ hai nhánh là x = 0 và 3x + 1 = 0.',
                en: 'A product is zero when one factor is zero, so there are only two branches, x = 0 and 3x + 1 = 0.' } }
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
          { svg: kpTich, alt: { vi: 'Đa thức x² − 36 đổi thành tích (x + 6)(x − 6)', en: 'The polynomial x² ' + MI + ' 36 becomes the product (x + 6)(x ' + MI + ' 6)' },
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
          { svg: kpZero, alt: { vi: 'Tích x(3x + 1) bằng 0 cho hai nghiệm 0 và −1/3', en: 'The product x(3x + 1) equal to zero gives the two roots 0 and ' + MI + '1/3' },
            text: { vi: 'Tích bằng 0 khi một thừa số bằng 0.', en: 'A product is zero when a factor is zero.' } }
        ],
        links: [
          { lesson: 'm8-identities', note: {
            vi: 'Bình phương của một tổng, bình phương của một hiệu và hiệu hai bình phương chính là những mẫu con nhận ra ở cách thứ ba.',
            en: 'The square of a sum, the square of a difference and the difference of squares are exactly the patterns the third method looks for.' } },
          { lesson: 'm8-cubes', note: {
            vi: 'Hiệu hai lập phương cho con viết ngay x³ ' + MI + ' 8 = (x ' + MI + ' 2)(x² + 2x + 4) mà không phải thử.',
            en: 'The difference of two cubes lets you write x³ ' + MI + ' 8 = (x ' + MI + ' 2)(x² + 2x + 4) straight away.' } }
        ]
      },

      /* ---------- 5 ---------- */
      practice: {
        questions: [
          { id: 'p-factor', type: 'mcq', kind: 'explain', skills: ['concept'],
            prompt: { vi: 'Biểu thức nào phân tích đa thức 2x² ' + MI + ' 18 thành nhân tử triệt để nhất?',
              en: 'Which expression factors 2x² ' + MI + ' 18 completely?' },
            options: [
              { text: { vi: '2(x + 3)(x ' + MI + ' 3)', en: '2(x + 3)(x ' + MI + ' 3)' }, correct: true,
                feedback: { vi: 'Rút 2 được 2(x² ' + MI + ' 9), rồi tách hiệu hai bình phương thành 2(x + 3)(x ' + MI + ' 3).', en: 'Pull out 2 to get 2(x² ' + MI + ' 9), then split the difference of squares into 2(x + 3)(x ' + MI + ' 3).' } },
              { text: { vi: '2(x² ' + MI + ' 9)', en: '2(x² ' + MI + ' 9)' },
                feedback: { vi: 'Mới xong bước đặt nhân tử chung; ngoặc x² ' + MI + ' 9 vẫn tách tiếp được.', en: 'Only the common factor is out; x² ' + MI + ' 9 still splits further.' } },
              { text: { vi: '2x' + DOT + 'x ' + MI + ' 18', en: '2x' + DOT + 'x ' + MI + ' 18' },
                feedback: { vi: 'Phép trừ đứng ngoài nên đây vẫn là hiệu, chưa phải tích.', en: 'The subtraction sits outside, so this is still not a product.' } },
              { text: { vi: '2(x ' + MI + ' 3)(x ' + MI + ' 3)', en: '2(x ' + MI + ' 3)(x ' + MI + ' 3)' },
                feedback: { vi: 'Khai triển ra 2x² ' + MI + ' 12x + 18, thừa hạng tử ' + MI + '12x và sai dấu hằng số.', en: 'Expanding gives 2x² ' + MI + ' 12x + 18, with an extra ' + MI + '12x and the wrong constant sign.' } }
            ],
            explain: { vi: 'Phân tích triệt để là tách tới khi không còn nhân tử chung hay mẫu hằng đẳng thức nào nữa: 2x² ' + MI + ' 18 = 2(x² ' + MI + ' 9) = 2(x + 3)(x ' + MI + ' 3).',
              en: 'Complete factoring continues until no common factor or identity pattern remains: 2x² ' + MI + ' 18 = 2(x² ' + MI + ' 9) = 2(x + 3)(x ' + MI + ' 3).' } },

          { id: 'p-forget', type: 'mcq', kind: 'find-error', skills: ['reason', 'compute'],
            prompt: { vi: 'Tuấn viết 12m² + 18m = 6m(2m + 18). Bạn ấy viết sai chỗ nào?', en: 'Tuan wrote 12m² + 18m = 6m(2m + 18). Which part is wrong?' },
            hint: { vi: 'Nhân ngược 6m với từng hạng tử trong ngoặc rồi so với đề bài.', en: 'Multiply 6m by each term in the bracket, then compare with the question.' },
            options: [
              { text: { vi: 'Số 18 trong ngoặc', en: 'The 18 in the bracket' }, correct: true,
                feedback: { vi: 'Đúng rồi. 18m : 6m = 3, nên phải là 6m(2m + 3).', en: 'Right. 18m : 6m = 3, so it should be 6m(2m + 3).' } },
              { text: { vi: 'Không sai chỗ nào', en: 'Nothing is wrong' },
                feedback: { vi: 'Nhân ngược lại: 6m · 18 = 108m, khác với hạng tử 18m của đề bài.', en: 'Multiply back: 6m · 18 = 108m, which is not the 18m in the question.' } },
              { text: { vi: 'Nhân tử chung 6m', en: 'The common factor 6m' },
                feedback: { vi: 'ƯCLN của 12 và 18 là 6, m lấy số mũ nhỏ nhất là 1, nên 6m đúng.', en: 'The gcd of 12 and 18 is 6, and the smallest power of m is 1, so 6m is right.' } },
              { text: { vi: 'Hạng tử 2m trong ngoặc', en: 'The 2m in the bracket' },
                feedback: { vi: '6m · 2m = 12m², đúng hạng tử đầu của đề bài.', en: '6m · 2m = 12m², which is the first term of the question.' } }
            ],
            variants: [
              { prompt: { vi: 'Lan viết 9a²b − 3a = 3a(3ab). Sai ở đâu?', en: 'Lan wrote 9a²b − 3a = 3a(3ab). What is wrong?' },
                options: [
                  { text: { vi: 'Thiếu 1, đúng là 3a(3ab − 1)', en: 'A 1 is missing; it is 3a(3ab − 1)' }, correct: true,
                    feedback: { vi: '3a · (−1) = −3a, đúng hạng tử cuối.', en: '3a · (−1) = −3a, which is the last term.' } },
                  { text: { vi: 'Thừa 3, đúng là a(9ab − 3)', en: 'One 3 too many; it is a(9ab − 3)' },
                    feedback: { vi: 'a(9ab − 3) vẫn đúng giá trị nhưng trong ngoặc còn số 3, chưa rút hết.', en: 'a(9ab − 3) is still correct in value, but a 3 is left inside the bracket.' } },
                  { text: { vi: 'Không sai chỗ nào', en: 'Nothing is wrong' },
                    feedback: { vi: 'Nhân lại chỉ ra 9a²b, hạng tử −3a bốc hơi.', en: 'Multiplying back gives 9a²b only; the term −3a evaporates.' } }
                ],
                explain: { vi: '3a · (3ab − 1) = 9a²b − 3a. Rút hết hạng tử 3a thì trong ngoặc còn −1.', en: '3a · (3ab − 1) = 9a²b − 3a. Take the whole term out and a −1 remains.' } },
              { prompt: { vi: 'Phân tích 5b³ + 5b² bằng cách đặt nhân tử chung.', en: 'Factor 5b³ + 5b² by taking out the common factor.' },
                options: [
                  { text: { vi: '5b²(b + 1)', en: '5b²(b + 1)' }, correct: true,
                    feedback: { vi: '5b² · b = 5b³ và 5b² · 1 = 5b².', en: '5b² · b = 5b³ and 5b² · 1 = 5b².' } },
                  { text: { vi: '5b²(b)', en: '5b²(b)' },
                    feedback: { vi: 'Nhân lại chỉ được 5b³, thiếu hạng tử 5b².', en: 'Multiplying back gives only 5b³; the term 5b² is missing.' } },
                  { text: { vi: '5(b³ + b²)', en: '5(b³ + b²)' },
                    feedback: { vi: 'Trong ngoặc, cả hai hạng tử còn chia hết cho b².', en: 'Both terms in the bracket still divide by b².' } },
                  { text: { vi: '5b²(b + b)', en: '5b²(b + b)' },
                    feedback: { vi: '5b² · b = 5b³, không phải 5b².', en: '5b² · b = 5b³, not 5b².' } }
                ],
                explain: { vi: 'Cả hai hạng tử có chung 5b². Hạng tử 5b² rút hết thì còn lại 1.', en: 'Both terms share 5b². When the whole term 5b² is taken out, 1 stays.' } }
            ],
            explain: { vi: 'Rút nhân tử chung là chia từng hạng tử cho nó: 12m² : 6m = 2m và 18m : 6m = 3.', en: 'Taking out a common factor means dividing every term by it: 12m² : 6m = 2m and 18m : 6m = 3.' } },

          { id: 'p-bracket', type: 'mcq', kind: 'explain', skills: ['concept', 'apply'],
            prompt: { vi: 'Nhân tử chung của hai hạng tử trong 5(a − b) + 2a(b − a) là đa thức nào?', en: 'Which polynomial is a common factor of the two terms in 5(a − b) + 2a(b − a)?' },
            options: [
              { text: { vi: 'a − b', en: 'a − b' }, correct: true,
                feedback: { vi: 'Đúng rồi. b − a = −(a − b), nên biểu thức bằng (a − b)(5 − 2a).', en: 'Right. b − a = −(a − b), so the expression is (a − b)(5 − 2a).' } },
              { text: { vi: '5 − 2a', en: '5 − 2a' },
                gate: {
                  prompt: { vi: 'Hạng tử 5(a − b) có chứa thừa số 5 − 2a không?', en: 'Does the term 5(a − b) contain the factor 5 − 2a?' },
                  options: [
                    { text: { vi: 'Không, nên nó không phải nhân tử chung', en: 'No, so it is not a common factor' }, correct: true },
                    { text: { vi: 'Có, vì cả hai đều có số 5', en: 'Yes, because both have a 5' } },
                    { text: { vi: 'Có, vì cả hai đều có chữ a', en: 'Yes, because both have an a' } }
                  ]
                },
                feedback: { vi: 'Đó là phần còn lại sau khi rút, không phải phần chung của hai hạng tử.', en: 'That is what is left after factoring, not what the two terms share.' } },
              { text: { vi: '2a', en: '2a' },
                feedback: { vi: 'Hạng tử đầu là 5(a − b), không chứa thừa số 2a.', en: 'The first term is 5(a − b), which has no factor 2a.' } },
              { text: { vi: '(a − b)(5 − 2a)', en: '(a − b)(5 − 2a)' },
                feedback: { vi: 'Đây là cả tích sau khi phân tích. Đề bài chỉ hỏi phần chung.', en: 'That is the whole factored product. The question asks only for the shared part.' } }
            ],
            explain: { vi: 'Hai ngoặc a − b và b − a chỉ khác dấu. Đổi dấu một ngoặc thì thấy ngay nhân tử chung là cả ngoặc.', en: 'The brackets a − b and b − a differ only in sign. Flip one and the shared bracket appears.' } },

          { id: 'p-flip', type: 'mcq', kind: 'what-if', skills: ['reason'],
            prompt: { vi: 'Thay dấu ? bằng số nào thì 5x² + 15x − 2x + ? nhóm được thành tích có thừa số x + 3?', en: 'Which number should replace ? so that 5x² + 15x − 2x + ? groups into a product with the factor x + 3?' },
            hint: { vi: 'Rút nhân tử chung của cặp đầu, rồi nghĩ xem cặp sau phải để lại ngoặc nào.', en: 'Factor the first pair, then think which bracket the second pair must leave.' },
            options: [
              { text: { vi: '−6', en: '−6' }, correct: true,
                feedback: { vi: 'Đúng: −2x − 6 = −2(x + 3), nên cả đa thức bằng (x + 3)(5x − 2).', en: 'Right: −2x − 6 = −2(x + 3), so the whole polynomial is (x + 3)(5x − 2).' } },
              { text: { vi: '6', en: '6' },
                feedback: { vi: '−2x + 6 = −2(x − 3). Ngoặc này không trùng với x + 3.', en: '−2x + 6 = −2(x − 3). This bracket does not match x + 3.' } },
              { text: { vi: '−3', en: '−3' },
                feedback: { vi: '−2 nhân với cả ngoặc, kể cả số 3. Con thử khai triển −2(x + 3).', en: 'The −2 multiplies the whole bracket, the 3 as well. Try expanding −2(x + 3).' } },
              { text: { vi: '3', en: '3' },
                feedback: { vi: 'Cặp sau phải là −2 nhân với cả ngoặc x + 3. Con thử khai triển ra.', en: 'The second pair must be −2 times the whole bracket x + 3. Try expanding it.' } }
            ],
            explain: { vi: 'Cặp đầu là 5x(x + 3). Cặp sau phải là −2(x + 3) = −2x − 6 thì hai ngoặc mới trùng nhau.', en: 'The first pair is 5x(x + 3). The second must be −2(x + 3) = −2x − 6 for the brackets to match.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain', skills: ['concept'],
            prompt: { vi: 'Xếp mỗi đa thức vào cách nên làm đầu tiên.', en: 'Put each polynomial in the method to try first.' },
            buckets: [
              { id: 'common', label: { vi: 'Đặt nhân tử chung', en: 'Common factor' } },
              { id: 'identity', label: { vi: 'Dùng hằng đẳng thức', en: 'Use an identity' } },
              { id: 'group', label: { vi: 'Nhóm các hạng tử', en: 'Group the terms' } }
            ],
            items: [
              { text: { vi: '8x² + 4x', en: '8x² + 4x' }, bucket: 'common',
                feedback: { vi: 'Cả hai hạng tử có chung 4x, nên rút 4x(2x + 1).', en: 'Both terms share 4x, giving 4x(2x + 1).' } },
              { text: { vi: 'x² ' + MI + ' 49', en: 'x² ' + MI + ' 49' }, bucket: 'identity',
                feedback: { vi: 'Không có nhân tử chung, nhưng đây là hiệu hai bình phương.', en: 'No common factor, but it is a difference of squares.' } },
              { text: { vi: 'xy + x + 3y + 3', en: 'xy + x + 3y + 3' }, bucket: 'group',
                feedback: { vi: 'Bốn hạng tử không chung nhau, nhóm hai cặp được (x + 3)(y + 1).', en: 'Nothing shared by all four; pairing gives (x + 3)(y + 1).' } },
              { text: { vi: '27x³ ' + MI + ' 1', en: '27x³ ' + MI + ' 1' }, bucket: 'identity',
                feedback: { vi: '27x³ = (3x)³ và 1 = 1³, hiệu hai lập phương.', en: '27x³ = (3x)³ and 1 = 1³, a difference of cubes.' } },
              { text: { vi: 'x³ ' + MI + ' 5x²', en: 'x³ ' + MI + ' 5x²' }, bucket: 'common',
                feedback: { vi: 'Chung x², rút ra x²(x ' + MI + ' 5).', en: 'They share x², so x²(x ' + MI + ' 5).' } },
              { text: { vi: 'xy + 2x + 5y + 10', en: 'xy + 2x + 5y + 10' }, bucket: 'group',
                feedback: { vi: 'Nhóm (xy + 2x) với (5y + 10) được (y + 2)(x + 5).', en: 'Group (xy + 2x) with (5y + 10) to get (y + 2)(x + 5).' } },
              { text: { vi: '25x² + 10x + 1', en: '25x² + 10x + 1' }, bucket: 'identity',
                feedback: { vi: 'Đó là (5x + 1)² vì 10x = 2 · 5x · 1.', en: 'It is (5x + 1)² since 10x = 2 · 5x · 1.' } }
            ],
            explain: { vi: 'Luôn nhìn nhân tử chung trước, vì nó gọn nhất. Không có thì đếm số hạng tử: hai hoặc ba thì tìm mẫu, bốn trở lên thì nghĩ tới nhóm.', en: 'Look for a common factor first because it is the cheapest move. Without one, count the terms: two or three may fit a pattern, four or more suggests grouping.' } },

          { id: 'p-identity', type: 'mcq', kind: 'explain', skills: ['apply'],
            prompt: { vi: 'Phân tích 4 − x² + 2xy − y² thành tích.', en: 'Factor 4 − x² + 2xy − y² into a product.' },
            options: [
              { text: { vi: '(2 + x − y)(2 − x + y)', en: '(2 + x − y)(2 − x + y)' }, correct: true,
                feedback: { vi: 'Đúng rồi. 4 − x² + 2xy − y² = 2² − (x − y)², rồi dùng hiệu hai bình phương.', en: 'Right. 4 − x² + 2xy − y² = 2² − (x − y)², then use the difference of squares.' } },
              { text: { vi: '(2 + x − y)(2 − x − y)', en: '(2 + x − y)(2 − x − y)' },
                feedback: { vi: 'Ở ngoặc sau, dấu trừ phải đổi dấu cả x và −y.', en: 'In the second bracket the minus must flip both x and −y.' } },
              { text: { vi: '(2 − x + y)²', en: '(2 − x + y)²' },
                feedback: { vi: 'Bình phương này khai triển ra +x², còn đề bài có −x².', en: 'This square expands to +x², but the question has −x².' } },
              { text: { vi: '4 − (x − y)(x − y)', en: '4 − (x − y)(x − y)' },
                feedback: { vi: 'Vẫn còn phép trừ đứng ngoài, nên đây chưa phải là một tích.', en: 'A subtraction still sits outside, so this is not a product yet.' } }
            ],
            explain: { vi: 'Đặt dấu trừ trước ba hạng tử cuối: −(x² − 2xy + y²) = −(x − y)². Còn lại là 2² − (x − y)².', en: 'Put a minus before the last three terms: −(x² − 2xy + y²) = −(x − y)². What remains is 2² − (x − y)².' } },

          { id: 'p-roots', type: 'numeric', kind: 'compute', skills: ['compute', 'apply'],
            prompt: { vi: 'Phương trình 2x(x − 3) + (x − 3) = 0 có hai nghiệm, một nghiệm là 3. Nhập nghiệm còn lại.', en: 'The equation 2x(x − 3) + (x − 3) = 0 has two roots, and one of them is 3. Enter the other one.' },
            hint: { vi: 'Hai hạng tử có chung một ngoặc. Đặt ngoặc đó ra ngoài trước.', en: 'The two terms share a bracket. Take that bracket out first.' },
            answer: -0.5, tolerance: 0.0001,
            commonErrors: [
              { value: 3, feedback: { vi: 'x = 3 đề bài đã cho. Con tìm nghiệm còn lại.', en: 'x = 3 is given in the question. Find the other root.' } },
              { value: 0, feedback: { vi: 'Rút x − 3 ở hạng tử sau thì còn lại 1, con đừng bỏ mất số 1 đó.', en: 'Taking x − 3 out of the second term leaves 1. Do not drop that 1.' } },
              { value: 0.5, feedback: { vi: 'Thử x = 1/2 thì vế trái là −5, khác 0. Con xem lại dấu.', en: 'At x = 1/2 the left side is −5, not 0. Check the sign.' } },
              { value: -2, feedback: { vi: 'Thử x = −2 thì vế trái là 15, khác 0. Con xem lại bước chia.', en: 'At x = −2 the left side is 15, not 0. Check the division step.' } }
            ],
            wrongFeedback: { vi: 'Viết vế trái thành tích hai ngoặc, rồi cho từng ngoặc bằng 0.', en: 'Write the left side as a product of two brackets, then set each bracket to zero.' },
            explain: { vi: '2x(x − 3) + (x − 3) = (x − 3)(2x + 1). Nghiệm còn lại từ 2x + 1 = 0 là x = −1/2.', en: '2x(x − 3) + (x − 3) = (x − 3)(2x + 1). The other root comes from 2x + 1 = 0, so x = −1/2.' } },

          { id: 'p-connect', type: 'mcq', kind: 'connect', skills: ['reason'],
            prompt: { vi: 'Nam viết x² + 4 = (x + 2)(x + 2). Theo bài hằng đẳng thức, tích ở vế phải thật ra bằng đa thức nào?', en: 'Nam writes x² + 4 = (x + 2)(x + 2). From the identities lesson, what does the product on the right really equal?' },
            options: [
              { text: { vi: 'x² + 4x + 4', en: 'x² + 4x + 4' }, correct: true,
                feedback: { vi: 'Đúng: (x + 2)² = x² + 2 · x · 2 + 2². Nam làm mất hạng tử 4x.', en: 'Right: (x + 2)² = x² + 2 · x · 2 + 2². Nam left out the term 4x.' } },
              { text: { vi: 'x² + 4', en: 'x² + 4' },
                feedback: { vi: 'Thử x = 1: (1 + 2)(1 + 2) = 9, còn 1 + 4 = 5.', en: 'Try x = 1: (1 + 2)(1 + 2) = 9, but 1 + 4 = 5.' } },
              { text: { vi: 'x² − 4', en: 'x² − 4' },
                feedback: { vi: 'x² − 4 là tích của x + 2 và x − 2. Ở đây hai ngoặc giống hệt nhau.', en: 'x² − 4 is the product of x + 2 and x − 2. Here the two brackets are the same.' } },
              { text: { vi: 'x² + 2x + 4', en: 'x² + 2x + 4' },
                feedback: { vi: 'Có hai tích chéo bằng nhau, con mới lấy một.', en: 'There are two equal cross products; you took only one.' } }
            ],
            explain: { vi: 'Nhân ngược lại là cách kiểm tra: (x + 2)² có thêm 4x nên không phải phân tích của x² + 4.', en: 'Multiplying back is the check: (x + 2)² has an extra 4x, so it is not a factoring of x² + 4.' } }
        ]
      },

      /* ---------- 6 ---------- */
      apply: {
        intro: {
          vi: 'Ngoài đời, viết thành tích giúp tính nhanh. Tấm bìa vuông khoét lỗ vuông, bộ bàn ghế mua theo lô, quả bóng ném lên rồi rơi xuống: cả ba đều viết được thành tích.',
          en: 'Outside class, writing a product makes arithmetic fast. A square card with a square hole, desk sets bought in bulk and a ball thrown up: all three can be written as products.'
        },
        figure: { svg: figFrame, alt: {
          vi: 'Tấm bìa hình vuông cạnh 15 cm vẽ đúng tỉ lệ, ở giữa khoét một lỗ hình vuông cạnh 9 cm, dải bìa quanh lỗ rộng 3 cm',
          en: 'A square card of side 15 cm drawn to scale with a square hole of side 9 cm in the middle, the strip of card around it 3 cm wide'
        } },
        questions: [
          { id: 'a-path', type: 'mcq', kind: 'real-world', skills: ['visual', 'apply'],
            prompt: { vi: 'Từ tấm bìa hình vuông cạnh 15 cm, Mai khoét bỏ một hình vuông cạnh 9 cm ở giữa như hình trên. Phép tính nào cho diện tích phần bìa còn lại, theo xăng-ti-mét vuông?', en: 'From a square card of side 15 cm, Mai cuts out a square of side 9 cm in the middle, as above. Which calculation gives the area of card left, in square centimetres?' },
            options: [
              { text: { vi: '(15 + 9)(15 − 9)', en: '(15 + 9)(15 − 9)' }, correct: true,
                feedback: { vi: 'Đúng rồi. 15² − 9² = 24 · 6 = 144 cm², nhẩm được ngay.', en: 'Right. 15² − 9² = 24 · 6 = 144 cm², easy to do in your head.' } },
              { text: { vi: '(15 − 9)(15 − 9)', en: '(15 − 9)(15 − 9)' },
                feedback: { vi: 'Đây là diện tích hình vuông cạnh 6 cm, không phải phần bìa còn lại.', en: 'This is the area of a square of side 6 cm, not the card that is left.' } },
              { text: { vi: '15 · 15 + 9 · 9', en: '15 · 15 + 9 · 9' },
                feedback: { vi: 'Phần bìa còn lại là hiệu hai diện tích, không phải tổng.', en: 'The card left is a difference of two areas, not a sum.' } },
              { text: { vi: '15 · 9', en: '15 · 9' },
                feedback: { vi: 'Đây là diện tích hình chữ nhật 15 cm × 9 cm, không có trong hình.', en: 'This is the area of a 15 cm × 9 cm rectangle, which is not in the picture.' } }
            ],
            explain: { vi: 'Diện tích còn lại là 15² − 9², một hiệu hai bình phương, nên viết được thành tích (15 + 9)(15 − 9).', en: 'The area left is 15² − 9², a difference of squares, so it can be written as the product (15 + 9)(15 − 9).' } },

          { id: 'a-bill', type: 'numeric', kind: 'real-world', skills: ['compute', 'apply'],
            prompt: { vi: 'Trường mua 18 bộ bàn ghế, mỗi bộ có 1 bàn giá 250 nghìn và 2 ghế giá 75 nghìn một chiếc. Tổng số tiền là bao nhiêu nghìn đồng?',
              en: 'A school buys 18 desk sets. Each set has one desk costing 250 thousand and two chairs at 75 thousand each. How many thousand dong in total?' },
            answer: 7200, tolerance: 0, unit: { vi: 'nghìn đồng', en: 'thousand dong' },
            commonErrors: [
              { value: 5850, feedback: { vi: '5 850 = 18' + DOT + '(250 + 75), con mới tính một chiếc ghế của mỗi bộ.', en: '5 850 = 18' + DOT + '(250 + 75), only one chair per set was counted.' } },
              { value: 4500, feedback: { vi: '4 500 = 18' + DOT + '250, mới chỉ có tiền bàn, chưa có ghế.', en: '4 500 = 18' + DOT + '250, desks only, no chairs yet.' } },
              { value: 8100, feedback: { vi: '8 100 = 18' + DOT + '450, tức là lấy ghế 100 nghìn. Ghế chỉ 75 nghìn.', en: '8 100 = 18' + DOT + '450, which prices a chair at 100 thousand instead of 75.' } }
            ],
            wrongFeedback: { vi: 'Viết tổng tiền thành 18' + DOT + '(250 + 2' + DOT + '75) rồi rút nhân tử chung 18.', en: 'Write the bill as 18' + DOT + '(250 + 2' + DOT + '75) and take the common factor 18 out.' },
            explain: { vi: 'Tiền một bộ là 250 + 2' + DOT + '75 = 400 nghìn. Tổng tiền là 18' + DOT + '400 = 7 200 nghìn đồng. Đặt nhân tử chung 18 ra ngoài khiến phép nhân trở nên tròn số.',
              en: 'One set costs 250 + 2' + DOT + '75 = 400 thousand. The bill is 18' + DOT + '400 = 7 200 thousand dong. Sharing the factor 18 turns the multiplication into round numbers.' } },

          { id: 'a-ball', type: 'mcq', kind: 'what-if', skills: ['apply', 'reason'],
            prompt: { vi: 'Bóng ném lên từ mặt đất có độ cao h = 20t − 5t² (mét) sau t giây, rơi xuống đất sau 4 giây. Ném nhẹ hơn, h = 10t − 5t², thì khi nào bóng rơi xuống đất?', en: 'A ball thrown up from the ground is at height h = 20t − 5t² (metres) after t seconds and lands after 4 seconds. With a softer throw, h = 10t − 5t², when does it land?' },
            hint: { vi: 'Bóng chạm đất khi h = 0. Con viết vế phải thành tích trước.', en: 'The ball is on the ground when h = 0. Write the right side as a product first.' },
            options: [
              { text: { vi: 'Sau 2 giây', en: 'After 2 seconds' }, correct: true,
                feedback: { vi: 'Đúng rồi. 10t − 5t² = 5t(2 − t) bằng 0 khi t = 0 hoặc t = 2; t = 0 là lúc ném.', en: 'Right. 10t − 5t² = 5t(2 − t) is 0 when t = 0 or t = 2; t = 0 is the throw.' } },
              { text: { vi: 'Sau 4 giây', en: 'After 4 seconds' },
                feedback: { vi: 'Thử t = 4: 10 · 4 − 5 · 16 = −40, độ cao không thể âm.', en: 'Try t = 4: 10 · 4 − 5 · 16 = −40, and a height cannot be negative.' } },
              { text: { vi: 'Sau 1 giây', en: 'After 1 second' },
                gate: {
                  prompt: { vi: 'Tại t = 1, h = 10t − 5t² bằng bao nhiêu?', en: 'At t = 1, what is h = 10t − 5t²?' },
                  options: [
                    { text: { vi: '5 m, bóng còn ở trên không', en: '5 m, the ball is in the air' }, correct: true },
                    { text: { vi: '0 m, bóng đã chạm đất', en: '0 m, the ball has landed' } },
                    { text: { vi: '10 m, bóng còn ở trên không', en: '10 m, the ball is in the air' } }
                  ]
                },
                feedback: { vi: 'Tại t = 1, độ cao là 10 − 5 = 5 m, bóng vẫn ở trên không.', en: 'At t = 1 the height is 10 − 5 = 5 m, so the ball is still in the air.' } },
              { text: { vi: 'Sau 5 giây', en: 'After 5 seconds' },
                feedback: { vi: 'Hai hạng tử 10t và 5t² không đồng dạng nên không trừ hệ số được. Con phân tích thành tích nhé.', en: '10t and 5t² are not like terms, so you cannot subtract the coefficients. Factor instead.' } }
            ],
            explain: { vi: 'Bóng ở mặt đất khi h = 0. Viết h thành tích 5t(2 − t) thì thấy ngay hai thời điểm 0 giây và 2 giây.', en: 'The ball is on the ground when h = 0. Writing h as 5t(2 − t) shows both moments: 0 and 2 seconds.' } },

          { id: 'a-connect', type: 'mcq', kind: 'connect', skills: ['reason'],
            prompt: { vi: 'Bài lập phương có a³ − b³ = (a − b)(a² + ab + b²). Dùng mẫu đó thì 8x³ − 125 bằng tích nào?', en: 'The cubes lesson has a³ − b³ = (a − b)(a² + ab + b²). With that pattern, which product equals 8x³ − 125?' },
            figure: { svg: figCubeCut, alt: { vi: 'Khối lập phương xanh cạnh a, ở góc phải có khối lập phương đỏ nét đứt cạnh b bị cắt đi. Hình không theo tỉ lệ.', en: 'A blue cube of edge a with a dashed red cube of edge b cut from its right corner. Not to scale.' } },
            options: [
              { text: { vi: '(2x − 5)(4x² + 10x + 25)', en: '(2x − 5)(4x² + 10x + 25)' }, correct: true,
                feedback: { vi: 'Đúng mẫu với a = 2x, b = 5.', en: 'Exactly the pattern, with a = 2x and b = 5.' } },
              { text: { vi: '(2x − 5)(2x² + 10x + 25)', en: '(2x − 5)(2x² + 10x + 25)' },
                feedback: { vi: 'a = 2x thì a² phải bình phương cả số 2.', en: 'With a = 2x, a² must square the 2 as well.' } },
              { text: { vi: '(2x − 5)(4x² − 10x + 25)', en: '(2x − 5)(4x² − 10x + 25)' },
                feedback: { vi: 'Hiệu hai lập phương có ab mang dấu cộng ở ngoặc sau.', en: 'In a difference of cubes, ab has a plus sign in the second bracket.' } },
              { text: { vi: '(8x − 5)(64x² + 40x + 25)', en: '(8x − 5)(64x² + 40x + 25)' },
                feedback: { vi: '(8x)³ = 512x³, lớn hơn 8x³ nhiều. Con tìm lại biểu thức có lập phương bằng 8x³.', en: '(8x)³ = 512x³, far more than 8x³. Look again for the expression whose cube is 8x³.' } }
            ],
            explain: { vi: '8x³ = (2x)³ và 125 = 5³. Thế a = 2x, b = 5 vào mẫu; nhân ngược lại được 8x³ − 125.', en: '8x³ = (2x)³ and 125 = 5³. Put a = 2x, b = 5 into the pattern; multiplying back gives 8x³ − 125.' } }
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
