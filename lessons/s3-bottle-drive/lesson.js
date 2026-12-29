/* s3-bottle-drive - Lớp nào gom được nhiều vỏ chai hơn? (Liên môn TNXH 3 Hoạt động cộng đồng x Toán 3 So sánh số liệu).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All bottle collection counts for classes and teams are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, esc = KL.svg.esc;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', MUTED = '#64748b', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', red: '#fee2e2' };

  function B(x, y, vi, en, size, color, anchor) {
    var vs = size || 22;
    var es = Math.max(18, Math.round(vs * 0.82));
    var gap = Math.ceil(vs * 1.15);
    var a = ' x="' + x + '" text-anchor="' + (anchor || 'middle') + '" font-weight="800" fill="' + (color || INK) + '"';
    if (!en || en === vi) return '<g class="bi-svg"><text' + a + ' y="' + y + '" font-size="' + vs + '">' + esc(vi) + '</text></g>';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + vs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + es + '">' + esc(en) + '</text></g>';
  }
  /* big bottle: s = scale (1 = 20 x 27); a drawn bottle that stands for the key value carries data-bottle */
  function bottle(x, y, k, fill, mark) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><rect x="6" y="0" width="8" height="5" rx="1.5" fill="#0f766e"/>' +
      '<rect x="2" y="5" width="16" height="22" rx="4" fill="' + fill + '" stroke="#0f766e" stroke-width="1.6"' + (mark ? ' data-bottle="1"' : '') + '/></g>';
  }
  function bottleIcon(x, y, fill) { return bottle(x, y, 1, fill, true); }
  function N(x, y, txt, size, color) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + color + '">' + txt + '</text>'; }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.4"/>'; }
  function plant(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + plantIcon(0, 0) + '</g>'; }
  /* one calendar sheet (a week) */
  function sheet(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')" class="sheet"><rect x="0" y="4" width="30" height="34" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<rect x="0" y="4" width="30" height="10" rx="3" fill="' + BLUE + '"/><path d="M8,0 v8 M22,0 v8" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M7,21 h16 M7,29 h16" stroke="#94a3b8" stroke-width="2.4"/></g>';
  }
  function plus(x, y, color) { return '<path d="M' + (x - 7) + ',' + y + ' h14 M' + x + ',' + (y - 7) + ' v14" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/>'; }
  /* clean bottle upside down, dripping */
  function draining(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ') rotate(180 10 14)"><rect x="6" y="-1" width="8" height="6" rx="1.5" fill="#fff" stroke="#0f766e" stroke-width="1.6"/>' +
      '<rect x="2" y="5" width="16" height="22" rx="4" fill="#dbeafe" stroke="#0f766e" stroke-width="1.6"/></g>' +
      [0, 1].map(function (i) { return '<path class="drop" d="M' + (x + 10 * k) + ',' + (y + 32 * k + i * 15) + ' q-6,8 0,10 q6,-2 0,-10 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/>'; }).join('');
  }
  function bin(x, y, w, h, fill) {
    return bottle(x + w * 0.2, y - 20, 1.1, '#86efac') + bottle(x + w * 0.5, y - 24, 1.1, '#86efac') +
      '<path d="M' + x + ',' + y + ' h' + w + ' l-8,' + h + ' h-' + (w - 16) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  }
  function plantIcon(x, y) {
    return '<path d="M' + (x + 6) + ',' + (y + 22) + ' L' + (x + 26) + ',' + (y + 22) + ' L' + (x + 23) + ',' + (y + 38) + ' L' + (x + 9) + ',' + (y + 38) + ' Z" fill="#d97706" stroke="#92400e" stroke-width="1.6"/>' +
      '<line x1="' + (x + 16) + '" y1="' + (y + 22) + '" x2="' + (x + 16) + '" y2="' + (y + 8) + '" stroke="#15803d" stroke-width="2.6"/>' +
      '<ellipse cx="' + (x + 9) + '" cy="' + (y + 11) + '" rx="7" ry="4" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>' +
      '<ellipse cx="' + (x + 23) + '" cy="' + (y + 9) + '" rx="7" ry="4" fill="#22c55e" stroke="#15803d" stroke-width="1.4"/>';
  }

  /* Hook figure: two classes, two weeks, drawn in bottles (1 icon = 10). Same colour for both classes, no comment on who leads. */
  var HOOK = { '3D': [50, 10], '3E': [40, 40] };
  var figHook = (function () {
    var body = '', i = 0;
    Object.keys(HOOK).forEach(function (cls) {
      var y = 8 + i * 188;
      body += box(8, y, 384, 180, BLUE) + B(200, y + 30, 'Lớp ' + cls, 'Class ' + cls, 22, BLUE);
      HOOK[cls].forEach(function (n, w) {
        var ry = y + 66 + w * 58;
        body += B(22, ry + 18, 'Tuần ' + (w + 1), 'Week ' + (w + 1), 22, INK, 'start');
        for (var k = 0; k < n / 10; k++) body += bottle(118 + k * 40, ry, 1.35, '#86efac', true);
        body += N(356, ry + 28, String(n), 28, INK);
      });
      i++;
    });
    return card(body + B(200, 410, 'Giả sử: 1 hình = 10 chai', 'Assumed: 1 icon = 10 bottles', 22, INK), 448);
  })();

  /* Why figure 1: the key drawn out (1 icon = a crate of 10 small bottles), then 4 icons */
  var picPicto = (function () {
    var s = box(10, 10, 380, 136, BLUE) + bottle(44, 34, 3, '#86efac') + N(140, 90, '=', 40, INK), i;
    for (i = 0; i < 10; i++) s += bottle(176 + (i % 5) * 26, 22 + Math.floor(i / 5) * 32, 1, '#bfdbfe');
    s += B(242, 107, '10 vỏ chai', '10 bottles', 22, BLUE);
    for (i = 0; i < 4; i++) s += bottle(82 + i * 64, 158, 2, '#86efac', true);
    return card(s + B(200, 242, '4 × 10 = 40 vỏ chai', '4 × 10 = 40 bottles', 22, INK), 282);
  })();

  /* Why figure 2: collect, write down each week, add up (does not show rinsing: that is question c2) */
  var picClean = card(
    box(10, 10, 380, 88, BLUE) + bin(34, 48, 72, 40, '#dbeafe') + B(134, 48, '1. Xếp vào thùng', '1. Into the class bin', 22, BLUE, 'start') +
    box(10, 106, 380, 88, BLUE) + '<rect x="42" y="118" width="54" height="64" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' +
    [0, 1, 2, 3].map(function (i) { return '<path d="M50,' + (131 + i * 13) + ' h' + [24, 34, 18, 30][i] + '" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>'; }).join('') +
    '<path d="M112,122 L90,162 L86,174 L96,168 L118,128 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    B(134, 144, '2. Ghi số từng tuần', '2. Write each week', 22, BLUE, 'start') +
    box(10, 202, 380, 88, BLUE) + sheet(26, 226) + plus(73, 247, ORANGE) + sheet(90, 226) +
    B(134, 240, '3. Cộng các tuần', '3. Add up the weeks', 22, BLUE, 'start'), 300);

  /* Pictogram of 3 teams (Team 1: 5, Team 2: 3, Team 3: 4 icons; 1 icon = 10 bottles); same colour for every team */
  var CONNECT_ICONS = [5, 3, 4];
  var picConnect = (function () {
    var body = '';
    for (var row = 0; row < CONNECT_ICONS.length; row++) {
      var y = 10 + row * 66;
      body += box(10, y, 380, 58, '#94a3b8') + B(26, y + 23, 'Tổ ' + (row + 1), 'Team ' + (row + 1), 22, INK, 'start');
      for (var k = 0; k < CONNECT_ICONS[row]; k++) body += bottle(120 + k * 50, y + 9, 1.45, '#86efac', true);
    }
    return card(body + B(200, 234, '1 hình = 10 vỏ chai', '1 icon = 10 bottles', 22, BLUE), 274);
  })();

  /* Apply figure: 20 real drawn bottles -> 1 plant; two class bins with their counts (assumed) */
  var figApply = (function () {
    var s = box(10, 10, 380, 130, GREEN), i;
    for (i = 0; i < 20; i++) s += '<g class="trade">' + bottle(24 + (i % 10) * 21, 20 + Math.floor(i / 10) * 32, 1, '#86efac') + '</g>';
    s += KL.svg.arrow(244, 50, 282, 50, INK, 5) + plant(296, 16, 1.6);
    s += B(128, 106, '20 vỏ chai', '20 bottles', 22, INK) + B(320, 106, '1 chậu cây', '1 plant', 22, INK);
    [['3K', 80], ['3M', 100]].forEach(function (c, j) {
      var x = 10 + j * 194;
      s += box(x, 150, 186, 180, BLUE) + bin(x + 48, 186, 90, 60, '#dbeafe') + N(x + 93, 226, c[0], 28, INK) +
        B(x + 93, 284, c[1] + ' vỏ chai', c[1] + ' bottles', 22, INK);
    });
    return card(B(200, 28, 'Bảng đổi (giả sử)', 'Trade board (assumed)', 22, INK) + '<g transform="translate(0 54)">' + s + '</g>', 394);
  })();

  /* Summary map: four pictures, one short line each */
  var figMap = (function () {
    var s = '';
    function band(i, pic, vi, en) { var y = 10 + i * 102; s += box(10, y, 380, 94, BLUE) + '<g transform="translate(10 ' + y + ')">' + pic + '</g>' + B(156, y + 42, vi, en, 22, INK, 'start'); }
    band(0, bottle(10, 12, 2.5, '#86efac') + N(76, 58, '=', 28, INK) + N(112, 59, '10', 32, INK), '1 hình = 10 chai', '1 icon = 10');
    band(1, [0, 1, 2, 3].map(function (k) { return '<g transform="translate(' + (10 + k * 33) + ' 31) scale(0.85)">' + sheet(0, 0) + '</g>'; }).join(''), 'Cộng đủ 4 tuần', 'Add all 4 weeks');
    band(2, draining(50, 4, 1.75), 'Tráng sạch, để ráo', 'Rinse and drain');
    band(3, plant(38, 6, 2), 'Đổi lấy cây', 'Trade for plants');
    return card(s, 422);
  })();

  /* Key point cards: one big picture; the sentence is the caption under the card */
  var kpPicto = card(bottle(80, 14, 3, '#86efac') + N(176, 74, '=', 44, INK) + N(258, 78, '10', 64, BLUE) +
    bottle(48, 120, 2, '#86efac', true) + bottle(94, 120, 2, '#86efac', true) + bottle(140, 120, 2, '#86efac', true) + N(270, 162, '3 × 10', 40, INK), 196);
  var kpSum = card([0, 1, 2, 3].map(function (i) { return '<g transform="translate(' + (26 + i * 96) + ' 44) scale(2)">' + sheet(0, 0) + '</g>' + (i < 3 ? plus(104 + i * 96, 88, ORANGE) : ''); }).join(''), 166);
  var kpClean = card(bottle(84, 34, 3.6, '#dbeafe') + '<path class="tap" d="M56,16 h44 q22,0 22,18 h-14 q0,-6 -8,-6 h-44 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.4"/>' +
    KL.svg.arrow(178, 90, 222, 90, INK, 5) + draining(252, 14, 3), 170);
  var kpTree = card(bottle(40, 44, 2.6, '#86efac') + bottle(92, 44, 2.6, '#86efac') + KL.svg.arrow(166, 84, 214, 84, INK, 5) + plant(238, 14, 3.2), 166);

  KL.registerLesson({
    id: 's3-bottle-drive',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Ba lớp 3A, 3B, 3C gom vỏ chai nhựa sạch trong 4 tuần đổi cây xanh: đọc biểu đồ tranh thế nào để biết lớp nào gom nhiều nhất?',
      en: 'Three classes collect clean plastic bottles for 4 weeks to trade for plants: how does a pictogram show who collected the most?'
    },

    terms: [
      { vi: 'biểu đồ tranh', en: 'pictogram', note: { vi: 'biểu đồ dùng hình vẽ biểu thị số liệu; luôn xem chú thích 1 hình bằng bao nhiêu', en: 'chart using pictures for data; always check the key for each icon’s value' } },
      { vi: 'phân loại rác nhựa', en: 'sorting plastic', note: { vi: 'tách riêng vỏ chai nhựa đã rửa sạch để đưa đi tái chế dễ dàng', en: 'separating rinsed plastic bottles so they can be recycled cleanly' } },
      { vi: 'hoạt động cộng đồng', en: 'community action', note: { vi: 'việc làm chung mang lại lợi ích cho trường học và môi trường xung quanh', en: 'shared effort that benefits the school and surrounding environment' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'TNXH 3: Giữ vệ sinh ở trường', en: 'Science 3: Keeping school clean' },
        url: 'https://www.youtube.com/watch?v=kTp7-yCa6F0' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 3 Bài 73: Bảng số liệu', en: 'Maths 3 Lesson 73: Data tables' },
        url: 'https://www.youtube.com/watch?v=4r5JMaMIObw' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'VTV7 KIDS: Tái chế vỏ chai nhựa', en: 'VTV7 KIDS: Recycling plastic bottles' },
        url: 'https://www.youtube.com/watch?v=3poA02RzAr4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc biểu đồ tranh tỉ lệ 10 lớp 3 (tiếng Anh)', en: 'Scaled picture graphs scale of 10 grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('scaled picture graphs pictogram grade 3 math') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Rửa sạch và tái chế chai nhựa (tiếng Anh)', en: 'Recycling plastic bottles kids science' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to recycle plastic bottles clean for kids') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Trong 2 tuần đầu (giả sử), Lớp 3D gom tuần 1 được 50 chai, tuần 2 được 10 chai; Lớp 3E gom tuần 1 được 40 chai, tuần 2 được 40 chai. Bi nói: "3D có tuần đạt 50 chai cao nhất nên 3D gom nhiều hơn!"',
          en: 'Over 2 weeks (assumed), Class 3D collected 50 then 10 bottles; Class 3E collected 40 then 40. Bi says: "3D had a 50-bottle week, so 3D collected more!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Biểu đồ tranh, 1 hình = 10 chai (giả sử). Lớp 3D: tuần 1 có 50, tuần 2 có 10. Lớp 3E: tuần 1 có 40, tuần 2 có 40.', en: 'Pictogram, 1 icon = 10 bottles (assumed). Class 3D: 50 in week 1, 10 in week 2. Class 3E: 40 in week 1, 40 in week 2.' }
        },
        prompt: { vi: 'Theo con, nhận xét của Bi có đúng không?', en: 'Is Bi’s conclusion right?' },
        options: [
          { text: { vi: 'Sai, cộng cả 2 tuần thì Lớp 3E gom nhiều hơn', en: 'No, Class 3E collected more across both weeks' } },
          { text: { vi: 'Đúng, vì 50 lớn hơn 40 ở tuần đầu tiên', en: 'Yes, because 50 is greater than 40 in week 1' } },
          { text: { vi: 'Hai lớp gom bằng nhau vì đều gom trong 2 tuần', en: 'Both are equal since both took 2 weeks' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai rồi!** Lớp 3D chỉ gom **50 + 10 = 60 chai**, còn Lớp 3E gom **40 + 40 = 80 chai**. Muốn so công bằng phải cộng tổng đủ các tuần!',
          en: '**Not right!** Class 3D got **50 + 10 = 60**, while 3E got **40 + 40 = 80**. Always add every week to compare fairly!'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm thêm từng hình chai (1 hình = 10 vỏ chai sạch) cho 4 tuần của ba lớp 3A, 3B, 3C (giả sử) rồi trả lời 2 câu hỏi.',
          en: 'Tap to add bottle icons (1 icon = 10 clean bottles) for 4 weeks of Classes 3A, 3B, 3C (assumed), then answer 2 questions.'
        },
        widget: 's3-bottle-drive/bottle-chart',
        tasks: [
          { id: 'add-icons', auto: true, text: { vi: 'Bấm thêm ít nhất 3 hình chai vào biểu đồ tranh.', en: 'Add at least 3 bottle icons to the pictogram.' } },
          { id: 'check-3a', auto: true, text: { vi: 'Tính đúng tổng 4 tuần của Lớp 3A.', en: 'Find Class 3A’s 4-week total.' } },
          { id: 'check-winner', auto: true, text: { vi: 'Tìm đúng lớp gom nhiều vỏ chai nhất cả 4 tuần.', en: 'Identify which class collected the most overall.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Biểu đồ tranh giúp so nhanh số chai khi các lớp ghi chép đều đặn mỗi tuần.',
            en: 'Pictograms make group counts easy to compare when classes log their weekly totals.'
          } },
          { type: 'chain', title: { vi: 'Cách đọc biểu đồ tranh và ghi chép từng tuần', en: 'Reading pictograms and logging each week' }, items: [
            { svg: picPicto, alt: { vi: 'Một hình chai to bằng 10 vỏ chai nhỏ; dưới là 4 hình chai, tức 40 vỏ chai.', en: 'One big bottle icon equals 10 small bottles; below, 4 icons make 40 bottles.' },
              text: { vi: 'Mỗi hình bằng **10 vỏ chai**, nên lấy số hình nhân 10.', en: 'Each icon stands for **10 bottles**, so multiply the number of icons by 10.' } },
            { svg: picClean, alt: { vi: 'Ba bước: thùng đựng vỏ chai, tờ giấy ghi số từng tuần, các tờ lịch cộng lại.', en: 'Three steps: a bin of bottles, a sheet with each week’s numbers, calendar sheets added together.' },
              text: { vi: 'Ghi đủ số liệu từng tuần rồi cộng tổng để so sánh công bằng.', en: 'Log every week and sum totals to compare classes fairly.' } }
          ] },
          { type: 'check', question: { id: 's3bd-c1', type: 'mcq',
            prompt: { vi: 'Cùng 3 hình chai (giả sử): 3G mỗi hình 10 chai, 3H mỗi hình 5 chai. Lớp nào nhiều hơn?', en: 'Both show 3 bottle icons (assumed): 3G uses 10 per icon, 3H uses 5. Which class has more?' },
            options: [
              { text: { vi: 'Lớp 3G nhiều hơn vì mỗi hình bằng 10 vỏ chai', en: 'Class 3G, since each icon is 10 bottles' }, correct: true, feedback: { vi: 'Đúng. 3 × 10 = 30 chai, còn 3H chỉ có 3 × 5 = 15 chai.', en: 'Yes. 3 × 10 = 30 bottles, while 3H has only 3 × 5 = 15.' } },
              { text: { vi: 'Hai lớp bằng nhau vì cùng vẽ 3 hình chai', en: 'Both are equal, since both drew 3 icons' }, feedback: { vi: 'Số hình bằng nhau, nhưng mỗi hình của 3G đáng nhiều chai hơn.', en: 'The icons match, but each 3G icon is worth more bottles.' } },
              { text: { vi: 'Lớp 3H nhiều hơn vì lớp có tới 5 hình chai', en: 'Class 3H, since it has as many as 5 icons' }, feedback: { vi: '5 là số chai của mỗi hình. Lớp 3H cũng chỉ vẽ 3 hình.', en: '5 is the bottles per icon. Class 3H also drew only 3 icons.' } },
              { text: { vi: 'Chưa so được vì hai bảng khác chú thích', en: 'Cannot tell, since the two keys differ' }, feedback: { vi: 'Khác chú thích vẫn so được: con đổi từng bảng ra số chai trước.', en: 'You can still compare: turn each chart into bottles first.' } }
            ],
            explain: { vi: 'Phải đọc chú thích trước khi so sánh: 3G có 3 × 10 = 30 vỏ chai, còn 3H có 3 × 5 = 15 vỏ chai.', en: 'Check each key before comparing: 3G has 3 × 10 = 30 bottles, while 3H has 3 × 5 = 15.' } } },
          { type: 'check', question: { id: 's3bd-c2', type: 'mcq',
            prompt: { vi: 'Vì sao cần đổ hết nước ngọt thừa và tráng sạch vỏ chai nhựa trước khi gom?', en: 'Why should students empty leftover sweet drinks and rinse plastic bottles before collecting them?' },
            options: [
              { text: { vi: 'Tránh mùi hôi, kiến ruồi và giúp dễ tái chế', en: 'Prevents odours, pests, and helps recycling' }, correct: true, feedback: { vi: 'Chuẩn! Chai sạch, khô ráo giữ vệ sinh chung và giúp tái chế nhựa tốt hơn.', en: 'Spot on! Clean, dry bottles stay hygienic and recycle much better.' } },
              { text: { vi: 'Không cần rửa vì nhà máy sẽ làm sạch hết', en: 'No need to rinse since factories wash all' }, feedback: { vi: 'Để chai bẩn trong thùng lớp sẽ bốc mùi, gọi kiến ruồi và làm bẩn cả các chai sạch khác.', en: 'Dirty bottles in the class bin smell, draw ants, and spoil clean bottles.' } },
              { text: { vi: 'Chỉ cần vặn chặt nắp là nước không bị đổ', en: 'Just tighten the cap so drinks never spill' }, feedback: { vi: 'Nước ngọt giữ bên trong vẫn lên men gây mùi và khó tái chế khi mở ra.', en: 'Trapped sweet drink still spoils inside and contaminates the recycling batch.' } },
              { text: { vi: 'Chỉ cần phơi nắng cho khô mà không cần tráng', en: 'Just dry bottles in the sun without rinsing' }, feedback: { vi: 'Đường dính trong chai vẫn còn lại khi phơi nắng và thu hút kiến gián.', en: 'Sticky sugar stays inside after drying and still attracts ants.' } }
            ],
            explain: { vi: 'Đổ hết nước thừa và tráng sạch giúp góc gom chai không hôi, không có kiến ruồi và tái chế hiệu quả.', en: 'Emptying and rinsing prevents odours and pests while making plastic easier to recycle.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo hai bước:** Luôn xem chú thích "1 hình = ?" trước khi đọc biểu đồ. Đổ hết nước và tráng sạch vỏ chai trước khi gom.',
            en: '**Two-step tip:** Check the key ("1 icon = ?") before reading a pictogram. Empty and rinse bottles before binning.'
          } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn hình: chai và số 10, bốn tờ lịch, chai úp cho ráo, chậu cây.', en: 'Four pictures: a bottle and the number 10, four calendar sheets, a bottle draining, a potted plant.' },
          caption: { vi: 'Tóm tắt cách gom vỏ chai nhựa sạch và so sánh bằng biểu đồ tranh.', en: 'Summary of clean bottle drives and pictogram comparisons.' }
        },
        keyPoints: [
          { svg: kpPicto, alt: { vi: 'Một hình chai bằng 10; ba hình chai là 3 × 10.', en: 'One bottle icon equals 10; three icons are 3 × 10.' },
            text: { vi: 'Xem chú thích rồi nhân số hình chai.', en: 'Check key and multiply bottle icons.' } },
          { svg: kpSum, alt: { vi: 'Bốn tờ lịch nối nhau bằng dấu cộng.', en: 'Four calendar sheets joined by plus signs.' },
            text: { vi: 'Cộng tổng cả 4 tuần rồi mới so.', en: 'Sum all 4 weeks before comparing.' } },
          { svg: kpClean, alt: { vi: 'Vỏ chai được tráng dưới vòi nước, rồi úp ngược cho ráo.', en: 'A bottle rinsed under a tap, then turned upside down to drain.' },
            text: { vi: 'Đổ nước, tráng sạch, để ráo vỏ chai.', en: 'Empty, rinse and drain bottles.' } },
          { svg: kpTree, alt: { vi: 'Vỏ chai sạch đổi lấy một chậu cây.', en: 'Clean bottles traded for a potted plant.' },
            text: { vi: 'Gom chai đổi cây: giảm rác, thêm xanh.', en: 'Bottle drives cut waste, add plants.' } }
        ],
        links: [
          { lesson: 's3-community-action', note: { vi: 'Bài Hoạt động cộng đồng ôn lại các việc làm có ích và giữ an toàn khi tham gia cùng lớp.', en: 'Community action reviews helpful group projects and staying safe together.' } },
          { lesson: 'm3-data-compare', note: { vi: 'Bài So sánh số liệu ôn lại cách cộng tổng và tìm phần nhiều hơn từ bảng.', en: 'Comparing data reviews finding totals and differences from tables.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3bd-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ tranh 3 tổ (1 hình = 10 chai): Tổ 1 có 5 hình, Tổ 2 có 3 hình, Tổ 3 có 4 hình.', en: 'Pictogram of 3 teams (1 icon = 10 bottles): Team 1 has 5, Team 2 has 3, Team 3 has 4 icons.' }
            },
            prompt: { vi: 'Nhìn biểu đồ tranh của 3 tổ lớp 3A (giả sử, 1 hình = 10 chai). Cả 3 tổ gom được tất cả bao nhiêu vỏ chai?', en: 'Look at the 3-team pictogram of Class 3A (assumed, 1 icon = 10 bottles). How many bottles did all 3 teams collect?' },
            options: [
              { text: { vi: '120 vỏ chai', en: '120 bottles' }, correct: true, feedback: { vi: 'Đúng. 5 + 3 + 4 = 12 hình; 12 × 10 = 120 vỏ chai.', en: 'Yes. 5 + 3 + 4 = 12 icons; 12 × 10 = 120 bottles.' } },
              { text: { vi: '12 vỏ chai', en: '12 bottles' }, feedback: { vi: '12 là số hình. Con xem chú thích: mỗi hình là mấy chai?', en: '12 is the number of icons. Check the key: how many bottles is each?' } },
              { text: { vi: '90 vỏ chai', en: '90 bottles' }, feedback: { vi: 'Con bỏ sót một hàng rồi. Đếm lại đủ cả ba hàng nhé.', en: 'You missed a row. Count all three rows again.' } },
              { text: { vi: '150 vỏ chai', en: '150 bottles' }, feedback: { vi: 'Ba hàng không dài bằng nhau. Con đếm riêng từng hàng nhé.', en: 'The three rows are not the same length. Count each row.' } }
            ],
            explain: { vi: 'Tổng 3 tổ có 5 + 3 + 4 = 12 hình chai; mỗi hình là 10 chai nên cả 3 tổ gom được 120 vỏ chai.', en: '5 + 3 + 4 = 12 icons, times 10 bottles each equals 120 bottles.' } },

          { id: 's3bd-p2', type: 'numeric', kind: 'compute',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ tranh 3 tổ (1 hình = 10 chai): Tổ 1 có 5 hình, Tổ 2 có 3 hình, Tổ 3 có 4 hình.', en: 'Pictogram of 3 teams (1 icon = 10 bottles): Team 1 has 5, Team 2 has 3, Team 3 has 4 icons.' }
            },
            prompt: { vi: 'Nhìn biểu đồ tranh của 3 tổ (1 hình = 10 chai). Tổ 2 cần gom thêm bao nhiêu vỏ chai nữa thì bằng Tổ 1?', en: 'Look at the 3-team pictogram (1 icon = 10 bottles). How many more bottles does Team 2 need to match Team 1?' },
            answer: 20, tolerance: 0, unit: { vi: 'chai', en: 'bottles' },
            commonErrors: [
              { value: 2, feedback: { vi: '2 là số hình còn thiếu. Mỗi hình là mấy chai?', en: '2 is the number of missing icons. How many bottles is each icon?' } },
              { value: 80, feedback: { vi: '80 là số chai của cả hai tổ. Đề hỏi phần còn thiếu.', en: '80 is both teams together. The question asks for the gap.' } }
            ],
            wrongFeedback: { vi: 'Đếm xem hàng Tổ 2 ngắn hơn hàng Tổ 1 mấy hình, rồi xem chú thích.', en: 'Count how many icons shorter Team 2’s row is, then check the key.' },
            explain: { vi: 'Tổ 1 hơn Tổ 2 là 2 hình; 2 × 10 = 20 (vỏ chai).', en: 'Team 1 has 2 more icons than Team 2; 2 × 10 = 20 bottles.' } },

          { id: 's3bd-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Chú thích ghi 1 hình = 10 chai. Tổ 4 gom được 35 vỏ chai (giả sử), An vẽ 3 hình chai rồi dừng. An vẽ sai ở đâu?', en: 'The key says 1 icon = 10 bottles. Team 4 collected 35 bottles (assumed). An draws 3 icons and stops. What is wrong with the drawing?' },
            options: [
              { text: { vi: 'Thiếu nửa hình chai cho 5 chai còn lại', en: 'Half an icon is missing for the last 5' }, correct: true, feedback: { vi: 'Đúng. 3 hình là 30 chai. Còn 5 chai bằng nửa của 10, nên vẽ thêm nửa hình.', en: 'Yes. 3 icons are 30 bottles. The last 5 are half of 10, so add half an icon.' } },
              { text: { vi: 'Thiếu 5 hình chai cho 5 chai còn lại', en: '5 icons are missing for the last 5' }, feedback: { vi: 'Vẽ thêm 5 hình là thêm tới 50 chai, quá nhiều.', en: 'Five more icons would add 50 bottles. That is far too many.' } },
              { text: { vi: 'Phải vẽ 35 hình vì có tới 35 vỏ chai', en: 'It needs 35 icons for the 35 bottles' }, feedback: { vi: 'Mỗi hình đã thay cho 10 chai, không cần vẽ từng chai.', en: 'Each icon already stands for 10 bottles. No need to draw each one.' } },
              { text: { vi: 'Không sai, vì 5 chai lẻ thì được bỏ qua', en: 'Nothing, since 5 extra can be left out' }, feedback: { vi: 'Bỏ 5 chai thì người đọc tưởng Tổ 4 chỉ gom được 30 chai.', en: 'Leave out 5 and readers think Team 4 collected only 30.' } }
            ],
            explain: { vi: '35 chai gồm 3 chục và 5 chai. 3 chục vẽ 3 hình, 5 chai vẽ nửa hình.', en: '35 bottles are 3 tens and 5. Draw 3 icons for the tens and half an icon for the 5.' } },

          { id: 's3bd-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đây là một đợt gom KHÁC (giả sử). Lớp 3C muốn gom đủ 175 vỏ chai. Tuần 1 lớp gom 70 chai, tuần 2 gom 50 chai. Lớp còn thiếu bao nhiêu vỏ chai?', en: 'This is a DIFFERENT drive (assumed). Class 3C wants 175 bottles. They collect 70 in week 1 and 50 in week 2. How many bottles are still missing?' },
            answer: 55, tolerance: 0, unit: { vi: 'chai', en: 'bottles' },
            commonErrors: [
              { value: 105, feedback: { vi: 'Con mới trừ tuần 1. Còn số chai của tuần 2 nữa.', en: 'You only took away week 1. Week 2 counts too.' } },
              { value: 125, feedback: { vi: 'Con mới trừ tuần 2. Còn số chai của tuần 1 nữa.', en: 'You only took away week 2. Week 1 counts too.' } }
            ],
            wrongFeedback: { vi: 'Tìm xem hai tuần đã gom được bao nhiêu trước, rồi so với số muốn có.', en: 'First find what the two weeks give, then compare it with the goal.' },
            explain: { vi: '70 + 50 = 120 (vỏ chai); 175 − 120 = 55 (vỏ chai).', en: '70 + 50 = 120 bottles; 175 − 120 = 55 bottles.' } },

          { id: 's3bd-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Quay lại phần Khám phá: 3A gom 160 chai, 1 hình = 10 chai. Nếu đổi chú thích thành 1 hình = 20 chai thì hàng của 3A có mấy hình?', en: 'Go back to Explore: 3A collected 160 bottles, 1 icon = 10 bottles. If the key becomes 1 icon = 20 bottles, how many icons are in 3A’s row?' },
            options: [
              { text: { vi: '8 hình, bằng một nửa số hình cũ', en: '8 icons, half the old number' }, correct: true, feedback: { vi: 'Đúng. Mỗi hình đáng gấp đôi thì chỉ cần nửa số hình: 160 : 20 = 8.', en: 'Yes. Each icon is worth double, so half as many are enough: 160 ÷ 20 = 8.' } },
              { text: { vi: '32 hình, gấp đôi số hình cũ', en: '32 icons, twice as many as before' }, feedback: { vi: 'Mỗi hình đáng nhiều chai hơn thì số hình ít đi, không nhiều lên.', en: 'When each icon is worth more, you need fewer icons, not more.' } },
              { text: { vi: '16 hình, vì vẫn là 160 vỏ chai', en: '16 icons, as it is still 160' }, feedback: { vi: 'Số chai không đổi, nhưng 16 hình lúc này thành 320 chai.', en: 'The bottles stay the same, but 16 icons would now mean 320.' } },
              { text: { vi: '20 hình, vì một hình là 20 chai', en: '20 icons, as each icon is 20' }, feedback: { vi: '20 là số chai của một hình, chưa phải số hình.', en: '20 is the bottles per icon, not the number of icons.' } }
            ],
            explain: { vi: 'Số chai giữ nguyên 160. Trước đây có 16 hình; cứ 2 hình cũ gộp thành 1 hình mới 20 chai, nên còn 160 : 20 = 8 hình.', en: 'There are still 160 bottles. There were 16 icons; every 2 old icons make 1 new icon of 20 bottles, so 160 ÷ 20 = 8 icons are left.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng thông tin giả sử Ngày hội Đổi chai lấy cây trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed Bottles-for-Trees Day board above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng đổi giả sử: 20 vỏ chai sạch đổi 1 chậu cây; thùng Lớp 3K có 80 vỏ chai, thùng Lớp 3M có 100 vỏ chai.', en: 'Assumed trade board: 20 clean bottles for 1 plant; Class 3K’s bin holds 80 bottles, Class 3M’s bin 100 bottles.' }
        },
        questions: [
          { id: 's3bd-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo quy đổi giả sử trên (20 vỏ chai sạch đổi 1 chậu cây nhỏ), với 80 vỏ chai sạch thì Lớp 3K đổi được bao nhiêu chậu cây nhỏ?', en: 'At the assumed rate above (20 clean bottles = 1 small plant), how many small plants can Class 3K trade for with 80 bottles?' },
            answer: 4, tolerance: 0, unit: { vi: 'chậu cây', en: 'plants' },
            commonErrors: [
              { value: 5, feedback: { vi: '5 chậu là phần của Lớp 3M. Con xem lại số chai của Lớp 3K.', en: '5 plants is Class 3M’s share. Look at Class 3K’s bottles again.' } },
              { value: 60, feedback: { vi: '60 là số chai còn lại sau khi đổi 1 chậu. Đổi tiếp được mấy chậu nữa?', en: '60 is what is left after 1 plant. How many more plants can they get?' } }
            ],
            wrongFeedback: { vi: 'Xem 80 chai chia được thành mấy nhóm 20 chai.', en: 'See how many groups of 20 bottles fit in 80.' },
            explain: { vi: '80 : 20 = 4 (chậu cây nhỏ).', en: '80 ÷ 20 = 4 small plants.' } },

          { id: 's3bd-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Hai lớp 3K và 3M muốn đổi lấy 9 chậu cây cho sân trường. Theo bảng trên, hai lớp cần đúng bao nhiêu vỏ chai?', en: 'Classes 3K and 3M want to trade for 9 plants for the school yard. By the board above, exactly how many bottles do they need?' },
            answer: 180, tolerance: 0, unit: { vi: 'chai', en: 'bottles' },
            commonErrors: [
              { value: 29, feedback: { vi: 'Con đã cộng 9 với 20. Mỗi chậu cần 20 chai cơ mà.', en: 'You added 9 and 20. Every plant needs 20 bottles.' } },
              { value: 90, feedback: { vi: '90 là khi mỗi chậu chỉ cần 10 chai. Con xem lại bảng đổi.', en: '90 would be 10 bottles per plant. Check the board again.' } }
            ],
            wrongFeedback: { vi: 'Một chậu cần mấy chai? Lấy số đó nhân với số chậu.', en: 'How many bottles is one plant? Multiply that by the number of plants.' },
            explain: { vi: '9 × 20 = 180 (vỏ chai). Hai lớp có 80 + 100 = 180 vỏ chai nên vừa đủ.', en: '9 × 20 = 180 bottles. The two classes have 80 + 100 = 180, just enough.' } },

          { id: 's3bd-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi gom chai nhựa đi tái chế, vì sao nhiều điểm thu gom hướng dẫn tháo nắp chai để riêng và bóp dẹp thân chai?', en: 'When collecting plastic bottles for recycling, why do drop-off points ask to separate caps and flatten the bottles?' },
            options: [
              { text: { vi: 'Nắp khác loại nhựa và bóp dẹp gọn thùng chứa', en: 'Caps are other plastic; flat bottles save space' }, correct: true, feedback: { vi: 'Chuẩn! Nắp và thân chai thường làm từ hai loại nhựa khác nhau, còn bóp dẹp giúp thùng chứa được nhiều chai hơn.', en: 'Spot on! Caps and bodies are different plastics, and flattening fits more bottles in the bin.' } },
              { text: { vi: 'Vì nắp chai không phải bằng nhựa nên cần bỏ ra', en: 'Because bottle caps are not plastic at all' }, feedback: { vi: 'Nắp chai vẫn là nhựa nhưng khác loại nhựa với thân chai, nên tách riêng để tái chế đúng loại.', en: 'Caps are plastic too, just a different kind from the bottle body.' } },
              { text: { vi: 'Để người thu gom đếm số nắp chai cho nhanh', en: 'So collectors can count the caps much faster' }, feedback: { vi: 'Tách nắp không phải để đếm nhanh hơn mà vì nắp và thân chai làm từ hai loại nhựa khác nhau.', en: 'Caps are separated because they use a different plastic, not for faster counting.' } },
              { text: { vi: 'Để nước đọng trong vỏ chai khô đi nhanh hơn', en: 'So the water left inside dries much faster' }, feedback: { vi: 'Chai đã tráng và để ráo trước khi gom rồi. Bóp dẹp là để đỡ chiếm chỗ.', en: 'Bottles are rinsed and drained first. Flattening is to save space.' } }
            ],
            explain: { vi: 'Nắp chai thường làm từ loại nhựa khác thân chai nên cần tách riêng, còn bóp dẹp giúp thùng gom gọn gàng hơn.', en: 'Caps use a different plastic from bottle bodies, and flattening saves space in collection bins.' } }
        ],
        mission: {
          vi: 'Con hãy thử đếm số vỏ chai nhựa sạch nhà mình dùng trong một tuần, rửa sạch để ráo và vẽ một hàng biểu đồ tranh nhỏ nhé.',
          en: 'Count the clean plastic bottles your family uses in a week, rinse them dry, and draw a small pictogram row.'
        }
      },

      review: {
        cards: [
          { id: 's3bd-r1', front: { vi: 'Biểu đồ tranh ghi "1 hình chai = 10 vỏ chai". Thấy 6 hình chai thì có bao nhiêu vỏ chai?', en: 'A pictogram key says "1 icon = 10 bottles". How many bottles do 6 icons show?' },
            back: { vi: '6 × 10 = 60 vỏ chai.', en: '6 × 10 = 60 bottles.' } },
          { id: 's3bd-r2', front: { vi: 'Vì sao lớp có 1 tuần cao nhất chưa chắc là lớp gom nhiều nhất cả tháng?', en: 'Why might the class with the highest single week not win the whole month?' },
            back: { vi: 'Vì các tuần còn lại lớp đó có thể gom ít hơn; phải cộng tổng mọi tuần mới biết ai nhiều nhất.', en: 'Other weeks may be much lower; always sum every week to compare fairly.' } },
          { id: 's3bd-r3', front: { vi: 'Trước khi gom vỏ chai nhựa đi tái chế, cần làm hai việc gì?', en: 'What two steps should you do before collecting plastic bottles for recycling?' },
            back: { vi: 'Đổ hết nước còn thừa và tráng sạch, để ráo để tránh mùi hôi và kiến ruồi.', en: 'Empty any leftover drink and rinse them dry to avoid odours and pests.' } },
          { id: 's3bd-r4', front: { vi: 'Lớp X gom 155 chai, Lớp Y gom 110 chai (giả sử). Lớp X nhiều hơn mấy chai?', en: 'Class X collected 155 bottles and Class Y 110 (assumed). How many more did X collect?' },
            back: { vi: '155 − 110 = 45 vỏ chai.', en: '155 − 110 = 45 bottles.' } },
          { id: 's3bd-r5', front: { vi: 'Vì sao gom vỏ chai nhựa sạch đổi cây xanh là một hoạt động vì cộng đồng?', en: 'Why is a clean bottle-for-plants drive a community action?' },
            back: { vi: 'Vì cả tập thể cùng làm việc tốt giúp giảm rác nhựa và làm trường học, khu phố xanh sạch hơn.', en: 'Everyone works together to cut plastic waste and make the school and neighbourhood greener.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
