/* Widget: p8-glue-gun/lab — two guess-first games on hot glue gun cooling & design clues.
 * Game 1: "Giọt keo cứng lại mau hơn hay lâu hơn?" (6 cases x 3 options, answers [1, 0, 0, 2, 2, 1], need 4).
 * Game 2: "Dấu này nói gì?" (6 cases x 3 options, answers [0, 1, 1, 2, 2, 0], need 4).
 * Shared cutaway glue-gun SVG drawing helpers exported on model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SHELL = '#cbd5e1', ALU = '#475569', STICK = '#f8fafc', MELT = '#fde047',
    CARD_BR = '#c28b5b', SKY = '#f1f5f9', COLD = '#bae6fd', WARM = '#fed7aa';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|phút|lần|giọt|câu|°C|J|cm|m)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (s|sec|min|times|drops?|cases?|°C|J|cm|m)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* ---------- shared SVG primitives ---------- */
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
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, rot) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' +
      ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') +
      (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>';
  }

  /* Cutaway glue gun: light-grey shell, dark-grey aluminium barrel, orange heater block,
   * black trigger below, off-white glue stick entering back, pale-yellow melted glue at nozzle. */
  function glueGun(ox, oy, sc, opt) {
    opt = opt || {};
    var p = '';
    /* Plastic shell body + handle (light grey) */
    p += '<path d="M24,18 H134 Q146,18 148,30 L150,48 Q148,58 136,58 H82 L70,104 Q66,112 56,112 H38 Q30,112 32,102 L44,58 H24 Q14,58 14,48 V28 Q14,18 24,18 Z"' +
      ' fill="' + SHELL + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>';
    /* Aluminium chamber tube (dark grey) at front */
    p += rect(88, 25, 52, 24, ALU, LINE, 1.8, 4);
    /* Tapered metal nozzle */
    p += '<path d="M140,29 L164,34 V40 L140,45 Z" fill="' + ALU + '" stroke="' + LINE + '" stroke-width="1.8" stroke-linejoin="round"/>';
    /* Optional small rubber sleeve on nozzle */
    if (opt.rubber) {
      p += rect(144, 30, 14, 14, '#334155', INK, 1.4, 3);
    }
    /* Heater block (orange) pressed against aluminium tube */
    p += rect(98, 49, 30, 10, ORANGE, '#9a3412', 1.6, 2);
    /* Solid glue stick (off-white with grey border) horizontal in back */
    var stickX = opt.shortStick ? 18 : -16;
    var stickW = opt.shortStick ? 78 : 112;
    p += rect(stickX, 31, stickW, 12, STICK, SLATE, 1.6, 4);
    /* Melted glue (pale yellow) inside front of aluminium tube */
    if (!opt.cold) {
      p += rect(96, 31, 44, 12, MELT, AMBER, 1.2, 3);
    }
    /* Trigger (black lever underneath) */
    var trShift = opt.squeeze ? -8 : 0;
    p += '<path d="M' + (82 + trShift) + ',58 L' + (74 + trShift) + ',84 Q' + (72 + trShift) + ',90 ' + (79 + trShift) + ',90 L' + (86 + trShift) + ',90 L' + (94 + trShift) + ',58 Z"' +
      ' fill="' + INK + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
    /* Optional wire stand underneath */
    if (opt.stand) {
      p += path('M112,58 L128,108 H100', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    /* Optional hot glue drop at nozzle */
    if (opt.drop) {
      p += oval(172, 42, 7, 5, MELT, AMBER);
    }
    /* Optional thin glue thread */
    if (opt.thread) {
      p += path('M164,37 Q178,56 184,82', MELT, 2.2, ' stroke-linecap="round"') +
        path('M164,37 Q178,56 184,82', AMBER, 1, ' stroke-dasharray="3 2"');
    }
    /* Optional red heat arrows (ONLY for teaching figures!) */
    if (opt.heatArrows) {
      p += S.arrow(113, 49, 113, 39, RED, 2.6);
      p += S.arrow(102, 23, 126, 23, RED, 2.4);
    }
    /* Optional power cord at handle bottom */
    if (opt.cord) {
      p += path('M46,112 Q42,126 24,126', INK, 3, ' stroke-linecap="round"');
    }
    return '<g transform="translate(' + ox + ' ' + oy + ') scale(' + sc + ')">' + p + '</g>';
  }

  /* Cardboard strip (brown) */
  function boardStrip(x, y, w, h, fill) {
    return rect(x, y, w, h, fill || CARD_BR, '#78350f', 1.8, 4);
  }

  /* Glue drop on board: clear/yellow when hot, cloudy off-white when set */
  function glueDrop(cx, cy, r, state) {
    var fill = state === 'set' ? '#e2e8f0' : (state === 'hot' ? '#fde047' : '#fef08a');
    var stroke = state === 'set' ? SLATE : AMBER;
    return oval(cx, cy, r * 1.35, r * 0.72, fill, stroke);
  }

  function fanIcon(cx, cy, r) {
    return dot(cx, cy, r, '#e0f2fe', SURF, 1.8) +
      path('M' + (cx - r + 4) + ',' + cy + ' H' + (cx + r - 4) + ' M' + cx + ',' + (cy - r + 4) + ' V' + (cy + r - 4), SURF, 2.2) +
      dot(cx, cy, 3, BLUE);
  }

  function windLines(x, y, len, n) {
    var s = '';
    for (var i = 0; i < (n || 3); i++) {
      var yy = y + i * 11;
      s += path('M' + x + ',' + yy + ' Q' + (x + len * 0.5) + ',' + (yy - 4) + ' ' + (x + len) + ',' + yy, SURF, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  function checkMark(cx, cy) {
    return path('M' + (cx - 8) + ',' + cy + ' L' + (cx - 2) + ',' + (cy + 6) + ' L' + (cx + 10) + ',' + (cy - 7), GREEN, 3, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  function crossMark(cx, cy, r) {
    var d = r || 7;
    return path('M' + (cx - d) + ',' + (cy - d) + ' L' + (cx + d) + ',' + (cy + d) +
      ' M' + (cx + d) + ',' + (cy - d) + ' L' + (cx - d) + ',' + (cy + d), RED, 2.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does the glue drop set faster or slower? ---------- */
  /* Answers: [1, 0, 0, 2, 2, 1] -> 0 = faster (<30 s), 1 = almost same (~30 s), 2 = slower (>30 s) */
  var G1_OPTS = [
    q('Mau hơn 30 giây', 'Faster than 30 s'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Lâu hơn 30 giây', 'Slower than 30 s')
  ];

  function drawG1(c, done) {
    /* Left: sample drop (30 s); Right: changed drop */
    var bgR = c.id === 'cold-card' ? COLD : (c.id === 'warm-room' ? WARM : SKY);
    var boardCol = c.id === 'color-card' ? '#93c5fd' : CARD_BR;
    var s = rect(14, 18, 170, 140, SKY, LINE, 2, 10) +
      boardStrip(30, 118, 138, 22) +
      glueDrop(99, 114, 14, 'hot') +
      lab(99, 46, 'Mẫu: 30 s', 'Ref: 30 s', BLUE) +
      path('M200,14 V162', '#cbd5e1', 2) +
      rect(216, 18, 170, 140, bgR, LINE, 2, 10) +
      boardStrip(232, 118, 138, 22, boardCol) +
      glueDrop(301, 114, 14, c.id === 'hotter-glue' ? 'hot' : 'warm');

    if (c.id === 'other-timer') {
      /* Two person silhouettes / stopwatch */
      s += lab(301, 48, 'đổi người', 'new timer', SLATE);
    } else if (c.id === 'fan-blow') {
      s += fanIcon(250, 62, 16) + windLines(274, 54, 72, 3);
    } else if (c.id === 'cold-card') {
      s += lab(301, 48, 'bìa lạnh', 'cold card', BLUE);
    } else if (c.id === 'warm-room') {
      s += lab(301, 48, 'nóng hơn', 'warmer', ORANGE);
    } else if (c.id === 'hotter-glue') {
      s += lab(301, 48, 'keo nóng', 'hotter', RED);
    } else if (c.id === 'color-card') {
      s += lab(301, 48, 'bìa xanh', 'blue card', BLUE);
    }

    if (done) {
      var col = c.answer === 0 ? GREEN : (c.answer === 1 ? BLUE : ORANGE);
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
      id: 'other-timer', label: q('1. Đổi người đo', '1. New timer'), answer: 1, opts: G1_OPTS,
      prompt: q('Giọt keo y hệt mẫu, chỉ đổi bạn khác bấm đồng hồ đo thời gian cứng. Giọt keo cứng lại thế nào?',
        'Same glue drop as sample, only another person holds the stopwatch. How fast does it set?'),
      resVi: '~30 giây', resEn: '~30 s',
      why: q('Giả sử vẫn khoảng 30 giây: đổi người bấm giờ không làm đổi tốc độ keo nguội đi.',
        'Suppose still ~30 s: changing who holds the timer does not change how fast glue cools.')
    },
    {
      id: 'fan-blow', label: q('2. Quạt thổi', '2. Fan blows'), answer: 0, opts: G1_OPTS,
      prompt: q('Đặt cây quạt nhỏ thổi gió ngang qua giọt keo vừa bắn trên tờ bìa. Giọt keo cứng lại thế nào?',
        'A small fan blows air across the fresh glue drop on cardboard. How fast does it set?'),
      resVi: '~16 giây', resEn: '~16 s',
      why: q('Giả sử còn khoảng 16 giây: luồng gió mang nhiệt quanh giọt keo đi mau hơn nên keo nguội sớm.',
        'Suppose ~16 s: moving air carries heat away from the drop faster, so it cools sooner.')
    },
    {
      id: 'cold-card', label: q('3. Bìa để lạnh', '3. Cold card'), answer: 0, opts: G1_OPTS,
      prompt: q('Để tờ bìa trong phòng lạnh trước khi dán rồi mới bắn giọt keo mẫu lên. Giọt keo cứng lại thế nào?',
        'Chill the cardboard in a cold room first, then place the sample drop on it. How fast does it set?'),
      resVi: '~18 giây', resEn: '~18 s',
      why: q('Giả sử còn khoảng 18 giây: tờ bìa lạnh hơn nhận nhiệt từ giọt keo mau hơn nên keo cứng sớm.',
        'Suppose ~18 s: colder cardboard draws heat from the drop faster, so it hardens sooner.')
    },
    {
      id: 'warm-room', label: q('4. Phòng nóng', '4. Warm room'), answer: 2, opts: G1_OPTS,
      prompt: q('Bắn giọt keo mẫu trong căn phòng nóng hơn hẳn so với lúc làm mẫu. Giọt keo cứng lại thế nào?',
        'Place the sample glue drop in a much warmer room than before. How fast does it set?'),
      resVi: '~44 giây', resEn: '~44 s',
      why: q('Giả sử tới khoảng 44 giây: không khí nóng hơn khiến giọt keo truyền nhiệt ra ngoài chậm lại.',
        'Suppose ~44 s: warmer room air slows heat transfer out of the drop.')
    },
    {
      id: 'hotter-glue', label: q('5. Keo nóng hơn', '5. Hotter glue'), answer: 2, opts: G1_OPTS,
      prompt: q('Giọt keo ra khỏi súng nóng hơn hẳn so với giọt mẫu. Giọt keo cứng lại thế nào?',
        'The glue drop leaves the gun much hotter than the sample drop. How fast does it set?'),
      resVi: '~48 giây', resEn: '~48 s',
      why: q('Giả sử tới khoảng 48 giây: keo nóng hơn cần toả thêm nhiều nhiệt mới nguội tới lúc đông đặc.',
        'Suppose ~48 s: hotter glue must lose more heat before cooling down to solidify.')
    },
    {
      id: 'color-card', label: q('6. Đổi màu bìa', '6. Card colour'), answer: 1, opts: G1_OPTS,
      prompt: q('Vẫn cùng loại tờ bìa và cùng nhiệt độ phòng, chỉ đổi từ bìa nâu sang bìa xanh. Giọt keo cứng lại thế nào?',
        'Same kind of cardboard at the same room temperature, only blue instead of brown. How fast does it set?'),
      resVi: '~30 giây', resEn: '~30 s',
      why: q('Giả sử vẫn khoảng 30 giây: cùng loại bìa và cùng nhiệt độ thì khả năng truyền nhiệt hầu như không đổi.',
        'Suppose still ~30 s: same cardboard at the same temperature conducts heat about the same.')
    }
  ];

  /* ---------- Game 2: What does this clue say? ---------- */
  /* Answers: [0, 1, 1, 2, 2, 0] */
  function drawG2(c, done) {
    var s = rect(16, 18, 224, 144, SKY, LINE, 2, 10);
    if (c.id === 'cool-tail') {
      s += glueGun(64, 20, 0.72, {}) +
        lab(128, 130, 'đuôi mát', 'cool tail', BLUE);
    } else if (c.id === 'plastic-handle') {
      s += glueGun(64, 20, 0.72, {}) +
        rect(82, 56, 36, 40, 'none', ORANGE, 2, 6, ' stroke-dasharray="4 3"') +
        lab(128, 130, 'vỏ nhựa', 'plastic', BLUE);
    } else if (c.id === 'rubber-tip') {
      s += glueGun(56, 20, 0.72, { rubber: true }) +
        lab(128, 130, 'ống cao su', 'rubber tip', BLUE);
    } else if (c.id === 'glue-thread') {
      s += glueGun(34, 20, 0.70, { thread: true }) +
        boardStrip(142, 82, 82, 16) +
        glueDrop(183, 78, 9, 'hot') +
        lab(128, 130, 'sợi keo', 'thin strand', BLUE);
    } else if (c.id === 'wire-stand') {
      s += glueGun(54, 20, 0.70, { stand: true }) +
        path('M32,98 H224', '#78350f', 3) +
        lab(128, 130, 'chân chống', 'wire stand', BLUE);
    } else if (c.id === 'clear-to-cloudy') {
      s += boardStrip(32, 76, 74, 16) + glueDrop(69, 71, 12, 'hot') +
        S.arrow(112, 71, 138, 71, SURF, 3) +
        boardStrip(146, 76, 74, 16) + glueDrop(183, 71, 12, 'set') +
        lab(128, 130, 'trong -> đục', 'clear -> set', BLUE);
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
      id: 'cool-tail', label: q('1. Đuôi thanh keo', '1. Stick tail'), answer: 0,
      prompt: q('Súng đang nóng mà phần đuôi thanh keo ló ra ngoài vẫn cứng và mát. Dấu này cho biết điều gì?',
        'The gun is hot, yet the tail of the glue stick outside stays hard and cool. What does this show?'),
      opts: [
        q('A. Keo dẫn nhiệt kém nên nhiệt chưa truyền tới đuôi', 'A. Glue conducts heat poorly so heat barely reaches the tail'),
        q('B. Dòng điện chỉ chạy qua phần vỏ chứ không chạy vào đầu súng', 'B. Electric current only runs in the shell, not the front nozzle'),
        q('C. Thanh keo chỉ nóng chảy khi chạm trực tiếp vào không khí', 'C. Glue sticks melt only when touching open room air')
      ],
      why: q('Keo là chất dẫn nhiệt kém, nên chỉ phần đầu nằm trong ống nhôm nóng mới chảy, còn đuôi ở ngoài vẫn cứng.',
        'Glue is a poor conductor, so only the tip inside the hot aluminium tube melts while the tail stays firm.')
    },
    {
      id: 'plastic-handle', label: q('2. Vỏ nhựa dày', '2. Plastic shell'), answer: 1,
      prompt: q('Vỏ và tay cầm của súng bắn keo thường làm bằng nhựa dày. Vì sao chọn nhựa thay vì nhôm?',
        'The body and handle of a glue gun are made of thick plastic. Why use plastic instead of aluminium?'),
      opts: [
        q('A. Vì nhựa truyền nhiệt nhanh ra tay để người cầm biết súng nóng', 'A. Because plastic conducts heat fast to tell your hand it is hot'),
        q('B. Vì nhựa dẫn nhiệt kém nên nhiệt từ ống nhôm ít truyền ra tay cầm', 'B. Because plastic conducts heat poorly so the handle stays cooler'),
        q('C. Vì nhựa giữ dòng điện chạy vòng quanh tay cầm cho keo nóng đều', 'C. Because plastic loops electric current around the handle to heat glue')
      ],
      why: q('Nhựa là chất dẫn nhiệt kém nên hạn chế nhiệt truyền từ buồng nhôm nóng ra tay cầm.',
        'Plastic is a poor conductor of heat, limiting heat flow from the hot aluminium barrel to the handle.')
    },
    {
      id: 'rubber-tip', label: q('3. Ống cao su đầu', '3. Rubber tip'), answer: 1,
      prompt: q('Nhiều cây súng có bọc một ống cao su nhỏ quanh phần đầu kim loại. Ống cao su đó dùng để làm gì?',
        'Many glue guns have a small rubber sleeve around the metal nozzle. What is that sleeve for?'),
      opts: [
        q('A. Làm đầu kim loại nóng hơn gấp đôi để keo chảy nhanh hơn', 'A. To make the metal tip twice as hot so glue flows faster'),
        q('B. Che bớt bề mặt kim loại nóng để đỡ bỏng nếu lỡ chạm nhẹ', 'B. To cover part of the hot metal to reduce burn risk on light touch'),
        q('C. Hút không khí từ ngoài vào trong ống nhôm để thổi keo ra', 'C. To pull room air into the aluminium tube to blow glue out')
      ],
      why: q('Cao su dẫn nhiệt kém hơn kim loại, bọc ngoài giúp che bớt chỗ đầu kim loại rất nóng (dù vẫn không được rờ vào đầu súng).',
        'Rubber conducts heat less well than metal, shielding part of the very hot tip (though you still must never touch it).')
    },
    {
      id: 'glue-thread', label: q('4. Sợi keo mảnh', '4. Glue thread'), answer: 2,
      prompt: q('Khi người lớn nhấc đầu súng lên khỏi tờ bìa, đôi khi kéo theo một sợi keo mỏng như tơ. Vì sao có sợi này?',
        'When an adult lifts the nozzle off cardboard, a thin silk-like glue thread sometimes stretches out. Why?'),
      opts: [
        q('A. Vì trong thanh keo có sẵn sợi chỉ bông trộn bên trong', 'A. Because real cotton threads are mixed inside the glue stick'),
        q('B. Vì không khí thổi từ đầu súng làm keo xé ra thành sợi nhỏ', 'B. Because hot air blown from the nozzle tears glue into strands'),
        q('C. Vì keo còn nóng dẻo, vừa bị kéo dài ra vừa nguội dần thành sợi', 'C. Because warm soft glue stretches as it cools into a thin strand')
      ],
      why: q('Lúc mới nhấc súng, keo còn nóng dẻo chưa đông đặc hẳn nên bị kéo thành sợi mảnh rồi nguội cứng ngay trên không khí.',
        'Right as the gun lifts, glue is still warm and soft, so it stretches into a fine strand and quickly cools solid in air.')
    },
    {
      id: 'wire-stand', label: q('5. Chân chống thép', '5. Wire stand'), answer: 2,
      prompt: q('Dưới thân súng thường có một cái chân chống nhỏ bằng thép để dựng súng lên bàn. Chân chống này giúp gì?',
        'Under the gun sits a small steel wire stand to rest it on a table. What does this stand do?'),
      opts: [
        q('A. Dẫn điện từ mặt bàn gỗ lên giúp miếng đốt nóng đều hơn', 'A. Conducts electricity from the wooden table to heat the block'),
        q('B. Làm keo trong ống nhôm nguội ngay lập tức khi đặt xuống', 'B. Cools the glue inside the aluminium tube instantly when set down'),
        q('C. Giữ đầu súng nóng ở trên cao, không chạm trực tiếp vào mặt bàn', 'C. Holds the hot nozzle up off the table surface so it does not touch')
      ],
      why: q('Chân chống giữ đầu súng nóng không chạm trực tiếp xuống mặt bàn gỗ hay nhựa, tránh làm cháy xém đồ trên bàn.',
        'The stand keeps the hot nozzle off wooden or plastic tables so it does not scorch the surface.')
    },
    {
      id: 'clear-to-cloudy', label: q('6. Trong rồi đục', '6. Clear to cloudy'), answer: 0,
      prompt: q('Giọt keo vừa chảy ra thì trong veo, để yên một lát lại chuyển sang trắng đục và cứng. Dấu này cho biết điều gì?',
        'A fresh glue drop looks clear, then turns cloudy white and hard after resting. What does this show?'),
      opts: [
        q('A. Keo đang nguội dần, chuyển từ thể lỏng sang thể rắn', 'A. The glue is cooling down and changing from liquid to solid'),
        q('B. Nước trong giọt keo đang sôi lên rồi bốc hơi hết ra ngoài', 'B. Water inside the glue drop is boiling and evaporating away'),
        q('C. Bụi trong không khí bám dày vào phủ kín giọt keo lỏng', 'C. Dust in the air coats the liquid glue drop and turns it hard')
      ],
      why: q('Keo toả nhiệt ra xung quanh, nguội dần và đông đặc lại từ lỏng sang rắn nên chuyển từ trong sang trắng đục.',
        'The glue loses heat to its surroundings, cools down and solidifies from liquid to solid, turning from clear to cloudy.')
    }
  ];

  var GAMES = [
    { id: 'set-speed', task: 'p8nd-t1', name: q('Giọt keo cứng lại mau hơn hay lâu hơn?', 'Does the glue drop set faster or slower?'), cases: G1_CASES, draw: drawG1 },
    { id: 'clues', task: 'p8nd-t2', name: q('Dấu này nói gì?', 'What does this clue say?'), cases: G2_CASES, draw: drawG2 }
  ];
  var NEED = 4;

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, idx = 0, done = {}, lock = {}, right = [{}, {}];
    var modeBtns = [], caseBtns = [], pickBtns = [];
    var pic = KL.svg.create(400, 246, {
      alt: q('Hình giọt keo hoặc dấu hiệu súng bắn keo cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Glue drop or glue gun clue picture for the chosen case. Result shows only after guessing.')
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
        clear(msg).appendChild(bi(C.prompt));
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
          /* All cases tried and still short of NEED: unlock locked cases so user never gets stuck */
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
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      glueGun: glueGun, boardStrip: boardStrip, glueDrop: glueDrop,
      fanIcon: fanIcon, windLines: windLines, checkMark: checkMark, crossMark: crossMark
    }
  };

  mount.model = model;
  KL.registerWidget('p8-glue-gun/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
