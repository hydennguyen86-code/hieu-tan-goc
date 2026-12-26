/* Ôn tập kĩ năng Sinh học 9 (KHTN 9): 24 kĩ năng b9-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 48 câu, 5 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 12 bài lessons/b9-*. Số liệu và phép lai tự đặt đều ghi “giả sử”.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/sinh6-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-sinh9-on-tap.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-de\d$/, ''), review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu thông hiểu, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };

  /* ---------- bộ vẽ (chuỗi SVG, khung rộng 400) ---------- */
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8';
  function r1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, a, fill, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="20" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn song ngữ, dòng tiếng Anh ở dưới 23. */
  function t2(x, y, vi, en, a) { return '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y + 23, en, a, SOFT, 'en') + '</g>'; }
  /** Nhãn trong ô: một dòng nằm giữa ô ở cả ba chế độ. Tiếng Anh cùng chỗ, chỉ hiện ở chế độ EN (như sw() của drills/vatly6-on-tap.js). */
  function sw(x, y, vi, en, a) { return vi === en ? tx(x, y, vi, a) : '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y, en, a, INK, 'en en-swap') + '</g>'; }
  /** Số thập phân: tiếng Việt dấu phẩy, tiếng Anh dấu chấm, cùng một chỗ. */
  function num(x, y, s, a) {
    if (s.indexOf(',') < 0) return tx(x, y, s, a);
    return '<g class="bi-svg">' + tx(x, y, s, a, INK, 'vi') + tx(x, y, s.replace(',', '.'), a, INK, 'en en-swap') + '</g>';
  }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' + (ex || '') + '/>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: heads [[vi, en], …], rows [[ô, …], …]; ô là chuỗi hoặc cặp [vi, en]; edges = mép trái các cột và mép phải cuối; top = mép trên. */
  function table(edges, heads, rows, top) {
    var H = 42, x0 = edges[0], x1 = edges[edges.length - 1], y0 = top || 14, s = box(x0, y0, x1 - x0, H, '#e0f2fe', LINE, 0, ' data-mid="head"');
    var mid = function (i) { return (edges[i] + edges[i + 1]) / 2; };
    heads.forEach(function (h, i) { s += sw(mid(i), y0 + H / 2 + 7, h[0], h[1]); });
    rows.forEach(function (row, k) {
      var y = y0 + (k + 1) * H;
      s += box(x0, y, x1 - x0, H, '#ffffff', LINE, 0, ' data-mid="row"');
      row.forEach(function (c, i) { s += Array.isArray(c) ? sw(mid(i), y + H / 2 + 7, c[0], c[1]) : num(mid(i), y + H / 2 + 7, c); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + (rows.length + 1) * H, LINE, 2); });
    return s;
  }

  var FIG = {};

  var HEAD = '#e2e8f0';
  /** Mũi tên thẳng có đầu nhọn. */
  function arr(x1, y1, x2, y2, c) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (t) { return r1(x2 - 11 * Math.cos(a + t)) + ' ' + r1(y2 - 11 * Math.sin(a + t)); };
    return ln(x1, y1, x2, y2, c || SOFT, 3.5) + path('M' + p(0.5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + p(-0.5), 'none', c || SOFT, 3.5);
  }
  /** Số trong vòng tròn. */
  function tag(x, y, s) { return dot(x, y, 17, '#fef08a', INK, ' data-tag="' + s + '"') + tx(x, y + 7, s); }
  /** Ô có nhãn song ngữ, hoặc ô dấu hỏi khi vi = '?'. */
  function cell(x, y, w, h, vi, en, fill) {
    return vi === '?' ? box(x, y, w, h, HEAD, INK, 10, ' stroke-dasharray="6 5" data-mid="cell"') + tx(x + w / 2, y + h / 2 + 7, '?') : box(x, y, w, h, fill || '#ffffff', INK, 10, ' data-mid="cell"') + sw(x + w / 2, y + h / 2 + 7, vi, en);
  }
  /** Tờ ghi: mỗi dòng một cặp vi/en. */
  function note(lines) {
    return box(20, 16, 360, lines.length * 54 + 14, '#fefce8', '#a16207', 10) + lines.map(function (l, i) { return t2(36, 46 + i * 54, l[0], l[1], 'start'); }).join('');
  }
  function axes(x0, y0, x1, y1) { return ln(x0, y0, x1, y0, INK, 2.5) + ln(x0, y0, x0, y1, INK, 2.5) + path('M' + (x1 - 9) + ' ' + (y0 - 6) + ' L' + x1 + ' ' + y0 + ' L' + (x1 - 9) + ' ' + (y0 + 6) + ' M' + (x0 - 6) + ' ' + (y1 + 9) + ' L' + x0 + ' ' + y1 + ' L' + (x0 + 6) + ' ' + (y1 + 9), 'none', INK, 2.5); }
  function poly(pts, c, part) { return '<polyline data-part="' + part + '" points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linejoin="round"/>'; }
  function bar(x, y0, w, h, fill, key) { return box(x, y0 - h, w, h, fill, INK, 0, ' data-bar="' + key + '"'); }

  FIG.rabbits = fig(196, table([14, 62, 168, 236, 386], [['Thỏ', 'No.'], ['Kiểu gene', 'Genotype'], ['Lông', 'Fur'], ['Thuần chủng?', 'Purebred?']],
    [['1', 'DD', ['xám', 'grey'], ['có', 'yes']], ['2', 'Dd', ['xám', 'grey'], ['không', 'no']], ['3', 'dd', ['trắng', 'white'], ['không', 'no']]]),
    'Bảng của Quân. Thỏ 1: DD, lông xám, thuần chủng: có. Thỏ 2: Dd, lông xám, thuần chủng: không. Thỏ 3: dd, lông trắng, thuần chủng: không.',
    'Quan’s table. Rabbit 1: DD, grey fur, purebred: yes. Rabbit 2: Dd, grey fur, purebred: no. Rabbit 3: dd, white fur, purebred: no.');

  /* Sáu chậu hoa, màu hoa để dấu hỏi, trên chậu ghi kiểu gene. */
  FIG.pots = (function () {
    var s = '';
    ['MM', 'Mm', 'mm', 'Mm', 'MM', 'mm'].forEach(function (g, i) {
      var x = 76 + (i % 3) * 124, y = 16 + Math.floor(i / 3) * 142;
      s += ln(x, y + 48, x, y + 88, '#15803d', 5) + dot(x, y + 26, 23, HEAD, SOFT) + tx(x, y + 33, '?');
      s += box(x - 38, y + 86, 76, 40, '#fed7aa', '#9a3412', 5, ' data-mid="cell" data-plant="' + g + '"') + tx(x, y + 113, g);
    });
    return fig(300, s, 'Sáu chậu hoa chưa rõ màu. Kiểu gene ghi trên chậu lần lượt là MM, Mm, mm, Mm, MM, mm.', 'Six flower pots, colours not shown. The genotypes on the pots are MM, Mm, mm, Mm, MM, mm.');
  })();

  FIG.steps = fig(262, note([['1. Cho F₁ tự thụ phấn', '1. Let F₁ self-pollinate'], ['2. Tạo các dòng thuần', '2. Make pure lines'], ['3. Đếm từng dạng ở F₂', '3. Count each form in F₂'], ['4. Lai hai dòng thuần', '4. Cross two pure lines']]),
    'Bốn thẻ việc chưa xếp thứ tự. 1: cho F₁ tự thụ phấn. 2: tạo các dòng thuần. 3: đếm từng dạng ở F₂. 4: lai hai dòng thuần.',
    'Four job cards, not in order. 1: let F₁ self-pollinate. 2: make pure lines. 3: count each form in F₂. 4: cross two pure lines.');

  /* Bảng ghép giao tử 2 × 2: bố Bb, mẹ bb. */
  FIG.punnett = (function () {
    var s = t2(250, 34, 'Giao tử của bố', 'Father’s gametes') + sw(76, 187, 'Mẹ', 'Mother');
    ['B', 'b'].forEach(function (g, i) { s += box(150 + i * 100, 68, 100, 44, '#e0f2fe', INK, 0, ' data-mid="cell" data-father="' + g + '"') + tx(200 + i * 100, 97, g); });
    ['b', 'b'].forEach(function (g, i) { s += box(114, 112 + i * 68, 36, 68, '#fce7f3', INK, 0, ' data-mid="cell" data-mother="' + g + '"') + tx(132, 153 + i * 68, g); });
    ['Bb', 'bb', 'Bb', 'Bb'].forEach(function (g, i) { var x = 150 + (i % 2) * 100, y = 112 + Math.floor(i / 2) * 68; s += box(x, y, 100, 68, '#ffffff', INK, 0, ' data-mid="cell" data-child="' + g + '"') + tx(x + 50, y + 41, g); });
    return fig(264, s, 'Bảng ghép giao tử. Giao tử của bố ở trên: B, b. Giao tử của mẹ ở bên trái: b, b. Hàng trên ghi Bb, bb. Hàng dưới ghi Bb, Bb.',
      'A Punnett square. The father’s gametes on top: B, b. The mother’s gametes on the left: b, b. The top row says Bb, bb. The bottom row says Bb, Bb.');
  })();

  /* Ba phép lai, mỗi phép 200 cây con, 1,5 đơn vị vẽ cho một cây. */
  FIG.daisies = (function () {
    var s = '';
    [['X', 148], ['Y', 101], ['Z', 200]].forEach(function (c, i) {
      var y = 20 + i * 58, w = c[1] * 1.5;
      s += tx(38, y + 28, c[0]) + box(66, y, w, 42, '#f9a8d4', INK, 0, ' data-mid="cell" data-double="' + c[0] + '"') + tx(66 + w / 2, y + 28, String(c[1]));
      if (c[1] < 200) s += box(66 + w, y, 300 - w, 42, '#fef08a', INK, 0, ' data-mid="cell" data-single="' + c[0] + '"') + tx(66 + w + (300 - w) / 2, y + 28, String(200 - c[1]));
    });
    return fig(244, s + box(66, 206, 24, 24, '#f9a8d4') + sw(98, 225, 'Cánh kép', 'Double', 'start') + box(236, 206, 24, 24, '#fef08a') + sw(268, 225, 'Cánh đơn', 'Single', 'start'),
      'Ba thanh dài bằng nhau, mỗi thanh là 200 cây con. X: 148 cây cánh kép, 52 cây cánh đơn. Y: 101 cây cánh kép, 99 cây cánh đơn. Z: 200 cây cánh kép.',
      'Three bars of equal length, each for 200 young plants. X: 148 double, 52 single. Y: 101 double, 99 single. Z: 200 double.');
  })();

  /* Số cây của bốn nhóm F₂, 1 đơn vị vẽ cho một cây. */
  FIG.groups = (function () {
    var s = '';
    [['W', 62], ['X', 183], ['Y', 21], ['Z', 58]].forEach(function (b, i) { var x = 50 + i * 82; s += bar(x, 232, 54, b[1], '#a5b4fc', b[0]) + tx(x + 27, 224 - b[1], String(b[1])) + tx(x + 27, 256, b[0]); });
    return fig(270, s + ln(30, 232, 380, 232, INK, 2.5), 'Biểu đồ cột số cây của bốn nhóm F₂. W: 62 cây. X: 183 cây. Y: 21 cây. Z: 58 cây.', 'Bar chart of plants in four F₂ groups. W: 62. X: 183. Y: 21. Z: 58.');
  })();

  /* Ba tế bào, mỗi tế bào hai cặp NST: cặp dài ở trên, cặp ngắn ở dưới. Gene: [chữ trái, chữ phải, cặp, độ cao trên NST]. */
  FIG.cells3 = (function () {
    var s = '';
    [['X', [['A', 'a', 0, 24], ['B', 'b', 1, 26]]], ['Y', [['A', 'a', 0, 20], ['B', 'b', 0, 50]]], ['Z', [['A', 'A', 0, 24], ['B', 'b', 1, 26]]]].forEach(function (c, i) {
      var cx = 72 + i * 128;
      s += tx(cx, 34, c[0]) + box(cx - 58, 46, 116, 190, '#f0fdf4', '#15803d', 30, ' data-cell="' + c[0] + '"');
      [[62, 88], [168, 52]].forEach(function (p, k) { [[-20, '#fca5a5'], [6, '#93c5fd']].forEach(function (r) { s += box(cx + r[0], p[0], 14, p[1], r[1], INK, 7, ' data-rod="' + k + '"'); }); });
      c[1].forEach(function (g) { var y = [62, 168][g[2]] + g[3]; [[-20, g[0], -36], [6, g[1], 36]].forEach(function (r) { s += ln(cx + r[0], y, cx + r[0] + 14, y, INK, 5, ' data-gene="' + r[1] + '" data-in="' + c[0] + '"') + tx(cx + r[2], y + 7, r[1]); }); });
    });
    return fig(250, s, 'Ba tế bào, mỗi tế bào có một cặp nhiễm sắc thể dài và một cặp ngắn. X: A và a trên cặp dài, B và b trên cặp ngắn. Y: một chiếc dài mang A và B, chiếc dài kia mang a và b. Z: cả hai chiếc dài mang A, cặp ngắn mang B và b.',
      'Three cells, each with one long and one short chromosome pair. X: A and a on the long pair, B and b on the short pair. Y: one long chromosome carries A and B, the other a and b. Z: both long chromosomes carry A, the short pair carries B and b.');
  })();

  /* Đoạn DNA năm cặp: số 1 chỉ nối dọc mạch, số 2 chỉ nối giữa hai mạch. */
  FIG.ladder = (function () {
    var s = '', up = 'AGTCA', pair = { A: 'T', T: 'A', G: 'C', C: 'G' }, i, k, x, n;
    for (i = 0; i < 5; i++) {
      x = 24 + i * 66; n = up[i] === 'A' || up[i] === 'T' ? 2 : 3;
      if (i < 4) s += ln(x + 44, 90, x + 66, 90, '#b45309', 7, ' data-part="along"') + ln(x + 44, 186, x + 66, 186, '#b45309', 7, ' data-part="along"');
      for (k = 0; k < n; k++) s += ln(x + 22 + (k - (n - 1) / 2) * 11, 110, x + 22 + (k - (n - 1) / 2) * 11, 166, '#0369a1', 3, ' stroke-dasharray="6 5" data-part="across" data-pair="' + i + '"');
      s += box(x, 70, 44, 40, '#dbeafe', INK, 5, ' data-mid="cell"') + tx(x + 22, 97, up[i]) + box(x, 166, 44, 40, '#dbeafe', INK, 5, ' data-mid="cell"') + tx(x + 22, 193, pair[up[i]]);
    }
    s += ln(145, 36, 145, 84, INK, 2) + dot(145, 88, 3, INK, INK, ' data-tip="1"') + tag(145, 30, '1') + ln(366, 138, 324, 138, INK, 2) + dot(322, 138, 3, INK, INK, ' data-tip="2"') + tag(372, 138, '2');
    return fig(226, s, 'Một đoạn DNA hai mạch, năm cặp. Số 1 chỉ chỗ nối giữa hai nucleotide cạnh nhau trên một mạch. Số 2 chỉ các nét đứt nối hai nucleotide đối diện của hai mạch.',
      'A piece of two-stranded DNA with five pairs. Number 1 points to the link between two neighbouring nucleotides on one strand. Number 2 points to the dashed links between two facing nucleotides on the two strands.');
  })();

  FIG.samples = fig(238, table([14, 98, 170, 242, 314, 386], [['Mẫu', 'Sample'], ['A', 'A'], ['T', 'T'], ['G', 'G'], ['C', 'C']], [['1', '20%', '20%', '30%', '30%'], ['2', '35%', '35%', '15%', '15%'], ['3', '10%', '10%', '40%', '40%'], ['4', '30%', '20%', '30%', '20%']]),
    'Bảng phần trăm bốn loại nucleotide. Mẫu 1: A 20, T 20, G 30, C 30. Mẫu 2: A 35, T 35, G 15, C 15. Mẫu 3: A 10, T 10, G 40, C 40. Mẫu 4: A 30, T 20, G 30, C 20.',
    'Table of the percentages of four nucleotides. Sample 1: A 20, T 20, G 30, C 30. Sample 2: A 35, T 35, G 15, C 15. Sample 3: A 10, T 10, G 40, C 40. Sample 4: A 30, T 20, G 30, C 20.');

  FIG.copying = (function () {
    var s = sw(64, 63, 'Khuôn', 'Template') + sw(64, 135, 'Mạch mới', 'New');
    [['TACGA', 36, '#dbeafe', 'template'], ['AUGCU', 108, '#ede9fe', 'new']].forEach(function (r) { r[0].split('').forEach(function (c, i) { s += box(122 + i * 52, r[1], 46, 40, r[2], INK, 5, ' data-mid="cell" data-row="' + r[3] + '" data-base="' + c + '"') + tx(145 + i * 52, r[1] + 27, c); }); });
    for (var i = 0; i < 5; i++) s += ln(145 + i * 52, 78, 145 + i * 52, 106, SOFT, 2.5, ' stroke-dasharray="5 4"');
    return fig(180, s, 'Mạch khuôn DNA: T, A, C, G, A. Mạch mới ghép bên dưới: A, U, G, C, U.', 'DNA template strand: T, A, C, G, A. New strand paired below it: A, U, G, C, U.');
  })();

  /* tRNA mang Ala đứng dưới codon GCU. */
  FIG.trna = (function () {
    var s = sw(46, 49, 'mRNA', 'mRNA') + sw(76, 135, 'tRNA', 'tRNA');
    ['AUG', 'GCU', 'AAA'].forEach(function (c, i) { s += box(92 + i * 98, 20, 90, 44, '#fef9c3', INK, 5, ' data-mid="cell" data-codon="' + c + '"') + tx(137 + i * 98, 49, c); });
    s += ln(235, 66, 235, 104, SOFT, 2.5, ' stroke-dasharray="5 4"') + cell(190, 106, 90, 44, '?') + ln(235, 151, 235, 176, '#15803d', 8) + box(195, 176, 80, 42, '#bbf7d0', '#15803d', 20, ' data-mid="cell"') + tx(235, 204, 'Ala');
    return fig(234, s, 'mRNA có ba codon AUG, GCU, AAA. Dưới codon GCU có một tRNA mang amino acid Ala, bộ ba đối mã để dấu hỏi.', 'An mRNA with three codons AUG, GCU, AAA. Under codon GCU is a tRNA carrying the amino acid Ala; its anticodon is a question mark.');
  })();

  FIG.chains = fig(378, table([14, 94, 386], [['Đoạn', 'Piece'], ['mRNA', 'mRNA']], [['X', 'AUG CUU AAA UAG'], ['Y', 'AUG AAA CUU UAG'], ['Z', 'AUG CUA AAG UAG']]) +
    table([14, 107, 200, 293, 386], [['Codon', 'Codon'], ['Nghĩa', 'Means'], ['Codon', 'Codon'], ['Nghĩa', 'Means']], [['CUU', 'Leu', 'AAA', 'Lys'], ['CUA', 'Leu', 'AAG', 'Lys'], ['AUG', 'Met', 'UAG', ['dừng', 'stop']]], 196),
    'Ba đoạn mRNA. X: AUG CUU AAA UAG. Y: AUG AAA CUU UAG. Z: AUG CUA AAG UAG. Bảng codon: CUU và CUA là Leu, AAA và AAG là Lys, AUG là Met, UAG là dừng.',
    'Three mRNA pieces. X: AUG CUU AAA UAG. Y: AUG AAA CUU UAG. Z: AUG CUA AAG UAG. Codon table: CUU and CUA are Leu, AAA and AAG are Lys, AUG is Met, UAG is stop.');

  FIG.mutants = fig(196, table([14, 110, 232, 386], [['Đột biến', 'Mutation'], ['Độ dài', 'Length'], ['Phần sau', 'Later part']], [['X', '149', ['vẫn khớp', 'matches']], ['Y', '150', ['vẫn khớp', 'matches']], ['Z', '97', ['khác hẳn', 'different']]]),
    'Bảng ba đột biến, độ dài chuỗi tính bằng số amino acid. X: 149, phần sau chỗ đổi vẫn khớp bản gốc. Y: 150, phần sau vẫn khớp. Z: 97, phần sau khác hẳn.',
    'Table of three mutations, chain length in amino acids. X: 149, the part after the change still matches the original. Y: 150, the later part still matches. Z: 97, the later part is quite different.');

  FIG.counts = fig(238, table([14, 84, 250, 386], [['Dòng', 'Row'], ['Nơi đếm', 'Where'], ['Kết quả', 'Result']],
    [['1', ['Tế bào lá', 'Leaf cell'], ['16 NST', '16 chrom.']], ['2', ['Giao tử cái', 'Female gamete'], ['8 NST', '8 chrom.']], ['3', ['Hợp tử', 'Zygote'], ['32 NST', '32 chrom.']], ['4', ['Tế bào rễ', 'Root cell'], ['8 cặp', '8 pairs']]]),
    'Bảng của Mai. Dòng 1: tế bào lá, 16 nhiễm sắc thể. Dòng 2: giao tử cái, 8 nhiễm sắc thể. Dòng 3: hợp tử, 32 nhiễm sắc thể. Dòng 4: tế bào rễ, 8 cặp.',
    'Mai’s table. Row 1: leaf cell, 16 chromosomes. Row 2: female gamete, 8 chromosomes. Row 3: zygote, 32 chromosomes. Row 4: root cell, 8 pairs.');

  FIG.divide = fig(196, table([14, 226, 306, 386], [['Đặc điểm', 'Feature'], ['Cách X', 'Way X'], ['Cách Y', 'Way Y']],
    [[['Số lần chia', 'Divisions'], '1', '2'], [['Số tế bào con', 'Daughter cells'], '2', '4'], [['NST tế bào con', 'Their set'], '2n', 'n']]),
    'Bảng so hai cách phân bào từ một tế bào 2n. Cách X: chia 1 lần, 2 tế bào con, bộ 2n. Cách Y: chia 2 lần, 4 tế bào con, bộ n.',
    'Table comparing two kinds of division of a 2n cell. Way X: 1 division, 2 daughter cells, 2n. Way Y: 2 divisions, 4 daughter cells, n.');

  FIG.sexes = fig(196, table([14, 162, 274, 386], [['Loài', 'Species'], ['Đực', 'Male'], ['Cái', 'Female']], [[['Người', 'Human'], 'XY', 'XX'], [['Gà', 'Chicken'], 'ZZ', 'ZW'], [['Châu chấu', 'Grasshopper'], 'XO', 'XX']]),
    'Bảng nhiễm sắc thể giới tính. Người: nam XY, nữ XX. Gà: trống ZZ, mái ZW. Châu chấu: đực XO, tức là chỉ có một X, cái XX.',
    'Table of sex chromosomes. Human: male XY, female XX. Chicken: male ZZ, female ZW. Grasshopper: male XO, meaning a single X, female XX.');

  /* Phần trăm con cái theo nhiệt độ ấp: 45 đơn vị vẽ mỗi độ, 1,6 đơn vị mỗi phần trăm. */
  FIG.turtles = (function () {
    var X = function (t) { return 74 + (t - 26) * 45; }, Y = function (v) { return 236 - v * 1.6; }, s = t2(14, 30, 'Con cái (%)', 'Females (%)', 'start'), v, t;
    for (v = 0; v <= 100; v += 20) s += (v ? ln(74, Y(v), 344, Y(v), '#cbd5e1', 1.5) : '') + tx(64, Y(v) + 7, String(v), 'end');
    for (t = 26; t <= 32; t++) s += (t > 26 ? ln(X(t), 236, X(t), 76, '#e2e8f0', 1.5) : '') + tx(X(t), 262, String(t));
    return fig(322, s + axes(74, 236, 372, 62) + poly([[X(26), Y(0)], [X(28), Y(20)], [X(30), Y(80)], [X(32), Y(100)]], '#dc2626', 'females') + t2(212, 288, 'Nhiệt độ ấp (°C)', 'Nest temperature (°C)'),
      'Đồ thị phần trăm con cái theo nhiệt độ ấp. 26 °C: 0%. 28 °C: 20%. 30 °C: 80%. 32 °C: 100%. Giữa các điểm là đoạn thẳng.', 'Graph of the percentage of females against nest temperature. 26 °C: 0%. 28 °C: 20%. 30 °C: 80%. 32 °C: 100%. Straight lines join the points.');
  })();

  FIG.flies = fig(238, table([14, 262, 386], [['Kiểu con', 'Offspring'], ['Số con', 'Number']],
    [[['Mắt đỏ, cánh cong', 'Red, curled'], '98'], [['Mắt nâu, cánh thẳng', 'Brown, straight'], '102'], [['Mắt đỏ, cánh thẳng', 'Red, straight'], '0'], [['Mắt nâu, cánh cong', 'Brown, curled'], '0']]),
    'Bảng đời con. Mắt đỏ, cánh cong: 98. Mắt nâu, cánh thẳng: 102. Mắt đỏ, cánh thẳng: 0. Mắt nâu, cánh cong: 0.', 'Table of offspring. Red eyes, curled wings: 98. Brown eyes, straight wings: 102. Red, straight: 0. Brown, curled: 0.');

  /* Hai NST khác cặp trước và sau đột biến. */
  FIG.swap = (function () {
    var s = sw(56, 63, 'Trước', 'Before') + sw(56, 179, 'Sau', 'After') + ln(20, 128, 380, 128, LINE, 2);
    [['before', 'DEFGH', 20, 1], ['before', 'XYZ', 72, 2], ['after', 'DEF', 144, 1], ['after', 'XYZGH', 196, 2]].forEach(function (r) {
      r[1].split('').forEach(function (c, i) { s += box(116 + i * 48, r[2], 48, 40, 'XYZ'.indexOf(c) < 0 ? '#bae6fd' : '#fef08a', INK, 0, ' data-mid="cell" data-seg="' + r[0] + r[3] + '" data-letter="' + c + '"') + tx(140 + i * 48, r[2] + 27, c); });
    });
    return fig(252, s, 'Hai nhiễm sắc thể khác cặp. Trước: một chiếc D E F G H, một chiếc X Y Z. Sau: một chiếc D E F, một chiếc X Y Z G H.', 'Two chromosomes from different pairs. Before: one is D E F G H, the other X Y Z. After: one is D E F, the other X Y Z G H.');
  })();

  FIG.beets = fig(196, table([14, 100, 243, 386], [['Giống', 'Type'], ['Củ (tấn)', 'Roots (t)'], ['Hạt (kg)', 'Seeds (kg)']], [['2n', '40', '900'], ['3n', '52', '5'], ['4n', '45', '420']]),
    'Bảng sản lượng trên một hecta. Giống 2n: 40 tấn củ, 900 kg hạt. Giống 3n: 52 tấn củ, 5 kg hạt. Giống 4n: 45 tấn củ, 420 kg hạt.', 'Table of yield per hectare. Type 2n: 40 tonnes of roots, 900 kg of seeds. Type 3n: 52 tonnes, 5 kg. Type 4n: 45 tonnes, 420 kg.');

  FIG.sorting = fig(238, table([14, 84, 276, 386], [['Dòng', 'Row'], ['Trường hợp', 'Case'], ['Nhóm', 'Group']],
    [['1', ['Bạch tạng', 'Albinism'], ['Bệnh', 'Disease']], ['2', ['Dính ngón tay', 'Joined fingers'], ['Tật', 'Defect']], ['3', ['Thừa ngón tay', 'Extra finger'], ['Tật', 'Defect']], ['4', ['Điếc do gene', 'Genetic deafness'], ['Tật', 'Defect']]]),
    'Bảng của Lan. Dòng 1: bạch tạng, bệnh. Dòng 2: dính ngón tay, tật. Dòng 3: thừa ngón tay, tật. Dòng 4: điếc do gene, tật.', 'Lan’s table. Row 1: albinism, disease. Row 2: joined fingers, defect. Row 3: extra finger, defect. Row 4: genetic deafness, defect.');

  /* Cây gia đình: vuông là nam, tròn là nữ, thoi là em bé chưa sinh; tô đậm là mắc bệnh. */
  FIG.family = (function () {
    var s = ln(142, 50, 258, 50) + ln(200, 50, 200, 116) + ln(120, 116, 280, 116) + ln(120, 116, 120, 140) + ln(280, 116, 280, 138);
    s += box(98, 28, 44, 44, '#ffffff', INK, 0, ' data-who="father"') + dot(280, 50, 22, '#ffffff', INK, ' data-who="mother"') + dot(120, 162, 22, '#475569', INK, ' data-who="first"') + path('M280 136 L308 164 L280 192 L252 164 Z', '#ffffff', INK, 2, ' data-who="next"') + tx(280, 171, '?');
    s += sw(82, 57, 'Bố', 'Father', 'end') + sw(318, 57, 'Mẹ', 'Mother', 'start') + sw(82, 169, 'Bé đầu', 'First', 'end') + sw(318, 171, 'Bé sau', 'Next', 'start');
    return fig(262, s + dot(120, 230, 11, '#475569') + sw(142, 237, 'Mắc bệnh', 'Has the disease', 'start'), 'Cây gia đình. Bố và mẹ không mắc bệnh. Bé đầu là gái, mắc bệnh. Bé sau chưa sinh, để dấu hỏi.', 'A family tree. Father and mother do not have the disease. The first child, a girl, has it. The next child is not yet born and is marked with a question mark.');
  })();

  /* Vạch DNA vẽ đơn giản, tám mức cao thấp. */
  FIG.bands = (function () {
    var s = '', k;
    for (k = 1; k <= 8; k++) s += ln(20, 50 + k * 24, 380, 50 + k * 24, '#cbd5e1', 1);
    [['baby', 'Bé', 'Baby', 52, [2, 4, 5, 7]], ['m1', 'Mẹ 1', 'Mum 1', 136, [1, 4, 7, 8]], ['f1', 'Bố 1', 'Dad 1', 206, [2, 3, 5, 6]], ['m2', 'Mẹ 2', 'Mum 2', 282, [2, 4, 6, 8]], ['f2', 'Bố 2', 'Dad 2', 352, [1, 3, 5, 8]]].forEach(function (l) {
      s += sw(l[3], 40, l[1], l[2]);
      l[4].forEach(function (b) { s += box(l[3] - 24, 45 + b * 24, 48, 10, l[0] === 'baby' ? '#dc2626' : '#334155', INK, 2, ' data-lane="' + l[0] + '" data-band="' + b + '"'); });
    });
    return fig(264, s + ln(94, 20, 94, 250, INK, 2) + ln(244, 20, 244, 250, LINE, 2), 'Vạch DNA ở tám mức, đánh số từ trên xuống. Bé: 2, 4, 5, 7. Mẹ 1: 1, 4, 7, 8. Bố 1: 2, 3, 5, 6. Mẹ 2: 2, 4, 6, 8. Bố 2: 1, 3, 5, 8.', 'DNA bands at eight levels, numbered from the top. Baby: 2, 4, 5, 7. Mum 1: 1, 4, 7, 8. Dad 1: 2, 3, 5, 6. Mum 2: 2, 4, 6, 8. Dad 2: 1, 3, 5, 8.');
  })();

  /* Phần rệp kháng thuốc qua các lứa, ngừng phun sau lứa 4. */
  FIG.aphids = (function () {
    var X = function (t) { return 74 + t * 40; }, Y = function (v) { return 236 - v * 1.6; }, s = t2(14, 30, 'Con kháng thuốc (%)', 'Resistant (%)', 'start'), v, t;
    for (v = 0; v <= 100; v += 20) s += (v ? ln(74, Y(v), 364, Y(v), '#cbd5e1', 1.5) : '') + tx(64, Y(v) + 7, String(v), 'end');
    for (t = 0; t <= 7; t++) s += ln(X(t), 236, X(t), 242) + tx(X(t), 262, String(t));
    s += ln(X(4), 236, X(4), 62, '#0369a1', 2.5, ' stroke-dasharray="7 5" data-part="stop"') + t2(318, 30, 'Ngừng phun', 'Spraying stops');
    return fig(322, s + axes(74, 236, 380, 62) + poly([[0, 5], [1, 20], [2, 45], [3, 70], [4, 85], [5, 72], [6, 58], [7, 45]].map(function (p) { return [X(p[0]), Y(p[1])]; }), '#dc2626', 'share') + t2(214, 288, 'Lứa rệp', 'Generation'),
      'Đồ thị phần trăm rệp kháng thuốc qua các lứa. Lứa 0 đến 4, lúc còn phun: 5, 20, 45, 70, 85. Ngừng phun sau lứa 4. Lứa 5 đến 7: 72, 58, 45.', 'Graph of the percentage of resistant aphids by generation. Generations 0 to 4, while spraying: 5, 20, 45, 70, 85. Spraying stops after generation 4. Generations 5 to 7: 72, 58, 45.');
  })();

  FIG.stages = fig(262, cell(70, 18, 260, 56, 'Tiến hoá hoá học', 'Chemical evolution') + arr(200, 76, 200, 99) + cell(70, 102, 260, 56, '?') + arr(200, 160, 200, 183) + cell(70, 186, 260, 56, 'Tiến hoá sinh học', 'Biological evolution'),
    'Ba giai đoạn nối nhau: tiến hoá hoá học, một ô dấu hỏi, tiến hoá sinh học.', 'Three stages in a row: chemical evolution, a box with a question mark, biological evolution.');

  /* Bốn thanh thời gian, 80 đơn vị vẽ cho một triệu năm, các mốc theo bài gốc. */
  FIG.people = (function () {
    var X = function (m) { return 372 - m * 80; }, s = '', m;
    for (m = 0; m <= 4; m++) s += ln(X(m), 20, X(m), 252, m ? '#cbd5e1' : INK, m ? 1.5 : 2.5) + tx(X(m), 276, String(m));
    [['australo', 4.2, 2, '#fb923c', 'Người vượn phương nam', 'Australopithecus', 40, 'start'], ['habilis', 2.4, 1.4, '#facc15', 'Homo habilis', 'Homo habilis', 172, 'end'], ['erectus', 1.9, 0.1, '#4ade80', 'Homo erectus', 'Homo erectus', 212, 'end'], ['sapiens', 0.3, 0, '#60a5fa', 'Homo sapiens', 'Homo sapiens', 340, 'end']].forEach(function (b, i) {
      s += box(X(b[1]), [54, 108, 162, 216][i], (b[1] - b[2]) * 80, 24, b[3], INK, 3, ' data-species="' + b[0] + '"') + '<rect data-part="plate" x="' + (b[7] === 'end' ? b[6] - 136 : b[6] - 4) + '" y="' + [28, 108, 162, 216][i] + '" width="' + (b[7] === 'end' ? 140 : 262) + '" height="24" fill="#f8fafc"/>' + sw(b[6], [46, 126, 180, 234][i], b[4], b[5], b[7]);
    });
    return fig(334, s + t2(212, 302, 'Triệu năm trước', 'Million years ago'), 'Bốn thanh thời gian, đơn vị triệu năm trước. Người vượn phương nam: 4,2 đến 2. Homo habilis: 2,4 đến 1,4. Homo erectus: 1,9 đến 0,1. Homo sapiens: 0,3 đến nay.',
      'Four time bars in millions of years ago. Australopithecus: 4.2 to 2. Homo habilis: 2.4 to 1.4. Homo erectus: 1.9 to 0.1. Homo sapiens: 0.3 to now.');
  })();

  /* ---------- hình của bộ công nghệ di truyền và lịch sử sự sống ---------- */
  /** Hai mảnh DNA có đầu lẻ quay vào nhau; mỗi ô một chữ. */
  FIG.ends = (function () {
    var cell = function (x, y, c, fill, end) { return box(x, y, 30, 34, fill, INK, 0, end ? ' data-end="' + end + '" data-base="' + c + '"' : '') + tx(x + 15, y + 24, c); };
    var s = t2(100, 34, 'Mảnh plasmid', 'Plasmid piece') + t2(300, 34, 'Đoạn gene', 'Gene piece');
    s += cell(22, 76, 'G', '#dbeafe'); 'CTTAA'.split('').forEach(function (c, i) { s += cell(22 + 30 * i, 116, c, '#dbeafe', i ? 'left' : ''); });
    'CCGGG'.split('').forEach(function (c, i) { s += cell(228 + 30 * i, 76, c, '#fed7aa', i < 4 ? 'right' : ''); }); s += cell(348, 116, 'C', '#fed7aa');
    return fig(168, s, 'Hai mảnh DNA có đầu lẻ quay vào nhau. Mảnh plasmid thò ra bốn chữ T, T, A, A ở mạch dưới. Đoạn gene thò ra bốn chữ C, C, G, G ở mạch trên.',
      'Two DNA pieces with their sticky ends facing each other. The plasmid piece has T, T, A, A sticking out on the lower strand. The gene piece has C, C, G, G sticking out on the upper strand.');
  })();
  FIG.plates = fig(154, table([10, 76, 196, 390], [['Ống', 'Tube'], ['Plasmid', 'Plasmid'], ['Đĩa kháng sinh', 'Antibiotic plate']],
    [['1', ['không có', 'none'], ['mọc kín', 'fully covered']], ['2', ['có', 'added'], ['mọc kín', 'fully covered']]]),
    'Bảng hai ống vi khuẩn. Ống 1 không có plasmid, trên đĩa kháng sinh mọc kín. Ống 2 có plasmid, trên đĩa kháng sinh cũng mọc kín.',
    'Table of two tubes of bacteria. Tube 1 has no plasmid and fully covers the antibiotic plate. Tube 2 has the plasmid and also fully covers the antibiotic plate.');
  FIG.seeds = fig(154, table([10, 102, 252, 390], [['Giống', 'Seed'], ['Tiền hạt giống', 'Seed cost'], ['Số lần phun', 'Sprays']],
    [[['Thường', 'Usual'], ['2 triệu', '2 million'], '5'], [['Mới', 'New'], ['5 triệu', '5 million'], '1']]),
    'Bảng cho mỗi hecta. Giống thường: tiền hạt giống 2 triệu đồng, phun 5 lần. Giống mới: tiền hạt giống 5 triệu đồng, phun 1 lần.',
    'Table per hectare. Usual seed: 2 million dong, 5 sprays. New seed: 5 million dong, 1 spray.');
  /** Vách đá: các lớp từ trên xuống, [loại, tuổi triệu năm]; lớp tro ghi tuổi, lớp thường có vỏ ốc nếu mang nhãn. */
  function cliff(layers, vi, en) {
    var y = 12, s = '';
    layers.forEach(function (l) {
      var h = l[0] === 'ash' ? 34 : 50;
      s += box(16, y, 368, h, l[0] === 'ash' ? '#cbd5e1' : l[2], LINE, 0, ' data-layer="' + l[0] + '" data-age="' + (l[1] || '') + '"');
      if (l[0] === 'ash') s += sw(200, y + 24, 'tro núi lửa, ' + l[1] + ' triệu năm', 'ash, ' + l[1] + ' million years');
      if (l[0] === 'shell') s += path('M170 ' + (y + 38) + ' a24 24 0 1 1 48 0 Z', '#fff7ed', '#9a3412', 2.5, ' data-shell="1"') + path('M182 ' + (y + 38) + ' a12 12 0 1 1 24 0', 'none', '#9a3412', 2.5) + ln(194, y + 38, 194, y + 26, '#9a3412', 2.5);
      y += h;
    });
    return fig(y + 12, s, vi, en);
  }
  FIG.below = cliff([['rock', 0, '#fef3c7'], ['ash', 90], ['rock', 0, '#fde68a'], ['ash', 150], ['shell', 0, '#e7c9a0']],
    'Vách đá chưa bị xáo trộn. Từ trên xuống: lớp đá, lớp tro 90 triệu năm, lớp đá, lớp tro 150 triệu năm, lớp đá có vỏ ốc hoá thạch.',
    'An undisturbed cliff. From the top: rock, ash 90 million years old, rock, ash 150 million years old, rock with a fossil shell.');
  FIG.flipped = cliff([['ash', 200], ['shell', 0, '#e7c9a0'], ['ash', 140]],
    'Vách đá ba lớp. Từ trên xuống: lớp tro 200 triệu năm, lớp đá có vỏ ốc hoá thạch, lớp tro 140 triệu năm.',
    'A cliff with three layers. From the top: ash 200 million years old, rock with a fossil shell, ash 140 million years old.');

  KL.sinh9OnTapDrills = [
    {
      id: 'sinh9-ot-mendel', title: { vi: 'Sinh học 9 · Di truyền học Mendel', en: 'Biology 9 · Mendelian genetics' }, goal: GOAL,
      levels: [
        lv('b9-gi-terms', 'Thuật ngữ di truyền', 'Genetics terms'),
        lv('b9-gi-method', 'Phương pháp và kí hiệu lai', 'Mendel’s method and cross notation'),
        lv('b9-mn-gamete', 'Quy luật phân li và giao tử', 'Law of segregation and gametes'),
        lv('b9-mn-cross', 'Lai phân tích và tỉ lệ 3 : 1', 'Test crosses and the 3 : 1 ratio'),
        lv('b9-dh-cross', 'Lai hai cặp tính trạng', 'Dihybrid crosses'),
        lv('b9-dh-assort', 'Phân li độc lập', 'Independent assortment')
      ],
      questions: [
        q('b9-gi-terms-de1', 'find-error', 'b9-genetics-intro', 2,
          'Giả sử ở thỏ, D cho lông xám, trội hoàn toàn so với d cho lông trắng. Quân lập bảng như hình. Quân ghi sai ở con thỏ nào?', 'Suppose that in rabbits D gives grey fur and is completely dominant over d, which gives white fur. Quan made the table shown. Which rabbit did he get wrong?',
          [
            o('Thỏ 3', 'Rabbit 3', 'Hai allele dd giống nhau nên con này cũng thuần chủng.', 'The two alleles dd are the same, so this rabbit is purebred too.'),
            o('Thỏ 1', 'Rabbit 1', 'Con so hai chữ trong DD. Chúng giống hay khác nhau, và có D thì lông màu gì?', 'Compare the two letters in DD. Are they the same, and what fur does D give?'), // lỗi: tưởng thuần chủng phải là lặn
            o('Thỏ 2', 'Rabbit 2', 'Dd có hai allele khác nhau. Con xem một allele D đã đủ cho lông xám chưa.', 'Dd has two different alleles. Check whether one D is enough for grey fur.'), // lỗi: tưởng Dd phải có màu trung gian
            o('Bảng không sai', 'No mistake', 'Có một dòng chưa ổn. Con xét riêng cột cuối, chỉ so hai chữ của từng kiểu gene.', 'One row is not right. Look at the last column and just compare the two letters of each genotype.')], // lỗi: tưởng lặn thì không thuần chủng
          'Thuần chủng về một tính trạng là có hai allele giống nhau, dù là trội hay lặn.', 'Purebred for a trait means having two identical alleles, whether dominant or recessive.', FIG.rabbits),
        q('b9-gi-terms-de2', 'compute', 'b9-genetics-intro', 1,
          'Giả sử ở một loài hoa, M cho hoa đỏ, trội hoàn toàn so với m cho hoa vàng. Sáu chậu trong hình có bao nhiêu kiểu gene và bao nhiêu kiểu hình khác nhau về màu hoa?', 'Suppose that in a flower M gives red and is completely dominant over m, which gives yellow. How many different genotypes and phenotypes for flower colour are there among the six pots shown?',
          [
            o('3 kiểu gene, 2 kiểu hình', '3 genotypes, 2 phenotypes', 'Kiểu gene có MM, Mm, mm. Màu hoa chỉ có đỏ và vàng.', 'The genotypes are MM, Mm, mm. The flowers are only red or yellow.'),
            o('2 kiểu gene, 2 kiểu hình', '2 genotypes, 2 phenotypes', 'Cách này gộp MM với Mm. Hai chậu ấy cùng màu, nhưng con so từng chữ bên trong xem.', 'This puts MM and Mm together. Their colour is the same, but compare the letters inside.'), // lỗi: lẫn kiểu gene với kiểu hình
            o('3 kiểu gene, 3 kiểu hình', '3 genotypes, 3 phenotypes', 'Cách này cho Mm một màu riêng. Con đọc lại chữ “trội hoàn toàn”.', 'This gives Mm a colour of its own. Read “completely dominant” again.'), // lỗi: Mm có màu trung gian
            o('6 kiểu gene, 2 kiểu hình', '6 genotypes, 2 phenotypes', 'Cách này đếm số chậu. Những chậu ghi giống nhau chỉ tính một kiểu gene.', 'This counts the pots. Pots with the same letters share one genotype.')], // lỗi: đếm cá thể thay vì đếm kiểu
          'Kiểu gene là cặp allele bên trong, kiểu hình là nét hiện ra. Kiểu gene khác nhau vẫn có thể cho cùng một kiểu hình.', 'The genotype is the pair of alleles inside; the phenotype is what shows. Different genotypes can still give the same phenotype.', FIG.pots),
        q('b9-gi-method-de1', 'explain', 'b9-genetics-intro', 3,
          'Hình ghi bốn việc trong thí nghiệm của Mendel nhưng chưa xếp thứ tự. Thứ tự nào đúng?', 'The picture lists four jobs in Mendel’s experiment, not in order. Which order is right?',
          [
            o('2 → 4 → 1 → 3', '2 → 4 → 1 → 3', 'Có dòng thuần rồi mới lai, được F₁. F₁ tự thụ phấn thì mới có F₂ để đếm.', 'Pure lines come first, then the cross that gives F₁. F₁ must self-pollinate before there is an F₂ to count.'),
            o('4 → 2 → 1 → 3', '4 → 2 → 1 → 3', 'Muốn lai hai dòng thuần thì lúc đó phải có sẵn thứ gì?', 'To cross two pure lines, what must you already have?'), // lỗi: lai trước khi có dòng thuần
            o('2 → 1 → 4 → 3', '2 → 1 → 4 → 3', 'F₁ là đời con của phép lai. Chưa lai thì lấy đâu ra F₁?', 'F₁ is the offspring of the cross. Where would F₁ come from before crossing?'), // lỗi: tưởng F₁ có trước phép lai
            o('2 → 4 → 3 → 1', '2 → 4 → 3 → 1', 'Con xem F₂ sinh ra từ việc nào rồi mới đếm.', 'See which job makes F₂ before you count it.')], // lỗi: đếm F₂ trước khi có F₂
          'Mendel làm từng bước một. Nhờ bắt đầu từ dòng thuần, ông biết chắc mỗi cây bố mẹ truyền đi thứ gì.', 'Mendel worked step by step. Starting from pure lines, he knew for certain what each parent passed on.', FIG.steps),
        q('b9-gi-method-de2', 'explain', 'b9-genetics-intro', 0,
          'Ở đậu Hà Lan, hoa tím trội hoàn toàn so với hoa trắng. Vy lấy một cây hoa tím lai với một cây hoa trắng. Đời con có cả cây hoa tím lẫn cây hoa trắng, khác với F₁ của Mendel. Vì sao?', 'In peas, purple flowers are completely dominant over white. Vy crosses a purple-flowered plant with a white-flowered one. The offspring include both purple and white plants, unlike Mendel’s F₁. Why?',
          [
            o('Cây hoa tím của Vy không thuần chủng', 'Vy’s purple plant is not purebred', 'Cây ấy giấu một allele hoa trắng nên truyền được cho một số cây con.', 'It hides a white-flower allele, so it can pass that on to some offspring.'),
            o('Cây hoa trắng của Vy không thuần chủng', 'Vy’s white plant is not purebred', 'Hoa trắng là dạng lặn. Con xem một cây có allele hoa tím thì hoa có trắng được không.', 'White is recessive. Could a plant with a purple allele have white flowers?'), // lỗi: tưởng cây lặn có thể dị hợp
            o('Vy không dùng cây hoa trắng làm cây mẹ', 'Vy did not use the white plant as the mother', 'Mendel đã đổi vai bố mẹ mà kết quả vẫn thế. Con xét allele của từng cây.', 'Mendel swapped the parents’ roles and the result was the same. Look at the alleles of each plant.'), // lỗi: vai bố mẹ quyết định
            o('Hai màu hoa ấy không phải tính trạng tương phản', 'The two colours are not contrasting traits', 'Tím và trắng là hai dạng trái ngược của cùng tính trạng màu hoa. Con tìm nguyên nhân ở cây bố mẹ.', 'Purple and white are opposite forms of one trait. Look for the cause in the parent plants.')], // lỗi: hiểu sai tính trạng tương phản
          'Vì thế trước khi lai, Mendel cho đậu tự thụ phấn nhiều đời để chắc rằng cây bố mẹ là dòng thuần.', 'That is why Mendel let his peas self-pollinate for generations first, to be sure the parents were pure lines.'),
        q('b9-mn-gamete-de1', 'explain', 'b9-mendel', 1,
          'Giả sử ở mèo, E cho lông ngắn, trội hoàn toàn so với e cho lông dài. Mèo bố và mèo mẹ đều lông ngắn nhưng sinh ra một mèo con lông dài. Mèo con ấy nhận hai allele e từ đâu?', 'Suppose that in cats E gives short hair and is completely dominant over e, which gives long hair. A short-haired father and mother have one long-haired kitten. Where did its two e alleles come from?',
          [
            o('Một từ bố, một từ mẹ', 'One from each parent', 'Bố và mẹ đều là Ee. Mỗi giao tử chỉ mang một allele của cặp.', 'Both parents are Ee. Each gamete carries just one allele of the pair.'),
            o('Cả hai từ mèo mẹ', 'Both from the mother', 'Trứng mang mấy allele của một cặp? Con nhớ lại lúc hai allele tách nhau.', 'How many alleles of a pair does an egg carry? Think of when the two alleles separate.'), // lỗi: giao tử mang cả cặp
            o('Cả hai từ mèo bố', 'Both from the father', 'Tinh trùng mang mấy allele của một cặp? Con nhớ lại lúc hai allele tách nhau.', 'How many alleles of a pair does a sperm carry? Think of when the two alleles separate.'), // lỗi: giao tử mang cả cặp
            o('Từ allele E đổi thành', 'From E turning into e', 'Hai allele không trộn hay đổi nhau khi đứng chung. Con xem mèo lông ngắn có thể giấu allele nào.', 'Two alleles do not blend or change each other. See which allele a short-haired cat can hide.')], // lỗi: allele lặn sinh ra từ allele trội
          'Khi tạo giao tử, hai allele của một cặp tách nhau, mỗi giao tử nhận một. Vì vậy dạng lặn chỉ hiện ra khi cả hai bên cùng góp allele lặn.', 'When gametes form, the two alleles of a pair separate and each gamete gets one. So the recessive form shows only when both sides give a recessive allele.'),
        q('b9-mn-gamete-de2', 'find-error', 'b9-mendel', 3,
          'Hoàng ghép giao tử của chuột lang bố Bb với giao tử của chuột lang mẹ bb như hình. Hoàng ghi sai ở ô nào?', 'Hoang combines the gametes of a Bb guinea pig father with those of a bb mother, as shown. Which box is wrong?',
          [
            o('Hàng dưới, cột phải', 'Bottom row, right column', 'Cột này góp b, hàng này cũng góp b, nên phải là bb.', 'This column gives b and this row gives b too, so it must be bb.'),
            o('Hàng trên, cột trái', 'Top row, left column', 'Cột góp B, hàng góp b. Con ghép lại hai chữ này xem.', 'The column gives B and the row gives b. Put these two letters together.'), // lỗi: chỉ đọc giao tử của mẹ
            o('Hàng trên, cột phải', 'Top row, right column', 'Cột góp b, hàng góp b. Con xem ô này ghi có khớp không.', 'The column gives b and the row gives b. See whether this box agrees.'), // lỗi: tưởng ô nào cũng phải có B
            o('Hàng dưới, cột trái', 'Bottom row, left column', 'Cột góp B, hàng góp b. Con ghép lại hai chữ này xem.', 'The column gives B and the row gives b. Put these two letters together.')], // lỗi: đọc nhầm cột
          'Mỗi ô lấy một allele ở đầu cột và một allele ở đầu hàng. Bảng đúng có hai ô Bb và hai ô bb, tức là 1 : 1.', 'Each box takes one allele from the top of its column and one from the start of its row. The right table has two Bb and two bb, that is 1 : 1.', FIG.punnett),
        q('b9-mn-cross-de1', 'explain', 'b9-mendel', 1,
          'Giả sử ở một loài cúc, K cho cánh kép, trội hoàn toàn so với k cho cánh đơn. Hình ghi đời con của ba phép lai, mỗi phép 200 cây. Phép lai nào nhiều khả năng là Kk × kk?', 'Suppose that in a daisy K gives double flowers and is completely dominant over k, which gives single flowers. The picture shows the offspring of three crosses, 200 plants each. Which cross is most likely Kk × kk?',
          [
            o('Phép lai Y', 'Cross Y', 'Cây Kk góp K hoặc k ngang nhau, cây kk luôn góp k, nên dự kiến 1 : 1.', 'The Kk plant gives K or k equally often and the kk plant always gives k, so expect 1 : 1.'),
            o('Phép lai X', 'Cross X', 'Tỉ lệ này gần 3 : 1. Con xem muốn có 3 : 1 thì hai cây bố mẹ phải thế nào.', 'This is close to 3 : 1. What must both parents be like to give 3 : 1?'), // lỗi: lẫn 3 : 1 với lai phân tích
            o('Phép lai Z', 'Cross Z', 'Cả 200 cây đều cánh kép. Cây Kk có góp giao tử k không?', 'All 200 plants are double. Does a Kk plant give any k gametes?'), // lỗi: trội át hết đời con
            o('Không phép nào', 'None of them', 'Con đang chờ hai số bằng nhau tuyệt đối. Số đếm thật có thể lệch ít nhiều so với dự kiến.', 'You may be waiting for two exactly equal numbers. Real counts can differ a little from what we expect.')], // lỗi: tỉ lệ phải đúng tuyệt đối
          'Lai với cây đồng hợp lặn là phép lai phân tích. Đời con cho biết cây kia tạo những loại giao tử nào.', 'Crossing with a homozygous recessive plant is a testcross. The offspring reveal which gametes the other plant makes.', FIG.daisies),
        q('b9-mn-cross-de2', 'compute', 'b9-mendel', 2,
          'Giả sử ở đậu tương, T cho vỏ hạt đen, trội hoàn toàn so với t cho vỏ hạt vàng. Các cây Tt tự thụ phấn, thu được 360 hạt đen và 118 hạt vàng. Trong 360 hạt đen, dự kiến có khoảng bao nhiêu hạt thuần chủng?', 'Suppose that in soya beans T gives black seed coats and is completely dominant over t, which gives yellow. Tt plants self-pollinate and give 360 black and 118 yellow seeds. About how many of the 360 black seeds do you expect to be purebred?',
          [
            o('120 hạt', '120 seeds', 'Trong các hạt đen, cứ 1 hạt TT thì có 2 hạt Tt: 360 : 3 = 120.', 'Among black seeds there is 1 TT for every 2 Tt: 360 ÷ 3 = 120.'),
            o('90 hạt', '90 seeds', 'Cách này lấy một phần tư. Một phần tư là tính trên mọi hạt, còn ở đây con chỉ xét hạt đen.', 'This takes one quarter. One quarter is out of all the seeds, but here you look only at the black ones.'), // lỗi: 1/4 của riêng hạt trội
            o('180 hạt', '180 seeds', 'Cách này coi TT và Tt nhiều bằng nhau. Con đếm lại số ô của từng loại trong bảng ghép.', 'This treats TT and Tt as equally common. Count the boxes of each kind in the Punnett square.'), // lỗi: hai loại kiểu gene thì chia đôi
            o('240 hạt', '240 seeds', 'Đây là số hạt đen có hai allele khác nhau. Con xem đề hỏi loại nào.', 'This is the number of black seeds with two different alleles. Check which kind is asked for.')], // lỗi: tính số hạt dị hợp
          'Tt × Tt cho 1 TT : 2 Tt : 1 tt. Bỏ phần tt ra, hạt đen gồm 1 phần TT và 2 phần Tt.', 'Tt × Tt gives 1 TT : 2 Tt : 1 tt. Leave out tt, and the black seeds are 1 part TT and 2 parts Tt.'),
        q('b9-dh-cross-de1', 'explain', 'b9-dihybrid', 2,
          'Giả sử ở một loài hoa, thân cao trội hoàn toàn so với thân thấp, hoa đỏ trội hoàn toàn so với hoa trắng, hai cặp gene phân li độc lập. F₁ dị hợp cả hai cặp tự thụ phấn. Hình ghi số cây của bốn nhóm F₂. Nhóm nào nhiều khả năng là thân thấp, hoa trắng?', 'Suppose that in a flower tall is completely dominant over short, red is completely dominant over white, and the two gene pairs assort independently. F₁ plants, heterozygous for both pairs, self-pollinate. The picture shows four F₂ groups. Which group is most likely short with white flowers?',
          [
            o('Nhóm Y', 'Group Y', 'Lặn cả hai tính trạng chỉ chiếm khoảng 1/16 nên ít nhất.', 'Recessive for both traits is only about 1/16, so it is the rarest.'),
            o('Nhóm W', 'Group W', 'Nhóm này gần 3/16. Con xem kiểu hình có một trội, một lặn chiếm mấy phần.', 'This group is near 3/16. What share goes to one dominant and one recessive form?'), // lỗi: lẫn nhóm một trội một lặn
            o('Nhóm X', 'Group X', 'Nhóm này đông nhất, gần 9/16. Con tìm kiểu hình ứng với phần lớn nhất ấy.', 'This is the biggest group, near 9/16. Find the phenotype that takes the biggest share.'), // lỗi: nhóm đông nhất là lặn
            o('Nhóm Z', 'Group Z', 'Nhóm này gần 3/16. Con xem kiểu hình có một trội, một lặn chiếm mấy phần.', 'This group is near 3/16. What share goes to one dominant and one recessive form?')], // lỗi: lẫn nhóm một trội một lặn
          'Thân thấp chiếm 1/4, hoa trắng chiếm 1/4, nên cả hai cùng lúc là 1/4 · 1/4 = 1/16. Tỉ lệ chung là 9 : 3 : 3 : 1.', 'Short is 1/4 and white is 1/4, so both together are 1/4 · 1/4 = 1/16. The whole ratio is 9 : 3 : 3 : 1.', FIG.groups),
        q('b9-dh-cross-de2', 'compute', 'b9-dihybrid', 0,
          'Giả sử ở cây cà phê, A: cây cao, a: cây lùn; B: quả đỏ, b: quả vàng; trội hoàn toàn, hai cặp gene phân li độc lập. Lai cây AaBb với cây aaBb được 240 cây con. Dự kiến có khoảng bao nhiêu cây lùn, quả đỏ?', 'Suppose that in coffee plants A: tall, a: dwarf; B: red fruit, b: yellow fruit; dominance is complete and the two gene pairs assort independently. AaBb × aaBb gives 240 young plants. About how many do you expect to be dwarf with red fruit?',
          [
            o('90 cây', '90 plants', 'Aa × aa cho 1/2 cây lùn, Bb × Bb cho 3/4 quả đỏ: 240 · 1/2 · 3/4 = 90.', 'Aa × aa gives 1/2 dwarf, Bb × Bb gives 3/4 red: 240 · 1/2 · 3/4 = 90.'),
            o('45 cây', '45 plants', 'Cách này lấy 3/16 như khi cả hai cây đều là AaBb. Con xét lại riêng chiều cao, một bên là aa.', 'This uses 3/16, as if both plants were AaBb. Look at height again: one parent is aa.'), // lỗi: áp 9 : 3 : 3 : 1 cho mọi phép lai
            o('120 cây', '120 plants', 'Đây là số cây lùn nói chung. Trong đó còn có cây quả vàng.', 'This is the number of all dwarf plants. Some of them have yellow fruit.'), // lỗi: chỉ xét một tính trạng
            o('180 cây', '180 plants', 'Đây là số cây quả đỏ nói chung. Trong đó còn có cây cao.', 'This is the number of all plants with red fruit. Some of them are tall.')], // lỗi: chỉ xét một tính trạng
          'Con tách thành hai phép lai một cặp, tính phần của từng tính trạng rồi nhân lại. Cách này dùng được khi hai cặp gene phân li độc lập.', 'Split it into two single-trait crosses, find each share, then multiply. This works when the two gene pairs assort independently.'),
        q('b9-dh-assort-de1', 'explain', 'b9-dihybrid', 0,
          'Hình vẽ tế bào của ba cây X, Y, Z. Giả sử hai gene trên cùng một nhiễm sắc thể nằm sát nhau. Cây nào tạo bốn loại giao tử AB, Ab, aB, ab nhiều ngang nhau?', 'The picture shows cells of three plants X, Y and Z. Suppose two genes on the same chromosome lie very close together. Which plant makes the four gametes AB, Ab, aB, ab in equal numbers?',
          [
            o('Cây X', 'Plant X', 'Cây này dị hợp cả hai cặp, mỗi cặp gene nằm trên một cặp nhiễm sắc thể riêng.', 'It is heterozygous for both pairs, and each gene pair sits on its own chromosome pair.'),
            o('Cây Y', 'Plant Y', 'A và B ở chung một chiếc. Con nghĩ xem chúng có dễ tách nhau khi giảm phân không.', 'A and B sit on one chromosome. Do they part easily in meiosis?'), // lỗi: dị hợp hai cặp là đủ
            o('Cây Z', 'Plant Z', 'Con nhìn cặp dài của cây này. Nó có góp được giao tử mang a không?', 'Look at the long pair of this plant. Can it give a gamete with a?'), // lỗi: ở hai cặp NST là đủ
            o('Cả X và Y', 'Both X and Y', 'Hai cây này có cùng các allele. Con so chỗ nằm của gene B ở từng cây.', 'These two have the same alleles. Compare where gene B sits in each plant.')], // lỗi: chỉ xét kiểu gene, bỏ qua vị trí
          'Muốn có đủ bốn loại nhiều ngang nhau thì cây phải dị hợp cả hai cặp gene, và hai cặp gene nằm trên hai cặp nhiễm sắc thể khác nhau.', 'To get all four in equal numbers, the plant must be heterozygous for both gene pairs, and the pairs must lie on two different chromosome pairs.', FIG.cells3),
        q('b9-dh-assort-de2', 'compute', 'b9-dihybrid', 3,
          'Một cây có kiểu gene AaBbdd, ba cặp gene nằm trên ba cặp nhiễm sắc thể khác nhau. Giao tử aBd chiếm bao nhiêu phần trong số giao tử của cây?', 'A plant has genotype AaBbdd, with the three gene pairs on three different chromosome pairs. What share of its gametes are aBd?',
          [
            o('1/4', '1/4', 'a chiếm 1/2, B chiếm 1/2, còn d thì giao tử nào cũng có.', 'a has 1/2, B has 1/2, and every gamete has d.'),
            o('1/8', '1/8', 'Cách này chia đôi cả ở cặp dd. Con xem cặp ấy cho mấy loại allele.', 'This halves for the dd pair as well. How many kinds of allele does that pair give?'), // lỗi: cặp đồng hợp cũng nhân 1/2
            o('1/3', '1/3', 'Cách này chia đều cho ba cặp gene. Con tính phần của từng allele rồi nhân lại.', 'This shares equally among three gene pairs. Find the share for each allele, then multiply.'), // lỗi: chia theo số cặp gene
            o('1/2', '1/2', 'Cách này mới tính một cặp dị hợp. Con đếm xem cây có mấy cặp như thế.', 'This covers only one heterozygous pair. Count how many such pairs the plant has.')], // lỗi: bỏ sót một cặp
          'Phân li độc lập thì phần của từng cặp nhân với nhau: 1/2 · 1/2 · 1 = 1/4. Cây tạo bốn loại giao tử: ABd, Abd, aBd, abd.', 'With independent assortment the shares multiply: 1/2 · 1/2 · 1 = 1/4. The plant makes four kinds of gamete: ABd, Abd, aBd, abd.')
      ]
    },
    {
      id: 'sinh9-ot-gene', title: { vi: 'Sinh học 9 · Từ gene đến tính trạng', en: 'Biology 9 · From gene to trait' }, goal: GOAL,
      levels: [
        lv('b9-dg-structure', 'Cấu trúc DNA và gene', 'Structure of DNA and genes'),
        lv('b9-dg-copy', 'Tái bản DNA và phiên mã', 'DNA replication and transcription'),
        lv('b9-tm-translation', 'Mã di truyền và dịch mã', 'Genetic code and translation'),
        lv('b9-tm-mutation', 'Đột biến gene', 'Gene mutations')
      ],
      questions: [
        q('b9-dg-structure-de1', 'explain', 'b9-dna-gene', 2,
          'Trong hình một đoạn DNA, chỗ nối số 1 và chỗ nối số 2 là loại liên kết nào?', 'In this picture of a piece of DNA, what kinds of bond are at links 1 and 2?',
          [
            o('Số 1 cộng hoá trị, số 2 hydrogen', '1 is covalent, 2 is hydrogen', 'Dọc mỗi mạch là liên kết bền, giữa hai mạch là liên kết yếu hơn nên hai mạch tách ra được.', 'The strong bonds run along each strand; the weaker ones between strands let them part.'),
            o('Số 1 hydrogen, số 2 cộng hoá trị', '1 is hydrogen, 2 is covalent', 'Khi tái bản, hai mạch tách nhau mà mỗi mạch vẫn liền. Con xem chỗ nối nào phải bền hơn.', 'In replication the strands part while each stays whole. Which link must be stronger?'), // lỗi: đảo hai loại liên kết
            o('Cả hai đều là liên kết hydrogen', 'Both are hydrogen bonds', 'Nếu vậy thì từng mạch cũng dễ đứt rời như lúc hai mạch tách nhau. Con so lại độ bền.', 'Then each strand would break as easily as the two strands part. Compare the strengths.'), // lỗi: DNA chỉ có liên kết hydrogen
            o('Cả hai đều là liên kết cộng hoá trị', 'Both are covalent bonds', 'Nếu vậy thì hai mạch rất khó tách nhau khi tái bản. Con so lại độ bền.', 'Then the two strands could hardly part for replication. Compare the strengths.')], // lỗi: mọi liên kết đều bền như nhau
          'A nối với T bằng 2 liên kết hydrogen, G nối với C bằng 3. Từng liên kết này yếu, nhưng rất nhiều liên kết cùng giữ thì DNA vẫn vững.', 'A joins T with 2 hydrogen bonds, G joins C with 3. Each one is weak, but a great many together keep DNA steady.', FIG.ladder),
        q('b9-dg-structure-de2', 'explain', 'b9-dna-gene', 3,
          'Phòng xét nghiệm đo phần trăm bốn loại nucleotide trong bốn mẫu DNA (giả sử). Một mẫu không thể là DNA hai mạch. Đó là mẫu nào?', 'A lab measures the percentages of the four nucleotides in four DNA samples (made-up data). One sample cannot be two-stranded DNA. Which one?',
          [
            o('Mẫu 4', 'Sample 4', 'A khác T và G khác C nên các chữ không ghép đôi hết được.', 'A differs from T and G from C, so the letters cannot all pair up.'),
            o('Mẫu 1', 'Sample 1', 'Con so A với T, rồi so G với C. Bốn số không cần bằng nhau hết.', 'Compare A with T, then G with C. The four numbers need not all be equal.'), // lỗi: bốn loại phải bằng nhau
            o('Mẫu 2', 'Sample 2', 'A nhiều hơn G là bình thường. Con xem chữ nào phải ghép với chữ nào.', 'It is normal for A to be more than G. Which letter has to pair with which?'), // lỗi: A phải bằng G
            o('Mẫu 3', 'Sample 3', 'DNA nhiều G và C vẫn có thật. Con xem từng cặp chữ có đủ bạn ghép không.', 'DNA rich in G and C does exist. Check whether each letter has enough partners.')], // lỗi: lệch nhiều là sai
          'Ở DNA hai mạch, A ghép với T và G ghép với C, nên A = T và G = C. Còn A nhiều hay ít hơn G thì tuỳ từng loài.', 'In two-stranded DNA A pairs with T and G with C, so A = T and G = C. Whether A is more or less than G depends on the species.', FIG.samples),
        q('b9-dg-copy-de1', 'explain', 'b9-dna-gene', 0,
          'Hình ghi một mạch khuôn DNA và mạch mới đang ghép theo khuôn ấy. Tế bào đang làm việc gì?', 'The picture shows a DNA template strand and a new strand being paired along it. What is the cell doing?',
          [
            o('Phiên mã, vì mạch mới có U', 'Transcription, because the new strand has U', 'U chỉ có ở RNA, nên mạch mới là RNA.', 'Only RNA has U, so the new strand is RNA.'),
            o('Tái bản DNA, vì có hai mạch đang ghép nhau', 'Replication, because two strands are pairing', 'Lúc phiên mã, mạch mới cũng tạm ghép với khuôn. Con xem kĩ các chữ của mạch mới.', 'In transcription the new strand also pairs with the template for a while. Look closely at the letters of the new strand.'), // lỗi: thấy hai mạch là DNA
            o('Tái bản DNA, vì các chữ ghép bổ sung', 'Replication, because the letters pair up', 'Cả tái bản lẫn phiên mã đều ghép bổ sung. Con tìm chữ chỉ có ở một loại nucleic acid.', 'Both replication and transcription use pairing. Find the letter that only one kind of nucleic acid has.'), // lỗi: chỉ tái bản mới ghép bổ sung
            o('Dịch mã, vì mạch mới được đọc từng ba chữ', 'Translation, because the new strand is read in threes', 'Dịch mã tạo ra chuỗi amino acid. Ở hình này, thứ tạo ra ghép từ gì?', 'Translation makes a chain of amino acids. What is the product here made of?')], // lỗi: lẫn phiên mã với dịch mã
          'Tái bản cho DNA mới, có chữ T. Phiên mã cho RNA, có chữ U thay cho T.', 'Replication gives new DNA, which has T. Transcription gives RNA, which has U instead of T.', FIG.copying),
        q('b9-dg-copy-de2', 'compute', 'b9-dna-gene', 1,
          'Một đoạn DNA hai mạch có 50 cặp nucleotide, trong đó có 20 nucleotide loại A. Đoạn này tái bản một lần. Tế bào phải dùng bao nhiêu nucleotide tự do loại G?', 'A piece of two-stranded DNA has 50 nucleotide pairs, with 20 nucleotides of type A. It replicates once. How many free G nucleotides must the cell use?',
          [
            o('30', '30', 'Có 20 cặp A–T nên còn 50 − 20 = 30 cặp G–C. Hai mạch mới gộp lại cần 30 G.', 'There are 20 A–T pairs, so 50 − 20 = 30 G–C pairs. The two new strands together need 30 G.'),
            o('20', '20', 'Cách này cho G bằng A. Con nhớ lại A luôn đi cặp với chữ nào.', 'This makes G equal to A. Which letter does A always pair with?'), // lỗi: G = A
            o('60', '60', 'Đây là số G trong cả hai DNA con. Con bớt phần đã có sẵn ở hai mạch cũ.', 'This is the G in both daughter DNAs. Take away what the two old strands already had.'), // lỗi: quên hai mạch cũ
            o('80', '80', 'Cách này lấy 100 nucleotide trừ đi A. Phần còn lại gồm cả T, C và G.', 'This takes A away from 100 nucleotides. What is left includes T, C and G.')], // lỗi: phần còn lại đều là G
          'Mỗi DNA con giữ một mạch cũ. Vì vậy sau một lần tái bản, số nucleotide mới vừa đúng bằng số nucleotide của một phân tử DNA mẹ.', 'Each daughter DNA keeps one old strand. So after one replication the new nucleotides are exactly as many as in one mother DNA.'),
        q('b9-tm-translation-de1', 'explain', 'b9-translation-mutation', 2,
          'Trong hình, một tRNA mang Ala khớp với codon ở giữa của mRNA. Viết từng chữ thẳng hàng với codon, bộ ba đối mã của tRNA này là gì?', 'In the picture a tRNA carrying Ala fits the middle codon of the mRNA. Writing each letter in line with the codon, what is this tRNA’s anticodon?',
          [
            o('CGA', 'CGA', 'G ghép với C, C ghép với G, U ghép với A.', 'G pairs with C, C with G, U with A.'),
            o('GCU', 'GCU', 'Cách này chép lại chính codon. Bộ ba đối mã phải ghép bổ sung với codon.', 'This copies the codon itself. The anticodon has to pair with the codon.'), // lỗi: chép y codon
            o('CGT', 'CGT', 'Hai chữ đầu ổn. Con xem lại tRNA là RNA thì có dùng chữ T không.', 'The first two letters are fine. Does tRNA, a kind of RNA, use T?'), // lỗi: dùng T trong RNA
            o('CGU', 'CGU', 'Hai chữ đầu ổn. Con xem lại chữ U của codon ghép với chữ nào.', 'The first two letters are fine. Check which letter pairs with the U of the codon.')], // lỗi: U ghép với U
          'Bộ ba đối mã khớp với codon thì tRNA mới đưa đúng amino acid của nó vào chuỗi.', 'Only when the anticodon fits the codon does the tRNA add its amino acid to the chain.', FIG.trna),
        q('b9-tm-translation-de2', 'explain', 'b9-translation-mutation', 1,
          'Ribosome dịch mã ba đoạn mRNA trong hình, bắt đầu từ chữ đầu tiên. Dùng bảng codon kèm theo, những đoạn nào cho cùng một chuỗi amino acid?', 'Ribosomes translate the three mRNA pieces shown, starting from the first letter. Using the codon table, which pieces give the same amino acid chain?',
          [
            o('X và Z', 'X and Z', 'Cả hai đều cho Met – Leu – Lys, vì codon khác chữ vẫn có thể cùng nghĩa.', 'Both give Met – Leu – Lys, because codons with different letters can mean the same.'),
            o('X và Y', 'X and Y', 'Hai đoạn này có cùng các codon nhưng khác thứ tự. Con viết từng chuỗi ra rồi so.', 'These two have the same codons in a different order. Write out each chain and compare.'), // lỗi: cùng thành phần là cùng chuỗi
            o('Y và Z', 'Y and Z', 'Con tra codon thứ hai của từng đoạn xem amino acid có giống nhau không.', 'Look up the second codon of each piece and see whether the amino acids match.'), // lỗi: không tra theo thứ tự
            o('Không có hai đoạn nào', 'No two of them', 'Trình tự mRNA khác nhau chưa chắc chuỗi đã khác. Con tìm trong bảng các codon cùng nghĩa.', 'Different mRNA does not always mean a different chain. Look in the table for codons with the same meaning.')], // lỗi: mỗi amino acid chỉ có một codon
          'Ribosome đọc từng ba chữ theo thứ tự. Đổi thứ tự codon thì chuỗi đổi, còn thay bằng codon cùng nghĩa thì chuỗi giữ nguyên.', 'The ribosome reads three letters at a time, in order. Reordering codons changes the chain; swapping in a codon with the same meaning does not.', FIG.chains),
        q('b9-tm-mutation-de1', 'real-world', 'b9-translation-mutation', 3,
          'Khi chụp X-quang cho bệnh nhân, kĩ thuật viên đứng sau vách chắn tia. Vì sao cần làm vậy dù mỗi lần chụp rất nhanh?', 'When taking an X-ray, the technician stands behind a radiation shield. Why is this needed even though each picture is so quick?',
          [
            o('Tia X làm tăng khả năng đột biến, mà họ chụp rất nhiều lần', 'X-rays make mutations more likely, and they take many pictures', 'Bớt được lần tiếp xúc nào thì DNA ít bị hại lần ấy.', 'Every exposure they avoid is less harm to their DNA.'),
            o('Người vừa chụp X-quang sẽ lây đột biến sang người đứng gần', 'A person just X-rayed passes mutations to people standing nearby', 'Đột biến nằm trong DNA của tế bào, không lây như cảm cúm. Con xem thứ gì đi qua phòng lúc chụp.', 'Mutations sit in a cell’s DNA and do not spread like flu. What crosses the room during the X-ray?'), // lỗi: đột biến lây được
            o('Chỉ cần gặp tia X một lần là chắc chắn mắc bệnh di truyền', 'Meeting X-rays just once is certain to cause a genetic disease', 'Nếu vậy thì bác sĩ đâu cho ai chụp. Tia X làm tăng nguy cơ, con xem “tăng” khác “chắc chắn” thế nào.', 'Then no doctor would order one. X-rays raise the risk. How is “raise” different from “certain”?'), // lỗi: tăng nguy cơ thành chắc chắn
            o('Tia X chỉ hại người khoẻ, không hại người đang bị bệnh', 'X-rays harm only healthy people, not people who are ill', 'DNA của ai cũng có thể bị tia X làm hỏng. Con so số lần gặp tia của hai người trong một năm.', 'X-rays can damage anyone’s DNA. Compare how often each person meets the rays in a year.')], // lỗi: người bệnh không bị ảnh hưởng
          'Đột biến gene xảy ra ngẫu nhiên, tia X làm nó dễ xảy ra hơn. Người bệnh chỉ chụp khi bác sĩ yêu cầu.', 'Gene mutations happen at random, and X-rays make them more likely. Patients have an X-ray only when a doctor asks for it.'),
        q('b9-tm-mutation-de2', 'explain', 'b9-translation-mutation', 0,
          'Một gene bình thường cho chuỗi 150 amino acid. Bảng ghi độ dài chuỗi do ba allele đột biến tạo ra, và cho biết phần nằm sau chỗ đổi có còn khớp với chuỗi bình thường không (giả sử). Allele nào hợp với việc mất 3 cặp nucleotide liền nhau, vừa trọn một codon ở giữa gene?', 'A normal gene gives a chain of 150 amino acids. The table shows the chain lengths from three mutant alleles, and whether the part after the change still matches the normal chain (made-up data). Which one fits losing 3 nucleotide pairs in a row, exactly one codon in the middle of the gene?',
          [
            o('Đột biến X', 'Mutation X', 'Mất một codon thì hụt một amino acid, các codon phía sau vẫn chia nhóm như cũ.', 'Losing one codon removes one amino acid, and the later codons keep their old groups.'),
            o('Đột biến Y', 'Mutation Y', 'Chuỗi này vẫn đủ 150 amino acid. Con xem mất hẳn một codon thì độ dài có giữ nguyên không.', 'This chain still has all 150 amino acids. Would the length stay the same if a whole codon were lost?'), // lỗi: lẫn mất với thay thế
            o('Đột biến Z', 'Mutation Z', 'Phần sau khác hẳn là do khung đọc bị lệch. Con thử bỏ trọn ba chữ rồi chia lại nhóm.', 'A very different later part means the reading frame has shifted. Try removing a whole group of three and regrouping.'), // lỗi: cứ mất là lệch khung
            o('Không có trong bảng', 'Not in the table', 'Con tính xem mất trọn một codon thì chuỗi ngắn đi bao nhiêu, rồi dò cột độ dài.', 'Work out how much shorter the chain gets when one codon is lost, then look down the length column.')], // lỗi: tưởng mất 3 cặp là hụt 3 amino acid
          'Y hợp với thay một cặp nucleotide làm đổi một amino acid. Z hợp với thêm hoặc mất một cặp, vì khung đọc lệch từ chỗ đó trở đi.', 'Y fits swapping one pair, which changes one amino acid. Z fits adding or losing one pair, which shifts the reading frame from there on.', FIG.mutants)
      ]
    },
    {
      id: 'sinh9-ot-nhiem-sac-the', title: { vi: 'Sinh học 9 · Nhiễm sắc thể', en: 'Biology 9 · Chromosomes' }, goal: GOAL,
      levels: [
        lv('b9-cd-chromosomes', 'Nhiễm sắc thể và bộ nhiễm sắc thể', 'Chromosomes and chromosome sets'),
        lv('b9-cd-division', 'Nguyên phân và giảm phân', 'Mitosis and meiosis'),
        lv('b9-sl-sex', 'Nhiễm sắc thể giới tính', 'Sex chromosomes'),
        lv('b9-sl-linkage', 'Di truyền liên kết', 'Genetic linkage'),
        lv('b9-cm-types', 'Các dạng đột biến nhiễm sắc thể', 'Types of chromosome mutation'),
        lv('b9-cm-roles', 'Tác hại và vai trò của đột biến nhiễm sắc thể', 'Harm and uses of chromosome mutations')
      ],
      questions: [
        q('b9-cd-chromosomes-de1', 'explain', 'b9-chromosomes-division', 1,
          'Duỗi thẳng ra, DNA của nhiễm sắc thể số 1 ở người dài khoảng 8,5 cm. Nhân tế bào thì nhỏ đến mức phải soi kính hiển vi. Nhờ đâu DNA nằm gọn được trong nhân?', 'Stretched out, the DNA of human chromosome 1 is about 8.5 cm long. A cell nucleus is so small that you need a microscope to see it. How does the DNA fit inside?',
          [
            o('DNA quấn quanh protein histone rồi cuộn lại', 'It winds around histone proteins and coils up', 'Sợi DNA vẫn liền và đủ gene, chỉ được xếp thật gọn.', 'The thread stays whole with all its genes; it is just packed tightly.'),
            o('DNA đứt thành nhiều mẩu ngắn, khi cần thì nối lại', 'It breaks into short bits and joins up again when needed', 'Đứt gãy là hỏng hóc, dễ gây đột biến. Con nghĩ cách cất một sợi len dài mà không cắt.', 'Breaks are damage and can cause mutations. How would you store a long piece of wool without cutting it?'), // lỗi: DNA bị cắt nhỏ để cất
            o('Tế bào chỉ giữ các gene đang dùng, bỏ phần còn lại', 'The cell keeps only the genes in use and drops the rest', 'Tế bào da và tế bào cơ có DNA gần như giống hệt nhau. Vậy tế bào có bỏ bớt gene không?', 'Skin and muscle cells have almost identical DNA. So do cells throw genes away?'), // lỗi: tế bào chuyên hoá mất gene
            o('Hai mạch nhập làm một nên DNA ngắn đi một nửa', 'The two strands merge into one, so it is half as long', 'Hai mạch chạy song song bên nhau. Nhập lại thì chiều dài có đổi không?', 'The two strands run side by side. Would merging them change the length?')], // lỗi: lẫn số mạch với chiều dài
          'Nhiễm sắc thể gồm DNA và protein histone. Khi tế bào phân chia, nhiễm sắc thể cuộn chặt nhất ở kì giữa nên lúc ấy nhìn rõ nhất.', 'A chromosome is made of DNA and histone proteins. In a dividing cell it is coiled most tightly at metaphase, so it is clearest then.'),
        q('b9-cd-chromosomes-de2', 'find-error', 'b9-chromosomes-division', 2,
          'Giả sử một loài cỏ có bộ nhiễm sắc thể (NST) 2n = 16. Mai đếm NST ở vài nơi, lúc tế bào chưa chép NST, rồi ghi bảng như hình. Dòng nào sai?', 'Suppose a grass has the chromosome set 2n = 16. Mai counts chromosomes in several places, before the cells copy them, and makes the table shown. Which row is wrong?',
          [
            o('Dòng 3', 'Row 3', 'Hai giao tử, mỗi bên 8 NST, gộp lại thành 16.', 'Two gametes with 8 chromosomes each add up to 16.'),
            o('Dòng 1', 'Row 1', 'Tế bào lá là tế bào cơ thể. Con nhớ lại tế bào cơ thể mang bộ 2n hay bộ n.', 'A leaf cell is a body cell. Do body cells have the 2n set or the n set?'), // lỗi: tế bào cơ thể mang n
            o('Dòng 2', 'Row 2', 'Giao tử chỉ giữ một chiếc của mỗi cặp. Con tính xem còn bao nhiêu chiếc.', 'A gamete keeps one of each pair. Work out how many are left.'), // lỗi: giao tử mang 2n
            o('Dòng 4', 'Row 4', 'Dòng này đếm theo cặp chứ không theo chiếc. Con đổi ra số chiếc rồi so với 2n.', 'This row counts pairs, not single chromosomes. Turn it into single ones and compare with 2n.')], // lỗi: lẫn cặp với chiếc
          'Tế bào cơ thể có bộ 2n, giao tử có bộ n. Thụ tinh gộp n với n nên hợp tử trở lại 2n.', 'Body cells have 2n and gametes have n. Fertilization adds n and n, so the zygote is 2n again.', FIG.counts),
        q('b9-cd-division-de1', 'real-world', 'b9-chromosomes-division', 0,
          'Thằn lằn đứt đuôi rồi mọc lại đuôi mới nhờ tế bào cơ thể phân chia. Bảng so hai cách phân bào. Đuôi mới mọc nhờ cách nào?', 'A lizard that loses its tail grows a new one as its body cells divide. The table compares two kinds of cell division. Which one grows the new tail?',
          [
            o('Cách X, vì tế bào con vẫn có bộ 2n', 'Way X, because the new cells still have 2n', 'Đuôi làm từ tế bào cơ thể nên tế bào mới phải đủ các cặp nhiễm sắc thể.', 'The tail is made of body cells, so new cells need every chromosome pair.'),
            o('Cách Y, vì một lần cho nhiều tế bào hơn', 'Way Y, because it gives more cells at a time', 'Con xem dòng cuối của bảng: tế bào con của cách này có đủ các cặp không?', 'Look at the last row. Do the new cells made this way have every pair?'), // lỗi: chỉ nhìn số lượng tế bào
            o('Cách Y, vì đuôi mới phải khác đuôi cũ', 'Way Y, because the new tail must be different', 'Đuôi mới vẫn là của con thằn lằn ấy. Con xem tế bào mới cần bộ gene thế nào.', 'The new tail still belongs to the same lizard. What set of genes do its cells need?'), // lỗi: mô mới cần tổ hợp gene mới
            o('Cả hai cách, mỗi cách tạo nửa số tế bào', 'Both ways, each making half of the cells', 'Có một cách chỉ dùng để tạo giao tử. Con tìm cách ấy qua bộ nhiễm sắc thể.', 'One of them is only for making gametes. Find it from the chromosome set.')], // lỗi: giảm phân xảy ra ở mọi mô
          'Cách X là nguyên phân, giúp cơ thể lớn lên và thay tế bào hỏng. Cách Y là giảm phân, chỉ có ở tế bào sinh dục chín.', 'Way X is mitosis, used for growth and for replacing damaged cells. Way Y is meiosis, found only in maturing sex cells.', FIG.divide),
        q('b9-cd-division-de2', 'compute', 'b9-chromosomes-division', 3,
          'Bắp cải có 2n = 18. Một tế bào ở ngọn cây nguyên phân 3 lần liên tiếp, mọi tế bào con đều chia. Sau lần chia cuối, tất cả các tế bào con có tổng cộng bao nhiêu nhiễm sắc thể?', 'Cabbage has 2n = 18. A cell at the tip of the plant goes through mitosis 3 times in a row, with every new cell dividing. After the last division, how many chromosomes do all the new cells have in total?',
          [
            o('144', '144', 'Có 2 · 2 · 2 = 8 tế bào, mỗi tế bào 18 nhiễm sắc thể: 8 · 18 = 144.', 'There are 2 · 2 · 2 = 8 cells with 18 chromosomes each: 8 · 18 = 144.'),
            o('54', '54', 'Cách này nhân 18 với số lần chia. Con vẽ thử xem qua mỗi lần chia có mấy tế bào.', 'This multiplies 18 by the number of divisions. Draw how many cells there are after each one.'), // lỗi: số tế bào = số lần chia
            o('72', '72', 'Số tế bào thì hợp lí. Con xem lại sau nguyên phân, mỗi tế bào mang bộ 2n hay bộ n.', 'The number of cells makes sense. After mitosis, does each cell have 2n or n?'), // lỗi: nguyên phân làm giảm một nửa NST
            o('108', '108', 'Cách này coi 3 lần chia cho 6 tế bào. Ở lần sau, mọi tế bào đều chia đôi.', 'This takes 3 divisions to give 6 cells. Each time, every cell splits in two.')], // lỗi: 3 · 2 thay vì 2 · 2 · 2
          'Mỗi lần nguyên phân, số tế bào gấp đôi, còn số nhiễm sắc thể trong từng tế bào giữ nguyên.', 'Each mitosis doubles the number of cells, while the number of chromosomes in each cell stays the same.'),
        q('b9-sl-sex-de1', 'explain', 'b9-sex-linkage', 1,
          'Bảng ghi nhiễm sắc thể giới tính của ba loài, XO nghĩa là chỉ có một X. Ở loài nào, trứng của con cái có hai loại nên trứng quyết định con non là đực hay cái?', 'The table shows the sex chromosomes of three species; XO means a single X. In which one does the female make two kinds of egg, so that the egg decides whether the young is male or female?',
          [
            o('Gà', 'Chicken', 'Gà mái ZW cho trứng mang Z và trứng mang W, còn gà trống chỉ cho Z.', 'A ZW hen gives eggs with Z and eggs with W, while the rooster gives only Z.'),
            o('Người', 'Human', 'Con xem cặp của nữ: hai chiếc giống nhau thì trứng có mấy loại?', 'Look at the female pair. If both are the same, how many kinds of egg are there?'), // lỗi: suy từ mẹ mang thai
            o('Châu chấu', 'Grasshopper', 'Con đực chỉ có một X nên tinh trùng mới có hai loại. Đề hỏi về trứng.', 'The male has a single X, so it is the sperm that come in two kinds. The question is about eggs.'), // lỗi: lẫn giao tử đực với giao tử cái
            o('Cả ba loài', 'All three species', 'Con tìm loài mà con cái có hai chiếc khác nhau, rồi đếm lại.', 'Find where the female has two different ones, then count again.')], // lỗi: loài nào cũng như nhau
          'Bên nào có hai nhiễm sắc thể giới tính khác nhau thì bên ấy tạo hai loại giao tử. Bên ấy là đực hay cái thì tuỳ loài.', 'Whichever sex has two different sex chromosomes makes two kinds of gamete. Which sex that is depends on the species.', FIG.sexes),
        q('b9-sl-sex-de2', 'compute', 'b9-sex-linkage', 2,
          'Đồ thị cho biết phần con cái nở ra ở một đàn rùa biển theo nhiệt độ ấp (giả sử). Một bãi cát giữ ổ trứng ở 30 °C, có 200 con non nở ra. Dự kiến có khoảng bao nhiêu con đực?', 'The graph shows the share of females hatching in one group of sea turtles against nest temperature (made-up data). A beach keeps its nests at 30 °C and 200 young hatch. About how many males do you expect?',
          [
            o('40 con', '40 males', 'Ở 30 °C có 80% con cái, nên 20% là con đực: 200 · 20% = 40.', 'At 30 °C, 80% are female, so 20% are male: 200 · 20% = 40.'),
            o('160 con', '160 males', 'Đây là số con cái. Con đọc lại tên trục đứng của đồ thị.', 'This is the number of females. Read the name of the vertical axis again.'), // lỗi: đọc nhầm đại lượng
            o('20 con', '20 males', 'Số này đúng khi có 100 con non. Con xem lại số con non nở ra trong đề.', 'This would be right for 100 young. Check how many hatched.'), // lỗi: lấy số phần trăm làm số con
            o('100 con', '100 males', 'Nửa đực nửa cái là ở khoảng 29 °C. Con dóng từ 30 °C lên đường đồ thị.', 'Half and half happens at about 29 °C. Go up from 30 °C to the line.')], // lỗi: luôn là 1 : 1
          'Ở rùa biển, nhiệt độ ấp quyết định giới tính. Ổ nóng nở nhiều con cái, nên cát nóng lên có thể làm đàn rùa thiếu con đực.', 'In sea turtles the nest temperature decides the sex. Hot nests give more females, so warmer sand can leave a group short of males.', FIG.turtles),
        q('b9-sl-linkage-de1', 'explain', 'b9-sex-linkage', 0,
          'Người có khoảng 20 000 gene mã hoá protein nhưng mỗi tế bào cơ thể chỉ có 23 cặp nhiễm sắc thể (NST). Từ hai số này, con suy ra được gì?', 'Humans have about 20 000 protein-coding genes, but each body cell has only 23 pairs of chromosomes. What can you work out from these two numbers?',
          [
            o('Nhiều gene phải nằm chung một NST', 'Many genes must share one chromosome', 'Số gene nhiều hơn số cặp NST rất nhiều nên gene phải xếp nối nhau trên NST.', 'There are far more genes than chromosome pairs, so genes must sit in a row along them.'),
            o('Hai gene bất kì đều phân li độc lập', 'Any two genes assort independently', 'Muốn vậy thì mỗi gene phải ở một cặp NST riêng. Con xem có đủ cặp không.', 'For that, each gene needs its own chromosome pair. Are there enough pairs?'), // lỗi: phân li độc lập đúng cho mọi gene
            o('Phần lớn gene không nằm trên NST', 'Most genes are not on chromosomes', 'Gene là một đoạn DNA. Con nhớ lại NST làm từ những gì.', 'A gene is a piece of DNA. What is a chromosome made of?'), // lỗi: tưởng gene ở ngoài NST
            o('Mỗi gene trải dài trên nhiều NST', 'Each gene stretches over many chromosomes', 'Con so độ dài của một gene với cả phân tử DNA trong một NST.', 'Compare the length of one gene with the whole DNA in a chromosome.')], // lỗi: đảo quan hệ gene với NST
          'Các gene trên cùng một NST có xu hướng di truyền cùng nhau. Đó là di truyền liên kết.', 'Genes on the same chromosome tend to be inherited together. That is genetic linkage.'),
        q('b9-sl-linkage-de2', 'explain', 'b9-sex-linkage', 3,
          'Giả sử ở ruồi giấm, M: mắt đỏ, m: mắt nâu; N: cánh thẳng, n: cánh cong; trội hoàn toàn. Ruồi đực dị hợp cả hai cặp gene lai với ruồi cái mắt nâu, cánh cong được đời con như bảng. Ở ruồi đực, các allele nằm thế nào?', 'Suppose that in fruit flies M: red eyes, m: brown eyes; N: straight wings, n: curled wings; dominance is complete. A male heterozygous for both gene pairs is crossed with a brown-eyed, curled-winged female, giving the offspring in the table. How are the alleles arranged in the male?',
          [
            o('M cùng chiếc với n, m cùng chiếc với N', 'M is with n on one chromosome, m with N', 'Con non mắt đỏ, cánh cong nhận M và n. Con non mắt nâu, cánh thẳng nhận m và N.', 'Red, curled young got M and n. Brown, straight young got m and N.'),
            o('M cùng chiếc với N, m cùng chiếc với n', 'M is with N on one chromosome, m with n', 'Nếu vậy thì phải có con mắt đỏ, cánh thẳng. Con xem lại dòng ấy trong bảng.', 'Then there would be red, straight young. Look at that row of the table.'), // lỗi: allele trội luôn đi cùng nhau
            o('M cùng chiếc với m, N cùng chiếc với n', 'M is with m on one chromosome, N with n', 'Hai allele của một gene nằm ở hai chiếc tương đồng. Con suy từ những gì mỗi con non nhận.', 'Two alleles of a gene sit on two matching chromosomes. Work from what each young fly received.'), // lỗi: hai allele của một gene ở chung một chiếc
            o('Hai cặp gene ở hai cặp nhiễm sắc thể riêng', 'The gene pairs are on two chromosome pairs', 'Phân li độc lập thì phải có bốn kiểu con nhiều ngang nhau. Bảng này có mấy kiểu?', 'With independent assortment there would be four equal kinds of young. How many kinds are here?')], // lỗi: không nhận ra liên kết
          'Ruồi cái chỉ góp m và n nên nhìn con non là biết ruồi đực góp gì. Chỉ có hai kiểu con, vì hai gene cùng nằm trên một nhiễm sắc thể.', 'The female gives only m and n, so the young show what the male gave. There are only two kinds because both genes lie on one chromosome.', FIG.flies),
        q('b9-cm-types-de1', 'explain', 'b9-chromosome-mutation', 3,
          'Hình vẽ các đoạn trên hai nhiễm sắc thể khác cặp, trước và sau đột biến. Đây là dạng đột biến nào?', 'The picture shows the segments of two chromosomes from different pairs, before and after a mutation. What type of mutation is it?',
          [
            o('Chuyển đoạn', 'Translocation', 'Khúc G–H rời chiếc này sang gắn vào chiếc kia.', 'Piece G–H left one chromosome and joined the other.'),
            o('Mất đoạn', 'Deletion', 'Đúng là chiếc trên ngắn đi. Con tìm tiếp xem khúc ấy có còn ở đâu không.', 'The upper one did get shorter. Now see whether that piece is still somewhere.'), // lỗi: chỉ xét một NST
            o('Lặp đoạn', 'Duplication', 'Đúng là chiếc dưới dài ra. Con đếm xem có chữ nào xuất hiện hai lần không.', 'The lower one did get longer. Does any letter appear twice?'), // lỗi: dài ra là lặp đoạn
            o('Đảo đoạn', 'Inversion', 'Đảo đoạn thì một khúc quay ngược thứ tự tại chỗ. Con đọc lại thứ tự G–H.', 'In an inversion a piece turns around in place. Read the order of G–H again.')], // lỗi: đổi chỗ là đảo
          'Muốn gọi đúng tên, con xét cả hai nhiễm sắc thể. Ở đây tổng số đoạn không đổi, chỉ có một khúc đổi chỗ sang nhiễm sắc thể khác.', 'To name it correctly, look at both chromosomes. Here the total number of segments is the same; one piece has just moved to another chromosome.', FIG.swap),
        q('b9-cm-types-de2', 'explain', 'b9-chromosome-mutation', 1,
          'Giả sử một loài cây thường có 24 nhiễm sắc thể (NST) trong mỗi tế bào lá. Người ta gặp một cây có 36 NST và muốn biết chắc đó là cây tam bội. Cần biết thêm điều gì?', 'Suppose a plant normally has 24 chromosomes in each leaf cell. Someone finds a plant with 36 and wants to be sure it is a triploid. What else do they need to know?',
          [
            o('Mỗi loại NST trong tế bào có mấy chiếc', 'How many there are of each chromosome', 'Tam bội là loại NST nào cũng có đúng ba chiếc, không chỉ là tổng số gấp rưỡi.', 'A triploid has exactly three of every chromosome, not just a total one and a half times as big.'),
            o('Lá và quả của cây to hơn bao nhiêu', 'How much bigger its leaves and fruit are', 'Cây to còn có thể do được chăm tốt. Con cần thứ gắn thẳng với số bộ NST.', 'Good care can also make a plant big. You need something tied directly to its chromosome sets.'), // lỗi: nhìn vẻ ngoài để kết luận
            o('Một gene của cây có nucleotide nào đổi', 'Which nucleotide has changed in one gene', 'Đó là đột biến gene. Con nghĩ xem cây tam bội khác cây thường ở chỗ nào.', 'That would be a gene mutation. How does a triploid differ from a normal plant?'), // lỗi: lẫn đột biến gene với đột biến NST
            o('Cây có từng gặp phóng xạ hay không', 'Whether the plant ever met radiation', 'Biết nguyên nhân chưa cho biết dạng đột biến. Con cần xem ngay trong tế bào.', 'Knowing the cause does not tell you the type. You need to look inside the cell.')], // lỗi: nguyên nhân thay cho bằng chứng
          'Đa bội là mọi cặp cùng tăng, lệch bội là chỉ vài cặp đổi. Tổng số 36 là một gợi ý, đếm từng loại mới chắc.', 'In polyploidy every pair grows; in aneuploidy only a few pairs change. A total of 36 is a hint, but counting each kind makes it certain.'),
        q('b9-cm-roles-de1', 'explain', 'b9-chromosome-mutation', 2,
          'Một trại rau có hai giống cải cùng loài, một giống 2n và một giống 4n. Lá của giống 4n thường to hơn. Vì sao?', 'A vegetable farm has two types of the same leafy green, one 2n and one 4n. The leaves of the 4n type are usually bigger. Why?',
          [
            o('Tế bào của nó nhiều DNA hơn và thường to hơn', 'Its cells have more DNA and are usually bigger', 'Từng tế bào to hơn thì chiếc lá cũng thường to hơn.', 'When each cell is bigger, the leaf is usually bigger too.'),
            o('Nó có các gene mới mà giống 2n không có', 'It has new genes that the 2n type does not have', 'Đa bội là thêm nguyên cả bộ đã có. Con xem như vậy có sinh ra gene lạ không.', 'Polyploidy adds whole sets it already had. Does that create any strange new gene?'), // lỗi: đa bội tạo gene mới
            o('Nhiễm sắc thể của nó dài gấp đôi của giống 2n', 'Its chromosomes are twice as long as in the 2n type', 'Con phân biệt số chiếc với độ dài từng chiếc. Đa bội làm thay đổi điều nào?', 'Tell the number of chromosomes from the length of each. Which one does polyploidy change?'), // lỗi: lẫn số lượng với cấu trúc
            o('Nó không ra hoa nên dồn hết chất nuôi cho lá', 'It never flowers, so all its food goes to the leaves', 'Cây 4n vẫn ra hoa được, có loài còn cho nhiều hạt. Con nghĩ tới từng tế bào lá.', 'A 4n plant can still flower, and some give plenty of seeds. Think about each leaf cell.')], // lỗi: cây đa bội nào cũng bất thụ
          'Vì lá, thân, củ thường to hơn, giống đa bội có ích cho người trồng rau, trồng củ.', 'Because leaves, stems and roots are usually bigger, polyploid types are useful for growers of vegetables and root crops.'),
        q('b9-cm-roles-de2', 'real-world', 'b9-chromosome-mutation', 0,
          'Bảng ghi sản lượng củ và hạt trên mỗi hecta của ba giống củ cải đường (giả sử). Bác Hai trồng để bán củ. Trại giống trồng để lấy hạt. Mỗi bên nên chọn giống nào để thu được nhiều nhất?', 'The table shows the yield of roots and seeds per hectare for three types of sugar beet (made-up data). Uncle Hai grows beet to sell the roots. A seed farm grows it for seeds. Which type should each choose to harvest the most?',
          [
            o('Bác Hai chọn 3n, trại giống chọn 2n', 'Uncle Hai 3n, the seed farm 2n', 'Giống 3n nhiều củ nhất, còn giống 2n nhiều hạt nhất.', 'The 3n type gives the most roots, and the 2n type the most seeds.'),
            o('Bác Hai chọn 2n, trại giống chọn 3n', 'Uncle Hai 2n, the seed farm 3n', 'Con xem cột hạt của giống 3n. Ba chiếc cùng loại có chia đều cho giao tử được không?', 'Look at the seeds of the 3n type. Can three of a kind be shared equally between gametes?'), // lỗi: nhầm hai cột
            o('Cả hai bên đều nên chọn 3n', 'Both should choose 3n', 'Giống này nhiều củ, nhưng con dò sang cột hạt cho trại giống.', 'It gives plenty of roots, but look across at the seeds for the seed farm.'), // lỗi: giống tốt việc này thì tốt mọi việc
            o('Cả hai bên đều nên chọn 4n', 'Both should choose 4n', 'Nhiều bộ nhiễm sắc thể hơn chưa chắc thu nhiều hơn. Con tìm số lớn nhất ở từng cột.', 'More chromosome sets do not always mean a bigger harvest. Find the largest number in each column.')], // lỗi: càng nhiều bộ NST càng tốt
          'Cây tam bội khó tạo giao tử tốt nên rất ít hạt, còn củ thì vẫn lớn. Có ích hay không là tuỳ con thu hoạch phần nào.', 'Triploids hardly make good gametes, so they have very few seeds, but their roots still grow big. Whether that helps depends on the part you harvest.', FIG.beets)
      ]
    },
    {
      id: 'sinh9-ot-con-nguoi-tien-hoa', title: { vi: 'Sinh học 9 · Di truyền người và tiến hoá', en: 'Biology 9 · Human genetics and evolution' }, goal: GOAL,
      levels: [
        lv('b9-hg-human', 'Bệnh và tật di truyền ở người', 'Inherited diseases and defects'),
        lv('b9-hg-tech', 'Công nghệ di truyền', 'Genetic technology'),
        lv('b9-ev-selection', 'Chọn lọc và tiến hoá', 'Selection and evolution'),
        lv('b9-ev-history', 'Sự sống và loài người', 'Life and humans')
      ],
      questions: [
        q('b9-hg-human-de1', 'find-error', 'b9-human-genetics', 3,
          'Lan xếp bốn trường hợp vào hai nhóm: bệnh di truyền và tật di truyền. Dòng nào trong bảng xếp chưa đúng?', 'Lan sorts four cases into two groups: genetic diseases and genetic defects. Which row of the table is in the wrong group?',
          [
            o('Dòng 4', 'Row 4', 'Điếc là cơ quan nghe hoạt động khác đi nên thuộc nhóm bệnh.', 'Deafness means the hearing organ works differently, so it belongs with diseases.'),
            o('Dòng 1', 'Row 1', 'Người bạch tạng tạo rất ít melanin. Đó là đổi hình dạng hay đổi hoạt động của cơ thể?', 'People with albinism make very little melanin. Is that a change of shape or of how the body works?'), // lỗi: nhìn thấy bên ngoài là tật
            o('Dòng 2', 'Row 2', 'Hai ngón tay dính nhau là hình dạng bàn tay khác đi. Con xem nhóm nào nói về hình dạng.', 'Joined fingers change the shape of the hand. Which group is about shape?'), // lỗi: lẫn tật với bệnh
            o('Dòng 3', 'Row 3', 'Có thêm một ngón là hình dạng bàn tay khác đi. Con xem nhóm nào nói về hình dạng.', 'An extra finger changes the shape of the hand. Which group is about shape?')], // lỗi: lẫn tật với bệnh
          'Bệnh di truyền làm rối loạn hoạt động của cơ quan, tật di truyền làm hình dạng cơ thể khác đi. Cả hai đều không lây và không phải lỗi của ai.', 'A genetic disease disturbs how an organ works; a genetic defect changes the shape of the body. Neither is catching, and neither is anyone’s fault.', FIG.sorting),
        q('b9-hg-human-de2', 'what-if', 'b9-human-genetics', 1,
          'Một bệnh do allele lặn a trên nhiễm sắc thể thường. Trong cây gia đình ở hình, bố mẹ không mắc bệnh, bé đầu mắc bệnh. Nếu bố mẹ sinh thêm một bé nữa thì khả năng bé sau mắc bệnh là bao nhiêu?', 'A disease is caused by a recessive allele a on a non-sex chromosome. In the family tree shown, the parents do not have the disease but their first child does. If they have another child, what is the chance that this child has the disease?',
          [
            o('1/4, vì bố và mẹ đều mang Aa', '1/4, because both parents are Aa', 'Bé phải nhận a từ cả hai bên: 1/2 · 1/2 = 1/4.', 'The child must get a from both sides: 1/2 · 1/2 = 1/4.'),
            o('0, vì bé đầu đã nhận hết allele a', '0, because the first child took the a alleles', 'Bố mẹ vẫn giữ nguyên kiểu gene sau mỗi lần sinh. Mỗi lần thụ tinh là một lần ngẫu nhiên mới.', 'The parents keep the same genotype after each birth. Every fertilization is a new random event.'), // lỗi: lần trước bù cho lần sau
            o('1/2, vì mỗi giao tử có thể mang a', '1/2, because each gamete may carry a', 'Đây mới là khả năng của một bên góp a. Con ghép thêm bên còn lại.', 'This is the chance for one side only. Now bring in the other side.'), // lỗi: chỉ tính một bên
            o('1, vì bố mẹ đều mang allele gây bệnh', '1, because both parents carry the allele', 'Bố mẹ còn có allele A nữa. Bé nhận một A thì có mắc bệnh không?', 'The parents also have A. Would a child who gets one A have the disease?')], // lỗi: mang allele là chắc chắn truyền
          'Bé đầu là aa nên bố và mẹ mỗi người góp một a, mà cả hai không mắc bệnh nên đều là Aa. Gia đình thật thì nên hỏi bác sĩ hoặc phòng tư vấn di truyền.', 'The first child is aa, so each parent gave an a; neither has the disease, so both are Aa. A real family should ask a doctor or a genetic counsellor.', FIG.family),
        q('b9-hg-tech-de1', 'real-world', 'b9-human-genetics', 2,
          'Bốn người làm vườn kể về cách mình có giống cây tốt. Việc nào là ứng dụng công nghệ di truyền?', 'Four growers tell how they got their good plants. Which one uses genetic technology?',
          [
            o('Đưa gene kháng virus vào tế bào cây đu đủ', 'Putting a virus-resistance gene into papaya cells', 'Người ta chuyển hẳn một gene đã chọn vào hệ gene của cây.', 'A chosen gene is moved right into the plant’s own genes.'),
            o('Giâm cành từ cây sắn cho nhiều củ nhất vườn', 'Planting cuttings of the best cassava in the garden', 'Cây con chỉ giữ nguyên bộ gene cũ. Con tìm việc làm thay đổi gene của cây.', 'The new plants just keep the old genes. Look for the job that changes a plant’s genes.'), // lỗi: nhân giống vô tính là công nghệ gene
            o('Ghép cành bưởi ngọt lên gốc cây bưởi chua', 'Grafting a sweet pomelo branch onto a sour one', 'Ghép cành là nối hai phần cây, gene của mỗi phần vẫn như cũ. Con tìm việc chuyển gene.', 'Grafting joins two plant parts, and each keeps its own genes. Look for the job that moves a gene.'), // lỗi: ghép cây là ghép gene
            o('Chọn hạt của những bông lúa to nhất để gieo', 'Sowing grain from the biggest heads of rice', 'Đây là chọn lọc nhân tạo, dùng gene có sẵn trong ruộng. Con tìm việc chuyển gene.', 'This is artificial selection, using genes already in the field. Look for the job that moves a gene.')], // lỗi: lẫn chọn lọc nhân tạo với chuyển gene
          'Công nghệ di truyền làm việc thẳng với gene, ví dụ chuyển gene bằng plasmid hoặc virus. Dùng nó thì phải xét cả ích lợi lẫn rủi ro.', 'Genetic technology works directly with genes, for example moving them with plasmids or viruses. Using it means weighing both benefits and risks.'),
        q('b9-hg-tech-de2', 'real-world', 'b9-human-genetics', 0,
          'Hai cặp bố mẹ cùng tìm một em bé đi lạc. Hình là vạch DNA vẽ đơn giản của bé và của hai cặp. Cặp nào có thể là bố mẹ của bé?', 'Two couples are both looking for a lost baby. The picture shows simplified DNA bands of the baby and the two couples. Which couple could be the baby’s parents?',
          [
            o('Cặp 1, vì vạch nào của bé cũng có ở mẹ hoặc bố', 'Couple 1: each of the baby’s bands is in mum or dad', 'Hai vạch của bé khớp với mẹ 1, hai vạch còn lại khớp với bố 1.', 'Two of the baby’s bands match mum 1, and the other two match dad 1.'),
            o('Cặp 2, vì mẹ 2 cũng có hai vạch giống bé', 'Couple 2: mum 2 shares two bands with the baby', 'Con dò tiếp vạch thấp nhất của bé. Mẹ 2 hoặc bố 2 có vạch ấy không?', 'Now follow the baby’s lowest band. Does mum 2 or dad 2 have it?'), // lỗi: chỉ cần vài vạch giống
            o('Cả hai cặp, vì cặp nào cũng có vạch giống bé', 'Both couples: each one shares bands with the baby', 'Có vạch giống thì chưa đủ. Mọi vạch của bé đều phải tìm được nguồn.', 'Sharing some bands is not enough. Every band of the baby must have a source.'), // lỗi: giống một phần là đủ
            o('Không cặp nào, vì không ai có đủ các vạch của bé', 'Neither: nobody has all of the baby’s bands', 'Bé nhận DNA từ hai người nên không cần một người có đủ. Con dò từng vạch theo cả cặp.', 'A baby gets DNA from two people, so no one person needs them all. Check each band against the couple.')], // lỗi: con giống hệt một người
          'Mỗi vạch của con đến từ mẹ hoặc từ bố. Xét nghiệm thật so nhiều vị trí DNA hơn rồi mới kết luận.', 'Every band of a child comes from its mother or its father. Real tests compare many more places in the DNA before deciding.', FIG.bands),
        q('b9-ev-selection-de1', 'explain', 'b9-evolution', 3,
          'Trong bốn trường hợp giả sử dưới đây, trường hợp nào là chọn lọc tự nhiên?', 'Of the four made-up cases below, which one is natural selection?',
          [
            o('Trên cát sáng, chim bắt nhiều cua sẫm nên cua sáng đông dần', 'On pale sand birds catch more dark crabs, so pale ones increase', 'Màu cua khác nhau do gene, và nơi sống giữ lại dạng khó bị thấy.', 'The crabs differ in colour because of genes, and the place favours the form that is hard to see.'),
            o('Người nuôi chỉ giữ bồ câu đuôi xoè để nhân giống qua nhiều đời', 'A breeder keeps only fan-tailed pigeons for many generations', 'Ở đây ai chọn con được sinh sản? Con tìm trường hợp do môi trường chọn.', 'Who chooses which birds breed here? Look for a case where the surroundings choose.'), // lỗi: lẫn chọn lọc nhân tạo với tự nhiên
            o('Một con tắc kè hoa đổi màu da khi bò từ cành cây sang lá', 'A chameleon changes colour as it moves from a branch to leaves', 'Một con vật đổi màu trong chốc lát thì gene của đàn có đổi không?', 'When one animal changes colour for a moment, do the genes of the group change?'), // lỗi: biến đổi của một cá thể là tiến hoá
            o('Lũ cuốn trôi nửa đàn ốc, trúng con nào mất con ấy', 'A flood sweeps away half the snails, whichever ones it hits', 'Ở đây dạng nào cũng dễ mất như nhau. Con xem có dạng nào được lợi không.', 'Here every form is equally likely to be lost. Does any form have an advantage?')], // lỗi: lẫn yếu tố ngẫu nhiên với chọn lọc
          'Chọn lọc tự nhiên cần biến dị di truyền có sẵn, và dạng hợp với nơi sống để lại nhiều con hơn.', 'Natural selection needs inherited differences that already exist, and forms that suit the place leave more young.'),
        q('b9-ev-selection-de2', 'explain', 'b9-evolution', 1,
          'Một ruộng rau có sẵn cả rệp thường lẫn rệp mang allele kháng thuốc. Đồ thị cho biết phần rệp kháng thuốc qua các lứa (giả sử). Cách giải thích nào hợp với đồ thị?', 'A vegetable field already has both ordinary aphids and aphids with an allele for resistance to a spray. The graph shows the share of resistant aphids over the generations (made-up data). Which explanation fits the graph?',
          [
            o('Con kháng thuốc đẻ được nhiều hơn khi có phun, ít hơn khi ngừng phun', 'Resistant ones leave more young with spraying, fewer without it', 'Đường đồ thị đi lên lúc còn phun và đi xuống sau khi ngừng.', 'The line rises during spraying and falls after it stops.'),
            o('Từng con rệp quen dần với thuốc, khi ngừng phun thì lại quên', 'Each aphid gets used to the spray, then forgets when it stops', 'Kháng thuốc là do allele có sẵn. Một con rệp có tự đổi allele của mình được không?', 'Resistance comes from an allele that was already there. Can one aphid change its own alleles?'), // lỗi: cá thể tự thích nghi (Lamarck)
            o('Thuốc tạo ra allele kháng thuốc, ngừng phun thì allele ấy biến mất', 'The spray makes the resistance allele, which vanishes when it stops', 'Con xem lứa 0, lúc mới bắt đầu, đã có rệp kháng thuốc chưa.', 'Look at generation 0, at the very start. Were there any resistant aphids?'), // lỗi: môi trường tạo ra đột biến cần thiết
            o('Quần thể rệp tiến hoá khi còn phun và ngừng tiến hoá từ lứa 4', 'The aphids evolve during spraying and stop evolving at generation 4', 'Sau lứa 4, tỉ lệ các dạng vẫn thay đổi. Con nhớ lại tiến hoá là gì.', 'After generation 4 the shares still change. What does evolution mean?')], // lỗi: giảm đi thì không phải tiến hoá
          'Một dạng có lợi hay không là tuỳ môi trường lúc đó. Vì vậy người trồng nên chỉ phun khi cần và đổi loại thuốc có cách tác dụng khác.', 'Whether a form has an advantage depends on the surroundings at the time. So growers should spray only when needed and switch to sprays that work in a different way.', FIG.aphids),
        q('b9-ev-history-de1', 'explain', 'b9-evolution', 2,
          'Hình là ba giai đoạn phát sinh và phát triển sự sống, giai đoạn giữa để dấu hỏi. Việc nào xảy ra ở giai đoạn giữa ấy?', 'The picture shows three stages in the origin and development of life, with the middle one unknown. What happened in that middle stage?',
          [
            o('Màng bọc các phân tử lại thành tế bào sơ khai', 'Membranes enclosed molecules, forming protocells', 'Đây là tiến hoá tiền sinh học, bước nối từ chất hữu cơ tới tế bào.', 'This is prebiotic evolution, the step from organic substances to cells.'),
            o('Chất vô cơ phản ứng tạo thành các amino acid', 'Inorganic substances reacted to form amino acids', 'Phải có chất hữu cơ rồi mới có thứ để bọc lại. Con xếp việc này vào ô đầu hay ô giữa?', 'Organic substances must exist before anything can be enclosed. Does this go in the first box or the middle one?'), // lỗi: lẫn với tiến hoá hoá học
            o('Vi khuẩn sống trong một tế bào trở thành ti thể', 'Bacteria living inside a cell became mitochondria', 'Lúc này đã có vi khuẩn, tức là đã có tế bào hoàn chỉnh. Con lùi lại sớm hơn.', 'Bacteria existed by then, so full cells existed too. Go back earlier.'), // lỗi: lẫn với tiến hoá sinh học
            o('Các tế bào dính nhau tạo nên cơ thể đa bào', 'Cells stuck together and formed many-celled bodies', 'Muốn dính nhau thì phải có tế bào trước. Con lùi lại lúc tế bào đầu tiên hình thành.', 'Cells have to exist before they can stick together. Go back to when the first cells formed.')], // lỗi: lẫn với tiến hoá sinh học
          'Ba giai đoạn nối nhau: chất vô cơ thành chất hữu cơ, chất hữu cơ thành tế bào sơ khai, rồi tế bào sơ khai tới muôn loài.', 'The three stages follow on: inorganic to organic substances, organic substances to protocells, then protocells to all living things.', FIG.stages),
        q('b9-ev-history-de2', 'explain', 'b9-evolution', 0,
          'Giả sử người ta tìm thấy một hoá thạch thuộc nhánh người, tuổi khoảng 1,7 triệu năm. Theo các mốc trong hình, nó có thể thuộc loài nào?', 'Suppose a fossil from the human branch is found and is about 1.7 million years old. Going by the times in the picture, which species could it belong to?',
          [
            o('Homo habilis hoặc Homo erectus', 'Homo habilis or Homo erectus', 'Mốc 1,7 cắt qua cả hai thanh này, nên phải xem thêm hình dạng xương.', 'The 1.7 mark crosses both of these bars, so the shape of the bones must be studied too.'),
            o('Người vượn phương nam hoặc Homo habilis', 'Australopithecus or Homo habilis', 'Con dóng từ 1,7 lên. Thanh của người vượn phương nam có kéo tới đó không?', 'Go up from 1.7. Does the Australopithecus bar reach that far?'), // lỗi: đọc trục thời gian ngược chiều
            o('Homo erectus hoặc Homo sapiens', 'Homo erectus or Homo sapiens', 'Con xem thanh của Homo sapiens bắt đầu từ lúc nào rồi so với 1,7.', 'See when the Homo sapiens bar starts and compare it with 1.7.'), // lỗi: tưởng loài ta có từ rất sớm
            o('Chỉ Homo erectus', 'Only Homo erectus', 'Các loài không nối đuôi nhau từng loài một. Con dóng từ 1,7 lên rồi xem hết mọi thanh.', 'The species did not follow one after another in a line. Go up from 1.7 and check every bar.')], // lỗi: mỗi lúc chỉ có một loài người
          'Nhánh người giống một cái cây nhiều cành. Có lúc vài loài cùng sống, nên chỉ biết tuổi hoá thạch thì chưa đủ để gọi tên loài.', 'The human branch is like a tree with many twigs. At times several species lived together, so the age of a fossil alone is not enough to name it.', FIG.people)
      ]
    },
    {
      id: 'sinh9-ot-cong-nghe-lich-su', title: { vi: 'Sinh học 9 · Chuyển gene và lịch sử sự sống', en: 'Biology 9 · Moving genes and the history of life' }, goal: GOAL,
      levels: [
        lv('b9-gt-how', 'Các bước chuyển gene', 'Steps for moving a gene'),
        lv('b9-gt-judge', 'Cân nhắc lợi ích và rủi ro', 'Weighing benefits and risks'),
        lv('b9-lh-order', 'Các mốc lớn của sự sống', 'Big events in the history of life'),
        lv('b9-lh-evidence', 'Đọc bằng chứng trong đá', 'Reading evidence in rocks')
      ],
      questions: [
        q('b9-gt-how-de1', 'explain', 'b9-gene-tech', 1,
          'Hình là hai mảnh DNA do hai enzyme khác nhau cắt ra. Trộn chúng với enzyme nối thì đầu lẻ của gene có gắn được vào đầu lẻ của plasmid không?', 'The picture shows two DNA pieces cut by two different enzymes. If they are mixed with the joining enzyme, can the sticky end of the gene join the sticky end of the plasmid?',
          [
            o('Không, vì các chữ ở hai đầu lẻ không bắt cặp với nhau', 'No: the letters on the two sticky ends do not pair', 'T cần gặp A, C cần gặp G. Ở đây không cặp nào khớp.', 'T must meet A and C must meet G. Here no pair matches.'),
            o('Không, vì DNA của hai loài khác nhau không gắn được với nhau', 'No: DNA from two different species can never be joined', 'DNA loài nào cũng viết bằng bốn chữ A, T, G, C. Con dò từng chữ ở hai đầu xem.', 'DNA of every species uses the letters A, T, G, C. Check the letters at the two ends one by one.'), // lỗi: khác loài thì không nối được
            o('Có, vì hai đầu lẻ đều thò ra bốn chữ', 'Yes: both sticky ends have four letters', 'Dài bằng nhau thì chưa đủ. Con thử ghép từng chữ ở trên với chữ ở dưới.', 'Equal length is not enough. Try matching each upper letter with the lower one.'), // lỗi: chỉ xét độ dài
            o('Có, vì enzyme nối gắn được mọi đầu lẻ', 'Yes: the joining enzyme can join any sticky ends', 'Enzyme nối chỉ gắn liền mạch sau khi hai đầu lẻ đã khớp. Con xem các chữ có khớp không.', 'The joining enzyme only seals ends that already fit. Check whether the letters fit.')], // lỗi: enzyme nối làm được mọi việc
          'Vì vậy người ta thường cắt plasmid và gene bằng cùng một enzyme, để đầu lẻ của chúng khớp nhau.', 'That is why the plasmid and the gene are usually cut with the same enzyme, so that their sticky ends fit.', FIG.ends),
        q('b9-gt-how-de2', 'find-error', 'b9-gene-tech', 3,
          'Plasmid trong thí nghiệm mang gene kháng kháng sinh. Bảng ghi kết quả khi trải hai ống vi khuẩn lên đĩa có kháng sinh (giả sử). Nhận xét nào hợp lí nhất?', 'The plasmid in this experiment carries an antibiotic resistance gene. The table shows what grew when two tubes of bacteria were spread on plates with the antibiotic (made-up data). Which comment makes the most sense?',
          [
            o('Kháng sinh trên đĩa không diệt được vi khuẩn này, phải xem lại', 'The antibiotic does not kill these bacteria, so check it', 'Ống 1 không có plasmid mà vẫn mọc kín, nên đĩa này không chọn lọc được gì.', 'Tube 1 has no plasmid but still covers the plate, so this plate selects nothing.'),
            o('Mọi vi khuẩn ở ống 2 đều đã nhận được plasmid', 'Every bacterium in tube 2 has taken in the plasmid', 'Con so với ống 1. Không có plasmid thì chúng có mọc được không?', 'Compare with tube 1. Could they grow without the plasmid?'), // lỗi: bỏ qua ống đối chứng
            o('Gene cần chuyển đã nằm đúng chỗ trong plasmid', 'The wanted gene is now in its place in the plasmid', 'Đĩa kháng sinh có cho biết plasmid đã nhận gene hay chưa? Con xem thêm ống 1.', 'Can an antibiotic plate tell whether the plasmid got the gene? Look at tube 1 too.'), // lỗi: mọc được là có gene
            o('Ống 1 cũng có plasmid, vì vi khuẩn tự tạo ra nó khi gặp thuốc', 'Tube 1 has the plasmid too: bacteria make it when they meet the drug', 'Plasmid này do người ta đưa vào. Gặp thuốc thì vi khuẩn có tự viết ra gene mới theo ý mình không?', 'People added this plasmid. Can bacteria write a new gene on purpose when they meet a drug?')], // lỗi: môi trường tạo ra gene cần thiết
          'Ống không có plasmid là ống đối chứng. Nó phải chết trên đĩa kháng sinh thì khuẩn lạc ở ống kia mới có ý nghĩa.', 'The tube without the plasmid is the control. It must die on the antibiotic plate before colonies from the other tube mean anything.', FIG.plates),
        q('b9-gt-judge-de1', 'real-world', 'b9-gene-tech', 0,
          'Giả sử một trại muốn nuôi cá biến đổi gene lớn nhanh trong lồng trên sông. Câu hỏi nào giúp xét nguy cơ gene mới lan ra ngoài?', 'Suppose a farm wants to raise fast-growing genetically modified fish in cages on a river. Which question helps judge the risk of the new gene spreading?',
          [
            o('Cá sổng ra có sinh sản được với cá ngoài sông không?', 'Could escaped fish breed with fish in the river?', 'Gene mới đi theo con cháu, nên phải biết cá sổng ra có lai được không.', 'The new gene travels through offspring, so we must know whether escaped fish can breed.'),
            o('Cá trong lồng lớn nhanh gấp mấy lần cá thường?', 'How many times faster do the caged fish grow?', 'Câu này hỏi về lợi ích. Gene muốn ra ngoài thì phải đi theo con đường nào?', 'This asks about a benefit. By what route could the gene get out?'), // lỗi: lẫn lợi ích với rủi ro
            o('Người đi chợ có thích ăn loại cá mới này không?', 'Do shoppers at the market like eating this new fish?', 'Biết điều này thì tính được chuyện bán cá. Còn ngoài sông thì sao?', 'This helps with selling the fish. What about the river?'), // lỗi: lấy sở thích làm bằng chứng an toàn
            o('Người ăn cá này có bị đổi gene theo cá không?', 'Will people who eat this fish have their genes changed?', 'Ruột cắt nhỏ DNA của mọi món ăn. Con nghĩ tới các sinh vật sống ngoài sông.', 'The gut cuts up the DNA of all food. Think about the living things in the river.')], // lỗi: ăn vào thì gene mình đổi theo
          'Nếu cá sổng ra lai được, người ta phải tính cách nuôi kín hơn hoặc nuôi cá không sinh sản được, rồi theo dõi.', 'If escaped fish can breed, the farm must plan closed tanks or fish that cannot reproduce, and keep watch.'),
        q('b9-gt-judge-de2', 'real-world', 'b9-gene-tech', 2,
          'Bảng so hai giống ngô trên mỗi hecta, giống mới là ngô biến đổi gene kháng sâu. Giả sử mỗi lần phun thuốc tốn 600 nghìn đồng và hai giống thu hoạch như nhau. Kết luận nào đúng với số liệu?', 'The table compares two kinds of maize per hectare; the new one is genetically modified to resist insects. Suppose each spray costs 600 thousand dong and both give the same harvest. Which conclusion fits the data?',
          [
            o('Giống mới tốn tiền hơn, nhưng bớt được bốn lần phun', 'The new seed costs more but saves four sprays', 'Tiền tính cả hạt giống lẫn thuốc: 5 triệu so với 5 triệu 600 nghìn.', 'Counting seed and spray: 5 million against 5 million 600 thousand.'),
            o('Giống mới có lợi cả về tiền lẫn về số lần phun', 'The new seed is better on both money and sprays', 'Con cộng tiền hạt giống với tiền phun của từng giống rồi so lại nhé.', 'Add the seed cost and the spray cost for each kind, then compare.'), // lỗi: không cộng tiền hạt giống
            o('Giống mới không có lợi gì, vì hạt giống đắt hơn', 'The new seed has no benefit because it costs more', 'Tiền chỉ là một mặt. Con xem cột số lần phun thay đổi thế nào.', 'Money is only one side. See how the number of sprays changes.'), // lỗi: chỉ xét một mặt
            o('Ngô của giống mới ăn an toàn hơn, vì ít phải phun hơn', 'The new maize is safer to eat because it is sprayed less', 'Bảng có số đo nào về độ an toàn khi ăn không? Điều đó phải kiểm tra riêng.', 'Does the table measure food safety at all? That must be tested separately.')], // lỗi: kết luận quá số liệu
          'Một công nghệ có thể lợi mặt này mà thiệt mặt kia. Bảng này cũng chưa nói gì về độ an toàn khi ăn hay chuyện gene lan sang ruộng bên.', 'A technology can help in one way and cost in another. This table also says nothing about food safety or the gene spreading to nearby fields.', FIG.seeds),
        q('b9-lh-order-de1', 'explain', 'b9-life-history', 3,
          'Cặp nào dưới đây xếp đúng, việc xảy ra trước viết trước?', 'Which pair is in the right order, with the earlier event first?',
          [
            o('Oxygen tích lại trong không khí → động vật lớn ở biển', 'Oxygen builds up in the air → large animals in the sea', 'Thân to mà hoạt bát thì cần nhiều oxygen, nên oxygen phải có trước.', 'A big active body needs a lot of oxygen, so the oxygen had to come first.'),
            o('Cây nhỏ mọc trên cạn → động vật lớn đầu tiên ở biển', 'Small plants on land → the first large animals in the sea', 'Con so hai mốc: khoảng 470 triệu năm và khoảng 575 triệu năm trước. Mốc nào xa hơn?', 'Compare the times: about 470 million and about 575 million years ago. Which is further back?'), // lỗi: tưởng cạn có trước biển
            o('Khủng long lớn biến mất → cây nhỏ mọc trên cạn', 'Large dinosaurs die out → small plants grow on land', 'Khủng long cổ dài ăn gì để sống? Con xếp lại hai việc này.', 'What did long-necked dinosaurs eat? Put these two in order again.'), // lỗi: coi cây cối là chuyện gần đây
            o('Tế bào có nhân → vi khuẩn đầu tiên', 'Cells with a nucleus → the first bacteria', 'Tế bào nào đơn giản hơn? Con nhớ lại các gò đá do vi sinh vật tạo nên.', 'Which kind of cell is simpler? Think of the rock mounds built by microbes.')], // lỗi: tế bào phức tạp có trước
          'Vi khuẩn quang hợp thải ra oxygen suốt một thời gian rất dài. Mãi về sau mới có động vật lớn.', 'Photosynthetic bacteria gave off oxygen for a very long time. Large animals came much later.'),
        q('b9-lh-order-de2', 'compute', 'b9-life-history', 0,
          'Một cuốn sách 450 trang kể 4,5 tỉ năm của Trái Đất, trang cuối là hôm nay, trang nào cũng dài bằng nhau về thời gian. Không tính nhánh chim, khủng long sống từ khoảng 230 đến 66 triệu năm trước. Phần có khủng long dài khoảng bao nhiêu trang?', 'A 450-page book tells the 4.5 billion years of the Earth. The last page is today and every page covers the same length of time. Not counting birds, dinosaurs lived from about 230 to 66 million years ago. About how many pages have dinosaurs?',
          [
            o('16 trang', '16 pages', 'Mỗi trang là 10 triệu năm, khủng long sống 164 triệu năm.', 'Each page is 10 million years, and dinosaurs lived for 164 million years.'),
            o('23 trang', '23 pages', 'Số này tính từ lúc khủng long xuất hiện đến tận hôm nay. Con bớt phần sau khi chúng biến mất.', 'This runs from the first dinosaurs right up to today. Take off the part after they died out.'), // lỗi: tính tới hôm nay
            o('7 trang', '7 pages', 'Đây là phần từ lúc khủng long biến mất đến hôm nay. Đề hỏi phần chúng còn sống.', 'This is the part from their end until today. The question asks about when they were alive.'), // lỗi: lấy phần sau khi mất
            o('30 trang', '30 pages', 'Hai mốc đều tính lùi từ hôm nay. Muốn tìm khoảng ở giữa thì cộng hay trừ?', 'Both times count back from today. To find the gap between them, do you add or subtract?')], // lỗi: cộng hai mốc
          '4 500 triệu năm chia cho 450 trang là 10 triệu năm mỗi trang. 230 − 66 = 164 triệu năm, tức khoảng 16 trang. Loài người chỉ nằm ở dòng cuối của trang cuối.', '4 500 million years over 450 pages is 10 million years a page. 230 − 66 = 164 million years, about 16 pages. Humans appear only in the last line of the last page.'),
        q('b9-lh-evidence-de1', 'explain', 'b9-life-history', 2,
          'Vách đá trong hình chưa bị xáo trộn. Biết tuổi hai lớp tro, con nói được gì về tuổi của vỏ ốc hoá thạch?', 'The cliff in the picture has not been disturbed. Knowing the ages of the two ash layers, what can you say about the age of the fossil shell?',
          [
            o('Cổ hơn 150 triệu năm, chưa rõ hơn bao nhiêu', 'Over 150 million years old, not known how much', 'Vỏ ốc nằm dưới lớp tro cổ nhất, mà bên dưới nó chưa có lớp nào đo được tuổi.', 'The shell lies under the oldest ash, and nothing below it has been dated.'),
            o('Trong khoảng từ 90 đến 150 triệu năm', 'Somewhere between 90 and 150 million years old', 'Muốn vậy thì vỏ ốc phải nằm kẹp giữa hai lớp tro. Con tìm lại chỗ của nó.', 'For that the shell must lie between the two ash layers. Find its place again.'), // lỗi: luôn lấy giữa hai số đã cho
            o('Đúng 150 triệu năm, bằng tuổi lớp tro ngay trên nó', 'Exactly 150 million years, the same as the ash just above', 'Lớp nằm ngay trên thì lắng xuống sau. Vậy hai lớp có cùng tuổi không?', 'The layer just above settled later. So are the two the same age?'), // lỗi: lấy tuổi lớp gần nhất
            o('Trẻ hơn 90 triệu năm', 'Younger than 90 million years', 'Trong đá chưa bị xáo trộn, càng xuống sâu thì đá càng thế nào?', 'In undisturbed rock, what happens to the age as you go deeper?')], // lỗi: hiểu ngược thứ tự lớp
          'Một lớp tro chỉ cho một phía giới hạn. Muốn biết vỏ ốc cổ nhất là bao nhiêu, phải tìm thêm một lớp đo được tuổi ở bên dưới.', 'One ash layer gives a limit on one side only. To know the greatest age the shell could have, a dated layer below it is needed.', FIG.below),
        q('b9-lh-evidence-de2', 'what-if', 'b9-life-history', 1,
          'Ở một vách đá khác, người ta đo kĩ nhiều lần và lần nào tuổi hai lớp tro cũng ra như hình. Cách giải thích nào hợp lí nhất?', 'At another cliff, the two ash layers were carefully dated many times, and the ages always came out as in the picture. Which explanation makes the most sense?',
          [
            o('Các lớp đã bị lật ngược, vỏ ốc có tuổi từ 140 đến 200 triệu năm', 'The layers were turned over; the shell is 140 to 200 million years old', 'Lớp cổ hơn lại nằm trên, nên đá đã bị xáo trộn. Vỏ ốc vẫn kẹp giữa hai lớp tro.', 'The older layer is on top, so the rock was disturbed. The shell is still between the two ash layers.'),
            o('Phép đo sai, vì lớp nằm trên lúc nào cũng phải trẻ hơn', 'The dating is wrong, because the upper layer is always younger', 'Quy tắc ấy chỉ đúng khi đá chưa bị xáo trộn. Ở đây đã đo kĩ nhiều lần rồi.', 'That rule holds only for undisturbed rock. Here the dating was carefully repeated.'), // lỗi: áp quy tắc mà quên điều kiện
            o('Vỏ ốc trẻ hơn 140 triệu năm, vì nằm trên lớp tro ấy', 'The shell is under 140 million years old, as it lies above that ash', 'Nếu cứ nằm trên là trẻ hơn thì lớp tro trên cùng phải trẻ nhất. Con đọc lại tuổi của nó.', 'If higher always meant younger, the top ash would be the youngest. Read its age again.'), // lỗi: áp quy tắc lớp trên trẻ hơn
            o('Tuổi các lớp đá không cho biết gì về tuổi của vỏ ốc', 'The ages of the layers tell us nothing about the age of the shell', 'Vỏ ốc được vùi vào giữa hai lần tro rơi xuống. Điều đó có giới hạn tuổi của nó không?', 'The shell was buried between two falls of ash. Does that limit its age?')], // lỗi: bỏ hết bằng chứng khi gặp điều lạ
          'Đá có thể bị uốn và lật khi vỏ Trái Đất chuyển động. Vì vậy các nhà khoa học xem cả hình dạng các lớp, không chỉ xem lớp nào ở trên.', 'Rock can be bent and turned over when the crust moves. So scientists study the shape of the layers, not only which one is on top.', FIG.flipped)
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { sinhhoc9: KL.sinh9OnTapDrills };
})(typeof window === 'undefined' ? globalThis : window);
