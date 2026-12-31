/* [Qoder-dot11] m8-slope — Hệ số góc của đường thẳng (Toán 8 KNTT, Chương VII Bài 29).
 * SGK Toán 8 tập hai, Bài 29: trang in 51–54 = trang PDF 52–55 (sách scan, đọc trực tiếp bằng ảnh).
 * Toàn bộ câu hỏi, số liệu, hình và phản hồi tự soạn; SGK chỉ dùng cho phạm vi, thứ tự và thuật ngữ (ghi "SGK Toán 8 tr. X").
 * Mọi đường thẳng trên lưới đều vẽ từ phương trình (M.svgLine), mọi góc α đều tính từ atan(a) — không vẽ bằng mắt.
 *
 * Năm cụm kỹ năng kiểu IXL (mỗi câu có q.skills, tối đa 2 nhãn):
 *   C1 "Đọc hệ số góc từ đồ thị"                       — visual, compute      : check-rise-run, graph-slope
 *   C2 "Tìm hệ số góc từ bảng giá trị hoặc hai điểm"    — compute, visual      : two-points, table-slope
 *   C3 "Nhận ra a trong y = ax + b và viết phương trình"— concept, apply       : formula-a, write-equation
 *   C4 "Giải thích hệ số góc trong tình huống thật"     — reason, apply        : taxi, ramp, bus-down
 *   C5 "Liên hệ a với góc α và vị trí hai đường thẳng"  — reason, concept      : angle-sign, pairs-classify, predict-flatten, parallel-m
 *   Nối bài trước (m8-linear-function): shift-b
 * Widget: "slope-lab" (kéo hai điểm, chạy rise/run + a + α + phương trình) và "line-compare" (4 thanh trượt a, b của hai đường).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-slope/slope-lab'].model;
  var INK = M.INK, MUTED = M.MUTED, RED = M.RED, GREEN = M.GREEN, BLUE = M.BLUE, ORANGE = M.ORANGE, PURPLE = M.PURPLE;
  var MIN = '−';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /** nhãn một dòng (công thức, số) có viền trắng để đè lên lưới */
  function F(x, y, s, size, fill, anchor) { return M.F(x, y, s, fill || INK, size || 20, anchor || 'middle'); }
  /** nhãn song ngữ có viền trắng (luật 91: vi >= 21, en >= 18, dy >= 1.15 * vi.fs) */
  function L(x, y, vi, en, size, fill, anchor) {
    var fs = Math.max(21, size || 21);
    var enFs = Math.max(18, Math.round(fs * 0.85));
    var dy = Math.ceil(fs * 1.15);
    var anc = anchor || 'middle', col = fill || INK;
    return '<g class="bi-svg" stroke="#ffffff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="800" fill="' + col + '">' + KL.svg.esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="700" fill="' + col + '">' + KL.svg.esc(en) + '</text>' +
      '</g>';
  }
  /** số đo khác nhau ở dấu thập phân (0,5 và 0.5): hai dòng cùng một chỗ, chế độ cả hai tiếng chỉ hiện dòng Việt */
  function F2(x, y, vi, en, fill) {
    var a = ' x="' + x + '" y="' + y + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + (fill || INK) + '">';
    return '<g class="bi-svg"><text class="vi"' + a + vi + '</text><text class="en en-swap"' + a + en + '</text></g>';
  }
  /** số chẵn trong khoảng, bỏ 0 — dùng làm nhãn trên trục */
  function ticks(lo, hi, step) { var r = []; for (var k = lo; k <= hi; k++) if (k !== 0 && k % step === 0) r.push(k); return r; }
  /** thẻ hình mặt phẳng toạ độ: box = [xmin, xmax, ymin, ymax], o.inner(view) vẽ thêm */
  function fig(box, o) {
    o = o || {};
    var step = o.every || 2;
    return M.panel({ xmin: box[0], xmax: box[1], ymin: box[2], ymax: box[3] }, {
      u: o.u || 38, size: o.size || 18, h: o.h, axisNames: o.axisNames,
      xLabels: o.xLabels || ticks(box[0], box[1], step),
      yLabels: o.yLabels || ticks(box[2], box[3], step),
      inner: o.inner, oRight: o.oRight, yLeft: o.yLeft
    }).svg;
  }
  /** đường y = ax + b (a viết kiểu [tử, mẫu] hoặc số) + tam giác độ dốc + hai chấm */
  function slopePic(box, p, r, o) {
    o = o || {};
    return fig(box, { u: o.u, size: o.size, xLabels: o.xLabels, yLabels: o.yLabels, every: o.every, axisNames: o.axisNames, oRight: o.oRight, inner: function (v) {
      var ln = M.lineOf(p, r), s = '';
      s += ln ? M.svgLine(v, ln.a, ln.b, o.color || BLUE, { width: o.width || 4.5, dash: o.dash }) : M.svgSeg(v, p, r, o.color || BLUE, { width: o.width || 4.5 });
      s += M.svgSlope(v, p, r, { color: o.tri || PURPLE, size: o.triSize || 18, riseLeft: o.riseLeft, runDx: o.runDx, below: o.triBelow });
      s += M.svgDot(v, p, o.color || BLUE, { label: o.la, size: 18, dy: o.dya == null ? 14 : o.dya, dx: o.dxa || 0 });
      s += M.svgDot(v, r, o.color || BLUE, { label: o.lb, size: 18, dy: o.dyb == null ? 14 : o.dyb, dx: o.dxb || 0 });
      if (o.ang) s += M.svgAngle(v, ln.a, ln.b, { r: o.r || 32, color: o.angColor || RED, text: o.angText === false ? '' : o.angText, lx: o.lx, ly: o.ly, size: 18 });
      if (o.extra) s += o.extra(v);
      return s;
    } });
  }

  /* ======================= HÌNH 1: hai đường trượt (mở đầu) ======================= */
  var U = 26;   // px mỗi mét, hai thang đo phải bằng nhau mới so được độ dốc
  function ramp(x, y, run, rise, color, tag) {
    var X = x, Y = y, s = '';
    s += '<line x1="' + X + '" y1="' + Y + '" x2="' + (X + run * U) + '" y2="' + Y + '" stroke="' + MUTED + '" stroke-width="3"/>';
    s += '<line x1="' + (X + run * U) + '" y1="' + Y + '" x2="' + (X + run * U) + '" y2="' + (Y - rise * U) + '" stroke="' + MUTED + '" stroke-width="3"/>';
    s += '<line x1="' + X + '" y1="' + Y + '" x2="' + (X + run * U) + '" y2="' + (Y - rise * U) + '" stroke="' + color + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<rect x="' + (X + run * U - 5) + '" y="' + (Y - rise * U - 5) + '" width="14" height="10" rx="4" fill="' + color + '"/>';
    s += F(X - 14, Y - 4, tag, 20, color, 'end');
    return s;
  }
  var picHook = card(
    ramp(46, 104, 8, 2, BLUE, 'A') + ramp(46, 208, 3, 1, ORANGE, 'B') +
    F(46 + 4 * U, 130, '8 m', 18, MUTED) + F(46 + 1.5 * U, 234, '3 m', 18, MUTED) +
    F(46 + 8 * U + 16, 80, '2 m', 18, MUTED, 'start') + F(46 + 3 * U + 16, 196, '1 m', 18, MUTED, 'start'),
    250);

  /* ======================= HÌNH 2–4: chuỗi "lên / sang" (a = 2/3, không lộ 1/2) ======================= */
  var picRise1 = slopePic([-1, 4, -1, 3], { x: 0, y: 0 }, { x: 3, y: 2 }, { lb: 'B', u: 38, oRight: true });
  var picRise2 = fig([-4, 4, -2, 3], { u: 38, oRight: true, inner: function (v) {
    var s = M.svgLine(v, { n: 2, d: 3 }, M.frac(0, 1), BLUE, { width: 4.5 });
    s += M.svgSlope(v, { x: -3, y: -2 }, { x: 0, y: 0 }, { color: PURPLE, size: 18, below: -8, runDx: 20 });
    s += M.svgSlope(v, { x: 0, y: 0 }, { x: 3, y: 2 }, { color: GREEN, size: 18, riseLeft: true });
    s += M.svgDot(v, { x: -3, y: -2 }, PURPLE, { size: 18 }) + M.svgDot(v, { x: 0, y: 0 }, PURPLE, { size: 18 });
    s += M.svgDot(v, { x: 3, y: 2 }, GREEN, { size: 18 });
    return s;
  } });
  var picRise3 = slopePic([-1, 4, -1, 3], { x: 0, y: 0 }, { x: 3, y: 2 }, {
    la: '', lb: '', u: 38, color: BLUE, tri: GREEN, oRight: true,
    extra: function (v) { return F(v.px(2.4), v.py(2.55), 'a = 2/3', 22, GREEN); }
  });

  /* ======================= HÌNH 5: mổ xẻ y = ax + b ======================= */
  var picForm = card(
    F(200, 56, 'y = 2x + 1', 34, INK) +
    arrow(150, 70, 112, 102, BLUE, 4) + arrow(252, 70, 296, 102, ORANGE, 4) +
    F(112, 130, 'a = 2', 26, BLUE) + L(112, 162, 'độ dốc', 'steepness', 21, INK) +
    F(296, 130, 'b = 1', 26, ORANGE) + L(296, 162, 'tung độ gốc', 'y-intercept', 21, INK) +
    L(200, 224, 'a đứng cạnh x, b đứng một mình', 'a sits with x, b stands alone', 21, MUTED),
    268);

  /* ======================= HÌNH 6–8: chuỗi góc α ======================= */
  var picAng1 = fig([-3, 3, -2, 3], { u: 38, inner: function (v) {
    var s = M.svgLine(v, 1, 1, BLUE, { width: 4.5 });
    s += M.svgAngle(v, 1, 1, { r: 32, text: 'α = 45°', lx: v.px(1.15), ly: v.py(0.35) });
    s += M.svgDot(v, { x: -1, y: 0 }, RED, { label: 'A', size: 18, dx: -14, dy: 10 });
    return s;
  } });
  var picAng2 = fig([-3, 3, -2, 3], { u: 38, inner: function (v) {
    var s = M.svgLine(v, -1, 2, ORANGE, { width: 4.5 });
    s += M.svgAngle(v, -1, 2, { r: 30, text: 'α = 135°', color: RED, lx: v.px(2.5), ly: v.py(1.5) });
    s += M.svgDot(v, { x: 2, y: 0 }, RED, { label: 'A', size: 18, dx: -14, dy: -22 });
    return s;
  } });
  var picAng3 = fig([-1, 4, -1, 4], { u: 38, oRight: true, inner: function (v) {
    var s = M.svgLine(v, { n: 1, d: 3 }, 0, ORANGE, { width: 4.5 });
    s += M.svgLine(v, 2, 0, BLUE, { width: 4.5 });
    s += M.svgAngle(v, { n: 1, d: 3 }, 0, { r: 30, color: ORANGE, text: '18°', lx: v.px(2.3), ly: v.py(0) - 5 });
    s += M.svgAngle(v, 2, 0, { r: 52, color: BLUE, text: '63°', lx: v.px(1.85), ly: v.py(1.05) });
    s += F(v.px(3), v.py(3.55), 'y = 2x', 18, BLUE);
    s += F(v.px(3.05), v.py(1.8), 'y = (1/3)x', 18, ORANGE);
    return s;
  } });

  /* ======================= HÌNH 9–11: chuỗi vị trí hai đường ======================= */
  function twoLines(box, l1, l2, o) {
    o = o || {};
    return fig(box, { u: o.u, size: o.size, every: o.every, xLabels: o.xLabels, yLabels: o.yLabels, axisNames: o.axisNames, inner: function (v) {
      var s = M.svgLine(v, l1.a, l1.b, BLUE, { width: 4.5 });
      s += M.svgLine(v, l2.a, l2.b, ORANGE, { width: 4.5, dash: o.dash });
      if (o.dot) s += M.svgDot(v, o.dot, RED, { label: o.dotLabel, size: 18, dy: o.dotDy == null ? 16 : o.dotDy, dx: o.dotDx || 0 });
      if (o.f1) s += F(o.f1[0](v), o.f1[1](v), o.f1[2], 18, BLUE, o.f1[3]);
      if (o.f2) s += F(o.f2[0](v), o.f2[1](v), o.f2[2], 18, ORANGE, o.f2[3]);
      return s;
    } });
  }
  var picPar = twoLines([-3, 3, -3, 3], { a: 2, b: 1 }, { a: 2, b: -3 }, {
    u: 34, xLabels: [], yLabels: [],
    f1: [function (v) { return v.px(-2); }, function (v) { return v.py(1.65); }, 'y = 2x + 1'],
    f2: [function (v) { return v.px(2.5); }, function (v) { return v.py(-1.6); }, 'y = 2x − 3']
  });
  var picSame = twoLines([-3, 3, -3, 3], { a: 2, b: 1 }, { a: 2, b: 1 }, {
    u: 34, dash: '10 8', xLabels: [], yLabels: [],
    f1: [function (v) { return v.px(-2); }, function (v) { return v.py(1.65); }, 'y = 2x + 1'],
    f2: [function (v) { return v.px(1.24); }, function (v) { return v.py(0.9); }, 'y = 2x + 1', 'start']
  });
  var picCut = twoLines([-3, 3, -3, 3], { a: 2, b: -1 }, { a: -1, b: 2 }, {
    u: 34, xLabels: [], yLabels: [], dot: { x: 1, y: 1 }, dotLabel: '(1; 1)', dotDy: -1, dotDx: 44,
    f1: [function (v) { return v.px(2.35); }, function (v) { return v.py(2.3); }, 'y = 2x − 1', 'start'],
    f2: [function (v) { return v.px(-1.15); }, function (v) { return v.py(2.45); }, 'y = −x + 2', 'end']
  });

  /* ======================= HÌNH 12: câu kiểm tra giữa bài (a = 4, không lộ 3 của table-slope) ======================= */
  var picCheck = slopePic([-1, 4, -1, 5], { x: 1, y: 0 }, { x: 2, y: 4 }, {
    u: 34, la: 'A', lb: 'B', dya: -16, dxa: -26, dyb: 14, dxb: -22, tri: PURPLE
  });

  /* ======================= HÌNH 13: bảng tổng kết ======================= */
  /* lưới ở trên, hai nhãn song ngữ xuống dải dưới lưới để chữ 21 không đè lên đường */
  var picSummary = (function () {
    var v = M.view({ xmin: -4, xmax: 4, ymin: -2, ymax: 4 }, 72, 16, 32);
    var s = M.svgGrid(v, { xLabels: [-4, -2, 2, 4], yLabels: [-2, 2, 4], size: 18, originLast: true });
    s += M.svgLine(v, { n: 2, d: 3 }, 1, BLUE, { width: 4.5 });
    s += M.svgLine(v, { n: 2, d: 3 }, -2, ORANGE, { width: 4, dash: '10 8' });
    s += M.svgSlope(v, { x: -3, y: -1 }, { x: 0, y: 1 }, { color: PURPLE, size: 18, runDx: -34, riseDy: -12 });
    s += M.svgAngle(v, { n: 2, d: 3 }, 1, { r: 28, color: RED, text: '' });
    s += F(v.px(-2.1), v.py(3.3), 'y = ax + b', 22, INK);
    s += M.svgOrigin(v, 18);
    s += L(200, 266, 'α nhọn vì a > 0', 'α is acute: a > 0', 21, RED);
    s += L(200, 322, 'a bằng nhau, song song', 'same a, parallel lines', 21, ORANGE);
    return card(s, 366);
  })();

  /* ======================= HÌNH 14–17: bốn thẻ chốt ======================= */
  var picKp1 = fig([-1, 4, -1, 3], { u: 30, size: 18, axisNames: false, xLabels: [], yLabels: [], inner: function (v) {
    var s = M.svgLine(v, { n: 2, d: 3 }, 0, BLUE, { width: 4 });
    s += M.svgSlope(v, { x: 0, y: 0 }, { x: 3, y: 2 }, { color: PURPLE, size: 18 });
    return s;
  } });
  var picKp2 = card(
    F(200, 56, 'y = ax + b', 32, INK) +
    arrow(190, 68, 128, 126, BLUE, 4) + L(120, 158, 'hệ số góc', 'the slope', 21, BLUE) +
    arrow(264, 68, 290, 126, ORANGE, 4) + L(294, 158, 'tung độ gốc', 'y-intercept', 21, ORANGE),
    204);
  var picKp3 = fig([-7, 7, -1, 3], { u: 23, size: 18, xLabels: [-6, -4, -2, 2, 4, 6], yLabels: [2], inner: function (v) {
    var s = M.svgLine(v, 1, 5, BLUE, { width: 4 });
    s += M.svgLine(v, -1, 4, ORANGE, { width: 4 });
    s += M.svgAngle(v, 1, 5, { r: 26, color: BLUE, text: '' }) + M.svgAngle(v, -1, 4, { r: 26, color: ORANGE, text: '' });
    s += L(v.px(-1.5), v.py(1.65), 'nhọn', 'acute', 21, BLUE);
    s += L(v.px(5.5), v.py(2.65), 'tù', 'obtuse', 21, ORANGE);
    return s;
  } });
  var picKp4 = twoLines([-3, 3, -3, 3], { a: -1, b: 1 }, { a: -1, b: -3 }, {
    u: 26, size: 18, xLabels: [], yLabels: [], axisNames: false,
    f1: [function (v) { return v.px(0.8); }, function (v) { return v.py(1.25); }, 'y = −x + 1', 'start'],
    f2: [function (v) { return v.px(-1.9); }, function (v) { return v.py(-2.3); }, 'y = −x − 3', 'end']
  });

  /* ======================= HÌNH câu hỏi ======================= */
  var picGraph = slopePic([-4, 4, -2, 4], { x: -2, y: 0 }, { x: 2, y: 2 }, { u: 36, la: 'A', lb: 'B', dxa: -14, dya: 10, dyb: 14, runDx: 22 });
  var picFormula = card(
    F(200, 56, 'y = (3x + 5)/3', 30, INK) +
    '<rect x="122" y="76" width="156" height="42" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(200, 105, 'a = 3 ?', 26, ORANGE) +
    L(200, 152, 'Bạn Hoan đọc như vậy', 'Hoan read it this way', 21, MUTED),
    198);
  var picTableSlope = card(
    M.svgTable(112, 18, 60, 46, [['x', '1', '2', '3'], ['y', '4', '7', '10']], { size: 18 }) +
    L(200, 144, 'x tăng đều, y tăng đều', 'x grows evenly, y too', 21, MUTED),
    188);
  var picTaxi = card(
    M.svgTable(10, 18, 70, 58, [[q('km thêm', 'Extra km'), '0', '1', '2', '3'], [q('Tiền', 'Fare'), '12 000', '23 500', '35 000', '46 500']], { size: 18, firstW: 100 }) +
    L(200, 166, 'Bảng cước giả sử (đồng)', 'Assumed taxi fares (dong)', 21, MUTED),
    204);
  /* tấm dốc đúng tỉ lệ: 84 px mỗi mét theo cả hai chiều; phần nằm ngang chỉ ghi "?" */
  var picRamp = card(
    '<path d="M28 110 H322 V68 Z" fill="#e2e8f0"/>' +
    '<rect x="322" y="68" width="72" height="42" fill="#e2e8f0"/>' +
    '<line x1="8" y1="110" x2="394" y2="110" stroke="' + MUTED + '" stroke-width="4"/>' +
    '<line class="rise" x1="322" y1="110" x2="322" y2="68" stroke="' + PURPLE + '" stroke-width="4"/>' +
    '<line x1="320" y1="68" x2="394" y2="68" stroke="' + MUTED + '" stroke-width="4"/>' +
    '<line class="seg" x1="28" y1="110" x2="322" y2="68" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
    F2(359, 96, '0,5 m', '0.5 m', PURPLE) +
    '<path class="run" d="M28 126 V138 M28 132 H322 M322 126 V138" stroke="' + PURPLE + '" stroke-width="3" fill="none"/>' +
    F(175, 160, '?', 24, PURPLE),
    176);
  var picTableBus = card(
    M.svgTable(20, 18, 64, 58, [[q('Giờ', 'Hours'), '0', '1', '2', '3'], [q('Còn lại', 'Left'), '100', '80', '60', '40']], { size: 18, firstW: 104 }) +
    L(200, 166, 'Quãng đường còn lại (km)', 'Remaining distance (km)', 21, MUTED),
    204);
  var picShift = fig([-4, 4, -2, 4], { u: 36, yLeft: true, inner: function (v) {
    return M.svgLine(v, -2, 4, BLUE, { width: 4.5 }) + F(v.px(1), v.py(3.4), 'y = −2x + 4', 18, BLUE, 'start') +
      M.svgDot(v, { x: 1, y: 2 }, BLUE, { label: '(1; 2)', size: 18, dx: 41, dy: 4 });
  } });

  /* ======================= NỘI DUNG ======================= */
  root.KL.registerLesson({
    id: 'm8-slope',
    version: 4,
    minutes: 25,
    summary: q('Hệ số góc a nói độ dốc: đi ngang một ô thì lên (hay xuống) bao nhiêu ô. a dương thì đường đi lên, a âm thì đi xuống.',
      'The slope a tells the steepness: how many squares up or down for each square across. Positive a climbs, negative a falls.'),

    terms: [
      { vi: 'hệ số góc', en: 'slope', note: q('số a trong y = ax + b (a ≠ 0); trên lưới, a bằng số ô lên chia số ô sang', 'the number a in y = ax + b (a ≠ 0); on a grid it is rise divided by run') },
      { vi: 'tung độ gốc', en: 'y-intercept', note: q('số b, nơi đồ thị cắt trục tung', 'the number b, where the graph meets the vertical axis') },
      { vi: 'góc tạo bởi đường thẳng và trục Ox', en: 'angle between a line and the x-axis', note: q('kí hiệu α, luôn lớn hơn 0° và nhỏ hơn 180°', 'written α, always more than 0° and less than 180°') },
      { vi: 'độ dốc', en: 'steepness', note: q('đường dốc hơn nghĩa là |a| lớn hơn', 'a steeper line has a bigger |a|') },
      { vi: 'hai đường thẳng song song', en: 'parallel lines', note: q('a bằng nhau, b khác nhau', 'same a, different b') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ý nghĩa độ dốc của hệ số góc và góc với trục Ox', en: 'Visual meaning of slope and angle with the x-axis' },
        url: 'https://www.youtube.com/watch?v=7grMZPvKouU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm hệ số góc của đường thẳng y = ax + b', en: 'Concept of the slope of a line y = ax + b' },
        url: 'https://www.youtube.com/watch?v=TiLWudbmLc0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết hai đường thẳng song song qua hệ số góc', en: 'Identify parallel lines using slope and y-intercept' },
        url: 'https://www.youtube.com/watch?v=HtovaCXFyl0' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Slope from a graph and two points', 'Slope from a graph and two points'), url: searchUrl('slope from a graph and two points algebra') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Slope, rise over run explained', 'Slope, rise over run explained'), url: searchUrl('rise over run slope explained') }
    ],

    steps: {
      hook: {
        scenario: q('Sân trường có hai đường trượt. Đường A dài và thấp: lên cao 2 m sau 8 m nằm ngang. Đường B ngắn hơn nhiều: lên cao 1 m sau 3 m nằm ngang.',
          'The schoolyard has two slides. Slide A is long and low: it climbs 2 m over 8 m of ground. Slide B is much shorter: it climbs 1 m over 3 m of ground.'),
        prompt: q('Đường trượt nào dốc hơn?', 'Which slide is steeper?'),
        figure: { alt: q('Hai tam giác dốc chung một thang đo: A nằm ngang 8 m cao 2 m, B nằm ngang 3 m cao 1 m.', 'Two slope triangles drawn to the same scale: A is 8 m across and 2 m high, B is 3 m across and 1 m high.'), svg: picHook },
        options: [
          { text: q('Đường trượt A', 'Slide A') },
          { text: q('Đường trượt B', 'Slide B') },
          { text: q('Hai đường dốc như nhau', 'Both slides are equal') }
        ],
        answer: 1,
        reveal: q('Độ dốc là số mét lên chia cho số mét ngang. A: 2 : 8 = 1/4. B: 1 : 3 ≈ 0,33 — B dốc hơn dù thấp hơn và ngắn hơn. Con số vừa tìm chính là hệ số góc.',
          'Steepness is the rise divided by the run. A: 2 : 8 = 1/4. B: 1 : 3 ≈ 0.33, so B is steeper even though it is lower and shorter. That number is the slope.')
      },

      explore: {
        intro: q('Lưới ô vuông có hai chấm kéo được. Kéo từng chấm, nhìn tam giác độ dốc và các ô số đổi theo.',
          'The grid holds two dots you can drag. Move each dot and watch the slope triangle and the numbers change.'),
        widget: 'm8-slope/slope-lab',
        tasks: [
          { id: 'drag', text: q('Kéo điểm B sang chỗ khác rồi xem a đổi.', 'Drag point B somewhere else and watch a change.'), auto: true },
          { id: 'down', text: q('Đặt hai điểm để đường đi xuống (a âm).', 'Place the dots so the line falls (a is negative).'), auto: true },
          { id: 'flat', text: q('Làm cho đường nằm ngang: a bằng 0.', 'Make the line flat, so a equals 0.'), auto: true },
          { id: 'steep', text: q('Vẽ một đường có độ dốc |a| từ 2 trở lên.', 'Draw a line with steepness |a| at least 2.'), auto: true }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Đường thẳng không dốc hay thấp theo cảm tính. Nó dốc đúng bằng số ô lên trong mỗi ô ngang, và con đếm được số đó trên lưới.',
            'A line is not steep by feeling. It is exactly as steep as the number of squares it climbs in each square across, and you can count that on the grid.') },
          { type: 'figure', svg: picRise1, alt: q('Đường thẳng qua gốc O và điểm B(3; 2), kèm tam giác nằm ngang 3 ô, đứng lên 2 ô.', 'A line through O and the point B(3, 2), with a triangle 3 squares across and 2 squares up.') },
          { type: 'chain', title: q('Đếm ô để tìm hệ số góc', 'Counting squares to find the slope'), items: [
            { text: q('Chọn hai điểm trên đường, ở đây là O và B(3; 2). Đọc: ngang 3 ô, lên 2 ô.', 'Pick two points on the line, here O and B(3, 2). Read: 3 squares across, 2 squares up.'), svg: picRise1, alt: q('Tam giác độ dốc kẻ từ O đến B(3; 2) với hai cạnh 3 ô và 2 ô.', 'The slope triangle from O to B(3, 2) with legs of 3 and 2 squares.') },
            { text: q('Đo ở chỗ khác: vẫn ngang 3 ô, lên 2 ô. Tỉ số không đổi.', 'Measure somewhere else: still 3 across, 2 up. The ratio never changes.'), svg: picRise2, alt: q('Hai tam giác độ dốc trên cùng đường thẳng, mỗi tam giác ngang 3 ô lên 2 ô.', 'Two slope triangles on the same line, each 3 squares across and 2 squares up.') },
            { text: q('Vậy cứ 3 ô ngang thì lên 2 ô, tức hệ số góc a = 2/3.', 'So every 3 squares across gives 2 up: the slope a is 2/3.'), svg: picRise3, alt: q('Tam giác độ dốc ngang 3 ô lên 2 ô, ghi a = 2/3.', 'A slope triangle 3 squares across and 2 up, labelled a = 2/3.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Đọc từ trái sang phải. Lấy sang chia cho lên sẽ ra số nghịch đảo, ví dụ 3/2 thay vì 2/3.',
            'Always read left to right. Dividing the run by the rise gives the flip, for example 3/2 instead of 2/3.') },
          { type: 'figure', svg: picForm, alt: q('Công thức y = 2x + 1 với mũi tên chỉ a = 2 là độ dốc và b = 1 là tung độ gốc.', 'The formula y = 2x + 1 with arrows marking a = 2 as the steepness and b = 1 as the y-intercept.') },
          { type: 'text', text: q('SGK gọi số a trong y = ax + b (a ≠ 0) là hệ số góc. Đếm "lên : sang" là cách nhìn ra a trên lưới.',
            'The textbook calls the a in y = ax + b (a ≠ 0) the slope. Counting "rise : run" is how you see a on a grid.') },
          { type: 'chain', title: q('Góc α và dấu của a', 'The angle α and the sign of a'), items: [
            { text: q('Đường cắt Ox tại A. Lấy điểm T trên đường, ở phía trên Ox. α là góc giữa tia Ax và tia AT.', 'The line meets the x-axis at A. Take a point T on the line above the axis. α is the angle between ray Ax and ray AT.'), svg: picAng1, alt: q('Đường y = x + 1 cắt trục hoành tại A(−1; 0), cung tròn chỉ góc α = 45°.', 'The line y = x + 1 crossing the x-axis at A(−1, 0), with an arc marking α = 45°.') },
            { text: q('a = −1: đường đi xuống, α = 135°, là góc tù.', 'With a = −1 the line falls, α = 135°, an obtuse angle.'), svg: picAng2, alt: q('Đường y = −x + 2 đi xuống, cung tròn chỉ góc α = 135° ở phía trên điểm A.', 'The falling line y = −x + 2, with an arc showing α = 135° above point A.') },
            { text: q('a = 1/3 cho α = 18°; a = 2 cho α = 63°. Với a dương, a lớn hơn thì đường dốc hơn.', 'a = 1/3 gives α = 18°; a = 2 gives α = 63°. For positive a, a bigger a means a steeper line.'), svg: picAng3, alt: q('Hai đường qua gốc O: y = (1/3)x có α = 18°, y = 2x có α = 63°.', 'Two lines through the origin: y = (1/3)x with α = 18° and y = 2x with α = 63°.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('a > 0 thì α nhọn. a < 0 thì α tù. Góc α chỉ có khi a ≠ 0, và luôn lớn hơn 0°, nhỏ hơn 180°. Đường nằm ngang y = b không có góc α.',
            'If a > 0, α is acute. If a < 0, α is obtuse. α exists only when a ≠ 0, and it is always more than 0° and less than 180°. A flat line y = b has no angle α.') },
          { type: 'chain', title: q('Hai đường thẳng: song song, trùng hay cắt', 'Two lines: parallel, same or crossing'), items: [
            { text: q('a bằng nhau, b khác nhau: hai đường song song, không bao giờ gặp nhau.', 'Same a, different b: the lines are parallel and never meet.'), svg: picPar, alt: q('Hai đường y = 2x + 1 và y = 2x − 3 chạy song song trên lưới.', 'The lines y = 2x + 1 and y = 2x − 3 running parallel on the grid.') },
            { text: q('a bằng nhau và b cũng bằng nhau: hai đường trùng nhau, chỉ là một.', 'Same a and same b: the two lines are really one line.'), svg: picSame, alt: q('Đường y = 2x + 1 vẽ chồng nét đứt lên chính nó, nên hai đường trùng nhau.', 'The line y = 2x + 1 drawn dashed on top of itself, so the two lines coincide.') },
            { text: q('a khác nhau: hai đường cắt nhau, ở đây là tại điểm (1; 1).', 'Different a: the lines cross, here at the point (1, 1).'), svg: picCut, alt: q('Hai đường y = 2x − 1 và y = −x + 2 cắt nhau tại điểm tô đỏ (1; 1).', 'The lines y = 2x − 1 and y = −x + 2 crossing at the red point (1, 1).') }
          ] },
          { type: 'widget', widget: 'm8-slope/line-compare' },
          { type: 'check', question: {
            id: 'check-rise-run', type: 'mcq', skills: ['visual', 'compute'],
            prompt: q('Đường ở hình bên có hệ số góc bằng bao nhiêu?', 'What is the slope of the line in the picture?'),
            explain: q('Từ A(1; 0) sang B(2; 4): ngang 1 ô, lên 4 ô nên a = 4 : 1 = 4.', 'From A(1, 0) to B(2, 4): 1 square across, 4 squares up, so a = 4 : 1 = 4.'),
            figure: { alt: q('Đường thẳng qua A(1; 0) và B(2; 4) với tam giác ngang 1 ô, lên 4 ô.', 'A line through A(1, 0) and B(2, 4) with a triangle 1 square across and 4 up.'), svg: picCheck },
            options: [
              { text: q('4', '4'), feedback: q('Lên 4 ô trên sang 1 ô, nên a = 4. Đường này cắt trục tung tại −4.', 'It rises 4 squares over 1 across, so a = 4. This line meets the vertical axis at −4.'), correct: true },
              { text: q('1/4', '1/4'), feedback: q('Con lấy sang chia cho lên. Độ dốc là lên : sang, không phải ngược lại.', 'You divided the run by the rise. Slope is rise : run, not the other way round.'),
                gate: {
                  prompt: q('Từ A sang B: sang 1 ô, lên 4 ô. Phép chia nào cho ra a?', 'From A to B: 1 square across, 4 up. Which division gives a?'),
                  options: [
                    { text: q('4 : 1 = 4', '4 : 1 = 4'), correct: true },
                    { text: q('1 : 4 = 1/4', '1 : 4 = 1/4') },
                    { text: q('4 − 1 = 3', '4 − 1 = 3') }
                  ]
                } },
              { text: q('−4', MIN + '4'), feedback: q('Đường đi lên khi đọc từ trái sang phải, nên a dương.', 'The line climbs from left to right, so a is positive.') }
            ]
          } }
        ]
      },

      summary: {
        figure: { alt: q('Lưới có đường y = (2/3)x + 1 kèm tam giác độ dốc, đường song song nét đứt, cung góc α và hai ghi chú.', 'A grid with y = (2/3)x + 1 and its slope triangle, a parallel dashed line, an angle arc and two notes.'), svg: picSummary },
        keyPoints: [
          { text: q('a = số ô lên chia số ô ngang.', 'a = squares up divided by squares across.'), svg: picKp1, alt: q('Tam giác độ dốc ngang 3 ô lên 2 ô trên một đường thẳng.', 'A slope triangle 3 squares across and 2 up on a line.') },
          { text: q('a đứng cạnh x, b đứng một mình.', 'a sits with x, b stands alone.'), svg: picKp2, alt: q('Công thức y = ax + b, khung quanh chữ a chỉ hệ số góc.', 'The formula y = ax + b with a box around a marking the slope.') },
          { text: q('a dương: α nhọn. a âm: α tù.', 'Positive a: acute α. Negative a: obtuse α.'), svg: picKp3, alt: q('Hai đường thẳng: y = x + 5 đi lên, góc nhọn; y = −x + 4 đi xuống, góc tù.', 'Two lines: y = x + 5 rises with an acute angle; y = −x + 4 falls with an obtuse angle.') },
          { text: q('a bằng, b khác: hai đường song song.', 'Same a, different b: parallel lines.'), svg: picKp4, alt: q('Hai đường thẳng song song y = −x + 1 và y = −x − 3.', 'Two parallel lines y = −x + 1 and y = −x − 3.') }
        ],
        links: [
          { lesson: 'm8-linear-function', note: q('Chính số a trong y = ax + b của bài hàm số bậc nhất là hệ số góc; đổi b chỉ dịch đường lên xuống.', 'The a in y = ax + b from the linear-function lesson is exactly the slope; changing b only slides the line up or down.') },
          { lesson: 'm8-linear-eq', note: q('Cho hai đường bằng nhau tức là giải phương trình bậc nhất để tìm hoành độ giao điểm.', 'Setting two lines equal is solving a first degree equation for the crossing point.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'graph-slope', type: 'mcq', kind: 'explain', skills: ['visual', 'compute'],
            prompt: q('Đọc từ đồ thị: hệ số góc của đường thẳng bằng bao nhiêu?', 'Read the graph: what is the slope of the line?'),
            explain: q('Từ A(−2; 0) sang B(2; 2): lên 2 ô, sang 4 ô nên a = 2 : 4 = 1/2.', 'From A(−2, 0) to B(2, 2): 2 squares up over 4 across, so a = 2 : 4 = 1/2.'),
            figure: { alt: q('Đường thẳng qua A(−2; 0) và B(2; 2) với tam giác độ dốc ngang 4 ô, lên 2 ô.', 'A line through A(−2, 0) and B(2, 2) with a slope triangle 4 across and 2 up.'), svg: picGraph },
            options: [
              { text: q('1/2', '1/2'), feedback: q('Lên 2 trên sang 4, rút gọn thành 1/2. Đúng.', '2 up over 4 across, which is 1/2. Correct.'), correct: true },
              { text: q('2', '2'), feedback: q('Con lấy 4 ô ngang chia 2 ô lên. Phải là lên chia cho sang.', 'You divided the 4 squares across by the 2 up. It must be rise over run.'),
                gate: {
                  prompt: q('Tam giác vẽ lên 2 ô, sang 4 ô. Phép chia nào cho ra a?', 'The triangle shows 2 squares up, 4 across. Which division gives a?'),
                  options: [
                    { text: q('2 : 4 = 1/2', '2 : 4 = 1/2'), correct: true },
                    { text: q('4 : 2 = 2', '4 : 2 = 2') },
                    { text: q('4 − 2 = 2', '4 − 2 = 2') }
                  ]
                } },
              { text: q('−1/2', MIN + '1/2'), feedback: q('Dấu trừ dành cho đường đi xuống. Đường này leo từ trái sang phải.', 'The minus is for a falling line. This one climbs from left to right.') },
              { text: q('1', '1'), feedback: q('Con lấy 2 : 2 từ toạ độ của B. Phải đếm từ A sang B: lên 2 ô, sang 4 ô.', 'You used 2 : 2 from B alone. Count from A to B: 2 squares up, 4 across.') }
            ],
            variants: [
              { prompt: q('Bảng giá trị của cùng đường thẳng: x = −2, 0, 2; y = 0, 1, 2. Số a bằng bao nhiêu?', 'A value table for the same line: x = −2, 0, 2; y = 0, 1, 2. What is a?'),
                explain: q('y thêm 1 mỗi khi x thêm 2, nên a = 1 : 2 = 1/2.', 'y grows by 1 whenever x grows by 2, so a = 1 : 2 = 1/2.'),
                options: [
                  { text: q('1/2', '1/2'), feedback: q('Hai cột cạnh nhau: lên 1, sang 2.', 'Two neighbouring columns: 1 up, 2 across.'), correct: true },
                  { text: q('2', '2'), feedback: q('Con chia 2 ô ngang cho 1 ô lên.', 'You divided 2 across by 1 up.') },
                  { text: q('1', '1'), feedback: q('Hiệu của y là 1 nhưng hiệu của x là 2, phải chia cho 2.', 'The y difference is 1 but the x difference is 2, so divide by 2.') }
                ] },
              { prompt: q('Nói bằng lời: mỗi lần x thêm 2 thì y thêm 1. Hệ số góc là bao nhiêu?', 'In words: every time x grows by 2, y grows by 1. What is the slope?'),
                explain: q('a = phần thêm của y chia phần thêm của x = 1 : 2.', 'a = the growth of y over the growth of x = 1 : 2.'),
                options: [
                  { text: q('1/2', '1/2'), feedback: q('y thêm 1 khi x thêm 2 nên a = 1/2.', 'y gains 1 while x gains 2, so a = 1/2.'), correct: true },
                  { text: q('2', '2'), feedback: q('x thêm nhiều hơn y, vậy mỗi bước x đường chỉ nhích ít hơn 1 ô.', 'x grows more than y, so one step of x lifts the line by less than 1.'),
                    gate: {
                      prompt: q('Số nào là "lên", số nào là "sang" trong câu này?', 'Which number is the rise and which is the run here?'),
                      options: [
                        { text: q('y thêm 1 là lên; x thêm 2 là sang', 'y gains 1 is the rise; x gains 2 is the run'), correct: true },
                        { text: q('x thêm 2 là lên; y thêm 1 là sang', 'x gaining 2 is the rise; y gaining 1 is the run') },
                        { text: q('Cả hai đều là lên vì y tăng', 'Both are rises because y grows') }
                      ]
                    } },
                  { text: q('3', '3'), feedback: q('3 là tổng 2 + 1, không phải tỉ số giữa hai phần thêm.', '3 is 2 + 1, not the ratio between the two gains.') }
                ] }
            ]
          },
          {
            id: 'two-points', type: 'numeric', kind: 'compute', skills: ['compute', 'concept'],
            prompt: q('Đường thẳng đi qua A(1; 7) và B(4; 13). Hệ số góc a bằng bao nhiêu?', 'A line passes through A(1, 7) and B(4, 13). What is its slope a?'),
            explain: q('a = (13 − 7) : (4 − 1) = 6 : 3 = 2.', 'a = (13 − 7) : (4 − 1) = 6 : 3 = 2.'),
            hint: q('Viết riêng hiệu của hai tung độ và hiệu của hai hoành độ ra nháp rồi mới chia.', 'Write the y-difference and the x-difference separately on paper, then divide.'),
            answer: 2, tolerance: 0, unit: q('không có đơn vị', 'no unit'),
            wrongFeedback: q('Lấy hiệu tung độ chia hiệu hoành độ: (13 − 7) : (4 − 1).', 'Divide the difference of the y-values by the difference of the x-values: (13 − 7) : (4 − 1).'),
            commonErrors: [
              { value: 0.5, feedback: q('0,5 là 3 : 6, tức con lấy sang chia cho lên.', '0.5 is 3 : 6, so you divided the run by the rise.') },
              { value: 6, feedback: q('6 là số ô lên; con còn phải chia cho 3 ô ngang.', '6 is the rise; you still need to divide by the 3 squares across.') },
              { value: 3, feedback: q('3 là số ô ngang, đứng ở mẫu chứ không phải kết quả.', '3 is the run; it belongs under the line, not as the answer.') },
              { value: 20, feedback: q('20 là tổng 7 + 13. Hãy tính hiệu, không tính tổng.', '20 is 7 + 13. Use the differences, not the sum.') }
            ]
          },
          {
            id: 'table-slope', type: 'mcq', kind: 'explain', skills: ['compute', 'visual'],
            prompt: q('Đọc bảng giá trị: hệ số góc của đường thẳng là bao nhiêu?', 'Read the value table: what is the slope of the line?'),
            explain: q('Mỗi cột kề nhau: lên 3, sang 1 nên a = 3 : 1 = 3.', 'Each neighbouring pair: 3 up, 1 across, so a = 3 : 1 = 3.'),
            figure: { alt: q('Bảng hai hàng: x bằng 1, 2, 3 và y bằng 4, 7, 10.', 'A two row table: x is 1, 2, 3 and y is 4, 7, 10.'), svg: picTableSlope },
            options: [
              { text: q('3', '3'), feedback: q('y nhảy 4 → 7 → 10, mỗi bước thêm 3 khi x thêm 1.', 'y jumps 4 → 7 → 10, adding 3 for each step of x.'), correct: true },
              { text: q('1/3', '1/3'), feedback: q('Con lấy 1 ô ngang chia 3 ô lên. Ngược mất rồi.', 'You divided the 1 square across by the 3 up. That is upside down.'),
                gate: {
                  prompt: q('Trong bảng này, hiệu nào đặt ở tử số của a?', 'In this table, which difference goes on top of the fraction for a?'),
                  options: [
                    { text: q('Hiệu của hai giá trị y', 'The difference of the y-values'), correct: true },
                    { text: q('Hiệu của hai giá trị x', 'The difference of the x-values') },
                    { text: q('Giá trị y đầu tiên trong bảng', 'The first y value in the table') }
                  ]
                } },
              { text: q('6', '6'), feedback: q('6 là khoảng từ 4 đến 10 nhưng trải qua 2 bước x; con chia 6 cho số bước x nhé.', '6 is the rise from 4 to 10 over 2 steps of x; divide 6 by the number of steps.') },
              { text: q('10', '10'), feedback: q('10 là giá trị y ở cột cuối, không phải độ dốc.', '10 is the last y value in the table, not the steepness.') }
            ],
            variants: [
              { prompt: q('Đồ thị của bảng đi qua (1; 4) và (3; 10). Tính a từ hai điểm đó.', 'The graph of the table passes through (1, 4) and (3, 10). Find a from those two points.'),
                explain: q('a = (10 − 4) : (3 − 1) = 6 : 2 = 3.', 'a = (10 − 4) : (3 − 1) = 6 : 2 = 3.'),
                options: [
                  { text: q('3', '3'), feedback: q('6 ô lên trên 2 ô ngang.', '6 squares up over 2 across.'), correct: true },
                  { text: q('1/3', '1/3'), feedback: q('Con lật ngược hai hiệu.', 'You flipped the two differences.') },
                  { text: q('6', '6'), feedback: q('6 là số ô lên, quên chia 2 ô ngang.', '6 is the rise; you forgot to divide by 2 across.') }
                ] },
              { prompt: q('Bảng giá trị đó ứng với công thức nào?', 'Which formula matches that value table?'),
                explain: q('Thử x = 1: y = 3 · 1 + 1 = 4; x = 2 cho 7; x = 3 cho 10.', 'Try x = 1: y = 3 · 1 + 1 = 4; x = 2 gives 7; x = 3 gives 10.'),
                options: [
                  { text: q('y = 3x + 1', 'y = 3x + 1'), feedback: q('a = 3 khớp bước nhảy, b = 1 đúng cột đầu.', 'a = 3 matches the jump, b = 1 matches the first column.'), correct: true },
                  { text: q('y = x + 3', 'y = x + 3'), feedback: q('Công thức này mỗi bước x chỉ cho y thêm 1.', 'This one adds only 1 to y for each step of x.') },
                  { text: q('y = 3x + 4', 'y = 3x + 4'), feedback: q('Với x = 1 thì y = 7, nhưng bảng ghi 4.', 'At x = 1 it gives y = 7, but the table says 4.') },
                  { text: q('y = 4x + 3', 'y = 4x + 3'), feedback: q('Con lấy 4 và 3 ở ô đầu bảng làm a và b.', 'You used the first cells 4 and 3 as a and b.') }
                ] }
            ]
          },
          {
            id: 'formula-a', type: 'mcq', kind: 'find-error', skills: ['concept', 'reason'],
            prompt: q('Hoan nói đường y = (3x + 5)/3 có a = 3. Nhận xét nào đúng?', 'Hoan says the line y = (3x + 5)/3 has a = 3. Which comment is right?'),
            explain: q('Phải chia cả hai số hạng cho 3 trước: y = x + 5/3, nên a = 1.', 'Divide both terms by 3 first: y = x + 5/3, so a = 1.'),
            hint: q('Đưa công thức về đúng dạng y = ax + b rồi mới chỉ ra số a.', 'Put the formula in the form y = ax + b before pointing out a.'),
            figure: { alt: q('Công thức y = (3x + 5)/3 và bóng nói ghi a = 3.', 'The formula y = (3x + 5)/3 with a speech bubble claiming a = 3.'), svg: picFormula },
            options: [
              { text: q('Hoan quên chia 3x cho 3', 'Hoan forgot to divide 3x by 3'), correct: true,
                feedback: q('(3x)/3 = x nên hệ số thật của x là 1.', 'Because (3x)/3 = x, the real coefficient of x is 1.') },
              { text: q('Hoan đọc đúng số cạnh x', 'Hoan read the right number'),
                feedback: q('Số cạnh x chưa chắc là a; ở đây nó còn nằm trên dấu gạch chia.', 'The number beside x is not automatically a; here it also sits above the division bar.'),
                gate: { prompt: q('Chia cả tử cho 3 thì (3x + 5)/3 bằng gì?', 'Dividing the whole top by 3, what is (3x + 5)/3?'), options: [
                  { text: q('x + 5/3', 'x + 5/3'), correct: true },
                  { text: q('3x + 5/3', '3x + 5/3') },
                  { text: q('x + 5', 'x + 5') }
                ] } },
              { text: q('Hoan phải lấy a = 5/3', 'Hoan should take a = 5/3'),
                feedback: q('5/3 là phần tung độ gốc b, không đi kèm x.', '5/3 is the intercept b, the part without x.') }
            ]},
          {
            id: 'write-equation', type: 'mcq', kind: 'compute', skills: ['apply', 'compute'],
            prompt: q('Đường thẳng có hệ số góc 3 và đi qua điểm (2; 5). Phương trình của nó là?', 'A line has slope 3 and passes through (2, 5). Which is its equation?'),
            explain: q('Thay x = 2 vào y = 3x + b, ta có 3 · 2 + b = 5, suy ra b = −1, được y = 3x − 1.', 'Put x = 2 into y = 3x + b: the equation 3 · 2 + b = 5 gives b = −1, so y = 3x − 1.'),
            hint: q('Với mỗi phương án, tính y tại x = 2 rồi xem có ra đúng 5 không.', 'For each option, work out y when x = 2 and see whether it comes out 5.'),
            options: [
              { text: q('y = 3x − 1', 'y = 3x − 1'), feedback: q('Thử lại x = 2: 3 · 2 − 1 = 5. Đúng.', 'Check x = 2: 3 · 2 − 1 = 5. Correct.'), correct: true },
              { text: q('y = 3x + 5', 'y = 3x + 5'), feedback: q('Với x = 2 công thức cho y = 11, không phải 5. Con lấy tung độ của điểm làm b.', 'At x = 2 that gives y = 11, not 5. You used the point height as b.'),
                gate: {
                  prompt: q('Đã biết a = 3. Muốn tìm b, con làm gì?', 'You know a = 3. How do you find b?'),
                  options: [
                    { text: q('Thay (2; 5) vào: 3 · 2 + b = 5', 'Put (2, 5) in: 3 · 2 + b = 5'), correct: true },
                    { text: q('Lấy b bằng tung độ 5 của điểm', 'Take b = 5, the y-coordinate of the point') },
                    { text: q('Lấy b bằng hoành độ 2 của điểm', 'Take b = 2, the x-coordinate of the point') }
                  ]
                } },
              { text: q('y = 5x + 3', 'y = 5x + 3'), feedback: q('Con đổi chỗ cho nhau: 5 là tung độ, 3 mới là hệ số góc.', 'You swapped them: 5 is a height, 3 is the slope.') },
              { text: q('y = 2x + 3', 'y = 2x + 3'), feedback: q('2 là hoành độ của điểm đã cho, không phải hệ số góc.', '2 is the x-coordinate of the point, not the slope.') }
            ]
          },
          {
            id: 'angle-sign', type: 'mcq', kind: 'what-if', skills: ['reason', 'visual'],
            prompt: q('Đường y = 4x tạo với trục Ox góc α ≈ 76°. Đổi hệ số góc thành −4 thì góc mới khoảng bao nhiêu độ?', 'The line y = 4x makes an angle α ≈ 76° with the x-axis. If the slope becomes −4, about how big is the new angle?'),
            explain: q('y = 4x và y = −4x đối xứng nhau qua trục tung, nên góc mới khoảng 180° − 76° = 104°.', 'y = 4x and y = −4x mirror each other in the y-axis, so the new angle is about 180° − 76° = 104°.'),
            hint: q('Phác hai đường qua gốc toạ độ, rồi đánh dấu góc đo từ tia Ox ngược chiều kim đồng hồ.', 'Sketch both lines through the origin, then mark each angle anticlockwise from the positive x-axis.'),
            options: [
              { text: q('104°', '104°'), correct: true,
                feedback: q('Đúng. Hai đường đối xứng nhau qua trục tung, nên hai góc cộng lại bằng 180°.', 'Right. The two lines mirror each other in the y-axis, so the two angles add up to 180°.') },
              { text: q('76°', '76°'),
                feedback: q('Độ dốc như nhau nhưng đường mới đi xuống, nên góc đo từ tia Ox không còn là 76°.', 'The steepness is the same, but the new line falls, so the angle from the x-axis is no longer 76°.') },
              { text: q('14°', '14°'),
                feedback: q('14° = 90° − 76° là góc giữa đường thẳng và trục tung, không phải góc với trục Ox.', '14° = 90° − 76° is the angle with the y-axis, not with the x-axis.') },
              { text: q('−76°', '−76°'),
                feedback: q('Dấu trừ thuộc về hệ số góc. Góc α luôn nằm giữa 0° và 180°.', 'The minus sign belongs to the slope. The angle α is always between 0° and 180°.') }
            ],
            variants: [
              { prompt: q('Đường thẳng nào tạo với trục Ox một góc tù?', 'Which line makes an obtuse angle with the x-axis?'),
                explain: q('Chỉ đường có a âm tạo góc tù: a = −3.', 'Only a line with negative a gives an obtuse angle: a = −3.'),
                options: [
                  { text: q('y = −3x + 1', 'y = −3x + 1'), feedback: q('a = −3 âm nên α = 108°, là góc tù.', 'a = −3 is negative, so α = 108°, an obtuse angle.'), correct: true },
                  { text: q('y = 2x − 4', 'y = 2x − 4'), feedback: q('a = 2 dương, nên α nhọn.', 'a = 2 is positive, so α is acute.') },
                  { text: q('y = x/2 + 3', 'y = x/2 + 3'), feedback: q('a = 1/2 dương, α nhọn dù thoải.', 'a = 1/2 is positive, so α is acute even though it is gentle.') }
                ] },
              { prompt: q('Một đường đi xuống khi đọc từ trái sang phải. Góc α của nó với trục Ox ra sao?', 'A line falls as you read from left to right. What can you say about its angle α with the x-axis?'),
                explain: q('Đi xuống nghĩa là a < 0, khi đó α bao giờ cũng tù.', 'Falling means a < 0, and then α is always obtuse.'),
                options: [
                  { text: q('Lớn hơn 90°', 'Bigger than 90°'), feedback: q('α đo từ tia Ox hướng phải đến đường, phía trên trục.', 'α is measured from the rightward x-axis up to the line.'), correct: true },
                  { text: q('Nhỏ hơn 90°', 'Smaller than 90°'), feedback: q('Góc nhọn đi kèm đường đi lên.', 'An acute angle goes with a climbing line.') },
                  { text: q('Bằng đúng 90°', 'Exactly 90°'), feedback: q('Chỉ đường thẳng đứng mới 90°, còn đường đi xuống thì chéo.', 'Only a vertical line is 90°; a falling line is slanted.') }
                ] }
            ]
          },
          {
            id: 'predict-flatten', type: 'mcq', kind: 'predict', skills: ['reason', 'visual'],
            prompt: q('Hệ số góc a tăng dần từ −3 lên −1/3, b giữ nguyên. Đường thẳng thay đổi thế nào?', 'The slope a rises from −3 to −1/3 while b stays the same. How does the line change?'),
            explain: q('Dấu của a cho biết đi lên hay đi xuống, |a| cho biết độ dốc. Ở đây a luôn âm, còn |a| giảm từ 3 xuống 1/3.', 'The sign of a tells whether the line rises or falls; |a| tells how steep it is. Here a stays negative and |a| drops from 3 to 1/3.'),
            options: [
              { text: q('Thoải dần, vẫn đi xuống', 'Gets gentler, still falling'), correct: true,
                feedback: q('Đúng. a vẫn âm nên đường đi xuống. Mỗi ô ngang lúc đầu xuống 3 ô, về sau chỉ xuống 1/3 ô.', 'Right. a is still negative, so the line falls. Each square across drops 3 squares at first, only 1/3 at the end.') },
              { text: q('Dốc dần, vẫn đi xuống', 'Gets steeper, still falling'),
                feedback: q('a tăng nhưng tiến gần 0, nên mỗi ô ngang đường xuống ít hơn, tức là thoải hơn.', 'a grows but gets closer to 0, so the line drops less per square across. It is gentler.') },
              { text: q('Thoải dần rồi đi lên', 'Gets gentler, then rises'),
                feedback: q('Muốn đi lên thì a phải dương, mà −1/3 vẫn là số âm.', 'To rise, a must be positive, but −1/3 is still negative.') },
              { text: q('Dốc dần rồi đi lên', 'Gets steeper, then rises'),
                feedback: q('a tăng không có nghĩa là đường đi lên. a vẫn âm và tiến gần 0.', 'A growing a does not mean a rising line. Here a stays negative and gets closer to 0.') }
            ]},
          {
            id: 'pairs-classify', type: 'classify', kind: 'explain', skills: ['concept', 'reason'],
            prompt: q('Ghép mỗi cặp đường thẳng với vị trí của chúng trên mặt phẳng toạ độ.', 'Match each pair of lines with their position on the coordinate plane.'),
            explain: q('So a trước: a khác thì cắt; a bằng thì so b, b bằng là trùng, b khác là song song.', 'Compare a first: different a means crossing; equal a means compare b, equal b is the same line, different b is parallel.'),
            buckets: [
              { id: 'song', label: q('Song song', 'Parallel') },
              { id: 'cut', label: q('Cắt nhau', 'Crossing') },
              { id: 'trung', label: q('Trùng nhau', 'The same line') }
            ],
            items: [
              { text: q('y = 5x − 2 và y = 5x + 4', 'y = 5x − 2 and y = 5x + 4'), bucket: 'song', feedback: q('a đều bằng 5, b khác nhau nên hai đường song song.', 'Both a are 5 and the b values differ, so the lines are parallel.') },
              { text: q('y = 5x + 1 và y = −5x + 1', 'y = 5x + 1 and y = −5x + 1'), bucket: 'cut', feedback: q('a đối nhau chứ không bằng nhau, nên hai đường cắt nhau tại (0; 1).', 'Opposite a are not equal a, so the lines cross at (0, 1).') },
              { text: q('y = 3x và y = 3x + 2', 'y = 3x and y = 3x + 2'), bucket: 'song', feedback: q('Cùng a = 3, b khác nhau: song song.', 'Same a = 3, different b: parallel.') },
              { text: q('y = −x + 6 và y = 6 − x', 'y = −x + 6 and y = 6 − x'), bucket: 'trung', feedback: q('6 − x chính là −x + 6: a bằng, b bằng nên hai đường chỉ là một.', '6 − x is the same as −x + 6: same a and same b, so they are one line.') },
              { text: q('y = x + 4 và y = 4x + 1', 'y = x + 4 and y = 4x + 1'), bucket: 'cut', feedback: q('a bằng 1 và 4, khác nhau nên cắt nhau.', 'The slopes are 1 and 4, so the lines cross.') },
              { text: q('y = −2x + 5 và y = −2x − 1', 'y = −2x + 5 and y = −2x − 1'), bucket: 'song', feedback: q('Hai a cùng bằng −2, hai b khác: song song.', 'Both a equal −2 and the b values differ: parallel.') }
            ]
          }
        ]
      },

      apply: {
        intro: q('Hệ số góc có mặt ở khắp nơi: cước taxi, đoạn đường dốc, chuyến xe về đích. Đọc số a là đọc tốc độ thay đổi.',
          'Slopes are everywhere: a taxi fare, a sloped ramp, a bus heading home. Reading a means reading how fast things change.'),
        mission: q('Với mỗi tình huống, xem hệ số góc nói gì rồi dùng nó để trả lời.', 'In each situation, work out what the slope says and use it to answer.'),
        questions: [
          {
            id: 'taxi', type: 'mcq', kind: 'real-world', skills: ['apply', 'reason'],
            prompt: q('Giả sử cước taxi là y = 11 500x + 12 000, với x là số kilômét đi thêm. Số 11 500 cho biết gì?', 'Suppose a taxi fare is y = 11 500x + 12 000, where x is the extra kilometres. What does 11 500 tell you?'),
            explain: q('11 500 nhân với x nên nó là tiền tăng thêm cho mỗi kilômét.', '11 500 multiplies x, so it is the extra money for each kilometre.'),
            figure: { alt: q('Bảng cước taxi: km thêm 0, 1, 2, 3 tương ứng 12 000; 23 500; 35 000; 46 500 đồng.', 'A taxi price table: extra kilometres 0, 1, 2, 3 with fares 12000, 23500, 35000, 46500 dong.'), svg: picTaxi },
            options: [
              { text: q('Tiền tăng thêm cho mỗi kilômét', 'The extra money for each kilometre'), feedback: q('Bảng cho thấy 12 000 → 23 500, đúng 11 500 đồng mỗi km.', 'The table shows 12 000 → 23 500, exactly 11 500 dong per km.'), correct: true },
              { text: q('Tổng số tiền khách trả khi xuống xe', 'The total the passenger pays at the end'), feedback: q('Tổng tiền phụ thuộc số km; 11 500 chỉ là phần mỗi km.', 'The total depends on the distance; 11 500 is only the per-kilometre part.') },
              { text: q('Tiền mở cửa tính cho hai km đầu', 'The starting fee for the first two kilometres'), feedback: q('Đó là 12 000, tức tung độ gốc b, đứng một mình.', 'That is 12 000, the intercept b, the term standing alone.') },
              { text: q('Số kilômét mỗi giờ xe đi được', 'The kilometres the car covers per hour'), feedback: q('x đo quãng đường, không đo thời gian.', 'x measures distance, not time.') }
            ]
          },
          {
            id: 'ramp', type: 'mcq', kind: 'real-world', skills: ['apply', 'visual'],
            prompt: q('Giả sử tấm dốc đưa hàng lên kho có hệ số góc 1/7. Sàn kho cao hơn mặt đất 0,5 m. Phần nằm ngang của dốc dài bao nhiêu mét?', 'Suppose a loading ramp has slope 1/7. The warehouse floor is 0.5 m above the ground. How many metres long is the horizontal part of the ramp?'),
            explain: q('Hệ số góc = độ cao : phần nằm ngang, nên 0,5 : x = 1/7, suy ra x = 0,5 · 7 = 3,5 (m).', 'Slope = rise : run, so 0.5 : x = 1/7, which gives x = 0.5 · 7 = 3.5 (m).'),
            figure: { alt: q('Tấm dốc lên sàn kho cao 0,5 m, phần nằm ngang ghi dấu hỏi.', 'A ramp up to a floor 0.5 m high, with a question mark on the horizontal part.'), svg: picRamp },
            options: [
              { text: q('3,5 m', '3.5 m'), correct: true,
                feedback: q('Đúng. 0,5 : 3,5 = 1/7.', 'Right. 0.5 : 3.5 = 1/7.') },
              { text: q('7 m', '7 m'),
                feedback: q('Ngang 7 m thì lên 1 m. Sàn kho chỉ cao 0,5 m, bằng một nửa.', '7 m across climbs 1 m. The floor is only 0.5 m high, half of that.') },
              { text: q('14 m', '14 m'),
                feedback: q('Con lấy 7 : 0,5. Phải lấy 0,5 chia cho 1/7, tức là 0,5 · 7.', 'You did 7 : 0.5. You need 0.5 divided by 1/7, which is 0.5 · 7.') },
              { text: q('7,5 m', '7.5 m'),
                feedback: q('Con cộng 7 với 0,5. Hệ số góc là tỉ số nên phải nhân hoặc chia.', 'You added 7 and 0.5. A slope is a ratio, so multiply or divide.') }
            ]},
          {
            id: 'bus-down', type: 'mcq', kind: 'real-world', skills: ['reason', 'apply'],
            prompt: q('Giả sử quãng đường còn lại đến đích của một xe buýt là s = 100 − 20t (km, giờ). Số −20 nghĩa là gì?', 'Suppose a bus is s = 100 − 20t km from its destination after t hours. What does −20 mean?'),
            explain: q('Mỗi giờ t thêm 1 thì s bớt 20, nên −20 là tốc độ rút ngắn khoảng cách.', 'Each extra hour drops s by 20, so −20 is how fast the gap closes.'),
            figure: { alt: q('Bảng: giờ 0, 1, 2, 3 và quãng đường còn lại 100, 80, 60, 40 kilômét.', 'A table: hours 0, 1, 2, 3 and remaining distance 100, 80, 60, 40 kilometres.'), svg: picTableBus },
            options: [
              { text: q('Mỗi giờ khoảng cách giảm 20 km', 'Each hour the distance drops by 20 km'), feedback: q('Bảng cũng cho 100 → 80 → 60: trừ đều 20.', 'The table shows 100 → 80 → 60, down 20 each time.'), correct: true },
              { text: q('Xe đã đi được 20 km', 'The bus has travelled 20 km so far'), feedback: q('20 km là quãng đường trong một giờ, không phải cả hành trình.', '20 km is one hour of travel, not the whole trip.') },
              { text: q('Xe chạy nhanh dần thêm 20 km mỗi giờ', 'The bus speeds up by 20 km each hour'), feedback: q('a không đổi nghĩa là xe đi đều; dấu trừ chỉ khoảng cách ngắn lại.', 'A constant a means steady speed; the minus only says the gap shrinks.') },
              { text: q('Xe còn cách đích 20 km', 'The bus is 20 km from the finish'), feedback: q('Khoảng cách đầu là 100 km và thay đổi theo giờ.', 'The starting gap is 100 km and it changes every hour.') }
            ]
          },
          {
            id: 'parallel-m', type: 'mcq', kind: 'explain', skills: ['reason', 'concept'],
            prompt: q('Hai hàm số bậc nhất y = (m − 1)x + 3 và y = (m² − 1)x − 2. Tìm m để hai đồ thị song song.',
              'Two linear functions: y = (m − 1)x + 3 and y = (m² − 1)x − 2. Find m so that the two graphs are parallel.'),
            explain: q('Cần m − 1 = m² − 1, tức m(m − 1) = 0, nên m = 0 hoặc m = 1. Hàm bậc nhất cần a ≠ 0, tức m ≠ 1, nên chỉ nhận m = 0. Hai b là 3 và −2, khác nhau.',
              'We need m − 1 = m² − 1, so m(m − 1) = 0: m = 0 or m = 1. A linear function needs a ≠ 0, so m ≠ 1, and only m = 0 works. The two b values, 3 and −2, differ.'),
            hint: q('Cho hai hệ số góc bằng nhau, rồi nhớ điều kiện a ≠ 0.', 'Set the two slopes equal, then remember the condition a ≠ 0.'),
            options: [
              { text: q('m = 0', 'm = 0'), feedback: q('m = 0 cho y = −x + 3 và y = −x − 2: cùng a = −1, b khác nhau.', 'm = 0 gives y = −x + 3 and y = −x − 2: same a = −1, different b.'), correct: true },
              { text: q('m = 0 hoặc m = 1', 'm = 0 or m = 1'), feedback: q('m = 1 làm a = 0, khi đó y = 3 không còn là hàm số bậc nhất. Phải loại m = 1.', 'm = 1 makes a = 0, and then y = 3 is no longer a linear function. Drop m = 1.'),
                gate: {
                  prompt: q('Hàm số y = (m − 1)x + 3 là hàm số bậc nhất khi nào?', 'When is y = (m − 1)x + 3 a linear function?'),
                  options: [
                    { text: q('Khi m ≠ 1', 'When m ≠ 1'), correct: true },
                    { text: q('Khi m ≠ 0', 'When m ≠ 0') },
                    { text: q('Với mọi m', 'For every m') }
                  ]
                } },
              { text: q('m = 1', 'm = 1'), feedback: q('m = 1 làm cả hai a bằng 0: đó không phải hàm số bậc nhất.', 'm = 1 makes both a equal 0: those are not linear functions.') },
              { text: q('m = −1', 'm = −1'), feedback: q('m = −1 cho a = −2 và a = 0: hai a khác nhau.', 'm = −1 gives a = −2 and a = 0: the slopes differ.') }
            ]
          },
          {
            id: 'shift-b', type: 'mcq', kind: 'connect', skills: ['concept', 'visual'],
            prompt: q('Bài Hàm số bậc nhất: b là tung độ gốc. Giữ a = −2, tăng b từ 4 lên 7. Điểm (1; 2) của đường cũ được nâng thẳng lên điểm nào?', 'Linear-function lesson: b is the y-intercept. Keep a = −2 and raise b from 4 to 7. To which point is (1, 2) on the old line lifted straight up?'),
            explain: q('b tăng 3 nên cả đường thẳng lên thẳng 3 đơn vị: (1; 2) lên (1; 5). Độ dốc không đổi nên hai đường song song.', 'b grows by 3, so the whole line goes up 3 units: (1, 2) goes to (1, 5). The slope is unchanged, so the lines are parallel.'),
            figure: { alt: q('Đường thẳng y = −2x + 4 và điểm (1; 2) trên đường.', 'The line y = −2x + 4 with the point (1, 2) on it.'), svg: picShift },
            options: [
              { text: q('(1; 5)', '(1, 5)'), correct: true,
                feedback: q('Đúng. b tăng 3 nên mọi điểm lên thẳng 3 đơn vị. Thử lại: −2 · 1 + 7 = 5.', 'Right. b grows by 3, so every point goes straight up 3 units. Check: −2 · 1 + 7 = 5.') },
              { text: q('(1; 9)', '(1, 9)'),
                feedback: q('Con cộng cả b mới: 2 + 7. Chỉ cộng phần b tăng thêm, là 7 − 4 = 3.', 'You added the whole new b: 2 + 7. Add only the increase in b, which is 7 − 4 = 3.') },
              { text: q('(4; 2)', '(4, 2)'),
                feedback: q('Con dời điểm sang phải 3 ô. b đổi thì điểm đi theo chiều đứng.', 'You moved the point 3 squares right. Changing b moves points vertically.') },
              { text: q('(1; 7)', '(1, 7)'),
                feedback: q('7 là tung độ ở x = 0. Ở x = 1 phải tính −2 · 1 + 7.', '7 is the height at x = 0. At x = 1 you need −2 · 1 + 7.') }
            ]}
        ]
      },

      review: {
        cards: [
          { id: 'a-meaning', front: q('Hệ số góc của một đường thẳng cho con biết điều gì?', 'What does the slope of a line tell you?'), back: q('Số ô đường lên (hoặc xuống) mỗi khi x thêm 1 ô. Trong y = ax + b, đó chính là số a. SGK Toán 8 tr. 52.', 'How many squares the line climbs or falls when x grows by 1. In y = ax + b it is the number a. Maths 8 p. 52.') },
          { id: 'rise-run', front: q('Viết công thức tính a từ hai điểm A và B.', 'Write the rule for a from two points A and B.'), back: q('a = (tung độ B − tung độ A) : (hoành độ B − hoành độ A). Lên chia cho sang, đọc từ trái sang phải.', 'a = (y of B − y of A) : (x of B − x of A). Rise over run, read from left to right.') },
          { id: 'flip-error', figure: { alt: q('Tam giác độ dốc ngang 3 ô lên 2 ô, ghi a = 2/3.', 'A slope triangle 3 squares across and 2 up, labelled a = 2/3.'), svg: picKp1 }, front: q('Vì sao "a = 3/2" sai với tam giác ngang 3 ô, lên 2 ô?', 'Why is "a = 3/2" wrong for a triangle 3 across and 2 up?'), back: q('Vì a = lên : sang = 2 : 3 = 2/3. Lấy sang chia lên cho nghịch đảo, hay gặp khi vội.', 'Because a = rise : run = 2 : 3 = 2/3. Run over rise gives the reciprocal, a common hurry-up slip.') },
          { id: 'negative-steep', front: q('Đường a = −5 và đường a = 2/3: đường nào dốc hơn?', 'Between a = −5 and a = 2/3, which line is steeper?'), back: q('Đường a = −5, vì |−5| = 5 lớn hơn 2/3. Dấu chỉ hướng nghiêng, độ lớn mới nói độ dốc.', 'The line with a = −5, since |−5| = 5 beats 2/3. The sign gives direction, size gives steepness.') },
          { id: 'angle-obtuse', figure: { alt: q('Đường y = −x + 2 và cung góc α = 135° tại điểm A(2; 0).', 'The line y = −x + 2 with an arc showing α = 135° at A(2, 0).'), svg: picAng2 }, front: q('Khi nào α tạo bởi đường thẳng và trục Ox là góc tù?', 'When is the angle α between a line and the x-axis obtuse?'), back: q('Khi a âm: đường đi xuống nên α lớn hơn 90° và nhỏ hơn 180°. SGK Toán 8 tr. 51–52.', 'When a is negative: the line falls, so α is above 90° and below 180°. Maths 8 pp. 51–52.') },
          { id: 'parallel-or-same', figure: { alt: q('Hai đường song song y = 2x + 1 và y = 2x − 3 trên lưới.', 'Two parallel lines y = 2x + 1 and y = 2x − 3 on a grid.'), svg: picPar }, front: q('Phân biệt hai đường song song và hai đường trùng nhau.', 'Tell parallel lines and coinciding lines apart.'), back: q('a bằng nhau, b khác nhau: song song. a và b cùng bằng nhau: trùng nhau, chỉ là một đường.', 'Same a, different b: parallel. Same a and same b: the same single line.') },
          { id: 'opposite-not-parallel', front: q('y = 2x + 1 và y = −2x + 5 có song song không?', 'Are y = 2x + 1 and y = −2x + 5 parallel?'), back: q('Không. Song song đòi a bằng nhau, còn đây hai a đối nhau nên hai đường cắt nhau.', 'No. Parallel needs equal a; here the a values are opposites, so the lines cross.') },
          { id: 'b-not-a', front: q('Trong y = (3x + 5)/3, vì sao a = 1 chứ không phải 3?', 'In y = (3x + 5)/3, why is a = 1 rather than 3?'), back: q('Vì phải chia từng số hạng: y = x + 5/3. Đọc a chỉ đúng sau khi đưa về dạng y = ax + b.', 'Because every term is divided: y = x + 5/3. Read a only after the formula is in the form y = ax + b.') }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
