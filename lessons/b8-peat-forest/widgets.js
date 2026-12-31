/* Widget for b8-peat-forest: (1) whether fallen melaleuca leaves rot faster, at the same rate or slower than a
 * baseline bag (freshly fallen dry melaleuca leaves on damp, airy, shaded soil) when one condition changes in a
 * supposed model, (2) reading real observations from U Minh melaleuca peat forests (intact leaf/root shapes in a
 * soil core, iron post sticking higher as peat subsides, tea-brown canal water, dead trees in year-round deep water,
 * smoke returning after rain, saplings and waterbirds returning under seasonal water). Every guess comes before its
 * result; only the first guess of each case counts. Pure SVG drawing helpers are exported on mount.model.draw and
 * reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tấn|kg|lít|L|m|cm|mm|ngày|tuần|tháng|năm|giờ|phút|cốc|chiếc|túi|khu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tonnes?|t|kg|litres?|L|m|cm|mm|days?|weeks?|months?|years?|hours?|minutes?|cups?|bags?|zones?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', DRY_SKY = '#fef3c7', WATER = '#38bdf8', TEA = '#b45309',
    DEEP = '#0369a1', SURF = '#0284c7', PEAT = '#5c3a21', PEAT_DARK = '#3e2723',
    SOIL = '#a16207', GREEN = '#15803d', LEAF = '#16a34a', DEAD_BARK = '#94a3b8',
    TRUNK = '#e2e8f0', BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#d97706',
    ORANGE = '#ea580c', SMOKE = '#94a3b8';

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

  /** Peat-forest cross-section box: sky, optional water above/below ground, peat layer, clay base.
   *  opts: { drySky, peatY, peatH, waterY, waterFill, stroke, cls } */
  function peatBox(x, y, w, h, opts) {
    var o = opts || {};
    var py = o.peatY != null ? o.peatY : (y + Math.round(h * 0.56));
    var ph = o.peatH != null ? o.peatH : Math.round(h * 0.28);
    var botY = y + h - 2;
    var wy = o.waterY != null ? o.waterY : py;
    var skyFill = o.drySky ? DRY_SKY : SKY;
    var wFill = o.waterFill || WATER;
    var cls = o.cls ? ' class="' + o.cls + '" data-wy="' + r1(wy) + '" data-py="' + r1(py) + '" data-ph="' + r1(ph) + '"' : '';
    var out = rect(x, y, w, h, skyFill, o.stroke || LINE, 2, 10, cls);
    if (wy < py) {
      out += rect(x + 2, wy, w - 4, py - wy, wFill, null, 0, 0) +
        path('M' + r1(x + 2) + ',' + r1(wy) + ' H' + r1(x + w - 2), o.waterFill ? '#92400e' : SURF, 2);
    }
    out += rect(x + 2, py, w - 4, Math.min(ph, botY - py), PEAT, null, 0, 0);
    if (py + ph < botY) {
      out += rect(x + 2, py + ph, w - 4, botY - (py + ph), '#9ca3af', null, 0, 6);
    }
    out += path('M' + r1(x + 2) + ',' + r1(py) + ' H' + r1(x + w - 2), PEAT_DARK, 1.8);
    if (wy > py && wy < botY) {
      out += path('M' + r1(x + 2) + ',' + r1(wy) + ' H' + r1(x + w - 2), WATER, 2.5, ' stroke-dasharray="6 4"');
    }
    /* Small leaf/root flecks inside peat */
    if (ph >= 16) {
      var my = py + ph * 0.5;
      out += path('M' + r1(x + 14) + ',' + r1(my - 4) + ' L' + r1(x + 24) + ',' + r1(my - 1) +
        ' M' + r1(x + w * 0.42) + ',' + r1(my + 3) + ' L' + r1(x + w * 0.52) + ',' + r1(my) +
        ' M' + r1(x + w - 28) + ',' + r1(my - 2) + ' L' + r1(x + w - 16) + ',' + r1(my + 2),
        '#a16207', 1.6, ' stroke-linecap="round"');
    }
    return out;
  }

  /** Melaleuca tree (pale papery bark, slender trunk, leafy or bare dead crown) standing on baseY at cx.
   *  opts: { dead, roots, cls } */
  function melaleuca(cx, baseY, s, opts) {
    var k = s || 1, o = opts || {};
    var tw = 5.5 * k, th = 34 * k;
    var cls = o.cls ? ' class="' + o.cls + '" data-s="' + r1(k) + '"' : '';
    var out = rect(cx - tw / 2, baseY - th, tw, th, o.dead ? DEAD_BARK : TRUNK, LINE, r1(1.2 * k), 1, cls);
    if (o.roots) {
      out += path('M' + r1(cx) + ',' + r1(baseY) + ' L' + r1(cx - 10 * k) + ',' + r1(baseY + 12 * k) +
        ' M' + r1(cx) + ',' + r1(baseY) + ' L' + r1(cx) + ',' + r1(baseY + 14 * k) +
        ' M' + r1(cx) + ',' + r1(baseY) + ' L' + r1(cx + 10 * k) + ',' + r1(baseY + 12 * k),
        '#78350f', r1(1.6 * k), ' stroke-linecap="round"');
    }
    if (o.dead) {
      out += path('M' + r1(cx) + ',' + r1(baseY - th + 4 * k) + ' L' + r1(cx - 12 * k) + ',' + r1(baseY - th - 10 * k) +
        ' M' + r1(cx) + ',' + r1(baseY - th + 2 * k) + ' L' + r1(cx + 11 * k) + ',' + r1(baseY - th - 12 * k) +
        ' M' + r1(cx) + ',' + r1(baseY - th) + ' L' + r1(cx + 2 * k) + ',' + r1(baseY - th - 16 * k),
        '#64748b', r1(1.8 * k), ' stroke-linecap="round"');
    } else {
      out += dot(cx, baseY - th - 10 * k, 13 * k, LEAF, LINE) +
        dot(cx - 9 * k, baseY - th - 4 * k, 9 * k, '#22c55e', LINE) +
        dot(cx + 9 * k, baseY - th - 4 * k, 9 * k, '#22c55e', LINE);
    }
    return out;
  }

  /** Fallen leaf oval at (x, y), scale s, optional colour. */
  function leafIcon(x, y, s, fill) {
    var k = s || 1;
    return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(7 * k) + '" ry="' + r1(3.2 * k) +
      '" fill="' + (fill || '#b45309') + '" stroke="' + LINE + '" stroke-width="' + r1(1 * k) + '"/>';
  }

  /** Mesh bag holding leaves centred at (cx, cy), scale s. opts: { color, count, shredded }. */
  function meshBag(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var w = 36 * k, h = 28 * k, col = o.color || '#ef4444';
    var x0 = cx - w / 2, y0 = cy - h / 2;
    var out = rect(x0, y0, w, h, '#fef3c7', col, r1(2 * k), 6);
    var cnt = o.count != null ? o.count : 4;
    if (o.shredded) {
      for (var i = 0; i < 6; i++) {
        out += dot(x0 + (7 + (i % 3) * 11) * k, y0 + (9 + Math.floor(i / 3) * 10) * k, 2.5 * k, '#92400e');
      }
    } else {
      for (var j = 0; j < cnt; j++) {
        out += leafIcon(x0 + (10 + (j % 2) * 16) * k, y0 + (9 + Math.floor(j / 2) * 10) * k, 0.85 * k);
      }
    }
    out += path('M' + r1(x0 + w * 0.33) + ',' + r1(y0) + ' V' + r1(y0 + h) +
      ' M' + r1(x0 + w * 0.67) + ',' + r1(y0) + ' V' + r1(y0 + h) +
      ' M' + r1(x0) + ',' + r1(y0 + h * 0.5) + ' H' + r1(x0 + w), col, r1(0.9 * k));
    return out;
  }

  /** Smoke wisps rising from (cx, baseY), scale s. */
  function smoke(cx, baseY, s) {
    var k = s || 1;
    return path('M' + r1(cx - 8 * k) + ',' + r1(baseY) + ' Q' + r1(cx - 14 * k) + ',' + r1(baseY - 12 * k) + ' ' + r1(cx - 6 * k) + ',' + r1(baseY - 24 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 2 * k) + ' Q' + r1(cx + 8 * k) + ',' + r1(baseY - 16 * k) + ' ' + r1(cx - 2 * k) + ',' + r1(baseY - 30 * k) +
      ' M' + r1(cx + 9 * k) + ',' + r1(baseY) + ' Q' + r1(cx + 15 * k) + ',' + r1(baseY - 11 * k) + ' ' + r1(cx + 7 * k) + ',' + r1(baseY - 22 * k),
      SMOKE, r1(2.4 * k), ' stroke-linecap="round"');
  }

  /** Glowing underground smolder embers centred at (cx, cy), scale s. */
  function emberGlow(cx, cy, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(18 * k) + '" ry="' + r1(6.5 * k) + '" fill="#f97316" stroke="' + RED + '" stroke-width="' + r1(1.5 * k) + '"/>' +
      dot(cx - 7 * k, cy, 2.5 * k, '#fde047') + dot(cx + 2 * k, cy - 1 * k, 3 * k, '#fef08a') + dot(cx + 9 * k, cy + 1 * k, 2.2 * k, '#fde047');
  }

  /** Small waterbird silhouette standing at (cx, baseY), scale s. */
  function bird(cx, baseY, s) {
    var k = s || 1;
    return path('M' + r1(cx - 2 * k) + ',' + r1(baseY - 8 * k) + ' L' + r1(cx - 3 * k) + ',' + r1(baseY) +
      ' M' + r1(cx + 2 * k) + ',' + r1(baseY - 8 * k) + ' L' + r1(cx + 3 * k) + ',' + r1(baseY), LINE, r1(1.3 * k)) +
      '<ellipse cx="' + r1(cx) + '" cy="' + r1(baseY - 11 * k) + '" rx="' + r1(7.5 * k) + '" ry="' + r1(4.2 * k) + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="' + r1(1.2 * k) + '"/>' +
      dot(cx + 6.5 * k, baseY - 16 * k, 3.2 * k, '#ffffff', LINE) +
      path('M' + r1(cx + 9 * k) + ',' + r1(baseY - 16 * k) + ' L' + r1(cx + 14 * k) + ',' + r1(baseY - 15 * k), AMBER, r1(1.8 * k), ' stroke-linecap="round"');
  }

  /** Daytime sun with rays at (cx, cy), radius r. */
  function sunIcon(cx, cy, r) {
    var rad = r || 10, d = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      d += ' M' + r1(cx + (rad + 3) * Math.cos(a)) + ',' + r1(cy + (rad + 3) * Math.sin(a)) +
        ' L' + r1(cx + (rad + 7) * Math.cos(a)) + ',' + r1(cy + (rad + 7) * Math.sin(a));
    }
    return dot(cx, cy, rad, '#fde047', AMBER) + path(d, AMBER, 2, ' stroke-linecap="round"');
  }

  /** Rain cloud centred at (cx, cy), scale s. */
  function cloudRain(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 10 * k, cy, 8 * k, '#94a3b8') + dot(cx, cy - 5 * k, 10 * k, '#cbd5e1') +
      dot(cx + 11 * k, cy, 8 * k, '#94a3b8') + rect(cx - 12 * k, cy - 2 * k, 24 * k, 10 * k, '#94a3b8', null, 0, 4) +
      path('M' + r1(cx - 8 * k) + ',' + r1(cy + 12 * k) + ' L' + r1(cx - 11 * k) + ',' + r1(cy + 20 * k) +
        ' M' + r1(cx) + ',' + r1(cy + 12 * k) + ' L' + r1(cx - 3 * k) + ',' + r1(cy + 20 * k) +
        ' M' + r1(cx + 8 * k) + ',' + r1(cy + 12 * k) + ' L' + r1(cx + 5 * k) + ',' + r1(cy + 20 * k),
        SURF, r1(2 * k), ' stroke-linecap="round"');
  }

  /** Thermometer at (cx, topY), total height h, fill level 0..1. */
  function thermometer(cx, topY, h, level, fill) {
    var barH = h - 14, fillH = Math.max(4, Math.round(barH * level));
    return rect(cx - 4, topY, 8, barH, '#ffffff', LINE, 1.5, 4) +
      rect(cx - 2.5, topY + barH - fillH, 5, fillH + 4, fill || RED, null, 0, 2) +
      dot(cx, topY + barH + 5, 7, fill || RED, LINE);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Do leaves rot faster or slower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var ROT_OPTS = [q('Mau hơn', 'Faster'), q('Vẫn thế', 'Stays the same'), q('Chậm hơn', 'Slower')];
  function rCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'rot', kind: kind, tag: tag, keys: [0, 1, 2], opts: ROT_OPTS, answer: answer, ask: ask, why: why };
  }
  var ROT = [
    rCase('r1', 'shred', q('xé vụn lá ra', 'shred the leaves'), 0,
      q('Mô hình giả sử giống túi chuẩn, chỉ xé nhỏ tất cả lá tràm thành mảnh vụn trước khi cho vào túi. Lá mục ra sao?',
        'A supposed setup matches the baseline except all melaleuca leaves are torn into tiny pieces first. How fast do they rot?'),
      q('Xé vụn làm tăng diện tích bề mặt để nấm và vi khuẩn bám vào nhiều hơn nên lá mục mau hơn.',
        'Shredding adds far more surface area for fungi and bacteria to act on, so the leaves rot faster.')),
    rCase('r2', 'submerge', q('dìm đáy nước lặng', 'sink in still water'), 2,
      q('Mô hình giả sử giống túi chuẩn, chỉ dìm cả túi lá xuống đáy một vũng nước lặng. So với túi chuẩn, tốc độ mục đổi ra sao?',
        'A supposed setup matches the baseline except the bag is sunk to the bottom of a still pool. Compared with the baseline, how does decay speed change?'),
      q('Chìm kín dưới mặt nước đứng yên làm tốc độ rã của lá giảm đi rất nhiều so với đặt trên mặt đất thoáng.',
        'Holding the bag under standing water slows leaf breakdown sharply compared with open ground.')),
    rCase('r3', 'dryRoof', q('lên mái tôn khô cong', 'on a bone-dry roof'), 2,
      q('Mô hình giả sử giống túi chuẩn, chỉ đem túi lá đặt lên mái tôn nắng gắt, khô cong không chút ẩm. Tốc độ mục đổi ra sao?',
        'A supposed setup matches the baseline except the bag sits on a sun-baked, bone-dry metal roof. How does decay speed change?'),
      q('Nấm và vi khuẩn cần độ ẩm để sống và phân giải; ở nơi khô cong chúng gần như ngừng hoạt động nên lá mục chậm hẳn.',
        'Fungi and bacteria need moisture to live and break matter down; on bone-dry metal they barely act, so leaves rot much slower.')),
    rCase('r4', 'bagColor', q('đổi túi đỏ sang xanh', 'swap red bag for blue'), 1,
      q('Mô hình giả sử giống túi chuẩn, chỉ đổi từ túi lưới đỏ sang túi lưới xanh có cùng cỡ mắt lưới. Tốc độ mục đổi ra sao?',
        'A supposed setup matches the baseline except the red mesh bag is swapped for a blue one of the same mesh size. How does decay speed change?'),
      q('Màu sợi lưới không làm đổi độ ẩm, nhiệt độ hay lượng không khí quanh lá nên tốc độ mục vẫn thế.',
        'Mesh colour changes neither moisture, warmth nor airflow around the leaves, so decay speed stays the same.')),
    rCase('r5', 'turnSign', q('quay tấm biển tên', 'turn the name sign'), 1,
      q('Mô hình giả sử giống túi chuẩn, chỉ quay tấm biển ghi tên đặt cạnh túi sang hướng khác. Tốc độ mục đổi ra sao?',
        'A supposed setup matches the baseline except the small name sign beside the bag is turned another way. How does decay speed change?'),
      q('Tấm biển đặt bên cạnh không ảnh hưởng gì tới điều kiện trong túi lá nên tốc độ mục vẫn thế.',
        'Turning a label sign beside the bag does not alter conditions inside it, so decay speed stays the same.')),
    rCase('r6', 'warmer', q('chỗ ấm hơn, vẫn ẩm', 'warmer, still damp'), 0,
      q('Mô hình giả sử giống túi chuẩn, chỉ dời túi sang chỗ ấm hơn một chút mà vẫn giữ đất ẩm và thoáng khí. Tốc độ mục đổi ra sao?',
        'A supposed setup matches the baseline except the bag moves to a slightly warmer spot that stays damp and airy. How does decay speed change?'),
      q('Khi vẫn đủ ẩm và thoáng khí, môi trường ấm hơn giúp sinh vật phân giải hoạt động mạnh hơn nên lá mục mau hơn.',
        'With moisture and air still plentiful, a warmer spot speeds up decomposers, so the leaves rot faster.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['stone', q('đá cuội lắng dưới', 'river pebbles below')],
      ['paint', q('đất bị nhuộm màu', 'soil dyed dark')],
      ['core', q('xác cây chưa mục', 'unrotted plant bits')]
    ], 2,
      q('Khoan một ống đất dưới chân rừng tràm lên, người ta thấy còn nguyên hình mảnh lá và rễ màu nâu đen. Dấu này nói gì?',
        'Pulling up a core of ground under melaleuca trees reveals intact dark brown leaf and root shapes. What does this clue show?'),
      q('Lớp đất ấy là xác lá, cành, rễ cây cũ chưa mục hết dồn lại qua nhiều năm thành than bùn (Ý C).',
        'That layer is old leaves, twigs and roots that never fully rotted, piled up into peat over years (Choice C).')),
    cCase('u2', [
      ['sink', q('đất than bùn lún', 'peat layer sank')],
      ['grow', q('cọc sắt tự dài ra', 'iron post grew tall')],
      ['push', q('rễ đẩy cọc lên', 'roots pushed it up')]
    ], 0,
      q('Một chiếc cọc sắt cắm sâu xuống nền cứng từ lâu ở vùng rừng rút nước nay nhô cao thêm hẳn khỏi mặt đất. Dấu này nói gì?',
        'An iron post driven to firm base long ago in a drained forest now sticks much higher above the ground. What does this clue show?'),
      q('Cọc sắt không tự mọc dài ra; chính lớp than bùn xung quanh đã mỏng đi và lún thấp xuống (Ý A).',
        'Iron posts do not grow taller; the surrounding peat layer thinned out and sank lower (Choice A).')),
    cCase('u3', [
      ['tea', q('chất từ lá tan ra', 'leaf matter leached')],
      ['rust', q('rỉ sắt từ thuyền', 'rust from boats')],
      ['mud', q('đất đỏ núi trôi', 'red hill clay')]
    ], 0,
      q('Nước trong các con kênh giữa rừng tràm U Minh thường có màu nâu đỏ như nước trà đặc. Dấu này nói gì?',
        'Water in canals through U Minh melaleuca forest often looks reddish-brown like dark tea. What does this clue show?'),
      q('Các chất từ lá tràm rụng và lớp than bùn tan dần vào nước, tạo màu nâu đỏ tự nhiên cho nước kênh (Ý A).',
        'Natural compounds from fallen melaleuca leaves and peat dissolve in the water, giving canals a reddish-brown tint (Choice A).')),
    cCase('u4', [
      ['dry', q('cây thiếu nước', 'trees lacked water')],
      ['drown', q('rễ ngập quá lâu', 'roots flooded long')],
      ['cold', q('trời quá lạnh', 'weather too cold')]
    ], 1,
      q('Một hàng tràm chết đứng giữa vùng giữ nước sâu quanh năm, trên mặt nước phủ dày bèo. Dấu này nói gì?',
        'A row of melaleuca trees dies upright in an area held under deep water all year, covered with floating weeds. What does this clue show?'),
      q('Dù chịu được ngập theo mùa, tràm không chịu nổi cảnh ngập sâu kéo dài suốt năm (Ý B).',
        'Though melaleuca tolerates seasonal floods, it cannot survive continuous deep water all year (Choice B).')),
    cCase('u5', [
      ['mist', q('sương sau mưa', 'mist after rain')],
      ['ember', q('lửa chưa tắt hẳn', 'fire not fully out')],
      ['tree', q('lá bốc hơi nước', 'leaves steaming')]
    ], 1,
      q('Cơn mưa lớn vừa tạnh trên khoảnh rừng từng cháy, nhưng lát sau khói lại bốc lên đúng chỗ cũ. Dấu này nói gì?',
        'A heavy rain shower just ended on a burned forest patch, yet soon smoke rises again from the exact same spot. What does this clue show?'),
      q('Nước mưa mới làm ướt lớp mặt, còn than sâu dưới đất vẫn còn nóng và tiếp tục bốc khói (Ý B).',
        'Rain only wetted the surface, while peat deeper underground stayed hot and smoked again (Choice B).')),
    cCase('u6', [
      ['burn', q('rừng sắp cháy lớn', 'big fire coming')],
      ['flood', q('nước ngập quá sâu', 'water too deep')],
      ['revive', q('nước đã hợp rừng', 'water suits forest')]
    ], 2,
      q('Khi nước hạ dần theo mùa mà đất vẫn ẩm, nhiều cây tràm non mọc lên và chim nước bay về kiếm ăn. Dấu này nói gì?',
        'When water lowers seasonally while ground stays damp, young melaleuca saplings sprout and waterbirds return to feed. What does this clue show?'),
      q('Mực nước lên xuống theo mùa đã phù hợp trở lại, giúp cây non lớn lên và quần xã rừng phục hồi (Ý C).',
        'Seasonal water levels now suit the forest again, letting saplings grow and the community recover (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'rot', task: 'b8um-t1',
      name: q('Lá mục mau hơn hay chậm hơn?', 'Do leaves rot faster or slower?'),
      rule: q('So với túi lá chuẩn (lá tràm khô vừa rụng, trên đất ẩm, thoáng, trong bóng mát), mỗi câu giả sử đổi đúng một thứ. Con đoán lá mục mau hơn, vẫn thế hay chậm hơn.',
        'Compared with a baseline bag (freshly fallen melaleuca leaves on damp, airy, shaded soil), each supposed case changes one thing. Guess faster, same or slower.'),
      cases: ROT
    },
    {
      id: 'clue', task: 'b8um-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế ở rừng tràm rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real observation from a melaleuca forest, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawRotChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var s = '';
    if (kind === 'shred') {
      s += peatBox(18, 18, 164, 144, { peatY: 112, peatH: 30, waterY: 132 }) +
        meshBag(100, 96, 1.3, { color: '#ef4444', shredded: true });
    } else if (kind === 'submerge') {
      s += peatBox(18, 18, 164, 144, { peatY: 122, peatH: 22, waterY: 54 }) +
        meshBag(100, 102, 1.2, { color: '#ef4444', count: 4 });
    } else if (kind === 'dryRoof') {
      s += rect(18, 18, 164, 144, DRY_SKY, LINE, 2, 10) +
        sunIcon(52, 46, 11) +
        '<polygon points="24,132 100,92 176,132 176,158 24,158" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2"/>' +
        meshBag(100, 94, 1.15, { color: '#ef4444', count: 4 });
    } else if (kind === 'bagColor') {
      s += peatBox(18, 18, 164, 144, { peatY: 114, peatH: 28, waterY: 132 }) +
        meshBag(60, 96, 0.95, { color: '#ef4444', count: 4 }) +
        KL.svg.arrow(84, 96, 114, 96, SLATE, 3.2) +
        meshBag(140, 96, 0.95, { color: '#2563eb', count: 4 });
    } else if (kind === 'turnSign') {
      s += peatBox(18, 18, 164, 144, { peatY: 114, peatH: 28, waterY: 132 }) +
        meshBag(76, 98, 1.1, { color: '#ef4444', count: 4 }) +
        rect(136, 78, 5, 38, '#78350f', LINE, 1.2, 1) +
        rect(122, 60, 34, 20, '#ffffff', LINE, 1.6, 3) +
        KL.svg.arrow(128, 70, 150, 70, BLUE, 2.5);
    } else if (kind === 'warmer') {
      s += peatBox(18, 18, 164, 144, { peatY: 114, peatH: 28, waterY: 132 }) +
        meshBag(84, 98, 1.2, { color: '#ef4444', count: 4 }) +
        thermometer(148, 42, 62, 0.78, RED);
    }
    return s;
  }

  function drawRotResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10);
    if (ans === 0) {
      /* Faster: only 1 leaf left + upward green speed arrow */
      s += meshBag(294, 104, 1.2, { color: '#ef4444', count: 1 }) +
        KL.svg.arrow(352, 132, 352, 54, GREEN, 5) +
        checkMark(248, 38);
    } else if (ans === 1) {
      /* Stays the same: 2 leaves left + blue equals sign */
      s += meshBag(294, 104, 1.2, { color: '#ef4444', count: 2 }) +
        path('M340,86 H364 M340,98 H364', BLUE, 4, ' stroke-linecap="round"');
    } else {
      /* Slower: still 4 leaves full + red downward arrow */
      s += meshBag(294, 104, 1.2, { color: '#ef4444', count: 4 }) +
        KL.svg.arrow(352, 54, 352, 132, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'stone') {
      s += dot(cx - 8, cy + 5, 6, '#94a3b8', LINE) + dot(cx + 6, cy + 7, 7, '#cbd5e1', LINE) + dot(cx, cy - 5, 5, '#94a3b8', LINE);
    } else if (kind === 'paint') {
      s += rect(cx - 14, cy - 8, 20, 20, '#334155', LINE, 1.4, 3) + dot(cx + 12, cy + 6, 6, '#0f172a');
    } else if (kind === 'core') {
      s += rect(cx - 9, cy - 16, 18, 32, PEAT, LINE, 1.4, 3) + leafIcon(cx, cy - 5, 0.75) + leafIcon(cx, cy + 7, 0.75);
    } else if (kind === 'sink') {
      s += rect(cx - 18, cy + 4, 36, 14, PEAT, LINE, 1.2, 2) + rect(cx - 3, cy - 16, 6, 30, '#64748b', LINE, 1.2, 1) +
        KL.svg.arrow(cx + 12, cy - 12, cx + 12, cy + 2, RED, 2.5);
    } else if (kind === 'grow') {
      s += rect(cx - 3, cy - 14, 6, 30, '#64748b', LINE, 1.2, 1) + KL.svg.arrow(cx + 12, cy + 8, cx + 12, cy - 12, BLUE, 2.5);
    } else if (kind === 'push') {
      s += rect(cx - 3, cy - 14, 6, 26, '#64748b', LINE, 1.2, 1) +
        path('M' + (cx - 14) + ',' + (cy + 14) + ' L' + cx + ',' + (cy + 6) + ' L' + (cx + 14) + ',' + (cy + 14), '#78350f', 2.2);
    } else if (kind === 'tea') {
      s += rect(cx - 18, cy - 2, 36, 18, TEA, LINE, 1.2, 3) + leafIcon(cx - 6, cy - 10, 0.8) + leafIcon(cx + 8, cy - 8, 0.8);
    } else if (kind === 'rust') {
      s += '<polygon points="' + (cx - 14) + ',' + (cy + 4) + ' ' + (cx + 14) + ',' + (cy + 4) + ' ' + (cx + 10) + ',' + (cy + 12) + ' ' + (cx - 10) + ',' + (cy + 12) + '" fill="#ea580c" stroke="' + LINE + '" stroke-width="1.3"/>';
    } else if (kind === 'mud') {
      s += '<polygon points="' + (cx - 18) + ',' + (cy + 14) + ' ' + (cx - 4) + ',' + (cy - 10) + ' ' + (cx + 12) + ',' + (cy + 14) + '" fill="#dc2626" stroke="' + LINE + '" stroke-width="1.3"/>';
    } else if (kind === 'dry') {
      s += sunIcon(cx + 8, cy - 10, 5) + melaleuca(cx - 6, cy + 16, 0.45, { dead: true });
    } else if (kind === 'drown') {
      s += rect(cx - 20, cy - 4, 40, 22, WATER, null, 0, 2) + melaleuca(cx, cy + 14, 0.45, { dead: true });
    } else if (kind === 'cold') {
      s += thermometer(cx, cy - 16, 32, 0.2, BLUE);
    } else if (kind === 'mist') {
      s += path('M' + (cx - 14) + ',' + (cy - 4) + ' H' + (cx + 14) + ' M' + (cx - 10) + ',' + (cy + 4) + ' H' + (cx + 12), '#94a3b8', 2.4, ' stroke-linecap="round"');
    } else if (kind === 'ember') {
      s += rect(cx - 18, cy + 2, 36, 14, PEAT, LINE, 1.2, 2) + emberGlow(cx, cy + 9, 0.65) + smoke(cx, cy + 1, 0.55);
    } else if (kind === 'tree') {
      s += melaleuca(cx - 4, cy + 16, 0.45) + path('M' + (cx + 10) + ',' + (cy + 4) + ' V' + (cy - 10), SURF, 2);
    } else if (kind === 'burn') {
      s += '<polygon points="' + cx + ',' + (cy - 14) + ' ' + (cx - 10) + ',' + (cy + 12) + ' ' + (cx + 10) + ',' + (cy + 12) + '" fill="#f97316" stroke="' + RED + '" stroke-width="1.4"/>';
    } else if (kind === 'flood') {
      s += rect(cx - 20, cy - 10, 40, 28, DEEP, null, 0, 2) + path('M' + (cx - 18) + ',' + (cy - 10) + ' H' + (cx + 18), WATER, 2);
    } else if (kind === 'revive') {
      s += rect(cx - 20, cy + 8, 40, 10, PEAT, null, 0, 2) + melaleuca(cx - 8, cy + 8, 0.35) + bird(cx + 8, cy + 8, 0.65);
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(230, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'rot') {
      s += drawRotChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawRotResult(c.answer);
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
    KL.ui.addStyle('b8-peat-forest-w', '.b8um .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8um .wk-seg{flex-wrap:wrap}.b8um .wk-seg button{min-height:46px;min-width:48px}.b8um .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8um'), redraw = [];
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
    marks: marks, ROT: ROT, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, peatBox: peatBox, melaleuca: melaleuca,
      leafIcon: leafIcon, meshBag: meshBag, smoke: smoke, emberGlow: emberGlow,
      bird: bird, sunIcon: sunIcon, cloudRain: cloudRain, thermometer: thermometer,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-peat-forest/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
