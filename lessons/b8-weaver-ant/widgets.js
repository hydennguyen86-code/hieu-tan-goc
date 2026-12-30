/* Widget for b8-weaver-ant: (1) how a supposed citrus orchard's weaver ant colony fares (spreads more easily,
 * stays nearly unchanged, or shrinks / struggles) when one change happens, (2) reading six field signs of weaver ants
 * (white silk sealing leaf edges, workers chaining to pull leaves, workers carrying a caterpillar home, weaver ants
 * around hoppers without biting, two weaver ant groups fighting on a branch, dry brown empty leaf nest).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (%|cây|sợi|tổ|đàn|cặp|vườn|tuần|ngày|phút|giờ|bước|con|m|cm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (%|trees?|strings?|nests?|colonies?|pairs?|orchards?|weeks?|days?|minutes?|hours?|steps?|ants?|m|cm)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', ORCHARD = '#f0fdf4', WARM_BG = '#fffbeb',
    TRUNK = '#92400e', ROPE = '#b45309', LEAF = '#22c55e', LEAF_DARK = '#15803d',
    DRY_LEAF = '#a16207', FRUIT = '#f97316', ANT = '#d97706', ANT_DARK = '#1e293b',
    SILK = '#f8fafc', BUG = '#65a30d', HOPPER = '#84cc16',
    BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706',
    SURF = '#0284c7', YELLOW = '#facc15';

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

  /** Weaver ant (amber) or black ant (dark) centred at (cx, cy), scale s.
   *  opts: { dark, flip, carry } */
  function ant(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var body = o.dark ? ANT_DARK : ANT;
    var stroke = o.dark ? '#0f172a' : '#78350f';
    var out = '';
    /* Legs */
    out += path(
      'M' + r1(cx - 2 * k) + ',' + r1(cy) + ' L' + r1(cx - 5 * k) + ',' + r1(cy + 6 * k) +
      ' M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx) + ',' + r1(cy + 6.5 * k) +
      ' M' + r1(cx + 2 * k) + ',' + r1(cy) + ' L' + r1(cx + 5 * k) + ',' + r1(cy + 6 * k),
      stroke, r1(1.2 * k), ' stroke-linecap="round"'
    );
    /* Abdomen, thorax, head */
    out += '<ellipse cx="' + r1(cx - 6.2 * dir * k) + '" cy="' + r1(cy) + '" rx="' + r1(4.2 * k) + '" ry="' + r1(2.9 * k) +
      '" fill="' + body + '" stroke="' + stroke + '" stroke-width="' + r1(1.1 * k) + '"/>' +
      '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy - 0.3 * k) + '" rx="' + r1(3 * k) + '" ry="' + r1(2.1 * k) +
      '" fill="' + body + '" stroke="' + stroke + '" stroke-width="' + r1(1.1 * k) + '"/>' +
      dot(cx + 5.2 * dir * k, cy - 0.8 * k, 2.5 * k, body, stroke);
    /* Antennae */
    out += path(
      'M' + r1(cx + 6.8 * dir * k) + ',' + r1(cy - 2.2 * k) + ' L' + r1(cx + 10.5 * dir * k) + ',' + r1(cy - 5.5 * k) +
      ' M' + r1(cx + 7.2 * dir * k) + ',' + r1(cy - 0.5 * k) + ' L' + r1(cx + 11 * dir * k) + ',' + r1(cy - 2 * k),
      stroke, r1(1.1 * k), ' stroke-linecap="round"'
    );
    if (o.carry === 'larva') {
      out += larva(cx + 9 * dir * k, cy + 2 * k, 0.72 * k);
    } else if (o.carry === 'worm') {
      out += caterpillar(cx + 10 * dir * k, cy - 1 * k, 0.52 * k);
    }
    return out;
  }

  /** Small plump white larva at (cx, cy), scale s. */
  function larva(cx, cy, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(5.2 * k) + '" ry="' + r1(2.8 * k) +
      '" fill="#ffffff" stroke="' + SLATE + '" stroke-width="' + r1(1.2 * k) + '"/>' +
      path('M' + r1(cx - 1.5 * k) + ',' + r1(cy - 2 * k) + ' V' + r1(cy + 2 * k) +
        ' M' + r1(cx + 1.5 * k) + ',' + r1(cy - 2 * k) + ' V' + r1(cy + 2 * k), '#cbd5e1', r1(1 * k));
  }

  /** Shield-shaped stink bug (larger than an ant) centred at (cx, cy), scale s. */
  function stinkBug(cx, cy, s) {
    var k = s || 1;
    var pts = [
      r1(cx) + ',' + r1(cy - 8 * k),
      r1(cx + 7 * k) + ',' + r1(cy - 3 * k),
      r1(cx + 5 * k) + ',' + r1(cy + 7 * k),
      r1(cx) + ',' + r1(cy + 9.5 * k),
      r1(cx - 5 * k) + ',' + r1(cy + 7 * k),
      r1(cx - 7 * k) + ',' + r1(cy - 3 * k)
    ].join(' ');
    return path(
      'M' + r1(cx - 7 * k) + ',' + r1(cy - 2 * k) + ' L' + r1(cx - 11 * k) + ',' + r1(cy - 5 * k) +
      ' M' + r1(cx + 7 * k) + ',' + r1(cy - 2 * k) + ' L' + r1(cx + 11 * k) + ',' + r1(cy - 5 * k) +
      ' M' + r1(cx - 6 * k) + ',' + r1(cy + 3 * k) + ' L' + r1(cx - 10 * k) + ',' + r1(cy + 6 * k) +
      ' M' + r1(cx + 6 * k) + ',' + r1(cy + 3 * k) + ' L' + r1(cx + 10 * k) + ',' + r1(cy + 6 * k),
      LINE, r1(1.3 * k), ' stroke-linecap="round"'
    ) +
      '<polygon points="' + pts + '" fill="' + BUG + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>' +
      path('M' + r1(cx) + ',' + r1(cy - 7 * k) + ' V' + r1(cy + 8.5 * k), '#365314', r1(1.2 * k)) +
      dot(cx, cy - 9 * k, 2.4 * k, LINE);
  }

  /** Segmented green leaf-eating caterpillar centred at (cx, cy), scale s. */
  function caterpillar(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 9 * k, cy + 1 * k, 3.6 * k, '#4ade80', LEAF_DARK) +
      dot(cx - 3.5 * k, cy - 0.5 * k, 4 * k, '#22c55e', LEAF_DARK) +
      dot(cx + 2.5 * k, cy + 0.5 * k, 4 * k, '#4ade80', LEAF_DARK) +
      dot(cx + 8.5 * k, cy - 0.5 * k, 3.8 * k, '#16a34a', LINE);
  }

  /** Small pale-green hopper/aphid centred at (cx, cy), scale s. opts: { drop } */
  function hopper(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var out = '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(4.2 * k) + '" ry="' + r1(2.6 * k) +
      '" fill="' + HOPPER + '" stroke="' + LEAF_DARK + '" stroke-width="' + r1(1.1 * k) + '"/>' +
      dot(cx + 3.5 * k, cy - 0.6 * k, 1.5 * k, LINE);
    if (o.drop) {
      out += dot(cx - 5.5 * k, cy - 1 * k, 2 * k, '#fef08a', AMBER);
    }
    return out;
  }

  /** Folded leaf nest centred at (cx, cy), scale s. opts: { dry, cls } */
  function leafNest(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var f1 = o.dry ? DRY_LEAF : LEAF, f2 = o.dry ? '#854d0e' : '#16a34a';
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    var out = '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(14 * k) + '" ry="' + r1(11 * k) +
      '" fill="' + f1 + '" stroke="' + LINE + '" stroke-width="' + r1(1.5 * k) + '"' + cls + '/>' +
      '<ellipse cx="' + r1(cx - 5 * k) + '" cy="' + r1(cy + 2 * k) + '" rx="' + r1(8 * k) + '" ry="' + r1(9 * k) +
      '" fill="' + f2 + '" stroke="' + LINE + '" stroke-width="' + r1(1.2 * k) + '"/>';
    if (!o.dry) {
      out += path(
        'M' + r1(cx - 2 * k) + ',' + r1(cy - 7 * k) + ' L' + r1(cx + 5 * k) + ',' + r1(cy - 3 * k) +
        ' M' + r1(cx - 1 * k) + ',' + r1(cy - 1 * k) + ' L' + r1(cx + 6 * k) + ',' + r1(cy + 3 * k) +
        ' M' + r1(cx - 2 * k) + ',' + r1(cy + 5 * k) + ' L' + r1(cx + 4 * k) + ',' + r1(cy + 8 * k),
        SILK, r1(2.2 * k), ' stroke-linecap="round"'
      );
    }
    return out;
  }

  /** Citrus tree with trunk base at (cx, groundY), scale s.
   *  opts: { fruits, nest, ants, bugs, blackAnts, dryNest } */
  function citrusTree(cx, groundY, s, opts) {
    var k = s || 1, o = opts || {};
    var trunkTop = groundY - 38 * k, canY = groundY - 62 * k;
    var out = rect(cx - 5.5 * k, trunkTop, 11 * k, 38 * k, TRUNK, LINE, 1.5, 2) +
      dot(cx - 16 * k, canY + 6 * k, 20 * k, '#4ade80', LEAF_DARK) +
      dot(cx + 16 * k, canY + 6 * k, 20 * k, '#4ade80', LEAF_DARK) +
      dot(cx, canY - 8 * k, 23 * k, LEAF, LEAF_DARK);
    if (o.fruits) {
      out += dot(cx - 15 * k, canY + 8 * k, 4.5 * k, FRUIT, '#c2410c') +
        dot(cx + 14 * k, canY + 10 * k, 4.5 * k, FRUIT, '#c2410c') +
        dot(cx - 2 * k, canY - 12 * k, 4.5 * k, FRUIT, '#c2410c');
    }
    if (o.nest) {
      out += leafNest(cx + 10 * k, canY - 4 * k, 0.78 * k, { dry: !!o.dryNest });
    }
    if (o.ants) {
      out += dot(cx - 10 * k, canY - 4 * k, 2.3 * k, ANT) +
        dot(cx + 2 * k, canY + 4 * k, 2.3 * k, ANT) +
        dot(cx - 6 * k, canY + 12 * k, 2.3 * k, ANT) +
        dot(cx + 12 * k, canY + 12 * k, 2.3 * k, ANT);
    }
    if (o.blackAnts) {
      out += dot(cx - 12 * k, canY + 2 * k, 2.3 * k, ANT_DARK) +
        dot(cx, canY + 14 * k, 2.3 * k, ANT_DARK) +
        dot(cx, trunkTop + 14 * k, 2.3 * k, ANT_DARK) +
        dot(cx + 10 * k, canY + 6 * k, 2.3 * k, ANT_DARK);
    }
    if (o.bugs) {
      out += stinkBug(cx - 10 * k, canY + 4 * k, 0.55 * k) +
        stinkBug(cx + 12 * k, canY - 6 * k, 0.55 * k);
    }
    return out;
  }

  /** Curved rope/string bridge connecting (x1, y1) and (x2, y2). */
  function ropeBridge(x1, y1, x2, y2, sag) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + (sag || 10);
    return path('M' + r1(x1) + ',' + r1(y1) + ' Q' + r1(mx) + ',' + r1(my) + ' ' + r1(x2) + ',' + r1(y2),
      ROPE, 3, ' stroke-linecap="round"');
  }

  /** Spray mist cloud centred at (cx, cy), scale s. */
  function sprayCloud(cx, cy, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(22 * k) + '" ry="' + r1(12 * k) +
      '" fill="#fecaca" stroke="' + RED + '" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      dot(cx - 8 * k, cy, 2.2 * k, RED) + dot(cx, cy - 3 * k, 2.2 * k, RED) +
      dot(cx + 8 * k, cy + 2 * k, 2.2 * k, RED);
  }

  /** Leaf with winding leafminer tunnel inside, centred at (cx, cy), scale s. */
  function minedLeaf(cx, cy, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(44 * k) + '" ry="' + r1(20 * k) +
      '" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="2"/>' +
      path('M' + r1(cx - 44 * k) + ',' + r1(cy) + ' H' + r1(cx + 44 * k), LEAF_DARK, 1.5) +
      path('M' + r1(cx - 26 * k) + ',' + r1(cy - 6 * k) +
        ' Q' + r1(cx - 14 * k) + ',' + r1(cy - 14 * k) + ' ' + r1(cx - 6 * k) + ',' + r1(cy - 5 * k) +
        ' Q' + r1(cx + 4 * k) + ',' + r1(cy + 8 * k) + ' ' + r1(cx + 16 * k) + ',' + r1(cy - 4 * k) +
        ' Q' + r1(cx + 24 * k) + ',' + r1(cy - 12 * k) + ' ' + r1(cx + 30 * k) + ',' + r1(cy - 2 * k),
        '#fef9c3', r1(4.5 * k), ' stroke-linecap="round"') +
      dot(cx + 29 * k, cy - 2 * k, 2.4 * k, AMBER);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How does the ant colony fare? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var COL_OPTS = [
    q('Kiến dễ lan rộng hơn', 'Ants spread more easily'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Kiến ít đi hoặc khó ở', 'Fewer ants or hard to stay')
  ];
  function oCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'colony', kind: kind, tag: tag, keys: [0, 1, 2], opts: COL_OPTS, answer: answer, ask: ask, why: why };
  }
  var COLONY = [
    oCase('g1', 'bridge', q('giăng dây nối tán', 'string canopy bridges'), 0,
      q('Vườn cam giả sử có đàn kiến vàng và nhiều cây tán chưa chạm nhau. Nhà vườn giăng thêm dây nối giữa các cây. Đàn kiến vàng ra sao?',
        'A supposed citrus orchard has weaver ants and trees whose canopies do not touch. The grower strings lines between trees. How does the colony fare?'),
      q('Kiến vàng ngại xuống đất; có dây nối trên cao giúp đàn đi sang các cây kế bên và lan rộng dễ hơn.',
        'Weaver ants avoid walking on the ground; overhead lines let the colony cross to nearby trees and spread more easily.')),
    oCase('g2', 'spray', q('phun thuốc khắp vườn', 'spray whole orchard'), 2,
      q('Vườn cam giả sử đang có nhiều tổ kiến vàng trên tán. Nhà vườn phun thuốc trừ sâu khắp cả vườn. Đàn kiến vàng ra sao?',
        'A supposed citrus orchard has many weaver ant nests in the canopy. The grower sprays insecticide across the whole orchard. How does the colony fare?'),
      q('Thuốc trừ sâu giết luôn nhiều kiến vàng, khiến đàn sụt mạnh và mất nhiều ngày vẫn chưa đông lại.',
        'Insecticide kills many weaver ants too, shrinking the colony sharply so it stays sparse for weeks.')),
    oCase('g3', 'blackAnt', q('kiến hôi tràn sang', 'black ants move in'), 2,
      q('Vườn cam giả sử đang có tổ kiến vàng, nay đàn kiến hôi tràn sang chiếm nhiều thân và cành cây. Đàn kiến vàng ra sao?',
        'In a supposed citrus orchard with weaver ants, black ants move in and take over many trunks and branches. How does the colony fare?'),
      q('Kiến hôi tranh chỗ ở và đánh kiến vàng, nên vườn nhiều kiến hôi thì đàn kiến vàng khó ở lại.',
        'Black ants compete for space and attack weaver ants, making it hard for weaver ants to stay.')),
    oCase('g4', 'sign', q('sơn lại bảng tên cổng', 'repaint gate sign'), 1,
      q('Vườn cam giả sử đang có đàn kiến vàng trên tán. Nhà vườn sơn trắng tấm bảng tên đặt ngoài cổng vườn. Đàn kiến vàng ra sao?',
        'In a supposed citrus orchard with weaver ants, the grower paints the wooden name sign at the front gate white. How does the colony fare?'),
      q('Sơn lại tấm bảng ở cổng không đổi đường đi, nguồn mồi hay đối thủ của đàn kiến trên tán cây.',
        'Repainting the gate sign changes neither pathways, food nor rivals for the ants up in the canopy.')),
    oCase('g5', 'basket', q('đổi giỏ hái trái mới', 'switch harvest baskets'), 1,
      q('Vườn cam giả sử đang có đàn kiến vàng trên tán. Nhà vườn thay giỏ hái trái cũ bằng giỏ mới. Đàn kiến vàng ra sao?',
        'In a supposed citrus orchard with weaver ants, the grower replaces old harvest baskets with new ones. How does the colony fare?'),
      q('Đổi giỏ đựng cam khi thu hoạch không ảnh hưởng tới tổ lá hay lối đi trên cành của đàn kiến vàng.',
        'Switching harvest baskets does not affect the leaf nests or canopy routes of the weaver ant colony.')),
    oCase('g6', 'canopy', q('cành lớn đan vào nhau', 'branches grow together'), 0,
      q('Vườn cam giả sử đang có đàn kiến vàng. Qua vài mùa, các cây cam lớn dần và cành lá đan vào nhau. Đàn kiến vàng ra sao?',
        'In a supposed citrus orchard with weaver ants, over several seasons the trees grow larger and branches interlock. How does the colony fare?'),
      q('Cành lá đan vào nhau tạo thành lối đi tự nhiên trên cao để đàn kiến vàng sang nhiều cây hơn.',
        'Interlocking branches form natural overhead paths so the weaver ant colony spreads across more trees.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['sap', q('nhựa cây tự dính', 'tree sap glued it')],
      ['spider', q('nhện giăng tổ kín', 'spider spun a web')],
      ['silk', q('tơ ấu trùng dán', 'larval silk glue')]
    ], 2,
      q('Mép những chiếc lá xanh trên tổ dính chặt với nhau bằng một lớp tơ trắng mỏng. Dấu này nói gì?',
        'The edges of green leaves on a nest are sealed together by a thin white silk sheet. What does this clue say?'),
      q('Kiến thợ ngậm ấu trùng đưa dọc khe lá để tơ của ấu trùng dán chặt các mép lá thành tổ (Ý C).',
        'Worker ants move larvae along the leaf seam so larval silk glues the leaves into a nest (Choice C).')),
    cCase('u2', [
      ['pull', q('đang kéo lá lại', 'pulling leaves close')],
      ['sun', q('đang phơi nắng', 'basking in sun')],
      ['sleep', q('đang ngủ trên lá', 'sleeping on leaves')]
    ], 0,
      q('Nhiều kiến vàng nối đuôi nhau thành chuỗi bắc qua khe giữa hai mép lá xanh. Dấu này nói gì?',
        'Many weaver ants link bodies in a chain spanning the gap between two green leaf edges. What does this clue say?'),
      q('Kiến thợ hợp sức nối thân thành chuỗi để kéo hai mép lá mềm áp sát vào nhau dựng tổ (Ý A).',
        'Worker ants link their bodies in chains to pull soft leaf edges close together for a nest (Choice A).')),
    cCase('u3', [
      ['prey', q('tha mồi nuôi đàn', 'bringing prey home')],
      ['toy', q('đang đẩy đồ chơi', 'pushing a toy')],
      ['host', q('cho sâu ở nhờ tổ', 'hosting a pest')]
    ], 0,
      q('Vài con kiến vàng khiêng một con sâu nhỏ dọc cành hướng thẳng về tổ lá. Dấu này nói gì?',
        'Several weaver ants carry a small caterpillar along a branch straight toward their leaf nest. What does this clue say?'),
      q('Kiến vàng săn bắt côn trùng trên tán cây rồi đem mồi về tổ để nuôi ấu trùng (Ý A).',
        'Weaver ants hunt insects in the canopy and bring prey back to the nest to feed their larvae (Choice A).')),
    cCase('u4', [
      ['fear', q('sợ rầy nên né', 'afraid of hoppers')],
      ['sweet', q('lấy dịch ngọt', 'taking sweet drops')],
      ['blind', q('không nhìn thấy', 'cannot see them')]
    ], 1,
      q('Kiến vàng tụ quanh đám rầy nhỏ trên đọt non mà không cắn hay tha đi. Dấu này nói gì?',
        'Weaver ants gather around a cluster of tiny hoppers on a young shoot without biting them. What does this clue say?'),
      q('Vài loài rầy tiết dịch ngọt mà kiến vàng thích uống, nên chúng tụ lại lấy dịch (Ý B).',
        'Some hoppers produce sweet drops that weaver ants drink, so the ants gather for the liquid (Choice B).')),
    cCase('u5', [
      ['drill', q('đang tập săn mồi', 'hunting practice')],
      ['rival', q('hai đàn giành chỗ', 'rival colonies fight')],
      ['share', q('đang chia thức ăn', 'sharing their food')]
    ], 1,
      q('Hai nhóm kiến vàng gặp nhau trên một cành cây rồi cắn xé nhau dữ dội. Dấu này nói gì?',
        'Two groups of weaver ants meet on one branch and bite each other fiercely. What does this clue say?'),
      q('Hai đàn kiến vàng khác nhau luôn đánh nhau để tranh giành lãnh thổ trên tán cây (Ý B).',
        'Two separate weaver ant colonies fight to defend and claim canopy territory (Choice B).')),
    cCase('u6', [
      ['winter', q('kiến ngủ trong tổ', 'ants sleep inside')],
      ['fresh', q('tổ mới vừa dán', 'brand-new nest')],
      ['oldNest', q('tổ cũ đã bỏ', 'old empty nest')]
    ], 2,
      q('Một tổ lá trên cành đã chuyển khô nâu và không thấy con kiến nào ra vào. Dấu này nói gì?',
        'A leaf nest on a branch has turned dry brown with no ants going in or out. What does this clue say?'),
      q('Lá héo khô dần theo thời gian; khi tổ khô nâu và vắng kiến, đàn đã bỏ sang tổ mới (Ý C).',
        'Leaves dry out over time; a dry brown nest with no ants is an old nest the colony left (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'colony', task: 'b8wa-t1',
      name: q('Đàn kiến vàng ra sao?', 'How does the ant colony fare?'),
      rule: q('Mỗi câu giả sử có một việc xảy ra ở vườn cam đang có đàn kiến vàng. Con đoán đàn kiến dễ lan rộng hơn, gần như không đổi hay ít đi và khó ở.',
        'In each supposed citrus orchard with weaver ants, one event happens. Guess whether ants spread more easily, stay nearly unchanged, or decline.'),
      cases: COLONY
    },
    {
      id: 'clue', task: 'b8wa-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát trên cây rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each sign spotted in the trees, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawColonyEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the event, never the outcome */
    var s = '';
    if (kind === 'bridge') {
      s += rect(18, 18, 164, 144, ORCHARD, LINE, 2, 10) +
        citrusTree(58, 150, 0.72, { nest: true, ants: true }) +
        citrusTree(142, 150, 0.72, { fruits: true }) +
        ropeBridge(76, 98, 124, 98, 10);
    } else if (kind === 'spray') {
      s += rect(18, 18, 164, 144, '#fef2f2', LINE, 2, 10) +
        citrusTree(100, 150, 0.85, { nest: true, ants: true }) +
        sprayCloud(62, 54, 0.9) + sprayCloud(138, 58, 0.85);
    } else if (kind === 'blackAnt') {
      s += rect(18, 18, 164, 144, WARM_BG, LINE, 2, 10) +
        citrusTree(106, 150, 0.82, { nest: true, blackAnts: true }) +
        ant(48, 134, 0.9, { dark: true }) + ant(68, 142, 0.85, { dark: true });
    } else if (kind === 'sign') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        citrusTree(64, 150, 0.74, { nest: true, ants: true }) +
        rect(136, 104, 8, 46, TRUNK, LINE, 1.5, 1) +
        rect(114, 70, 52, 36, '#ffffff', LINE, 2, 4) +
        path('M124,84 H156 M124,94 H148', SLATE, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'basket') {
      s += rect(18, 18, 164, 144, ORCHARD, LINE, 2, 10) +
        citrusTree(64, 150, 0.74, { nest: true, fruits: true, ants: true }) +
        '<polygon points="116,110 164,110 156,148 124,148" fill="#fde68a" stroke="' + ROPE + '" stroke-width="2"/>' +
        path('M120,124 H160 M122,136 H158', ROPE, 1.5) +
        dot(134, 105, 5.5, FRUIT, '#c2410c') + dot(148, 105, 5.5, FRUIT, '#c2410c');
    } else if (kind === 'canopy') {
      s += rect(18, 18, 164, 144, ORCHARD, LINE, 2, 10) +
        citrusTree(72, 150, 0.86, { nest: true, ants: true }) +
        citrusTree(128, 150, 0.86, { fruits: true });
    }
    return s;
  }

  function drawColonyResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10);
    if (ans === 0) {
      /* Spread wider: two trees both with weaver ants + green spread arrow */
      s += citrusTree(264, 150, 0.68, { nest: true, ants: true }) +
        citrusTree(342, 150, 0.68, { nest: true, ants: true }) +
        KL.svg.arrow(266, 46, 342, 46, GREEN, 5);
    } else if (ans === 1) {
      /* Nearly unchanged: steady tree + blue equals sign */
      s += citrusTree(274, 150, 0.74, { nest: true, ants: true }) +
        path('M332,82 H364 M332,96 H364', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      /* Fewer ants / hard to stay: tree with dry nest, red down arrow and fallen dots */
      s += citrusTree(280, 150, 0.74, { nest: true, dryNest: true }) +
        dot(266, 148, 2.5, RED) + dot(292, 148, 2.5, RED) +
        KL.svg.arrow(348, 48, 348, 132, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'sap') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 3) + '" rx="14" ry="8" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="1.3"/>' +
        dot(cx, cy - 4, 5, AMBER, ROPE);
    } else if (kind === 'spider') {
      s += path('M' + (cx - 14) + ',' + (cy - 12) + ' L' + (cx + 14) + ',' + (cy + 12) +
        ' M' + (cx + 14) + ',' + (cy - 12) + ' L' + (cx - 14) + ',' + (cy + 12) +
        ' M' + cx + ',' + (cy - 15) + ' V' + (cy + 15), SLATE, 1.2) +
        dot(cx, cy, 4.5, INK);
    } else if (kind === 'silk') {
      s += leafNest(cx - 3, cy + 1, 0.9) + larva(cx + 12, cy - 9, 0.9);
    } else if (kind === 'pull') {
      s += '<ellipse cx="' + (cx - 15) + '" cy="' + cy + '" rx="6" ry="13" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="1.2"/>' +
        '<ellipse cx="' + (cx + 15) + '" cy="' + cy + '" rx="6" ry="13" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="1.2"/>' +
        ant(cx - 5, cy, 0.6) + ant(cx + 5, cy, 0.6, { flip: true });
    } else if (kind === 'sun') {
      s += dot(cx + 9, cy - 9, 6, YELLOW, AMBER) + ant(cx - 5, cy + 7, 0.72);
    } else if (kind === 'sleep') {
      s += ant(cx - 3, cy + 6, 0.72) +
        path('M' + (cx + 6) + ',' + (cy - 12) + ' H' + (cx + 15) + ' L' + (cx + 6) + ',' + (cy - 4) + ' H' + (cx + 15), SLATE, 1.8);
    } else if (kind === 'prey') {
      s += ant(cx - 6, cy + 3, 0.85, { carry: 'worm' });
    } else if (kind === 'toy') {
      s += ant(cx - 8, cy + 5, 0.72) + dot(cx + 10, cy + 3, 6.5, '#f472b6', LINE);
    } else if (kind === 'host') {
      s += leafNest(cx - 6, cy + 2, 0.75) + caterpillar(cx + 10, cy + 6, 0.6);
    } else if (kind === 'fear') {
      s += hopper(cx - 10, cy + 4, 1.0) + ant(cx + 8, cy + 4, 0.7) +
        KL.svg.arrow(cx + 4, cy - 9, cx + 18, cy - 9, SLATE, 2.2);
    } else if (kind === 'sweet') {
      s += hopper(cx - 7, cy + 4, 1.05, { drop: true }) + ant(cx + 8, cy + 4, 0.75, { flip: true });
    } else if (kind === 'blind') {
      s += ant(cx, cy + 5, 0.78) + path('M' + (cx - 12) + ',' + (cy - 10) + ' L' + (cx + 12) + ',' + (cy - 10), SLATE, 2.2);
    } else if (kind === 'drill') {
      s += ant(cx - 9, cy + 5, 0.68) + ant(cx + 9, cy + 5, 0.68) +
        KL.svg.arrow(cx - 10, cy - 9, cx + 12, cy - 9, BLUE, 2.2);
    } else if (kind === 'rival') {
      s += ant(cx - 10, cy + 4, 0.7) + ant(cx + 10, cy + 4, 0.7, { flip: true }) +
        path('M' + cx + ',' + (cy - 13) + ' L' + (cx - 3) + ',' + (cy - 5) + ' L' + (cx + 3) + ',' + (cy - 2) + ' L' + cx + ',' + (cy + 5), RED, 2);
    } else if (kind === 'share') {
      s += ant(cx - 10, cy + 5, 0.65) + ant(cx + 10, cy + 5, 0.65, { flip: true }) + dot(cx, cy - 5, 4.5, FRUIT, ROPE);
    } else if (kind === 'winter') {
      s += leafNest(cx, cy + 4, 0.82) +
        path('M' + (cx + 7) + ',' + (cy - 13) + ' H' + (cx + 15) + ' L' + (cx + 7) + ',' + (cy - 6) + ' H' + (cx + 15), BLUE, 1.6);
    } else if (kind === 'fresh') {
      s += leafNest(cx, cy + 2, 0.92);
    } else if (kind === 'oldNest') {
      s += leafNest(cx, cy + 2, 0.92, { dry: true });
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
    if (c.game === 'colony') {
      s += drawColonyEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawColonyResult(c.answer);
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
    KL.ui.addStyle('b8-weaver-ant-w', '.b8wa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8wa .wk-seg{flex-wrap:wrap}.b8wa .wk-seg button{min-height:46px;min-width:48px}.b8wa .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8wa'), redraw = [];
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
    marks: marks, COLONY: COLONY, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ant: ant, larva: larva, stinkBug: stinkBug,
      caterpillar: caterpillar, hopper: hopper, leafNest: leafNest, citrusTree: citrusTree,
      ropeBridge: ropeBridge, sprayCloud: sprayCloud, minedLeaf: minedLeaf,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-weaver-ant/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
