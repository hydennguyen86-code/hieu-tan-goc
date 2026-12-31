/* p7-noise-map - Bản đồ tiếng ồn quanh trường: đặt góc đọc sách ở đâu? (Liên môn KHTN 7 Độ to của âm x Toán 7 Biểu đồ đoạn thẳng).
 * Original text, problems and figures; aligned with KHTN 7 KNTT (Bài 13–14) & Toán 7 KNTT (Bài 19).
 * 70 dB is only a comparison mark chosen for this lesson (not a safety threshold). Hearing risk depends on both sound
 * level and exposure time (WHO fact sheet "Deafness and hearing loss").
 * All school, canteen and corridor dB measurements are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  function r1(v) { return Math.round(v * 10) / 10; }
  function svgCard(body, h, bg) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="400" height="' + h + '" rx="14" fill="' + (bg || '#f8fafc') + '"/>' + body + '</svg>';
  }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 21) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color, anchor) {
    var fs = size || 21;
    var enFs = Math.max(18, fs - 3);
    var gap = Math.max(24, Math.ceil(fs * 1.15));
    var anc = anchor || 'middle';
    var col = color || INK;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="800" fill="' + col + '">' + vi + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="700" fill="' + col + '">' + en + '</text>' +
      '</g>';
  }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  /* ===== Drawing helpers (own SVG, viewBox width 400; VI 21 px, EN 18 px) ===== */
  function frame(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.2"/>';
  }
  function dot(x, y, color) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="5" fill="' + color + '"/>'; }
  function poly(pts, color, w, name) {
    return '<polyline' + (name ? ' data-series="' + name + '"' : '') + ' points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"/>';
  }
  /* n whole cycles between x and x + w; amp = height of a crest above the mid line */
  function wave(x, y, w, amp, n, color, name) {
    var pts = [];
    for (var i = 0; i <= 72; i++) pts.push([x + w * i / 72, y - amp * Math.sin(2 * Math.PI * n * i / 72)]);
    return '<line x1="' + x + '" y1="' + y + '" x2="' + (x + w) + '" y2="' + y + '" stroke="#cbd5e1" stroke-width="1.5"/>' + poly(pts, color, 3, name);
  }
  function clock(cx, cy, r, hour) {
    var a = (hour % 12) * Math.PI / 6;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      seg(cx, cy, cx, cy - r * 0.72, INK, 3) + seg(cx, cy, cx + r * 0.5 * Math.sin(a), cy - r * 0.5 * Math.cos(a), INK, 4);
  }
  function book(x, y) {   // open book, 32 x 18, (x, y) = top left
    return '<path d="M' + x + ',' + (y + 3) + ' Q' + (x + 8) + ',' + (y - 3) + ' ' + (x + 16) + ',' + (y + 3) + ' Q' + (x + 24) + ',' + (y - 3) + ' ' + (x + 32) + ',' + (y + 3) +
      ' L' + (x + 32) + ',' + (y + 18) + ' Q' + (x + 24) + ',' + (y + 12) + ' ' + (x + 16) + ',' + (y + 18) + ' Q' + (x + 8) + ',' + (y + 12) + ' ' + x + ',' + (y + 18) + ' Z" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      seg(x + 16, y + 3, x + 16, y + 18, BLUE, 2);
  }
  function ear(cx, cy) {
    var p = function (dx, dy) { return (cx + dx) + ',' + (cy + dy); };
    return '<path d="M' + p(-13, -6) + ' C' + p(-14, -30) + ' ' + p(18, -30) + ' ' + p(17, -8) + ' C' + p(16, 6) + ' ' + p(5, 6) + ' ' + p(3, 17) + ' C' + p(0, 30) + ' ' + p(-14, 26) + ' ' + p(-12, 14) + '" fill="#fed7aa" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M' + p(-4, -6) + ' C' + p(-4, -18) + ' ' + p(9, -18) + ' ' + p(8, -7) + ' C' + p(7, 0) + ' ' + p(-2, 0) + ' ' + p(-2, 8) + '" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';
  }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = function (s) { return r1(x2 - 11 * Math.cos(a + s)) + ',' + r1(y2 - 11 * Math.sin(a + s)); };
    return seg(x1, y1, x2, y2, color, 3) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + h(0.45) + ' ' + h(-0.45) + '" fill="' + color + '"/>';
  }

  /* Line graph on a true scale: 3 px per dB (30 dB on the hour axis), equal px for equal time.
   * s.below[i] = 1 puts the number under its point, so that no line runs through it. */
  var Y_BOT = 258, PX_DB = 3;
  function yOf(db) { return Y_BOT - (db - 30) * PX_DB; }
  function chart(o) {
    var x = function (h) { return o.x0 + (h - o.hours[0]) * o.pxHour; };
    var out = frame(8, 8, 384, o.h - 16, o.color) + B(200, 34, o.vi, o.en, 21, o.color) +
      seg(56, 78, 56, Y_BOT, '#475569', 2) + seg(56, Y_BOT, 372, Y_BOT, '#475569', 2) + F(48, 92, 'dB', '#475569', 21, 'end');
    [40, 60, 80].forEach(function (g) { out += F(48, yOf(g) + 7, String(g), '#475569', 21, 'end') + seg(52, yOf(g), 56, yOf(g), '#475569', 2); });
    if (o.mark) {
      out += F(48, yOf(70) + 7, '70', RED, 21, 'end') +
        '<line data-mark="70" x1="56" y1="' + yOf(70) + '" x2="372" y2="' + yOf(70) + '" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6,4"/>';
    }
    o.series.forEach(function (s) {
      out += poly(s.db.map(function (v, i) { return [x(o.hours[i]), yOf(v)]; }), s.color, 3.5, s.name);
      s.db.forEach(function (v, i) { out += dot(x(o.hours[i]), yOf(v), s.color) + F(x(o.hours[i]), yOf(v) + (s.below[i] ? 22 : -10), String(v), s.color, 21); });
    });
    o.hours.forEach(function (h) { out += F(x(h), 284, h + 'h', INK, 21); });
    o.series.forEach(function (s, i) {
      if (s.vi) out += seg(22 + 186 * i, 311, 44 + 186 * i, 311, s.color, 4) + B(52 + 186 * i, 318, s.vi, s.en, 21, s.color, 'start');
    });
    return svgCard(out, o.h);
  }

  /* Hook: one reading by the school gate at 9h (same value as the widget: gate, 9h = 66 dB) */
  var gateBars = '';
  for (var gx = 64; gx <= 156; gx += 23) gateBars += seg(gx, 112, gx, 200, '#64748b', 4);
  var figHook = svgCard(
    '<rect x="0" y="200" width="400" height="62" fill="#e2e8f0"/>' +
    B(110, 34, 'Cổng trường', 'School gate', 21, ORANGE) +
    gateBars + seg(52, 130, 168, 130, '#64748b', 4) +
    '<rect x="30" y="92" width="22" height="108" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2"/>' +
    '<rect x="168" y="92" width="22" height="108" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2"/>' +
    '<rect x="22" y="76" width="176" height="16" rx="4" fill="' + ORANGE + '"/>' +
    clock(282, 58, 32, 9) + F(346, 66, '9h', INK, 24) +
    '<rect x="222" y="160" width="160" height="9" rx="3" fill="#b45309"/>' + seg(236, 169, 236, 206, '#b45309', 6) + seg(368, 169, 368, 206, '#b45309', 6) +
    book(234, 141) +
    '<rect x="284" y="114" width="90" height="45" rx="8" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/><circle cx="329" cy="108" r="6" fill="' + BLUE + '"/>' +
    F(329, 144, '66 dB', BLUE, 21) +
    B(120, 226, 'Một lần đo (giả sử)', 'One reading (assumed)', 21, INK), 262, '#f0f9ff');

  /* Why 1: Yard and Library on the same axes */
  var picLines = chart({ h: 360, color: BLUE, vi: 'Sân trường và Thư viện (giả sử)', en: 'Yard and Library (assumed)', hours: [7, 9, 10, 11], x0: 78, pxHour: 69, mark: true, series: [
    { name: 'yard', color: ORANGE, db: [62, 54, 84, 68], below: [1, 1, 0, 1], vi: 'Sân trường', en: 'School yard' },
    { name: 'library', color: GREEN, db: [42, 38, 46, 40], below: [1, 1, 1, 1], vi: 'Thư viện', en: 'Library' }] });

  /* Why 2: louder sound = larger amplitude (same number of cycles); the point between two readings is not measured */
  var picRules = svgCard(
    frame(8, 8, 188, 250, ORANGE, '#fff7ed') + B(102, 36, 'Biên độ', 'Amplitude', 21, ORANGE) +
    wave(20, 98, 84, 8, 3, BLUE, 'soft') + B(154, 94, 'Âm nhỏ', 'Soft', 21, BLUE) +
    wave(20, 196, 84, 40, 3, RED, 'loud') + B(154, 192, 'Âm to', 'Loud', 21, RED) +
    frame(204, 8, 188, 250, PURPLE, '#faf5ff') + B(298, 36, 'Giữa hai mốc', 'Between hours', 21, PURPLE) +
    seg(218, 216, 380, 216, '#475569', 2) + poly([[240, 170], [356, 106]], PURPLE, 3.5) + dot(240, 170, PURPLE) + dot(356, 106, PURPLE) +
    '<circle cx="298" cy="138" r="8" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="4 3"/>' + F(286, 118, '?', RED, 24) +
    B(314, 182, 'Chưa đo', 'Not measured', 21, INK) +
    F(240, 242, '8h', INK, 21) + F(356, 242, '9h', INK, 21), 266);

  /* Connect: Canteen */
  var picConnect = chart({ h: 304, color: PURPLE, vi: 'Nhà ăn theo giờ (giả sử)', en: 'Canteen by hour (assumed)', hours: [8, 10, 12, 14], x0: 80, pxHour: 45, mark: true, series: [
    { name: 'canteen', color: PURPLE, db: [48, 62, 79, 51], below: [1, 1, 0, 1] }] });

  /* Apply: Corridor B and Club room */
  var figApply = chart({ h: 360, color: BLUE, vi: '2 vị trí đọc sách (giả sử)', en: '2 reading spots (assumed)', hours: [8, 10, 12, 14], x0: 80, pxHour: 45, series: [
    { name: 'corridor', color: ORANGE, db: [55, 76, 68, 52], below: [0, 0, 0, 0], vi: 'Hành lang B', en: 'Corridor B' },
    { name: 'club', color: GREEN, db: [44, 49, 45, 41], below: [1, 1, 1, 1], vi: 'Phòng CLB', en: 'Club room' }] });

  /* Summary: four small pictures + the ear rule */
  var figMap = svgCard(
    frame(8, 8, 188, 150, ORANGE) + B(102, 36, 'Độ to: dB', 'Loudness: dB', 21, ORANGE) + wave(24, 112, 66, 7, 2, BLUE) + wave(112, 112, 66, 32, 2, RED) +
    frame(204, 8, 188, 150, BLUE) + B(298, 36, 'Giờ ồn nhất', 'Loudest hour', 21, BLUE) +
    poly([[222, 138], [264, 122], [306, 88], [350, 130]], BLUE, 3.5) + dot(222, 138, BLUE) + dot(264, 122, BLUE) + dot(350, 130, BLUE) + dot(306, 88, RED) +
    '<circle cx="306" cy="88" r="11" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' +
    frame(8, 166, 188, 150, PURPLE) + B(102, 194, 'So cùng giờ', 'Same hours', 21, PURPLE) + clock(56, 270, 30, 10) + clock(148, 270, 30, 10) + F(102, 278, '=', PURPLE, 26) +
    frame(204, 166, 188, 150, GREEN) + B(298, 194, 'Chỗ yên hơn', 'Quieter spot', 21, GREEN) +
    poly([[222, 262], [260, 238], [298, 248], [336, 240]], ORANGE, 3.5) + poly([[222, 298], [260, 290], [298, 296], [336, 292]], GREEN, 3.5) + book(348, 282) +
    frame(8, 324, 384, 80, RED, '#fef2f2') + ear(38, 364) + clock(88, 364, 22, 3) + B(252, 354, 'To và nghe lâu: hại tai', 'Loud and long: ear risk', 21, RED), 412);

  /* Key point pictures */
  var kpDb = svgCard(wave(44, 58, 90, 34, 3, RED) + F(162, 66, '+', INK, 26) + clock(222, 58, 32, 3) + arrow(266, 58, 296, 58, INK) + ear(340, 58) +
    B(89, 120, 'Âm to', 'Loud', 21, RED) + B(222, 120, 'Nghe lâu', 'Long time', 21, INK) + B(338, 120, 'Hại tai', 'Ear risk', 21, RED), 158);
  var kpLine = svgCard(seg(36, 20, 36, 138, '#475569', 2) + seg(36, 138, 238, 138, '#475569', 2) +
    poly([[56, 116], [108, 96], [160, 44], [212, 104]], BLUE, 3.5) + dot(56, 116, BLUE) + dot(108, 96, BLUE) + dot(212, 104, BLUE) + dot(160, 44, RED) +
    '<circle cx="160" cy="44" r="11" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' + arrow(230, 44, 180, 44, RED) +
    B(308, 50, 'Giờ ồn nhất', 'Loudest hour', 21, RED), 154);
  var kpTrap = svgCard(poly([[50, 110], [140, 94], [230, 34]], PURPLE, 3.5) + dot(50, 110, PURPLE) + dot(140, 94, PURPLE) + dot(230, 34, PURPLE) +
    '<circle cx="95" cy="102" r="8" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="4 3"/>' + F(95, 82, '?', RED, 24) +
    B(95, 138, 'Chưa đo', 'Not measured', 21, INK) + B(312, 62, 'Dốc: nhanh', 'Steep: faster', 21, PURPLE), 176);
  var kpQuiet = svgCard([56, 114, 172, 230].map(function (x) { return '<line x1="' + x + '" y1="20" x2="' + x + '" y2="134" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>'; }).join('') +
    poly([[56, 60], [114, 34], [172, 50], [230, 44]], ORANGE, 3.5) + poly([[56, 112], [114, 100], [172, 110], [230, 104]], GREEN, 3.5) +
    [[56, 60], [114, 34], [172, 50], [230, 44]].map(function (p) { return dot(p[0], p[1], ORANGE); }).join('') + [[56, 112], [114, 100], [172, 110], [230, 104]].map(function (p) { return dot(p[0], p[1], GREEN); }).join('') +
    book(244, 95) + B(334, 104, 'Chọn', 'Pick', 21, GREEN), 148);

  KL.registerLesson({
    id: 'p7-noise-map',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Đo độ to tiếng ồn quanh trường bằng đơn vị dB và vẽ biểu đồ đoạn thẳng để chọn góc đọc sách yên tĩnh ở các mốc giờ đã đo.',
      en: 'Measure school noise in dB and plot a line graph over time to pick a quiet reading corner at the measured hours.'
    },

    terms: [
      { vi: 'đề-xi-ben (dB)', en: 'decibel (dB)', note: { vi: 'đơn vị đo độ to của âm; tác hại với tai phụ thuộc cả mức âm và thời gian nghe', en: 'unit of sound loudness; harm to hearing depends on both sound level and listening time' } },
      { vi: 'biểu đồ đoạn thẳng', en: 'line graph', note: { vi: 'biểu đồ nối các điểm dữ liệu theo thứ tự thời gian để thấy xu hướng tăng giảm', en: 'graph connecting ordered time points to show rising and falling trends' } },
      { vi: 'mốc so sánh 70 dB', en: '70 dB comparison mark', note: { vi: 'mốc 70 dB để so sánh trong bài, không phải ranh giới an toàn; mức âm và thời gian nghe cùng quan trọng', en: 'a 70 dB mark used for comparison in this lesson, not a safety line; sound level and listening time both matter' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7 Bài 13: Độ cao và độ to của âm', en: 'Science 7: pitch and loudness' },
        url: 'https://www.youtube.com/watch?v=B-IBQJ8bqGg' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7 Bài 14: Chống ô nhiễm tiếng ồn', en: 'Science 7: reducing noise pollution' },
        url: 'https://www.youtube.com/watch?v=D_FPD2fYMv4' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 7 Bài 19: Biểu đồ đoạn thẳng', en: 'Maths 7: line graphs' },
        url: 'https://www.youtube.com/watch?v=1gPKr-MFxEc' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc biểu đồ đoạn thẳng lớp 7 (tiếng Anh)', en: 'Reading line graphs over time grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('reading line graphs change over time grade 7') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thang đo decibel và bảo vệ tai (tiếng Anh)', en: 'Decibel scale noise pollution hearing protection' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('decibel scale noise pollution hearing protection kids') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Lúc 9 giờ, nhóm đo độ ồn gần cổng trường được 66 dB (giả sử), khi không có xe qua lại. Nam đề xuất đặt bàn đọc sách ngay ở đó.',
          en: 'At 9h the group measures 66 dB near the school gate (assumed), with no traffic passing. Nam suggests putting the reading desk right there.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Cổng trường, đồng hồ chỉ 9 giờ, trên bàn có quyển sách và máy đo hiện 66 dB (giả sử).', en: 'A school gate, a clock at 9h, and a desk with a book and a meter showing 66 dB (assumed).' }
        },
        prompt: { vi: 'Muốn biết chỗ này có yên suốt buổi học không, nhóm nên đo tiếp thế nào?', en: 'To find out whether this spot stays quiet through the school day, what should the group measure next?' },
        options: [
          { text: { vi: 'Đo lại ở đó thêm vài lần lúc 9 giờ', en: 'Measure there again a few times at 9h' } },
          { text: { vi: 'Đo ở đó thêm vào những giờ khác', en: 'Measure there again at other hours' } },
          { text: { vi: 'Đo ở một chỗ khác cũng lúc 9 giờ', en: 'Measure at another spot also at 9h' } }
        ],
        answer: 1,
        reveal: {
          vi: '**Đo thêm vào giờ khác!** Trong bộ số liệu mẫu, lúc 11 giờ tan học, gần cổng lên tới **82 dB**, cao hơn mốc 70 dB dùng để so sánh trong bài. Hãy mở biểu đồ dưới đây để xem 4 nơi trong trường!',
          en: '**Measure at other hours too!** In the sample data, at 11h when school ends, the gate reaches **82 dB**, above the 70 dB comparison mark used in this lesson. Open the graph below to check 4 places!'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn lần lượt các địa điểm quanh trường để xem biểu đồ dB theo giờ (giả sử) rồi hoàn thành các nhiệm vụ.',
          en: 'Switch between school spots to inspect their assumed hourly dB line graphs, then finish the tasks.'
        },
        widget: 'p7-noise-map/noise-line',
        tasks: [
          { id: 'try-places', auto: true, text: { vi: 'Xem đường dB của ít nhất 3 địa điểm quanh trường.', en: 'Inspect dB line graphs for at least 3 school places.' } },
          { id: 'check-peak', auto: true, text: { vi: 'Xác định đúng giờ ồn nhất tại Sân trường.', en: 'Identify the loudest hour at the School yard.' } },
          { id: 'check-corner', auto: true, text: { vi: 'Chọn đúng nơi đặt góc đọc sách yên tĩnh nhất.', en: 'Pick the quietest place for the reading corner.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đặt nhiều đường dB lên cùng biểu đồ đoạn thẳng giúp thấy ngay mốc vượt mốc so sánh 70 dB và nơi yên nhất ở các mốc đã đo.',
            en: 'Plotting dB series on one line graph highlights readings above the 70 dB mark and the quietest spot at measured hours.'
          } },
          { type: 'chain', title: { vi: 'So hai đường dB và hai điều cần nhớ', en: 'Comparing dB lines and two things to remember' }, items: [
            { svg: picLines, alt: { vi: 'Biểu đồ đoạn thẳng lúc 7h, 9h, 10h, 11h: Sân trường 62, 54, 84, 68 dB; Thư viện 42, 38, 46, 40 dB; nét đứt là mốc so sánh 70 dB.', en: 'Line graph at 7h, 9h, 10h, 11h: School yard 62, 54, 84, 68 dB; Library 42, 38, 46, 40 dB; the dashed line is the 70 dB comparison mark.' },
              text: { vi: 'Mỗi đường nối 4 mốc đo theo đúng khoảng thời gian, đặt cạnh **mốc 70 dB** để so sánh.', en: 'Each line connects 4 time-spaced readings beside the **70 dB mark** for comparison.' } },
            { svg: picRules, alt: { vi: 'Bên trái: âm nhỏ có sóng thấp, âm to có sóng cao. Bên phải: điểm nằm giữa mốc 8h và 9h mang dấu hỏi vì chưa đo.', en: 'Left: a soft sound has a low wave, a loud sound a tall wave. Right: the point between 8h and 9h has a question mark because it was not measured.' },
              text: { vi: 'Âm càng to thì biên độ dao động càng lớn. Điểm nằm giữa hai mốc không phải là số đo thật.', en: 'The louder the sound, the larger the vibration amplitude. A point between two readings is not a real reading.' } }
          ] },
          { type: 'check', question: { id: 'p7nm-c1', type: 'mcq',
            prompt: { vi: 'Đọc biểu đồ Sân trường và Thư viện ở trên: khung giờ nào hai nơi cách nhau xa nhất và có mấy điểm vượt mốc 70 dB dùng để so sánh trong bài?', en: 'From the Yard and Library graph above, which hour shows the widest gap and how many points exceed the 70 dB comparison mark?' },
            options: [
              { text: { vi: 'Xa nhất lúc 10 giờ, có 1 điểm vượt mốc', en: 'Widest at 10h, with 1 point above it' }, correct: true, feedback: { vi: 'Đúng! Lúc 10h hai đường tách xa nhất (84 dB so với 46 dB) và chỉ điểm 84 dB vượt mốc.', en: 'Right! At 10h the gap is widest (84 vs 46 dB) and only the 84 dB point is above the mark.' } },
              { text: { vi: 'Xa nhất lúc 10 giờ, có 2 điểm vượt mốc', en: 'Widest at 10h, with 2 points above it' }, feedback: { vi: 'Giờ thì đúng. Nhìn lại điểm 11h của Sân trường: nó nằm trên hay dưới đường nét đứt?', en: 'The hour is right. Look at the yard’s 11h point again: is it above or below the dashed line?' } },
              { text: { vi: 'Xa nhất lúc 11 giờ, có 1 điểm vượt mốc', en: 'Widest at 11h, with 1 point above it' }, feedback: { vi: 'Số điểm thì đúng. Hãy so khoảng cách hai đường lúc 11h với các mốc khác.', en: 'The count is right. Compare the gap at 11h with the gaps at the other hours.' } },
              { text: { vi: 'Xa nhất lúc 7 giờ, có 2 điểm vượt mốc', en: 'Widest at 7h, with 2 points above it' }, feedback: { vi: 'Lúc 7h hai nơi chênh 62 − 42 = 20 dB. Có mốc nào chênh nhiều hơn không?', en: 'At 7h the gap is 62 − 42 = 20 dB. Is there an hour with a wider gap?' } }
            ],
            explain: { vi: 'Lúc 10h hai đường cách xa nhất (84 và 46 dB) và chỉ duy nhất điểm 84 dB nằm trên mốc 70 dB.', en: 'At 10h the gap is widest (84 vs 46 dB) and only 84 dB lies above the 70 dB mark.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mốc 70 dB trong bài chỉ để so sánh**, không phải ranh giới "an toàn". Theo WHO, tác hại với tai phụ thuộc **cả mức âm và thời gian nghe**: âm càng to càng chỉ nên nghe ngắn.',
            en: '**The 70 dB line in this lesson is only a comparison mark**, not a "safe" limit. WHO notes hearing risk depends on **both sound level and listening time**: louder sounds need shorter exposure.'
          } },
          { type: 'check', question: { id: 'p7nm-c2', type: 'mcq',
            prompt: { vi: 'Từ 8h đến 9h, tiếng ồn tăng từ 50 lên 60 dB. Từ 9h đến 11h, tăng từ 60 lên 70 dB (giả sử). Đoạn nào tăng nhanh hơn?', en: 'From 8h to 9h noise rises from 50 to 60 dB. From 9h to 11h it rises from 60 to 70 dB (assumed). Which part rises faster?' },
            options: [
              { text: { vi: '8h–9h, vì đoạn ấy dốc hơn', en: '8h–9h, as that segment is steeper' }, correct: true, feedback: { vi: 'Đúng! Cùng tăng 10 dB nhưng đoạn này chỉ mất 1 giờ.', en: 'Right! Both rise 10 dB, but this one takes only 1 hour.' } },
              { text: { vi: '9h–11h, vì đoạn ấy dài hơn', en: '9h–11h, as that segment is longer' }, feedback: { vi: 'Đoạn ấy dài hơn vì mất nhiều giờ hơn. Mỗi giờ tăng được bao nhiêu?', en: 'It is longer because it takes more hours. How much does it rise per hour?' } },
              { text: { vi: '9h–11h, vì đoạn ấy cao hơn', en: '9h–11h, as that segment is higher' }, feedback: { vi: 'Nằm cao cho biết ồn hơn, chưa cho biết tăng nhanh hơn.', en: 'Being higher means louder, not rising faster.' } },
              { text: { vi: 'Như nhau, vì cùng tăng 10 dB', en: 'The same, as both rise by 10 dB' }, feedback: { vi: 'Mức tăng bằng nhau, còn thời gian thì sao?', en: 'The rises match, but what about the time taken?' } }
            ],
            explain: { vi: '8h–9h tăng 10 dB trong 1 giờ; 9h–11h tăng 10 dB trong 2 giờ, tức 5 dB mỗi giờ. Đoạn dốc hơn tăng nhanh hơn.', en: '8h–9h rises 10 dB in 1 hour; 9h–11h rises 10 dB in 2 hours, or 5 dB per hour. The steeper segment rises faster.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn tranh nhỏ: sóng thấp và sóng cao (độ to, dB); đường gấp khúc khoanh đỏ giờ ồn nhất; hai đồng hồ chỉ cùng giờ; đường thấp hơn có quyển sách. Bên dưới là tai và đồng hồ: âm to và nghe lâu hại tai.', en: 'Four small pictures: a low and a tall wave (loudness, dB); a line graph with its loudest hour circled; two clocks at the same hour; the lower line with a book. Below, an ear and a clock: loud and long sound harms hearing.' },
          caption: { vi: 'Tóm tắt đo tiếng ồn bằng dB và đọc biểu đồ đoạn thẳng theo giờ.', en: 'Summary of measuring noise in dB and reading hourly line graphs.' }
        },
        keyPoints: [
          { svg: kpDb, alt: { vi: 'Sóng cao cộng đồng hồ, mũi tên chỉ sang tai: âm to và nghe lâu hại tai.', en: 'A tall wave plus a clock, with an arrow to an ear: loud and long sound harms hearing.' },
            text: { vi: 'Độ to đo bằng dB; mức âm và thời gian nghe đều quan trọng.', en: 'Loudness is measured in dB; sound level and listening time both matter.' } },
          { svg: kpLine, alt: { vi: 'Biểu đồ đoạn thẳng, điểm cao nhất khoanh đỏ là giờ ồn nhất.', en: 'A line graph; the highest point, circled in red, is the loudest hour.' },
            text: { vi: 'Biểu đồ đoạn thẳng theo dõi độ ồn theo giờ và tìm đỉnh.', en: 'Line graphs track hourly noise changes and spot peaks.' } },
          { svg: kpTrap, alt: { vi: 'Hai đoạn nối ba điểm: điểm giữa hai mốc đầu có dấu hỏi vì chưa đo; đoạn sau dốc hơn.', en: 'Two segments joining three points: the point between the first two has a question mark, not measured; the second segment is steeper.' },
            text: { vi: 'Điểm giữa không phải số đo; đoạn dốc hơn tăng nhanh hơn.', en: 'Midpoints are not real data; steeper lines rise faster.' } },
          { svg: kpQuiet, alt: { vi: 'Hai đường đo cùng 4 mốc giờ; đường thấp hơn ở mọi mốc có quyển sách.', en: 'Two lines measured at the same 4 hours; the line that is lower every time has a book.' },
            text: { vi: 'Đo nhiều mốc giờ, chọn nơi thấp nhất ở các mốc đã đo.', en: 'Measure several hours and pick the spot lowest at measured times.' } }
        ],
        links: [
          { lesson: 'p7-sound', note: { vi: 'Bài Âm thanh giải thích mối liên hệ giữa biên độ dao động, độ to (dB) và bảo vệ tai.', en: 'Sound explains how vibration amplitude determines loudness (dB) and ear safety.' } },
          { lesson: 'm7-data', note: { vi: 'Bài Dữ liệu và biểu đồ ôn lại cách đọc đoạn dốc nhất và tránh suy diễn điểm giữa.', en: 'Data and charts reviews reading steepest segments and avoiding midpoint assumptions.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7nm-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ đoạn thẳng Nhà ăn giả sử: 8h 48 dB, 10h 62 dB, 12h 79 dB, 14h 51 dB; đường nét đứt là mốc so sánh 70 dB.', en: 'Assumed canteen line graph: 8h 48 dB, 10h 62 dB, 12h 79 dB, 14h 51 dB; dashed 70 dB comparison line.' }
            },
            prompt: { vi: 'Đọc biểu đồ Nhà ăn ở trên (giả sử): mốc giờ nào cao hơn mốc so sánh 70 dB và lúc đó biên độ dao động âm thế nào?', en: 'From the Canteen graph above (assumed), which hour sits above the 70 dB mark and how does vibration amplitude compare?' },
            options: [
              { text: { vi: '12 giờ, biên độ lớn nhất', en: '12h, largest amplitude' }, correct: true, feedback: { vi: 'Đúng! Chỉ điểm này nằm trên đường 70 dB, và âm to nhất có biên độ lớn nhất.', en: 'Right! Only this point is above the 70 dB line, and the loudest sound has the largest amplitude.' } },
              { text: { vi: '12 giờ, biên độ nhỏ nhất', en: '12h, smallest amplitude' }, feedback: { vi: 'Giờ thì đúng. Âm to lên thì biên độ lớn lên hay nhỏ đi?', en: 'The hour is right. Does a louder sound have a larger or a smaller amplitude?' } },
              { text: { vi: '10 giờ, biên độ lớn nhất', en: '10h, largest amplitude' }, feedback: { vi: 'Dò từ điểm 10 giờ sang: nó nằm trên hay dưới đường nét đứt?', en: 'Check the 10h point: is it above or below the dashed line?' } },
              { text: { vi: '14 giờ, biên độ nhỏ nhất', en: '14h, smallest amplitude' }, feedback: { vi: 'Điểm 14 giờ nằm dưới đường nét đứt. Tìm điểm nằm trên đường ấy.', en: 'The 14h point is below the dashed line. Find the point above it.' } }
            ],
            explain: { vi: 'Tại 12h nhà ăn đạt 79 dB (> 70 dB), âm to nhất nên biên độ dao động lớn nhất.', en: 'At 12h the canteen hits 79 dB (> 70 dB), giving the largest vibration amplitude.' } },

          { id: 'p7nm-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đọc biểu đồ Nhà ăn ở câu 1. Trong đoạn tăng mạnh nhất giữa hai mốc liền nhau, tiếng ồn tăng bao nhiêu dB?', en: 'Read the Canteen graph in question 1. In the biggest rise between two neighbouring readings, by how many dB does the noise go up?' },
            answer: 17, tolerance: 0, unit: { vi: 'dB', en: 'dB' },
            commonErrors: [
              { value: 14, feedback: { vi: 'Đó là một đoạn tăng. Còn đoạn nào tăng mạnh hơn không?', en: 'That is one rising part. Is there another that rises more?' } },
              { value: 31, feedback: { vi: 'Con đang nối hai mốc không liền nhau.', en: 'You joined two hours that are not next to each other.' } },
              { value: 28, feedback: { vi: 'Đoạn ấy tiếng ồn đang tăng hay đang giảm?', en: 'Is the noise rising or falling in that part?' } }
            ],
            wrongFeedback: { vi: 'Tìm từng đoạn đi lên, rồi so xem đoạn nào tăng nhiều hơn.', en: 'Find each rising part, then compare which rises more.' },
            explain: { vi: 'Từ 8h đến 10h tăng 62 − 48 = 14 dB; từ 10h đến 12h tăng 79 − 62 = 17 dB. Đoạn sau tăng mạnh nhất: 17 dB.', en: 'From 8h to 10h it rises 62 − 48 = 14 dB; from 10h to 12h it rises 79 − 62 = 17 dB. The second rise is the biggest: 17 dB.' } },

          { id: 'p7nm-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bình đo Vườn trường lúc 7 giờ: 47 dB, Phòng đọc lúc 10 giờ: 53 dB (giả sử), rồi kết luận vườn yên hơn. Cần đo thêm lần nào để kiểm tra kết luận?', en: 'Binh measures the Garden at 7h: 47 dB, and the Reading room at 10h: 53 dB (assumed), then decides the garden is quieter. Which extra reading would check this?' },
            options: [
              { text: { vi: 'Vườn trường lúc 10 giờ', en: 'The Garden at 10h' }, correct: true, feedback: { vi: 'Đúng! Khi đó hai nơi có số đo cùng giờ để so với nhau.', en: 'Right! Then both places have a reading from the same hour.' } },
              { text: { vi: 'Vườn trường lúc 6 giờ', en: 'The Garden at 6h' }, feedback: { vi: 'Vườn thêm số đo, nhưng Phòng đọc có số đo nào lúc 6 giờ không?', en: 'The garden gets another reading, but does the reading room have one at 6h?' } },
              { text: { vi: 'Phòng đọc lúc 12 giờ', en: 'Reading room at 12h' }, feedback: { vi: 'Lúc 12 giờ Vườn trường chưa có số đo để so.', en: 'The garden has no 12h reading to compare with.' } },
              { text: { vi: 'Sân trường lúc 10 giờ', en: 'School yard at 10h' }, feedback: { vi: 'Sân trường không nằm trong hai nơi Bình đang so.', en: 'The yard is not one of the two places Binh compares.' } }
            ],
            explain: { vi: 'Hai số đo của Bình lệch giờ. Thêm Vườn trường lúc 10 giờ thì mới so được hai nơi trong cùng điều kiện.', en: 'Binh’s two readings come from different hours. A 10h garden reading lets the two places be compared fairly.' } },

          { id: 'p7nm-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đọc biểu đồ Nhà ăn ở câu 1. Muốn giờ ồn nhất cũng yên như giờ yên nhất đã đo thì phải giảm bao nhiêu dB?', en: 'Read the Canteen graph in question 1. To make the loudest hour as quiet as the quietest measured hour, how many dB must be cut?' },
            answer: 31, tolerance: 0, unit: { vi: 'dB', en: 'dB' },
            commonErrors: [
              { value: 28, feedback: { vi: 'Con đã so với một mốc khá yên. Đó đã là mốc yên nhất chưa?', en: 'You compared with a fairly quiet hour. Is it the quietest one?' } },
              { value: 17, feedback: { vi: 'Đó mới là một đoạn tăng. Tìm mốc yên nhất trong cả 4 mốc.', en: 'That is just one rising part. Find the quietest of all 4 hours.' } }
            ],
            wrongFeedback: { vi: 'Tìm điểm cao nhất và điểm thấp nhất trên biểu đồ Nhà ăn rồi so hai số đo.', en: 'Find the highest and the lowest point on the Canteen graph, then compare the two readings.' },
            explain: { vi: 'Cao nhất là 79 dB (12h), thấp nhất là 48 dB (8h) → 79 − 48 = 31 dB.', en: 'Highest is 79 dB (12h), lowest is 48 dB (8h) → 79 − 48 = 31 dB.' } },

          { id: 'p7nm-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một máy bơm đo được 80 dB. Bật thêm một máy y hệt bên cạnh, máy đo chỉ khoảng 83 dB (giả sử). Điều này cho thấy gì?', en: 'One pump reads 80 dB. With an identical pump running beside it, the meter shows only about 83 dB (assumed). What does this show?' },
            options: [
              { text: { vi: 'Số dB không cộng như số mét, số cân', en: 'dB values do not add like metres or kilos' }, correct: true, feedback: { vi: 'Đúng! Thêm một nguồn âm y hệt chỉ làm số dB tăng một chút.', en: 'Right! Adding an identical source raises the dB value only slightly.' } },
              { text: { vi: 'Máy thứ hai gần như không kêu tiếng nào', en: 'The second pump is almost silent' }, feedback: { vi: 'Đề nói hai máy y hệt nhau, nên máy thứ hai cũng kêu như máy đầu.', en: 'The pumps are identical, so the second is as loud as the first.' } },
              { text: { vi: 'Máy đo hỏng, đúng ra phải là 160 dB', en: 'The meter is broken: it should be 160' }, feedback: { vi: 'Con đang cộng 80 với 80. Thử xem có gì khiến ta phải cộng như vậy không?', en: 'You are adding 80 and 80. Is there any reason dB must add that way?' } },
              { text: { vi: 'Hai máy cùng chạy thì đều kêu nhỏ đi', en: 'Two pumps together both get quieter' }, feedback: { vi: 'Nếu cả hai kêu nhỏ đi thì vì sao số đo lại tăng?', en: 'If both got quieter, why did the reading go up?' } }
            ],
            explain: { vi: 'Thang dB không tăng tỉ lệ thuận. Vì vậy 80 dB không có nghĩa là to gấp đôi 40 dB.', en: 'The dB scale is not proportional. So 80 dB does not mean twice as loud as 40 dB.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Đọc biểu đồ đoạn thẳng giả sử so sánh 2 vị trí dự kiến đặt góc đọc sách trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed line graph comparing two candidate reading-corner spots above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Biểu đồ đoạn thẳng giả sử: Hành lang B (8h 55, 10h 76, 12h 68, 14h 52 dB) và Phòng CLB (8h 44, 10h 49, 12h 45, 14h 41 dB).', en: 'Assumed line graph: Corridor B (55, 76, 68, 52 dB) and Club room (44, 49, 45, 41 dB).' }
        },
        questions: [
          { id: 'p7nm-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Đọc biểu đồ trên. Ở mốc giờ hai nơi chênh nhau nhiều nhất, Phòng CLB yên hơn Hành lang B bao nhiêu dB?', en: 'Read the graph above. At the hour when the two places differ most, how many dB quieter is the Club room than Corridor B?' },
            answer: 27, tolerance: 0, unit: { vi: 'dB', en: 'dB' },
            commonErrors: [
              { value: 23, feedback: { vi: 'Hai nơi chênh khá nhiều ở mốc ấy, nhưng còn mốc chênh nhiều hơn.', en: 'The gap is wide at that hour, but another hour has a wider one.' } },
              { value: 11, feedback: { vi: 'Ở mốc ấy hai đường khá gần nhau. Tìm mốc hai đường cách xa nhất.', en: 'The lines are fairly close at that hour. Find where they are farthest apart.' } },
              { value: 125, feedback: { vi: 'Con đang cộng hai số đo. Muốn biết chênh nhau bao nhiêu thì làm phép tính gì?', en: 'You added the two readings. Which operation gives the difference?' } },
              { value: 37, feedback: { vi: 'Kiểm lại phép trừ có nhớ.', en: 'Recheck the subtraction with borrowing.' } }
            ],
            wrongFeedback: { vi: 'Tính khoảng cách hai đường ở từng mốc giờ, rồi chọn mốc cách xa nhất.', en: 'Find the gap between the lines at each hour, then pick the widest.' },
            explain: { vi: 'Bốn mốc chênh 11, 27, 23, 11 dB. Nhiều nhất là lúc 10h: 76 − 49 = 27 dB.', en: 'The gaps at the 4 hours are 11, 27, 23, 11 dB. The widest is at 10h: 76 − 49 = 27 dB.' } },

          { id: 'p7nm-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Góc đọc sách cần nơi có số đo cao nhất và thấp nhất chênh nhau không quá 10 dB. Ở Phòng CLB, độ chênh ấy là bao nhiêu dB?', en: 'A reading corner needs a place whose highest and lowest readings differ by no more than 10 dB. What is that difference for the Club room, in dB?' },
            answer: 8, tolerance: 0, unit: { vi: 'dB', en: 'dB' },
            commonErrors: [
              { value: 5, feedback: { vi: 'Con chưa dùng số đo thấp nhất trong cả 4 mốc.', en: 'You have not used the lowest of the 4 readings.' } },
              { value: 4, feedback: { vi: 'Kiểm lại: con đã lấy cả số cao nhất lẫn số thấp nhất chưa?', en: 'Check again: did you use both the highest and the lowest reading?' } },
              { value: 24, feedback: { vi: 'Đó là đường Hành lang B. Phòng CLB là đường màu xanh.', en: 'That is the Corridor B line. The Club room is the green line.' } }
            ],
            wrongFeedback: { vi: 'Tìm điểm cao nhất và thấp nhất trên đường màu xanh (Phòng CLB) rồi so hai số đo.', en: 'Find the highest and lowest points on the green Club room line, then compare the two readings.' },
            explain: { vi: 'Cao nhất là 49 dB (10h), thấp nhất là 41 dB (14h) → 49 − 41 = 8 dB, không quá 10 dB nên dùng được ở 4 mốc này.', en: 'Highest is 49 dB (10h), lowest is 41 dB (14h) → 49 − 41 = 8 dB, no more than 10 dB, so it fits at these 4 hours.' } },

          { id: 'p7nm-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Phòng CLB thấp ở cả 4 mốc giờ đã đo (8h–14h). Nhóm định mở góc đọc sách từ 16h đến 17h. Nên làm gì trước?', en: 'The Club room is low at all 4 measured hours (8h–14h). The group plans a reading corner from 16h to 17h. What should they do first?' },
            options: [
              { text: { vi: 'Đo thêm ở đó lúc 16h và 17h', en: 'Take new readings at 16h and 17h' }, correct: true, feedback: { vi: 'Đúng! Cần số đo ở chính khung giờ sẽ dùng phòng.', en: 'Right! They need readings from the hours the room will be used.' } },
              { text: { vi: 'Dùng số đo 14h, vì gần 16h nhất', en: 'Use the 14h value, closest to 16h' }, feedback: { vi: 'Từ 14h đến 16h có thể có buổi tập hát. Số đo cũ có biết điều đó không?', en: 'A singing class could start between 14h and 16h. Would the old reading show that?' } },
              { text: { vi: 'Kéo dài đường biểu đồ tới 17h', en: 'Extend the graph line as far as 17h' }, feedback: { vi: 'Đường kéo dài chỉ là phỏng đoán, không phải số đo.', en: 'An extended line is a guess, not a reading.' } },
              { text: { vi: 'Lấy trung bình của 4 số đã đo', en: 'Take the average of the 4 readings' }, feedback: { vi: 'Số trung bình vẫn chỉ nói về khung giờ đã đo.', en: 'The average still only describes the hours already measured.' } }
            ],
            explain: { vi: 'Phòng CLB yên hơn, nhưng kết luận chỉ đúng tại 4 mốc này. Muốn biết 16h–17h thì phải đo vào giờ ấy.', en: 'The Club room is quieter, but that holds only for these 4 readings. To know about 16h–17h, measure at those hours.' } }
        ],
        mission: {
          vi: 'Cùng phụ huynh hoặc thầy cô dùng ứng dụng đo dB đo 3 vị trí vào 3 khung giờ, vẽ biểu đồ đoạn thẳng rồi chọn góc học tập yên nhất. Không cần lại gần chỗ quá ồn để đo.',
          en: 'With a parent or teacher, log dB readings at 3 spots across 3 hours, sketch a line graph, and pick the quietest study corner. No need to go close to very loud places.'
        }
      },

      review: {
        cards: [
          { id: 'p7nm-r1', front: { vi: 'Tiếng ồn hại tai nhiều hay ít phụ thuộc vào những yếu tố nào? Mốc 70 dB trong bài dùng để làm gì?', en: 'What decides how much noise harms hearing? What is the 70 dB mark in this lesson for?' },
            back: { vi: 'Phụ thuộc cả mức âm (dB) và thời gian nghe: âm càng to, nghe càng lâu càng dễ hại tai (WHO). Mốc 70 dB chỉ để so sánh trong bài.', en: 'Both sound level (dB) and listening time: louder and longer means more risk (WHO). The 70 dB mark is only for comparison in this lesson.' } },
          { id: 'p7nm-r2', front: { vi: 'Độ to của âm (dB) liên hệ thế nào với biên độ dao động của nguồn âm?', en: 'How does sound loudness (dB) relate to the source’s vibration amplitude?' },
            back: { vi: 'Biên độ dao động càng lớn thì âm phát ra càng to và số đo dB càng cao.', en: 'Larger vibration amplitude produces louder sound and a higher dB reading.' } },
          { id: 'p7nm-r3', front: { vi: 'Vì sao đo một mốc giờ duy nhất không đủ để kết luận một vị trí luôn yên tĩnh?', en: 'Why is a single-hour reading not enough to call a location quiet all day?' },
            back: { vi: 'Vì tiếng ồn thay đổi mạnh theo khung giờ (ra chơi, giờ trưa, tan học); cần đo nhiều mốc và so các vị trí ở cùng giờ.', en: 'Noise shifts sharply by hour (recess, lunch, dismissal); measure multiple hours and compare places at matching times.' } },
          { id: 'p7nm-r4', front: { vi: 'Trên biểu đồ đoạn thẳng độ ồn theo giờ (các mốc cách đều), làm sao nhận ra khung giờ tiếng ồn tăng nhanh nhất?', en: 'On an evenly spaced hourly noise line graph, how do you spot the fastest noise increase?' },
            back: { vi: 'Tìm đoạn thẳng đi lên có độ dốc lớn nhất, tức hiệu số dB giữa hai mốc liên tiếp lớn nhất.', en: 'Find the steepest upward segment, where the dB jump between two consecutive hours is largest.' } },
          { id: 'p7nm-r5', front: { vi: 'Dựa vào biểu đồ đoạn thẳng nhiều mốc giờ, tiêu chí nào giúp chọn đúng vị trí đặt góc đọc sách?', en: 'Using a multi-hour line graph, what criterion picks the best reading-corner spot?' },
            back: { vi: 'So các nơi ở cùng mốc giờ; chọn nơi có đường dB thấp nhất ở mọi mốc đã đo, không có đỉnh ồn. Kết luận chỉ đúng cho các mốc đã đo.', en: 'Compare places at the same hours; pick the one whose dB line is lowest at every measured hour with no spikes. The conclusion holds only for the measured hours.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
