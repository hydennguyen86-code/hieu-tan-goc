/* Widget for c8-plaster: (1) whether a plaster batch sets sooner, in the same time,
 * or later compared with a standard batch (water at 20 °C, stirred evenly, red cat mould)
 * when one thing changes;
 * (2) what six familiar observations around plaster (cup feels warm while setting,
 * freshly unmoulded statue is hard yet damp and grows lighter days later, open plaster bag
 * turns lumpy in a damp corner, round pits on statue surface, outdoor statue wears smooth
 * in rain over years, dry statue scrapes into powder easily with a fingernail) tell you
 * (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents familiar observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|lít|L|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|mẻ|cốc|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|litres?|L|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|batches?|cups?|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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
    PLASTER = '#f8fafc', PLASTER_HARD = '#e2e8f0', CLAY = '#b45309',
    WATER = '#bae6fd', MOULD_RED = '#fca5a5', MOULD_BLUE = '#93c5fd';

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

  /** Cup containing plaster mix, clay, or hardened block. opts: { fill, lid, warm, solid, waterTop } */
  function cup(x, y, w, h, opts) {
    opts = opts || {};
    var fill = opts.fill || PLASTER;
    var s = '<path d="M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 6) + ',' + r1(y + h) +
      ' H' + r1(x + w - 6) + ' L' + r1(x + w) + ',' + r1(y) + ' Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.2" stroke-linejoin="round"/>';
    var topY = y + h * 0.34;
    s += '<path d="M' + r1(x + 3) + ',' + r1(topY) + ' L' + r1(x + 7) + ',' + r1(y + h - 2) +
      ' H' + r1(x + w - 7) + ' L' + r1(x + w - 3) + ',' + r1(topY) + ' Z" fill="' + fill + '" stroke="' + (opts.solid ? LINE : SLATE) + '" stroke-width="1.4"/>';
    if (opts.waterTop) {
      s += rect(x + 3, y + h * 0.18, w - 6, h * 0.16, WATER, SURF, 1.2, 1);
    }
    if (opts.lid) {
      s += rect(x - 4, y - 8, w + 8, 9, '#94a3b8', LINE, 2, 3);
    }
    if (opts.warm) {
      var cx = x + w / 2;
      s += path('M' + r1(cx - 12) + ',' + r1(y - 12) + ' Q' + r1(cx - 16) + ',' + r1(y - 20) + ' ' + r1(cx - 11) + ',' + r1(y - 26) +
        ' M' + r1(cx) + ',' + r1(y - 14) + ' Q' + r1(cx - 4) + ',' + r1(y - 22) + ' ' + r1(cx + 1) + ',' + r1(y - 28) +
        ' M' + r1(cx + 12) + ',' + r1(y - 12) + ' Q' + r1(cx + 8) + ',' + r1(y - 20) + ' ' + r1(cx + 13) + ',' + r1(y - 26),
        RED, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Soft plastic mixing bowl. */
  function bowl(x, y, w, h, fill) {
    var cx = x + w / 2;
    return '<path d="M' + r1(x) + ',' + r1(y) +
      ' Q' + r1(x + w * 0.08) + ',' + r1(y + h) + ' ' + r1(cx) + ',' + r1(y + h) +
      ' Q' + r1(x + w * 0.92) + ',' + r1(y + h) + ' ' + r1(x + w) + ',' + r1(y) + ' Z"' +
      ' fill="#f1f5f9" stroke="' + LINE + '" stroke-width="2.2"/>' +
      ellipse(cx, y + 3, w * 0.44, Math.min(7, h * 0.2), fill || PLASTER, SLATE, 1.5);
  }

  /** Chunk of natural gypsum rock. */
  function rock(cx, cy, r, fill, stroke) {
    var pts = [
      r1(cx - r * 0.85) + ',' + r1(cy + r * 0.35),
      r1(cx - r * 0.65) + ',' + r1(cy - r * 0.55),
      r1(cx + r * 0.05) + ',' + r1(cy - r * 0.85),
      r1(cx + r * 0.82) + ',' + r1(cy - r * 0.32),
      r1(cx + r * 0.72) + ',' + r1(cy + r * 0.58),
      r1(cx - r * 0.2) + ',' + r1(cy + r * 0.75)
    ].join(' ');
    return poly(pts, fill || PLASTER_HARD, stroke || LINE, 2);
  }

  /** Roasting oven / kiln for heating gypsum. */
  function kiln(x, y, w, h) {
    return rect(x, y, w, h, '#cbd5e1', LINE, 2.2, 8) +
      rect(x + 10, y + 18, w - 20, h - 42, '#fff7ed', ORANGE, 2, 4) +
      poly(r1(x + w * 0.34) + ',' + r1(y + h - 8) + ' ' + r1(x + w * 0.5) + ',' + r1(y + h - 22) + ' ' + r1(x + w * 0.66) + ',' + r1(y + h - 8), ORANGE, RED, 1.6);
  }

  /** Interlocking needle-shaped gypsum crystals inside a frame. */
  function crystals(x, y, w, h) {
    var s = rect(x, y, w, h, '#ffffff', BLUE, 2, 10);
    var segs = [
      [0.12, 0.22, 0.58, 0.78], [0.22, 0.82, 0.72, 0.18], [0.16, 0.54, 0.86, 0.44],
      [0.42, 0.16, 0.88, 0.72], [0.36, 0.86, 0.84, 0.34], [0.14, 0.34, 0.66, 0.16],
      [0.26, 0.68, 0.82, 0.84], [0.48, 0.24, 0.54, 0.86]
    ];
    segs.forEach(function (g, i) {
      s += path('M' + r1(x + w * g[0]) + ',' + r1(y + h * g[1]) + ' L' + r1(x + w * g[2]) + ',' + r1(y + h * g[3]),
        i % 2 ? SURF : BLUE, 3, ' stroke-linecap="round"');
    });
    return s;
  }

  /** Casting mould with animal ears: kind = 'cat' or 'rabbit', colour = red or blue. */
  function mould(x, y, w, h, opts) {
    opts = opts || {};
    var fill = opts.fill || MOULD_RED;
    var stroke = opts.stroke || RED;
    var cx = x + w / 2;
    var s = rect(x, y + 14, w, h - 14, fill, stroke, 2.2, 8);
    if (opts.shape === 'rabbit') {
      s += ellipse(cx - 10, y + 10, 5, 12, fill, stroke, 2) +
        ellipse(cx + 10, y + 10, 5, 12, fill, stroke, 2);
    } else {
      s += poly(r1(x + 8) + ',' + r1(y + 18) + ' ' + r1(x + 16) + ',' + r1(y + 2) + ' ' + r1(x + 26) + ',' + r1(y + 18), fill, stroke, 2) +
        poly(r1(x + w - 26) + ',' + r1(y + 18) + ' ' + r1(x + w - 16) + ',' + r1(y + 2) + ' ' + r1(x + w - 8) + ',' + r1(y + 18), fill, stroke, 2);
    }
    s += rect(x + 8, y + 24, w - 16, h - 32, opts.inner || PLASTER, SLATE, 1.4, 5);
    return s;
  }

  /** Simple plaster figurine / statue standing on base (cx, yBottom). */
  function statue(cx, yBottom, h, opts) {
    opts = opts || {};
    var fill = opts.fill || '#ffffff';
    var w = h * 0.56;
    var s = rect(cx - w * 0.55, yBottom - 10, w * 1.1, 10, PLASTER_HARD, LINE, 2, 3) +
      '<path d="M' + r1(cx - w * 0.42) + ',' + r1(yBottom - 10) +
      ' Q' + r1(cx - w * 0.36) + ',' + r1(yBottom - h * 0.62) + ' ' + r1(cx) + ',' + r1(yBottom - h * 0.66) +
      ' Q' + r1(cx + w * 0.36) + ',' + r1(yBottom - h * 0.62) + ' ' + r1(cx + w * 0.42) + ',' + r1(yBottom - 10) + ' Z"' +
      ' fill="' + fill + '" stroke="' + LINE + '" stroke-width="2"/>' +
      dot(cx, yBottom - h * 0.8, h * 0.16, fill, LINE);
    if (opts.damp) {
      s += dot(cx - w * 0.5, yBottom - h * 0.55, 4, WATER, SURF) +
        dot(cx + w * 0.52, yBottom - h * 0.42, 4, WATER, SURF);
    }
    if (opts.pores) {
      s += dot(cx - 6, yBottom - h * 0.34, 2.2, '#cbd5e1', SLATE) +
        dot(cx + 7, yBottom - h * 0.42, 2.2, '#cbd5e1', SLATE) +
        dot(cx + 1, yBottom - h * 0.24, 2, '#cbd5e1', SLATE);
    }
    return s;
  }

  /** Thermometer icon with level in [0..1]. */
  function thermometer(x, y, h, level, color) {
    var bulbY = y + h - 8;
    var topFill = bulbY - (h - 20) * level;
    return rect(x - 5, y, 10, h - 10, '#ffffff', LINE, 1.8, 5) +
      dot(x, bulbY, 9, color || RED, LINE) +
      rect(x - 2.5, topFill, 5, bulbY - topFill, color || RED, null, 0, 2);
  }

  /** Clock icon for waiting or setting time. */
  function clockIcon(cx, cy, r) {
    return dot(cx, cy, r, '#ffffff', BLUE) +
      path('M' + r1(cx) + ',' + r1(cy) + ' V' + r1(cy - r * 0.6) +
        ' M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx + r * 0.48) + ',' + r1(cy + r * 0.28), RED, 2.4, ' stroke-linecap="round"');
  }

  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function paceCasePic(kind) {
    if (kind === 'warmWater') {
      return cup(36, 72, 76, 74, { fill: '#fde68a', warm: true }) +
        thermometer(146, 46, 98, 0.82, RED);
    }
    if (kind === 'coldWater') {
      return cup(36, 72, 76, 74, { fill: WATER }) +
        rect(54, 102, 14, 14, '#e0f2fe', SURF, 1.5, 2) +
        rect(74, 108, 14, 14, '#e0f2fe', SURF, 1.5, 2) +
        thermometer(146, 46, 98, 0.22, BLUE);
    }
    if (kind === 'retarder') {
      return cup(34, 74, 82, 72, { fill: PLASTER }) +
        rect(134, 42, 34, 48, '#fef9c3', AMBER, 2, 5) +
        dot(114, 68, 4.5, AMBER) + dot(96, 80, 4.5, AMBER) +
        path('M130,58 L108,74', AMBER, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'blueMould') {
      return mould(22, 62, 62, 82, { shape: 'cat', fill: MOULD_RED, stroke: RED }) +
        path('M92,106 H108 M102,100 L108,106 L102,112', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        mould(116, 62, 62, 82, { shape: 'cat', fill: MOULD_BLUE, stroke: BLUE });
    }
    if (kind === 'rabbitMould') {
      return mould(22, 62, 62, 82, { shape: 'cat', fill: MOULD_RED, stroke: RED }) +
        path('M92,106 H108 M102,100 L108,106 L102,112', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        mould(116, 62, 62, 82, { shape: 'rabbit', fill: MOULD_RED, stroke: RED });
    }
    /* seedPowder */
    return cup(34, 74, 82, 72, { fill: PLASTER }) +
      rock(148, 52, 16, PLASTER_HARD, LINE) +
      dot(124, 72, 3, SLATE) + dot(114, 82, 3, SLATE) + dot(102, 88, 3, SLATE) +
      path('M132,62 L106,82', GREEN, 2.6, ' stroke-linecap="round"');
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'friction') {
      return rect(cx - 9, cy - 2, 18, 12, '#ffffff', LINE, 1.6, 2) +
        path('M' + (cx - 4) + ',' + (cy - 12) + ' L' + (cx + 4) + ',' + (cy + 6), SLATE, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'sunheat') {
      return dot(cx, cy, 7, YELLOW, ORANGE) +
        path('M' + cx + ',' + (cy - 12) + ' V' + (cy - 9) + ' M' + cx + ',' + (cy + 9) + ' V' + (cy + 12) +
          ' M' + (cx - 12) + ',' + cy + ' H' + (cx - 9) + ' M' + (cx + 9) + ',' + cy + ' H' + (cx + 12), ORANGE, 2);
    }
    if (kind === 'exo') {
      return rect(cx - 8, cy, 16, 12, PLASTER_HARD, LINE, 1.6, 2) +
        path('M' + (cx - 4) + ',' + (cy - 2) + ' Q' + (cx - 7) + ',' + (cy - 7) + ' ' + (cx - 3) + ',' + (cy - 12) +
          ' M' + (cx + 4) + ',' + (cy - 2) + ' Q' + (cx + 1) + ',' + (cy - 7) + ' ' + (cx + 5) + ',' + (cy - 12), RED, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'evap') {
      return rect(cx - 9, cy + 2, 18, 10, PLASTER_HARD, LINE, 1.6, 2) +
        path('M' + (cx - 4) + ',' + (cy - 1) + ' Q' + (cx - 7) + ',' + (cy - 6) + ' ' + (cx - 3) + ',' + (cy - 11) +
          ' M' + (cx + 4) + ',' + (cy - 1) + ' Q' + (cx + 1) + ',' + (cy - 6) + ' ' + (cx + 5) + ',' + (cy - 11), SURF, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'crumb') {
      return rect(cx - 9, cy - 8, 18, 12, PLASTER_HARD, LINE, 1.6, 2) +
        dot(cx - 5, cy + 9, 2.2, SLATE) + dot(cx + 1, cy + 10, 2.2, SLATE) + dot(cx + 7, cy + 8, 2.2, SLATE);
    }
    if (kind === 'airin') {
      return path('M' + (cx - 12) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy - 10) + ' ' + (cx + 12) + ',' + (cy - 4) +
        ' M' + (cx - 10) + ',' + (cy + 4) + ' Q' + cx + ',' + (cy + 10) + ' ' + (cx + 10) + ',' + (cy + 4), BLUE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'humid') {
      return rect(cx - 10, cy - 1, 20, 12, PLASTER_HARD, LINE, 1.8, 3) +
        dot(cx - 5, cy - 8, 3.5, WATER, SURF) + dot(cx + 5, cy - 7, 3.5, WATER, SURF);
    }
    if (kind === 'press') {
      return rect(cx - 10, cy + 2, 20, 10, '#e2e8f0', LINE, 1.6, 2) +
        path('M' + cx + ',' + (cy - 12) + ' V' + (cy - 1) + ' M' + (cx - 4) + ',' + (cy - 5) + ' L' + cx + ',' + (cy - 1) + ' L' + (cx + 4) + ',' + (cy - 5), LINE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'cold') {
      return rect(cx - 9, cy - 9, 18, 18, MIST, BLUE, 1.6, 3) +
        path('M' + (cx - 5) + ',' + cy + ' H' + (cx + 5) + ' M' + cx + ',' + (cy - 5) + ' V' + (cy + 5), BLUE, 1.8);
    }
    if (kind === 'insect') {
      return dot(cx, cy, 7, '#fef3c7', AMBER) +
        dot(cx - 3, cy - 2, 1.8, LINE) + dot(cx + 3, cy + 2, 1.8, LINE);
    }
    if (kind === 'bubble') {
      return dot(cx - 5, cy + 3, 4.5, '#dbeafe', BLUE) +
        dot(cx + 5, cy - 4, 5, '#dbeafe', BLUE) + dot(cx + 4, cy + 7, 3, '#dbeafe', BLUE);
    }
    if (kind === 'lackw') {
      return dot(cx, cy, 7, WATER, SURF) +
        path('M' + (cx - 9) + ',' + (cy - 9) + ' L' + (cx + 9) + ',' + (cy + 9), RED, 2.2);
    }
    if (kind === 'melt') {
      return poly(r1(cx - 10) + ',' + r1(cy + 10) + ' ' + r1(cx - 6) + ',' + r1(cy - 6) + ' ' + r1(cx + 6) + ',' + r1(cy - 6) + ' ' + r1(cx + 10) + ',' + r1(cy + 10), '#fed7aa', ORANGE, 1.6);
    }
    if (kind === 'dissolve') {
      return rect(cx - 9, cy, 18, 10, PLASTER_HARD, LINE, 1.6, 4) +
        dot(cx - 5, cy - 8, 2.8, WATER, SURF) + dot(cx + 4, cy - 9, 2.8, WATER, SURF);
    }
    if (kind === 'revert') {
      return poly(r1(cx - 10) + ',' + r1(cy + 10) + ' ' + r1(cx) + ',' + r1(cy - 8) + ' ' + r1(cx + 10) + ',' + r1(cy + 10), '#ffffff', SLATE, 1.8);
    }
    if (kind === 'mould') {
      return rect(cx - 9, cy - 8, 18, 18, MOULD_RED, RED, 1.6, 3);
    }
    if (kind === 'nodry') {
      return dot(cx, cy, 7, YELLOW, ORANGE) +
        path('M' + (cx - 9) + ',' + (cy - 9) + ' L' + (cx + 9) + ',' + (cy + 9), RED, 2.2);
    }
    /* excessw */
    return rect(cx - 10, cy - 9, 20, 18, PLASTER_HARD, LINE, 1.6, 3) +
      dot(cx - 4, cy - 3, 2.5, WATER, SURF) + dot(cx + 4, cy - 2, 2.5, WATER, SURF) + dot(cx, cy + 4, 2.5, WATER, SURF);
  }

  /* ---------- Game 1: Sets sooner or later? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var PACE_OPTS = [
    q('Đông sớm hơn mẻ chuẩn', 'Sets sooner than standard'),
    q('Thời gian đông vẫn thế', 'Sets in the same time'),
    q('Đông muộn hơn mẻ chuẩn', 'Sets later than standard')
  ];
  var PACE_SHORT = [
    q('Sớm hơn', 'Sooner'),
    q('Vẫn thế', 'Same'),
    q('Muộn hơn', 'Later')
  ];
  function pCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'pace', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: PACE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PACES = [
    pCase('p1', 'warmWater', 'Nước ấm 30 °C', 'Warm 30 °C', 0,
      q('Giả sử thay nước 20 °C bằng nước ấm 30 °C, mọi thứ khác giữ nguyên. Khối thạch cao đông thế nào?',
        'Suppose you replace 20 °C water with warm 30 °C water, keeping everything else equal. When does the plaster set?'),
      q('Nước ấm hơn (tới khoảng 40 °C) giúp phản ứng tạo tinh thể chạy nhanh hơn, nên khối đông sớm hơn mẻ chuẩn.',
        'Warmer water (up to around 40 °C) speeds up crystal formation, so the plaster sets sooner than the standard batch.')),
    pCase('p2', 'coldWater', 'Nước 5 °C', 'Cold 5 °C', 2,
      q('Giả sử dùng nước lạnh 5 °C để trộn bột thạch cao nung, mọi thứ khác giữ nguyên. Khối đông thế nào?',
        'Suppose you mix plaster powder with cold 5 °C water, keeping everything else equal. When does the plaster set?'),
      q('Nước lạnh làm các hạt chuyển động chậm hơn, phản ứng kết tinh diễn ra chậm lại nên khối đông muộn hơn.',
        'Cold water slows particle motion and crystal growth, so the plaster sets later than the standard batch.')),
    pCase('p3', 'retarder', 'Làm chậm đông', 'Slowing agent', 2,
      q('Giả sử thêm một chút chất làm chậm đông mà thợ hay dùng, mọi thứ khác giữ nguyên. Khối đông thế nào?',
        'Suppose you add a pinch of a retarder that artisans use to slow setting, keeping everything else equal. When does it set?'),
      q('Chất làm chậm đông cản trở các tinh thể mới mọc nhanh, giúp thợ có thêm thời gian rót khuôn vì hồ đông muộn hơn.',
        'The retarder slows new crystal growth, giving artisans more pouring time as the plaster sets later.')),
    pCase('p4', 'blueMould', 'Đổi màu khuôn', 'Blue mould', 1,
      q('Giả sử đổi khuôn đỏ sang khuôn màu xanh cùng cỡ và cùng chất liệu, mọi thứ khác giữ nguyên. Khối đông thế nào?',
        'Suppose you swap the red mould for a blue one of the same size and material, keeping everything else equal. When does it set?'),
      q('Màu sắc bên ngoài chiếc khuôn không làm đổi tốc độ phản ứng bên trong hồ, nên thời gian đông vẫn thế.',
        'The outside colour of the mould does not change the reaction inside the mix, so setting time stays the same.')),
    pCase('p5', 'rabbitMould', 'Khuôn con thỏ', 'Rabbit mould', 1,
      q('Giả sử đổi khuôn hình con mèo sang khuôn hình con thỏ có cùng thể tích, mọi thứ khác giữ nguyên. Khối đông thế nào?',
        'Suppose you swap the cat mould for a rabbit mould of the same volume, keeping everything else equal. When does it set?'),
      q('Cùng tỉ lệ bột, nước, nhiệt độ và thể tích nên phản ứng kết tinh diễn ra như cũ, thời gian đông vẫn thế.',
        'With the same powder, water, temperature, and volume, the crystal reaction runs at the same pace.')),
    pCase('p6', 'seedPowder', 'Thêm bột mầm', 'Seed powder', 0,
      q('Giả sử trộn lẫn một nhúm nhỏ bột nghiền từ khối đã đông để làm mầm cho tinh thể bám vào. Khối đông thế nào?',
        'Suppose you mix in a tiny pinch of crushed hardened plaster as seeds for new crystals to grow on. When does it set?'),
      q('Nhúm bột mầm có sẵn tinh thể thạch cao để tinh thể mới bám vào mọc nhanh hơn, nên cả mẻ đông sớm hơn.',
        'The seed pinch supplies ready gypsum crystals for new needles to grow on quickly, so the batch sets sooner.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['friction', 'Khuấy làm nóng cốc', 'Stirring made it hot'],
      ['sunheat', 'Nắng chiếu qua cốc', 'Sun warmed the cup'],
      ['exo', 'Phản ứng toả nhiệt', 'Reaction gives heat']
    ], 2,
      q('Sờ bên ngoài cốc đựng hồ thạch cao lúc đang đông, con thấy cốc ấm lên rõ rệt. Dấu này nói gì?',
        'Touching the outside of a cup of setting plaster, you feel it grow noticeably warm. What does this clue tell you?'),
      q('Quá trình bột thạch cao nung kết hợp với nước toả ra năng lượng nhiệt, làm thành cốc ấm lên.',
        'The chemical reaction of plaster powder combining with water gives out heat, warming the cup wall.')),
    sCase('s2', [
      ['evap', 'Nước dư bay hơi dần', 'Extra water left'],
      ['crumb', 'Tượng rơi bớt bột', 'Plaster flaked off'],
      ['airin', 'Gió thổi nhẹ tượng', 'Wind made it light']
    ], 0,
      q('Tượng vừa gỡ khuôn đã cứng chắc mà còn ẩm; để nơi thoáng vài ngày sau cầm thấy nhẹ hẳn đi. Dấu này nói gì?',
        'A freshly unmoulded statue is hard yet damp; left in an airy spot, it feels clearly lighter days later. What does this clue tell you?'),
      q('Nước trộn vào nhiều hơn mức phản ứng cần; phần nước dư bay hơi dần trong vài ngày nên pho tượng nhẹ đi.',
        'More water was mixed in than the reaction needed; that excess water evaporates over a few days, making the statue lighter.')),
    sCase('s3', [
      ['humid', 'Hút ẩm nên tự đông', 'Damp set it in bag'],
      ['press', 'Bột bị đè nén nặng', 'Weight pressed it'],
      ['cold', 'Trời lạnh đóng cục', 'Cold froze powder']
    ], 0,
      q('Một bao bột thạch cao nung mở miệng để ở chỗ ẩm lâu ngày bị vón thành nhiều cục cứng. Dấu này nói gì?',
        'An open bag of plaster powder left in a damp corner for months turns into hard lumps. What does this clue tell you?'),
      q('Bột thạch cao nung hút hơi ẩm từ không khí rồi đông dần ngay trong bao, nên cần buộc kín ở nơi khô ráo.',
        'Plaster powder takes up water vapour from humid air and slowly sets inside the bag, so store it sealed and dry.')),
    sCase('s4', [
      ['insect', 'Sâu bọ đục mặt đá', 'Bugs bored holes'],
      ['bubble', 'Bọt khí lúc khuấy', 'Trapped air bubbles'],
      ['lackw', 'Thiếu nước khi trộn', 'Too little water']
    ], 1,
      q('Pho tượng vừa gỡ khuôn rất cứng nhưng khắp bề mặt rỗ nhiều lỗ tròn nhỏ. Dấu này nói gì?',
        'A freshly unmoulded statue is very hard, yet its surface is pitted with many tiny round holes. What does this clue tell you?'),
      q('Bọt không khí kẹt lại trong hồ đặc lúc khuấy; khi khối đông cứng sát thành khuôn, các bọt ấy để lại lỗ tròn.',
        'Air bubbles get trapped in the paste during stirring; when it sets against the mould wall, they leave round pits.')),
    sCase('s5', [
      ['melt', 'Nắng làm tượng chảy', 'Sun melted plaster'],
      ['dissolve', 'Tan ít nhưng có tan', 'Slowly dissolves'],
      ['revert', 'Biến lại về bột cũ', 'Turned back to raw']
    ], 1,
      q('Một pho tượng thạch cao để ngoài trời mưa nắng nhiều năm bị mòn mờ hết các nét chạm nổi. Dấu này nói gì?',
        'A plaster statue left outdoors in rain for years has all its carved details worn smooth. What does this clue tell you?'),
      q('Thạch cao tan rất ít trong nước nhưng vẫn có tan; nước mưa rửa trôi dần qua nhiều năm làm mòn mất nét.',
        'Gypsum dissolves very slightly in water, yet it still dissolves; years of rain slowly wear away the crisp edges.')),
    sCase('s6', [
      ['mould', 'Gỡ khuôn hơi muộn', 'Unmoulded too late'],
      ['nodry', 'Không phơi nắng gắt', 'Skipped hot sun'],
      ['excessw', 'Pha quá nhiều nước', 'Mixed too much water']
    ], 2,
      q('Pho tượng đã khô hẳn nhưng lấy móng tay cạo nhẹ là thấy mủn ra thành bột trắng. Dấu này nói gì?',
        'A fully dry plaster statue scrapes off into white powder when scratched lightly with a fingernail. What does this clue tell you?'),
      q('Pha quá nhiều nước dư để lại vô số lỗ li ti sau khi khô, nên mạng tinh thể thưa, khối xốp và dễ mủn.',
        'Mixing far too much excess water leaves countless tiny pores after drying, leaving a sparse, crumbly block.'))
  ];

  var GAMES = [
    {
      id: 'pace', task: 'c8pl-t1',
      name: q('Đông sớm hơn hay muộn hơn?', 'Sets sooner or later?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi đúng một thứ so với mẻ chuẩn (nước 20 °C, khuấy đều, khuôn đỏ hình con mèo). Con đoán thời gian đông của khối thạch cao.',
        'Every case is a made-up model changing just one thing from a standard batch (20 °C water, stirred evenly, red cat mould). Guess when the plaster sets.'),
      cases: PACES
    },
    {
      id: 'sign', task: 'c8pl-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quen thuộc quanh thạch cao rồi chọn một trong ba ý A, B, C.',
        'Read each familiar observation around plaster, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawPace(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += paceCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'sooner' : c.answer === 1 ? 'same' : 'later';
      var barW = c.answer === 0 ? 52 : c.answer === 1 ? 94 : 136;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found" data-state="' + st + '">';
      s += clockIcon(262, 66, 26);
      if (c.answer === 0) {
        s += dot(350, 66, 16, '#ffffff', GREEN) +
          path('M350,74 V58 M344,64 L350,58 L356,64', GREEN, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
      } else if (c.answer === 1) {
        s += dot(350, 66, 16, '#ffffff', BLUE) +
          path('M342,62 H358 M342,70 H358', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += dot(350, 66, 16, '#ffffff', RED) +
          path('M350,58 V74 M344,68 L350,74 L356,68', RED, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
      }
      /* Time bar: shorter bar = sets sooner, longer bar = sets later */
      s += rect(226, 118, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 118, barW, 28, barCol, null, 0, 6, ' class="pace-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Sớm hay muộn?', 'Sooner or later?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = PACE_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'pace' ? drawPace(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-plaster-w', '.c8pl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8pl .wk-seg{flex-wrap:wrap}.c8pl .wk-seg button{min-height:46px;min-width:48px}.c8pl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8pl'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'pace' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, PACES: PACES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      cup: cup, bowl: bowl, rock: rock, kiln: kiln, crystals: crystals,
      mould: mould, statue: statue, thermometer: thermometer, clockIcon: clockIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-plaster/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
