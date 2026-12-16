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
  /** nhãn song ngữ có viền trắng */
  function L(x, y, vi, en, size, fill, anchor) {
    var o = { size: size || 18, weight: 800, fill: fill || INK, anchor: anchor || 'middle' };
    return '<g stroke="#ffffff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + T(x, y, vi, en, o) + '</g>';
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
      inner: o.inner
    }).svg;
  }
  /** đường y = ax + b (a viết kiểu [tử, mẫu] hoặc số) + tam giác độ dốc + hai chấm */
  function slopePic(box, p, r, o) {
    o = o || {};
    return fig(box, { u: o.u, size: o.size, xLabels: o.xLabels, yLabels: o.yLabels, every: o.every, axisNames: o.axisNames, inner: function (v) {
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

  /* ======================= HÌNH 2–4: chuỗi "lên / sang" ======================= */
  var picRise1 = slopePic([-1, 5, -1, 3], { x: 0, y: 0 }, { x: 4, y: 2 }, { la: 'A', lb: 'B', u: 38 });
  var picRise2 = fig([-3, 5, -2, 3], { u: 38, inner: function (v) {
    var s = M.svgLine(v, { n: 1, d: 2 }, M.frac(0, 1), BLUE, { width: 4.5 });
    s += M.svgSlope(v, { x: -2, y: -1 }, { x: 2, y: 1 }, { color: PURPLE, size: 18 });
    s += M.svgSlope(v, { x: 0, y: 0 }, { x: 4, y: 2 }, { color: GREEN, size: 18, riseLeft: true });
    s += M.svgDot(v, { x: -2, y: -1 }, PURPLE, { size: 18 }) + M.svgDot(v, { x: 2, y: 1 }, PURPLE, { size: 18 });
    s += M.svgDot(v, { x: 0, y: 0 }, GREEN, { size: 18 }) + M.svgDot(v, { x: 4, y: 2 }, GREEN, { size: 18 });
    return s;
  } });
  var picRise3 = slopePic([-1, 5, -1, 3], { x: 2, y: 1 }, { x: 4, y: 2 }, {
    la: '', lb: '', u: 38, color: BLUE, tri: GREEN,
    extra: function (v) { return F(v.px(1.9), v.py(2.55), 'a = 1/2', 22, GREEN); }
  });

  /* ======================= HÌNH 5: mổ xẻ y = ax + b ======================= */
  var picForm = card(
    F(200, 60, 'y = 2x + 1', 34, INK) +
    arrow(150, 74, 112, 108, BLUE, 4) + arrow(252, 74, 296, 108, ORANGE, 4) +
    F(112, 136, 'a = 2', 26, BLUE) + L(112, 170, 'độ dốc', 'steepness', 18, INK) +
    F(296, 136, 'b = 1', 26, ORANGE) + L(296, 170, 'tung độ gốc', 'y-intercept', 18, INK) +
    L(200, 222, 'a đứng cạnh x, b đứng một mình', 'a sits with x, b stands alone', 18, MUTED),
    252);

  /* ======================= HÌNH 6–8: chuỗi góc α ======================= */
  var picAng1 = fig([-3, 3, -2, 3], { u: 38, inner: function (v) {
    var s = M.svgLine(v, 1, 1, BLUE, { width: 4.5 });
    s += M.svgAngle(v, 1, 1, { r: 32, text: 'α = 45°', lx: v.px(1.15), ly: v.py(0.35) });
    s += M.svgDot(v, { x: -1, y: 0 }, RED, { label: 'A', size: 18, dy: -16 });
    return s;
  } });
  var picAng2 = fig([-3, 3, -2, 3], { u: 38, inner: function (v) {
    var s = M.svgLine(v, -1, 2, ORANGE, { width: 4.5 });
    s += M.svgAngle(v, -1, 2, { r: 30, text: 'α = 135°', color: RED, lx: v.px(2.5), ly: v.py(1.5) });
    s += M.svgDot(v, { x: 2, y: 0 }, RED, { label: 'A', size: 18, dy: -16 });
    return s;
  } });
  var picAng3 = fig([-1, 4, -1, 4], { u: 38, inner: function (v) {
    var s = M.svgLine(v, { n: 1, d: 2 }, 0, ORANGE, { width: 4.5 });
    s += M.svgLine(v, 2, 0, BLUE, { width: 4.5 });
    s += M.svgAngle(v, { n: 1, d: 2 }, 0, { r: 30, color: ORANGE, text: '27°', lx: v.px(1.55), ly: v.py(0.42) });
    s += M.svgAngle(v, 2, 0, { r: 52, color: BLUE, text: '63°', lx: v.px(1.6), ly: v.py(1.8) });
    s += F(v.px(3), v.py(3.55), 'y = 2x', 18, BLUE);
    s += F(v.px(3.1), v.py(2.15), 'y = (1/2)x', 18, ORANGE);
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
    u: 34, xLabels: [], yLabels: [], dot: { x: 1, y: 1 }, dotLabel: '(1; 1)', dotDy: 15, dotDx: 40,
    f1: [function (v) { return v.px(2.35); }, function (v) { return v.py(2.3); }, 'y = 2x − 1', 'start'],
    f2: [function (v) { return v.px(-1.15); }, function (v) { return v.py(2.45); }, 'y = −x + 2', 'end']
  });

  /* ======================= HÌNH 12: câu kiểm tra giữa bài ======================= */
  var picCheck = slopePic([-1, 4, -2, 4], { x: 1, y: 0 }, { x: 2, y: 3 }, {
    u: 34, la: 'A', lb: 'B', dya: -16, dxa: -26, dyb: 14, dxb: -22, tri: PURPLE
  });

  /* ======================= HÌNH 13: bảng tổng kết ======================= */
  /* lưới ở trên, hai nhãn song ngữ xuống dải dưới lưới để chữ 18 không đè lên đường */
  var picSummary = (function () {
    var v = M.view({ xmin: -4, xmax: 4, ymin: -2, ymax: 4 }, 72, 16, 32);
    var s = M.svgGrid(v, { xLabels: [-4, -2, 2, 4], yLabels: [-2, 2, 4], size: 18, originLast: true });
    s += M.svgLine(v, { n: 1, d: 2 }, 1, BLUE, { width: 4.5 });
    s += M.svgLine(v, { n: 1, d: 2 }, -2, ORANGE, { width: 4, dash: '10 8' });
    s += M.svgSlope(v, { x: -2, y: 0 }, { x: 2, y: 2 }, { color: PURPLE, size: 18, runDx: -34 });
    s += M.svgAngle(v, { n: 1, d: 2 }, 1, { r: 30, color: RED, text: '' });
    s += F(v.px(-2.1), v.py(3.3), 'y = ax + b', 22, INK);
    s += M.svgOrigin(v, 18);
    s += L(200, 264, 'α nhọn vì a > 0', 'α is acute: a > 0', 18, RED);
    s += L(200, 310, 'a bằng nhau, song song', 'same a, parallel lines', 18, ORANGE);
    return card(s, 342);
  })();

  /* ======================= HÌNH 14–17: bốn thẻ chốt ======================= */
  var picKp1 = fig([-1, 5, -1, 3], { u: 30, size: 18, axisNames: false, xLabels: [], yLabels: [], inner: function (v) {
    var s = M.svgLine(v, { n: 1, d: 2 }, 0, BLUE, { width: 4 });
    s += M.svgSlope(v, { x: 0, y: 0 }, { x: 4, y: 2 }, { color: PURPLE, size: 18 });
    return s;
  } });
  var picKp2 = card(
    '<rect x="178" y="44" width="24" height="22" rx="6" fill="#dbeafe"/>' +
    '<rect x="250" y="44" width="28" height="22" rx="6" fill="#ffedd5"/>' +
    F(200, 62, 'y = ax + b', 32, INK) +
    arrow(190, 74, 152, 132, BLUE, 4) + L(150, 168, 'hệ số góc', 'the slope', 18, BLUE) +
    arrow(264, 74, 288, 132, ORANGE, 4) + L(290, 168, 'độ cao đầu', 'starting height', 18, ORANGE),
    196);
  var picKp3 = fig([-6, 6, -2, 2], { u: 24, size: 18, xLabels: [-4, -2, 2, 4], yLabels: [-2, 2], inner: function (v) {
    var s = M.svgLine(v, 1, 4, BLUE, { width: 4 });
    s += M.svgLine(v, -1, 3, ORANGE, { width: 4 });
    s += M.svgAngle(v, 1, 4, { r: 26, color: BLUE, text: '' }) + M.svgAngle(v, -1, 3, { r: 26, color: ORANGE, text: '' });
    s += L(v.px(-2.0), v.py(-0.9), 'nhọn', 'acute', 18, BLUE);
    s += L(v.px(4.9), v.py(1.45), 'tù', 'obtuse', 18, ORANGE);
    return s;
  } });
  var picKp4 = twoLines([-3, 3, -3, 3], { a: 2, b: 1 }, { a: 2, b: -2 }, {
    u: 26, size: 18, xLabels: [], yLabels: [], axisNames: false,
    f1: [function (v) { return v.px(-0.6); }, function (v) { return v.py(2.2); }, 'y = 2x + 1', 'end'],
    f2: [function (v) { return v.px(0.92); }, function (v) { return v.py(-1.12); }, 'y = 2x − 2', 'start']
  });

  /* ======================= HÌNH câu hỏi ======================= */
  var picGraph = slopePic([-4, 4, -2, 4], { x: -2, y: 0 }, { x: 2, y: 2 }, { u: 36, la: 'A', lb: 'B', dya: -16, dyb: 14, runDx: 22 });
  var picFormula = card(
    F(200, 62, 'y = (3x + 5)/3', 30, INK) +
    '<rect x="122" y="82" width="156" height="42" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(200, 111, 'a = 3 ?', 26, ORANGE) +
    L(200, 152, 'Bạn Hoan đọc công thức như vậy', 'This is how Hoan read the formula', 18, MUTED),
    184);
  var picTableSlope = card(
    M.svgTable(112, 20, 60, 46, [['x', '1', '2', '3'], ['y', '4', '7', '10']], { size: 18 }) +
    L(200, 140, 'x tăng đều, y cũng tăng đều', 'x grows evenly, y grows evenly too', 18, MUTED),
    170);
  var picTaxi = card(
    M.svgTable(10, 20, 72, 46, [['km thêm', '0', '1', '2', '3'], ['Tiền', '12 000', '23 500', '35 000', '46 500']], { size: 18, firstW: 92 }) +
    L(200, 140, 'Bảng cước của một hãng taxi (đồng)', 'One taxi company price list (dong)', 18, MUTED),
    170);
  var picRamp = fig([0, 7, 0, 2], {
    u: 48, size: 18, xLabels: [2, 4, 6], yLabels: [], axisNames: false, every: 1, inner: function (v) {
      var s = '<rect x="' + v.px(0) + '" y="' + v.py(0) + '" width="' + (v.px(7) - v.px(0)) + '" height="8" fill="' + MUTED + '"/>';
      s += M.svgSeg(v, { x: 0, y: 0 }, { x: 6, y: 1 }, BLUE, { width: 6 });
      s += M.svgSlope(v, { x: 0, y: 0 }, { x: 6, y: 1 }, { color: PURPLE, size: 18, below: -6 });
      s += '<rect x="' + (v.px(6) - 16) + '" y="' + (v.py(1) - 20) + '" width="26" height="14" rx="5" fill="' + BLUE + '"/>';
      s += F(v.px(6) - 3, v.py(1) - 28, '1 m', 18, MUTED);
      return s;
    }
  });
  var picTableBus = card(
    M.svgTable(10, 20, 76, 46, [['Giờ', '0', '1', '2', '3'], ['Còn lại', '100', '80', '60', '40']], { size: 18 }) +
    L(200, 140, 'Quãng đường còn lại cách đích, đơn vị km', 'Distance still to the destination, in km', 18, MUTED),
    170);
  var picShift = twoLines([-4, 4, -2, 4], { a: 2, b: 1 }, { a: 2, b: 4 }, {
    u: 36,
    f1: [function (v) { return v.px(2.14); }, function (v) { return v.py(3.14); }, 'y = 2x + 1', 'start'],
    f2: [function (v) { return v.px(-0.9); }, function (v) { return v.py(3.55); }, 'y = 2x + 4', 'end']
  });

  /* ======================= NỘI DUNG ======================= */
  root.KL.registerLesson({
    id: 'm8-slope',
    version: 3,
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
          { text: q('Đường A, vì nó cao tới 2 m', 'Slide A, since it is 2 m high') },
          { text: q('Đường B, vì 1 m cho 3 m ngang', 'Slide B, since 1 m comes from 3 m') },
          { text: q('Như nhau, vì cả hai đều đi lên', 'The same, since both climb up') }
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
          { id: 'drag', text: q('Kéo điểm B sang chỗ khác rồi xem a đổi.', 'Drag point B somewhere else and watch a change.') },
          { id: 'down', text: q('Đặt hai điểm để đường đi xuống (a âm).', 'Place the dots so the line falls (a is negative).') },
          { id: 'flat', text: q('Làm cho đường nằm ngang: a bằng 0.', 'Make the line flat, so a equals 0.') },
          { id: 'steep', text: q('Vẽ một đường dốc hơn đường trượt B ở đầu bài.', 'Draw a line steeper than slide B from the opening.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Đường thẳng không dốc hay thấp theo cảm tính. Nó dốc đúng bằng số ô lên trong mỗi ô ngang, và con đếm được số đó trên lưới.',
            'A line is not steep by feeling. It is exactly as steep as the number of squares it climbs in each square across, and you can count that on the grid.') },
          { type: 'figure', svg: picRise1, alt: q('Đường thẳng qua gốc O và điểm B(4; 2), kèm tam giác nằm ngang 4 ô, đứng lên 2 ô.', 'A line through O and the point B(4, 2), with a triangle 4 squares across and 2 squares up.') },
          { type: 'chain', title: q('Đếm ô để tìm hệ số góc', 'Counting squares to find the slope'), items: [
            { text: q('Chọn hai điểm trên đường, ở đây là O và B(4; 2). Đọc: ngang 4 ô, lên 2 ô.', 'Pick two points on the line, here O and B(4, 2). Read: 4 squares across, 2 squares up.'), svg: picRise1, alt: q('Tam giác độ dốc kẻ từ O đến B(4; 2) với hai cạnh 4 ô và 2 ô.', 'The slope triangle from O to B(4, 2) with legs of 4 and 2 squares.') },
            { text: q('Đo ở chỗ khác: vẫn ngang 4 ô, lên 2 ô. Tỉ số không đổi.', 'Measure somewhere else: still 4 across, 2 up. The ratio never changes.'), svg: picRise2, alt: q('Hai tam giác độ dốc lồng nhau trên cùng đường thẳng, mỗi tam giác ngang 4 ô lên 2 ô.', 'Two nested slope triangles on the same line, each 4 squares across and 2 squares up.') },
            { text: q('Vậy cứ 2 ô ngang thì lên 1 ô, tức hệ số góc a = 1/2.', 'So every 2 squares across gives 1 up: the slope a is 1/2.'), svg: picRise3, alt: q('Tam giác độ dốc nhỏ ngang 2 ô lên 1 ô, ghi a = 1/2.', 'A small slope triangle 2 squares across and 1 up, labelled a = 1/2.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Đọc từ trái sang phải. Lấy sang chia cho lên sẽ ra số nghịch đảo, ví dụ 2 thay vì 1/2.',
            'Always read left to right. Dividing the run by the rise gives the flip, for example 2 instead of 1/2.') },
          { type: 'figure', svg: picForm, alt: q('Công thức y = 2x + 1 với mũi tên chỉ a = 2 là độ dốc và b = 1 là tung độ gốc.', 'The formula y = 2x + 1 with arrows marking a = 2 as the steepness and b = 1 as the y-intercept.') },
          { type: 'text', text: q('SGK gọi số a trong y = ax + b (a ≠ 0) là hệ số góc. Đếm "lên : sang" là cách nhìn ra a trên lưới.',
            'The textbook calls the a in y = ax + b (a ≠ 0) the slope. Counting "rise : run" is how you see a on a grid.') },
          { type: 'chain', title: q('Góc α và dấu của a', 'The angle α and the sign of a'), items: [
            { text: q('Đường cắt Ox tại A. Lấy điểm T trên đường, ở phía trên Ox. α là góc giữa tia Ax và tia AT.', 'The line meets the x-axis at A. Take a point T on the line above the axis. α is the angle between ray Ax and ray AT.'), svg: picAng1, alt: q('Đường y = x + 1 cắt trục hoành tại A(−1; 0), cung tròn chỉ góc α = 45°.', 'The line y = x + 1 crossing the x-axis at A(−1, 0), with an arc marking α = 45°.') },
            { text: q('a = −1: đường đi xuống, α = 135°, là góc tù.', 'With a = −1 the line falls, α = 135°, an obtuse angle.'), svg: picAng2, alt: q('Đường y = −x + 2 đi xuống, cung tròn chỉ góc α = 135° ở phía trái điểm A.', 'The falling line y = −x + 2, with an arc showing α = 135° on the left of point A.') },
            { text: q('a = 1/2 cho α = 27°; a = 2 cho α = 63°. Với a dương, a lớn hơn thì đường dốc hơn.', 'a = 1/2 gives α = 27°; a = 2 gives α = 63°. For positive a, a bigger a means a steeper line.'), svg: picAng3, alt: q('Hai đường qua gốc O: y = (1/2)x có α = 27°, y = 2x có α = 63°.', 'Two lines through the origin: y = (1/2)x with α = 27° and y = 2x with α = 63°.') }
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
            explain: q('Từ A(1; 0) sang B(2; 3): ngang 1 ô, lên 3 ô nên a = 3 : 1 = 3.', 'From A(1, 0) to B(2, 3): 1 square across, 3 squares up, so a = 3 : 1 = 3.'),
            figure: { alt: q('Đường thẳng qua A(1; 0) và B(2; 3) với tam giác ngang 1 ô, lên 3 ô.', 'A line through A(1, 0) and B(2, 3) with a triangle 1 square across and 3 up.'), svg: picCheck },
            options: [
              { text: q('3', '3'), feedback: q('Lên 3 ô trên sang 1 ô, nên a = 3. Đường này cắt trục tung tại −3.', 'It rises 3 squares over 1 across, so a = 3. This line meets the vertical axis at −3.'), correct: true },
              { text: q('1/3', '1/3'), feedback: q('Con lấy sang chia cho lên. Độ dốc là lên : sang, không phải ngược lại.', 'You divided the run by the rise. Slope is rise : run, not the other way round.'),
                gate: {
                  prompt: q('Từ A sang B: sang 1 ô, lên 3 ô. Phép chia nào cho ra a?', 'From A to B: 1 square across, 3 up. Which division gives a?'),
                  options: [
                    { text: q('3 : 1 = 3', '3 : 1 = 3'), correct: true },
                    { text: q('1 : 3 = 1/3', '1 : 3 = 1/3') },
                    { text: q('3 − 1 = 2', '3 − 1 = 2') }
                  ]
                } },
              { text: q('−3', MIN + '3'), feedback: q('Đường đi lên khi đọc từ trái sang phải, nên a dương.', 'The line climbs from left to right, so a is positive.') }
            ]
          } }
        ]
      },

      summary: {
        figure: { alt: q('Lưới có đường y = (1/2)x + 1 kèm tam giác độ dốc, đường song song nét đứt, cung góc α và hai ghi chú.', 'A grid with y = (1/2)x + 1 and its slope triangle, a parallel dashed line, an angle arc and two notes.'), svg: picSummary },
        keyPoints: [
          { text: q('a = số ô lên chia số ô ngang.', 'a = squares up divided by squares across.'), svg: picKp1, alt: q('Tam giác độ dốc ngang 4 ô lên 2 ô trên một đường thẳng.', 'A slope triangle 4 squares across and 2 up on a line.') },
          { text: q('a đứng cạnh x, b đứng một mình.', 'a sits with x, b stands alone.'), svg: picKp2, alt: q('Công thức y = ax + b, khung quanh chữ a chỉ hệ số góc.', 'The formula y = ax + b with a box around a marking the slope.') },
          { text: q('a dương: α nhọn. a âm: α tù.', 'Positive a: acute α. Negative a: obtuse α.'), svg: picKp3, alt: q('Hai đường thẳng: y = x + 4 đi lên, góc nhọn; y = −x + 3 đi xuống, góc tù.', 'Two lines: y = x + 4 rises with an acute angle; y = −x + 3 falls with an obtuse angle.') },
          { text: q('a bằng, b khác: hai đường song song.', 'Same a, different b: parallel lines.'), svg: picKp4, alt: q('Hai đường thẳng song song y = 2x + 1 và y = 2x − 2.', 'Two parallel lines y = 2x + 1 and y = 2x − 2.') }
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
              { text: q('1', '1'), feedback: q('1 không phải lên : sang. Hãy chia 2 ô lên cho 4 ô ngang.', '1 is not rise : run. Divide 2 squares up by 4 across.') }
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
            prompt: q('Đường thẳng đi qua A(1; 2) và B(4; 8). Hệ số góc a bằng bao nhiêu?', 'A line passes through A(1, 2) and B(4, 8). What is its slope a?'),
            explain: q('a = (8 − 2) : (4 − 1) = 6 : 3 = 2.', 'a = (8 − 2) : (4 − 1) = 6 : 3 = 2.'),
            hint: q('Viết riêng hiệu của hai tung độ và hiệu của hai hoành độ ra nháp rồi mới chia.', 'Write the y-difference and the x-difference separately on paper, then divide.'),
            answer: 2, tolerance: 0, unit: q('không có đơn vị', 'no unit'),
            wrongFeedback: q('Lấy hiệu tung độ chia hiệu hoành độ: (8 − 2) : (4 − 1).', 'Divide the difference of the y-values by the difference of the x-values: (8 − 2) : (4 − 1).'),
            commonErrors: [
              { value: 0.5, feedback: q('0,5 là 3 : 6, tức con lấy sang chia cho lên.', '0.5 is 3 : 6, so you divided the run by the rise.') },
              { value: 6, feedback: q('6 là số ô lên; con còn phải chia cho 3 ô ngang.', '6 is the rise; you still need to divide by the 3 squares across.') },
              { value: 3, feedback: q('3 là số ô ngang, đứng ở mẫu chứ không phải kết quả.', '3 is the run; it belongs under the line, not as the answer.') },
              { value: 10, feedback: q('10 là tổng 2 + 8. Hãy tính hiệu, không tính tổng.', '10 is 2 + 8. Use the differences, not the sum.') }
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
              { text: q('6', '6'), feedback: q('6 là khoảng từ 4 đến 10, trải qua 2 bước nên a = 6 : 2 = 3.', '6 spans 4 to 10 over 2 steps, so a = 6 : 2 = 3.') },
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
            prompt: q('Bạn Hoan nói đường y = (3x + 5)/3 có a = 3. Bạn ấy sai chỗ nào?', 'Hoan says the line y = (3x + 5)/3 has a = 3. Where is the mistake?'),
            explain: q('Phải chia cả hai số hạng cho 3 trước: y = x + 5/3, nên a = 1.', 'Divide both terms by 3 first: y = x + 5/3, so a = 1.'),
            hint: q('Đưa công thức về đúng dạng y = ax + b rồi mới chỉ ra số a.', 'Put the formula in the form y = ax + b before pointing out a.'),
            figure: { alt: q('Công thức y = (3x + 5)/3 và bóng nói ghi a = 3.', 'The formula y = (3x + 5)/3 with a speech bubble claiming a = 3.'), svg: picFormula },
            options: [
              { text: q('Bạn ấy quên rằng cả 3x còn bị chia 3', 'Hoan forgot that 3x is still divided by 3'), feedback: q('(3x)/3 = x nên hệ số thật của x là 1.', 'Because (3x)/3 = x, the real coefficient of x is 1.'), correct: true },
              { text: q('Bạn ấy đúng, 3 đứng ngay cạnh x', 'Hoan is right, 3 sits next to x'), feedback: q('Số cạnh x chưa chắc là a; ở đây nó còn nằm dưới dấu gạch chia.', 'The number beside x is not automatically a; here it also sits under the division bar.'),
                gate: {
                  prompt: q('Chia cả tử cho 3 thì (3x + 5)/3 bằng gì?', 'Dividing the whole top by 3, what is (3x + 5)/3?'),
                  options: [
                    { text: q('x + 5/3', 'x + 5/3'), correct: true },
                    { text: q('3x + 5/3', '3x + 5/3') },
                    { text: q('x + 5', 'x + 5') }
                  ]
                } },
              { text: q('Sai ở 5/3, nên a = 5/3', 'The 5/3 is wrong, so a = 5/3'), feedback: q('5/3 là phần tung độ gốc b, không đi kèm x.', '5/3 is the intercept b, the part without x.') }
            ]
          },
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
            prompt: q('Một đường có a = 2. Nếu a đổi thành −2 thì góc α với trục Ox thế nào?', 'A line has a = 2. If a becomes −2, what happens to the angle α with the x-axis?'),
            explain: q('a = 2 cho α = 63° (nhọn); a = −2 cho α = 117° (tù).', 'a = 2 gives α = 63° (acute); a = −2 gives α = 117° (obtuse).'),
            hint: q('Vẽ đường mới trên lưới ô vuông rồi xem góc với trục Ox lớn hay nhỏ hơn 90°.', 'Draw the new line on the grid, then check whether its angle with the x-axis is above or below 90°.'),
            options: [
              { text: q('Chuyển từ góc nhọn thành góc tù', 'It turns from acute into obtuse'), feedback: q('Đường vẫn dốc như cũ, nhưng nghiêng sang phía kia nên α vượt quá 90°.', 'The line is just as steep, but it tilts the other way, so α passes 90°.'), correct: true },
              { text: q('Vẫn là góc nhọn, đường chỉ đổi chiều', 'Still acute, the line just turns around'), feedback: q('Góc nhọn là của a dương. a âm thì α lớn hơn 90°.', 'Acute belongs to positive a. With a negative a, α is above 90°.') },
              { text: q('α thành đúng 90° vì đường dốc nhất', 'α becomes exactly 90°, the steepest case'), feedback: q('90° là của đường thẳng đứng, lúc đó không viết được y = ax + b.', '90° is a vertical line, which has no formula y = ax + b.') },
              { text: q('α giữ nguyên vì 2 và −2 có cùng độ lớn', 'α stays the same since 2 and −2 are equal in size'), feedback: q('Độ lớn bằng nhau nhưng dấu khác nên đường nghiêng về phía kia.', 'Same steepness, opposite sign, so it tilts the other way.') }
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
            prompt: q('Đường thẳng có a = 3. Cho a giảm dần về 0 thì con đoán hình vẽ thay đổi thế nào?', 'A line has a = 3. As a shrinks toward 0, what do you predict happens to the picture?'),
            explain: q('a nhỏ dần nghĩa là mỗi ô ngang đường lên ít ô hơn, đến a = 0 thì nằm ngang.', 'A smaller a means fewer squares up per square across; at a = 0 the line is flat.'),
            options: [
              { text: q('Thoải dần rồi thành đường ngang', 'It flattens and becomes a horizontal line'), feedback: q('α nhỏ dần, càng gần 0°. Đến a = 0 thì đường nằm ngang, không còn góc α.', 'α keeps shrinking, closer and closer to 0°. At a = 0 the line is flat and has no angle α.'), correct: true },
              { text: q('Dốc dần rồi dựng đứng', 'It steepens and turns vertical'), feedback: q('Dốc lên xảy ra khi a lớn thêm, còn đây a đang nhỏ đi.', 'Lines steepen when a grows; here a is shrinking.') },
              { text: q('Đường trượt lên trên vì số nhỏ hơn', 'The line slides up because the number is smaller'), feedback: q('Trượt lên xuống là việc của b; a chỉ độ nghiêng.', 'Sliding up and down is b\'s job; a only tilts the line.') },
              { text: q('Đường đổi thành đi xuống', 'The line starts going down'), feedback: q('Cần a âm mới đi xuống; a dương nhỏ vẫn đi lên.', 'A falling line needs a negative a; a small positive a still climbs.') }
            ]
          },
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
              { text: q('y = 2x + 1 và y = 2x − 3', 'y = 2x + 1 and y = 2x − 3'), bucket: 'song', feedback: q('a đều bằng 2, b khác nên hai đường song song.', 'Both a are 2 and the b values differ, so the lines are parallel.') },
              { text: q('y = 2x + 1 và y = −2x + 1', 'y = 2x + 1 and y = −2x + 1'), bucket: 'cut', feedback: q('a đối nhau chứ không bằng nhau, nên hai đường cắt nhau tại (0; 1).', 'Opposite a are not equal a, so the lines cross at (0, 1).') },
              { text: q('y = 3x và y = 3x + 2', 'y = 3x and y = 3x + 2'), bucket: 'song', feedback: q('Cùng a = 3, b khác nhau: song song.', 'Same a = 3, different b: parallel.') },
              { text: q('y = −x + 2 và y = −x + 2', 'y = −x + 2 and y = −x + 2'), bucket: 'trung', feedback: q('a bằng, b bằng: hai đường chỉ là một.', 'Same a and same b: they are one line.') },
              { text: q('y = x + 4 và y = 4x + 1', 'y = x + 4 and y = 4x + 1'), bucket: 'cut', feedback: q('a bằng 1 và 4, khác nhau nên cắt nhau.', 'The slopes are 1 and 4, so the lines cross.') },
              { text: q('y = −2x + 5 và y = −2x − 1', 'y = −2x + 5 and y = −2x − 1'), bucket: 'song', feedback: q('Hai a cùng bằng −2, hai b khác: song song.', 'Both a equal −2 and the b values differ: parallel.') }
            ]
          }
        ]
      },

      apply: {
        intro: q('Hệ số góc có mặt ở khắp nơi: cước taxi, đường dốc cho xe lăn, chuyến xe về đích. Đọc số a là đọc tốc độ thay đổi.',
          'Slopes are everywhere: a taxi fare, a wheelchair ramp, a bus heading home. Reading a means reading how fast things change.'),
        mission: q('Với mỗi tình huống, chọn câu nói đúng ý nghĩa của con số trong công thức.', 'For each situation, pick the sentence that gives the number its real meaning.'),
        questions: [
          {
            id: 'taxi', type: 'mcq', kind: 'real-world', skills: ['apply', 'reason'],
            prompt: q('Cước taxi là y = 11 500x + 12 000, với x là số kilômét đi thêm. Số 11 500 cho biết gì?', 'A taxi fare is y = 11 500x + 12 000, where x is the extra kilometres. What does 11 500 tell you?'),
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
            prompt: q('Một đường dốc cho xe lăn có hệ số góc 1/6. Câu nào nói đúng?', 'A wheelchair ramp has slope 1/6. Which sentence is right?'),
            explain: q('a = số mét lên chia số mét ngang, nên 1/6 nghĩa là lên 1 m cho 6 m ngang.', 'a is the rise divided by the run, so 1/6 means 1 m up for every 6 m across.'),
            figure: { alt: q('Đường dốc vẽ trên lưới: nằm ngang 6 đơn vị thì lên cao 1 đơn vị.', 'A ramp drawn on a grid: 6 units across for 1 unit up.'), svg: picRamp },
            options: [
              { text: q('Cứ ngang 6 m thì lên cao 1 m', 'Every 6 m across it climbs 1 m'), feedback: q('Nên đoạn dốc thoải, đi xe lăn được.', 'That is a gentle slope, easy for a wheelchair.'), correct: true },
              { text: q('Cứ lên cao 6 m thì đi ngang 1 m', 'Every 6 m up it moves 1 m across'), feedback: q('Con lật ngược tử và mẫu; đường đó dựng đứng, không ai lên nổi.', 'You flipped the fraction; that wall of a ramp is unusable.') },
              { text: q('Mặt dốc dài đúng 6 m', 'The ramp surface is exactly 6 m long'), feedback: q('6 m là khoảng nằm ngang, chưa tính phần vươn lên.', '6 m is the horizontal span, not the slanted surface.') },
              { text: q('Đường dốc cao 6 m so với sàn', 'The ramp stands 6 m above the floor'), feedback: q('6 là số mét ngang; chiều cao là 1 m.', '6 is the run; the height is 1 m.') }
            ]
          },
          {
            id: 'bus-down', type: 'mcq', kind: 'real-world', skills: ['reason', 'apply'],
            prompt: q('Quãng đường còn lại đến đích của một xe buýt là s = 100 − 20t (km, giờ). Số −20 nghĩa là gì?', 'A bus is s = 100 − 20t km from its destination after t hours. What does −20 mean?'),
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
            prompt: q('Bài Hàm số bậc nhất nói b là tung độ gốc. Giữ a = 2 và tăng b từ 1 lên 4 thì đồ thị đổi thế nào?', 'The linear-function lesson says b is the y-intercept. Keep a = 2 and raise b from 1 to 4. How does the graph change?'),
            explain: q('a không đổi nên độ dốc giữ nguyên; cả đường đi lên cao thêm 3 ô, vẫn song song.', 'a is unchanged so the tilt stays; the whole line lifts by 3 squares and stays parallel.'),
            figure: { alt: q('Hai đường song song y = 2x + 1 và y = 2x + 4 trên cùng lưới.', 'Two parallel lines y = 2x + 1 and y = 2x + 4 on the same grid.'), svg: picShift },
            options: [
              { text: q('Đường cao hơn nhưng vẫn song song', 'It sits higher but stays parallel'), feedback: q('Đây chính là liên hệ với bài hàm số bậc nhất.', 'That is exactly the link to the linear-function lesson.'), correct: true },
              { text: q('Đường dốc hơn vì 4 lớn hơn 1', 'It gets steeper because 4 is bigger than 1'), feedback: q('Độ dốc do a quyết định; a vẫn là 2 nên đường không dốc thêm.', 'Slope comes from a; a is still 2, so the tilt does not change.') },
              { text: q('Đường quay quanh gốc O', 'The line rotates around the origin O'), feedback: q('Bây giờ đường cắt trục tung tại 4, không đi qua O nữa.', 'Now the line meets the vertical axis at 4, so it no longer passes through O.') },
              { text: q('Đường thành nằm ngang', 'The line becomes horizontal'), feedback: q('Nằm ngang xảy ra khi a bằng 0.', 'Flat happens when a is 0, not when b changes.') }
            ]
          }
        ]
      },

      review: {
        cards: [
          { id: 'a-meaning', front: q('Hệ số góc của một đường thẳng cho con biết điều gì?', 'What does the slope of a line tell you?'), back: q('Số ô đường lên (hoặc xuống) mỗi khi x thêm 1 ô. Trong y = ax + b, đó chính là số a. SGK Toán 8 tr. 52.', 'How many squares the line climbs or falls when x grows by 1. In y = ax + b it is the number a. Maths 8 p. 52.') },
          { id: 'rise-run', front: q('Viết công thức tính a từ hai điểm A và B.', 'Write the rule for a from two points A and B.'), back: q('a = (tung độ B − tung độ A) : (hoành độ B − hoành độ A). Lên chia cho sang, đọc từ trái sang phải.', 'a = (y of B − y of A) : (x of B − x of A). Rise over run, read from left to right.') },
          { id: 'flip-error', figure: { alt: q('Tam giác độ dốc ngang 4 ô lên 2 ô, ghi a = 1/2.', 'A slope triangle 4 squares across and 2 up, labelled a = 1/2.'), svg: picKp1 }, front: q('Vì sao "a = 2" sai với tam giác ngang 4 ô, lên 2 ô?', 'Why is "a = 2" wrong for a triangle 4 across and 2 up?'), back: q('Vì a = lên : sang = 2 : 4 = 1/2. Lấy sang chia lên cho nghịch đảo, hay gặp khi vội.', 'Because a = rise : run = 2 : 4 = 1/2. Run over rise gives the reciprocal, a common hurry-up slip.') },
          { id: 'negative-steep', front: q('Đường a = −4 và đường a = 1/2: đường nào dốc hơn?', 'Between a = −4 and a = 1/2, which line is steeper?'), back: q('Đường a = −4, vì |−4| = 4 lớn hơn 1/2. Dấu chỉ hướng nghiêng, độ lớn mới nói độ dốc.', 'The line with a = −4, since |−4| = 4 beats 1/2. The sign gives direction, size gives steepness.') },
          { id: 'angle-obtuse', figure: { alt: q('Đường y = −x + 2 và cung góc α = 135° tại điểm A(2; 0).', 'The line y = −x + 2 with an arc showing α = 135° at A(2, 0).'), svg: picAng2 }, front: q('Khi nào α tạo bởi đường thẳng và trục Ox là góc tù?', 'When is the angle α between a line and the x-axis obtuse?'), back: q('Khi a âm: đường đi xuống nên α lớn hơn 90° và nhỏ hơn 180°. SGK Toán 8 tr. 51–52.', 'When a is negative: the line falls, so α is above 90° and below 180°. Maths 8 pp. 51–52.') },
          { id: 'parallel-or-same', figure: { alt: q('Hai đường song song y = 2x + 1 và y = 2x − 3 trên lưới.', 'Two parallel lines y = 2x + 1 and y = 2x − 3 on a grid.'), svg: picPar }, front: q('Phân biệt hai đường song song và hai đường trùng nhau.', 'Tell parallel lines and coinciding lines apart.'), back: q('a bằng nhau, b khác nhau: song song. a và b cùng bằng nhau: trùng nhau, chỉ là một đường.', 'Same a, different b: parallel. Same a and same b: the same single line.') },
          { id: 'opposite-not-parallel', front: q('y = 2x + 1 và y = −2x + 5 có song song không?', 'Are y = 2x + 1 and y = −2x + 5 parallel?'), back: q('Không. Song song đòi a bằng nhau, còn đây hai a đối nhau nên hai đường cắt nhau.', 'No. Parallel needs equal a; here the a values are opposites, so the lines cross.') },
          { id: 'b-not-a', front: q('Trong y = (3x + 5)/3, vì sao a = 1 chứ không phải 3?', 'In y = (3x + 5)/3, why is a = 1 rather than 3?'), back: q('Vì phải chia từng số hạng: y = x + 5/3. Đọc a chỉ đúng sau khi đưa về dạng y = ax + b.', 'Because every term is divided: y = x + 5/3. Read a only after the formula is in the form y = ax + b.') }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
