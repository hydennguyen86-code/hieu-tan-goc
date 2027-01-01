/* Widget: c8-alum-water/lab — two guess-first games on alum water clearing & observation clues.
 * Game 1: "Nước trong mau hơn hay lâu hơn?" (6 cases x 3 options, answers [0, 2, 2, 1, 1, 0], need 4).
 * Game 2: "Dấu này nói gì?" (6 cases x 3 options, answers [1, 2, 2, 0, 0, 1], need 4).
 * Shared bucket, muddy/clear water, alum chunk, floc and sediment SVG helpers exported on model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#f1f5f9', MUD = '#d6b88c', MUD_DOT = '#92400e', CLEAR = '#e0f2fe',
    SED = '#78350f', ALUM = '#ffffff', FLOC = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giờ|lần|ly|lít|câu|g)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|minutes?|h|times|cups?|L|cases?|g)(?![a-z²³])/g, '$1\u00a0$2');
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
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }

  /* Trapezoid bucket: grey border, muddy or clear fill, optional flocs, sediment, sand, or half-height water */
  function bucket(cx, topY, wTop, h, opt) {
    opt = opt || {};
    var wBot = wTop * 0.76;
    var xTL = cx - wTop / 2, xTR = cx + wTop / 2;
    var xBL = cx - wBot / 2, xBR = cx + wBot / 2;
    var botY = topY + h;
    var frac = opt.waterFrac != null ? opt.waterFrac : 0.78;
    var wY = botY - h * frac;
    var tRatio = 1 - frac;
    var xWL = xTL + (xBL - xTL) * tRatio;
    var xWR = xTR + (xBR - xTR) * tRatio;
    var fillCol = opt.clear ? CLEAR : MUD;
    var borderCol = opt.bucketCol || SLATE;
    var s = '';
    /* Interior air */
    s += '<polygon points="' + xTL + ',' + topY + ' ' + xTR + ',' + topY + ' ' + xBR + ',' + botY + ' ' + xBL + ',' + botY + '" fill="#ffffff" stroke="none"/>';
    /* Water body */
    s += '<polygon points="' + xWL + ',' + wY + ' ' + xWR + ',' + wY + ' ' + xBR + ',' + botY + ' ' + xBL + ',' + botY + '" fill="' + fillCol + '" stroke="none"/>';
    /* Sediment layer at bottom */
    if (opt.sediment) {
      var sH = Math.max(8, h * 0.16);
      var sY = botY - sH;
      var sRatio = 1 - sH / h;
      var xSL = xTL + (xBL - xTL) * sRatio;
      var xSR = xTR + (xBR - xTR) * sRatio;
      s += '<polygon points="' + xSL + ',' + sY + ' ' + xSR + ',' + sY + ' ' + xBR + ',' + botY + ' ' + xBL + ',' + botY + '" fill="' + SED + '" stroke="none"/>';
    }
    /* Mud dots if muddy */
    if (!opt.clear) {
      var pts = [[-0.24, 0.25], [0.16, 0.22], [-0.08, 0.45], [0.22, 0.52], [-0.20, 0.68], [0.05, 0.72], [0.18, 0.78], [-0.04, 0.28]];
      pts.forEach(function (pt) {
        var px = cx + pt[0] * wBot;
        var py = wY + pt[1] * (botY - wY - (opt.sediment ? h * 0.18 : 4));
        s += dot(px, py, 2.2, MUD_DOT);
      });
    }
    /* Cloudy white flocs with brown specks */
    if (opt.flocs) {
      var fpts = [[-0.18, 0.36], [0.14, 0.42], [-0.04, 0.62], [0.16, 0.68]];
      fpts.forEach(function (fp) {
        var fx = cx + fp[0] * wBot;
        var fy = wY + fp[1] * (botY - wY - 6);
        s += dot(fx, fy, 6.5, FLOC, SLATE, 1.1) + dot(fx - 2, fy + 1, 1.8, MUD_DOT) + dot(fx + 2, fy - 1, 1.6, MUD_DOT);
      });
    }
    /* Fine sand grains sprinkled in */
    if (opt.sand) {
      s += dot(cx - 8, topY - 8, 2, AMBER) + dot(cx + 2, topY - 12, 2, AMBER) + dot(cx + 10, topY - 6, 2, AMBER);
    }
    /* Bucket trapezoid walls */
    s += '<polygon points="' + xTL + ',' + topY + ' ' + xTR + ',' + topY + ' ' + xBR + ',' + botY + ' ' + xBL + ',' + botY + '" fill="none" stroke="' + borderCol + '" stroke-width="2.6" stroke-linejoin="round"/>';
    return s;
  }

  /* White faceted alum crystal chunk */
  function alumChunk(cx, cy, sc) {
    var k = sc || 1;
    var pts = [
      (cx - 10 * k) + ',' + (cy - 4 * k),
      (cx - 3 * k) + ',' + (cy - 10 * k),
      (cx + 9 * k) + ',' + (cy - 7 * k),
      (cx + 12 * k) + ',' + (cy + 3 * k),
      (cx + 3 * k) + ',' + (cy + 10 * k),
      (cx - 9 * k) + ',' + (cy + 7 * k)
    ].join(' ');
    return '<polygon points="' + pts + '" fill="' + ALUM + '" stroke="' + SLATE + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      path('M' + (cx - 3 * k) + ',' + (cy - 10 * k) + ' L' + (cx + 1 * k) + ',' + (cy + 1 * k) + ' L' + (cx + 12 * k) + ',' + (cy + 3 * k), '#cbd5e1', 1.2);
  }

  /* ---------- Game 1: Does the water clear faster or slower? ---------- */
  /* Answers: [0, 2, 2, 1, 1, 0] -> 0 = faster (<30 min), 1 = almost same (~30 min), 2 = slower (>30 min) */
  var G1_OPTS = [
    q('Mau hơn 30 phút', 'Faster than 30 min'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Lâu hơn 30 phút', 'Slower than 30 min')
  ];

  function drawG1(c, done) {
    var s = rect(14, 14, 170, 146, SKY, LINE, 2, 10) +
      bucket(99, 86, 74, 62, { clear: false }) +
      lab(99, 44, '30 phút', '30 min', BLUE) +
      path('M200,12 V162', '#cbd5e1', 2) +
      rect(216, 14, 170, 146, SKY, LINE, 2, 10);

    if (c.id === 'fine-sand') {
      s += bucket(301, 90, 74, 58, { flocs: true, sand: true }) +
        lab(301, 44, 'cát mịn', 'fine sand', AMBER);
    } else if (c.id === 'tall-drum') {
      s += bucket(301, 78, 52, 74, { clear: false }) +
        lab(301, 44, 'cao gấp 3', '3x taller', ORANGE);
    } else if (c.id === 'fifth-alum') {
      s += bucket(301, 86, 74, 62, { clear: false }) +
        lab(301, 44, '1/5 phèn', '1/5 alum', RED);
    } else if (c.id === 'bucket-color') {
      s += bucket(301, 86, 74, 62, { clear: false, bucketCol: '#2563eb' }) +
        lab(301, 44, 'xô xanh', 'blue pail', BLUE);
    } else if (c.id === 'other-timer') {
      s += bucket(301, 86, 74, 62, { clear: false }) +
        lab(301, 44, 'đổi người', 'new timer', SLATE);
    } else if (c.id === 'half-depth') {
      s += bucket(301, 86, 74, 62, { clear: false, waterFrac: 0.42 }) +
        lab(301, 44, 'nửa xô', 'half depth', GREEN);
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
      id: 'fine-sand', label: q('1. Thêm cát mịn', '1. Fine sand'), answer: 0, opts: G1_OPTS,
      prompt: q('Rắc thêm một chút cát mịn sạch vào xô mẫu để cát dính cùng cụm bông làm cụm nặng hơn. Nước trong lại thế nào?',
        'Sprinkle a pinch of clean fine sand into the sample bucket so flocs get heavier. How fast does it clear?'),
      resVi: '~18 phút', resEn: '~18 min',
      why: q('Giả sử còn khoảng 18 phút: hạt nặng hơn nên các cụm bông chìm xuống đáy mau hơn.',
        'Suppose ~18 min: heavier flocs sink to the bottom faster.')
    },
    {
      id: 'tall-drum', label: q('2. Thùng cao x3', '2. 3x taller'), answer: 2, opts: G1_OPTS,
      prompt: q('Dùng cùng loại nước và cùng tỉ lệ phèn nhưng đổ vào cái thùng cao gấp ba lần xô mẫu. Nước trong lại thế nào?',
        'Use the same river water and alum ratio in a drum three times taller than the bucket. How fast does it clear?'),
      resVi: '~70 phút', resEn: '~70 min',
      why: q('Giả sử tới khoảng 70 phút: thùng cao gấp ba nên cụm bông phải chìm quãng đường dài hơn mới tới đáy.',
        'Suppose ~70 min: in a drum three times taller, flocs must sink a much longer distance.')
    },
    {
      id: 'fifth-alum', label: q('3. Chỉ 1/5 phèn', '3. 1/5 alum'), answer: 2, opts: G1_OPTS,
      prompt: q('Vẫn xô nước mẫu đó nhưng chỉ bỏ một phần năm lượng phèn so với mức chuẩn. Nước trong lại thế nào?',
        'Same sample bucket of muddy water, but add only one-fifth of the usual alum. How fast does it clear?'),
      resVi: '~65 phút', resEn: '~65 min',
      why: q('Giả sử tới khoảng 65 phút: ít phèn nên tạo được ít chất keo, nhiều hạt đất chưa gom thành cụm to.',
        'Suppose ~65 min: too little alum makes too little gel, leaving many fine particles unclustered.')
    },
    {
      id: 'bucket-color', label: q('4. Đổi màu xô', '4. Pail colour'), answer: 1, opts: G1_OPTS,
      prompt: q('Thay chiếc xô xám bằng chiếc xô xanh cùng kích cỡ, cùng lượng nước sông và lượng phèn. Nước trong lại thế nào?',
        'Switch the grey bucket for a blue bucket of the exact same size, water and alum. How fast does it clear?'),
      resVi: '~30 phút', resEn: '~30 min',
      why: q('Giả sử vẫn khoảng 30 phút: màu vỏ xô không làm đổi phản ứng hay tốc độ chìm của cụm bông.',
        'Suppose still ~30 min: bucket colour does not change the reaction or sinking speed.')
    },
    {
      id: 'other-timer', label: q('5. Đổi người đo', '5. New timer'), answer: 1, opts: G1_OPTS,
      prompt: q('Giữ nguyên xô nước mẫu và lượng phèn, chỉ đổi bạn khác canh đồng hồ xem lúc nước trong. Nước trong lại thế nào?',
        'Keep the exact same bucket and alum, only have another person watch the clock. How fast does it clear?'),
      resVi: '~30 phút', resEn: '~30 min',
      why: q('Giả sử vẫn khoảng 30 phút: đổi người canh đồng hồ không tác động gì tới quá trình lắng.',
        'Suppose still ~30 min: changing who watches the clock does not affect settling.')
    },
    {
      id: 'half-depth', label: q('6. Cao bằng nửa', '6. Half depth'), answer: 0, opts: G1_OPTS,
      prompt: q('Đổ nước chỉ cao bằng một nửa xô mẫu với cùng nồng độ phèn pha sẵn. Phần nước này trong lại thế nào?',
        'Fill water to only half the bucket height using the same alum concentration. How fast does it clear?'),
      resVi: '~16 phút', resEn: '~16 min',
      why: q('Giả sử còn khoảng 16 phút: cột nước thấp bằng nửa nên cụm bông chìm tới đáy trong quãng ngắn hơn.',
        'Suppose ~16 min: half the water depth means flocs have only half as far to sink.')
    }
  ];

  /* ---------- Game 2: What does this clue say? ---------- */
  /* Answers: [1, 2, 2, 0, 0, 1] */
  function drawG2(c, done) {
    var s = rect(16, 14, 224, 146, SKY, LINE, 2, 10);
    if (c.id === 'white-flocs') {
      s += bucket(128, 24, 82, 72, { flocs: true }) +
        lab(128, 128, 'cụm trắng', 'white flocs', BLUE);
    } else if (c.id === 'thick-mud') {
      s += bucket(128, 24, 82, 72, { clear: true, sediment: true }) +
        lab(128, 128, 'lớp bùn đáy', 'mud layer', BLUE);
    } else if (c.id === 'lower-ph') {
      s += bucket(98, 26, 68, 68, { clear: true }) +
        rect(162, 34, 20, 56, '#fde047', AMBER, 2, 4) +
        lab(128, 128, 'pH giảm nhẹ', 'lower pH', ORANGE);
    } else if (c.id === 'light-beam') {
      s += rect(34, 52, 34, 18, SLATE, INK, 1.8, 4) +
        path('M68,61 L212,61', '#facc15', 5) +
        bucket(150, 26, 68, 68, { clear: false }) +
        lab(128, 128, 'vệt sáng rõ', 'bright beam', AMBER);
    } else if (c.id === 'shrinking-alum') {
      s += bucket(128, 24, 82, 72, { clear: true }) +
        alumChunk(128, 78, 0.72) +
        lab(128, 128, 'cục nhỏ dần', 'shrinking', BLUE);
    } else if (c.id === 'dry-floc') {
      s += rect(66, 76, 124, 14, '#e2e8f0', LINE, 1.6, 4) +
        dot(112, 66, 9, FLOC, SLATE, 1.4) + dot(110, 66, 2.2, MUD_DOT) +
        dot(142, 67, 8, '#a16207', SED, 1.4) +
        lab(128, 128, 'bột đất nâu', 'brown dust', BLUE);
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
      id: 'white-flocs', label: q('1. Cụm trắng đục', '1. White flocs'), answer: 1,
      prompt: q('Ít phút sau khi đổ nước phèn vào xô, trong nước hiện ra những cụm trắng đục như bông. Dấu này nói gì?',
        'Minutes after adding alum water, cloudy white cotton-like clumps appear. What does this show?'),
      opts: [
        q('A. Bọt khí từ đáy xô nổi lên bám quanh hạt cát', 'A. Air bubbles from the bottom are clinging to sand grains'),
        q('B. Có một chất không tan mới vừa được tạo thành trong nước', 'B. A new insoluble substance has just formed in the water'),
        q('C. Nước sông bị lạnh đột ngột nên đông thành bông đá nhỏ', 'C. Cold river water has frozen into tiny white ice flakes')
      ],
      why: q('Phèn phản ứng với nước tạo ra chất mới không tan dạng keo trắng, đó là dấu hiệu của phản ứng hoá học.',
        'Alum reacts with water to form a new white insoluble gel—a clear sign of a chemical reaction.')
    },
    {
      id: 'thick-mud', label: q('2. Lớp bùn đáy', '2. Mud at bottom'), answer: 2,
      prompt: q('Sau nửa giờ nước ở trên trong ra, còn dưới đáy xô có lớp bùn mịn dày lên rõ rệt. Dấu này nói gì?',
        'After half an hour the top clears while a thicker mud layer covers the bottom. What does this show?'),
      opts: [
        q('A. Phèn đã biến thành đất mới sinh thêm ở dưới đáy xô', 'A. Alum turned into brand-new soil at the bottom of the pail'),
        q('B. Toàn bộ các hạt đất trong nước đã tan hết vào đáy xô', 'B. All soil particles dissolved completely into the bucket floor'),
        q('C. Các hạt đất lơ lửng đã gom lại thành cụm nặng và chìm xuống', 'C. Suspended soil bits clustered into heavier clumps and sank')
      ],
      why: q('Đất sét không hề tan mất; chất keo gom chúng thành cụm nặng hơn rồi kéo chìm xuống đáy thành lớp cặn.',
        'Clay never vanishes; the gel gathers particles into heavier clumps that sink as bottom sediment.')
    },
    {
      id: 'lower-ph', label: q('3. pH giảm nhẹ', '3. Lower pH'), answer: 2,
      prompt: q('Nhúng giấy đo thấy pH của nước sau khi thêm phèn thấp hơn trước một chút. Dấu này nói gì?',
        'Test paper shows the water pH is slightly lower after adding alum. What does this show?'),
      opts: [
        q('A. Phèn làm nước chuyển sang tính base mạnh hơn trước', 'A. Alum turned the water much more basic than before'),
        q('B. Đất sét tự tiết ra muối ăn nên làm đổi màu giấy đo', 'B. Clay particles released table salt that shifted the paper'),
        q('C. Phèn phản ứng với nước làm nước có thêm tính acid nhẹ', 'C. Alum reacts with water and makes the water slightly acidic')
      ],
      why: q('Khi phần nhôm trong phèn phản ứng với nước, nước trở nên hơi chua nhẹ nên chỉ số pH giảm xuống một chút.',
        'When alum reacts with water, the water becomes slightly more acidic, so its pH dips slightly.')
    },
    {
      id: 'light-beam', label: q('4. Vệt sáng đèn', '4. Light beam'), answer: 0,
      prompt: q('Rọi đèn pin ngang qua ly nước thấy hiện rõ một vệt sáng chạy xuyên trong nước. Dấu này nói gì?',
        'Shining a torch sideways through a cup shows a clear bright beam inside the water. What does this show?'),
      opts: [
        q('A. Trong nước vẫn còn nhiều hạt rắn rất nhỏ đang lơ lửng', 'A. Many tiny solid particles are still suspended in the water'),
        q('B. Nước đã hoàn toàn tinh khiết không còn bất kì hạt bụi nào', 'B. The water is completely pure with zero particles remaining'),
        q('C. Ánh sáng đèn pin đang làm các hạt đất tan nhanh ra hết', 'C. Torchlight is dissolving the remaining soil particles away')
      ],
      why: q('Các hạt nhỏ lơ lửng hắt ánh sáng đèn pin sang mắt ta nên hiện rõ vệt sáng — đó là dấu hiệu huyền phù vẫn còn hạt.',
        'Tiny suspended particles scatter the torch beam so you see the path clearly—meaning particles remain suspended.')
    },
    {
      id: 'shrinking-alum', label: q('5. Cục phèn nhỏ', '5. Shrinking alum'), answer: 0,
      prompt: q('Khuấy cục phèn trắng trong ca nước sạch thấy cục phèn nhỏ dần rồi không còn thấy đâu. Dấu này nói gì?',
        'Stirring a white alum crystal in a mug of clean water makes it shrink and vanish. What does this show?'),
      opts: [
        q('A. Phèn là muối tan được, đang hoà tan dần vào trong nước', 'A. Alum is a soluble salt dissolving steadily into the water'),
        q('B. Cục phèn đã bay hơi hết lên không khí khi gặp nước mát', 'B. The alum crystal evaporated into the air in cool water'),
        q('C. Ca nước đã biến cục phèn cứng thành bọt khí thoát ra ngoài', 'C. The water turned the solid crystal into escaping gas bubbles')
      ],
      why: q('Phèn chua là muối tan trong nước; khuấy trong ca giúp nó tan đều thành dung dịch trong trước khi đổ vào xô.',
        'Alum is a soluble salt; stirring in a mug dissolves it evenly into solution before pouring into the bucket.')
    },
    {
      id: 'dry-floc', label: q('6. Phơi cụm bông', '6. Dried floc'), answer: 1,
      prompt: q('Vớt vài cụm bông trắng đục để khô trên giấy thấy còn lại lớp bột đất màu nâu. Dấu này nói gì?',
        'Scoop out a few white clumps and let them dry on paper: brown soil powder remains. What does this show?'),
      opts: [
        q('A. Cụm bông chỉ là bọt nước sạch, còn bột nâu do giấy đổi màu', 'A. Flocs were just water foam and the paper turned brown'),
        q('B. Mỗi cụm bông gồm các hạt đất nâu dính chặt với chất keo trắng', 'B. Each clump holds brown soil grains stuck to the white gel'),
        q('C. Phơi nắng làm chất keo trắng biến ngược trở lại thành đất sét', 'C. Sunlight turned the white gel back into natural clay')
      ],
      why: q('Chất keo trắng ôm chặt các hạt đất nâu lại thành cụm; khi nước bay đi hết ta vẫn thấy lớp bột đất đó.',
        'The white gel traps brown soil grains inside each clump; once dry, that soil powder is still clearly there.')
    }
  ];

  var GAMES = [
    { id: 'clear-speed', task: 'c8hd-t1', name: q('Nước trong mau hơn hay lâu hơn?', 'Does the water clear faster or slower?'), cases: G1_CASES, draw: drawG1 },
    { id: 'clues', task: 'c8hd-t2', name: q('Dấu này nói gì?', 'What does this clue say?'), cases: G2_CASES, draw: drawG2 }
  ];
  var NEED = 4;

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, idx = 0, done = {}, lock = {}, right = [{}, {}];
    var modeBtns = [], caseBtns = [], pickBtns = [];
    var pic = KL.svg.create(400, 246, {
      alt: q('Hình xô nước sông hoặc dấu hiệu phèn chua cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'River water bucket or alum clue picture for the chosen case. Result shows only after guessing.')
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
    draw: { path: path, rect: rect, dot: dot, bucket: bucket, alumChunk: alumChunk }
  };

  mount.model = model;
  KL.registerWidget('c8-alum-water/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
