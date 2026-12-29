/* [Gemini] s1-healthy-body · Chăm sóc cơ thể mỗi ngày (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (mạch Con người và sức khoẻ),
 * chưa đối chiếu số bài và câu chữ cụ thể trong SGK Tự nhiên và Xã hội 1 (Kết nối tri thức với cuộc sống).
 * Toàn bộ nội dung song ngữ (VI–EN Anh–Anh) và hình vẽ SVG tự biên soạn mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }

  /* Five-fingered hand */
  function hand(x, y, s, opts) {
    opts = opts || {};
    var inner = '<rect x="-24" y="-8" width="48" height="40" rx="12" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>' +
      [-17, -6, 5, 16].map(function (fx, i) {
        var len = [26, 32, 30, 22][i];
        return '<rect x="' + (fx - 5) + '" y="' + (-8 - len) + '" width="10" height="' + (len + 6) + '" rx="5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>';
      }).join('') +
      '<rect x="-40" y="2" width="24" height="10" rx="5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3" transform="rotate(-30 -24 7)"/>';
    if (opts.germs) {
      inner += '<circle cx="-10" cy="6" r="4.5" fill="#64748b"/><circle cx="10" cy="12" r="4" fill="#64748b"/><circle cx="4" cy="-16" r="3.5" fill="#64748b"/><circle cx="-14" cy="-12" r="3.5" fill="#64748b"/><circle cx="16" cy="-4" r="3" fill="#64748b"/>';
    }
    if (opts.foam) {
      inner += '<circle cx="-12" cy="4" r="8" fill="#fff" stroke="#38bdf8" stroke-width="2"/><circle cx="10" cy="0" r="8" fill="#fff" stroke="#38bdf8" stroke-width="2"/><circle cx="0" cy="16" r="9" fill="#fff" stroke="#38bdf8" stroke-width="2"/>';
    }
    if (opts.sparkle) {
      inner += '<path d="M-36,-18 L-33,-26 L-30,-18 L-22,-15 L-30,-12 L-33,-4 L-36,-12 L-44,-15 Z" fill="#facc15"/>';
    }
    return g(x, y, s, inner);
  }

  /* Child character with hair, eyes, mouth, torso, arms, legs */
  function child(x, y, s, opts) {
    opts = opts || {};
    var shirt = opts.shirt || '#3b82f6';
    var inner = '<rect x="-14" y="42" width="10" height="24" rx="4" fill="#334155"/><rect x="4" y="42" width="10" height="24" rx="4" fill="#334155"/>' +
      '<rect x="-20" y="6" width="40" height="40" rx="10" fill="' + shirt + '" stroke="#1e3a8a" stroke-width="3"/>' +
      '<line x1="-20" y1="16" x2="-34" y2="32" stroke="' + SKIN + '" stroke-width="8" stroke-linecap="round"/>' +
      '<line x1="20" y1="16" x2="34" y2="32" stroke="' + SKIN + '" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="0" cy="-16" r="22" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path d="M-22,-20 Q-18,-42 0,-40 Q18,-42 22,-20 Q12,-30 0,-30 Q-12,-30 -22,-20 Z" fill="#1e293b"/>' +
      (opts.tired
        ? '<path d="M-11,-18 L-4,-15 M4,-15 L11,-18" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><ellipse cx="0" cy="-6" rx="5" ry="4" fill="#9a3412"/>'
        : '<circle cx="-8" cy="-17" r="3" fill="' + INK + '"/><circle cx="8" cy="-17" r="3" fill="' + INK + '"/><path d="M-8,-7 Q0,0 8,-7" stroke="' + LINE + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
    return g(x, y, s, inner);
  }

  function adult(x, y, s, shirt) {
    var inner = '<rect x="-16" y="46" width="12" height="30" rx="4" fill="#334155"/><rect x="4" y="46" width="12" height="30" rx="4" fill="#334155"/>' +
      '<rect x="-24" y="4" width="48" height="46" rx="10" fill="' + (shirt || '#0f766e') + '" stroke="#134e4a" stroke-width="3"/>' +
      '<line x1="-24" y1="16" x2="-38" y2="34" stroke="' + SKIN + '" stroke-width="9" stroke-linecap="round"/>' +
      '<line x1="24" y1="16" x2="38" y2="34" stroke="' + SKIN + '" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="0" cy="-18" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path d="M-24,-22 Q-20,-46 0,-44 Q20,-46 24,-22 Q12,-32 0,-32 Q-12,-32 -24,-22 Z" fill="#1e293b"/>' +
      '<circle cx="-8" cy="-19" r="3" fill="' + INK + '"/><circle cx="8" cy="-19" r="3" fill="' + INK + '"/><path d="M-8,-8 Q0,-1 8,-8" stroke="' + LINE + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    return g(x, y, s, inner);
  }

  function soapBar(x, y, s) {
    return g(x, y, s, '<rect x="-24" y="-14" width="48" height="28" rx="12" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>' +
      '<circle cx="-18" cy="-20" r="6" fill="#fff" stroke="#38bdf8" stroke-width="2"/><circle cx="16" cy="-22" r="5" fill="#fff" stroke="#38bdf8" stroke-width="2"/>');
  }

  function toothbrush(x, y, s) {
    return g(x, y, s, '<rect x="-36" y="-4" width="60" height="10" rx="5" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<rect x="14" y="-16" width="22" height="12" rx="3" fill="#fff" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="20" y1="-16" x2="20" y2="-4" stroke="#94a3b8" stroke-width="2"/><line x1="28" y1="-16" x2="28" y2="-4" stroke="#94a3b8" stroke-width="2"/>');
  }

  function tooth(x, y, s) {
    return g(x, y, s, '<path d="M-18,-18 Q-20,-28 -8,-28 Q0,-22 8,-28 Q20,-28 18,-18 Q22,2 14,22 Q8,26 4,10 L0,6 L-4,10 Q-8,26 -14,22 Q-22,2 -18,-18 Z" fill="#fff" stroke="#64748b" stroke-width="3"/>');
  }

  function waterGlass(x, y, s) {
    return g(x, y, s, '<path d="M-20,-24 L20,-24 L15,24 L-15,24 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-17,-6 L17,-6 L14,21 L-14,21 Z" fill="#7dd3fc"/>');
  }

  function candy(x, y, s) {
    return g(x, y, s, '<circle r="14" fill="#ec4899" stroke="#9d174d" stroke-width="3"/>' +
      '<path d="M-14,0 L-28,-10 L-28,10 Z M14,0 L28,-10 L28,10 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="3" stroke-linejoin="round"/>');
  }

  function mealTray(x, y, s, varied) {
    var inner = '<rect x="-52" y="-34" width="104" height="68" rx="12" fill="#fff" stroke="#64748b" stroke-width="3"/>';
    if (varied) {
      /* Rice bowl, green veg, orange fish/egg, red apple */
      inner += '<path d="M-40,-14 Q-36,-26 -24,-26 Q-12,-26 -8,-14 Z" fill="#fff" stroke="#94a3b8" stroke-width="2"/><path d="M-42,-14 H-6 Q-8,2 -24,2 Q-40,2 -42,-14 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>' +
        '<g fill="#22c55e" stroke="#15803d" stroke-width="2"><ellipse cx="14" cy="-14" rx="6" ry="12" transform="rotate(-28 14 -14)"/><ellipse cx="24" cy="-16" rx="6" ry="13"/><ellipse cx="34" cy="-14" rx="6" ry="12" transform="rotate(28 34 -14)"/></g>' +
        '<path d="M-42,17 Q-28,4 -14,15 L-4,7 V27 L-14,19 Q-28,30 -42,17 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/><circle cx="-34" cy="15" r="2" fill="#1e293b"/>' +
        '<path d="M24,10 Q12,4 13,17 Q15,30 24,27 Q33,30 35,17 Q36,4 24,10 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><path d="M24,10 Q24,5 28,3" stroke="#78350f" stroke-width="2.5" fill="none"/>';
    } else {
      /* Only three piles of fries/chips */
      inner += '<rect x="-33" y="-18" width="12" height="36" rx="4" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>' +
        '<rect x="-15" y="-18" width="12" height="36" rx="4" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>' +
        '<rect x="3" y="-18" width="12" height="36" rx="4" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>' +
        '<rect x="21" y="-18" width="12" height="36" rx="4" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>';
    }
    return g(x, y, s, inner);
  }

  function sunIcon(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (x + Math.cos(a) * (r + 4)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 4)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 10)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 10)).toFixed(1) + '" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/>';
  }

  function moonIcon(x, y, r) {
    return '<path d="M' + (x + r * 0.3) + ',' + (y - r) + ' A' + r + ',' + r + ' 0 1 0 ' + (x + r) + ',' + (y + r * 0.35) + ' A' + (r * 0.8) + ',' + (r * 0.8) + ' 0 0 1 ' + (x + r * 0.3) + ',' + (y - r) + ' Z" fill="#facc15" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round"/>';
  }

  /* ---------- Lesson figures ---------- */
  var figHook = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#ecfdf5"/>' +
    child(120, 118, 1.0, { shirt: '#22c55e' }) +
    '<circle cx="290" cy="112" r="56" fill="#fff" stroke="#64748b" stroke-width="4"/>' +
    hand(290, 122, 0.95, {}),
    220
  );

  var chainWash = card(hand(110, 122, 1.2, { foam: true }) + soapBar(290, 114, 1.4), 220);
  var chainTeeth = card(tooth(120, 110, 1.5) + toothbrush(278, 116, 1.5), 220);
  var chainFood = card(mealTray(200, 110, 1.6, true), 220);
  var chainSleep = card(child(118, 116, 0.95, { shirt: '#3b82f6' }) + '<circle cx="176" cy="154" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>' +
    '<rect x="236" y="132" width="128" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><rect x="248" y="114" width="36" height="20" rx="8" fill="#fff" stroke="#64748b" stroke-width="2.5"/>' + moonIcon(328, 66, 20), 220);

  var figToilet = card(
    '<rect x="24" y="20" width="150" height="180" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
    '<rect x="70" y="54" width="58" height="114" rx="6" fill="#fff" stroke="#64748b" stroke-width="3"/>' +
    '<circle cx="116" cy="112" r="5" fill="#64748b"/>' +
    child(286, 118, 1.0, { shirt: '#f97316' }),
    220
  );

  var figNightBrush = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#5b7bb0"/>' + moonIcon(324, 60, 18) +
    tooth(124, 114, 1.3) + toothbrush(228, 118, 1.2),
    220
  );

  var figSummary = (function () {
    var boxes = [
      { x: 14, y: 14, draw: hand(68, 72, 0.72, { foam: true }) + soapBar(140, 66, 0.75), vi: 'rửa tay', en: 'wash hands' },
      { x: 210, y: 14, draw: tooth(262, 66, 0.85) + toothbrush(338, 70, 0.85), vi: 'đánh răng', en: 'brush teeth' },
      { x: 14, y: 196, draw: mealTray(102, 248, 0.9, true), vi: 'ăn đủ món', en: 'varied food' },
      { x: 210, y: 196, draw: '<circle cx="266" cy="248" r="22" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>' + moonIcon(338, 248, 20), vi: 'vận động, ngủ', en: 'move, sleep' }
    ];
    var s = '';
    boxes.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="' + b.y + '" width="176" height="166" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' + b.draw;
      s += T(b.x + 88, b.y + 116, b.vi, b.en, { size: 22, weight: 800, fill: INK });
    });
    return card(s, 376);
  })();

  var kpWash = card(hand(120, 102, 1.0, { foam: true }) + soapBar(280, 94, 1.2), 180);
  var kpTeeth = card(tooth(128, 92, 1.3) + toothbrush(274, 96, 1.3), 180);
  var kpFood = card(mealTray(200, 90, 1.35, true), 180);
  var kpRest = card(sunIcon(110, 90, 22) + '<circle cx="200" cy="94" r="24" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>' + moonIcon(296, 90, 22), 180);

  var figLunch = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#fef3c7"/>' +
    child(120, 118, 1.0, { shirt: '#2563eb' }) +
    '<rect x="200" y="136" width="160" height="22" rx="6" fill="#d97706"/>' +
    T(280, 94, 'Bữa trưa', 'Lunch', { size: 28, weight: 800, fill: INK }),
    220
  );

  var figBabyTeeth = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#eff6ff"/>' +
    child(130, 116, 1.05, { shirt: '#0ea5e9' }) +
    tooth(290, 112, 1.45),
    220
  );

  var figLateNight = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#5b7bb0"/>' + moonIcon(76, 58, 18) +
    '<rect x="220" y="64" width="116" height="82" rx="10" fill="#fef9c3" stroke="#1e293b" stroke-width="5"/><path d="M268,88 L298,105 L268,122 Z" fill="#1e293b"/><path d="M262,160 H294 M278,146 V160" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>' +
    child(144, 122, 0.95, { shirt: '#f59e0b' }),
    220
  );

  var figBrushTime = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#f0f9ff"/>' +
    tooth(130, 112, 1.6) + toothbrush(270, 116, 1.6),
    220
  );

  var figDinnerReady = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#fffbeb"/>' +
    '<rect x="40" y="148" width="34" height="34" rx="5" fill="#ef4444"/><rect x="82" y="148" width="34" height="34" rx="5" fill="#3b82f6"/><rect x="60" y="114" width="34" height="34" rx="5" fill="#facc15"/>' +
    '<rect x="210" y="128" width="150" height="18" rx="6" fill="#b45309"/>' +
    mealTray(285, 92, 0.85, true),
    220
  );

  var figNewSnack = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#f8fafc"/>' +
    child(106, 118, 0.95, { shirt: '#10b981' }) +
    '<rect x="212" y="74" width="110" height="84" rx="14" fill="#fed7aa" stroke="#ea580c" stroke-width="3"/>' +
    T(267, 126, '?', '?', { size: 44, weight: 800, fill: '#9a3412' }),
    220
  );

  var lesson = {
    id: 's1-healthy-body',
    version: 1,
    minutes: 15,
    summary: q('Giữ tay sạch, răng sạch, ăn đủ món và ngủ nghỉ để cơ thể khoẻ.', 'Keep hands and teeth clean, eat varied food and rest to stay well.'),
    terms: [
      { vi: 'rửa tay', en: 'wash hands' },
      { vi: 'xà phòng', en: 'soap' },
      { vi: 'đánh răng', en: 'brush teeth' },
      { vi: 'vận động', en: 'exercise' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Hướng dẫn rửa tay bằng xà phòng cho học sinh lớp 1', 'Handwashing with soap for Year 1'),
        url: searchUrl('rửa tay bằng xà phòng lớp 1 tự nhiên xã hội') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chăm sóc cơ thể hằng ngày bằng tiếng Anh', 'Healthy habits for kids'),
        url: searchUrl('healthy habits wash hands brush teeth for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Chơi ngoài sân xong, tay An trông vẫn sạch.', 'After playing outside, An sees her hands look clean.'),
        figure: { svg: figHook, alt: q('Bạn nhỏ vừa chơi ngoài sân, giơ bàn tay năm ngón nhìn sạch sẽ.', 'A child after outdoor play holding up a five-fingered hand that looks clean.') },
        prompt: q('Tay nhìn sạch như vậy, có còn chất bẩn không?', 'If hands look clean, can tiny dirt still be there?'),
        options: [
          { text: q('Vẫn còn bẩn', 'Still some dirt'), svg: pic(hand(80, 68, 0.9, { germs: true })), alt: q('Bàn tay có nhiều chấm bẩn li ti mắt thường khó thấy.', 'A hand with tiny specks of dirt hard to see.') },
          { text: q('Sạch hết rồi', 'All clean'), svg: pic(hand(80, 68, 0.9, { sparkle: true })), alt: q('Bàn tay sạch tinh không có hạt bẩn nào.', 'A completely clean hand with no specks.') }
        ],
        answer: 0,
        reveal: q('Vẫn còn bẩn. Trên tay có nhiều hạt bẩn rất nhỏ, mắt không nhìn thấy.', 'Still some dirt. Tiny dirt sits on hands even when eyes cannot see it.')
      },
      explore: {
        intro: q('Con tập rửa tay đúng năm bước và đoán xem tay nào sạch hơn.', 'Practise the five handwashing steps and predict which hand gets cleaner.'),
        widget: 's1-healthy-body/wash',
        tasks: [
          { id: 'step-soap', text: q('Làm ướt tay rồi lấy xà phòng.', 'Wet your hands, then get soap.'), auto: true },
          { id: 'wash-all', text: q('Rửa tay theo đúng đủ năm bước.', 'Finish all five handwashing steps in order.'), auto: true },
          { id: 'predict', text: q('Mở "Đoán trước", đoán rồi bấm Xem thử.', 'Open "Predict", guess and press Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Giữ cơ thể sạch mỗi ngày', 'Keep your body clean each day'), items: [
            { text: q('Rửa tay bằng xà phòng cho sạch.', 'Soap washes tiny dirt away.'), svg: chainWash, alt: q('Bàn tay năm ngón có bọt trắng và bánh xà phòng.', 'A five-fingered hand with foam and a bar of soap.') },
            { text: q('Đánh răng sáng tối cho răng sạch.', 'Brush teeth morning and night.'), svg: chainTeeth, alt: q('Chiếc răng trắng và bàn chải đánh răng.', 'A white tooth and a toothbrush.') },
            { text: q('Ăn đủ bữa, nhiều loại thức ăn.', 'Eat regular meals with varied foods.'), svg: chainFood, alt: q('Khay cơm có cơm, rau xanh, cá và hoa quả.', 'A meal tray with rice, greens, fish and fruit.') },
            { text: q('Vận động mỗi ngày và ngủ đủ.', 'Move every day and sleep enough.'), svg: chainSleep, alt: q('Bạn nhỏ đá bóng và chiếc giường êm buổi tối.', 'A child with a ball and a cosy bed at night.') }
          ] },
          { type: 'check', question: {
            id: 'w-when', type: 'mcq',
            prompt: q('Vừa đi vệ sinh xong, con cần làm gì ngay?', 'Right after using the toilet, what should you do?'),
            figure: { svg: figToilet, alt: q('Bạn nhỏ vừa bước ra từ cửa nhà vệ sinh.', 'A child stepping out of the bathroom door.') },
            options: [
              { text: q('Rửa tay xà phòng', 'Wash with soap'), svg: pic(hand(56, 68, 0.72, { foam: true }) + soapBar(118, 64, 0.75)), alt: q('Bàn tay rửa sạch với bọt xà phòng.', 'A hand washed with soap foam.'), correct: true, feedback: q('Đúng rồi. Đi vệ sinh xong rửa tay bằng xà phòng thì tay mới sạch.', 'Right. Washing with soap after the toilet keeps hands clean.') },
              { text: q('Lau vào áo', 'Wipe on shirt'), svg: pic('<rect x="52" y="28" width="56" height="68" rx="10" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/>' + hand(88, 72, 0.55, {})), alt: q('Bàn tay lau vội lên áo.', 'A hand wiping onto a shirt.'), feedback: q('Lau vào áo có làm trôi hạt bẩn mắt không thấy trên tay không?', 'Does wiping on a shirt wash away invisible dirt on hands?') }
            ],
            explain: q('Sau khi đi vệ sinh, con luôn rửa tay bằng nước và xà phòng.', 'Always wash hands with water and soap after using the toilet.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ chỉ tráng nước là sạch. Nước không cuốn hết chất bẩn, cần thêm xà phòng.', 'Some think water alone cleans hands. Water leaves dirt behind; soap cleans properly.') },
          { type: 'check', question: {
            id: 'w-teeth', type: 'mcq',
            prompt: q('Tối đã đánh răng rồi, con chọn thứ nào trước khi ngủ?', 'After brushing teeth at night, which is better before bed?'),
            figure: { svg: figNightBrush, alt: q('Buổi tối có trăng, chiếc răng sạch và bàn chải đánh răng.', 'Night sky with moon, a clean tooth and toothbrush.') },
            options: [
              { text: q('Ăn thêm kẹo', 'Eat a sweet'), svg: pic(candy(80, 60, 1.3)), alt: q('Viên kẹo ngọt bọc giấy hồng.', 'A pink wrapped sweet.'), feedback: q('Ăn kẹo sau khi đánh răng sẽ để lại gì bám trên răng cả đêm?', 'If you eat a sweet after brushing, what stays on your teeth all night?') },
              { text: q('Uống nước lọc', 'Plain water'), svg: pic(waterGlass(80, 62, 1.2)), alt: q('Cốc nước lọc trong mát.', 'A glass of plain water.'), correct: true, feedback: q('Đúng rồi. Đánh răng xong chỉ uống nước lọc, không ăn thêm kẹo.', 'Right. After brushing, have only plain water and no more sweets.') }
            ],
            explain: q('Đánh răng tối xong không ăn kẹo nữa để răng luôn sạch suốt đêm.', 'Avoid sweets after night brushing so teeth stay clean all night.')
          } }
        ]
      },
      summary: {
        links: [{ lesson: 's1-senses', note: { vi: 'Nhớ giữ sạch và bảo vệ các bộ phận cơ thể.', en: 'Keep all parts of your body clean and safe.' } }],
        figure: { svg: figSummary, alt: q('Bốn ô chăm sóc cơ thể: rửa tay xà phòng, đánh răng, ăn đủ món, vận động và ngủ nghỉ.', 'Four care boxes: wash hands with soap, brush teeth, varied food, move and sleep.') },
        keyPoints: [
          { text: q('Rửa tay bằng xà phòng.', 'Wash hands with soap.'), svg: kpWash, alt: q('Bàn tay có bọt và bánh xà phòng.', 'Foamy hand and soap bar.') },
          { text: q('Đánh răng sáng và tối.', 'Brush morning and night.'), svg: kpTeeth, alt: q('Chiếc răng trắng và bàn chải.', 'A white tooth and toothbrush.') },
          { text: q('Ăn đủ bữa, nhiều món.', 'Eat regular varied meals.'), svg: kpFood, alt: q('Khay thức ăn nhiều món.', 'A tray of varied foods.') },
          { text: q('Vận động và ngủ đủ.', 'Move and sleep well.'), svg: kpRest, alt: q('Quả bóng, mặt trời và mặt trăng.', 'A ball, sun and moon.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-food', type: 'mcq', kind: 'explain',
            prompt: q('Bữa trưa, con chọn khay nào để cơ thể khoẻ mạnh?', 'Which lunch tray helps your body stay well?'),
            figure: { svg: figLunch, alt: q('Bạn nhỏ ngồi cạnh bàn ăn buổi trưa.', 'A child sitting by the lunch table.') },
            options: [
              { text: q('Cơm, rau, cá, táo', 'Rice, greens, fish, apple'), svg: pic(mealTray(80, 60, 1.05, true)), alt: q('Khay cơm có cơm, rau xanh, cá và quả táo.', 'A tray with rice, greens, fish and an apple.'), correct: true, feedback: q('Đúng rồi. Khay này có nhiều loại thức ăn: cơm, rau, cá và quả táo.', 'Right. This tray has many kinds of food: rice, greens, fish and an apple.') },
              { text: q('Chỉ khoai chiên', 'Only chips'), svg: pic(mealTray(80, 60, 1.05, false)), alt: q('Khay ăn chỉ có một món khoai chiên.', 'A tray with only fried chips.'), feedback: q('Con đếm thử: khay này có mấy loại thức ăn?', 'Count them: how many kinds of food are on this tray?') }
            ],
            explain: q('Ăn nhiều loại thức ăn khác nhau giúp cơ thể khoẻ mạnh hơn, món chiên thì ăn ít.', 'Eating varied foods helps your body stay well; eat fried snacks only a little.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bin nói răng sữa sẽ thay nên không cần chải. Đúng không?', 'Bin says baby teeth fall out so no need to brush. Right?'),
            figure: { svg: figBabyTeeth, alt: q('Bạn nhỏ mỉm cười bên cạnh hình chiếc răng sữa.', 'A smiling child next to a baby tooth.') },
            options: [
              { text: q('Bin nói đúng', 'Bin is right'), svg: pic(tooth(80, 60, 1.2)), alt: q('Chiếc răng sữa không có bàn chải.', 'A tooth with no toothbrush.'), feedback: q('Hằng ngày con dùng răng sữa để nhai thức ăn, giữ sạch có cần không?', 'You chew food with baby teeth every day. Do they need cleaning?') },
              { text: q('Bin nói sai', 'Bin is wrong'), svg: pic(tooth(58, 60, 1.0) + toothbrush(112, 66, 0.8)), alt: q('Chiếc răng sữa được chải bằng bàn chải.', 'A baby tooth with a toothbrush.'), correct: true, feedback: q('Đúng rồi. Răng sữa vẫn cần chải sạch mỗi ngày để ăn nhai tốt.', 'Right. Baby teeth still need brushing every day for healthy chewing.') }
            ],
            explain: q('Răng sữa giúp con ăn nhai hằng ngày nên vẫn cần chải sạch sáng và tối.', 'Baby teeth help you chew every day, so brush them morning and night.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Thức khuya xem màn hình, sáng mai con thấy thế nào?', 'You stay up late with a screen. How do you feel next morning?'),
            figure: { svg: figLateNight, alt: q('Trời khuya có mặt trăng, bạn nhỏ vẫn thức cạnh màn hình sáng.', 'Late at night with a moon, a child is still up beside a bright screen.') },
            options: [
              { text: q('Cơ thể mệt', 'Feel tired'), svg: pic(child(80, 64, 0.72, { shirt: '#94a3b8', tired: true })), alt: q('Bạn nhỏ mắt mệt mỏi và ngáp ngủ.', 'A child looking sleepy and tired.'), correct: true, feedback: q('Đúng rồi. Ngủ muộn thì cơ thể chưa được nghỉ đủ nên sáng mai dễ mệt.', 'Right. Staying up late leaves too little rest, so you feel tired.') },
              { text: q('Cơ thể khoẻ', 'Feel strong'), svg: pic(child(80, 64, 0.72, { shirt: '#22c55e' })), alt: q('Bạn nhỏ tươi tỉnh tràn đầy sức.', 'A bright, energetic child.'), feedback: q('Đêm qua bạn nhỏ ngủ được nhiều hay ít?', 'Did the child sleep a lot or a little last night?') }
            ],
            explain: q('Ngủ nghỉ đúng giờ và chơi vận động ban ngày giúp cơ thể khoẻ khoắn.', 'Sleeping on time and moving in the day keeps your body feeling well.') },
          { id: 'p-brush-time', type: 'mcq', kind: 'explain',
            prompt: q('Mỗi ngày con nên đánh răng vào những lúc nào?', 'When should you brush your teeth each day?'),
            figure: { svg: figBrushTime, alt: q('Chiếc răng và bàn chải đánh răng.', 'A tooth and a toothbrush.') },
            options: [
              { text: q('Chỉ sáng', 'Morning only'), svg: pic(sunIcon(80, 60, 22)), alt: q('Chỉ có hình mặt trời buổi sáng.', 'Only the morning sun.'), feedback: q('Ăn cơm tối xong, trên răng còn dính gì? Để vậy ngủ có ổn không?', 'After dinner, what is left on your teeth? Is it fine to sleep like that?') },
              { text: q('Sáng và tối', 'Morning, night'), svg: pic(sunIcon(48, 60, 16) + moonIcon(112, 60, 18)), alt: q('Cả mặt trời buổi sáng và mặt trăng buổi tối.', 'Both the morning sun and the night moon.'), correct: true, feedback: q('Đúng rồi. Con đánh răng cả buổi sáng và buổi tối trước khi ngủ.', 'Right. Brush your teeth in the morning and at night before bed.') }
            ],
            explain: q('Đánh răng đều đặn sáng và tối giúp giữ hàm răng sạch sẽ.', 'Brushing both morning and night keeps your teeth clean.') }
        ]
      },
      apply: {
        intro: q('Chọn cách chăm sóc cơ thể tốt mỗi ngày.', 'Choose good ways to look after your body each day.'),
        questions: [
          { id: 'a-eat', type: 'mcq', kind: 'real-world',
            prompt: q('Vừa chơi xếp hình xong, đến bữa cơm. Con làm gì trước?', 'You just played with blocks and dinner is ready. What first?'),
            figure: { svg: figDinnerReady, alt: q('Bên trái là mấy khối đồ chơi, bên phải là mâm cơm nóng.', 'Toy blocks on the left, a dinner tray on the right.') },
            options: [
              { text: q('Đi rửa tay', 'Wash hands'), svg: pic(hand(56, 68, 0.72, { foam: true }) + soapBar(118, 64, 0.75)), alt: q('Bàn tay rửa sạch với xà phòng.', 'Hands washed with soap.'), correct: true, feedback: q('Đúng rồi. Rửa tay xà phòng trước khi ăn giúp tay sạch sẽ.', 'Right. Wash hands with soap before eating to keep clean.') },
              { text: q('Ngồi vào ăn', 'Sit and eat'), svg: pic(mealTray(80, 60, 0.95, true)), alt: q('Mâm cơm có nhiều món.', 'A tray with several foods.'), feedback: q('Tay con vừa cầm đồ chơi. Trên tay có thể còn gì mà mắt không thấy?', 'You have just held toys. What might be on your hands that you cannot see?') }
            ],
            explain: q('Trước khi ăn, con luôn rửa tay bằng xà phòng để không đưa chất bẩn vào miệng.', 'Always wash with soap before eating so tiny dirt does not get in.') },
          { id: 'a-allergy', type: 'mcq', kind: 'real-world',
            prompt: q('Bạn mời món ăn lạ con chưa từng ăn. Con làm gì?', 'A friend offers a new food you never tried. What do you do?'),
            figure: { svg: figNewSnack, alt: q('Bạn nhỏ đứng nhìn hộp đồ ăn lạ có dấu hỏi.', 'A child looking at a food box with a question mark.') },
            options: [
              { text: q('Ăn thử luôn', 'Try it now'), svg: pic('<rect x="46" y="34" width="68" height="54" rx="10" fill="#fed7aa" stroke="#ea580c" stroke-width="3"/>' + T(80, 68, '?', '?', { size: 30, weight: 800, fill: '#9a3412' })), alt: q('Hộp đồ ăn lạ chưa rõ bên trong.', 'An unknown food box.'), feedback: q('Có món làm vài bạn nổi mẩn. Con đã chắc món này hợp với mình chưa?', 'Some foods give some children a rash. Are you sure this one suits you?') },
              { text: q('Hỏi người lớn', 'Ask an adult'), svg: pic(adult(56, 64, 0.65, '#0f766e') + child(112, 72, 0.58, { shirt: '#2563eb' })), alt: q('Bạn nhỏ hỏi người lớn trước khi ăn.', 'A child asking a grown-up first.'), correct: true, feedback: q('Đúng rồi. Hỏi người lớn giúp con biết món đó có hợp với mình không.', 'Right. Asking a grown-up helps check that the food is safe for you.') }
            ],
            explain: q('Một số bạn có thể bị dị ứng thức ăn, nên gặp món lạ hãy hỏi người lớn trước.', 'Some children can have food allergies, so always ask a grown-up first.') }
        ],
        mission: q('Tối nay con tự rửa tay đủ năm bước trước bữa ăn và đánh răng trước khi ngủ nhé.', 'Tonight, wash your hands in five steps before dinner and brush before bed.')
      },
      review: {
        cards: [
          { id: 'c-wash-when', front: q('Khi nào cần rửa tay xà phòng?', 'When do you wash hands with soap?'), back: q('Trước khi ăn, sau khi đi vệ sinh.', 'Before eating and after the toilet.'), figure: { svg: kpWash, alt: q('Bàn tay có bọt và bánh xà phòng.', 'Foamy hand and soap bar.') } },
          { id: 'c-soap', front: q('Chỉ tráng nước tay có sạch hết không?', 'Does water alone get hands clean?'), back: q('Không, cần rửa thêm xà phòng.', 'No, you need soap too.') },
          { id: 'c-teeth', front: q('Đánh răng lúc nào mỗi ngày?', 'When should you brush teeth?'), back: q('Buổi sáng và buổi tối.', 'Morning and night.'), figure: { svg: kpTeeth, alt: q('Chiếc răng trắng và bàn chải.', 'A white tooth and toothbrush.') } },
          { id: 'c-food', front: q('Ăn uống thế nào để cơ thể khoẻ?', 'How should you eat to stay well?'), back: q('Ăn đủ bữa, nhiều loại thức ăn.', 'Regular meals with varied foods.'), figure: { svg: kpFood, alt: q('Khay thức ăn nhiều món.', 'A tray of varied foods.') } },
          { id: 'c-rest', front: q('Ngoài ăn uống, cơ thể còn cần gì?', 'Besides food, what else helps you stay well?'), back: q('Vận động ban ngày và ngủ đủ.', 'Moving in the day and sleeping well.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
