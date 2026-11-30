/* [Opus-C] c7-elements - "Nguyên tố hoá học và bảng tuần hoàn / Elements and the periodic table" (KHTN 7, Bài 3-4).
 * All explanations, questions and figures are original. Graph data lives in lessons/manifest.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', TEAL = '#0f766e', RED = '#dc2626', BLUE = '#2563eb', MUTED = '#64748b', AMBER = '#b45309', PURPLE = '#7c3aed';
  var KIND_FILL = { metal: '#fed7aa', nonmetal: '#bbf7d0', noble: '#e9d5ff' };
  // first 20: symbol + kind (same data as the widget; checked by tests/c7-elements.test.js)
  var FIRST = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  var KIND = ['nonmetal', 'noble', 'metal', 'metal', 'nonmetal', 'nonmetal', 'nonmetal', 'nonmetal', 'nonmetal', 'noble',
    'metal', 'metal', 'metal', 'nonmetal', 'nonmetal', 'nonmetal', 'nonmetal', 'noble', 'metal', 'metal'];

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function shellsOf(z) { var out = [], cap = [2, 8, 8, 2], left = z; for (var i = 0; left > 0; i++) { var k = Math.min(left, cap[i]); out.push(k); left -= k; } return out; }

  /* Hook: sodium, potassium, magnesium dropped in water (as seen in a teacher's demo) */
  function beaker(x, label, labelEn, bubbles, flame) {
    var out = '<path d="M' + x + ',60 L' + x + ',200 Q' + x + ',214 ' + (x + 14) + ',214 L' + (x + 146) + ',214 Q' + (x + 160) + ',214 ' + (x + 160) + ',200 L' + (x + 160) + ',60" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<rect x="' + (x + 3) + '" y="110" width="154" height="101" fill="#dbeafe"/>' +
      '<rect x="' + (x + 70) + '" y="' + (bubbles > 3 ? 100 : 196) + '" width="20" height="12" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>';
    for (var i = 0; i < bubbles; i++) {
      var bx = x + 40 + (i * 37) % 90, by = 120 + (i * 23) % 80;
      out += '<circle cx="' + bx + '" cy="' + by + '" r="' + (3 + i % 3) + '" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1.5"/>';
    }
    if (flame) out += '<path d="M' + (x + 80) + ',98 Q' + (x + 66) + ',80 ' + (x + 80) + ',58 Q' + (x + 94) + ',80 ' + (x + 80) + ',98 Z" fill="#c4b5fd" stroke="' + PURPLE + '" stroke-width="2"/>';
    return out + T(x + 80, 244, label[0], labelEn[0], { size: 16, weight: 800, fill: INK }) + T(x + 80, 282, label[1], labelEn[1], { size: 15, weight: 700, fill: TEAL });
  }
  var figHook = '<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="310" fill="#f8fafc"/>' +
    beaker(20, ['Sodium (Na)', 'sủi mạnh'], ['Sodium (Na)', 'fizzes hard'], 9, false) +
    beaker(240, ['Potassium (K)', 'còn mạnh hơn'], ['Potassium (K)', 'even harder'], 12, true) +
    beaker(460, ['Magnesium (Mg)', 'gần như yên'], ['Magnesium (Mg)', 'almost calm'], 2, false) +
    T(320, 22, 'Thả một mẩu nhỏ vào nước lạnh (thí nghiệm của thầy cô)', 'A small piece dropped into cold water (a teacher\'s demo)', { size: 15, weight: 700, fill: INK }) +
    '</svg>';

  /* Outer electrons against proton number: the repeating pattern */
  var figPattern = (function () {
    var s = '<svg viewBox="0 0 700 330" xmlns="http://www.w3.org/2000/svg"><rect width="700" height="330" fill="#f8fafc"/>';
    var X0 = 70, Y0 = 250, BW = 29, U = 24;
    for (var k = 0; k <= 8; k += 2) s += '<line x1="' + X0 + '" y1="' + (Y0 - k * U) + '" x2="' + (X0 + 20 * BW) + '" y2="' + (Y0 - k * U) + '" stroke="#e2e8f0" stroke-width="1.5"/>' +
      '<text x="' + (X0 - 10) + '" y="' + (Y0 - k * U + 5) + '" text-anchor="end" font-size="14" fill="' + MUTED + '">' + k + '</text>';
    for (var z = 1; z <= 20; z++) {
      var sh = shellsOf(z), out = sh[sh.length - 1], noble = z === 2 || z === 10 || z === 18;
      var x = X0 + (z - 1) * BW + 4;
      s += '<rect x="' + x + '" y="' + (Y0 - out * U) + '" width="' + (BW - 8) + '" height="' + (out * U) + '" fill="' + (noble ? PURPLE : TEAL) + '"/>' +
        '<text x="' + (x + (BW - 8) / 2) + '" y="' + (Y0 + 20) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + INK + '">' + FIRST[z - 1] + '</text>';
    }
    [[2, 'He'], [10, 'Ne'], [18, 'Ar']].forEach(function (n) { /* period breaks after noble gases */
      var x = X0 + n[0] * BW;
      s += '<line x1="' + x + '" y1="50" x2="' + x + '" y2="' + (Y0 + 4) + '" stroke="' + AMBER + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    });
    s += T(350, 30, 'Số electron lớp ngoài cùng khi số proton tăng dần', 'Outer electrons as the proton number goes up', { size: 16, weight: 800, fill: INK }) +
      T(350, 296, 'Nét đứt: sau khí hiếm, electron tiếp theo mở lớp mới, bắt đầu hàng mới', 'Dashed: after a noble gas the next electron opens a new shell and a new row', { size: 13, fill: AMBER, weight: 700 }) +
      '</svg>';
    return s;
  })();

  /* The whole table, first 20 highlighted */
  var figFull = (function () {
    var C = 35, X0 = 25, Y0 = 46, s = '<svg viewBox="0 0 680 450" xmlns="http://www.w3.org/2000/svg"><rect width="680" height="450" fill="#f8fafc"/>';
    var z = 0;
    function cell(col, row, label) {
      z++;
      var hi = z <= 20, x = X0 + (col - 1) * C, y = Y0 + (row - 1) * C;
      s += '<rect x="' + x + '" y="' + y + '" width="' + (C - 3) + '" height="' + (C - 3) + '" rx="4" fill="' + (hi ? KIND_FILL[KIND[z - 1]] : '#e2e8f0') + '" stroke="' + (hi ? INK : '#cbd5e1') + '" stroke-width="' + (hi ? 2 : 1) + '"/>';
      if (hi) s += '<text x="' + (x + (C - 3) / 2) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="14" font-weight="800" fill="' + INK + '">' + FIRST[z - 1] + '</text>';
      void label;
    }
    function cols(row, list) { list.forEach(function (c) { cell(c, row); }); }
    function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
    cols(1, [1]); cell(18, 1);
    cols(2, [1, 2].concat(range(13, 18))); cols(3, [1, 2].concat(range(13, 18)));
    cols(4, range(1, 18)); cols(5, range(1, 18));
    [6, 7].forEach(function (row) {
      cols(row, [1, 2]);
      for (var i = 0; i < 15; i++) { var x = X0 + (3 - 1 + i) * C, y = Y0 + (row + 1.4) * C; s += '<rect x="' + x + '" y="' + y + '" width="' + (C - 3) + '" height="' + (C - 3) + '" rx="4" fill="#e2e8f0" stroke="#cbd5e1"/>'; }
      s += '<rect x="' + (X0 + 2 * C) + '" y="' + (Y0 + (row - 1) * C) + '" width="' + (C - 3) + '" height="' + (C - 3) + '" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-dasharray="3 3"/>';
      cols(row, range(4, 18));
    });
    s += T(340, 26, 'Bảng tuần hoàn đầy đủ: 118 nguyên tố, 7 chu kì', 'The full periodic table: 118 elements, 7 periods', { size: 16, weight: 800, fill: INK }) +
      '<rect x="40" y="408" width="18" height="18" fill="' + KIND_FILL.metal + '" stroke="' + INK + '"/>' + T(110, 422, 'kim loại', 'metal', { size: 14, fill: INK }) +
      '<rect x="190" y="408" width="18" height="18" fill="' + KIND_FILL.nonmetal + '" stroke="' + INK + '"/>' + T(255, 422, 'phi kim', 'non-metal', { size: 14, fill: INK }) +
      '<rect x="330" y="408" width="18" height="18" fill="' + KIND_FILL.noble + '" stroke="' + INK + '"/>' + T(400, 422, 'khí hiếm', 'noble gas', { size: 14, fill: INK }) +
      '<rect x="480" y="408" width="18" height="18" fill="#e2e8f0" stroke="#cbd5e1"/>' + T(570, 422, 'chưa học ở bài này', 'not in this lesson', { size: 14, fill: MUTED }) +
      '</svg>';
    return s;
  })();

  /* One cell of the table, labelled */
  var figCell = '<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><marker id="ec-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + INK + '"/></marker></defs>' +
    '<rect width="640" height="260" fill="#f8fafc"/>' +
    '<rect x="230" y="30" width="180" height="200" rx="14" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' +
    '<text x="248" y="64" font-size="24" font-weight="800" fill="' + INK + '">12</text>' +
    '<text x="320" y="138" text-anchor="middle" font-size="62" font-weight="900" fill="' + INK + '">Mg</text>' +
    '<text x="320" y="178" text-anchor="middle" font-size="18" font-weight="700" fill="' + INK + '">magnesium</text>' +
    '<text x="320" y="210" text-anchor="middle" font-size="18" fill="' + INK + '">24</text>' +
    '<line x1="182" y1="52" x2="243" y2="58" stroke="' + INK + '" stroke-width="2.5" marker-end="url(#ec-a)"/>' +
    T(110, 52, 'Số hiệu nguyên tử', 'Atomic number', { size: 15, weight: 800, fill: TEAL }) +
    T(110, 88, '= số proton', '= number of protons', { size: 14, fill: INK }) +
    '<line x1="430" y1="120" x2="380" y2="120" stroke="' + INK + '" stroke-width="2.5" marker-end="url(#ec-a)"/>' +
    T(530, 116, 'Kí hiệu hoá học', 'Chemical symbol', { size: 15, weight: 800, fill: TEAL }) +
    '<line x1="430" y1="172" x2="402" y2="172" stroke="' + INK + '" stroke-width="2.5" marker-end="url(#ec-a)"/>' +
    T(530, 168, 'Tên nguyên tố', 'Element name', { size: 15, weight: 800, fill: TEAL }) +
    '<line x1="200" y1="205" x2="300" y2="205" stroke="' + INK + '" stroke-width="2.5" marker-end="url(#ec-a)"/>' +
    T(110, 200, 'Khối lượng nguyên tử', 'Atomic mass', { size: 15, weight: 800, fill: TEAL }) +
    T(110, 236, '(amu, làm tròn)', '(amu, rounded)', { size: 14, fill: INK }) +
    '</svg>';

  /* Summary map */
  var figMap = '<svg viewBox="0 0 760 540" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><marker id="em-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + TEAL + '"/></marker></defs>' +
    '<rect width="760" height="540" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,200 L190,160"/><path d="M380,200 L570,160"/><path d="M380,300 L190,340"/><path d="M380,300 L570,340"/><path d="M380,300 L380,456"/></g>' +
    box(220, 200, 320, 100, '#ccfbf1', TEAL) +
    T(380, 236, 'BẢNG TUẦN HOÀN', 'THE PERIODIC TABLE', { size: 21, weight: 800, fill: '#134e4a' }) +
    T(380, 278, 'xếp theo số proton tăng dần', 'ordered by increasing proton number', { size: 14, fill: INK }) +
    box(14, 18, 350, 142, '#ffffff', MUTED) +
    T(189, 46, 'Nguyên tố hoá học', 'Chemical element', { size: 16, weight: 800, fill: INK }) +
    T(189, 84, 'các nguyên tử cùng số proton', 'atoms with the same proton number', { size: 14, fill: INK }) +
    T(189, 126, 'kí hiệu: Na, K, Fe... (1–2 chữ)', 'symbol: Na, K, Fe... (1-2 letters)', { size: 13.5, fill: INK }) +
    box(396, 18, 350, 142, '#ffffff', MUTED) +
    T(571, 46, 'Ô nguyên tố', 'Element cell', { size: 16, weight: 800, fill: INK }) +
    T(571, 84, 'số hiệu, kí hiệu, tên,', 'atomic number, symbol, name,', { size: 14, fill: INK }) +
    T(571, 126, 'khối lượng nguyên tử', 'atomic mass', { size: 14, fill: INK }) +
    box(14, 340, 350, 96, '#fef3c7', AMBER) +
    T(189, 368, 'Chu kì (hàng)', 'Period (row)', { size: 16, weight: 800, fill: '#78350f' }) +
    T(189, 404, '= số lớp electron', '= number of electron shells', { size: 14, fill: INK }) +
    box(396, 340, 350, 96, '#ede9fe', PURPLE) +
    T(571, 368, 'Nhóm A (cột)', 'A-group (column)', { size: 16, weight: 800, fill: '#4c1d95' }) +
    T(571, 404, '= số e lớp ngoài cùng → tính chất giống', '= outer electrons → similar behaviour', { size: 13.5, fill: INK }) +
    box(110, 456, 540, 70, '#fff7ed', '#c2410c') +
    T(380, 486, 'Trái: kim loại · Phải trên: phi kim · Cột cuối: khí hiếm', 'Left: metals · Upper right: non-metals · Last column: noble gases', { size: 13.5, fill: INK, weight: 700 }) +
    '<line x1="6" y1="252" x2="210" y2="252" stroke="' + TEAL + '" stroke-width="3" marker-start="url(#em-a)" stroke-dasharray="6 4"/>' +
    T(105, 236, 'từ bài Nguyên tử', 'from The atom', { size: 13, fill: TEAL, weight: 700 }) +
    '<line x1="550" y1="252" x2="752" y2="252" stroke="' + TEAL + '" stroke-width="3" marker-end="url(#em-a)" stroke-dasharray="6 4"/>' +
    T(652, 236, 'sang bài Phân tử', 'to Molecules', { size: 13, fill: TEAL, weight: 700 }) +
    '</svg>';

  KL.registerLesson({
    id: 'c7-elements',
    version: 2,
    minutes: 40,
    summary: { vi: 'Vì sao sodium và potassium "tính nết" giống nhau, còn sodium với magnesium đứng sát nhau lại khác hẳn? Bí mật nằm ở lớp electron ngoài cùng.', en: 'Why do sodium and potassium behave alike, while neighbours sodium and magnesium do not? The secret is the outer electron shell.' },

    terms: [
      { vi: 'nguyên tố hoá học', en: 'chemical element' },
      { vi: 'kí hiệu hoá học', en: 'chemical symbol' },
      { vi: 'số hiệu nguyên tử', en: 'atomic number', note: { vi: 'bằng số proton, kí hiệu Z', en: 'equals the number of protons, written Z' } },
      { vi: 'khối lượng nguyên tử', en: 'atomic mass' },
      { vi: 'bảng tuần hoàn', en: 'periodic table' },
      { vi: 'chu kì', en: 'period', note: { vi: 'một hàng ngang của bảng', en: 'a row of the table' } },
      { vi: 'nhóm', en: 'group', note: { vi: 'một cột của bảng', en: 'a column of the table' } },
      { vi: 'electron lớp ngoài cùng', en: 'outer electrons', note: { vi: 'tiếng Anh còn gọi là valence electrons', en: 'also called valence electrons' } },
      { vi: 'kim loại', en: 'metal' },
      { vi: 'phi kim', en: 'non-metal' },
      { vi: 'khí hiếm', en: 'noble gas' }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Sơ lược bảng tuần hoàn (KHTN 7): ô, chu kì, nhóm', en: 'Vietnamese lessons on the periodic table (Science 7): cells, periods, groups' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('sơ lược bảng tuần hoàn các nguyên tố hoá học KHTN 7 chu kì nhóm') },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-28',
        title: { vi: 'Nguyên tố và nguyên tử', en: 'Elements and atoms' },
        url: 'https://www.youtube.com/watch?v=IFKnq9QM6_A' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Nguyên tố hoá học và kí hiệu hoá học (KHTN 7)', en: 'Chemical elements and symbols (Vietnamese, Science 7)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('nguyên tố hoá học kí hiệu hoá học KHTN 7 kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Video tiếng Anh: nhóm, chu kì và electron lớp ngoài cùng', en: 'English videos: groups, periods and valence electrons' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('periodic table groups periods valence electrons explained middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm sodium, potassium với nước (chỉ xem, không tự làm)', en: 'Sodium and potassium in water demonstrations (watch only, never try)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('alkali metals in water demonstration lithium sodium potassium') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Trong một thí nghiệm do thầy cô làm (tuyệt đối không tự làm ở nhà), một mẩu sodium nhỏ thả vào nước lạnh chạy vòng vòng, sủi bọt mạnh. Mẩu potassium còn dữ dội hơn, có khi bốc cháy. Còn magnesium, đứng ngay cạnh sodium trong bảng tuần hoàn và nặng gần bằng sodium, thì gần như nằm yên.', en: 'In a demonstration done by a teacher (never try it at home), a small piece of sodium dropped into cold water races around, fizzing hard. Potassium is even more violent and can catch fire. But magnesium, right next to sodium in the periodic table and almost as heavy, just about sits still.' },
        figure: { svg: figHook,
          alt: { vi: 'Ba cốc nước: sodium sủi bọt mạnh, potassium sủi mạnh hơn và có ngọn lửa, magnesium gần như yên.', en: 'Three beakers of water: sodium fizzes hard, potassium fizzes harder with a flame, magnesium is almost calm.' } },
        prompt: { vi: 'Theo con, hai nguyên tố có "tính nết" giống nhau thường có điểm chung gì?', en: 'What do you think two elements that behave alike usually have in common?' },
        options: [
          { text: { vi: 'Đứng sát nhau trong bảng (số proton liền nhau).', en: 'They stand next to each other in the table (neighbouring proton numbers).' } },
          { text: { vi: 'Có khối lượng nguyên tử gần bằng nhau.', en: 'Their atomic masses are about the same.' } },
          { text: { vi: 'Có cùng số electron ở lớp ngoài cùng.', en: 'They have the same number of electrons in the outer shell.' } }
        ],
        answer: 2,
        reveal: { vi: 'Sodium (2, 8, **1**) và potassium (2, 8, 8, **1**) đều có **1 electron lớp ngoài cùng**, nên chúng nằm cùng một cột và phản ứng giống nhau. Magnesium (2, 8, **2**) đứng sát sodium, nặng gần bằng sodium (24 so với 23 amu), nhưng có 2 electron ngoài cùng nên "tính nết" khác hẳn. Đứng gần hay nặng gần bằng không quan trọng bằng lớp ngoài cùng.', en: 'Sodium (2, 8, **1**) and potassium (2, 8, 8, **1**) both have **1 outer electron**, so they sit in the same column and react alike. Magnesium (2, 8, **2**) stands right next to sodium and weighs almost the same (24 vs 23 amu), but with 2 outer electrons it behaves quite differently. Being close or equally heavy matters less than the outer shell.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là 20 nguyên tố đầu tiên, xếp theo đúng kiểu của bảng tuần hoàn. Bấm vào một ô để thấy nguyên tử của nó xếp electron thế nào. Dùng nút **Tô màu theo** để tìm quy luật: vì sao mỗi nguyên tố nằm ở hàng này, cột kia?', en: 'Here are the first 20 elements, laid out just like the periodic table. Tap a cell to see how its atom arranges its electrons. Use **Colour by** to hunt for the pattern: why does each element sit in this row and that column?' },
        widget: 'c7-elements/table',
        tasks: [
          { id: 'open', auto: true, text: { vi: 'Mở ít nhất 3 ô bất kì và xem sơ đồ lớp electron của chúng.', en: 'Open at least 3 cells and look at their electron shell diagrams.' } },
          { id: 'shells', auto: true, text: { vi: 'Tô màu theo **số lớp electron**. Các ô cùng màu nằm theo hàng hay theo cột?', en: 'Colour by **number of shells**. Do same-colour cells run along rows or down columns?' } },
          { id: 'outer', auto: true, text: { vi: 'Tô màu theo **electron lớp ngoài cùng**. Lần này các ô cùng màu nằm theo hàng hay theo cột?', en: 'Colour by **outer electrons**. This time, do same-colour cells run along rows or down columns?' } },
          { id: 'family', auto: true, text: { vi: 'Mở sodium (Na) và potassium (K). Chúng giống nhau ở điểm nào? Mở cả magnesium (Mg) để so sánh.', en: 'Open sodium (Na) and potassium (K). What do they share? Open magnesium (Mg) too, to compare.' } },
          { id: 'mystery', auto: true, text: { vi: 'Chơi **Nguyên tố bí ẩn**: chỉ nhìn sơ đồ electron, đặt đúng 3 nguyên tố vào ô của chúng.', en: 'Play **Mystery element**: from the electron diagram alone, place 3 elements in their cells.' } }
        ],
        phet: {
          sim: 'build-an-atom', locale: 'vi',
          title: { vi: 'Tạo dựng nguyên tử', en: 'Build an Atom' },
          task: { vi: 'Chọn màn thứ hai, **Kí hiệu** (Symbol). Lắp nguyên tử và nhìn ô kí hiệu cùng bảng tuần hoàn nhỏ ở góc: thêm loại hạt nào thì ô sáng lên nhảy sang nguyên tố khác?', en: 'Open the second screen, **Symbol**. Build atoms and watch the symbol box and the small periodic table in the corner: adding which particle makes the highlight jump to another element?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở bài Nguyên tử, con đã thấy: chỉ khi đổi **số proton** thì tên nguyên tố mới đổi. Thêm neutron hay thêm bớt electron, nguyên tử vẫn mang tên cũ. Từ đó ta định nghĩa được nguyên tố một cách chính xác.', en: 'In The atom you saw that only changing the **number of protons** changes the element\'s name. Adding neutrons or adding and removing electrons keeps the old name. That lets us define an element precisely.' } },
          { type: 'chain', title: { vi: 'Nguyên tố hoá học là gì?', en: 'What is a chemical element?' }, items: [
            { vi: 'Mọi nguyên tử có 8 proton đều là oxygen, dù có 8, 9 hay 10 neutron, dù nằm trong không khí hay trong nước.', en: 'Every atom with 8 protons is oxygen, whether it has 8, 9 or 10 neutrons, whether it is in the air or in water.' },
            { vi: 'Vậy **nguyên tố hoá học** là tập hợp những nguyên tử có cùng số proton. Số proton này gọi là **số hiệu nguyên tử** (Z).', en: 'So a **chemical element** is the set of all atoms with the same number of protons. That number is the **atomic number** (Z).' },
            { vi: 'Hiện nay người ta biết 118 nguyên tố, tức là 118 "loại" nguyên tử, từ Z = 1 đến Z = 118. Mọi chất quanh con đều tạo từ các nguyên tố này.', en: 'Today 118 elements are known, meaning 118 "kinds" of atom, from Z = 1 to Z = 118. Every substance around you is made from them.' }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Nguyên tố với nguyên tử là một; nguyên tố cũng là chất."** Không. Nguyên tử là **một hạt**; nguyên tố là **một loại** hạt (như "loài mèo" so với "một con mèo"). Và nguyên tố không phải là chất: nguyên tố oxygen có trong khí oxygen để thở, nhưng cũng có trong nước và trong cát, những chất hoàn toàn khác.', en: '**"Element and atom are the same; an element is a substance."** No. An atom is **one particle**; an element is **one kind** of particle (like "the cat species" versus "one cat"). And an element is not a substance: the element oxygen is in the oxygen gas we breathe, but also in water and in sand, completely different substances.' } },
          { type: 'chain', title: { vi: 'Kí hiệu hoá học', en: 'Chemical symbols' }, items: [
            { vi: 'Mỗi nguyên tố có một **kí hiệu**: 1 hoặc 2 chữ cái, chữ đầu **viết hoa**, chữ sau viết thường. Ví dụ H, O, Ca, Cl.', en: 'Each element has a **symbol**: 1 or 2 letters, the first a **capital**, the second lower case. Examples: H, O, Ca, Cl.' },
            { vi: 'Viết đúng hoa thường rất quan trọng: Co là nguyên tố cobalt, còn CO là hai nguyên tố carbon và oxygen đi cùng nhau.', en: 'Capitals matter: Co is the element cobalt, but CO is two elements, carbon and oxygen, together.' },
            { vi: 'Nhiều kí hiệu lấy từ **tên Latin** cổ: sodium là Na (natrium), potassium là K (kalium), iron là Fe (ferrum), copper là Cu (cuprum), silver là Ag (argentum).', en: 'Many symbols come from old **Latin names**: sodium is Na (natrium), potassium is K (kalium), iron is Fe (ferrum), copper is Cu (cuprum), silver is Ag (argentum).' },
            { vi: 'Vì thế kí hiệu không phải viết tắt tên tiếng Việt hay tiếng Anh. Tên cũ "natri", "kali" mà con có thể gặp trong sách cũ cũng bắt nguồn từ chính các tên Latin đó.', en: 'So a symbol is not a short form of the Vietnamese or English name. The older Vietnamese names "natri" and "kali" you may see in old books come from those same Latin names.' }
          ] },
          { type: 'check', question: { id: 'c-symbol', type: 'mcq',
            prompt: { vi: 'Kí hiệu hoá học của potassium là gì?', en: 'What is the chemical symbol of potassium?' },
            options: [
              { text: { vi: 'K', en: 'K' }, correct: true, feedback: { vi: 'K đến từ tên Latin kalium. Không phải mọi kí hiệu đều giống tên tiếng Anh.', en: 'K comes from the Latin name kalium. Not every symbol matches the English name.' } },
              { text: { vi: 'P', en: 'P' }, feedback: { vi: 'P là phosphorus. Nếu lấy chữ đầu tên tiếng Anh thì potassium và phosphorus trùng nhau, nên kí hiệu không thể chỉ là chữ đầu.', en: 'P is phosphorus. Taking the first English letter would make potassium and phosphorus clash, so symbols cannot just be first letters.' } },
              { text: { vi: 'Po', en: 'Po' }, feedback: { vi: 'Po là kí hiệu của một nguyên tố khác (polonium). Kí hiệu potassium lấy từ tên Latin kalium.', en: 'Po belongs to another element (polonium). Potassium\'s symbol comes from the Latin name kalium.' } }
            ],
            explain: { vi: 'Nhiều kí hiệu lấy từ tên Latin: Na (natrium), K (kalium), Fe (ferrum), Cu (cuprum).', en: 'Many symbols come from Latin names: Na (natrium), K (kalium), Fe (ferrum), Cu (cuprum).' } } },
          { type: 'chain', title: { vi: 'Bảng tuần hoàn xếp theo quy luật nào?', en: 'What rule lays out the periodic table?' }, items: [
            { vi: 'Xếp các nguyên tố theo **số proton tăng dần**: H (1), He (2), Li (3)... Mỗi nguyên tố sau có thêm 1 proton, và nguyên tử trung hoà của nó có thêm 1 electron.', en: 'Line up the elements by **increasing proton number**: H (1), He (2), Li (3)... Each next element has one more proton, and its neutral atom one more electron.' },
            { vi: 'Electron mới vào lớp ngoài cùng. Lớp 1 chứa tối đa 2 electron, lớp 2 tối đa 8. Với lớp 3, sau 8 electron thì electron tiếp theo mở **một lớp mới** (lớp 3 chưa đầy hẳn, nhưng 20 nguyên tố đầu xếp như vậy). Ta bắt đầu **một hàng mới**.', en: 'The new electron goes into the outer shell. Shell 1 holds at most 2 electrons, shell 2 at most 8. In shell 3, after 8 electrons the next one opens **a new shell** (shell 3 is not truly full yet, but that is how the first 20 elements fill). We start **a new row**.' },
            { vi: 'Vậy mỗi hàng gồm các nguyên tố có **cùng số lớp electron**. Hàng gọi là **chu kì**: số thứ tự chu kì = số lớp electron.', en: 'So each row holds elements with **the same number of shells**. A row is called a **period**: period number = number of shells.' },
            { vi: 'Trong mỗi hàng, số electron lớp ngoài cùng tăng 1, 2, 3... rồi lại bắt đầu từ 1 ở hàng sau. Xếp chồng các hàng thì mỗi cột gồm các nguyên tố có **cùng số electron lớp ngoài cùng**. Cột gọi là **nhóm**: với nhóm A, số thứ tự nhóm = số electron lớp ngoài cùng.', en: 'Along each row the outer electrons go 1, 2, 3... then restart at 1 on the next row. Stack the rows and each column holds elements with **the same number of outer electrons**. A column is a **group**: for A-groups, group number = number of outer electrons.' }
          ] },
          { type: 'figure', svg: figPattern,
            alt: { vi: 'Biểu đồ cột: số electron lớp ngoài cùng của 20 nguyên tố đầu. Tăng từ 1 đến 2 (H, He), rồi từ 1 đến 8 (Li đến Ne), rồi 1 đến 8 (Na đến Ar), rồi 1, 2 (K, Ca). Khí hiếm tô tím.', en: 'Bar chart: outer electrons of the first 20 elements. They rise 1 to 2 (H, He), then 1 to 8 (Li to Ne), then 1 to 8 (Na to Ar), then 1, 2 (K, Ca). Noble gases in purple.' },
            caption: { vi: 'Quy luật lặp lại theo chu kì: đó là lí do có tên "bảng tuần hoàn".', en: 'The pattern repeats period after period: that is where the name "periodic table" comes from.' } },
          { type: 'chain', title: { vi: 'Vì sao cùng nhóm thì "tính nết" giống nhau?', en: 'Why do elements in one group behave alike?' }, items: [
            { vi: 'Khi hai nguyên tử gặp nhau trong phản ứng hoá học, phần chạm vào nhau trước tiên là **lớp electron ngoài cùng**. Các lớp bên trong và hạt nhân nằm sâu, ít tham gia.', en: 'When two atoms meet in a chemical reaction, the first parts that touch are the **outer electron shells**. The inner shells and the nucleus are tucked away and take little part.' },
            { vi: 'Nên số electron lớp ngoài cùng quyết định phần lớn cách nguyên tố phản ứng. Sodium và potassium cùng có 1 electron ngoài cùng: cả hai phản ứng mạnh với nước.', en: 'So the number of outer electrons largely decides how an element reacts. Sodium and potassium both have 1 outer electron: both react strongly with water.' },
            { vi: 'Magnesium có 2 electron ngoài cùng: dù đứng sát sodium, nó phản ứng với nước lạnh rất chậm.', en: 'Magnesium has 2 outer electrons: though it is right next to sodium, it reacts with cold water very slowly.' },
            { vi: 'Neon và argon có lớp ngoài cùng **đầy 8 electron**, rất bền, nên hầu như không phản ứng với chất nào: đó là các **khí hiếm**.', en: 'Neon and argon have a **full outer shell of 8**, which is very stable, so they hardly react with anything: they are the **noble gases**.' }
          ] },
          { type: 'callout', kind: 'model', text: { vi: '"Cùng số electron ngoài cùng thì giống nhau" là quy tắc gần đúng, không phải giống y hệt. Potassium phản ứng còn mạnh hơn sodium vì electron ngoài cùng của nó ở xa hạt nhân hơn. Còn quy tắc 2, 8, 8 chỉ dùng cho 20 nguyên tố đầu; các nguyên tố sau xếp electron phức tạp hơn.', en: '"Same outer electrons, same behaviour" is an approximate rule, not an exact copy. Potassium reacts even more strongly than sodium because its outer electron is further from the nucleus. And the 2, 8, 8 rule only covers the first 20 elements; later ones arrange their electrons in a more complicated way.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Bảng tuần hoàn xếp theo khối lượng tăng dần."** Không. Xem argon (Z = 18, khoảng 40 amu) và potassium (Z = 19, khoảng 39 amu): argon nặng hơn mà vẫn đứng trước. Nếu xếp theo khối lượng, argon sẽ rơi vào cột của kim loại sodium, potassium sẽ rơi vào cột khí hiếm: sai hoàn toàn. Thứ tự đúng là theo số proton.', en: '**"The table is ordered by increasing mass."** No. Look at argon (Z = 18, about 40 amu) and potassium (Z = 19, about 39 amu): argon is heavier yet comes first. Ordered by mass, argon would land in the column of the metal sodium and potassium among the noble gases: completely wrong. The real order is by proton number.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Các nguyên tố cùng chu kì (cùng hàng) có tính chất giống nhau."** Ngược lại: đi dọc một hàng, tính chất thay đổi nhiều nhất. Ở chu kì 3, sodium là kim loại mềm phản ứng mạnh với nước, chlorine là khí độc màu vàng lục, argon gần như không phản ứng. Những nguyên tố giống nhau nằm cùng **cột**.', en: '**"Elements in the same period (row) behave alike."** The opposite: along a row the properties change the most. In period 3, sodium is a soft metal that reacts with water, chlorine is a poisonous yellow-green gas, argon hardly reacts at all. Look-alike elements share a **column**.' } },
          { type: 'callout', kind: 'tip', text: { vi: 'Hai trường hợp đặc biệt. **Helium** chỉ có 2 electron nhưng lớp duy nhất của nó đã đầy, giống cách xếp rất bền của các khí hiếm khác, nên nó ở nhóm **VIIIA** chứ không ở nhóm IIA. **Hydrogen** có 1 electron nên ở nhóm IA, nhưng nó là chất khí, một **phi kim**, không phải kim loại như các nguyên tố bên dưới.', en: 'Two special cases. **Helium** has only 2 electrons, but its single shell is full, like the very stable outer arrangement of the other noble gases, so it belongs to group **VIIIA**, not IIA. **Hydrogen** has 1 electron so it is in group IA, but it is a gas, a **non-metal**, not a metal like the elements below it.' } },
          { type: 'figure', svg: figFull,
            alt: { vi: 'Bảng tuần hoàn đầy đủ 118 nguyên tố. 20 nguyên tố đầu được tô màu: kim loại ở bên trái, phi kim ở phía trên bên phải, khí hiếm ở cột cuối cùng.', en: 'The full periodic table of 118 elements. The first 20 are coloured: metals on the left, non-metals at the upper right, noble gases in the last column.' },
            caption: { vi: 'Kim loại chiếm phần lớn bảng, ở bên trái và giữa; phi kim ở góc trên bên phải; khí hiếm ở cột cuối. Boron và silicon có vài tính chất nửa kim loại nửa phi kim; ở bảng rút gọn này chúng được tô màu như phi kim.', en: 'Metals fill most of the table, on the left and in the middle; non-metals sit at the upper right; noble gases in the last column. Boron and silicon have some properties between metals and non-metals; in this simplified table they are coloured as non-metals.' } },
          { type: 'check', question: { id: 'c-place', type: 'mcq',
            prompt: { vi: 'Nguyên tử của một nguyên tố có các lớp electron 2, 8, 6. Nó nằm ở đâu trong bảng tuần hoàn?', en: 'An element\'s atom has shells 2, 8, 6. Where is it in the periodic table?' },
            options: [
              { text: { vi: 'Chu kì 3, nhóm VIA, vì có 3 lớp và 6 electron ở lớp ngoài cùng', en: 'Period 3, group VIA, because there are 3 shells and 6 electrons in the outer one' }, correct: true, feedback: { vi: '3 lớp electron → chu kì 3; 6 electron lớp ngoài cùng → nhóm VIA. Đó là sulfur (16 electron).', en: '3 shells → period 3; 6 outer electrons → group VIA. That is sulfur (16 electrons).' } },
              { text: { vi: 'Chu kì 6, nhóm IIIA, vì con số 6 cho biết số lớp electron', en: 'Period 6, group IIIA, because the number 6 tells the number of shells' }, feedback: { vi: 'Con đã đảo hai con số. Đếm lại nhé: chu kì là số **lớp electron**, nhóm A là số electron **lớp ngoài cùng**. Tự đếm hai số đó rồi chọn lại.', en: 'You swapped the two numbers. Count again: the period is the number of **shells**, the A-group is the number of **outer** electrons. Count both yourself, then choose again.' } },
              { text: { vi: 'Chu kì 3, nhóm VIIIA, vì lớp thứ hai bên trong đã đầy 8 electron', en: 'Period 3, group VIIIA, because the inner second shell is full with 8 electrons' }, feedback: { vi: 'Nhóm A theo số electron ở lớp **ngoài cùng** (ở đây là 6), không phải lớp bên trong. Các khí hiếm mới có lớp ngoài cùng đầy 8.', en: 'The A-group follows the electrons in the **outermost** shell (here 6), not an inner shell. Only the noble gases have an outer shell full with 8.' } }
            ],
            explain: { vi: 'Số lớp electron → chu kì. Số electron lớp ngoài cùng → nhóm A (trừ helium).', en: 'Number of shells → period. Number of outer electrons → A-group (except helium).' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: Bảng tuần hoàn ở giữa, xếp theo số proton tăng dần. Nhánh: nguyên tố là các nguyên tử cùng số proton, có kí hiệu 1 hoặc 2 chữ; ô nguyên tố gồm số hiệu, kí hiệu, tên, khối lượng; chu kì bằng số lớp electron; nhóm A bằng số electron lớp ngoài cùng nên tính chất giống nhau; kim loại bên trái, phi kim phía trên bên phải, khí hiếm cột cuối. Mũi tên từ bài Nguyên tử và sang bài Phân tử.', en: 'Diagram: the periodic table in the centre, ordered by increasing proton number. Branches: an element is the atoms with the same proton number, with a 1-2 letter symbol; a cell gives atomic number, symbol, name, mass; period equals number of shells; A-group equals outer electrons, hence similar behaviour; metals left, non-metals upper right, noble gases last column. Arrows from The atom and to Molecules.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Nguyên tố hoá học là tập hợp các nguyên tử có cùng số proton (số hiệu nguyên tử Z).', en: 'A chemical element is the set of atoms with the same number of protons (atomic number Z).' },
          { vi: 'Kí hiệu hoá học có 1–2 chữ, chữ đầu viết hoa; nhiều kí hiệu lấy từ tên Latin (Na, K, Fe, Cu).', en: 'A chemical symbol has 1-2 letters, the first a capital; many come from Latin names (Na, K, Fe, Cu).' },
          { vi: 'Bảng tuần hoàn xếp theo số proton tăng dần, không theo khối lượng.', en: 'The periodic table is ordered by increasing proton number, not by mass.' },
          { vi: 'Chu kì (hàng) = số lớp electron. Nhóm A (cột) = số electron lớp ngoài cùng (helium là ngoại lệ, ở VIIIA).', en: 'Period (row) = number of shells. A-group (column) = number of outer electrons (helium is the exception, in VIIIA).' },
          { vi: 'Cùng nhóm thì tính chất hoá học giống nhau vì cùng số electron lớp ngoài cùng.', en: 'Elements in one group behave alike because they have the same number of outer electrons.' },
          { vi: 'Kim loại ở bên trái, phi kim ở phía trên bên phải, khí hiếm ở cột cuối.', en: 'Metals are on the left, non-metals at the upper right, noble gases in the last column.' }
        ],
        links: [
          { lesson: 'c7-atom', note: { vi: 'Số proton (bài Nguyên tử) quyết định ô của nguyên tố; cách electron xếp lớp 2, 8, 8 quyết định hàng và cột.', en: 'The proton number (from The atom) decides an element\'s cell; the 2, 8, 8 shell filling decides its row and column.' } },
          { lesson: 'c7-molecules', note: { vi: 'Lớp ngoài cùng đầy của khí hiếm giải thích vì sao các nguyên tử khác liên kết với nhau.', en: 'The full outer shell of the noble gases explains why other atoms bond together.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-mass-order', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bình nói: "Bảng tuần hoàn xếp nguyên tố theo khối lượng: nguyên tố sau bao giờ cũng nặng hơn nguyên tố trước." Bằng chứng nào cho thấy Bình sai?', en: 'Binh says: "The periodic table orders elements by mass: each element is always heavier than the one before." What evidence shows Binh is wrong?' },
            options: [
              { text: { vi: 'Argon (khoảng 40 amu) đứng trước potassium (khoảng 39 amu)', en: 'Argon (about 40 amu) comes before potassium (about 39 amu)' }, correct: true, feedback: { vi: 'Argon nặng hơn mà vẫn đứng trước, vì argon có 18 proton còn potassium có 19. Bảng xếp theo số proton.', en: 'Argon is heavier yet comes first, because argon has 18 protons and potassium 19. The table follows the proton number.' } },
              { text: { vi: 'Hydrogen là nguyên tố nhẹ nhất và đứng đầu bảng', en: 'Hydrogen is the lightest element and comes first' }, feedback: { vi: 'Điều này đúng nhưng lại hợp với ý của Bình, nên không chứng minh Bình sai. Cần một cặp mà nặng hơn vẫn đứng trước.', en: 'True, but it fits Binh\'s idea, so it does not prove him wrong. You need a pair where the heavier one comes first.' } },
              { text: { vi: 'Magnesium (24 amu) đứng sau sodium (23 amu)', en: 'Magnesium (24 amu) comes after sodium (23 amu)' }, feedback: { vi: 'Ở cặp này khối lượng tăng theo đúng thứ tự, nên nó không bác bỏ được Bình. Một phản ví dụ phải ngược với ý của Bình.', en: 'Here the mass does go up in order, so it cannot disprove Binh. A counter-example must go against his claim.' } }
            ],
            explain: { vi: 'Thường thì số proton tăng kéo theo khối lượng tăng, nhưng không phải luôn luôn. Quy tắc thật là xếp theo số proton.', en: 'Usually more protons also means more mass, but not always. The real rule is ordering by proton number.' } },

          { id: 'p-family', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Nguyên tử chlorine có các lớp electron 2, 8, 7. Nguyên tố nào dưới đây có tính chất hoá học giống chlorine nhất?', en: 'A chlorine atom has shells 2, 8, 7. Which element below behaves most like chlorine chemically?' },
            options: [
              { text: { vi: 'Fluorine (2, 7)', en: 'Fluorine (2, 7)' }, correct: true, feedback: { vi: 'Cùng 7 electron lớp ngoài cùng nên cùng nhóm VIIA. Thật vậy, fluorine và chlorine đều là phi kim phản ứng rất mạnh.', en: 'Same 7 outer electrons, so the same group VIIA. Indeed fluorine and chlorine are both very reactive non-metals.' } },
              { text: { vi: 'Sulfur (2, 8, 6)', en: 'Sulfur (2, 8, 6)' }, feedback: { vi: 'Sulfur đứng ngay cạnh chlorine, cùng 3 lớp. Nhưng cùng hàng không có nghĩa là giống tính; số electron ngoài cùng khác (6 so với 7).', en: 'Sulfur is right next to chlorine, with the same 3 shells. But the same row does not mean alike; the outer electrons differ (6 vs 7).' } },
              { text: { vi: 'Argon (2, 8, 8)', en: 'Argon (2, 8, 8)' }, feedback: { vi: 'Argon chỉ hơn chlorine 1 proton, nhưng lớp ngoài cùng đã đầy 8 nên nó là khí hiếm, gần như không phản ứng. Chlorine thì phản ứng rất mạnh.', en: 'Argon has just one more proton, but its outer shell is full with 8, so it is a noble gas that hardly reacts. Chlorine reacts very strongly.' } }
            ],
            explain: { vi: 'Muốn đoán hai nguyên tố có giống tính không, hãy so số electron lớp ngoài cùng, không so vị trí sát nhau hay khối lượng.', en: 'To guess whether two elements behave alike, compare their outer electrons, not how close they sit or how heavy they are.' } },

          { id: 'p-plus-one', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu thêm 1 proton (và 1 electron) vào nguyên tử argon (2, 8, 8), ta được nguyên tố nào, đứng ở đâu?', en: 'If you add 1 proton (and 1 electron) to an argon atom (2, 8, 8), which element do you get, and where does it sit?' },
            options: [
              { text: { vi: 'Potassium, đầu chu kì 4, nhóm IA', en: 'Potassium, start of period 4, group IA' }, correct: true, feedback: { vi: '19 proton là potassium. Lớp 3 đã có 8 electron, mức tối đa trong mô hình 20 nguyên tố đầu, nên electron thứ 19 mở lớp thứ 4: hàng mới, và nó có 1 electron ngoài cùng nên vào nhóm IA.', en: '19 protons is potassium. Shell 3 already has 8 electrons, the maximum in this model of the first 20 elements, so electron 19 opens shell 4: a new row, and with 1 outer electron it goes to group IA.' } },
              { text: { vi: 'Vẫn là argon, chỉ nặng hơn', en: 'Still argon, just heavier' }, feedback: { vi: 'Thêm neutron mới chỉ làm nặng hơn. Thêm proton là đổi nguyên tố, như con thấy ở bài Nguyên tử.', en: 'Adding a neutron only makes it heavier. Adding a proton changes the element, as you saw in The atom.' } },
              { text: { vi: 'Một nguyên tố ở chu kì 3, nhóm IXA (cột thứ 9)', en: 'An element in period 3, group IXA (a 9th column)' }, feedback: { vi: 'Lớp thứ 3 (với 20 nguyên tố đầu) chỉ nhận 8 electron. Electron mới phải sang lớp mới, nên không có cột thứ 9 ở chu kì 3.', en: 'For the first 20 elements shell 3 takes only 8 electrons. The new electron must start a new shell, so there is no 9th column in period 3.' } }
            ],
            explain: { vi: 'Sau mỗi khí hiếm, lớp ngoài cùng đã có cách xếp rất bền (8 electron, riêng helium là 2), nên nguyên tố tiếp theo mở lớp mới và bắt đầu chu kì mới ở nhóm IA.', en: 'After every noble gas the outer shell has a very stable arrangement (8 electrons, or 2 for helium), so the next element opens a new shell and starts a new period in group IA.' } },

          { id: 'p-symbol', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Vì sao kí hiệu của iron (sắt) là Fe chứ không phải I?', en: 'Why is the symbol of iron Fe and not I?' },
            options: [
              { text: { vi: 'Vì kí hiệu lấy từ tên Latin của sắt là ferrum', en: 'Because the symbol comes from iron\'s Latin name, ferrum' }, correct: true, feedback: { vi: 'Đúng: Fe từ ferrum. Hơn nữa I đã là kí hiệu của iodine.', en: 'Right: Fe is from ferrum. Besides, I is already the symbol for iodine.' } },
              { text: { vi: 'Vì Fe là hai chữ cái đầu của tên tiếng Anh', en: 'Because Fe is the first two letters of its English name' }, feedback: { vi: 'Tên tiếng Anh của sắt là "iron", bắt đầu bằng I và R chứ không phải F và E. Kí hiệu hoá học dùng chung cho cả thế giới và nhiều kí hiệu lấy từ tên Latin.', en: 'The English name is "iron", which starts with I and R, not F and E. Chemical symbols are shared by the whole world and many come from Latin names.' } },
              { text: { vi: 'Vì kí hiệu được chọn ngẫu nhiên, chỉ cần không trùng nhau', en: 'Because symbols are picked at random, as long as they do not clash' }, feedback: { vi: 'Không ngẫu nhiên: phần lớn kí hiệu đến từ tên Latin hoặc tên quốc tế của nguyên tố, như Na (natrium), Cu (cuprum).', en: 'Not random: most symbols come from the Latin or international name, like Na (natrium), Cu (cuprum).' } }
            ],
            explain: { vi: 'Kí hiệu hoá học là ngôn ngữ chung của thế giới; nhiều kí hiệu lấy từ tên Latin.', en: 'Chemical symbols are a worldwide language; many come from Latin names.' } },

          { id: 'p-count', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một nguyên tố ở chu kì 3, nhóm VA. Nguyên tử trung hoà của nó có bao nhiêu electron?', en: 'An element is in period 3, group VA. How many electrons does its neutral atom have?' },
            answer: 15, tolerance: 0,
            commonErrors: [
              { value: 8, feedback: { vi: 'Con đã cộng số chu kì với số nhóm (3 + 5). Hãy vẽ các lớp: 3 lớp, lớp ngoài cùng có 5, các lớp trong đã đầy.', en: 'You added the period and group numbers (3 + 5). Draw the shells instead: 3 shells, 5 in the outer one, inner shells full.' } },
              { value: 5, feedback: { vi: '5 chỉ là số electron lớp ngoài cùng. Hai lớp bên trong còn có 2 và 8 electron nữa.', en: '5 is only the outer electrons. The two inner shells hold another 2 and 8.' } },
              { value: 13, feedback: { vi: 'Lớp ngoài cùng có 5 electron (nhóm VA) chứ không phải 3. Chu kì 3 cho biết có 3 lớp.', en: 'The outer shell has 5 electrons (group VA), not 3. Period 3 tells you there are 3 shells.' } }
            ],
            wrongFeedback: { vi: 'Chu kì 3: có 3 lớp. Nhóm VA: lớp ngoài cùng có 5. Hai lớp trong đã đầy chứa bao nhiêu?', en: 'Period 3: three shells. Group VA: 5 in the outer shell. How many do the two full inner shells hold?' },
            explain: { vi: '2 + 8 + 5 = 15 electron, tức 15 proton: đó là phosphorus.', en: '2 + 8 + 5 = 15 electrons, so 15 protons: it is phosphorus.' } },

          { id: 'p-same-element', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Nguyên tử A có 17 proton, 18 neutron. Nguyên tử B có 17 proton, 20 neutron. A và B có thuộc cùng một nguyên tố không?', en: 'Atom A has 17 protons and 18 neutrons. Atom B has 17 protons and 20 neutrons. Do A and B belong to the same element?' },
            options: [
              { text: { vi: 'Có, cả hai đều là chlorine vì cùng 17 proton', en: 'Yes, both are chlorine, because both have 17 protons' }, correct: true, feedback: { vi: 'Nguyên tố được định nghĩa bằng số proton. B chỉ nặng hơn A khoảng 2 amu.', en: 'An element is defined by its proton number. B is just about 2 amu heavier than A.' } },
              { text: { vi: 'Không, vì khối lượng khác nhau', en: 'No, because their masses differ' }, feedback: { vi: 'Khối lượng khác vì số neutron khác, nhưng neutron không quyết định nguyên tố. Đó cũng là lí do khối lượng chlorine trong bảng là 35,5: một con số trung bình.', en: 'The masses differ because the neutrons differ, but neutrons do not decide the element. That is also why chlorine\'s mass in the table is 35.5: an average.' } },
              { text: { vi: 'Không, vì một nguyên tố chỉ có một loại nguyên tử giống hệt nhau', en: 'No, because an element has only one kind of identical atom' }, feedback: { vi: 'Một nguyên tố có thể gồm các nguyên tử khác nhau về số neutron, miễn là cùng số proton.', en: 'An element can include atoms with different numbers of neutrons, as long as the proton number is the same.' } }
            ],
            explain: { vi: 'Cùng số proton = cùng nguyên tố, dù số neutron khác nhau.', en: 'Same proton number = same element, even with different neutron numbers.' } },

          { id: 'p-kinds', type: 'classify', kind: 'connect',
            prompt: { vi: 'Xếp mỗi nguyên tố vào đúng loại.', en: 'Put each element in the right category.' },
            buckets: [ { id: 'metal', label: { vi: 'Kim loại', en: 'Metal' } }, { id: 'nonmetal', label: { vi: 'Phi kim', en: 'Non-metal' } }, { id: 'noble', label: { vi: 'Khí hiếm', en: 'Noble gas' } } ],
            items: [
              { text: { vi: 'Sodium (Na)', en: 'Sodium (Na)' }, bucket: 'metal', feedback: { vi: 'Nhóm IA, bên trái bảng: kim loại mềm, phản ứng mạnh.', en: 'Group IA, left of the table: a soft, reactive metal.' } },
              { text: { vi: 'Aluminium (Al)', en: 'Aluminium (Al)' }, bucket: 'metal', feedback: { vi: 'Nhôm làm nồi, lon nước: kim loại dẫn nhiệt tốt.', en: 'Pots and drink cans: a metal that conducts heat well.' } },
              { text: { vi: 'Calcium (Ca)', en: 'Calcium (Ca)' }, bucket: 'metal', feedback: { vi: 'Nhóm IIA, bên trái: kim loại. Calcium trong xương không ở dạng kim loại mà nằm trong hợp chất.', en: 'Group IIA, on the left: a metal. The calcium in bones is not metal; it is inside compounds.' } },
              { text: { vi: 'Hydrogen (H)', en: 'Hydrogen (H)' }, bucket: 'nonmetal', feedback: { vi: 'Ở nhóm IA cùng các kim loại, nhưng hydrogen là chất khí, một phi kim.', en: 'It shares group IA with metals, but hydrogen is a gas, a non-metal.' } },
              { text: { vi: 'Sulfur (S)', en: 'Sulfur (S)' }, bucket: 'nonmetal', feedback: { vi: 'Phía trên bên phải bảng: phi kim màu vàng, giòn, không dẫn điện.', en: 'Upper right of the table: a yellow, brittle non-metal that does not conduct electricity.' } },
              { text: { vi: 'Chlorine (Cl)', en: 'Chlorine (Cl)' }, bucket: 'nonmetal', feedback: { vi: 'Nhóm VIIA: phi kim, ở dạng khí màu vàng lục.', en: 'Group VIIA: a non-metal, a yellow-green gas.' } },
              { text: { vi: 'Helium (He)', en: 'Helium (He)' }, bucket: 'noble', feedback: { vi: 'Lớp duy nhất đầy 2 electron nên ở nhóm VIIIA cùng các khí hiếm.', en: 'Its only shell is full with 2 electrons, so it is in group VIIIA with the noble gases.' } },
              { text: { vi: 'Argon (Ar)', en: 'Argon (Ar)' }, bucket: 'noble', feedback: { vi: 'Lớp ngoài cùng đầy 8 electron: khí hiếm, gần như không phản ứng.', en: 'Full outer shell of 8: a noble gas that hardly reacts.' } }
            ],
            explain: { vi: 'Vị trí trong bảng cho biết loại: bên trái là kim loại, phía trên bên phải là phi kim (cộng thêm hydrogen), cột cuối là khí hiếm.', en: 'Position tells the type: left is metal, upper right is non-metal (plus hydrogen), last column is noble gas.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Tên nguyên tố xuất hiện quanh con nhiều hơn con nghĩ: trên vỏ hộp sữa, gói muối, bóng đèn, bóng bay. Hiểu bảng tuần hoàn giúp con đọc đúng những thông tin đó.', en: 'Element names appear around you more than you think: on milk cartons, salt packs, light bulbs, balloons. Understanding the periodic table helps you read them correctly.' },
        figure: { svg: figCell,
          alt: { vi: 'Ô nguyên tố magnesium có chú thích: số hiệu nguyên tử 12 (bằng số proton), kí hiệu Mg, tên magnesium, khối lượng nguyên tử 24 amu.', en: 'The magnesium cell, labelled: atomic number 12 (equals the protons), symbol Mg, name magnesium, atomic mass 24 amu.' },
          caption: { vi: 'Đọc một ô nguyên tố.', en: 'Reading one element cell.' } },
        questions: [
          { id: 'a-cell', type: 'multi', kind: 'connect',
            prompt: { vi: 'Nhìn ô magnesium ở trên (Z = 12, khối lượng 24). Những điều nào con suy ra được?', en: 'Look at the magnesium cell above (Z = 12, mass 24). Which of these can you work out?' },
            options: [
              { text: { vi: 'Mỗi nguyên tử magnesium có 12 proton', en: 'Every magnesium atom has 12 protons' }, correct: true, feedback: { vi: 'Số hiệu nguyên tử chính là số proton.', en: 'The atomic number is the number of protons.' } },
              { text: { vi: 'Nguyên tử magnesium trung hoà có các lớp 2, 8, 2, nên ở chu kì 3, nhóm IIA', en: 'A neutral magnesium atom has shells 2, 8, 2, so it is in period 3, group IIA' }, correct: true, feedback: { vi: '12 electron xếp 2, 8, 2: 3 lớp và 2 electron ngoài cùng.', en: '12 electrons fill 2, 8, 2: 3 shells and 2 outer electrons.' } },
              { text: { vi: 'Magnesium có 24 proton vì khối lượng là 24', en: 'Magnesium has 24 protons because its mass is 24' }, feedback: { vi: 'Khối lượng gồm cả proton và neutron (khoảng 12 + 12). Số proton là số hiệu nguyên tử, 12.', en: 'The mass counts protons and neutrons (about 12 + 12). The proton number is the atomic number, 12.' } },
              { text: { vi: 'Magnesium có tính chất giống sodium vì đứng ngay cạnh sodium', en: 'Magnesium behaves like sodium because it stands right next to it' }, feedback: { vi: 'Đứng cạnh nhau là cùng chu kì, không phải cùng nhóm. Nhớ thí nghiệm mở bài: magnesium gần như yên trong nước lạnh.', en: 'Neighbours share a period, not a group. Remember the opening demo: magnesium stayed almost calm in cold water.' } }
            ],
            explain: { vi: 'Từ số hiệu nguyên tử con suy ra số proton, số electron, cách xếp lớp và vị trí trong bảng.', en: 'From the atomic number you get the protons, the electrons, the shells and the position in the table.' } },

          { id: 'a-balloon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Hydrogen và helium đều nhẹ hơn không khí. Vì sao bóng bay ở hội chợ nên bơm helium chứ không bơm hydrogen?', en: 'Hydrogen and helium are both lighter than air. Why should fairground balloons be filled with helium, not hydrogen?' },
            options: [
              { text: { vi: 'Helium là khí hiếm nên hầu như không phản ứng; hydrogen thì dễ cháy, có thể gây nổ', en: 'Helium is a noble gas and hardly reacts; hydrogen burns easily and can explode' }, correct: true, feedback: { vi: 'Đây là khác biệt giữa nhóm VIIIA và nhóm IA: cùng nhẹ, nhưng "tính nết" hoá học trái ngược. Lớp ngoài cùng của helium đã đầy.', en: 'This is the difference between group VIIIA and group IA: both light, but opposite chemical behaviour. Helium\'s outer shell is full.' } },
              { text: { vi: 'Helium nhẹ hơn hydrogen nên bóng bay lên cao hơn và bay được lâu hơn', en: 'Helium is lighter than hydrogen, so balloons rise higher and last longer' }, feedback: { vi: 'Ngược lại: hydrogen mới là khí nhẹ nhất. Nếu chỉ cần nhẹ thì hydrogen còn tốt hơn; vấn đề là hydrogen dễ cháy.', en: 'The other way round: hydrogen is the lightest gas. If lightness were all that mattered, hydrogen would win; the problem is that hydrogen burns.' } },
              { text: { vi: 'Vì hydrogen và helium cùng nằm ở chu kì 1 nên tính chất giống nhau, bơm khí nào cũng được', en: 'Because hydrogen and helium are both in period 1, they behave alike and either gas will do' }, feedback: { vi: 'Cùng chu kì không có nghĩa là giống tính. Hydrogen 1 electron ngoài cùng, helium lớp duy nhất đã đầy: rất khác nhau.', en: 'The same period does not mean alike. Hydrogen has 1 outer electron, helium a full single shell: very different.' } }
            ],
            explain: { vi: 'Lớp ngoài cùng đầy làm khí hiếm rất bền, nên người ta dùng chúng ở nơi cần an toàn, ít phản ứng.', en: 'A full outer shell makes noble gases very stable, so they are used where safety and few reactions matter.' } },

          { id: 'a-salt', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Gói muối ăn ghi "chứa sodium (natri)". Bài này nói sodium là kim loại phản ứng mạnh với nước. Vậy sao ta hoà muối vào nước canh mà không có gì xảy ra?', en: 'A salt pack says "contains sodium". This lesson says sodium is a metal that reacts strongly with water. So why does nothing happen when we stir salt into soup?' },
            options: [
              { text: { vi: 'Trong muối, sodium đã liên kết với chlorine thành chất khác, không còn là kim loại', en: 'In salt, sodium is bonded to chlorine as a different substance and is no longer a metal' }, correct: true, feedback: { vi: 'Nguyên tố khác chất: cùng là nguyên tố sodium, nhưng chất muối ăn có tính chất hoàn toàn khác kim loại sodium. Bài Phân tử sẽ giải thích vì sao.', en: 'Element is not substance: the same element sodium, but table salt behaves completely differently from sodium metal. The Molecules lesson explains why.' } },
              { text: { vi: 'Vì lượng sodium trong muối quá ít nên phản ứng nhỏ tới mức mắt không thấy được', en: 'Because there is so little sodium in salt that the reaction is too small to see' }, feedback: { vi: 'Muối ăn chứa rất nhiều sodium (gần 40% khối lượng). Không phản ứng là vì sodium ở đây không còn là kim loại.', en: 'Table salt contains lots of sodium (nearly 40% of its mass). It does not react because the sodium is no longer a metal there.' } },
              { text: { vi: 'Vì nước canh đã nguội, mà sodium chỉ phản ứng với nước đang sôi', en: 'Because the soup is not boiling, and sodium only reacts with boiling water' }, feedback: { vi: 'Ở thí nghiệm mở bài, sodium phản ứng dữ dội ngay cả với nước lạnh. Muối không phản ứng vì sodium trong muối đã nằm trong một chất khác.', en: 'In the opening experiment sodium reacted fiercely even with cold water. Salt does not react because its sodium is inside a different substance.' } }
            ],
            explain: { vi: 'Một nguyên tố có thể có mặt trong nhiều chất khác nhau, và mỗi chất có tính chất riêng.', en: 'One element can be present in many different substances, and each substance has its own properties.' } }
        ],
        mission: { vi: 'Đi một vòng trong nhà, đọc nhãn: gói muối, hộp sữa, kem đánh răng, vỉ thuốc bổ, giấy nhôm. Ghi lại tên các nguyên tố con tìm thấy (ví dụ sodium, calcium, fluorine, iron, aluminium), rồi tìm kí hiệu và vị trí (chu kì, nhóm) của chúng. Nguyên tố nào nằm ngoài 20 nguyên tố đầu?', en: 'Walk around the house reading labels: salt, milk, toothpaste, vitamins, foil. Write down the element names you find (e.g. sodium, calcium, fluorine, iron, aluminium), then find their symbols and positions (period, group). Which ones are beyond the first 20?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'element', front: { vi: 'Nguyên tố hoá học là gì? Khác nguyên tử ở chỗ nào?', en: 'What is a chemical element? How is it different from an atom?' },
            back: { vi: 'Là tập hợp các nguyên tử có cùng số proton. Nguyên tử là một hạt, nguyên tố là một loại hạt.', en: 'The set of atoms with the same number of protons. An atom is one particle; an element is one kind of particle.' } },
          { id: 'symbol', front: { vi: 'Kí hiệu hoá học viết thế nào? Vì sao sodium là Na?', en: 'How is a chemical symbol written? Why is sodium Na?' },
            back: { vi: '1–2 chữ, chữ đầu viết hoa. Na lấy từ tên Latin natrium.', en: '1-2 letters, the first a capital. Na comes from the Latin name natrium.' } },
          { id: 'order', front: { vi: 'Bảng tuần hoàn xếp theo gì? Cho một bằng chứng không phải theo khối lượng.', en: 'What orders the periodic table? Give evidence it is not mass.' },
            back: { vi: 'Theo số proton tăng dần. Argon (khoảng 40 amu) đứng trước potassium (khoảng 39 amu).', en: 'Increasing proton number. Argon (about 40 amu) comes before potassium (about 39 amu).' } },
          { id: 'period', front: { vi: 'Vì sao nguyên tố bắt đầu một hàng mới sau mỗi khí hiếm?', en: 'Why does a new row start after every noble gas?' },
            back: { vi: 'Khí hiếm có lớp ngoài cùng xếp rất bền (8 electron, helium là 2), nên electron của nguyên tố tiếp theo phải mở lớp mới. Chu kì = số lớp electron.', en: 'A noble gas has a very stable outer arrangement (8 electrons, 2 for helium), so the next element\'s extra electron opens a new shell. Period = number of shells.' } },
          { id: 'group', front: { vi: 'Vì sao các nguyên tố cùng nhóm có tính chất giống nhau?', en: 'Why do elements in the same group behave alike?' },
            back: { vi: 'Vì chúng có cùng số electron lớp ngoài cùng, phần tham gia phản ứng hoá học.', en: 'They have the same number of outer electrons, the part that takes part in reactions.' } },
          { id: 'myth-row', front: { vi: 'Đúng hay sai: "Cùng chu kì thì giống tính." Cho ví dụ.', en: 'True or false: "Same period, same behaviour." Give an example.' },
            back: { vi: 'Sai. Chu kì 3 có sodium (kim loại phản ứng mạnh) và argon (khí hiếm gần như không phản ứng). Giống tính là cùng nhóm.', en: 'False. Period 3 has sodium (a reactive metal) and argon (a noble gas that hardly reacts). Alike means same group.' } },
          { id: 'helium', front: { vi: 'Helium có 2 electron ngoài cùng. Vì sao nó ở nhóm VIIIA chứ không ở IIA?', en: 'Helium has 2 outer electrons. Why is it in group VIIIA, not IIA?' },
            back: { vi: 'Lớp duy nhất của helium chứa tối đa 2 nên đã đầy, giống lớp ngoài cùng đầy của các khí hiếm khác.', en: 'Helium\'s only shell holds at most 2, so it is full, like the full outer shell of the other noble gases.' } },
          { id: 'from-atom', front: { vi: 'Từ cách electron xếp lớp (bài Nguyên tử), làm sao tìm vị trí của chlorine (17 electron)?', en: 'Using shell filling (from The atom), how do you place chlorine (17 electrons)?' },
            back: { vi: 'Xếp 2, 8, 7: 3 lớp → chu kì 3; 7 electron ngoài cùng → nhóm VIIA.', en: 'Fill 2, 8, 7: 3 shells → period 3; 7 outer electrons → group VIIA.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
