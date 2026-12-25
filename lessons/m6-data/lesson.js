/* m6-data — Thu thập dữ liệu, bảng thống kê và biểu đồ cột
 * (Toán 6 tập hai, Chương IX Bài 38–41, Kết nối tri thức; trang 69–89).
 * All data, tables, charts and exercises are self-written (not copied from SGK); bars are drawn to scale by chart() below.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', LINE = '#64748b', GRID = '#cbd5e1', BLUE = '#2563eb', GREEN = '#15803d', RUST = '#c2410c', PAPER = '#ffffff';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- drawing kit: counts, bar heights and positions are measured again in the test ---------- */
  function tx(x, y, s, o) {
    o = o || {};
    return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + (o.anchor || 'middle') + '" font-size="' + (o.size || 23) + '" font-weight="700" fill="' + (o.fill || INK) + '">' + s + '</text>';
  }
  function lb(x, y, t, o) {
    o = o || {};
    return t.vi === t.en ? tx(x, y, t.vi, o) : T(r2(x), r2(y), t.vi, t.en, { size: o.size || 23, weight: 700, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }
  function rect(x, y, w, h, fill, stroke, extra) {
    return '<rect x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>';
  }
  function ln(x1, y1, x2, y2, c, w) { return '<line x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + (c || LINE) + '" stroke-width="' + (w || 2) + '"/>'; }

  /** A bar chart. Bars start at o.from (0 when left out); g = { x0, x1, top, zero }. Bars of the second group carry white stripes,
   *  so the groups can be told apart without colours. */
  function chart(o) {
    var from = o.from || 0, x0 = o.x0 || 58, x1 = o.x1 || 384, scale = (o.zero - o.top) / (o.max - from), s = '', v, i = 0;
    function y(n) { return r2(o.zero - (n - from) * scale); }
    for (v = from; v <= o.max; v += o.step, i++) {
      if (v > from) s += '<line class="grid" x1="' + x0 + '" y1="' + y(v) + '" x2="' + (o.show ? x0 + 8 : x1) + '" y2="' + y(v) + '" stroke="' + GRID + '" stroke-width="1.5"/>';
      if (i % (o.every || 1) === 0) s += tx(x0 - 9, y(v) + 8, v, { anchor: 'end', fill: LINE });
    }
    var n = o.labels.length, pitch = (x1 - x0) / n, bw = o.bw || (o.b ? 32 : 44);
    function bar(cls, val, x, fill) {
      var h = r2((val - from) * scale), out = '<rect class="' + cls + '" data-v="' + val + '" x="' + r2(x) + '" y="' + y(val) + '" width="' + bw + '" height="' + h + '" fill="' + fill + '"/>';
      if (cls === 'bar-b') for (var k = 8; k < bw; k += 8) out += '<line class="stripe" x1="' + r2(x + k) + '" y1="' + y(val) + '" x2="' + r2(x + k) + '" y2="' + o.zero + '" stroke="#ffffff" stroke-width="2.5"/>';
      return out + (o.show ? tx(x + bw / 2, y(val) - 8, val) : '');
    }
    o.labels.forEach(function (t, j) {
      var cx = x0 + pitch * (j + 0.5);
      if (o.b) s += bar('bar-a', o.a[j], cx - bw - 3, BLUE) + bar('bar-b', o.b[j], cx + 3, RUST);
      else s += bar('bar', o.a[j], cx - bw / 2, BLUE);
      s += lb(cx, o.zero + 28, t);
    });
    return s + '<path class="axis" d="M' + x0 + ',' + (o.top - 10) + ' V' + o.zero + ' H' + x1 + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  function legend(y, a, b, xa, xb) {
    return rect(xa, y - 17, 22, 20, BLUE) + lb(xa + 32, y, a, { anchor: 'start' }) + rect(xb, y - 17, 22, 20, RUST) + ln(xb + 7, y - 17, xb + 7, y + 3, '#ffffff', 2.5) + ln(xb + 15, y - 17, xb + 15, y + 3, '#ffffff', 2.5) + lb(xb + 32, y, b, { anchor: 'start' });
  }

  /* ---------- small real things ---------- */
  var FOOD = {
    pho: '<path d="M-15,-2 H15 A15,15 0 0 1 -15,-2 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="1.6"/><path d="M-6,-6 Q-9,-10 -6,-14 M4,-6 Q1,-10 4,-14" fill="none" stroke="' + INK + '" stroke-width="1.8"/>',
    mi: '<ellipse cx="0" cy="0" rx="17" ry="8" fill="#f59e0b" stroke="' + INK + '" stroke-width="1.6"/><path d="M-8,-4 L-4,3 M-1,-5 L3,3 M6,-4 L10,2" fill="none" stroke="' + INK + '" stroke-width="1.6"/>',
    xoi: '<rect x="-13" y="-9" width="26" height="20" fill="#4ade80" stroke="' + INK + '" stroke-width="1.6"/><path d="M-13,1 H13 M0,-9 V11" fill="none" stroke="' + INK + '" stroke-width="1.6"/>',
    trung: '<ellipse cx="0" cy="1" rx="10" ry="13" fill="#fde68a" stroke="' + INK + '" stroke-width="1.6"/>'
  };
  /* 11 bread, 10 pho, 8 sticky rice, 6 eggs, thrown together on the table */
  var SLIPS = 'mi pho trung mi xoi pho mi xoi mi pho xoi mi trung pho pho trung mi pho xoi mi trung mi xoi pho mi xoi pho mi trung pho xoi mi pho trung xoi'.split(' ');
  function hookFigure() {
    var s = '';
    SLIPS.forEach(function (k, i) {
      var c = i % 7, r = Math.floor(i / 7), turn = (i * 37) % 19 - 9;
      s += '<g class="slip-' + k + '" transform="translate(' + (39 + 53.5 * c) + ' ' + (34 + 47 * r) + ') rotate(' + turn + ')"><rect x="-23" y="-19" width="46" height="38" fill="' + PAPER + '" stroke="' + LINE + '" stroke-width="1.6"/>' + FOOD[k] + '</g>';
    });
    return card(s, 260);
  }

  var picKinds = card(
    rect(20, 20, 172, 150, PAPER, BLUE, ' rx="10"') + rect(208, 20, 172, 150, PAPER, GREEN, ' rx="10"') +
    lb(106, 54, q('Giống', 'Kind')) + T(106, 104, 'mèo mướp', 'tabby', { size: 23, weight: 700, fill: INK }) + 
    lb(294, 54, q('Cân nặng', 'Its mass')) + tx(294, 112, '3 kg', { size: 28 }) + 
    lb(106, 200, q('chữ', 'a word'), { fill: BLUE }) + lb(294, 200, q('số liệu', 'a number'), { fill: GREEN }), 238);

  /* four ways to collect data, each with its own thing */
  function panel(x, y, t, inner) { return rect(x, y, 180, 136, PAPER, LINE, ' rx="10"') + inner + lb(x + 90, y + 100, t); }
  var picCollect = card(
    panel(14, 14, q('hỏi', 'ask'), [0, 1, 2].map(function (i) { return rect(62, 24 + 20 * i, 14, 14, i === 1 ? BLUE : PAPER, INK) + ln(86, 31 + 20 * i, 142, 31 + 20 * i, LINE, 3); }).join('')) +
    panel(206, 14, q('quan sát', 'watch'), '<path d="M250,54 Q296,10 342,54 Q296,96 250,54 Z" fill="#dbeafe" stroke="' + INK + '" stroke-width="2.5"/><circle cx="296" cy="54" r="15" fill="' + BLUE + '"/><circle cx="296" cy="54" r="6" fill="' + INK + '"/>') +
    panel(14, 162, q('thí nghiệm', 'experiment'), '<path d="M92,172 V196 L68,234 H140 L116,196 V172 Z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.5"/><path d="M81,214 L68,234 H140 L127,214 Z" fill="#86efac" stroke="' + INK + '" stroke-width="2"/>') +
    panel(206, 162, q('tra cứu', 'look it up'), '<path d="M296,184 Q276,172 246,178 V230 Q276,224 296,236 Q316,224 346,230 V178 Q316,172 296,184 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/><path d="M296,184 V236 M258,192 H284 M258,206 H284 M308,192 H334 M308,206 H334" fill="none" stroke="' + LINE + '" stroke-width="2"/>'), 312);

  /* tally marks: bundles of five */
  function tally(x, y, n, cls) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var g = Math.floor(i / 5), k = i % 5, a = x + 52 * g;
      s += k < 4 ? '<line class="' + cls + '" x1="' + (a + 9 * k) + '" y1="' + (y - 12) + '" x2="' + (a + 9 * k) + '" y2="' + (y + 12) + '" stroke="' + INK + '" stroke-width="3"/>'
        : '<line class="' + cls + '" x1="' + (a - 6) + '" y1="' + (y + 9) + '" x2="' + (a + 33) + '" y2="' + (y - 9) + '" stroke="' + INK + '" stroke-width="3"/>';
    }
    return s;
  }
  var PETS = [[q('mèo', 'cat'), 9], [q('chó', 'dog'), 13], [q('cá', 'fish'), 4]];
  var picTally = card(PETS.map(function (p, i) {
    var y = 44 + 62 * i;
    return lb(26, y + 2, p[0], { anchor: 'start' }) + tally(112, y, p[1], 'tally-' + i) + arrow(274, y, 312, y, LINE, 4) + rect(326, y - 21, 56, 42, PAPER, BLUE) + tx(354, y + 8, p[1]);
  }).join(''), 214);

  var DAYS = [q('T2', 'Mon'), q('T3', 'Tue'), q('T4', 'Wed'), q('T5', 'Thu')];
  var picOdd = card(lb(200, 34, q('Nhiệt độ buổi trưa (°C)', 'Noon temperature (°C)')) +
    [31, 32, 320, 30].map(function (v, i) { return rect(16 + 92 * i, 80, 92, 116, PAPER, LINE) + lb(62 + 92 * i, 112, DAYS[i], { fill: LINE }) + tx(62 + 92 * i, 176, v, { size: 26, fill: v > 100 ? RUST : INK }); }).join('') +
    '<ellipse cx="246" cy="167" rx="39" ry="24" fill="none" stroke="' + RUST + '" stroke-width="3"/>', 212);

  /* book = 6 books on a shelf; half a book is cut exactly down the middle */
  function book(x, y, half) {
    return '<rect class="' + (half ? 'icon-half' : 'icon') + '" x="' + x + '" y="' + y + '" width="' + (half ? 15 : 30) + '" height="36" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/>' + ln(x + 6, y + 2, x + 6, y + 34, '#ffffff', 2);
  }
  function picto(rows, icon, key, pitch, h) {
    return card(icon(34, 16, 0) + lb(84, 40, key, { anchor: 'start' }) + ln(16, 80, 384, 80, GRID) + rows.map(function (r, i) {
      var y = 96 + 58 * i, s = lb(20, y + 24, r[0], { anchor: 'start' }), k;
      for (k = 0; k < Math.floor(r[1]); k++) s += icon(112 + pitch * k, y, 0);
      return s + (r[1] % 1 ? icon(112 + pitch * k, y, 1) : '') + (r[2] ? tx(374, y + 26, r[2], { anchor: 'end' }) : '');
    }).join(''), h);
  }
  var picPicto = picto([[q('Tổ 1', 'Team 1'), 2, 12], [q('Tổ 2', 'Team 2'), 3.5, 21], [q('Tổ 3', 'Team 3'), 1, 6]], book, q('= 6 quyển sách', '= 6 books'), 42, 272);

  var TEAMS = [q('Tổ 1', 'Team 1'), q('Tổ 2', 'Team 2'), q('Tổ 3', 'Team 3')], CLASSES = [q('6A', '6A'), q('6B', '6B'), q('6C', '6C')];
  var picBar = card(lb(200, 30, q('Số cây đã trồng', 'Trees planted')) + chart({ a: [30, 15, 40], labels: TEAMS, max: 40, step: 10, top: 92, zero: 232, show: true }), 296);
  /* the top of the second bar lies half way between the marks 10 and 20 */
  var picBetween = card(chart({ a: [15], labels: [q('Tổ 2', 'Team 2')], max: 20, step: 10, top: 36, zero: 196, x0: 70, x1: 250, bw: 60 }) +
    '<path d="M70,76 H282" fill="none" stroke="' + RUST + '" stroke-width="3" stroke-dasharray="7 5"/>' + tx(312, 84, 15, { size: 28, fill: RUST }), 262);
  var picDouble = card(legend(34, q('đi bộ', 'walk'), q('xe đạp', 'cycle'), 74, 226) + chart({ a: [12, 9, 15], b: [18, 15, 6], labels: CLASSES, max: 18, step: 6, top: 108, zero: 234, show: true }), 278);
  var picAxis = card(chart({ a: [10, 12], labels: [q('A', 'A'), q('B', 'B')], max: 12, step: 4, top: 66, zero: 186, x0: 48, x1: 186, bw: 36 }) +
    chart({ a: [10, 12], from: 8, labels: [q('A', 'A'), q('B', 'B')], max: 12, step: 2, top: 66, zero: 186, x0: 246, x1: 384, bw: 36 }) +
    lb(112, 32, q('từ 0', 'from 0'), { fill: BLUE }) + lb(310, 32, q('từ 8', 'from 8'), { fill: RUST }), 230);

  /* ---------- pictures of the questions: no result and no reading printed ---------- */
  function shoe(x, y) { return '<path d="M' + x + ',' + y + ' v-20 h16 q4,10 22,11 q8,1 8,9 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="2"/>'; }
  var picShoes = card([[35, 10], [36, 15], [37, 13]].map(function (r, i) {
    var y = 78 + 52 * i;
    return rect(40, y, 160, 52, PAPER, LINE) + rect(200, y, 160, 52, PAPER, LINE) + shoe(60, y + 37) + tx(152, y + 34, r[0]) + tx(280, y + 34, r[1]);
  }).join('') + lb(120, 34, q('Cỡ giày', 'Shoe size')) + lb(280, 34, q('Số bạn', 'Children')), 250);
  /* a flower with 4 petals stands for 4 flowers; half a flower keeps exactly 2 petals */
  function flower(x, y, half) {
    var cx = x + 18, cy = y + 18, s = '';
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].slice(0, half ? 2 : 4).forEach(function (d) { s += '<circle class="petal" cx="' + (cx + 8 * d[0]) + '" cy="' + (cy + 8 * d[1]) + '" r="8" fill="#f9a8d4" stroke="' + INK + '" stroke-width="1.6"/>'; });
    return '<g class="' + (half ? 'icon-half' : 'icon') + '">' + s + (half ? '<path d="M' + cx + ',' + (cy - 6) + ' A6,6 0 0 0 ' + cx + ',' + (cy + 6) + ' Z" fill="#facc15" stroke="' + INK + '" stroke-width="1.6"/>' : '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#facc15" stroke="' + INK + '" stroke-width="1.6"/>') + '</g>';
  }
  var picFlowers = picto([[q('An', 'An'), 2], [q('Bình', 'Binh'), 2.5], [q('Dũng', 'Dung'), 4]], flower, q('= 4 bông hoa', '= 4 flowers'), 50, 270);
  var picStudy = card(lb(200, 30, q('Số phút tự học của An', 'An’s study time (minutes)')) + chart({ a: [60, 90, 45, 75], labels: DAYS, max: 90, step: 30, top: 84, zero: 234 }), 294);
  var SPORTS = [q('Bóng đá', 'Football'), q('Cầu lông', 'Badminton'), q('Cờ vua', 'Chess')];
  var picSports = card(legend(34, q('nam', 'boys'), q('nữ', 'girls'), 90, 236) + chart({ a: [16, 10, 8], b: [6, 14, 10], labels: SPORTS, max: 16, step: 2, every: 2, top: 84, zero: 244, x0: 46, x1: 394 }), 304);
  var picCounts = card([[q('6A', '6A'), 31], [q('6B', '6B'), 27], [q('6C', '6C'), 35]].map(function (r, i) {
    return rect(26, 22 + 48 * i, 76, 48, '#eff6ff', LINE) + rect(102, 22 + 48 * i, 90, 48, PAPER, LINE) + tx(64, 54 + 48 * i, r[0].vi) + tx(147, 54 + 48 * i, r[1]);
  }).join('') + '<circle cx="238" cy="76" r="14" fill="' + BLUE + '"/><path d="M216,124 Q216,96 238,96 Q260,96 260,124 Z" fill="' + BLUE + '"/>' + lb(268, 104, q('= 5 bạn', '= 5 pupils'), { anchor: 'start' }), 188);
  var picLibrary = card(lb(200, 30, q('Số sách thư viện cho mượn', 'Library books lent')) + chart({ a: [25, 35, 45, 60], labels: [1, 2, 3, 4].map(function (i) { return q(String(i), String(i)); }), max: 60, step: 10, every: 2, top: 84, zero: 234, x0: 48, x1: 392 }) + lb(220, 292, q('Tuần', 'Week')), 330);
  var picSubjects = card(legend(34, q('thích Văn', 'like Literature'), q('thích Toán', 'like Maths'), 26, 218) + chart({ a: [10, 14, 12], b: [12, 8, 15], from: 6, labels: CLASSES, max: 16, step: 2, every: 2, top: 84, zero: 244 }), 288);

  /* the mission: a sheet with squares, two bars already drawn and a pencil */
  var squares = '';
  for (var gx = 0; gx <= 10; gx++) squares += ln(60 + 24 * gx, 24, 60 + 24 * gx, 168, GRID, 1.5);
  for (var gy = 0; gy <= 6; gy++) squares += ln(60, 24 + 24 * gy, 300, 24 + 24 * gy, GRID, 1.5);
  var picMission = card(rect(48, 12, 264, 168, PAPER, LINE) + squares + rect(84, 72, 24, 96, BLUE) + rect(132, 120, 24, 48, BLUE) + '<path d="M60,24 V168 H300" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M194,140 L204,116 L332,30 L346,50 L218,136 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="2.5"/><path d="M194,140 L204,116 L218,136 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="2"/>', 194);

  var picSummary = card(
    tally(24, 34, 5, 'mini') + lb(92, 36, q('Đếm, ghi bảng', 'Count, make a table'), { anchor: 'start' }) +
    book(20, 82, 0) + book(56, 82, 1) + lb(92, 104, q('Tranh: xem chú thích', 'Pictures: read the key'), { anchor: 'start' }) +
    rect(22, 172, 14, 22, BLUE) + rect(42, 156, 14, 38, BLUE) + ln(16, 194, 72, 194, INK, 2.5) + lb(92, 178, q('Cột: đọc số ở trục', 'Bars: read the axis'), { anchor: 'start' }) +
    rect(24, 232, 16, 34, BLUE) + rect(42, 242, 16, 24, RUST) + ln(47, 242, 47, 266, '#ffffff', 2.5) + ln(53, 242, 53, 266, '#ffffff', 2.5) + ln(16, 266, 72, 266, INK, 2.5) + lb(92, 250, q('Cột kép: so hai nhóm', 'Double bars: two groups'), { anchor: 'start' }), 292);

  root.KL.registerLesson({
    id: 'm6-data',
    version: 2,
    minutes: 35,
    summary: q('Từ một xấp phiếu lộn xộn đến bảng và biểu đồ: con đếm, vẽ, rồi đọc cho đúng.', 'From a messy pile of slips to a table and a chart: count, draw, then read it correctly.'),

    terms: [
      { vi: 'dữ liệu, số liệu', en: 'data, numerical data', note: q('dữ liệu là thông tin thu được; dữ liệu ghi bằng số gọi là số liệu', 'data is the information you collect; data written as numbers is numerical data') },
      { vi: 'bảng thống kê', en: 'data table', note: q('bảng ghi từng loại và số lượng của loại đó', 'a table with each kind and how many there are') },
      { vi: 'biểu đồ tranh', en: 'pictograph', note: q('mỗi hình thay cho một số lượng, ghi ở chú thích', 'each picture stands for a number, given in the key') },
      { vi: 'biểu đồ cột', en: 'bar chart', note: q('các cột rộng bằng nhau; đọc số ở trục đứng', 'bars of equal width; read the numbers on the vertical axis') },
      { vi: 'biểu đồ cột kép', en: 'double bar chart', note: q('mỗi mục có hai cột cạnh nhau, để so hai nhóm', 'two bars side by side for each item, to compare two groups') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Biểu đồ cột', en: 'Bar charts' }, url: 'https://www.youtube.com/watch?v=Gy1coyDF40E' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Bảng thống kê và biểu đồ tranh', en: 'Tables and picture charts' }, url: 'https://www.youtube.com/watch?v=vIp0oLDgoRY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Dữ liệu và thu thập dữ liệu', en: 'Data and collecting data' }, url: 'https://www.youtube.com/watch?v=YTTuwpZaTlQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Biểu đồ cột và biểu đồ cột kép (tiếng Anh)', 'Bar charts and double bar charts (English)'), url: search('bar graph double bar graph grade 6') }
    ],

    steps: {
      hook: {
        scenario: q('Mỗi bạn trong lớp vẽ món mình ăn sáng nay lên một tờ phiếu: bánh mì, phở, xôi hoặc trứng. Có 35 tờ phiếu nằm lẫn lộn trên bàn.',
          'Each pupil drew this morning’s breakfast on a slip: bread, pho, sticky rice or eggs. The 35 slips lie mixed up on the table.'),
        figure: { svg: hookFigure(), alt: q('35 tờ phiếu nằm lẫn lộn, mỗi tờ vẽ bánh mì, bát phở, gói xôi hoặc quả trứng.', '35 slips lying mixed up, each showing bread, a bowl of pho, a pack of sticky rice or an egg.') },
        prompt: q('Món nào nhiều bạn ăn nhất? Con sẽ làm cách nào để biết chắc?', 'Which food did most pupils eat? How would you make sure?'),
        options: [
          { text: q('Nhìn cả bàn rồi chọn món hay gặp', 'Look at the table and pick a common one') },
          { text: q('Đếm từng món rồi ghi vào một bảng', 'Count each food and write it in a table') },
          { text: q('Rút thử vài tờ phiếu rồi chọn món', 'Draw a few slips and choose from those') }
        ],
        answer: 1,
        reveal: q('Đếm hết 35 tờ thì được: bánh mì 11, phở 10, xôi 8, trứng 6. Bánh mì chỉ hơn phở 1 tờ, nhìn lướt hay rút vài tờ rất dễ nhầm.',
          'Counting all 35 slips gives bread 11, pho 10, sticky rice 8 and eggs 6. Bread leads by only 1, so a glance or a few slips could easily mislead you.')
      },

      explore: {
        intro: q('Thẻ 1: con dựng biểu đồ cột từ bảng. Thẻ 2: con đọc biểu đồ để tìm chỗ hơn kém.', 'Tab 1: build a bar chart from a table. Tab 2: read a chart to find a difference.'),
        widget: 'm6-data/bar-chart-lab',
        tasks: [
          { id: 'build-bars', auto: true, text: q('Thẻ 1: chỉnh cả 4 cột cao đúng như bảng, rồi bấm Kiểm tra.', 'Tab 1: set all 4 bars to match the table, then press Check.') },
          { id: 'read-diff', auto: true, text: q('Thẻ 2: chọn đúng ngay lần đầu ở 1 biểu đồ hỏi "nhiều hơn" và 1 biểu đồ hỏi "ít hơn".', 'Tab 2: be right the first time on 1 chart that asks "more" and 1 that asks "fewer".') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Thu thập và kiểm tra dữ liệu', 'Collecting and checking data'),
            items: [
              { svg: picKinds, alt: q('Hai tấm thẻ về một con mèo: giống mèo mướp, cân nặng 3 kg.', 'Two cards about a cat: its kind, tabby, and its mass, 3 kg.'),
                text: q('Thông tin con thu được là dữ liệu. Dữ liệu ghi bằng số gọi là số liệu.', 'The information you collect is data. Data written as numbers is numerical data.') },
              { svg: picCollect, alt: q('Bốn ô: tờ phiếu có ô chọn, con mắt, bình thí nghiệm, quyển sách mở.', 'Four boxes: a form with tick boxes, an eye, a flask, an open book.'),
                text: q('Có nhiều cách thu thập: hỏi, quan sát, làm thí nghiệm hoặc tra cứu.', 'There are many ways to collect data: ask, watch, experiment or look it up.') },
              { svg: picTally, alt: q('Vạch đếm vật nuôi: mèo 9, chó 13, cá 4; cứ năm vạch thành một bó.', 'Tally marks for pets: 9 cats, 13 dogs, 4 fish, in bundles of five.'),
                text: q('Đếm bằng vạch, cứ năm vạch một bó, rồi ghi số vào bảng thống kê.', 'Count with tally marks in bundles of five, then write the numbers in a table.') },
              { svg: picOdd, alt: q('Bảng nhiệt độ buổi trưa: 31, 32, 320, 30 độ C; số 320 được khoanh.', 'Table of noon temperatures: 31, 32, 320, 30 °C; the 320 is circled.'),
                text: q('Gặp số vô lí thì kiểm tra lại. Buổi trưa không thể nóng 320 °C.', 'If a number makes no sense, check it again. Noon cannot be 320 °C.') }
            ]
          },
          {
            type: 'chain',
            title: q('Đọc biểu đồ', 'Reading a chart'),
            items: [
              { svg: picPicto, alt: q('Biểu đồ tranh: một hình sách là 6 quyển; tổ 1 có 12, tổ 2 có 21, tổ 3 có 6 quyển.', 'Pictograph: one book picture is 6 books; team 1 has 12, team 2 has 21, team 3 has 6.'),
                text: q('Biểu đồ tranh: mỗi hình ở đây là 6 quyển, nên nửa hình là 3 quyển.', 'Pictograph: each picture here is 6 books, so half a picture is 3 books.') },
              { svg: picBar, alt: q('Biểu đồ cột số cây đã trồng: tổ 1 là 30, tổ 2 là 15, tổ 3 là 40 cây.', 'Bar chart of trees planted: team 1 has 30, team 2 has 15, team 3 has 40.'),
                text: q('Biểu đồ cột: các cột rộng bằng nhau, số lớn hơn thì cột cao hơn.', 'Bar chart: the bars are equally wide, and a larger number has a taller bar.') },
              { svg: picBetween, alt: q('Đỉnh cột nằm chính giữa vạch 10 và vạch 20, đường gióng chỉ số 15.', 'The top of the bar is half way between the marks 10 and 20; a guide line shows 15.'),
                text: q('Đỉnh cột ở chính giữa vạch 10 và vạch 20 thì số là 15.', 'If the top is half way between 10 and 20, the number is 15.') },
              { svg: picDouble, alt: q('Biểu đồ cột kép: đi bộ (cột trơn) 12, 9, 15 bạn; xe đạp (cột kẻ sọc) 18, 15, 6 bạn ở lớp 6A, 6B, 6C.', 'Double bar chart: walking (plain) 12, 9, 15 and cycling (striped) 18, 15, 6 pupils in classes 6A, 6B, 6C.'),
                text: q('Biểu đồ cột kép đặt hai cột cạnh nhau để so hai nhóm. Xem chú thích để biết cột nào của nhóm nào.', 'A double bar chart puts two bars side by side to compare two groups. The key tells which bar is which.') },
              { svg: picAxis, alt: q('Hai biểu đồ cùng vẽ số 10 và 12: trục bắt đầu từ 0 thì hai cột gần bằng nhau, trục bắt đầu từ 8 thì cột B cao gấp đôi cột A.', 'Two charts of the same numbers 10 and 12: with an axis from 0 the bars look alike; with an axis from 8 bar B is twice as tall as bar A.'),
                text: q('Cùng hai số 10 và 12, trục bắt đầu từ 8 làm cột B trông cao gấp đôi cột A.', 'The same numbers, 10 and 12: an axis that starts at 8 makes bar B look twice as tall as bar A.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Trước khi so hai cột, con nhìn xem trục đứng bắt đầu từ số mấy. Muốn biết hơn kém bao nhiêu thì đọc số, đừng chỉ nhìn chiều cao.',
              'Before you compare two bars, look at the number where the vertical axis starts. To find how many more, read the numbers instead of judging by height.')
          },
          {
            type: 'check',
            question: {
              id: 'm6da-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Lớp 6A có 30 bạn, mỗi bạn ghi một cỡ giày. Bảng trong hình có điểm nào vô lí?', 'Class 6A has 30 pupils, and each wrote down one shoe size. What makes no sense in the table?'),
              figure: { svg: picShoes, alt: q('Bảng cỡ giày: cỡ 35 có 10 bạn, cỡ 36 có 15 bạn, cỡ 37 có 13 bạn.', 'Shoe size table: size 35 has 10 children, size 36 has 15, size 37 has 13.') },
              options: [
                { text: q('Có tới 38 lượt ghi cho 30 bạn', 'There are 38 entries for 30 pupils'), correct: true, feedback: q('Đúng rồi. 10 + 15 + 13 = 38, mà mỗi bạn chỉ ghi một lần.', 'Right. 10 + 15 + 13 = 38, but each pupil wrote only once.') },
                { text: q('Không có bạn nào đi giày cỡ 34', 'Nobody in the class wears size 34'), feedback: q('Lớp có thể không có ai đi cỡ đó. Con thử so các số trong bảng với số bạn của lớp.', 'That can happen in a class. Compare the numbers in the table with the size of the class.') },
                { text: q('Số bạn đi giày cỡ 36 lại nhiều nhất', 'Size 36 has more pupils than the others'), feedback: q('Một cỡ có nhiều bạn nhất là chuyện thường. Con thử nhìn cả bảng cùng lúc.', 'It is normal for one size to be the most common. Look at the whole table at once.') }
              ],
              explain: q('Mỗi bạn ghi một cỡ thì cộng cả bảng phải được 30. Ở đây cộng được 38, vậy có chỗ đếm hoặc ghi nhầm, phải kiểm lại phiếu.', 'With one size per pupil, the table must add up to 30. It adds up to 38, so something was counted or written wrongly; check the slips.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: q('Bốn dòng: vạch đếm, hình quyển sách và nửa quyển, biểu đồ cột nhỏ, biểu đồ cột kép nhỏ.', 'Four rows: tally marks, a book and half a book, a small bar chart, a small double bar chart.') },
        keyPoints: [
          { svg: picOdd, alt: q('Bảng nhiệt độ có một số vô lí được khoanh.', 'A temperature table with a circled number that makes no sense.'), text: q('Thu thập xong, xem lại có số nào vô lí không.', 'After collecting, look for numbers that make no sense.') },
          { svg: picPicto, alt: q('Biểu đồ tranh vẽ hình quyển sách.', 'A pictograph with book pictures.'), text: q('Biểu đồ tranh: xem chú thích một hình là bao nhiêu.', 'Pictograph: check in the key what one picture is worth.') },
          { svg: picAxis, alt: q('Hai biểu đồ cùng số liệu, trục bắt đầu từ 0 và từ 8.', 'Two charts of the same data, with axes from 0 and from 8.'), text: q('Biểu đồ cột: đọc số ở trục đứng rồi mới so.', 'Bar chart: read the vertical axis before you compare.') },
          { svg: picDouble, alt: q('Biểu đồ cột kép: đi bộ và xe đạp ở ba lớp.', 'Double bar chart: walking and cycling in three classes.'), text: q('Biểu đồ cột kép dùng để so hai nhóm ở từng mục.', 'A double bar chart compares two groups for each item.') }
        ],
        links: [
          { lesson: 'm3-data-tables', note: q('Ôn lại cách đọc bảng số liệu và biểu đồ tranh đơn giản.', 'Review reading simple tables and pictographs.') },
          { lesson: 'm7-data', note: q('Lên lớp 7, con gặp thêm biểu đồ hình quạt tròn và biểu đồ đoạn thẳng.', 'In grade 7 you will meet pie charts and line graphs.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6da-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Lớp 6A muốn biết cặp sách của các bạn nặng bao nhiêu. Nên thu thập số liệu nào?', 'Class 6A wants to know how heavy the school bags are. Which numerical data should it collect?'),
            options: [
              { text: q('Cân nặng từng chiếc cặp, tính bằng ki-lô-gam', 'The mass of each bag, in kilograms'), correct: true, feedback: q('Đúng rồi. Đây là số đo, và nó trả lời đúng điều lớp muốn biết.', 'Right. These are measured numbers, and they answer what the class wants to know.') },
              { text: q('Nhận xét của từng bạn: nặng, vừa hay nhẹ', 'What each pupil says: heavy, fine or light'), feedback: q('Đó là dữ liệu ghi bằng chữ. Hai bạn có thể nhận xét khác nhau về cùng một chiếc cặp.', 'That is data in words. Two pupils may say different things about the same bag.') },
              { text: q('Số quyển sách đang có trong từng chiếc cặp', 'The number of books inside each bag'), feedback: q('Đó đúng là số liệu, nhưng sách có quyển dày, quyển mỏng. Con chọn thứ trả lời thẳng câu hỏi.', 'Those are numbers, but some books are thick and some thin. Choose what answers the question directly.') },
              { text: q('Màu và kiểu của từng chiếc cặp trong lớp', 'The colour and style of each bag in class'), feedback: q('Màu và kiểu ghi bằng chữ, và không cho biết cặp nặng hay nhẹ.', 'Colour and style are words, and they do not tell how heavy a bag is.') }
            ],
            explain: q('Con cần hai điều: dữ liệu phải ghi bằng số, và số đó phải trả lời đúng câu hỏi. Đặt từng chiếc cặp lên cân thì được cả hai.', 'You need two things: the data must be numbers, and those numbers must answer the question. Weighing each bag gives both.')
          },
          {
            id: 'm6da-p2',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picFlowers, alt: q('Biểu đồ tranh, một hình là 4 bông hoa: An 2 hình, Bình 2 hình và nửa hình, Dũng 4 hình.', 'Pictograph, one picture is 4 flowers: An has 2 pictures, Binh 2 and a half, Dung 4.') },
            prompt: q('Biểu đồ tranh ghi số bông hoa giấy ba bạn đã làm. Bình làm được bao nhiêu bông?', 'The pictograph shows the paper flowers three friends made. How many did Binh make?'),
            options: [
              { text: q('8 bông', '8 flowers'), feedback: q('Con mới tính các hình đủ. Bình còn một hình bị cắt đôi nữa.', 'You counted only the whole pictures. Binh also has one cut in half.') },
              { text: q('10 bông', '10 flowers'), correct: true, feedback: q('Đúng rồi. Hai hình là 8 bông, nửa hình là 2 bông.', 'Right. Two pictures are 8 flowers, and half a picture is 2.') },
              { text: q('12 bông', '12 flowers'), feedback: q('Con tính nửa hình như một hình đủ rồi.', 'You counted the half picture as a whole one.') },
              { text: q('9 bông', '9 flowers'), feedback: q('Con tính nửa hình là 1 bông. Con xem lại một hình là mấy bông.', 'You counted the half picture as 1 flower. Check what one picture is worth.') }
            ],
            explain: q('Một hình là 4 bông nên nửa hình là 2 bông. Bình có 2 · 4 + 2 = 10 bông.', 'One picture is 4 flowers, so half is 2. Binh has 2 · 4 + 2 = 10 flowers.')
          },
          {
            id: 'm6da-p3',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picStudy, alt: q('Biểu đồ cột số phút tự học của An từ thứ Hai đến thứ Năm, trục đứng có vạch 0, 30, 60, 90.', 'Bar chart of An’s study minutes from Monday to Thursday; the axis is marked 0, 30, 60, 90.') },
            prompt: q('An tự học tất cả bao nhiêu phút trong 4 ngày này?', 'How many minutes did An study in these 4 days altogether?'),
            options: [
              { text: q('240 phút', '240 minutes'), feedback: q('Hai cột có đỉnh nằm giữa hai vạch, con đã đọc cả hai xuống vạch dưới.', 'Two bars end between two marks, and you read both down to the lower mark.') },
              { text: q('255 phút', '255 minutes'), feedback: q('Có một cột đỉnh nằm giữa hai vạch mà con đọc xuống vạch dưới.', 'One bar ends between two marks, and you read it down to the lower mark.') },
              { text: q('270 phút', '270 minutes'), correct: true, feedback: q('Đúng rồi. Con đã đọc đúng cả hai cột nằm giữa hai vạch.', 'Right. You read both of the in-between bars correctly.') },
              { text: q('285 phút', '285 minutes'), feedback: q('Có một cột đỉnh nằm giữa hai vạch mà con đọc lên vạch trên.', 'One bar ends between two marks, and you read it up to the higher mark.') }
            ],
            explain: q('Thứ Tư ở chính giữa 30 và 60 nên là 45; thứ Năm ở chính giữa 60 và 90 nên là 75. Tổng: 60 + 90 + 45 + 75 = 270 phút.', 'Wednesday is half way between 30 and 60, so 45; Thursday is half way between 60 and 90, so 75. Total: 60 + 90 + 45 + 75 = 270 minutes.')
          },
          {
            id: 'm6da-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picSports, alt: q('Biểu đồ cột kép: số bạn nam và bạn nữ chọn bóng đá, cầu lông, cờ vua; trục đứng mỗi vạch là 2.', 'Double bar chart: boys and girls choosing football, badminton and chess; each mark on the axis is 2.') },
            prompt: q('Nếu thêm 2 bạn nữ chọn cờ vua thì cầu lông và cờ vua có tất cả bao nhiêu bạn nữ?', 'If 2 more girls choose chess, how many girls will badminton and chess have altogether?'),
            options: [
              { text: q('20 bạn', '20 girls'), feedback: q('Con đọc nhầm cột rồi. Con xem lại chú thích ở trên biểu đồ.', 'You read the wrong bars. Look at the key above the chart again.') },
              { text: q('24 bạn', '24 girls'), feedback: q('Đó là số bạn nữ lúc chưa có ai chọn thêm.', 'That is the number before anyone else joined.') },
              { text: q('26 bạn', '26 girls'), correct: true, feedback: q('Đúng rồi. Con đọc đúng cột của các bạn nữ và nhớ cộng thêm.', 'Right. You read the girls’ bars and remembered the extra ones.') },
              { text: q('28 bạn', '28 girls'), feedback: q('Con thêm bạn vào cả hai môn. Đề chỉ thêm vào một môn.', 'You added girls to both sports. Only one of them gets more.') }
            ],
            explain: q('Theo chú thích, cột kẻ sọc là các bạn nữ: cầu lông 14, cờ vua 10. Thêm 2 thì được 14 + 10 + 2 = 26 bạn.', 'In the key, striped bars are girls: badminton 14, chess 10. With 2 more, 14 + 10 + 2 = 26 girls.')
          },
          {
            id: 'm6da-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Nam phát phiếu hỏi các bạn cùng lớp về diện tích của 5 nước lớn nhất thế giới, rồi lấy số được nhiều bạn ghi nhất. Cách làm này sai ở đâu?', 'Nam gives classmates a form asking for the areas of the 5 largest countries, then takes the most common number. What is wrong with this?'),
            options: [
              { text: q('Các bạn chỉ đoán, còn số thật phải tra cứu', 'They only guess; real areas must be looked up'), correct: true, feedback: q('Đúng rồi. Nhiều bạn đoán giống nhau cũng không làm số đó đúng.', 'Right. Many equal guesses do not make a number true.') },
              { text: q('Nam hỏi ít bạn quá, phải hỏi cả trường mới đúng', 'He asked too few; he must ask the whole school'), feedback: q('Hỏi thêm người thì vẫn là những số các bạn nghĩ ra.', 'Asking more people still gives numbers they made up.') },
              { text: q('Nam phải hỏi miệng, không nên dùng phiếu hỏi', 'He should ask aloud instead of using forms'), feedback: q('Hỏi miệng hay hỏi bằng phiếu thì người trả lời vẫn vậy.', 'Aloud or on paper, the same people answer.') },
              { text: q('Nam phải lấy số ở giữa, không lấy số nhiều nhất', 'He should take a middle number, not the top one'), feedback: q('Chọn số nào trong các phiếu cũng chưa chắc đúng với thực tế.', 'No number on the slips is sure to match reality.') }
            ],
            explain: q('Phiếu hỏi hợp với chuyện chỉ các bạn mới biết, như món mình thích. Diện tích một nước đã được đo và công bố, nên tìm trong sách địa lí hay trang web đáng tin.', 'Forms suit things only your classmates know, such as what they like. A country’s area has been measured and published, so look in an atlas or a trusted website.')
          },
          {
            id: 'm6da-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picCounts, alt: q('Bảng số bạn: 6A 31, 6B 27, 6C 35; bên cạnh là một hình người, chú thích một hình là 5 bạn.', 'Table: 6A 31, 6B 27, 6C 35 pupils; beside it one person picture worth 5 pupils.') },
            prompt: q('Con định vẽ biểu đồ tranh cho bảng này, mỗi hình là 5 bạn. Con sẽ gặp khó ở đâu?', 'You plan a pictograph for this table, with 5 pupils per picture. What will be difficult?'),
            options: [
              { text: q('Phải vẽ 1/5 hình và 2/5 hình', 'You must draw 1/5 and 2/5 of a picture'), correct: true, feedback: q('Đúng rồi. Hai mẩu hình ấy khó vẽ và khó đọc.', 'Right. Those two pieces are hard to draw and hard to read.') },
              { text: q('Phải vẽ tất cả tới 93 hình', 'You must draw 93 pictures in all'), feedback: q('Con tính mỗi hình là một bạn rồi. Con xem lại chú thích.', 'You used one picture for each pupil. Look at the key again.') },
              { text: q('Lớp nào cũng phải vẽ nửa hình', 'Every class needs half a picture'), feedback: q('Con thử chia từng số cho 5 xem còn dư mấy.', 'Divide each number by 5 and see what is left over.') }
            ],
            explain: q('31 = 6 · 5 + 1 và 27 = 5 · 5 + 2, còn 35 thì vừa đủ 7 hình. Với những số lẻ thế này, vẽ biểu đồ cột dễ đọc hơn.', '31 = 6 · 5 + 1 and 27 = 5 · 5 + 2, while 35 is exactly 7 pictures. For numbers like these, a bar chart is easier to read.')
          }
        ]
      },

      apply: {
        intro: q('Biểu đồ nói được gì và chưa nói được gì? Con đọc kĩ trước khi kết luận.', 'What can a chart tell you, and what can it not? Read carefully before you conclude.'),
        figure: { svg: picMission, alt: q('Tờ giấy kẻ ô có hai cột vừa vẽ và một cây bút chì.', 'Squared paper with two bars just drawn and a pencil.') },
        mission: q('Hỏi 10 người con quen xem họ thích môn học nào nhất. Ghi vào bảng rồi vẽ biểu đồ cột trên giấy kẻ ô.', 'Ask 10 people you know which school subject they like best. Make a table, then draw a bar chart on squared paper.'),
        questions: [
          {
            id: 'm6da-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picLibrary, alt: q('Biểu đồ cột số sách cho mượn trong tuần 1, 2, 3, 4; trục đứng mỗi vạch là 10 quyển.', 'Bar chart of books lent in weeks 1, 2, 3 and 4; each mark on the axis is 10 books.') },
            prompt: q('Giả sử thư viện trường ghi lại số sách cho mượn như biểu đồ. Chỉ nhìn biểu đồ, con chắc chắn được điều nào?', 'Suppose a school library recorded the books it lent, as in the chart. From the chart alone, what can you be sure of?'),
            options: [
              { text: q('Tuần 5 sẽ cho mượn hơn 60 quyển', 'Week 5 will lend more than 60 books'), feedback: q('Tuần 5 chưa có cột nào. Biểu đồ chỉ ghi những tuần đã qua.', 'Week 5 has no bar yet. The chart shows only past weeks.') },
              { text: q('Tuần 4 hơn tuần 1 đúng 35 quyển', 'Week 4 is exactly 35 books above week 1'), correct: true, feedback: q('Đúng rồi. Điều này đọc được từ hai cột: 60 − 25 = 35.', 'Right. You can read this from two bars: 60 − 25 = 35.') },
              { text: q('Tuần 4 đông vì có thêm sách mới', 'Week 4 was busy because of new books'), feedback: q('Có thể thế, nhưng biểu đồ không ghi lí do.', 'Perhaps, but the chart gives no reason.') }
            ],
            explain: q('Biểu đồ cho biết số của bốn tuần đã ghi. Chuyện tuần sau thế nào và vì sao tăng thì phải thu thập thêm dữ liệu.', 'The chart gives numbers for the four recorded weeks. For next week, or for the reason, you need more data.')
          },
          {
            id: 'm6da-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picSubjects, alt: q('Biểu đồ cột kép số bạn thích Văn và thích Toán ở lớp 6A, 6B, 6C; trục đứng ghi 6, 10, 14.', 'Double bar chart of pupils who like Literature and Maths in 6A, 6B, 6C; the vertical axis shows 6, 10, 14.') },
            prompt: q('Giả sử ba lớp được hỏi thích môn Văn hay môn Toán hơn. Câu nào đúng với biểu đồ?', 'Suppose three classes were asked whether they prefer Literature or Maths. Which sentence fits the chart?'),
            options: [
              { text: q('Lớp 6B: thích Văn gấp 4 lần thích Toán', 'Class 6B: 4 times as many like Literature'), feedback: q('Con so chiều cao hai cột. Con xem trục đứng bắt đầu từ số mấy.', 'You compared the heights. Look at where the vertical axis starts.') },
              { text: q('Lớp 6B: thích Văn hơn thích Toán 6 bạn', 'Class 6B: 6 more pupils like Literature'), correct: true, feedback: q('Đúng rồi. Con đọc số ở trục chứ không so chiều cao.', 'Right. You read the axis instead of comparing heights.') },
              { text: q('Lớp 6B: thích Văn hơn thích Toán 3 bạn', 'Class 6B: 3 more pupils like Literature'), feedback: q('Con đếm số vạch rồi. Con xem mỗi vạch là mấy bạn.', 'You counted the marks. Check how many pupils one mark stands for.') }
            ],
            explain: q('Trục đứng bắt đầu từ 6. Ở lớp 6B, cột Văn tới 14, cột Toán tới 8, hơn nhau 14 − 8 = 6 bạn. Cột trông cao gấp 4 lần chỉ vì phần dưới 6 không được vẽ.', 'The axis starts at 6. In 6B, Literature reaches 14 and Maths 8, a difference of 14 − 8 = 6. One bar looks 4 times as tall only because the part below 6 is not drawn.')
          },
          {
            id: 'm6da-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Con muốn biết các bạn nam và các bạn nữ thích câu lạc bộ nào: Âm nhạc, Mĩ thuật hay Tin học. Con viết 2 câu cho phiếu hỏi, rồi chọn loại biểu đồ để trình bày kết quả.', 'You want to know which club boys and girls like: Music, Art or Computing. Write 2 questions for a form, then choose a type of chart for the results.'),
            points: [
              q('Có một câu để biết người trả lời là nam hay nữ', 'One question tells whether the person is a boy or a girl'),
              q('Có một câu để chọn đúng một câu lạc bộ', 'One question asks for exactly one club'),
              q('Chọn được loại biểu đồ cho so hai nhóm ở từng câu lạc bộ', 'The chart allows two groups to be compared for each club')
            ],
            model: q('Câu 1: Bạn là nam hay nữ? Câu 2: Bạn thích nhất câu lạc bộ nào, chỉ chọn một: Âm nhạc, Mĩ thuật hay Tin học? Con vẽ biểu đồ cột kép: mỗi câu lạc bộ có một cột nam và một cột nữ đứng cạnh nhau.', 'Question 1: Are you a boy or a girl? Question 2: Which club do you like best, choosing only one: Music, Art or Computing? I draw a double bar chart: each club has a boys’ bar next to a girls’ bar.'),
            explain: q('Thiếu câu 1 thì không tách được hai nhóm. Cho chọn nhiều câu lạc bộ thì tổng số lượt chọn sẽ nhiều hơn số bạn, khó kiểm tra lại.', 'Without question 1 you cannot separate the two groups. If people choose several clubs, there are more choices than pupils, which is harder to check.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-data-types', front: q('Dữ liệu thế nào thì gọi là số liệu?', 'When is data called numerical data?'), back: q('Khi nó được ghi bằng số, như 3 kg. Giống mèo hay màu sắc cũng là dữ liệu nhưng không phải số liệu.', 'When it is written as numbers, such as 3 kg. A kind of cat or a colour is data too, but not numerical data.'), figure: { svg: picKinds, alt: q('Thẻ ghi giống và thẻ ghi cân nặng của con mèo.', 'Cards with the cat’s kind and mass.') } },
          { id: 'r-picto', front: q('Đọc biểu đồ tranh, con xem gì trước?', 'What do you check first in a pictograph?'), back: q('Xem chú thích: một hình là bao nhiêu. Nửa hình là một nửa của số đó.', 'The key: what one picture is worth. Half a picture is half of that.'), figure: { svg: picPicto, alt: q('Biểu đồ tranh, một hình là 6 quyển sách.', 'Pictograph, one picture is 6 books.') } },
          { id: 'r-bar', front: q('Vì sao phải xem trục đứng bắt đầu từ số mấy?', 'Why check where the vertical axis starts?'), back: q('Nếu trục không bắt đầu từ 0, cột cao gấp đôi chưa chắc số đã gấp đôi. Con đọc số rồi mới so.', 'If it does not start at 0, a bar twice as tall may not be twice the number. Read the numbers first.'), figure: { svg: picAxis, alt: q('Hai biểu đồ cùng số liệu, trục từ 0 và từ 8.', 'Two charts of the same data, axes from 0 and from 8.') } },
          { id: 'r-double', front: q('Khi nào nên vẽ biểu đồ cột kép?', 'When is a double bar chart useful?'), back: q('Khi muốn so hai nhóm ở từng mục, ví dụ đi bộ và đi xe đạp ở mỗi lớp.', 'When you compare two groups for each item, such as walking and cycling in each class.'), figure: { svg: picDouble, alt: q('Biểu đồ cột kép: đi bộ và xe đạp.', 'Double bar chart: walking and cycling.') } },
          { id: 'r-methods', front: q('Kể bốn cách thu thập dữ liệu.', 'Name four ways to collect data.'), back: q('Hỏi bằng phiếu, quan sát, làm thí nghiệm, tra cứu sách báo hay trang web đáng tin.', 'Ask with a form, watch, do an experiment, look in books or on trusted websites.'), figure: { svg: picCollect, alt: q('Tờ phiếu, con mắt, bình thí nghiệm, quyển sách.', 'A form, an eye, a flask, a book.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
