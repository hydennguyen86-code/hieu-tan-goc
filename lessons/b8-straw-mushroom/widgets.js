/* Widget for b8-straw-mushroom: (1) how a supposed straw-mushroom bed that is slightly dry and
 * fruiting sparsely fares (grows better, about the same, or grows worse) when one change happens,
 * (2) reading six real-world clues on straw-mushroom beds (white mycelium threads inside straw,
 * warm steaming compost pile in shade, softened brittle old straw, buds only on moist side,
 * egg-shaped buds opening like umbrellas by afternoon, spent straw pile sinking lower after harvest).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|kg|ngày|khay|mô|câu|lần|búp|lượt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|kg|days?|trays?|beds?|cases?|times?|sentences?|batches?)(?![a-z²³])/g, '$1\u00a0$2');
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
    STRAW = '#facc15', STRAW_LIGHT = '#fef08a', STRAW_MOIST = '#ca8a04',
    STRAW_SOGGY = '#854d0e', STRAW_DARK = '#713f12', SOIL = '#a18072',
    CAP = '#94a3b8', STEM = '#f8fafc', VOLVA = '#cbd5e1',
    LEAF = '#22c55e', LEAF_DARK = '#15803d',
    BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047';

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

  /** Straw mushroom at (cx, baseY), scale s. opts: { open, wilted } */
  function mushroomBud(cx, baseY, s, opts) {
    var k = s || 1, o = opts || {};
    var capFill = o.wilted ? '#a8a29e' : CAP;
    var stemFill = o.wilted ? '#e7e5e4' : STEM;
    var out = '';
    if (o.open) {
      out += rect(cx - 3.2 * k, baseY - 19 * k, 6.4 * k, 17 * k, stemFill, LINE, r1(1.3 * k), r1(2 * k)) +
        '<path d="M' + r1(cx - 14 * k) + ',' + r1(baseY - 17 * k) +
        ' Q' + r1(cx) + ',' + r1(baseY - 30 * k) + ' ' + r1(cx + 14 * k) + ',' + r1(baseY - 17 * k) +
        ' Z" fill="' + capFill + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>';
    } else {
      out += '<ellipse cx="' + r1(cx) + '" cy="' + r1(baseY - 11 * k) + '" rx="' + r1(7.2 * k) + '" ry="' + r1(9.5 * k) +
        '" fill="' + capFill + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>' +
        '<ellipse cx="' + r1(cx) + '" cy="' + r1(baseY - 6 * k) + '" rx="' + r1(5.8 * k) + '" ry="' + r1(5 * k) +
        '" fill="' + stemFill + '"/>';
    }
    /* Cup-like volva at the base */
    out += '<path d="M' + r1(cx - 6.8 * k) + ',' + r1(baseY - 6 * k) +
      ' Q' + r1(cx) + ',' + r1(baseY + 2 * k) + ' ' + r1(cx + 6.8 * k) + ',' + r1(baseY - 6 * k) +
      ' L' + r1(cx + 5 * k) + ',' + r1(baseY) + ' L' + r1(cx - 5 * k) + ',' + r1(baseY) + ' Z" fill="' + VOLVA +
      '" stroke="' + LINE + '" stroke-width="' + r1(1.2 * k) + '"/>';
    return out;
  }

  /** Low, wide straw-mushroom bed centred at (cx, baseY) with width w and height h (w > 2*h).
   *  opts: { dry, moist, soggy, hyphae, cover, buds, openCaps, wilted, steam } */
  function strawBed(cx, baseY, w, h, opts) {
    var o = opts || {};
    var fill = o.soggy ? STRAW_SOGGY : o.dry ? STRAW_LIGHT : o.moist ? STRAW_MOIST : STRAW;
    var x0 = cx - w / 2, x1 = cx + w / 2, topY = baseY - h;
    var s = '<path d="M' + r1(x0) + ',' + r1(baseY) +
      ' L' + r1(x0 + w * 0.1) + ',' + r1(topY + h * 0.16) +
      ' Q' + r1(cx) + ',' + r1(topY - h * 0.18) + ' ' + r1(x1 - w * 0.1) + ',' + r1(topY + h * 0.16) +
      ' L' + r1(x1) + ',' + r1(baseY) + ' Z" fill="' + fill + '" stroke="' + STRAW_DARK + '" stroke-width="1.8"/>';
    /* Straw stalk texture lines inside the mound */
    var yMid = baseY - h * 0.42;
    s += path(
      'M' + r1(x0 + w * 0.16) + ',' + r1(yMid) + ' L' + r1(x0 + w * 0.34) + ',' + r1(yMid - 4) +
      ' M' + r1(x0 + w * 0.42) + ',' + r1(yMid + 4) + ' L' + r1(x0 + w * 0.62) + ',' + r1(yMid - 2) +
      ' M' + r1(x0 + w * 0.68) + ',' + r1(yMid + 2) + ' L' + r1(x0 + w * 0.84) + ',' + r1(yMid - 4),
      STRAW_DARK, 1.4, ' stroke-linecap="round"'
    );
    /* White mycelium threads woven INSIDE the straw bed */
    if (o.hyphae) {
      s += path(
        'M' + r1(x0 + w * 0.2) + ',' + r1(baseY - h * 0.28) +
        ' Q' + r1(x0 + w * 0.35) + ',' + r1(baseY - h * 0.66) + ' ' + r1(cx) + ',' + r1(baseY - h * 0.35) +
        ' Q' + r1(x0 + w * 0.65) + ',' + r1(baseY - h * 0.18) + ' ' + r1(x0 + w * 0.8) + ',' + r1(baseY - h * 0.52) +
        ' M' + r1(x0 + w * 0.32) + ',' + r1(baseY - h * 0.52) + ' L' + r1(x0 + w * 0.46) + ',' + r1(baseY - h * 0.68) +
        ' M' + r1(x0 + w * 0.58) + ',' + r1(baseY - h * 0.32) + ' L' + r1(x0 + w * 0.7) + ',' + r1(baseY - h * 0.64),
        '#ffffff', 2.2, ' stroke-linecap="round"'
      );
    }
    /* Dry straw cloak covering the bed */
    if (o.cover) {
      s += path(
        'M' + r1(x0 + w * 0.06) + ',' + r1(topY + h * 0.24) +
        ' Q' + r1(cx) + ',' + r1(topY - h * 0.34) + ' ' + r1(x1 - w * 0.06) + ',' + r1(topY + h * 0.24),
        '#d97706', 4.2, ' stroke-linecap="round"'
      );
    }
    /* Mushroom buds emerging on the surface of the bed */
    var buds = o.buds || 0;
    for (var i = 0; i < buds; i++) {
      var bx = x0 + w * (0.22 + (buds === 1 ? 0.28 : i * 0.56 / (buds - 1)));
      var by = topY + h * 0.14 + Math.abs(bx - cx) * 0.05;
      s += mushroomBud(bx, by, o.budScale || 0.72, { open: !!o.openCaps, wilted: !!o.wilted });
    }
    if (o.steam) {
      s += path(
        'M' + r1(cx - 18) + ',' + r1(topY - 6) + ' Q' + r1(cx - 22) + ',' + r1(topY - 16) + ' ' + r1(cx - 16) + ',' + r1(topY - 26) +
        ' M' + r1(cx) + ',' + r1(topY - 10) + ' Q' + r1(cx + 5) + ',' + r1(topY - 20) + ' ' + r1(cx) + ',' + r1(topY - 30) +
        ' M' + r1(cx + 18) + ',' + r1(topY - 6) + ' Q' + r1(cx + 14) + ',' + r1(topY - 16) + ' ' + r1(cx + 20) + ',' + r1(topY - 26),
        ORANGE, 2.2, ' stroke-linecap="round"'
      );
    }
    return s;
  }

  /** Composting straw pile (taller dome) centred at (cx, baseY). */
  function compostPile(cx, baseY, w, h, opts) {
    var o = opts || {};
    var x0 = cx - w / 2, x1 = cx + w / 2, topY = baseY - h;
    var s = '<path d="M' + r1(x0) + ',' + r1(baseY) +
      ' Q' + r1(cx) + ',' + r1(topY - h * 0.35) + ' ' + r1(x1) + ',' + r1(baseY) + ' Z" fill="' +
      (o.wet ? STRAW_MOIST : STRAW) + '" stroke="' + STRAW_DARK + '" stroke-width="1.8"/>';
    s += path(
      'M' + r1(cx - w * 0.24) + ',' + r1(baseY - h * 0.3) + ' L' + r1(cx - w * 0.05) + ',' + r1(baseY - h * 0.45) +
      ' M' + r1(cx + w * 0.05) + ',' + r1(baseY - h * 0.24) + ' L' + r1(cx + w * 0.26) + ',' + r1(baseY - h * 0.36),
      STRAW_DARK, 1.5, ' stroke-linecap="round"'
    );
    if (o.steam) {
      s += path(
        'M' + r1(cx - 16) + ',' + r1(topY - 4) + ' Q' + r1(cx - 21) + ',' + r1(topY - 16) + ' ' + r1(cx - 14) + ',' + r1(topY - 28) +
        ' M' + r1(cx) + ',' + r1(topY - 8) + ' Q' + r1(cx + 6) + ',' + r1(topY - 20) + ' ' + r1(cx) + ',' + r1(topY - 32) +
        ' M' + r1(cx + 16) + ',' + r1(topY - 4) + ' Q' + r1(cx + 11) + ',' + r1(topY - 16) + ' ' + r1(cx + 18) + ',' + r1(topY - 28),
        RED, 2.4, ' stroke-linecap="round"'
      );
    }
    return s;
  }

  /** Rice plant tuft at (cx, baseY), scale s. */
  function ricePlant(cx, baseY, s) {
    var k = s || 1;
    return path(
      'M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx - 14 * k) + ',' + r1(baseY - 28 * k) + ' ' + r1(cx - 24 * k) + ',' + r1(baseY - 44 * k) +
      ' M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx - 4 * k) + ',' + r1(baseY - 34 * k) + ' ' + r1(cx - 8 * k) + ',' + r1(baseY - 56 * k) +
      ' M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx + 12 * k) + ',' + r1(baseY - 30 * k) + ' ' + r1(cx + 22 * k) + ',' + r1(baseY - 48 * k),
      LEAF_DARK, r1(2.8 * k), ' stroke-linecap="round"'
    ) +
      path(
        'M' + r1(cx) + ',' + r1(baseY - 6 * k) + ' Q' + r1(cx + 4 * k) + ',' + r1(baseY - 42 * k) + ' ' + r1(cx + 14 * k) + ',' + r1(baseY - 54 * k),
        LEAF, r1(2.4 * k), ' stroke-linecap="round"'
      ) +
      dot(cx + 14 * k, baseY - 54 * k, 3.2 * k, STRAW, AMBER) +
      dot(cx + 18 * k, baseY - 49 * k, 3 * k, STRAW, AMBER) +
      dot(cx - 8 * k, baseY - 55 * k, 3 * k, STRAW, AMBER);
  }

  /** Sun disc at (cx, cy), radius r. opts: { rays } */
  function sunDisc(cx, cy, r, opts) {
    var o = opts || {}, s = dot(cx, cy, r, YELLOW, AMBER);
    if (o.rays) {
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += path(
          'M' + r1(cx + (r + 3) * Math.cos(a)) + ',' + r1(cy + (r + 3) * Math.sin(a)) +
          ' L' + r1(cx + (r + 9) * Math.cos(a)) + ',' + r1(cy + (r + 9) * Math.sin(a)),
          AMBER, 2.2, ' stroke-linecap="round"'
        );
      }
    }
    return s;
  }

  function cloud(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 10 * k, cy + 2 * k, 9 * k, '#e2e8f0', SLATE) +
      dot(cx + 10 * k, cy + 2 * k, 9 * k, '#e2e8f0', SLATE) +
      dot(cx, cy - 3 * k, 11 * k, '#f8fafc', SLATE) +
      rect(cx - 11 * k, cy + 2 * k, 22 * k, 9 * k, '#f8fafc', null, 0, 2);
  }

  function tray(x, y, w, h, opts) {
    var o = opts || {};
    var s = rect(x, y, w, h, '#e2e8f0', LINE, 1.8, 4) +
      rect(x + 4, y + 6, w - 8, h - 10, o.moist ? STRAW_MOIST : STRAW, STRAW_DARK, 1.3, 3);
    if (o.hyphae) {
      s += path(
        'M' + r1(x + 12) + ',' + r1(y + h * 0.5) + ' Q' + r1(x + w * 0.35) + ',' + r1(y + 10) + ' ' + r1(x + w * 0.52) + ',' + r1(y + h * 0.56) +
        ' Q' + r1(x + w * 0.72) + ',' + r1(y + h - 8) + ' ' + r1(x + w - 12) + ',' + r1(y + h * 0.44) +
        ' M' + r1(x + w * 0.3) + ',' + r1(y + h * 0.65) + ' L' + r1(x + w * 0.45) + ',' + r1(y + 12) +
        ' M' + r1(x + w * 0.62) + ',' + r1(y + 12) + ' L' + r1(x + w * 0.76) + ',' + r1(y + h * 0.72),
        '#ffffff', 2.2, ' stroke-linecap="round"'
      );
    }
    return s;
  }

  function signPost(cx, groundY, s) {
    var k = s || 1;
    return rect(cx - 2.5 * k, groundY - 28 * k, 5 * k, 28 * k, '#78350f', LINE, 1.3, 1) +
      rect(cx - 18 * k, groundY - 48 * k, 36 * k, 22 * k, '#ffffff', LINE, 1.8, 4) +
      path('M' + r1(cx - 11 * k) + ',' + r1(groundY - 40 * k) + ' H' + r1(cx + 11 * k) +
        ' M' + r1(cx - 11 * k) + ',' + r1(groundY - 33 * k) + ' H' + r1(cx + 6 * k), SLATE, 2, ' stroke-linecap="round"');
  }

  function basket(cx, baseY, s, color) {
    var k = s || 1;
    return '<polygon points="' +
      r1(cx - 16 * k) + ',' + r1(baseY - 18 * k) + ' ' +
      r1(cx + 16 * k) + ',' + r1(baseY - 18 * k) + ' ' +
      r1(cx + 12 * k) + ',' + r1(baseY) + ' ' +
      r1(cx - 12 * k) + ',' + r1(baseY) + '" fill="' + (color || '#facc15') + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
      path('M' + r1(cx - 13 * k) + ',' + r1(baseY - 10 * k) + ' H' + r1(cx + 13 * k), LINE, 1.2);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How do the mushrooms fare? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var GROW_OPTS = [
    q('Nấm mọc tốt hơn', 'Grow better'),
    q('Gần như không đổi', 'About the same'),
    q('Nấm mọc kém hơn', 'Grow worse')
  ];
  function gCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'grow', kind: kind, tag: tag, keys: [0, 1, 2], opts: GROW_OPTS, answer: answer, ask: ask, why: why };
  }
  var GROW = [
    gCase('m1', 'mist', q('tưới phun ẩm vừa', 'mist to moisten'), 0,
      q('Giả sử một mô nấm rơm đang hơi khô và ra nấm thưa. Người trồng tưới phun nhẹ cho rơm ẩm vừa, vắt thấy rịn ở kẽ tay. Nấm ra sao?',
        'Suppose a straw-mushroom bed is slightly dry and fruiting sparsely. The grower mists gently until squeezed straw beads at the fingers. How do the mushrooms fare?'),
      q('Rơm chuyển từ hơi khô sang ẩm vừa giúp tơ nấm khoẻ hơn và nụ mọc đều hơn.',
        'Bringing slightly dry straw to moderate moisture helps threads thrive and buds sprout more evenly.')),
    gCase('m2', 'sun', q('dỡ áo, nắng chiếu thẳng', 'uncover in harsh sun'), 2,
      q('Giả sử một mô nấm rơm đang hơi khô và ra nấm thưa. Người trồng dỡ hết áo mô, để nắng trưa chiếu thẳng vào nụ nấm. Nấm ra sao?',
        'Suppose a straw-mushroom bed is slightly dry and fruiting sparsely. The grower strips off all cover straw, leaving buds in direct midday sun. How do the mushrooms fare?'),
      q('Nắng trưa chiếu thẳng làm mặt mô khô nóng gắt khiến nụ nấm dễ chết, nấm mọc kém hẳn.',
        'Direct midday sun bakes and dries the bed surface, killing buds so growth drops sharply.')),
    gCase('m3', 'flood', q('dìm mô ngập nước cả ngày', 'flood bed all day'), 2,
      q('Giả sử một mô nấm rơm đang hơi khô và ra nấm thưa. Người trồng dìm cả mô rơm ngập sâu trong nước suốt cả ngày. Nấm ra sao?',
        'Suppose a straw-mushroom bed is slightly dry and fruiting sparsely. The bed is submerged deep under water all day. How do the mushrooms fare?'),
      q('Dìm ngập nước cả ngày làm mô rơm sũng úng khiến tơ và nụ dễ thối hỏng, nấm mọc kém đi.',
        'Submerging the bed all day leaves straw waterlogged so threads and buds easily rot.')),
    gCase('m4', 'sign', q('thay biển tên chủ mô', 'swap owner name sign'), 1,
      q('Giả sử một mô nấm rơm đang hơi khô và ra nấm thưa. Người trồng thay tấm biển gỗ ghi tên chủ mô dựng ở đầu luống. Nấm ra sao?',
        'Suppose a straw-mushroom bed is slightly dry and fruiting sparsely. The grower replaces the wooden owner name sign at the end of the row. How do the mushrooms fare?'),
      q('Đổi tấm biển tên dựng ngoài luống không làm đổi độ ẩm, độ ấm hay nguồn rơm của mô nấm.',
        'Swapping a row name sign changes neither moisture, warmth nor straw inside the bed.')),
    gCase('m5', 'basket', q('đổi màu rổ đựng nấm', 'switch harvest basket'), 1,
      q('Giả sử một mô nấm rơm đang hơi khô và ra nấm thưa. Người hái đổi chiếc rổ đựng nấm sang một chiếc rổ màu khác. Nấm ra sao?',
        'Suppose a straw-mushroom bed is slightly dry and fruiting sparsely. The picker switches to a harvest basket of another colour. How do the mushrooms fare?'),
      q('Màu sắc chiếc rổ dùng khi hái không tác động gì tới điều kiện mọc của mô nấm rơm.',
        'The colour of the picking basket has no effect on growing conditions in the straw bed.')),
    gCase('m6', 'cover', q('trở lạnh, phủ giữ ấm', 'cold spell, warm cover'), 0,
      q('Giả sử một mô nấm rơm đang hơi khô và ra nấm thưa. Trời trở lạnh, người trồng đậy thêm tấm phủ giữ ấm nhưng vẫn chừa chỗ thoáng. Nấm ra sao?',
        'Suppose a straw-mushroom bed is slightly dry and fruiting sparsely. When weather turns cool, the grower adds a warm cover while leaving air vents. How do the mushrooms fare?'),
      q('Giữ cho mô ấm hơn lúc trời trở lạnh mà vẫn thoáng giúp tơ nấm và nụ mọc tốt hơn.',
        'Keeping the bed warmer during a cool spell while staying airy helps threads and buds grow better.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['riceRoot', q('rễ lúa mọc mới', 'new rice roots')],
      ['cobweb', q('mạng nhện giăng', 'spider cobwebs')],
      ['hyphae', q('tơ nấm lan ăn rơm', 'mycelium in straw')]
    ], 2,
      q('Bới nhẹ lớp rơm trong mô, thấy nhiều sợi trắng mảnh đan chằng chịt khắp các cọng rơm. Dấu này nói gì?',
        'Parting the straw inside a bed reveals many fine white threads woven across the stalks. What does this clue say?'),
      q('Những sợi trắng mảnh đó là tơ nấm đang lan khắp mô để lấy thức ăn từ rơm (Ý C).',
        'Those fine white threads are mycelium spreading through the bed to feed on straw (Choice C).')),
    cCase('u2', [
      ['microbeHeat', q('vi sinh toả nhiệt', 'microbes make heat')],
      ['sunHeat', q('nắng chiếu nóng', 'sun heated pile')],
      ['fireHeat', q('rơm tự bốc lửa', 'straw caught fire')]
    ], 0,
      q('Đống rơm mới tưới nước và chất ủ bốc hơi nóng hầm hập dù cả ngày trời râm mát. Dấu này nói gì?',
        'A freshly wetted compost pile of straw steams with heat even on a cloudy day. What does this clue say?'),
      q('Các vi sinh vật có sẵn trong rơm hoạt động mạnh toả nhiệt làm đống ủ nóng lên (Ý A).',
        'Microbes already on the straw work hard and release heat, warming the compost pile (Choice A).')),
    cCase('u3', [
      ['cutCellulose', q('tơ cắt cellulose', 'cellulose broken')],
      ['washOut', q('nước rửa hết xơ', 'water washed fibre')],
      ['antBite', q('kiến gặm cọng rơm', 'ants bit stalks')]
    ], 0,
      q('Cọng rơm cũ nằm trong mô nấm trở nên mềm và dễ đứt hẳn so với rơm khô mới. Dấu này nói gì?',
        'Old straw stalks from a mushroom bed feel much softer and break more easily than fresh straw. What does this clue say?'),
      q('Tơ nấm đã tiết enzyme cắt cellulose trong rơm thành đường nhỏ để hút vào (Ý A).',
        'Mycelium released enzymes that cut straw cellulose into small sugars to absorb (Choice A).')),
    cCase('u4', [
      ['fearEdge', q('nấm sợ mé ngoài', 'fears outer edge')],
      ['needMoist', q('nụ cần rơm đủ ẩm', 'buds need moisture')],
      ['likeDry', q('nụ ưa chỗ khô', 'prefers dry spots')]
    ], 1,
      q('Trên cùng một vạt mô nấm rơm, mé bị khô không có nụ nào còn mé ẩm vừa lại mọc đầy nụ. Dấu này nói gì?',
        'On the same straw bed, the dry edge has no buds while the moderately moist edge is packed with buds. What does this clue say?'),
      q('Nụ nấm cần độ ẩm vừa đủ để phát triển; chỗ quá khô làm tơ yếu và nụ chết (Ý B).',
        'Mushroom buds need enough moisture; spots that dry out weaken threads and kill buds (Choice B).')),
    cCase('u5', [
      ['bugSplit', q('sâu cắn bung mũ', 'bugs split caps')],
      ['growFast', q('nấm lớn rất nhanh', 'grows very fast')],
      ['windFlip', q('gió thổi lật mũ', 'wind flipped cap')]
    ], 1,
      q('Sáng sớm búp nấm rơm còn tròn như quả trứng, tới chiều quay lại nhiều cây đã xoè rộng thành dù. Dấu này nói gì?',
        'Egg-shaped straw-mushroom buds seen early in the morning have already opened like umbrellas by afternoon. What does this clue say?'),
      q('Quả thể nấm rơm lớn và nở dù rất nhanh nên người trồng thường hái sáng sớm và chiều (Ý B).',
        'Straw-mushroom fruiting bodies grow and open very fast, so growers pick them morning and afternoon (Choice B).')),
    cCase('u6', [
      ['windTake', q('gió cuốn bớt rơm', 'wind blew straw')],
      ['coldShrink', q('rơm tự co nhỏ lại', 'straw just shrank')],
      ['decomposed', q('chất bị phân giải', 'matter decomposed')]
    ], 2,
      q('Sau vụ hái nấm, đống rơm mục xẹp thấp hẳn so với lúc mới chất dù chẳng ai lấy bớt đi. Dấu này nói gì?',
        'After harvest, the rotting straw pile sits much lower than at the start even though nobody took any away. What does this clue say?'),
      q('Một phần chất trong rơm đã bị nấm và vi sinh vật phân giải trong suốt vụ trồng (Ý C).',
        'Part of the matter in the straw was broken down by fungi and microbes during the crop (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'grow', task: 'b8nr-t1',
      name: q('Làm thế thì nấm ra sao?', 'How do the mushrooms fare?'),
      rule: q('Mỗi câu giả sử có một thay đổi ở mô nấm rơm hơi khô, đang ra nấm thưa. Con đoán nấm mọc tốt hơn, gần như không đổi hay kém hơn.',
        'In each case, one change happens to a supposed slightly dry, sparsely fruiting bed. Guess whether mushrooms grow better, stay about the same, or grow worse.'),
      cases: GROW
    },
    {
      id: 'clue', task: 'b8nr-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu trên mô nấm rơm rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each clue from a straw-mushroom bed, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawGrowEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the action/change, never the outcome */
    var s = '';
    if (kind === 'mist') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        rect(20, 126, 160, 34, SOIL, null, 0, 6) +
        strawBed(100, 134, 124, 34, { moist: true }) +
        dot(66, 62, 3, SURF) + dot(88, 52, 3, SURF) + dot(112, 54, 3, SURF) + dot(134, 64, 3, SURF) +
        dot(78, 78, 2.8, SURF) + dot(102, 74, 2.8, SURF) + dot(124, 80, 2.8, SURF);
    } else if (kind === 'sun') {
      s += rect(18, 18, 164, 144, '#fffbeb', LINE, 2, 10) +
        rect(20, 126, 160, 34, SOIL, null, 0, 6) +
        sunDisc(142, 46, 13, { rays: true }) +
        path('M124,62 L92,94 M136,68 L112,96', ORANGE, 2.6, ' stroke-linecap="round"') +
        strawBed(96, 134, 124, 34, { dry: true, buds: 2, budScale: 0.6 });
    } else if (kind === 'flood') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        rect(20, 80, 160, 80, WATER, null, 0, 6) +
        path('M20,80 Q60,74 100,80 Q140,86 180,80', SURF, 3) +
        strawBed(100, 146, 122, 34, { soggy: true });
    } else if (kind === 'sign') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        rect(20, 126, 160, 34, SOIL, null, 0, 6) +
        strawBed(74, 134, 92, 30, { dry: true, buds: 1, budScale: 0.6 }) +
        signPost(148, 134, 0.95);
    } else if (kind === 'basket') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        rect(20, 126, 160, 34, SOIL, null, 0, 6) +
        strawBed(74, 134, 92, 30, { dry: true, buds: 1, budScale: 0.6 }) +
        basket(146, 136, 1.05, '#facc15');
    } else if (kind === 'cover') {
      s += rect(18, 18, 164, 144, '#f1f5f9', LINE, 2, 10) +
        rect(20, 126, 160, 34, SOIL, null, 0, 6) +
        strawBed(100, 134, 120, 32, { moist: true }) +
        path('M36,126 Q100,72 164,126', '#64748b', 4, ' stroke-linecap="round"') +
        path('M152,116 L168,110 M154,124 L172,122', SURF, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  function drawGrowResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10) +
      rect(226, 126, 154, 34, SOIL, null, 0, 6);
    if (ans === 0) {
      s += strawBed(286, 134, 104, 32, { moist: true, hyphae: true, buds: 4, budScale: 0.64 }) +
        KL.svg.arrow(356, 106, 356, 36, GREEN, 5);
    } else if (ans === 1) {
      s += strawBed(284, 134, 102, 30, { dry: true, buds: 1, budScale: 0.62 }) +
        path('M340,68 H370 M340,82 H370', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += strawBed(286, 134, 104, 30, { soggy: true, buds: 2, wilted: true, budScale: 0.56 }) +
        KL.svg.arrow(356, 38, 356, 106, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'riceRoot') {
      s += ricePlant(cx, cy + 12, 0.48) + path('M' + cx + ',' + (cy + 12) + ' L' + (cx - 7) + ',' + (cy + 19) + ' M' + cx + ',' + (cy + 12) + ' L' + (cx + 7) + ',' + (cy + 19), STRAW_DARK, 1.5);
    } else if (kind === 'cobweb') {
      s += dot(cx, cy, 12, 'none', SLATE) +
        path('M' + (cx - 14) + ',' + cy + ' H' + (cx + 14) + ' M' + cx + ',' + (cy - 14) + ' V' + (cy + 14) +
          ' M' + (cx - 10) + ',' + (cy - 10) + ' L' + (cx + 10) + ',' + (cy + 10), SLATE, 1.3);
    } else if (kind === 'hyphae') {
      s += rect(cx - 18, cy - 10, 36, 22, STRAW_MOIST, STRAW_DARK, 1.3, 4) +
        path('M' + (cx - 13) + ',' + (cy + 4) + ' Q' + (cx - 4) + ',' + (cy - 8) + ' ' + cx + ',' + (cy + 2) +
          ' Q' + (cx + 6) + ',' + (cy + 9) + ' ' + (cx + 13) + ',' + (cy - 4), '#ffffff', 2.2, ' stroke-linecap="round"');
    } else if (kind === 'microbeHeat') {
      s += compostPile(cx, cy + 15, 34, 18, { wet: true }) +
        dot(cx - 6, cy + 8, 2.2, GREEN) + dot(cx + 5, cy + 6, 2.2, GREEN) +
        path('M' + (cx - 5) + ',' + (cy - 6) + ' V' + (cy - 15) + ' M' + (cx + 5) + ',' + (cy - 6) + ' V' + (cy - 15), RED, 2, ' stroke-linecap="round"');
    } else if (kind === 'sunHeat') {
      s += sunDisc(cx, cy - 7, 7, { rays: false }) + compostPile(cx, cy + 17, 30, 12);
    } else if (kind === 'fireHeat') {
      s += '<polygon points="' + (cx - 10) + ',' + (cy + 14) + ' ' + cx + ',' + (cy - 12) + ' ' + (cx + 10) + ',' + (cy + 14) + '" fill="' + ORANGE + '" stroke="' + RED + '" stroke-width="1.5"/>';
    } else if (kind === 'cutCellulose') {
      s += path('M' + (cx - 16) + ',' + cy + ' H' + (cx - 3) + ' M' + (cx + 3) + ',' + cy + ' H' + (cx + 16), STRAW_MOIST, 4, ' stroke-linecap="round"') +
        dot(cx - 4, cy + 11, 2.6, BLUE) + dot(cx + 4, cy + 11, 2.6, BLUE) +
        path('M' + cx + ',' + (cy - 12) + ' V' + (cy + 3), GREEN, 2);
    } else if (kind === 'washOut') {
      s += dot(cx - 7, cy - 8, 3, SURF) + dot(cx + 7, cy - 6, 3, SURF) +
        path('M' + (cx - 14) + ',' + (cy + 8) + ' H' + (cx + 14), STRAW, 3.5, ' stroke-linecap="round"');
    } else if (kind === 'antBite') {
      s += dot(cx - 6, cy + 2, 3.5, STRAW_DARK) + dot(cx, cy + 2, 3.2, STRAW_DARK) + dot(cx + 6, cy + 2, 3.5, STRAW_DARK);
    } else if (kind === 'fearEdge') {
      s += strawBed(cx, cy + 12, 36, 14, { moist: true }) + crossMark(cx - 12, cy - 6, 4.5);
    } else if (kind === 'needMoist') {
      s += strawBed(cx, cy + 14, 36, 14, { moist: true, buds: 2, budScale: 0.45 }) + dot(cx + 12, cy - 11, 3.2, SURF);
    } else if (kind === 'likeDry') {
      s += strawBed(cx, cy + 14, 36, 14, { dry: true }) + sunDisc(cx + 10, cy - 10, 5);
    } else if (kind === 'bugSplit') {
      s += mushroomBud(cx - 3, cy + 14, 0.72, { open: true }) + dot(cx + 12, cy - 6, 3.5, RED);
    } else if (kind === 'growFast') {
      s += mushroomBud(cx - 10, cy + 14, 0.56) + mushroomBud(cx + 9, cy + 14, 0.65, { open: true });
    } else if (kind === 'windFlip') {
      s += path('M' + (cx - 16) + ',' + (cy - 6) + ' H' + (cx + 12) + ' M' + (cx - 12) + ',' + (cy + 4) + ' H' + (cx + 16), SLATE, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'windTake') {
      s += path('M' + (cx - 16) + ',' + (cy - 4) + ' H' + (cx + 14), SLATE, 2.2, ' stroke-linecap="round"') +
        path('M' + (cx - 6) + ',' + (cy + 8) + ' L' + (cx + 10) + ',' + (cy + 2), STRAW_MOIST, 2.8, ' stroke-linecap="round"');
    } else if (kind === 'coldShrink') {
      s += path('M' + (cx - 10) + ',' + cy + ' H' + (cx + 10) + ' M' + cx + ',' + (cy - 10) + ' V' + (cy + 10), SURF, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'decomposed') {
      s += path('M' + (cx - 16) + ',' + (cy + 14) + ' Q' + cx + ',' + (cy - 14) + ' ' + (cx + 16) + ',' + (cy + 14), SLATE, 1.5, ' stroke-dasharray="3 2"') +
        compostPile(cx, cy + 14, 32, 10, { wet: true });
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
    if (c.game === 'grow') {
      s += drawGrowEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawGrowResult(c.answer);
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
    KL.ui.addStyle('b8-straw-mushroom-w', '.b8nr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8nr .wk-seg{flex-wrap:wrap}.b8nr .wk-seg button{min-height:46px;min-width:48px}.b8nr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8nr'), redraw = [];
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
    marks: marks, GROW: GROW, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, mushroomBud: mushroomBud, strawBed: strawBed,
      compostPile: compostPile, ricePlant: ricePlant, sunDisc: sunDisc, cloud: cloud,
      tray: tray, signPost: signPost, basket: basket, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-straw-mushroom/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
