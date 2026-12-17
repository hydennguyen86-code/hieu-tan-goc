/* m6-data — Thu thập dữ liệu, bảng thống kê và biểu đồ cột
 * (Toán 6 tập hai, Chương IX Bài 38–41, Kết nối tri thức; trang 69–89).
 * Charts use KL.widgets['m6-data/bar-chart-lab'].model so bar heights are strictly proportional from 0.
 * All data, tables, charts and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var M = KL.widgets['m6-data/bar-chart-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', LINE = '#64748b', GRID = '#e2e8f0', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* Bilingual text helper for 360px-wide viewBox (14 * 360 / 340 = 14.82 -> VI >= 16, EN >= 15). */
  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 18;
    var enSz = Math.max(15, Math.round(sz * 0.85));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  function makeBarSvg(opts) {
    var g = M.frame({ w: 360, h: 266, maxV: opts.maxV, step: opts.step, top: 62, zeroY: 200, left: 56, right: 16 });
    var rects = M.barRects(opts.values, g);
    var cols = opts.colors || [BLUE, GREEN, ORANGE, PURPLE];
    var s = T(180, 24, opts.title.vi, opts.title.en, { size: 18, weight: 800 });
    g.ticks.forEach(function (t) {
      if (t.v > 0) s += '<line x1="' + g.x0 + '" y1="' + t.y + '" x2="' + g.x1 + '" y2="' + t.y + '" stroke="' + GRID + '" stroke-width="1.5"/>';
      s += '<text x="' + (g.x0 - 8) + '" y="' + r2(t.y + 6) + '" text-anchor="end" font-size="16" font-weight="700" fill="' + MUTED + '">' + t.v + '</text>';
    });
    s += '<path d="M' + g.x0 + ',' + (g.y0 - 8) + ' V' + g.zeroY + ' H' + g.x1 + '" fill="none" stroke="' + LINE + '" stroke-width="2.5"/>';
    rects.forEach(function (b, i) {
      s += '<rect class="bar" data-v="' + b.v + '" x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="5" fill="' + cols[i % cols.length] + '"/>';
      s += '<text x="' + b.cx + '" y="' + r2(b.y - 6) + '" text-anchor="middle" font-size="17" font-weight="800" fill="' + INK + '">' + b.v + '</text>';
      var lb = opts.labels[i];
      s += T(b.cx, g.zeroY + 24, lb.vi, lb.en, { size: 16, weight: 700 });
    });
    return svgWrap(g.w, g.h, s);
  }

  function makeDoubleBarSvg(opts) {
    var g = M.frame({ w: 360, h: 280, maxV: opts.maxV, step: opts.step, top: 82, zeroY: 212, left: 52, right: 14 });
    var n = opts.labels.length;
    var pitch = (g.x1 - g.x0) / n;
    var bw = Math.min(28, pitch * 0.34);
    var gap = 4;
    var hA = M.barHeights(opts.a, g.scale);
    var hB = M.barHeights(opts.b, g.scale);
    var s = T(180, 22, opts.title.vi, opts.title.en, { size: 18, weight: 800 });
    s += '<rect x="70" y="50" width="16" height="16" rx="3" fill="' + BLUE + '"/>';
    s += T(92, 63, opts.legA.vi, opts.legA.en, { size: 16, anchor: 'start', weight: 700 });
    s += '<rect x="206" y="50" width="16" height="16" rx="3" fill="' + ORANGE + '"/>';
    s += T(228, 63, opts.legB.vi, opts.legB.en, { size: 16, anchor: 'start', weight: 700 });
    g.ticks.forEach(function (t) {
      if (t.v > 0) s += '<line x1="' + g.x0 + '" y1="' + t.y + '" x2="' + g.x1 + '" y2="' + t.y + '" stroke="' + GRID + '" stroke-width="1.5"/>';
      s += '<text x="' + (g.x0 - 8) + '" y="' + r2(t.y + 6) + '" text-anchor="end" font-size="16" font-weight="700" fill="' + MUTED + '">' + t.v + '</text>';
    });
    s += '<path d="M' + g.x0 + ',' + (g.y0 - 6) + ' V' + g.zeroY + ' H' + g.x1 + '" fill="none" stroke="' + LINE + '" stroke-width="2.5"/>';
    opts.labels.forEach(function (lb, i) {
      var cx = r2(g.x0 + i * pitch + pitch / 2);
      var xA = r2(cx - bw - gap / 2), yA = r2(g.zeroY - hA[i]);
      var xB = r2(cx + gap / 2), yB = r2(g.zeroY - hB[i]);
      s += '<rect class="bar-a" data-v="' + opts.a[i] + '" x="' + xA + '" y="' + yA + '" width="' + bw + '" height="' + hA[i] + '" rx="4" fill="' + BLUE + '"/>';
      s += '<text x="' + r2(xA + bw / 2) + '" y="' + r2(yA - 5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + BLUE + '">' + opts.a[i] + '</text>';
      s += '<rect class="bar-b" data-v="' + opts.b[i] + '" x="' + xB + '" y="' + yB + '" width="' + bw + '" height="' + hB[i] + '" rx="4" fill="' + ORANGE + '"/>';
      s += '<text x="' + r2(xB + bw / 2) + '" y="' + r2(yB - 5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">' + opts.b[i] + '</text>';
      s += T(cx, g.zeroY + 24, lb.vi, lb.en, { size: 16, weight: 700 });
    });
    return svgWrap(g.w, g.h, s);
  }

  /* 1. HOOK figure (distinct from all why figures). */
  function picHook() {
    var s = T(180, 26, '35 phiếu khảo sát món sáng', '35 breakfast survey slips', { size: 18, weight: 800 });
    s += '<g transform="translate(24,64) rotate(-7)"><rect width="84" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      T(42, 22, 'Phở', 'Pho', { size: 17 }) + '</g>';
    s += '<g transform="translate(104,76) rotate(6)"><rect width="92" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      T(46, 22, 'Bánh mì', 'Bread', { size: 16 }) + '</g>';
    s += '<g transform="translate(22,124) rotate(5)"><rect width="98" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      T(49, 22, 'Xôi', 'Sticky rice', { size: 16 }) + '</g>';
    s += '<g transform="translate(116,136) rotate(-5)"><rect width="84" height="44" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>' +
      T(42, 22, 'Bún', 'Noodles', { size: 16 }) + '</g>';
    s += '<path d="M214,122 H256" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<path d="M248,114 L258,122 L248,130" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<rect x="268" y="72" width="76" height="100" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += '<text x="306" y="136" text-anchor="middle" font-size="44" font-weight="800" fill="' + BLUE + '">?</text>';
    return svgWrap(360, 204, s);
  }

  function picDataCheck() {
    var s = T(180, 24, 'Phân loại và kiểm tra dữ liệu', 'Classify and check data', { size: 18, weight: 800 });
    s += '<rect x="16" y="56" width="156" height="130" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(94, 80, 'Số liệu', 'Numerical', { size: 17, fill: BLUE });
    s += T(94, 122, 'Cao: 148 cm', 'Height: 148 cm', { size: 16 });
    s += T(94, 160, 'Sĩ số: 35', 'Class: 35', { size: 16 });
    s += '<rect x="188" y="56" width="156" height="130" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(266, 80, 'Bất hợp lí!', 'Unreasonable!', { size: 17, fill: RED });
    s += T(266, 122, 'Lớp 6A: 87 HS', 'Grade 6A: 87', { size: 16, fill: RED });
    s += T(266, 160, 'Thực vật: nấm?', 'Plant: yeast?', { size: 16, fill: RED });
    return svgWrap(360, 206, s);
  }

  function picPictograph() {
    var rows = [
      { lb: q('Đọc sách', 'Reading'), full: 2, half: 0 },
      { lb: q('Cờ vua', 'Chess'), full: 1, half: 1 },
      { lb: q('Đá cầu', 'Shuttle'), full: 3, half: 0 }
    ];
    var s = T(180, 24, 'Biểu đồ tranh (1 hình = 4 bạn)', 'Pictograph (1 icon = 4)', { size: 17, weight: 800 });
    rows.forEach(function (r, idx) {
      var y = 78 + idx * 48;
      s += T(18, y + 6, r.lb.vi, r.lb.en, { size: 16, anchor: 'start' });
      for (var k = 0; k < r.full; k++) {
        s += '<circle cx="' + (156 + k * 42) + '" cy="' + (y + 4) + '" r="14" fill="' + BLUE + '"/>';
      }
      if (r.half) {
        var cx = 156 + r.full * 42;
        s += '<path d="M' + cx + ',' + (y - 10) + ' A14,14 0 0,0 ' + cx + ',' + (y + 18) + ' Z" fill="' + BLUE + '"/>';
        s += '<circle cx="' + cx + '" cy="' + (y + 4) + '" r="14" fill="none" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="4 3"/>';
      }
      s += '<text x="336" y="' + (y + 10) + '" text-anchor="end" font-size="17" font-weight="800" fill="' + INK + '">' + (r.full * 4 + r.half * 2) + '</text>';
    });
    return svgWrap(360, 224, s);
  }

  function picBarChart() {
    return makeBarSvg({
      title: q('Bao lì xì bán ngày đầu', 'Envelopes sold on day 1'),
      values: [32, 24, 36, 28],
      labels: [q('6A', '6A'), q('6B', '6B'), q('6C', '6C'), q('6D', '6D')],
      maxV: 40,
      step: 10
    });
  }

  function picDoubleBar() {
    return makeDoubleBarSvg({
      title: q('Thể thao yêu thích lớp 6A', 'Class 6A favourite sports'),
      legA: q('Nam', 'Boys'),
      legB: q('Nữ', 'Girls'),
      labels: [q('Bóng đá', 'Football'), q('Cầu lông', 'Badminton'), q('Cờ vua', 'Chess')],
      a: [16, 10, 8],
      b: [6, 14, 10],
      maxV: 20,
      step: 5
    });
  }

  function picFlowersPicto() {
    var rows = [
      { lb: q('An', 'An'), full: 2, half: 0 },
      { lb: q('Bình', 'Binh'), full: 2, half: 1 },
      { lb: q('Chi', 'Chi'), full: 4, half: 0 }
    ];
    var s = T(180, 24, 'Số bông hoa (1 hình = 4 bông)', 'Flowers (1 icon = 4)', { size: 17, weight: 800 });
    rows.forEach(function (r, idx) {
      var y = 76 + idx * 48;
      s += T(24, y + 6, r.lb.vi, r.lb.en, { size: 17, anchor: 'start' });
      for (var k = 0; k < r.full; k++) {
        s += '<circle cx="' + (124 + k * 42) + '" cy="' + (y + 2) + '" r="14" fill="' + ORANGE + '"/>';
      }
      if (r.half) {
        var cx = 124 + r.full * 42;
        s += '<path d="M' + cx + ',' + (y - 12) + ' A14,14 0 0,0 ' + cx + ',' + (y + 16) + ' Z" fill="' + ORANGE + '"/>';
        s += '<circle cx="' + cx + '" cy="' + (y + 2) + '" r="14" fill="none" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="4 3"/>';
      }
    });
    return svgWrap(360, 218, s);
  }

  function picStudyBars() {
    return makeBarSvg({
      title: q('Tự học ở nhà (phút)', 'Home study (minutes)'),
      values: [60, 90, 45, 75],
      labels: [q('T2', 'Mon'), q('T3', 'Tue'), q('T4', 'Wed'), q('T5', 'Thu')],
      maxV: 100,
      step: 20
    });
  }

  function picConnectM3() {
    var s = T(180, 24, 'Từ bảng lớp 3 lên cột lớp 6', 'Grade 3 table to Grade 6 bars', { size: 17, weight: 800 });
    s += '<rect x="18" y="64" width="132" height="112" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>';
    s += '<line x1="18" y1="100" x2="150" y2="100" stroke="' + LINE + '" stroke-width="1.5"/>';
    s += '<line x1="86" y1="64" x2="86" y2="176" stroke="' + LINE + '" stroke-width="1.5"/>';
    s += '<text x="52" y="88" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">6A</text>';
    s += '<text x="118" y="88" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">31</text>';
    s += '<text x="52" y="130" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">6B</text>';
    s += '<text x="118" y="130" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">27</text>';
    s += '<text x="52" y="164" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">6C</text>';
    s += '<text x="118" y="164" text-anchor="middle" font-size="16" font-weight="700" fill="' + ORANGE + '">35</text>';
    s += '<path d="M162,120 H194" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M187,113 L196,120 L187,127" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<line x1="208" y1="176" x2="342" y2="176" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += '<rect x="218" y="98" width="28" height="78" rx="4" fill="' + BLUE + '"/>';
    s += '<rect x="260" y="108" width="28" height="68" rx="4" fill="' + GREEN + '"/>';
    s += '<rect x="302" y="88" width="28" height="88" rx="4" fill="' + ORANGE + '"/>';
    s += '<text x="232" y="92" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">31</text>';
    s += '<text x="274" y="102" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">27</text>';
    s += '<text x="316" y="82" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">35</text>';
    return svgWrap(360, 200, s);
  }

  function picLibraryTrend() {
    return makeBarSvg({
      title: q('Sách mượn thư viện (quyển)', 'Library books borrowed'),
      values: [25, 35, 45, 60],
      labels: [q('Tuần 1', 'Wk 1'), q('Tuần 2', 'Wk 2'), q('Tuần 3', 'Wk 3'), q('Tuần 4', 'Wk 4')],
      maxV: 70,
      step: 10
    });
  }

  function picGradesDouble() {
    return makeDoubleBarSvg({
      title: q('Học sinh giỏi Văn và Toán', 'Top marks: Lit vs Math'),
      legA: q('Văn', 'Lit'),
      legB: q('Toán', 'Math'),
      labels: [q('6A', '6A'), q('6B', '6B'), q('6C', '6C')],
      a: [10, 14, 12],
      b: [12, 8, 15],
      maxV: 20,
      step: 5
    });
  }

  function picMap() {
    var rows = [
      { t: q('Thu thập', 'Collect'), n: q('phiếu hỏi, lọc sai', 'surveys, drop errors'), c: BLUE },
      { t: q('Tranh', 'Pictograph'), n: q('1 hình = nhiều đơn vị', '1 icon = many units'), c: GREEN },
      { t: q('Cột đơn', 'Bar chart'), n: q('cao tỉ lệ từ gốc 0', 'heights scaled from 0'), c: ORANGE },
      { t: q('Cột kép', 'Double bar'), n: q('so hai nhóm cạnh nhau', 'compare two groups'), c: PURPLE }
    ];
    var s = T(180, 24, 'Sơ đồ dữ liệu và biểu đồ', 'Data & charts overview', { size: 18, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 60 + i * 56;
      s += '<rect x="14" y="' + y + '" width="332" height="48" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(80, y + 20, r.t.vi, r.t.en, { size: 16, fill: r.c });
      s += T(238, y + 20, r.n.vi, r.n.en, { size: 16, fill: INK });
    });
    return svgWrap(360, 294, s);
  }

  KL.registerLesson({
    id: 'm6-data',
    version: 1,
    minutes: 35,
    summary: q(
      'Làm sao biến 35 phiếu khảo sát lộn xộn thành bảng thống kê và biểu đồ cột nhìn phát thấy ngay?',
      'How do you turn 35 messy survey slips into a table and bar chart you can read at a glance?'
    ),

    terms: [
      { vi: 'dữ liệu, số liệu', en: 'data, numerical data', note: q('thông tin thu được; số liệu là dữ liệu ghi bằng con số đo hoặc đếm', 'collected information; numerical data is recorded as counted or measured numbers') },
      { vi: 'bảng thống kê', en: 'frequency table', note: q('bảng sắp xếp dữ liệu theo từng nhóm kèm số lượng tương ứng', 'a table grouping data by category with each group’s count') },
      { vi: 'biểu đồ tranh', en: 'pictograph', note: q('dùng biểu tượng đại diện cho số lượng; nửa hình ứng với nửa đơn vị', 'uses icons for counts; half an icon stands for half the unit') },
      { vi: 'biểu đồ cột', en: 'bar chart', note: q('các cột chữ nhật rộng bằng nhau, chiều cao tỉ lệ đúng với số liệu', 'equal-width bars whose heights are proportional to the values') },
      { vi: 'biểu đồ cột kép', en: 'double bar chart', note: q('đặt hai cột màu khác nhau cạnh nhau ở mỗi mục để so sánh hai nhóm', 'places two coloured bars side by side per category to compare two groups') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Biểu đồ cột', en: 'Bar charts' }, url: 'https://www.youtube.com/watch?v=Gy1coyDF40E' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Bảng thống kê và biểu đồ tranh', en: 'Tables and picture charts' }, url: 'https://www.youtube.com/watch?v=vIp0oLDgoRY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Dữ liệu và thu thập dữ liệu', en: 'Data and collecting data' }, url: 'https://www.youtube.com/watch?v=YTTuwpZaTlQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Biểu đồ cột và biểu đồ cột kép (tiếng Anh)', 'Bar charts and double bar charts (English)'), url: search('bar graph double bar graph grade 6') }
    ],

    steps: {
      hook: {
        scenario: q('Lớp trưởng thu 35 phiếu ghi món ăn sáng của cả lớp, mỗi phiếu chỉ ghi một chữ như Phở, Bánh mì, Xôi, Bún.',
          'The class monitor collects 35 breakfast slips, each naming Pho, Bread, Sticky rice or Noodles.'),
        figure: { svg: picHook(), alt: q('Bốn phiếu khảo sát món sáng nằm lộn xộn bên trái, mũi tên chỉ sang khung dấu hỏi bên phải.', 'Four scattered breakfast slips on the left with an arrow to a question-mark box on the right.') },
        text: q('Muốn biết món nào đông bạn chọn nhất chỉ trong 2 giây, cách nào gọn nhất?', 'To spot the top choice in 2 seconds, what works best?'),
        prompt: q('Nên xử lí 35 phiếu đó thế nào?', 'How should we handle those 35 slips?'),
        options: [
          { text: q('Đọc lần lượt từng phiếu từ đầu đến cuối', 'Read every slip one by one') },
          { text: q('Kiểm đếm thành bảng rồi vẽ biểu đồ cột', 'Tally into a table and draw a bar chart') },
          { text: q('Ghi tên cả 35 bạn thành một đoạn văn dài', 'Write all 35 answers in a long paragraph') }
        ],
        answer: 1,
        reveal: q('Kiểm đếm vào bảng giúp không sót phiếu nào, còn biểu đồ cột biến con số thành chiều cao để mắt so sánh ngay lập tức.',
          'Tallying into a table prevents missed slips, and a bar chart turns numbers into heights your eyes compare instantly.')
      },

      explore: {
        intro: q('Dựng biểu đồ cột khớp bảng số sách đọc của 4 tổ, rồi tìm tổ đọc nhiều hơn Tổ 4 đúng 12 quyển.',
          'Build a bar chart to match the 4-group reading table, then find the group with 12 more books than Group 4.'),
        widget: 'm6-data/bar-chart-lab',
        tasks: [
          { id: 'build-bars', auto: true, text: q('Chỉnh cả 4 cột khớp bảng (12, 20, 16, 8) rồi bấm Kiểm tra.', 'Match all 4 bars to the table (12, 20, 16, 8) and press Check.') },
          { id: 'read-diff', auto: true, text: q('Chọn đúng tổ đọc nhiều hơn Tổ 4 đúng 12 quyển.', 'Pick the group that read exactly 12 more books than Group 4.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ phiếu khảo sát đến biểu đồ cột kép', 'From survey slips to double bar charts'),
            items: [
              {
                svg: picDataCheck(),
                alt: q('Hai thẻ: Số liệu (Cao 148 cm, Sĩ số 35) và Bất hợp lí (Lớp 6A 87 học sinh, Thực vật là nấm).', 'Two cards: Numerical data (Height 148 cm, Class 35) and Unreasonable (Grade 6A 87 students, Plant yeast).'),
                text: q('Thu thập bằng phiếu hỏi, quan sát hay tra cứu, rồi lọc bỏ dữ liệu bất hợp lí.', 'Collect via surveys, observation or records, then drop unreasonable values.')
              },
              {
                svg: picPictograph(),
                alt: q('Biểu đồ tranh 3 hoạt động, 1 hình tròn bằng 4 bạn, nửa hình bằng 2 bạn.', 'Pictograph of 3 activities: 1 circle equals 4 students, half a circle equals 2.'),
                text: q('Biểu đồ tranh dùng biểu tượng đại diện nhiều đơn vị; nửa hình bằng một nửa.', 'A pictograph uses icons for groups of units; half an icon is half the unit.')
              },
              {
                svg: picBarChart(),
                alt: q('Biểu đồ cột số bao lì xì bán ngày đầu: 6A 32, 6B 24, 6C 36, 6D 28.', 'Bar chart of envelopes sold on day 1: 6A 32, 6B 24, 6C 36, 6D 28.'),
                text: q('Biểu đồ cột vẽ các cột rộng bằng nhau, chiều cao tỉ lệ đúng từ gốc 0.', 'A bar chart draws equal-width bars with heights scaled accurately from 0.')
              },
              {
                svg: picDoubleBar(),
                alt: q('Biểu đồ cột kép Nam và Nữ lớp 6A theo 3 môn: Bóng đá 16 và 6, Cầu lông 10 và 14, Cờ vua 8 và 10.', 'Double bar chart of Class 6A boys and girls across 3 sports: Football 16/6, Badminton 10/14, Chess 8/10.'),
                text: q('Biểu đồ cột kép đặt hai cột màu khác nhau cạnh nhau để so ngay hai nhóm.', 'A double bar chart places two coloured bars side by side to compare two groups.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Luôn kiểm tra hai việc trước khi vẽ: số liệu có hợp lí với thực tế không, và trục đứng có chia đều từ gốc 0 không.',
              'Always check two things first: does the data fit reality, and is the vertical axis scaled evenly from 0?')
          },
          {
            type: 'check',
            question: {
              id: 'm6da-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Lớp 6A có đúng 30 học sinh. Bảng cỡ giày ghi: cỡ 36 có 10 bạn, cỡ 37 có 15 bạn, cỡ 38 có 13 bạn. Điểm bất hợp lí là gì?',
                'Class 6A has 30 students. A shoe-size table lists 10 for size 36, 15 for size 37, and 13 for size 38. What is unreasonable?'),
              figure: { svg: picDataCheck(), alt: q('Thẻ kiểm tra tính hợp lí của dữ liệu.', 'Card showing data validity checks.') },
              options: [
                { text: q('Tổng lượt ghi là 38, vượt quá sĩ số 30', 'Total counts equal 38, exceeding 30'), correct: true, feedback: q('Đúng: 10 + 15 + 13 = 38 > 30, vượt sĩ số lớp.', 'Right: 10 + 15 + 13 = 38 > 30, exceeding the class size.') },
                { text: q('Không có bạn nào đi cỡ 35', 'Nobody wears size 35'), feedback: q('Cỡ 35 có 0 bạn hoàn toàn bình thường trong thực tế.', 'Having 0 students at size 35 is completely normal.') },
                { text: q('Mọi giá trị đều là số tự nhiên', 'Every count is a whole number'), feedback: q('Đếm số bạn dĩ nhiên phải ra số tự nhiên.', 'Counting students naturally produces whole numbers.') }
              ],
              explain: q('Mỗi học sinh chỉ đi một cỡ giày nên tổng các lượt ghi phải bằng đúng sĩ số 30.', 'Each student has one shoe size, so counts must sum to 30.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt 4 bước: Thu thập, Biểu đồ tranh, Cột đơn, Cột kép.', 'Overview map of 4 topics: Collect, Pictograph, Bar chart, Double bar.') },
        keyPoints: [
          { svg: picDataCheck(), alt: q('Kiểm tra dữ liệu.', 'Checking data.'), text: q('Số liệu ghi bằng số; luôn lọc dữ liệu bất hợp lí.', 'Numerical data uses numbers; drop unreasonable values.') },
          { svg: picPictograph(), alt: q('Biểu đồ tranh.', 'Pictograph.'), text: q('Biểu đồ tranh: nửa biểu tượng bằng nửa đơn vị.', 'Pictograph: half an icon equals half the unit.') },
          { svg: picBarChart(), alt: q('Biểu đồ cột.', 'Bar chart.'), text: q('Biểu đồ cột: cột rộng đều, cao đúng tỉ lệ.', 'Bar chart: equal widths, proportional heights.') },
          { svg: picDoubleBar(), alt: q('Biểu đồ cột kép.', 'Double bar chart.'), text: q('Biểu đồ cột kép so nhanh hai nhóm ở mỗi mục.', 'Double bar charts compare two groups per category.') }
        ],
        links: [
          { lesson: 'm3-data-tables', note: q('Ôn lại cách lập bảng số liệu và đọc biểu đồ tranh đơn giản từ lớp 3.', 'Review data tables and simple pictographs from Grade 3.') },
          { lesson: 'm7-data', note: q('Lớp 7 mở rộng sang biểu đồ hình quạt tròn và biểu đồ đoạn thẳng.', 'Grade 7 extends this to pie charts and line graphs.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6da-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong bốn thông tin thu thập từ học sinh lớp 6 sau đây, thông tin nào là số liệu?',
              'Among these four items collected from Grade 6 students, which one is numerical data?'),
            options: [
              { text: q('Cân nặng tính theo ki-lô-gam', 'Weight measured in kilograms'), correct: true, feedback: q('Đúng: cân nặng ghi bằng con số đo được.', 'Right: weight is recorded as measured numbers.') },
              { text: q('Tên tỉnh quê quán của học sinh', 'Home province name'), feedback: q('Tên tỉnh là chữ, không phải số liệu.', 'Province names are words, not numerical data.') },
              { text: q('Môn thể thao yêu thích nhất', 'Favourite sport'), feedback: q('Tên môn thể thao là chữ, không phải số liệu.', 'Sport names are words, not numbers.') },
              { text: q('Xếp loại hạnh kiểm học kì I', 'Term 1 conduct rating'), feedback: q('Tốt, Khá, Đạt là mức đánh giá bằng chữ.', 'Good, Fair, Pass are word ratings.') }
            ],
            explain: q('Số liệu là dữ liệu được biểu diễn bằng các con số đo hoặc đếm được.', 'Numerical data consists of measured or counted numbers.')
          },
          {
            id: 'm6da-p2',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picFlowersPicto(), alt: q('Biểu đồ tranh số bông hoa: An 2 hình tròn, Bình 2 hình tròn và 1 nửa hình, Chi 4 hình tròn; 1 hình bằng 4 bông.', 'Flower pictograph: An 2 circles, Binh 2.5 circles, Chi 4 circles; 1 circle = 4 flowers.') },
            prompt: q('Quan sát biểu đồ tranh số bông hoa (mỗi hình tròn ứng với 4 bông). Bạn Bình làm được bao nhiêu bông?',
              'Look at the flower pictograph (each circle = 4 flowers). How many flowers did Binh make?'),
            options: [
              { text: q('8 bông', '8 flowers'), feedback: q('8 bông là của 2 hình tròn đầy (An); Bình còn thêm 1 nửa hình nữa.', '8 is 2 full circles (An); Binh also has a half circle.') },
              { text: q('10 bông', '10 flowers'), correct: true, feedback: q('Đúng: 2 × 4 + 2 = 10 bông hoa.', 'Right: 2 × 4 + 2 = 10 flowers.') },
              { text: q('12 bông', '12 flowers'), feedback: q('12 bông ứng với 3 hình tròn đầy; Bình chỉ có 2,5 hình.', '12 is 3 full circles; Binh has 2.5 circles.') },
              { text: q('16 bông', '16 flowers'), feedback: q('16 bông là của Chi (4 hình tròn đầy).', '16 belongs to Chi (4 full circles).') }
            ],
            explain: q('Mỗi hình đầy là 4 bông, nửa hình là 2 bông → Bình có 2 × 4 + 2 = 10 bông.', 'Each full icon is 4 and half is 2 → Binh has 2 × 4 + 2 = 10.')
          },
          {
            id: 'm6da-p3',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picStudyBars(), alt: q('Biểu đồ cột thời gian tự học: T2 60 phút, T3 90 phút, T4 45 phút, T5 75 phút.', 'Home study bar chart: Mon 60, Tue 90, Wed 45, Thu 75 minutes.') },
            prompt: q('Nhìn biểu đồ cột thời gian tự học của An từ Thứ Hai đến Thứ Năm. Tổng thời gian tự học trong 4 ngày đó là bao nhiêu?',
              'Look at An’s home study bar chart from Mon to Thu. What is the total study time across those 4 days?'),
            options: [
              { text: q('240 phút', '240 minutes'), feedback: q('Kiểm tra lại phép cộng: 60 + 90 = 150; 45 + 75 = 120.', 'Recheck the sum: 60 + 90 = 150 and 45 + 75 = 120.') },
              { text: q('255 phút', '255 minutes'), feedback: q('Gần đúng, con bị thiếu 15 phút khi cộng 45 + 75.', 'Close — you dropped 15 minutes when adding 45 + 75.') },
              { text: q('270 phút', '270 minutes'), correct: true, feedback: q('Đúng: 60 + 90 + 45 + 75 = 270 phút.', 'Right: 60 + 90 + 45 + 75 = 270 minutes.') },
              { text: q('285 phút', '285 minutes'), feedback: q('Con cộng dư 15 phút. Cộng lại: 150 + 120 = 270.', 'You added 15 extra. Recalculate: 150 + 120 = 270.') }
            ],
            explain: q('Cộng chiều cao cả bốn cột: 60 + 90 + 45 + 75 = 270 phút.', 'Add all four bar values: 60 + 90 + 45 + 75 = 270 minutes.')
          },
          {
            id: 'm6da-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picDoubleBar(), alt: q('Biểu đồ cột kép thể thao lớp 6A: Nam xanh (16, 10, 8), Nữ cam (6, 14, 10).', 'Double bar chart of Class 6A sports: Boys blue (16, 10, 8), Girls orange (6, 14, 10).') },
            prompt: q('Nếu có thêm 2 bạn nữ đăng kí môn Cờ vua trong biểu đồ cột kép lớp 6A, tổng số bạn nữ thích Cầu lông và Cờ vua sẽ là bao nhiêu?',
              'If 2 more girls join Chess in the Class 6A double bar chart, how many girls in total prefer Badminton and Chess?'),
            options: [
              { text: q('18 bạn', '18 students'), feedback: q('18 là tổng của Nam (10 + 8), chưa phải cột màu cam của Nữ.', '18 is the boys’ total (10 + 8), not the orange girls’ bars.') },
              { text: q('24 bạn', '24 students'), feedback: q('24 là tổng ban đầu (14 + 10), chưa cộng thêm 2 bạn mới.', '24 is the initial total (14 + 10) before adding 2 more girls.') },
              { text: q('26 bạn', '26 students'), correct: true, feedback: q('Đúng: ban đầu 14 + 10 = 24, thêm 2 bạn thành 26 bạn nữ.', 'Right: initially 14 + 10 = 24, plus 2 makes 26 girls.') },
              { text: q('28 bạn', '28 students'), feedback: q('Con cộng thêm tới 4 bạn. Tính lại: 14 + 10 + 2 = 26.', 'You added 4 extra. Recalculate: 14 + 10 + 2 = 26.') }
            ],
            explain: q('Đọc cột cam (Nữ): Cầu lông 14, Cờ vua 10; thêm 2 bạn nữa được 14 + 10 + 2 = 26 bạn.', 'Orange bars (Girls): Badminton 14, Chess 10; adding 2 gives 14 + 10 + 2 = 26.')
          },
          {
            id: 'm6da-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Nam muốn biết diện tích 5 quốc gia lớn nhất thế giới nên định phát phiếu hỏi cho bạn cùng lớp. Cách làm của Nam chưa hợp lí vì sao?',
              'Nam wants the areas of the 5 largest countries and plans to survey classmates. Why is his method flawed?'),
            options: [
              { text: q('Diện tích là số liệu chuẩn, cần tra cứu nguồn tin cậy', 'Country areas are official facts that require reliable records'), correct: true, feedback: q('Đúng: số liệu địa lí cần tra cứu sách địa lí hoặc niên giám thay vì hỏi ý kiến.', 'Right: geographic areas should be looked up in an atlas or official yearbook.') },
              { text: q('Phiếu hỏi chỉ dùng cho môn Toán', 'Surveys only work for Math'), feedback: q('Phiếu hỏi dùng tốt khi khảo sát sở thích hoặc ý kiến học sinh.', 'Surveys work well for student preferences and opinions.') },
              { text: q('Cần tự ra ngoài thực địa đo diện tích', 'He should measure each country outdoors'), feedback: q('Không ai tự đi đo diện tích cả năm quốc gia ngoài thực địa.', 'Nobody can personally measure five entire countries.') },
              { text: q('Phải vẽ biểu đồ cột trước khi hỏi', 'He must draw a bar chart first'), feedback: q('Phải có dữ liệu đúng trước rồi mới vẽ biểu đồ.', 'You need accurate data before drawing any chart.') }
            ],
            explain: q('Với số liệu đã được đo đạc và công bố chính thức, cách thu thập đúng là tra cứu từ nguồn có sẵn.', 'For officially published facts, the right method is looking up reliable existing records.')
          },
          {
            id: 'm6da-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectM3(), alt: q('Bảng lớp 3 gồm 6A 31, 6B 27, 6C 35 chuyển mũi tên sang ba cột cao đúng tỉ lệ.', 'Grade 3 table (6A 31, 6B 27, 6C 35) with an arrow to three proportional bars.') },
            prompt: q('Từ bảng số liệu quen thuộc ở lớp 3 (6A: 31, 6B: 27, 6C: 35), vì sao lớp 6 nên vẽ biểu đồ cột thay vì biểu đồ tranh?',
              'From a Grade 3 data table (6A: 31, 6B: 27, 6C: 35), why draw a bar chart instead of a pictograph in Grade 6?'),
            options: [
              { text: q('Số lẻ như 27 hay 31 khó chia tròn theo một biểu tượng tranh', 'Values like 27 or 31 do not split neatly into picture icons'), correct: true, feedback: q('Đúng: vẽ phần lẻ của hình tranh rất khó chính xác, còn cột trên trục số biểu diễn gọn.', 'Right: drawing fractional icons is awkward, while bars on an axis show exact values.') },
              { text: q('Biểu đồ cột không cần trục số', 'Bar charts do not need a number axis'), feedback: q('Biểu đồ cột luôn cần trục đứng chia vạch số đều nhau.', 'Bar charts always need an evenly scaled vertical axis.') },
              { text: q('Biểu đồ tranh không dùng được cho lớp học', 'Pictographs cannot be used for classes'), feedback: q('Biểu đồ tranh vẫn dùng tốt khi số liệu chia hết cho đơn vị biểu tượng.', 'Pictographs work fine when values are clean multiples of the icon.') }
            ],
            explain: q('Khi số liệu lẻ hoặc lớn (như 27, 31, 35), biểu đồ cột chính xác và dễ so sánh hơn biểu đồ tranh.', 'For odd or large counts like 27, 31, 35, bar charts are cleaner and more accurate than pictographs.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng biểu đồ cột và cột kép để đọc xu hướng, tìm chênh lệch lớn nhất và lập phiếu khảo sát thực tế.',
          'Use single and double bar charts to spot trends, find the biggest gap, and design a real survey.'),
        figure: { svg: picLibraryTrend(), alt: q('Biểu đồ cột sách mượn thư viện qua 4 tuần: 25, 35, 45, 60 quyển.', 'Bar chart of library books borrowed across 4 weeks: 25, 35, 45, 60.') },
        mission: q('Khảo sát nhanh 10 bạn về môn học yêu thích, lập bảng thống kê rồi tự vẽ biểu đồ cột trên giấy kẻ ô li.',
          'Survey 10 classmates on their favourite subject, build a table, and draw a bar chart on grid paper.'),
        questions: [
          {
            id: 'm6da-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picLibraryTrend(), alt: q('Biểu đồ cột sách mượn thư viện qua 4 tuần: 25, 35, 45, 60.', 'Library books bar chart: 25, 35, 45, 60.') },
            prompt: q('Biểu đồ cột cho biết số sách mượn ở thư viện qua 4 tuần. Nhận xét nào đúng về xu hướng và mức thay đổi từ Tuần 1 đến Tuần 4?',
              'The bar chart shows library books borrowed over 4 weeks. Which statement describes the trend and change from Week 1 to Week 4?'),
            options: [
              { text: q('Giảm đều, chênh nhau 30 quyển', 'Falls steadily, differing by 30'), feedback: q('Các cột cao dần từ trái sang phải, tức là đang tăng chứ không giảm.', 'The bars grow taller from left to right, so the trend is rising.') },
              { text: q('Tăng liên tục, thêm 35 quyển', 'Rises continuously, up by 35 books'), correct: true, feedback: q('Đúng: 25 → 35 → 45 → 60 tăng liên tục, và 60 − 25 = 35 quyển.', 'Right: 25 → 35 → 45 → 60 rises every week, and 60 − 25 = 35 books.') },
              { text: q('Không đổi qua các tuần', 'Stays flat across the weeks'), feedback: q('Mỗi tuần cột sau đều cao hơn cột trước.', 'Every week’s bar is taller than the week before.') }
            ],
            explain: q('Nhìn độ cao các cột tăng dần (25, 35, 45, 60) và tính hiệu 60 − 25 = 35 quyển.', 'The bars rise steadily (25, 35, 45, 60) and the total increase is 60 − 25 = 35.')
          },
          {
            id: 'm6da-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picGradesDouble(), alt: q('Biểu đồ cột kép học sinh giỏi Văn (xanh) và Toán (cam): 6A 10 và 12, 6B 14 và 8, 6C 12 và 15.', 'Double bar chart of top marks in Lit (blue) and Math (orange): 6A 10/12, 6B 14/8, 6C 12/15.') },
            prompt: q('Quan sát biểu đồ cột kép học sinh giỏi Văn và Toán của ba lớp. Lớp nào có độ chênh lệch giữa hai môn lớn nhất?',
              'Look at the Lit vs Math double bar chart for three classes. Which class has the biggest gap between the two subjects?'),
            options: [
              { text: q('Lớp 6A, chênh 2 bạn', 'Class 6A, gap of 2'), feedback: q('6A chỉ chênh |10 − 12| = 2 bạn; hãy nhìn cặp cột chênh nhau rõ nhất.', '6A has a gap of only 2; look for the pair with the largest height gap.') },
              { text: q('Lớp 6B, chênh 6 bạn', 'Class 6B, gap of 6'), correct: true, feedback: q('Đúng: 6B chênh 14 − 8 = 6 bạn, lớn hơn 6A (2) và 6C (3).', 'Right: 6B has a gap of 14 − 8 = 6, larger than 6A (2) and 6C (3).') },
              { text: q('Lớp 6C, chênh 3 bạn', 'Class 6C, gap of 3'), feedback: q('6C chênh 15 − 12 = 3 bạn, vẫn nhỏ hơn độ chênh 6 bạn của lớp 6B.', '6C’s gap is 3, smaller than 6B’s gap of 6.') }
            ],
            explain: q('Tính hiệu hai cột từng lớp: 6A = 2, 6B = 6, 6C = 3 → lớn nhất là lớp 6B (6 bạn).', 'Gaps per class: 6A = 2, 6B = 6, 6C = 3 → Class 6B is largest at 6.')
          },
          {
            id: 'm6da-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Em muốn khảo sát bạn nam và bạn nữ lớp mình thích CLB nào nhất (Âm nhạc, Mỹ thuật, Tin học). Hãy viết 2 câu ngắn cho phiếu hỏi và nêu loại biểu đồ phù hợp nhất.',
              'You want to survey which club boys and girls prefer (Music, Art, Coding). Write 2 short survey items and name the best chart type.'),
            points: [
              q('Phiếu hỏi có câu xác định giới tính (Nam / Nữ)', 'Survey asks for gender (Boy / Girl)'),
              q('Phiếu hỏi có câu chọn 1 trong 3 CLB (Âm nhạc, Mỹ thuật, Tin học)', 'Survey asks to pick 1 of the 3 clubs'),
              q('Chọn biểu đồ cột kép để so sánh Nam và Nữ cạnh nhau ở từng CLB', 'Chooses a double bar chart to compare boys and girls side by side per club')
            ],
            model: q('Câu 1: Bạn là Nam hay Nữ? Câu 2: Chọn 1 CLB yêu thích nhất (Âm nhạc / Mỹ thuật / Tin học). Em chọn biểu đồ cột kép để đặt hai cột Nam và Nữ cạnh nhau ở mỗi CLB, nhìn rõ ngay sự khác biệt.',
              'Q1: Boy or Girl? Q2: Pick 1 favourite club (Music / Art / Coding). I choose a double bar chart to place boys and girls side by side for each club.'),
            explain: q('Phiếu hỏi ngắn, rõ lựa chọn giúp kiểm đếm nhanh; biểu đồ cột kép phù hợp nhất khi so sánh hai nhóm song song.', 'Clear options make tallying fast; a double bar chart best compares two groups side by side.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-data-types', front: q('Số liệu khác dữ liệu không phải số ở điểm nào?', 'How does numerical data differ from non-numerical data?'), back: q('Số liệu ghi bằng con số đo hoặc đếm được (chiều cao, sĩ số); dữ liệu không phải số ghi bằng chữ (quê quán, môn yêu thích).', 'Numerical data uses counted or measured numbers; non-numerical data uses words or labels.'), figure: { svg: picDataCheck(), alt: q('Phân loại số liệu và dữ liệu bất hợp lí.', 'Numerical data and validity check.') } },
          { id: 'r-picto', front: q('Trong biểu đồ tranh, nửa biểu tượng có ý nghĩa gì?', 'What does half an icon mean in a pictograph?'), back: q('Ứng với một nửa giá trị của một biểu tượng đầy (nếu 1 hình = 4 bạn thì nửa hình = 2 bạn).', 'It stands for half a full icon’s value (if 1 icon = 4, half = 2).'), figure: { svg: picPictograph(), alt: q('Biểu đồ tranh 1 hình bằng 4 bạn.', 'Pictograph with 1 icon = 4.') } },
          { id: 'r-bar', front: q('Khi vẽ biểu đồ cột cần chú ý hai quy tắc nào?', 'What two rules matter when drawing a bar chart?'), back: q('Các cột có bề rộng bằng nhau và chiều cao tỉ lệ đúng theo vạch chia đều từ gốc 0.', 'Bars have equal widths and heights strictly proportional to an evenly spaced axis from 0.'), figure: { svg: picBarChart(), alt: q('Biểu đồ cột bao lì xì 4 lớp.', 'Bar chart of 4 classes.') } },
          { id: 'r-double', front: q('Khi nào nên dùng biểu đồ cột kép?', 'When should you use a double bar chart?'), back: q('Khi cần so sánh trực tiếp hai nhóm số liệu trên cùng các danh mục (như Nam và Nữ ở từng môn).', 'When comparing two datasets side by side across the same categories (e.g. boys vs girls).'), figure: { svg: picDoubleBar(), alt: q('Biểu đồ cột kép Nam và Nữ.', 'Double bar chart of boys and girls.') } },
          { id: 'r-methods', front: q('Bốn cách thu thập dữ liệu thường gặp là gì?', 'What are four common ways to collect data?'), back: q('Quan sát, làm thí nghiệm, lập phiếu hỏi và thu thập từ nguồn có sẵn (sách, trang web uy tín).', 'Observation, experiments, surveys/questionnaires, and reliable existing records.'), figure: { svg: picMap(), alt: q('Sơ đồ thu thập và biểu diễn dữ liệu.', 'Data collection and charts map.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
