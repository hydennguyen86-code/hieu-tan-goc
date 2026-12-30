(function (root) {
  'use strict';

  var KL = root.KL, T = KL.svg.t;

  function b(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, feedbackVi, feedbackEn, correct) {
    var choice = { text: b(vi, en), feedback: b(feedbackVi, feedbackEn) };
    if (correct) choice.correct = true;
    return choice;
  }
  function q(id, kind, vi, en, options, whyVi, whyEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: b(vi, en), options: options, explain: b(whyVi, whyEn) };
  }
  function card(id, vi, en, backVi, backEn) {
    return { id: id, front: b(vi, en), back: b(backVi, backEn) };
  }

  var sample = [
    [b('Táo', 'Apples'), 4, 2], [b('Chuối', 'Bananas'), 2, 5], [b('Cam', 'Oranges'), 3, 3]
  ];
  var reading = [
    [b('Truyện chữ', 'Storybooks'), 2, 5], [b('Sách ảnh', 'Picture books'), 4, 1], [b('Truyện tranh', 'Comics'), 3, 3]
  ];

  function tableFigure(rows, title, columns, highlight) {
    var options = { size: 22, fill: '#172554', weight: 700 };
    var boxes = '<rect x="12" y="66" width="376" height="248" rx="14" fill="#fff" stroke="#64748b" stroke-width="2"/>';
    if (highlight) {
      boxes += '<rect x="13" y="128" width="374" height="62" fill="#eff6ff"/>' +
        '<rect x="173" y="67" width="107" height="246" fill="#dbeafe" opacity=".7"/>' +
        '<rect x="176" y="131" width="101" height="56" rx="8" fill="#bfdbfe" stroke="#1e40af" stroke-width="3"/>';
    }
    var grid = '<path d="M172 67V313 M280 67V313 M13 128H387 M13 190H387 M13 252H387" stroke="#64748b" stroke-width="1.5" fill="none"/>';
    return '<svg viewBox="0 0 400 328" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="400" height="328" fill="#f8fafc"/>' + boxes + grid +
      T(200, 28, title.vi, title.en, options) +
      T(226, 92, columns[0].vi, columns[0].en, options) + T(334, 92, columns[1].vi, columns[1].en, options) +
      rows.map(function (row, index) {
        var y = 154 + 62 * index;
        return T(92, y, row[0].vi, row[0].en, options) +
          T(226, y + 8, String(row[1]), String(row[1]), options) +
          T(334, y + 8, String(row[2]), String(row[2]), options);
      }).join('') + '</svg>';
  }

  /* tally marks drawn as SVG: groups of five (4 bars + a diagonal) then single bars */
  function marks(x, y, n) {
    var out = '', g, i, m = { fives: Math.floor(n / 5), ones: n % 5 }, ink = '#172554';
    function bar(px) { return '<line x1="' + px + '" y1="' + y + '" x2="' + px + '" y2="' + (y + 30) + '" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>'; }
    for (g = 0; g < m.fives; g++) {
      for (i = 0; i < 4; i++) out += bar(x + i * 11);
      out += '<line x1="' + (x - 7) + '" y1="' + (y + 25) + '" x2="' + (x + 40) + '" y2="' + (y + 6) + '" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>';
      x += 62;
    }
    for (i = 0; i < m.ones; i++) out += bar(x + i * 11);
    return out;
  }
  function tallyFigure(title, rows) {
    var options = { size: 22, fill: '#172554', weight: 700 };
    var h = 86 + rows.length * 60;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" fill="#f8fafc"/>' +
      '<rect x="12" y="64" width="376" height="' + (rows.length * 60 + 8) + '" rx="14" fill="#fff" stroke="#64748b" stroke-width="2"/>' +
      T(200, 28, title.vi, title.en, options) +
      rows.map(function (row, i) {
        var y = 74 + i * 60;
        return T(84, y + 22, row[0].vi, row[0].en, options) + marks(166, y + 8, row[1]) +
          (row[2] ? T(354, y + 28, String(row[1]), String(row[1]), { size: 24, fill: '#1e40af', weight: 800 }) : '');
      }).join('') + '</svg>';
  }

  var fruitTitle = b('Quả bán ở sạp cô Ba', 'Fruit sold at Co Ba\'s stall');
  var fruitTimes = [b('Sáng', 'Morning'), b('Chiều', 'Afternoon')];
  var fruitAlt = b('Sáng rồi chiều. Táo: 4, 2. Chuối: 2, 5. Cam: 3, 3.',
    'Morning then afternoon. Apples: 4, 2. Bananas: 2, 5. Oranges: 3, 3.');
  var fruitFigure = { svg: tableFigure(sample, fruitTitle, fruitTimes, false), alt: fruitAlt };
  var gardenFigure = { svg: tableFigure(reading, b('Sách đã mượn', 'Books borrowed'), [b('Thứ Hai', 'Monday'), b('Thứ Ba', 'Tuesday')], false),
    alt: b('Thứ Hai rồi thứ Ba. Truyện chữ: 2, 5. Sách ảnh: 4, 1. Truyện tranh: 3, 3.',
      'Monday then Tuesday. Storybooks: 2, 5. Picture books: 4, 1. Comics: 3, 3.') };
  var tallyIntro = { svg: tallyFigure(b('Khay quả buổi sáng', 'Morning fruit tray'), [[b('Táo', 'Apples'), 4, true], [b('Chuối', 'Bananas'), 2, true], [b('Cam', 'Oranges'), 3, true]]),
    alt: b('Bảng vạch: Táo bốn vạch, Chuối hai vạch, Cam ba vạch.', 'Tally chart: Apples four marks, Bananas two marks, Oranges three marks.') };
  var tallySeven = { svg: tallyFigure(b('Đếm bút chì', 'Counting pencils'), [[b('Bút chì', 'Pencils'), 7, false]]),
    alt: b('Một nhóm năm vạch có gạch chéo và thêm hai vạch.', 'One group of five marks with a diagonal, plus two more marks.') };
  var dishFigure = { svg: tallyFigure(b('Lớp bình chọn món ăn trưa', 'Class vote: favourite lunch'), [[b('Phở', 'Pho'), 7, true], [b('Cơm tấm', 'Broken rice'), 5, true], [b('Bún riêu', 'Crab noodle soup'), 3, true], [b('Hủ tiếu', 'Hu tieu noodles'), 5, true]]),
    alt: b('Phở 7 phiếu, Cơm tấm 5 phiếu, Bún riêu 3 phiếu, Hủ tiếu 5 phiếu.', 'Pho 7 votes, Broken rice 5 votes, Crab noodle soup 3 votes, Hu tieu 5 votes.') };

  /* ---------- Picture-first kit (SPEC §21): 400×220 cards, fruit drawn as pictures, numbers big ---------- */
  var INK = '#172554', BLUE = '#1e40af', AMBER = '#b45309', GREEN = '#15803d', RED = '#dc2626', MUTED = '#64748b';
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function apple(x, y, r) {
    return '<path d="M' + x + ',' + (y - r + 3) + ' L' + (x + 2) + ',' + (y - r - 5) + '" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="' + (x + 8) + '" cy="' + (y - r - 3) + '" rx="6" ry="3" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>' +
      '<circle cx="' + x + '" cy="' + (y + 1) + '" r="' + r + '" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>';
  }
  function banana(x, y, r) {
    return '<path d="M' + (x - r * 1.2) + ',' + (y - r * 0.5) + ' Q' + x + ',' + (y + r * 1.5) + ' ' + (x + r * 1.2) + ',' + (y - r * 0.8) + ' Q' + x + ',' + (y + r * 0.5) + ' ' + (x - r * 1.2) + ',' + (y - r * 0.5) + ' Z" fill="#facc15" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function orange(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/><circle cx="' + x + '" cy="' + (y - r + 4) + '" r="2.5" fill="#15803d"/>';
  }
  var FRUIT = [apple, banana, orange], DATA = [[4, 2], [2, 5], [3, 3]];
  var NUM = { size: 26, weight: 800, fill: INK };
  /* The fruit-stall table as a picture. o.row / o.col: highlight one row / column; o.cell: [row, col] gets a ring;
   * o.totals: adds a total row (sum of each column); o.more: a ">" between the two cells of the highlighted row. */
  function table(o) {
    o = o || {};
    var X = [40, 140, 260, 380], top = o.totals ? 8 : 14, hh = o.totals ? 52 : 52, rh = o.totals ? 38 : 46, i, j;
    var Y = [top, top + hh, top + hh + rh, top + hh + 2 * rh, top + hh + 3 * rh], bottom = o.totals ? Y[4] + 50 : Y[4];
    var s = '<rect x="40" y="' + top + '" width="340" height="' + (bottom - top) + '" rx="10" fill="#fff" stroke="#64748b" stroke-width="2"/>';
    if (o.row != null) s += '<rect x="41" y="' + Y[o.row + 1] + '" width="338" height="' + rh + '" fill="#fde68a"/>';
    if (o.col != null) s += '<rect x="' + X[o.col + 1] + '" y="' + (top + 1) + '" width="120" height="' + (bottom - top - 2) + '" fill="#bfdbfe" opacity="0.85"/>';
    s += '<path d="M' + X[1] + ' ' + top + 'V' + bottom + ' M' + X[2] + ' ' + top + 'V' + bottom + ' M40 ' + Y[1] + 'H380 M40 ' + Y[2] + 'H380 M40 ' + Y[3] + 'H380" stroke="#64748b" stroke-width="1.5" fill="none"/>';
    if (o.totals) s += '<line x1="40" y1="' + Y[4] + '" x2="380" y2="' + Y[4] + '" stroke="' + INK + '" stroke-width="3"/>';
    s += T(200, top + 24, 'Sáng', 'Morning', { size: 22, weight: 800, fill: BLUE }) + T(320, top + 24, 'Chiều', 'Afternoon', { size: 22, weight: 800, fill: BLUE });
    for (i = 0; i < 3; i++) {
      var cy = Y[i + 1] + rh / 2;
      s += FRUIT[i](90, cy, o.totals ? 12 : 14);
      for (j = 0; j < 2; j++) s += T(200 + j * 120, cy + 9, String(DATA[i][j]), String(DATA[i][j]), NUM);
    }
    if (o.more) s += T(260, Y[o.row + 1] + rh / 2 + 10, '>', '>', { size: 30, weight: 800, fill: RED });
    if (o.cell) s += '<rect x="' + (X[o.cell[1] + 1] + 30) + '" y="' + (Y[o.cell[0] + 1] + 3) + '" width="60" height="' + (rh - 6) + '" rx="12" fill="none" stroke="' + RED + '" stroke-width="4"/>';
    if (o.totals) {
      s += T(90, Y[4] + 22, 'Tổng', 'Total', { size: 22, weight: 800, fill: INK });
      s += T(200, Y[4] + 35, '9', '9', { size: 28, weight: 800, fill: BLUE }) + T(320, Y[4] + 35, '10', '10', { size: 28, weight: 800, fill: GREEN });
    }
    return s;
  }
  /* small table for the summary map: fruit pictures and numbers only, no words (each cell 50 px) */
  function mini(x, y, o) {
    o = o || {};
    var s = '<rect x="' + x + '" y="' + y + '" width="220" height="126" rx="8" fill="#fff" stroke="#64748b" stroke-width="2"/>', i, j;
    if (o.row != null) s += '<rect x="' + (x + 1) + '" y="' + (y + o.row * 42) + '" width="218" height="42" fill="#fde68a"/>';
    if (o.col != null) s += '<rect x="' + (x + 80 + o.col * 70) + '" y="' + (y + 1) + '" width="70" height="124" fill="#bfdbfe" opacity="0.85"/>';
    s += '<path d="M' + (x + 80) + ' ' + y + 'v126 M' + (x + 150) + ' ' + y + 'v126 M' + x + ' ' + (y + 42) + 'h220 M' + x + ' ' + (y + 84) + 'h220" stroke="#64748b" stroke-width="1.5" fill="none"/>';
    for (i = 0; i < 3; i++) {
      s += FRUIT[i](x + 40, y + 21 + i * 42, 13);
      for (j = 0; j < 2; j++) s += T(x + 115 + j * 70, y + 30 + i * 42, String(DATA[i][j]), String(DATA[i][j]), NUM);
    }
    if (o.cell) s += '<rect x="' + (x + 90 + o.cell[1] * 70) + '" y="' + (y + 3 + o.cell[0] * 42) + '" width="50" height="36" rx="10" fill="none" stroke="' + RED + '" stroke-width="4"/>';
    return s;
  }
  /* one big tally group: four bars and the fifth crossing them */
  function bigFive(x, y) {
    var s = '';
    for (var i = 0; i < 4; i++) s += '<line x1="' + (x + i * 26) + '" y1="' + y + '" x2="' + (x + i * 26) + '" y2="' + (y + 80) + '" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>';
    return s + '<line x1="' + (x - 16) + '" y1="' + (y + 66) + '" x2="' + (x + 94) + '" y2="' + (y + 14) + '" stroke="#b91c1c" stroke-width="8" stroke-linecap="round"/>';
  }

  /* why · chain 1: why a table */
  var picMessy = pic('<path d="M30,24 H290 Q306,24 306,40 V150 Q306,166 290,166 H120 L84,200 L92,166 H30 Q14,166 14,150 V40 Q14,24 30,24 Z" fill="#fff" stroke="#64748b" stroke-width="3"/>' +
    apple(56, 62, 14) + T(92, 72, '4', '4', NUM) + banana(150, 120, 15) + T(196, 128, '5', '5', NUM) + orange(236, 64, 14) + T(272, 72, '3', '3', NUM) +
    apple(264, 128, 14) + T(130, 74, '2', '2', NUM) + orange(48, 128, 14) + T(84, 138, '3', '3', NUM) + banana(188, 60, 14) + T(224, 132, '2', '2', NUM) +
    T(356, 128, '?', '?', { size: 80, weight: 800, fill: RED }));
  var picGrid = pic(table() + arrow(120, 108, 336, 108, AMBER) + arrow(362, 72, 362, 198, BLUE));
  var picMeet = pic(table({ row: 0, col: 0, cell: [0, 0] }));
  var picTotals = pic(table({ totals: true }), 234);
  var picRow = pic(table({ row: 0, more: true }));
  var picRowOnly = pic(table({ row: 0 }) + arrow(120, 108, 372, 108, AMBER));
  var picColOnly = pic(table({ col: 0 }) + arrow(244, 72, 244, 198, BLUE));
  var picFive = pic(bigFive(70, 50) + T(250, 118, '= 5', '= 5', { size: 48, weight: 800, fill: '#b91c1c' }) +
    T(118, 168, '4 vạch đứng', '4 bars', { size: 22, weight: 800, fill: INK }) + T(300, 168, '1 vạch chéo', '1 across', { size: 22, weight: 800, fill: '#b91c1c' }));

  /* Summary map: one idea at top, four picture cells stacked */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="360" height="238" rx="20" fill="#fff" stroke="' + ink + '" stroke-width="3"/>' + inner +
        T(x + 180, y + 32, title[0], title[1], { size: 22, weight: 800, fill: ink }) + T(x + 180, y + 214, sum[0], sum[1], { size: 24, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 1116" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1116" fill="#f8fafc"/>';
    s += '<rect x="40" y="16" width="320" height="64" rx="32" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(200, 42, 'BẢNG SỐ LIỆU', 'DATA TABLE', { size: 24, weight: 800, fill: BLUE });
    s += cell(20, 96, '<g transform="translate(115 184) scale(1.8)">' + marks(0, 0, 7) + '</g>',
      ['KIỂM ĐẾM', 'TALLY'], ['5 + 2 = 7', '5 + 2 = 7'], '#b91c1c');
    s += cell(20, 350, mini(90, 408, { row: 0, col: 0, cell: [0, 0] }), ['HÀNG GẶP CỘT', 'ROW MEETS COLUMN'], ['Táo, sáng: 4', 'Apples, morning: 4'], RED);
    s += cell(20, 604, mini(90, 662, { row: 0 }), ['MỘT LOẠI QUẢ: HÀNG', 'ONE FRUIT: A ROW'], ['4 > 2', '4 > 2'], AMBER);
    s += cell(20, 858, mini(90, 916, { col: 0 }), ['CẢ BUỔI: CỘNG CỘT', 'WHOLE TIME: ADD A COLUMN'], ['4 + 2 + 3 = 9', '4 + 2 + 3 = 9'], BLUE);
    return s + '</svg>';
  })();

  /* Open-source ideas, batch 2 (IM K-5 grade 3, idea only): the poll gets a new row. Dish names stay in Vietnamese only (no room for an English line). */
  var picNewRow = (function () {
    var rows = [['Phở', 7, 'Pho'], ['Cơm tấm', 5, 'Broken rice'], ['Bún riêu', 3, 'Crab noodles'], ['Hủ tiếu', 5, 'Hu tieu'], ['Xôi', 8, 'Sticky rice']], s = '', top = 62, h = 38;
    /* rows are 38 tall: no room for a second line, so the English name takes the Vietnamese one's place in EN mode */
    function swapT(x, y, vi, en, o) {
      var a = ' x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + o.size + '" font-weight="' + o.weight + '" fill="' + o.fill + '"';
      return '<g class="bi-svg"><text class="vi"' + a + '>' + vi + '</text><text class="en en-swap"' + a + '>' + en + '</text></g>';
    }
    s += '<rect x="60" y="10" width="280" height="' + (top - 10 + rows.length * h) + '" rx="8" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>';
    s += T(150, 34, 'Món ăn', 'Dish', { size: 22, weight: 800, fill: INK }) + T(290, 34, 'Phiếu', 'Votes', { size: 22, weight: 800, fill: INK });
    rows.forEach(function (r, i) {
      var y = top + i * h, isNew = i === rows.length - 1;
      if (isNew) s += '<rect x="60" y="' + y + '" width="280" height="' + h + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + T(40, y + 27, '+', '+', { size: 26, weight: 800, fill: GREEN });
      else s += '<line x1="60" y1="' + y + '" x2="340" y2="' + y + '" stroke="#cbd5e1" stroke-width="2"/>';
      s += swapT(150, y + 27, r[0], r[2], { size: 22, weight: isNew ? 800 : 600, fill: isNew ? GREEN : INK }) + T(290, y + 27, String(r[1]), String(r[1]), { size: 22, weight: 800, fill: isNew ? GREEN : INK });
    });
    return pic(s + '<line x1="240" y1="10" x2="240" y2="' + (top + rows.length * h) + '" stroke="#cbd5e1" stroke-width="2"/>', 266);
  })();

  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-data-tables',
    version: 10,
    minutes: 22,
    summary: b('Sạp trái cây của cô Ba: buổi nào bán nhiều quả hơn? Kiểm đếm bằng vạch rồi đọc bảng.', 'Co Ba sells fruit at the market: which half of the day sells more? Count with tally marks, then read the table.'),
    terms: [b('bảng số liệu', 'data table'), b('hàng', 'row'), b('cột', 'column'), b('ô', 'cell'), b('tổng', 'total'), b('kiểm đếm', 'tally'), b('vạch', 'tally mark')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Đọc bảng số liệu', en: 'Reading data tables' },
        url: 'https://www.youtube.com/watch?v=Ny-DhUw1wnA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Thu thập và ghi chép số liệu', en: 'Collecting and recording data' },
        url: 'https://www.youtube.com/watch?v=1D06fudLNhQ' },
      { kind: 'video', lang: 'en', source: 'IXL', verified: '2026-11-30',
        title: { vi: 'Đếm và so sánh bằng vạch', en: 'Counting and comparing with tally marks' },
        url: 'https://www.youtube.com/watch?v=Va_slzMjcgg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: b('Đọc bảng bằng tiếng Anh', 'Read simple data tables in English'),
        url: search('grade 3 reading simple data tables rows columns') }
    ],
    steps: {
      hook: {
        scenario: b('Cô Ba bán trái cây ở chợ. Cô ghi số quả đã bán vào bảng. Mai nói: “Sáng bán nhiều hơn, vì ô Táo buổi sáng có số lớn hơn buổi chiều.”',
          'Co Ba sells fruit at the market. She writes the fruit she sold in a table. Mai says: “Morning sold more, because the morning Apples cell is larger than the afternoon one.”'),
        figure: fruitFigure,
        prompt: b('Cả buổi nào cô Ba bán được nhiều quả hơn?', 'Which half of the day did Co Ba sell more fruit?'),
        options: [{ text: b('Buổi sáng', 'The morning') }, { text: b('Buổi chiều', 'The afternoon') },
          { text: b('Hai buổi bằng nhau', 'Both are the same') }],
        answer: 1,
        reveal: b('Buổi chiều bán nhiều hơn! Con phải cộng cả cột thay vì chỉ nhìn một ô.\nTổng cột Chiều lớn hơn tổng cột Sáng. Bảng giúp con cộng đúng chỗ.',
          'The afternoon sold more! You must add the whole column instead of looking at just one cell.\nThe Afternoon total beats the Morning total. The table helps you add in the right place.')
      },
      explore: {
        widget: 'm3-data-tables/fruit-table',
        intro: b('Có hai chế độ. Với **Đọc bảng**, con bấm một số và xem hàng, cột sáng lên. Với **Kiểm đếm**, con bấm từng quả để kẻ một vạch.',
          'There are two modes. **Read the table**: tap a number and see its row and column light up. **Count with tally marks**: tap each fruit to add one mark.'),
        tasks: [
          { id: 'read-cell', auto: true, text: b('Chạm ô Táo, cột Sáng. Đếm số chấm.', 'Tap Apples in the Morning column. Count the dots.') },
          { id: 'compare-row', auto: true, text: b('Chạm cả hai ô ở hàng Chuối. Ô nào nhiều chấm hơn?', 'Tap both cells in the Bananas row. Which shows more dots?') },
          { id: 'total-column', auto: true, text: b('Đoán tổng số quả buổi chiều. Bấm Tổng chiều để xem.', 'Guess the total fruit in the afternoon. Tap Afternoon total to check.') },
          { id: 'tally-morning', auto: true, text: b('Chọn Kiểm đếm, khay sáng. Bấm hết các quả. Số vạch có khớp cột Sáng không?', 'Choose Count with tally marks, morning tray. Tap every fruit. Do the marks match the Morning column?') },
          { id: 'tally-afternoon', auto: true, text: b('Đổi sang khay chiều và bấm hết các quả. Vạch thứ năm trông thế nào?', 'Switch to the afternoon tray and tap every fruit. What does the fifth mark look like?') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: b('Cô Ba đếm quả bằng **vạch**: mỗi quả một vạch. Vạch thứ năm gạch chéo.',
            'Co Ba counts fruit with **tally marks**: one mark for each fruit. The fifth mark crosses the others.') },
          { type: 'figure', svg: tallyIntro.svg, alt: tallyIntro.alt, caption: b('Khay sáng: 4, 2 và 3 vạch.', 'Morning tray: 4, 2 and 3 marks.') },
          { type: 'chain', title: b('Vì sao dùng bảng?', 'Why use a table?'), items: [
            { svg: picMessy, alt: b('Một bong bóng lời nói đầy táo, chuối, cam và các con số lộn xộn, kèm dấu hỏi to.', 'A speech bubble full of apples, bananas, oranges and numbers in a jumble, with a big question mark.'),
              text: b('Nhiều loại quả, hai buổi. Kể bằng lời thì rối.', 'Many fruits, two times of day. In words it gets messy.') },
            { svg: picGrid, alt: b('Bảng: mỗi loại quả một hàng (mũi tên ngang), mỗi buổi một cột (mũi tên dọc).', 'A table: each fruit has a row (across arrow), each time has a column (down arrow).'),
              text: b('Mỗi loại quả một hàng. Mỗi buổi một cột.', 'Each fruit gets a row. Each time gets a column.') },
            { svg: picMeet, alt: b('Hàng Táo và cột Sáng được tô màu. Chúng gặp nhau ở ô số 4, được khoanh đỏ.', 'The Apples row and the Morning column are coloured. They meet at the cell with 4, circled in red.'),
              text: b('Tìm hàng, tìm cột. Số nằm ở ô chúng gặp nhau.', 'Find the row, find the column. The number is where they meet.') },
            { svg: picTotals, alt: b('Bảng có thêm hàng tổng: cột Sáng cộng được 9, cột Chiều cộng được 10.', 'The table with a total row: the Morning column adds up to 9, the Afternoon column to 10.'),
              text: b('So cả buổi: cộng cả cột. Sáng 9, chiều 10.', 'To compare whole times, add each column. Morning 9, afternoon 10.') },
            { svg: picRow, alt: b('Hàng Táo được tô màu: sáng 4, chiều 2. 4 lớn hơn 2.', 'The Apples row is coloured: morning 4, afternoon 2. 4 is more than 2.'),
              text: b('So một loại quả: đọc cả hàng.', 'To compare one fruit, read its whole row.') }
          ] },
          { type: 'chain', title: b('Tìm đúng ô', 'Find the right cell'), items: [
            { svg: picRowOnly, alt: b('Hàng Táo được tô vàng.', 'The Apples row is coloured yellow.'),
              text: b('Muốn biết số táo buổi sáng? Tìm hàng Táo.', 'Want the morning apples? Find the Apples row.') },
            { svg: picColOnly, alt: b('Cột Sáng được tô xanh, mũi tên chỉ đi xuống.', 'The Morning column is coloured blue, with an arrow going down.'),
              text: b('Tìm cột Sáng. Đi xuống theo cột đó.', 'Find the Morning column. Move straight down.') },
            { svg: picMeet, alt: b('Hàng Táo gặp cột Sáng ở ô số 4.', 'The Apples row meets the Morning column at 4.'),
              text: b('Hàng và cột gặp nhau ở ô số 4.', 'The row and column meet at the cell with 4.') }
          ] },
          { type: 'check', question: q('c-address', 'explain', 'Muốn biết số cam buổi chiều, con tìm ô nào?',
            'Which cell shows the number of oranges in the afternoon?', [
              o('Cam · Sáng', 'Oranges · Morning', 'Con nhìn đúng loại quả rồi. Hãy kiểm tra buổi.', 'You found the right fruit. Check the time.'),
              o('Chuối · Chiều', 'Bananas · Afternoon', 'Buổi đúng rồi. Hãy nhìn tên loại quả.', 'The time is right. Check the fruit name.'),
              o('Cam · Chiều', 'Oranges · Afternoon', 'Cả loại quả và buổi đều khớp.', 'Both the fruit and the time match.', true)
            ], 'Ô cần tìm nằm ở chỗ hàng Cam gặp cột Chiều.', 'Look where the Oranges row meets the Afternoon column.') },
          { type: 'callout', kind: 'myth', text: b('**“Có một ô số to thì cả buổi nhiều hơn.”** Không đúng. Táo sáng 4, táo chiều chỉ 2. Nhưng cả chiều là 10, cả sáng là 9. Phải cộng cả cột.',
            '**“One big cell means the whole time has more.”** Not true. Morning apples are 4, afternoon apples only 2. But the whole afternoon is 10 and the morning 9. Add the whole column.') },
          { type: 'callout', kind: 'myth', text: b('**“Hai ô cùng một số thì cùng loại quả.”** Không. Chuối sáng và táo chiều đều là 2. Số cho biết bao nhiêu. Tên hàng cho biết là quả gì.',
            '**“Two cells with the same number count the same fruit.”** No. Morning bananas and afternoon apples are both 2. The number says how many. The row heading says which fruit.') },
          { type: 'check', question: { id: 'c-tally', type: 'numeric', kind: 'compute',
            figure: tallySeven,
            prompt: b('Hình có một nhóm gạch chéo và 2 vạch lẻ. Có bao nhiêu bút chì?', 'The tally shows one crossed group and 2 single marks. How many pencils?'),
            answer: 7, tolerance: 0, unit: b('bút chì', 'pencils'),
            commonErrors: [
              { value: 2, feedback: b('Con mới đếm hai vạch lẻ. Nhóm gạch chéo còn có 5 bút chì.', 'You counted the two single marks. The crossed group adds 5 pencils.') },
              { value: 6, feedback: b('Con đếm nhóm gạch chéo là 4. Bốn vạch đứng cộng một vạch chéo là 5 bút chì.', 'You counted the crossed group as 4. Four bars plus the crossing mark make 5.') }
            ],
            wrongFeedback: b('Nhóm gạch chéo là 5 bút chì. Cộng thêm 2 vạch lẻ.', 'The crossed group is 5 pencils. Add the 2 single marks.'),
            explain: b('5 + 2 = 7 bút chì.', '5 + 2 = 7 pencils.') } },
          { type: 'callout', kind: 'tip', text: b('Đọc tên hàng và tên cột trước khi so hai số.', 'Read the row and column headings before comparing two numbers.') },
          { type: 'callout', kind: 'model', text: b('Bảng chỉ cho biết số quả đã bán. Nó không cho biết quả nào to hơn hay ngon hơn.', 'The table only tells how many fruits were sold. It does not tell which fruit is bigger or tastier.') }
        ]
      },
      summary: {
        figure: { svg: figMap,
          alt: b('Sơ đồ bảng số liệu, 4 hình. Kiểm đếm: một nhóm năm vạch và 2 vạch, 5 + 2 = 7. Hàng Táo gặp cột Sáng ở ô 4. Đọc hàng Táo: 4 > 2. Cộng cột Sáng: 4 + 2 + 3 = 9.',
            'Map of the data table, 4 pictures. Tally: a group of five and 2 marks, 5 + 2 = 7. The Apples row meets the Morning column at 4. Read the Apples row: 4 > 2. Add the Morning column: 4 + 2 + 3 = 9.'),
          caption: b('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picMeet, alt: b('Hàng Táo gặp cột Sáng ở ô số 4.', 'The Apples row meets the Morning column at 4.'),
            text: b('Mỗi ô: một tên hàng, một tên cột.', 'Each cell: one row heading, one column heading.') },
          { svg: picRow, alt: b('Hàng Táo: sáng 4, chiều 2.', 'Apples row: morning 4, afternoon 2.'),
            text: b('So một loại quả: đọc một hàng.', 'One fruit at two times: read one row.') },
          { svg: picTotals, alt: b('Tổng cột Sáng là 9, tổng cột Chiều là 10.', 'The Morning column adds to 9, the Afternoon column to 10.'),
            text: b('Tổng một buổi: cộng cả cột.', 'Total for one time: add the whole column.') },
          { svg: picFive, alt: b('Bốn vạch đứng và một vạch chéo: một nhóm 5.', 'Four bars and one crossing mark: a group of 5.'),
            text: b('Vạch thứ năm gạch chéo qua bốn vạch.', 'The fifth mark crosses the four bars.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: b('Đếm theo nhóm năm là phép nhân: 3 nhóm là 3 × 5 = 15.', 'Counting in fives is multiplying: 3 groups are 3 × 5 = 15.') }
        ]
      },
      practice: {
        questions: [
          Object.assign(q('p-apple', 'explain', 'Buổi sáng cô Ba bán mấy quả táo?', 'How many apples did Co Ba sell in the morning?', [
            o('2 quả', '2 apples', 'Có một số 2 ở hàng Táo. Con hãy kiểm tra cột.', 'There is a 2 in the Apples row. Check its heading.'),
            o('4 quả', '4 apples', 'Con đã tìm đúng chỗ hai nhãn gặp nhau.', 'You found where the two headings meet.', true),
            o('3 quả', '3 apples', 'Con có thể đã nhìn sang hàng bên dưới.', 'You may have read a lower row.')
          ], 'Ở hàng Táo, cột Sáng ghi 4.', 'The Apples row has 4 in the Morning column.'), { figure: fruitFigure }),
          Object.assign(q('p-swap', 'find-error', 'Bình đọc ô Chuối · Chiều khi cần số chuối buổi sáng. Bình nhầm gì?',
            'Binh reads Bananas · Afternoon when he needs morning bananas. What did he mix up?', [
              o('Bình lấy nhầm cột (buổi chiều, không phải sáng)', 'He took the wrong column (afternoon, not morning)', 'Con đã xem nhãn buổi ở đầu cột.', 'You checked the time at the top.', true),
              o('Bình lấy nhầm hàng (đọc loại quả khác, không phải chuối)', 'He picked the wrong row (another fruit)', 'Bình vẫn đang đọc đúng loại quả.', 'Binh is still reading the requested fruit.'),
              o('Bình phải cộng cả cột Chiều thì mới đúng được', 'He had to add the whole Afternoon column to be right', 'Câu hỏi chỉ cần một ô, không cần tổng. Chỉ cộng cột khi hỏi cả buổi.', 'The question needs one cell, not a total. We add a column only when asked about a whole time.')
            ], 'Chuối đúng hàng. Buổi sáng cần cột Sáng.', 'Bananas is the right row. Morning is the column he needs.'), { figure: fruitFigure }),
          q('p-move', 'what-if', 'Từ Táo · Sáng sang Táo · Chiều, con giữ nguyên gì?',
            'Move from Apples · Morning to Apples · Afternoon. What stays the same?', [
              o('Tên cột', 'The column name', 'Con đã chuyển sang một buổi khác.', 'You moved to a different time.'),
              o('Số trong ô', 'The cell number', 'Hai ô táo ghi hai số khác nhau.', 'The two apple cells have different numbers.'),
              o('Tên hàng', 'The row name', 'Cả hai ô nói về táo.', 'Both cells are about apples.', true)
            ], 'Cùng loại quả nên cùng hàng. Hai buổi nằm ở hai cột.', 'Same fruit, same row. The two times are in different columns.'),
          { id: 'p-total', type: 'numeric', kind: 'compute', figure: fruitFigure,
            prompt: b('Cộng cả cột Chiều. Buổi chiều cô Ba bán được tất cả bao nhiêu quả?', 'Add the whole Afternoon column. How many fruits did Co Ba sell in the afternoon in all?'),
            answer: 10, tolerance: 0, unit: b('quả', 'fruits'),
            commonErrors: [
              { value: 9, feedback: b('9 là tổng của cột Sáng (4 + 2 + 3). Con cộng đúng cột Chiều: 2, 5 và 3.', '9 is the total of the Morning column (4 + 2 + 3). Add the Afternoon column: 2, 5 and 3.') },
              { value: 7, feedback: b('Con cộng 2 + 5 và bỏ quên cam. Cột Chiều có ba ô.', 'You added 2 + 5 and forgot the oranges. The Afternoon column has three cells.') }
            ],
            wrongFeedback: b('Cộng ba số trong cột Chiều: táo, chuối, cam.', 'Add the three numbers in the Afternoon column: apples, bananas, oranges.'),
            explain: b('2 + 5 + 3 = 10 quả.', '2 + 5 + 3 = 10 fruits.') },
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: b('Muốn trả lời câu hỏi này, con đọc một hàng hay một cột?', 'To answer this question, do you read one row or one column?'),
            buckets: [{ id: 'row', label: b('Đọc một hàng', 'Read one row') }, { id: 'col', label: b('Đọc một cột', 'Read one column') }],
            items: [
              { text: b('Táo bán buổi nào nhiều hơn?', 'In which time were more apples sold?'), bucket: 'row', feedback: b('Cùng một loại quả ở hai buổi, nên đọc hàng Táo.', 'One fruit at two times: read the Apples row.') },
              { text: b('Buổi chiều bán tất cả bao nhiêu quả?', 'How many fruits were sold in the afternoon in all?'), bucket: 'col', feedback: b('Hỏi cả một buổi, nên cộng cột Chiều.', 'A whole time: add the Afternoon column.') },
              { text: b('Cả hai buổi bán được bao nhiêu quả cam?', 'How many oranges were sold in both times together?'), bucket: 'row', feedback: b('Một loại quả ở cả hai buổi, nên cộng hàng Cam.', 'One fruit over two times: add the Oranges row.') },
              { text: b('Buổi sáng, loại quả nào bán nhiều nhất?', 'In the morning, which fruit sold the most?'), bucket: 'col', feedback: b('So các loại quả trong một buổi, nên đọc cột Sáng.', 'One time, comparing fruits: read the Morning column.') }
            ],
            explain: b('Một loại quả thì đọc hàng. Một buổi thì đọc cột.', 'One fruit: read a row. One time: read a column.') },
          Object.assign(q('p-equal-two', 'explain', 'Hai ô cùng ghi 2. Chúng có chắc đếm cùng loại quả không?',
            'Two cells both show 2. Must they count the same fruit?', [
              o('Chắc chắn, vì số bằng nhau là cùng loại', 'Sure, equal numbers mean same fruit', 'Số cho biết bao nhiêu. Tên hàng mới cho biết loại quả.', 'The number tells how many. The row heading tells the kind.'),
              o('Chắc chắn, nếu hai ô cùng nằm trong cột Sáng', 'Sure, if both cells are in the Morning column', 'Cột cho biết buổi. Một buổi có nhiều loại quả.', 'The column tells the time. One time can include several fruits.'),
              o('Chưa chắc, con phải xem tên hàng của hai ô', 'Not sure, we must check both row headings', 'Hai hàng có thể ghi hai loại quả khác nhau.', 'Two rows can count two different kinds of fruit.', true)
            ], 'Táo · Chiều và Chuối · Sáng đều ghi 2, nhưng đếm hai loại quả khác nhau.', 'Apples · Afternoon and Bananas · Morning both show 2, but count different fruits.'), { figure: fruitFigure }),
          { id: 'p-fives', type: 'numeric', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối phép nhân và cộng với đếm vạch thống kê nhóm 5\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Nhân và cộng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Multiply &amp; add</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">3 × 5 + 2</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">3 bó năm vạch và 2 vạch lẻ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">3 bundles of 5 plus 2 marks</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Bảng kiểm đếm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Tally table</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">3 × 5 + 2 = ? quả</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">3 × 5 + 2 = ? fruits</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Đếm theo bó 5 rất nhanh</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Grouping by 5 is fast and clear</text></g></svg>", alt: {"vi":"3 nhóm vạch 5 và 2 vạch lẻ được tính nhanh bằng phép nhân rồi cộng: 3 × 5 + 2.","en":"3 tally groups of 5 plus 2 extra marks are counted quickly as 3 × 5 + 2."} },
            prompt: b('Cô Ba kẻ 3 nhóm vạch gạch chéo, mỗi nhóm 5 quả, và thêm 2 vạch lẻ. Tất cả bao nhiêu quả?', 'Co Ba draws 3 crossed groups of 5 and 2 single marks. How many fruits in all?'),
            answer: 17, tolerance: 0, unit: b('quả', 'fruits'),
            commonErrors: [
              { value: 5, feedback: b('Con cộng 3 + 2. Nhưng mỗi nhóm gạch chéo là 5 quả, không phải 1 quả.', 'You added 3 + 2. But each crossed group is 5 fruits, not 1.') },
              { value: 15, feedback: b('3 nhóm năm là 15, nhưng còn 2 vạch lẻ nữa.', '3 groups of five make 15, but there are 2 single marks too.') }
            ],
            wrongFeedback: b('Tính 3 × 5 trước, rồi cộng thêm 2.', 'Work out 3 × 5 first, then add 2.'),
            explain: b('3 × 5 = 15, rồi 15 + 2 = 17 quả. Đếm nhóm năm chính là phép nhân.', '3 × 5 = 15, then 15 + 2 = 17 fruits. Counting in fives is multiplication.') },
          q('p-add', 'what-if', 'Cô Ba bán thêm một quả táo vào buổi sáng. Chỉ ô nào đổi?',
            'Co Ba sells one more apple in the morning. Which cell changes?', [
              o('Ô Táo · Chiều', 'Apples · Afternoon cell', 'Hãy đọc buổi mà cô Ba bán thêm quả.', 'Check which time Co Ba sold the extra fruit.'),
              o('Ô Táo · Sáng', 'Apples · Morning cell', 'Ô này ghi số táo của đúng buổi đó.', 'This cell records apples at that time.', true),
              o('Ô Chuối · Sáng', 'Bananas · Morning cell', 'Buổi đúng rồi. Con hãy xem quả nào được bán thêm.', 'The time is right. Check which fruit was sold.')
            ], 'Chỉ số táo buổi sáng tăng một. Tổng cột Sáng cũng tăng một.', 'Only the morning apples go up by one. The Morning total goes up by one too.')
        ]
      },
      apply: {
        intro: b('Cô giáo cho lớp bình chọn món ăn trưa. Mỗi bạn chọn một món. Cô kẻ vạch lên bảng.', 'The teacher lets the class vote for a lunch. Each child picks one dish. She draws tally marks on the board.'),
        figure: dishFigure,
        questions: [
          q('a-pick', 'real-world', 'Món nào được nhiều bạn chọn nhất?',
            'Which dish did the most children choose?', [
              o('Phở', 'Pho', 'Phở có nhóm gạch chéo và 2 vạch lẻ: 7 phiếu, nhiều nhất.', 'Pho has a crossed group and 2 marks: 7 votes, the most.', true),
              o('Cơm tấm', 'Broken rice', 'Cơm tấm có 5 phiếu, chưa phải nhiều nhất bảng.', 'Broken rice has 5 votes, not the most in the table.'),
              o('Hủ tiếu', 'Hu tieu noodles', 'Hủ tiếu cũng chỉ có 5 phiếu. Con so lại cả bốn món nhé.', 'Hu tieu also has only 5 votes. Compare all four dishes again.')
            ], 'Phở có 7 phiếu, nhiều hơn mọi món khác.', 'Pho has 7 votes, more than any other dish.'),
          Object.assign(q('m3-dt-whatif-new-row', 'what-if', 'Bảng cũ: Phở 7, Cơm tấm 5, Bún riêu 3, Hủ tiếu 5. Thêm Xôi: 8 phiếu. Món nào nhiều nhất?',
            'Old poll: Pho 7, Broken rice 5, Crab noodle soup 3, Hu tieu noodles 5. Add Sticky rice: 8 votes. Which wins now?', [
              o('Xôi, vì 8 phiếu lớn hơn 7 phiếu', 'Sticky rice, since 8 beats 7', 'So cả năm hàng (7, 5, 3, 5, 8), số 8 lớn nhất nên Xôi vượt qua Phở để đứng đầu.', 'Comparing all five rows (7, 5, 3, 5, 8), 8 is greatest, so Sticky rice passes Pho for first place.', true),
              o('Vẫn là Phở vì Phở ở hàng đầu', 'Still Pho, as it is on top', 'Vị trí hàng trên cùng không quyết định món nhiều nhất. Con phải so số phiếu của mọi hàng kể cả hàng mới.', 'Being in the top row does not make it highest. Compare vote counts across every row, including the new one.'),
              o('Cơm tấm và Hủ tiếu vì cùng 5 phiếu', 'Broken rice and Hu tieu, both at 5', 'Hai món đó đều chỉ có 5 phiếu, ít hơn Phở (7 phiếu) và Xôi mới thêm (8 phiếu).', 'Both dishes have only 5 votes each, fewer than Pho (7 votes) and the newly added Sticky rice (8 votes).')
            ], 'Khi thêm hàng mới vào bảng, ta so lại cả năm số trong cột phiếu: 8 > 7 > 5 = 5 > 3.', 'When a new row is added, compare all five vote counts again: 8 > 7 > 5 = 5 > 3.'),
            { figure: { svg: picNewRow, alt: b('Bảng bình chọn 5 hàng gồm Phở 7, Cơm tấm 5, Bún riêu 3, Hủ tiếu 5 và hàng mới thêm màu xanh Xôi 8 phiếu.', 'A 5-row poll table with Pho 7, Broken rice 5, Crab noodle soup 3, Hu tieu noodles 5, and a new green row Sticky rice with 8 votes.') } }),
          { id: 'a-diff', type: 'numeric', kind: 'real-world',
            prompt: b('Phở nhiều hơn Bún riêu mấy phiếu?', 'How many more votes does Pho have than Crab noodle soup?'),
            answer: 4, tolerance: 0, unit: b('phiếu', 'votes'),
            commonErrors: [
              { value: 10, feedback: b('10 là 7 + 3. “Nhiều hơn mấy” thì con lấy số lớn trừ số bé.', '10 is 7 + 3. For “how many more”, subtract the smaller number from the bigger.') },
              { value: 7, feedback: b('7 là số phiếu của Phở. Câu hỏi hỏi hai món hơn kém nhau bao nhiêu.', '7 is the votes for Pho. The question asks how far apart the two dishes are.') }
            ],
            wrongFeedback: b('Lấy số phiếu của Phở trừ số phiếu của Bún riêu.', 'Take the votes for Pho minus the votes for Crab noodle soup.'),
            explain: b('7 − 3 = 4 phiếu.', '7 − 3 = 4 votes.') },
          q('a-total', 'real-world', 'Muốn biết cả lớp có bao nhiêu bạn đã bình chọn, con làm gì?',
            'How do you find how many children voted in all?', [
              o('Cộng số phiếu của cả bốn món trong bảng', 'Add the votes of all four dishes in the table', 'Mỗi bạn chọn đúng một món, nên cộng hết các phiếu là ra số bạn.', 'Each child chose exactly one dish, so adding all votes gives the number of children.', true),
              o('Lấy số phiếu của món được chọn nhiều nhất bảng'.replace(' bảng',''), 'Take the votes of the most popular dish', 'Số đó chỉ là các bạn chọn một món. Còn các món khác nữa.', 'That counts only one dish. Other dishes got votes too.'),
              o('Đếm xem bảng có bao nhiêu hàng và bao nhiêu cột', 'Count how many rows and columns the table has', 'Số hàng cho biết có mấy món, không cho biết có mấy bạn.', 'The number of rows tells how many dishes, not how many children.')
            ], '7 + 5 + 3 + 5 = 20 bạn.', '7 + 5 + 3 + 5 = 20 children.'),
          q('a-limit', 'explain', 'Bảng bình chọn này không cho biết điều gì?',
            'What does this vote table NOT tell us?', [
              o('Vì sao các bạn thích món đó', 'Why the children like that dish', 'Đúng. Bảng chỉ có số phiếu, không có lí do. Muốn biết thì phải hỏi các bạn.', 'Right. The table has only vote counts, not reasons. To know, we must ask the children.', true),
              o('Món nào ít bạn chọn nhất', 'Which dish had the fewest votes', 'Bảng cho biết điều này: Bún riêu chỉ có 3 phiếu.', 'The table shows this: Crab noodle soup has only 3 votes.'),
              o('Có bao nhiêu bạn chọn món phở', 'How many children chose pho', 'Bảng cho biết điều này: 7 bạn.', 'The table shows this: 7 children.')
            ], 'Bảng cho biết có bao nhiêu, không cho biết vì sao.', 'A table tells how many, not why.')
        ],
        mission: b('Con hỏi 10 người trong nhà hoặc ở lớp xem ai thích táo, chuối hay cam nhất. Mỗi người, con kẻ một vạch. Rồi vẽ bảng ba hàng và điền số. Cộng lại có đủ 10 không?',
          'Ask 10 people at home or in class: do they like apples, bananas or oranges most? Draw one mark per person. Draw a table with three rows and fill in the numbers. Do they add up to 10?')
      },
      review: {
        cards: [
          card('r-cell', 'Hàng và cột gặp nhau ở đâu?', 'Where do a row and a column meet?', 'Chúng gặp nhau ở một ô.', 'They meet at a cell.'),
          card('r-labels', 'Trước khi đọc số, con xem hai nhãn nào?', 'Which two headings should you check before reading a number?', 'Tên hàng và tên cột.', 'The row heading and the column heading.'),
          card('r-across', 'Muốn so táo sáng với táo chiều, con đọc theo đâu?', 'Where do you look to compare morning and afternoon apples?', 'Giữ hàng Táo. Đọc hai cột Sáng và Chiều.', 'Stay in the Apples row. Read the Morning and Afternoon columns.'),
          card('r-total', 'Muốn tính tổng số quả buổi chiều, con làm gì?', 'How do you find the total fruit in the afternoon?', 'Cộng các số trong cột Chiều.', 'Add the numbers in the Afternoon column.'),
          card('r-big', 'Một ô có số to thì cả buổi có nhiều hơn không?', 'If one cell has a big number, does the whole time have more?', 'Chưa chắc. Phải cộng cả cột mới biết.', 'Not necessarily. Add the whole column to know.'),
          card('r-zero', 'Nếu ô Chuối · Sáng ghi 0 thì số 0 nói gì?', 'Suppose the Bananas · Morning cell shows 0. What does that mean?', 'Buổi sáng không bán quả chuối nào.', 'No bananas were sold in the morning.'),
          card('r-equal', 'Hai ô cùng ghi 5. Chúng có chắc đếm cùng loại quả?', 'Two cells both show 5. Must they count the same fruit?', 'Chưa chắc. Xem tên hàng của hai ô.', 'Not necessarily. Check the row headings.'),
          card('r-tally', 'Khi kiểm đếm, vạch thứ năm vẽ thế nào?', 'In a tally, how do you draw the fifth mark?', 'Gạch chéo qua bốn vạch. Mỗi nhóm như vậy là 5.', 'Draw it across the four bars. Each such group is 5.'),
          card('r-limit', 'Bảng số liệu cho biết điều gì, không cho biết điều gì?', 'What does a data table tell us, and what does it not tell us?', 'Cho biết có bao nhiêu. Không cho biết vì sao.', 'It tells how many. It does not tell why.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-data-tables", {
 "figures": {
  "p-add": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"22\" y=\"30\" width=\"290\" height=\"156\" rx=\"12\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"186\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"204\" y1=\"30\" x2=\"204\" y2=\"186\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"22\" y1=\"82\" x2=\"312\" y2=\"82\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"22\" y1=\"134\" x2=\"312\" y2=\"134\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"157\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Sáng</text><text class=\"en en-swap\" x=\"157\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Morning</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"258\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Chiều</text><text class=\"en en-swap\" x=\"258\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Afternoon</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"66\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Táo</text><text class=\"en en-swap\" x=\"66\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Apples</text></g><text x=\"157\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"258\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2</text><g class=\"bi-svg\"><text class=\"vi\" x=\"66\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#d97706\">Chuối</text><text class=\"en en-swap\" x=\"66\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#d97706\">Bananas</text></g><text x=\"157\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"258\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5</text><circle cx=\"358\" cy=\"96\" r=\"20\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M358,76 Q364,62 374,66\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"3\"/><line x1=\"336\" y1=\"96\" x2=\"326\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"318,96 326,92.4 326,99.6\" fill=\"#dc2626\"/><circle cx=\"358\" cy=\"160\" r=\"20\" fill=\"#ea580c\"/><text x=\"358\" y=\"168\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bảng Táo, Chuối theo Sáng, Chiều và 1 quả táo thêm vào",
    "en": "Fruit table (Apple, Banana x Morning, Afternoon) with 1 extra apple"
   }
  },
  "a-diff": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"22\" y=\"22\" width=\"240\" height=\"176\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"22\" y1=\"66\" x2=\"262\" y2=\"66\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"22\" y1=\"110\" x2=\"262\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"22\" y1=\"154\" x2=\"262\" y2=\"154\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"52\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Phở</text><text class=\"en en-swap\" x=\"100\" y=\"52\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Pho</text></g><text x=\"220\" y=\"52\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">7</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bún riêu</text><text class=\"en en-swap\" x=\"100\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Crab noodles</text></g><text x=\"220\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cơm tấm</text><text class=\"en en-swap\" x=\"100\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Broken rice</text></g><text x=\"220\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">5</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hủ tiếu</text><text class=\"en en-swap\" x=\"100\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Hu tieu</text></g><text x=\"220\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">5</text><line x1=\"286\" y1=\"55\" x2=\"286\" y2=\"85\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"286,48 282.9,55 289.2,55\" fill=\"#ea580c\"/><polygon points=\"286,92 282.9,85 289.2,85\" fill=\"#ea580c\"/><circle cx=\"340\" cy=\"70\" r=\"24\" fill=\"#ea580c\"/><text x=\"340\" y=\"79\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bảng bình chọn: Phở 7, Bún riêu 3, Cơm tấm 5, Hủ tiếu 5",
    "en": "Food vote table: Pho 7, Crab noodles 3, Broken rice 5, Hu tieu 5"
   }
  }
 },
 "optionPics": {
  "p-add": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"14\" width=\"192\" height=\"112\" rx=\"8\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"124\" y=\"54\" width=\"72\" height=\"36\" fill=\"#cbd5e1\"/><line x1=\"66\" y1=\"14\" x2=\"66\" y2=\"126\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"124\" y1=\"14\" x2=\"124\" y2=\"126\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"4\" y1=\"54\" x2=\"196\" y2=\"54\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"4\" y1=\"90\" x2=\"196\" y2=\"90\" stroke=\"#475569\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"95\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Sáng</text><text class=\"en en-swap\" x=\"95\" y=\"40\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Morning</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"160\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chiều</text><text class=\"en en-swap\" x=\"160\" y=\"40\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Afternoon</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"35\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Táo</text><text class=\"en en-swap\" x=\"35\" y=\"78\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Apples</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"35\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chuối</text><text class=\"en en-swap\" x=\"35\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Bananas</text></g><text x=\"95\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"160\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2</text><text x=\"95\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"160\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">5</text></svg>",
    "alt": {
     "vi": "Bảng tô nổi ô Táo - Chiều",
     "en": "Table highlighting Apple - Afternoon cell"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"14\" width=\"192\" height=\"112\" rx=\"8\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"66\" y=\"54\" width=\"58\" height=\"36\" fill=\"#cbd5e1\"/><line x1=\"66\" y1=\"14\" x2=\"66\" y2=\"126\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"124\" y1=\"14\" x2=\"124\" y2=\"126\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"4\" y1=\"54\" x2=\"196\" y2=\"54\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"4\" y1=\"90\" x2=\"196\" y2=\"90\" stroke=\"#475569\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"95\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Sáng</text><text class=\"en en-swap\" x=\"95\" y=\"40\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Morning</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"160\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chiều</text><text class=\"en en-swap\" x=\"160\" y=\"40\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Afternoon</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"35\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Táo</text><text class=\"en en-swap\" x=\"35\" y=\"78\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Apples</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"35\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chuối</text><text class=\"en en-swap\" x=\"35\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Bananas</text></g><text x=\"95\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"160\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2</text><text x=\"95\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"160\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">5</text></svg>",
    "alt": {
     "vi": "Bảng tô nổi ô Táo - Sáng",
     "en": "Table highlighting Apple - Morning cell"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"14\" width=\"192\" height=\"112\" rx=\"8\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"66\" y=\"90\" width=\"58\" height=\"36\" fill=\"#cbd5e1\"/><line x1=\"66\" y1=\"14\" x2=\"66\" y2=\"126\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"124\" y1=\"14\" x2=\"124\" y2=\"126\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"4\" y1=\"54\" x2=\"196\" y2=\"54\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"4\" y1=\"90\" x2=\"196\" y2=\"90\" stroke=\"#475569\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"95\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Sáng</text><text class=\"en en-swap\" x=\"95\" y=\"40\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Morning</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"160\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chiều</text><text class=\"en en-swap\" x=\"160\" y=\"40\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Afternoon</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"35\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Táo</text><text class=\"en en-swap\" x=\"35\" y=\"78\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Apples</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"35\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chuối</text><text class=\"en en-swap\" x=\"35\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Bananas</text></g><text x=\"95\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"160\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2</text><text x=\"95\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"160\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">5</text></svg>",
    "alt": {
     "vi": "Bảng tô nổi ô Chuối - Sáng",
     "en": "Table highlighting Banana - Morning cell"
    }
   }
  ]
 },
 "cards": {
  "r-cell": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"40\" y=\"32\" width=\"180\" height=\"156\" rx=\"10\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><rect x=\"42\" y=\"84\" width=\"176\" height=\"52\" fill=\"#ffffff\" opacity=\"0.7\"/><rect x=\"95\" y=\"34\" width=\"70\" height=\"152\" fill=\"#ffffff\" opacity=\"0.7\"/><rect x=\"95\" y=\"84\" width=\"70\" height=\"52\" fill=\"#d97706\" opacity=\"0.55\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"130\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1 ô</text><text class=\"en\" x=\"130\" y=\"129\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">1 cell</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"312\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Giao 1 ô</text><text class=\"en\" x=\"312\" y=\"125\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">1 cell</text></g></svg>",
   "alt": {
    "vi": "Bảng 3x3 có 1 hàng và 1 cột giao nhau tại 1 ô",
    "en": "3x3 table showing 1 row and 1 column intersecting at 1 cell"
   }
  },
  "r-labels": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"48\" y=\"46\" width=\"180\" height=\"126\" rx=\"10\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><rect x=\"138\" y=\"108\" width=\"90\" height=\"64\" fill=\"#ffffff\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"183\" y=\"80\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Sáng</text><text class=\"en\" x=\"183\" y=\"103\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Morning</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"92\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Táo</text><text class=\"en\" x=\"92\" y=\"161\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Apples</text></g><text x=\"183\" y=\"148\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">4</text><g class=\"bi-svg\"><text class=\"vi\" x=\"314\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đọc 2 tên</text><text class=\"en\" x=\"314\" y=\"125\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Read labels</text></g></svg>",
   "alt": {
    "vi": "Bảng chỉ mũi tên vào tên hàng và tên cột",
    "en": "Table pointing to row header and column header"
   }
  },
  "r-across": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"34\" y=\"62\" width=\"224\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"90\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Táo</text><text class=\"en\" x=\"76\" y=\"113\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Apples</text></g><text x=\"148\" y=\"98\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"218\" y=\"98\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">2</text><line x1=\"155\" y1=\"144\" x2=\"211\" y2=\"144\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"148,144 155,147.2 155,140.9\" fill=\"#16a34a\"/><polygon points=\"218,144 211,147.2 211,140.9\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đọc ngang</text><text class=\"en\" x=\"328\" y=\"113\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Across row</text></g></svg>",
   "alt": {
    "vi": "Hàng ngang Táo so sánh 4 và 2",
    "en": "Apple row comparing 4 and 2 across"
   }
  },
  "r-total": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"78\" y=\"24\" width=\"96\" height=\"172\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"126\" y=\"58\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">2</text><text x=\"126\" y=\"104\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">+ 5</text><line x1=\"90\" y1=\"126\" x2=\"162\" y2=\"126\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"126\" y=\"168\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">= 7</text><g class=\"bi-svg\"><text class=\"vi\" x=\"292\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cộng dọc</text><text class=\"en\" x=\"292\" y=\"125\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Sum column</text></g></svg>",
   "alt": {
    "vi": "Cột dọc Chiều cộng 2 + 5 = 7",
    "en": "Afternoon column summing 2 + 5 = 7"
   }
  },
  "r-tally": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"96\" y1=\"82\" x2=\"96\" y2=\"138\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"82\" x2=\"107\" y2=\"138\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"82\" x2=\"118\" y2=\"138\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"129\" y1=\"82\" x2=\"129\" y2=\"138\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"133\" x2=\"134\" y2=\"87\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><text x=\"186\" y=\"118\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">= 5</text><g class=\"bi-svg\"><text class=\"vi\" x=\"302\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1 bó = 5</text><text class=\"en\" x=\"302\" y=\"125\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">1 bundle = 5</text></g></svg>",
   "alt": {
    "vi": "Bó 5 vạch kiểm đếm bằng 5",
    "en": "Bundle of 5 tally marks equals 5"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Mai ghi 2 bó vạch kiểm đếm (mỗi bó 5) và 3 vạch rời. Có mấy bạn thích cam? Con tính nhanh thế nào?",
   "en": "Mai tallies orange votes with 2 crossed groups of 5 and 3 single marks. How many students in total? How do you count fast?"
  },
  "points": [
   {
    "vi": "Có tất cả 13 bạn thích cam.",
    "en": "There are 13 students who like oranges."
   },
   {
    "vi": "Đếm theo nhóm 5: hai nhóm là 10, cộng thêm 3 vạch lẻ là 13.",
    "en": "Count by fives: two groups make 10, plus 3 extra marks makes 13."
   }
  ],
  "model": {
   "vi": "Có tất cả 13 bạn. Mỗi bó gạch chéo là 5 bạn nên 2 bó là 10 bạn. Cộng thêm 3 vạch lẻ nữa được 13 bạn.",
   "en": "There are 13 students. Each crossed bundle is 5, so 2 bundles make 10. Adding 3 single marks gives 13 students."
  },
  "explain": {
   "vi": "Nhóm vạch kiểm đếm 5 giúp con đếm nhanh bằng phép nhân hoặc đếm nhảy 5, ít bị nhầm.",
   "en": "Bundling tallies in fives lets you count fast by 5s with fewer mistakes."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><line x1=\"44\" y1=\"76\" x2=\"44\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"76\" x2=\"55\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"76\" x2=\"66\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"77\" y1=\"76\" x2=\"77\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"39\" y1=\"127\" x2=\"82\" y2=\"81\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"124\" y1=\"76\" x2=\"124\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"135\" y1=\"76\" x2=\"135\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"146\" y1=\"76\" x2=\"146\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"157\" y1=\"76\" x2=\"157\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"119\" y1=\"127\" x2=\"162\" y2=\"81\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"210\" y1=\"76\" x2=\"210\" y2=\"132\" stroke=\"#16a34a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"226\" y1=\"76\" x2=\"226\" y2=\"132\" stroke=\"#16a34a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"242\" y1=\"76\" x2=\"242\" y2=\"132\" stroke=\"#16a34a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"266\" y1=\"104\" x2=\"298\" y2=\"104\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"306,104 298,107.6 298,100.4\" fill=\"#ea580c\"/><circle cx=\"344\" cy=\"104\" r=\"24\" fill=\"#ea580c\"/><text x=\"344\" y=\"113\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Hai bó 5 vạch kiểm đếm và 3 vạch rời",
    "en": "Two bundles of 5 tallies and 3 single marks"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
