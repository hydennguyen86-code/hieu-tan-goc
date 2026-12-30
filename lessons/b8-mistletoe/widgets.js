/* Widget for b8-mistletoe: (1) how mistletoe spread changes (more, about the same, or less) when
 * one change happens to a supposed mango orchard with several fruiting clumps, (2) reading six
 * real-world clues about mistletoe and orchids on tree branches (sucker root entering wood,
 * green leaves photosynthesising, outer branch tip wilting, sticky seed row from birds, clump
 * regrowing after leaf removal, orchid peeling cleanly off intact bark).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|kg|ha|câu|vụ|bụi|cây|cành)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|kg|ha|cases?|clumps?|trees?|branches?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', HOST_LEAF = '#166534', MISTLE_LEAF = '#84cc16',
    MISTLE_DARK = '#4d7c0f', BARK = '#78350f', BARK_LIGHT = '#92400e',
    WOOD = '#fde68a', XYLEM = '#38bdf8', RED = '#dc2626',
    BERRY = '#ef4444', AMBER = '#d97706', YELLOW = '#fde047',
    ORCHID_ROOT = '#cbd5e1', ORCHID_LEAF = '#059669', ORCHID_FLW = '#a855f7',
    BIRD = '#2563eb', GRASS = '#86efac';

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

  function hostBranch(x1, y1, x2, y2, w) {
    var sw = w || 14;
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), BARK, sw, ' stroke-linecap="round"') +
      path('M' + r1(x1 + 8) + ',' + r1(y1 - sw * 0.16) + ' L' + r1(mx) + ',' + r1(my - sw * 0.16) +
        ' M' + r1(mx + 6) + ',' + r1(my + sw * 0.16) + ' L' + r1(x2 - 8) + ',' + r1(y2 + sw * 0.16),
        BARK_LIGHT, r1(Math.max(1.4, sw * 0.14)), ' stroke-linecap="round"');
  }

  function hostLeaf(cx, cy, deg, s, fill) {
    var k = s || 1;
    return oval(cx, cy, 11 * k, 4.2 * k, fill || HOST_LEAF, LINE, deg);
  }

  /** Mistletoe clump: swollen woody attachment fused to branch + forked green stems + oval yellow-green leaves.
   *  opts: { berries, small, regrow } */
  function mistletoeClump(cx, baseY, s, opts) {
    var k = s || 1, o = opts || {}, out = '';
    /* Swollen attachment knob where mistletoe fuses into the host branch */
    out += oval(cx, baseY, 10 * k, 6.5 * k, BARK_LIGHT, BARK);
    if (o.regrow) {
      out += path(
        'M' + r1(cx) + ',' + r1(baseY - 3 * k) + ' L' + r1(cx - 8 * k) + ',' + r1(baseY - 16 * k) +
        ' M' + r1(cx) + ',' + r1(baseY - 3 * k) + ' L' + r1(cx + 8 * k) + ',' + r1(baseY - 15 * k),
        MISTLE_DARK, r1(2.2 * k), ' stroke-linecap="round"'
      ) +
        oval(cx - 10 * k, baseY - 19 * k, 5.5 * k, 3.8 * k, MISTLE_LEAF, MISTLE_DARK, -30) +
        oval(cx + 10 * k, baseY - 18 * k, 5.5 * k, 3.8 * k, MISTLE_LEAF, MISTLE_DARK, 30);
      return out;
    }
    /* Forking green stems */
    out += path(
      'M' + r1(cx) + ',' + r1(baseY - 4 * k) + ' L' + r1(cx - 14 * k) + ',' + r1(baseY - 22 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 4 * k) + ' L' + r1(cx + 14 * k) + ',' + r1(baseY - 22 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 4 * k) + ' L' + r1(cx) + ',' + r1(baseY - 28 * k) +
      ' M' + r1(cx - 8 * k) + ',' + r1(baseY - 14 * k) + ' L' + r1(cx - 20 * k) + ',' + r1(baseY - 15 * k) +
      ' M' + r1(cx + 8 * k) + ',' + r1(baseY - 14 * k) + ' L' + r1(cx + 20 * k) + ',' + r1(baseY - 15 * k),
      MISTLE_DARK, r1(2.4 * k), ' stroke-linecap="round"'
    );
    /* Paired oval mistletoe leaves (lighter olive-green, clearly oval) */
    var leaves = [
      [-18, -24, -35], [-10, -28, -15], [0, -33, 0],
      [10, -28, 15], [18, -24, 35], [-23, -15, -10], [23, -15, 10]
    ];
    leaves.forEach(function (lf) {
      out += oval(cx + lf[0] * k, baseY + lf[1] * k, 7 * k, 4.4 * k, MISTLE_LEAF, MISTLE_DARK, lf[2]);
    });
    if (o.berries) {
      out += dot(cx - 8 * k, baseY - 18 * k, 2.8 * k, BERRY, BARK) +
        dot(cx + 7 * k, baseY - 19 * k, 2.8 * k, BERRY, BARK) +
        dot(cx, baseY - 22 * k, 2.8 * k, BERRY, BARK);
    }
    return out;
  }

  /** Cross-section of a host branch showing bark, xylem wood, and mistletoe sucker root entering xylem. */
  function crossSection(cx, cy, s) {
    var k = s || 1, r = 24 * k;
    return dot(cx, cy, r, BARK, LINE) +
      dot(cx, cy, r * 0.78, WOOD, BARK_LIGHT) +
      /* Xylem vessel rings inside wood */
      dot(cx - 8 * k, cy + 5 * k, 2.6 * k, XYLEM, BLUE) +
      dot(cx + 8 * k, cy + 5 * k, 2.6 * k, XYLEM, BLUE) +
      dot(cx, cy + 11 * k, 2.6 * k, XYLEM, BLUE) +
      dot(cx - 10 * k, cy - 4 * k, 2.3 * k, XYLEM, BLUE) +
      dot(cx + 10 * k, cy - 4 * k, 2.3 * k, XYLEM, BLUE) +
      /* Wedge-shaped mistletoe sucker root penetrating through top bark deep into xylem */
      '<polygon points="' + r1(cx - 9 * k) + ',' + r1(cy - r - 3 * k) + ' ' +
      r1(cx + 9 * k) + ',' + r1(cy - r - 3 * k) + ' ' +
      r1(cx + 5 * k) + ',' + r1(cy + 2 * k) + ' ' +
      r1(cx) + ',' + r1(cy + 9 * k) + ' ' +
      r1(cx - 5 * k) + ',' + r1(cy + 2 * k) +
      '" fill="' + MISTLE_LEAF + '" stroke="' + MISTLE_DARK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      oval(cx - 8 * k, cy - r - 9 * k, 6 * k, 3.6 * k, MISTLE_LEAF, MISTLE_DARK, -28) +
      oval(cx + 8 * k, cy - r - 9 * k, 6 * k, 3.6 * k, MISTLE_LEAF, MISTLE_DARK, 28);
  }

  /** Orchid clump: pale roots wrapping strictly OUTSIDE the brown bark + long strap leaves + purple blooms. */
  function orchidClump(cx, baseY, s) {
    var k = s || 1;
    /* Pale aerial roots wrapping around the outside of the branch */
    var out = path(
      'M' + r1(cx - 12 * k) + ',' + r1(baseY - 2 * k) + ' Q' + r1(cx - 14 * k) + ',' + r1(baseY + 8 * k) + ' ' + r1(cx - 6 * k) + ',' + r1(baseY + 10 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 2 * k) + ' Q' + r1(cx) + ',' + r1(baseY + 10 * k) + ' ' + r1(cx + 8 * k) + ',' + r1(baseY + 9 * k) +
      ' M' + r1(cx + 10 * k) + ',' + r1(baseY - 2 * k) + ' Q' + r1(cx + 14 * k) + ',' + r1(baseY + 7 * k) + ' ' + r1(cx + 6 * k) + ',' + r1(baseY + 10 * k),
      ORCHID_ROOT, r1(2.8 * k), ' stroke-linecap="round"'
    );
    /* Long arching strap leaves */
    out += path(
      'M' + r1(cx) + ',' + r1(baseY - 2 * k) + ' Q' + r1(cx - 14 * k) + ',' + r1(baseY - 16 * k) + ' ' + r1(cx - 22 * k) + ',' + r1(baseY - 12 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 2 * k) + ' Q' + r1(cx - 8 * k) + ',' + r1(baseY - 22 * k) + ' ' + r1(cx - 15 * k) + ',' + r1(baseY - 26 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 2 * k) + ' Q' + r1(cx + 12 * k) + ',' + r1(baseY - 18 * k) + ' ' + r1(cx + 22 * k) + ',' + r1(baseY - 14 * k),
      ORCHID_LEAF, r1(3.8 * k), ' stroke-linecap="round"'
    );
    /* Flower stem + three purple blooms */
    out += path('M' + r1(cx + 2 * k) + ',' + r1(baseY - 3 * k) + ' Q' + r1(cx + 10 * k) + ',' + r1(baseY - 24 * k) + ' ' + r1(cx + 16 * k) + ',' + r1(baseY - 30 * k),
      ORCHID_LEAF, r1(1.8 * k), ' stroke-linecap="round"') +
      dot(cx + 10 * k, baseY - 22 * k, 3.6 * k, ORCHID_FLW, LINE) +
      dot(cx + 16 * k, baseY - 28 * k, 4 * k, ORCHID_FLW, LINE) +
      dot(cx + 21 * k, baseY - 23 * k, 3.4 * k, ORCHID_FLW, LINE);
    return out;
  }

  /** Simple songbird / mistletoebird silhouette. opts: { berry, flip } */
  function birdIcon(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = oval(cx, cy, 11 * k, 7.5 * k, BIRD, LINE, -12 * dir) +
      dot(cx + dir * 10 * k, cy - 6 * k, 5.5 * k, BIRD, LINE) +
      /* Wing and tail */
      '<polygon points="' + r1(cx - dir * 9 * k) + ',' + r1(cy + 1 * k) + ' ' +
      r1(cx - dir * 19 * k) + ',' + r1(cy - 3 * k) + ' ' +
      r1(cx - dir * 17 * k) + ',' + r1(cy + 5 * k) + '" fill="' + BLUE + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
      /* Beak */
      '<polygon points="' + r1(cx + dir * 14 * k) + ',' + r1(cy - 7 * k) + ' ' +
      r1(cx + dir * 21 * k) + ',' + r1(cy - 5 * k) + ' ' +
      r1(cx + dir * 14 * k) + ',' + r1(cy - 3 * k) + '" fill="' + AMBER + '" stroke="' + LINE + '" stroke-width="1"/>' +
      dot(cx + dir * 11 * k, cy - 7 * k, 1.3 * k, '#ffffff');
    if (o.berry) out += dot(cx + dir * 21 * k, cy - 5 * k, 2.8 * k, BERRY, BARK);
    return out;
  }

  function stickySeed(cx, cy, s, sticky) {
    var k = s || 1, out = '';
    if (sticky) out += dot(cx, cy, 8.5 * k, '#fef08a', AMBER);
    out += oval(cx, cy, 4.5 * k, 3.2 * k, MISTLE_DARK, LINE, -18);
    return out;
  }

  /** Whole host tree (mango or bare dry-season almond). opts: { bare, clumps, whitewash } */
  function hostTree(cx, baseY, h, opts) {
    var o = opts || {}, k = h / 96, out = '';
    /* Trunk and limbs */
    out += path(
      'M' + r1(cx) + ',' + r1(baseY) + ' V' + r1(baseY - 46 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 42 * k) + ' L' + r1(cx - 28 * k) + ',' + r1(baseY - 68 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 44 * k) + ' L' + r1(cx + 28 * k) + ',' + r1(baseY - 66 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 46 * k) + ' L' + r1(cx - 6 * k) + ',' + r1(baseY - 78 * k),
      BARK, r1(7.5 * k), ' stroke-linecap="round"'
    );
    if (o.whitewash) {
      out += rect(cx - 4.5 * k, baseY - 22 * k, 9 * k, 20 * k, '#f8fafc', SLATE, 1.3, 2);
    }
    if (!o.bare) {
      out += dot(cx - 24 * k, baseY - 66 * k, 20 * k, HOST_LEAF, LINE) +
        dot(cx + 24 * k, baseY - 64 * k, 20 * k, HOST_LEAF, LINE) +
        dot(cx, baseY - 78 * k, 22 * k, GREEN, LINE);
    }
    if (o.clumps) {
      o.clumps.forEach(function (p) {
        out += mistletoeClump(cx + p[0] * k, baseY + p[1] * k, 0.55 * k, { berries: !!p[2] });
      });
    }
    return out;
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

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How does mistletoe spread? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SPREAD_OPTS = [
    q('Tầm gửi lan nhiều hơn', 'Mistletoe spreads more'),
    q('Gần như không đổi', 'About the same'),
    q('Tầm gửi lan ít hơn', 'Mistletoe spreads less')
  ];
  function mCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'spread', kind: kind, tag: tag, keys: [0, 1, 2], opts: SPREAD_OPTS, answer: answer, ask: ask, why: why };
  }
  var SPREAD_CASES = [
    mCase('m1', 'moreBirds', q('thêm nhiều chim ăn quả', 'more fruit-eating birds'), 0,
      q('Giả sử vườn xoài có vài bụi tầm gửi đang mang quả. Mùa này thêm nhiều đàn chim ăn quả bay tới vườn đậu trên cành. Tầm gửi lan ra sao?',
        'Suppose a mango orchard has several fruiting mistletoe clumps. More fruit-eating birds arrive and perch on branches this season. How does mistletoe spread?'),
      q('Thêm nhiều chim ăn quả thì càng nhiều hạt dính nhầy được chở sang các cành và cây xoài khác.',
        'More fruit-eating birds carry more sticky seeds onto other branches and mango trees.')),
    mCase('m2', 'pruneEarly', q('cắt cành trước lúc chín', 'prune before fruiting'), 2,
      q('Giả sử vườn xoài có vài bụi tầm gửi chưa kịp chín quả. Chủ vườn cưa bỏ sớm gần hết những đoạn cành mang bụi ấy. Tầm gửi lan ra sao?',
        'Suppose a mango orchard has several clumps whose fruit has not ripened yet. The grower saws off nearly all the affected branch sections early. How does mistletoe spread?'),
      q('Loại bỏ cả đoạn cành mang bụi trước khi quả chín làm mất nguồn hạt nên tầm gửi ít lan sang cây khác.',
        'Removing affected branch sections before fruit ripens cuts off the seed source, so mistletoe spreads less.')),
    mCase('m3', 'neighborCut', q('vườn bên cũng dọn sạch', 'neighbour clears clumps'), 2,
      q('Giả sử vườn xoài có vài bụi tầm gửi. Nhà vườn sát bên cũng dọn sạch các bụi tầm gửi trên cây của họ. Tầm gửi lan ra sao?',
        'Suppose a mango orchard has several mistletoe clumps. The neighbouring orchard also clears all mistletoe from its trees. How does mistletoe spread?'),
      q('Chim hay bay qua lại giữa hai vườn; vườn bên hết nguồn quả chín thì ít hạt được chở ngược sang hơn.',
        'Birds fly between both orchards; clearing the neighbour’s fruiting clumps cuts down seeds carried back across.')),
    mCase('m4', 'limeTrunk', q('quét vôi trắng gốc xoài', 'whitewash lower trunk'), 1,
      q('Giả sử vườn xoài có vài bụi tầm gửi đang mang quả. Chủ vườn quét vôi trắng quanh gốc cây xoài sát đất, không đụng lên tán. Tầm gửi lan ra sao?',
        'Suppose a mango orchard has several fruiting mistletoe clumps. The grower whitewashes the lower mango trunk near soil without touching the canopy. How does mistletoe spread?'),
      q('Quét vôi dưới gốc không đụng tới bụi mang quả trên tán hay đàn chim, nên tầm gửi vẫn lan gần như cũ.',
        'Whitewashing the lower trunk touches neither the fruiting clumps high up nor the birds, so spread stays about the same.')),
    mCase('m5', 'changeSign', q('đổi tấm biển tên vườn', 'replace orchard sign'), 1,
      q('Giả sử vườn xoài có vài bụi tầm gửi đang mang quả. Chủ vườn thay tấm biển tên vườn ở cổng bằng tấm biển mới, không đụng tới cây. Tầm gửi lan ra sao?',
        'Suppose a mango orchard has several fruiting mistletoe clumps. The grower replaces the orchard’s entrance sign without touching any trees. How does mistletoe spread?'),
      q('Đổi tấm biển ở cổng không làm đổi số bụi mang quả hay chim bay tới vườn, nên mức lan gần như không đổi.',
        'Changing the gate sign affects neither fruiting clumps nor visiting birds, so spread stays about the same.')),
    mCase('m6', 'leaveFruit', q('để mặc ra quả nhiều vụ', 'leave clumps fruiting'), 0,
      q('Giả sử vườn xoài có vài bụi tầm gửi đang mang quả. Chủ vườn để mặc các bụi ấy lớn và ra quả thêm nhiều vụ liền. Tầm gửi lan ra sao?',
        'Suppose a mango orchard has several fruiting mistletoe clumps. The grower leaves them untouched to fruit for several seasons in a row. How does mistletoe spread?'),
      q('Để các bụi ra quả qua nhiều vụ tạo thêm rất nhiều hạt để chim ăn rồi gieo sang các cành và cây khác.',
        'Letting clumps fruit season after season builds up far more seeds for birds to spread across branches and trees.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['barkOnly', q('chỉ dính ngoài vỏ', 'clings only on bark')],
      ['twigRot', q('cành đang mục sâu', 'branch is rotting')],
      ['tapXylem', q('nối vào mạch gỗ', 'taps into xylem')]
    ], 2,
      q('Cưa ngang chỗ tầm gửi bám trên cành, thấy mô tầm gửi ăn sâu vào phần gỗ của cây chủ. Dấu này nói gì?',
        'Sawing across where mistletoe attaches shows its tissue growing deep into the host’s wood. What does this clue say?'),
      q('Giác mút của tầm gửi xuyên qua vỏ cành, nối vào mạch gỗ cây chủ để lấy chủ yếu nước và muối khoáng (Ý C).',
        'Mistletoe’s sucker root pierces the bark into host xylem to draw mainly water and mineral salts (Choice C).')),
    cCase('u2', [
      ['greenPhoto', q('tự quang hợp được', 'makes its own sugar')],
      ['noTake', q('không lấy gì hết', 'takes nothing at all')],
      ['hostTwig', q('cành của cây chủ', 'part of host tree')]
    ], 0,
      q('Quan sát kĩ lá của một bụi tầm gửi trưởng thành, thấy lá có màu xanh lục rõ rệt. Dấu này nói gì?',
        'Looking closely at a grown mistletoe clump, its leaves are clearly green. What does this clue say?'),
      q('Lá xanh có diệp lục nên tầm gửi tự quang hợp làm phần lớn chất đường cho mình (Ý A).',
        'Green leaves hold chlorophyll so mistletoe photosynthesises most of its own sugar (Choice A).')),
    cCase('u3', [
      ['waterCut', q('bị lấy bớt nước', 'water taken early')],
      ['sunBurn', q('ngọn gặp nắng to', 'tip gets hot sun')],
      ['oldTip', q('đầu cành già sớm', 'tip ages first')]
    ], 0,
      q('Trên một cành bị tầm gửi bám nặng, đoạn cành phía ngoài chỗ bám héo hơn hẳn đoạn phía trong. Dấu này nói gì?',
        'On a heavily infested branch, the tip beyond the mistletoe wilts much more than the inner part. What does this clue say?'),
      q('Tầm gửi lấy bớt nước và muối khoáng ngay chỗ bám trước khi dòng nước kịp chảy ra đầu cành (Ý A).',
        'Mistletoe draws off water and minerals at the joint before flow reaches the branch tip (Choice A).')),
    cCase('u4', [
      ['windRow', q('gió thổi xếp hàng', 'wind lined them up')],
      ['birdDrop', q('chim đã thải hạt', 'birds left seeds')],
      ['antCarry', q('kiến tha từ đất', 'ants brought them')]
    ], 1,
      q('Trên một cành ngang chim hay đậu, thấy một dãy hạt tầm gửi dính liền nhau thành chuỗi nhờ lớp nhầy. Dấu này nói gì?',
        'Along a horizontal branch where birds often perch sits a sticky row of mistletoe seeds. What does this clue say?'),
      q('Chim ăn quả tầm gửi rồi đậu cành thải ra hoặc quệt mỏ, để lại chuỗi hạt có lớp nhầy bám dính (Ý B).',
        'Birds eat mistletoe berries and drop or wipe the sticky seeds onto branches where they perch (Choice B).')),
    cCase('u5', [
      ['newSeed', q('hạt mới rơi trúng', 'new seed fell there')],
      ['rootLeft', q('giác mút còn đó', 'sucker root stayed')],
      ['hostGrow', q('cây chủ mọc ra nó', 'host grew it back')]
    ], 1,
      q('Một bụi tầm gửi bị người ta bứt sạch lá năm ngoái, nay lại đâm chồi mọc lá xanh đúng chỗ cũ. Dấu này nói gì?',
        'A mistletoe clump had all its leaves pulled off last year, yet new green shoots sprout from the exact same spot. What does this clue say?'),
      q('Chỉ bứt lá bên ngoài không lấy hết giác mút nằm trong cành, nên bụi tầm gửi lại mọc chồi mới (Ý B).',
        'Pulling off outer leaves leaves the sucker root inside the branch, so mistletoe sprouts again (Choice B).')),
    cCase('u6', [
      ['orchidSip', q('hút nhựa cây lớn', 'drinks tree sap')],
      ['orchidDry', q('khóm lan sắp chết', 'orchid is dying')],
      ['outerRoot', q('rễ chỉ bám ngoài', 'roots stay outside')]
    ], 2,
      q('Một khóm phong lan bám trên cành cây lớn: gỡ nhẹ là rời ra, lớp vỏ cây bên dưới vẫn còn nguyên. Dấu này nói gì?',
        'An orchid clump on a tree branch peels off gently, leaving the bark underneath completely intact. What does this clue say?'),
      q('Rễ phong lan chỉ bám ngoài vỏ để hút nước mưa và mùn đọng, không cắm vào mạch gỗ của cây lớn (Ý C).',
        'Orchid roots only cling outside the bark to catch rainwater and humus without tapping host xylem (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'spread', task: 'b8tg-t1',
      name: q('Tầm gửi lan ra sao?', 'How does mistletoe spread?'),
      rule: q('Mỗi câu giả sử có một thay đổi ở vườn xoài có vài bụi tầm gửi mang quả. Con đoán tầm gửi lan nhiều hơn, gần như không đổi hay ít hơn.',
        'Each case makes one change to a supposed mango orchard with several fruiting clumps. Guess whether mistletoe spreads more, about the same, or less.'),
      cases: SPREAD_CASES
    },
    {
      id: 'clue', task: 'b8tg-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế trên cành cây rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue on tree branches, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSpreadEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the action, never the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      rect(20, 134, 160, 26, GRASS, null, 0, 6) +
      path('M20,134 H180', GREEN, 1.6);
    if (kind === 'moreBirds') {
      s += hostTree(118, 138, 92, { clumps: [[-20, -64, true], [18, -58, true]] }) +
        birdIcon(46, 54, 0.8, { berry: true }) +
        birdIcon(66, 80, 0.8, { berry: true }) +
        birdIcon(42, 98, 0.75);
    } else if (kind === 'pruneEarly') {
      s += hostBranch(26, 104, 170, 96, 14) +
        mistletoeClump(128, 94, 0.95) +
        /* Dashed cut line well before attachment + small hand saw icon */
        path('M76,72 V128', RED, 2.6, ' stroke-dasharray="5 3"') +
        rect(48, 52, 26, 10, AMBER, LINE, 1.4, 2) +
        '<polygon points="74,55 106,62 74,64" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="1.3"/>';
    } else if (kind === 'neighborCut') {
      s += hostTree(62, 138, 78, { clumps: [[12, -56, true]] }) +
        path('M100,98 V138', SLATE, 2.4, ' stroke-dasharray="4 3"') +
        hostTree(140, 138, 78) +
        checkMark(156, 42);
    } else if (kind === 'limeTrunk') {
      s += hostTree(102, 138, 96, { clumps: [[-18, -66, true], [20, -60, true]], whitewash: true }) +
        /* Paint bucket & brush at trunk base */
        rect(142, 118, 18, 18, '#ffffff', LINE, 1.6, 3) +
        path('M124,126 H140', SLATE, 3, ' stroke-linecap="round"');
    } else if (kind === 'changeSign') {
      s += hostTree(72, 138, 90, { clumps: [[-14, -64, true], [18, -58, true]] }) +
        path('M146,138 V100', BARK, 3) +
        rect(124, 78, 44, 24, YELLOW, AMBER, 2, 4) +
        path('M132,90 H160', BLUE, 2.6, ' stroke-linecap="round"');
    } else if (kind === 'leaveFruit') {
      s += hostTree(100, 138, 92, { clumps: [[-22, -62, true], [20, -60, true], [0, -76, true]] }) +
        sunDisc(44, 42, 9, { rays: true }) +
        /* Simple calendar-like seasons mark */
        rect(144, 34, 26, 24, '#ffffff', SLATE, 1.5, 4) +
        path('M144,42 H170 M151,48 H163 M151,53 H160', AMBER, 2);
    }
    return s;
  }

  function drawSpreadResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10) +
      rect(226, 134, 154, 26, GRASS, null, 0, 6) +
      path('M226,134 H380', GREEN, 1.5);
    if (ans === 0) {
      s += hostTree(286, 138, 92, { clumps: [[-24, -64, true], [22, -62, true], [0, -78, true], [-10, -48, true], [14, -46, true]] }) +
        KL.svg.arrow(356, 114, 356, 44, RED, 5);
    } else if (ans === 1) {
      s += hostTree(286, 138, 92, { clumps: [[-20, -64, true], [18, -58, true]] }) +
        path('M340,70 H368 M340,84 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += hostTree(286, 138, 92, { clumps: [[-14, -62, false]] }) +
        KL.svg.arrow(356, 44, 356, 114, GREEN, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'barkOnly') {
      s += dot(cx, cy + 4, 12, BARK, LINE) + dot(cx, cy + 4, 9, WOOD, BARK_LIGHT) +
        oval(cx, cy - 10, 8, 4, MISTLE_LEAF, MISTLE_DARK);
    } else if (kind === 'twigRot') {
      s += hostBranch(cx - 18, cy + 2, cx + 18, cy + 2, 10) + dot(cx, cy + 2, 4.5, INK);
    } else if (kind === 'tapXylem') {
      s += crossSection(cx, cy + 3, 0.56);
    } else if (kind === 'greenPhoto') {
      s += sunDisc(cx - 12, cy - 10, 5, { rays: false }) +
        oval(cx + 5, cy + 4, 10, 6, MISTLE_LEAF, MISTLE_DARK, -20);
    } else if (kind === 'noTake') {
      s += dot(cx, cy, 8, XYLEM, BLUE) + crossMark(cx, cy, 6);
    } else if (kind === 'hostTwig') {
      s += hostBranch(cx - 16, cy + 6, cx + 16, cy - 4, 7) + hostLeaf(cx + 6, cy - 10, -25, 0.7);
    } else if (kind === 'waterCut') {
      s += hostBranch(cx - 18, cy + 6, cx + 18, cy + 6, 8) +
        dot(cx - 10, cy - 6, 4.5, XYLEM, BLUE) +
        KL.svg.arrow(cx - 3, cy - 6, cx + 14, cy - 6, RED, 3);
    } else if (kind === 'sunBurn') {
      s += sunDisc(cx, cy - 6, 7, { rays: true }) + hostLeaf(cx, cy + 12, 10, 0.7, AMBER);
    } else if (kind === 'oldTip') {
      s += hostBranch(cx - 16, cy + 6, cx + 16, cy + 6, 7) +
        oval(cx + 12, cy - 6, 7, 3.5, AMBER, BARK, 30);
    } else if (kind === 'windRow') {
      s += path('M' + (cx - 16) + ',' + (cy - 6) + ' H' + (cx + 14) + ' M' + (cx - 12) + ',' + (cy + 4) + ' H' + (cx + 16), SURF, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'birdDrop') {
      s += birdIcon(cx - 2, cy - 4, 0.68) + stickySeed(cx - 4, cy + 12, 0.55, true) + stickySeed(cx + 8, cy + 12, 0.55, true);
    } else if (kind === 'antCarry') {
      s += dot(cx - 6, cy + 4, 3, INK) + dot(cx, cy + 4, 2.4, INK) + dot(cx + 6, cy + 4, 3.4, INK) +
        stickySeed(cx + 12, cy - 4, 0.45, false);
    } else if (kind === 'newSeed') {
      s += stickySeed(cx, cy - 8, 0.75, true) + KL.svg.arrow(cx, cy + 2, cx, cy + 16, SURF, 2.8);
    } else if (kind === 'rootLeft') {
      s += hostBranch(cx - 18, cy + 8, cx + 18, cy + 8, 8) + mistletoeClump(cx, cy + 5, 0.72, { regrow: true });
    } else if (kind === 'hostGrow') {
      s += hostBranch(cx - 18, cy + 8, cx + 18, cy + 8, 8) + hostLeaf(cx - 4, cy - 6, -35, 0.75) + hostLeaf(cx + 6, cy - 6, 35, 0.75);
    } else if (kind === 'orchidSip') {
      s += hostBranch(cx - 18, cy + 8, cx + 18, cy + 8, 8) + dot(cx, cy + 8, 3.5, XYLEM, BLUE) +
        KL.svg.arrow(cx, cy + 4, cx, cy - 12, BLUE, 3);
    } else if (kind === 'orchidDry') {
      s += orchidClump(cx, cy + 6, 0.6) + crossMark(cx - 10, cy - 8, 5);
    } else if (kind === 'outerRoot') {
      s += hostBranch(cx - 18, cy + 6, cx + 18, cy + 6, 8) + orchidClump(cx, cy + 4, 0.6);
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
    if (c.game === 'spread') {
      s += drawSpreadEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSpreadResult(c.answer);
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
    KL.ui.addStyle('b8-mistletoe-w', '.b8tg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8tg .wk-seg{flex-wrap:wrap}.b8tg .wk-seg button{min-height:46px;min-width:48px}.b8tg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8tg'), redraw = [];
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
    marks: marks, SPREAD_CASES: SPREAD_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, hostBranch: hostBranch, hostLeaf: hostLeaf,
      mistletoeClump: mistletoeClump, crossSection: crossSection, orchidClump: orchidClump,
      birdIcon: birdIcon, stickySeed: stickySeed, hostTree: hostTree, sunDisc: sunDisc,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-mistletoe/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
