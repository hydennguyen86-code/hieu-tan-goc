/* Widget for b8-water-mimosa: (1) whether a supposed 20 cm water mimosa stem with a full white
 * spongy float in a freshwater basin (resting 1 cm above the water) floats higher, stays about
 * the same, or floats lower after one change: bruised stem with half the air chambers flooded,
 * dissolving lots of salt into the basin, washing heavy mud off the roots, switching from a green
 * plastic basin to a red plastic basin of the same size, having a different person drop it the
 * same way, tying on a small pebble; (2) reading six real-world clues on water mimosa (air
 * bubbles rising when squeezing the white sponge underwater, leaflets folding on a light touch,
 * tiny pink root nodules, root tufts at every stem node, flat pod with a row of bean-like seeds,
 * two new shoots sprouting near a cut tip).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|ha|kg|g|giờ|ngày|tuần|tháng|câu|khúc|lứa|ao|mương|chậu|cây|ngọn|viên)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|ha|kg|g|hours?|days?|weeks?|months?|cases?|stems?|cuts?|ponds?|ditches|pots?|plants?|shoots?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', LEAF = '#22c55e', LIME = '#84cc16',
    SOIL = '#a16207', SOIL_LIGHT = '#d6b38c', ROOT = '#78350f',
    FLOAT = '#ffffff', FLOAT_LINE = '#94a3b8',
    PINK = '#f472b6', RED = '#dc2626', AMBER = '#d97706', YELLOW = '#facc15';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + tr + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '" stroke-linejoin="round"' : '') + '/>';
  }

  /** Compound leaf tuft of water mimosa rising from (x, y). opts: { folded, yellow, s } */
  function mimosaLeaf(x, y, opts) {
    var o = opts || {}, k = o.s || 1;
    var col = o.yellow ? '#ca8a04' : LEAF;
    var out = path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x) + ',' + r1(y - 18 * k), GREEN, r1(2 * k), ' stroke-linecap="round"');
    if (o.folded) {
      out += oval(x - 2 * k, y - 13 * k, 2.2 * k, 6 * k, col, GREEN, -10) +
        oval(x + 2 * k, y - 13 * k, 2.2 * k, 6 * k, col, GREEN, 10);
      return out;
    }
    /* Two opposite leaflet branches with small paired leaflets */
    out += path('M' + r1(x) + ',' + r1(y - 14 * k) + ' L' + r1(x - 14 * k) + ',' + r1(y - 22 * k) +
      ' M' + r1(x) + ',' + r1(y - 14 * k) + ' L' + r1(x + 14 * k) + ',' + r1(y - 22 * k), GREEN, r1(1.4 * k));
    [-1, 1].forEach(function (d) {
      [0.4, 0.72, 1].forEach(function (u) {
        var lx = x + d * 13 * u * k, ly = y - (14 + 8 * u) * k;
        out += oval(lx, ly - 2.2 * k, 3.2 * k, 1.5 * k, col, GREEN, d * 25) +
          oval(lx, ly + 2.2 * k, 3.2 * k, 1.5 * k, col, GREEN, -d * 25);
      });
    });
    return out;
  }

  /** Hanging brown root tuft at node (x, y). opts: { s, nodules, mud } */
  function rootTuft(x, y, opts) {
    var o = opts || {}, k = o.s || 1, out = '';
    [-7, -2, 3, 7].forEach(function (dx, i) {
      var len = (16 + (i % 2) * 5) * k;
      out += path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + dx * 0.6 * k) + ',' + r1(y + len * 0.5) + ' ' + r1(x + dx * k) + ',' + r1(y + len),
        ROOT, r1(1.4 * k), ' stroke-linecap="round"');
    });
    if (o.nodules) {
      out += dot(x - 4 * k, y + 9 * k, 2.6 * k, PINK, ROOT) +
        dot(x + 3 * k, y + 13 * k, 2.6 * k, PINK, ROOT) +
        dot(x - 1 * k, y + 17 * k, 2.4 * k, PINK, ROOT);
    }
    if (o.mud) {
      out += oval(x, y + 15 * k, 10 * k, 7 * k, SOIL, ROOT);
    }
    return out;
  }

  /** Horizontal water mimosa stem from x1 to x2 at y.
   *  opts: { floatOn, bruised, leaves, roots, nodules, mud, pebble, yellow, folded } */
  function mimosaStem(x1, x2, y, opts) {
    var o = opts || {}, out = '', mid = (x1 + x2) / 2, len = x2 - x1;
    var n1 = x1 + len * 0.28, n2 = x1 + len * 0.72;
    if (o.roots !== false) {
      out += rootTuft(n1, y + 5, { s: o.s || 0.9, nodules: o.nodules, mud: o.mud }) +
        rootTuft(n2, y + 5, { s: o.s || 0.9, nodules: o.nodules });
    }
    if (o.pebble) {
      out += path('M' + r1(mid) + ',' + r1(y + 6) + ' V' + r1(y + 22), SLATE, 1.5) +
        oval(mid, y + 25, 7, 5, '#64748b', INK);
    }
    /* White spongy float wrapping stem */
    if (o.floatOn !== false) {
      var fx = x1 + 6, fw = len - 12;
      out += rect(fx, y - 9, fw, 18, FLOAT, FLOAT_LINE, 1.6, 8);
      if (o.bruised) {
        /* Half chambers flooded (blue tint inside right half) */
        out += rect(mid, y - 8, fw / 2 - 1, 16, '#93c5fd', FLOAT_LINE, 1, 6);
      }
      /* Spongy pore dots */
      for (var px = fx + 8; px < fx + fw - 6; px += 12) {
        out += dot(px, y - 3, 1.3, FLOAT_LINE) + dot(px + 4, y + 3, 1.3, FLOAT_LINE);
      }
    }
    /* Green horizontal stem tube */
    out += rect(x1, y - 4, len, 8, o.yellow ? '#ca8a04' : GREEN, LINE, 1.3, 4);
    /* Leaves rising from nodes */
    if (o.leaves !== false) {
      out += mimosaLeaf(n1, y - 4, { s: o.s || 0.85, yellow: o.yellow, folded: o.folded }) +
        mimosaLeaf(n2, y - 4, { s: o.s || 0.85, yellow: o.yellow, folded: o.folded });
    }
    return out;
  }

  function waterBox(x, y, w, h) {
    return rect(x, y, w, h, WATER, null, 0, 4) +
      path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SURF, 2.2) +
      path('M' + r1(x + 12) + ',' + r1(y + h * 0.55) + ' Q' + r1(x + w * 0.35) + ',' + r1(y + h * 0.42) + ' ' + r1(x + w * 0.65) + ',' + r1(y + h * 0.55),
        SURF, 1.5, ' stroke-linecap="round"');
  }

  function basin(x, y, w, h, color) {
    var col = color || '#16a34a';
    return waterBox(x + 5, y + 18, w - 10, h - 22) +
      path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 5) + ',' + r1(y + h) + ' H' + r1(x + w - 5) + ' L' + r1(x + w) + ',' + r1(y),
        col, 4, ' stroke-linejoin="round" stroke-linecap="round"');
  }

  function bubbles(x, y, count) {
    var out = '', n = count || 4;
    for (var i = 0; i < n; i++) {
      out += dot(x + (i % 2 ? 5 : -4) + i * 2, y - i * 8, 2.6 + (i % 2) * 0.8, FLOAT, SURF);
    }
    return out;
  }

  function soilBank(x, y, w, h) {
    return rect(x, y, w, h, SOIL_LIGHT, SOIL, 1.8, 4);
  }

  function sunIcon(cx, cy, r) {
    var out = dot(cx, cy, r, YELLOW, AMBER);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      out += path('M' + r1(cx + Math.cos(a) * (r + 2)) + ',' + r1(cy + Math.sin(a) * (r + 2)) +
        ' L' + r1(cx + Math.cos(a) * (r + 6)) + ',' + r1(cy + Math.sin(a) * (r + 6)), AMBER, 1.6, ' stroke-linecap="round"');
    }
    return out;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Float higher or lower? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var FLOAT_OPTS = [
    q('Nổi cao hơn', 'Floats higher'),
    q('Gần như vẫn thế', 'Stays about same'),
    q('Nổi thấp hơn', 'Floats lower')
  ];
  function fCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'float', kind: kind, tag: tag, keys: [0, 1, 2], opts: FLOAT_OPTS, answer: answer, ask: ask, why: why };
  }
  var FLOAT_CASES = [
    fCase('f1', 'bruised', q('bị dập, nửa khoang ngập', 'bruised, half flooded'), 2,
      q('Giả sử khúc rau mẫu dài 20 cm có áo xốp nguyên trong chậu nước ngọt, nhô lên 1 cm. Nếu chọn khúc bị dập làm một nửa số khoang đã ngập nước thì nó nổi ra sao?',
        'Suppose the 20 cm sample stem with an intact white float rests 1 cm above freshwater. If a bruised stem has half its air chambers flooded, how does it float?'),
      q('Nước thay chỗ không khí trong các khoang bị dập làm khúc rau nặng hơn và ít khí nâng hơn, nên nó nổi thấp hơn.',
        'Water replaces air in the flooded chambers, making the stem heavier with less lift, so it floats lower.')),
    fCase('f2', 'saltWater', q('pha nhiều muối vô chậu', 'lots of salt added'), 0,
      q('Giả sử khúc rau mẫu dài 20 cm áo xốp nguyên đang nổi trong chậu nước ngọt. Nếu pha thật nhiều muối tan vào chậu nước rồi thả lại khúc rau ấy thì nó nổi ra sao?',
        'Suppose the 20 cm intact sample stem floats in freshwater. If you dissolve lots of salt into the basin and put the same stem back, how does it float?'),
      q('Nước muối có khối lượng riêng lớn hơn nước ngọt nên đẩy khúc rau lên mạnh hơn, làm khúc rau nổi cao hơn.',
        'Saltwater is denser than freshwater and pushes up harder on the stem, so it floats higher.')),
    fCase('f3', 'washMud', q('rửa sạch bùn nặng ở rễ', 'heavy mud washed off'), 0,
      q('Giả sử khúc rau mẫu dài 20 cm ban đầu có cục bùn nặng dính ở chùm rễ. Sau khi rửa sạch cục bùn đó rồi thả lại vào chậu nước ngọt, khúc rau nổi ra sao?',
        'Suppose the 20 cm sample stem starts with a heavy clump of mud stuck to its roots. After washing all the mud off and returning it to freshwater, how does it float?'),
      q('Bỏ cục bùn nặng làm tổng khối lượng của khúc rau giảm đi trong khi lớp xốp giữ nguyên, nên khúc rau nổi cao hơn.',
        'Removing the heavy mud lowers the stem’s total weight while the float stays intact, so it floats higher.')),
    fCase('f4', 'redBasin', q('đổi chậu đỏ cùng cỡ', 'red basin, same size'), 1,
      q('Giả sử khúc rau mẫu dài 20 cm đang nổi trong chậu nhựa xanh. Đổ đúng nước ngọt đó sang chậu nhựa đỏ cùng cỡ rồi thả khúc rau vào, nó nổi ra sao?',
        'Suppose the 20 cm sample stem floats in a green plastic basin. Pouring the same freshwater into a red plastic basin of the same size, how does the stem float?'),
      q('Màu của chậu nhựa không làm đổi nước hay khúc rau, nên độ nổi của khúc rau gần như vẫn thế.',
        'The basin’s colour changes neither the water nor the stem, so the stem floats about the same.')),
    fCase('f5', 'otherDrop', q('đổi người thả cùng cách', 'other person drops it'), 1,
      q('Giả sử khúc rau mẫu dài 20 cm được bạn khác đặt nhẹ lên mặt nước trong cùng chậu nước ngọt, giống hệt cách thả ban đầu. Khúc rau nổi ra sao?',
        'Suppose a different person gently sets the same 20 cm sample stem on the same freshwater in the exact same way. How does it float?'),
      q('Đổi người thả nhưng giữ nguyên khúc rau, nước và cách đặt nhẹ không đổi lực đẩy, nên khúc rau nổi gần như vẫn thế.',
        'Changing who drops it while keeping the same stem, water and gentle release changes no forces, so it floats about the same.')),
    fCase('f6', 'pebble', q('buộc thêm một viên sỏi nhỏ', 'small pebble tied on'), 2,
      q('Giả sử khúc rau mẫu dài 20 cm áo xốp nguyên đang nổi trong chậu nước ngọt. Nếu buộc thêm một viên sỏi nhỏ vào thân rồi thả lại thì nó nổi ra sao?',
        'Suppose the 20 cm intact sample stem floats in freshwater. If you tie a small pebble onto the stem and set it back, how does it float?'),
      q('Viên sỏi làm tăng khối lượng kéo xuống trong khi thể tích lớp xốp không tăng thêm, nên khúc rau nổi thấp hơn.',
        'The pebble adds downward weight without adding more air-filled float, so the stem floats lower.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['airIn', q('trong mô có khí', 'air in tissue')],
      ['soapIn', q('tiết xà phòng', 'makes soap')],
      ['hotWater', q('nước đang sôi', 'boiling water')]
    ], 0,
      q('Bóp nhẹ miếng xốp trắng của rau nhút ở dưới nước thấy nhiều bọt nhỏ sủi lên mặt nước. Dấu này nói gì?',
        'Gently squeezing a piece of water mimosa’s white sponge underwater sends tiny bubbles rising to the surface. What does this clue say?'),
      q('Bọt khí thoát ra khi bóp chứng tỏ bên trong lớp mô xốp trắng có chứa không khí (Ý A).',
        'Bubbles escaping when squeezed show that air is trapped inside the white spongy tissue (Choice A).')),
    cCase('u2', [
      ['leafDry', q('lá sắp héo khô', 'leaf is drying')],
      ['bugBite', q('sâu vừa cắn lá', 'a bug bit it')],
      ['waterShift', q('nước gốc lá dời', 'water shifts')]
    ], 2,
      q('Chạm tay thật nhẹ vào lá rau nhút thì các lá chét khép gọn lại, lát sau lại xoè ra bình thường. Dấu này nói gì?',
        'A light touch makes water mimosa leaflets fold neatly together, and later they open again. What does this clue say?'),
      q('Khi bị đụng nhẹ, nước trong tế bào ở gốc lá dời chỗ làm lá khép lại; lúc sau nước trở lại thì lá xoè ra (Ý C).',
        'On a light touch, water shifts out of cells at the leaflet base so it folds; later water returns and it reopens (Choice C).')),
    cCase('u3', [
      ['mudBall', q('hạt bùn dính rễ', 'mud on root')],
      ['tinyFlower', q('nụ hoa dưới rễ', 'flower on root')],
      ['noduleBac', q('vi khuẩn ở nốt', 'nodule germs')]
    ], 2,
      q('Nhìn kĩ chùm rễ rau nhút thấy có những nốt tròn nhỏ màu hồng bám trên rễ. Dấu này nói gì?',
        'Looking closely at water mimosa roots reveals tiny round pink nodules attached along them. What does this clue say?'),
      q('Những nốt tròn màu hồng đó là nơi vi khuẩn sống chung với cây rau nhút (Ý C).',
        'Those tiny pink round nodules are where bacteria live together with the water mimosa plant (Choice C).')),
    cCase('u4', [
      ['rootOld', q('cây đã sắp già', 'plant is dying')],
      ['cutGrow', q('cắt mọc cây mới', 'cut stem grows')],
      ['onlyLeaf', q('rễ chỉ giữ lá', 'roots hold leaf')]
    ], 1,
      q('Trên dây rau nhút bò mặt nước, mỗi đốt thân đều mọc sẵn một chùm rễ tơ. Dấu này nói gì?',
        'Along a floating water mimosa stem, every node already carries its own tuft of roots. What does this clue say?'),
      q('Vì mỗi đốt đã có sẵn rễ và mầm, một đoạn thân cắt ra cắm xuống bùn có thể mọc thành cây mới (Ý B).',
        'Because each node already has roots and buds, a cut piece of stem can grow into a new plant (Choice B).')),
    cCase('u5', [
      ['waterFruit', q('quả đầy nước', 'pod of water')],
      ['beanFam', q('cùng họ đậu', 'bean family')],
      ['grassFam', q('cùng họ lúa', 'rice family')]
    ], 1,
      q('Quả rau nhút dẹt, chẻ ra thấy một hàng hạt xếp thẳng giống hệt quả đậu nhỏ. Dấu này nói gì?',
        'Water mimosa’s fruit is flat, and splitting it open shows a neat row of seeds like a tiny bean pod. What does this clue say?'),
      q('Kiểu quả dẹt xếp hàng hạt cùng lá kép cho thấy rau nhút thuộc họ đậu (Ý B).',
        'A flat pod with a row of seeds alongside compound leaves shows water mimosa belongs to the bean family (Choice B).')),
    cCase('u6', [
      ['sideBud', q('chồi nách lớn', 'side buds grow')],
      ['rootTurn', q('rễ thành ngọn', 'roots to tips')],
      ['windPush', q('gió tách ngọn', 'wind split tip')]
    ], 0,
      q('Sau khi người trồng cắt ngọn rau vài ngày, gần chỗ cắt nhú ra hai ngọn non mới. Dấu này nói gì?',
        'A few days after growers cut a shoot tip, two fresh young shoots sprout near the cut. What does this clue say?'),
      q('Cắt ngọn chính làm các chồi ở nách lá phía dưới mọc bật lên thành ngọn mới (Ý A).',
        'Cutting the main tip lets buds in the leaf axils below grow out into new shoots (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'float', task: 'b8nh-t1',
      name: q('Khúc rau nổi cao hơn hay thấp hơn?', 'Does the stem float higher or lower?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với khúc rau mẫu dài 20 cm có áo xốp nguyên trong chậu nước ngọt, nhô 1 cm. Con đoán độ nổi đổi ra sao.',
        'Each case changes one feature from a supposed 20 cm intact stem resting 1 cm above freshwater. Guess how it floats.'),
      cases: FLOAT_CASES
    },
    {
      id: 'clue', task: 'b8nh-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thật trên cây rau nhút rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue on water mimosa, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawFloatEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'bruised') {
      s += basin(32, 66, 136, 82, '#0284c7') +
        mimosaStem(54, 146, 86, { bruised: true, s: 0.72 });
    } else if (kind === 'saltWater') {
      s += basin(32, 74, 136, 74, '#0284c7') +
        mimosaStem(54, 146, 94, { s: 0.68 }) +
        rect(112, 26, 26, 24, '#ffffff', LINE, 1.5, 4) +
        dot(118, 56, 2, '#ffffff', SLATE) + dot(126, 62, 2, '#ffffff', SLATE) + dot(122, 68, 2, '#ffffff', SLATE) +
        dot(132, 58, 2, '#ffffff', SLATE);
    } else if (kind === 'washMud') {
      s += basin(32, 66, 136, 82, '#0284c7') +
        mimosaStem(54, 146, 86, { s: 0.7, mud: true }) +
        KL.svg.arrow(90, 128, 134, 128, SURF, 3.2) +
        crossMark(84, 114, 5);
    } else if (kind === 'redBasin') {
      s += basin(32, 66, 136, 82, RED) +
        mimosaStem(54, 146, 86, { s: 0.72 });
    } else if (kind === 'otherDrop') {
      s += basin(32, 74, 136, 74, '#0284c7') +
        mimosaStem(54, 146, 94, { s: 0.68 }) +
        oval(100, 38, 16, 8, '#fde68a', LINE) +
        KL.svg.arrow(100, 48, 100, 68, BLUE, 3);
    } else if (kind === 'pebble') {
      s += basin(32, 66, 136, 82, '#0284c7') +
        mimosaStem(54, 146, 86, { s: 0.7, pebble: true });
    }
    return s;
  }

  function drawFloatResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var stemY = ans === 0 ? 78 : ans === 2 ? 102 : 90;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      waterBox(234, 90, 138, 60) +
      mimosaStem(250, 336, stemY, { s: 0.68, bruised: ans === 2 });
    if (ans === 0) {
      s += KL.svg.arrow(356, 114, 356, 56, GREEN, 4.6) + checkMark(356, 136);
    } else if (ans === 1) {
      s += path('M344,74 H370 M344,86 H370', BLUE, 4, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(356, 56, 356, 114, RED, 4.6) + crossMark(356, 136, 7);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'airIn') {
      s += rect(cx - 20, cy - 4, 40, 22, WATER, null, 0, 3) +
        rect(cx - 12, cy + 4, 24, 10, FLOAT, FLOAT_LINE, 1.2, 4) +
        bubbles(cx, cy + 2, 3);
    } else if (kind === 'soapIn') {
      s += rect(cx - 12, cy - 4, 24, 16, '#fbcfe8', LINE, 1.2, 4) +
        dot(cx - 4, cy - 10, 4, FLOAT, PINK) + dot(cx + 6, cy - 12, 3.5, FLOAT, PINK);
    } else if (kind === 'hotWater') {
      s += rect(cx - 18, cy + 2, 36, 16, '#fecaca', RED, 1.2, 3) +
        path('M' + (cx - 8) + ',' + (cy - 2) + ' Q' + (cx - 12) + ',' + (cy - 10) + ' ' + (cx - 6) + ',' + (cy - 16) +
          ' M' + (cx + 6) + ',' + (cy - 2) + ' Q' + (cx + 2) + ',' + (cy - 10) + ' ' + (cx + 8) + ',' + (cy - 16), RED, 1.6);
    } else if (kind === 'leafDry') {
      s += mimosaLeaf(cx, cy + 14, { s: 0.72, yellow: true });
    } else if (kind === 'bugBite') {
      s += oval(cx, cy + 2, 10, 6, '#ca8a04', LINE) + dot(cx + 9, cy + 1, 3.5, '#78350f', LINE);
    } else if (kind === 'waterShift') {
      s += mimosaLeaf(cx - 6, cy + 14, { s: 0.75, folded: true }) +
        dot(cx + 10, cy + 6, 4.5, SURF, BLUE) + KL.svg.arrow(cx + 2, cy + 6, cx + 14, cy + 6, BLUE, 2);
    } else if (kind === 'mudBall') {
      s += rootTuft(cx, cy - 10, { s: 0.7, mud: true });
    } else if (kind === 'tinyFlower') {
      s += dot(cx, cy, 7, YELLOW, AMBER) + dot(cx, cy, 3, AMBER);
    } else if (kind === 'noduleBac') {
      s += rootTuft(cx, cy - 12, { s: 0.8, nodules: true });
    } else if (kind === 'rootOld') {
      s += rect(cx - 16, cy - 2, 32, 6, '#a16207', LINE, 1, 2) + crossMark(cx + 10, cy - 10, 4.5);
    } else if (kind === 'cutGrow') {
      s += soilBank(cx - 18, cy + 6, 36, 12) +
        rect(cx - 12, cy - 2, 24, 6, GREEN, LINE, 1, 2) +
        mimosaLeaf(cx + 2, cy - 2, { s: 0.6 });
    } else if (kind === 'onlyLeaf') {
      s += mimosaLeaf(cx, cy + 12, { s: 0.65 }) + rootTuft(cx, cy + 12, { s: 0.4 });
    } else if (kind === 'waterFruit') {
      s += oval(cx, cy + 2, 14, 7, WATER, SURF);
    } else if (kind === 'beanFam') {
      s += oval(cx, cy + 2, 16, 6, LIME, GREEN) +
        dot(cx - 8, cy + 2, 2.5, GREEN) + dot(cx, cy + 2, 2.5, GREEN) + dot(cx + 8, cy + 2, 2.5, GREEN);
    } else if (kind === 'grassFam') {
      s += path('M' + (cx - 6) + ',' + (cy + 14) + ' Q' + (cx - 2) + ',' + (cy - 4) + ' ' + (cx + 8) + ',' + (cy - 14), GREEN, 2.2) +
        dot(cx + 8, cy - 14, 2.5, YELLOW);
    } else if (kind === 'sideBud') {
      s += path('M' + (cx - 16) + ',' + (cy + 8) + ' H' + (cx + 8), GREEN, 4) +
        path('M' + (cx + 8) + ',' + (cy + 8) + ' L' + (cx + 16) + ',' + (cy - 4) +
          ' M' + (cx + 2) + ',' + (cy + 8) + ' L' + (cx + 12) + ',' + (cy - 8), LIME, 2.5, ' stroke-linecap="round"');
    } else if (kind === 'rootTurn') {
      s += rootTuft(cx - 8, cy - 6, { s: 0.6 }) + KL.svg.arrow(cx, cy + 4, cx + 14, cy - 6, SLATE, 2.2);
    } else if (kind === 'windPush') {
      s += path('M' + (cx - 16) + ',' + (cy - 2) + ' H' + (cx + 10) + ' M' + (cx - 12) + ',' + (cy + 6) + ' H' + (cx + 14), SURF, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(229, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'float') {
      s += drawFloatEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawFloatResult(c.answer);
      }
      s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      s += clueRow(46 + 82 * i, row, 'ABC'[i], i === c.answer, done);
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 7);
      }).join('') + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-water-mimosa-w', '.b8nh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8nh .wk-seg{flex-wrap:wrap}.b8nh .wk-seg button{min-height:46px;min-width:48px}.b8nh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8nh'), redraw = [];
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
    marks: marks, FLOAT_CASES: FLOAT_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      mimosaLeaf: mimosaLeaf, rootTuft: rootTuft, mimosaStem: mimosaStem,
      waterBox: waterBox, basin: basin, bubbles: bubbles, soilBank: soilBank,
      sunIcon: sunIcon, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-water-mimosa/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
