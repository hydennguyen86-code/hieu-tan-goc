/* [Opus] m4-fractions - Phân số: tử số, mẫu số, phân số và phép chia (lớp 4). Original text and figures.
 * Builds on m3-fractions (one of equal parts, 1/n) and m3-mul-div (12 : 3 = 4).
 * Every piece of cake is <rect|path class="pc ...">: "pc on" = coloured, "pc fK" = given to friend K. Children are <circle class="kid">.
 * tests/m4-fractions.test.js counts them, so the numbers in the words match what is drawn. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626', GREEN = '#15803d', STROKE = '#78350f';
  var ON = '#f59e0b', OFF = '#fef3c7', NUMC = '#b45309', DENC = '#1d4ed8';
  var FRIEND = ['#f59e0b', '#38bdf8', '#a78bfa', '#4ade80', '#f472b6'], LETTER = ['A', 'B', 'C', 'D', 'E'];

  /* a bar cut into n equal pieces, the first k coloured (in the chocolate bar "pc on" marks the squares eaten) */
  function cut(x, y, w, h, n, k) {
    var s = '';
    for (var i = 0; i < n; i++) {
      s += '<rect class="pc' + (i < k ? ' on' : '') + '" x="' + (x + i * w / n).toFixed(1) + '" y="' + y + '" width="' + (w / n).toFixed(1) + '" height="' + h +
        '" fill="' + (i < k ? ON : OFF) + '" stroke="' + STROKE + '" stroke-width="4"/>';
    }
    return s;
  }
  /* a round cake cut into n equal slices, the first k coloured (clockwise from 12 o'clock) */
  function pie(cx, cy, r, n, k) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var a = KL.svg.onCircle(cx, cy, r, i * 360 / n), b = KL.svg.onCircle(cx, cy, r, (i + 1) * 360 / n);
      s += '<path class="pc' + (i < k ? ' on' : '') + '" d="M' + cx + ',' + cy + ' L' + a.x + ',' + a.y + ' A' + r + ',' + r + ' 0 0 1 ' + b.x + ',' + b.y +
        ' Z" fill="' + (i < k ? ON : OFF) + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>';
    }
    return s;
  }
  /* a bar cut into n pieces, piece p given to friend p (coloured with that friend's colour and letter) */
  function shared(x, y, w, h, n, letters) {
    var s = '';
    for (var p = 0; p < n; p++) {
      var px = x + p * w / n;
      s += '<rect class="pc f' + p + '" x="' + px.toFixed(1) + '" y="' + y + '" width="' + (w / n).toFixed(1) + '" height="' + h + '" fill="' + FRIEND[p] + '" stroke="' + STROKE + '" stroke-width="3"/>';
      if (letters) s += T(+(px + w / n / 2).toFixed(1), y + h / 2 + 8, LETTER[p], LETTER[p], { size: 24, weight: 800, fill: INK });
    }
    return s;
  }
  function wholeCake(x, y, w, h) { return '<rect class="cake" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + OFF + '" stroke="' + STROKE + '" stroke-width="4"/>'; }
  /* a child (hair, smiling face, shirt with the friend's letter, legs), drawn by the widget kit so lesson and lab match;
   * (cx, cy) = middle of the shirt, about 70 tall at s = 1 */
  function kid(cx, cy, p, s) { return KL.widgets['m4-fractions/fraction-lab'].model.kidSvg(cx, cy, p, s); }
  /* a fraction written the school way: numerator, bar, denominator */
  function frac(x, y, a, b, size, numFill, denFill) {
    var half = Math.round(size * 0.75);
    return T(x, y, String(a), String(a), { size: size, weight: 800, fill: numFill || INK }) +
      '<path d="M' + (x - half) + ',' + (y + Math.round(size * 0.3)) + ' L' + (x + half) + ',' + (y + Math.round(size * 0.3)) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      T(x, y + Math.round(size * 1.15), String(b), String(b), { size: size, weight: 800, fill: denFill || INK });
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 7 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 30 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 7 * k + '" stroke-linecap="round"/>'; }
  var BIG = { size: 30, weight: 800, fill: PURPLE };
  function nums(n, k, x, y, w) {   // small piece numbers 1..k on the first k of n pieces
    var s = '';
    for (var i = 0; i < k; i++) s += T(+(x + (i + 0.5) * w / n).toFixed(1), y, String(i + 1), String(i + 1), { size: 22, weight: 800, fill: '#7c2d12' });
    return s;
  }

  /* ---------- reading 3/4 ---------- */
  var picDen = card(cut(40, 36, 320, 84, 4, 0) + nums(4, 4, 40, 86, 320) + T(200, 172, '4 phần bằng nhau', '4 equal pieces', { size: 24, weight: 800, fill: DENC }));
  var picNum = card(cut(40, 36, 320, 84, 4, 3) + nums(4, 3, 40, 86, 320) + T(200, 172, 'tô 3 phần', '3 pieces coloured', { size: 24, weight: 800, fill: NUMC }));
  var picRead = card(frac(90, 92, 3, 4, 60, NUMC, DENC) +
    arrow(200, 74, 135, 74, MUTED) + T(285, 80, 'tử số', 'numerator', { size: 24, weight: 800, fill: NUMC }) +
    arrow(200, 152, 135, 152, MUTED) + T(285, 158, 'mẫu số', 'denominator', { size: 24, weight: 800, fill: DENC }), 220);
  /* check: a round cake in 5, 2 coloured */
  var picFive = card(pie(200, 110, 92, 5, 2));
  /* myth: 2 coloured + 3 white = 5 pieces, so 2/5 (not 2/3) */
  var picMyth = card(pie(110, 104, 82, 5, 2) +
    T(282, 82, '2/5', '2/5', { size: 40, weight: 800, fill: GREEN }) + tick(330, 56) +
    T(282, 172, '2/3', '2/3', { size: 40, weight: 800, fill: RED }) + cross(330, 142));

  /* ---------- when is a fraction 1? ---------- */
  var picAlmost = card(cut(40, 30, 320, 84, 4, 3) + nums(4, 3, 40, 80, 320) + T(200, 172, '3/4 < 1', '3/4 < 1', BIG));
  var picAll = card(cut(40, 30, 320, 84, 4, 4) + nums(4, 4, 40, 80, 320) + T(200, 172, '4/4 = 1', '4/4 = 1', BIG));

  /* ---------- 3 cakes shared among 4 friends ---------- */
  function friends4(x0, y0, gx, gy) { return kid(x0, y0, 0, 1.15) + kid(x0 + gx, y0, 1, 1.15) + kid(x0, y0 + gy, 2, 1.15) + kid(x0 + gx, y0 + gy, 3, 1.15); }
  var picShare1 = card(wholeCake(30, 28, 220, 40) + wholeCake(30, 86, 220, 40) + wholeCake(30, 144, 220, 40) + friends4(305, 64, 62, 96));
  var picShare2 = card(cut(30, 28, 240, 40, 4, 0) + cut(30, 86, 240, 40, 4, 0) + cut(30, 144, 240, 40, 4, 0) +
    '<rect x="210" y="28" width="60" height="40" fill="none" stroke="' + DENC + '" stroke-width="6"/>' + arrow(318, 92, 280, 62, DENC) +
    T(345, 132, '1/4', '1/4', { size: 40, weight: 800, fill: DENC }));
  var picShare3 = card(shared(30, 28, 240, 40, 4, true) + shared(30, 86, 240, 40, 4, true) + shared(30, 144, 240, 40, 4, true) +
    kid(340, 56, 0, 1.15) + [0, 1, 2].map(function (i) { return '<rect class="got" x="' + (304 + i * 26) + '" y="110" width="22" height="22" fill="' + FRIEND[0] + '" stroke="' + STROKE + '" stroke-width="2.5"/>'; }).join('') +
    T(340, 176, '3/4', '3/4', { size: 34, weight: 800, fill: NUMC }));
  var picShare4 = card(T(60, 100, '3', '3', { size: 48, weight: 800, fill: NUMC }) + T(100, 100, ':', ':', { size: 48, weight: 800, fill: INK }) +
    T(140, 100, '4', '4', { size: 48, weight: 800, fill: DENC }) + T(200, 100, '=', '=', { size: 48, weight: 800, fill: INK }) +
    frac(280, 78, 3, 4, 48, NUMC, DENC) + T(200, 188, '3 bánh, 4 bạn', '3 cakes, 4 friends', { size: 22, weight: 700, fill: MUTED }));
  /* check: 2 cakes, 5 friends */
  var picTwoFive = card(wholeCake(30, 50, 200, 44) + wholeCake(30, 120, 200, 44) +
    kid(272, 60, 0) + kid(322, 60, 1) + kid(372, 60, 2) + kid(297, 156, 3) + kid(347, 156, 4));

  /* Summary map: the whole lesson in four pictures around 3/4 */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, stroke, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="330" height="240" rx="20" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 165, y + 158, title[0], title[1], { size: 22, weight: 800, fill: INK }) + T(x + 165, y + 210, sum[0], sum[1], { size: 24, weight: 800, fill: ink });
    }
    var s = '<svg viewBox="0 0 760 560" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="560" fill="#f8fafc"/>';
    s += cell(20, 20, cut(50, 44, 270, 72, 4, 3), ['Tô 3 trong 4 phần', 'Colour 3 of 4 pieces'], ['3/4', '3/4'], NUMC, NUMC);
    s += cell(410, 20, pie(520, 88, 56, 5, 2) + T(640, 100, '2/5', '2/5', { size: 34, weight: 800, fill: GREEN }) + tick(676, 68, 0.8),
      ['Mẫu số đếm tất cả', 'Denominator counts all'], ['2/5, không phải 2/3', '2/5, not 2/3'], GREEN, GREEN);
    s += cell(20, 300, cut(50, 324, 270, 72, 4, 4), ['Tô hết các phần', 'All pieces coloured'], ['4/4 = 1', '4/4 = 1'], PURPLE, PURPLE);
    s += cell(410, 300, cut(440, 318, 160, 26, 4, 1) + cut(440, 350, 160, 26, 4, 1) + cut(440, 382, 160, 26, 4, 1) + kid(672, 360, 0, 1.5),
      ['Chia bánh cho các bạn', 'Sharing cakes'], ['3 : 4 = 3/4', '3 ÷ 4 = 3/4'], DENC, DENC);
    s += '<circle cx="380" cy="280" r="46" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + frac(380, 272, 3, 4, 28, NUMC, DENC);
    return s + '</svg>';
  })();

  /* practice and apply figures */
  var picEight = card(pie(200, 110, 95, 8, 5));
  var picLan = card(cut(40, 50, 320, 96, 5, 2));
  var figChoco = (function () {
    var s = '', n = 0;
    for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++, n++) {
      s += '<rect class="pc' + (n < 3 ? ' on' : '') + '" x="' + (68 + c * 68) + '" y="' + (18 + r * 68) + '" width="60" height="60" rx="6" fill="' + (n < 3 ? '#ffffff' : '#7c4a2d') + '" stroke="#3f2414" stroke-width="4"' + (n < 3 ? ' stroke-dasharray="8 6"' : '') + '/>';
    }
    return card(s + T(200, 180, '8 ô bằng nhau', '8 equal squares', { size: 22, weight: 800, fill: INK }));
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 2 "Fraction Equivalence and Comparison", CC BY 4.0; words and pictures our own) ---------- */
  /* practice, after p-connect: two equal bars (240 px), the top one cut into 5 equal pieces (48 px), the bottom one into 8 (30 px).
   * Nothing is coloured: the child decides alone whether 2 of the eighths is more or less than 2 of the fifths. */
  var picFiveEight = card(cut(40, 44, 240, 48, 5, 0) + cut(40, 124, 240, 48, 8, 0) +
    T(340, 76, '5 phần', '5 parts', { size: 22, weight: 800, fill: DENC }) +
    T(340, 156, '8 phần', '8 parts', { size: 22, weight: 800, fill: DENC }));

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-fractions',
    version: 5,
    minutes: 20,
    summary: q('Chia đều 3 cái bánh cho 4 bạn thì mỗi bạn được bao nhiêu? Con sẽ hiểu rõ tử số, mẫu số và vì sao 3 : 4 = 3/4.', '3 cakes shared equally among 4 friends: how much does each get? Understand numerator, denominator and why 3 ÷ 4 = 3/4.'),

    terms: [
      { vi: 'phân số', en: 'fraction', note: q('cho biết lấy mấy phần trong các phần bằng nhau', 'how many of the equal parts we take') },
      { vi: 'tử số', en: 'numerator', note: q('số viết trên gạch ngang, cho biết số phần đã lấy', 'the number above the bar: parts taken') },
      { vi: 'mẫu số', en: 'denominator', note: q('số viết dưới gạch ngang, cho biết số phần bằng nhau, luôn khác 0', 'the number below the bar: equal parts, never 0') },
      { vi: 'gạch ngang', en: 'fraction bar' },
      { vi: 'ba phần tư', en: 'three quarters', note: q('viết là 3/4', 'written 3/4') },
      { vi: 'số bị chia, số chia', en: 'dividend, divisor', note: q('với 3 : 4 = 3/4 thì số bị chia là tử số, số chia là mẫu số', '3 ÷ 4 = 3/4: the dividend is the numerator, the divisor the denominator') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chia đều trong thực tế: phân số và phép chia', en: 'Equal sharing: fractions as division of whole numbers' },
        url: 'https://www.youtube.com/watch?v=IY-2WovCJ_w' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết tử số, mẫu số, đọc và viết phân số', en: 'Numerator, denominator, reading and writing fractions' },
        url: 'https://www.youtube.com/watch?v=csporBAO_N4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Thực hành đọc, viết phân số qua hình vẽ chia phần', en: 'Practicing reading and writing fractions with models' },
        url: 'https://www.youtube.com/watch?v=Vt2t7BXjO4A' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tử số và mẫu số (tiếng Anh)', 'Numerator and denominator for kids (English)'),
        url: search('numerator and denominator for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Phân số là phép chia (tiếng Anh)', 'Fractions as division for kids (English)'),
        url: search('fractions as division grade 4') }
    ],

    steps: {
      hook: {
        scenario: q('Có 3 cái bánh to bằng nhau, đem chia đều cho 4 bạn.', 'There are 3 cakes of the same size. They must be shared equally among 4 friends.'),
        figure: { svg: picShare1, alt: q('3 cái bánh dài nguyên vẹn và 4 bạn A, B, C, D.', '3 whole long cakes and 4 friends A, B, C, D.') },
        prompt: q('Mỗi bạn được bao nhiêu bánh?', 'How much cake does each friend get?'),
        options: [
          { text: q('Không chia được, vì 3 bé hơn 4', 'It cannot be done, because 3 is less than 4') },
          { text: q('Mỗi bạn được 3/4 cái bánh', 'Each friend gets 3/4 of a cake') },
          { text: q('Mỗi bạn 1 cái, còn thiếu 1 cái', 'One cake each, and one cake short') }
        ],
        answer: 1,
        reveal: q('Mỗi bạn được 3/4 cái bánh. Con cắt mỗi cái bánh thành 4 phần bằng nhau, rồi mỗi bạn lấy 3 phần.\nNếu là 3 viên kẹo thì không cắt ra được, nhưng bánh thì cắt được. Hôm nay con sẽ tự tay chia thử nhé.', 'Each friend gets 3/4 of a cake. Cut every cake into 4 equal pieces, and each friend takes 3 pieces.\nIf it were 3 sweets you could not cut them, but you can cut a cake. Today you will share them yourself.')
      },

      explore: {
        intro: q('Ở đây có hai phần là **tô phân số** và **chia bánh cho các bạn**. Con cứ chạm vào từng phần bánh rồi bấm nút to.', 'Two views: **colour a fraction** and **share cakes**. Tap the pieces and press the big buttons.'),
        widget: 'm4-fractions/fraction-lab',
        tasks: [
          { id: 'three-quarters', auto: true, text: q('Con chia bánh thành 4 phần bằng nhau rồi tô 3 phần. Lúc này tử số và mẫu số là mấy?', 'Cut the cake into 4 equal pieces. Colour 3. What are the numerator and the denominator?') },
          { id: 'whole', auto: true, text: q('Thử tô hết tất cả các phần xem phân số lúc đó bằng mấy?', 'Colour every piece. What is the fraction equal to now?') },
          { id: 'share', auto: true, text: q('Con sang mục “Chia bánh cho các bạn”, chọn 3 bánh và 4 bạn, rồi bấm nút đến khi chia xong. Mỗi bạn được bao nhiêu?', 'In “Share cakes”, choose 3 cakes and 4 friends. Press the button until the sharing is done. How much does each friend get?') }
        ],
        phet: {
          sim: 'fractions-intro', locale: 'vi',
          title: q('Làm quen với phân số', 'Fractions: Intro'),
          task: q('Con thử tạo phân số 3/4 bằng cách chia hình thành 4 phần bằng nhau rồi tô 3 phần. Sau đó con tô thêm cho đủ 4/4 nhé.', 'Try to make 3/4: split a shape into 4 equal parts and fill 3. Then fill it up to 4/4.')
        }
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Phân số** cho biết con đã lấy mấy phần trong các phần **bằng nhau**.', 'A **fraction** tells how many of the **equal** parts we take.') },
          { type: 'chain', title: q('Đọc phân số 3/4', 'Reading the fraction 3/4'), items: [
            { svg: picDen, alt: q('Một thanh bánh chia 4 phần bằng nhau, đánh số 1 đến 4.', 'A cake bar cut into 4 equal pieces, numbered 1 to 4.'),
              text: q('Cắt bánh thành 4 phần bằng nhau. Số 4 là **mẫu số**.', 'Cut the cake into 4 equal pieces. 4 is the **denominator**.') },
            { svg: picNum, alt: q('Thanh bánh đó có 3 phần đầu tô màu cam.', 'The same cake bar with the first 3 pieces coloured orange.'),
              text: q('Tô màu 3 phần. Số 3 là **tử số**.', 'Colour 3 pieces. 3 is the **numerator**.') },
            { svg: picRead, alt: q('Phân số 3/4 có số 3 trên gạch ngang là tử số, số 4 ở dưới là mẫu số.', 'The fraction 3/4: 3 above the bar is the numerator, 4 below is the denominator.'),
              text: q('Viết là 3/4, đọc là “ba phần tư”.', 'Write 3/4 and say “three quarters”.') }
          ] },
          { type: 'check', question: { id: 'c-five', type: 'mcq',
            prompt: q('Cái bánh chia thành 5 phần bằng nhau và tô 2 phần. Phần đã tô là phân số nào?', 'A cake is cut into 5 equal pieces and 2 are coloured. Which fraction is coloured?'),
            figure: { svg: picFive, alt: q('Bánh tròn chia 5 phần bằng nhau, 2 phần tô màu.', 'A round cake in 5 equal pieces, 2 of them coloured.') },
            options: [
              { text: q('2/5', '2/5'), correct: true, feedback: q('Đúng rồi! Tô 2 phần nên tử số là 2, còn tất cả có 5 phần bằng nhau nên mẫu số là 5.', 'Yes! 2 coloured gives numerator 2. 5 equal pieces gives denominator 5.') },
              { text: q('5/2', '5/2'), feedback: q('Con viết ngược rồi. Số phần đã tô viết ở trên, còn tất cả các phần bằng nhau viết ở dưới.', 'That is upside down. The coloured pieces go on top, all the equal pieces go below.') },
              { text: q('2/3', '2/3'), feedback: q('3 mới chỉ là số phần trắng thôi. Mẫu số phải đếm cả 5 phần bằng nhau.', '3 is the number of white pieces. The denominator counts all 5 pieces.') }
            ],
            explain: q('Tử số đếm phần đã tô. Mẫu số đếm tất cả các phần bằng nhau.', 'The numerator counts the coloured pieces. The denominator counts all the equal pieces.') } },
          { type: 'callout', kind: 'myth', text: q('**“Mẫu số là số phần không tô.”** Không phải đâu. Mẫu số đếm **tất cả** các phần bằng nhau. Tô 2 phần, còn 3 phần trắng thì viết 2/5.', '**“The denominator is the white pieces.”** Wrong. The denominator counts **all** the equal pieces. 2 coloured and 3 white is 2/5.') },
          { type: 'figure', svg: picMyth,
            alt: q('Bánh tròn 5 phần, tô 2 phần. 2/5 có dấu đúng, 2/3 có dấu sai.', 'A round cake in 5 pieces with 2 coloured. 2/5 has a tick, 2/3 has a cross.') },
          { type: 'chain', title: q('Khi nào phân số bằng 1?', 'When is a fraction equal to 1?'), items: [
            { svg: picAlmost, alt: q('Thanh bánh 4 phần, tô 3 phần. 3/4 bé hơn 1.', 'A 4-piece cake bar with 3 coloured. 3/4 is less than 1.'),
              text: q('Tô 3 phần thì còn thiếu 1 phần mới đủ cả cái bánh.', '3 coloured: one more piece to make the whole cake.') },
            { svg: picAll, alt: q('Thanh bánh 4 phần, tô cả 4 phần. 4/4 bằng 1.', 'A 4-piece cake bar with all 4 coloured. 4/4 equals 1.'),
              text: q('Tô hết 4 phần là đủ cả bánh, nên 4/4 = 1.', 'All 4 coloured is the whole cake: 4/4 = 1.') }
          ] },
          { type: 'chain', title: q('Vì sao 3 : 4 = 3/4?', 'Why is 3 ÷ 4 = 3/4?'), items: [
            { svg: picShare1, alt: q('3 cái bánh nguyên và 4 bạn A, B, C, D.', '3 whole cakes and 4 friends A, B, C, D.'),
              text: q('Có 3 cái bánh mà 4 bạn, không đủ mỗi bạn 1 cái.', '3 cakes, 4 friends. Not enough for one cake each.') },
            { svg: picShare2, alt: q('Mỗi cái bánh cắt thành 4 phần bằng nhau, tất cả 12 phần. Mỗi phần là 1/4.', 'Each cake cut into 4 equal pieces, 12 pieces in all. Each piece is 1/4.'),
              text: q('Cắt mỗi bánh thành 4 phần bằng nhau. Mỗi phần là 1/4.', 'Cut each cake into 4 equal pieces. Each piece is 1/4.') },
            { svg: picShare3, alt: q('Mỗi bánh có một phần cho A, B, C, D. Bạn A nhận 3 phần, tức là 3/4 cái bánh.', 'Each cake has one piece for A, B, C and D. Friend A gets 3 pieces: 3/4 of a cake.'),
              text: q('Mỗi bạn lấy 1 phần ở mỗi bánh, 3 phần 1/4 là 3/4 cái.', 'Each friend takes 1 piece of every cake: 3 pieces of 1/4, that is 3/4 of a cake.') },
            { svg: picShare4, alt: q('3 : 4 = 3/4. Số 3 màu cam thành tử số, số 4 màu xanh thành mẫu số.', '3 ÷ 4 = 3/4. The orange 3 becomes the numerator, the blue 4 the denominator.'),
              text: q('3 : 4 = 3/4. Số bị chia ở trên, số chia ở dưới.', 'So 3 ÷ 4 = 3/4: dividend on top, divisor below.') }
          ] },
          { type: 'check', question: { id: 'c-share', type: 'mcq',
            prompt: q('Chia đều 2 cái bánh cho 5 bạn. Mỗi bạn được bao nhiêu cái bánh?', '2 cakes shared equally among 5 friends. How much cake does each friend get?'),
            figure: { svg: picTwoFive, alt: q('2 cái bánh nguyên và 5 bạn.', '2 whole cakes and 5 friends.') },
            options: [
              { text: q('2/5 cái bánh', '2/5 of a cake'), correct: true, feedback: q('Chuẩn rồi. Cắt mỗi bánh thành 5 phần, mỗi bạn lấy 2 phần, tức là 2 : 5 = 2/5.', 'Yes! Cut each cake into 5 pieces and each friend takes 2: 2 ÷ 5 = 2/5.') },
              { text: q('5/2 cái bánh', '5/2 of a cake'), feedback: q('Tử và mẫu bị đảo chỗ rồi. Số bánh đem chia (2) ở trên, còn số bạn (5) ở dưới.', 'Upside down. The cakes being shared (2) go on top, the friends (5) go below.') },
              { text: q('Không chia được', 'It cannot be done'), feedback: q('Bánh cắt nhỏ được mà. Con thử sang mục chia bánh, chọn 2 bánh và 5 bạn xem sao.', 'Cakes can be cut. Try it in the sharing view: 2 cakes, 5 friends.') }
            ],
            explain: q('Số bị chia là tử số, số chia là mẫu số, nên 2 : 5 = 2/5.', 'The dividend is the numerator, the divisor the denominator: 2 ÷ 5 = 2/5.') } },
          { type: 'callout', kind: 'myth', text: q('**“3 : 4 không làm được, vì 3 bé hơn 4.”** Nếu là 3 viên kẹo thì đúng là không chia được. Nhưng bánh thì cắt được, mỗi bạn 3/4 cái.', '**“3 ÷ 4 is impossible, because 3 is less than 4.”** With 3 sweets, that is true: they cannot be shared equally. But a cake can be cut: 3/4 of a cake each.') },
          { type: 'callout', kind: 'model', text: q('Trong bài này, các cái bánh đều to bằng nhau. Nhớ nhé, nửa cái bánh to có thể nhiều hơn nửa cái bánh nhỏ.', 'Here every cake is the same size. Half of a big cake can be more than half of a small one.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ 4 hình quanh phân số 3/4. Tô 3 trong 4 phần là 3/4. Mẫu số đếm tất cả, nên bánh 5 phần tô 2 là 2/5, không phải 2/3. Tô hết các phần thì 4/4 = 1. Chia đều 3 bánh cho 4 bạn, mỗi bạn lấy một phần ở mỗi bánh, tức là 3 : 4 = 3/4.', 'A map of 4 pictures around the fraction 3/4. Colour 3 of 4 pieces: 3/4. The denominator counts all pieces: a cake in 5 with 2 coloured is 2/5, not 2/3. All pieces coloured: 4/4 = 1. Sharing cakes: 3 cakes for 4 friends, one piece of each cake each, 3 ÷ 4 = 3/4.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picNum, alt: q('Thanh bánh 4 phần, tô 3 phần.', 'A 4-piece cake bar with 3 coloured.'), text: q('Tử số là số phần đã lấy.', 'Numerator: the parts taken.') },
          { svg: picDen, alt: q('Thanh bánh chia 4 phần bằng nhau.', 'A cake bar in 4 equal pieces.'), text: q('Mẫu số đếm tất cả phần bằng nhau.', 'Denominator: the equal parts.') },
          { svg: picMyth, alt: q('Bánh 5 phần tô 2 phần, viết 2/5 là đúng, 2/3 là sai.', 'A cake in 5 with 2 coloured: 2/5 right, 2/3 wrong.'), text: q('Mẫu số đếm cả phần không tô.', 'The denominator counts the white parts too.') },
          { svg: picAll, alt: q('Thanh bánh 4 phần tô hết, tức là 4/4 = 1.', 'A 4-piece bar all coloured: 4/4 = 1.'), text: q('Tô hết các phần, phân số bằng 1.', 'All parts coloured: the fraction is 1.') },
          { svg: picShare4, alt: q('3 : 4 = 3/4.', '3 ÷ 4 = 3/4.'), text: q('Phép chia có thể viết thành phân số.', 'A division can be written as a fraction.') }
        ],
        links: [
          { lesson: 'm3-fractions', note: q('Ở lớp 3 con chỉ lấy **một** phần (1/4). Lên lớp 4 con lấy **nhiều** phần, như 3/4 là ba phần 1/4.', 'In grade 3 you took **one** part (1/4). In grade 4 you take **several** (3/4 is three parts of 1/4).') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-read', type: 'mcq', kind: 'explain',
            prompt: q('Phần đã tô màu là phân số nào?', 'Which fraction is coloured?'),
            figure: { svg: picEight, alt: q('Bánh tròn chia 8 phần bằng nhau, tô 5 phần.', 'A round cake in 8 equal pieces, 5 coloured.') },
            options: [
              { text: q('5/8', '5/8'), correct: true, feedback: q('Con đếm chuẩn rồi. 5 phần đã tô là tử số, còn 8 phần bằng nhau là mẫu số.', 'Yes! 5 coloured is the numerator, 8 equal pieces is the denominator.') },
              { text: q('8/5', '8/5'), feedback: q('Tử số và mẫu số bị đổi chỗ rồi. Số phần đã tô phải nằm trên gạch ngang.', 'Upside down. The coloured pieces go above the bar.') },
              { text: q('5/3', '5/3'), feedback: q('Con đang đếm 3 phần trắng đấy. Mẫu số phải tính cả 8 phần bằng nhau.', '3 is the white pieces. The denominator counts all 8.') }
            ],
            explain: q('Con đếm phần đã tô để viết tử số, đếm tất cả các phần để viết mẫu số.', 'Count the coloured pieces for the numerator and all pieces for the denominator.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lan tô 2 phần, để trắng 3 phần, rồi viết là 2/3. Lan sai ở đâu?', 'Lan colours 2 pieces, and 3 stay white. Lan writes 2/3. What is wrong?'),
            figure: { svg: picLan, alt: q('Thanh bánh 5 phần bằng nhau, tô 2 phần.', 'A cake bar in 5 equal pieces, 2 coloured.') },
            options: [
              { text: q('Mẫu số phải đếm cả 5 phần', 'The denominator must count all 5'), correct: true, feedback: q('Con nhìn đúng chỗ rồi. Cả bánh có 2 + 3 = 5 phần bằng nhau, nên phải viết là 2/5.', 'Yes! 2 + 3 = 5 equal pieces, so it is 2/5.') },
              { text: q('Lan đúng, 2 phần tô và 3 phần trắng', 'Lan is right: 2 coloured, 3 white'), feedback: q('Không phải thế đâu. Mẫu số không chỉ đếm phần trắng, mà đếm tất cả các phần bằng nhau.', 'The denominator does not count only the white pieces. It counts all the equal pieces.') },
              { text: q('Lan phải viết ngược là 3/2', 'Lan should write it as 3/2'), feedback: q('Viết 3/2 vẫn chỉ đếm phần trắng thôi. Mẫu số phải đếm cả 5 phần.', '3/2 still uses only the white pieces. Count all 5.') }
            ],
            explain: q('Mẫu số là tổng số phần bằng nhau của cả cái bánh, gồm cả phần tô lẫn phần trắng.', 'The denominator is all the equal pieces of the cake, coloured and white.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Chia 3 cái bánh cho 4 bạn thì mỗi bạn được 3/4 cái. Nếu có 4 cái bánh mà vẫn 4 bạn thì mỗi bạn được bao nhiêu?', '3 cakes for 4 friends gives 3/4 of a cake each. What if there are 4 cakes and still 4 friends?'),
            options: [
              { text: q('Mỗi bạn được đúng 1 cái', 'Exactly 1 cake each'), correct: true, feedback: q('Đúng rồi, 4 : 4 = 4/4 = 1 cái bánh.', 'Yes! 4 ÷ 4 = 4/4 = 1 whole cake.') },
              { text: q('Mỗi bạn vẫn được 3/4 cái', 'Still 3/4 of a cake each'), feedback: q('Con nghĩ lại xem. Thêm bánh mà số bạn vẫn vậy thì mỗi bạn phải được nhiều hơn chứ.', 'More cake with the same friends means more for each.') },
              { text: q('Mỗi bạn được 4/3 cái bánh', '4/3 of a cake each'), feedback: q('3 là số bánh lúc trước. Bây giờ có 4 bánh và 4 bạn, nên là 4 : 4 = 4/4.', '3 was the number of cakes before. Now there are 4 cakes and 4 friends, so it is 4 ÷ 4 = 4/4.') }
            ],
            explain: q('Tử số bằng mẫu số thì phân số bằng 1.', 'When the numerator equals the denominator, the fraction is 1.') },

          { id: 'p-one', type: 'classify', kind: 'explain',
            prompt: q('Phân số nào bằng 1, phân số nào bé hơn 1?', 'Which fractions equal 1 and which are less than 1?'),
            buckets: [ { id: 'less', label: q('Bé hơn 1 (chưa đủ cả bánh)', 'Less than 1 (not a whole cake)') }, { id: 'one', label: q('Bằng 1 (đủ cả bánh)', 'Equal to 1 (a whole cake)') } ],
            items: [
              { text: q('3/4', '3/4'), bucket: 'less', feedback: q('Mới tô 3 trong 4 phần, còn thiếu 1 phần nữa.', '3 of 4 pieces: one piece is missing.') },
              { text: q('5/5', '5/5'), bucket: 'one', feedback: q('Tô hết cả 5 trong 5 phần là đủ một cái bánh.', 'All 5 of 5 pieces: the whole cake.') },
              { text: q('1/2', '1/2'), bucket: 'less', feedback: q('Mới được nửa cái bánh, chưa đủ cả cái.', 'Half a cake, not a whole one.') },
              { text: q('8/8', '8/8'), bucket: 'one', feedback: q('Lấy đủ 8 trong 8 phần là cả cái bánh.', '8 of 8 pieces: the whole cake.') },
              { text: q('6/7', '6/7'), bucket: 'less', feedback: q('Còn thiếu 1 phần nữa mới đủ 7/7.', 'One more piece is needed to make 7/7.') },
              { text: q('2/2', '2/2'), bucket: 'one', feedback: q('2 nửa ghép lại là cả cái bánh.', 'Two halves make the whole cake.') }
            ],
            explain: q('Tử số bằng mẫu số thì phân số bằng 1. Tử số bé hơn mẫu số thì phân số bé hơn 1.', 'Numerator equal to the denominator: 1. Numerator smaller: less than 1.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Một cái bánh chia thành 6 phần bằng nhau. Con hãy xếp các phân số từ bé đến lớn.', 'One cake cut into 6 equal pieces. Put these in order, smallest first.'),
            items: [
              { text: q('1/6', '1/6') },
              { text: q('2/6', '2/6') },
              { text: q('4/6', '4/6') },
              { text: q('5/6', '5/6') },
              { text: q('6/6', '6/6') }
            ],
            wrongFeedback: q('Mỗi phần đều to bằng nhau, nên lấy nhiều phần hơn thì được nhiều bánh hơn. Con thử so sánh các tử số xem.', 'The pieces are all the same size, so more pieces means more cake. Look at the numerators.'),
            explain: q('Cùng mẫu số thì phân số nào có tử số lớn hơn sẽ lớn hơn. 6/6 là cả cái bánh.', 'With the same denominator, the bigger numerator is the bigger fraction. 6/6 is the whole cake.') },

          { id: 'p-divide', type: 'mcq', kind: 'explain',
            prompt: q('Con hãy viết 5 : 7 thành phân số.', 'Write 5 ÷ 7 as a fraction.'),
            options: [
              { text: q('5/7', '5/7'), correct: true, feedback: q('Đúng vậy, số bị chia 5 là tử số, còn số chia 7 là mẫu số.', 'Yes! The dividend 5 is the numerator, the divisor 7 the denominator.') },
              { text: q('7/5', '7/5'), feedback: q('Bị đảo ngược rồi. Chia 5 bánh cho 7 bạn thì số bánh phải nằm trên.', 'Upside down. 5 cakes for 7 friends: the cakes go on top.') },
              { text: q('5/12', '5/12'), feedback: q('12 là do lấy 5 + 7. Mẫu số chỉ là số chia thôi, con đừng cộng hai số lại.', '12 is 5 + 7. The denominator is the divisor; do not add the numbers.') }
            ],
            explain: q('Phép chia a : b viết thành phân số a/b, với b khác 0.', 'a ÷ b is written as the fraction a/b (b is not 0).') },

          { id: 'p-connect', type: 'numeric', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 474\" role=\"img\" aria-label=\"Sơ đồ nối một phần tư lớp 3 với phân số 3/4 lớp 4\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Một phần mấy</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Unit fraction</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">1/4 = 1 miếng trong 4</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">1/4 = 1 piece out of 4</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Chia đều thành 4 phần bằng</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"190\" font-size=\"22\">nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"213\" font-size=\"18\">Split into 4 equal parts</text></g><path d=\"M200,237 L200,265 M193,256 L200,265 L207,256\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"271\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"305\" font-size=\"22\">Lớp 4: Phân số 3/4</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"328\" font-size=\"18\">Gr 4: Fraction 3/4</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"362\" font-size=\"24\">3/4 = 3 miếng 1/4</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"387\" font-size=\"19\">3/4 = 3 pieces of 1/4</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"419\" font-size=\"22\">Tử số đếm số miếng lấy</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"442\" font-size=\"18\">Numerator counts pieces taken</text></g></svg>", alt: {"vi":"Phân số 3/4 gồm 3 phần bằng nhau, mỗi phần là 1/4 đã học ở lớp 3.","en":"The fraction 3/4 consists of 3 equal parts of size 1/4 learned in grade 3."} },
            prompt: q('Ở lớp 3, con đã biết 1/4 là một phần tư. Vậy 3/4 gồm mấy phần 1/4?', 'In grade 3 you learned 1/4 is one quarter. How many quarters make 3/4?'),
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 4, feedback: q('4 là mẫu số, cho biết cả bánh có 4 phần. Còn đề bài đang hỏi con đã lấy mấy phần.', '4 is the denominator: the cake has 4 pieces. The question asks how many are taken.') },
              { value: 1, feedback: q('1/4 chỉ là một phần. Con đếm xem 3/4 gồm mấy phần như thế.', '1/4 is just one piece. 3/4 has more of those pieces.') }
            ],
            wrongFeedback: q('Con nhìn lại thanh bánh có 4 phần đã tô 3 phần xem.', 'Look again at the 4-piece bar with 3 pieces coloured.'),
            explain: q('3/4 là 3 phần, mỗi phần là 1/4.', '3/4 is 3 pieces, each of them 1/4.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 2 "Fraction Equivalence and Comparison", CC BY 4.0; words and pictures our own) */
          { id: 'm4-fr-whatif-den', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu chia bánh thành 8 phần bằng nhau thay vì 5, rồi vẫn lấy 2 phần, con được nhiều hay ít hơn?', 'If you cut the cake into 8 equal parts instead of 5 and still take 2, do you get more or less?'),
            figure: { svg: picFiveEight, alt: q('Hai thanh bánh dài bằng nhau chưa tô màu: thanh trên chia 5 phần bằng nhau, thanh dưới chia 8 phần bằng nhau.', 'Two equal unshaded cake bars: top cut into 5 equal parts, bottom cut into 8 equal parts.') },
            options: [
              { text: q('Ít hơn, vì mỗi phần nhỏ hơn', 'Less, because each part is smaller'), correct: true, feedback: q('Đúng! Chia cùng cái bánh thành 8 phần thì mỗi phần 1/8 nhỏ hơn 1/5, nên 2/8 bé hơn 2/5.', 'Right! Cutting the same cake into 8 makes each 1/8 smaller than 1/5, so 2/8 is less than 2/5.') },
              { text: q('Nhiều hơn, vì 8 lớn hơn 5', 'More, because 8 is bigger than 5'), feedback: q('Số phần chia càng nhiều thì từng miếng bánh càng nhỏ đi, nên 2 miếng 1/8 ít hơn 2 miếng 1/5.', 'More pieces means each slice is smaller, so 2 slices of 1/8 are less than 2 slices of 1/5.') },
              { text: q('Bằng nhau, vì đều lấy 2 phần', 'The same, because both take 2 pieces'), feedback: q('Cùng lấy 2 miếng nhưng kích thước mỗi miếng khác nhau: miếng 1/8 nhỏ hơn miếng 1/5.', 'Both take 2 slices, but the slices are different sizes: 1/8 is smaller than 1/5.') }
            ],
            explain: q('Cùng một cái bánh, chia nhiều phần bằng nhau hơn (8 phần) thì mỗi phần nhỏ hơn, nên 2/8 < 2/5.', 'For the same cake, cutting into more equal parts (8) makes each part smaller, so 2/8 < 2/5.') }
        ]
      },

      apply: {
        intro: q('Phân số có ở quanh ta, như thanh sô-cô-la, sợi dây hay ổ bánh mì chia cho bạn. Con làm thử nhé.', 'Fractions are everywhere: a chocolate bar, a piece of string, bread shared with friends. Try these.'),
        figure: { svg: figChoco,
          alt: q('Thanh sô-cô-la 8 ô bằng nhau. 3 ô đã ăn chỉ còn nét đứt.', 'A chocolate bar of 8 equal squares. The 3 eaten squares are dashed outlines.'),
          caption: q('Con đã ăn 3 ô trong 8 ô.', 'You ate 3 of the 8 squares.') },
        questions: [
          { id: 'a-choco', type: 'mcq', kind: 'real-world',
            prompt: q('Thanh sô-cô-la có 8 ô bằng nhau. Con ăn 3 ô thì đã ăn mấy phần thanh sô-cô-la?', 'A chocolate bar has 8 equal squares. You eat 3. What fraction of the bar did you eat?'),
            options: [
              { text: q('3/8', '3/8'), correct: true, feedback: q('Đúng rồi, con đã ăn 3 ô trong 8 ô bằng nhau.', 'Yes! 3 eaten out of 8 equal squares.') },
              { text: q('3/5', '3/5'), feedback: q('Con đang đếm ô còn lại rồi, 5 là số ô chưa ăn. Mẫu số phải đếm cả 8 ô.', '5 is the squares left. The denominator counts all 8.') },
              { text: q('8/3', '8/3'), feedback: q('Con đặt nhầm chỗ tử số và mẫu số rồi. Số ô đã ăn phải nằm trên.', 'Upside down. The squares eaten go on top.') }
            ],
            explain: q('Số ô đã ăn viết trên, cả thanh viết dưới.', 'The part eaten on top, the whole bar below.') },

          { id: 'a-bread', type: 'mcq', kind: 'real-world',
            prompt: q('Chia đều 2 ổ bánh mì cho 3 bạn. Mỗi bạn được bao nhiêu?', '2 loaves of bread shared equally among 3 friends. How much does each get?'),
            options: [
              { text: q('2/3 ổ bánh mì', '2/3 of a loaf'), correct: true, feedback: q('Đúng rồi, 2 : 3 = 2/3. Cắt mỗi ổ thành 3 phần, rồi mỗi bạn lấy 2 phần.', 'Yes! 2 ÷ 3 = 2/3. Cut each loaf into 3 and each friend takes 2 pieces.') },
              { text: q('3/2 ổ bánh mì', '3/2 of a loaf'), feedback: q('Nhầm vị trí trên dưới rồi. Số ổ bánh (2) ở trên, còn số bạn (3) ở dưới.', 'Upside down. Loaves (2) on top, friends (3) below.') },
              { text: q('Không chia đều được', 'It cannot be shared'), feedback: q('Bánh mì cắt nhỏ được mà. Ở bài này, ta viết 2 : 3 thành 2/3.', 'Bread can be cut. In this lesson, 2 ÷ 3 can be written as 2/3.') }
            ],
            explain: q('Chia đều a cái cho b bạn thì mỗi bạn được a/b cái.', 'Sharing a things equally among b friends gives a/b each.') },

          { id: 'a-ribbon', type: 'mcq', kind: 'real-world',
            prompt: q('Một sợi dây chia thành 10 đoạn bằng nhau. Con cắt lấy 7 đoạn. Con đã lấy mấy phần sợi dây?', 'A string is split into 10 equal bits. You cut off 7 bits. What fraction of the string did you take?'),
            options: [
              { text: q('7/10', '7/10'), correct: true, feedback: q('Tốt lắm, con đã lấy 7 trong 10 đoạn bằng nhau.', 'Yes! 7 of 10 equal bits.') },
              { text: q('3/10', '3/10'), feedback: q('Con đang nhìn phần còn lại rồi. 3/10 là phần chưa cắt, còn con cắt lấy 7 đoạn.', '3/10 is what is left. You took 7 bits.') },
              { text: q('7/3', '7/3'), feedback: q('Con thử đếm lại xem, 3 là số đoạn còn lại. Mẫu số phải đếm cả 10 đoạn.', '3 is the bits left. The denominator counts all 10.') }
            ],
            explain: q('Số phần đã lấy viết trên gạch ngang, tổng số phần bằng nhau viết dưới gạch ngang.', 'The part taken above the bar, all the equal parts below it.') }
        ],
        mission: q('Con lấy một tờ giấy, gấp đôi rồi gấp đôi lần nữa để có 4 phần bằng nhau. Con tô 3 phần, đó chính là 3/4 tờ giấy. Sau đó con thử gấp 8 phần rồi tô 5/8 nhé.', 'Take a sheet of paper. Fold it in half, then in half again, to get 4 equal parts. Colour 3: that is 3/4 of the sheet. Then try 8 parts and colour 5/8.')
      },

      review: {
        cards: [
          { id: 'num-den', front: q('Trong phân số 3/4, số nào là tử số, số nào là mẫu số?', 'In 3/4, which number is the numerator and which the denominator?'),
            back: q('3 là tử số, cho biết số phần đã lấy. 4 là mẫu số, cho biết số phần bằng nhau.', '3 is the numerator: the parts taken. 4 is the denominator: the equal parts.'),
            figure: { svg: picRead, alt: q('Số 3 trên gạch ngang là tử số, số 4 ở dưới là mẫu số.', '3 above the bar is the numerator, 4 below is the denominator.') } },
          { id: 'read', front: q('Phân số 5/8 đọc thế nào?', 'How do you say 5/8?'),
            back: q('Năm phần tám.', 'Five eighths.') },
          { id: 'white', front: q('Tô 2 phần, còn 3 phần trắng. Vì sao viết 2/5 chứ không phải 2/3?', '2 pieces coloured, 3 white. Why is it 2/5 and not 2/3?'),
            back: q('Vì mẫu số đếm tất cả các phần bằng nhau, tức 2 + 3 = 5 phần.', 'The denominator counts all the equal pieces: 2 + 3 = 5.') },
          { id: 'one', front: q('Khi nào phân số bằng 1? Con nêu một ví dụ xem.', 'When is a fraction equal to 1? Give an example.'),
            back: q('Khi tử số bằng mẫu số, ví dụ 4/4 là tô hết cả cái bánh.', 'When the numerator equals the denominator, like 4/4: the whole cake is coloured.') },
          { id: 'divide', front: q('Vì sao 3 : 4 = 3/4?', 'Why is 3 ÷ 4 = 3/4?'),
            back: q('Cắt mỗi bánh thành 4 phần, mỗi bạn lấy 1 phần ở mỗi bánh, được 3 phần 1/4 tức là 3/4.', 'Cut each cake into 4 pieces and each friend takes 1 piece of every cake: 3 quarters make 3/4.'),
            figure: { svg: picShare3, alt: q('3 bánh cắt thành 4 phần, bạn A nhận 3 phần là 3/4.', '3 cakes cut in 4, friend A gets 3 pieces: 3/4.') } },
          { id: 'from-grade3', front: q('1/4 ở lớp 3 và 3/4 ở lớp 4 khác nhau thế nào?', 'How is 1/4 from grade 3 different from 3/4 in grade 4?'),
            back: q('1/4 là lấy một phần trong 4 phần bằng nhau. 3/4 là lấy ba phần như thế.', '1/4 is one of 4 equal parts. 3/4 is three of those parts.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
