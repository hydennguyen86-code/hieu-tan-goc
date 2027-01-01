/* Widget: p8-window-fog/lab — two guess-first games on car window fogging time and condensation clues.
 * Game 1: "Mờ mau hơn hay lâu hơn?" (6 cases x 3 options, answers [2, 0, 0, 1, 1, 2], need 4).
 * Game 2: "Dấu này nói gì?" (6 cases x 3 options, answers [0, 1, 1, 2, 2, 0], need 4).
 * Shared glass cross-section, vapor circles, water drops, rain streaks helpers exported on model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#f1f5f9', CABIN = '#fefce8', OUT = '#cbd5e1', GLASS = '#e0f2fe', DROP = '#2563eb';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giây|người|lần|câu|g)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|s|sec|people|person|times|cases?|g)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  function path(d, stroke, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') +
      (extra || '') + '/>';
  }

  /* Cross-section panel: left cabin (pale yellow), center glass strip, right rainy outside (blue-grey) */
  function glassPanel(x, y, w, h, opt) {
    opt = opt || {};
    var gx = x + Math.round(w * 0.56);
    var gw = 10;
    var s = rect(x, y, gx - x, h, CABIN, 'none', 0, 4) +
      rect(gx + gw, y, x + w - (gx + gw), h, OUT, 'none', 0, 4) +
      rect(gx, y, gw, h, GLASS, SLATE, 1.5, 1);
    /* Rain streaks on right */
    s += path('M' + (gx + 22) + ',' + (y + 12) + ' L' + (gx + 16) + ',' + (y + 26) +
      ' M' + (gx + 38) + ',' + (y + 24) + ' L' + (gx + 32) + ',' + (y + 38) +
      ' M' + (gx + 26) + ',' + (y + 44) + ' L' + (gx + 20) + ',' + (y + 58), SURF, 1.8, ' stroke-linecap="round"');
    /* Invisible vapor drawn as grey dashed circles inside cabin */
    var vCount = opt.vapor != null ? opt.vapor : 3;
    var vPts = [[0.18, 0.28], [0.36, 0.48], [0.22, 0.72], [0.42, 0.24], [0.40, 0.76], [0.14, 0.50]];
    for (var i = 0; i < Math.min(vCount, vPts.length); i++) {
      s += dot(x + w * vPts[i][0], y + h * vPts[i][1], 4.2, 'none', SLATE, 1.4, ' stroke-dasharray="2 2"');
    }
    /* Solid blue drops on inner face of glass */
    if (opt.drops) {
      for (var d = 0; d < opt.drops; d++) {
        s += dot(gx - 3, y + 14 + d * 12, 2.8, DROP);
      }
    }
    s += rect(x, y, w, h, 'none', LINE, 1.8, 6);
    return s;
  }

  function personIcon(cx, cy, sc) {
    var k = sc || 1;
    return dot(cx, cy - 8 * k, 5.5 * k, INK) +
      path('M' + (cx - 8 * k) + ',' + (cy + 10 * k) + ' Q' + cx + ',' + (cy - 1 * k) + ' ' + (cx + 8 * k) + ',' + (cy + 10 * k), INK, 2.4 * k, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does it fog faster or slower? ---------- */
  /* Answers: [2, 0, 0, 1, 1, 2] -> 0 = faster (<10 min), 1 = almost same (~10 min), 2 = slower (>10 min) */
  var G1_OPTS = [
    q('Mau hơn 10 phút', 'Faster than 10 min'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Lâu hơn 10 phút', 'Slower than 10 min')
  ];

  function drawG1(c, done) {
    var s = rect(14, 14, 170, 146, SKY, LINE, 2, 10) +
      glassPanel(34, 82, 130, 68, { vapor: 4, drops: 3 }) +
      lab(99, 44, '10 phút', '10 min', BLUE) +
      path('M200,12 V162', '#cbd5e1', 2) +
      rect(216, 14, 170, 146, SKY, LINE, 2, 10);

    if (c.id === 'one-person') {
      s += rect(236, 82, 130, 68, CABIN, LINE, 1.8, 6) +
        personIcon(301, 118, 1.2) +
        lab(301, 44, '1 người', '1 person', GREEN);
    } else if (c.id === 'three-more') {
      s += rect(236, 82, 130, 68, CABIN, LINE, 1.8, 6) +
        personIcon(256, 104, 0.72) + personIcon(282, 104, 0.72) + personIcon(308, 104, 0.72) + personIcon(334, 104, 0.72) +
        personIcon(268, 132, 0.72) + personIcon(298, 132, 0.72) + personIcon(328, 132, 0.72) +
        lab(301, 44, 'thêm 3', '+3 inside', ORANGE);
    } else if (c.id === 'hot-tea') {
      s += rect(236, 82, 130, 68, CABIN, LINE, 1.8, 6) +
        rect(284, 112, 34, 28, '#ffffff', LINE, 2, 4) +
        path('M292,106 Q292,94 298,90 M302,106 Q302,94 308,90 M312,106 Q312,94 318,90', SLATE, 2, ' stroke-linecap="round"') +
        lab(301, 44, 'trà nóng', 'hot tea', ORANGE);
    } else if (c.id === 'car-paint') {
      s += rect(250, 106, 102, 32, '#ef4444', LINE, 2, 8) +
        dot(274, 140, 9, INK) + dot(328, 140, 9, INK) +
        lab(301, 44, 'sơn xe', 'car paint', BLUE);
    } else if (c.id === 'music-song') {
      s += rect(256, 92, 90, 48, '#e2e8f0', LINE, 2, 6) +
        dot(288, 122, 6, INK) + path('M294,122 V102 L314,98 V118', INK, 2.4) + dot(308, 118, 6, INK) +
        lab(301, 44, 'đổi nhạc', 'new song', BLUE);
    } else if (c.id === 'dry-cabin') {
      s += glassPanel(236, 82, 130, 68, { vapor: 1, drops: 0 }) +
        lab(301, 44, 'khí khô', 'dry air', GREEN);
    }

    if (done) {
      var col = c.answer === 2 ? GREEN : (c.answer === 1 ? BLUE : ORANGE);
      s += '<g class="found">' +
        rect(218, 172, 166, 62, '#ffffff', col, 2.2, 8, ' class="badge" data-ans="' + c.answer + '"') +
        lab(301, 198, c.resVi, c.resEn, col) +
        '</g>';
    } else {
      s += lab(200, 196, 'mau hay lâu hơn?', 'faster or slower?', SLATE);
    }
    return '<rect width="400" height="246" rx="16" fill="#f1f5f9"/>' + s;
  }

  var G1_CASES = [
    {
      id: 'one-person', label: q('1. Chỉ 1 người', '1. Only 1 person'), answer: 2, opts: G1_OPTS,
      ask: q('Giả sử trong xe mẫu chỉ có một người ngồi thay vì bốn người, mọi thứ khác y nguyên. Kính mờ thế nào?',
        'Suppose the sample car holds only one person instead of four, with everything else identical. How fast does it fog?'),
      resVi: '~22 phút', resEn: '~22 min',
      why: q('Giả sử tới khoảng 22 phút: ít người thở hơn nên hơi nước tích thêm chậm hơn hẳn.',
        'Suppose ~22 min: fewer people breathing adds water vapour much more slowly.')
    },
    {
      id: 'three-more', label: q('2. Thêm 3 người', '2. +3 people'), answer: 0, opts: G1_OPTS,
      ask: q('Giả sử có thêm ba người nữa lên ngồi chung vào chiếc xe mẫu đang đóng kín cửa. Kính mờ thế nào?',
        'Suppose three more people climb into the closed sample car. How fast does the glass fog?'),
      resVi: '~5 phút', resEn: '~5 min',
      why: q('Giả sử còn khoảng 5 phút: đông người thở nên lượng hơi nước trong xe tăng lên rất nhanh.',
        'Suppose ~5 min: more people breathing fills the cabin with water vapour much faster.')
    },
    {
      id: 'hot-tea', label: q('3. Ly trà nóng', '3. Hot tea'), answer: 0, opts: G1_OPTS,
      ask: q('Giả sử có người ngồi trong xe mẫu cầm một ly trà nóng mở nắp đang bốc hơi nghi ngút. Kính mờ thế nào?',
        'Suppose someone inside the sample car holds an open steaming mug of hot tea. How fast does it fog?'),
      resVi: '~4 phút', resEn: '~4 min',
      why: q('Giả sử còn khoảng 4 phút: ly trà nóng bay hơi liên tục cấp thêm nhiều hơi nước vào xe.',
        'Suppose ~4 min: hot tea evaporates steadily, adding extra water vapour to cabin air.')
    },
    {
      id: 'car-paint', label: q('4. Đổi màu sơn', '4. Car paint'), answer: 1, opts: G1_OPTS,
      ask: q('Giả sử đổi chiếc xe mẫu màu bạc sang chiếc xe cùng kiểu sơn màu đỏ, mọi thứ bên trong y nguyên. Kính mờ thế nào?',
        'Suppose you switch the silver sample car for an identical red one, everything inside unchanged. How fast does it fog?'),
      resVi: '~10 phút', resEn: '~10 min',
      why: q('Giả sử vẫn khoảng 10 phút: màu sơn vỏ xe không làm đổi lượng hơi nước bên trong.',
        'Suppose still ~10 min: exterior paint colour does not change cabin water vapour.')
    },
    {
      id: 'music-song', label: q('5. Đổi bài nhạc', '5. New song'), answer: 1, opts: G1_OPTS,
      ask: q('Giả sử trên xe mẫu, ba chuyển từ bản nhạc êm sang bản nhạc sôi động hơn, mọi thứ khác giữ nguyên. Kính mờ thế nào?',
        'Suppose inside the sample car you switch from a calm track to an upbeat song, all else equal. How fast does it fog?'),
      resVi: '~10 phút', resEn: '~10 min',
      why: q('Giả sử vẫn khoảng 10 phút: đổi bài nhạc không làm đổi hơi nước hay sự ngưng tụ trên kính.',
        'Suppose still ~10 min: changing the music does not affect water vapour or condensation.')
    },
    {
      id: 'dry-cabin', label: q('6. Khí ban đầu khô', '6. Dry start'), answer: 2, opts: G1_OPTS,
      ask: q('Giả sử lúc mới lên xe, không khí bên trong xe mẫu khô hơn hẳn mọi khi, còn số người y nguyên. Kính mờ thế nào?',
        'Suppose cabin air starts much drier than usual when everyone gets in, with the same people. How fast does it fog?'),
      resVi: '~18 phút', resEn: '~18 min',
      why: q('Giả sử tới khoảng 18 phút: khí ban đầu khô nên cần lâu hơn mới đủ hơi nước để ngưng tụ.',
        'Suppose ~18 min: drier starting air takes longer to build enough vapour to condense.')
    }
  ];

  /* ---------- Game 2: What does this clue say? ---------- */
  /* Answers: [0, 1, 1, 2, 2, 0] */
  function drawG2(c, done) {
    var s = rect(16, 14, 224, 146, SKY, LINE, 2, 10);
    if (c.id === 'tiny-dots') {
      s += dot(128, 62, 34, GLASS, LINE, 2) +
        dot(114, 52, 3.5, DROP) + dot(132, 48, 3, DROP) + dot(142, 64, 3.5, DROP) +
        dot(118, 72, 3, DROP) + dot(134, 74, 3.5, DROP) + dot(124, 60, 3, DROP) +
        lab(128, 128, 'chấm tròn', 'tiny dots', BLUE);
    } else if (c.id === 'cold-glasses') {
      s += dot(98, 64, 20, GLASS, LINE, 2.2) + dot(158, 64, 20, GLASS, LINE, 2.2) +
        path('M118,64 H138', LINE, 2.4) +
        dot(92, 60, 2.5, DROP) + dot(104, 68, 2.5, DROP) + dot(154, 62, 2.5, DROP) + dot(164, 70, 2.5, DROP) +
        lab(128, 128, 'mắt kính mờ', 'fogged lens', BLUE);
    } else if (c.id === 'bath-mirror') {
      s += rect(86, 28, 84, 72, '#e2e8f0', LINE, 2.2, 6) +
        dot(106, 50, 2.5, DROP) + dot(124, 44, 2.5, DROP) + dot(144, 58, 2.5, DROP) + dot(116, 74, 2.5, DROP) +
        lab(128, 128, 'gương mờ', 'misty mirror', BLUE);
    } else if (c.id === 'rear-lines') {
      s += rect(68, 30, 120, 68, GLASS, LINE, 2, 6) +
        path('M76,46 H180 M76,58 H180 M76,70 H180 M76,82 H180', '#92400e', 2.2) +
        lab(128, 128, 'chỉ nâu', 'brown lines', AMBER);
    } else if (c.id === 'finger-swipe') {
      s += rect(70, 30, 116, 68, '#e2e8f0', LINE, 2, 6) +
        path('M92,78 Q128,46 164,74', GLASS, 12, ' stroke-linecap="round"') +
        lab(128, 128, 'vệt rõ', 'clear swipe', SURF);
    } else if (c.id === 'lunchbox-lid') {
      s += rect(76, 56, 104, 42, '#fef08a', LINE, 2, 5) +
        rect(72, 34, 112, 16, GLASS, LINE, 2, 4) +
        dot(96, 52, 2.5, DROP) + dot(124, 52, 2.5, DROP) + dot(152, 52, 2.5, DROP) +
        lab(128, 128, 'nắp hộp cơm', 'lunchbox lid', AMBER);
    }

    if (done) {
      var letter = 'ABC'[c.answer];
      s += '<g class="found">' +
        rect(256, 36, 126, 108, '#dcfce7', GREEN, 2.4, 12) +
        same(319, 104, letter, GREEN, 44) +
        '</g>';
    } else {
      s += rect(256, 36, 126, 108, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
        same(319, 104, '?', RED, 40);
    }
    s += lab(200, 196, 'dấu này nói gì?', 'what does it show?', SLATE);
    return '<rect width="400" height="246" rx="16" fill="#f1f5f9"/>' + s;
  }

  var G2_CASES = [
    {
      id: 'tiny-dots', label: q('1. Chấm tròn nhỏ', '1. Tiny dots'), answer: 0,
      ask: q('Nhìn thật sát lớp mờ trắng trên kính xe thấy toàn vô số chấm tròn rất nhỏ bám kín mặt kính. Dấu này nói gì?',
        'Looking very closely at the white mist on car glass shows countless tiny round dots. What does this show?'),
      opts: [
        q('A. Lớp mờ gồm vô số giọt nước rất nhỏ ngưng tụ bám trên kính', 'A. The mist consists of countless tiny water drops condensed on glass'),
        q('B. Tấm kính đã bị nứt li ti thành nhiều lỗ nhỏ khi gặp mưa lạnh', 'B. The glass cracked into tiny pinholes when chilled by rain'),
        q('C. Bụi đường ngoài trời bay lọt qua kính rồi kết thành hạt tròn', 'C. Road dust passed through the glass and clumped into dots')
      ],
      why: q('Mỗi chấm tròn là một giọt nước rất nhỏ vừa ngưng tụ từ hơi nước, làm ánh sáng đi lệch hướng nên nhìn thấy trắng mờ.',
        'Each tiny dot is a condensed water droplet that bends light off course so the glass looks cloudy white.')
    },
    {
      id: 'cold-glasses', label: q('2. Mắt kính ra sân', '2. Glasses outside'), answer: 1,
      ask: q('Đeo mắt kính từ phòng mát bước ra sân nóng ẩm, mặt mắt kính lập tức mờ trắng. Dấu này nói gì?',
        'Stepping from a cool room into a warm humid yard makes eyeglasses fog at once. What does this show?'),
      opts: [
        q('A. Hơi lạnh từ mắt kính tự biến thành khói trắng bay ra ngoài', 'A. Cold inside the lenses turned straight into white smoke'),
        q('B. Mắt kính còn lạnh nên hơi nước ấm ngoài trời gặp nó liền ngưng tụ', 'B. The cool lenses chill warm outdoor vapour so it condenses on them'),
        q('C. Nắng ngoài sân làm lớp thuỷ tinh trên mắt kính đổi sang màu trắng', 'C. Outdoor light turned the clear glass lenses opaque white')
      ],
      why: q('Mắt kính còn lạnh hơn không khí ẩm ngoài sân nên hơi nước ngoài trời chạm vào, nguội đi và ngưng tụ thành giọt.',
        'Cool lenses are colder than humid yard air, so outdoor vapour cools on them and condenses into drops.')
    },
    {
      id: 'bath-mirror', label: q('3. Gương nhà tắm', '3. Bath mirror'), answer: 1,
      ask: q('Sau khi tắm nước ấm trong phòng tắm đóng cửa, mặt gương soi phủ một lớp trắng mờ. Dấu này nói gì?',
        'After a warm shower in a closed bathroom, the mirror turns cloudy white. What does this show?'),
      opts: [
        q('A. Xà phòng bay lên không khí rồi bám đều khắp mặt gương', 'A. Soap floated through the air and coated the whole mirror'),
        q('B. Hơi nước ấm bay lên gặp mặt gương nguội hơn nên đọng thành giọt', 'B. Warm water vapour met the cooler mirror and condensed into drops'),
        q('C. Lớp tráng bạc sau gương bị nước nóng làm phai sang màu trắng', 'C. Hot water faded the silver backing behind the mirror white')
      ],
      why: q('Nước tắm ấm cho ra rất nhiều hơi nước; gặp mặt gương nguội hơn, hơi nước truyền nhiệt cho gương và ngưng tụ.',
        'Warm shower water releases abundant vapour that cools on the cooler mirror and condenses into droplets.')
    },
    {
      id: 'rear-lines', label: q('4. Chỉ nâu kính sau', '4. Rear lines'), answer: 2,
      ask: q('Trên kính sau của nhiều xe hơi có những đường chỉ nâu mảnh chạy song song ngang tấm kính. Dấu này nói gì?',
        'Rear windows on many cars carry thin parallel brown lines across the glass. What does this show?'),
      opts: [
        q('A. Đường kẻ trang trí giúp người ngồi sau dễ nhìn qua kính hơn', 'A. Decorative stripes painted to help rear passengers see out'),
        q('B. Khe hở nhỏ khoét trên kính để nước mưa thoát bớt ra ngoài', 'B. Narrow grooves cut into glass so rainwater drains off'),
        q('C. Dây dẫn điện toả nhiệt làm ấm kính để giọt nước bay hơi lại', 'C. Heating wires that warm the glass so water drops evaporate')
      ],
      why: q('Đó là các dây điện mảnh toả nhiệt làm ấm tấm kính sau, giúp các giọt nước bám trên kính bay hơi trở lại.',
        'Those thin wires warm the rear glass electrically so condensed water droplets evaporate back into vapour.')
    },
    {
      id: 'finger-swipe', label: q('5. Vệt ngón tay vẽ', '5. Finger swipe'), answer: 2,
      ask: q('Lấy ngón tay vẽ một đường lên tấm kính đang mờ trắng thì đúng vệt vẽ đó nhìn xuyên qua rõ hẳn. Dấu này nói gì?',
        'Tracing a finger across foggy glass leaves a clear streak you can see straight through. What does this show?'),
      opts: [
        q('A. Hơi ấm đầu ngón tay làm tấm kính mỏng đi ngay ở vệt vẽ', 'A. Finger warmth made the glass thinner along the streak'),
        q('B. Lớp mờ nằm bên trong lòng thuỷ tinh nên không chạm tới được', 'B. The mist sits trapped inside the solid glass itself'),
        q('C. Lớp mờ là giọt nước bám trên mặt kính, ngón tay đã gom chúng đi', 'C. The mist is surface drops that your finger wiped aside')
      ],
      why: q('Ngón tay gạt sạch các giọt nước nhỏ trên mặt kính nên ánh sáng đi thẳng qua chỗ đó mà không bị lệch.',
        'Your finger sweeps away the tiny surface droplets so light passes straight through cleanly.')
    },
    {
      id: 'lunchbox-lid', label: q('6. Nắp hộp cơm nóng', '6. Lunchbox lid'), answer: 0,
      ask: q('Mở nắp hộp cơm vừa đựng cơm nóng thấy mặt trong nắp đọng đầy giọt nước nhỏ. Dấu này nói gì?',
        'Lifting the lid of a hot lunchbox reveals water droplets all over its underside. What does this show?'),
      opts: [
        q('A. Hơi nước từ cơm nóng gặp nắp hộp nguội hơn nên ngưng tụ thành giọt', 'A. Vapour from hot rice met the cooler lid and condensed into drops'),
        q('B. Nắp nhựa của hộp cơm tự tiết ra nước khi đặt gần thức ăn nóng', 'B. The plastic lid leaked its own water when placed near hot food'),
        q('C. Nước bên ngoài thấm qua nắp hộp đóng kín đi vào bám bên trong', 'C. Outside water seeped right through the closed lid onto its underside')
      ],
      why: q('Cơm nóng bốc lên nhiều hơi nước; gặp nắp hộp nguội hơn ở phía trên, hơi nước mất nhiệt và ngưng tụ thành giọt.',
        'Hot rice gives off vapour that cools against the cooler lid above and condenses into droplets.')
    }
  ];

  var GAMES = [
    { id: 'fog-speed', task: 'p8ki-t1', name: q('Mờ mau hơn hay lâu hơn?', 'Does it fog faster or slower?'), cases: G1_CASES, draw: drawG1 },
    { id: 'clues', task: 'p8ki-t2', name: q('Dấu này nói gì?', 'What does this clue say?'), cases: G2_CASES, draw: drawG2 }
  ];
  var NEED = 4;

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, idx = 0, done = {}, lock = {}, right = [{}, {}];
    var modeBtns = [], caseBtns = [], pickBtns = [];
    var pic = KL.svg.create(400, 246, {
      alt: q('Hình cắt ngang tấm kính xe hoặc dấu hiệu ngưng tụ cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Car glass cross-section or condensation clue for the chosen case. Result shows only after guessing.')
    });
    pic.setAttribute('data-role', 'picture');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function key(g, i) { return g + ':' + i; }
    function countRight(g) { return Object.keys(right[g]).length; }

    function paint(note) {
      var G = GAMES[mode], C = G.cases[idx], id = key(mode, idx);
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === mode)); });
      caseBtns.forEach(function (b, i) {
        var cid = key(mode, i);
        b.setAttribute('aria-pressed', String(i === idx));
        b.setAttribute('data-mark', right[mode][i] ? 'ok' : (lock[cid] ? 'lock' : ''));
        clear(b).appendChild(bi(G.cases[i].label));
      });
      pickBtns.forEach(function (b, i) {
        clear(b).appendChild(bi(C.opts[i]));
      });
      pic.innerHTML = G.draw(C, !!done[id]);
      if (note) {
        clear(msg).appendChild(bi(note));
      } else if (done[id]) {
        clear(msg).appendChild(bi(C.why));
      } else {
        clear(msg).appendChild(bi(C.ask));
      }
    }

    function unlockOthers(g, keepIdx) {
      var unlocked = false;
      Object.keys(lock).forEach(function (k) {
        if (k.indexOf(g + ':') === 0 && k !== key(g, keepIdx)) {
          delete lock[k];
          delete done[k];
          unlocked = true;
        }
      });
      return unlocked;
    }

    function onPick(p) {
      var G = GAMES[mode], C = G.cases[idx], id = key(mode, idx);
      if (done[id]) {
        paint(q('Câu này đã hiện kết quả rồi. Con chọn câu khác để đoán nhé.',
          'This case already shows the result. Pick another case to guess.'));
        return;
      }
      done[id] = true;
      if (p === C.answer) {
        right[mode][idx] = true;
        var freed = unlockOthers(mode, idx);
        var got = countRight(mode);
        if (got >= NEED && ctx && ctx.done) ctx.done(G.task);
        if (freed) {
          paint(q(C.why.vi + ' Câu khoá trước đó đã mở lại để con thử lại.',
            C.why.en + ' Your locked case is unlocked so you can retry.'));
        } else {
          paint(C.why);
        }
      } else {
        lock[id] = true;
        var openLeft = G.cases.filter(function (_, i) { return !done[key(mode, i)]; }).length;
        if (openLeft === 0) {
          Object.keys(lock).forEach(function (k) {
            if (k.indexOf(mode + ':') === 0) { delete lock[k]; delete done[k]; }
          });
          paint(q(C.why.vi + ' Các câu sai đã mở lại, con bấm chọn để đoán lại nhé.',
            C.why.en + ' Missed cases are unlocked—click to try again.'));
        } else {
          paint(q(C.why.vi + ' Lần đầu chưa trúng nên câu này tạm khoá; đoán đúng một câu khác sẽ mở lại.',
            C.why.en + ' First guess missed so this case locks; get another right to unlock it.'));
        }
      }
    }

    var modeBar = h('div.wk-seg', { role: 'group', 'data-role': 'mode' }, GAMES.map(function (G, i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { mode = i; idx = 0; paint(); } }, [bi(G.name)]);
      modeBtns.push(b);
      return b;
    }));

    var caseBar = h('div.wk-seg', { role: 'group', 'data-role': 'case' }, GAMES[0].cases.map(function (_, i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { idx = i; paint(); } });
      caseBtns.push(b);
      return b;
    }));

    var pickBar = h('div.wk-seg', { role: 'group', 'data-role': 'pick' }, [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { onPick(i); } });
      pickBtns.push(b);
      return b;
    }));

    container.appendChild(modeBar);
    container.appendChild(caseBar);
    container.appendChild(pic);
    container.appendChild(pickBar);
    container.appendChild(msg);
    paint();
  }

  var model = {
    GAMES: GAMES,
    NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, glassPanel: glassPanel, personIcon: personIcon }
  };

  mount.model = model;
  KL.registerWidget('p8-window-fog/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
