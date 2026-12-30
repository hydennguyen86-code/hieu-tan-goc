/* Widget for b8-casuarina: (1) how blowing sand toward a village changes (less sand, about the same,
 * or more sand) when one change happens to a supposed sandy coast with a sparse casuarina belt in
 * moderate wind, (2) reading six real-world clues about casuarina trees on coastal dunes (jointed
 * green twigs with whorls of tiny leaf teeth, round root nodules on green seedlings in poor sand,
 * damper sand inside the forest than on bare beach, wind-exposed outer roots after wind season,
 * half-buried tree sprouting new shoots, grasses and ants under canopy vs bare sand).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|năm|câu|lần|cái|hàng|chậu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|years?|cases?|times?|rows?|pots?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7',
    SAND = '#fde68a', SAND_DARK = '#d97706', SAND_MID = '#f59e0b',
    TRUNK = '#78350f', TWIG = '#15803d', TWIG_LIGHT = '#22c55e',
    LITTER = '#92400e', HUMUS = '#713f12', FIELD = '#86efac',
    NODULE = '#f97316', BLUE = '#1d4ed8', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', YELLOW = '#fde047';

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

  /** Slender coastal casuarina tree: tall thin trunk, airy sparse crown with drooping green twigs.
   *  opts: { exposedRoots, roots, nodules, sprout } */
  function casuarina(cx, baseY, h, opts) {
    var o = opts || {}, k = h / 72;
    var topY = baseY - h, out = '';
    /* Roots below or exposed above baseY */
    if (o.exposedRoots) {
      out += path(
        'M' + r1(cx) + ',' + r1(baseY - 12 * k) + ' Q' + r1(cx - 10 * k) + ',' + r1(baseY - 4 * k) + ' ' + r1(cx - 14 * k) + ',' + r1(baseY + 2) +
        ' M' + r1(cx) + ',' + r1(baseY - 10 * k) + ' Q' + r1(cx + 10 * k) + ',' + r1(baseY - 3 * k) + ' ' + r1(cx + 15 * k) + ',' + r1(baseY + 2) +
        ' M' + r1(cx) + ',' + r1(baseY - 8 * k) + ' L' + r1(cx - 3 * k) + ',' + r1(baseY + 2),
        TRUNK, r1(2 * k), ' stroke-linecap="round"'
      );
    } else if (o.roots) {
      out += path(
        'M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx - 12 * k) + ',' + r1(baseY + 10 * k) + ' ' + r1(cx - 22 * k) + ',' + r1(baseY + 14 * k) +
        ' M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx + 12 * k) + ',' + r1(baseY + 10 * k) + ' ' + r1(cx + 22 * k) + ',' + r1(baseY + 14 * k) +
        ' M' + r1(cx) + ',' + r1(baseY) + ' L' + r1(cx) + ',' + r1(baseY + 18 * k),
        TRUNK, r1(1.8 * k), ' stroke-linecap="round"'
      );
      if (o.nodules) {
        out += dot(cx - 11 * k, baseY + 10 * k, 2.5 * k, NODULE, TRUNK) +
          dot(cx + 10 * k, baseY + 9 * k, 2.5 * k, NODULE, TRUNK) +
          dot(cx - 2 * k, baseY + 14 * k, 2.3 * k, NODULE, TRUNK);
      }
    }
    /* Slender trunk */
    out += path('M' + r1(cx) + ',' + r1(baseY) + ' V' + r1(topY + 10 * k), TRUNK, r1(3.4 * k), ' stroke-linecap="round"');
    /* Sparse airy drooping branches (tán thưa, cành rũ) */
    var tiers = [
      [topY + 10 * k, 12 * k, 10 * k],
      [topY + 24 * k, 18 * k, 13 * k],
      [topY + 40 * k, 21 * k, 14 * k]
    ];
    tiers.forEach(function (t) {
      var ty = t[0], hw = t[1], drop = t[2];
      out += path(
        'M' + r1(cx) + ',' + r1(ty) + ' Q' + r1(cx - hw * 0.7) + ',' + r1(ty + 2) + ' ' + r1(cx - hw) + ',' + r1(ty + drop) +
        ' M' + r1(cx) + ',' + r1(ty) + ' Q' + r1(cx + hw * 0.7) + ',' + r1(ty + 2) + ' ' + r1(cx + hw) + ',' + r1(ty + drop) +
        ' M' + r1(cx - hw * 0.45) + ',' + r1(ty + 3) + ' Q' + r1(cx - hw * 0.65) + ',' + r1(ty + drop * 0.7) + ' ' + r1(cx - hw * 0.55) + ',' + r1(ty + drop + 4 * k) +
        ' M' + r1(cx + hw * 0.45) + ',' + r1(ty + 3) + ' Q' + r1(cx + hw * 0.65) + ',' + r1(ty + drop * 0.7) + ' ' + r1(cx + hw * 0.55) + ',' + r1(ty + drop + 4 * k),
        TWIG, r1(1.8 * k), ' stroke-linecap="round"'
      );
    });
    out += path('M' + r1(cx) + ',' + r1(topY + 12 * k) + ' L' + r1(cx) + ',' + r1(topY), TWIG, r1(2 * k), ' stroke-linecap="round"');
    if (o.sprout) {
      out += path(
        'M' + r1(cx + 2 * k) + ',' + r1(baseY - 12 * k) + ' Q' + r1(cx + 12 * k) + ',' + r1(baseY - 22 * k) + ' ' + r1(cx + 16 * k) + ',' + r1(baseY - 30 * k) +
        ' M' + r1(cx - 2 * k) + ',' + r1(baseY - 14 * k) + ' Q' + r1(cx - 12 * k) + ',' + r1(baseY - 24 * k) + ' ' + r1(cx - 15 * k) + ',' + r1(baseY - 31 * k),
        TWIG_LIGHT, r1(2.2 * k), ' stroke-linecap="round"'
      );
    }
    return out;
  }

  function grassTuft(cx, baseY, h) {
    var s = h || 14;
    return path(
      'M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx - 4) + ',' + r1(baseY - s * 0.6) + ' ' + r1(cx - 7) + ',' + r1(baseY - s) +
      ' M' + r1(cx) + ',' + r1(baseY) + ' L' + r1(cx) + ',' + r1(baseY - s * 1.1) +
      ' M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx + 4) + ',' + r1(baseY - s * 0.6) + ' ' + r1(cx + 7) + ',' + r1(baseY - s),
      TWIG_LIGHT, 2, ' stroke-linecap="round"'
    );
  }

  function litterLayer(x1, x2, y) {
    var s = path('M' + r1(x1) + ',' + r1(y) + ' H' + r1(x2), LITTER, 3.2, ' stroke-linecap="round"');
    for (var x = x1 + 6; x < x2 - 6; x += 14) {
      s += path('M' + r1(x) + ',' + r1(y - 2) + ' L' + r1(x + 7) + ',' + r1(y + 1), TRUNK, 1.5, ' stroke-linecap="round"');
    }
    return s;
  }

  function twigZoom(cx, cy, s) {
    var k = s || 1, x0 = cx - 42 * k, x1 = cx + 42 * k;
    var out = path('M' + r1(x0) + ',' + r1(cy) + ' H' + r1(x1), TWIG, r1(6 * k), ' stroke-linecap="round"');
    [-22, 0, 22].forEach(function (dx) {
      var jx = cx + dx * k;
      /* Joint ring and tiny whorl of scale-like leaf teeth */
      out += path(
        'M' + r1(jx) + ',' + r1(cy - 3.5 * k) + ' V' + r1(cy + 3.5 * k) +
        ' M' + r1(jx) + ',' + r1(cy - 3 * k) + ' L' + r1(jx + 5 * k) + ',' + r1(cy - 8 * k) +
        ' M' + r1(jx) + ',' + r1(cy + 3 * k) + ' L' + r1(jx + 5 * k) + ',' + r1(cy + 8 * k) +
        ' M' + r1(jx + 1 * k) + ',' + r1(cy) + ' L' + r1(jx + 6 * k) + ',' + r1(cy - 2 * k),
        AMBER, r1(1.8 * k), ' stroke-linecap="round"'
      );
    });
    return out;
  }

  function noduleRoot(cx, topY, s, withNodules) {
    var k = s || 1;
    var out = path(
      'M' + r1(cx) + ',' + r1(topY) + ' V' + r1(topY + 40 * k) +
      ' M' + r1(cx) + ',' + r1(topY + 8 * k) + ' Q' + r1(cx - 14 * k) + ',' + r1(topY + 18 * k) + ' ' + r1(cx - 24 * k) + ',' + r1(topY + 34 * k) +
      ' M' + r1(cx) + ',' + r1(topY + 10 * k) + ' Q' + r1(cx + 14 * k) + ',' + r1(topY + 20 * k) + ' ' + r1(cx + 24 * k) + ',' + r1(topY + 35 * k) +
      ' M' + r1(cx - 10 * k) + ',' + r1(topY + 20 * k) + ' L' + r1(cx - 10 * k) + ',' + r1(topY + 38 * k) +
      ' M' + r1(cx + 11 * k) + ',' + r1(topY + 22 * k) + ' L' + r1(cx + 12 * k) + ',' + r1(topY + 38 * k),
      TRUNK, r1(2.2 * k), ' stroke-linecap="round"'
    );
    if (withNodules) {
      out += dot(cx - 14 * k, topY + 20 * k, 4.5 * k, NODULE, TRUNK) +
        dot(cx + 13 * k, topY + 22 * k, 4.8 * k, NODULE, TRUNK) +
        dot(cx - 3 * k, topY + 30 * k, 4.2 * k, NODULE, TRUNK) +
        dot(cx + 18 * k, topY + 31 * k, 3.8 * k, NODULE, TRUNK);
    }
    return out;
  }

  function antIcon(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 5 * k, cy, 2.5 * k, INK) + dot(cx, cy, 2 * k, INK) + dot(cx + 5 * k, cy, 3 * k, INK) +
      path('M' + r1(cx - 2 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx - 4 * k) + ',' + r1(cy + 5 * k) +
        ' M' + r1(cx + 2 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx + 4 * k) + ',' + r1(cy + 5 * k), INK, r1(1.1 * k));
  }

  function sandDots(list, r, color) {
    var rad = r || 2.1, fill = color || SAND_DARK;
    return list.map(function (p) { return dot(p[0], p[1], rad, fill); }).join('');
  }

  function sunDisc(cx, cy, r, opts) {
    var o = opts || {}, s = dot(cx, cy, r, YELLOW, AMBER);
    if (o.rays) {
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += path(
          'M' + r1(cx + (r + 3) * Math.cos(a)) + ',' + r1(cy + (r + 3) * Math.sin(a)) +
          ' L' + r1(cx + (r + 8) * Math.cos(a)) + ',' + r1(cy + (r + 8) * Math.sin(a)),
          AMBER, 2, ' stroke-linecap="round"'
        );
      }
    }
    return s;
  }

  function waveLine(x1, x2, y, color) {
    var mid = (x1 + x2) / 2, q1 = (x1 + mid) / 2, q2 = (mid + x2) / 2;
    return path(
      'M' + r1(x1) + ',' + r1(y) +
      ' Q' + r1(q1) + ',' + r1(y - 3.5) + ' ' + r1(mid) + ',' + r1(y) +
      ' Q' + r1(q2) + ',' + r1(y + 3.5) + ' ' + r1(x2) + ',' + r1(y),
      color || SURF, 2.4, ' stroke-linecap="round"'
    );
  }

  function villageHouse(cx, baseY, s) {
    var k = s || 1;
    return rect(cx - 12 * k, baseY - 16 * k, 24 * k, 16 * k, '#fff7ed', LINE, 1.5, 1) +
      '<polygon points="' + r1(cx - 15 * k) + ',' + r1(baseY - 16 * k) + ' ' + r1(cx) + ',' + r1(baseY - 27 * k) + ' ' + r1(cx + 15 * k) + ',' + r1(baseY - 16 * k) + '" fill="' + RED + '" stroke="' + LINE + '" stroke-width="1.4"/>';
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How does the sand change? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SAND_OPTS = [
    q('Cát bay vào làng ít hơn', 'Less sand blows inland'),
    q('Gần như không đổi', 'About the same'),
    q('Cát bay vào làng nhiều hơn', 'More sand blows inland')
  ];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'sand', kind: kind, tag: tag, keys: [0, 1, 2], opts: SAND_OPTS, answer: answer, ask: ask, why: why };
  }
  var SAND_CASES = [
    sCase('s1', 'addRows', q('trồng thêm vài hàng cây lớn', 'more full casuarina rows'), 0,
      q('Giả sử một bãi cát có đai phi lao còn thưa trong gió vừa. Người ta trồng thêm vài hàng phi lao và cây đã lớn cao. Cát bay vào làng ra sao?',
        'Suppose a sandy beach has a sparse casuarina belt in moderate wind. Several more rows are planted and grow tall. How does sand blowing inland change?'),
      q('Thêm hàng phi lao lớn làm đai cây dày rộng hơn, chắn bớt luồng gió nên lượng cát thổi vào làng giảm đi.',
        'More tall rows thicken the belt and shield more wind, so less sand blows into the village.')),
    sCase('s2', 'rakeLitter', q('cào sạch lớp cành rụng', 'rake away fallen twigs'), 2,
      q('Giả sử một bãi cát có đai phi lao còn thưa trong gió vừa. Người ta cào sạch lớp cành rụng đang phủ mặt cát dưới tán cây. Cát bay vào làng ra sao?',
        'Suppose a sandy beach has a sparse casuarina belt in moderate wind. People rake away the fallen twigs covering the sand under the trees. How does sand blowing inland change?'),
      q('Mất lớp cành che phủ khiến mặt cát dưới tán lộ trần, gió dễ nhấc thêm cát cuốn về phía làng.',
        'Removing the twig cover leaves bare sand exposed under the trees, so wind lifts more sand inland.')),
    sCase('s3', 'cutGap', q('chặt trống khoảng giữa đai', 'clear a wide belt gap'), 2,
      q('Giả sử một bãi cát có đai phi lao còn thưa trong gió vừa. Người ta chặt trống một khoảng rộng ngay giữa đai cây. Cát bay vào làng ra sao?',
        'Suppose a sandy beach has a sparse casuarina belt in moderate wind. People cut a wide bare gap right through the middle of the belt. How does sand blowing inland change?'),
      q('Khoảng trống mở ra làm mất phần chắn ở giữa, gió thổi thông qua khe nên cát tiến vào làng nhiều hơn.',
        'The cleared opening removes the middle shield so wind rushes through and carries more sand inland.')),
    sCase('s4', 'paintSign', q('sơn lại biển tên khu rừng', 'repaint forest name sign'), 1,
      q('Giả sử một bãi cát có đai phi lao còn thưa trong gió vừa. Người ta sơn lại tấm biển tên khu rừng cho sáng đẹp, không đụng tới cây hay cát. Cát bay vào làng ra sao?',
        'Suppose a sandy beach has a sparse casuarina belt in moderate wind. Workers repaint the wooden forest sign without touching trees or sand. How does sand blowing inland change?'),
      q('Sơn lại tấm biển tên không làm đổi hàng cây, gió hay mặt cát nên lượng cát bay vào làng vẫn như cũ.',
        'Repainting the sign changes neither trees, wind nor sand cover, so sand blowing inland stays about the same.')),
    sCase('s5', 'shirtColor', q('đổi màu áo đội tuần rừng', 'change ranger shirt colour'), 1,
      q('Giả sử một bãi cát có đai phi lao còn thưa trong gió vừa. Đội tuần rừng đổi sang mặc áo màu mới khi đi kiểm tra ven biển. Cát bay vào làng ra sao?',
        'Suppose a sandy beach has a sparse casuarina belt in moderate wind. The forest patrol switches to a new shirt colour on duty. How does sand blowing inland change?'),
      q('Màu áo của đội tuần rừng không tác động tới gió biển hay độ phủ mặt cát nên lượng cát bay gần như không đổi.',
        'Uniform colour has no effect on sea wind or sand cover, so blowing sand stays about the same.')),
    sCase('s6', 'plantGrass', q('trồng cỏ phủ cát phía trước', 'plant grass on front sand'), 0,
      q('Giả sử một bãi cát có đai phi lao còn thưa trong gió vừa. Người ta trồng thêm cỏ phủ kín mặt cát trống ngay phía trước đai cây. Cát bay vào làng ra sao?',
        'Suppose a sandy beach has a sparse casuarina belt in moderate wind. People plant grass across the bare sand strip right in front of the belt. How does sand blowing inland change?'),
      q('Lớp cỏ mọc phía trước giữ chặt hạt cát ngay tại bãi, nên ít cát bị gió nhấc lên thổi vào làng hơn.',
        'Grass in front holds sand grains down on the beach, so fewer grains lift and blow inland.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['pineLeaf', q('lá thông mọc dài', 'long pine needles')],
      ['deadStem', q('cành đang héo khô', 'drying dead stem')],
      ['twigTeeth', q('cành, răng là lá', 'twig, teeth leaves')]
    ], 2,
      q('Tách một sợi trông như lá kim của phi lao thấy nhiều đốt nối nhau, quanh mỗi đốt có vòng răng tí hon. Dấu này nói gì?',
        'Pull apart one needle-like strand of casuarina and you see many joints, each ringed with tiny teeth. What does this clue say?'),
      q('Sợi xanh có đốt ấy chính là cành non, còn vòng răng tí hon quanh mỗi đốt mới là lá thật (Ý C).',
        'That jointed green strand is a young twig, and the tiny ring of teeth at each joint are the real leaves (Choice C).')),
    cCase('u2', [
      ['noduleN', q('vi khuẩn cấp đạm', 'bacteria fix nitrogen')],
      ['rootSick', q('rễ đang bị bệnh', 'roots have disease')],
      ['saltLump', q('cục muối đóng rễ', 'salt lumps on root')]
    ], 0,
      q('Rễ một cây phi lao non có nhiều nốt tròn nhỏ, còn tán cây lại xanh tốt ngay trên nền cát rất nghèo chất. Dấu này nói gì?',
        'A young casuarina’s roots carry many small round bumps while its crown stays lush green on very poor sand. What does this clue say?'),
      q('Trong các nốt tròn ở rễ có loại vi khuẩn giúp cây có nguồn đạm giữa cát nghèo (Ý A).',
        'Bacteria inside those round root bumps supply nitrogen so the tree thrives on poor sand (Choice A).')),
    cCase('u3', [
      ['shadeLitter', q('bóng, cành đỡ khô', 'litter slows drying')],
      ['seaLeak', q('nước mặn thấm lên', 'seawater seeps up')],
      ['rainOnly', q('mưa chỉ vào rừng', 'rain only in woods')]
    ], 0,
      q('Trưa nắng, sờ mặt cát dưới tán rừng phi lao thấy ẩm mát hơn hẳn mặt cát trống phơi nắng ngoài kia. Dấu này nói gì?',
        'At sunny noon, sand under a casuarina forest feels much damper and cooler than bare sun-baked sand outside. What does this clue say?'),
      q('Lớp cành rụng phủ cát cùng bóng tán cây làm mặt cát đỡ bị nắng gió hong khô nhanh (Ý A).',
        'Fallen twigs and canopy shade keep sun and wind from drying out the sand surface as fast (Choice A).')),
    cCase('u4', [
      ['rootsUp', q('rễ tự trồi lên', 'roots climb upward')],
      ['windStrip', q('gió đã bốc cát đi', 'wind blew sand away')],
      ['digCrab', q('cua biển đào mất', 'sea crabs dug it')]
    ], 1,
      q('Sau một mùa gió mạnh, những gốc phi lao đứng ngoài cùng sát bãi biển bị lộ trơ cả chùm rễ trên không. Dấu này nói gì?',
        'After a windy season, the outermost casuarina trees facing the beach stand with bare roots exposed in air. What does this clue say?'),
      q('Gió mạnh ở hàng cây ngoài cùng đã bốc lớp cát quanh gốc cuốn đi nơi khác (Ý B).',
        'Strong wind along the front row stripped the sand away from around the trunks (Choice B).')),
    cCase('u5', [
      ['sandFood', q('cát nuôi thân cây', 'sand feeds trunk')],
      ['tolerateBury', q('chịu cát lấp gốc', 'stands half burial')],
      ['fakeTree', q('cây khác mọc đè', 'new tree grew over')]
    ], 1,
      q('Một cây phi lao bị cát bay lấp tới nửa thân, vậy mà sau đó từ phần thân nhô lên vẫn nảy thêm nhiều chồi xanh mới. Dấu này nói gì?',
        'A casuarina is buried halfway up its trunk by drifting sand, yet fresh green shoots still sprout above the sand. What does this clue say?'),
      q('Cây phi lao có sức chịu được khi bị cát vùi lấp một phần thân mà vẫn sống tiếp (Ý B).',
        'Casuarina can tolerate partial sand burial and keep sprouting new shoots (Choice B).')),
    cCase('u6', [
      ['treeSeed', q('phi lao mọc ra cỏ', 'trees sprout grass')],
      ['hideSea', q('kiến sợ sóng biển', 'ants fear sea waves')],
      ['mildSpot', q('rừng dịu nắng gió', 'trees soften site')]
    ], 2,
      q('Dưới tán rừng phi lao có nhiều bụi cỏ và đàn kiến, còn ngoài bãi cát trống gần đó hầu như chẳng thấy loài nào. Dấu này nói gì?',
        'Grass tufts and ants abound beneath the casuarina canopy, while bare sand nearby holds almost nothing. What does this clue say?'),
      q('Rừng phi lao đã làm gió, nắng và mặt cát dịu bớt khắc nghiệt nên sinh vật khác tới ở được (Ý C).',
        'The casuarina forest softened wind, sun and dry sand so other living things could settle there (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'sand', task: 'b8pl-t1',
      name: q('Đổi thế này thì cát ra sao?', 'How does the sand change?'),
      rule: q('Mỗi câu giả sử có một thay đổi trên bãi cát có đai phi lao thưa, gió vừa. Con đoán cát bay vào làng ít hơn, gần như không đổi hay nhiều hơn.',
        'Each case changes one thing on a supposed beach with a sparse casuarina belt in moderate wind. Guess if less, about the same, or more sand blows inland.'),
      cases: SAND_CASES
    },
    {
      id: 'clue', task: 'b8pl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế ở rừng phi lao ven biển rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue from coastal casuarina rows, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSandEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, never the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      rect(20, 128, 160, 32, SAND, null, 0, 6) +
      path('M20,128 H180', SAND_DARK, 1.8) +
      rect(20, 138, 28, 22, WATER, null, 0, 4) +
      waveLine(22, 46, 142);
    if (kind === 'addRows') {
      s += casuarina(78, 130, 56) + casuarina(104, 130, 62) + casuarina(130, 130, 60) + casuarina(154, 130, 54) +
        litterLayer(68, 164, 130);
    } else if (kind === 'rakeLitter') {
      s += casuarina(82, 130, 60) + casuarina(124, 130, 60) +
        /* Rake pulling twigs off the sand */
        path('M138,112 L166,134 M160,138 L172,128 M163,140 L170,133 M158,136 L165,129', RED, 2.4, ' stroke-linecap="round"') +
        KL.svg.arrow(132, 146, 168, 146, RED, 3.5);
    } else if (kind === 'cutGap') {
      s += casuarina(62, 130, 58) + casuarina(152, 130, 58) +
        /* Cut stumps in the wide middle gap */
        rect(92, 122, 10, 8, TRUNK, LINE, 1.2, 1) + rect(116, 122, 10, 8, TRUNK, LINE, 1.2, 1) +
        path('M82,82 H134', RED, 2, ' stroke-dasharray="4 3"');
    } else if (kind === 'paintSign') {
      s += casuarina(78, 130, 58) + casuarina(116, 130, 58) + litterLayer(68, 128, 130) +
        /* Repainted wooden forest sign */
        path('M152,130 V96', TRUNK, 3) +
        rect(136, 78, 34, 20, YELLOW, AMBER, 2, 3) +
        path('M142,88 H164', BLUE, 2.6, ' stroke-linecap="round"');
    } else if (kind === 'shirtColor') {
      s += casuarina(76, 130, 58) + casuarina(112, 130, 58) + litterLayer(66, 124, 130) +
        /* Ranger with new blue shirt beside belt */
        dot(154, 102, 5.5, '#fed7aa', LINE) +
        rect(146, 108, 16, 14, BLUE, LINE, 1.4, 3) +
        path('M150,122 V132 M158,122 V132', LINE, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'plantGrass') {
      s += casuarina(116, 130, 58) + casuarina(148, 130, 58) + litterLayer(108, 160, 130) +
        grassTuft(62, 130, 13) + grassTuft(78, 130, 15) + grassTuft(94, 130, 13);
    }
    return s;
  }

  function drawSandResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10) +
      rect(226, 128, 154, 32, SAND, null, 0, 6) +
      path('M226,128 H380', SAND_DARK, 1.6) +
      villageHouse(310, 128, 0.95);
    if (ans === 0) {
      s += sandDots([[246, 108], [262, 118]], 2.2, SAND_DARK) +
        KL.svg.arrow(356, 42, 356, 108, GREEN, 5);
    } else if (ans === 1) {
      s += sandDots([[242, 92], [258, 104], [274, 96], [252, 116], [276, 114]], 2.2, SAND_DARK) +
        path('M338,68 H368 M338,82 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += sandDots([
        [236, 76], [250, 86], [264, 78], [278, 88], [292, 82],
        [242, 102], [256, 112], [270, 104], [284, 114], [298, 108], [322, 116]
      ], 2.4, SAND_DARK) +
        KL.svg.arrow(356, 108, 356, 40, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'pineLeaf') {
      s += path('M' + (cx - 14) + ',' + (cy + 12) + ' L' + (cx - 4) + ',' + (cy - 12) +
        ' M' + (cx - 4) + ',' + (cy + 12) + ' L' + (cx + 4) + ',' + (cy - 12) +
        ' M' + (cx + 6) + ',' + (cy + 12) + ' L' + (cx + 14) + ',' + (cy - 12), TWIG, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'deadStem') {
      s += path('M' + (cx - 14) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy - 8) + ' ' + (cx + 14) + ',' + (cy + 6), LITTER, 3, ' stroke-linecap="round"');
    } else if (kind === 'twigTeeth') {
      s += twigZoom(cx, cy, 0.44);
    } else if (kind === 'noduleN') {
      s += noduleRoot(cx, cy - 16, 0.72, true);
    } else if (kind === 'rootSick') {
      s += noduleRoot(cx, cy - 16, 0.72, false) + crossMark(cx + 10, cy + 6, 5);
    } else if (kind === 'saltLump') {
      s += rect(cx - 10, cy - 10, 10, 10, '#ffffff', SLATE, 1.4, 1) + rect(cx, cy, 10, 10, '#ffffff', SLATE, 1.4, 1);
    } else if (kind === 'shadeLitter') {
      s += rect(cx - 18, cy + 4, 36, 12, HUMUS, null, 0, 2) +
        litterLayer(cx - 16, cx + 16, cy + 4) + dot(cx, cy - 8, 5, SURF);
    } else if (kind === 'seaLeak') {
      s += rect(cx - 18, cy + 4, 36, 12, WATER, null, 0, 2) +
        path('M' + cx + ',' + (cy + 8) + ' V' + (cy - 10), SURF, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'rainOnly') {
      s += dot(cx - 8, cy - 8, 5, SLATE) + dot(cx, cy - 10, 6, SLATE) + dot(cx + 8, cy - 8, 5, SLATE) +
        path('M' + (cx - 6) + ',' + cy + ' V' + (cy + 10) + ' M' + (cx + 4) + ',' + cy + ' V' + (cy + 10), BLUE, 2);
    } else if (kind === 'rootsUp') {
      s += path('M' + cx + ',' + (cy + 12) + ' V' + (cy - 10) + ' M' + (cx - 6) + ',' + (cy - 4) + ' L' + cx + ',' + (cy - 11) + ' L' + (cx + 6) + ',' + (cy - 4), TRUNK, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'windStrip') {
      s += casuarina(cx + 4, cy + 12, 26, { exposedRoots: true }) +
        path('M' + (cx - 18) + ',' + (cy - 2) + ' H' + (cx - 4) + ' M' + (cx - 18) + ',' + (cy + 6) + ' H' + (cx - 6), SURF, 2, ' stroke-linecap="round"');
    } else if (kind === 'digCrab') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="9" ry="6" fill="#ea580c" stroke="' + LINE + '" stroke-width="1.2"/>' +
        path('M' + (cx - 8) + ',' + (cy - 3) + ' L' + (cx - 14) + ',' + (cy - 8) + ' M' + (cx + 8) + ',' + (cy - 3) + ' L' + (cx + 14) + ',' + (cy - 8), LINE, 1.6);
    } else if (kind === 'sandFood') {
      s += rect(cx - 18, cy + 2, 36, 14, SAND, SAND_DARK, 1.2, 2) +
        path('M' + cx + ',' + (cy + 10) + ' V' + (cy - 10), AMBER, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'tolerateBury') {
      s += rect(cx - 18, cy + 2, 36, 14, SAND, SAND_DARK, 1.2, 2) +
        casuarina(cx, cy + 12, 28, { sprout: true });
    } else if (kind === 'fakeTree') {
      s += casuarina(cx - 7, cy + 14, 24) + casuarina(cx + 9, cy + 14, 18);
    } else if (kind === 'treeSeed') {
      s += casuarina(cx, cy + 12, 24) + dot(cx - 10, cy + 12, 2.5, TWIG_LIGHT) + dot(cx + 10, cy + 12, 2.5, TWIG_LIGHT);
    } else if (kind === 'hideSea') {
      s += waveLine(cx - 18, cx + 18, cy + 6) + antIcon(cx, cy - 6, 0.9);
    } else if (kind === 'mildSpot') {
      s += rect(cx - 18, cy + 6, 36, 10, SAND, null, 0, 2) +
        grassTuft(cx - 8, cy + 8, 12) + antIcon(cx + 8, cy + 4, 0.9);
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
    if (c.game === 'sand') {
      s += drawSandEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSandResult(c.answer);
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
    KL.ui.addStyle('b8-casuarina-w', '.b8pl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8pl .wk-seg{flex-wrap:wrap}.b8pl .wk-seg button{min-height:46px;min-width:48px}.b8pl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8pl'), redraw = [];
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
    marks: marks, SAND_CASES: SAND_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, casuarina: casuarina, grassTuft: grassTuft,
      litterLayer: litterLayer, twigZoom: twigZoom, noduleRoot: noduleRoot,
      antIcon: antIcon, sandDots: sandDots, sunDisc: sunDisc, waveLine: waveLine,
      villageHouse: villageHouse, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-casuarina/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
