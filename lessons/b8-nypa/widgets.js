/* Widget for b8-nypa: (1) whether a supposed model canal bank (small brackish canal, one row of
 * 5-year-old nipa palms, light boat traffic) erodes less, about the same, or more after one change:
 * fast big boats all day, planting a mature outer row, boats slowing down, tying red ribbons on
 * fronds, picking a few ripe fruits for sweet soup, digging up all nipa roots for space;
 * (2) reading six real-world nipa palm clues (two clumps 1 m apart joined to one buried stem,
 * fruit sprouting on the bunch, fruit stranded 3 km from nearest palms, tiny fish and shrimp
 * netted among frond bases, old fallen fronds turning black and crumbly, palms near sea mouth
 * scorching and dying after salty drought).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|km|cm|‰|năm|tháng|tuần|ngày|quả|lá|bụi|câu|đoạn|lần|đồng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|km|cm|‰|years?|months?|weeks?|days?|fruits?|fronds?|clumps?|cases?|banks?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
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
    GREEN = '#15803d', LEAF = '#22c55e', LEAF_DARK = '#166534',
    MUD = '#a16207', MUD_DARK = '#713f12', MUD_LIGHT = '#d6d3d1',
    RED = '#dc2626', AMBER = '#d97706', FRUIT = '#78350f', WOOD = '#92400e';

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

  /** Feather-like upright nipa frond emerging directly from mud (no upright trunk) */
  function nipaFrond(bx, by, len, deg, col) {
    var rad = (deg - 90) * Math.PI / 180;
    var tx = bx + Math.cos(rad) * len, ty = by + Math.sin(rad) * len;
    var nx = -Math.sin(rad), ny = Math.cos(rad);
    var c = col || LEAF;
    var out = path('M' + r1(bx) + ',' + r1(by) + ' L' + r1(tx) + ',' + r1(ty), LEAF_DARK, 2.2, ' stroke-linecap="round"');
    [0.28, 0.48, 0.68, 0.86].forEach(function (f) {
      var mx = bx + (tx - bx) * f, my = by + (ty - by) * f;
      var w = len * (0.24 - Math.abs(f - 0.55) * 0.25);
      out += path('M' + r1(mx) + ',' + r1(my) + ' L' + r1(mx + nx * w) + ',' + r1(my + ny * w), c, 2.2, ' stroke-linecap="round"') +
        path('M' + r1(mx) + ',' + r1(my) + ' L' + r1(mx - nx * w) + ',' + r1(my - ny * w), c, 2.2, ' stroke-linecap="round"');
    });
    return out;
  }

  /** Nipa clump: upright fronds straight from mud, NO upright trunk */
  function nipaClump(cx, by, s, opts) {
    var k = s || 1, o = opts || {};
    var col = o.burnt ? AMBER : LEAF;
    var out = nipaFrond(cx - 5 * k, by, 44 * k, -22, col) +
      nipaFrond(cx, by, 52 * k, -4, col) +
      nipaFrond(cx + 4 * k, by, 48 * k, 16, col) +
      nipaFrond(cx + 7 * k, by, 38 * k, 32, col);
    /* Thick frond bases clustered right at mud level */
    out += oval(cx, by, 12 * k, 5 * k, LEAF_DARK, LINE);
    if (o.ribbon) {
      out += path('M' + r1(cx + 2 * k) + ',' + r1(by - 28 * k) + ' L' + r1(cx + 16 * k) + ',' + r1(by - 24 * k), RED, 3.2, ' stroke-linecap="round"');
    }
    return out;
  }

  /** Horizontal buried stem splitting into two branches in mud with roots underneath */
  function buriedStem(x1, x2, y, s) {
    var k = s || 1, xm = (x1 + x2) / 2;
    var out = path('M' + r1(x1) + ',' + r1(y) + ' H' + r1(x2), MUD_DARK, 8 * k, ' stroke-linecap="round"') +
      path('M' + r1(x1) + ',' + r1(y) + ' H' + r1(x2), '#b45309', 5 * k, ' stroke-linecap="round"') +
      /* Forking branch */
      path('M' + r1(xm) + ',' + r1(y) + ' Q' + r1(xm + 12 * k) + ',' + r1(y - 7 * k) + ' ' + r1(x2 - 6 * k) + ',' + r1(y - 8 * k), MUD_DARK, 6 * k, ' stroke-linecap="round"');
    /* Roots hanging downward from underside */
    for (var rx = x1 + 6 * k; rx <= x2 - 6 * k; rx += 10 * k) {
      out += path('M' + r1(rx) + ',' + r1(y + 3 * k) + ' Q' + r1(rx - 3 * k) + ',' + r1(y + 12 * k) + ' ' + r1(rx + 2 * k) + ',' + r1(y + 19 * k), MUD_DARK, 1.5 * k);
    }
    return out;
  }

  /** Round spiky brown nipa fruit cluster */
  function fruitCluster(cx, cy, s, sprout) {
    var k = s || 1, r = 13 * k;
    var out = dot(cx, cy, r, FRUIT, INK);
    [0, 45, 90, 135, 180, 225, 270, 315].forEach(function (deg) {
      var a = deg * Math.PI / 180;
      out += dot(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72, 3.2 * k, WOOD, INK);
    });
    if (sprout) {
      out += path('M' + r1(cx + r * 0.6) + ',' + r1(cy - r * 0.5) + ' Q' + r1(cx + r * 1.4) + ',' + r1(cy - r * 1.2) + ' ' + r1(cx + r * 1.7) + ',' + r1(cy - r * 0.4), LEAF, 3 * k, ' stroke-linecap="round"');
    }
    return out;
  }

  /** Simple canal boat */
  function boat(cx, cy, s, fast) {
    var k = s || 1;
    var out = poly((cx - 22 * k) + ',' + cy + ' ' + (cx + 22 * k) + ',' + cy + ' ' + (cx + 15 * k) + ',' + (cy + 10 * k) + ' ' + (cx - 15 * k) + ',' + (cy + 10 * k),
      WOOD, INK, 1.5 * k) +
      rect(cx - 8 * k, cy - 8 * k, 14 * k, 8 * k, '#f8fafc', LINE, 1.2 * k, 2);
    if (fast) {
      out += path('M' + r1(cx - 34 * k) + ',' + r1(cy + 12 * k) + ' Q' + r1(cx - 26 * k) + ',' + r1(cy + 6 * k) + ' ' + r1(cx - 18 * k) + ',' + r1(cy + 12 * k) +
        ' M' + r1(cx - 44 * k) + ',' + r1(cy + 12 * k) + ' Q' + r1(cx - 36 * k) + ',' + r1(cy + 6 * k) + ' ' + r1(cx - 28 * k) + ',' + r1(cy + 12 * k), SURF, 2.2 * k);
    }
    return out;
  }

  /** Tiny fish icon */
  function fish(cx, cy, s, col) {
    var k = s || 1, c = col || SURF;
    return oval(cx, cy, 8 * k, 4.5 * k, c, LINE) +
      poly((cx - 7 * k) + ',' + cy + ' ' + (cx - 13 * k) + ',' + (cy - 4 * k) + ' ' + (cx - 13 * k) + ',' + (cy + 4 * k), c, LINE, 1) +
      dot(cx + 4 * k, cy - 1 * k, 1.2 * k, '#ffffff');
  }

  /** Canal cross-section helper: left bank mud + water on right */
  function canalBank(x, y, w, h, bankW, eroded) {
    var waterY = y + h * 0.56;
    var bx = x + bankW - (eroded ? 18 : 0);
    return rect(x, y, w, h, SKY, LINE, 2, 10) +
      rect(x + 1, waterY, w - 2, y + h - waterY - 1, WATER, null, 0, 8) +
      poly(x + ',' + (y + h * 0.36) + ' ' + r1(bx) + ',' + (y + h * 0.36) + ' ' +
        r1(bx + 16) + ',' + (y + h - 1) + ' ' + x + ',' + (y + h - 1), '#d97706', MUD_DARK, 1.5);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: More or less erosion? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ERODE_OPTS = [
    q('Lở ít hơn', 'Erodes less'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lở nhiều hơn', 'Erodes more')
  ];
  function eCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'erosion', kind: kind, tag: tag, keys: [0, 1, 2], opts: ERODE_OPTS, answer: answer, ask: ask, why: why };
  }
  var ERODE_CASES = [
    eCase('e1', 'fastBoat', q('ghe lớn chạy nhanh', 'fast big boats'), 2,
      q('Giả sử đoạn bờ mẫu nước lợ có một hàng dừa nước 5 năm tuổi, ít ghe qua. Nay ghe lớn chạy nhanh qua suốt ngày tạo sóng mạnh, bờ lở nhiều hơn hay ít hơn?',
        'Suppose a model brackish canal bank has one row of 5-year-old nipa palms and light boat traffic. If big boats speed past all day making heavy waves, does the bank erode more or less?'),
      q('Sóng ghe lớn vỗ mạnh liên tục làm đất bờ bị xói mạnh hơn, nên bờ lở nhiều hơn.',
        'Constant heavy wakes hit the mud much harder, so the bank erodes more.')),
    eCase('e2', 'extraRow', q('trồng thêm hàng ngoài', 'add outer palm row'), 0,
      q('Giả sử đoạn bờ mẫu nước lợ có một hàng dừa nước 5 năm tuổi. Nay trồng thêm một hàng dừa nước phía ngoài và hàng ấy đã lớn, bờ lở nhiều hơn hay ít hơn?',
        'Suppose the model bank has one row of 5-year-old nipa palms. If an outer row is planted and grows mature, does the bank erode more or less?'),
      q('Hàng bẹ lá dày hơn chắn sóng sớm hơn và lưới thân rễ trong bùn dày hơn, nên bờ lở ít hơn.',
        'A thicker belt of fronds breaks waves earlier and adds more buried stems and roots, so the bank erodes less.')),
    eCase('e3', 'slowBoat', q('ghe chạy chậm lại', 'boats slow down'), 0,
      q('Giả sử đoạn bờ mẫu nước lợ có một hàng dừa nước 5 năm tuổi. Nay các ghe đều giảm tốc chạy chậm hẳn khi qua đoạn này, bờ lở nhiều hơn hay ít hơn?',
        'Suppose the model bank has one row of 5-year-old nipa palms. If passing boats slow right down along this stretch, does the bank erode more or less?'),
      q('Ghe chạy chậm tạo sóng nhỏ hơn hẳn, nước chạm bờ êm hơn nên bờ lở ít hơn.',
        'Slower boats make much smaller wakes that hit the mud gently, so the bank erodes less.')),
    eCase('e4', 'redRibbon', q('buộc dải vải đỏ', 'tie red ribbons'), 1,
      q('Giả sử đoạn bờ mẫu nước lợ có một hàng dừa nước 5 năm tuổi. Nay buộc thêm dải vải đỏ lên vài tàu lá để đánh dấu, bờ lở nhiều hơn hay ít hơn?',
        'Suppose the model bank has one row of 5-year-old nipa palms. If someone ties red cloth ribbons onto a few fronds as markers, does the bank erode more or less?'),
      q('Dải vải nhỏ không đổi sức sóng hay độ bám của thân rễ trong bùn, nên bờ gần như vẫn thế.',
        'Small cloth markers change neither waves nor buried roots, so erosion stays about the same.')),
    eCase('e5', 'pickFruit', q('hái vài quả chín', 'pick a few fruits'), 1,
      q('Giả sử đoạn bờ mẫu nước lợ có một hàng dừa nước 5 năm tuổi. Nay người nhà hái vài quả chín trên buồng về nấu chè, bờ lở nhiều hơn hay ít hơn?',
        'Suppose the model bank has one row of 5-year-old nipa palms. If someone picks a few ripe fruits from a bunch for dessert, does the bank erode more or less?'),
      q('Hái vài quả chín không làm hại thân ngầm, rễ hay hàng bẹ lá đang chắn sóng, nên bờ gần như vẫn thế.',
        'Picking a few ripe fruits leaves buried stems, roots and wave-breaking fronds intact, so erosion stays about the same.')),
    eCase('e6', 'digRoots', q('đào hết gốc dừa nước', 'dig up all palms'), 2,
      q('Giả sử đoạn bờ mẫu nước lợ có một hàng dừa nước 5 năm tuổi. Nay đào bỏ hết gốc dừa nước để lấy chỗ trống, bờ lở nhiều hơn hay ít hơn?',
        'Suppose the model bank has one row of 5-year-old nipa palms. If all the nipa clumps and roots are dug up for space, does the bank erode more or less?'),
      q('Mất cả lưới thân rễ giữ bùn lẫn hàng bẹ chắn sóng, sóng vỗ thẳng vào đất trần nên bờ lở nhiều hơn.',
        'Without buried roots or wave-breaking fronds, waves strike bare mud directly, so the bank erodes more.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['twoSeeds', q('hai cây riêng hẳn', 'two separate trees')],
      ['oneFork', q('một thân chẻ nhánh', 'one forked stem')],
      ['driftWood', q('khúc gỗ mục trôi', 'drifting dead log')]
    ], 1,
      q('Hai bụi lá cách nhau 1 m; đào nhẹ lớp bùn xuống thấy cả hai nối vào cùng một thân to nằm ngang. Dấu này nói gì?',
        'Two frond clumps stand 1 m apart; brushing away mud shows both join one thick horizontal stem. What does this clue say?'),
      q('Thân dừa nước nằm vùi dưới bùn và chẻ nhánh tạo nhiều bụi lá nối liền nhau (Ý B).',
        'The buried stem forks underground to form linked clumps of fronds (Choice B).')),
    cCase('u2', [
      ['birdPeck', q('chim mổ vỡ vỏ quả', 'birds pecked shell')],
      ['rotBunch', q('quả hỏng trên cây', 'fruit rotted early')],
      ['sproutOn', q('mầm mọc trước rơi', 'sprouts on bunch')]
    ], 2,
      q('Buồng quả dừa nước vẫn còn trên cây nhưng nhiều quả đã nhú sẵn đầu mầm nhọn. Dấu này nói gì?',
        'A nipa fruit bunch is still on the palm, yet several fruits already push out pointed shoots. What does this clue say?'),
      q('Hạt dừa nước thường nảy mầm ngay khi còn trên buồng, rồi mầm đẩy quả rời cây xuống nước (Ý C).',
        'Nipa seeds often sprout right on the bunch before pushing the fruit loose into water (Choice C).')),
    cCase('u3', [
      ['windBlow', q('gió thổi bay 3 km', 'wind blew 3 km')],
      ['buriedOld', q('hạt ngủ trăm năm', 'old buried seed')],
      ['tideCarry', q('con nước đưa quả', 'tide carried fruit')]
    ], 2,
      q('Một quả dừa nước mắc trên bãi bùn mới, cách hàng dừa nước gần nhất tới 3 km dọc con rạch. Dấu này nói gì?',
        'A nipa fruit lies stranded on a mudflat 3 km along the canal from the nearest palms. What does this clue say?'),
      q('Quả dừa nước nổi được trên mặt nước nên theo thuỷ triều trôi xa tới bãi bùn mới (Ý C).',
        'Buoyant nipa fruits float with the tide and settle on distant mudflats (Choice C).')),
    cCase('u4', [
      ['safeBase', q('gốc bẹ là chỗ trốn', 'shelter at bases')],
      ['noWater', q('giữa rạch cạn nước', 'canal centre dry')],
      ['fishEat', q('cá ăn gốc bẹ sống', 'fish eat live stem')]
    ], 0,
      q('Vớt rổ sát dưới các gốc bẹ dừa nước thấy rất nhiều cá tôm nhỏ xíu, còn ngoài giữa rạch trống thì rất ít. Dấu này nói gì?',
        'Dipping a basket among nipa frond bases catches many tiny fish and shrimp, while open mid-canal has few. What does this clue say?'),
      q('Các gốc bẹ dày tạo chỗ trú an toàn giúp cá tôm con tránh dòng mạnh và kẻ săn mồi (Ý A).',
        'Dense frond bases give tiny fish and shrimp shelter from strong currents and predators (Choice A).')),
    cCase('u5', [
      ['decomp', q('phân giải làm việc', 'decomposers work')],
      ['mudBurn', q('bùn nóng làm cháy', 'hot mud burned it')],
      ['saltDye', q('muối nhuộm đen lá', 'salt dyed leaves')]
    ], 0,
      q('Lá dừa nước già rụng xuống quanh gốc, vài tuần sau đen dần rồi mủn ra thành vụn nhỏ trong bùn. Dấu này nói gì?',
        'Old nipa fronds drop around the base, darken over weeks, and crumble into fine mud bits. What does this clue say?'),
      q('Vi khuẩn và các sinh vật phân giải đang biến lá mục thành thức ăn cho cua, ốc, giun (Ý A).',
        'Bacteria and decomposers break fallen fronds into food for crabs, snails and worms (Choice A).')),
    cCase('u6', [
      ['tooWet', q('ngập nước nên chết', 'died from water')],
      ['saltOver', q('mặn quá giới hạn', 'salt past limit')],
      ['lessSun', q('thiếu ánh nắng', 'no sun near sea')]
    ], 1,
      q('Hàng dừa nước gần cửa biển cháy xém mép lá rồi chết dần sau một mùa hạn mặn kéo dài. Dấu này nói gì?',
        'Nipa palms near the river mouth scorch along leaf edges and die back after a long salty drought. What does this clue say?'),
      q('Dừa nước hợp nước lợ 5–15‰; khi độ mặn vượt quá 20‰ thì vượt giới hạn chịu đựng nên cây chết (Ý B).',
        'Nipa thrives at 5–15‰ salinity; past 20‰, salt exceeds its tolerance limit and kills it (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'erosion', task: 'b8np-t1',
      name: q('Bờ sẽ lở nhiều hơn hay ít hơn?', 'Will the bank erode more or less?'),
      rule: q('Mỗi ca đổi đúng một thứ so với đoạn bờ mẫu giả sử (rạch nhỏ nước lợ, một hàng dừa nước 5 năm tuổi, ít ghe qua). Con đoán bờ sẽ lở ít hơn, gần như vẫn thế hay lở nhiều hơn.',
        'Each case changes one thing from a supposed model bank (small brackish canal, one row of 5-year-old nipa palms, light boat traffic). Guess if erosion is less, about the same or more.'),
      cases: ERODE_CASES
    },
    {
      id: 'clue', task: 'b8np-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu ngoài bờ rạch rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real canal-bank clue carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawErodeEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the new bank edge */
    var s = canalBank(18, 18, 164, 144, 62, false);
    if (kind === 'fastBoat') {
      s += nipaClump(68, 92, 0.72) + boat(142, 92, 0.85, true);
    } else if (kind === 'extraRow') {
      s += nipaClump(56, 92, 0.68) + nipaClump(88, 94, 0.72) + boat(148, 94, 0.6, false);
    } else if (kind === 'slowBoat') {
      s += nipaClump(68, 92, 0.72) + boat(144, 94, 0.75, false) +
        KL.svg.arrow(160, 62, 128, 62, BLUE, 3);
    } else if (kind === 'redRibbon') {
      s += nipaClump(68, 92, 0.78, { ribbon: true });
    } else if (kind === 'pickFruit') {
      s += nipaClump(68, 92, 0.72) + fruitCluster(104, 102, 0.72) +
        KL.svg.arrow(118, 88, 142, 70, AMBER, 3);
    } else if (kind === 'digRoots') {
      /* Empty bare bank with spade icon */
      s += path('M72,56 L92,92', WOOD, 3.2, ' stroke-linecap="round"') +
        poly('86,92 100,86 102,104 90,104', SLATE, LINE, 1.4);
    }
    return s;
  }

  function drawErodeResult(ans, kind) {
    /* Right panel x=224..382, y=18..162: shows bank edge after */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      canalBank(232, 26, 142, 128, ans === 0 ? 74 : ans === 1 ? 60 : 54, ans === 2);
    if (kind !== 'digRoots') s += nipaClump(280, 92, 0.65);
    if (kind === 'extraRow') s += nipaClump(304, 94, 0.65);
    if (ans === 0) {
      s += KL.svg.arrow(352, 54, 352, 118, GREEN, 4.4);
    } else if (ans === 1) {
      s += path('M340,80 H364 M340,94 H364', BLUE, 4, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(352, 118, 352, 54, RED, 4.4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'twoSeeds') {
      s += dot(cx - 10, cy + 4, 5, FRUIT) + dot(cx + 10, cy + 4, 5, FRUIT) +
        path('M' + cx + ',' + (cy - 14) + ' V' + (cy + 14), SLATE, 1.5, ' stroke-dasharray="3 2"');
    } else if (kind === 'oneFork') {
      s += buriedStem(cx - 16, cx + 16, cy + 6, 0.45) +
        nipaFrond(cx - 10, cy + 2, 16, -8, LEAF) + nipaFrond(cx + 10, cy + 2, 16, 10, LEAF);
    } else if (kind === 'driftWood') {
      s += rect(cx - 15, cy - 2, 30, 8, '#a8a29e', LINE, 1.2, 3);
    } else if (kind === 'birdPeck') {
      s += fruitCluster(cx, cy + 2, 0.55) + crossMark(cx + 8, cy - 8, 5);
    } else if (kind === 'rotBunch') {
      s += dot(cx, cy + 2, 10, '#44403c', LINE);
    } else if (kind === 'sproutOn') {
      s += fruitCluster(cx - 4, cy + 4, 0.6, true);
    } else if (kind === 'windBlow') {
      s += path('M' + (cx - 14) + ',' + (cy - 5) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 14) + ',' + (cy - 5) +
        ' M' + (cx - 12) + ',' + (cy + 5) + ' Q' + cx + ',' + (cy - 2) + ' ' + (cx + 12) + ',' + (cy + 5), SURF, 2.2);
    } else if (kind === 'buriedOld') {
      s += rect(cx - 16, cy, 32, 14, '#d97706', LINE, 1.2, 2) + dot(cx, cy + 7, 4, FRUIT);
    } else if (kind === 'tideCarry') {
      s += rect(cx - 18, cy + 2, 36, 12, WATER, SURF, 1.2, 2) + fruitCluster(cx, cy, 0.55);
    } else if (kind === 'safeBase') {
      s += nipaFrond(cx - 8, cy + 12, 24, -10, LEAF) + fish(cx + 6, cy + 6, 0.75, SURF);
    } else if (kind === 'noWater') {
      s += rect(cx - 16, cy + 4, 32, 10, '#d6d3d1', LINE, 1.2, 2) + crossMark(cx, cy - 6, 5);
    } else if (kind === 'fishEat') {
      s += fish(cx - 4, cy, 0.85, AMBER) + dot(cx + 12, cy, 4, LEAF_DARK);
    } else if (kind === 'decomp') {
      s += dot(cx - 8, cy + 4, 4, '#292524') + dot(cx + 4, cy + 8, 3.5, '#44403c') +
        dot(cx + 10, cy - 2, 3, GREEN) + dot(cx - 2, cy - 6, 3, GREEN);
    } else if (kind === 'mudBurn') {
      s += path('M' + cx + ',' + (cy - 12) + ' Q' + (cx + 10) + ',' + cy + ' ' + cx + ',' + (cy + 12) +
        ' Q' + (cx - 10) + ',' + cy + ' ' + cx + ',' + (cy - 12), RED, 2.2);
    } else if (kind === 'saltDye') {
      s += dot(cx - 6, cy, 4, '#ffffff', LINE) + dot(cx + 6, cy + 4, 4, '#ffffff', LINE);
    } else if (kind === 'tooWet') {
      s += rect(cx - 16, cy - 4, 32, 18, WATER, SURF, 1.2, 2);
    } else if (kind === 'saltOver') {
      s += nipaFrond(cx, cy + 12, 24, 0, AMBER) + crossMark(cx + 12, cy - 8, 5);
    } else if (kind === 'lessSun') {
      s += dot(cx, cy, 8, '#fde047', AMBER) + crossMark(cx, cy, 6);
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
    if (c.game === 'erosion') {
      s += drawErodeEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawErodeResult(c.answer, c.kind);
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
    KL.ui.addStyle('b8-nypa-w', '.b8np .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8np .wk-seg{flex-wrap:wrap}.b8np .wk-seg button{min-height:46px;min-width:48px}.b8np .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8np'), redraw = [];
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
        var sh = st.shown[st.game], c = now();
        return { pressed: !!(sh && sh.id === c.id && sh.pick === i), label: c.opts[i] };
      },
      function (i) {
        var g = st.game, c = now(), b = book[g], sh = st.shown[g];
        if (sh && sh.id === c.id) { st.shown[g] = { id: c.id, pick: sh.pick, again: true }; return; }
        var right = i === c.answer, out = b.guess(c.id, right);
        st.shown[g] = { id: c.id, pick: i, right: right, reopened: out.reopened, freed: out.freed };
        if (ctx && ctx.done && b.count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function message(c, sh) {
      var b = book[st.game], n = b.count();
      if (!sh || sh.id !== c.id) {
        if (b.lock[c.id]) return { kind: 'hint', text: q('Câu này đang khoá.' + AGAIN.vi, 'This case is locked.' + AGAIN.en) };
        return { kind: 'hint', text: q('Con đoán trước rồi mới thấy kết quả. Đã đúng ngay lần đầu: ' + n + '/' + NEED + '.',
          'Guess first to see the result. Right on first try: ' + n + '/' + NEED + '.') };
      }
      if (sh.again) return { kind: 'hint', text: q('Câu này đã hiện kết quả rồi. Con chọn câu khác ở hàng trên.', 'This case already showed its result. Pick another case above.') };
      if (sh.old) return { kind: b.ok[c.id] ? 'ok' : 'hint', text: b.ok[c.id] ? c.why : join(c.why, AGAIN) };
      var tail = sh.reopened ? REOPEN : sh.freed ? FREED : null;
      if (sh.right) return { kind: 'ok', text: join(q(c.why.vi + ' (' + n + '/' + NEED + ')', c.why.en + ' (' + n + '/' + NEED + ')'), tail) };
      return { kind: 'bad', text: join(c.why, tail || AGAIN) };
    }

    function render() {
      var c = now(), sh = st.shown[st.game], b = book[st.game];
      var done = !!(sh && sh.id === c.id) || !!b.ok[c.id];
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, done);
      var m = message(c, sh);
      msg.className = 'wk-msg ' + m.kind;
      clear(msg).appendChild(bi(m.text));
    }
    render();
  }

  mount.model = {
    GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      nipaFrond: nipaFrond, nipaClump: nipaClump, buriedStem: buriedStem,
      fruitCluster: fruitCluster, boat: boat, fish: fish, canalBank: canalBank,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-nypa/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
