/* Widget for p8-sand-roast: (1) change one thing on an assumed batch of corn roasting in a little sand
 * with rare stirring and predict whether it cooks more evenly, stays about the same, or cooks less evenly,
 * (2) read a sand-roasting clue and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kg|g|J|phút|giây|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kg|g|J|min|minutes|s|sentences|times)(?![a-z])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', STEEL = '#64748b', POT = '#475569',
    SAND = '#f5d08a', SAND_HOT = '#f59e0b', SAND_DEEP = '#d97706', SAND_WET = '#92704a',
    CORN_RAW = '#fef08a', CORN_GOLD = '#f59e0b', CORN_DARK = '#78350f', BURNT = '#1c1917',
    BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c',
    WOOD = '#b45309', TEAL = '#0d9488', SOFT = '#f1f5f9', AIR = '#e0f2fe', STEAM = '#cbd5e1';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function poly(points, fill, stroke, sw, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    var sw = extra && extra.indexOf('stroke-width=') >= 0 ? '' : ' stroke-width="1.8"';
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '"' + sw : '') + (extra || '') + '/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, sw, extra) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '"' +
      ' fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }

  /** One corn kernel (much larger than sand grains). state: 'raw'|'gold'|'patchy'|'dark'|'neutral' */
  function kernel(cx, cy, r, state) {
    var rx = r1(r * 1.18), ry = r1(r * 0.92);
    var fill = state === 'gold' ? CORN_GOLD
      : state === 'dark' ? CORN_DARK
      : state === 'neutral' ? '#e2e8f0'
      : CORN_RAW;
    var stroke = state === 'neutral' ? STEEL : '#92400e';
    var s = '<g class="kernel" data-r="' + r1(r) + '" data-state="' + (state || 'raw') + '">';
    s += ell(cx, cy, rx, ry, fill, stroke, 2);
    if (state === 'patchy') {
      s += ell(cx, cy + ry * 0.56, rx * 0.48, ry * 0.28, BURNT, null, 0);
    } else if (state === 'gold') {
      s += ell(cx - rx * 0.22, cy - ry * 0.22, rx * 0.34, ry * 0.24, '#fde68a', null, 0);
    }
    s += '</g>';
    return s;
  }

  /** Small sand grains scattered inside a box [x, y, w, h], deterministic positions, r ~ 2-2.6 (far smaller than kernel r ~ 10-20). */
  function sandDots(x, y, w, h, count, col) {
    var s = '<g class="sand-grains" data-count="' + count + '">';
    var cols = Math.max(3, Math.round(Math.sqrt(count * (w / Math.max(h, 1)))));
    var rows = Math.max(2, Math.ceil(count / cols));
    var dx = w / cols, dy = h / rows;
    for (var i = 0; i < count; i++) {
      var r = Math.floor(i / cols), c = i % cols;
      var jx = ((i * 37) % 7 - 3) * (dx * 0.08);
      var jy = ((i * 53) % 7 - 3) * (dy * 0.08);
      var px = x + (c + 0.5) * dx + jx;
      var py = y + (r + 0.5) * dy + jy;
      var rad = (i % 3 === 0) ? 2.4 : 1.9;
      s += dot(px, py, rad, col || SAND_DEEP, null, ' data-grain="1"');
    }
    s += '</g>';
    return s;
  }

  /** Three small stove flames centred at (cx, baseY). */
  function flames(cx, baseY, count, col) {
    var n = count || 3, gap = 28, x0 = cx - ((n - 1) * gap) / 2, s = '';
    for (var i = 0; i < n; i++) {
      var fx = x0 + i * gap;
      s += '<path d="M' + r1(fx) + ',' + r1(baseY - 18) +
        ' Q' + r1(fx + 9) + ',' + r1(baseY - 6) + ' ' + r1(fx + 5) + ',' + r1(baseY) +
        ' L' + r1(fx - 5) + ',' + r1(baseY) +
        ' Q' + r1(fx - 9) + ',' + r1(baseY - 6) + ' ' + r1(fx) + ',' + r1(baseY - 18) + ' Z"' +
        ' fill="' + (col || ORANGE) + '" stroke="' + RED + '" stroke-width="1.4"/>';
    }
    return s;
  }

  /** Wooden spatula at (x, y) tilted into pot. */
  function spatula(x, y, handleCol) {
    return '<g class="spatula">' +
      path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 42) + ',' + r1(y - 54), handleCol || WOOD, 6, ' stroke-linecap="round"') +
      rect(x - 14, y - 4, 24, 12, '#d97706', LINE, 1.6, 4) +
      '</g>';
  }

  /** Side-view roasting pot/pan scene.
   *  opts: { x, y, w, h, sandLevel: 0..1, sandCol, hotBottom, kernels: [[dx,dy,state]], kr, flame,
   *          stir, spatulaCol, sieve, steam, thermo: 'mid'|'dip', neutral } */
  function potScene(opts) {
    opts = opts || {};
    var x = opts.x != null ? opts.x : 44;
    var y = opts.y != null ? opts.y : 76;
    var w = opts.w != null ? opts.w : 216;
    var h = opts.h != null ? opts.h : 96;
    var lvl = opts.sandLevel != null ? opts.sandLevel : 0.65;
    var wall = opts.neutral ? STEEL : POT;
    var potFill = opts.neutral ? SOFT : '#f8fafc';
    var s = '<g class="pot-scene" data-sand="' + r1(lvl) + '">';

    /* Pot interior & rim */
    s += rect(x, y, w, h, potFill, wall, 3.2, 12);
    /* Sand layer */
    if (lvl > 0) {
      var sh = r1((h - 8) * lvl);
      var sy = r1(y + h - 4 - sh);
      var sFill = opts.neutral ? '#cbd5e1' : (opts.sandCol || SAND);
      s += rect(x + 4, sy, w - 8, sh, sFill, null, 0, 8);
      if (opts.hotBottom) {
        s += rect(x + 4, y + h - 22, w - 8, 18, ORANGE, null, 0, 6);
      }
      var gCount = Math.max(12, Math.round(lvl * 34));
      s += sandDots(x + 8, sy + 4, w - 16, Math.max(12, sh - 8), gCount, opts.neutral ? STEEL : SAND_DEEP);
    }

    /* Kernels */
    var kr = opts.kr || 10;
    var ks = opts.kernels || [
      [0.24, 0.56, 'raw'], [0.44, 0.68, 'raw'], [0.62, 0.52, 'raw'], [0.78, 0.66, 'raw']
    ];
    ks.forEach(function (k) {
      s += kernel(x + w * k[0], y + h * k[1], kr, opts.neutral ? 'neutral' : k[2]);
    });

    /* Redraw pot rim cleanly */
    s += path('M' + r1(x - 10) + ',' + r1(y) + ' H' + r1(x + w + 10), wall, 4.5, ' stroke-linecap="round"');

    /* Optional spatula & stir arrows */
    if (opts.spatula) {
      s += spatula(x + w * 0.62, y + h * 0.42, opts.spatulaCol);
    }
    if (opts.stir) {
      s += path('M' + r1(x + 42) + ',' + r1(y + h - 18) + ' Q' + r1(x + 26) + ',' + r1(y + 26) + ' ' + r1(x + 74) + ',' + r1(y + 20), BLUE, 3.2, ' stroke-linecap="round"');
      s += KL.svg.arrow(x + 56, y + 22, x + 82, y + 20, BLUE, 3.2);
      s += path('M' + r1(x + w - 42) + ',' + r1(y + 22) + ' Q' + r1(x + w - 24) + ',' + r1(y + h - 22) + ' ' + r1(x + w - 76) + ',' + r1(y + h - 16), ORANGE, 3.2, ' stroke-linecap="round"');
    }

    /* Optional steam wisps */
    if (opts.steam) {
      [0.28, 0.5, 0.72].forEach(function (f) {
        var sx = x + w * f;
        s += path('M' + r1(sx) + ',' + r1(y - 4) + ' Q' + r1(sx - 6) + ',' + r1(y - 13) + ' ' + r1(sx + 4) + ',' + r1(y - 22), STEEL, 2.8, ' stroke-linecap="round"');
      });
    }

    /* Optional thermometer stuck in sand */
    if (opts.thermo) {
      var tx = x + w - 26, ty = y - 16;
      s += rect(tx - 6, ty, 12, 66, '#ffffff', LINE, 2, 6);
      s += dot(tx, ty + 62, 8, RED, LINE);
      var mercTop = opts.thermo === 'dip' ? ty + 28 : ty + 12;
      s += rect(tx - 3, mercTop, 6, (ty + 62) - mercTop, RED, null, 0, 2);
      if (opts.thermo === 'dip') {
        s += KL.svg.arrow(tx + 18, ty + 10, tx + 18, ty + 34, BLUE, 3.4);
      }
    }

    /* Optional flames below pot */
    if (opts.flame) {
      s += flames(x + w / 2, y + h + 22, 3);
    }

    /* Optional sieve waiting beside pot */
    if (opts.sieve) {
      var vx = x + w + 16, vy = y + 32;
      s += rect(vx, vy, 46, 32, opts.sieve === 'alt' ? '#dbeafe' : '#fef3c7', WOOD, 2.2, 6);
      s += path('M' + r1(vx + 6) + ',' + r1(vy + 10) + ' H' + r1(vx + 40) +
        ' M' + r1(vx + 6) + ',' + r1(vy + 22) + ' H' + r1(vx + 40) +
        ' M' + r1(vx + 16) + ',' + r1(vy + 4) + ' V' + r1(vy + 28) +
        ' M' + r1(vx + 30) + ',' + r1(vy + 4) + ' V' + r1(vy + 28), STEEL, 1.5);
    }

    s += '</g>';
    return s;
  }

  /* ---------- Game 1: What happens to the roast? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var ROAST_OPTS = [
    q('Chín đều hơn', 'Cooks more evenly'),
    q('Gần như không đổi', 'Almost unchanged'),
    q('Chín kém đều hơn', 'Cooks less evenly')
  ];
  var ROAST = [
    {
      id: 'r1', game: 'roast', kind: 'moreSand', answer: 0, opts: ROAST_OPTS,
      tag: q('thêm nhiều cát nóng', 'add more hot sand'),
      ask: q('Một mẻ bắp giả sử đang rang trong ít cát, đảo thưa tay, chín chưa đều. Người lớn đổ thêm nhiều cát khô đã rang nóng cho ngập hẳn hạt. Mẻ bắp sẽ thế nào?',
        'An assumed batch of corn is roasting in little sand with rare stirring, cooking unevenly. An adult adds plenty of preheated dry sand to bury the kernels. What happens?'),
      why: q('Nhiều cát nóng bao kín quanh từng hạt và giữ nhiệt độ ổn định hơn nên bắp chín đều hơn.',
        'Plenty of hot sand surrounds every kernel and holds temperature steadier, so the corn cooks more evenly.')
    },
    {
      id: 'r2', game: 'roast', kind: 'stopStir', answer: 2, opts: ROAST_OPTS,
      tag: q('ngừng đảo, để yên', 'stop stirring completely'),
      ask: q('Từ mẻ bắp giả sử đang rang trong ít cát và đảo thưa tay, người rang ngừng hẳn việc đảo và để yên nồi trên bếp. Mẻ bắp sẽ thế nào?',
        'Starting from the same assumed batch in little sand stirred rarely, the cook stops stirring completely and leaves the pot still. What happens?'),
      why: q('Cát không tự trộn nhiệt từ đáy lên mặt; để yên làm hạt sát đáy dễ khét còn hạt phía trên vẫn sống.',
        'Sand does not mix bottom heat upward on its own; leaving it still scorches bottom kernels while top ones stay raw.')
    },
    {
      id: 'r3', game: 'roast', kind: 'barePan', answer: 2, opts: ROAST_OPTS,
      tag: q('đổ cát, rang chảo không', 'empty sand, bare pan'),
      ask: q('Người rang đổ hết lớp cát ra, đặt thẳng mẻ bắp giả sử lên đáy chảo không trên bếp rồi vẫn đảo thưa tay. Mẻ bắp sẽ thế nào?',
        'The cook pours all the sand out and roasts the assumed corn straight on a bare pan with the same rare stirring. What happens?'),
      why: q('Không có cát bọc quanh, mỗi hạt chỉ tựa đáy chảo vài chỗ nên chỗ chạm dễ khét còn mặt trên chậm chín.',
        'Without sand around them, kernels rest on the pan at tiny spots that scorch while the upper sides warm slowly.')
    },
    {
      id: 'r4', game: 'roast', kind: 'handleColor', answer: 1, opts: ROAST_OPTS,
      tag: q('đổi cán xẻng khác màu', 'swap spatula colour'),
      ask: q('Người rang đổi sang chiếc xẻng gỗ cùng cỡ nhưng sơn cán màu khác, lượng cát và nhịp đảo vẫn y như cũ. Mẻ bắp sẽ thế nào?',
        'The cook switches to a same-size wooden spatula with a differently coloured handle, keeping sand and stirring the same. What happens?'),
      why: q('Màu cán xẻng không làm đổi cách cát chạm hạt hay nhịp trộn cát nóng nên độ chín đều gần như không đổi.',
        'Handle colour changes neither sand contact nor stirring rhythm, so evenness stays almost unchanged.')
    },
    {
      id: 'r5', game: 'roast', kind: 'swapSieve', answer: 1, opts: ROAST_OPTS,
      tag: q('đổi sàng để bên cạnh', 'swap waiting sieve'),
      ask: q('Người lớn đổi chiếc sàng đặt sẵn bên cạnh bếp sang một chiếc sàng khác, trong nồi vẫn rang y như cũ. Mẻ bắp sẽ thế nào?',
        'An adult swaps the sieve waiting beside the stove for another sieve while roasting continues the same way. What happens?'),
      why: q('Chiếc sàng để ngoài bếp chưa chạm vào cát hay bắp đang rang nên quá trình truyền nhiệt trong nồi không đổi.',
        'A sieve sitting beside the stove never touches the sand or corn inside, so heating stays unchanged.')
    },
    {
      id: 'r6', game: 'roast', kind: 'steadyStir', answer: 0, opts: ROAST_OPTS,
      tag: q('đảo đều từ đáy lên', 'stir bottom to top'),
      ask: q('Từ mẻ bắp giả sử đang đảo thưa tay, người rang chuyển sang đảo đều tay từ đáy nồi lên liên tục. Mẻ bắp sẽ thế nào?',
        'Starting from the same rarely stirred batch, the cook begins stirring steadily from the pot bottom upward. What happens?'),
      why: q('Đảo liên tục đưa cát nóng ở đáy lên thay lớp cát vừa nguội quanh hạt nên cả mẻ chín đều hơn.',
        'Steady stirring brings hot bottom sand up to replace cooler sand around the kernels, roasting more evenly.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'burntDot', answer: 2,
      tag: q('đốm đen đúng một chỗ', 'one tiny black spot'),
      resTag: q('C. chỗ tì đáy chảo nóng', 'C. spot on hot pan'),
      ask: q('Xem hạt bắp rang trên chảo không thấy có một đốm đen nhỏ nằm đúng một chỗ trên vỏ, xung quanh vẫn nhạt màu. Dấu này nói gì?',
        'A bare-pan roasted kernel shows one tiny black spot on its skin while the rest stays pale. What does this clue tell?'),
      opts: [
        q('A. Hạt bắp tự sinh nhiệt cục bộ ở đúng một điểm trên vỏ', 'A. The kernel made its own heat at one spot on its skin'),
        q('B. Không khí phía trên hạt nóng hơn đáy chảo nên đốt cháy vỏ', 'B. Air above the kernel got hotter than the pan and burned it'),
        q('C. Chính điểm đó đã tì sát đáy chảo nóng quá lâu nên bị khét', 'C. That exact spot pressed the hot pan bottom too long and burned')
      ],
      why: q('Trên chảo không, chỗ vỏ tì trực tiếp lên đáy kim loại nhận nhiệt dồn dập nên nhanh cháy thành đốm đen.',
        'On a bare pan, the single spot pressing the hot metal takes intense heat and quickly turns black.')
    },
    {
      id: 'd2', game: 'clue', kind: 'tempDip', answer: 0,
      tag: q('nhiệt kế tụt rồi đứng', 'thermometer dips slightly'),
      resTag: q('A. cát truyền nhiệt cho bắp', 'A. sand gives heat'),
      ask: q('Vừa đổ bắp nguội vào nồi cát đang nóng, nhiệt kế cắm trong cát tụt xuống một chút rồi đứng yên khá đều. Dấu này nói gì?',
        'Right after cool corn enters hot sand, a thermometer in the sand dips slightly and then levels off. What does this clue tell?'),
      opts: [
        q('A. Cát vừa truyền bớt năng lượng nhiệt sang làm ấm bắp nguội', 'A. The sand passed some thermal energy to warm the cool corn'),
        q('B. Bắp nguội đã truyền cái lạnh vào làm hỏng đầu đo nhiệt kế', 'B. Cool corn sent cold into the thermometer and broke its bulb'),
        q('C. Nồi cát nóng lên mạnh hơn nhưng nhiệt kế tự tụt ngược lại', 'C. The sand grew hotter while the thermometer dropped backward')
      ],
      why: q('Nhiệt đi từ cát nóng sang bắp nguội nên cát mất bớt một phần năng lượng nhiệt và hạ nhiệt độ đôi chút.',
        'Heat flows from hot sand to cool corn, so the sand loses a little thermal energy and drops slightly.')
    },
    {
      id: 'd3', game: 'clue', kind: 'steamSand', answer: 0,
      tag: q('cát bốc hơi, lâu nóng', 'sand steams, warms slow'),
      resTag: q('A. cát còn ẩm nước', 'A. sand still damp'),
      ask: q('Cát mới đổ vào nồi đặt lên bếp cứ bốc hơi trắng mù và chờ rất lâu cát mới nóng lên. Dấu này nói gì?',
        'Sand just poured into a pot on the stove gives off thick white steam and takes a long time to warm up. What does this clue tell?'),
      opts: [
        q('A. Cát còn ẩm nên nhiệt bếp phải dùng để làm nước bay hơi', 'A. The sand is damp so stove heat goes into evaporating water'),
        q('B. Hạt cát đang nóng chảy thành khí trắng bay ra ngoài nồi', 'B. Sand grains are melting into white gas drifting off the pot'),
        q('C. Cát biển khô bình thường lúc nào cũng tự bốc hơi trắng như vậy', 'C. Dry sea sand always gives off thick white steam like that')
      ],
      why: q('Cát chưa phơi khô còn lẫn nước; năng lượng từ bếp bị tiêu tốn để làm nước bay hơi nên cát lâu nóng.',
        'Un-dried sand holds water; stove energy goes into turning water to vapour, slowing down heating.')
    },
    {
      id: 'd4', game: 'clue', kind: 'afterOff', answer: 1,
      tag: q('tắt bếp, hạt vẫn sẫm', 'stove off, still darkens'),
      resTag: q('B. cát vẫn truyền nhiệt', 'B. hot sand keeps heating'),
      ask: q('Đã tắt bếp một lúc lâu nhưng chưa sàng ra; các hạt bắp còn vùi trong nồi cát vẫn tiếp tục sẫm màu thêm. Dấu này nói gì?',
        'Long after the stove is turned off, corn left buried in the sand keeps growing darker. What does this clue tell?'),
      opts: [
        q('A. Tắt bếp rồi thì nhiệt lập tức ngừng truyền vào mọi hạt bắp', 'A. Turning the stove off stops heat from entering corn at once'),
        q('B. Lớp cát còn rất nóng nên tiếp tục truyền nhiệt sang hạt bắp', 'B. The sand is still very hot and keeps passing heat to corn'),
        q('C. Hạt bắp tự chín tiếp dù nhiệt độ xung quanh đã mát hẳn', 'C. Corn keeps roasting on its own even after everything cools')
      ],
      why: q('Khối cát lớn giữ nóng rất lâu; chừng nào cát còn nóng hơn bắp, nhiệt vẫn truyền sang làm hạt sẫm thêm.',
        'A large mass of sand stays hot long; while sand is hotter than corn, heat keeps flowing into the kernels.')
    },
    {
      id: 'd5', game: 'clue', kind: 'evenRing', answer: 1,
      tag: q('viền hạt vàng đều quanh', 'even golden rim all round'),
      resTag: q('B. nhiệt vào từ mọi phía', 'B. heat from all sides'),
      ask: q('Bẻ đôi một hạt bắp ở mẻ rang cát đã nguội, con thấy lớp màu vàng bọc đều quanh suốt viền ngoài hạt. Dấu này nói gì?',
        'Breaking open a cooled sand-roasted kernel reveals an even golden layer all around its rim. What does this clue tell?'),
      opts: [
        q('A. Nhiệt chỉ vào từ đúng một điểm đáy rồi tự nhảy vòng quanh vỏ', 'A. Heat entered one bottom spot and leaped round the outside'),
        q('B. Hạt bắp đã nhận nhiệt khá đồng đều từ mọi phía quanh lớp vỏ', 'B. The kernel received heat fairly evenly from every side'),
        q('C. Vỏ hạt bắp tự đổi màu vàng mà không cần nhận thêm nhiệt', 'C. Corn skin turns golden on its own without taking in heat')
      ],
      why: q('Cát nóng ôm trọn lấy hạt và được đảo liên tục nên nhiệt truyền vào vỏ hạt từ mọi phía khá đều nhau.',
        'Hot stirred sand wraps the kernel completely, passing heat into the skin fairly evenly from every direction.')
    },
    {
      id: 'd6', game: 'clue', kind: 'hotBottom', answer: 2,
      tag: q('đáy rất nóng, mặt nguội', 'hot bottom, cooler top'),
      resTag: q('C. cát truyền chậm, cần đảo', 'C. slow sand needs stir'),
      ask: q('Để yên nồi cát trên bếp một lúc không đảo, người lớn đo thấy cát sát đáy nóng hơn hẳn lớp cát trên mặt. Dấu này nói gì?',
        'Left unstirred on the stove, an adult measures sand near the bottom far hotter than sand on top. What does this clue tell?'),
      opts: [
        q('A. Cát dẫn nhiệt cực nhanh nên nhiệt tụ hết lên trên mặt cát', 'A. Sand conducts super fast so heat collects on the top layer'),
        q('B. Nhiệt từ bếp không truyền được vào cát mà chỉ làm nóng đáy', 'B. Stove heat cannot enter sand and only warms the pot metal'),
        q('C. Cát truyền nhiệt từ đáy lên mặt khá chậm nên phải đảo trộn', 'C. Sand passes heat upward quite slowly, so it must be stirred')
      ],
      why: q('Cát dẫn nhiệt kém hơn kim loại nên nhiệt truyền qua từng lớp cát rất chậm; cần đảo tay để trộn đều nhiệt.',
        'Sand conducts far more poorly than metal, so heat creeps slowly through layers; stirring mixes hot sand up.')
    }
  ];

  var GAMES = [
    {
      id: 'roast', task: 'p8sr-t1',
      name: q('Rang thế này thì sao?', 'What happens to the roast?'),
      rule: q('Mỗi ca thay đổi một điều so với mẻ bắp giả sử đang rang trong ít cát, đảo thưa tay. Con đoán mẻ bắp chín đều hơn, gần như không đổi hay kém đều hơn.',
        'Each case changes one thing from an assumed batch roasting in little sand with rare stirring. Guess if it cooks more evenly, about the same, or less evenly.'),
      cases: ROAST
    },
    {
      id: 'clue', task: 'p8sr-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc dấu hiệu trong một mẻ rang giả sử rồi chọn ý A, B hay C đúng nhất.',
        'Read the clue from an assumed roasting batch and choose the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function roastBadge(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(330, 84, 56, 56, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(358, 128, 358, 96, GREEN, 4.5);
    else if (ans === 1) s += path('M344,107 H372 M344,117 H372', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(358, 96, 358, 128, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'roast') {
      var goldKs = [[0.24, 0.44, 'gold'], [0.46, 0.62, 'gold'], [0.64, 0.40, 'gold'], [0.80, 0.58, 'gold']];
      var rawKs = [[0.24, 0.52, 'raw'], [0.46, 0.68, 'raw'], [0.64, 0.48, 'raw'], [0.80, 0.64, 'raw']];
      var badKs = [[0.24, 0.84, 'patchy'], [0.46, 0.84, 'patchy'], [0.66, 0.84, 'patchy'], [0.82, 0.84, 'patchy']];
      var stillKs = [[0.24, 0.82, 'patchy'], [0.50, 0.84, 'patchy'], [0.66, 0.54, 'raw'], [0.82, 0.52, 'raw']];
      var midKs = [[0.24, 0.68, 'patchy'], [0.46, 0.72, 'gold'], [0.66, 0.62, 'raw'], [0.82, 0.70, 'gold']];

      if (c.kind === 'moreSand') {
        s += potScene({ x: 30, y: 74, w: 220, h: 98, sandLevel: 0.88, sandCol: SAND_HOT, kernels: done ? goldKs : rawKs, flame: true });
        if (!done) s += KL.svg.arrow(140, 26, 140, 66, ORANGE, 4.5);
      } else if (c.kind === 'stopStir') {
        s += potScene({ x: 30, y: 74, w: 220, h: 98, sandLevel: 0.42, hotBottom: done, kernels: done ? stillKs : rawKs, flame: true });
        if (!done) s += path('M124,34 L156,60 M156,34 L124,60', RED, 4.2, ' stroke-linecap="round"');
      } else if (c.kind === 'barePan') {
        s += potScene({ x: 30, y: 74, w: 220, h: 98, sandLevel: 0, kernels: done ? badKs : [[0.24, 0.84, 'raw'], [0.46, 0.84, 'raw'], [0.66, 0.84, 'raw'], [0.82, 0.84, 'raw']], flame: true });
      } else if (c.kind === 'handleColor') {
        s += potScene({ x: 30, y: 74, w: 220, h: 98, sandLevel: 0.45, kernels: done ? midKs : rawKs, spatula: true, spatulaCol: TEAL, flame: true });
      } else if (c.kind === 'swapSieve') {
        s += potScene({ x: 18, y: 74, w: 196, h: 98, sandLevel: 0.45, kernels: done ? midKs : rawKs, sieve: 'alt', flame: true });
      } else {
        s += potScene({ x: 30, y: 74, w: 220, h: 98, sandLevel: 0.50, kernels: done ? goldKs : rawKs, stir: true, spatula: true, flame: true });
      }

      if (!done) {
        s += KL.svg.t(356, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + roastBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, ROAST_OPTS[c.answer].vi, ROAST_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'burntDot') {
      /* Close-up kernel resting on bare hot pan bottom with one black spot */
      s += rect(34, 152, 240, 14, POT, INK, 2, 4);
      s += kernel(154, 126, 26, 'patchy');
      s += flames(154, 188, 3);
    } else if (c.kind === 'tempDip') {
      s += potScene({ x: 30, y: 78, w: 214, h: 96, sandLevel: 0.80, sandCol: SAND_HOT, kernels: [[0.24, 0.44, 'raw'], [0.46, 0.60, 'raw'], [0.64, 0.46, 'raw']], thermo: 'dip' });
    } else if (c.kind === 'steamSand') {
      s += potScene({ x: 30, y: 80, w: 214, h: 92, sandLevel: 0.72, sandCol: SAND_WET, kernels: [], steam: true, flame: true });
    } else if (c.kind === 'afterOff') {
      s += potScene({ x: 30, y: 74, w: 214, h: 98, sandLevel: 0.82, sandCol: SAND_HOT, kernels: [[0.26, 0.48, 'dark'], [0.50, 0.64, 'dark'], [0.74, 0.48, 'dark']], flame: false });
      s += rect(86, 178, 102, 10, STEAM, STEEL, 1.5, 4);
    } else if (c.kind === 'evenRing') {
      /* Cross-section of halved kernel showing even golden rim all around */
      s += dot(154, 112, 48, CORN_GOLD, '#92400e', ' stroke-width="3"');
      s += dot(154, 112, 34, CORN_RAW, '#b45309', ' stroke-width="1.6"');
    } else {
      s += potScene({ x: 30, y: 74, w: 214, h: 98, sandLevel: 0.82, sandCol: SAND, hotBottom: true, kernels: [], flame: true });
    }

    if (!done) {
      s += KL.svg.t(348, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(312, 80, 72, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(348, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 218, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-sand-roast-w', '.p8sr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8sr .wk-seg{flex-wrap:wrap}.p8sr .wk-seg button{min-height:46px;min-width:48px}.p8sr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8sr'), redraw = [];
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
      alt: q('Hình nồi cát và hạt bắp giả sử cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed sand-roasting pot picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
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
    marks: marks, ROAST: ROAST, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot, ell: ell,
      kernel: kernel, sandDots: sandDots, flames: flames, spatula: spatula, potScene: potScene
    }
  };
  KL.registerWidget('p8-sand-roast/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
