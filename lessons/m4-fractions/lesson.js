/* [Opus] m4-fractions - Phân số: tử số, mẫu số, phân số và phép chia (lớp 4). Original text and figures.
 * Builds on m3-fractions (one of equal parts, 1/n) and m3-mul-div (12 : 3 = 4).
 * Every piece of cake is <rect|path class="pc ...">: "pc on" = coloured, "pc fK" = given to friend K. Children are <circle class="kid">.
 * tests/m4-fractions.test.js counts them, so the numbers in the words match what is drawn. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626', GREEN = '#15803d', STROKE = '#78350f';
  var ON = '#f59e0b', OFF = '#fef3c7', NUMC = '#b45309', DENC = '#1d4ed8';
  var FRIEND = ['#f59e0b', '#38bdf8', '#a78bfa', '#4ade80', '#f472b6'], LETTER = ['A', 'B', 'C', 'D', 'E'];

  /* Rule 91 bilingual SVG text helper: VI >= 21, EN >= 18, gap >= 1.1*viSize; plain <text> when VI === EN */
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21, fw = opts.weight || 800, fill = opts.fill || INK, anc = opts.anchor || 'middle';
    var enFs = Math.max(18, opts.enSize || Math.round(fs * 0.85));
    var gap = Math.ceil(fs * 1.15);
    if (String(vi).trim().toLowerCase() === String(en).trim().toLowerCase()) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="' + fw + '" fill="' + fill + '">' + en + '</text></g>';
  }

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
  var picDen = card(cut(40, 32, 320, 84, 4, 0) + nums(4, 4, 40, 82, 320) + T(200, 162, '4 phần bằng nhau', '4 equal pieces', { size: 22, weight: 800, fill: DENC }), 212);
  var picNum = card(cut(40, 32, 320, 84, 4, 3) + nums(4, 3, 40, 82, 320) + T(200, 162, 'tô 3 phần', '3 pieces coloured', { size: 22, weight: 800, fill: NUMC }), 212);
  var picRead = card(frac(90, 92, 3, 4, 58, NUMC, DENC) +
    arrow(196, 74, 134, 74, MUTED) + T(288, 72, 'tử số', 'numerator', { size: 22, weight: 800, fill: NUMC }) +
    arrow(196, 152, 134, 152, MUTED) + T(288, 152, 'mẫu số', 'denominator', { size: 22, weight: 800, fill: DENC }), 220);
  /* check: a round cake in 5, 2 coloured */
  var picFive = card(pie(200, 110, 92, 5, 2));
  /* myth: 2 coloured + 3 white = 5 pieces, so 2/5 (not 2/3) */
  var picMyth = card(pie(110, 104, 82, 5, 2) +
    T(272, 82, '2/5', '2/5', { size: 40, weight: 800, fill: GREEN }) + tick(326, 56) +
    T(272, 172, '2/3', '2/3', { size: 40, weight: 800, fill: RED }) + cross(326, 142));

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
  var picShare4 = card(T(60, 96, '3', '3', { size: 48, weight: 800, fill: NUMC }) + T(100, 96, ':', '÷', { size: 48, enSize: 48, weight: 800, fill: INK }).replace('class="en"', 'class="en en-swap"') +
    T(140, 96, '4', '4', { size: 48, weight: 800, fill: DENC }) + T(200, 96, '=', '=', { size: 48, weight: 800, fill: INK }) +
    frac(280, 74, 3, 4, 48, NUMC, DENC) + T(200, 178, '3 bánh, 4 bạn', '3 cakes, 4 friends', { size: 21, weight: 700, fill: MUTED }), 224);
  /* check: 4 cakes, 5 friends */
  var picFourFive = card(wholeCake(30, 22, 200, 36) + wholeCake(30, 68, 200, 36) + wholeCake(30, 114, 200, 36) + wholeCake(30, 160, 200, 36) +
    kid(272, 60, 0) + kid(322, 60, 1) + kid(372, 60, 2) + kid(297, 156, 3) + kid(347, 156, 4));

  /* Summary map (Rule 91: viewBox width <= 400; preserves exact counts: coloured 12, pieces 25, kids 1) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 916" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="916" rx="16" fill="#f8fafc"/>';
    s += '<circle cx="200" cy="54" r="42" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + frac(200, 46, 3, 4, 24, NUMC, DENC);
    /* Card 1: 3/4 (4 pieces, 3 coloured) */
    s += '<rect x="14" y="110" width="372" height="186" rx="16" fill="#fff" stroke="' + NUMC + '" stroke-width="3"/>';
    s += cut(40, 126, 320, 58, 4, 3);
    s += T(200, 222, 'Tô 3 trong 4 phần: 3/4', '3 of 4 pieces: 3/4', { size: 21, weight: 800, fill: NUMC });
    /* Card 2: 2/5 (5 pieces, 2 coloured) */
    s += '<rect x="14" y="310" width="372" height="186" rx="16" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>';
    s += pie(116, 368, 44, 5, 2) + T(244, 380, '2/5', '2/5', { size: 32, weight: 800, fill: GREEN }) + tick(294, 354, 0.8);
    s += T(200, 444, 'Mẫu số đếm tất cả (2/5)', 'Denominator counts all', { size: 21, weight: 800, fill: GREEN });
    /* Card 3: 4/4 = 1 (4 pieces, 4 coloured) */
    s += '<rect x="14" y="510" width="372" height="186" rx="16" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += cut(40, 526, 320, 58, 4, 4);
    s += T(200, 622, 'Tô hết các phần: 4/4 = 1', 'All pieces: 4/4 = 1', { size: 21, weight: 800, fill: PURPLE });
    /* Card 4: 3 : 4 = 3/4 (12 pieces, 3 coloured, 1 kid) */
    s += '<rect x="14" y="710" width="372" height="190" rx="16" fill="#fff" stroke="' + DENC + '" stroke-width="3"/>';
    s += cut(36, 724, 176, 22, 4, 1) + cut(36, 752, 176, 22, 4, 1) + cut(36, 780, 176, 22, 4, 1) + kid(294, 760, 0, 1.0);
    s += T(200, 844, 'Chia bánh: 3 : 4 = 3/4', 'Sharing: 3 ÷ 4 = 3/4', { size: 21, weight: 800, fill: DENC });
    return s + '</svg>';
  })();

  /* practice and apply figures */
  var picSeven = card(pie(200, 110, 95, 7, 4));
  var picLan = card(cut(40, 50, 320, 96, 5, 2));
  var picConnect = card(cut(40, 40, 320, 70, 4, 1) + T(200, 146, 'đang có 1/4', '1/4 so far', { size: 22, weight: 800, fill: DENC }), 192);

  var figChoco = (function () {
    var s = '', n = 0;
    for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++, n++) {
      s += '<rect class="pc' + (n < 3 ? ' on' : '') + '" x="' + (68 + c * 68) + '" y="' + (18 + r * 68) + '" width="60" height="60" rx="6" fill="' + (n < 3 ? '#ffffff' : '#7c4a2d') + '" stroke="#3f2414" stroke-width="4"' + (n < 3 ? ' stroke-dasharray="8 6"' : '') + '/>';
    }
    return card(s + T(200, 176, '8 ô bằng nhau', '8 equal squares', { size: 21, weight: 800, fill: INK }), 222);
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 2 "Fraction Equivalence and Comparison", CC BY 4.0; words and pictures our own) ---------- */
  /* practice, after p-connect: two equal bars (240 px), the top one cut into 5 equal pieces (48 px), the bottom one into 8 (30 px).
   * Nothing is coloured: the child decides alone whether 2 of the eighths is more or less than 2 of the fifths. */
  var picFiveEight = card(cut(40, 44, 240, 48, 5, 0) + cut(40, 124, 240, 48, 8, 0) +
    T(340, 68, '5 phần', '5 parts', { size: 22, weight: 800, fill: DENC }) +
    T(340, 148, '8 phần', '8 parts', { size: 22, weight: 800, fill: DENC }), 204);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-fractions',
    version: 6,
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
            prompt: q('Chia đều 4 cái bánh cho 5 bạn. Mỗi bạn được bao nhiêu cái bánh?', '4 cakes shared equally among 5 friends. How much cake does each friend get?'),
            figure: { svg: picFourFive, alt: q('4 cái bánh nguyên và 5 bạn.', '4 whole cakes and 5 friends.') },
            options: [
              { text: q('4/5 cái bánh', '4/5 of a cake'), correct: true, feedback: q('Chuẩn rồi. Cắt mỗi bánh thành 5 phần, mỗi bạn lấy 4 phần, tức là 4 : 5 = 4/5.', 'Yes! Cut each cake into 5 pieces and each friend takes 4: 4 ÷ 5 = 4/5.') },
              { text: q('5/4 cái bánh', '5/4 of a cake'), feedback: q('Tử và mẫu bị đảo chỗ rồi. Số bánh đem chia (4) ở trên, còn số bạn (5) ở dưới.', 'Upside down. The cakes being shared (4) go on top, the friends (5) go below.') },
              { text: q('Không chia được', 'It cannot be done'), feedback: q('Bánh cắt nhỏ được mà. Con thử sang mục chia bánh, chọn 4 bánh và 5 bạn xem sao.', 'Cakes can be cut. Try it in the sharing view: 4 cakes, 5 friends.') }
            ],
            explain: q('Số bị chia là tử số, số chia là mẫu số, nên 4 : 5 = 4/5.', 'The dividend is the numerator, the divisor the denominator: 4 ÷ 5 = 4/5.') } },
          { type: 'callout', kind: 'myth', text: q('**“3 : 4 không làm được, vì 3 bé hơn 4.”** Nếu là 3 viên kẹo thì đúng là không chia được. Nhưng bánh thì cắt được, mỗi bạn 3/4 cái.', '**“3 ÷ 4 is impossible, because 3 is less than 4.”** With 3 sweets, that is true: they cannot be shared equally. But a cake can be cut: 3/4 of a cake each.') },
          { type: 'callout', kind: 'model', text: q('Trong bài này, các cái bánh đều to bằng nhau. Nhớ nhé, nửa cái bánh to có thể nhiều hơn nửa cái bánh nhỏ.', 'Here every cake is the same size. Half of a big cake can be more than half of a small one.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ 4 thẻ quanh phân số 3/4. Tô 3 trong 4 phần là 3/4. Mẫu số đếm tất cả, nên bánh 5 phần tô 2 là 2/5. Tô hết các phần thì 4/4 = 1. Chia đều 3 bánh cho 4 bạn, mỗi bạn lấy một phần ở mỗi bánh, tức là 3 : 4 = 3/4.', 'A map of 4 cards around 3/4. Colour 3 of 4 pieces: 3/4. The denominator counts all pieces: a cake in 5 with 2 coloured is 2/5. All pieces coloured: 4/4 = 1. Sharing 3 cakes for 4 friends gives 3 ÷ 4 = 3/4.'),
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
            figure: { svg: picSeven, alt: q('Bánh tròn chia 7 phần bằng nhau, tô 4 phần.', 'A round cake in 7 equal pieces, 4 coloured.') },
            options: [
              { text: q('4/7', '4/7'), correct: true, feedback: q('Con đếm chuẩn rồi. 4 phần đã tô là tử số, còn 7 phần bằng nhau là mẫu số.', 'Yes! 4 coloured is the numerator, 7 equal pieces is the denominator.') },
              { text: q('7/4', '7/4'), feedback: q('Tử số và mẫu số bị đổi chỗ rồi. Số phần đã tô phải nằm trên gạch ngang.', 'Upside down. The coloured pieces go above the bar.') },
              { text: q('4/3', '4/3'), feedback: q('Con đang đếm 3 phần trắng đấy. Mẫu số phải tính cả 7 phần bằng nhau.', '3 is the white pieces. The denominator counts all 7.') }
            ],
            explain: q('Con đếm phần đã tô để viết tử số, đếm tất cả các phần để viết mẫu số.', 'Count the coloured pieces for the numerator and all pieces for the denominator.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Thanh bánh 5 phần bằng nhau đã tô 2 phần. Lan tô thêm 1 phần rồi viết 3/6. Lan nhầm ở đâu?', '2 of the 5 equal parts are coloured. Lan colours 1 more and writes 3/6. What is the mistake?'),
            figure: { svg: picLan, alt: q('Thanh bánh 5 phần bằng nhau, tô 2 phần màu cam.', 'A cake bar in 5 equal pieces, 2 coloured orange.') },
            options: [
              { text: q('Mẫu số vẫn là 5, không phải 6', 'The denominator is still 5, not 6'), correct: true, feedback: q('Con tìm đúng lỗi rồi. Tô thêm không làm bánh có thêm phần nào, nên phải viết 3/5.', 'Yes! Colouring one more does not add a part to the bar, so it is 3/5.') },
              { text: q('Tử số vẫn là 2, không phải 3', 'The numerator is still 2, not 3'), feedback: q('Tử số đếm phần đã tô. Lúc đầu 2 phần, tô thêm 1 phần thì thành 3 rồi.', 'The numerator counts the coloured parts. There were 2, and 1 more makes 3.') },
              { text: q('Phải viết 3/2, vì còn 2 phần trắng', 'It is 3/2, as 2 parts are white'), feedback: q('Mẫu số không chỉ đếm phần trắng. Con đếm tất cả các phần của thanh bánh xem.', 'The denominator does not count only the white parts. Count all the parts of the bar.') }
            ],
            explain: q('Tô thêm 1 phần thì tử số là 3. Bánh vẫn có 5 phần: 3/5.', 'One more coloured makes the numerator 3. There are still 5 parts: 3/5.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Chia 3 cái bánh cho 4 bạn thì mỗi bạn được 3/4 cái. Nếu có 4 cái bánh mà vẫn 4 bạn thì mỗi bạn được bao nhiêu?', '3 cakes for 4 friends gives 3/4 of a cake each. What if there are 4 cakes and still 4 friends?'),
            options: [
              { text: q('Mỗi bạn được đúng 1 cái bánh', 'Exactly 1 cake for each friend'), correct: true, feedback: q('Đúng rồi, 4 : 4 = 4/4 = 1 cái bánh.', 'Yes! 4 ÷ 4 = 4/4 = 1 whole cake.') },
              { text: q('Mỗi bạn vẫn được 3/4 cái bánh', 'Still 3/4 of a cake for each friend'), feedback: q('Con nghĩ lại xem. Thêm bánh mà số bạn vẫn vậy thì mỗi bạn phải được nhiều hơn chứ.', 'More cake with the same friends means more for each.') },
              { text: q('Mỗi bạn được 4/3 cái bánh', '4/3 of a cake for each friend'), feedback: q('3 là số bánh lúc trước. Bây giờ có 4 bánh và 4 bạn, nên là 4 : 4 = 4/4.', '3 was the number of cakes before. Now there are 4 cakes and 4 friends, so it is 4 ÷ 4 = 4/4.') }
            ],
            explain: q('Tử số bằng mẫu số thì phân số bằng 1.', 'When the numerator equals the denominator, the fraction is 1.') },

          { id: 'p-one', type: 'classify', kind: 'explain',
            prompt: q('Phân số nào bằng 1, phân số nào bé hơn 1?', 'Which fractions equal 1 and which are less than 1?'),
            buckets: [ { id: 'less', label: q('Bé hơn 1 (chưa đủ cả bánh)', 'Less than 1 (not a whole cake)') }, { id: 'one', label: q('Bằng 1 (đủ cả bánh)', 'Equal to 1 (a whole cake)') } ],
            items: [
              { text: q('7/9', '7/9'), bucket: 'less', feedback: q('Mới tô 7 trong 9 phần, còn thiếu 2 phần nữa.', '7 of 9 pieces: two pieces are missing.') },
              { text: q('5/5', '5/5'), bucket: 'one', feedback: q('Tô hết cả 5 trong 5 phần là đủ một cái bánh.', 'All 5 of 5 pieces: the whole cake.') },
              { text: q('1/2', '1/2'), bucket: 'less', feedback: q('Mới được nửa cái bánh, chưa đủ cả cái.', 'Half a cake, not a whole one.') },
              { text: q('8/8', '8/8'), bucket: 'one', feedback: q('Lấy đủ 8 trong 8 phần là cả cái bánh.', '8 of 8 pieces: the whole cake.') },
              { text: q('6/7', '6/7'), bucket: 'less', feedback: q('Còn thiếu 1 phần nữa mới đủ 7/7.', 'One more piece is needed to make 7/7.') },
              { text: q('2/2', '2/2'), bucket: 'one', feedback: q('2 nửa ghép lại là cả cái bánh.', 'Two halves make the whole cake.') }
            ],
            explain: q('Tử số bằng mẫu số thì phân số bằng 1. Tử số bé hơn mẫu số thì phân số bé hơn 1.', 'Numerator equal to the denominator: 1. Numerator smaller: less than 1.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Cắt bánh thành 6 phần bằng nhau. Con xếp năm phân số từ bé đến lớn.', 'A cake is cut into 6 equal parts. Put the five fractions in order, smallest first.'),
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
            figure: { svg: picConnect, alt: q('Thanh bánh chia 4 phần bằng nhau, đang có 1 phần.', 'A cake bar in 4 equal parts; you have 1 part.') },
            prompt: q('Ở lớp 3, con đã biết 1/4 cái bánh. Con có 1/4 cái, cần thêm mấy phần 1/4 nữa để đủ cả cái bánh?', 'In grade 3 you learned 1/4 of a cake. You have 1/4. How many more quarters make the whole cake?'),
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 4, feedback: q('4 là số phần của cả bánh. Con đã có sẵn 1 phần rồi.', '4 is the whole cake. You already have 1 part.') },
              { value: 1, feedback: q('1 là phần con đang có. Đề hỏi cần thêm mấy phần.', '1 is what you have. The question asks how many more.') }
            ],
            wrongFeedback: q('Con đếm các ô chưa tô.', 'Count the uncoloured parts.'),
            explain: q('Cả bánh là 4/4, tức 4 phần 1/4. Đã có 1 phần, cần thêm 3 phần.', 'The whole cake is 4/4, that is 4 quarters. You have 1, so you need 3 more.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 2 "Fraction Equivalence and Comparison", CC BY 4.0; words and pictures our own) */
          { id: 'm4-fr-whatif-den', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu chia bánh thành 8 phần bằng nhau thay vì 5, rồi vẫn lấy 2 phần, con được nhiều hay ít hơn?', 'If you cut the cake into 8 equal parts instead of 5 and still take 2, do you get more or less?'),
            figure: { svg: picFiveEight, alt: q('Hai thanh bánh dài bằng nhau chưa tô màu: thanh trên chia 5 phần bằng nhau, thanh dưới chia 8 phần bằng nhau.', 'Two equal unshaded cake bars: top cut into 5 equal parts, bottom cut into 8 equal parts.') },
            options: [
              { text: q('Ít hơn, vì mỗi phần nhỏ hơn', 'Less, because each part is smaller'), correct: true, feedback: q('Đúng! Chia cùng cái bánh thành 8 phần thì mỗi phần 1/8 nhỏ hơn 1/5, nên 2/8 bé hơn 2/5.', 'Right! Cutting the same cake into 8 makes each 1/8 smaller than 1/5, so 2/8 is less than 2/5.') },
              { text: q('Nhiều hơn, vì 8 lớn hơn 5', 'More, because 8 is bigger than 5'), feedback: q('Chia cùng một cái bánh thành nhiều phần hơn thì kích thước mỗi miếng sẽ thay đổi thế nào? Con so 1/8 với 1/5 nhé.', 'When you cut the same cake into more equal pieces, what happens to each piece? Compare 1/8 and 1/5.') },
              { text: q('Bằng nhau, vì đều lấy 2 phần', 'The same, because both take 2 pieces'), feedback: q('Cùng lấy 2 miếng nhưng kích thước mỗi miếng khác nhau: miếng 1/8 nhỏ hơn miếng 1/5.', 'Both take 2 slices, but the slices are different sizes: 1/8 is smaller than 1/5.') }
            ],
            explain: q('Cùng một cái bánh, chia nhiều phần bằng nhau hơn (8 phần) thì mỗi phần nhỏ hơn, nên 2/8 < 2/5.', 'For the same cake, cutting into more equal parts (8) makes each part smaller, so 2/8 < 2/5.') }
        ]
      },

      apply: {
        intro: q('Phân số có ở quanh ta, như thanh sô-cô-la, sợi dây hay ổ bánh mì chia cho bạn. Con làm thử nhé.', 'Fractions are everywhere: a chocolate bar, a piece of string, bread shared with friends. Try these.'),
        figure: { svg: figChoco,
          alt: q('Thanh sô-cô-la 8 ô bằng nhau, 3 ô đã ăn.', 'A chocolate bar of 8 equal squares, 3 eaten.'),
          caption: q('Con đã ăn 3 ô trong 8 ô.', 'You ate 3 of the 8 squares.') },
        questions: [
          { id: 'a-choco', type: 'mcq', kind: 'real-world',
            prompt: q('Thanh sô-cô-la có 8 ô bằng nhau, con đã ăn 3 ô. Phần còn lại là mấy phần của thanh sô-cô-la?', 'A chocolate bar has 8 equal squares and you ate 3. What fraction of the bar is left?'),
            options: [
              { text: q('5/8', '5/8'), correct: true, feedback: q('Chuẩn rồi! Còn lại 8 − 3 = 5 ô nguyên trong cả thanh 8 ô, nên phần còn lại là 5/8.', 'Yes! 8 − 3 = 5 squares remain out of 8 equal squares, so 5/8 is left.') },
              { text: q('3/8', '3/8'), feedback: q('3/8 là phần con đã ăn rồi. Đề bài hỏi phần còn lại nhé.', '3/8 is the part you already ate. The question asks for the part still left.') },
              { text: q('5/3', '5/3'), feedback: q('3 chỉ là số ô đã ăn thôi. Mẫu số phải đếm tất cả 8 ô bằng nhau của cả thanh.', '3 is only the eaten squares. The denominator must count all 8 equal squares.') }
            ],
            explain: q('Số ô còn lại (5) viết trên gạch ngang, tổng số ô của cả thanh (8) viết dưới gạch ngang.', 'The squares left (5) go above the bar, and all squares of the bar (8) go below.') },

          { id: 'a-bread', type: 'mcq', kind: 'real-world',
            prompt: q('Muốn chia đều 2 ổ bánh mì bằng nhau cho 3 bạn mà không dư mẩu nào, cách cắt nào công bằng nhất?', 'To share 2 equal loaves of bread fairly among 3 friends with nothing left over, which cut works best?'),
            options: [
              { text: q('Cắt mỗi ổ 3 phần, mỗi bạn 2 phần', 'Cut each loaf in 3, take 2 pieces'), correct: true, feedback: q('Đúng rồi! Cắt mỗi ổ thành 3 phần bằng nhau rồi mỗi bạn nhận 2 phần, đúng bằng 2/3 ổ bánh mì.', 'Yes! Cut each loaf into 3 equal pieces and each friend gets 2 pieces, which is 2/3 of a loaf.') },
              { text: q('Cắt mỗi ổ 2 phần, mỗi bạn 1 phần', 'Cut each loaf in 2, take 1 piece'), feedback: q('2 ổ cắt được 4 nửa. Chia 3 bạn mỗi bạn 1 nửa thì còn dư 1 nửa.', '2 loaves make 4 halves. With 1 each for 3 friends, 1 half is left over.') },
              { text: q('Cắt mỗi ổ 4 phần, mỗi bạn 3 phần', 'Cut each loaf in 4, take 3 pieces'), feedback: q('2 ổ cắt thành 4 phần chỉ có 8 phần, không đủ chia mỗi bạn 3 phần (cần 9 phần).', '2 loaves cut in 4 give only 8 pieces, not enough for 3 friends to take 3 each (9 needed).') }
            ],
            explain: q('Muốn chia đều 2 ổ cho 3 bạn, cắt mỗi ổ thành 3 phần bằng nhau để mỗi bạn nhận 2/3 ổ.', 'To share 2 loaves among 3 friends, cut each loaf into 3 equal parts so each friend gets 2/3.') },

          { id: 'a-ribbon', type: 'mcq', kind: 'real-world',
            prompt: q('Sợi dây cắt thành 4 đoạn dài 5 cm, 5 cm, 5 cm và 9 cm. An lấy một đoạn 5 cm. Đó có phải 1/4 sợi dây không?', 'A string is cut into pieces of 5 cm, 5 cm, 5 cm and 9 cm. An takes a 5 cm piece. Is that 1/4 of the string?'),
            options: [
              { text: q('Không, vì bốn đoạn không bằng nhau', 'No, the four pieces are not equal'), correct: true, feedback: q('Chính xác! Chia dây thành 4 đoạn bằng nhau thì mỗi đoạn dài 24 : 4 = 6 cm. Đoạn của An chỉ 5 cm.', 'Yes! In 4 equal pieces, each one would be 24 ÷ 4 = 6 cm. An has only 5 cm.') },
              { text: q('Phải, vì An lấy 1 trong 4 đoạn dây', 'Yes, An takes 1 of the 4 pieces'), feedback: q('Lấy 1 trong 4 đoạn chỉ là 1/4 khi bốn đoạn dài bằng nhau. Ở đây có đoạn 9 cm dài hơn hẳn.', '1 of 4 pieces is 1/4 only when the four are equally long. Here the 9 cm piece is much longer.') },
              { text: q('Không, vì đoạn đó là 5/9 sợi dây', 'No, that piece is 5/9 of the string'), feedback: q('9 cm chỉ là đoạn dài nhất, chưa phải cả sợi dây. Con cộng cả bốn đoạn xem.', '9 cm is only the longest piece, not the whole string. Add up all four pieces.') }
            ],
            explain: q('Cả dây dài 24 cm. 1/4 sợi dây là 24 : 4 = 6 cm, không phải 5 cm.', 'The string is 24 cm. A quarter is 24 ÷ 4 = 6 cm, not 5 cm.') }
        ],
        mission: q('Con lấy một tờ giấy, gấp đôi rồi gấp đôi lần nữa để có 4 phần bằng nhau. Con tô 3 phần, đó chính là 3/4 tờ giấy. Sau đó con thử gấp 8 phần rồi tô 7/8 nhé.', 'Take a sheet of paper. Fold it in half, then in half again, to get 4 equal parts. Colour 3: that is 3/4 of the sheet. Then try 8 parts and colour 7/8.')
      },

      review: {
        cards: [
          { id: 'num-den', front: q('Trong phân số 3/4, số nào là tử số, số nào là mẫu số?', 'In 3/4, which number is the numerator and which the denominator?'),
            back: q('3 là tử số, cho biết số phần đã lấy. 4 là mẫu số, cho biết số phần bằng nhau.', '3 is the numerator: the parts taken. 4 is the denominator: the equal parts.'),
            figure: { svg: picRead, alt: q('Số 3 trên gạch ngang là tử số, số 4 ở dưới là mẫu số.', '3 above the bar is the numerator, 4 below is the denominator.') } },
          { id: 'read', front: q('Phân số 4/9 đọc thế nào?', 'How do you say 4/9?'),
            back: q('Bốn phần chín.', 'Four ninths.') },
          { id: 'white', front: q('Tô 3 phần, còn 4 phần trắng. Vì sao viết 3/7 chứ không phải 3/4?', '3 pieces coloured, 4 white. Why is it 3/7 and not 3/4?'),
            back: q('Vì mẫu số đếm tất cả các phần bằng nhau, tức 3 + 4 = 7 phần.', 'The denominator counts all the equal pieces: 3 + 4 = 7.') },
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
