/* Widget: b8-coucal/lab — two guess-first games on coucal call counts and field clues.
 * Game 1: "Nghe nhiều hơn hay ít hơn?" (6 cases x 3 options, answers [1, 0, 0, 2, 2, 1], need 4).
 * Game 2: "Dấu này nói gì?" (6 cases x 3 options, answers [0, 2, 2, 1, 1, 0], need 4).
 * Shared coucal, bush, canal, nest, snail and sound-wave SVG helpers exported on model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#f1f5f9', WING = '#9a3412', BUSH = '#16a34a', BUSH_DK = '#15803d',
    CANAL = '#38bdf8', NEST = '#92400e', SNAIL = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (hồi|tuần|phút|giờ|ngày|cặp|câu|con|tổ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (calls?|weeks?|min|h|days?|pairs?|cases?|chicks?|nests?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Coucal: black body, long tail, chestnut-brown short wing, red eye, sturdy legs standing on ground/bush */
  function coucal(cx, cy, sc, opt) {
    opt = opt || {};
    var k = sc || 1;
    var dir = opt.flip ? -1 : 1;
    var x = function (dx) { return (cx + dx * k * dir).toFixed(1); };
    var y = function (dy) { return (cy + dy * k).toFixed(1); };
    var bodyCol = opt.neutral ? SLATE : '#1e293b';
    var wingCol = opt.neutral ? '#94a3b8' : WING;
    var eyeCol = opt.neutral ? '#ffffff' : RED;
    var s = '';
    /* Long black tail sloping down behind */
    s += '<polygon points="' + x(-12) + ',' + y(2) + ' ' + x(-44) + ',' + y(14) + ' ' + x(-40) + ',' + y(22) + ' ' + x(-8) + ',' + y(10) + '" fill="' + bodyCol + '"/>';
    /* Sturdy legs */
    s += path('M' + x(-2) + ',' + y(14) + ' L' + x(-4) + ',' + y(30) + ' M' + x(-10) + ',' + y(30) + ' L' + x(2) + ',' + y(30), bodyCol, Math.max(2, 2.8 * k), ' stroke-linecap="round"') +
      path('M' + x(8) + ',' + y(14) + ' L' + x(10) + ',' + y(30) + ' M' + x(4) + ',' + y(30) + ' L' + x(16) + ',' + y(30), bodyCol, Math.max(2, 2.8 * k), ' stroke-linecap="round"');
    /* Rounded black body */
    s += '<ellipse cx="' + x(2) + '" cy="' + y(4) + '" rx="' + (19 * k).toFixed(1) + '" ry="' + (12 * k).toFixed(1) + '" fill="' + bodyCol + '"/>';
    /* Chestnut-brown wing (spread if sunning) */
    if (opt.spread) {
      s += '<ellipse cx="' + x(-10) + '" cy="' + y(-6) + '" rx="' + (16 * k).toFixed(1) + '" ry="' + (8 * k).toFixed(1) + '" fill="' + wingCol + '" stroke="' + bodyCol + '" stroke-width="1.2"/>' +
        '<ellipse cx="' + x(12) + '" cy="' + y(-6) + '" rx="' + (16 * k).toFixed(1) + '" ry="' + (8 * k).toFixed(1) + '" fill="' + wingCol + '" stroke="' + bodyCol + '" stroke-width="1.2"/>';
    } else {
      s += '<ellipse cx="' + x(-2) + '" cy="' + y(3) + '" rx="' + (13 * k).toFixed(1) + '" ry="' + (8 * k).toFixed(1) + '" fill="' + wingCol + '"/>';
    }
    /* Head, beak, red eye */
    s += dot(Number(x(18)), Number(y(-7)), 8.5 * k, bodyCol) +
      '<polygon points="' + x(24) + ',' + y(-9) + ' ' + x(35) + ',' + y(-5) + ' ' + x(24) + ',' + y(-3) + '" fill="' + bodyCol + '"/>' +
      dot(Number(x(20)), Number(y(-8)), Math.max(2, 2.3 * k), eyeCol);
    return s;
  }

  /* Dense green bush with twigs */
  function bush(cx, cy, r, opt) {
    opt = opt || {};
    var c1 = opt.neutral ? '#cbd5e1' : (opt.dark ? '#14532d' : BUSH);
    var c2 = opt.neutral ? '#94a3b8' : (opt.dark ? '#052e16' : BUSH_DK);
    return dot(cx - r * 0.55, cy + r * 0.15, r * 0.55, c2) +
      dot(cx + r * 0.55, cy + r * 0.15, r * 0.55, c2) +
      dot(cx, cy - r * 0.15, r * 0.72, c1) +
      path('M' + (cx - r * 0.3) + ',' + (cy + r * 0.65) + ' L' + (cx - r * 0.1) + ',' + (cy + r * 0.15) +
        ' M' + (cx + r * 0.25) + ',' + (cy + r * 0.65) + ' L' + (cx + r * 0.1) + ',' + (cy + r * 0.1), c2, 2);
  }

  /* Three grey sound-wave arcs */
  function soundWaves(cx, cy, dir, col) {
    var d = dir || 1, c = col || SLATE;
    return path('M' + (cx + 4 * d) + ',' + (cy - 7) + ' Q' + (cx + 11 * d) + ',' + cy + ' ' + (cx + 4 * d) + ',' + (cy + 7), c, 2.2, ' stroke-linecap="round"') +
      path('M' + (cx + 10 * d) + ',' + (cy - 12) + ' Q' + (cx + 20 * d) + ',' + cy + ' ' + (cx + 10 * d) + ',' + (cy + 12), c, 2.2, ' stroke-linecap="round"') +
      path('M' + (cx + 16 * d) + ',' + (cy - 17) + ' Q' + (cx + 29 * d) + ',' + cy + ' ' + (cx + 16 * d) + ',' + (cy + 17), c, 2.2, ' stroke-linecap="round"');
  }

  /* Round domed brown nest with side entrance */
  function nest(cx, cy, r, opt) {
    opt = opt || {};
    var f = opt.neutral ? '#cbd5e1' : NEST;
    var hole = opt.neutral ? '#475569' : '#1e293b';
    return dot(cx, cy, r, f, LINE, 1.8) +
      dot(cx + r * 0.42, cy + r * 0.05, r * 0.34, hole);
  }

  /* Small yellowish-brown spiral snail shell */
  function snail(cx, cy, r) {
    return dot(cx, cy, r, SNAIL, '#78350f', 1.3) +
      dot(cx + r * 0.15, cy, r * 0.45, '#fde68a', '#78350f', 1);
  }

  /* ---------- Game 1: Do you hear more or fewer calls? ---------- */
  /* Answers: [1, 0, 0, 2, 2, 1] -> 0 = fewer (<20), 1 = almost same (~20), 2 = more (>20) */
  var G1_OPTS = [
    q('Ít hơn 20 hồi', 'Fewer than 20'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Nhiều hơn 20 hồi', 'More than 20')
  ];

  function drawG1(c, done) {
    var s = rect(14, 14, 170, 146, SKY, LINE, 2, 10) +
      bush(74, 124, 24) +
      coucal(94, 120, 0.72) +
      soundWaves(120, 104, 1, SLATE) +
      lab(99, 44, '20 hồi', '20 calls', BLUE) +
      path('M200,12 V162', '#cbd5e1', 2) +
      rect(216, 14, 170, 146, SKY, LINE, 2, 10);

    if (c.id === 'new-notebook') {
      s += rect(272, 88, 56, 54, '#fef08a', LINE, 2, 5) +
        path('M284,104 H316 M284,116 H316 M284,128 H308', SLATE, 2) +
        lab(301, 44, 'đổi sổ', 'new book', BLUE);
    } else if (c.id === 'closed-room') {
      s += rect(260, 84, 82, 62, '#e2e8f0', LINE, 2.4, 4) +
        rect(288, 104, 26, 42, '#94a3b8', LINE, 1.8, 2) +
        lab(301, 44, 'đóng cửa', 'shut door', ORANGE);
    } else if (c.id === 'storm-week') {
      s += path('M268,94 Q282,78 300,86 Q318,76 334,94 Z', SLATE, 2.2) +
        path('M276,104 L268,124 M294,104 L286,124 M312,104 L304,124 M328,104 L320,124', BLUE, 2.4, ' stroke-linecap="round"') +
        lab(301, 44, 'mưa ồn', 'loud rain', ORANGE);
    } else if (c.id === 'neighbor-pair') {
      s += coucal(268, 124, 0.56) +
        coucal(334, 124, 0.56, { flip: true }) +
        lab(301, 44, 'cặp mới', 'new pair', GREEN);
    } else if (c.id === 'nesting-season') {
      s += bush(301, 124, 24) +
        nest(301, 114, 14) +
        lab(301, 44, 'mùa tổ', 'nesting', GREEN);
    } else if (c.id === 'shirt-color') {
      s += '<polygon points="282,92 320,92 332,108 320,116 316,108 316,142 286,142 286,108 282,116 270,108" fill="#ef4444" stroke="' + LINE + '" stroke-width="2"/>' +
        lab(301, 44, 'đổi áo', 'new shirt', BLUE);
    }

    if (done) {
      var col = c.answer === 2 ? GREEN : (c.answer === 1 ? BLUE : ORANGE);
      s += '<g class="found">' +
        rect(218, 172, 166, 62, '#ffffff', col, 2.2, 8, ' class="badge" data-ans="' + c.answer + '"') +
        lab(301, 198, c.resVi, c.resEn, col) +
        '</g>';
    } else {
      s += lab(200, 196, 'nhiều hay ít hơn?', 'more or fewer?', SLATE);
    }
    return '<rect width="400" height="246" rx="16" fill="#f1f5f9"/>' + s;
  }

  var G1_CASES = [
    {
      id: 'new-notebook', label: q('1. Đổi sổ ghi', '1. New notebook'), answer: 1, opts: G1_OPTS,
      ask: q('Giả sử con thay cuốn sổ màu xanh bằng cuốn sổ màu vàng để ghi, còn mọi thứ ngoài vườn y nguyên. Số hồi kêu nghe được ra sao?',
        'Suppose you switch from a blue notebook to a yellow one while everything in the garden stays identical. How many calls do you hear?'),
      resVi: '~20 hồi', resEn: '~20 calls',
      why: q('Giả sử vẫn khoảng 20 hồi: đổi cuốn sổ ghi không làm đổi tiếng chim kêu ngoài vườn.',
        'Suppose still ~20 calls: swapping notebooks does not change how often the birds call.')
    },
    {
      id: 'closed-room', label: q('2. Đóng kín cửa', '2. Closed room'), answer: 0, opts: G1_OPTS,
      ask: q('Giả sử thay vì đứng ngoài hiên, con vào trong phòng đóng kín hết cửa rồi ngồi nghe suốt tuần. Số hồi kêu nghe được ra sao?',
        'Suppose instead of standing on the porch, you sit inside a closed-up room all week. How many calls do you hear?'),
      resVi: '~4 hồi', resEn: '~4 calls',
      why: q('Giả sử còn khoảng 4 hồi: cửa đóng kín cản âm nên nhiều tiếng kêu nhỏ không lọt vào tai.',
        'Suppose ~4 calls: shut doors block sound so many quieter calls never reach you.')
    },
    {
      id: 'storm-week', label: q('3. Mưa gió ồn', '3. Loud rain'), answer: 0, opts: G1_OPTS,
      ask: q('Giả sử tuần này mưa to gió lớn gõ mái tôn ồn suốt ngày ở mảnh vườn mẫu. Số hồi kêu ghi nhận được ra sao?',
        'Suppose heavy rain and wind hammer the roof noisily all week over the sample garden. How many calls do you record?'),
      resVi: '~6 hồi', resEn: '~6 calls',
      why: q('Giả sử còn khoảng 6 hồi: mưa gió ồn át tiếng kêu và chim cũng ít gọi hơn khi trời giông.',
        'Suppose ~6 calls: loud rain drowns out calls and birds also call less in storms.')
    },
    {
      id: 'neighbor-pair', label: q('4. Thêm cặp mới', '4. Neighbour pair'), answer: 2, opts: G1_OPTS,
      ask: q('Giả sử có thêm một cặp bìm bịp dọn tới ở mảnh vườn sát bên cạnh mảnh vườn mẫu. Số hồi kêu nghe được ra sao?',
        'Suppose another coucal pair moves into the garden right next to the sample garden. How many calls do you hear?'),
      resVi: '~34 hồi', resEn: '~34 calls',
      why: q('Giả sử lên khoảng 34 hồi: hai cặp ở sát nhau sẽ kêu nhiều hơn để báo ranh giới chỗ ở.',
        'Suppose ~34 calls: neighbouring pairs call more often to announce their shared border.')
    },
    {
      id: 'nesting-season', label: q('5. Tới mùa làm tổ', '5. Nesting season'), answer: 2, opts: G1_OPTS,
      ask: q('Giả sử mảnh vườn mẫu bước đúng vào mùa cặp bìm bịp làm tổ và ấp trứng. Số hồi kêu nghe được ra sao?',
        'Suppose the sample garden enters the season when the coucal pair nests and incubates. How many calls do you hear?'),
      resVi: '~38 hồi', resEn: '~38 calls',
      why: q('Giả sử lên khoảng 38 hồi: vào mùa làm tổ, cặp chim gọi nhau và giữ chỗ dày hơn hẳn.',
        'Suppose ~38 calls: during nesting season the pair calls much more often to guard its space.')
    },
    {
      id: 'shirt-color', label: q('6. Đổi màu áo', '6. Shirt colour'), answer: 1, opts: G1_OPTS,
      ask: q('Giả sử người ngồi trong hiên ghi chép đổi từ áo trắng sang áo đỏ, ngồi yên như cũ. Số hồi kêu nghe được ra sao?',
        'Suppose the person sitting quietly on the porch switches from a white shirt to a red one. How many calls do they hear?'),
      resVi: '~20 hồi', resEn: '~20 calls',
      why: q('Giả sử vẫn khoảng 20 hồi: màu áo của người ngồi yên trong hiên không ảnh hưởng tới chim.',
        'Suppose still ~20 calls: the shirt colour of a quiet listener on the porch changes nothing.')
    }
  ];

  /* ---------- Game 2: What does this clue say? ---------- */
  /* Answers: [0, 2, 2, 1, 1, 0] */
  function drawG2(c, done) {
    var s = rect(16, 14, 224, 146, SKY, LINE, 2, 10);
    if (c.id === 'short-wing') {
      s += coucal(128, 66, 0.92) +
        lab(128, 128, 'chân to', 'strong legs', BLUE);
    } else if (c.id === 'duet-call') {
      s += coucal(80, 68, 0.68) + soundWaves(104, 54, 1, BLUE) +
        coucal(176, 68, 0.68, { flip: true }) + soundWaves(152, 54, -1, ORANGE) +
        lab(128, 128, 'hai giọng', 'two voices', BLUE);
    } else if (c.id === 'sun-wings') {
      s += dot(196, 36, 11, '#facc15', AMBER, 1.8) +
        bush(128, 86, 20) +
        coucal(128, 56, 0.72, { spread: true }) +
        lab(128, 128, 'xoè cánh', 'spread wings', AMBER);
    } else if (c.id === 'snail-shells') {
      s += rect(108, 30, 38, 56, '#78350f', LINE, 1.6, 4) +
        snail(96, 86, 7) + snail(124, 90, 8) + snail(150, 86, 7) +
        lab(128, 128, 'vỏ ốc vỡ', 'snail shells', AMBER);
    } else if (c.id === 'side-door') {
      s += bush(128, 64, 28) +
        nest(128, 60, 18) +
        lab(128, 128, 'cửa hông', 'side door', GREEN);
    } else if (c.id === 'dark-body') {
      s += bush(128, 66, 32, { dark: true }) +
        coucal(128, 64, 0.64) +
        lab(128, 128, 'bụi tối', 'dark bush', SLATE);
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
      id: 'short-wing', label: q('1. Cánh ngắn, chân to', '1. Short wings'), answer: 0,
      ask: q('Bìm bịp có cánh khá ngắn nhưng đôi chân lại to khoẻ, bước dài trên mặt đất. Dấu này nói gì?',
        'A coucal has fairly short wings but big, sturdy legs striding on the ground. What does this show?'),
      opts: [
        q('A. Nó đi bộ và luồn lách giỏi, còn bay đường dài thì yếu', 'A. It walks and slips through brush well, while flying weakly'),
        q('B. Nó chuyên bay cao vượt biển xa để kiếm ăn ở nơi khác', 'B. It flies high across wide seas to hunt far away'),
        q('C. Nó chỉ sống trên ngọn cây cao, hiếm khi đặt chân xuống đất', 'C. It lives only on tall treetops and rarely steps on ground')
      ],
      why: q('Cánh ngắn làm bìm bịp bay chậm và nặng, còn chân to khoẻ giúp nó đi bộ và chuyền cành nhanh trong bụi.',
        'Short wings make it a weak flier, while strong legs help it stride and hop swiftly through brush.')
    },
    {
      id: 'duet-call', label: q('2. Hai giọng nối khớp', '2. Matched duet'), answer: 2,
      ask: q('Sáng sớm nghe hai giọng kêu một trầm một cao nối nhau rất đều và khớp nhịp. Dấu này nói gì?',
        'At dawn two voices—one deep and one higher—link in a tight, even rhythm. What does this show?'),
      opts: [
        q('A. Một con chim đang tập đổi giọng cao thấp khác nhau', 'A. One single bird is practising high and low notes'),
        q('B. Tiếng kêu dội từ mặt mương nước nên nghe thành hai giọng', 'B. One call echoes off the canal to sound like two pitches'),
        q('C. Con trống và con mái trong một cặp đang kêu hoà với nhau', 'C. The male and female of a pair are calling in a duet')
      ],
      why: q('Một cặp bìm bịp hay kêu hoà, con này trầm hơn con kia, hai tiếng nối sát nhau để gọi nhau và giữ chỗ.',
        'A coucal pair often calls in a duet, one deeper than the other, linking notes to stay in touch and guard space.')
    },
    {
      id: 'sun-wings', label: q('3. Xoè cánh sáng sớm', '3. Sunning wings'), answer: 2,
      ask: q('Sáng sớm bìm bịp hay đậu trên ngọn bụi rậm có nắng, xoè rộng hai cánh ra rồi đứng yên. Dấu này nói gì?',
        'At early morning a coucal perches atop a sunny bush, spreads both wings wide, and stays still. What does this show?'),
      opts: [
        q('A. Nó đang lấy đà chuẩn bị bay vút lên cao trên bầu trời', 'A. It is getting ready to soar high into the sky'),
        q('B. Cánh nó bị thương nặng nên không khép lại được nữa', 'B. Its wings are badly hurt and cannot fold back'),
        q('C. Nó đang phơi nắng cho ấm người và làm khô lông ẩm sương', 'C. It is sunning to warm up and dry dew-damp feathers')
      ],
      why: q('Sáng sớm bụi rậm còn đẫm sương đêm, nên bìm bịp lên ngọn bụi xoè cánh phơi nắng cho ấm và khô lông.',
        'Dawn brush is wet with dew, so the coucal climbs onto a sunny bush to warm up and dry its feathers.')
    },
    {
      id: 'snail-shells', label: q('4. Vỏ ốc vỡ dưới gốc', '4. Cracked shells'), answer: 1,
      ask: q('Dưới một gốc cây sát bụi rậm có cả nhúm vỏ ốc bị đập vỡ nằm rải rác. Dấu này nói gì?',
        'Under a tree root beside thick brush lies a scatter of cracked snail shells. What does this show?'),
      opts: [
        q('A. Ốc tự bò lại gốc cây rồi cùng nhau bỏ vỏ đi chỗ khác', 'A. Snails crawled to the root and left their shells behind'),
        q('B. Đó là chỗ bìm bịp hay đem mồi ốc tới mổ vỏ ăn', 'B. That is a spot where a coucal often brings snails to eat'),
        q('C. Nước mương dâng lên cuốn hết vỏ ốc tới đúng một gốc cây', 'C. Rising canal water washed shells to that single tree root')
      ],
      why: q('Ốc là món khoái khẩu của bìm bịp; nó hay tha ốc tới gốc cây kín đáo để mổ vỏ ăn.',
        'Snails are a favourite food; coucals often carry them to a quiet root to crack and eat.')
    },
    {
      id: 'side-door', label: q('5. Tổ tròn cửa hông', '5. Side-door nest'), answer: 1,
      ask: q('Tổ bìm bịp đan bằng cành lá thành khối tròn kín có mái che, chỉ chừa một cửa nhỏ bên hông. Dấu này nói gì?',
        'A coucal nest is woven into a closed dome with a roof and just a small side doorway. What does this show?'),
      opts: [
        q('A. Tổ làm kín để giữ nước mưa bên trong cho chim non uống', 'A. The closed roof traps rainwater inside for chicks to drink'),
        q('B. Mái kín và cửa hông giúp che mưa nắng và giấu trứng đỡ bị thấy', 'B. The dome and side door shelter rain and sun and hide eggs'),
        q('C. Chim đan sai nên bịt mất miệng tổ phía trên đầu', 'C. The bird wove poorly and accidentally closed the top')
      ],
      why: q('Tổ tròn có mái và cửa bên hông giúp che mưa nắng tốt hơn và khó bị kẻ săn mồi nhìn từ trên xuống.',
        'A domed roof with a side opening shields from rain and sun and hides eggs from above.')
    },
    {
      id: 'dark-body', label: q('6. Thân đen trong bụi', '6. Dark in brush'), answer: 0,
      ask: q('Bìm bịp có bộ lông thân đen thẫm, khi đứng im trong lòng bụi rậm tối rất khó nhận ra. Dấu này nói gì?',
        'With its dark black body feathers, a coucal standing still deep in dim brush is hard to spot. What does this show?'),
      opts: [
        q('A. Màu lông tối giúp nó lẫn vào bóng râm bụi rậm để tránh kẻ thù', 'A. Dark feathers help it blend into bush shadows to stay hidden'),
        q('B. Bộ lông đen khiến nó phải đứng ngoài nắng trưa cả ngày', 'B. Black feathers force it to stand in midday sun all day'),
        q('C. Lông nó bị bùn dưới mương dính đen hết từ lúc còn nhỏ', 'C. Canal mud stained all its feathers black when it was young')
      ],
      why: q('Trong lòng bụi rậm râm tối, màu thân đen giúp bìm bịp dễ ẩn mình khi đứng yên rình mồi hay tránh nguy hiểm.',
        'Inside shadowy brush, dark plumage helps the coucal stay hidden while stalking prey or avoiding danger.')
    }
  ];

  var GAMES = [
    { id: 'call-count', task: 'b8bb-t1', name: q('Nghe nhiều hơn hay ít hơn?', 'Do you hear more or fewer calls?'), cases: G1_CASES, draw: drawG1 },
    { id: 'clues', task: 'b8bb-t2', name: q('Dấu này nói gì?', 'What does this clue say?'), cases: G2_CASES, draw: drawG2 }
  ];
  var NEED = 4;

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, idx = 0, done = {}, lock = {}, right = [{}, {}];
    var modeBtns = [], caseBtns = [], pickBtns = [];
    var pic = KL.svg.create(400, 246, {
      alt: q('Hình mảnh vườn bìm bịp hoặc dấu hiệu ngoài tự nhiên cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Coucal garden or field clue picture for the chosen case. Result shows only after guessing.')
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
    draw: { path: path, rect: rect, dot: dot, coucal: coucal, bush: bush, soundWaves: soundWaves, nest: nest, snail: snail }
  };

  mount.model = model;
  KL.registerWidget('b8-coucal/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
