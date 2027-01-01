/* Widget for c8-rainbow-pan: (1) whether the oxide layer on a supposed lab steel piece
 * (clean stainless steel heated at 300 °C for 10 minutes in air) is thinner, about the same,
 * or thicker after one change: labelling the clamp, heating only 2 minutes, surrounding with
 * argon gas (very little oxygen), heating to 450 °C, heating for 60 minutes, changing timer colour;
 * (2) sorting six colour changes into A = oxide layer thickens, B = light only (no new substance),
 * C = acid thins the oxide: steel weld turning blue-purple, vinegar fading gold on a steel ladle,
 * lemon juice brightening a dull coin, rainbow soap bubbles, oil sheen on a rain puddle, steel
 * exhaust pipe turning gold after long use.
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|cm²|°C|%|phút|lượt|vết|món|cái|miếng|mức|câu|vòng|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|cm²|°C|%|minutes?|min|wipes?|scratches|items?|pots?|pieces?|levels?|cases?|rings?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SILVER = '#cbd5e1', STEEL = '#94a3b8', OXIDE_FILL = '#e0f2fe', OXIDE_STROKE = '#7dd3fc',
    GOLD = '#facc15', PURPLE = '#7e22ce', CR_COL = '#6b21a8', BLUE = '#2563eb',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c', VINEGAR = '#fef08a', SKY = '#f0f9ff';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }

  /** Silver stainless-steel pot (side view) with two handles and dark-grey outline. */
  function steelPot(cx, cy, s) {
    var k = s || 1, w = 86 * k, h = 44 * k, x = cx - w / 2, y = cy - h / 2;
    return path('M' + r1(x) + ',' + r1(y + 10 * k) + ' Q' + r1(x - 14 * k) + ',' + r1(y + 18 * k) + ' ' + r1(x) + ',' + r1(y + 26 * k), LINE, r1(3 * k)) +
      path('M' + r1(x + w) + ',' + r1(y + 10 * k) + ' Q' + r1(x + w + 14 * k) + ',' + r1(y + 18 * k) + ' ' + r1(x + w) + ',' + r1(y + 26 * k), LINE, r1(3 * k)) +
      rect(x, y, w, h, SILVER, LINE, r1(2 * k), r1(6 * k)) +
      oval(cx, y, w / 2, 7 * k, '#e2e8f0', LINE, r1(1.8 * k));
  }

  /** Bottom view of circular steel pan, optionally with gold/purple/blue rainbow rings. */
  function panBottom(cx, cy, r, rainbow) {
    var out = dot(cx, cy, r, SILVER, LINE) +
      path('M' + r1(cx - r - 14) + ',' + r1(cy - 8) + ' H' + r1(cx - r) + ' M' + r1(cx - r - 14) + ',' + r1(cy + 8) + ' H' + r1(cx - r), LINE, 3) +
      path('M' + r1(cx + r) + ',' + r1(cy - 8) + ' H' + r1(cx + r + 14) + ' M' + r1(cx + r) + ',' + r1(cy + 8) + ' H' + r1(cx + r + 14), LINE, 3);
    if (rainbow) {
      out += dot(cx, cy, r * 0.78, GOLD, null) +
        dot(cx, cy, r * 0.56, PURPLE, null) +
        dot(cx, cy, r * 0.34, BLUE, null);
    }
    return out;
  }

  /** Cross-section: translucent pale-blue oxide strip on grey steel strip. */
  function oxideStrip(x, y, w, oxH, steelH) {
    var sh = steelH || 28;
    return rect(x, y, w, oxH, OXIDE_FILL, OXIDE_STROKE, 2, 3) +
      rect(x, y + oxH, w, sh, STEEL, LINE, 1.8, 3);
  }

  /** Pair of touching red dots representing an O₂ molecule. */
  function o2Pair(cx, cy, r) {
    var rad = r || 5;
    return dot(cx - rad * 0.85, cy, rad, RED, LINE) + dot(cx + rad * 0.85, cy, rad, RED, LINE);
  }

  /** Dark-purple dot representing a chromium atom. */
  function crDot(cx, cy, r) {
    return dot(cx, cy, r || 6, CR_COL, LINE);
  }

  /** Pale-yellow vinegar bottle with white label. */
  function vinegarBottle(x, y, s) {
    var k = s || 1;
    return rect(x + 8 * k, y, 10 * k, 12 * k, '#e2e8f0', LINE, 1.4, 2) +
      rect(x, y + 12 * k, 26 * k, 40 * k, VINEGAR, LINE, 1.6, 5) +
      rect(x + 4 * k, y + 22 * k, 18 * k, 14 * k, '#ffffff', SLATE, 1.2, 2);
  }

  /** Blue flame drop. */
  function flameDrop(cx, cy, s) {
    var k = s || 1;
    return '<path d="M' + r1(cx) + ',' + r1(cy - 14 * k) +
      ' Q' + r1(cx + 10 * k) + ',' + r1(cy) + ' ' + r1(cx) + ',' + r1(cy + 10 * k) +
      ' Q' + r1(cx - 10 * k) + ',' + r1(cy) + ' ' + r1(cx) + ',' + r1(cy - 14 * k) +
      ' Z" fill="' + BLUE + '" stroke="' + LINE + '" stroke-width="1.2"/>';
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Is the oxide layer thinner or thicker? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var THICK_OPTS = [
    q('Mỏng hơn', 'Thinner'),
    q('Gần như vẫn thế', 'About the same'),
    q('Dày hơn', 'Thicker')
  ];
  function tCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'thick', kind: kind, tag: tag, keys: [0, 1, 2], opts: THICK_OPTS, answer: answer, ask: ask, why: why };
  }
  var THICK_CASES = [
    tCase('v1', 'clampLabel', q('dán nhãn cái kẹp', 'label the clamp'), 1,
      q('Giả sử ở phòng thử nghiệm, miếng inox mẫu được nung ở 300 °C trong 10 phút ngoài không khí. Người ta dán thêm nhãn tên lên cái kẹp giữ thép. Lớp oxide ra sao?',
        'Suppose a lab heats a clean steel piece at 300 °C for 10 minutes in air. Workers stick a name label on the clamp holding it. How is the oxide layer?'),
      q('Nhãn tên trên cái kẹp không đổi độ nóng, thời gian hay lượng oxygen, nên lớp oxide gần như vẫn thế.',
        'A clamp label changes neither heat, time, nor oxygen, so the oxide layer stays about the same.')),
    tCase('v2', 'shortTime', q('chỉ nung 2 phút', 'heat only 2 min'), 0,
      q('Giả sử vẫn nung miếng inox ở 300 °C ngoài không khí, nhưng chỉ nung 2 phút thay vì 10 phút. Lớp oxide ra sao?',
        'Suppose the steel piece is still heated at 300 °C in air, but for only 2 minutes instead of 10 minutes. How is the oxide layer?'),
      q('Thời gian nung ngắn hơn nhiều nên oxygen kịp phản ứng ít hơn, lớp oxide mỏng hơn.',
        'A much shorter heating time gives oxygen less time to react, so the oxide layer is thinner.')),
    tCase('v3', 'argonGas', q('bơm khí argon', 'argon, little O₂'), 0,
      q('Giả sử vẫn nung ở 300 °C trong 10 phút, nhưng bơm khí argon quanh miếng thép nên oxygen còn rất ít. Lớp oxide ra sao?',
        'Suppose heating stays at 300 °C for 10 minutes, but argon gas surrounds the steel so very little oxygen remains. How is the oxide layer?'),
      q('Có rất ít oxygen quanh miếng thép nên ít phản ứng tạo oxide hơn, lớp oxide mỏng hơn.',
        'With very little oxygen around the steel, far less oxide forms, so the layer is thinner.')),
    tCase('v4', 'hotter450', q('nung tới 450 °C', 'heat to 450 °C'), 2,
      q('Giả sử vẫn nung 10 phút ngoài không khí, nhưng tăng nhiệt độ lò lên tới 450 °C. Lớp oxide ra sao?',
        'Suppose heating stays at 10 minutes in air, but the lab furnace is raised to 450 °C. How is the oxide layer?'),
      q('Nóng hơn nhiều làm oxygen phản ứng với kim loại mạnh hơn, nên lớp oxide dày hơn.',
        'Higher heat drives oxygen to react faster with the metal, making the oxide layer thicker.')),
    tCase('v5', 'longTime', q('nung liền 60 phút', 'heat for 60 min'), 2,
      q('Giả sử vẫn nung ở 300 °C ngoài không khí, nhưng nung liền 60 phút thay vì 10 phút. Lớp oxide ra sao?',
        'Suppose heating stays at 300 °C in air, but continues for 60 minutes instead of 10 minutes. How is the oxide layer?'),
      q('Nung lâu hơn nhiều giúp oxygen phản ứng thêm với kim loại, nên lớp oxide dày hơn.',
        'Heating much longer lets oxygen react with more metal, making the oxide layer thicker.')),
    tCase('v6', 'timerColor', q('đổi màu đồng hồ', 'swap timer colour'), 1,
      q('Giả sử vẫn nung ở 300 °C trong 10 phút ngoài không khí, chỉ đổi cái đồng hồ bấm giờ sang màu khác. Lớp oxide ra sao?',
        'Suppose heating stays at 300 °C for 10 minutes in air, and only the stopwatch colour is changed. How is the oxide layer?'),
      q('Màu đồng hồ không đổi độ nóng, thời gian hay oxygen, nên lớp oxide gần như vẫn thế.',
        'The stopwatch colour changes neither heat, time, nor oxygen, so the oxide layer stays about the same.'))
  ];

  /* ---------- Game 2: What caused the colour change? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var CAUSE_OPTS = [
    q('A: lớp oxide dày thêm', 'A: oxide layer thickens'),
    q('B: chỉ do ánh sáng, không có chất mới', 'B: light only, no new substance'),
    q('C: acid làm lớp oxide mỏng đi', 'C: acid thins the oxide')
  ];
  var CAUSE_ROWS = [
    q('oxide dày', 'oxide grows'),
    q('ánh sáng', 'light only'),
    q('acid mỏng', 'acid thins')
  ];
  function cCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'cause', kind: kind, tag: tag, keys: [0, 1, 2], opts: CAUSE_OPTS, answer: answer, ask: ask, why: why };
  }
  var CAUSE_CASES = [
    cCase('h1', 'steelWeld', q('mối hàn inox xanh', 'blue steel weld'), 0,
      q('Thợ hàn nóng một khung inox ngoài không khí; ngay chỗ mối hàn ngả màu xanh tím. Chuyện gì xảy ra?',
        'A welder heats a stainless-steel frame in air; the weld turns blue-purple. What happened?'),
      q('Chỗ hàn rất nóng gặp oxygen nên lớp oxide dày thêm, hiện ra màu xanh tím (Ý A).',
        'High weld heat in air thickened the oxide layer, showing blue-purple (Choice A).')),
    cCase('h2', 'vinegarLadle', q('giấm quệt vá inox', 'vinegar on ladle'), 2,
      q('Một cái vá inox có vệt vàng; quệt khăn thấm giấm lên thì vệt vàng nhạt dần rồi biến mất. Chuyện gì xảy ra?',
        'A stainless-steel ladle has a gold patch; wiping with vinegar fades it away. What happened?'),
      q('Acid trong giấm tác dụng làm lớp oxide dày thêm trên vá mỏng đi nên hết màu (Ý C).',
        'Acid in vinegar thinned the thicker oxide layer on the ladle so the colour faded (Choice C).')),
    cCase('h3', 'lemonCoin', q('chanh lau đồng xu', 'lemon on coin'), 2,
      q('Chà nước chanh lên đồng xu bị xỉn lớp oxide tối màu, lát sau đồng xu sáng bóng trở lại. Chuyện gì xảy ra?',
        'Rubbing lemon juice onto a dull, oxide-coated coin makes it bright again. What happened?'),
      q('Acid trong nước chanh tác dụng làm lớp oxide xỉn trên đồng xu mỏng đi (Ý C).',
        'Acid in lemon juice reacted with and thinned the dull oxide layer on the coin (Choice C).')),
    cCase('h4', 'soapBubble', q('bong bóng xà bông', 'soap bubble'), 1,
      q('Một cái bong bóng xà bông bay ngoài nắng óng ánh đủ màu vàng, tím, xanh rồi vỡ tan. Chuyện gì xảy ra?',
        'A soap bubble floats in sunlight shimmering gold, purple, and blue. What happened?'),
      q('Màng xà bông rất mỏng làm ánh sáng dội lại trộn nhau ra màu, không có chất mới tạo thành (Ý B).',
        'Light bouncing off the thin soap film mixes into colours with no new substance formed (Choice B).')),
    cCase('h5', 'oilPuddle', q('vệt dầu trên vũng nước', 'oil on puddle'), 1,
      q('Vài giọt dầu loang thành màng rất mỏng trên vũng nước mưa, nhìn nghiêng thấy ánh cầu vồng. Chuyện gì xảy ra?',
        'A thin film of oil spreads on a rain puddle and shows rainbow colours at an angle. What happened?'),
      q('Ánh sáng dội từ hai mặt màng dầu mỏng trộn nhau ra màu, không có phản ứng tạo chất mới (Ý B).',
        'Light bouncing from both sides of the thin oil film mixes into colours with no new substance (Choice B).')),
    cCase('h6', 'exhaustPipe', q('cổ ống pô ngả vàng', 'gold exhaust pipe'), 0,
      q('Cổ ống pô xe máy bằng inox chạy lâu ngày rất nóng, dần dần ngả sang màu vàng rơm. Chuyện gì xảy ra?',
        'A stainless-steel motorbike exhaust pipe gets very hot over time and turns straw gold. What happened?'),
      q('Ống pô nóng lâu trong không khí làm lớp oxide trên inox dày thêm nên ngả vàng (Ý A).',
        'Long heating in air thickened the oxide layer on the steel pipe, turning it gold (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'thick', task: 'c8cp-t1',
      name: q('Lớp oxide mỏng hơn hay dày hơn?', 'Is the oxide layer thinner or thicker?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ ở miếng inox mẫu (nung 300 °C, 10 phút, ngoài không khí). Con đoán lớp oxide mỏng hơn, vẫn thế hay dày hơn.',
        'Each case changes one thing on a supposed lab steel piece (300 °C, 10 minutes, in air). Guess if the oxide layer is thinner, about the same, or thicker.'),
      cases: THICK_CASES
    },
    {
      id: 'cause', task: 'c8cp-t2',
      name: q('Màu đổi vì chuyện gì?', 'What caused the colour change?'),
      rule: q('Xem từng trường hợp đổi màu rồi chọn đúng nguyên nhân: A lớp oxide dày thêm, B chỉ do ánh sáng, hay C acid làm lớp oxide mỏng đi.',
        'Look at each colour change and pick: A oxide layer thickens, B light only, or C acid thins the oxide.'),
      cases: CAUSE_CASES
    }
  ];

  var NEED = 4;

  function drawThickEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, never the result */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'clampLabel') {
      s += rect(46, 86, 108, 22, SILVER, LINE, 1.8, 4) +
        path('M32,97 H46 M154,97 H168', LINE, 4) +
        rect(24, 60, 26, 18, '#fef3c7', ORANGE, 1.6, 3) +
        flameDrop(100, 134, 0.9);
    } else if (kind === 'shortTime') {
      s += rect(44, 102, 112, 18, SILVER, LINE, 1.8, 4) +
        dot(100, 58, 24, '#ffffff', LINE) +
        path('M100,58 L100,40 M100,58 L112,50', BLUE, 2.6, ' stroke-linecap="round"') +
        flameDrop(100, 138, 0.85);
    } else if (kind === 'argonGas') {
      s += rect(34, 34, 132, 110, '#e2e8f0', SLATE, 2, 10) +
        rect(54, 86, 92, 20, SILVER, LINE, 1.8, 4) +
        dot(52, 56, 6, '#94a3b8', LINE) + dot(100, 52, 6, '#94a3b8', LINE) + dot(146, 58, 6, '#94a3b8', LINE) +
        flameDrop(100, 128, 0.75);
    } else if (kind === 'hotter450') {
      s += rect(44, 72, 112, 20, SILVER, LINE, 1.8, 4) +
        flameDrop(68, 126, 1.1) + flameDrop(100, 122, 1.25) + flameDrop(132, 126, 1.1);
    } else if (kind === 'longTime') {
      s += rect(44, 102, 112, 18, SILVER, LINE, 1.8, 4) +
        dot(100, 58, 24, '#ffffff', LINE) +
        path('M100,36 A22,22 0 1,1 98,36', ORANGE, 4, ' stroke-linecap="round"') +
        flameDrop(100, 138, 0.85);
    } else if (kind === 'timerColor') {
      s += rect(44, 104, 112, 18, SILVER, LINE, 1.8, 4) +
        dot(72, 56, 18, '#fef08a', LINE) +
        dot(128, 56, 18, '#bfdbfe', LINE) +
        KL.svg.arrow(93, 56, 107, 56, LINE, 2.5) +
        flameDrop(100, 138, 0.85);
    }
    return s;
  }

  function drawThickResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 2 ? '#fefce8' : ans === 0 ? '#f0f9ff' : '#ffffff';
    var bd = ans === 2 ? ORANGE : ans === 0 ? BLUE : LINE;
    var oxH = ans === 2 ? 36 : ans === 0 ? 8 : 18;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      '<g class="badge" data-ans="' + ans + '">' +
      oxideStrip(240, 116 - oxH, 102, oxH, 30);
    if (ans === 2) {
      s += KL.svg.arrow(358, 114, 358, 54, ORANGE, 4.5);
    } else if (ans === 1) {
      s += path('M346,78 H372 M346,92 H372', BLUE, 4, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(358, 54, 358, 114, BLUE, 4.5);
    }
    return s + '</g></g>';
  }

  function drawCauseEvent(kind) {
    /* Left panel x=16..184, y=18..166 */
    var s = rect(16, 18, 168, 148, SKY, LINE, 2, 10);
    if (kind === 'steelWeld') {
      s += rect(30, 84, 140, 26, SILVER, LINE, 1.8, 4) +
        rect(86, 84, 28, 26, PURPLE, BLUE, 2, 3) +
        path('M100,48 L100,76 M84,56 L94,76 M116,56 L106,76', ORANGE, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'vinegarLadle') {
      s += path('M40,66 L106,124', LINE, 5, ' stroke-linecap="round"') +
        dot(118, 128, 22, SILVER, LINE) + dot(118, 128, 12, GOLD, null) +
        vinegarBottle(134, 36, 0.85);
    } else if (kind === 'lemonCoin') {
      s += dot(78, 114, 26, '#d97706', LINE) +
        dot(78, 114, 18, '#fde047', '#b45309') +
        oval(134, 62, 22, 16, '#fef08a', '#ca8a04', 2) +
        dot(114, 84, 3.5, '#facc15');
    } else if (kind === 'soapBubble') {
      s += dot(100, 92, 42, '#e0f2fe', BLUE) +
        path('M70,76 Q100,52 130,76', GOLD, 4, ' stroke-linecap="round"') +
        path('M72,110 Q100,130 128,110', PURPLE, 4, ' stroke-linecap="round"');
    } else if (kind === 'oilPuddle') {
      s += oval(100, 104, 64, 32, '#bae6fd', BLUE, 2) +
        oval(100, 104, 44, 20, GOLD, PURPLE, 3) +
        oval(100, 104, 22, 10, '#c084fc', BLUE, 2);
    } else if (kind === 'exhaustPipe') {
      s += path('M36,136 Q42,66 106,66 H162', SILVER, 18, ' stroke-linecap="round"') +
        path('M36,136 Q42,66 106,66 H162', LINE, 2, ' stroke-linecap="round"') +
        path('M44,108 Q54,70 100,66', GOLD, 12, ' stroke-linecap="round"');
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'thick') {
      s += drawThickEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, BLUE, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawThickResult(c.answer);
      }
      s += KL.svg.t(200, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    /* Game 2: left scene + right 3 category rows A / B / C (no rect or path near text) */
    s += drawCauseEvent(c.kind);
    CAUSE_ROWS.forEach(function (label, i) {
      var y = 18 + i * 52, isAns = i === c.answer, p = 'ABC'[i] + ': ';
      var txt = KL.svg.t(276, y + 30, p + label.vi, p + label.en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
      s += done && isAns ? '<g class="best">' + txt + '</g>' : txt;
    });
    if (done) {
      s += '<g class="found">' + CAUSE_ROWS.map(function (_, i) {
        var yc = 40 + i * 52;
        return i === c.answer ? checkMark(378, yc) : crossMark(378, yc, 6);
      }).join('') + '</g>';
    }
    s += KL.svg.t(200, 210, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-rainbow-pan-w', '.c8cp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8cp .wk-seg{flex-wrap:wrap}.c8cp .wk-seg button{min-height:46px;min-width:48px}.c8cp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8cp'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
        var right = i === c.answer;
        st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
        if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, THICK_CASES: THICK_CASES, CAUSE_CASES: CAUSE_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      steelPot: steelPot, panBottom: panBottom, oxideStrip: oxideStrip,
      o2Pair: o2Pair, crDot: crDot, vinegarBottle: vinegarBottle, flameDrop: flameDrop,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-rainbow-pan/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
