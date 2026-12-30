/* Widget for c8-charcoal: (1) whether a charcoal batch yields more charcoal, stays nearly
 * unchanged, or yields less charcoal compared with a baseline made-up kiln (small air vent,
 * small wall crack, loosely stacked wood, cooled fully before opening) when one thing changes;
 * (2) what six observations around kiln smoke, wood grain, weight, cracks, and sealing tell you
 * (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents kiln observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|lò|thỏi)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|kilns?|sticks?)(?![a-z²³])/g, '$1\u00a0$2');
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
    CHAR = '#1e293b', CHAR_DARK = '#0f172a', ASH = '#cbd5e1',
    WOOD = '#92400e', WOOD_LIGHT = '#b45309', BRICK = '#c2410c', BRICK_LIGHT = '#fed7aa',
    MUD = '#a16207', WATER = '#bae6fd';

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

  function flame(cx, baseY, w, h) {
    return poly(r1(cx - w / 2) + ',' + r1(baseY) + ' ' + r1(cx) + ',' + r1(baseY - h) + ' ' + r1(cx + w / 2) + ',' + r1(baseY), ORANGE, RED, 1.5) +
      poly(r1(cx - w * 0.25) + ',' + r1(baseY - 1) + ' ' + r1(cx) + ',' + r1(baseY - h * 0.56) + ' ' + r1(cx + w * 0.25) + ',' + r1(baseY - 1), YELLOW, null, 0);
  }

  function ashPile(cx, baseY, w, h) {
    return '<path d="M' + r1(cx - w / 2) + ',' + r1(baseY) + ' Q' + r1(cx) + ',' + r1(baseY - h * 1.7) + ' ' + r1(cx + w / 2) + ',' + r1(baseY) + ' Z" fill="' + ASH + '" stroke="' + SLATE + '" stroke-width="1.8"/>' +
      dot(cx - w * 0.16, baseY - h * 0.35, 2, SLATE) + dot(cx + w * 0.14, baseY - h * 0.45, 2, SLATE) + dot(cx, baseY - h * 0.2, 2, '#94a3b8');
  }

  function logStick(x, y, w, h, opts) {
    opts = opts || {};
    var isChar = !!opts.char;
    var fill = isChar ? CHAR : WOOD_LIGHT;
    var stroke = isChar ? CHAR_DARK : WOOD;
    var s = rect(x, y, w, h, fill, stroke, 1.8, Math.min(4, h / 3));
    if (opts.grain) {
      var gc = isChar ? '#475569' : '#78350f';
      s += path('M' + r1(x + 6) + ',' + r1(y + h * 0.34) + ' H' + r1(x + w - 8) +
        ' M' + r1(x + 10) + ',' + r1(y + h * 0.68) + ' H' + r1(x + w - 6), gc, 1.4, ' stroke-linecap="round"');
    }
    if (opts.brownCore) {
      s += rect(x + w * 0.16, y + h * 0.26, w * 0.68, h * 0.48, WOOD_LIGHT, WOOD, 1.2, 2);
    }
    if (opts.glow) {
      s += dot(x + w * 0.3, y + h * 0.5, 3, RED) + dot(x + w * 0.65, y + h * 0.5, 2.8, ORANGE);
    }
    return s;
  }

  /** Brick dome charcoal kiln (dáng nón úp). Supports door states, smoke colour, wall crack/mud patch, and cutaway interior. */
  function kiln(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, rx = cx + w / 2, ty = baseY - h;
    var s = '';
    if (opts.smoke === 'white') {
      s += dot(cx - 4, ty - 14, 9, '#e2e8f0', '#94a3b8') +
        dot(cx + 8, ty - 22, 11, '#ffffff', '#94a3b8') +
        dot(cx - 10, ty - 26, 8, '#f1f5f9', '#94a3b8');
    } else if (opts.smoke === 'blue') {
      s += path('M' + r1(cx - 5) + ',' + r1(ty - 4) + ' Q' + r1(cx - 12) + ',' + r1(ty - 16) + ' ' + r1(cx - 3) + ',' + r1(ty - 26), '#60a5fa', 3, ' stroke-linecap="round"') +
        path('M' + r1(cx + 5) + ',' + r1(ty - 4) + ' Q' + r1(cx + 12) + ',' + r1(ty - 16) + ' ' + r1(cx + 4) + ',' + r1(ty - 26), '#93c5fd', 2.8, ' stroke-linecap="round"');
    } else if (opts.smoke === 'clear') {
      s += path('M' + r1(cx - 4) + ',' + r1(ty - 6) + ' Q' + r1(cx - 9) + ',' + r1(ty - 16) + ' ' + r1(cx - 2) + ',' + r1(ty - 24), '#94a3b8', 2, ' stroke-dasharray="3 3" stroke-linecap="round"') +
        path('M' + r1(cx + 4) + ',' + r1(ty - 6) + ' Q' + r1(cx + 9) + ',' + r1(ty - 16) + ' ' + r1(cx + 2) + ',' + r1(ty - 24), '#94a3b8', 2, ' stroke-dasharray="3 3" stroke-linecap="round"');
    }
    var domeFill = opts.cutaway ? '#fff7ed' : BRICK_LIGHT;
    s += '<path d="M' + r1(lx) + ',' + r1(baseY) + ' Q' + r1(lx + 4) + ',' + r1(ty + 6) + ' ' + r1(cx) + ',' + r1(ty) +
      ' Q' + r1(rx - 4) + ',' + r1(ty + 6) + ' ' + r1(rx) + ',' + r1(baseY) + ' Z" fill="' + domeFill + '" stroke="' + BRICK + '" stroke-width="2.6" stroke-linejoin="round"/>';
    if (!opts.cutaway) {
      s += path('M' + r1(lx + w * 0.14) + ',' + r1(baseY - h * 0.56) + ' H' + r1(rx - w * 0.14), '#fdba74', 1.6) +
        path('M' + r1(lx + w * 0.06) + ',' + r1(baseY - h * 0.28) + ' H' + r1(rx - w * 0.06), '#fdba74', 1.6);
    } else {
      var cols = opts.sparse ? 3 : 5;
      var sw = Math.max(8, (w * 0.56) / cols);
      var startX = cx - (cols * sw + (cols - 1) * 3) / 2;
      for (var i = 0; i < cols; i++) {
        var sx = startX + i * (sw + 3);
        s += rect(sx, baseY - h * 0.54, sw, h * 0.48, opts.charInside ? CHAR : WOOD_LIGHT, opts.charInside ? CHAR_DARK : WOOD, 1.4, 2);
      }
      if (opts.fireCorner) {
        s += flame(lx + w * 0.24, baseY - 2, 16, 22);
      }
    }
    /* Smoke vent at crown */
    if (opts.topSealed) {
      s += rect(cx - 10, ty - 4, 20, 7, MUD, LINE, 1.6, 2);
    } else {
      s += rect(cx - 7, ty - 3, 14, 6, CHAR_DARK, BRICK, 1.4, 1);
    }
    /* Door states */
    var dw = w * 0.3, dh = h * 0.44;
    if (opts.door === 'open') {
      s += rect(cx - dw / 2, baseY - dh, dw, dh, '#451a03', LINE, 2, 4) +
        flame(cx, baseY - 2, dw * 0.72, dh * 0.72);
    } else if (opts.door === 'openHot') {
      s += rect(cx - dw / 2, baseY - dh, dw, dh, '#7f1d1d', LINE, 2, 4) +
        dot(cx - 5, baseY - 12, 5, RED) + dot(cx + 5, baseY - 10, 5, ORANGE) + dot(cx, baseY - 20, 4.5, YELLOW);
    } else if (opts.door === 'sealed') {
      s += rect(cx - dw / 2, baseY - dh, dw, dh, '#d97706', BRICK, 2, 3) +
        path('M' + r1(cx - dw / 2 + 2) + ',' + r1(baseY - dh / 2) + ' H' + r1(cx + dw / 2 - 2), BRICK, 1.5);
    } else {
      /* smallVent (default) */
      s += rect(cx - dw / 2, baseY - dh, dw, dh, '#d97706', BRICK, 2, 3) +
        rect(cx - 5, baseY - 10, 10, 10, CHAR_DARK, LINE, 1.2, 2);
    }
    if (opts.crack) {
      s += path('M' + r1(rx - w * 0.16) + ',' + r1(baseY - h * 0.64) + ' L' + r1(rx - w * 0.24) + ',' + r1(baseY - h * 0.46) + ' L' + r1(rx - w * 0.14) + ',' + r1(baseY - h * 0.26), RED, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (opts.mudPatch) {
      s += ellipse(rx - w * 0.18, baseY - h * 0.45, 11, 16, MUD, LINE, 1.6);
    }
    return s;
  }

  function ironTube(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, '#cbd5e1', LINE, 2.4, 8) +
      rect(x + 6, y + 6, w - 12, h - 12, '#f8fafc', SLATE, 1.2, 4);
    /* Tiny vent at right end */
    s += rect(x + w - 2, y + h / 2 - 4, 12, 8, '#cbd5e1', LINE, 1.8, 2);
    s += logStick(x + 16, y + h / 2 - 7, w - 34, 14, { char: !!opts.char, grain: true });
    if (opts.smoke) {
      s += path('M' + r1(x + w + 14) + ',' + r1(y + h / 2) + ' Q' + r1(x + w + 22) + ',' + r1(y + h / 2 - 12) + ' ' + r1(x + w + 18) + ',' + r1(y + h / 2 - 22), SLATE, 2.4, ' stroke-linecap="round"');
    }
    if (opts.heat) {
      s += flame(x + w * 0.35, y + h + 28, 18, 24) + flame(x + w * 0.65, y + h + 28, 18, 24);
    }
    return s;
  }

  function boat(x, y, w, h, fill) {
    return '<path d="M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 12) + ',' + r1(y + h) +
      ' H' + r1(x + w - 12) + ' L' + r1(x + w) + ',' + r1(y) + ' Z" fill="' + (fill || WOOD_LIGHT) + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>';
  }

  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function kilnCasePic(kind) {
    if (kind === 'sealCrack') {
      return kiln(98, 152, 118, 92, { door: 'smallVent', mudPatch: true, smoke: 'blue' });
    }
    if (kind === 'openDoorBurn') {
      return kiln(98, 152, 118, 92, { door: 'open', smoke: 'white' });
    }
    if (kind === 'openHot') {
      return kiln(98, 152, 118, 92, { door: 'openHot', topSealed: true });
    }
    if (kind === 'paintSign') {
      return rect(44, 48, 110, 62, '#fef3c7', WOOD, 2.4, 6) +
        path('M70,110 V152 M128,110 V152', WOOD, 4, ' stroke-linecap="round"') +
        path('M64,72 H134 M64,90 H116', BLUE, 4, ' stroke-linecap="round"') +
        rect(136, 36, 16, 26, '#60a5fa', LINE, 1.8, 3);
    }
    if (kind === 'swapBoat') {
      return boat(22, 86, 62, 24, WOOD_LIGHT) +
        path('M92,98 H110 M104,92 L110,98 L104,104', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        boat(116, 86, 62, 24, SURF) +
        path('M22,122 Q60,116 98,122 Q136,128 178,122', SURF, 2.4, ' stroke-linecap="round"');
    }
    /* packFull */
    return kiln(98, 152, 118, 92, { cutaway: true, sparse: false, door: 'smallVent' });
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'ashblow') {
      return ashPile(cx, cy + 10, 22, 11);
    }
    if (kind === 'kilndone') {
      return logStick(cx - 11, cy - 6, 22, 12, { char: true });
    }
    if (kind === 'wetsteam') {
      return dot(cx - 5, cy - 2, 6, '#e2e8f0', '#94a3b8') + dot(cx + 5, cy - 5, 7, '#ffffff', '#94a3b8') +
        dot(cx + 1, cy + 8, 3.5, WATER, SURF);
    }
    if (kind === 'woodgrain') {
      return logStick(cx - 11, cy - 6, 22, 12, { char: true, grain: true });
    }
    if (kind === 'blackpaint') {
      return rect(cx - 8, cy - 9, 16, 18, CHAR_DARK, LINE, 1.6, 3) + path('M' + (cx - 10) + ',' + (cy - 4) + ' H' + (cx + 10), SLATE, 2);
    }
    if (kind === 'meltedrock') {
      return poly((cx - 10) + ',' + (cy + 9) + ' ' + (cx - 5) + ',' + (cy - 8) + ' ' + (cx + 8) + ',' + (cy - 6) + ' ' + (cx + 10) + ',' + (cy + 9), '#94a3b8', LINE, 1.6);
    }
    if (kind === 'gasleft') {
      return path('M' + (cx - 6) + ',' + (cy + 9) + ' Q' + (cx - 10) + ',' + cy + ' ' + (cx - 4) + ',' + (cy - 9), SURF, 2.4, ' stroke-linecap="round"') +
        path('M' + (cx + 6) + ',' + (cy + 9) + ' Q' + (cx + 2) + ',' + cy + ' ' + (cx + 8) + ',' + (cy - 9), SURF, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'shrinkzero') {
      return rect(cx - 9, cy - 9, 18, 18, '#f8fafc', SLATE, 1.8, 3, ' stroke-dasharray="3 3"');
    }
    if (kind === 'kilnsteal') {
      return rect(cx - 11, cy - 7, 22, 14, BRICK_LIGHT, BRICK, 1.8, 2);
    }
    if (kind === 'wetwood') {
      return logStick(cx - 11, cy - 4, 22, 11, { char: false }) + dot(cx, cy - 9, 3, WATER, SURF);
    }
    if (kind === 'charready') {
      return logStick(cx - 11, cy - 6, 22, 12, { char: true }) + dot(cx + 8, cy - 9, 3, GREEN);
    }
    if (kind === 'wallcrack') {
      return rect(cx - 10, cy - 9, 20, 18, BRICK_LIGHT, BRICK, 1.6, 2) +
        path('M' + (cx - 2) + ',' + (cy - 8) + ' L' + (cx + 3) + ',' + cy + ' L' + (cx - 3) + ',' + (cy + 8), RED, 2.2);
    }
    if (kind === 'mudfall') {
      return ellipse(cx, cy + 3, 10, 6, MUD, LINE, 1.5);
    }
    if (kind === 'airleak') {
      return path('M' + (cx - 11) + ',' + cy + ' H' + (cx + 3), SURF, 2.4, ' stroke-linecap="round"') +
        flame(cx + 6, cy + 8, 10, 14);
    }
    if (kind === 'waterdrop') {
      return dot(cx - 5, cy + 2, 4.5, WATER, SURF) + dot(cx + 5, cy - 3, 4.5, WATER, SURF);
    }
    if (kind === 'nofuel') {
      return logStick(cx - 10, cy - 5, 20, 10, { char: false }) + crossMark(cx, cy, 7);
    }
    if (kind === 'coldbrick') {
      return rect(cx - 10, cy - 6, 20, 12, WATER, SURF, 1.6, 2);
    }
    /* noair */
    return dot(cx, cy, 9, MIST, BLUE) + crossMark(cx, cy, 6);
  }

  /* ---------- Game 1: How will the batch turn out? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var BATCH_OPTS = [
    q('Nhiều than hơn', 'More charcoal'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Ít than hơn', 'Less charcoal')
  ];
  var BATCH_SHORT = [
    q('Nhiều hơn', 'More'),
    q('Không đổi', 'Unchanged'),
    q('Ít hơn', 'Less')
  ];
  function kCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'kiln', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: BATCH_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var KILNS = [
    kCase('k1', 'sealCrack', 'Trét bùn kín', 'Seal crack', 0,
      q('Giả sử thợ lấy bùn trét kín khe nứt nhỏ trên vách lò, mọi thứ khác giữ nguyên. Mẻ than sẽ ra sao?',
        'Suppose workers plaster mud over the small crack in the kiln wall, keeping everything else equal. How will the batch turn out?'),
      q('Bịt kín khe nứt giúp hạn chế gió lọt qua vách lò, giữ lại nhiều phần củi hoá thành than hơn.',
        'Plastering the crack keeps wind from leaking through the wall, preserving more wood as charcoal.')),
    kCase('k2', 'openDoorBurn', 'Mở toang cửa', 'Door wide open', 2,
      q('Giả sử thợ để cửa lò mở toang suốt lúc đốt thay vì xây bít chừa lỗ nhỏ, mọi thứ khác giữ nguyên. Mẻ than sẽ ra sao?',
        'Suppose workers leave the kiln door wide open while firing instead of bricking it with a small vent, keeping everything else equal. How will the batch turn out?'),
      q('Cửa mở toang đón quá nhiều gió trong lúc đốt nên phần lớn củi cháy tiêu mất, thu được rất ít than.',
        'A wide-open door lets in too much air while firing, so most wood burns away and leaves far less charcoal.')),
    kCase('k3', 'openHot', 'Mở khi còn đỏ', 'Open red-hot', 2,
      q('Giả sử thợ mở cửa lấy than sớm khi bên trong lò vẫn còn nóng đỏ, mọi thứ khác giữ nguyên. Mẻ than sẽ ra sao?',
        'Suppose workers open the door early while the inside is still glowing red, keeping everything else equal. How will the batch turn out?'),
      q('Chưa chờ lò nguội hẳn đã mở cửa sớm khiến mẻ than hao hụt mạnh, còn lại ít than hơn hẳn.',
        'Opening early before the kiln cools fully wastes much of the batch, leaving far less charcoal.')),
    kCase('k4', 'paintSign', 'Sơn bảng tên', 'Repaint sign', 1,
      q('Giả sử chủ lò sơn lại tấm bảng gỗ ghi tên lò đặt ngoài cổng sân, mọi thứ khác giữ nguyên. Mẻ than sẽ ra sao?',
        'Suppose the owner repaints the wooden name sign outside the yard gate, keeping everything else equal. How will the batch turn out?'),
      q('Tấm bảng ngoài sân không làm đổi lượng củi, nhiệt hay gió trong lò nên mẻ than gần như không đổi.',
        'A sign outside the yard changes nothing about the wood, heat, or airflow inside, so the batch stays nearly unchanged.')),
    kCase('k5', 'swapBoat', 'Đổi ghe chở', 'Swap boat', 1,
      q('Giả sử chủ lò đổi sang chiếc ghe khác để chở mẻ than đi bán sau khi ra lò, mọi thứ khác giữ nguyên. Mẻ than sẽ ra sao?',
        'Suppose the owner switches to a different boat to carry finished charcoal to market, keeping everything else equal. How will the batch turn out?'),
      q('Chiếc ghe chỉ chở than sau khi đã dỡ lò, không ảnh hưởng quá trình hầm nên lượng than gần như không đổi.',
        'The boat only carries charcoal after unloading and never affects the kiln process, so the yield stays nearly unchanged.')),
    kCase('k6', 'packFull', 'Xếp củi đầy', 'Pack wood full', 0,
      q('Giả sử thợ xếp thêm củi đước cho đầy khít khoang lò thay vì để thưa, mọi thứ khác giữ nguyên. Mẻ than sẽ ra sao?',
        'Suppose workers stack more mangrove wood tightly to fill the kiln instead of leaving gaps, keeping everything else equal. How will the batch turn out?'),
      q('Khoang lò có nhiều củi nguyên liệu hơn và ít khoảng trống chứa gió thừa hơn nên thu được nhiều than hơn.',
        'Packing more wood into the kiln gives more raw material and fewer air gaps, yielding more charcoal.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['ashblow', 'Bụi tro bay ra', 'Ash blowing out'],
      ['kilndone', 'Than đã chín rồi', 'Batch is finished'],
      ['wetsteam', 'Củi bay hơi nước', 'Wood drying steam']
    ], 2,
      q('Mấy ngày đầu mới đốt lò, khói bay ra ở lỗ khói rất trắng và dày. Dấu này nói gì?',
        'During the first days of firing, thick white smoke pours from the smoke vent. What does this clue tell you?'),
      q('Lúc đầu củi còn nhiều ẩm nên nhiệt làm nước hoá hơi thoát ra mạnh, tạo làn khói trắng dày.',
        'At first the wood holds plenty of moisture, so heat drives out lots of steam as thick white smoke.')),
    sCase('s2', [
      ['woodgrain', 'Phần rắn của gỗ', 'Solid left from wood'],
      ['blackpaint', 'Bôi mực lên củi', 'Painted onto wood'],
      ['meltedrock', 'Đá chảy đổ khuôn', 'Melted stone mould']
    ], 0,
      q('Cầm thỏi than đước chín lên xem, vẫn thấy rõ các vòng vân gỗ như khúc củi. Dấu này nói gì?',
        'Holding a finished stick of mangrove charcoal, you still see clear wood-grain rings. What does this clue tell you?'),
      q('Thỏi than là phần khung rắn còn lại của chính khúc gỗ sau khi các chất dễ bay hơi đã thoát ra.',
        'Charcoal is the solid framework remaining from the wood itself after volatile substances have left.')),
    sCase('s3', [
      ['gasleft', 'Nhiều chất bay đi', 'Much vapour escaped'],
      ['shrinkzero', 'Chất tự biến mất', 'Matter just vanished'],
      ['kilnsteal', 'Gạch hút mất gỗ', 'Bricks absorbed wood']
    ], 0,
      q('Thỏi than ra lò nhẹ hơn hẳn khúc củi lúc mới xếp vào lò. Dấu này nói gì?',
        'A stick of finished charcoal feels far lighter than the fresh log stacked inside. What does this clue tell you?'),
      q('Trong lúc nung, nước và nhiều chất khác đã thoát ra theo lỗ khói nên phần than rắn nhẹ đi nhiều.',
        'During heating, water and other substances escaped through the smoke vent, leaving the solid stick much lighter.')),
    sCase('s4', [
      ['wetwood', 'Củi còn rất ướt', 'Wood is still wet'],
      ['charready', 'Mẻ than đã chín', 'Charcoal is ready'],
      ['wallcrack', 'Vách lò vừa nứt', 'Wall just cracked']
    ], 1,
      q('Sau nhiều tuần đốt, làn khói bay ra ở lỗ khói chuyển sang gần như trong suốt. Dấu này nói gì?',
        'After weeks of firing, the smoke leaving the smoke vent turns nearly clear. What does this clue tell you?'),
      q('Các chất dễ bay hơi đã thoát gần hết nên khói gần trong suốt; thợ biết than đã chín để bít hết lỗ.',
        'Most volatile substances have left, so the smoke turns almost clear, telling workers the charcoal is ready to seal.')),
    sCase('s5', [
      ['mudfall', 'Bùn khô rơi vào', 'Dry mud fell in'],
      ['airleak', 'Gió lọt đốt than', 'Air burnt charcoal'],
      ['waterdrop', 'Nước mưa ngấm vô', 'Rainwater seeped in']
    ], 1,
      q('Khi dỡ lò, ngay sát một khe nứt trên vách có hẳn một đám tro trắng xám. Dấu này nói gì?',
        'When unloading the kiln, a pile of grey-white ash sits right beside a wall crack. What does this clue tell you?'),
      q('Khe nứt để gió ngoài lọt vào gặp chỗ nóng, làm phần than sát vách cháy tiêu thành tro trắng xám.',
        'The crack let outside air leak onto hot material, burning the nearby charcoal into grey-white ash.')),
    sCase('s6', [
      ['nofuel', 'Lò đã hết củi', 'Kiln ran out of wood'],
      ['coldbrick', 'Gạch làm ướt lửa', 'Bricks wet the fire'],
      ['noair', 'Hết khí oxygen', 'Out of oxygen']
    ], 2,
      q('Khi thợ bít kín tất cả lỗ gió và lỗ khói thì lửa bên trong lò tắt dần. Dấu này nói gì?',
        'Once workers seal every air and smoke vent shut, the fire inside slowly dies out. What does this clue tell you?'),
      q('Các lỗ đã bít kín nên không còn thêm khí oxygen vào trong lò để lửa cháy tiếp nữa.',
        'With every vent sealed shut, no fresh oxygen can enter the kiln to keep the fire burning.'))
  ];

  var GAMES = [
    {
      id: 'kiln', task: 'c8hc-t1',
      name: q('Mẻ than ra sao?', 'How will the charcoal batch turn out?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi đúng một thứ so với một lò đang đốt bình thường (chừa lỗ gió nhỏ, vách có khe nứt nhỏ, củi xếp còn thưa, chờ nguội mới mở). Con đoán kết quả.',
        'Every case is a made-up model changing just one thing from a baseline kiln (small air vent, small wall crack, loosely stacked wood, cooled before opening). Predict the result.'),
      cases: KILNS
    },
    {
      id: 'sign', task: 'c8hc-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quen thuộc quanh lò hầm than đước rồi chọn một trong ba ý A, B, C.',
        'Read each observation around a mangrove charcoal kiln, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawKiln(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += kilnCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'less';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 94 : 42;
      var barCol = c.answer === 0 ? CHAR_DARK : c.answer === 1 ? SLATE : ASH;
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += logStick(246, 36, 108, 18, { char: true, grain: true }) +
          logStick(246, 60, 108, 18, { char: true, grain: true }) +
          logStick(246, 84, 108, 18, { char: true, grain: true });
      } else if (c.answer === 1) {
        s += logStick(254, 52, 92, 18, { char: true, grain: true }) +
          logStick(254, 78, 92, 18, { char: true, grain: true });
      } else {
        s += logStick(234, 80, 56, 16, { char: true }) +
          ashPile(328, 98, 66, 34);
      }
      s += rect(226, 122, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 122, barW, 28, barCol, null, 0, 6, ' class="yield-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Than ra sao?', 'Batch yield?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = BATCH_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'kiln' ? drawKiln(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-charcoal-w', '.c8hc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8hc .wk-seg{flex-wrap:wrap}.c8hc .wk-seg button{min-height:46px;min-width:48px}.c8hc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8hc'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'kiln' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, KILNS: KILNS, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      flame: flame, ashPile: ashPile, logStick: logStick, kiln: kiln,
      ironTube: ironTube, boat: boat, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-charcoal/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
