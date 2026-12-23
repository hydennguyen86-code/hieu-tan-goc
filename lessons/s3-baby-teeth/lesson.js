/* s3-baby-teeth — Răng sữa và răng vĩnh viễn
 * Liên môn: TNXH 3 (Cơ quan tiêu hoá) × Toán 3 (Nhân chia bảng 4, một phần tư 1/4, đối xứng).
 * Luật 43 Lớp 3: Không dùng %, số thập phân, phân số ngoài 1/2..1/9, không dùng >=, <=.
 * Luật 91 Lớp 3: viewBox width <= 400, chữ Việt >= 22, chữ Anh >= 18 (riêng hình Why chữ Anh 21 để đạt Luật 77).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', PAPER = '#f8fafc', TEAL = '#0f766e', BLUE = '#2563eb', AMBER = '#b45309', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }
  /* Explicit bilingual SVG text: VI >= 22, EN >= 18 (or enSize override >= 21 for Rule 77 Why figures) */
  function BI(x, y, vi, en, opts) {
    var o = opts || {};
    var vs = Math.max(22, o.size || 22);
    var es = Math.max(18, o.enSize || (vs - 4));
    var a = o.anchor || 'middle';
    var w = o.weight || 800;
    var c = o.fill || INK;
    var dy = o.dy || Math.round(vs * 1.14);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + vs + '" font-weight="' + w + '" fill="' + c + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + a + '" font-size="' + es + '" font-weight="700" fill="' + c + '">' + en + '</text>' +
      '</g>';
  }

  /* ---- Drawing kit: teeth. One corner from the front to the back: 2 front teeth, 1 canine, then back teeth. ---- */
  var BABY = { fill: '#fffdf2', line: TEAL }, GROWN = { fill: '#dbeafe', line: BLUE };
  function n1(v) { return Math.round(v * 10) / 10; }
  function num(x, y, text, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 24) + '" font-weight="800" fill="' + (fill || INK) + '">' + text + '</text>';
  }
  /* A tooth seen from the side, standing on the gum line y (up = into the mouth) */
  function sideTooth(x, y, w, h, i, look) {
    var top = i < 2 ? 'Q' + n1(x + 1) + ' ' + n1(y - h) + ' ' + n1(x + w / 2) + ' ' + n1(y - h) + ' Q' + n1(x + w - 1) + ' ' + n1(y - h) + ' ' + n1(x + w - 1) + ' ' + n1(y - h * 0.8)
      : i === 2 ? 'Q' + n1(x + w * 0.2) + ' ' + n1(y - h * 0.9) + ' ' + n1(x + w / 2) + ' ' + n1(y - h * 1.08) + ' Q' + n1(x + w * 0.8) + ' ' + n1(y - h * 0.9) + ' ' + n1(x + w - 1) + ' ' + n1(y - h * 0.7)
        : 'Q' + n1(x + w * 0.22) + ' ' + n1(y - h * 1.12) + ' ' + n1(x + w / 2) + ' ' + n1(y - h * 0.84) + ' Q' + n1(x + w * 0.78) + ' ' + n1(y - h * 1.12) + ' ' + n1(x + w - 1) + ' ' + n1(y - h * 0.75);
    return '<path data-tooth="' + i + '" d="M' + n1(x + w * 0.14) + ' ' + n1(y + 6) + ' Q' + n1(x - 1) + ' ' + n1(y - h * 0.5) + ' ' + n1(x + 1) + ' ' + n1(y - h * (i === 2 ? 0.7 : i > 2 ? 0.75 : 0.8)) + ' ' + top +
      ' Q' + n1(x + w + 1) + ' ' + n1(y - h * 0.5) + ' ' + n1(x + w * 0.86) + ' ' + n1(y + 6) + ' Z" fill="' + look.fill + '" stroke="' + look.line + '" stroke-width="2.2" stroke-linejoin="round"/>';
  }
  function gum(x, y, w, h) {
    return '<path d="M' + x + ' ' + (y + 4) + ' Q' + (x + w / 2) + ' ' + (y - 6) + ' ' + (x + w) + ' ' + (y + 4) + ' L' + (x + w) + ' ' + (y + h - 10) + ' Q' + (x + w / 2) + ' ' + (y + h + 4) + ' ' + x + ' ' + (y + h - 10) + ' Z" fill="#fda4af" stroke="#e11d48" stroke-width="2"/>';
  }
  /* k teeth of one corner in a row, on their gum; u = size unit */
  function row(x, y, u, k, look) {
    var W = [0.8, 0.8, 0.85, 1.1, 1.2, 1.25, 1.25, 1.2], s = '', cx = x;
    for (var i = 0; i < k; i++) { s += sideTooth(cx, y, W[i] * u - 2, u * (i < 3 ? 1.25 : 1.1), i, look); cx += W[i] * u; }
    return { svg: s, end: cx };
  }
  /* An open mouth seen from the front. perCorner teeth in each of the 4 corners; corner 0 upper left, 1 upper right, 2 lower left, 3 lower right.
   * o.looks[corner] = colours; o.gone[corner] = [tooth numbers drawn as a dashed gap]. */
  function mouth(cx, cy, rx, ry, perCorner, o) {
    o = o || {};
    var P = [], len = 0, i, s, t, d = 0.1 * ry;
    for (i = 0; i <= 200; i++) {   // quarter arc from the front (top) to the side
      t = i / 200 * Math.PI * 0.47;
      P.push([Math.sin(t) * rx, Math.cos(t) * ry]);
      if (i) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    }
    var step = len / perCorner, spot = [], run = 0, next = step / 2;
    for (i = 1; i <= 200 && spot.length < perCorner; i++) {
      run += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      if (run >= next) { spot.push([P[i][0], P[i][1], Math.atan2(P[i][0] / rx * ry, P[i][1] / ry * rx)]); next += step; }
    }
    var h = o.h || Math.min(step * 1.25, rx * 0.3), pad = h * 0.5 + 10;
    s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + n1(rx + pad + 5) + '" ry="' + n1(ry + d + pad + 5) + '" fill="#f87171"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + n1(rx + pad - 3) + '" ry="' + n1(ry + d + pad - 3) + '" fill="#fecdd3"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + n1(rx - h * 0.3) + '" ry="' + n1(ry + d - h * 0.3) + '" fill="' + (o.inside || '#881337') + '"/>' +
      (o.tongue === false ? '' : '<ellipse cx="' + cx + '" cy="' + n1(cy + ry * 0.36) + '" rx="' + n1(rx * 0.42) + '" ry="' + n1(ry * 0.34) + '" fill="#fb7185"/>');
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (c, q) {
      var look = (o.looks && o.looks[q]) || BABY;
      spot.forEach(function (p, i) {
        var w = step - 2.4, gone = o.gone && o.gone[q] && o.gone[q].indexOf(i) >= 0;
        var deg = p[2] * 180 / Math.PI * c[0] * -c[1];
        s += '<path data-corner="' + q + '" data-gone="' + (gone ? 1 : 0) + '" transform="translate(' + n1(cx + c[0] * p[0]) + ' ' + n1(cy + c[1] * (p[1] + d)) + ') rotate(' + n1(deg) + ')" d="M' + n1(-w / 2) + ' ' + n1(-h * 0.2) +
          ' Q' + n1(-w / 2) + ' ' + n1(-h / 2) + ' 0 ' + n1(-h / 2) + ' Q' + n1(w / 2) + ' ' + n1(-h / 2) + ' ' + n1(w / 2) + ' ' + n1(-h * 0.2) + ' L' + n1(w / 2) + ' ' + n1(h * 0.2) + ' Q' + n1(w / 2) + ' ' + n1(h / 2) + ' 0 ' + n1(h / 2) +
          ' Q' + n1(-w / 2) + ' ' + n1(h / 2) + ' ' + n1(-w / 2) + ' ' + n1(h * 0.2) + ' Z" fill="' + (gone ? '#fecdd3' : look.fill) + '" stroke="' + (gone ? '#7f1d1d' : look.line) + '" stroke-width="2"' + (gone ? ' stroke-dasharray="4 3"' : '') + '/>';
      });
    });
    return s;
  }
  /* Toothbrush, head at the left */
  function brush(x, y, w) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="12" rx="6" fill="' + BLUE + '"/>';
    for (var i = 0; i < 6; i++) s += '<rect x="' + (x + 6 + i * 8) + '" y="' + (y + 11) + '" width="6" height="18" rx="2" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="1.2"/>';
    return s;
  }

  /* Hook: one lower corner, 5 baby teeth and a new tooth coming up behind them */
  function figHook() {
    var r = row(38, 128, 44, 5, BABY);
    return svgWrap(400, 226, r.svg + sideTooth(r.end + 10, 132, 62, 34, 5, GROWN) + gum(20, 128, 360, 40) +
      num(Math.round(r.end + 41), 78, '?', BLUE, 34) +
      BI(138, 192, '5 răng sữa', '5 baby teeth', { fill: TEAL }) + BI(316, 192, 'Răng mới', 'New tooth', { fill: BLUE }));
  }

  /* Why 1: the mouth in 4 equal corners, one of them coloured (VI 22, EN 21: Rule 77) */
  function figQuarters() {
    var pick = { fill: '#fcd34d', line: AMBER };
    return svgWrap(400, 356, mouth(200, 178, 92, 78, 5, { looks: [pick, BABY, BABY, BABY], tongue: false }) +
      '<path d="M200 56 V300 M78 178 H322" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 6"/>' +
      num(162, 168, '1/4', '#fcd34d', 26) +
      BI(74, 34, 'Trên trái', 'Upper left', { enSize: 21, fill: AMBER }) + BI(326, 34, 'Trên phải', 'Upper right', { enSize: 21, fill: TEAL }) +
      BI(74, 318, 'Dưới trái', 'Lower left', { enSize: 21, fill: TEAL }) + BI(326, 318, 'Dưới phải', 'Lower right', { enSize: 21, fill: TEAL }));
  }

  /* Why 2: the two full sets, every tooth drawn (VI 22, EN 21: Rule 77) */
  function figCompareSets() {
    var g = [GROWN, GROWN, GROWN, GROWN];
    return svgWrap(400, 312, mouth(100, 106, 58, 60, 5, {}) + mouth(298, 106, 70, 68, 8, { looks: g }) +
      BI(100, 236, 'Răng sữa', 'Baby teeth', { enSize: 21, fill: TEAL }) + num(100, 295, '4 × 5 = 20', TEAL, 24) +
      BI(298, 236, 'Răng vĩnh viễn', 'Grown-up teeth', { enSize: 21, fill: BLUE }) + num(298, 295, '4 × 8 = 32', BLUE, 24));
  }

  /* p4: Hoa's mouth, tooth by tooth; two dashed gaps in the lower left corner, no numbers */
  function figConnect() {
    return svgWrap(400, 312, mouth(200, 156, 122, 96, 5, { gone: { 2: [0, 1] } }) +
      '<path d="M200 18 V294 M46 156 H354" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 6"/>');
  }

  /* Summary map: three pictures */
  function figSummaryMap() {
    function band(y, fill, line) { return '<rect x="10" y="' + y + '" width="380" height="104" rx="14" fill="' + fill + '" stroke="' + line + '" stroke-width="2"/>'; }
    var a = row(28, 64, 30, 5, BABY), b = row(24, 180, 24, 8, GROWN), c = row(28, 296, 26, 5, BABY);
    return svgWrap(400, 362,
      band(10, '#f0fdfa', TEAL) + a.svg + gum(20, 64, 200, 26) + BI(304, 46, 'Răng sữa', 'Baby teeth', { fill: TEAL }) + num(304, 102, '4 × 5 = 20', TEAL, 22) +
      band(126, '#eff6ff', BLUE) + b.svg + gum(18, 180, 216, 26) + BI(310, 162, 'Vĩnh viễn', 'Grown-up', { fill: BLUE }) + num(310, 218, '4 × 8 = 32', BLUE, 22) +
      band(242, '#fef3c7', AMBER) + c.svg + sideTooth(c.end + 4, 298, 36, 24, 5, GROWN) + gum(20, 296, 200, 26) + BI(304, 290, 'Răng 6 tuổi', 'Age-6 molar', { fill: AMBER }));
  }

  /* Key point cards: pictures */
  function kpCorners() {
    var c = [['#fcd34d', AMBER], ['#a7f3d0', TEAL], ['#bfdbfe', BLUE], ['#ddd6fe', '#6d28d9']].map(function (k) { return { fill: k[0], line: k[1] }; });
    return svgWrap(400, 200, mouth(200, 100, 88, 60, 5, { looks: c, tongue: false }) + '<path d="M200 8 V192 M84 100 H316" stroke="#ffffff" stroke-width="3" stroke-dasharray="7 5"/>');
  }
  function kpSets() {
    return svgWrap(400, 204, mouth(100, 102, 56, 56, 5, { tongue: false }) + num(100, 112, '20', '#ffffff', 30) +
      mouth(296, 102, 70, 64, 8, { looks: [GROWN, GROWN, GROWN, GROWN], tongue: false }) + num(296, 112, '32', '#ffffff', 30));
  }
  function kpBrush() {
    var a = row(64, 118, 40, 5, BABY);
    return svgWrap(400, 170, a.svg + sideTooth(a.end + 6, 118, 50, 44, 5, GROWN) + gum(44, 118, 310, 38) + brush(192, 44, 184) +
      '<path d="M60 40 v18 M51 49 h18 M112 26 v14 M105 33 h14" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>');
  }

  KL.registerLesson({
    id: 's3-baby-teeth',
    version: 2,
    minutes: 25,
    summary: q(
      'Bé 6 tuổi mọc thêm chiếc răng hàm phía sau mà chưa rụng răng sữa nào — đó là răng gì và cả miệng có bao nhiêu răng?',
      'A 6-year-old grows a new back molar without losing any baby tooth — what tooth is it, and how many teeth fill a mouth?'
    ),
    terms: [
      { vi: 'răng sữa', en: 'baby teeth (milk teeth)', note: q('bộ răng đầu tiên ở trẻ nhỏ, thường đủ 20 chiếc khi khoảng 3 tuổi rồi thay dần từ khoảng 6 tuổi', 'first set of teeth in young children, usually 20 by about age 3; they are replaced bit by bit from about age 6') },
      { vi: 'răng vĩnh viễn', en: 'grown-up teeth (permanent teeth)', note: q('bộ răng theo ta suốt đời, thường tối đa 32 chiếc kể cả răng khôn và mất đi sẽ không mọc lại', 'teeth that stay for life, usually up to 32 including wisdom teeth; lost ones do not grow back') },
      { vi: 'răng hàm 6 tuổi', en: 'six-year molar', note: q('răng hàm vĩnh viễn đầu tiên mọc thêm ở phía sau dãy răng sữa lúc khoảng 6 tuổi, không thay răng sữa nào', 'first grown-up molar growing behind the baby teeth around age 6 without replacing a baby tooth') },
      { vi: 'một phần tư (1/4) cung hàm', en: 'one quarter (1/4) of the mouth', note: q('cung hàm đối xứng trái–phải chia thành 4 góc bằng nhau: trên trái, trên phải, dưới trái, dưới phải', 'the symmetric mouth split into 4 equal corners: upper left, upper right, lower left, lower right') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Thứ tự thay răng sữa diễn ra thế nào?', en: 'In what order do baby teeth fall out?' }, url: 'https://www.youtube.com/watch?v=OllBx7cmPe8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Thay răng sữa ở trẻ: điều bố mẹ nên biết (bác sĩ)', en: 'Losing baby teeth: what parents should know (doctor)' }, url: 'https://www.youtube.com/watch?v=homEJXKi1l8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: So sánh răng sữa và răng người lớn', 'Search video: Baby teeth vs adult teeth for kids (English)'), url: search('baby teeth vs adult teeth kids science') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Cách chải sạch răng hàm phía sau cho bé', 'Search video: How to brush back molars for kids (English)'), url: search('how to brush back molars kids dental care') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Khoảng 6 tuổi, bé Nam soi gương và thấy phía sau cùng của hàm dưới vừa nhú lên một chiếc răng mới, dù cả 5 chiếc răng sữa ở góc hàm đó vẫn còn nguyên chưa cái nào rụng.',
          'Around age 6, Nam looks in the mirror and spots a brand-new tooth coming in at the very back of his lower jaw, even though all 5 baby teeth in that corner are still in place.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Một góc hàm dưới có 5 răng sữa đứng thành hàng; phía sau cùng nhú lên một chiếc răng mới có dấu hỏi.', 'A lower mouth corner with 5 baby teeth in a row; at the very back a new tooth with a question mark is coming up.')
        },
        prompt: q('Chiếc răng mới đó là răng gì?', 'What kind of tooth is that new one?'),
        options: [
          { text: q('Răng sữa mọc muộn, vài năm nữa sẽ rụng.', 'A late baby tooth; it will fall out later.') },
          { text: q('Răng vĩnh viễn, sẽ theo Nam suốt đời.', 'A grown-up tooth that Nam keeps for life.') },
          { text: q('Răng sữa bị đẩy lùi ra phía sau cùng.', 'A baby tooth pushed all the way back.') }
        ],
        answer: 1,
        reveal: q(
          'Chính xác! Răng hàm mọc lúc khoảng 6 tuổi là răng vĩnh viễn mọc thêm ở phía sau cùng. Nó theo ta suốt đời nên cần chải sạch ngay từ khi mới nhú.',
          'Spot on! The molar arriving around age 6 is a grown-up tooth growing in extra at the back. It stays for life, so brush it well right away.'
        )
      },
      explore: {
        intro: q(
          'Cung hàm đối xứng trái–phải và chia thành 4 góc bằng nhau (mỗi góc là 1/4). Hãy đoán trước có bao nhiêu răng vĩnh viễn mọc thay chỗ răng sữa, rồi tự bấm thay răng sữa và mọc thêm răng hàm phía sau.',
          'The mouth mirrors left to right and splits into 4 equal corners (1/4 each). Predict how many grown-up teeth replace baby teeth, then tap to replace a baby tooth and grow a back molar.'
        ),
        widget: 's3-baby-teeth/dental-arch',
        tasks: [
          { id: 'predict-replace', auto: true, text: q('Đoán trong 32 răng vĩnh viễn có bao nhiêu chiếc mọc thay đúng chỗ của răng sữa cũ.', 'Predict how many of the 32 grown-up teeth replace old baby teeth.') },
          { id: 'explore-arch', auto: true, text: q('Tô 1/4 cung hàm, bấm thay ít nhất 1 răng sữa (ô xanh lá) và mọc thêm 1 răng hàm phía sau (ô trống).', 'Shade 1/4 of the mouth, replace at least 1 baby tooth (green), and grow 1 extra back molar (empty slot).') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đếm răng nhanh nhờ 4 góc hàm bằng nhau', 'Counting teeth quickly with 4 equal corners'),
            items: [
              {
                svg: figQuarters(),
                alt: q('Miệng há to, hàm răng chia thành 4 góc bằng nhau; góc trên trái tô vàng, ghi 1/4.', 'An open mouth split into 4 equal corners; the upper left one is yellow and marked 1/4.'),
                text: q('Cung hàm đối xứng trái–phải, chia đều thành 4 góc (1/4).', 'The mouth mirrors left–right into 4 equal quarters (1/4).')
              },
              {
                svg: figCompareSets(),
                alt: q('Hai hàm răng cạnh nhau: răng sữa 4 × 5 = 20 chiếc; răng vĩnh viễn 4 × 8 = 32 chiếc.', 'Two sets side by side: 4 × 5 = 20 baby teeth; 4 × 8 = 32 grown-up teeth.'),
                text: q('Răng sữa có 20 chiếc; răng vĩnh viễn tối đa 32 chiếc.', '20 baby teeth; up to 32 grown-up teeth.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Mỗi bạn thay răng sớm muộn hơi khác nhau một chút.',
              'Children lose baby teeth at slightly different ages.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3bt-w1',
              type: 'mcq',
              prompt: q('Chị Thảo có 28 răng vĩnh viễn chia đều 4 góc. Một góc (1/4) có mấy răng?', 'Thao has 28 grown-up teeth in 4 equal corners. How many sit in 1/4?'),
              options: [
                { text: q('7 chiếc răng', '7 teeth'), correct: true, feedback: q('Chuẩn! 1/4 của 28 chiếc là 28 : 4 = 7 chiếc răng ở mỗi góc hàm.', 'Spot on! 1/4 of 28 teeth is 28 ÷ 4 = 7 teeth in each corner.') },
                { text: q('4 chiếc răng', '4 teeth'), feedback: q('4 là số góc hàm, không phải số răng trong một góc; lấy 28 : 4 = 7.', '4 is the number of corners, not teeth per corner; divide 28 ÷ 4 = 7.') },
                { text: q('14 chiếc răng', '14 teeth'), feedback: q('14 là một nửa (1/2) cung hàm gồm 2 góc; còn 1/4 là 1 góc (7 răng).', '14 is one half (1/2, two corners); one quarter (1/4) is 1 corner (7 teeth).') },
                { text: q('8 chiếc răng', '8 teeth'), feedback: q('4 × 8 = 32 (khi đã mọc đủ cả 4 răng khôn); với 28 răng thì 28 : 4 = 7.', '4 × 8 = 32 (with all 4 wisdom teeth); for 28 teeth, 28 ÷ 4 = 7.') }
              ],
              explain: q('Chia đều 28 chiếc răng vào 4 góc bằng nhau thì mỗi góc (1/4 cung hàm) có 28 : 4 = 7 chiếc.', 'Splitting 28 teeth evenly into 4 corners gives 28 ÷ 4 = 7 teeth per quarter.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Ba hình một góc hàm: 5 răng sữa, 4 × 5 = 20; 8 răng vĩnh viễn, 4 × 8 = 32; răng 6 tuổi nhú lên sau 5 răng sữa.', 'Three pictures of one corner: 5 baby teeth, 4 × 5 = 20; 8 grown-up teeth, 4 × 8 = 32; the age-6 molar coming up behind 5 baby teeth.')
        },
        keyPoints: [
          {
            svg: kpCorners(),
            alt: q('Hàm răng chia thành 4 góc bằng nhau, mỗi góc một màu.', 'The teeth split into 4 equal corners, each in its own colour.'),
            text: q('Cung hàm chia đều 4 góc.', 'Mouth splits into 4 equal corners.')
          },
          {
            svg: kpSets(),
            alt: q('Hàm răng sữa ghi 20, hàm răng vĩnh viễn ghi 32.', 'A baby set marked 20 and a grown-up set marked 32.'),
            text: q('20 răng sữa; 32 răng vĩnh viễn.', '20 baby teeth; 32 grown-up teeth.')
          },
          {
            svg: kpBrush(),
            alt: q('Bàn chải đang chải một hàng răng, tới tận răng hàm trong cùng.', 'A toothbrush cleaning a row of teeth, all the way to the back molar.'),
            text: q('Chải sạch đều cả 4 góc mỗi ngày.', 'Brush all 4 corners cleanly daily.')
          }
        ],
        links: [
          {
            lesson: 's3-digestion',
            note: q('Ôn lại vai trò của răng trong cơ quan tiêu hoá ở bài Tiêu hoá lớp 3.', 'Review how teeth start digestion in Science 3 Digestion.')
          },
          {
            lesson: 'm3-mul-div',
            note: q('Ôn lại bảng nhân 4 và phép chia đều trong Toán 3.', 'Review the 4 times table and equal sharing in Maths 3.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3bt-p1',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'So với bộ răng sữa đầy đủ (20 chiếc), bộ răng vĩnh viễn đầy đủ kể cả răng khôn (32 chiếc) thay đổi thế nào ở mỗi góc hàm?',
              'Compared with a full set of 20 baby teeth, how does each mouth corner change in a full set of 32 grown-up teeth (including wisdom teeth)?'
            ),
            options: [
              { text: q('Mỗi góc thêm 3 răng, cả hàm thêm 12.', 'Each corner gains 3 teeth, 12 in all.'), correct: true, feedback: q('Đúng rồi! Mỗi góc tăng từ 5 lên 8 răng (thêm 3 chiếc), cả 4 góc thêm 4 × 3 = 12 chiếc.', 'Right! Each corner grows from 5 to 8 teeth (3 extra), adding 4 × 3 = 12 teeth total.') },
              { text: q('Mỗi góc vẫn 5 răng, nhưng răng to hơn.', 'Each corner keeps 5 teeth, only bigger.'), feedback: q('Ngoài việc thay 20 răng sữa, hàm còn mọc thêm 12 răng hàm ở phía sau (3 chiếc mỗi góc).', 'Besides replacing 20 baby teeth, the jaw grows 12 extra back molars (3 per corner).') },
              { text: q('Chỉ hàm dưới thêm 6 răng, hàm trên không.', 'Only the lower jaw gains 6; the upper none.'), feedback: q('Cả hàm trên và hàm dưới đều mọc thêm như nhau: mỗi hàm thêm 6 chiếc (3 trái, 3 phải).', 'Both upper and lower jaws grow extra teeth equally: 6 more in each jaw.') },
              { text: q('Mỗi góc bớt 2 răng cho răng mới đủ chỗ.', 'Each corner loses 2 teeth to make room.'), feedback: q('Khi bé lớn lên xương hàm cũng lớn theo nên chứa được nhiều răng hơn (từ 5 lên 8 mỗi góc).', 'As children grow, the jaw grows larger too, fitting more teeth (from 5 up to 8 per corner).') }
            ],
            explain: q('Mỗi góc hàm tăng từ 5 lên 8 chiếc (thêm 3 chiếc), cả 4 góc thêm 4 × 3 = 12 chiếc.', 'Each corner grows from 5 to 8 teeth (3 more), adding 4 × 3 = 12 teeth overall.')
          },
          {
            id: 's3bt-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Bé Bo 7 tuổi còn đủ 20 răng sữa. Mỗi góc hàm của Bo vừa mọc 1 răng hàm 6 tuổi. Miệng Bo đang có mấy chiếc răng?', 'Bo is 7 and still has all 20 baby teeth. One six-year molar has just come up in each corner of his mouth. How many teeth does Bo have now?'),
            answer: 24,
            unit: q('răng', 'teeth'),
            wrongFeedback: q('Răng hàm 6 tuổi mọc thêm, không làm rụng răng sữa nào. Miệng có mấy góc thì mọc thêm mấy chiếc, con cộng lại nhé.', 'Six-year molars are extra; no baby tooth falls out. Count one for each corner, then add.'),
            explain: q('4 răng hàm 6 tuổi mọc thêm ở phía sau 20 răng sữa đang có: 20 + 4 = 24 chiếc răng.', 'The 4 six-year molars grow behind the 20 baby teeth: 20 + 4 = 24 teeth.')
          },
          {
            id: 's3bt-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Mai 8 tuổi có hai răng cửa to hơn mấy răng bên cạnh. Mai lo: "Hai răng này mọc hỏng rồi!" Mai nhầm ở đâu?', 'Mai, 8, has two front teeth bigger than the teeth beside them. She worries, "These two grew wrong!" What is her mistake?'),
            options: [
              { text: q('Đó là răng vĩnh viễn, cạnh răng sữa nhỏ hơn.', 'They are grown-up teeth beside baby teeth.'), correct: true, feedback: q('Đúng rồi! Răng vĩnh viễn thường to hơn răng sữa.', 'Right! Grown-up teeth are usually bigger than baby teeth.') },
              { text: q('Đó là răng sữa mọc muộn nên to hơn hẳn.', 'They are late baby teeth, so they are bigger.'), feedback: q('Khoảng 8 tuổi, răng cửa thường đã thay rồi.', 'By about age 8, the front teeth have usually changed.') },
              { text: q('Đó là răng hàm 6 tuổi mọc ra phía trước.', 'They are six-year molars growing in front.'), feedback: q('Răng hàm 6 tuổi mọc ở phía sau cùng.', 'Six-year molars grow at the very back.') },
              { text: q('Đó là răng sữa cứ lớn dần lên theo tuổi.', 'They are baby teeth that grow with age.'), feedback: q('Răng đã mọc xong thì không to thêm.', 'A tooth does not get bigger once it is in.') }
            ],
            explain: q('Đang tuổi thay răng, răng to và răng nhỏ đứng cạnh nhau là chuyện thường gặp.', 'While teeth are changing, big and small teeth side by side are common.')
          },
          {
            id: 's3bt-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Bốn góc hàm vẽ từng chiếc răng; góc dưới trái có hai ô nét đứt.', 'Four mouth corners drawn tooth by tooth; the lower left has two dashed gaps.')
            },
            prompt: q('Nhìn 4 góc hàm của bé Hoa. Ô nét đứt là răng vừa rụng, chưa mọc răng mới. Bé Hoa còn mấy chiếc răng?', 'Look at Hoa’s 4 mouth corners. A dashed outline is a tooth that just fell out, with no new one yet. How many teeth does Hoa have now?'),
            options: [
              { text: q('18 chiếc răng', '18 teeth'), correct: true, feedback: q('Đúng rồi! 3 × 5 = 15 chiếc ở 3 góc đủ, cộng thêm 3 chiếc ở góc dưới trái được 18 chiếc (hoặc 20 − 2 = 18).', 'Correct! 3 × 5 = 15 teeth in three corners plus 3 in the lower left makes 18 teeth (or 20 − 2 = 18).') },
              { text: q('15 chiếc răng', '15 teeth'), feedback: q('Con đừng quên cộng thêm 3 chiếc răng vẫn đang còn ở góc dưới trái nhé: 15 + 3 = 18.', 'Do not forget to add the 3 teeth still sitting in the lower-left corner: 15 + 3 = 18.') },
              { text: q('20 chiếc răng', '20 teeth'), feedback: q('Khi đang thay răng, hai chiếc răng sữa vừa rụng chưa mọc răng mới nên số răng giảm đi 2 chiếc còn 18.', 'While losing baby teeth, 2 teeth fell out before new ones arrived, leaving 20 − 2 = 18.') },
              { text: q('16 chiếc răng', '16 teeth'), feedback: q('Trên sơ đồ góc dưới phải vẫn còn đủ 5 răng, chỉ góc dưới trái rụng 2 răng nên còn 20 − 2 = 18.', 'The chart shows the lower-right corner still has all 5 teeth; only 2 fell out on the left, leaving 18.') }
            ],
            explain: q('Tính theo 4 góc: 3 × 5 + 3 = 18 chiếc răng (hoặc lấy 20 − 2 = 18 chiếc).', 'Counting by corners: 3 × 5 + 3 = 18 teeth (or 20 − 2 = 18 teeth).')
          },
          {
            id: 's3bt-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao dù biết răng sữa sẽ rụng để thay răng vĩnh viễn, ta vẫn phải chải răng sữa thật kĩ mỗi ngày?',
              'Even though baby teeth will fall out for grown-up teeth, why should we still brush baby teeth well every day?'
            ),
            options: [
              { text: q('Để nhai tốt, không đau, răng mới mọc khoẻ.', 'To chew well, avoid pain and help new teeth.'), correct: true, feedback: q('Chuẩn xác! Răng sữa khoẻ giúp bé ăn ngon, nói rõ và giữ chỗ sạch sẽ cho răng vĩnh viễn mọc đều.', 'Spot on! Healthy baby teeth help children eat, speak clearly, and keep clean space for grown-up teeth.') },
              { text: q('Chỉ để thơm miệng, răng sữa sâu không hại gì.', 'Only for fresh breath; decay does no harm.'), feedback: q('Răng sữa sâu gây đau, khó nhai và có thể hại mầm răng vĩnh viễn bên dưới.', 'Decayed baby teeth hurt, make chewing hard, and can harm the grown-up tooth below.') },
              { text: q('Vì không chải thì răng 6 tuổi không mọc.', 'Without brushing, age-6 molars will not grow.'), feedback: q('Răng hàm 6 tuổi vẫn mọc phía sau, nhưng vi khuẩn sâu răng sữa có thể lan sang làm sâu cả răng mới mọc.', 'Six-year molars still come in, yet bacteria from decayed baby teeth can spread to them and harm growing teeth.') },
              { text: q('Để răng sữa ở lại mãi, không bao giờ rụng.', 'So the baby teeth stay and never fall out.'), feedback: q('Răng sữa sạch vẫn rụng đúng lúc để răng vĩnh viễn mọc lên.', 'Clean baby teeth still fall out on time for grown-up teeth.') }
            ],
            explain: q('Răng sữa bị sâu gây đau nhức, khó nhai và có thể ảnh hưởng mầm răng vĩnh viễn nằm ngay bên dưới.', 'Decayed baby teeth cause pain, trouble chewing, and can harm the permanent teeth developing underneath.')
          },
          {
            id: 's3bt-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Răng cửa sữa của Lan mới hơi lung lay, nhưng răng vĩnh viễn đã nhú lên ngay phía sau, mọc lệch thành hai hàng. Lan nên làm gì?',
              'Lan’s baby front tooth is only a little loose, but the grown-up tooth has already come up behind it, making two rows. What should Lan do?'
            ),
            options: [
              { text: q('Kệ nó, răng sữa đằng nào cũng tự rụng.', 'Leave it; the baby tooth will fall out.'), feedback: q('Răng sữa chưa rụng có thể làm răng mới mọc lệch mãi; nên đi khám.', 'A baby tooth that stays can keep the new tooth crooked; get it checked.') },
              { text: q('Báo bố mẹ để đưa đi khám nha sĩ sớm.', 'Tell parents and see a dentist soon.'), correct: true, feedback: q('Đúng rồi! Nha sĩ xem có cần nhổ răng sữa để răng mới mọc thẳng.', 'Right! The dentist checks whether the baby tooth should come out so the new one grows straight.') },
              { text: q('Uống nhiều sữa cho răng mới tự thẳng ra.', 'Drink more milk to straighten the new tooth.'), feedback: q('Sữa tốt cho răng, nhưng không làm răng đang lệch thẳng lại.', 'Milk is good for teeth, but it cannot straighten a crooked one.') },
              { text: q('Thôi chải chỗ đó cho đỡ đau, đỡ chảy máu.', 'Stop brushing there to avoid pain and blood.'), feedback: q('Không chải thì chỗ đó dễ sâu và viêm lợi hơn.', 'Not brushing there makes decay and sore gums more likely.') }
            ],
            explain: q('Răng vĩnh viễn mọc lên đẩy răng sữa rụng. Nếu răng sữa chưa rụng mà răng mới đã mọc lệch, cần nha sĩ xem.', 'A growing grown-up tooth pushes the baby tooth out. If the new one comes in crooked before that, a dentist should check.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng hiểu biết về răng sữa, răng vĩnh viễn và cách chia 4 góc hàm vào chăm sóc răng hằng ngày.', 'Apply what you learned about baby teeth, grown-up teeth, and 4-corner brushing to everyday care.'),
        questions: [
          {
            id: 's3bt-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giờ ra chơi, Khoa ngã, mẻ một góc răng cửa vĩnh viễn. Khoa nên làm gì?', 'At break, Khoa falls and chips a grown-up front tooth. What should Khoa do?'),
            options: [
              { text: q('Báo cô giáo ngay để được đi khám răng.', 'Tell a teacher at once and see a dentist.'), correct: true, feedback: q('Đúng rồi! Nha sĩ xem sớm thì dễ giữ răng hơn.', 'Right! Seen early, the tooth is easier to save.') },
              { text: q('Lau miệng rồi ngồi chờ cho hết ê răng.', 'Wipe it and wait until the ache stops.'), feedback: q('Hết ê không có nghĩa là răng đã ổn.', 'No ache does not mean the tooth is fine.') },
              { text: q('Chơi tiếp, vì chỗ mẻ không đau lắm.', 'Keep playing, since it hardly hurts.'), feedback: q('Không đau vẫn cần nha sĩ kiểm tra.', 'Even without pain, a dentist must check it.') },
              { text: q('Đợi tối về nhà mới kể cho bố mẹ nghe.', 'Wait and tell parents at home tonight.'), feedback: q('Kể với bố mẹ là đúng, nhưng đừng đợi. Báo cô ngay để được khám sớm.', 'Telling your parents is right, but do not wait. Tell the teacher now so it is seen early.') }
            ],
            explain: q('Răng bị mẻ hay va đập mạnh thì báo người lớn ngay và đi nha sĩ sớm.', 'For a chipped or knocked tooth, tell an adult at once and see a dentist soon.')
          },
          {
            id: 's3bt-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Minh 7 tuổi thấy một chiếc răng cửa ở hàm dưới bắt đầu lung lay nhẹ, nhưng không bị ngã hay va đập. Điều này có bình thường không và vì sao?',
              'Seven-year-old Minh notices a lower front tooth feeling slightly loose with no bump or fall. Is this normal, and why?'
            ),
            options: [
              { text: q('Bình thường, răng sữa sắp được thay mới.', 'Normal: a grown-up tooth will replace it.'), correct: true, feedback: q('Đúng rồi! Khoảng 6–7 tuổi các răng cửa sữa thường lung lay tự nhiên để thay bằng răng vĩnh viễn.', 'Right! Around ages 6–7 baby front teeth naturally loosen to be replaced by grown-up teeth.') },
              { text: q('Bất thường, hết tiểu học mới thay răng.', 'Not normal: teeth change after primary school.'), feedback: q('Trẻ em thường bắt đầu thay răng cửa sữa từ khoảng 6 tuổi, hoàn toàn bình thường.', 'Children commonly start losing baby front teeth around age 6, which is completely normal.') },
              { text: q('Bất thường, răng đó là răng vĩnh viễn rồi.', 'Not normal: that is already a grown-up tooth.'), feedback: q('Ở tuổi 7, răng cửa lung lay tự nhiên chính là răng sữa đang đến lúc thay răng vĩnh viễn.', 'At age 7, a naturally loosening front tooth is a baby tooth making way for a grown-up tooth.') },
              { text: q('Bình thường, nhưng chỗ đó sẽ trống mãi.', 'Normal, but the gap stays empty forever.'), feedback: q('Bên dưới chiếc răng sữa đã có sẵn mầm răng vĩnh viễn chờ mọc lên thay vào đúng chỗ đó.', 'A permanent tooth sits right underneath, ready to grow into that exact spot.') }
            ],
            explain: q('Răng cửa sữa lung lay tự nhiên khoảng 6–7 tuổi là bình thường để răng vĩnh viễn mọc lên thay thế.', 'A baby front tooth naturally loosening around ages 6–7 is normal as the permanent tooth pushes in.')
          },
          {
            id: 's3bt-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Buổi tối, Hùng ăn kẹo dẻo và uống sữa xong thì buồn ngủ, định đi ngủ luôn. Cách nào tốt nhất cho răng của Hùng?', 'At night, after chewy candy and milk, Hung feels sleepy and wants to go straight to bed. What is best for his teeth?'),
            options: [
              { text: q('Chải kĩ ngay tối nay rồi mới đi ngủ.', 'Brush well tonight, then go to sleep.'), correct: true, feedback: q('Chuẩn! Đường kẹo và sữa đọng qua đêm rất dễ gây sâu răng; chải sạch ngay buổi tối mới bảo vệ răng tốt.', 'Spot on! Candy and milk left overnight quickly cause decay; brushing tonight keeps teeth safe.') },
              { text: q('Sáng mai chải lâu gấp đôi để bù lại.', 'Brush twice as long tomorrow morning.'), feedback: q('Chải bù sáng mai không ngăn được vi khuẩn làm hại răng suốt cả đêm nay.', 'Brushing longer tomorrow cannot stop bacteria from harming teeth all night long.') },
              { text: q('Súc miệng bằng nước lọc là đủ sạch.', 'Rinsing with plain water is enough.'), feedback: q('Nước lọc không lấy hết kẹo dẻo bám trong kẽ răng và rãnh răng hàm; cần chải bằng bàn chải.', 'Plain water cannot remove sticky candy from tooth grooves; use a toothbrush.') },
              { text: q('Chải nhanh mấy răng cửa rồi đi ngủ.', 'Brush the front teeth fast, then sleep.'), feedback: q('Kẹo dẻo bám nhiều nhất ở mặt nhai răng hàm phía sau nên phải chải đều đủ cả 4 góc hàm.', 'Chewy candy sticks most to back molars, so brush all 4 corners evenly.') }
            ],
            explain: q('Cần chải sạch đều cả 4 góc hàm trước khi đi ngủ, nhất là sau khi ăn đồ ngọt hoặc uống sữa.', 'Always brush all 4 mouth corners cleanly before bed, especially after sweets or milk.')
          },
          {
            id: 's3bt-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Anh Tuấn 12 tuổi bị sâu một răng hàm vĩnh viễn. Anh nói: "Nhổ đi là xong, răng khác sẽ mọc lên." Con khuyên anh thế nào?', 'Tuan, 12, has decay in a grown-up molar. He says, "Just pull it out, another will grow." What do you tell him?'),
            points: [
              q('Răng vĩnh viễn mất thì không mọc lại.', 'A lost grown-up tooth does not grow back.'),
              q('Đi nha sĩ chữa sớm để giữ răng.', 'See a dentist early to save the tooth.'),
              q('Chải răng kĩ sáng và tối.', 'Brush well morning and night.')
            ],
            model: q('Anh ơi, răng vĩnh viễn nhổ rồi không mọc lại đâu. Anh nhờ bố mẹ đưa đi nha sĩ chữa sớm và chải răng kĩ sáng, tối nhé.', 'A grown-up tooth will not grow back once it is pulled. Ask our parents to take you to a dentist soon, and brush well morning and night.'),
            explain: q('Răng vĩnh viễn chỉ mọc một lần nên cần chữa sớm và giữ sạch.', 'Grown-up teeth grow only once, so treat them early and keep them clean.')
          }
        ],
        mission: q(
          'Tối nay trước khi đi ngủ, con thử soi gương và chải răng theo đúng 4 góc hàm (trên trái, trên phải, dưới trái, dưới phải), nhớ đưa bàn chải tới tận chiếc răng hàm trong cùng nhé!',
          'Tonight before bed, look in the mirror and brush all 4 mouth corners one by one (upper left, upper right, lower left, lower right), reaching all the way to the back molars!'
        )
      },
      review: {
        cards: [
          { id: 's3bt-r1', front: q('Bộ răng sữa đầy đủ có bao nhiêu chiếc và mỗi góc hàm (1/4) có mấy chiếc?', 'How many teeth are in a full baby set, and how many in each quarter (1/4)?'), back: q('20 chiếc răng sữa, chia đều cho 4 góc hàm nên mỗi góc có 5 chiếc (4 × 5 = 20).', '20 baby teeth split evenly into 4 corners, so each quarter has 5 teeth (4 × 5 = 20).') },
          { id: 's3bt-r2', front: q('Bộ răng vĩnh viễn đầy đủ (kể cả răng khôn) có bao nhiêu chiếc?', 'How many teeth are in a full grown-up set (including wisdom teeth)?'), back: q('Thường tối đa 32 chiếc (4 × 8 = 32), nhiều hơn bộ răng sữa 12 chiếc.', 'Usually up to 32 teeth (4 × 8 = 32), which is 12 more than baby teeth.') },
          { id: 's3bt-r3', front: q('Răng hàm mọc lúc khoảng 6 tuổi có thay thế răng sữa nào không?', 'Does the molar growing around age 6 replace a baby tooth?'), back: q('Không. Nó là răng vĩnh viễn mọc thêm ở phía sau dãy răng sữa và không thay nữa.', 'No. It is a grown-up tooth growing behind the baby teeth and is never replaced.') },
          { id: 's3bt-r4', front: q('Vì sao vẫn cần chải sạch răng sữa dù sau này chúng sẽ rụng?', 'Why should we still brush baby teeth well even though they fall out?'), back: q('Răng sữa sâu gây đau nhức, khó ăn và có thể ảnh hưởng mầm răng vĩnh viễn bên dưới.', 'Decayed baby teeth cause pain, trouble eating, and can harm the grown-up teeth underneath.') },
          { id: 's3bt-r5', front: q('Nếu một chiếc răng vĩnh viễn bị mất đi thì có mọc lại chiếc mới không?', 'If a grown-up tooth is lost, will a new one grow back?'), back: q('Không, răng vĩnh viễn mất đi sẽ không tự mọc lại nên cần giữ sạch suốt đời.', 'No, a lost grown-up tooth will not grow back, so it needs lifelong care.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
