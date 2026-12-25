/* m9-reducible-eq — Phương trình quy về phương trình bậc nhất một ẩn (Toán 9, Chương II).
 * v2: thuật ngữ và thứ tự ý đối chiếu sách Toán 9 tập một (phương trình tích, ĐKXĐ, 4 bước khử mẫu). Mọi phương trình, hình, số liệu là tự đặt.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', PURPLE = '#6d28d9', GREY = '#94a3b8', CH = 14.3;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, anchor) { return S.t(Math.round(x * 10) / 10, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function path(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '"' + (more || '') + '/>'; }
  function rect(cls, x, y, w, h, fill, line, more) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"' + (more || '') + '/>'; }
  /** A number line; g = { o: x of 0, u: units for 1 }. Holes are banned numbers, dots are roots. */
  function axis(y) { return path('M16,' + y + ' H384 M374,' + (y - 6) + ' L384,' + y + ' L374,' + (y + 6), GREY, 3); }
  function hole(g, v, y) { return '<circle class="hole" cx="' + (g.o + g.u * v) + '" cy="' + y + '" r="8" fill="#ffffff" stroke="' + RED + '" stroke-width="3.5"/>'; }
  function dot(g, v, y) { return '<circle class="root" cx="' + (g.o + g.u * v) + '" cy="' + y + '" r="8" fill="' + GREEN + '"/>'; }
  /** Equation with real fraction bars, centred at 200; y = the bar. */
  function eqn(parts, y) {
    var wide = parts.map(function (p) { return CH * (typeof p === 'string' ? p.length : Math.max(p[0].length, p[1].length)); });
    var x = 200 - (wide.reduce(function (a, b) { return a + b; }, 0) + 13 * (parts.length - 1)) / 2;
    return parts.map(function (p, i) {
      var mid = x + wide[i] / 2, a = mid - wide[i] / 2, b = mid + wide[i] / 2;
      x += wide[i] + 13;
      return typeof p === 'string' ? same(mid, y + 9, p) : same(mid, y - 11, p[0]) + path('M' + a.toFixed(1) + ',' + y + ' H' + b.toFixed(1)) + same(mid, y + 25, p[1]);
    }).join('');
  }

  /* Hook: a lemonade stall; the price is still a question */
  function cup(x, y) { return '<path class="cup" d="M' + x + ',' + y + ' h26 l-4,36 h-18 z" fill="#fef08a" stroke="#a16207" stroke-width="2.5"/>' + path('M' + (x + 15) + ',' + y + ' l8,-16', '#166534', 3.5); }
  var awning = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<path d="M' + (32 + 48 * i) + ',20 h48 v26 a24,24 0 0 1 -48,0 z" fill="' + (i % 2 ? '#ffffff' : '#fca5a5') + '" stroke="#991b1b" stroke-width="2.5"/>'; }).join('');
  var picStall = card(awning + path('M42,62 V150 M358,62 V150', '#92400e', 6) + rect('table', 24, 150, 352, 22, '#d6a77a', '#92400e') +
    cup(66, 113) + cup(106, 113) + cup(146, 113) + rect('sign', 200, 82, 140, 62, '#ffffff', INK, ' rx="8"') + lab(270, 108, 'giá x', 'price x', RED) +
    lab(200, 204, 'bán được 60 − 3x ly', '60 − 3x glasses sold', BLUE), 246);

  /* Product: a rectangle whose area is 0 */
  var picZero = card(rect('box', 28, 50, 96, 76, '#bfdbfe', BLUE) + same(76, 40, 'A') + same(143, 95, 'B') +
    path('M178,126 H274', BLUE, 6) + same(226, 108, 'B = 0') + path('M338,50 V126', BLUE, 6) + same(338, 40, 'A = 0') +
    same(78, 162, 'A · B > 0') + same(284, 162, 'A · B = 0', RED), 182);
  var picSplit = card(rect('top', 44, 16, 312, 46, '#ffffff', PURPLE, ' rx="10"') + same(200, 47, '(x + 9)(4x − 2) = 0', PURPLE) + S.arrow(140, 66, 100, 98, GREY, 4) + S.arrow(260, 66, 300, 98, GREY, 4) +
    lab(200, 96, 'hoặc', 'or') + same(98, 128, 'x + 9 = 0') + same(302, 128, '4x − 2 = 0') + rect('leaf', 34, 146, 128, 44, '#dcfce7', GREEN, ' rx="10"') + rect('leaf', 238, 146, 128, 44, '#dcfce7', GREEN, ' rx="10"') +
    same(98, 176, 'x = −9', GREEN) + same(302, 176, 'x = 1/2', GREEN), 206);
  var L = { o: 80, u: 30 };
  var picLost = card(same(200, 34, 'x² = 8x') + lab(200, 74, '✗ chia cho x', '✗ divide by x', RED) + axis(122) + dot(L, 8, 122) + '<circle class="lost" cx="80" cy="122" r="8" fill="#ffffff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="4 4"/>' + same(80, 154, '0', RED) + same(320, 154, '8', GREEN) +
    same(200, 196, '✓ x(x − 8) = 0', GREEN) + axis(222) + dot(L, 0, 222) + dot(L, 8, 222) + same(80, 254, '0', GREEN) + same(320, 254, '8', GREEN), 270);

  /* Fractions: one worked example, 3/(x − 2) + 2/(x + 2) = 37/(x² − 4) */
  var EX = [['3', 'x − 2'], '+', ['2', 'x + 2'], '=', ['37', 'x² − 4']];
  var N = { o: 200, u: 40 }, M = { o: 130, u: 26 };
  var picBan = card(eqn(EX, 50) + axis(130) + hole(N, -2, 130) + hole(N, 2, 130) + same(120, 164, 'x ≠ −2', RED) + same(280, 164, 'x ≠ 2', RED), 184);
  var picClear = card(eqn(EX, 50) + S.arrow(100, 90, 100, 136, PURPLE, 4) + lab(122, 108, 'nhân với x² − 4', 'multiply by x² − 4', PURPLE, 'start') + rect('line', 20, 146, 360, 46, '#ffffff', PURPLE, ' rx="10"') + same(200, 177, '3(x + 2) + 2(x − 2) = 37', PURPLE), 208);
  var B = 9, bar = '';
  for (var i = 0; i < 5; i++) bar += rect('unit', 33 + 7 * B * i, 60, 7 * B, 46, '#ddd6fe', PURPLE) + same(33 + 7 * B * (i + 0.5), 91, 'x', PURPLE);
  var picBar = card(same(200, 34, '5x + 2 = 37') + bar + rect('two', 33 + 35 * B, 60, 2 * B, 46, '#fde68a', '#92400e') + same(33 + 36 * B, 50, '2', '#92400e') + rect('sum', 33, 114, 37 * B, 46, '#ffffff', INK) + same(200, 145, '37') + same(200, 192, 'x = 7', GREEN), 208);
  var picBack = card(same(200, 34, 'x = 7', GREEN) + axis(90) + hole(M, -2, 90) + hole(M, 2, 90) + dot(M, 7, 90) + same(78, 124, '−2', RED) + same(182, 124, '2', RED) + same(312, 124, '7 ✓', GREEN) + same(200, 172, '37/45 = 37/45', GREEN), 192);
  /** Scales: a beam on a stand, turned by deg (the right side goes down). */
  function scales(cx, a, b, deg) {
    var r = deg * Math.PI / 180, dx = 58 * Math.cos(r), dy = 58 * Math.sin(r), y = 120, f = function (v) { return +v.toFixed(1); };
    function pan(x, py, s) { return rect('load', f(x - 21), f(py - 44), 42, 40, '#ffffff', INK, ' rx="6"') + same(x, f(py - 16), s); }
    return path('M' + f(cx - dx) + ',' + f(y - dy) + ' L' + f(cx + dx) + ',' + f(y + dy), '#92400e', 6) + '<polygon points="' + cx + ',' + (y + 4) + ' ' + (cx - 20) + ',160 ' + (cx + 20) + ',160" fill="#d6a77a" stroke="#92400e" stroke-width="2.5"/>' + pan(cx - dx + 8, y - dy, a) + pan(cx + dx - 8, y + dy, b);
  }
  var picTimes0 = card(scales(94, '5', '8', 11) + S.arrow(176, 120, 226, 120, RED, 5) + same(200, 100, '· 0', RED) + scales(308, '0', '0', 0) + same(94, 192, '5 ≠ 8') + same(308, 192, '0 = 0', RED), 210);

  /* Summary: four boxes, what to do is written beside the arrows */
  function box(y, vi, en, color) { return rect('step', 14, y, 372, 60, '#ffffff', color, ' rx="12"') + lab(200, y + 26, vi, en, color); }
  function down(y, vi, en) { return S.arrow(46, y + 6, 46, y + 50, GREY, 5) + lab(76, y + 24, vi, en, INK, 'start'); }
  var picMap = card(box(8, 'Có ẩn ở mẫu', 'x in a denominator', BLUE) + down(68, 'ghi ĐKXĐ, khử mẫu', 'state domain, clear') + box(124, 'Tích hoặc bậc nhất', 'Product or linear', PURPLE) + down(184, 'giải từng nhân tử', 'solve each factor') +
    box(240, 'Các số tìm được', 'Numbers found', '#92400e') + down(300, 'bỏ số ngoài ĐKXĐ', 'drop banned numbers') + box(356, 'Nghiệm của đề', 'Roots of the original', GREEN), 426);

  /* Question pictures */
  var small = '';
  for (var k = 0; k < 9; k++) small += rect('small', 226 + 52 * (k % 3), 40 + 52 * Math.floor(k / 3), 40, 40, '#fde68a', '#92400e');
  var picSquares = card(small + rect('big', 26, 40, 120, 120, '#bfdbfe', BLUE) + same(86, 190, 'x + 4', BLUE) + same(186, 108, '=') + same(246, 214, 'x', '#92400e') + path('M226,190 H266 M226,185 V195 M266,185 V195', '#92400e', 2.5), 230);
  function boat(x, y, dir) { return '<path class="boat" d="M' + (x - 24) + ',' + y + ' h48 l' + (dir > 0 ? '-8,14 h-32 l-8,-14' : '-8,14 h-32 l-8,-14') + ' z" fill="#fca5a5" stroke="#991b1b" stroke-width="2.5"/>' + rect('cabin', x - 12, y - 14, 20, 14, '#ffffff', '#991b1b'); }
  var picBoat = card('<rect x="0" y="57" width="400" height="167" fill="#dbeafe"/>' + lab(126, 26, 'nước chảy 3 km/h', 'current 3 km/h', BLUE) + S.arrow(256, 22, 320, 22, BLUE, 5) +
    boat(50, 88, 1) + S.arrow(84, 96, 354, 96, GREEN, 5) + lab(219, 80, 'xuôi 36 km', 'downstream 36 km', GREEN).replace(/y="104"/, 'y="124"') + boat(350, 172, -1) + S.arrow(316, 180, 136, 180, RED, 5) + lab(226, 164, 'ngược 24 km', 'upstream 24 km', RED).replace(/y="188"/, 'y="208"'), 224);
  function bottle(x, y, a) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><rect x="-16" y="-7" width="26" height="14" rx="4" fill="#fecaca" stroke="#991b1b" stroke-width="2"/><rect x="10" y="-3" width="8" height="6" fill="#991b1b" stroke="#991b1b" stroke-width="1"/></g>'; }
  var picLake = card('<ellipse cx="200" cy="82" rx="176" ry="62" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>' + bottle(90, 74, 20) + bottle(160, 52, -30) + bottle(222, 100, 15) + bottle(300, 70, -15) + bottle(140, 112, 40) + bottle(262, 48, 60) +
    rect('money', 60, 160, 280, 58, '#dcfce7', GREEN, ' rx="10"') + lab(200, 185, 'có 160 triệu đồng', '160 million dong', GREEN), 232);

  KL.registerLesson({
    id: 'm9-reducible-eq',
    version: 2,
    minutes: 35,
    summary: q('Vì sao chia hai vế cho x có thể làm mất nghiệm, còn khử mẫu lại có thể sinh nghiệm giả?', 'Why can dividing by x lose a root, while clearing denominators can create a fake one?'),
    terms: [
      { vi: 'phương trình tích', en: 'product equation', note: q('Phương trình có dạng (ax + b)(cx + d) = 0. Con cho từng nhân tử bằng 0 để giải.', 'An equation of the form (ax + b)(cx + d) = 0. Set each factor to 0 to solve it.') },
      { vi: 'phương trình chứa ẩn ở mẫu', en: 'rational equation', note: q('Phương trình có x nằm dưới ít nhất một dấu gạch phân số.', 'An equation with x in at least one denominator.') },
      { vi: 'điều kiện xác định (ĐKXĐ)', en: 'domain', note: q('Điều kiện của x để mọi mẫu trong phương trình đều khác 0.', 'The condition on x that keeps every denominator away from 0.') },
      { vi: 'khử mẫu', en: 'clearing denominators', note: q('Quy đồng hai vế rồi bỏ mẫu chung. Bước này có thể sinh ra số không phải nghiệm của đề.', 'Write both sides over a common denominator, then drop it. This step can bring in numbers that are not roots of the original.') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phương trình quy về bậc nhất', en: 'Equations that reduce to linear' }, url: 'https://www.youtube.com/watch?v=rduoKFhA9PM' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Phương trình tích, ẩn ở mẫu', en: 'Product and fractional equations' }, url: 'https://www.youtube.com/watch?v=uJG8apUBFHQ' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 4 Chương II', en: 'Lesson 4, Chapter II' }, url: 'https://www.youtube.com/watch?v=Q19XxoVc5LE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Zero product property & factoring equations (tiếng Anh)', 'Zero product property & factoring equations (English)'), url: search('zero product property solving factored equations algebra') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Rational equations and extraneous solutions (tiếng Anh)', 'Rational equations and extraneous solutions (English)'), url: search('solving rational equations extraneous solutions algebra') }
    ],

    steps: {
      hook: {
        scenario: q('Giả sử quán trà chanh bán x nghìn đồng một ly thì mỗi buổi bán được 60 − 3x ly. Giá càng cao, khách mua càng ít.', 'Suppose a lemonade stall charges x thousand dong a glass and then sells 60 − 3x glasses a session. The higher the price, the fewer people buy.'),
        figure: { svg: picStall, alt: q('Quầy trà chanh có ba ly, biển ghi giá x, bên dưới ghi bán được 60 − 3x ly.', 'A lemonade stall with three glasses, a sign saying price x, and below it 60 − 3x glasses sold.') },
        prompt: q('Có mấy mức giá khiến quán không thu được đồng nào?', 'How many prices make the stall take in no money at all?'),
        options: [
          { text: q('Chỉ một, là khi phát miễn phí', 'Just one, when it is free') },
          { text: q('Có đúng hai mức giá như vậy', 'Yes, exactly two prices') },
          { text: q('Không có mức giá nào như vậy', 'None, whatever the price') }
        ],
        answer: 1,
        reveal: q('Tiền thu là x(60 − 3x). Giá 0 đồng thì không thu gì. Giá 20 nghìn đồng thì bán được 60 − 60 = 0 ly, cũng không thu gì. Tích bằng 0 khi một trong hai thừa số bằng 0, nên đừng quên thừa số nào.', 'The takings are x(60 − 3x). At price 0 nothing comes in. At 20 thousand dong the stall sells 60 − 60 = 0 glasses, so again nothing comes in. A product is 0 when either factor is 0, so do not forget one of them.')
      },
      explore: {
        intro: q('Ở **Số bị cấm**, con tìm những số làm mẫu bằng 0. Ở **Giữ hay loại**, con xét từng số tìm được sau khi khử mẫu có là nghiệm của đề không. Mỗi câu chỉ tính lần chọn đầu tiên.', 'In **Banned numbers**, find the numbers that make a denominator 0. In **Keep or drop**, decide which numbers found after clearing denominators are roots of the original. Only the first choice counts.'),
        widget: 'm9-reducible-eq/root-check',
        tasks: [
          { id: 'find-bad', auto: true, text: q('Mở Số bị cấm. Chọn đúng ngay lần đầu ở 4 phương trình khác nhau.', 'Open Banned numbers. Choose right the first time in 4 different equations.') },
          { id: 'find-root', auto: true, text: q('Mở Giữ hay loại. Chọn đúng ngay lần đầu ở 4 phương trình khác nhau.', 'Open Keep or drop. Choose right the first time in 4 different equations.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phương trình tích', 'Product equations'),
            items: [
              { svg: picZero, alt: q('Hình chữ nhật cạnh A và B có diện tích. Khi A bằng 0 hoặc B bằng 0, hình chỉ còn một đoạn thẳng.', 'A rectangle with sides A and B has area. When A is 0 or B is 0, only a line segment is left.'), text: q('Hình chữ nhật chỉ hết diện tích khi có cạnh dài 0. Tích cũng chỉ bằng 0 khi có thừa số bằng 0.', 'A rectangle has no area only when a side is 0. A product is the same: to be 0, it needs a factor equal to 0.') },
              { svg: picSplit, alt: q('(x + 9)(4x − 2) = 0 tách thành x + 9 = 0 hoặc 4x − 2 = 0, cho x = −9 và x = 1/2.', '(x + 9)(4x − 2) = 0 splits into x + 9 = 0 or 4x − 2 = 0, giving x = −9 and x = 1/2.'), text: q('Phương trình (ax + b)(cx + d) = 0 tách thành hai phương trình bậc nhất. Con lấy tất cả nghiệm của cả hai.', 'The equation (ax + b)(cx + d) = 0 splits into two linear equations. Take all the roots of both.') },
              { svg: picLost, alt: q('Phương trình x² = 8x. Chia cho x chỉ còn nghiệm 8, mất nghiệm 0. Đưa về x(x − 8) = 0 thì đủ cả 0 và 8.', 'The equation x² = 8x. Dividing by x leaves only 8 and loses 0. Writing x(x − 8) = 0 keeps both 0 and 8.'), text: q('Chia hai vế cho x là coi như x khác 0, nên mất nghiệm 0. Con hãy chuyển vế rồi đặt nhân tử chung.', 'Dividing by x assumes x is not 0, so the root 0 is lost. Move everything to one side and factor instead.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**Ra x bằng 0 tức là không có nghiệm.** Sai. Số 0 là một số như mọi số khác. Thay 0 vào mà hai vế bằng nhau thì 0 là nghiệm.', '**Getting x equal to 0 means no root.** No. 0 is a number like any other. If putting in 0 makes both sides equal, 0 is a root.') },
          {
            type: 'chain',
            title: q('Phương trình chứa ẩn ở mẫu', 'Equations with x in a denominator'),
            items: [
              { svg: picBan, alt: q('Phương trình 3/(x − 2) + 2/(x + 2) = 37/(x² − 4). Trên trục số, −2 và 2 là hai lỗ trống.', 'The equation 3/(x − 2) + 2/(x + 2) = 37/(x² − 4). On the number line, −2 and 2 are two holes.'), text: q('Không ai chia được cho 0. Việc đầu tiên là tìm điều kiện để mọi mẫu khác 0, gọi là ĐKXĐ.', 'Nobody can divide by 0. So first find the condition that keeps every denominator non-zero, called the domain.') },
              { svg: picClear, alt: q('Nhân hai vế với x² − 4 được 3(x + 2) + 2(x − 2) = 37.', 'Multiplying both sides by x² − 4 gives 3(x + 2) + 2(x − 2) = 37.'), text: q('Vì x² − 4 = (x − 2)(x + 2) nên đó là mẫu chung. Quy đồng mọi số hạng rồi khử mẫu.', 'Since x² − 4 = (x − 2)(x + 2), it is the common denominator. Rewrite every term over it, then clear it.') },
              { svg: picBar, alt: q('Năm ô x và một ô 2 dài bằng thanh 37.', 'Five x boxes and a box of 2 are as long as a bar of 37.'), text: q('Thu gọn được 5x + 2 = 37. Đây là phương trình bậc nhất quen thuộc, nên x = 7.', 'Tidying up gives 5x + 2 = 37. This is a familiar linear equation, so x = 7.') },
              { svg: picBack, alt: q('Trên trục số, 7 không trùng hai lỗ trống −2 và 2. Thay 7 vào đề, hai vế cùng bằng 37/45.', 'On the number line, 7 is not one of the holes −2 and 2. With 7 both sides are 37/45.'), text: q('So lại với ĐKXĐ, 7 dùng được. Thay 7 vào đề, hai vế cùng bằng 37/45, vậy 7 là nghiệm.', 'Compare with the domain: 7 is allowed. Put 7 into the original and both sides are 37/45, so 7 is the root.') },
              { svg: picTimes0, alt: q('Cân lệch vì 5 khác 8. Nhân cả hai bên với 0 thì cân thăng bằng, 0 = 0.', 'The scales tilt because 5 is not 8. Multiply both sides by 0 and they balance, 0 = 0.'), text: q('Vì sao phải so lại? Nhân hai vế với 0 thì câu sai cũng hoá đúng, nên khử mẫu có thể sinh nghiệm giả.', 'Why compare again? Multiplying by 0 turns even a false statement true, so clearing denominators can create fake roots.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**Số đứng một mình thì khỏi quy đồng.** Sai. Khử mẫu 4/(x − 9) + 2 = 1/x thì số 2 cũng phải nhân với mẫu chung x(x − 9).', '**A number on its own can be left alone.** No. To clear 4/(x − 9) + 2 = 1/x, the 2 must also be multiplied by x(x − 9).') },
          {
            type: 'check',
            question: {
              id: 'm9re-w1', type: 'mcq', kind: 'explain',
              prompt: q('Điều kiện xác định của phương trình 3/(x − 4) + 1/(2x + 6) = 2 là gì?', 'What is the domain of the equation 3/(x − 4) + 1/(2x + 6) = 2?'),
              options: [
                { text: q('x ≠ 4 và x ≠ −3', 'x ≠ 4 and x ≠ −3'), correct: true, feedback: q('Hai số này làm hai mẫu bằng 0, mỗi số một mẫu.', 'These two numbers make the denominators 0, one each.') },
                { text: q('x ≠ −4 và x ≠ 3', 'x ≠ −4 and x ≠ 3'), feedback: q('Con thay x = −4 vào mẫu x − 4 xem có ra 0 không.', 'Put x = −4 into x − 4. Do you get 0?') },
                { text: q('x ≠ 4 và x ≠ −6', 'x ≠ 4 and x ≠ −6'), feedback: q('Con thay x = −6 vào 2x + 6, được −6 chứ chưa phải 0. Còn số 2 đứng trước x nữa.', 'Put x = −6 into 2x + 6: you get −6, not 0. There is also a 2 in front of x.') },
                { text: q('x ≠ 4 hoặc x ≠ −3', 'x ≠ 4 or x ≠ −3'), feedback: q('Với chữ “hoặc” thì x = 4 vẫn lọt, vì 4 khác −3. Lúc đó mẫu đầu thành số nào?', 'With “or”, x = 4 still gets through, because 4 is not −3. What is the first denominator then?') }
              ],
              explain: q('x − 4 = 0 khi x = 4, còn 2x + 6 = 0 khi x = −3. Cả hai mẫu đều phải khác 0 nên cấm cả hai số.', 'x − 4 = 0 when x = 4, and 2x + 6 = 0 when x = −3. Both denominators must be non-zero, so both numbers are banned.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: picMap, alt: q('Sơ đồ đi xuống: có ẩn ở mẫu thì ghi ĐKXĐ rồi khử mẫu, được phương trình tích hoặc bậc nhất, giải từng nhân tử, bỏ số ngoài ĐKXĐ, còn lại là nghiệm của đề.', 'A flow going down: with x in a denominator, state the domain and clear; get a product or linear equation; solve each factor; drop banned numbers; what is left are the roots of the original.') },
        keyPoints: [
          { svg: picSplit, alt: q('Phương trình tích tách thành hai nhánh.', 'A product equation splits into two branches.'), text: q('Tích bằng 0 thì cho từng nhân tử bằng 0.', 'If a product is 0, set each factor to 0.') },
          { svg: picLost, alt: q('Chia cho x làm mất nghiệm 0.', 'Dividing by x loses the root 0.'), text: q('Đặt nhân tử chung, đừng chia hai vế cho biểu thức chứa x.', 'Factor; do not divide both sides by an expression with x.') },
          { svg: picBan, alt: q('Hai số bị cấm là hai lỗ trống trên trục số.', 'Two banned numbers are holes in the number line.'), text: q('Có x ở mẫu thì tìm ĐKXĐ trước tiên.', 'With x in a denominator, find the domain first.') },
          { svg: picBack, alt: q('Số 7 không trùng lỗ trống nào.', 'The number 7 is not one of the holes.'), text: q('Khử mẫu, giải xong thì đem so với ĐKXĐ.', 'Clear, solve, then compare with the domain.') }
        ],
        links: [
          { lesson: 'm8-linear-eq', note: q('Mỗi nhánh cuối cùng đều là một phương trình ax + b = 0 con đã giải ở lớp 8.', 'Every branch ends in an equation ax + b = 0, which you solved in grade 8.') },
          { lesson: 'm9-linear-systems', note: q('Hệ hai ẩn cũng được đưa về phương trình một ẩn rồi mới giải.', 'A system in two unknowns is also turned into an equation in one unknown first.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9re-p1', type: 'mcq', kind: 'explain',
            prompt: q('Bước nào đưa (2x − 5)² = 7(2x − 5) về phương trình tích mà vẫn giữ đủ nghiệm?', 'Which step turns (2x − 5)² = 7(2x − 5) into a product equation and keeps every root?'),
            options: [
              { text: q('Chuyển vế rồi lấy 2x − 5 ra ngoài', 'Move terms, then take out 2x − 5'), correct: true, feedback: q('Được (2x − 5)(2x − 12) = 0, còn nguyên cả hai nhánh.', 'You get (2x − 5)(2x − 12) = 0, with both branches still there.') },
              { text: q('Bớt mỗi vế một thừa số 2x − 5', 'Cancel one factor 2x − 5 on each side'), feedback: q('Bớt như vậy là chia cho 2x − 5. Con thử x = 2,5 vào đề xem có đúng không.', 'That is dividing by 2x − 5. Try x = 2.5 in the original. Does it work?') },
              { text: q('Bỏ bình phương bằng cách chia cho 2', 'Remove the square by dividing by 2'), feedback: q('Bình phương là nhân một số với chính số đó. Con thử với 6²: 6² : 2 có ra 6 không?', 'Squaring multiplies a number by itself. Test 6²: does 6² : 2 give 6?') }
            ],
            explain: q('(2x − 5)² − 7(2x − 5) = 0 thành (2x − 5)(2x − 12) = 0, nên x = 2,5 hoặc x = 6. Nếu chia hai vế cho 2x − 5 thì chỉ còn x = 6.', '(2x − 5)² − 7(2x − 5) = 0 becomes (2x − 5)(2x − 12) = 0, so x = 2.5 or x = 6. Dividing both sides by 2x − 5 would leave only x = 6.')
          },
          {
            id: 'm9re-p2', type: 'mcq', kind: 'compute',
            prompt: q('Phương trình (2x − 6)(3x + 12) = 0 có những nghiệm nào?', 'What are the roots of (2x − 6)(3x + 12) = 0?'),
            options: [
              { text: q('x = 3 hoặc x = −4', 'x = 3 or x = −4'), correct: true, feedback: q('Mỗi số làm một nhân tử bằng 0.', 'Each number makes one factor 0.') },
              { text: q('x = −3 hoặc x = 4', 'x = −3 or x = 4'), feedback: q('Con thay x = −3 vào 2x − 6, được −12. Con xem lại dấu khi chuyển vế.', 'Put x = −3 into 2x − 6: you get −12. Check the signs when you move terms.') },
              { text: q('x = 6 hoặc x = −12', 'x = 6 or x = −12'), feedback: q('Con thay x = 6 vào 2x − 6, được 6. Con còn quên một bước chia.', 'Put x = 6 into 2x − 6: you get 6. One division is still missing.') },
              { text: q('x = 2 hoặc x = −3', 'x = 2 or x = −3'), feedback: q('Con đang lấy hệ số của x làm nghiệm. Hãy cho từng ngoặc bằng 0 rồi giải.', 'You are using the coefficients of x as roots. Set each bracket to 0 and solve.') }
            ],
            explain: q('2x − 6 = 0 cho x = 3. 3x + 12 = 0 cho x = −4. Thay lại, mỗi số đều làm tích bằng 0.', '2x − 6 = 0 gives x = 3. 3x + 12 = 0 gives x = −4. Put them back: each makes the product 0.')
          },
          {
            id: 'm9re-p3', type: 'mcq', kind: 'compute',
            prompt: q('Giải phương trình 2/(x − 1) + 1/(x + 1) = 16/(x² − 1).', 'Solve 2/(x − 1) + 1/(x + 1) = 16/(x² − 1).'),
            options: [
              { text: q('x = 5', 'x = 5'), correct: true, feedback: q('5 thoả mãn ĐKXĐ, và hai vế cùng bằng 2/3.', '5 is in the domain, and both sides are 2/3.') },
              { text: q('x = 16/3', 'x = 16/3'), feedback: q('Khi nhân 2 với x + 1, con nhớ nhân cả số 1 trong ngoặc.', 'When you multiply 2 by x + 1, remember the 1 inside the bracket too.') },
              { text: q('x = 17/3', 'x = 17/3'), feedback: q('Phân thức có mẫu x − 1 thì còn thiếu thừa số nào để thành x² − 1?', 'The fraction over x − 1 is missing which factor to reach x² − 1?') },
              { text: q('Vô nghiệm', 'No roots'), feedback: q('Chỉ 1 và −1 bị cấm. Con khử mẫu rồi xem số tìm được có phải một trong hai số đó không.', 'Only 1 and −1 are banned. Clear the denominators and see whether your number is one of them.') }
            ],
            explain: q('ĐKXĐ là x ≠ 1 và x ≠ −1. Khử mẫu được 2(x + 1) + (x − 1) = 16, tức là 3x + 1 = 16 nên x = 5, thoả mãn ĐKXĐ. Thử lại: 2/4 + 1/6 = 2/3 và 16/24 = 2/3.', 'The domain is x ≠ 1 and x ≠ −1. Clearing gives 2(x + 1) + (x − 1) = 16, so 3x + 1 = 16 and x = 5, which is allowed. Check: 2/4 + 1/6 = 2/3 and 16/24 = 2/3.')
          },
          {
            id: 'm9re-p4', type: 'mcq', kind: 'find-error',
            prompt: q('An giải (x + 5)/(x − 6) = 11/(x − 6) như sau. Khử mẫu được x + 5 = 11, suy ra x = 6. Vậy phương trình có nghiệm là 6. An sai ở đâu?', 'An solves (x + 5)/(x − 6) = 11/(x − 6) like this. Clear denominators to get x + 5 = 11, so x = 6. The root is 6. Where is the mistake?'),
            options: [
              { text: q('An kết luận mà chưa nhìn lại hai mẫu', 'An concludes without looking back at the denominators'), correct: true, feedback: q('Thay 6 vào đề thì cả hai mẫu đều bằng 0.', 'Put 6 into the original and both denominators are 0.') },
              { text: q('An khử mẫu sai vì hai mẫu giống hệt nhau', 'An may not clear denominators that are exactly the same'), feedback: q('Hai phân thức cùng mẫu bằng nhau thì hai tử bằng nhau, với x khác 6. Con xem các bước sau.', 'If two fractions with the same denominator are equal, so are the tops, for x other than 6. Look at the later steps.') },
              { text: q('An giải sai, x + 5 = 11 phải cho x = 16', 'An solves wrongly, x + 5 = 11 should give x = 16'), feedback: q('Con thử 16 + 5 xem có bằng 11 không.', 'Work out 16 + 5. Is it 11?') }
            ],
            explain: q('ĐKXĐ là x ≠ 6. Khử mẫu và giải đều đúng, nhưng số 6 tìm được lại là số bị cấm nên phải loại. Phương trình vô nghiệm.', 'The domain is x ≠ 6. Clearing and solving are both fine, but the number found, 6, is banned, so it is dropped. The equation has no roots.')
          },
          {
            id: 'm9re-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Phương trình (x − 2)(x − 3) = 0 có hai nghiệm 2 và 3. Nếu đổi vế phải từ 0 thành 6 thì hai nghiệm là số nào?', 'The equation (x − 2)(x − 3) = 0 has roots 2 and 3. If the right side changes from 0 to 6, what are the two roots?'),
            options: [
              { text: q('0 và 5', '0 and 5'), correct: true, feedback: q('(−2) · (−3) = 6 và 3 · 2 = 6.', '(−2) · (−3) = 6 and 3 · 2 = 6.') },
              { text: q('8 và 9', '8 and 9'), feedback: q('Con thử x = 8 thì tích là 6 · 5. Tích bằng 6 đâu bắt một thừa số phải bằng 6.', 'Try x = 8: the product is 6 · 5. A product of 6 does not force a factor to be 6.') },
              { text: q('2 và 3', '2 and 3'), feedback: q('Thay x = 2 vào thì vế trái vẫn bằng 0, không bằng 6.', 'With x = 2 the left side is still 0, not 6.') }
            ],
            explain: q('Tách từng nhân tử chỉ dùng được khi vế phải là 0. Nhân ra được x² − 5x + 6 = 6, tức là x(x − 5) = 0, nên x = 0 hoặc x = 5.', 'Splitting into factors works only when the right side is 0. Expand to get x² − 5x + 6 = 6, that is x(x − 5) = 0, so x = 0 or x = 5.')
          },
          {
            id: 'm9re-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picSquares, alt: q('Một hình vuông lớn cạnh x + 4 có diện tích bằng chín hình vuông nhỏ cạnh x.', 'A large square of side x + 4 has the same area as nine small squares of side x.') },
            prompt: q('Hình vuông cạnh x + 4 có diện tích bằng 9 hình vuông cạnh x, nên (x + 4)² − 9x² = 0. Dùng hằng đẳng thức lớp 8, vế trái thành tích nào?', 'A square of side x + 4 has the area of 9 squares of side x, so (x + 4)² − 9x² = 0. Using a grade 8 identity, which product is the left side?'),
            options: [
              { text: q('(4 − 2x)(4 + 4x)', '(4 − 2x)(4 + 4x)'), correct: true, feedback: q('Đây là hiệu hai bình phương, với 9x² = (3x)².', 'This is a difference of two squares, with 9x² = (3x)².') },
              { text: q('(4 − 8x)(4 + 10x)', '(4 − 8x)(4 + 10x)'), feedback: q('Con đã viết 9x² là bình phương của 9x. Thử tính (9x)² xem.', 'You took 9x² as the square of 9x. Work out (9x)².') },
              { text: q('(4 − 2x)(4 − 2x)', '(4 − 2x)(4 − 2x)'), feedback: q('Đó là bình phương của một hiệu. Con thử x = 1 vào cả hai biểu thức.', 'That is the square of a difference. Try x = 1 in both expressions.') }
            ],
            explain: q('a² − b² = (a − b)(a + b) với a = x + 4, b = 3x. Phương trình (4 − 2x)(4 + 4x) = 0 có nghiệm 2 và −1. Cạnh phải dương nên hình vuông nhỏ có cạnh 2.', 'a² − b² = (a − b)(a + b) with a = x + 4, b = 3x. The equation (4 − 2x)(4 + 4x) = 0 has roots 2 and −1. A side must be positive, so the small square has side 2.')
          }
        ]
      },
      apply: {
        intro: q('Con lập phương trình, tìm điều kiện của x, giải rồi xem nghiệm có hợp với chuyện thật không.', 'Set up the equation, find the condition on x, solve it, then see whether the root fits the real story.'),
        mission: q('Con đo quãng đường đi bộ từ nhà đến một chỗ quen và số phút đã đi. Muốn tới sớm hơn 2 phút thì mỗi phút phải đi thêm x mét. Con lập phương trình có x ở mẫu, giải và thử lại.', 'Measure a walk from home to a familiar place and the minutes it takes. To arrive 2 minutes earlier you must walk x more metres each minute. Write an equation with x in the denominator, solve it and check.'),
        questions: [
          {
            id: 'm9re-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picBoat, alt: q('Dòng nước chảy sang phải 3 km/h. Ca nô xuôi dòng 36 km, ngược dòng 24 km.', 'The current flows right at 3 km/h. The boat goes 36 km downstream and 24 km upstream.') },
            prompt: q('Ca nô đi xuôi dòng 36 km hết đúng bằng thời gian đi ngược dòng 24 km. Nước chảy 3 km/h. Khi nước đứng yên, ca nô chạy bao nhiêu km/h?', 'A boat takes the same time to go 36 km downstream as 24 km upstream. The current is 3 km/h. How fast, in km/h, does the boat go in still water?'),
            options: [
              { text: q('12 km/h', '12 km/h'), feedback: q('Thử lại thì xuôi mất 36 : 15 = 2,4 giờ, còn ngược mất 24 : 9, hơn 2,6 giờ.', 'Check: downstream takes 36 : 15 = 2.4 hours, but upstream takes 24 : 9, over 2.6 hours.') },
              { text: q('15 km/h', '15 km/h'), correct: true, feedback: q('Xuôi 36 : 18 = 2 giờ, ngược 24 : 12 = 2 giờ.', 'Downstream 36 : 18 = 2 hours, upstream 24 : 12 = 2 hours.') },
              { text: q('18 km/h', '18 km/h'), feedback: q('Đây có thể là tốc độ lúc xuôi dòng. Khi nước đứng yên thì không còn dòng nước đẩy thêm.', 'This may be the speed going downstream. In still water there is no current to push the boat.') },
              { text: q('9 km/h', '9 km/h'), feedback: q('Thử lại thì xuôi mất 36 : 12 = 3 giờ, còn ngược mất 24 : 6 = 4 giờ.', 'Check: downstream takes 36 : 12 = 3 hours, but upstream takes 24 : 6 = 4 hours.') }
            ],
            explain: q('Gọi tốc độ đó là x, với x > 3 để ca nô đi ngược được. 36/(x + 3) = 24/(x − 3) nên 36(x − 3) = 24(x + 3), 12x = 180, x = 15, thoả mãn điều kiện.', 'Call that speed x, with x > 3 so the boat can go upstream. 36/(x + 3) = 24/(x − 3), so 36(x − 3) = 24(x + 3), 12x = 180 and x = 15, which fits the condition.')
          },
          {
            id: 'm9re-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picLake, alt: q('Một hồ nước có rác nổi và tấm biển ghi có 160 triệu đồng.', 'A lake with floating litter and a sign saying 160 million dong.') },
            prompt: q('Giả sử muốn lọc x% chất bẩn trong hồ thì tốn 40x/(100 − x) triệu đồng, với 0 ≤ x < 100. Xã có 160 triệu đồng thì lọc được nhiều nhất bao nhiêu phần trăm?', 'Suppose removing x% of the dirt in a lake costs 40x/(100 − x) million dong, with 0 ≤ x < 100. The village has 160 million dong. What is the largest percentage it can remove?'),
            options: [
              { text: q('75%', '75%'), feedback: q('Lọc 75% hết 3 000 : 25 = 120 triệu đồng. Xã vẫn còn tiền.', 'Removing 75% costs 3,000 : 25 = 120 million dong. The village still has money left.') },
              { text: q('80%', '80%'), correct: true, feedback: q('3 200 : 20 = 160, vừa hết tiền.', '3,200 : 20 = 160, exactly all the money.') },
              { text: q('85%', '85%'), feedback: q('Lọc 85% hết 3 400 : 15, hơn 226 triệu đồng.', 'Removing 85% costs 3,400 : 15, over 226 million dong.') },
              { text: q('90%', '90%'), feedback: q('Lọc 90% hết 3 600 : 10 = 360 triệu đồng. Xã có đủ không?', 'Removing 90% costs 3,600 : 10 = 360 million dong. Is that enough money?') }
            ],
            explain: q('40x/(100 − x) = 160 với x khác 100. Khử mẫu được 40x = 160(100 − x), 200x = 16 000, x = 80. Lọc càng nhiều càng tốn, nên 80% là mức cao nhất.', '40x/(100 − x) = 160 with x not 100. Clearing gives 40x = 160(100 − x), 200x = 16,000, x = 80. Removing more always costs more, so 80% is the most.')
          },
          {
            id: 'm9re-a3', type: 'open', kind: 'real-world',
            prompt: q('Trong công thức lọc hồ 40x/(100 − x), vì sao người ta viết x < 100 mà không viết x ≤ 100? Con giải thích bằng cả toán và chuyện thật.', 'In the lake formula 40x/(100 − x), why do we write x < 100 and not x ≤ 100? Explain with both the maths and the real story.'),
            points: [
              q('Về toán, x = 100 làm mẫu 100 − x bằng 0 nên không tính được.', 'In maths, x = 100 makes the denominator 100 − x equal to 0, so there is no value.'),
              q('Về chuyện thật, x càng gần 100 càng tốn tiền, không ai đủ tiền lọc sạch hẳn.', 'In real life, as x nears 100 the cost shoots up, and nobody has enough money to remove everything.')
            ],
            model: q('Với x = 100, mẫu 100 − x bằng 0 nên công thức không có giá trị. Còn thử x = 99 thì hết 3 960 triệu đồng, x = 99,9 thì hết 39 960 triệu đồng. Càng gần sạch hẳn càng tốn, nên theo công thức này không số tiền nào lọc sạch được 100%.', 'With x = 100 the denominator 100 − x is 0, so the formula has no value. Try x = 99: it costs 3,960 million dong; x = 99.9 costs 39,960 million dong. The closer to fully clean, the higher the cost, so by this formula no amount of money removes 100%.'),
            explain: q('Điều kiện x < 100 vừa giữ cho mẫu khác 0, vừa hợp với chuyện thật là phần bẩn cuối cùng tốn tiền nhất.', 'The condition x < 100 keeps the denominator non-zero, and it fits real life, where the last bit of dirt costs the most.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-prod', front: q('Cách giải phương trình tích (ax + b)(cx + d) = 0?', 'How do you solve (ax + b)(cx + d) = 0?'), back: q('Giải riêng hai phương trình bậc nhất ax + b = 0 và cx + d = 0 rồi lấy tất cả các nghiệm tìm được.', 'Solve ax + b = 0 and cx + d = 0 separately and combine all solutions.'), figure: { svg: picSplit, alt: q('Sơ đồ phương trình tích.', 'Product equation diagram.') } },
          { id: 'r-no-div', front: q('Vì sao không được chia hai vế phương trình cho biểu thức chứa ẩn x?', 'Why must you not divide both sides by an expression containing x?'), back: q('Vì biểu thức đó có thể bằng 0; chia cho nó sẽ làm mất ngay nghiệm làm biểu thức bằng 0.', 'Because that expression could be 0; dividing by it drops those roots.'), figure: { svg: picLost, alt: q('Cảnh báo không chia cho ẩn x.', 'Warning against dividing by x.') } },
          { id: 'r-dkxd', front: q('Điều kiện xác định (ĐKXĐ) của phương trình chứa ẩn ở mẫu là gì?', 'What is the domain of a rational equation?'), back: q('Là tất cả giá trị của ẩn sao cho mọi mẫu thức trong phương trình đều khác 0.', 'All values of the unknown for which every denominator is non-zero.'), figure: { svg: picBan, alt: q('Hai số bị cấm là hai lỗ trống trên trục số.', 'Two banned numbers are holes in the number line.') } },
          { id: 'r-4steps', front: q('Nêu 4 bước giải phương trình chứa ẩn ở mẫu.', 'Name the 4 steps to solve a rational equation.'), back: q('1) Tìm ĐKXĐ; 2) Quy đồng mẫu hai vế rồi khử mẫu; 3) Giải phương trình nhận được; 4) Đối chiếu ĐKXĐ để kết luận.', '1) Find domain; 2) Clear denominators; 3) Solve; 4) Check against domain.'), figure: { svg: picMap, alt: q('4 bước giải PT chứa ẩn ở mẫu.', '4 steps for rational equations.') } },
          { id: 'r-ext', front: q('Nghiệm tìm được sau khi khử mẫu nhưng vi phạm ĐKXĐ phải xử lí thế nào?', 'What if a root found after clearing denominators violates the domain?'), back: q('Phải loại bỏ vì nó làm mẫu thức bằng 0 khiến phương trình ban đầu vô nghĩa.', 'Reject it because it zeroes a denominator in the original equation.'), figure: { svg: picTimes0, alt: q('Nhân hai vế với 0 làm câu sai hoá đúng.', 'Multiplying both sides by 0 turns a false statement true.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
