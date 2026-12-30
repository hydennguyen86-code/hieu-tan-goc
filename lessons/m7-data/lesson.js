/* m7-data - Thu thập và phân loại dữ liệu, biểu đồ hình quạt tròn, biểu đồ đoạn thẳng
 * (Toán 7 tập một, Chương V Bài 17–19, Kết nối tri thức; trang in 88–105 = trang PDF 089–106).
 * Scope follows the SGK: Bài 17 dữ liệu là số (định lượng) / không là số (định tính), có thể hay không thể sắp thứ tự,
 * tính đại diện của dữ liệu; Bài 18 đọc, biểu diễn và phân tích biểu đồ hình quạt tròn (cả hình tròn ứng với 100%);
 * Bài 19 đọc, vẽ và phân tích biểu đồ đoạn thẳng (xu thế, độ dốc). "Góc ở tâm = tỉ lệ × 3,6°" is a drawing aid that
 * goes slightly beyond the SGK (which gives circles already split into 10% or 5% sectors) and is said so in the text.
 * Charts are NOT drawn by eye: every chart comes from KL.widgets['m7-data/chart-lab'].model, the model the lab uses.
 * tests/m7-data.test.js measures the sector angles and point heights from the SVG and recomputes every answer.
 * All data are self-written; no SGK table or chart is copied.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m7-data/chart-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var S = M.SETS.sport, RAIN = M.SETS.rain;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function T(x, y, vi, en, o) { return M.T(x, y, vi, en, o || {}); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function dots(cx, cy, cols, n, gap, r, color) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<circle cx="' + r2(cx + (i % cols - (cols - 1) / 2) * gap) + '" cy="' + r2(cy + Math.floor(i / cols) * gap) + '" r="' + r + '" fill="' + (typeof color === 'function' ? color(i) : color) + '"/>';
    return s;
  }

  /* --- charts built by the model, so they are to scale --- */
  var sportSlices = M.slices(S.counts);
  function picPie(o) {
    o = o || {};
    return M.pieSvg({ g: { w: 400, h: 270 }, title: o.title || S.title, slices: o.slices || sportSlices, labels: o.labels || S.labels, cy: 156 });
  }
  function picBars() {
    return M.barSvg({ g: M.sportFrame(), values: S.counts, labels: S.labels, title: q('Bảng kiểm đếm vẽ thành cột', 'The tally drawn as bars'), yName: S.yName });
  }
  function picLine(o) {
    o = o || {};
    return M.lineSvg({ g: M.rainFrame(), values: RAIN.values, labels: RAIN.labels, title: o.title || RAIN.title, xName: RAIN.xName, yName: RAIN.yName,
      marks: o.marks, hot: o.hot, changes: o.changes, noValues: o.noValues });
  }
  /* the gap between two months, drawn with dashed helper lines */
  function picReadLine(o) {
    o = o || {};
    var a = o.a === undefined ? 0 : o.a, b = o.b === undefined ? 3 : o.b, g = M.rainFrame(), pts = M.linePoints(RAIN.values, g);
    var lo = RAIN.values[a] <= RAIN.values[b] ? a : b, hi = lo === a ? b : a, d = RAIN.values[hi] - RAIN.values[lo];
    var s = picLine({ marks: [a, b] }).replace('</svg>', '');
    s += '<path d="M' + pts[lo].x + ',' + pts[lo].y + ' H' + pts[hi].x + ' V' + pts[hi].y + '" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="7 5"/>';
    s += T(pts[hi].x + (pts[hi].x > 300 ? -46 : 46), r2(pts[lo].y - 12), M.num(d) + ' mm', M.num(d) + ' mm', { size: 20, fill: GREEN });
    return s + '</svg>';
  }
  /* myth: the segment between May and June is not a measurement at "May and a half" */
  function picBetween() {
    var g = M.rainFrame(), pts = M.linePoints(RAIN.values, g), mx = r2((pts[2].x + pts[3].x) / 2), my = r2((pts[2].y + pts[3].y) / 2);
    var s = picLine({ marks: [2, 3] }).replace('</svg>', '');
    s += '<path d="M' + mx + ',' + g.zeroY + ' V' + (my + 10) + '" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 5"/>';
    s += '<circle cx="' + mx + '" cy="' + my + '" r="9" fill="none" stroke="' + RED + '" stroke-width="3"/>';
    s += T(mx + 26, my + 34, '?', '?', { size: 26, fill: RED });
    return s + '</svg>';
  }
  /* centre angles: 1% of the circle is 3,6° (use [55, 20, 15, 10] so 30% = 108° is not leaked to sector-angle) */
  var angleSlices = M.slices([55, 20, 15, 10]);
  function picAngle() {
    var cx = 92, cy = 150, r = 72, s = '';
    angleSlices.forEach(function (x, i) {
      s += '<path class="slice" data-pct="' + x.pct + '" data-deg="' + x.deg + '" d="' + M.sectorPath(cx, cy, r, x.from, x.to) + '" fill="' + M.COLORS[i] + '" stroke="#f8fafc" stroke-width="3"/>';
      var row = 82 + i * 50, a = M.num(x.pct) + '% × 3,6° = ' + M.num(x.deg) + '°', b = M.num(x.pct, 'en') + '% × 3.6° = ' + M.num(x.deg, 'en') + '°';
      s += T(180, row, a, b, { size: 20, anchor: 'start', fill: M.COLORS[i] });
    });
    s += T(200, 34, '100% = 360°, nên 1% = 3,6°', '100% = 360°, so 1% = 3.6°', { size: 21 });
    return card(s, 290);
  }

  /* --- Bài 17: kinds of data --- */
  function picTree() {
    var s = '<rect x="130" y="10" width="140" height="60" rx="14" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="3"/>' + T(200, 36, 'Dữ liệu', 'Data', { size: 22 });
    s += arrow(172, 72, 110, 102, MUTED, 4) + arrow(228, 72, 290, 102, MUTED, 4);
    s += '<rect x="10" y="104" width="180" height="116" rx="14" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(100, 136, 'Là số', 'Numbers', { size: 22, fill: BLUE }) + T(100, 186, '(định lượng)', '(quantitative)', { size: 20, fill: BLUE });
    s += '<rect x="210" y="104" width="180" height="116" rx="14" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += T(300, 136, 'Không là số', 'Not numbers', { size: 22, fill: ORANGE }) + T(300, 186, '(định tính)', '(qualitative)', { size: 20, fill: ORANGE });
    s += arrow(270, 222, 110, 250, MUTED, 4) + arrow(310, 222, 300, 250, MUTED, 4);
    s += '<rect x="10" y="252" width="186" height="98" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(103, 280, 'Không xếp thứ tự', 'No order', { size: 19 }) + T(103, 326, 'Huế, Đà Lạt', 'Hue, Da Lat', { size: 19, fill: MUTED });
    s += '<rect x="204" y="252" width="186" height="98" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(297, 280, 'Xếp được thứ tự', 'Can be ordered', { size: 19 }) + T(297, 326, 'Tốt, Khá, Đạt', 'Good, Fair, Pass', { size: 19, fill: MUTED });
    return card(s, 364);
  }
  function picKinds(ask) {
    var rows = [
      { t: q('32; 35; 34 (kg)', '32; 35; 34 (kg)'), k: q('Là số', 'Numbers'), c: BLUE },
      { t: q('Huế, Đà Lạt', 'Hue, Da Lat'), k: q('Không là số', 'Not numbers'), c: ORANGE },
      { t: q('Tốt, Khá, Đạt', 'Good, Fair, Pass'), k: q('Có thứ tự', 'Ordered'), c: PURPLE },
      { t: q('Buýt 01; 02; 12', 'Bus 01; 02; 12'), k: ask ? q('?', '?') : q('Là tên tuyến', 'Route names'), c: RED }
    ];
    var s = T(200, 30, 'Bốn dãy dữ liệu', 'Four data lists', { size: 22 });
    rows.forEach(function (r, i) {
      var y = 96 + i * 62;
      s += '<rect x="12" y="' + (y - 30) + '" width="200" height="56" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="3"/>';
      s += T(112, y - 4, r.t.vi, r.t.en, { size: 20 });
      s += arrow(218, y - 4, 244, y - 4, r.c, 4);
      s += T(320, y - 4, r.k.vi, r.k.en, { size: 20, fill: r.c });
    });
    return card(s, 330);
  }
  /* --- Bài 17: representative data --- */
  function picSample(ask) {
    /* ask: the same two groups for a question, without the verdict and without red or green */
    var A = ask ? PURPLE : RED, B = ask ? BLUE : GREEN;
    var s = T(200, 30, 'Ý kiến cả trường: nên hỏi ai?', 'School survey: whom to ask?', { size: 21 });
    s += '<rect x="14" y="62" width="182" height="112" rx="14" fill="' + (ask ? '#f8fafc' : '#fee2e2') + '" stroke="' + A + '" stroke-width="3"/>';
    s += dots(105, 96, 3, 6, 44, 14, A);
    s += '<rect x="204" y="62" width="182" height="112" rx="14" fill="' + (ask ? '#f8fafc' : '#dcfce7') + '" stroke="' + B + '" stroke-width="3"/>';
    s += dots(295, 88, 4, 12, 36, 11, function (i) { return ['#2563eb', '#16a34a', '#ea580c', '#7c3aed'][i % 4]; });
    s += T(105, 204, '6 bạn nam tổ 1', '6 boys from team 1', { size: 20, fill: A }) + T(295, 204, 'chọn ngẫu nhiên', 'random picks', { size: 20, fill: B });
    s += (ask ? '' : T(105, 258, 'chưa đại diện', 'not representative', { size: 20, fill: RED })) + T(295, 258, 'từ mọi lớp', 'from every class', { size: 20, fill: B });
    return card(s, 296);
  }
  function picClub() {
    var s = T(200, 30, 'Hỏi ai về môn thể thao yêu thích?', 'Whom to ask about a favourite sport?', { size: 20 });
    s += '<circle cx="92" cy="128" r="64" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' + dots(92, 104, 3, 6, 30, 10, PURPLE);
    s += T(92, 218, 'CLB cờ vua', 'Chess club', { size: 20, fill: PURPLE });
    s += arrow(166, 128, 218, 128, MUTED, 5);
    s += '<rect x="228" y="66" width="158" height="124" rx="14" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="3"/>' + dots(307, 88, 5, 15, 28, 8, '#94a3b8');
    s += T(307, 218, 'cả trường?', 'whole school?', { size: 20, fill: RED });
    return card(s + T(200, 282, 'CLB cờ vua dĩ nhiên chọn cờ vua', 'A chess club will of course pick chess', { size: 20, fill: RED }), 316);
  }

  /* --- hook card: 40% of a class of 40; the child works out how many --- */
  function picHook() {
    var s = '', cx = 86, cy = 128, r = 62;
    sportSlices.forEach(function (x, i) {
      s += '<path class="slice" data-pct="' + x.pct + '" data-deg="' + x.deg + '" d="' + M.sectorPath(cx, cy, r, x.from, x.to) + '" fill="' + M.COLORS[i] + '" stroke="#f8fafc" stroke-width="3"/>';
    });
    var m = M.pol(cx, cy, r * 0.6, (sportSlices[0].from + sportSlices[0].to) / 2);
    s += T(m.x, m.y + 8, '40%', '40%', { size: 22, fill: '#ffffff' });
    s += T(270, 54, 'Lớp có 40 bạn', 'The class has 40', { size: 22 });
    s += T(270, 138, '40% là mấy bạn?', '40% is how many?', { size: 22, fill: BLUE });
    return card(s + T(200, 222, 'Mỗi hình quạt là một tỉ lệ', 'Each sector is a share', { size: 20, fill: MUTED }), 252);
  }
  /* --- two classes of different size: a bigger sector is not always more students --- */
  function picTwoPies(showCalc) {
    var s = '';
    [{ cx: 100, n: 40, p: 40, l: 'A' }, { cx: 300, n: 20, p: 60, l: 'B' }].forEach(function (c) {
      s += T(c.cx, 34, 'Lớp ' + c.l + ': ' + c.n + ' bạn', 'Class ' + c.l + ': ' + c.n, { size: 20 });
      s += '<circle cx="' + c.cx + '" cy="138" r="66" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>';
      s += '<path class="slice" data-pct="' + c.p + '" data-deg="' + M.angleOf(c.p) + '" d="' + M.sectorPath(c.cx, 138, 66, 0, M.angleOf(c.p)) + '" fill="' + M.COLORS[0] + '" stroke="#f8fafc" stroke-width="3"/>';
      var m = M.pol(c.cx, 138, 40, M.angleOf(c.p) / 2);
      s += T(m.x, m.y + 8, c.p + '%', c.p + '%', { size: 22, fill: '#ffffff' });
      if (showCalc) s += T(c.cx, 240, c.p + '% · ' + c.n + ' = ' + (c.p * c.n / 100), c.p + '% · ' + c.n + ' = ' + (c.p * c.n / 100), { size: 22, fill: BLUE });
    });
    s += T(200, showCalc ? 280 : 244, 'Quạt xanh: chọn bóng đá', 'Blue sector: football', { size: 20, fill: MUTED });
    return card(s, showCalc ? 312 : 276);
  }
  function picBreakfast() {
    return M.pieSvg({ g: { w: 400, h: 270 }, title: q('20 người chọn món ăn sáng', '20 people pick a breakfast'), slices: M.slices([9, 5, 4, 2]), cy: 156,
      labels: [q('Phở', 'Pho'), q('Bánh mì', 'Bread'), q('Xôi', 'Sticky rice'), q('Cháo', 'Porridge')] });
  }

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, grade 6 unit 8 and grade 7 unit 8, CC BY 4.0; words and pictures our own) ---------- */
  /* why: pie chart beside line graph, which one for which data */
  function picChooseChart() {
    var s = '<rect x="16" y="14" width="178" height="214" rx="14" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="3"/>' +
      '<rect x="206" y="14" width="178" height="214" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += T(105, 42, 'Quạt tròn', 'Pie chart', { size: 20, fill: PURPLE });
    M.slices([40, 30, 20, 10]).forEach(function (x, i) {
      s += '<path d="' + M.sectorPath(105, 126, 44, x.from, x.to) + '" fill="' + M.COLORS[i] + '" stroke="#f8fafc" stroke-width="2"/>';
    });
    s += T(105, 196, 'Tổng = 100%', 'Total = 100%', { size: 20, fill: INK });
    s += T(295, 42, 'Đoạn thẳng', 'Line graph', { size: 20, fill: ORANGE });
    s += '<path d="M228,82 V170 H368" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>';
    var pts = [[246, 150], [282, 112], [318, 132], [354, 92]];
    s += '<polyline points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-linejoin="round"/>';
    pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + ORANGE + '"/>'; });
    s += T(295, 196, 'Theo thời gian', 'Over time', { size: 20, fill: INK });
    return card(s, 242);
  }
  /* why check: two small data tables, no chart drawn so the answer is not shown */
  function picPickPair() {
    var s = '<rect x="16" y="14" width="178" height="224" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<rect x="206" y="14" width="178" height="224" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(105, 42, '(1) Chi tiêu', '(1) Spending', { size: 20, fill: BLUE });
    ['45%', '25%', '20%', '10%'].forEach(function (v, i) { s += T(105, 92 + i * 26, v, null, { size: 20, weight: 700 }); });
    s += T(105, 204, 'Tổng 100%', 'Total 100%', { size: 20, fill: BLUE });
    s += T(295, 42, '(2) Mượn sách', '(2) Book loans', { size: 20, fill: GREEN });
    ['T2', 'T3', 'T4', 'T5', 'T6'].forEach(function (d, i) {
      var y = 92 + i * 28;
      s += '<text x="250" y="' + y + '" text-anchor="middle" font-size="20" font-weight="700" fill="' + MUTED + '">' + d + '</text>' +
        '<text x="330" y="' + y + '" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">' + [18, 24, 20, 30, 26][i] + '</text>';
    });
    s += T(386, 258, 'Minh hoạ', 'Illustrative', { size: 18, fill: MUTED, anchor: 'end' });
    return card(s, 282);
  }
  /* apply: a 126° sector, find the percentage */
  function picAngleToPct() {
    var cx = 124, cy = 120, r = 76;
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="' + M.sectorPath(cx, cy, r, 0, 126) + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>';
    var a0 = M.pol(cx, cy, 26, 0), a1 = M.pol(cx, cy, 26, 126);
    s += '<path d="M' + a0.x + ',' + a0.y + ' A26,26 0 0 1 ' + a1.x + ',' + a1.y + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
    var m = M.pol(cx, cy, 58, 52), k = M.pol(cx, cy, 40, 92);
    s += T(m.x, m.y + 7, '?%', null, { size: 22, fill: BLUE });
    s += T(k.x, k.y + 7, '126°', null, { size: 20, fill: RED });
    s += T(306, 70, 'Cầu lông', 'Badminton', { size: 20, fill: BLUE });
    s += T(306, 134, '360° ↔ 100%', null, { size: 20 });
    s += T(306, 176, '126° ↔ ?%', null, { size: 20, fill: RED });
    s += T(386, 222, 'Minh hoạ', 'Illustrative', { size: 18, fill: MUTED, anchor: 'end' });
    return card(s, 246);
  }

  /* --- the one-picture map of the lesson (step 4) --- */
  function picMap() {
    var s = '<rect x="120" y="12" width="160" height="58" rx="14" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="3"/>' + T(200, 38, 'Dữ liệu', 'Data', { size: 22 });
    var cells = [
      { t: q('Phân loại', 'Sorting'), n: q('là số / không là số', 'numbers / not'), c: BLUE },
      { t: q('Tính đại diện', 'Representative'), n: q('chọn ngẫu nhiên', 'random picks'), c: GREEN },
      { t: q('Quạt tròn', 'Pie chart'), n: q('100%; 1% = 3,6°', '100%; 1% = 3.6°'), c: PURPLE },
      { t: q('Đoạn thẳng', 'Line graph'), n: q('dốc = tăng nhanh', 'steep = fast rise'), c: ORANGE }
    ];
    var last = 96 + 3 * 84 + 36;
    s += '<path d="M200,70 V84 H22 V' + last + '" fill="none" stroke="' + MUTED + '" stroke-width="3"/>';
    cells.forEach(function (c, i) {
      var y = 96 + i * 84;
      s += arrow(22, y + 36, 38, y + 36, c.c, 3);
      s += '<rect x="40" y="' + y + '" width="350" height="72" rx="14" fill="#ffffff" stroke="' + c.c + '" stroke-width="3"/>';
      s += T(124, y + 32, c.t.vi, c.t.en, { size: 22, fill: c.c });
      s += T(285, y + 32, c.n.vi, c.n.en, { size: 18, weight: 700 });
    });
    return card(s, 444);
  }

  KL.registerLesson({
    id: 'm7-data',
    version: 7,
    minutes: 40,
    summary: q('Biểu đồ quạt ghi 40% là bao nhiêu bạn? Con phân loại dữ liệu, xét mẫu có đại diện không, đọc biểu đồ quạt và đoạn thẳng.',
      'A pie chart says 40%: how many classmates is that? Sort data, check if a sample is representative, read pie charts and line graphs.'),

    terms: [
      { vi: 'thu thập dữ liệu', en: 'collecting data', note: q('ghi lại thông tin bằng quan sát, phỏng vấn hoặc bảng hỏi', 'recording information by watching, interviewing or a questionnaire') },
      { vi: 'dữ liệu là số (số liệu, dữ liệu định lượng)', en: 'numerical (quantitative) data', note: q('dãy gồm các số đo, đếm được, như cân nặng 32; 35; 40 kg', 'a list of measured or counted numbers, like weights 32; 35; 40 kg') },
      { vi: 'dữ liệu không là số (dữ liệu định tính)', en: 'non-numerical (qualitative) data', note: q('chữ hoặc mức đánh giá; có loại sắp được thứ tự (Tốt, Khá, Đạt), có loại không (tên tỉnh)', 'words or ratings; some can be ordered (Good, Fair, Pass), some cannot (province names)') },
      { vi: 'tính đại diện của dữ liệu', en: 'representativeness of data', note: q('dữ liệu phải đại diện cho toàn bộ đối tượng đang quan tâm, thường bằng cách chọn ngẫu nhiên', 'the data must stand for the whole group you care about, usually by picking at random') },
      { vi: 'biểu đồ hình quạt tròn', en: 'pie chart', note: q('cả hình tròn ứng với 100%; mỗi hình quạt là tỉ lệ của một phần so với toàn bộ', 'the whole circle is 100%; each sector is the share of one part in the whole') },
      { vi: 'biểu đồ đoạn thẳng', en: 'line graph', note: q('trục ngang là thời gian, trục đứng là đại lượng; mỗi điểm là giá trị tại một thời điểm, hai điểm liên tiếp nối bằng đoạn thẳng', 'time on the horizontal axis, the quantity on the vertical axis; each point is a value at one time, and neighbouring points are joined') },
      { vi: 'tiêu đề, chú giải', en: 'title, key', note: q('tiêu đề cho biết biểu đồ nói về gì; chú giải cho biết mỗi màu ứng với gì', 'the title says what the chart is about; the key says what each colour means') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Mẫu khảo sát có đại diện không, vì sao', en: 'Is a survey sample representative, and why' },
        url: 'https://www.youtube.com/watch?v=ZnvPp6gnJ0U' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thu thập dữ liệu, tách số liệu và dữ liệu không là số', en: 'Collecting data: numbers and non-numbers' },
        url: 'https://www.youtube.com/watch?v=2yNp7TAOcxY' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: thu thập, phân loại, biểu diễn dữ liệu', en: 'Cartoon: collecting, sorting and showing data' },
        url: 'https://www.youtube.com/watch?v=sWjpT07mmqg' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Biểu đồ quạt và biểu đồ đoạn thẳng (tiếng Anh)', 'Pie charts and line graphs explained (English)'),
        url: search('pie chart line graph grade 7') }
    ],

    steps: {
      hook: {
        scenario: q('Cô hỏi 40 bạn lớp 7A thích môn thể thao nào. Kết quả vẽ thành biểu đồ hình quạt tròn, quạt xanh dương ghi 40%. Bạn Sơn bảo: "Vậy là 40 bạn thích bóng đá à?"',
          'The teacher asked 40 students of class 7A about their favourite sport. The result is a pie chart, and the blue sector says 40%. Son says: "So 40 students like football?"'),
        figure: { svg: picHook(), alt: q('Biểu đồ quạt tròn chia 4 phần, phần lớn nhất ghi 40%; bên cạnh ghi: lớp có 40 bạn, 40% là mấy bạn?', 'A pie chart in 4 parts, the biggest labelled 40%; beside it: the class has 40, 40% is how many?') },
        text: q('40% nghĩa là gì với lớp 40 bạn?', 'What does 40% mean for a class of 40?'),
        prompt: q('Có bao nhiêu bạn chọn bóng đá?', 'How many students picked football?'),
        options: [
          { text: q('40 bạn, vì hình quạt ghi 40%', '40, because the sector says 40%') },
          { text: q('16 bạn, vì 40% của 40 = 16', '16, because 40% of 40 is 16') },
          { text: q('4 bạn, vì lấy 40 : 10 = 4', '4, because 40 ÷ 10 = 4') }
        ],
        answer: 1,
        reveal: q('Sơn nhầm. 40% là 40 phần trăm của cả lớp, tức 40 · 40 : 100 = 16 bạn.\nBốn quạt 40% + 30% + 20% + 10% = 100%, ứng với 16 + 12 + 8 + 4 = 40 phiếu. Đọc biểu đồ quạt là đổi tỉ lệ thành số bạn.',
          'Son is wrong. 40% is 40 out of every 100, so 40 · 40 : 100 = 16 students.\nThe four sectors 40% + 30% + 20% + 10% = 100%, matching 16 + 12 + 8 + 4 = 40 votes. Reading a pie chart means turning shares back into counts.')
      },

      explore: {
        intro: q('Bàn thí nghiệm có ba ngăn. Kiểm đếm: phân loại từng phiếu. Quạt tròn: chọn đúng góc ở tâm thì máy mới vẽ hình quạt. Đoạn thẳng: đọc chênh lệch và tìm tháng tăng nhiều nhất.',
          'The bench has three drawers. Tally: sort each vote. Pie chart: pick the right centre angle and the sector is drawn. Line graph: read gaps and find the month that rose most.'),
        widget: 'm7-data/chart-lab',
        tasks: [
          { id: 'sort-all', auto: true, text: q('Phân loại hết 40 phiếu để bảng kiểm đếm đầy đủ.', 'Sort all 40 votes so the tally table is full.') },
          { id: 'pie-angle', auto: true, text: q('Ngăn Quạt tròn: chọn đúng góc ở tâm cho cả bốn môn.', 'Pie drawer: pick the right centre angle for all four sports.') },
          { id: 'line-read', auto: true, text: q('Ngăn Đoạn thẳng: bấm tháng 3 và tháng 6. Hai tháng hơn kém nhau bao nhiêu mm?', 'Line drawer: tap month 3 and month 6. How many mm apart are they?') },
          { id: 'biggest-rise', auto: true, text: q('Tìm tháng có lượng mưa tăng nhiều nhất so với tháng ngay trước.', 'Find the month whose rain rose most on the month before.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain', title: q('Hai loại dữ liệu', 'Two kinds of data'),
            items: [
              { svg: picTree(), alt: q('Sơ đồ: Dữ liệu chia thành Là số (định lượng) và Không là số (định tính); Không là số lại chia thành không xếp thứ tự (Huế, Đà Lạt) và xếp được thứ tự (Tốt, Khá, Đạt).', 'Diagram: data splits into numbers (quantitative) and not numbers (qualitative); non-numerical data splits into no order (Hue, Da Lat) and can be ordered (Good, Fair, Pass).'),
                text: q('Dữ liệu là số gọi là định lượng; không là số gọi là định tính.', 'Numerical data is quantitative; non-numerical data is qualitative.') },
              { svg: picKinds(), alt: q('Bốn dãy dữ liệu với mũi tên chỉ loại: 32; 35; 34 kg là số; Huế, Đà Lạt không là số; Tốt, Khá, Đạt có thứ tự; buýt 01; 02; 12 là tên tuyến.', 'Four data lists with arrows to their kind: 32; 35; 34 kg are numbers; Hue, Da Lat are not; Good, Fair, Pass can be ordered; bus 01; 02; 12 are route names.'),
                text: q('Số tuyến buýt trông như số nhưng là tên, cộng lại chẳng có nghĩa.', 'Bus route numbers look like numbers but are names; adding them means nothing.') }
            ]
          },
          {
            type: 'check', question: {
              id: 'bus-line', type: 'mcq', kind: 'explain',
              prompt: q('An đã đi các tuyến buýt 01; 02; 12; 15. Dãy này là loại dữ liệu nào?', 'An has ridden bus routes 01; 02; 12; 15. What kind of data is this list?'),
              options: [
                { text: q('Không là số, vì là tên tuyến xe', 'Not numerical: they are route names'), correct: true, feedback: q('Đúng. 01 + 02 không có nghĩa gì; số tuyến chỉ để gọi tên.', 'Right. 01 + 02 means nothing; the number is just a name.') },
                { text: q('Là số, vì được viết bằng chữ số', 'Numerical, since written with digits'), feedback: q('Viết bằng chữ số chưa đủ. Phải là số đo hay số đếm, cộng trừ có nghĩa.', 'Digits are not enough. It must be a measurement or count that can be added.') },
                { text: q('Là số, vì xếp được 01 < 02 < 12', 'Numerical, because 01 < 02 < 12'), feedback: q('Xếp thứ tự được chưa làm nó thành số liệu; Tốt, Khá, Đạt cũng xếp được.', 'Being orderable does not make it numerical; Good, Fair, Pass can be ordered too.') }
              ],
              explain: q('Dữ liệu là số khi đó là số đo hay số đếm. Số tuyến buýt chỉ là tên gọi.', 'Data is numerical when it is a measurement or a count. A bus route number is only a name.'),
              figure: { svg: picKinds(true), alt: q('Bốn dãy dữ liệu. Ba dãy đầu đã ghi loại, dãy số tuyến buýt có dấu hỏi.', 'Four data lists. The first three show their kinds; the bus routes have a question mark.') }
            }
          },
          {
            type: 'chain', title: q('Tính đại diện của dữ liệu', 'Representative data'),
            items: [
              { svg: picSample(), alt: q('Trái: 6 chấm đỏ là 6 bạn nam tổ 1, ghi chưa đại diện. Phải: 12 chấm nhiều màu chọn ngẫu nhiên từ mọi lớp.', 'Left: 6 red dots for 6 boys from team 1, marked not representative. Right: 12 mixed dots picked at random from every class.'),
                text: q('Muốn nói về cả trường thì phải chọn ngẫu nhiên từ cả trường.', 'To speak for the whole school, pick at random from the whole school.') },
              { svg: picClub(), alt: q('Một nhóm câu lạc bộ cờ vua, mũi tên chỉ sang cả trường với dấu hỏi; dòng chữ: CLB cờ vua dĩ nhiên chọn cờ vua.', 'A chess-club group, an arrow to the whole school with a question mark; the line says a chess club will of course pick chess.'),
                text: q('Chỉ hỏi câu lạc bộ cờ vua thì kết quả nghiêng về cờ vua.', 'Asking only the chess club tilts the result towards chess.') }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('"Hỏi càng đông càng đúng." Chưa chắc. Hỏi 50 bạn nam rồi kết luận cho cả trường vẫn sai, vì bạn nữ không được hỏi. Cách chọn quan trọng hơn số lượng.',
              '"The more you ask, the better." Not always. Asking 50 boys and concluding about the whole school is still wrong, because no girls were asked. How you pick matters more than how many.')
          },
          {
            type: 'chain', title: q('Từ 40 phiếu đến hình quạt tròn', 'From 40 votes to a pie chart'),
            items: [
              { svg: picBars(), alt: q('Biểu đồ cột của bảng kiểm đếm: Bóng đá 16, Bơi 12, Cờ vua 8, Chạy 4.', 'Bar chart of the tally: football 16, swimming 12, chess 8, running 4.'),
                text: q('Kiểm đếm xong: 16 + 12 + 8 + 4 = 40 phiếu.', 'Tallied: 16 + 12 + 8 + 4 = 40 votes.') },
              { svg: picPie(), alt: q('Biểu đồ quạt tròn bốn môn: Bóng đá 40%, Bơi 30%, Cờ vua 20%, Chạy 10%.', 'Pie chart of four sports: football 40%, swimming 30%, chess 20%, running 10%.'),
                text: q('16 : 40 = 40%. Bốn tỉ lệ cộng lại đúng 100%.', '16 : 40 = 40%. The four shares add up to exactly 100%.') },
              { svg: picAngle(), alt: q('Hình tròn bốn quạt minh hoạ và bốn dòng: 55% × 3,6° = 198°, 20% × 3,6° = 72°, 15% × 3,6° = 54°, 10% × 3,6° = 36°.', 'A four-sector example circle and four lines: 55% × 3.6° = 198°, 20% × 3.6° = 72°, 15% × 3.6° = 54°, 10% × 3.6° = 36°.'),
                text: q('Ví dụ khác (55%, 20%, 15%, 10%): góc ở tâm = tỉ lệ × 3,6°, vì 360° ứng với 100%.', 'Another example (55%, 20%, 15%, 10%): centre angle = share × 3.6°, since 360° is 100%.') }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Quạt ghi 40% KHÔNG có nghĩa là 40 bạn. Tỉ lệ là phần của toàn bộ: 40% của 40 bạn là 16 bạn. Lớp khác sĩ số thì cùng 40% lại ra số bạn khác.',
              'A 40% sector does not mean 40 students. A share is a part of the whole: 40% of 40 students is 16. In a class of another size the same 40% gives another count.')
          },
          {
            type: 'check', question: {
              id: 'what-sector-means', type: 'mcq', kind: 'explain',
              prompt: q('Mỗi hình quạt trên biểu đồ hình quạt tròn biểu diễn gì?', 'What does each sector of a pie chart show?'),
              options: [
                { text: q('Tỉ lệ của một phần trong cả tổng', 'The share of one part in the whole'), correct: true, feedback: q('Đúng: quạt 40% là 40/100 cả lớp, tức 16 bạn.', 'Right: a 40% sector is 40/100 of the class, that is 16 students.') },
                { text: q('Số lượng bạn của riêng nhóm đó', 'The number of students in that group'), feedback: q('Trong quạt ghi tỉ lệ, không ghi số bạn. Nhân tỉ lệ với tổng 40 mới ra số bạn.', 'The sector holds a share, not a count. Multiply the share by the total 40.') },
                { text: q('Mức tăng giảm dữ liệu theo thời gian', 'How a quantity changes over time'), feedback: q('Thay đổi theo thời gian là việc của biểu đồ đoạn thẳng.', 'Change over time is what a line graph shows.') }
              ],
              explain: q('Cả hình tròn ứng với 100%; mỗi hình quạt là tỉ lệ của một phần so với toàn bộ dữ liệu.', 'The whole circle is 100%; each sector is the share of one part in the whole data set.'),
              figure: { svg: picPie(), alt: q('Biểu đồ quạt tròn bốn môn thể thao kèm chú giải tỉ lệ phần trăm.', 'Pie chart of four sports with a percentage key.') }
            }
          },
          {
            type: 'chain', title: q('Đọc biểu đồ đoạn thẳng', 'Reading a line graph'),
            items: [
              { svg: picLine(), alt: q('Biểu đồ đoạn thẳng lượng mưa: trục ngang là tháng 3 đến 8, trục đứng là mm từ 0 đến 120; các điểm 20, 40, 60, 120, 80, 40 nối bằng đoạn thẳng.', 'Line graph of rain: months 3 to 8 across, mm from 0 to 120 up; the points 20, 40, 60, 120, 80, 40 are joined by segments.'),
                text: q('Trục ngang là thời gian, trục đứng là lượng mưa. Mỗi điểm là một tháng.', 'Time runs across, rain goes up. Each point is one month.') },
              { svg: picReadLine({ a: 1, b: 4 }), alt: q('Cùng biểu đồ, tháng 4 (40 mm) và tháng 7 (80 mm) tô đỏ, nét đứt ghi 40 mm.', 'The same graph, month 4 (40 mm) and month 7 (80 mm) in red, dashed lines marked 40 mm.'),
                text: q('Hai tháng hơn kém nhau: lấy hai giá trị trừ nhau, 80 − 40 = 40 mm.', 'The gap between two months: subtract, 80 − 40 = 40 mm.') },
              { svg: picLine({ hot: 3, changes: true, noValues: true, title: q('Mỗi đoạn tăng, giảm bao nhiêu', 'Rise or fall of each segment') }), alt: q('Biểu đồ ghi mức thay đổi trên mỗi đoạn: +20, +20, +60, −40, −40; đoạn tháng 5 sang tháng 6 tô cam vì dốc lên nhiều nhất.', 'The graph labels each segment: +20, +20, +60, −40, −40; the month 5 to 6 segment is orange as the steepest rise.'),
                text: q('Đoạn dốc lên nhiều nhất là tăng nhanh nhất: tháng 5 sang tháng 6, thêm 60 mm.', 'The steepest rise is the fastest growth: month 5 to month 6, up 60 mm.') }
            ]
          },
          {
            type: 'figure', svg: picChooseChart(),
            alt: q('Hai thẻ song song: bên trái là biểu đồ quạt tròn chia 4 phần tổng 100%, bên phải là biểu đồ đoạn thẳng theo thời gian.', 'Two side-by-side cards: left shows a 4-sector pie chart totalling 100%, right shows a line graph over time.'),
            caption: q('So tỉ lệ từng phần trong 100% thì dùng quạt tròn; theo dõi tăng giảm theo thời gian thì dùng đoạn thẳng.', 'Use a pie chart for shares of a 100% whole; use a line graph to track rises and falls over time.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Đoạn nối tháng 5 (60 mm) và tháng 6 (120 mm) đi qua mức 90 mm, nhưng không ai đo được 90 mm ở "giữa hai tháng". Đoạn thẳng chỉ cho thấy tăng hay giảm.',
              'The segment from month 5 (60 mm) to month 6 (120 mm) passes 90 mm, but nobody measured 90 mm "between the months". A segment only shows a rise or a fall.')
          },
          {
            type: 'check', question: {
              id: 'steepest', type: 'mcq', kind: 'explain',
              prompt: q('Trên biểu đồ lượng mưa, tháng nào tăng nhiều nhất so với tháng ngay trước nó?', 'On the rain graph, which month rose most compared with the month just before it?'),
              options: [
                { text: q('Tháng 6: tăng 60 mm', 'Month 6: up 60 mm'), correct: true, feedback: q('Đúng: 120 − 60 = 60 mm, đoạn tháng 5 sang 6 dốc nhất.', 'Right: 120 − 60 = 60 mm, the month 5 to 6 segment is steepest.') },
                { text: q('Tháng 7: tăng 80 mm', 'Month 7: up 80 mm'), feedback: q('80 mm là giá trị của tháng 7, không phải mức tăng. Tháng 7 còn giảm 40 mm so với tháng 6.', '80 mm is month 7’s value, not a rise. Month 7 actually fell 40 mm from month 6.') },
                { text: q('Tháng 4: tăng 40 mm', 'Month 4: up 40 mm'), feedback: q('Tháng 4 chỉ tăng 40 − 20 = 20 mm; 40 là giá trị của tháng 4.', 'Month 4 rose only 40 − 20 = 20 mm; 40 is month 4’s value.') }
              ],
              explain: q('Mức tăng là hiệu hai tháng liền nhau. Độ dốc của đoạn thẳng cho biết tăng nhanh hay chậm.', 'A rise is the difference of two neighbouring months. The slope of a segment shows how fast it grows.'),
              figure: { svg: picLine({ marks: [2, 3] }), alt: q('Biểu đồ lượng mưa, tháng 5 và tháng 6 tô đỏ.', 'The rain graph with months 5 and 6 in red.') }
            }
          },
          {
            type: 'check', question: {
              id: 'm7-da-chk-pick-pair', type: 'mcq', kind: 'explain',
              prompt: q('Hai bảng số liệu (minh hoạ): (1) Tỉ lệ % chi tiêu 4 mục (tổng 100%); (2) Lượt mượn sách từ thứ Hai đến thứ Sáu. Chọn biểu đồ nào cho (1), (2)?', 'Two tables (illustrative): (1) Monthly spending shares across 4 items (total 100%); (2) Library books borrowed from Monday to Friday. Which charts best fit (1) and (2)?'),
              options: [
                { text: q('(1) Quạt tròn, (2) Đoạn thẳng', '(1) Pie chart, (2) Line graph'), correct: true, feedback: q('Đúng. Bảng (1) so các phần trong tổng 100% nên dùng quạt tròn; bảng (2) theo ngày trong tuần nên dùng đoạn thẳng.', 'Right. Table (1) compares parts of 100% (pie chart); table (2) tracks daily changes across the week (line graph).') },
                { text: q('(1) Đoạn thẳng, (2) Quạt tròn', '(1) Line graph, (2) Pie chart'), feedback: q('Con đổi ngược hai loại. Chi tiêu 4 mục không có trục thời gian, còn lượt mượn sách qua các ngày cần trục thời gian.', 'You swapped them. Spending shares have no time axis, while daily book loans need a time axis.') },
                { text: q('Cả hai đều dùng quạt tròn', 'Both tables use a pie chart'), feedback: q('Quạt tròn không cho thấy xu hướng tăng hay giảm từ thứ Hai đến thứ Sáu. Con chọn biểu đồ khác cho bảng (2) nhé.', 'A pie chart does not show trends from Monday to Friday. Pick a different chart type for table (2).') }
              ],
              explain: q('Cơ cấu các phần trong 100% dùng biểu đồ quạt tròn; biến thiên theo thời gian (giờ, ngày, tháng) dùng biểu đồ đoạn thẳng.', 'Shares of 100% use a pie chart; changes over time (hours, days, months) use a line graph.'),
              figure: { svg: picPickPair(), alt: q('Hai bảng tóm tắt: bảng (1) ghi tỉ lệ chi tiêu 4 mục tổng 100%, bảng (2) ghi số lượt mượn sách từ thứ Hai đến thứ Sáu.', 'Two summary tables: (1) spending shares totalling 100%, and (2) library book loans from Monday to Friday.') }
            }
          },
          {
            type: 'text',
            text: q('SGK lưu ý: độ dốc của biểu đồ phụ thuộc cách chọn đơn vị trục đứng. Khi số liệu lớn mà đơn vị trục đứng nhỏ, có thể cho trục đứng không bắt đầu từ 0.',
              'The textbook notes: how steep a graph looks depends on the vertical unit. When the data are large and the unit small, the vertical axis need not start at 0.')
          }
        ]
      },

      summary: {
        figure: {
          svg: picMap(),
          alt: q('Sơ đồ: Dữ liệu ở trên, bốn ô: Phân loại (là số / không là số), Tính đại diện (chọn ngẫu nhiên), Quạt tròn (tổng 100%, 1% = 3,6°), Đoạn thẳng (dốc là tăng nhanh).', 'Map: Data on top, four boxes: Sorting (numbers / not), Representative (random picks), Pie chart (total 100%, 1% = 3.6°), Line graph (steep means a fast rise).')
        },
        keyPoints: [
          { svg: picTree(), alt: q('Sơ đồ phân loại dữ liệu.', 'Diagram sorting data into kinds.'), text: q('Là số: định lượng. Không là số: định tính.', 'Numbers: quantitative. Not numbers: qualitative.') },
          { svg: picSample(), alt: q('Hai cách chọn người được hỏi.', 'Two ways of choosing whom to ask.'), text: q('Mẫu phải đại diện cho toàn bộ đối tượng', 'The sample must stand for the whole group') },
          { svg: picPie({ title: q('Tổng các tỉ lệ: 100%', 'Shares total 100%') }), alt: q('Biểu đồ quạt tròn bốn quạt 40%, 30%, 20%, 10%.', 'Pie chart with sectors 40%, 30%, 20%, 10%.'), text: q('Các hình quạt cộng lại đúng 100%', 'The sectors add up to 100%') },
          { svg: picAngle(), alt: q('Bốn góc ở tâm minh hoạ 198°, 72°, 54°, 36°.', 'Four illustrative centre angles 198°, 72°, 54°, 36°.'), text: q('Góc ở tâm = tỉ lệ × 3,6°', 'Centre angle = share × 3.6°') },
          { svg: picReadLine({ a: 1, b: 4 }), alt: q('Biểu đồ đoạn thẳng với nét đứt chỉ chênh lệch 40 mm.', 'Line graph with dashed lines showing a 40 mm gap.'), text: q('Hơn kém: lấy hai giá trị trừ nhau', 'The gap: subtract the two values') },
          { svg: picLine({ hot: 3, changes: true, noValues: true, title: q('Đoạn dốc nhất', 'The steepest segment') }), alt: q('Đoạn tháng 5 sang 6 tô cam, ghi +60.', 'The month 5 to 6 segment in orange, marked +60.'), text: q('Đoạn dốc nhất là tăng nhanh nhất', 'The steepest segment is the fastest rise') }
        ],
        links: [
          { lesson: 'm3-data-tables', note: q('Lớp 3 con đã lập bảng số liệu và đọc biểu đồ đơn giản; lớp 7 con phân loại dữ liệu, xét tính đại diện và vẽ biểu đồ quạt tròn, đoạn thẳng.', 'In Grade 3 you built data tables and read simple charts; in Grade 7 you sort data, check representativeness and draw pie charts and line graphs.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'count-not-percent', type: 'mcq', kind: 'find-error',
            prompt: q('Lớp 40 bạn: bóng đá 40%. Đức viết "có 40 bạn chọn bóng đá". Đức nhầm gì?', 'Class of 40: football got 40%. Duc writes "40 students chose football". What is his mistake?'),
            figure: { svg: picPie(), alt: q('Biểu đồ quạt tròn bốn môn: Bóng đá 40%, Bơi 30%, Cờ vua 20%, Chạy 10%.', 'Pie chart of four sports: football 40%, swimming 30%, chess 20%, running 10%.') },
            options: [
              { text: q('Đọc 40% thành 40 bạn; đúng là 16', 'He read 40% as 40 students; it is 16'), correct: true, feedback: q('40% của 40 = 16 bạn. Kiểm tra: 16 + 12 + 8 + 4 = 40.', '40% of 40 = 16. Check: 16 + 12 + 8 + 4 = 40.') },
              { text: q('Không nhầm, quạt to nhất là 40 bạn', 'No mistake: the biggest sector is 40'), feedback: q('Quạt to nhất chiếm 40% hình tròn, không phải 40 người.', 'The biggest sector covers 40% of the circle, not 40 people.') },
              { text: q('Nhầm, phải là 4 bạn vì 40 : 10', 'Wrong: it is 4, from 40 ÷ 10 = 4'), feedback: q('40 : 10 là 10% của 40 (nhóm Chạy). Bóng đá chiếm tới 40%, con tính 40% của 40 nhé.', '40 ÷ 10 is 10% of 40 (the Running group). Football is 40%, so work out 40% of 40.') },
              { text: q('Nhầm, phải là 60 bạn vì 100 − 40', 'Wrong: it is 60, from 100 − 40'), feedback: q('100% − 40% = 60% là phần ba môn kia, mà lớp chỉ có 40 bạn.', '100% − 40% = 60% is the other three sports, and the class only has 40 students.') }
            ],
            explain: q('Đọc quạt tròn gồm hai bước: đọc tỉ lệ, rồi nhân tỉ lệ với tổng số.', 'Reading a pie chart takes two steps: read the share, then multiply it by the total.')
          },
          {
            id: 'sector-angle', type: 'numeric', kind: 'compute',
            prompt: q('Nhóm Bơi chiếm 30%. Muốn tự vẽ hình quạt của nhóm này, góc ở tâm là bao nhiêu độ?', 'Swimming is 30%. To draw its sector yourself, what is the centre angle in degrees?'),
            answer: 108, tolerance: 0.01, unit: q('độ', 'degrees'),
            commonErrors: [
              { value: 30, feedback: q('30 là tỉ lệ phần trăm. Mỗi 1% ứng với 3,6°, nên phải nhân 3,6.', '30 is the percentage. Each 1% is 3.6°, so multiply by 3.6.') },
              { value: 43.2, feedback: q('Con nhân số bạn (12) với 3,6. Phải nhân tỉ lệ: 30 × 3,6.', 'You multiplied the count (12) by 3.6. Multiply the share: 30 × 3.6.') },
              { value: 120, feedback: q('Con lấy 360 : 3. Nhưng 30% không phải một phần ba; 30 × 3,6 = 108.', 'You took 360 : 3, but 30% is not one third; 30 × 3.6 = 108.') }
            ],
            wrongFeedback: q('Cả hình tròn 360° ứng với 100%, nên 1% ứng với 3,6°.', 'The full 360° circle is 100%, so 1% is 3.6°.'),
            explain: q('30 × 3,6° = 108°. Kiểm tra: 144° + 108° + 72° + 36° = 360°.', '30 × 3.6° = 108°. Check: 144° + 108° + 72° + 36° = 360°.')
          },
          {
            id: 'two-classes', type: 'mcq', kind: 'what-if',
            prompt: q('Lớp A (40 bạn) có 40% chọn bóng đá, lớp B (20 bạn) có 60%. Lớp nào có nhiều bạn chọn bóng đá hơn?', 'Class A (40 students): 40% picked football. Class B (20 students): 60%. Which class has more football fans?'),
            figure: { svg: picTwoPies(false), alt: q('Hai biểu đồ quạt: lớp A 40 bạn, quạt xanh 40%; lớp B 20 bạn, quạt xanh 60%.', 'Two pie charts: class A of 40, blue sector 40%; class B of 20, blue sector 60%.') },
            options: [
              { text: q('Lớp A: 16 bạn, lớp B: 12 bạn', 'Class A: 16 students, class B: 12'), correct: true, feedback: q('Đúng: 40% · 40 = 16 và 60% · 20 = 12.', 'Right: 40% · 40 = 16 and 60% · 20 = 12.') },
              { text: q('Lớp B, vì quạt 60% to hơn', 'Class B, because 60% is bigger'), feedback: q('Quạt to hơn chỉ là tỉ lệ lớn hơn. Lớp B ít bạn hơn nên 60% chỉ là 12 bạn.', 'A bigger sector is only a bigger share. Class B is smaller, so 60% is just 12.') },
              { text: q('Bằng nhau, vì đều là bóng đá', 'The same, since both are football'), feedback: q('Hai lớp có sĩ số khác nhau nên con cần tính số bạn cụ thể của từng lớp rồi mới so sánh.', 'The two classes have different sizes, so find the exact number of students in each class first.') }
            ],
            explain: q('Hai biểu đồ quạt có tổng khác nhau thì không so tỉ lệ được ngay; phải đổi ra số lượng.', 'When two pie charts have different totals, compare counts, not sector sizes.')
          },
          {
            id: 'predict', type: 'numeric', kind: 'real-world',
            prompt: q('Khảo sát ngẫu nhiên cho thấy 30% học sinh khối 7 thích bơi. Khối 7 có 300 bạn. Dự đoán khoảng bao nhiêu bạn thích bơi?', 'A random survey shows 30% of grade 7 like swimming. Grade 7 has 300 students. About how many like swimming?'),
            answer: 90, tolerance: 0.01, unit: q('bạn', 'students'),
            commonErrors: [
              { value: 30, feedback: q('30 là tỉ lệ phần trăm. Lấy 300 · 30 : 100.', '30 is the percentage. Work out 300 · 30 : 100.') },
              { value: 210, feedback: q('210 là phần 70% còn lại, tức những bạn không thích bơi.', '210 is the other 70%, the students who do not like swimming.') },
              { value: 10, feedback: q('Con lấy 300 : 30. Phải nhân: 300 · 30 : 100 = 90.', 'You did 300 ÷ 30. Multiply instead: 300 · 30 ÷ 100 = 90.') }
            ],
            wrongFeedback: q('Số bạn ≈ tổng số · tỉ lệ = 300 · 30 : 100.', 'Count ≈ total · share = 300 · 30 : 100.'),
            explain: q('300 · 30 : 100 = 90 bạn. Đây chỉ là con số ước lượng, không chắc chắn đúng 90.', '300 · 30 ÷ 100 = 90 students. It is only an estimate, not exactly 90 for sure.')
          },
          {
            id: 'rain-gap', type: 'numeric', kind: 'compute',
            prompt: q('Biểu đồ lượng mưa: tháng 6 nhiều hơn tháng 3 bao nhiêu mm?', 'The rain graph: how many more mm fell in month 6 than in month 3?'),
            figure: { svg: picLine({ marks: [0, 3] }), alt: q('Biểu đồ đoạn thẳng lượng mưa; tháng 3 (20 mm) và tháng 6 (120 mm) tô đỏ.', 'Line graph of rain; month 3 (20 mm) and month 6 (120 mm) in red.') },
            answer: 100, tolerance: 0.5, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 140, feedback: q('Con cộng 120 + 20. "Nhiều hơn bao nhiêu" là trừ: 120 − 20 = 100.', 'You added 120 + 20. "How many more" means subtract: 120 − 20 = 100.') },
              { value: 20, feedback: q('20 mm là lượng mưa tháng 3, không phải chênh lệch.', '20 mm is month 3’s rain, not the gap.') },
              { value: 6, feedback: q('6 là số LẦN (120 : 20); câu hỏi hỏi nhiều hơn bao nhiêu mm.', '6 is how many TIMES (120 : 20); the question asks how many mm more.') }
            ],
            wrongFeedback: q('Đọc hai giá trị trên biểu đồ rồi trừ: tháng 6 là 120 mm, tháng 3 là 20 mm.', 'Read both values off the graph and subtract: month 6 is 120 mm, month 3 is 20 mm.'),
            explain: q('120 − 20 = 100 mm.', '120 − 20 = 100 mm.')
          },
          {
            id: 'between-points', type: 'mcq', kind: 'find-error',
            prompt: q('Hà nói: "Đoạn nối tháng 5 và tháng 6 đi qua mức 90 mm, vậy giữa hai tháng đó đo được 90 mm." Hà sai ở đâu?', 'Ha says: "The segment from month 5 to month 6 passes 90 mm, so 90 mm was measured between them." What is wrong?'),
            figure: { svg: picBetween(), alt: q('Biểu đồ lượng mưa; điểm giữa đoạn tháng 5 sang 6 khoanh đỏ, có dấu hỏi.', 'The rain graph; the middle of the month 5 to 6 segment is circled in red with a question mark.') },
            options: [
              { text: q('Chỉ có số đo ở các tháng; đoạn nối chỉ tả xu thế', 'Only the months have data; the line shows trend'), correct: true, feedback: q('Đúng. Bảng chỉ có 6 số đo, mỗi tháng một số.', 'Right. The table has only 6 values, one per month.') },
              { text: q('Hà đúng, mọi điểm nằm trên đoạn thẳng đều là số đo', 'Ha is right: every point on a segment was measured'), feedback: q('Không ai đo ở "tháng năm rưỡi". Đoạn nối chỉ giúp nhìn tăng hay giảm.', 'Nobody measured at "month five and a half". A segment only helps you see rise or fall.') },
              { text: q('Hà nhầm số: điểm giữa đoạn phải bằng 60 mm', 'Ha misread it: the midpoint should be 60 mm'), feedback: q('60 mm là giá trị tháng 5. Ở giữa hai tháng không có số đo nào.', '60 mm is month 5’s value. There is no measurement between the months.') }
            ],
            explain: q('Mỗi điểm biểu diễn giá trị tại một thời điểm; hai điểm liên tiếp được nối bằng đoạn thẳng để thấy xu thế.', 'Each point is a value at one time; neighbouring points are joined to show the trend.')
          },
          {
            id: 'pie-or-line', type: 'mcq', kind: 'explain',
            prompt: q('Dữ liệu nào nên biểu diễn bằng biểu đồ hình quạt tròn?', 'Which data suits a pie chart?'),
            options: [
              { text: q('Tỉ lệ các loại sách trong thư viện', 'The shares of book types in a library'), correct: true, feedback: q('Đúng: các loại sách là các phần của cả thư viện, cộng lại 100%.', 'Right: the book types are parts of the whole library, adding to 100%.') },
              { text: q('Nhiệt độ lúc 8 giờ, 10 giờ, 12 giờ', 'The temperature at 8, 10 and 12 o’clock'), feedback: q('Đây là đại lượng thay đổi theo thời gian: dùng biểu đồ đoạn thẳng.', 'This changes over time: use a line graph.') },
              { text: q('Chiều cao của con qua từng năm', 'Your height measured year by year'), feedback: q('Chiều cao các năm không phải các phần của một tổng; dùng biểu đồ đoạn thẳng.', 'Heights in different years are not parts of one whole; use a line graph.') }
            ],
            explain: q('Biểu đồ quạt tròn so sánh các phần trong toàn bộ dữ liệu; biểu đồ đoạn thẳng cho thấy thay đổi theo thời gian.', 'A pie chart compares the parts of a whole; a line graph shows change over time.')
          },
          {
            id: 'connect-grade3', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 474\" role=\"img\" aria-label=\"Sơ đồ nối bảng số liệu lớp 3 với biểu đồ lớp 7\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Bảng số liệu</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Data tables</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Hàng, cột và con số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Rows, columns and numbers</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Ghi chép cùng tập dữ liệu</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Records the dataset</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Lớp 7: Biểu đồ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Gr 7: Charts &amp; graphs</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Hình quạt / đoạn thẳng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Pie / line chart</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Cùng dữ liệu, nhìn xu hướng</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"419\" font-size=\"22\">nhanh</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"442\" font-size=\"18\">Same data, quicker patterns</text></g></svg>", alt: {"vi":"Bảng số liệu lớp 3 và biểu đồ lớp 7 đều biểu diễn cùng một tập dữ liệu, chỉ khác cách trình bày trực quan.","en":"Grade 3 tables and Grade 7 charts represent the same underlying data in different visual forms."} },
            prompt: q('Bảng số liệu lớp 3 và biểu đồ lớp 7 giống nhau ở điểm nào?', 'What do the Grade 3 data table and the Grade 7 charts have in common?'),
            options: [
              { text: q('Đều từ cùng một bảng số liệu mà ra', 'Both come from the same data table'), correct: true, feedback: q('Đúng: bảng là nơi cất số, biểu đồ vẽ chính những số đó.', 'Right: the table stores the numbers; the chart draws those same numbers.') },
              { text: q('Đều bắt buộc có trục thời gian', 'Both must include a time axis'), feedback: q('Bảng số liệu và biểu đồ quạt tròn đều không có trục thời gian.', 'Neither a data table nor a pie chart has a time axis.') },
              { text: q('Đều chỉ dùng cho dữ liệu không là số', 'Both work only for non-numeric data'), feedback: q('Bảng và biểu đồ dùng được cho cả số đếm, số đo.', 'Tables and charts work for counts and measurements too.') }
            ],
            explain: q('Biểu đồ là bảng số liệu được vẽ thành hình. Đọc biểu đồ là đọc lại các số trong bảng.', 'A chart is a data table drawn as a picture. Reading it means reading the table back.')
          }
        ]
      },

      apply: {
        intro: q('Con thử làm một cuộc khảo sát nhỏ: hỏi người trong nhà và hàng xóm thích món ăn sáng nào, rồi biểu diễn kết quả.',
          'Run a small survey: ask your family and neighbours which breakfast they like, then show the result.'),
        figure: {
          svg: picBreakfast(),
          alt: q('Biểu đồ quạt tròn 20 người chọn món ăn sáng: Phở 45%, Bánh mì 25%, Xôi 20%, Cháo 10%.', 'Pie chart of 20 people picking a breakfast: pho 45%, bread 25%, sticky rice 20%, porridge 10%.')
        },
        mission: q('Hỏi ít nhất 10 người, lập bảng số người, đổi ra tỉ lệ phần trăm, rồi vẽ biểu đồ quạt tròn bằng thước đo góc (1% ứng với 3,6°). Nhờ bố mẹ kiểm tra các tỉ lệ cộng lại đúng 100%.',
          'Ask at least 10 people, make a table of counts, turn them into percentages, then draw a pie chart with a protractor (1% is 3.6°). Ask a parent to check that the shares add up to 100%.'),
        questions: [
          {
            id: 'classify-rows', type: 'classify', kind: 'explain',
            prompt: q('Phân loại bốn dãy dữ liệu dưới đây.', 'Sort these four data lists into kinds.'),
            buckets: [
              { id: 'num', label: q('Là số (định lượng)', 'Numerical (quantitative)') },
              { id: 'nonum', label: q('Không là số (định tính)', 'Not numerical (qualitative)') }
            ],
            items: [
              { text: q('Chiều cao 5 bạn (cm): 138; 142; 140; 145; 139', 'Heights of 5 students (cm): 138; 142; 140; 145; 139'), bucket: 'num', feedback: q('Đúng: đây là số đo nên là số liệu.', 'Right: these are measurements, so numerical data.') },
              { text: q('Mức hài lòng: Rất thích, Thích, Bình thường', 'Satisfaction: love it, like it, so-so'), bucket: 'nonum', feedback: q('Đúng: là chữ, nhưng sắp được thứ tự từ cao xuống thấp.', 'Right: words, yet they can be ordered from high to low.') },
              { text: q('Màu áo của 5 bạn: xanh, đỏ, vàng, tím, nâu', 'Shirt colours of 5 students: blue, red, yellow, purple, brown'), bucket: 'nonum', feedback: q('Đúng: tên màu không phải số, cũng không sắp thứ tự được.', 'Right: colour names are not numbers and have no natural order.') },
              { text: q('Mã số học sinh: 01, 07, 12, 15, 20', 'Student ID codes: 01, 07, 12, 15, 20'), bucket: 'nonum', feedback: q('Đúng: trông như số nhưng là mã, cộng trừ chẳng có nghĩa.', 'Right: they look like numbers, but they are codes; adding them means nothing.') }
            ],
            explain: q('Hỏi: đây có phải số đo hay số đếm không, cộng trừ có nghĩa không? Có thì là dữ liệu là số.', 'Ask: is it a measurement or a count, and does adding make sense? If so, it is numerical data.')
          },
          {
            id: 'breakfast-angle', type: 'numeric', kind: 'compute',
            prompt: q('Trong 20 người, 9 người chọn phở. Góc ở tâm của hình quạt Phở là bao nhiêu độ?', 'Of 20 people, 9 chose pho. What is the centre angle of the pho sector, in degrees?'),
            answer: 162, tolerance: 0.01, unit: q('độ', 'degrees'),
            commonErrors: [
              { value: 45, feedback: q('45 là tỉ lệ phần trăm (9 : 20 = 45%). Còn phải nhân 3,6.', '45 is the percentage (9 : 20 = 45%). Now multiply by 3.6.') },
              { value: 32.4, feedback: q('Con nhân số người (9) với 3,6. Phải nhân tỉ lệ: 45 × 3,6.', 'You multiplied the count (9) by 3.6. Multiply the share: 45 × 3.6.') },
              { value: 9, feedback: q('9 là số người. Đổi ra tỉ lệ 45% rồi nhân 3,6.', '9 is the count. Turn it into 45%, then multiply by 3.6.') }
            ],
            wrongFeedback: q('Bước 1: 9 : 20 = 45%. Bước 2: 45 × 3,6°.', 'Step 1: 9 ÷ 20 = 45%. Step 2: 45 × 3.6°.'),
            explain: q('9 : 20 = 45%, rồi 45 × 3,6° = 162°.', '9 ÷ 20 = 45%, then 45 × 3.6° = 162°.')
          },
          {
            id: 'representative', type: 'mcq', kind: 'real-world',
            prompt: q('Trường muốn biết học sinh thích môn thể thao nào. Cách hỏi nào cho dữ liệu có tính đại diện?', 'The school wants to know which sports its students like. Which survey gives representative data?'),
            figure: { svg: picSample(true), alt: q('Trái: 6 bạn nam tổ 1. Phải: 12 bạn chọn ngẫu nhiên từ mọi lớp.', 'Left: 6 boys from team 1. Right: 12 students picked at random from every class.') },
            options: [
              { text: q('Chọn ngẫu nhiên vài bạn ở mỗi lớp', 'Pick a few random students per class'), correct: true, feedback: q('Đúng: lớp nào cũng có người được hỏi, nên kết quả nói được cho cả trường.', 'Right: every class is asked, so the result speaks for the whole school.') },
              { text: q('Hỏi riêng 6 bạn nam của tổ 1 lớp 7A', 'Ask just the 6 boys in team 1 of 7A'), feedback: q('Chỉ có nam, chỉ một tổ: chưa đại diện cho cả trường.', 'Only boys from one team: not representative of the school.') },
              { text: q('Hỏi tất cả bạn trong CLB bóng đá', 'Ask all students in the football club'), feedback: q('Câu lạc bộ bóng đá dĩ nhiên chọn bóng đá; mẫu này nghiêng về một phía.', 'A football club will of course pick football; the sample is one-sided.') }
            ],
            explain: q('Dữ liệu có tính đại diện khi người được hỏi được chọn ngẫu nhiên trong toàn bộ đối tượng quan tâm.', 'Data is representative when the people asked are picked at random from the whole group of interest.')
          },
          {
            id: 'm7-da-apply-angle-to-pct', type: 'mcq', kind: 'real-world',
            prompt: q('Trên biểu đồ quạt tròn về môn thể thao yêu thích (minh hoạ), hình quạt Cầu lông có góc ở tâm bằng 126°. Hình quạt đó chiếm bao nhiêu phần trăm?', 'On a pie chart of favourite sports (illustrative), the Badminton sector has a centre angle of 126°. What percentage of the whole does it represent?'),
            figure: { svg: picAngleToPct(), alt: q('Biểu đồ quạt tròn tô nổi hình quạt góc ở tâm 126° ghi dấu hỏi phần trăm, bên cạnh ghi 360° ứng 100% và 126° ứng ?%.', 'A pie chart highlighting a 126° sector labelled ?%, beside notes showing 360° ↔ 100% and 126° ↔ ?%.') },
            options: [
              { text: q('35%', '35%'), correct: true, feedback: q('Đúng. Vì 1% ứng với 3,6° nên tỉ lệ phần trăm là 126° : 3,6° = 35% (tương đương 126/360 = 0,35).', 'Right. Since 1% equals 3.6°, the percentage is 126° ÷ 3.6° = 35% (or 126/360 = 0.35).') },
              { text: q('126%', '126%'), feedback: q('126° là số đo góc trên tổng 360°, không thể vượt quá 100%. Phải chia 126 cho 3,6 để đổi ra phần trăm.', '126° is an angle out of 360° and cannot exceed 100%. Divide 126 by 3.6 to get the percentage.') },
              { text: q('12,6%', '12.6%'), feedback: q('Con chia 126 cho 10 thay vì chia cho 3,6. Cả vòng tròn là 360° nên 1% ứng với 3,6°, con chia lại nhé.', 'You divided 126 by 10 instead of 3.6. A full circle is 360°, so 1% is 3.6°; divide again.') }
            ],
            explain: q('Tỉ lệ phần trăm = (góc ở tâm : 360°) × 100% = 126 : 3,6 = 35%.', 'Percentage = (centre angle ÷ 360°) × 100% = 126 ÷ 3.6 = 35%.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'kinds', front: q('Dữ liệu định lượng và định tính khác nhau thế nào?', 'How do quantitative and qualitative data differ?'), back: q('Định lượng là dữ liệu là số (số đo, số đếm). Định tính là dữ liệu không là số, có loại xếp được thứ tự (Tốt, Khá), có loại không (tên tỉnh).', 'Quantitative data are numbers (measurements, counts). Qualitative data are not numbers; some can be ordered (Good, Fair), some cannot (province names).'), figure: { svg: picTree(), alt: q('Sơ đồ phân loại dữ liệu.', 'Diagram sorting data into kinds.') } },
          { id: 'bus-codes', front: q('Số tuyến buýt 01; 02; 12 có phải số liệu không?', 'Are bus routes 01; 02; 12 numerical data?'), back: q('Không. Đó là tên tuyến: 01 + 02 chẳng có nghĩa gì.', 'No. They are route names: 01 + 02 means nothing.'), figure: { svg: picKinds(), alt: q('Bốn dãy dữ liệu và loại của chúng.', 'Four data lists and their kinds.') } },
          { id: 'representative', front: q('Khi nào dữ liệu có tính đại diện?', 'When is data representative?'), back: q('Khi người được hỏi được chọn ngẫu nhiên trong toàn bộ đối tượng đang quan tâm, không chỉ một nhóm nhỏ.', 'When the people asked are picked at random from the whole group of interest, not one small group.'), figure: { svg: picSample(), alt: q('Hai cách chọn người được hỏi.', 'Two ways of choosing whom to ask.') } },
          { id: 'what-is-pie', front: q('Mỗi hình quạt trong biểu đồ hình quạt tròn biểu diễn gì?', 'What does each sector of a pie chart show?'), back: q('Tỉ lệ của một phần so với toàn bộ. Cả hình tròn là 100%.', 'The share of one part in the whole. The whole circle is 100%.'), figure: { svg: picPie(), alt: q('Biểu đồ quạt tròn bốn môn thể thao.', 'Pie chart of four sports.') } },
          { id: 'percent-not-count', front: q('Quạt 40% của lớp 40 bạn là bao nhiêu bạn?', 'A 40% sector of a 40-student class: how many students?'), back: q('16 bạn, vì 40% của 40 = 16. Tỉ lệ không phải số người.', '16 students, since 40% of 40 = 16. A share is not a count.') },
          { id: 'angle', front: q('Góc ở tâm của quạt 25% là bao nhiêu?', 'What is the centre angle of a 25% sector?'), back: q('25 × 3,6° = 90°, vì 360° ứng với 100%.', '25 × 3.6° = 90°, because 360° is 100%.'), figure: { svg: picAngle(), alt: q('Bốn góc ở tâm tính bằng tỉ lệ × 3,6°.', 'Four centre angles worked out as share × 3.6°.') } },
          { id: 'two-pies', front: q('Quạt 60% có luôn nhiều người hơn quạt 40% không?', 'Is a 60% sector always more people than a 40% one?'), back: q('Không, nếu hai biểu đồ có tổng khác nhau: 60% của 20 là 12, ít hơn 40% của 40 là 16.', 'No, if the two charts have different totals: 60% of 20 is 12, fewer than 40% of 40, which is 16.'), figure: { svg: picTwoPies(true), alt: q('Hai biểu đồ quạt: 40% của 40 là 16, 60% của 20 là 12.', 'Two pie charts: 40% of 40 is 16, 60% of 20 is 12.') } },
          { id: 'steepest', front: q('Trên biểu đồ đoạn thẳng, nhìn đâu để biết tăng nhanh nhất?', 'On a line graph, where do you see the fastest rise?'), back: q('Đoạn thẳng dốc lên nhiều nhất. Ở biểu đồ lượng mưa là tháng 5 sang tháng 6: +60 mm.', 'The segment that climbs most steeply. On the rain graph that is month 5 to 6: +60 mm.'), figure: { svg: picLine({ hot: 3, changes: true, noValues: true, title: q('Đoạn dốc nhất', 'The steepest segment') }), alt: q('Đoạn tháng 5 sang 6 tô cam.', 'The month 5 to 6 segment in orange.') } },
          { id: 'between', front: q('Điểm nằm giữa hai mốc trên biểu đồ đoạn thẳng có phải số đo không?', 'Is a point between two marks on a line graph a measurement?'), back: q('Không. Chỉ các điểm ở mốc thời gian mới là số liệu; đoạn nối chỉ cho thấy tăng hay giảm.', 'No. Only the points at the time marks are data; the segment only shows a rise or fall.'), figure: { svg: picBetween(), alt: q('Điểm giữa đoạn tháng 5 sang 6 khoanh đỏ.', 'The middle of the month 5 to 6 segment circled in red.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-data", {
 "figures": {
  "breakfast-angle": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><path d=\"M126,114 L126,38 A76,76 0 0 1 149.5,186.3 Z\" fill=\"#fb923c\" stroke=\"#ffffff\" stroke-width=\"2\"/><path d=\"M126,114 L149.5,186.3 A76,76 0 1 1 126,38 Z\" fill=\"#e2e8f0\" stroke=\"#ffffff\" stroke-width=\"2\"/><circle cx=\"126\" cy=\"114\" r=\"4\" fill=\"#1e293b\"/><path d=\"M140.2,157.7 A46,46 0 0 0 126,68\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"150\" y=\"119\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổng: 20 người</text><text class=\"en\" x=\"306\" y=\"67\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Total: 20 people</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Phở: 9/20</text><text class=\"en\" x=\"306\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Pho: 9/20</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"164\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">Góc = ?</text><text class=\"en\" x=\"306\" y=\"184\" text-anchor=\"middle\" font-size=\"15\" fill=\"#dc2626\">Angle = ?</text></g></svg>",
   "alt": {
    "vi": "Biểu đồ quạt tròn tổng 20 người, phần Phở chiếm 9/20 kèm cung góc chấm hỏi.",
    "en": "Pie chart of 20 people with Pho slice 9/20 and a question mark for the central angle."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-chart-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi bài toán thực tế vào loại biểu đồ phù hợp nhất (nối toán dữ liệu với đời sống và khoa học).",
     "en": "Sort each real-world dataset into the most suitable chart type."
    },
    "explain": {
     "vi": "Biểu đồ hình quạt tròn thể hiện tỉ lệ phần trăm của từng phần trong tổng 100%; biểu đồ đoạn thẳng thể hiện sự thay đổi theo thời gian.",
     "en": "Pie charts show percentage shares of a 100% whole; line charts show how values change over time."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Biểu đồ hình quạt tròn",
       "en": "Pie chart"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Biểu đồ đoạn thẳng",
       "en": "Line chart"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Tỉ lệ chi tiêu gia đình",
       "en": "Monthly family budget percentages"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"10\" width=\"172\" height=\"120\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"32\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Ăn: 45%</text><text class=\"en\" x=\"100\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Food: 45%</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"68\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Học: 25%</text><text class=\"en\" x=\"100\" y=\"83\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Study: 25%</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Khác: 30%</text><text class=\"en\" x=\"100\" y=\"119\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Other: 30%</text></g></svg>",
      "alt": {
       "vi": "Bảng phần trăm chi tiêu gia đình: Ăn uống 45%, Học tập 25%, Khác 30%.",
       "en": "Family budget percentages: Food 45%, Study 25%, Other 30%."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Tỉ lệ phần trăm các phần trong một tổng 100% dùng biểu đồ hình quạt tròn.",
       "en": "Percentages making up 100% of a whole belong on a pie chart."
      }
     },
     {
      "text": {
       "vi": "Nhiệt độ Hà Nội trong ngày",
       "en": "Hanoi temperature from 6 AM to 6 PM"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"24\" y1=\"108\" x2=\"178\" y2=\"108\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"184,108 178,110.7 178,105.3\" fill=\"#475569\"/><line x1=\"24\" y1=\"108\" x2=\"24\" y2=\"24\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"24,18 26.7,24 21.3,24\" fill=\"#475569\"/><polyline points=\"42,84 82,56 124,34 166,68\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"42\" cy=\"84\" r=\"4\" fill=\"#475569\"/><circle cx=\"82\" cy=\"56\" r=\"4\" fill=\"#475569\"/><circle cx=\"124\" cy=\"34\" r=\"4\" fill=\"#475569\"/><circle cx=\"166\" cy=\"68\" r=\"4\" fill=\"#475569\"/><text x=\"42\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">6h</text><text x=\"82\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">10h</text><text x=\"124\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">14h</text><text x=\"166\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">18h</text></svg>",
      "alt": {
       "vi": "Trục thời gian 6h đến 18h với các chấm nhiệt độ tăng rồi giảm.",
       "en": "Timeline from 6h to 18h with temperature dots rising then falling."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Theo dõi sự thay đổi liên tục theo thời gian cần dùng biểu đồ đoạn thẳng.",
       "en": "Tracking change over time calls for a line chart."
      }
     },
     {
      "text": {
       "vi": "Tỉ lệ loại sách thư viện",
       "en": "Share of book genres in school library"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"10\" width=\"172\" height=\"120\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"32\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Truyện: 50%</text><text class=\"en\" x=\"100\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Stories: 50%</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"68\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">KH: 30%</text><text class=\"en\" x=\"100\" y=\"83\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Sci: 30%</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Khác: 20%</text><text class=\"en\" x=\"100\" y=\"119\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Other: 20%</text></g></svg>",
      "alt": {
       "vi": "Ba nhóm sách thư viện: Truyện 50%, Khoa học 30%, Khác 20%.",
       "en": "Three library book shares: Stories 50%, Science 30%, Other 20%."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Biểu diễn tỉ lệ từng nhóm trong toàn bộ thư viện nên dùng biểu đồ quạt tròn.",
       "en": "Showing each genre's share of the whole library fits a pie chart."
      }
     },
     {
      "text": {
       "vi": "Chiều cao cây đậu 10 ngày",
       "en": "Bean plant height over 10 days"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"18\" y1=\"106\" x2=\"182\" y2=\"106\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"106\" x2=\"40\" y2=\"88\" stroke=\"#64748b\" stroke-width=\"4\"/><circle cx=\"40\" cy=\"84\" r=\"6\" fill=\"#22c55e\"/><line x1=\"80\" y1=\"106\" x2=\"80\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"4\"/><circle cx=\"80\" cy=\"64\" r=\"8\" fill=\"#22c55e\"/><line x1=\"120\" y1=\"106\" x2=\"120\" y2=\"48\" stroke=\"#64748b\" stroke-width=\"4\"/><circle cx=\"120\" cy=\"42\" r=\"10\" fill=\"#22c55e\"/><line x1=\"160\" y1=\"106\" x2=\"160\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"4\"/><circle cx=\"160\" cy=\"24\" r=\"11\" fill=\"#22c55e\"/><text x=\"40\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">1</text><text x=\"80\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">4</text><text x=\"120\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">7</text><text x=\"160\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">10</text></svg>",
      "alt": {
       "vi": "Bốn chậu cây đậu cao dần qua ngày 1, 4, 7 và 10.",
       "en": "Four potted bean plants growing taller on days 1, 4, 7, and 10."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Muốn thấy xu hướng tăng trưởng của cây theo ngày, hãy chọn biểu đồ đoạn thẳng.",
       "en": "To show plant growth trends across days, choose a line chart."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Muốn biết môn thể thao yêu thích của cả khối 7, An chỉ phỏng vấn 15 bạn trong đội bóng rổ rồi kết luận cả khối thích bóng rổ nhất. An sai ở đâu? Con nên làm lại thế nào?",
   "en": "To find grade 7's favourite sport, An surveys only 15 basketball team players and concludes basketball is #1. Where is An wrong, and how should An fix it?"
  },
  "points": [
   {
    "vi": "Mẫu khảo sát chỉ lấy từ đội bóng rổ nên bị lệch, không đại diện cho cả khối",
    "en": "Sampling only the basketball team is biased and not representative"
   },
   {
    "vi": "Kết luận cả khối thích bóng rổ nhất là không đáng tin cậy",
    "en": "Concluding the whole grade prefers basketball is unreliable"
   },
   {
    "vi": "Cần chọn ngẫu nhiên nhiều bạn ở khắp các lớp trong khối 7",
    "en": "Pick students randomly across all grade 7 classes instead"
   }
  ],
  "model": {
   "vi": "An sai vì chỉ hỏi đội bóng rổ nên mẫu không đại diện, đương nhiên hầu hết sẽ chọn bóng rổ. Muốn công bằng, cần chọn ngẫu nhiên nhiều bạn ở tất cả các lớp khối 7.",
   "en": "An is wrong because surveying only basketball players biases the sample. To get fair data, randomly survey students from every grade 7 class."
  },
  "explain": {
   "vi": "Dữ liệu chỉ đáng tin để kết luận cho cả tập thể khi mẫu khảo sát được chọn ngẫu nhiên và đại diện.",
   "en": "Survey data represents a whole group only when the sample is chosen randomly and fairly."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"16\" y=\"18\" width=\"166\" height=\"184\" rx=\"12\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"99\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Đội bóng rổ</text><text class=\"en\" x=\"99\" y=\"63\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Basketball team</text></g><circle cx=\"47\" cy=\"94\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"73\" cy=\"94\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"99\" cy=\"94\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"125\" cy=\"94\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"151\" cy=\"94\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"47\" cy=\"120\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"73\" cy=\"120\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"99\" cy=\"120\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"125\" cy=\"120\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"151\" cy=\"120\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"47\" cy=\"146\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"73\" cy=\"146\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"99\" cy=\"146\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"125\" cy=\"146\" r=\"8\" fill=\"#fb923c\"/><circle cx=\"151\" cy=\"146\" r=\"8\" fill=\"#fb923c\"/><text x=\"99\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">n = 15</text><rect x=\"206\" y=\"18\" width=\"178\" height=\"184\" rx=\"12\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Cả khối 7</text><text class=\"en\" x=\"295\" y=\"63\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Whole grade 7</text></g><circle cx=\"242\" cy=\"108\" r=\"11\" fill=\"#2563eb\"/><circle cx=\"276\" cy=\"108\" r=\"11\" fill=\"#059669\"/><circle cx=\"310\" cy=\"108\" r=\"11\" fill=\"#ea580c\"/><circle cx=\"344\" cy=\"108\" r=\"11\" fill=\"#7c3aed\"/><circle cx=\"258\" cy=\"142\" r=\"11\" fill=\"#059669\"/><circle cx=\"294\" cy=\"142\" r=\"11\" fill=\"#2563eb\"/><circle cx=\"330\" cy=\"142\" r=\"11\" fill=\"#dc2626\"/><circle cx=\"276\" cy=\"176\" r=\"11\" fill=\"#7c3aed\"/><circle cx=\"312\" cy=\"176\" r=\"11\" fill=\"#ea580c\"/></svg>",
   "alt": {
    "vi": "Khung trái là nhóm nhỏ 15 bạn đội bóng rổ, khung phải là cả khối 7 đa dạng.",
    "en": "Left frame shows 15 basketball players; right frame shows the diverse whole grade 7."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
