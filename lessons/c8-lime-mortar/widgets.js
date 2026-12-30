/* Widget for c8-lime-mortar: (1) whether lime mortar hardens deeper, the same depth,
 * or shallower after three months when one thing changes compared with a standard wall
 * (lime-and-sand mortar, open air, gentle moisture);
 * (2) what six observations around lime and lime mortar (quicklime steaming in water,
 * white film on open limewater, fresh plaster denting under a fingernail, surface crumbling
 * to powder after harsh sun, hairline cracks in lime-rich low-sand mortar, white lumps
 * swelling and popping plaster from unslaked lime) tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents familiar observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|L|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|viên|mảng|lớp)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|g|kg|mL|L|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|blocks?|walls?|coats?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', MIST = '#e0f2fe', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    STONE = '#cbd5e1', STONE_LIGHT = '#e2e8f0', MORTAR_SOFT = '#fef3c7',
    MORTAR_HARD = '#94a3b8', BRICK = '#c2410c', BRICK_LIGHT = '#fed7aa',
    SAND = '#f59e0b', WATER = '#bae6fd';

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
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }

  /** Cross-section of a plastered wall: brick backing on left, mortar layer on right with hardened outer skin.
   *  hardFrac in [0..1] sets how deep the hardened right-hand zone penetrates from the exposed air face. */
  function wallSection(x, y, w, h, opts) {
    opts = opts || {};
    var brickW = Math.round(w * 0.34);
    var mortarW = w - brickW;
    var frac = opts.hardFrac != null ? opts.hardFrac : 0;
    var hardW = Math.round(mortarW * frac);
    var s = '<g class="wall-sec" data-hard="' + r1(frac) + '">';
    /* Brick backing */
    s += rect(x, y, brickW, h, BRICK_LIGHT, BRICK, 2, 3);
    var rows = 3, rh = h / rows;
    for (var i = 1; i < rows; i++) {
      s += path('M' + r1(x) + ',' + r1(y + i * rh) + ' H' + r1(x + brickW), BRICK, 1.6);
    }
    /* Soft mortar body */
    s += rect(x + brickW, y, mortarW, h, opts.softFill || MORTAR_SOFT, LINE, 2, 3);
    /* Sand speckles inside mortar */
    if (opts.sand !== false) {
      var pts = [[0.24, 0.24], [0.58, 0.36], [0.32, 0.62], [0.68, 0.74], [0.46, 0.84]];
      pts.forEach(function (pt) {
        s += dot(x + brickW + mortarW * pt[0], y + h * pt[1], 2, SAND);
      });
    }
    /* Hardened outer CaCO3 layer on right (exposed to air) */
    if (hardW > 0) {
      s += rect(x + w - hardW, y + 1, hardW - 1, h - 2, opts.hardFill || MORTAR_HARD, LINE, 1.8, 2);
    }
    return s + '</g>';
  }

  /** Limestone or quicklime irregular rock centred on (cx, cy). */
  function rock(cx, cy, r, fill, stroke) {
    var p = [
      r1(cx - r * 0.85) + ',' + r1(cy + r * 0.35),
      r1(cx - r * 0.65) + ',' + r1(cy - r * 0.55),
      r1(cx + r * 0.05) + ',' + r1(cy - r * 0.85),
      r1(cx + r * 0.78) + ',' + r1(cy - r * 0.45),
      r1(cx + r * 0.9) + ',' + r1(cy + r * 0.25),
      r1(cx + r * 0.35) + ',' + r1(cy + r * 0.72),
      r1(cx - r * 0.45) + ',' + r1(cy + r * 0.68)
    ].join(' ');
    return poly(p, fill || STONE_LIGHT, stroke || LINE, 2);
  }

  /** Simple brick kiln with arched fire opening. */
  function kiln(x, y, w, h) {
    var cx = x + w / 2;
    return poly(
      r1(x + w * 0.12) + ',' + r1(y + h) + ' ' +
      r1(x + w * 0.24) + ',' + r1(y + h * 0.2) + ' ' +
      r1(x + w * 0.76) + ',' + r1(y + h * 0.2) + ' ' +
      r1(x + w * 0.88) + ',' + r1(y + h),
      BRICK_LIGHT, BRICK, 2.2
    ) +
      rect(x + w * 0.35, y, w * 0.3, h * 0.22, STONE, LINE, 1.8, 2) +
      poly(
        r1(cx - w * 0.16) + ',' + r1(y + h) + ' ' +
        r1(cx) + ',' + r1(y + h * 0.58) + ' ' +
        r1(cx + w * 0.16) + ',' + r1(y + h),
        ORANGE, RED, 1.8
      );
  }

  /** Bucket or vat for slaking or mixing mortar. */
  function vat(x, y, w, h, fill, wallFill) {
    return poly(
      r1(x) + ',' + r1(y) + ' ' +
      r1(x + w) + ',' + r1(y) + ' ' +
      r1(x + w * 0.88) + ',' + r1(y + h) + ' ' +
      r1(x + w * 0.12) + ',' + r1(y + h),
      wallFill || '#f8fafc', LINE, 2.2
    ) +
      rect(x + w * 0.12, y + h * 0.34, w * 0.76, h * 0.58, fill || MIST, null, 0, 3);
  }

  /** Small CO2 gas bubble moving toward mortar. */
  function gasDot(cx, cy, r) {
    return dot(cx, cy, r || 5, '#dbeafe', BLUE);
  }

  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function depthCasePic(kind) {
    if (kind === 'moreCO2') {
      return wallSection(26, 46, 86, 104, { hardFrac: 0.18 }) +
        gasDot(132, 60, 6) + gasDot(158, 56, 6) + gasDot(144, 84, 6) +
        gasDot(168, 92, 6) + gasDot(134, 114, 6) + gasDot(158, 130, 6) +
        path('M138,98 H120 M126,92 L120,98 L126,104', BLUE, 3, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'submerged') {
      return rect(18, 40, 166, 116, WATER, SURF, 2, 8) +
        wallSection(46, 52, 86, 98, { hardFrac: 0.05 }) +
        path('M24,52 Q44,44 64,52 Q84,60 104,52 Q124,44 144,52 Q164,60 178,52', SURF, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'airtightPaint') {
      return wallSection(34, 46, 92, 104, { hardFrac: 0.05 }) +
        rect(126, 46, 12, 104, ORANGE, RED, 2, 2) +
        gasDot(162, 72, 6) + gasDot(162, 120, 6) +
        path('M152,96 L142,96 M146,90 L152,96 L146,102', RED, 2.8, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'metalBucket') {
      return vat(24, 66, 62, 76, MORTAR_SOFT, '#bfdbfe') +
        path('M94,104 H114 M108,98 L114,104 L108,110', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        vat(120, 66, 62, 76, MORTAR_SOFT, '#cbd5e1');
    }
    if (kind === 'rightWall') {
      return rect(24, 48, 62, 98, '#f8fafc', SLATE, 2, 4) +
        path('M94,96 H112 M106,90 L112,96 L106,102', SURF, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        wallSection(118, 48, 62, 98, { hardFrac: 0.18 });
    }
    /* extraMonths */
    return wallSection(26, 46, 86, 104, { hardFrac: 0.2 }) +
      dot(152, 96, 26, '#ffffff', BLUE) +
      path('M152,96 V78 M152,96 L165,104', BLUE, 3, ' stroke-linecap="round"') +
      path('M140,62 H164 M152,50 V74', GREEN, 3, ' stroke-linecap="round"');
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'split') {
      return rock(cx, cy, 11, STONE_LIGHT, LINE) +
        path('M' + (cx - 4) + ',' + (cy - 9) + ' L' + (cx + 2) + ',' + cy + ' L' + (cx - 3) + ',' + (cy + 9), RED, 2);
    }
    if (kind === 'fire') {
      return poly(r1(cx - 8) + ',' + r1(cy + 10) + ' ' + r1(cx) + ',' + r1(cy - 10) + ' ' + r1(cx + 8) + ',' + r1(cy + 10), ORANGE, RED, 1.8);
    }
    if (kind === 'heat') {
      return rect(cx - 10, cy + 1, 20, 10, MIST, SURF, 1.6, 2) +
        path('M' + (cx - 5) + ',' + (cy - 1) + ' Q' + (cx - 8) + ',' + (cy - 6) + ' ' + (cx - 4) + ',' + (cy - 11) +
          ' M' + (cx + 4) + ',' + (cy - 1) + ' Q' + (cx + 1) + ',' + (cy - 6) + ' ' + (cx + 5) + ',' + (cy - 11), RED, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'film') {
      return rect(cx - 11, cy - 6, 22, 16, MIST, SURF, 1.6, 2) +
        rect(cx - 11, cy - 6, 22, 5, '#ffffff', LINE, 1.6, 1);
    }
    if (kind === 'dust') {
      return rect(cx - 11, cy - 4, 22, 14, MIST, SURF, 1.6, 2) +
        dot(cx - 6, cy - 9, 2.2, SLATE) + dot(cx, cy - 11, 2.2, SLATE) + dot(cx + 6, cy - 8, 2.2, SLATE);
    }
    if (kind === 'ice') {
      return rect(cx - 10, cy - 10, 20, 20, '#e0f2fe', BLUE, 1.6, 3) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6) + ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 6), BLUE, 1.8);
    }
    if (kind === 'dent') {
      return rect(cx - 11, cy - 4, 22, 14, MORTAR_SOFT, LINE, 1.6, 2) +
        path('M' + cx + ',' + (cy - 12) + ' V' + (cy - 2) + ' M' + (cx - 4) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy + 2) + ' ' + (cx + 4) + ',' + (cy - 4), RED, 2);
    }
    if (kind === 'hard') {
      return rock(cx, cy, 11, MORTAR_HARD, LINE);
    }
    if (kind === 'wash') {
      return dot(cx - 5, cy + 2, 4, WATER, SURF) + dot(cx + 5, cy - 3, 4, WATER, SURF) + dot(cx + 1, cy + 6, 3.5, WATER, SURF);
    }
    if (kind === 'fast') {
      return dot(cx, cy, 11, '#ffffff', BLUE) +
        path('M' + cx + ',' + cy + ' V' + (cy - 7) + ' M' + cx + ',' + cy + ' L' + (cx + 6) + ',' + (cy + 3), RED, 2);
    }
    if (kind === 'powder') {
      return dot(cx - 7, cy + 6, 3, AMBER) + dot(cx, cy + 7, 3, AMBER) + dot(cx + 7, cy + 6, 3, AMBER) +
        dot(cx - 3, cy, 2.8, SAND) + dot(cx + 4, cy + 1, 2.8, SAND) + dot(cx, cy - 6, 2.5, AMBER);
    }
    if (kind === 'heavy') {
      return poly(r1(cx - 10) + ',' + r1(cy + 9) + ' ' + r1(cx - 7) + ',' + r1(cy - 6) + ' ' + r1(cx + 7) + ',' + r1(cy - 6) + ' ' + r1(cx + 10) + ',' + r1(cy + 9), SLATE, LINE, 1.8);
    }
    if (kind === 'sandlot') {
      return rect(cx - 11, cy - 9, 22, 18, MORTAR_SOFT, LINE, 1.6, 2) +
        dot(cx - 5, cy - 3, 2.5, SAND) + dot(cx + 4, cy - 3, 2.5, SAND) + dot(cx - 4, cy + 4, 2.5, SAND) + dot(cx + 5, cy + 4, 2.5, SAND);
    }
    if (kind === 'cracks') {
      return rect(cx - 11, cy - 9, 22, 18, MORTAR_SOFT, LINE, 1.6, 2) +
        path('M' + (cx - 6) + ',' + (cy - 8) + ' L' + (cx - 1) + ',' + cy + ' L' + (cx + 6) + ',' + (cy + 7) + ' M' + (cx - 1) + ',' + cy + ' L' + (cx + 5) + ',' + (cy - 5), RED, 1.8);
    }
    if (kind === 'rain') {
      return path('M' + (cx - 7) + ',' + (cy - 8) + ' L' + (cx - 9) + ',' + (cy + 6) +
        ' M' + cx + ',' + (cy - 8) + ' L' + (cx - 2) + ',' + (cy + 6) +
        ' M' + (cx + 7) + ',' + (cy - 8) + ' L' + (cx + 5) + ',' + (cy + 6), BLUE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'swell') {
      return dot(cx, cy, 5, SAND, AMBER) +
        path('M' + (cx - 11) + ',' + cy + ' H' + (cx - 7) + ' M' + (cx + 7) + ',' + cy + ' H' + (cx + 11) +
          ' M' + cx + ',' + (cy - 11) + ' V' + (cy - 7) + ' M' + cx + ',' + (cy + 7) + ' V' + (cy + 11), AMBER, 2);
    }
    if (kind === 'brickpush') {
      return rect(cx - 11, cy - 7, 14, 14, BRICK_LIGHT, BRICK, 1.6, 2) +
        path('M' + (cx + 4) + ',' + cy + ' H' + (cx + 11), RED, 2.5);
    }
    /* unslaked */
    return rect(cx - 11, cy - 9, 22, 18, MORTAR_SOFT, LINE, 1.6, 2) +
      dot(cx, cy, 5.5, '#ffffff', RED);
  }

  /* ---------- Game 1: Deeper or shallower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var DEPTH_OPTS = [
    q('Cứng sâu hơn mảng chuẩn', 'Hardens deeper than standard'),
    q('Độ sâu cứng vẫn thế', 'Same hardened depth'),
    q('Cứng nông hơn mảng chuẩn', 'Hardens shallower than standard')
  ];
  var DEPTH_SHORT = [
    q('Sâu hơn', 'Deeper'),
    q('Vẫn thế', 'Same'),
    q('Nông hơn', 'Shallower')
  ];
  function dCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'depth', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: DEPTH_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var DEPTHS = [
    dCase('d1', 'moreCO2', 'Nhiều CO₂', 'More CO₂', 0,
      q('Giả sử đặt mảng tường chuẩn trong phòng thử có nhiều khí CO₂ hơn bình thường. Sau ba tháng, phần vữa đã cứng ra sao?',
        'Suppose the standard wall sits in a test room with more CO₂ gas than usual. After three months, how deep is the hardened layer?'),
      q('Nhiều khí CO₂ hơn giúp phản ứng xảy ra mạnh hơn từ mặt ngoài vào trong, nên lớp vữa đã cứng sâu hơn.',
        'More CO₂ drives the reaction inward faster from the face, so the hardened layer reaches deeper.')),
    dCase('d2', 'submerged', 'Ngâm nước', 'Under water', 2,
      q('Giả sử chân mảng tường chuẩn bị ngâm ngập trong nước suốt cả ba tháng. Phần vữa đã cứng ra sao?',
        'Suppose the base of the standard wall stays submerged under water for all three months. How deep is the hardened layer?'),
      q('Ngâm ngập trong nước khiến khí từ không khí khó ngấm vào lớp vữa, nên độ sâu cứng nông hơn nhiều.',
        'Water covering the surface blocks air gas from seeping into the mortar, so hardening stays much shallower.')),
    dCase('d3', 'airtightPaint', 'Sơn kín khí', 'Airtight paint', 2,
      q('Giả sử ngay ngày đầu, mặt mảng tường chuẩn bị sơn phủ một lớp sơn kín khí. Sau ba tháng, phần vữa cứng ra sao?',
        'Suppose on day one the standard wall is sealed with a coat of airtight paint. After three months, how deep is the hardened layer?'),
      q('Lớp sơn kín khí bịt chặt mặt ngoài, chặn dòng khí từ không khí đi vào nên lớp vữa cứng nông hơn hẳn.',
        'Airtight paint seals the surface and stops air gas from entering, leaving hardening far shallower.')),
    dCase('d4', 'metalBucket', 'Đổi xô sắt', 'Metal bucket', 1,
      q('Giả sử thợ đổi xô đựng vữa lúc trộn từ xô nhựa sang xô sắt, mọi thứ khác giữ nguyên. Sau ba tháng, phần cứng ra sao?',
        'Suppose masons switch the mixing bucket from plastic to metal while everything else stays equal. After three months, how deep is hardening?'),
      q('Chất liệu xô đựng khi trộn không làm đổi thành phần vữa hay lượng khí chạm tường, nên độ sâu cứng vẫn thế.',
        'Bucket material does not change the mortar mix or air reaching the wall, so hardened depth stays the same.')),
    dCase('d5', 'rightWall', 'Tường phải', 'Right wall', 1,
      q('Giả sử trát cùng mẻ vữa chuẩn sang bức tường bên phải thay vì bên trái, nắng gió và độ ẩm như nhau. Sau ba tháng ra sao?',
        'Suppose the same standard mortar goes onto the right-hand wall instead of the left, with identical sun, wind, and moisture. After three months?'),
      q('Hai bức tường có cùng điều kiện nắng gió và độ ẩm nên khí ngấm vào như nhau, độ sâu cứng vẫn thế.',
        'Both walls share the same sun, wind, and moisture, so gas seeps in at the same pace and depth stays the same.')),
    dCase('d6', 'extraMonths', 'Để lâu thêm', 'Wait longer', 0,
      q('Giả sử giữ nguyên mảng tường chuẩn nhưng để thêm ba tháng nữa ở chỗ thoáng. Phần vữa đã cứng ra sao?',
        'Suppose the standard wall stays in the same airy spot for an extra three months. How deep is the hardened layer?'),
      q('Có thêm thời gian để khí từ từ ngấm sâu hơn qua lớp vỏ ngoài, nên phần vữa đã cứng ăn sâu hơn.',
        'Extra time lets gas diffuse further inward through the outer crust, so the hardened layer grows deeper.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['split', 'Nước làm đá vỡ vụn', 'Water splits stone'],
      ['fire', 'Dưới thùng có lửa', 'Hidden fire below'],
      ['heat', 'Tôi vôi toả nhiệt', 'Slaking gives heat']
    ], 2,
      q('Khi thợ cho vôi sống vào nước, mặt thùng sủi mạnh và bốc hơi nghi ngút dù không có lửa. Dấu này nói gì?',
        'When masons put quicklime into water, the vat bubbles and steams heavily with no fire beneath. What does this clue tell you?'),
      q('Vôi sống phản ứng với nước tạo vôi tôi và toả rất nhiều nhiệt, làm nước nóng rực và bốc hơi nghi ngút.',
        'Quicklime reacts with water to form slaked lime and releases intense heat, making the water steam heavily.')),
    sCase('s2', [
      ['film', 'Mặt tạo màng CaCO₃', 'CaCO₃ film on top'],
      ['dust', 'Bụi phủ kín mặt', 'Dust covers top'],
      ['ice', 'Mặt nước đóng băng', 'Surface froze over']
    ], 0,
      q('Thùng nước vôi trong để hở ngoài sân vài ngày thì trên mặt nổi một lớp màng trắng mỏng. Dấu này nói gì?',
        'An open vat of clear limewater left outdoors for a few days grows a thin white film on top. What does this clue tell you?'),
      q('Vôi tôi ở mặt thoáng gặp khí CO₂ từ không khí đã tạo thành lớp màng calcium carbonate (CaCO₃) không tan.',
        'Slaked lime at the open surface reacted with CO₂ from the air to form a thin insoluble CaCO₃ film.')),
    sCase('s3', [
      ['dent', 'Bên trong còn mềm', 'Inside still soft'],
      ['hard', 'Đã hoá đá xong', 'Already solid rock'],
      ['wash', 'Cần rửa sạch mặt', 'Needs surface wash']
    ], 0,
      q('Vài ngày sau khi trát, mặt tường vữa vôi trông đã se nhưng bấm nhẹ móng tay vào vẫn lõm. Dấu này nói gì?',
        'A few days after plastering, the mortar face looks dry yet still dents under a gentle fingernail. What does this clue tell you?'),
      q('Vữa mới chỉ bớt nước bề mặt, phản ứng hoá cứng mới bắt đầu nên phần vữa bên trong vẫn còn mềm.',
        'The mortar only lost surface water; chemical hardening has barely started, so the inside is still soft.')),
    sCase('s4', [
      ['fast', 'Vữa cứng quá nhanh', 'Hardened too fast'],
      ['powder', 'Khô kiệt quá sớm', 'Dried out too soon'],
      ['heavy', 'Hạt cát quá nặng', 'Sand was too heavy']
    ], 1,
      q('Một mảng vữa vôi mới trát bị nắng gắt chiếu suốt ngày đầu, hôm sau quệt tay thấy mặt bở thành bột. Dấu này nói gì?',
        'A fresh patch of lime mortar bakes in fierce sun on day one; next day it rubs off as loose powder. What does this clue tell you?'),
      q('Vữa mất hết nước quá sớm khi chưa kịp phản ứng hoá cứng, nên hạt vôi không gắn chắc mà bở thành bột.',
        'The mortar lost all its water too early before reacting, leaving loose crumbly powder instead of a solid crust.')),
    sCase('s5', [
      ['sandlot', 'Trộn quá nhiều cát', 'Too much sand used'],
      ['cracks', 'Ít cát nên co nứt', 'Low sand, it cracks'],
      ['rain', 'Tường bị ngấm mưa', 'Rain soaked wall']
    ], 1,
      q('Một mảng vữa trộn nhiều vôi mà ít cát; vài hôm sau trên mặt xuất hiện nhiều vết nứt chân chim. Dấu này nói gì?',
        'A mortar mix has lots of lime and very little sand; days later fine hairline cracks web the face. What does this clue tell you?'),
      q('Cát đóng vai trò bộ khung giảm co rút; trộn quá nhiều vôi và ít cát khiến vữa co lại và nứt chân chim.',
        'Sand acts as a rigid frame that reduces shrinkage; too much lime and too little sand cause shrinkage cracks.')),
    sCase('s6', [
      ['swell', 'Hạt cát tự phồng', 'Sand grains swell'],
      ['brickpush', 'Gạch cũ đẩy ra', 'Old brick pushes'],
      ['unslaked', 'Vôi sống chưa tôi', 'Unslaked lime bit']
    ], 2,
      q('Trong vữa lẫn vài hạt trắng; về sau các hạt này hút ẩm, nở ra làm rộp từng điểm trên mặt tường. Dấu này nói gì?',
        'White specks mixed into mortar later soak up moisture, swell, and pop blisters on the wall face. What does this clue tell you?'),
      q('Đó là hạt vôi sống chưa tôi hết; khi gặp ẩm trong tường, chúng mới biến thành vôi tôi, nở ra và làm rộp mặt vữa.',
        'Those specks are unslaked quicklime; when wall moisture reaches them, they slake, expand, and blister the plaster.'))
  ];

  var GAMES = [
    {
      id: 'depth', task: 'c8vv-t1',
      name: q('Cứng sâu hơn hay nông hơn?', 'Hardens deeper or shallower?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi đúng một thứ so với mảng chuẩn (vữa vôi cát, chỗ thoáng, giữ ẩm vừa phải). Con đoán độ sâu phần cứng sau ba tháng.',
        'Every case is a made-up model changing just one thing from a standard wall (lime-sand mortar, open air, gentle moisture). Guess hardened depth after three months.'),
      cases: DEPTHS
    },
    {
      id: 'sign', task: 'c8vv-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quen thuộc quanh vôi và vữa vôi rồi chọn một trong ba ý A, B, C.',
        'Read each familiar observation around lime and lime mortar, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawDepth(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += depthCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'deeper' : c.answer === 1 ? 'same' : 'shallower';
      var frac = c.answer === 0 ? 0.68 : c.answer === 1 ? 0.36 : 0.1;
      s += '<g class="found" data-state="' + st + '">';
      s += wallSection(236, 46, 98, 106, { hardFrac: frac });
      if (c.answer === 0) {
        s += dot(360, 44, 15, '#ffffff', GREEN) +
          path('M360,52 V36 M354,42 L360,36 L366,42', GREEN, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
      } else if (c.answer === 1) {
        s += dot(360, 44, 15, '#ffffff', BLUE) +
          path('M352,40 H368 M352,48 H368', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += dot(360, 44, 15, '#ffffff', RED) +
          path('M360,36 V52 M354,46 L360,52 L366,46', RED, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Sâu hay nông?', 'Deep or shallow?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = DEPTH_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(220, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'depth' ? drawDepth(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-lime-mortar-w', '.c8vv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8vv .wk-seg{flex-wrap:wrap}.c8vv .wk-seg button{min-height:46px;min-width:48px}.c8vv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8vv'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'depth' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, DEPTHS: DEPTHS, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      wallSection: wallSection, rock: rock, kiln: kiln, vat: vat, gasDot: gasDot,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-lime-mortar/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
