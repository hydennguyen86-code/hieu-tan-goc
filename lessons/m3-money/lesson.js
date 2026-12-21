/* [new-n1] m3-money - Tiền Việt Nam (lớp 3, phạm vi đến 100 000 đồng). Original text and figures.
 * Notes in figures are plain coloured rectangles with a big number: NOT copies of real banknotes. Prices are illustrative. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PURPLE = '#7c3aed', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d';
  var LOOK = {
    1000: { f: '#b9a0c4', s: '#5b3f6b', t: '#2e1a3a' }, 2000: { f: '#a9bbb0', s: '#3f5a4b', t: '#1b2c23' },
    5000: { f: '#2f5fb0', s: '#1a3a75', t: '#ffffff' }, 10000: { f: '#c9ae4a', s: '#7a621a', t: '#3a2f08' },
    20000: { f: '#5bbbe0', s: '#1f6f93', t: '#0b2f40' }, 50000: { f: '#e58aab', s: '#a03860', t: '#4a0f26' },
    100000: { f: '#6fb36f', s: '#2f6a2f', t: '#0f2e0f' }
  };
  function sp(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 14) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  /* a note: w x w/2 rectangle, inner frame, big number */
  function bill(x, y, w, den) {
    var l = LOOK[den], h = w / 2, txt = sp(den), fit = Math.floor((w * 0.86 - 17) / (txt.length * 0.55));
    var size = Math.max(18, Math.min(fit, Math.round(w * [0.30, 0.25, 0.21][Math.min(2, Math.max(0, txt.length - 5))])));
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + l.f + '" stroke="' + l.s + '" stroke-width="3"/>' +
      '<rect x="' + (x + w * 0.07) + '" y="' + (y + h * 0.14) + '" width="' + (w * 0.86) + '" height="' + (h * 0.72) + '" rx="4" fill="none" stroke="' + l.t + '" stroke-width="1.5" opacity="0.45"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h * 0.65) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + l.t + '">' + sp(den) + '</text>';
  }

  /* hook: 5 notes of 1 000 vs one note of 50 000 */
  var figHook = (function () {
    var s = '<svg viewBox="0 0 400 296" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="296" fill="#f8fafc"/>', i;
    for (i = 0; i < 5; i++) s += bill(10 + (i % 3) * 73, 28 + Math.floor(i / 3) * 44, 70, 1000);
    s += T(110, 154, 'Nam: 5 tờ', 'Nam: 5 notes', { size: 22, weight: 800, fill: INK });
    s += bill(234, 42, 152, 50000);
    s += T(310, 154, 'Mai: 1 tờ', 'Mai: 1 note', { size: 22, weight: 800, fill: INK });
    s += T(200, 232, 'Nhiều tờ hơn có hơn tiền?', 'More notes: more money?', { size: 22, weight: 700, fill: MUTED });
    return s + '</svg>';
  })();

  /* the seven notes */
  var figDenoms = (function () {
    var names = { 1000: ['một nghìn', 'one thousand'], 2000: ['hai nghìn', 'two thousand'], 5000: ['năm nghìn', 'five thousand'], 10000: ['mười nghìn', 'ten thousand'],
      20000: ['hai mươi nghìn', 'twenty thousand'], 50000: ['năm mươi nghìn', 'fifty thousand'], 100000: ['một trăm nghìn', 'one hundred thousand'] };
    var s = '<svg viewBox="0 0 400 624" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="624" fill="#f8fafc"/>';
    [1000, 2000, 5000, 10000, 20000, 50000].forEach(function (d, i) {
      var x = 18 + (i % 2) * 194, y = 16 + Math.floor(i / 2) * 150;
      s += bill(x, y, 170, d) + T(x + 85, y + 114, names[d][0], names[d][1], { size: 22, weight: 700, fill: INK });
    });
    s += bill(115, 466, 170, 100000) + T(200, 580, names[100000][0], names[100000][1], { size: 22, weight: 700, fill: INK });
    return s + '</svg>';
  })();

  /* ---------- Picture-first kit (grade 3 reads little): big notes, numbers, at most a few words ---------- */
  function pic(inner, height) { var h = height || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* a price tag with a number on it */
  function tag(x, y, w, h, txt, size) {
    return box(x, y, w, h, '#fef3c7', '#b45309', 12) + '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + Math.round(size * 0.36)) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="#7c2d12">' + txt + '</text>';
  }
  function sign(x, y, ch, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 34) + '" font-weight="800" fill="' + (fill || INK) + '">' + ch + '</text>'; }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(cx, cy, r) { return '<path d="M' + (cx - r) + ',' + (cy - r) + ' L' + (cx + r) + ',' + (cy + r) + ' M' + (cx + r) + ',' + (cy - r) + ' L' + (cx - r) + ',' + (cy + r) + '" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>'; }
  /* n notes of one kind in a pile, each a little lower and to the right: all n edges stay visible */
  function stack(x, y, w, den, n) { var s = ''; for (var i = 0; i < n; i++) s += bill(x + i * 5, y + i * 5, w, den); return s; }
  /* n notes in a grid: cols per row */
  function grid(x, y, w, den, n, cols, gap) { var s = ''; for (var i = 0; i < n; i++) s += bill(x + (i % cols) * (w + gap), y + Math.floor(i / cols) * (w / 2 + gap), w, den); return s; }
  /* a sum made only of numbers: the same line in every language (one line, no English copy under it) */
  function eq(x, y, str, size, fill) { return T(x, y, str, str, { size: size || 28, weight: 800, fill: fill || PURPLE }); }
  function lbl(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || INK }); }

  /* chain 1: why one 10 000 note is worth ten 1 000 notes */
  var picTwo = pic(grid(16, 46, 68, 1000, 5, 5, 7) + eq(200, 165, '5 × 1 000 = 5 000'));
  var picTenRow = pic(grid(16, 22, 68, 1000, 10, 5, 7) + eq(200, 165, '10 × 1 000 = 10 000'));
  var picStack = pic(stack(20, 18, 112, 1000, 10) + sign(207, 86, '=', 44) + bill(235, 40, 140, 10000) +
    lbl(99, 160, '10 tờ', '10 notes', 22) + lbl(305, 160, '1 tờ', '1 note', 22));
  var picFifty = pic(grid(6, 16, 76, 10000, 5, 5, 2) + sign(200, 92, '=', 40) + bill(130, 106, 140, 50000) +
    eq(200, 206, '5 × 10 000 = 50 000', 22, INK));

  /* myth: thirteen 2 000 notes against one 50 000 note */
  var picMyth = pic(grid(6, 16, 66, 2000, 13, 4, 3) + bill(282, 50, 106, 50000) +
    eq(200, 196, '26 000 < 50 000', 30, RED));

  /* one amount, three ways: 15 000 */
  var figWays = (function () {
    var s = '<svg viewBox="0 0 400 266" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="266" rx="16" fill="#f8fafc"/>';
    [[10000, 5000], [10000, 2000, 2000, 1000], [5000, 5000, 5000]].forEach(function (row, r) {
      var y = 14 + r * 84, bw = 76, step = 80;
      row.forEach(function (d, i) { s += bill(10 + i * step, y, bw, d); });
      s += lbl(356, y + 20, row.length + ' tờ', row.length + ' notes', 22, r ? INK : GREEN);
    });
    return s + '</svg>';
  })();

  /* chain 2: biggest note that is not over what is left */
  function pick(left, tooBig, good, sum) {
    return pic(tag(14, 34, 126, 58, left, 28) + bill(154, 34, 110, tooBig) + cross(209, 61, 22) + bill(278, 34, 110, good) + tick(315, 112) +
      eq(200, 186, sum, 24));
  }
  var picPick1 = pick('35 000', 50000, 20000, '35 000 − 20 000 = 15 000');
  var picPick2 = pick('15 000', 20000, 10000, '15 000 − 10 000 = 5 000');
  var picPick3 = pick('5 000', 10000, 5000, '5 000 − 5 000 = 0');
  var picThree = pic(bill(16, 36, 104, 20000) + sign(134, 72, '+', 32) + bill(148, 36, 104, 10000) + sign(266, 72, '+', 32) + bill(280, 36, 104, 5000) +
    eq(200, 140, '= 35 000', 32) + lbl(200, 184, 'ít tờ nhất', 'fewest notes', 22, GREEN));
  var picPairs = pic(
    bill(10, 20, 100, 20000) + sign(121, 50, '+', 28) + bill(132, 20, 100, 20000) + eq(292, 52, '40 000', 26, INK) + cross(380, 42, 14) + lbl(292, 84, 'thừa', 'too much', 22, RED) +
    bill(10, 124, 100, 20000) + sign(121, 154, '+', 28) + bill(132, 124, 100, 10000) + eq(292, 156, '30 000', 26, INK) + cross(380, 146, 14) + lbl(292, 188, 'thiếu', 'too little', 22, RED), 232);

  /* chain 3: change */
  function notebook(x, y) {
    var s = box(x, y, 100, 128, '#bfdbfe', '#1d4ed8', 8), i;
    for (i = 0; i < 5; i++) s += '<circle cx="' + (x + 12) + '" cy="' + (y + 18 + i * 23) + '" r="5" fill="#fff" stroke="#1d4ed8" stroke-width="2"/>';
    return s + '<rect x="' + (x + 32) + '" y="' + (y + 30) + '" width="54" height="28" rx="4" fill="#fff" stroke="#1d4ed8" stroke-width="2"/>';
  }
  var picBook = pic(notebook(50, 18) + tag(40, 158, 120, 46, '12 000', 26) + bill(220, 50, 150, 20000) + lbl(295, 166, 'con có', 'you have', 22));
  var seller = '<circle cx="306" cy="48" r="20" fill="#fcd34d" stroke="#92400e" stroke-width="3"/>' +
    '<rect x="276" y="70" width="60" height="44" rx="14" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3"/>' +
    '<rect x="240" y="108" width="140" height="26" rx="6" fill="#d6d3d1" stroke="#57534e" stroke-width="3"/>';
  var picGive = pic(bill(16, 40, 140, 20000) + arrow(170, 75, 228, 75) + seller + eq(200, 186, '20 000 > 12 000', 30));
  var picBack = pic(bill(43, 20, 100, 5000) + bill(158, 20, 100, 2000) + bill(273, 20, 100, 1000) +
    lbl(200, 104, 'trả lại con', 'back to you', 22, GREEN) + eq(200, 184, '20 000 − 12 000 = 8 000', 26));
  var picRule = pic(T(200, 58, 'Tiền thối = đã đưa − giá', 'Change = given − price', { size: 26, weight: 800, fill: PURPLE }) +
    lbl(215, 126, 'kiểm tra', 'check', 22, MUTED) + tick(18, 164) + eq(215, 184, '12 000 + 8 000 = 20 000', 26, GREEN));

  /* check: milk 8 000, pay with 10 000 */
  var picMilk = pic('<path d="M60,72 L105,30 L150,72 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="60" y="72" width="90" height="96" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' + lbl(105, 116, 'sữa', 'milk', 22, '#0369a1') +
    tag(45, 176, 120, 38, '8 000', 24) + bill(220, 58, 150, 10000) + lbl(295, 168, 'con đưa', 'you give', 22));

  /* key points */
  var picCompare = pic(grid(12, 26, 72, 1000, 5, 3, 6) + bill(285, 40, 105, 50000) + eq(200, 176, '5 000 < 50 000', 30, RED));
  var picSeven = pic([1000, 2000, 5000, 10000].map(function (d, i) { return bill(12 + i * 96, 14, 88, d); }).join('') +
    [20000, 50000, 100000].map(function (d, i) { return bill(60 + i * 96, 72, 88, d); }).join('') + lbl(200, 168, '7 loại tờ', '7 kinds of notes', 24));

  /* 50 000 given for 34 000 -> change 16 000 */
  var figChange = (function () {
    var s = '<svg viewBox="0 0 400 374" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="374" rx="16" fill="#f8fafc"/>';
    s += tag(26, 20, 134, 62, '34 000', 28) + lbl(93, 108, 'giá', 'price', 22);
    s += bill(216, 18, 150, 50000) + lbl(291, 108, 'con đưa', 'you give', 22);
    s += arrow(200, 144, 200, 174);
    s += bill(28, 184, 110, 10000) + bill(154, 184, 100, 5000) + bill(270, 184, 100, 1000) + lbl(200, 260, 'tiền thối', 'change', 22, GREEN);
    s += eq(200, 314, '50 000 − 34 000 = 16 000', 24) + tick(14, 338) + eq(212, 356, '34 000 + 16 000 = 50 000', 22, GREEN);
    return s + '</svg>';
  })();

  /* summary map: one idea at top, four stacked pictures */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, fill, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="360" height="232" rx="20" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 180, y + 146, title[0], title[1], { size: 22, weight: 800, fill: INK }) +
        (typeof sum === 'string' ? eq(x + 180, y + 208, sum, 24) : T(x + 180, y + 202, sum[0], sum[1], { size: 24, weight: 800, fill: PURPLE }));
    }
    var s = '<svg viewBox="0 0 400 1092" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1092" fill="#f8fafc"/>';
    s += '<rect x="80" y="16" width="240" height="64" rx="32" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + T(200, 44, 'đồng', 'dong', { size: 24, weight: 800, fill: '#4c1d95' });
    s += cell(20, 96, grid(30, 118, 66, 1000, 5, 3, 4) + sign(248, 160, '<', 36, RED) + bill(272, 124, 92, 50000),
      ['Đọc số, không đếm tờ', 'Read the number'], '5 000 < 50 000', '#fff', MUTED);
    s += cell(20, 344, bill(42, 376, 116, 10000) + sign(186, 416, '=', 40) + stack(214, 360, 100, 1000, 10),
      ['Đổi tiền', 'Exchange'], '10 000 = 10 × 1 000', '#fff', MUTED);
    s += cell(20, 592, bill(36, 624, 94, 20000) + sign(144, 656, '+', 28) + bill(158, 624, 94, 10000) + sign(266, 656, '+', 28) + bill(280, 624, 86, 5000),
      ['Ít tờ: tờ to trước', 'Fewest: big notes first'], ['20 000 + 10 000 + 5 000', '20,000 + 10,000 + 5,000'], '#fff', MUTED);
    s += cell(20, 840, bill(46, 872, 116, 50000) + sign(194, 910, '−', 36) + tag(224, 874, 130, 52, '34 000', 26),
      ['Tiền thối = đưa − giá', 'Change = given − price'], '50 000 − 34 000 = 16 000', '#dcfce7', GREEN);
    return s + '</svg>';
  })();

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 2 Unit 6, CC BY 4.0; words and pictures our own) ---------- */
  /* practice what-if after p-whatif: Nam's four 2 000 notes (c-more), one swapped for a 5 000 */
  var picSwap = pic(bill(20, 26, 86, 2000) + bill(112, 26, 86, 2000) + bill(204, 26, 86, 2000) + '<g class="swapped" opacity="0.55">' + bill(296, 26, 86, 2000) + '</g>' + cross(339, 47, 24) +
    arrow(339, 78, 339, 110, MUTED) + bill(296, 118, 86, 5000) +
    eq(150, 152, '3 × 2 000 + 5 000 = ?', 22, PURPLE) + lbl(150, 196, '? đồng', '? dong', 22, INK), 226);
  /* practice find-error after p-error: price 15 000, a 50 000 note, Bi says 45 000 */
  var picBiChange = pic(tag(24, 26, 150, 60, '15 000', 26) + bill(226, 18, 150, 50000) +
    box(24, 116, 352, 84, '#fff7ed', '#ea580c') + lbl(200, 150, 'Bi: thối 45 000 ?', 'Bi: change 45,000 ?', 22, '#c2410c'), 216);
  /* apply after a-compare: a wallet with 50 000, two 10 000 and 5 000 */
  var picWallet = pic(bill(36, 14, 156, 50000) + bill(208, 14, 156, 10000) + bill(36, 102, 156, 10000) + bill(208, 102, 156, 5000) +
    lbl(200, 210, 'Tổng: ? đồng', 'Total: ? dong', 22, PURPLE), 244);
  /* apply: two prices, paid with a 100 000 note */
  var picTwoBuy = pic(lbl(95, 34, 'Hộp bút màu', 'Colour pencils', 22, INK) + tag(20, 64, 150, 46, '35 000', 24) +
    lbl(95, 140, 'Tập vở', 'Notebook', 22, INK) + tag(20, 170, 150, 46, '25 000', 24) +
    arrow(186, 120, 222, 120, MUTED) + bill(232, 64, 150, 100000) + lbl(307, 180, 'Thối: ? đồng', 'Change: ? dong', 22, PURPLE), 232);

  KL.registerLesson({
    id: 'm3-money',
    version: 9,
    minutes: 20,
    summary: q('Một tờ 50 000 đồng nhiều tiền hơn năm tờ 1 000 đồng. Con học đọc tiền, trả đúng giá và tính tiền thối.', 'One 50,000 dong note is worth more than five 1,000 dong notes. Learn to read money, pay the price and work out change.'),

    terms: [
      { vi: 'đồng', en: 'dong (VND)', note: q('đơn vị tiền của Việt Nam', 'the money of Vietnam') },
      { vi: 'tờ tiền', en: 'banknote' },
      { vi: 'mệnh giá', en: 'denomination', note: q('số ghi trên tờ tiền, cho biết tờ ấy đáng bao nhiêu', 'the number on a note: how much it is worth') },
      { vi: 'nghìn', en: 'thousand', note: q('1 nghìn = 1 000', '1 thousand = 1,000') },
      { vi: 'giá', en: 'price' },
      { vi: 'trả đúng giá', en: 'pay the exact price' },
      { vi: 'tiền thối (tiền trả lại)', en: 'change', note: q('tiền người bán trả lại khi con đưa nhiều hơn giá', 'money the seller gives back when you pay more than the price') },
      { vi: 'đổi tiền', en: 'exchange money', note: q('đổi một tờ lấy nhiều tờ nhỏ cùng giá trị', 'swap one note for smaller notes of the same value') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Nhận biết tiền Việt Nam', en: 'Recognising Vietnamese banknotes' },
        url: 'https://www.youtube.com/watch?v=JIMdn9a90j8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Đổi tiền và tính với đơn vị đồng', en: 'Exchanging banknotes and calculating in dong' },
        url: 'https://www.youtube.com/watch?v=APH92ww1D6s' },
      { kind: 'video', lang: 'en', source: 'Math Mammoth', verified: '2026-11-30',
        title: { vi: 'Tính tiền trả lại', en: 'Making change' },
        url: 'https://www.youtube.com/watch?v=zWcCTA1bqGo' }
    ],

    steps: {
      hook: {
        scenario: q('Nam có 5 tờ 1 000 đồng. Mai chỉ có 1 tờ 50 000 đồng.', 'Nam has 5 notes of 1,000 dong. Mai has just 1 note of 50,000 dong.'),
        figure: { svg: figHook,
          alt: q('Bên trái 5 tờ tiền 1 000 đồng của Nam. Bên phải 1 tờ 50 000 đồng của Mai.', 'On the left, Nam\'s five 1,000 dong notes. On the right, Mai\'s single 50,000 dong note.') },
        prompt: q('Ai có nhiều tiền hơn?', 'Who has more money?'),
        options: [
          { text: q('Nam, vì bạn có nhiều tờ hơn', 'Nam, because he has more notes') },
          { text: q('Mai, dù chỉ có một tờ', 'Mai, even with only one note') },
          { text: q('Hai bạn có bằng nhau', 'They have the same') }
        ],
        answer: 1,
        reveal: q('Mai nhiều tiền hơn. 5 tờ 1 000 chỉ là 5 000 đồng. Tờ 50 000 gấp 10 lần thế.\nCon đọc **số** trên tờ, đừng đếm số tờ.', 'Mai has more. Five 1,000 notes make only 5,000 dong. The 50,000 note is 10 times as much.\nRead the **number** on each note. Do not count the notes.')
      },

      explore: {
        intro: q('Đây là quầy hàng của con. Bấm tờ tiền trong ví để trả. Có hai chế độ: **Quầy hàng** và **Đổi tiền**. Giá chỉ là ví dụ.', 'This is your shop counter. Tap notes in your wallet to pay. There are two views: **Shop** and **Exchange**. The prices are only examples.'),
        widget: 'm3-money/shop',
        tasks: [
          { id: 'fewest', auto: true, text: q('Chọn “Hộp bút màu” (35 000 đồng). Trả đúng 35 000 đồng bằng ít tờ nhất. Con cần mấy tờ?', 'Choose “Box of colour pencils” (35,000 dong). Pay exactly 35,000 with the FEWEST notes. How many do you need?') },
          { id: 'two-ways', auto: true, text: q('Chọn một món. Trả đúng giá bằng hai cách khác nhau. Cách nào ít tờ hơn?', 'Choose any item. Pay the exact price in two DIFFERENT ways. Which way uses fewer notes?') },
          { id: 'change', auto: true, text: q('Chọn “Bánh mì và vở” (27 000 đồng). Đưa một tờ 50 000 đồng. Tiền thối là bao nhiêu? Quầy trả lại con những tờ nào?', 'Choose “Bread roll and notebook” (27,000 dong). Hand over one 50,000 note. How much is the change? Which notes does the shop give back?') },
          { id: 'exchange', auto: true, text: q('Mở “Đổi tiền”. Chọn tờ 10 000 rồi bấm tờ 1 000. Chọn tờ 50 000 rồi bấm tờ 10 000. Mỗi lần được mấy tờ?', 'Open “Exchange”. Choose 10,000 and tap 1,000. Then choose 50,000 and tap 10,000. How many notes each time?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mỗi tờ tiền có một **số** lớn. Số ấy gọi là **mệnh giá**. Có 7 tờ con cần biết.', 'Every note has a big **number**. It is called the **denomination**. There are 7 notes to know.') },
          { type: 'figure', svg: figDenoms,
            alt: q('Bảy tờ tiền vẽ bằng hình chữ nhật màu, mỗi tờ có số lớn: 1 000, 2 000, 5 000, 10 000, 20 000, 50 000, 100 000. Dưới mỗi tờ là cách đọc: một nghìn, hai nghìn...', 'Seven notes drawn as coloured rectangles, each with a big number: 1,000, 2,000, 5,000, 10,000, 20,000, 50,000, 100,000. Under each note is how to say it: one thousand, two thousand...'),
            caption: q('Bảy tờ tiền, từ nhỏ đến lớn.', 'The seven notes, from smallest to biggest.') },
          { type: 'callout', kind: 'model', text: q('Tờ tiền ở đây chỉ là hình chữ nhật, màu gần giống tờ thật. Đừng nhận tiền bằng màu: 5 000 và 20 000 đều hơi xanh. Hãy đọc **số**.', 'The notes here are just rectangles with roughly the real colours. Do not go by colour: 5,000 and 20,000 are both bluish. Read the **number**.') },
          { type: 'chain', title: q('Vì sao 1 tờ 10 000 bằng 10 tờ 1 000?', 'Why is one 10,000 note worth ten 1,000 notes?'), items: [
            { svg: picTwo, alt: q('Năm tờ 1 000 đồng xếp một hàng. 5 × 1 000 = 5 000.', 'Five 1,000 dong notes in a row. 5 × 1,000 = 5,000.'),
              text: q('Năm tờ 1 000 là 5 000 đồng.', 'Five 1,000 notes make 5,000 dong.') },
            { svg: picTenRow, alt: q('Mười tờ 1 000 đồng xếp hai hàng. 10 × 1 000 = 10 000.', 'Ten 1,000 dong notes in two rows. 10 × 1,000 = 10,000.'),
              text: q('Thêm mỗi tờ là thêm 1 000. Đủ 10 tờ: 10 000.', 'Each note adds 1,000. Ten notes: 10,000.') },
            { svg: picStack, alt: q('Một xấp 10 tờ 1 000 bằng 1 tờ 10 000.', 'A pile of ten 1,000 notes equals one 10,000 note.'),
              text: q('Cửa hàng nhận như nhau: 10 tờ nhỏ hay 1 tờ 10 000.', 'The shop does not mind: ten small notes or one 10,000 note.') },
            { svg: picFifty, alt: q('Năm tờ 10 000 bằng một tờ 50 000. 5 × 10 000 = 50 000.', 'Five 10,000 notes equal one 50,000 note. 5 × 10,000 = 50,000.'),
              text: q('Cũng vậy: 5 tờ 10 000 = 1 tờ 50 000.', 'In the same way: five 10,000 notes = one 50,000 note.') }
          ] },
          { type: 'check', question: { id: 'c-more', type: 'mcq',
            prompt: q('Nam có 4 tờ 2 000. Mai có 1 tờ 5 000. Ai có nhiều tiền hơn?', 'Nam has 4 notes of 2,000. Mai has 1 note of 5,000. Who has more money?'),
            options: [
              { text: q('Nam: 4 tờ 2 000 là 8 000', 'Nam: four 2,000 notes make 8,000'), correct: true, feedback: q('Đúng! 4 × 2 000 = 8 000, nhiều hơn 5 000.', 'Yes! 4 × 2,000 = 8,000, which is more than 5,000.') },
              { text: q('Mai: tờ 5 000 lớn hơn tờ 2 000', 'Mai: a 5,000 note is bigger than a 2,000 note'), feedback: q('Tờ 5 000 to hơn thật. Nhưng Nam có tới 4 tờ: cộng cả 4 tờ rồi mới so.', 'A 5,000 note is bigger. But Nam has four notes: add all four before comparing.') },
              { text: q('Bằng nhau: 4 tờ 2 000 là 6 000', 'Equal: four 2,000 notes make 6,000'), feedback: q('Cộng lại nhé: 2 000 + 2 000 + 2 000 + 2 000 = 8 000, không phải 6 000. Mà 8 000 cũng không bằng 5 000.', 'Add again: 2,000 + 2,000 + 2,000 + 2,000 = 8,000, not 6,000. And 8,000 is not equal to 5,000.') }
            ],
            explain: q('So tiền: cộng giá trị các tờ. Đừng chỉ đếm số tờ.', 'To compare money, add the values of the notes. Do not just count notes.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nhiều tờ hơn là nhiều tiền hơn.”** Sai! 13 tờ 2 000 chỉ là 26 000. Một tờ 50 000 còn nhiều hơn.', '**“More notes means more money.”** Not true! Thirteen 2,000 notes are only 26,000. One 50,000 note is worth more.') },
          { type: 'figure', svg: picMyth,
            alt: q('13 tờ mệnh giá 2 000 bên trái, 1 tờ 50 000 đồng bên phải. 26 000 < 50 000.', 'Thirteen 2,000 notes on the left, one 50,000 dong note on the right. 26,000 < 50,000.') },
          { type: 'figure', svg: figWays,
            alt: q('Ba cách trả 15 000 đồng. 10 000 + 5 000: 2 tờ. 10 000 + 2 000 + 2 000 + 1 000: 4 tờ. 5 000 + 5 000 + 5 000: 3 tờ.', 'Three ways to pay 15,000 dong. 10,000 + 5,000: 2 notes. 10,000 + 2,000 + 2,000 + 1,000: 4 notes. 5,000 + 5,000 + 5,000: 3 notes.'),
            caption: q('Ba cách trả cùng 15 000. Chỉ khác số tờ.', 'Three ways to pay the same 15,000. Only the number of notes differs.') },
          { type: 'chain', title: q('Làm sao trả 35 000 bằng ít tờ nhất?', 'How can we pay 35,000 with the fewest notes?'), items: [
            { svg: picPick1, alt: q('Còn phải trả 35 000. Tờ 50 000 bị gạch vì quá lớn. Tờ 20 000 được chọn. 35 000 − 20 000 = 15 000.', '35,000 to pay. The 50,000 note is crossed out: too big. The 20,000 note is chosen. 35,000 − 20,000 = 15,000.'),
              text: q('Lấy tờ to nhất không quá 35 000: tờ 20 000.', 'Take the biggest note not over 35,000: the 20,000 note.') },
            { svg: picPick2, alt: q('Còn 15 000. Tờ 20 000 bị gạch vì quá lớn. Tờ 10 000 được chọn. 15 000 − 10 000 = 5 000.', '15,000 left. The 20,000 note is crossed out: too big. The 10,000 note is chosen. 15,000 − 10,000 = 5,000.'),
              text: q('Còn 15 000. Tờ to nhất không quá 15 000: tờ 10 000.', '15,000 is left. The biggest note not over 15,000: the 10,000 note.') },
            { svg: picPick3, alt: q('Còn 5 000. Tờ 10 000 bị gạch vì quá lớn. Tờ 5 000 được chọn. 5 000 − 5 000 = 0.', '5,000 left. The 10,000 note is crossed out: too big. The 5,000 note is chosen. 5,000 − 5,000 = 0.'),
              text: q('Còn 5 000: đúng một tờ 5 000. Xong!', '5,000 is left: exactly one 5,000 note. Done!') },
            { svg: picThree, alt: q('20 000 + 10 000 + 5 000 = 35 000, cách ít tờ nhất.', '20,000 + 10,000 + 5,000 = 35,000, fewest notes.'),
              text: q('Ba tờ khác nhau là đủ 35 000.', 'Three different notes make 35,000.') },
            { svg: picPairs, alt: q('Thử 2 tờ: 20 000 cộng 20 000 ra 40 000 là thừa. 20 000 cộng 10 000 ra 30 000 là thiếu.', 'Trying 2 notes: 20,000 plus 20,000 makes 40,000, too much. 20,000 plus 10,000 makes 30,000, too little.'),
              text: q('2 tờ thì không được: 40 000 thì thừa, 30 000 thì thiếu.', 'Two notes cannot do it: 40,000 is too much, 30,000 too little.') }
          ] },
          { type: 'chain', title: q('Vì sao có tiền thối, và tính thế nào?', 'Why is there change, and how do we work it out?'), items: [
            { svg: picBook, alt: q('Cuốn vở có thẻ giá 12 000. Bên cạnh là tờ 20 000 của con.', 'A notebook with a 12,000 price tag. Next to it, your 20,000 note.'),
              text: q('Vở giá 12 000. Con chỉ có tờ 20 000.', 'A notebook costs 12,000. You only have a 20,000 note.') },
            { svg: picGive, alt: q('Con đưa tờ 20 000 cho người bán. 20 000 > 12 000.', 'You hand the 20,000 note to the seller. 20,000 > 12,000.'),
              text: q('Con đưa tờ 20 000, nhiều hơn giá vở.', 'You hand over 20,000. That is more than the price.') },
            { svg: picBack, alt: q('Người bán trả lại con 5 000, 2 000 và 1 000, tức là 8 000. 20 000 − 12 000 = 8 000.', 'The seller gives you back 5,000, 2,000 and 1,000, that is 8,000. 20,000 − 12,000 = 8,000.'),
              text: q('Người bán giữ 12 000, trả lại con 8 000. Đó là tiền thối.', 'The seller keeps 12,000 and gives you back 8,000. That is the change.') },
            { svg: picRule, alt: q('Tiền thối = đã đưa − giá. Kiểm tra: 12 000 + 8 000 = 20 000.', 'Change = given − price. Check: 12,000 + 8,000 = 20,000.'),
              text: q('Tiền thối = đã đưa − giá. Cộng lại để kiểm tra.', 'Change = given − price. Add to check.') }
          ] },
          { type: 'figure', svg: figChange,
            alt: q('Món 34 000 đồng, con đưa tờ 50 000, nhận lại 10 000, 5 000 và 1 000. 50 000 − 34 000 = 16 000. Kiểm tra: 34 000 + 16 000 = 50 000.', 'An item costs 34,000 dong, you give a 50,000 note and get back 10,000, 5,000 and 1,000. 50,000 − 34,000 = 16,000. Check: 34,000 + 16,000 = 50,000.'),
            caption: q('Đưa 50 000 đồng cho món 34 000 đồng thì được thối 16 000 đồng.', 'Give 50,000 for 34,000: change is 16,000.') },
          { type: 'check', question: { id: 'c-change', type: 'numeric',
            prompt: q('Con mua hộp sữa 8 000 đồng, đưa tờ 10 000. Tiền thối là bao nhiêu đồng?', 'You buy a carton of milk for 8,000 dong and hand over a 10,000 note. How many dong is the change?'),
            figure: { svg: picMilk, alt: q('Hộp sữa giá 8 000 và tờ 10 000 con đưa.', 'A carton of milk at 8,000 and the 10,000 note you give.') },
            hint: q('Viết số, ví dụ 5000 hoặc 5 000.', 'Write the number, for example 5000.'),
            answer: 2000, unit: q('đồng', 'dong'),
            commonErrors: [{ value: 18000, feedback: q('18 000 là 10 000 + 8 000. Tiền thối là phần con nhận lại, nên ta trừ chứ không cộng.', '18,000 is 10,000 + 8,000. Change is what you get back, so we subtract, not add.') }, { value: 8000, feedback: q('8 000 là giá hộp sữa, người bán giữ số đó. Con nhận lại phần còn dư.', '8,000 is the price and the seller keeps it. You get back what is left over.') }],
            wrongFeedback: q('Lấy số đã đưa trừ đi giá: 10 000 − 8 000. Kiểm tra: giá + tiền thối = số đã đưa.', 'Take the money given and subtract the price: 10,000 − 8,000. Check: price + change = money given.'),
            explain: q('Tiền thối = đã đưa − giá: 10 000 − 8 000 = 2 000.', 'Change = given − price: 10,000 − 8,000 = 2,000.') } },
          { type: 'callout', kind: 'tip', text: q('Người bán hay nhẩm bằng cách đếm thêm. Giá 34 000, đưa 50 000: 34 lên 40 là 6, 40 lên 50 là 10. Vậy thối 16 000.', 'Sellers often count up in their head. Price 34,000, given 50,000: 34 up to 40 is 6, 40 up to 50 is 10. So the change is 16,000.') },
          { type: 'callout', kind: 'real', text: q('Đi chợ thì đi cùng người lớn. Đếm lại tiền thối ngay tại quầy. Mang tiền lẻ để dễ trả đúng giá.', 'Go to the market with a grown-up. Count your change at the counter. Carry small notes so you can pay the exact price.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: chữ "đồng" ở giữa, bốn hình xung quanh. Đọc số, không đếm tờ: 5 tờ 1 000 bé hơn 1 tờ 50 000. Đổi tiền: 1 tờ 10 000 bằng 10 tờ 1 000. Ít tờ, tờ to trước: 35 000 = 20 000 + 10 000 + 5 000. Tiền thối = đưa − giá: 50 000 − 34 000 = 16 000.', 'Map: the word "dong" in the middle, four pictures around it. Read the number: five 1,000 notes are less than one 50,000 note. Exchange: one 10,000 note equals ten 1,000 notes. Fewest notes, big ones first: 35,000 = 20,000 + 10,000 + 5,000. Change = given − price: 50,000 − 34,000 = 16,000.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picCompare, alt: q('5 tờ 1 000 và 1 tờ 50 000. 5 000 < 50 000.', 'Five 1,000 notes and one 50,000 note. 5,000 < 50,000.'),
            text: q('Đọc **số** trên tờ, đừng đếm tờ.', 'Read the **number**, do not count notes.') },
          { svg: picSeven, alt: q('Bảy tờ tiền: 1 000, 2 000, 5 000, 10 000, 20 000, 50 000, 100 000.', 'Seven notes: 1,000, 2,000, 5,000, 10,000, 20,000, 50,000, 100,000.'),
            text: q('Có 7 loại tờ. Màu chỉ giúp nhớ.', 'There are 7 notes. Colour only helps you remember.') },
          { svg: picStack, alt: q('10 tờ 1 000 bằng 1 tờ 10 000.', 'Ten 1,000 notes equal one 10,000 note.'),
            text: q('Đổi tiền: số tiền vẫn như cũ.', 'Exchanging: the amount stays the same.') },
          { svg: picThree, alt: q('20 000 + 10 000 + 5 000 = 35 000, ít tờ nhất.', '20,000 + 10,000 + 5,000 = 35,000, fewest notes.'),
            text: q('Muốn ít tờ: lấy tờ to trước.', 'Fewest notes: take big notes first.') },
          { svg: picRule, alt: q('Tiền thối = đã đưa − giá. Kiểm tra: 12 000 + 8 000 = 20 000.', 'Change = given − price. Check: 12,000 + 8,000 = 20,000.'),
            text: q('Tiền thối = đã đưa − giá.', 'Change = money given − price.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('10 tờ 1 000 là 10 nhóm bằng nhau: 10 × 1 000 = 10 000. 50 000 đổi được mấy tờ 10 000? Chia: 50 : 10 = 5.', 'Ten 1,000 notes are 10 equal groups: 10 × 1,000 = 10,000. How many 10,000 notes make 50,000? Divide: 50 ÷ 10 = 5.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Con hãy xếp các cách này theo số tiền, từ ít nhất đến nhiều nhất.', 'Put these in order of money, LEAST first:'),
            items: [
              { text: q('1 tờ 5 000', 'one 5,000 note') },
              { text: q('4 tờ 2 000', 'four 2,000 notes') },
              { text: q('3 tờ 5 000', 'three 5,000 notes') },
              { text: q('1 tờ 20 000', 'one 20,000 note') }
            ],
            wrongFeedback: q('Con tính tiền của từng cách trước (ví dụ 4 tờ 2 000 là 4 × 2 000), rồi mới xếp. Đừng xếp theo số tờ.', 'Work out the money of each one first (for example four 2,000 notes is 4 × 2,000), then put them in order. Do not order by the number of notes.'),
            explain: q('5 000 < 8 000 < 15 000 < 20 000. Một tờ 20 000 còn nhiều tiền hơn 3 tờ 5 000.', '5,000 < 8,000 < 15,000 < 20,000. The single 20,000 note is worth more than three 5,000 notes.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam có 3 tờ 2 000. Mai có 1 tờ 10 000. Nam nói: “Mình nhiều tiền hơn vì có 3 tờ.” Nam sai ở đâu?', 'Nam has three 2,000 notes. Mai has one 10,000 note. Nam says: “I have more money because I have 3 notes.” What is wrong?'),
            options: [
              { text: q('Nam đếm số tờ, đáng ra phải cộng giá trị các tờ', 'Nam counts notes, but should add their values'), correct: true, feedback: q('Đúng! 3 × 2 000 = 6 000, còn Mai có 10 000. Phải cộng giá trị rồi mới so sánh.', 'Yes! 3 × 2,000 = 6,000, but Mai has 10,000. Add the values, then compare.') },
              { text: q('Nam cộng sai, 3 tờ 2 000 phải là 8 000', 'Nam adds wrongly: three 2,000 notes make 8,000'), feedback: q('Chưa đúng, vì 2 000 + 2 000 + 2 000 = 6 000. Và dù là 8 000 thì vẫn ít hơn 10 000. Lỗi nằm ở cách so sánh.', 'No: 2,000 + 2,000 + 2,000 = 6,000. Even 8,000 would be less than 10,000. The mistake is in how he compares.') },
              { text: q('Nam đúng, người có nhiều tờ hơn thì có nhiều tiền hơn', 'Nam is right: more notes means more money'), feedback: q('Con thử đổi nhé. Mai đổi tờ 10 000 lấy 5 tờ 2 000, thì Mai có 5 tờ, nhiều hơn 3 tờ của Nam, mà số tiền của Mai vẫn không đổi.', 'Try swapping: Mai exchanges her 10,000 note for five 2,000 notes. She now has 5 notes, more than Nam\'s 3, and her money is the same.') }
            ],
            explain: q('So sánh tiền bằng tổng giá trị, không bằng số tờ.', 'Compare money by total value, not by the number of notes.') },

          { id: 'm3-mon-err-change', type: 'mcq', kind: 'find-error',
            prompt: q('Mua bánh mì 15 000 đồng, đưa tờ 50 000. Bi nói thối 45 000 đồng. Bi sai ở đâu?', 'A bread roll costs 15,000 dong. You give a 50,000 note. Bi says the change is 45,000 dong. What is wrong?'),
            figure: { svg: picBiChange, alt: q('Thẻ giá 15 000 đồng và tờ tiền 50 000 đồng phía trên câu nói của Bi rằng tiền thối là 45 000 đồng.', 'A 15,000 price tag and a 50,000 note above Bi saying the change is 45,000 dong.') },
            options: [
              { text: q('Trừ quên nhớ, đúng là 35 000 đồng', 'Forgot to regroup; change is 35,000 dong'), correct: true, feedback: q('Đúng rồi. 50 000 − 15 000 = 35 000 đồng. Kiểm tra lại: 15 000 + 35 000 = 50 000.', 'Right. 50,000 − 15,000 = 35,000 dong. Check: 15,000 + 35,000 = 50,000.') },
              { text: q('Phải cộng lại thành 65 000 đồng', 'Should add them to get 65,000 dong'), feedback: q('Chưa đúng. Tiền thối là phần nhận lại nên phải trừ, không cộng giá với tiền đã đưa.', 'Not yet. Change is what you get back, so subtract instead of adding price and money given.') },
              { text: q('Bi tính đúng, vì 50 trừ 5 bằng 45', 'Bi is right, because 50 minus 5 is 45'), feedback: q('Chưa đúng. Giá là 15 000, không phải 5 000. Thử cộng lại: 15 000 + 45 000 = 60 000.', 'Not yet. The price is 15,000, not 5,000. Check by adding: 15,000 + 45,000 = 60,000.') }
            ],
            explain: q('Nhẩm đếm thêm: từ 15 000 lên 20 000 là 5 000, lên 50 000 thêm 30 000 nữa. Tiền thối là 35 000 đồng.', 'Count up: 15,000 to 20,000 is 5,000, then to 50,000 is 30,000 more. Change is 35,000 dong.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Món hàng 15 000 đồng. Con định đưa tờ 20 000. Nếu con đưa tờ 50 000 thì sao?', 'An item costs 15,000 dong. You planned to give a 20,000 note. What if you give a 50,000 note?'),
            options: [
              { text: q('Vẫn mua được, tiền thối nhiều hơn', 'You can still buy it; the change is bigger'), correct: true, feedback: q('Đúng! Giá vẫn 15 000. Thối 50 000 − 15 000 = 35 000, thay vì 5 000.', 'Yes! The price is still 15,000. Change is 50,000 − 15,000 = 35,000, instead of 5,000.') },
              { text: q('Món hàng đắt lên vì con đưa tờ to hơn', 'The item costs more because the note is bigger'), feedback: q('Giá do món hàng quyết định, không đổi theo tờ con đưa. Con đưa nhiều hơn thì được thối nhiều hơn.', 'The item sets the price, not the note you hand over. If you give more, you get more change.') },
              { text: q('Tiền thối vẫn là 5 000 như cũ', 'The change is still 5,000, as before'), feedback: q('Tiền thối = đã đưa − giá. Đã đưa thay đổi thì tiền thối cũng đổi: 50 000 − 15 000 chứ không phải 20 000 − 15 000.', 'Change = given − price. If the money given changes, so does the change: 50,000 − 15,000, not 20,000 − 15,000.') }
            ],
            explain: q('Giá không đổi, nên đưa thêm bao nhiêu thì tiền thối tăng bấy nhiêu.', 'The price stays, so when you give more, the change grows by exactly that much.') },

          { id: 'm3-mon-whatif-swap-note', type: 'mcq', kind: 'what-if',
            prompt: q('Nam có 4 tờ 2 000. Nếu đổi một tờ thành tờ 5 000, Nam có bao nhiêu đồng?', 'Nam has four 2,000 notes. If he swaps one note for a 5,000 note, how many dong does he have?'),
            figure: { svg: picSwap, alt: q('Bốn tờ 2 000 đồng, tờ cuối gạch chéo có mũi tên đổi sang tờ 5 000 đồng, hỏi tổng số tiền mới.', 'Four 2,000 dong notes with the last one crossed out and an arrow swapping it for a 5,000 note.') },
            options: [
              { text: q('11 000 đồng', '11,000 dong'), correct: true, feedback: q('Đúng rồi. Còn 3 tờ 2 000 là 6 000, thêm 1 tờ 5 000 thành 11 000 đồng.', 'Right. Three 2,000 notes make 6,000, plus one 5,000 note makes 11,000 dong.') },
              { text: q('13 000 đồng', '13,000 dong'), feedback: q('Chưa đúng. Con đã cộng thêm 5 000 vào 8 000 mà quên bớt 1 tờ 2 000 đã đổi đi.', 'Not yet. You added 5,000 to 8,000 and forgot to take away the 2,000 note that was swapped.') },
              { text: q('9 000 đồng', '9,000 dong'), feedback: q('Chưa đúng. Đổi 1 tờ thì còn lại 3 tờ 2 000 là 6 000, không phải 4 000.', 'Not yet. Swapping one note leaves three 2,000 notes worth 6,000, not 4,000.') }
            ],
            explain: q('Bỏ 1 tờ 2 000 và nhận 1 tờ 5 000 nên tăng thêm 3 000: 8 000 + 3 000 = 11 000 đồng.', 'Swapping a 2,000 note for a 5,000 note adds 3,000: 8,000 + 3,000 = 11,000 dong.') },

          { id: 'p-enough', type: 'classify', kind: 'real-world',
            prompt: q('Con mua cuốn vở 27 000 đồng. Bộ tiền nào đủ để trả, bộ nào chưa đủ?', 'You buy a notebook for 27,000 dong. Which sets of notes are ENOUGH and which are NOT?'),
            buckets: [{ id: 'yes', label: q('Đủ tiền', 'Enough') }, { id: 'no', label: q('Chưa đủ', 'Not enough') }],
            items: [
              { text: q('1 tờ 20 000, 1 tờ 5 000 và 1 tờ 2 000', 'one 20,000, one 5,000 and one 2,000'), bucket: 'yes', feedback: q('20 000 + 5 000 + 2 000 = 27 000, vừa đủ.', '20,000 + 5,000 + 2,000 = 27,000: exactly enough.') },
              { text: q('13 tờ 2 000', 'thirteen 2,000 notes'), bucket: 'no', feedback: q('13 × 2 000 = 26 000, còn thiếu 1 000. Nhiều tờ mà vẫn chưa đủ.', '13 × 2,000 = 26,000, still 1,000 short. Many notes, but not enough.') },
              { text: q('1 tờ 50 000', 'one 50,000 note'), bucket: 'yes', feedback: q('50 000 lớn hơn 27 000, đủ trả và được thối.', '50,000 is more than 27,000: enough, and you get change.') },
              { text: q('5 tờ 5 000', 'five 5,000 notes'), bucket: 'no', feedback: q('5 × 5 000 = 25 000, thiếu 2 000.', '5 × 5,000 = 25,000, 2,000 short.') },
              { text: q('3 tờ 10 000', 'three 10,000 notes'), bucket: 'yes', feedback: q('3 × 10 000 = 30 000, đủ và thối 3 000.', '3 × 10,000 = 30,000: enough, with 3,000 change.') },
              { text: q('2 tờ 10 000 và 1 tờ 5 000', 'two 10,000 and one 5,000'), bucket: 'no', feedback: q('20 000 + 5 000 = 25 000, thiếu 2 000.', '20,000 + 5,000 = 25,000, 2,000 short.') }
            ],
            explain: q('Cộng giá trị các tờ rồi so với giá. Số tờ không quyết định.', 'Add up the values and compare with the price. The number of notes does not decide.') },

          { id: 'p-fewest', type: 'numeric', kind: 'compute',
            prompt: q('Trả đúng 65 000 đồng bằng ít tờ nhất. Cần mấy tờ?', 'Pay exactly 65,000 dong with the FEWEST notes. How many notes?'),
            answer: 3, unit: q('tờ', 'notes'),
            commonErrors: [
              { value: 2, feedback: q('Thử các cặp tờ lớn: 50 000 + 20 000 = 70 000, 50 000 + 10 000 = 60 000. Không cặp nào ra đúng 65 000.', 'Try the big pairs: 50,000 + 20,000 = 70,000, 50,000 + 10,000 = 60,000. No pair makes exactly 65,000.') },
              { value: 4, feedback: q('Có cách trả 4 tờ, nhưng còn cách ít hơn. Con thử lấy 50 000 trước, rồi lấy tờ lớn nhất không vượt quá 15 000.', 'Four notes works, but there is a way with fewer. Take 50,000 first, then the biggest note not over 15,000.') }
            ],
            wrongFeedback: q('Lấy tờ lớn nhất không vượt quá 65 000 (tờ 50 000), rồi làm tiếp với số còn lại.', 'Take the biggest note not over 65,000 (the 50,000 note), then carry on with what is left.'),
            explain: q('65 000 = 50 000 + 10 000 + 5 000, vậy là 3 tờ.', '65,000 = 50,000 + 10,000 + 5,000: 3 notes.') },

          { id: 'p-mul', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối phép nhân với đếm tổng số tiền nhiều tờ giống nhau\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Phép nhân</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Multiplication</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">6 nhóm × 5 000</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">6 groups × 5 000</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">6 tờ tiền mệnh giá giống nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">6 notes of the same value</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Tổng số tiền</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Total money</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">5 000 × 6 = ? đ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">5 000 × 6 = ? dong</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Nhân mệnh giá với số tờ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Multiply note value by count</text></g></svg>", alt: {"vi":"Có 6 tờ 5 000 đồng giống nhau nên dùng phép nhân 5 000 × 6 để tính tổng số tiền.","en":"Six identical 5 000 dong notes use multiplication 5 000 × 6 to find the total."} },
            prompt: q('Con có 6 tờ 5 000 đồng. Phép tính nào cho biết con có bao nhiêu tiền?', 'You have six 5,000 dong notes. Which calculation tells how much money you have?'),
            options: [
              { text: q('5 000 × 6 = 30 000', '5,000 × 6 = 30,000'), correct: true, feedback: q('Đúng! 6 nhóm bằng nhau, mỗi nhóm 5 000, nên là phép nhân.', 'Yes! Six equal groups of 5,000, so we multiply.') },
              { text: q('5 000 + 6 = 5 006', '5,000 + 6 = 5,006'), feedback: q('6 là số tờ, không phải số tiền. Ta không cộng số tờ với số tiền.', '6 is the number of notes, not money. We do not add notes to money.') },
              { text: q('5 000 × 6 = 3 000', '5,000 × 6 = 3,000'), feedback: q('Con chọn đúng phép nhân nhưng thiếu số 0. 5 × 6 = 30, nên 5 nghìn × 6 = 30 nghìn, tức là 30 000.', 'Right operation but a zero is missing: 5 × 6 = 30, so 5 thousand × 6 = 30 thousand, that is 30,000.') }
            ],
            explain: q('Nhiều tờ cùng loại là các nhóm bằng nhau, nên con dùng phép nhân như ở bài nhân chia.', 'Many notes of one kind are equal groups: use multiplication, as in the multiply-and-divide lesson.') }
        ]
      },

      apply: {
        intro: q('Giờ con làm người đi mua. Hãy tính **trước**, rồi kiểm tra lại bằng phép cộng.', 'Now you are the shopper. Work it out **first**, then check by adding.'),
        questions: [
          { id: 'a-change', type: 'numeric', kind: 'real-world',
            prompt: q('Con mua bánh mì và cuốn vở, hết 27 000 đồng. Con đưa 1 tờ 50 000. Tiền thối là bao nhiêu đồng?', 'You buy a bread roll and a notebook for 27,000 dong. You give one 50,000 note. How many dong is the change?'),
            hint: q('Viết số, ví dụ 5000 hoặc 5 000.', 'Write the number, for example 5000.'),
            answer: 23000, unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 77000, feedback: q('77 000 là 50 000 + 27 000. Tiền thối là phần dư nên ta trừ.', '77,000 is 50,000 + 27,000. Change is the extra, so we subtract.') },
              { value: 27000, feedback: q('27 000 là giá món hàng. Người bán giữ số đó, con nhận lại phần còn lại.', '27,000 is the price. The seller keeps it and you get back the rest.') },
              { value: 13000, feedback: q('Con trừ lệch rồi. Kiểm tra: 27 000 + 13 000 vẫn thiếu 10 000 so với 50 000.', 'The subtraction slipped. Check: 27,000 + 13,000 is still 10,000 short of 50,000.') }
            ],
            wrongFeedback: q('Lấy số đã đưa trừ đi giá: 50 000 − 27 000. Kiểm tra bằng cộng: giá + tiền thối phải ra 50 000.', 'Take the money given and subtract the price: 50,000 − 27,000. Check by adding: price + change must make 50,000.'),
            explain: q('50 000 − 27 000 = 23 000. Kiểm tra: 27 000 + 23 000 = 50 000.', '50,000 − 27,000 = 23,000. Check: 27,000 + 23,000 = 50,000.') },

          { id: 'a-canteen', type: 'numeric', kind: 'real-world',
            prompt: q('Ở căng tin, bánh mì 15 000 đồng và hộp sữa 8 000 đồng. Con mua cả hai và đưa 30 000. Tiền thối là bao nhiêu đồng?', 'At the canteen a bread roll is 15,000 dong and a carton of milk is 8,000 dong. You buy both and give 30,000. How many dong is the change?'),
            hint: q('Cộng giá hai món trước, rồi mới tính tiền thối.', 'Add the two prices first, then work out the change.'),
            answer: 7000, unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 23000, feedback: q('23 000 là tổng giá hai món. Đó là số tiền người bán giữ, chưa phải tiền thối.', '23,000 is the total price of both. That is what the seller keeps, not yet the change.') },
              { value: 15000, feedback: q('15 000 là giá bánh mì. Con mới trừ giá bánh mì, quên hộp sữa.', '15,000 is the price of the bread roll. You subtracted only the bread roll and forgot the milk.') }
            ],
            wrongFeedback: q('Trước hết, 15 000 + 8 000 = 23 000. Sau đó, lấy 30 000 trừ tổng giá đó.', 'Step 1: 15,000 + 8,000 = 23,000. Step 2: subtract that total from 30,000.'),
            explain: q('Tổng giá là 23 000, nên tiền thối là 30 000 − 23 000 = 7 000.', 'Total price 23,000, change 30,000 − 23,000 = 7,000.') },

          { id: 'a-compare', type: 'mcq', kind: 'real-world',
            prompt: q('Bố cho con xem hai cách trả 40 000 đồng. Cách A là 2 tờ 20 000. Cách B là 8 tờ 5 000. Ý nào đúng?', 'Dad shows two ways to pay 40,000 dong: (A) two 20,000 notes; (B) eight 5,000 notes. Which is true?'),
            options: [
              { text: q('Bằng nhau, cách A chỉ gọn hơn', 'Equal; A is just neater'), correct: true, feedback: q('Đúng! 2 × 20 000 và 8 × 5 000 đều ra 40 000. Cách A ít tờ nên gọn hơn.', 'Yes! Both 2 × 20,000 and 8 × 5,000 make 40,000. Way A uses fewer notes, so it is neater.') },
              { text: q('Cách B nhiều tiền hơn vì có 8 tờ', 'B is more money because it has 8 notes'), feedback: q('8 × 5 000 ra đúng 40 000, bằng cách A. Số tờ nhiều không làm tiền nhiều hơn.', '8 × 5,000 makes 40,000, the same as A. More notes does not make more money.') },
              { text: q('Cách A nhiều tiền hơn vì tờ 20 000 to hơn', 'A is more money because 20,000 is a bigger note'), feedback: q('Tờ 20 000 to hơn, nhưng A chỉ có 2 tờ. Nhân lên: 2 × 20 000 cũng bằng cách B.', 'The 20,000 note is bigger, but A has only 2 of them. Multiply: 2 × 20,000 equals B.') }
            ],
            explain: q('Hai cách trả có thể cùng số tiền. Chúng chỉ khác nhau ở số tờ.', 'Two ways to pay can be the same amount. They only differ in the number of notes.') },

          { id: 'm3-mon-apply-group-notes', type: 'mcq', kind: 'real-world',
            prompt: q('Trong ví có 1 tờ 50 000, 2 tờ 10 000 và 1 tờ 5 000. Tổng là mấy đồng?', 'A wallet holds one 50,000 note, two 10,000 notes and one 5,000 note. How many dong in total?'),
            figure: { svg: picWallet, alt: q('Bốn tờ tiền xếp gọn gồm một tờ 50 000, hai tờ 10 000 và một tờ 5 000 đồng.', 'Four banknotes neatly arranged: one 50,000, two 10,000 and one 5,000 dong note.') },
            options: [
              { text: q('75 000 đồng', '75,000 dong'), correct: true, feedback: q('Đúng rồi. 2 tờ 10 000 là 20 000. Cộng dồn: 50 000 + 20 000 + 5 000 = 75 000 đồng.', 'Right. Two 10,000 notes make 20,000. Total: 50,000 + 20,000 + 5,000 = 75,000 dong.') },
              { text: q('65 000 đồng', '65,000 dong'), feedback: q('Chưa đúng. Con mới tính 1 tờ 10 000 thôi. Trong ví có tới 2 tờ 10 000 là 20 000.', 'Not yet. You counted only one 10,000 note. There are two 10,000 notes, making 20,000.') },
              { text: q('80 000 đồng', '80,000 dong'), feedback: q('Chưa đúng. 50 000 + 20 000 = 70 000, thêm 5 000 nữa là 75 000, chưa tới 80 000.', 'Not yet. 50,000 + 20,000 = 70,000, plus 5,000 is 75,000, less than 80,000.') }
            ],
            explain: q('Đếm từ tờ to xuống tờ nhỏ: 50 000 → 60 000 → 70 000 → 75 000 đồng.', 'Count from the biggest note down: 50,000 → 60,000 → 70,000 → 75,000 dong.') },

          { id: 'm3-mon-apply-buy-two-change', type: 'mcq', kind: 'real-world',
            prompt: q('Hộp bút màu 35 000 đồng, tập vở 25 000 đồng. Đưa tờ 100 000, tiền thối bao nhiêu?', 'A box of colour pencils costs 35,000 dong and a notebook costs 25,000 dong. You give a 100,000 note. What is the change?'),
            figure: { svg: picTwoBuy, alt: q('Hai thẻ giá 35 000 đồng và 25 000 đồng đặt cạnh tờ tiền 100 000 đồng, hỏi số tiền thối.', 'Two price tags of 35,000 and 25,000 dong beside a 100,000 note asking for the change.') },
            options: [
              { text: q('40 000 đồng', '40,000 dong'), correct: true, feedback: q('Đúng rồi. Tổng hai món là 60 000 đồng. Tiền thối là 100 000 − 60 000 = 40 000 đồng.', 'Right. Both items cost 60,000 dong. Change is 100,000 − 60,000 = 40,000 dong.') },
              { text: q('60 000 đồng', '60,000 dong'), feedback: q('Chưa đúng. 60 000 đồng là tổng tiền hai món người bán giữ, chưa trừ khỏi tờ 100 000.', 'Not yet. 60,000 dong is the total price the seller keeps, not yet taken from 100,000.') },
              { text: q('65 000 đồng', '65,000 dong'), feedback: q('Chưa đúng. Con mới trừ giá hộp bút màu 35 000, quên trừ thêm tập vở 25 000 đồng.', 'Not yet. You only subtracted the 35,000 colour pencils and forgot the 25,000 notebook.') }
            ],
            explain: q('Cộng hai món trước: 35 000 + 25 000 = 60 000. Sau đó trừ: 100 000 − 60 000 = 40 000 đồng.', 'Add both items first: 35,000 + 25,000 = 60,000. Then subtract: 100,000 − 60,000 = 40,000 dong.') }
        ],
        mission: q('Đi chợ hoặc tiệm tạp hoá cùng bố mẹ. Hỏi giá một món, nhẩm trước: đưa tờ này thì được thối bao nhiêu? Con tự trả tiền, rồi đếm lại tiền thối. Có đúng như con nhẩm không?', 'Go to the market or a corner shop with your parents. Ask the price of one item and work it out first: if I give this note, how much change? Pay yourself, then count the change. Is it what you worked out?')
      },

      review: {
        cards: [
          { id: 'read-number', front: q('Muốn biết tờ tiền đáng bao nhiêu, con nhìn gì?', 'How do you know what a note is worth?'),
            back: q('Con nhìn số lớn ghi trên tờ (mệnh giá). Màu chỉ giúp nhớ, vì có hai tờ cùng hơi xanh.', 'Look at the big **number** on it (the denomination). Colour only helps memory, since some notes are both bluish.'),
            figure: { svg: figDenoms, alt: q('Bảy tờ tiền với số lớn.', 'Seven notes with big numbers.') } },
          { id: 'myth-more', front: q('Nhiều tờ hơn thì có nhiều tiền hơn. Câu này đúng hay sai? Con cho ví dụ.', 'True or false: more notes means more money? Give an example.'),
            back: q('Sai. 13 tờ 2 000 chỉ là 26 000, còn 1 tờ 50 000 nhiều hơn. Phải cộng giá trị các tờ.', 'False. Thirteen 2,000 notes are only 26,000, but one 50,000 note is worth more. Add up the values.'),
            figure: { svg: figHook, alt: q('5 tờ 1 000 và 1 tờ 50 000.', 'Five 1,000 notes and one 50,000 note.') } },
          { id: 'ten-thousand', front: q('Một tờ 10 000 đổi được mấy tờ 1 000? Vì sao?', 'How many 1,000 notes equal one 10,000 note? Why?'),
            back: q('10 tờ, vì 10 × 1 000 = 10 000. Đổi tiền chỉ đổi số tờ, không đổi số tiền.', '10 notes, because 10 × 1,000 = 10,000. Exchanging changes the number of notes, not the amount.') },
          { id: 'fewest', front: q('Muốn trả 35 000 bằng ít tờ nhất, con bắt đầu từ tờ nào?', 'To pay 35,000 with the fewest notes, which note do you start with?'),
            back: q('Tờ lớn nhất không vượt quá 35 000, là 20 000. Rồi đến 10 000, rồi 5 000. Chỉ cần 3 tờ.', 'The biggest note not over 35,000: the 20,000 note. Then 10,000, then 5,000: only 3 notes.') },
          { id: 'change-rule', front: q('Tiền thối tính thế nào? Kiểm tra ra sao?', 'How do you work out change? How do you check it?'),
            back: q('Tiền thối = tiền đã đưa − giá. Kiểm tra: giá + tiền thối = tiền đã đưa.', 'Change = money given − price. Check: price + change = money given.') },
          { id: 'change-27', front: q('Con đưa 50 000 cho món 34 000. Thối bao nhiêu? Hãy nhẩm bằng cách đếm thêm.', 'Give 50,000 for a 34,000 item. What is the change? Count up in your head.'),
            back: q('Từ 34 lên 40 là 6, từ 40 lên 50 là 10, cộng lại 16. Thối 16 000.', 'From 34 to 40 is 6, from 40 to 50 is 10, together 16. Change: 16,000.'),
            figure: { svg: figChange, alt: q('Đưa 50 000, giá 34 000, thối 16 000.', 'Give 50,000, price 34,000, change 16,000.') } },
          { id: 'mul-link', front: q('Con có 6 tờ 5 000. Tổng là bao nhiêu? Vì sao dùng phép nhân?', 'You have six 5,000 notes. How much in total? Why multiply?'),
            back: q('6 × 5 000 = 30 000, vì là 6 nhóm bằng nhau, mỗi nhóm 5 000.', '6 × 5,000 = 30,000, because they are 6 equal groups of 5,000.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-money", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><text x=\"96\" y=\"38\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Nam</text><rect x=\"34\" y=\"52\" width=\"124\" height=\"38\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"96\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2 000 đ</text><rect x=\"34\" y=\"98\" width=\"124\" height=\"38\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"96\" y=\"124\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2 000 đ</text><rect x=\"34\" y=\"144\" width=\"124\" height=\"38\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"96\" y=\"170\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2 000 đ</text><circle cx=\"200\" cy=\"114\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"122\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text><text x=\"304\" y=\"38\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">Mai</text><rect x=\"236\" y=\"86\" width=\"134\" height=\"54\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"303\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10 000 đ</text></svg>",
   "alt": {
    "vi": "Nam có 3 tờ 2 000 đ, Mai có 1 tờ 10 000 đ",
    "en": "Nam has three 2 000 bills, Mai has one 10 000 bill"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"30\" y=\"32\" width=\"130\" height=\"68\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"95\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">15 000 đ</text><rect x=\"30\" y=\"126\" width=\"116\" height=\"48\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"88\" y=\"157\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">20 000 đ</text><line x1=\"154\" y1=\"150\" x2=\"204\" y2=\"150\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"212,150 204,153.6 204,146.4\" fill=\"#16a34a\"/><rect x=\"220\" y=\"126\" width=\"124\" height=\"48\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"282\" y=\"157\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">50 000 đ</text><g class=\"bi-svg\"><text class=\"vi\" x=\"290\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Thối: ?</text><text class=\"en\" x=\"290\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Change: ?</text></g></svg>",
   "alt": {
    "vi": "Truyện 15 000 đ, đổi tiền trả từ 20 000 đ sang 50 000 đ",
    "en": "Comic 15 000, changing payment from 20 000 to 50 000"
   }
  },
  "p-enough": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"34\" y=\"46\" width=\"132\" height=\"128\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">27 000 đ</text><rect x=\"208\" y=\"36\" width=\"162\" height=\"62\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"289\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">Đủ</text><text class=\"en\" x=\"289\" y=\"85\" text-anchor=\"middle\" font-size=\"18\" fill=\"#16a34a\">Enough</text></g><rect x=\"208\" y=\"122\" width=\"162\" height=\"62\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"289\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Chưa đủ</text><text class=\"en\" x=\"289\" y=\"171\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Not enough</text></g></svg>",
   "alt": {
    "vi": "Cuốn vở 27 000 đ cạnh khay Đủ và Chưa đủ",
    "en": "Notebook 27 000 beside Enough and Not enough trays"
   }
  },
  "p-fewest": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"28\" y=\"42\" width=\"144\" height=\"136\" rx=\"20\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"3\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">65 000 đ</text><line x1=\"180\" y1=\"110\" x2=\"218\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"226,110 218,113.6 218,106.4\" fill=\"#ea580c\"/><rect x=\"234\" y=\"60\" width=\"146\" height=\"100\" rx=\"12\" fill=\"#fff\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">? tờ</text><text class=\"en\" x=\"307\" y=\"125\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">? fewest</text></g></svg>",
   "alt": {
    "vi": "Ba lô 65 000 đ hỏi số tờ tiền ít nhất",
    "en": "Backpack 65 000 asking fewest bills"
   }
  },
  "a-change": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"24\" y=\"46\" width=\"130\" height=\"84\" rx=\"12\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"89\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#d97706\">27 000 đ</text><rect x=\"184\" y=\"58\" width=\"136\" height=\"60\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"252\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">50 000 đ</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Thối: ? đ</text><text class=\"en\" x=\"200\" y=\"189\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Change: ?</text></g><circle cx=\"354\" cy=\"88\" r=\"22\" fill=\"#ea580c\"/><text x=\"354\" y=\"96\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Hàng 27 000 đ, đưa 50 000 đ hỏi tiền thối",
    "en": "Items 27 000, paid 50 000 asking change"
   }
  },
  "a-compare": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"34\" y=\"56\" width=\"150\" height=\"106\" rx=\"14\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"109\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">40 000 đ</text><rect x=\"224\" y=\"44\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"294\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">2 × 20 000</text><rect x=\"224\" y=\"120\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"294\" y=\"154\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">8 × 5 000</text></svg>",
   "alt": {
    "vi": "Hộp bút 40 000 đ và dấu hỏi so sánh hai cách trả",
    "en": "Pencil box 40 000 comparing two ways to pay"
   }
  }
 },
 "prompts": {
  "p-error": "Nhìn tiền của Nam và Mai. Nam nói mình nhiều tiền hơn vì có 3 tờ. Nam sai ở đâu?"
 },
 "optionPics": {
  "a-compare": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"20\" y=\"28\" width=\"160\" height=\"44\" rx=\"8\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"100\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2 × 20 000 đ</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nhiều tiền hơn</text><text class=\"en en-swap\" x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">More money</text></g></svg>",
    "alt": {
     "vi": "2 tờ 20 000 bằng 8 tờ 5 000",
     "en": "Two 20 000 equal eight 5 000"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"20\" y=\"28\" width=\"160\" height=\"44\" rx=\"8\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"100\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">8 × 5 000 đ</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nhiều tiền hơn</text><text class=\"en en-swap\" x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">More money</text></g></svg>",
    "alt": {
     "vi": "8 tờ 5 000 lớn hơn 2 tờ 20 000",
     "en": "Eight 5 000 greater than two 20 000"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"20\" y=\"28\" width=\"160\" height=\"44\" rx=\"8\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Bằng nhau</text><text class=\"en en-swap\" x=\"100\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Equal</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Cùng số tiền</text><text class=\"en en-swap\" x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Same amount</text></g></svg>",
    "alt": {
     "vi": "2 tờ 20 000 lớn hơn 8 tờ 5 000",
     "en": "Two 20 000 greater than eight 5 000"
    }
   }
  ]
 },
 "cards": {
  "ten-thousand": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"24\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"48\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"88\" y=\"24\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"124\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"164\" y=\"24\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"240\" y=\"24\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"276\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"316\" y=\"24\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"352\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"12\" y=\"76\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"48\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"88\" y=\"76\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"124\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"164\" y=\"76\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"200\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"240\" y=\"76\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"276\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><rect x=\"316\" y=\"76\" width=\"72\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><text x=\"352\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1 000</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10 tờ 1 000 đ = 10 000 đ</text><text class=\"en\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">10 × 1,000 VND = 10,000 VND</text></g></svg>",
   "alt": {
    "vi": "1 tờ 10 000 đ bằng 10 tờ 1 000 đ",
    "en": "One 10 000 bill equals ten 1 000 bills"
   }
  },
  "change-rule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"48\" width=\"112\" height=\"114\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"64\" y=\"96\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">Tiền đưa</text><text class=\"en\" x=\"64\" y=\"122\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1e40af\">Paid</text></g><text x=\"129\" y=\"112\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">−</text><rect x=\"138\" y=\"48\" width=\"112\" height=\"114\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"194\" y=\"96\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#92400e\">Giá hàng</text><text class=\"en\" x=\"194\" y=\"122\" text-anchor=\"middle\" font-size=\"17\" fill=\"#92400e\">Price</text></g><text x=\"259\" y=\"112\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">=</text><rect x=\"268\" y=\"48\" width=\"124\" height=\"114\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"96\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#166534\">Tiền thối</text><text class=\"en\" x=\"330\" y=\"122\" text-anchor=\"middle\" font-size=\"17\" fill=\"#166534\">Change</text></g></svg>",
   "alt": {
    "vi": "Thanh ngang: Tiền đưa = Giá hàng + Tiền thối",
    "en": "Bar showing Paid = Price + Change"
   }
  },
  "mul-link": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"34\" y=\"28\" width=\"100\" height=\"46\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"84\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000</text><rect x=\"34\" y=\"84\" width=\"100\" height=\"46\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"84\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000</text><rect x=\"150\" y=\"28\" width=\"100\" height=\"46\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000</text><rect x=\"150\" y=\"84\" width=\"100\" height=\"46\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000</text><rect x=\"266\" y=\"28\" width=\"100\" height=\"46\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"316\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000</text><rect x=\"266\" y=\"84\" width=\"100\" height=\"46\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"316\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000</text><text x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">6 × 5 000 = 30 000 đ</text></svg>",
   "alt": {
    "vi": "6 tờ 5 000 đ bằng 30 000 đ",
    "en": "Six 5 000 bills equal 30 000"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "An mua 3 quyển vở giá 5 000 đồng mỗi quyển, đưa tờ 20 000 đồng. An được thối mấy đồng? Nêu hai bước tính.",
   "en": "An buys 3 notebooks at 5 000 dong each and pays with a 20 000 dong bill. How much change does An get? What are the steps?"
  },
  "points": [
   {
    "vi": "Bước 1 tính tiền vở: 5 000 × 3 = 15 000 đồng.",
    "en": "Step 1 find notebook cost: 5 000 x 3 = 15 000 dong."
   },
   {
    "vi": "Bước 2 tính tiền thối: 20 000 − 15 000 = 5 000 đồng.",
    "en": "Step 2 find change: 20 000 - 15 000 = 5 000 dong."
   }
  ],
  "model": {
   "vi": "Bước 1 tính tiền vở: 5 000 × 3 = 15 000 đồng. Bước 2 tính tiền thối: 20 000 − 15 000 = 5 000 đồng.",
   "en": "Step 1 multiply for 3 notebooks: 5 000 x 3 = 15 000 dong. Step 2 subtract cost from paid bill: 20 000 - 15 000 = 5 000 dong."
  },
  "explain": {
   "vi": "Phép nhân giúp tính nhanh tổng tiền nhiều món giống nhau trước khi trừ để tìm tiền thối.",
   "en": "Multiplication quickly finds the cost of equal items before subtracting to get the change."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"14\" y=\"40\" width=\"78\" height=\"72\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"53\" y=\"84\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#2563eb\">5 000</text><rect x=\"98\" y=\"40\" width=\"78\" height=\"72\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"137\" y=\"84\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#2563eb\">5 000</text><rect x=\"182\" y=\"40\" width=\"78\" height=\"72\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"221\" y=\"84\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#2563eb\">5 000</text><rect x=\"268\" y=\"52\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"328\" y=\"84\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">20 000 đ</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Thối: ? đ</text><text class=\"en\" x=\"200\" y=\"187\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Change: ?</text></g></svg>",
   "alt": {
    "vi": "3 quyển vở 5 000 đ và tờ 20 000 đ hỏi tiền thối",
    "en": "3 notebooks at 5 000 and a 20 000 bill asking change"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
