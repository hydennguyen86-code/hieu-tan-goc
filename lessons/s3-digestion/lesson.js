/* [Opus] s3-digestion - Cơ quan tiêu hoá (TNXH 3, Con người và sức khoẻ), for an 8 year old.
 * Knowledge from CK-12 Science for Utah SEEd grade 4 (4.1.1 internal structures such as the stomach support survival,
 * 4.1.2 body systems work together) and grade 5 (5.3.2 Consuming Food: food gives energy and matter for growth, repair,
 * motion and body warmth; that energy once came from the Sun). The topic and words follow TNXH 3.
 * All words, questions and pictures are original. Pictures reuse the drawing kit of the widget
 * (KL.widgets['s3-digestion/rice-trip'].model.draw), so the body looks the same in the game and in the lesson.
 * The body is seen FROM THE FRONT: the liver is on the left of the picture, the stomach on the right.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var D = KL.widgets['s3-digestion/rice-trip'].model.draw;
  var T = D.T, icon = D.icon, arrow = D.arrow, g = D.g, card = D.card, kid = D.kid;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#2563eb', PINK = '#be123c', BROWN = '#92400e', ORANGE = '#c2410c', TEAL = '#0f766e', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function speed(x, y) { return '<path d="M' + x + ',' + y + ' l-24,0 M' + (x + 4) + ',' + (y + 16) + ' l-30,0 M' + x + ',' + (y + 32) + ' l-24,0" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>'; }
  /* rice plant standing at (x, b), h tall, with a drooping ear of n grains */
  function ricePlant(x, b, h, n) {
    var s = '', i, tx = x, ty = b - h;
    [[-30, 0.7], [-16, 0.9], [0, 1], [16, 0.88], [30, 0.68]].forEach(function (l) {
      s += '<path d="M' + x + ',' + b + ' Q' + (x + l[0] * 0.25) + ',' + (b - h * l[1] * 0.6) + ' ' + (x + l[0]) + ',' + (b - h * l[1]) + '" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>';
    });
    s += '<path d="M' + tx + ',' + ty + ' Q' + (tx + 22) + ',' + (ty - 8) + ' ' + (tx + 30) + ',' + (ty + 24) + '" fill="none" stroke="#a16207" stroke-width="3"/>';
    for (i = 0; i < n; i++) {
      var t = (i + 1) / (n + 1), px = (1 - t) * (1 - t) * tx + 2 * (1 - t) * t * (tx + 22) + t * t * (tx + 30), py = (1 - t) * (1 - t) * ty + 2 * (1 - t) * t * (ty - 8) + t * t * (ty + 24);
      s += '<ellipse cx="' + (px + (i % 2 ? 5 : -5)).toFixed(1) + '" cy="' + py.toFixed(1) + '" rx="5" ry="3.5" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>';
    }
    return s + '<rect x="' + (x - 34) + '" y="' + b + '" width="68" height="8" rx="4" fill="#a9784a"/>';
  }
  function vessel(x, y, h) { return '<rect x="' + x + '" y="' + y + '" width="26" height="' + h + '" rx="13" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>'; }

  /* ---------------- hook: where does the rice go? ---------------- */
  var picHook = (function () {
    var B = D.placed(290, 8, 0.5), qm = B.M(200, 296);
    return card(icon('rice', 82, 118, 1.6) + '<path d="M120,48 L76,96 M130,56 L86,102" stroke="#a16207" stroke-width="5" stroke-linecap="round"/>' +
      T(82, 200, 'bữa trưa', 'lunch') + arrow(140, 118, 200, 118, MUTED, 5) + B.draw({ empty: true }) +
      '<circle cx="' + qm[0] + '" cy="' + qm[1] + '" r="26" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>' + T(qm[0], qm[1] + 12, '?', '?', 34, PURPLE), 236);
  })();

  /* ---------------- the tract, the stops, the glands ---------------- */
  var picTract = D.tractSvg({ flow: true });
  var STOP = {};
  ['mouth', 'esophagus', 'stomach', 'small', 'large', 'anus'].forEach(function (p) { STOP[p] = D.stopSvg(p, true); });
  var picGlands = D.glandsSvg();

  /* ---------------- why we eat (CK-12 grade 5, 5.3.2) ---------------- */
  var picUse = card(icon('rice', 60, 116, 1.2) + arrow(98, 98, 150, 66, GREEN, 4) + arrow(98, 134, 150, 166, BROWN, 4) +
    kid(196, 112, 0.9, 'stand', '#22c55e') + icon('toilet', 196, 180, 0.8) +
    T(310, 66, 'nuôi cơ thể', 'feeds the body', 22, GREEN) + T(310, 186, 'thải cặn bã', 'removes waste', 22, BROWN), 230);
  var picEnergy = card(icon('rice', 70, 112, 1.2) + T(70, 190, 'thức ăn', 'food') + arrow(112, 112, 160, 112, MUTED, 5) +
    speed(210, 96) + kid(260, 186, 1.5, 'run', '#f97316') +
    '<circle cx="350" cy="168" r="17" fill="#fde047" stroke="#b45309" stroke-width="3"/><path d="M333,168 Q350,156 367,168 M350,151 Q342,168 350,185" fill="none" stroke="#b45309" stroke-width="2.5"/>', 230);
  var picGrow = card(kid(110, 176, 0.9, 'stand', '#60a5fa') + arrow(146, 128, 186, 100, GREEN, 4) + kid(230, 176, 1.35, 'stand', '#60a5fa') +
    '<path d="M74,176 L270,176" stroke="#cbd5e1" stroke-width="3"/>' + icon('bandage', 334, 100, 1.3) +
    T(170, 210, 'lớn lên', 'grow', 22, GREEN) + T(334, 210, 'mau lành', 'heals fast', 22, ORANGE), 244);
  var picWarm = card('<g fill="none" stroke="#fb923c" stroke-width="4" stroke-linecap="round">' +
      '<path d="M150,70 A70,70 0 0 0 150,170"/><path d="M250,70 A70,70 0 0 1 250,170"/><path d="M132,56 A92,92 0 0 0 132,184"/><path d="M268,56 A92,92 0 0 1 268,184"/></g>' +
    kid(200, 196, 1.45, 'stand', '#a855f7') +
    '<path d="M180,90 Q200,98 220,90 L220,100 Q200,108 180,100 Z M210,100 L214,122 L222,120 L218,100 Z" fill="' + RED + '" stroke="#991b1b" stroke-width="1.5"/>' +
    '<g stroke="#93c5fd" stroke-width="4" stroke-linecap="round" fill="none"><path d="M16,92 q20,-12 40,0 t40,0"/><path d="M16,126 q20,-12 40,0 t40,0"/><path d="M304,92 q20,-12 40,0 t40,0"/><path d="M304,126 q20,-12 40,0 t40,0"/></g>' +
    T(56, 184, 'trời lạnh', 'cold day', 22, BLUE) + T(344, 184, 'vẫn ấm', 'still warm', 22, ORANGE), 220);
  var picSun = card(icon('sun', 50, 80, 1.4) + arrow(84, 80, 112, 80, '#f59e0b', 4) + ricePlant(152, 140, 96, 7) + arrow(196, 90, 220, 90, MUTED, 4) +
    icon('rice', 254, 100, 1.1) + arrow(290, 100, 314, 100, MUTED, 4) + kid(350, 150, 1.05, 'stand', '#22c55e') +
    T(50, 186, 'Mặt Trời', 'Sun', 22, '#b45309') + T(152, 186, 'cây lúa', 'rice plant', 22, GREEN) + T(254, 186, 'cơm', 'rice', 22, INK) + T(350, 186, 'con', 'you', 22, INK), 220);

  /* ---------------- where is the stomach? how long are the intestines? ---------------- */
  var picNavel = (function () {
    var B = D.placed(118, 6, 0.78), s = B.draw({ hl: 'stomach', navel: true });
    s += D.tag(B, 214, 176, D.PIN.stomach, 'dạ dày', 'stomach', PINK, 0, true) +
      D.tag(B, 214, 258, D.PIN.navel, 'rốn', 'navel', BROWN, 0, true) +
      D.tag(B, 214, 330, [244, 368], 'ruột', 'intestines', PINK, 0, false);
    return card(s, 380);
  })();
  var picLengths = card(T(20, 40, 'Ruột non', 'Small intestine', 22, PINK, 'start') + T(380, 40, 'dài hơn nhiều', 'much longer', 22, PINK, 'end') +
    D.tube('M24,90 L376,90', 10, D.C.small, D.C.smallLine, 'organ organ-small') +
    T(20, 140, 'Ruột già', 'Large intestine', 22, BROWN, 'start') + T(380, 140, 'to hơn, ngắn hơn', 'wider, shorter', 22, BROWN, 'end') +
    D.tube('M32,190 L118,190', 24, D.C.large, D.C.largeLine, 'organ organ-large'), 220);

  /* ---------------- keeping it healthy ---------------- */
  var picClean = card(icon('hands', 75, 88, 1.3) + icon('pot', 200, 92, 1.3) + icon('kettle', 325, 92, 1.3) +
    T(75, 170, 'rửa tay', 'wash hands', 22, BLUE) + T(200, 170, 'ăn chín', 'cooked food', 22, ORANGE) + T(325, 170, 'uống sôi', 'boiled water', 22, TEAL), 210);
  var picChew = card('<path d="M200,16 L200,204" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6"/>' +
    icon('tooth', 60, 72, 1.2) + arrow(92, 72, 118, 72, MUTED, 4) + D.crumbs(150, 74) + icon('tick', 104, 130, 1) +
    D.lump(270, 74, 28) + '<path d="M318,58 L346,58 M322,74 L356,74 M318,90 L346,90" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>' + icon('cross', 296, 130, 1) +
    T(104, 180, 'nhai kĩ', 'chew well', 22, GREEN) + T(300, 180, 'nuốt vội', 'gulping', 22, RED), 220);
  var picMeals = card(icon('sun', 80, 62, 1.1) + icon('rice', 80, 118, 0.9) + icon('sun', 200, 44, 1.1) + icon('rice', 200, 118, 0.9) + icon('moon', 320, 62, 1.1) + icon('rice', 320, 118, 0.9) +
    T(80, 176, 'sáng', 'morning', 22, '#b45309') + T(200, 176, 'trưa', 'noon', 22, '#b45309') + T(320, 176, 'tối', 'evening', 22, '#4338ca'), 210);
  var picRest = card('<path d="M200,16 L200,214" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6"/>' +
    D.chair(92, 168, 1) + kid(92, 168, 1, 'sit', '#22c55e') + icon('tick', 160, 60, 1) +
    kid(290, 168, 1.05, 'run', '#f97316') + speed(250, 90) + icon('cross', 356, 60, 1) +
    T(100, 200, 'nghỉ một lát', 'rest a while', 22, GREEN) + T(300, 200, 'chạy ngay', 'run at once', 22, RED), 230);
  var picWaterVeg = card(icon('glass', 100, 90, 1.5) + icon('greens', 252, 90, 1.4) + icon('banana', 330, 96, 1.3) +
    T(100, 170, 'uống đủ nước', 'enough water', 22, BLUE) + T(292, 170, 'ăn rau, quả', 'fruit and veg', 22, GREEN), 210);
  var picHabits = card(icon('hands', 50, 60, 0.9) + T(92, 64, 'rửa tay', 'wash hands', 22, BLUE, 'start') +
    icon('pot', 240, 62, 0.9) + T(282, 64, 'ăn chín', 'cooked food', 22, ORANGE, 'start') +
    icon('tooth', 50, 156, 0.9) + T(92, 160, 'nhai kĩ', 'chew well', 22, GREEN, 'start') +
    icon('clock', 240, 156, 0.9) + T(282, 160, 'đúng giờ', 'on time', 22, PURPLE, 'start'), 210);

  /* ---------------- apply: dinner at Bin's home ---------------- */
  var picTable = (function () {
    var s = '<rect x="0" y="226" width="400" height="44" fill="#e7e5e4"/>';
    /* A washes hands at a basin */
    s += kid(46, 226, 1.05, 'stand', '#60a5fa') + '<path d="M84,176 L132,176 L124,196 L92,196 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/><path d="M108,196 L108,226" stroke="#94a3b8" stroke-width="6"/>' +
      icon('hands', 110, 148, 0.85);
    /* B eats slowly at the table, chopsticks in hand */
    s += kid(214, 226, 1.0, 'stand', '#22c55e') + '<rect x="156" y="196" width="126" height="12" rx="4" fill="#a16207"/><path d="M166,208 L166,226 M272,208 L272,226" stroke="#a16207" stroke-width="6"/>' +
      icon('rice', 214, 182, 0.55) + '<path d="M238,150 L222,176 M244,152 L228,178" stroke="#a16207" stroke-width="3.5" stroke-linecap="round"/>' + icon('rice', 262, 182, 0.55);
    /* C runs off straight after the meal */
    s += kid(340, 226, 1.05, 'run', '#f97316') + speed(306, 132);
    [[46, 'A'], [214, 'B'], [340, 'C']].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="249" r="16" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + T(p[0], 257, p[1], p[1], 22, INK);
    });
    return card(g(-18, -120, 1.1, s), 180);
  })();

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 644" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="644" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M120,72 L102,84 M280,72 L298,84 M102,346 L102,358 M298,346 L298,358 M200,510 L200,522"/></g>';
    s += '<rect x="60" y="10" width="280" height="62" rx="20" fill="#ffe4e6" stroke="' + PINK + '" stroke-width="4"/>' + T(200, 38, 'CƠ QUAN TIÊU HOÁ', 'THE DIGESTIVE SYSTEM', 24, '#881337');
    var A = D.placed(102, 92, 0.44), B = D.placed(298, 92, 0.44);
    s += box(8, 84, 188, 262, PINK) + A.draw({ flow: true }) + T(102, 314, '6 chặng', '6 stops', 22, PINK);
    s += box(204, 84, 188, 262, PURPLE) + B.draw({ glands: true, fade: true }) + T(298, 314, 'tuyến tiêu hoá', 'digestive glands', 22, PURPLE);
    s += box(8, 358, 188, 152, GREEN) + icon('rice', 44, 412, 0.8) + arrow(74, 412, 96, 412, MUTED, 3) + kid(134, 446, 0.8, 'run', '#f97316') + T(102, 478, 'nuôi cơ thể', 'feeds the body', 22, GREEN);
    s += box(204, 358, 188, 152, BROWN) + '<rect x="222" y="398" width="76" height="32" rx="16" fill="' + D.C.large + '" stroke="' + D.C.largeLine + '" stroke-width="2.5"/>' +
      '<circle cx="262" cy="414" r="7" fill="#a16207"/>' + arrow(304, 414, 324, 414, MUTED, 3) + icon('toilet', 352, 420, 0.8) + T(298, 478, 'thải cặn bã', 'removes waste', 22, BROWN);
    s += box(8, 522, 384, 114, TEAL) + icon('hands', 60, 562, 0.8) + icon('pot', 152, 564, 0.8) + icon('tooth', 248, 562, 0.8) + icon('clock', 340, 562, 0.8) +
      T(200, 610, 'thói quen tốt', 'good habits', 22, TEAL);
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's3-digestion',
    version: 6,
    minutes: 22,
    summary: q('Con nuốt miếng cơm. Miếng cơm rơi thẳng xuống bụng, hay đi một chuyến dài qua nhiều chặng?', 'You swallow a bite of rice. Does it drop straight into your tummy, or take a long trip with many stops?'),

    terms: [
      { vi: 'cơ quan tiêu hoá', en: 'digestive system', note: q('các bộ phận biến thức ăn thành chất bổ dưỡng và thải cặn bã', 'the parts that turn food into nutrients and get rid of waste') },
      { vi: 'miệng', en: 'mouth' },
      { vi: 'thực quản', en: 'oesophagus (food pipe)', note: q('ống nối miệng với dạ dày', 'the tube from the mouth to the stomach') },
      { vi: 'dạ dày', en: 'stomach' },
      { vi: 'ruột non', en: 'small intestine', note: q('nhỏ nhưng rất dài, cuộn nhiều vòng', 'thin but very long, coiled up') },
      { vi: 'ruột già', en: 'large intestine' },
      { vi: 'hậu môn', en: 'anus' },
      { vi: 'tuyến tiêu hoá', en: 'digestive glands', note: q('tuyến nước bọt, gan, tuỵ', 'salivary glands, liver, pancreas') },
      { vi: 'chất bổ dưỡng', en: 'nutrients', note: q('phần thức ăn đi vào máu, nuôi cơ thể', 'the part of food that goes into the blood and feeds the body') },
      { vi: 'cặn bã', en: 'waste', note: q('phần thức ăn cơ thể không dùng được', 'the part of food the body cannot use') },
      { vi: 'phân', en: 'faeces (poo)' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'LÂM THẢO TIỂU HỌC', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: thức ăn đi qua miệng, dạ dày, ruột', en: 'Cartoon: food through the mouth, stomach and intestines' },
        url: 'https://www.youtube.com/watch?v=XjEG4dtx77I' },
      { kind: 'video', lang: 'vi', source: 'Kênh Ba Mẹ Học Sinh Tiểu Học', verified: '2026-12-16',
        title: { vi: 'Hành trình của miếng ăn trong ống tiêu hoá', en: 'The journey of a bite of food through the gut' },
        url: 'https://www.youtube.com/watch?v=5jtWIyWITx0' },
      { kind: 'video', lang: 'vi', source: 'Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: nước bọt, gan, tuỵ, ruột làm gì', en: 'Cartoon: what saliva, liver, pancreas and intestines do' },
        url: 'https://www.youtube.com/watch?v=SXh_1bl72WU' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Hệ tiêu hoá cho thiếu nhi (tiếng Anh)', 'The digestive system for kids (English)'),
        url: searchUrl('digestive system for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Trưa nay con ăn một bát cơm. Bạn Tí bảo: “Cơm rơi tõm xuống bụng, nằm yên ở đó.”', 'For lunch you eat a bowl of rice. Your friend Ti says: “The rice just drops into your tummy and stays there.”'),
        figure: { svg: picHook, alt: q('Một bát cơm có đôi đũa. Mũi tên chỉ sang hình một bạn nhỏ, ở bụng có dấu hỏi.', 'A bowl of rice with chopsticks. An arrow points to a child with a question mark on the tummy.') },
        prompt: q('Theo con, miếng cơm đi trong cơ thể thế nào?', 'What do you think happens to the rice inside your body?'),
        options: [
          { text: q('Rơi vào một cái túi ở bụng, nằm yên đó', 'It drops into a bag in the tummy and stays there') },
          { text: q('Đi qua một đường ống dài, qua nhiều chặng', 'It travels through a long tube, with many stops') },
          { text: q('Tan ngay trong miệng rồi biến mất', 'It melts in the mouth and disappears') }
        ],
        answer: 1,
        reveal: q('Miếng cơm đi qua một đường ống dài: miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn. Mỗi chặng làm một việc. Chất bổ dưỡng vào máu nuôi cơ thể, cặn bã thải ra ngoài.',
          'The rice travels through a long tube: mouth, oesophagus, stomach, small intestine, large intestine, anus. Each stop has a job. Nutrients go into the blood to feed the body, and waste leaves the body.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('**Trò 1:** bấm “Đi tiếp” để đưa miếng cơm đi từng chặng. **Trò 2:** xem thẻ, chọn thói quen tốt hay chưa tốt.',
          '**Game 1:** press “Next stop” to move the rice one stop at a time. **Game 2:** look at each card and say if the habit is good or not.'),
        widget: 's3-digestion/rice-trip',
        tasks: [
          { id: 'stomach', auto: true, text: q('Đưa miếng cơm tới dạ dày. Dạ dày làm gì với cơm?', 'Take the rice to the stomach. What does the stomach do to it?') },
          { id: 'small', auto: true, text: q('Đi tiếp tới ruột non. Chất bổ dưỡng đi đâu?', 'Go on to the small intestine. Where do the nutrients go?') },
          { id: 'trip', auto: true, text: q('Đi hết đường, tới hậu môn. Miếng cơm qua mấy chặng?', 'Go all the way to the anus. How many stops does the rice pass?') },
          { id: 'glands', auto: true, text: q('Bấm “Hiện tuyến tiêu hoá”, rồi đưa cơm tới ruột non. Gan và tuỵ ở đâu?', 'Press “Show digestive glands”, then take the rice to the small intestine. Where are the liver and pancreas?') },
          { id: 'habits', auto: true, text: q('Ở trò 2, xếp đúng hết 10 thẻ thói quen.', 'In game 2, sort all 10 habit cards correctly.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Miếng cơm không rơi thẳng xuống bụng, mà đi qua một đường ống dài gồm 6 chặng.',
            'The rice does not drop straight into the tummy. It travels through a long tube with 6 stops.') },
          { type: 'figure', svg: picTract,
            alt: q('Cơ thể nhìn từ phía trước. Ống tiêu hoá đánh số: 1 miệng, 2 thực quản, 3 dạ dày, 4 ruột non cuộn ở giữa bụng, 5 ruột già bao quanh, 6 hậu môn. Mũi tên nhỏ chỉ chiều đi của thức ăn.',
              'A body seen from the front. The digestive tract is numbered: 1 mouth, 2 oesophagus, 3 stomach, 4 small intestine coiled in the middle, 5 large intestine around it, 6 anus. Small arrows show which way the food goes.'),
            caption: q('Sáu chặng, nối liền thành một đường ống.', 'Six stops, joined into one tube.') },
          { type: 'chain', title: q('Miếng cơm đi qua từng chặng', 'The rice, stop by stop'), items: [
            { svg: STOP.mouth, alt: q('Chặng 1, miệng: răng nghiền miếng cơm thành mẩu nhỏ, có giọt nước bọt.', 'Stop 1, mouth: teeth grind the rice into small bits, with drops of saliva.'),
              text: q('Ở **miệng**, răng nghiền nhỏ cơm. Nước bọt làm cơm mềm, ướt.', 'In the **mouth**, teeth grind the rice. Saliva makes it soft and wet.') },
            { svg: STOP.esophagus, alt: q('Chặng 2, thực quản: ống bóp lại phía trên viên cơm rồi đẩy xuống.', 'Stop 2, oesophagus: the tube squeezes above the ball of rice and pushes it down.'),
              text: q('**Thực quản** bóp từng đợt, đẩy cơm xuống dạ dày.', 'The **oesophagus** squeezes in waves and pushes the rice down to the stomach.') },
            { svg: STOP.stomach, alt: q('Chặng 3, dạ dày: túi cong hình chữ J, bên trong cơm đã nhuyễn.', 'Stop 3, stomach: a J-shaped bag; inside, the rice is now mushy.'),
              text: q('**Dạ dày** co bóp, nhào cơm nhuyễn như cháo.', 'The **stomach** squeezes and churns the rice into mush, like porridge.') },
            { svg: STOP.small, alt: q('Chặng 4, ruột non: ống dài cuộn nhiều vòng. Hạt chất bổ dưỡng đi sang mạch máu.', 'Stop 4, small intestine: a long coiled tube. Bits of nutrients move into a blood vessel.'),
              text: q('Ở **ruột non**, thức ăn thành chất bổ dưỡng, thấm vào máu.', 'In the **small intestine**, food becomes nutrients that pass into the blood.') },
            { svg: STOP.large, alt: q('Chặng 5, ruột già: ống to, nước đi ra ngoài ống, còn lại cục bã màu nâu.', 'Stop 5, large intestine: a wide tube; water leaves it, and brown lumps of waste are left.'),
              text: q('Cặn bã xuống **ruột già**. Ruột già hút bớt nước, cặn bã thành phân.', 'Waste goes to the **large intestine**. It takes back water, and the waste becomes poo.') },
            { svg: STOP.anus, alt: q('Chặng 6, hậu môn: cục phân đi ra ngoài, bên cạnh là cái bồn cầu.', 'Stop 6, anus: the poo leaves the body; a toilet is next to it.'),
              text: q('Phân thải ra ngoài qua **hậu môn**.', 'The poo leaves the body through the **anus**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Thức ăn rơi thẳng xuống bụng.”** Chưa đúng. Thực quản bóp, đẩy thức ăn đi xuống. Nhờ vậy, phi hành gia ở trạm vũ trụ vẫn nuốt được.',
            '**“Food just falls into your tummy.”** Not true. The oesophagus squeezes and pushes food down. That is why astronauts in a space station can still swallow.') },
          { type: 'check', question: { id: 'c-after-stomach', type: 'mcq', kind: 'explain',
            prompt: q('Miếng cơm ra khỏi dạ dày thì đi tới đâu?', 'Where does the rice go after the stomach?'),
            options: [
              { text: q('Ruột già', 'Large intestine'), feedback: q('Ruột già ở sau ruột non. Cơm phải qua ruột non trước, nơi chất bổ dưỡng vào máu.', 'The large intestine comes after the small one. The rice goes through the small intestine first, where nutrients enter the blood.') },
              { text: q('Ruột non', 'Small intestine'), correct: true, feedback: q('Đúng. Sau dạ dày là ruột non, chặng số 4.', 'Yes. After the stomach comes the small intestine, stop number 4.') },
              { text: q('Hậu môn', 'Anus'), feedback: q('Hậu môn là chặng cuối. Ở giữa còn ruột non và ruột già.', 'The anus is the last stop. The small and large intestines come in between.') }
            ],
            explain: q('Miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn.', 'Mouth, oesophagus, stomach, small intestine, large intestine, anus.') } },
          { type: 'figure', svg: picGlands,
            alt: q('Vẫn hình cơ thể ấy, ống tiêu hoá vẽ mờ. Nổi rõ tuyến nước bọt cạnh miệng, gan to ở bụng trên, về phía tay phải của người trong hình, và tuỵ nằm dưới dạ dày.', 'The same body with the tract drawn faint. Standing out: salivary glands by the mouth, the large liver on the person’s own upper right, the pancreas under the stomach.'),
            caption: q('Tuyến tiêu hoá nằm ngoài ống. Chúng tiết dịch giúp biến đổi thức ăn.', 'Digestive glands sit outside the tube. Their juices help change the food.') },
          { type: 'chain', title: q('Ăn để làm gì?', 'Why do we eat?'), items: [
            { svg: picUse, alt: q('Bát cơm, một mũi tên tới bạn nhỏ (nuôi cơ thể), một mũi tên tới bồn cầu (thải cặn bã).', 'A bowl of rice; one arrow goes to a child (feeds the body), one to a toilet (removes waste).'),
              text: q('Cơ quan tiêu hoá biến thức ăn thành chất bổ dưỡng, thải cặn bã.', 'The digestive system turns food into nutrients and gets rid of waste.') },
            { svg: picEnergy, alt: q('Bát cơm, mũi tên tới một bạn nhỏ đang chạy đá bóng.', 'A bowl of rice, an arrow to a child running after a ball.'),
              text: q('Chất bổ dưỡng cho con sức để chạy, học và chơi.', 'Nutrients give you energy to run, learn and play.') },
            { svg: picGrow, alt: q('Một bạn nhỏ thấp, mũi tên tới bạn đó cao hơn. Bên cạnh là miếng băng dán vết xước.', 'A short child, an arrow to the same child taller. Next to it, a plaster for a scrape.'),
              text: q('Chất bổ dưỡng giúp con lớn lên, vết xước mau lành.', 'Nutrients help you grow and help a scrape heal fast.') },
            { svg: picWarm, alt: q('Trời lạnh, gió thổi. Bạn nhỏ quàng khăn, quanh người có vòng ấm màu cam.', 'A cold, windy day. A child in a scarf, with orange warm rings around the body.'),
              text: q('Thức ăn còn giúp cơ thể con giữ ấm.', 'Food also helps your body stay warm.') },
            { svg: picSun, alt: q('Mặt Trời chiếu vào cây lúa, cây lúa cho cơm, cơm cho bạn nhỏ.', 'The Sun shines on a rice plant, the plant gives rice, the rice feeds a child.'),
              text: q('Sức trong thức ăn lúc đầu đến từ Mặt Trời, qua cây lúa.', 'The energy in food first came from the Sun, through the rice plant.') }
          ] },
          { type: 'figure', svg: picNavel,
            alt: q('Cơ thể nhìn từ phía trước. Dạ dày sáng lên ở bụng trên, lệch về bên trái cơ thể. Rốn nằm thấp hơn, giữa các vòng ruột.', 'A body seen from the front. The stomach is lit in the upper belly, towards the body’s left. The navel is lower down, among the loops of intestine.'),
            caption: q('Dạ dày nằm cao phía trên, dưới xương sườn. Quanh rốn là ruột.', 'The stomach sits high up, under the ribs. Around the navel are the intestines.') },
          { type: 'callout', kind: 'myth', text: q('**“Dạ dày nằm ở rốn.”** Chưa đúng. Dạ dày nằm cao ở phía trên, lệch về bên trái, dưới xương sườn. Quanh rốn là ruột non.',
            '**“The stomach is behind the belly button.”** Not true. It sits high up, under the ribs, towards the body’s left. Around the belly button is the small intestine.') },
          { type: 'figure', svg: picLengths,
            alt: q('Hai ống kéo thẳng ra. Ruột non nhỏ nhưng dài gần hết khung hình. Ruột già to hơn nhưng ngắn hơn nhiều.', 'Two tubes stretched out. The small intestine is thin but goes almost all the way across. The large intestine is wider but much shorter.'),
            caption: q('Kéo thẳng ra, ruột non dài hơn ruột già nhiều. Ruột già to hơn nhưng ngắn hơn.', 'Stretched out, the small intestine is much longer. The large intestine is wider but shorter.') },
          { type: 'chain', title: q('Giữ cơ quan tiêu hoá khoẻ', 'Keep your digestive system healthy'), items: [
            { svg: picClean, alt: q('Rửa tay dưới vòi nước, nồi thức ăn đang sôi, ấm nước đun sôi.', 'Hands washed under a tap, a pot of food cooking, a kettle of boiling water.'),
              text: q('Rửa tay, ăn chín, uống sôi để tránh vi khuẩn gây đau bụng.', 'Wash your hands, eat cooked food and drink boiled water to keep out germs.') },
            { svg: picChew, alt: q('Bên trái: răng nhai cơm thành mẩu nhỏ, dấu đúng. Bên phải: miếng cơm to nuốt vội, dấu sai.', 'Left: a tooth chews rice into small bits, a tick. Right: a big lump swallowed fast, a cross.'),
              text: q('Nhai kĩ, thức ăn nhỏ và mềm, dạ dày đỡ vất vả.', 'Chew well: the food is small and soft, and the stomach works less hard.') },
            { svg: picMeals, alt: q('Ba bát cơm dưới Mặt Trời buổi sáng, Mặt Trời buổi trưa và Mặt Trăng buổi tối.', 'Three bowls of rice under the morning Sun, the noon Sun and the evening Moon.'),
              text: q('Ăn đủ bữa, đúng giờ, không ăn quá no.', 'Eat every meal, on time, and do not overeat.') },
            { svg: picRest, alt: q('Bên trái: bạn ngồi nghỉ trên ghế, dấu đúng. Bên phải: bạn chạy ngay sau bữa ăn, dấu sai.', 'Left: a child resting on a chair, a tick. Right: a child running straight after a meal, a cross.'),
              text: q('Ăn xong, nghỉ một lát rồi mới chạy nhảy.', 'After eating, rest a while before you run and jump.') },
            { svg: picWaterVeg, alt: q('Một cốc nước, bó rau xanh và quả chuối.', 'A glass of water, some greens and a banana.'),
              text: q('Uống đủ nước, ăn rau, quả để đi ngoài dễ dàng.', 'Drink enough water and eat fruit and vegetables so poo comes out easily.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Ăn chậm, nhai kĩ. Không vừa ăn vừa cười đùa, chạy nhảy, kẻo hóc, sặc. Cá có xương thì nhờ người lớn gỡ.',
            'Eat slowly and chew well. Do not laugh, play or run while eating, or you may choke. Ask an adult to take the bones out of fish.') },
          { type: 'check', question: { id: 'c-run', type: 'mcq', kind: 'predict',
            prompt: q('Ăn trưa xong, Bin chạy ra sân đá bóng ngay. Điều gì dễ xảy ra?', 'Bin finishes lunch and runs out to play football at once. What is likely to happen?'),
            options: [
              { text: q('Bin dễ bị đau bụng', 'Bin may get a tummy ache'), correct: true, feedback: q('Đúng. Dạ dày đang co bóp, nhào thức ăn. Nên nghỉ một lát rồi mới chạy.', 'Yes. The stomach is busy churning the food. Rest a while before running.') },
              { text: q('Cơm tiêu hoá nhanh hơn', 'The rice is digested faster'), feedback: q('Chạy nhảy không làm cơm tiêu nhanh hơn. Dạ dày đang làm việc, chạy ngay dễ đau bụng.', 'Running does not digest food faster. The stomach is busy, and running at once can hurt.') },
              { text: q('Bin sẽ lớn nhanh hơn', 'Bin will grow faster'), feedback: q('Con lớn lên nhờ ăn uống đủ chất, không nhờ chạy ngay sau bữa ăn.', 'You grow from eating well, not from running straight after a meal.') }
            ],
            explain: q('Ăn xong, nghỉ một lát để dạ dày làm việc.', 'After eating, rest a while and let the stomach work.') } },
          { type: 'callout', kind: 'model', text: q('Hình vẽ đơn giản, như con nhìn bạn đứng đối diện. Ruột thật dài hơn, cuộn nhiều vòng hơn trong hình.',
            'The pictures are simple, as if you look at a friend facing you. Real intestines are longer, with more loops than in the drawing.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ cả bài. Giữa là chữ cơ quan tiêu hoá. Bốn ô: ống tiêu hoá 6 chặng; tuyến tiêu hoá; nuôi cơ thể; thải cặn bã. Dưới cùng: thói quen tốt (rửa tay, ăn chín, nhai kĩ, đúng giờ).',
            'Map of the lesson. In the middle: the digestive system. Four boxes: the tract with 6 stops; digestive glands; feeds the body; removes waste. At the bottom: good habits (wash hands, cooked food, chew well, on time).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picTract, alt: q('Ống tiêu hoá 6 chặng, đánh số.', 'The digestive tract, 6 numbered stops.'),
            text: q('Miếng cơm đi qua 6 chặng nối nhau.', 'The rice passes 6 stops, one after another.') },
          { svg: picGlands, alt: q('Tuyến nước bọt, gan, tuỵ.', 'Salivary glands, liver, pancreas.'),
            text: q('Tuyến tiêu hoá: nước bọt, gan, tuỵ.', 'Digestive glands: salivary glands, liver, pancreas.') },
          { svg: STOP.small, alt: q('Chất bổ dưỡng từ ruột non đi vào máu.', 'Nutrients go from the small intestine into the blood.'),
            text: q('Ruột non đưa chất bổ dưỡng vào máu.', 'The small intestine sends nutrients into the blood.') },
          { svg: picUse, alt: q('Thức ăn nuôi cơ thể, cặn bã thải ra.', 'Food feeds the body; waste leaves.'),
            text: q('Nuôi cơ thể, thải cặn bã ra ngoài.', 'Feeds the body, sends waste out.') },
          { svg: STOP.large, alt: q('Ruột già hút nước, cặn bã thành phân.', 'The large intestine takes back water; waste becomes poo.'),
            text: q('Ruột già hút nước, bã thành phân.', 'The large intestine takes water; waste becomes poo.') },
          { svg: picHabits, alt: q('Rửa tay, ăn chín, nhai kĩ, ăn đúng giờ.', 'Wash hands, cooked food, chew well, eat on time.'),
            text: q('Rửa tay, ăn chín, nhai kĩ, đúng giờ.', 'Wash hands, eat cooked food, chew well, eat on time.') }
        ],
        links: [
          { lesson: 's3-plant-parts', note: q('Lá cây dùng ánh sáng làm ra thức ăn. Vì thế sức trong bát cơm lúc đầu đến từ Mặt Trời.', 'Leaves use light to make food. That is why the energy in a bowl of rice first came from the Sun.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các bộ phận theo đường đi của miếng cơm, từ đầu đến cuối.', 'Put the parts in the order the rice passes them, from first to last.'),
            items: [
              { text: q('Miệng', 'Mouth') },
              { text: q('Thực quản', 'Oesophagus') },
              { text: q('Dạ dày', 'Stomach') },
              { text: q('Ruột non', 'Small intestine') },
              { text: q('Ruột già', 'Large intestine') },
              { text: q('Hậu môn', 'Anus') }
            ],
            wrongFeedback: q('Con nhớ lại trò chơi: cơm vào miệng trước, ra ở hậu môn sau cùng. Dạ dày ở giữa thực quản và ruột non.', 'Think of the game: the rice goes into the mouth first and leaves at the anus last. The stomach is between the oesophagus and the small intestine.'),
            explain: q('Miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn nối thành một đường ống liền.', 'Mouth, oesophagus, stomach, small intestine, large intestine, anus: one long tube.') },

          { id: 'p-jobs', type: 'classify', kind: 'explain',
            prompt: q('Việc này diễn ra ở đâu?', 'Where does this happen?'),
            buckets: [{ id: 'mouth', label: q('Miệng', 'Mouth') }, { id: 'stomach', label: q('Dạ dày', 'Stomach') }, { id: 'small', label: q('Ruột non', 'Small intestine') }, { id: 'large', label: q('Ruột già', 'Large intestine') }],
            items: [
              { text: q('Răng nghiền nhỏ thức ăn', 'Teeth grind the food'), bucket: 'mouth', feedback: q('Răng ở trong miệng. Nhai là việc đầu tiên.', 'Teeth are in the mouth. Chewing is the first job.') },
              { text: q('Nước bọt làm thức ăn mềm, ướt', 'Saliva makes food soft and wet'), bucket: 'mouth', feedback: q('Nước bọt chảy vào miệng, giúp cơm dễ nuốt.', 'Saliva flows into the mouth and makes the rice easy to swallow.') },
              { text: q('Co bóp, nhào thức ăn nhuyễn', 'Churns food into mush'), bucket: 'stomach', feedback: q('Dạ dày như một cái túi, co bóp rồi nhào thức ăn nhuyễn như cháo.', 'The stomach is like a bag that squeezes food into porridge.') },
              { text: q('Chất bổ dưỡng thấm vào máu', 'Nutrients pass into the blood'), bucket: 'small', feedback: q('Chất bổ dưỡng thấm qua thành ruột non vào máu.', 'Nutrients pass through the wall of the small intestine into the blood.') },
              { text: q('Gan, tuỵ đổ dịch vào đây', 'The liver and pancreas pour juices in here'), bucket: 'small', feedback: q('Dịch của gan và tuỵ chảy vào ruột non.', 'Juices from the liver and pancreas flow into the small intestine.') },
              { text: q('Hút bớt nước, cặn bã thành phân', 'Takes back water, waste becomes poo'), bucket: 'large', feedback: q('Ruột già hút nước từ cặn bã, tạo thành phân.', 'The large intestine takes water from the waste and makes poo.') }
            ],
            explain: q('Mỗi bộ phận làm một việc. Cả đường ống cùng làm thì thức ăn mới thành chất bổ dưỡng.', 'Each part has its own job. Only all of them together turn food into nutrients.') },

          { id: 'p-gulp', type: 'mcq', kind: 'find-error',
            prompt: q('Na nói: “Ăn càng nhanh càng tốt, dạ dày sẽ nghiền hộ.” Na sai ở đâu?', 'Na says: “Eat as fast as you can, the stomach will grind it for you.” What is wrong?'),
            options: [
              { text: q('Dạ dày không có răng để nghiền', 'The stomach has no teeth to grind'), correct: true, feedback: q('Đúng. Chỉ răng mới nghiền nhỏ được. Miếng to làm dạ dày vất vả, lại dễ hóc.', 'Yes. Only teeth can grind food small. Big bites make the stomach work hard, and you may choke.') },
              { text: q('Dạ dày nhỏ, không chứa được nhiều', 'The stomach is too small to hold it'), feedback: q('Dạ dày giãn ra chứa được cả bữa. Chỗ sai là dạ dày không có răng.', 'The stomach stretches to hold a whole meal. The mistake is that it has no teeth.') },
              { text: q('Ăn nhanh thì hại răng ngay', 'Fast eating hurts the teeth'), feedback: q('Ăn nhanh không làm hỏng răng ngay. Chỗ hại là miếng cơm chưa nhai kĩ nên khó tiêu và dễ hóc.', 'Eating fast does not break your teeth. The problem is unchewed bites: hard to digest and easy to choke on.') }
            ],
            explain: q('Răng nghiền, dạ dày nhào. Ăn chậm, nhai kĩ.', 'Teeth grind, the stomach churns. Eat slowly and chew well.') },

          { id: 'p-glands', type: 'classify', kind: 'explain',
            prompt: q('Thức ăn có đi qua bộ phận này không?', 'Does food pass through this part?'),
            buckets: [{ id: 'tube', label: q('Có, thức ăn đi qua', 'Yes, food passes through') }, { id: 'gland', label: q('Không, đó là tuyến tiêu hoá', 'No, it is a digestive gland') }],
            items: [
              { text: q('Miệng', 'Mouth'), bucket: 'tube', feedback: q('Miệng là chặng đầu tiên của đường ống.', 'The mouth is the first stop of the tube.') },
              { text: q('Dạ dày', 'Stomach'), bucket: 'tube', feedback: q('Thức ăn vào dạ dày để dạ dày co bóp, nhào nhuyễn.', 'Food stays in the stomach to be churned.') },
              { text: q('Ruột già', 'Large intestine'), bucket: 'tube', feedback: q('Cặn bã đi qua ruột già rồi mới ra ngoài.', 'Waste passes through the large intestine before it leaves.') },
              { text: q('Tuyến nước bọt', 'Salivary glands'), bucket: 'gland', feedback: q('Tuyến nước bọt ở cạnh miệng, chỉ đưa nước bọt vào miệng.', 'Salivary glands sit by the mouth and only send saliva into it.') },
              { text: q('Gan', 'Liver'), bucket: 'gland', feedback: q('Gan nằm ngoài ống. Thức ăn không đi qua gan, chỉ dịch của gan chảy vào ruột non.', 'The liver is outside the tube. Food never passes through it; only its juice flows into the small intestine.') },
              { text: q('Tuỵ', 'Pancreas'), bucket: 'gland', feedback: q('Tuỵ nằm dưới dạ dày, đưa dịch tuỵ vào ruột non.', 'The pancreas sits under the stomach and sends its juice into the small intestine.') }
            ],
            explain: q('Thức ăn đi trong ống. Tuyến tiêu hoá ở ngoài ống, chỉ gửi dịch vào.', 'Food travels inside the tube. Digestive glands sit outside and only send juices in.') },

          { id: 'p-water', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu con uống quá ít nước, cặn bã ở ruột già bị hút khô thì sao?', 'If you drink too little water and the waste in the large intestine dries out, what happens?'),
            options: [
              { text: q('Phân lỏng như nước', 'The poo is runny like water'), feedback: q('Ngược lại. Ruột già hút nước đi, nên thiếu nước thì phân càng khô.', 'The opposite. The large intestine takes water away, so with too little water the poo gets drier.') },
              { text: q('Phân khô, cứng, khó đi ngoài', 'The poo is dry, hard to push out'), correct: true, feedback: q('Đúng. Thiếu nước, phân khô và cứng. Nên uống đủ nước, ăn rau.', 'Yes. Without enough water, poo is dry and hard. Drink enough water and eat vegetables.') },
              { text: q('Cơ thể nhận nhiều chất bổ hơn', 'The body gets more nutrients'), feedback: q('Chất bổ dưỡng vào máu ở ruột non, không phải ruột già. Uống ít nước không tạo thêm chất bổ.', 'Nutrients enter the blood in the small intestine, not the large one. Less water does not mean more nutrients.') }
            ],
            explain: q('Ruột già hút bớt nước. Uống đủ nước để phân mềm.', 'The large intestine takes back water. Drink enough to keep poo soft.') },

          { id: 'p-length', type: 'mcq', kind: 'explain',
            prompt: q('Kéo thẳng ra, ruột nào dài hơn?', 'Stretched out, which intestine is longer?'),
            options: [
              { text: q('Ruột già', 'Large intestine'), feedback: q('Ruột già to hơn nên trông có vẻ dài. Kéo thẳng ra, ruột non dài hơn nhiều.', 'The large intestine is wider, so it looks long. Stretched out, the small intestine is much longer.') },
              { text: q('Ruột non', 'Small intestine'), correct: true, feedback: q('Đúng. Ruột non nhỏ nhưng rất dài, phải cuộn nhiều vòng mới vừa bụng.', 'Yes. The small intestine is thin but very long, so it coils up to fit in the belly.') },
              { text: q('Dài bằng nhau', 'They are the same'), feedback: q('Không bằng nhau. Nhìn hình hai ống kéo thẳng, con thấy ruột non dài hơn nhiều.', 'They are not the same. Look at the two stretched tubes: the small intestine is much longer.') }
            ],
            explain: q('“Non” và “già” không nói về độ dài. Ruột non nhỏ mà dài, ruột già to mà ngắn.', '“Small” and “large” tell the width, not the length. The small one is thin and long; the large one is wide and short.') },

          { id: 'p-navel', type: 'mcq', kind: 'real-world',
            prompt: q('Ăn no xong, bụng con hơi tức. Con đặt tay vào đâu để chạm gần dạ dày nhất?', 'After a big meal, your tummy feels tight. Where do you put your hand to be closest to your stomach?'),
            options: [
              { text: q('Ngay chỗ rốn, giữa bụng', 'Right on the belly button'), feedback: q('Quanh rốn là các vòng ruột non. Dạ dày nằm cao hơn, ở bụng trên.', 'Around the belly button are loops of small intestine. The stomach is higher up, in the upper belly.') },
              { text: q('Trong ngực, cạnh tim', 'In the chest, near the heart'), feedback: q('Trong ngực là tim và phổi. Dạ dày ở thấp hơn, dưới xương sườn.', 'The heart and lungs are in the chest. The stomach is lower, under the ribs.') },
              { text: q('Bụng trên, lệch bên trái', 'Upper belly, on the left side'), correct: true, feedback: q('Đúng. Dạ dày ở bụng trên, lệch trái, dưới xương sườn.', 'Yes. The stomach is in the upper belly, on the left, under the ribs.') }
            ],
            explain: q('Dạ dày ở bụng trên, bên trái. Quanh rốn là ruột.', 'The stomach is in the upper left belly. The intestines are around the belly button.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Nhà Bin đang ăn tối. Con xem các bạn ăn uống thế nào nhé.', 'Bin’s family is having dinner. Look at how the children eat.'),
        figure: { svg: picTable,
          alt: q('Ba bạn nhỏ. Bạn A rửa tay trước khi ăn. Bạn B ngồi ăn chậm, nhai kĩ bên bàn. Bạn C vừa ăn xong đã chạy đi.', 'Three children. A washes hands before eating. B sits at the table eating slowly and chewing well. C has just eaten and is running off.') },
        questions: [
          { id: 'a-table', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Rửa tay sạch</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Wash hands</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Nhai kĩ chậm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Chew slowly</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Nghỉ sau ăn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Rest after meal</text></g></svg>", alt: { vi: 'Sơ đồ ba thói quen bảo vệ cơ quan tiêu hoá.', en: 'Diagram of three habits that protect the digestive system.' } },
            prompt: q('Trong hình, bạn nào có thói quen chưa tốt?', 'In the picture, who has a habit that is not good?'),
            options: [
              { text: q('Bạn A rửa tay trước khi ăn', 'A, washing hands before eating'), feedback: q('Rửa tay trước khi ăn là thói quen tốt. Tay sạch thì vi khuẩn không vào bụng.', 'Washing hands before eating is a good habit. Clean hands keep germs out.') },
              { text: q('Bạn B ăn chậm, nhai kĩ', 'B, eating slowly and chewing well'), feedback: q('Ăn chậm, nhai kĩ giúp dạ dày đỡ vất vả. Đây là thói quen tốt.', 'Eating slowly and chewing well helps the stomach. This is a good habit.') },
              { text: q('Bạn C ăn xong chạy ngay', 'C, running straight after eating'), correct: true, feedback: q('Đúng. Vừa ăn xong mà chạy nhảy ngay thì dễ đau bụng.', 'Yes. Running right after a meal can give you a tummy ache.') }
            ],
            explain: q('Ăn xong, nghỉ một lát rồi mới chạy nhảy.', 'After eating, rest a while before running.') },

          { id: 'a-sort', type: 'classify', kind: 'real-world',
            prompt: q('Việc này tốt hay chưa tốt cho cơ quan tiêu hoá?', 'Is this good or not good for the digestive system?'),
            buckets: [{ id: 'good', label: q('Tốt', 'Good') }, { id: 'bad', label: q('Chưa tốt', 'Not good') }],
            items: [
              { text: q('Uống nước đã đun sôi', 'Drink boiled water'), bucket: 'good', feedback: q('Đun sôi giết bớt vi khuẩn trong nước.', 'Boiling kills many germs in the water.') },
              { text: q('Ăn sáng trước khi đi học', 'Have breakfast before school'), bucket: 'good', feedback: q('Ăn sáng cho con sức để học cả buổi.', 'Breakfast gives you energy for the whole morning.') },
              { text: q('Ăn rau xanh, uống đủ nước', 'Eat greens, drink enough water'), bucket: 'good', feedback: q('Rau và nước giúp phân mềm, đi ngoài dễ.', 'Vegetables and water keep poo soft.') },
              { text: q('Bỏ bữa sáng vì dậy muộn', 'Skip breakfast after getting up late'), bucket: 'bad', feedback: q('Bụng đói lâu, con mệt, khó học. Nên ăn đủ bữa.', 'A long empty tummy makes you tired. Eat every meal.') },
              { text: q('Ăn quá no, căng cả bụng', 'Eat so much your tummy is tight'), bucket: 'bad', feedback: q('Ăn quá no làm dạ dày căng, bụng khó chịu.', 'Too much food stretches the stomach and feels bad.') },
              { text: q('Ăn quả chưa rửa', 'Eat fruit without washing it'), bucket: 'bad', feedback: q('Vỏ quả chưa rửa có thể dính đất và vi khuẩn.', 'Unwashed fruit may have dirt and germs on it.') }
            ],
            explain: q('Ăn sạch, ăn đủ bữa, đúng giờ, không quá no.', 'Eat clean food, every meal, on time, and not too much.') },

          { id: 'a-drink', type: 'mcq', kind: 'real-world',
            prompt: q('Đi chơi về, con khát. Con nên uống nước nào?', 'You come home thirsty. Which water should you drink?'),
            options: [
              { text: q('Nước lã lấy ở vòi', 'Tap water that is not boiled'), feedback: q('Nước chưa đun có thể chứa vi khuẩn gây đau bụng. Con hãy chọn nước đã nấu sôi.', 'Water that is not boiled can carry germs that upset your tummy. Choose water that has been boiled.') },
              { text: q('Nước đã đun sôi để nguội', 'Water that was boiled and cooled'), correct: true, feedback: q('Đúng. Đun sôi giết bớt vi khuẩn. Đó là “uống sôi”.', 'Yes. Boiling kills many germs. That is what “drink boiled water” means.') },
              { text: q('Nước giếng, vì nhìn trong veo', 'Well water, because it looks clear'), feedback: q('Nước trông trong vẫn có thể có vi khuẩn rất nhỏ, mắt không thấy được.', 'Clear-looking water can still have germs too small to see.') }
            ],
            explain: q('Uống nước đã đun sôi để nguội.', 'Drink water that has been boiled and cooled.') },

          { id: 'a-heal', type: 'mcq', kind: 'real-world',
            prompt: q('Bin ngã, xước đầu gối. Vài hôm sau vết xước lành. Cơ thể lấy gì để làm lành?', 'Bin falls and scrapes his knee. A few days later it has healed. What did his body use to heal it?'),
            options: [
              { text: q('Chất bổ dưỡng từ thức ăn', 'Nutrients taken from food'), correct: true, feedback: q('Đúng. Chất bổ dưỡng theo máu tới chỗ xước, giúp làm da mới.', 'Yes. Nutrients travel in the blood to the scrape and help make new skin.') },
              { text: q('Ánh nắng chiếu vào vết xước', 'Sunlight on the scraped knee'), feedback: q('Nắng không làm ra da mới. Cơ thể dùng chất bổ dưỡng từ thức ăn.', 'Sunlight does not make new skin. The body uses nutrients from food.') },
              { text: q('Không cần gì, tự lành thôi', 'Nothing, it heals by itself'), feedback: q('Vết xước lành được là nhờ cơ thể dùng chất bổ dưỡng từ thức ăn để làm da mới.', 'A scrape heals because the body uses nutrients from food to make new skin.') }
            ],
            explain: q('Thức ăn cho cơ thể chất để lớn và làm lành vết thương.', 'Food gives the body what it needs to grow and to heal.') }
        ],
        mission: q('**Thử ở nhà:**\n1. Con ăn một thìa cơm trắng, nhai thật lâu, khoảng 30 lần. Cơm có ngọt dần không?\n2. Đặt nhẹ tay lên cổ rồi nuốt một ngụm nước. Cổ con nhích lên khi nuốt, sau đó thực quản đẩy nước xuống dạ dày.\n3. Đặt tay lên bụng trên, bên trái, dưới xương sườn, dạ dày nằm ở đó, còn rốn ở thấp hơn.\nNgồi yên khi ăn uống, đừng vừa ăn vừa cười đùa.',
          '**Try at home:**\n1. Eat a spoonful of plain rice and chew it for a long time, about 30 times. Does it get sweeter?\n2. Put your hand gently on your throat and swallow some water. Your throat moves up as you swallow. Then the oesophagus pushes the water down to the stomach.\n3. Put your hand on your upper belly, on the left, under the ribs: your stomach is there. The belly button is lower.\nSit still while you eat and drink; do not laugh and play with food in your mouth.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'path', front: q('Kể 6 chặng của miếng cơm theo thứ tự.', 'Name the 6 stops of the rice in order.'),
            back: q('Miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn.', 'Mouth, oesophagus, stomach, small intestine, large intestine, anus.') },
          { id: 'swallow', front: q('Thức ăn đi từ miệng xuống dạ dày như thế nào?', 'How does food get from the mouth to the stomach?'),
            back: q('Thực quản bóp từng đợt, đẩy thức ăn xuống. Thức ăn không tự rơi.', 'The oesophagus squeezes in waves and pushes it down. It does not just fall.') },
          { id: 'stomach-where', front: q('Dạ dày có nằm ở rốn không?', 'Is the stomach behind the belly button?'),
            back: q('Không. Dạ dày ở bụng trên, lệch trái. Quanh rốn là ruột non.', 'No. It is in the upper belly, on the left. The small intestine is around the belly button.') },
          { id: 'small-job', front: q('Ruột non làm việc gì?', 'What does the small intestine do?'),
            back: q('Ở ruột non, thức ăn thành chất bổ dưỡng, thấm vào máu đi nuôi cơ thể.', 'There, food becomes nutrients that pass into the blood and feed the body.') },
          { id: 'large-job', front: q('Ruột già làm việc gì?', 'What does the large intestine do?'),
            back: q('Ruột già hút bớt nước. Cặn bã thành phân, ra ngoài qua hậu môn.', 'It takes back water. The waste becomes poo and leaves through the anus.') },
          { id: 'glands', front: q('Tuyến tiêu hoá gồm những gì? Thức ăn có đi qua không?', 'What are the digestive glands? Does food pass through them?'),
            back: q('Tuyến nước bọt, gan, tuỵ. Chúng nằm ngoài ống, chỉ gửi dịch vào. Thức ăn không đi qua.', 'Salivary glands, liver, pancreas. They sit outside the tube and only send juices in. Food does not pass through.') },
          { id: 'why-eat', front: q('Vì sao con cần ăn?', 'Why do you need to eat?'),
            back: q('Thức ăn cho con sức để chạy, học, chơi, lại giúp con lớn lên, mau lành vết xước và giữ ấm.', 'Food gives you energy to run, learn and play. It helps you grow, heal scrapes and stay warm.') },
          { id: 'chew', front: q('Vì sao nên ăn chậm, nhai kĩ?', 'Why should you eat slowly and chew well?'),
            back: q('Thức ăn nhỏ, mềm, dạ dày đỡ vất vả. Ăn vội dễ hóc.', 'The food is small and soft, so the stomach works less. Eating fast can make you choke.') },
          { id: 'after-meal', front: q('Ăn xong có nên chạy nhảy ngay không? Vì sao?', 'Should you run and jump right after eating? Why?'),
            back: q('Không. Dạ dày đang co bóp, chạy ngay dễ đau bụng. Nghỉ một lát đã.', 'No. The stomach is busy churning; running at once can hurt. Rest a while first.') },
          { id: 'sun-food', front: q('Sức trong bát cơm từ đâu ra?', 'Where does the energy in a bowl of rice come from?'),
            back: q('Từ Mặt Trời. Lá lúa dùng ánh sáng làm thức ăn, cất vào hạt gạo. Xem bài các bộ phận của cây.', 'From the Sun. Rice leaves use light to make food and store it in the grains. See the plant parts lesson.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-digestion", {
 "figures": {
  "p-gulp": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"84\" cy=\"66\" r=\"22\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.2\"/><circle cx=\"90\" cy=\"62\" r=\"2.2\" fill=\"#1e293b\"/><ellipse cx=\"94\" cy=\"74\" rx=\"7\" ry=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><rect x=\"64\" y=\"90\" width=\"40\" height=\"72\" rx=\"10\" fill=\"#3b82f6\"/><path d=\"M84,92 L84,116 C98,116 100,144 80,146 C72,146 74,128 84,116\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"2\"/><path d=\"M116,104 L164,104 L156,128 L124,128 Z\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M120,104 Q140,86 160,104 Z\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"102\" y1=\"78\" x2=\"146\" y2=\"96\" stroke=\"#78350f\" stroke-width=\"2.5\"/><rect x=\"174\" y=\"34\" width=\"214\" height=\"58\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"281\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Dạ dày nghiền hộ?</text><text class=\"en\" x=\"281\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Stomach chews for me?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nuốt vội, chưa nhai kĩ?</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Swallow fast without chewing?</text></g></svg>",
   "alt": {
    "vi": "Bạn Na nuốt miếng cơm to xuống dạ dày đang nhăn mặt mệt mỏi.",
    "en": "Na swallowing a big bite of rice into a tired stomach with a speech bubble asking if stomach chews it."
   }
  },
  "p-glands": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M180,26 L180,76 C180,96 220,96 220,118 C220,144 176,144 176,164 C176,184 218,184 218,200\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"18\" stroke-linecap=\"round\"/><ellipse cx=\"144\" cy=\"40\" rx=\"14\" ry=\"9\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"158\" y1=\"40\" x2=\"172\" y2=\"40\" stroke=\"#b45309\" stroke-width=\"2\" stroke-dasharray=\"3,2\"/><path d=\"M226,80 Q276,74 280,104 Q254,116 226,104 Z\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2\"/><line x1=\"316\" y1=\"86\" x2=\"286\" y2=\"92\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"278,94 288,87 289,97\" fill=\"#ea580c\"/><circle cx=\"342\" cy=\"82\" r=\"22\" fill=\"#ea580c\"/><text x=\"342\" y=\"91\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text><ellipse cx=\"142\" cy=\"136\" rx=\"22\" ry=\"9\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"2\"/><line x1=\"164\" y1=\"136\" x2=\"178\" y2=\"136\" stroke=\"#a16207\" stroke-width=\"2\" stroke-dasharray=\"3,2\"/></svg>",
   "alt": {
    "vi": "Sơ đồ ống tiêu hoá màu xanh nhạt kèm tuyến nước bọt, gan và tuỵ tiết dịch.",
    "en": "Digestive tube diagram with salivary glands, liver, and pancreas secreting juice, question mark on liver."
   }
  },
  "p-water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><path d=\"M52,82 L58,164 L108,164 L114,82 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><circle cx=\"83\" cy=\"122\" r=\"16\" fill=\"#dc2626\"/><line x1=\"77\" y1=\"116\" x2=\"89\" y2=\"128\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"89\" y1=\"116\" x2=\"77\" y2=\"128\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M188,164 L188,82 L278,82 L278,164\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"22\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"212\" cy=\"82\" r=\"7\" fill=\"#92400e\"/><circle cx=\"238\" cy=\"82\" r=\"7\" fill=\"#92400e\"/><circle cx=\"262\" cy=\"82\" r=\"7\" fill=\"#92400e\"/><circle cx=\"344\" cy=\"62\" r=\"24\" fill=\"#ea580c\"/><text x=\"344\" y=\"71\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Cốc nước trống cạnh hình ruột già đang hút nước làm khối cặn khô cứng kèm dấu chấm hỏi.",
    "en": "An empty water cup next to a large intestine absorbing water leaving dry waste with a question mark."
   }
  },
  "p-length": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><path d=\"M60,70 Q60,50 80,50 L170,50 Q190,50 190,70 Q190,90 170,90 L80,90 Q60,90 60,110 Q60,130 80,130 L170,130 Q190,130 190,150 Q190,170 170,170 L70,170\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60,70 Q60,50 80,50 L170,50 Q190,50 190,70 Q190,90 170,90 L80,90 Q60,90 60,110 Q60,130 80,130 L170,130 Q190,130 190,150 Q190,170 170,170 L70,170\" fill=\"none\" stroke=\"#fb923c\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M244,172 L244,84 Q244,54 274,54 L326,54 Q356,54 356,84 L356,152\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"28\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M244,172 L244,84 Q244,54 274,54 L326,54 Q356,54 356,84 L356,152\" fill=\"none\" stroke=\"#60a5fa\" stroke-width=\"23\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"300\" cy=\"118\" r=\"24\" fill=\"#ea580c\"/><text x=\"300\" y=\"127\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Hai ống đang cuộn, chưa kéo thẳng: một ống nhỏ gấp nhiều khúc, một ống to uốn cong, kèm dấu chấm hỏi.",
    "en": "Two tubes still folded up, not stretched out: a thin one bent many times and a wide one curved round, with a question mark."
   }
  },
  "p-navel": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"34\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M156,64 L132,126 M244,64 L268,126\" stroke=\"#fde68a\" stroke-width=\"14\" stroke-linecap=\"round\"/><rect x=\"156\" y=\"54\" width=\"88\" height=\"108\" rx=\"22\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.2\"/><circle cx=\"200\" cy=\"126\" r=\"5\" fill=\"#92400e\"/><circle cx=\"322\" cy=\"68\" r=\"22\" fill=\"#ea580c\"/><text x=\"322\" y=\"77\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Dạ dày ở đâu?</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Where is the stomach?</text></g></svg>",
   "alt": {
    "vi": "Hình thân người nhìn từ phía trước, chấm nâu đánh dấu rốn, bên cạnh là dấu chấm hỏi.",
    "en": "A body seen from the front, a brown dot marking the navel, and a question mark beside it."
   }
  },
  "a-drink": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><circle cx=\"126\" cy=\"104\" r=\"28\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"117.03999999999999\" cy=\"102\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"134.96\" cy=\"102\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M121,109 Q126,114 131,109\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M100.8,146 Q126,130 151.2,146 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"94\" cy=\"84\" r=\"5\" fill=\"#38bdf8\"/><circle cx=\"160\" cy=\"88\" r=\"5\" fill=\"#38bdf8\"/><circle cx=\"286\" cy=\"108\" r=\"28\" fill=\"#ea580c\"/><text x=\"286\" y=\"119\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bạn nhỏ chơi thể thao về đang khát nước, trước mặt có dấu chấm hỏi chọn nước an toàn.",
    "en": "A thirsty child after sports facing a question mark to pick the safest drink."
   }
  }
 },
 "prompts": {
  "p-gulp": "Na ăn thật nhanh vì nghĩ dạ dày sẽ nghiền hộ. Na sai ở đâu?"
 },
 "optionPics": {
  "a-drink": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M36,26 L88,26 L88,42\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"88\" y1=\"46\" x2=\"88\" y2=\"66\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-dasharray=\"4,3\"/><path d=\"M68,60 L74,94 L102,94 L108,60 Z\" fill=\"#e0f2fe\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"136\" cy=\"46\" r=\"5\" fill=\"#64748b\"/><circle cx=\"148\" cy=\"62\" r=\"4\" fill=\"#64748b\"/><circle cx=\"132\" cy=\"74\" r=\"4\" fill=\"#64748b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nước vòi lã</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Raw tap water</text></g></svg>",
    "alt": {
     "vi": "Vòi nước chảy thẳng vào cốc kèm vài chấm vi khuẩn nhỏ.",
     "en": "Tap water flowing straight into a cup with tiny germ dots."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"14\" width=\"48\" height=\"10\" rx=\"4\" fill=\"#475569\"/><rect x=\"64\" y=\"24\" width=\"72\" height=\"68\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#475569\" stroke-width=\"2.2\"/><path d=\"M136,38 Q152,38 152,58 Q152,78 136,78\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đun sôi để nguội</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Boiled water</text></g></svg>",
    "alt": {
     "vi": "Bình nước trong sạch gắn nhãn Đun sôi để nguội.",
     "en": "A clean water pitcher labeled Boiled cooled water."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"100\" y1=\"6\" x2=\"100\" y2=\"33\" stroke=\"#92400e\" stroke-width=\"3\"/><path d=\"M70,48 Q100,16 130,48\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M70,46 L77,84 L123,84 L130,46 Z\" fill=\"#e0f2fe\" stroke=\"#475569\" stroke-width=\"2.2\"/><ellipse cx=\"100\" cy=\"52\" rx=\"27\" ry=\"5\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"84\" width=\"140\" height=\"12\" rx=\"3\" fill=\"#a8a29e\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"64\" y1=\"84\" x2=\"64\" y2=\"96\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"84\" x2=\"100\" y2=\"96\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"136\" y1=\"84\" x2=\"136\" y2=\"96\" stroke=\"#475569\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nước giếng</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Well water</text></g></svg>",
    "alt": {
     "vi": "Gàu nước giếng trong veo đặt trên thành giếng.",
     "en": "A bucket of clear well water on the edge of a well."
    }
   }
  ]
 },
 "cards": {
  "path": {
   "svg": "<svg viewBox=\"0 0 400 296\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"296\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"12\" width=\"170\" height=\"74\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"186\" y1=\"49\" x2=\"207\" y2=\"49\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"214,49 206,45 206,53\" fill=\"#334155\"/><rect x=\"216\" y=\"12\" width=\"170\" height=\"74\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M301,88 L301,98 L99,98 L99,102\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"99,107 95,99 103,99\" fill=\"#334155\"/><rect x=\"14\" y=\"108\" width=\"170\" height=\"74\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><line x1=\"186\" y1=\"145\" x2=\"207\" y2=\"145\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"214,145 206,141 206,149\" fill=\"#334155\"/><rect x=\"216\" y=\"108\" width=\"170\" height=\"74\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><path d=\"M301,184 L301,194 L99,194 L99,198\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"99,203 95,195 103,195\" fill=\"#334155\"/><rect x=\"14\" y=\"204\" width=\"170\" height=\"74\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"2\"/><line x1=\"186\" y1=\"241\" x2=\"207\" y2=\"241\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"214,241 206,237 206,245\" fill=\"#334155\"/><rect x=\"216\" y=\"204\" width=\"170\" height=\"74\" rx=\"10\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"99\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">1. Miệng</text><text class=\"en\" x=\"99\" y=\"70\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">1. Mouth</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"301\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">2. Thực quản</text><text class=\"en\" x=\"301\" y=\"70\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">2. Oesophagus</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"99\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">3. Dạ dày</text><text class=\"en\" x=\"99\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">3. Stomach</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"301\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">4. Ruột non</text><text class=\"en\" x=\"301\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">4. Small intestine</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"99\" y=\"236\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">5. Ruột già</text><text class=\"en\" x=\"99\" y=\"262\" text-anchor=\"middle\" font-size=\"18\" fill=\"#5b21b6\">5. Large intestine</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"301\" y=\"236\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9d174d\">6. Hậu môn</text><text class=\"en\" x=\"301\" y=\"262\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9d174d\">6. Anus</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ mũi tên đường đi của thức ăn: Miệng, Thực quản, Dạ dày, Ruột non, Ruột già, Hậu môn.",
    "en": "Arrow diagram of the food path: Mouth, Oesophagus, Stomach, Small intestine, Large intestine, Anus."
   }
  },
  "small-job": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"36\" y=\"42\" width=\"328\" height=\"32\" rx=\"14\" fill=\"#fdba74\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><rect x=\"36\" y=\"114\" width=\"328\" height=\"22\" rx=\"10\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"110\" y1=\"76\" x2=\"110\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"110,110 106.4,102 113.6,102\" fill=\"#16a34a\"/><line x1=\"200\" y1=\"76\" x2=\"200\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"200,110 196.4,102 203.6,102\" fill=\"#16a34a\"/><line x1=\"290\" y1=\"76\" x2=\"290\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"290,110 286.4,102 293.6,102\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ruột non thấm dinh dưỡng</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Small gut absorbs nutrients</text></g></svg>",
   "alt": {
    "vi": "Đoạn ruột non có mũi tên đưa chất dinh dưỡng thấm sang mạch máu đỏ bên cạnh.",
    "en": "Small intestine segment with arrows passing nutrients into a red blood vessel beside it."
   }
  },
  "large-job": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"36\" y=\"64\" width=\"276\" height=\"44\" rx=\"16\" fill=\"#fde68a\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"112\" y1=\"62\" x2=\"112\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"112,24 115.6,32 108.4,32\" fill=\"#2563eb\"/><line x1=\"192\" y1=\"62\" x2=\"192\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"192,24 195.6,32 188.4,32\" fill=\"#2563eb\"/><line x1=\"318\" y1=\"86\" x2=\"364\" y2=\"86\" stroke=\"#92400e\" stroke-width=\"4\"/><polygon points=\"372,86 364,89.6 364,82.4\" fill=\"#92400e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ruột già hút nước, thải bã</text><text class=\"en\" x=\"200\" y=\"199\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Large gut absorbs water</text></g></svg>",
   "alt": {
    "vi": "Đoạn ruột già hấp thụ lại các giọt nước xanh và đẩy chất thải ra ngoài.",
    "en": "Large intestine absorbing blue water droplets and pushing waste out."
   }
  },
  "chew": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"200\" cy=\"96\" rx=\"76\" ry=\"48\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"3\"/><rect x=\"150\" y=\"54\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"170\" y=\"52\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"190\" y=\"52\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"210\" y=\"52\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"230\" y=\"54\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"154\" y=\"122\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"174\" y=\"124\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"194\" y=\"124\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"214\" y=\"124\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><rect x=\"234\" y=\"122\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\"/><ellipse cx=\"184\" cy=\"96\" rx=\"7\" ry=\"4\" fill=\"#fefce8\" stroke=\"#ca8a04\"/><ellipse cx=\"204\" cy=\"90\" rx=\"7\" ry=\"4\" fill=\"#fefce8\" stroke=\"#ca8a04\"/><ellipse cx=\"216\" cy=\"102\" rx=\"7\" ry=\"4\" fill=\"#fefce8\" stroke=\"#ca8a04\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nhai kĩ cơm trước khi nuốt</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Chew rice well before swallowing</text></g></svg>",
   "alt": {
    "vi": "Hàm răng nhai nhỏ miếng cơm cùng nước bọt, ghi Nhai kĩ giúp dạ dày đỡ mệt.",
    "en": "Teeth chewing rice finely with saliva, labeled Chew well to help stomach."
   }
  },
  "after-meal": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"18\" width=\"174\" height=\"184\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"103\" cy=\"74\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"96.6\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"109.4\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M98,79 Q103,84 108,79\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M85,108 Q103,92 121,108 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"162\" cy=\"46\" r=\"15\" fill=\"#16a34a\"/><polyline points=\"155.25,46 160.5,51.7 169.2,40.75\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nghỉ nhẹ</text><text class=\"en\" x=\"103\" y=\"187\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Rest lightly</text></g><rect x=\"210\" y=\"18\" width=\"174\" height=\"184\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"297\" cy=\"74\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"290.6\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"303.4\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M292,79 Q297,84 302,79\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M279,108 Q297,92 315,108 Z\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"356\" cy=\"46\" r=\"15\" fill=\"#dc2626\"/><line x1=\"350\" y1=\"40\" x2=\"362\" y2=\"52\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"362\" y1=\"40\" x2=\"350\" y2=\"52\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chạy nhảy</text><text class=\"en\" x=\"297\" y=\"187\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Running</text></g></svg>",
   "alt": {
    "vi": "Chia đôi: trái bạn ngồi nghỉ sau ăn có tích xanh, phải bạn chạy nhảy ngay có dấu X đỏ.",
    "en": "Split panel: left sitting calmly after eating with green check; right running right after with red X."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Vì sao sau khi ăn cơm no, con không nên chạy nhảy mạnh ngay mà cần nghỉ ngơi nhẹ nhàng?",
   "en": "Why should you rest gently after a full meal instead of running and jumping right away?"
  },
  "points": [
   {
    "vi": "Sau ăn, dạ dày cần nhiều máu để co bóp và tiêu hoá.",
    "en": "After eating, the stomach needs blood to digest food well."
   },
   {
    "vi": "Chạy nhảy ngay làm dạ dày bị xóc, dễ đau bụng và khó tiêu.",
    "en": "Running right away shakes the stomach and causes tummy ache."
   }
  ],
  "model": {
   "vi": "Sau khi ăn, dạ dày cần tập trung máu để tiêu hoá thức ăn. Nếu chạy nhảy ngay, bụng dễ bị xóc đau và tiêu hoá kém đi.",
   "en": "After eating, your stomach needs blood to digest food. Running right away shakes your stomach and can cause a stomachache."
  },
  "explain": {
   "vi": "Nghỉ ngơi nhẹ sau bữa ăn giúp máu tập trung nuôi cơ quan tiêu hoá làm việc trơn tru.",
   "en": "Resting gently after meals lets blood flow focus on helping your digestive organs work smoothly."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"14\" x2=\"200\" y2=\"206\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><circle cx=\"100\" cy=\"48\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"76\" y=\"66\" width=\"48\" height=\"72\" rx=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M98,80 C116,80 118,112 96,114 C86,114 88,96 98,80 Z\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"2\"/><circle cx=\"152\" cy=\"54\" r=\"18\" fill=\"#ea580c\"/><text x=\"152\" y=\"62\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ffffff\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ngồi nghỉ sau ăn</text><text class=\"en\" x=\"100\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Rest after meal</text></g><circle cx=\"300\" cy=\"48\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"300\" y1=\"64\" x2=\"290\" y2=\"112\" stroke=\"#ea580c\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"112\" x2=\"318\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"112\" x2=\"266\" y2=\"144\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chạy nhảy ngay</text><text class=\"en\" x=\"300\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Run right away</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ vừa ăn no, bụng căng, dấu chấm hỏi giữa hai cách: ngồi nghỉ hay chạy nhảy ngay.",
    "en": "Child finishing a meal next to a full stomach with a question mark between resting and running."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-digestion", [
 {
  "q": "c-run",
  "img": "boy-running-after-lunch",
  "h": 225,
  "alt": {
   "vi": "Một bạn trai vừa rời bàn ăn có bát cơm trống đã chạy ngay ra sân cỏ chơi bóng đá.",
   "en": "A cheerful Vietnamese boy running onto a grassy yard with a soccer ball beside a table with an empty rice bowl."
  }
 },
 {
  "q": "p-gulp",
  "img": "girl-eating-fast",
  "h": 225,
  "alt": {
   "vi": "Một bạn gái ngồi bên bàn ăn đang và cơm thật nhanh từ bát trắng, hai má phồng lên.",
   "en": "A Vietnamese girl at a wooden dining table scooping rice quickly from a white bowl with chopsticks."
  }
 },
 {
  "q": "a-drink",
  "img": "thirsty-child-home",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ vừa đi đá bóng về bước vào bếp, ôm quả bóng và lau mồ hôi trên trán vì khát.",
   "en": "A Vietnamese boy stepping into a bright kitchen holding a soccer ball and wiping his forehead after playing outside."
  }
 },
 {
  "at": "steps.why.blocks.10.items.4",
  "img": "water-greens-banana",
  "h": 225,
  "alt": {
   "vi": "Một cốc nước lọc trong, một bó rau xanh tươi và một quả chuối chín vàng đặt trên bàn gỗ.",
   "en": "A clear glass of water, a bunch of fresh leafy green vegetables, and a ripe yellow banana on a wooden table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
