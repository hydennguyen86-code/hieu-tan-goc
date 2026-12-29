/* Widget for c8-ink-stick: (1) whether ink turns darker, stays nearly unchanged, or turns
 * worse (paler, clumpy, or rubs off) compared with a standard ink bowl (good ink stick of
 * soot and hide glue ground with enough water on an inkstone) when one thing changes;
 * (2) what six familiar observations around soot, ink sticks, oil lamps, and bamboo-leaf
 * charcoal tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents familiar observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|mm|cm|m|g|kg|mL|lít|L|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|bát|thỏi|phần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (nm|mm|cm|m|g|kg|mL|litres?|L|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|bowls?|sticks?|parts?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SOOT = '#1e293b', INK_DARK = '#0f172a', INK_MID = '#334155', INK_PALE = '#94a3b8',
    GLUE = '#f59e0b', GLUE_LIGHT = '#fef3c7', WATER = '#bae6fd', PAPER = '#fffbeb',
    STONE = '#475569', STONE_LIGHT = '#94a3b8', ASH = '#cbd5e1', WOOD = '#b45309';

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

  /** Ceramic bowl of ink or water: supports liquid colour, soot clumps, floating scum, sediment, or fine specks. */
  function bowl(x, y, w, h, opts) {
    opts = opts || {};
    var rimCol = opts.rim || LINE;
    var fill = opts.fill || INK_MID;
    var inset = Math.min(14, w * 0.16);
    var topY = y + h * 0.24;
    var s = '<path d="M' + r1(x) + ',' + r1(y) + ' L' + r1(x + inset) + ',' + r1(y + h) +
      ' H' + r1(x + w - inset) + ' L' + r1(x + w) + ',' + r1(y) + ' Z" fill="#ffffff" stroke="' + rimCol + '" stroke-width="2.4" stroke-linejoin="round"/>';
    s += '<path d="M' + r1(x + inset * 0.26) + ',' + r1(topY) + ' L' + r1(x + inset + 1) + ',' + r1(y + h - 2) +
      ' H' + r1(x + w - inset - 1) + ' L' + r1(x + w - inset * 0.26) + ',' + r1(topY) + ' Z" fill="' + fill + '" stroke="' + SLATE + '" stroke-width="1.2"/>';
    if (opts.sediment) {
      var sh = opts.sediment;
      var sy = y + h - 2 - sh;
      s += '<path d="M' + r1(x + inset + 0.5) + ',' + r1(sy) + ' L' + r1(x + inset + 1.5) + ',' + r1(y + h - 2) +
        ' H' + r1(x + w - inset - 1.5) + ' L' + r1(x + w - inset - 0.5) + ',' + r1(sy) + ' Z" fill="' + SOOT + '"/>';
    }
    if (opts.clumps) {
      var cp = [[0.34, 0.34], [0.58, 0.32], [0.46, 0.78], [0.64, 0.82]];
      cp.forEach(function (p) {
        s += dot(x + w * p[0], y + h * p[1], 4.2, SOOT) + dot(x + w * p[0] + 4, y + h * p[1] + 2, 3.6, SOOT);
      });
    }
    if (opts.evenSpecks) {
      var ep = [[0.28, 0.42], [0.5, 0.4], [0.72, 0.44], [0.34, 0.62], [0.56, 0.6], [0.68, 0.74], [0.42, 0.78]];
      ep.forEach(function (p) { s += dot(x + w * p[0], y + h * p[1], 2.2, '#e2e8f0'); });
    }
    if (opts.sparseSpecks) {
      var sp = [[0.32, 0.46], [0.64, 0.56], [0.46, 0.74]];
      sp.forEach(function (p) { s += dot(x + w * p[0], y + h * p[1], 2.4, SOOT); });
    }
    if (opts.scum) {
      s += path('M' + r1(x + inset * 0.4) + ',' + r1(topY + 2) + ' H' + r1(x + w - inset * 0.4), SOOT, 3.5, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Inkstone (round or square) with ink pool and optional grinding stick. */
  function inkstone(x, y, w, h, opts) {
    opts = opts || {};
    var rx = opts.shape === 'round' ? Math.round(Math.min(w, h) / 2) : 8;
    var poolFill = opts.pool || INK_MID;
    var s = rect(x, y, w, h, STONE, INK, 2.2, rx) +
      rect(x + 8, y + 8, w - 16, h - 16, STONE_LIGHT, LINE, 1.4, Math.max(4, rx - 6));
    if (opts.shape === 'round') {
      s += ellipse(x + w / 2, y + h / 2, w * 0.28, h * 0.28, poolFill, INK, 1.4);
    } else {
      s += rect(x + 14, y + 14, w - 28, h - 28, poolFill, INK, 1.4, 5);
    }
    if (opts.stick) {
      s += rect(x + w * 0.44, y - 24, 16, 46, INK_DARK, '#94a3b8', 1.8, 3);
      if (opts.motion) {
        s += path('M' + r1(x + w * 0.22) + ',' + r1(y + h * 0.45) + ' Q' + r1(x + w * 0.5) + ',' + r1(y + h * 0.22) + ' ' + r1(x + w * 0.78) + ',' + r1(y + h * 0.45), BLUE, 2.4, ' stroke-linecap="round"') +
          path('M' + r1(x + w * 0.72) + ',' + r1(y + h * 0.36) + ' L' + r1(x + w * 0.78) + ',' + r1(y + h * 0.45) + ' L' + r1(x + w * 0.68) + ',' + r1(y + h * 0.48), BLUE, 2.4, ' stroke-linecap="round" stroke-linejoin="round"');
      }
    }
    return s;
  }

  /** Solid moulded ink stick (optionally cracked if dried too fast). */
  function inkStick(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, INK_DARK, '#64748b', 2, 4) +
      rect(x + 5, y + 5, w - 10, h - 10, '#1e293b', '#475569', 1.2, 2);
    if (opts.cracked) {
      s += path('M' + r1(x + w * 0.2) + ',' + r1(y + h * 0.32) + ' L' + r1(x + w * 0.55) + ',' + r1(y + h * 0.48) + ' L' + r1(x + w * 0.35) + ',' + r1(y + h * 0.72), '#fca5a5', 2.4, ' stroke-linecap="round" stroke-linejoin="round"') +
        path('M' + r1(x + w * 0.55) + ',' + r1(y + h * 0.48) + ' L' + r1(x + w * 0.82) + ',' + r1(y + h * 0.62), '#fca5a5', 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Magnified carbon soot grain (optionally coated by a dissolved hide-glue halo). */
  function sootGrain(cx, cy, r, opts) {
    opts = opts || {};
    var s = '';
    if (opts.glue) {
      s += dot(cx, cy, r + 6, GLUE_LIGHT, GLUE);
    }
    s += dot(cx, cy, r, SOOT, INK);
    return s;
  }

  /** Oil flame under an inverted bowl: low-air soot collection or open-air clean burning. */
  function flameBowl(cx, cy, opts) {
    opts = opts || {};
    var s = rect(cx - 26, cy + 28, 52, 16, '#fed7aa', LINE, 2, 4);
    s += path('M' + r1(cx) + ',' + r1(cy + 28) + ' V' + r1(cy + 18), LINE, 3);
    s += poly(r1(cx - 10) + ',' + r1(cy + 20) + ' ' + r1(cx) + ',' + r1(cy - 4) + ' ' + r1(cx + 10) + ',' + r1(cy + 20), ORANGE, RED, 1.6);
    s += poly(r1(cx - 5) + ',' + r1(cy + 18) + ' ' + r1(cx) + ',' + r1(cy + 4) + ' ' + r1(cx + 5) + ',' + r1(cy + 18), YELLOW, null, 0);
    if (opts.hood) {
      /* Inverted bowl trapping limited air with thick soot layer */
      s += '<path d="M' + r1(cx - 42) + ',' + r1(cy + 20) + ' Q' + r1(cx - 40) + ',' + r1(cy - 34) + ' ' + r1(cx) + ',' + r1(cy - 34) +
        ' Q' + r1(cx + 40) + ',' + r1(cy - 34) + ' ' + r1(cx + 42) + ',' + r1(cy + 20) + '" fill="none" stroke="' + LINE + '" stroke-width="3"/>';
      s += '<path d="M' + r1(cx - 24) + ',' + r1(cy - 28) + ' Q' + r1(cx) + ',' + r1(cy - 22) + ' ' + r1(cx + 24) + ',' + r1(cy - 28) + '" fill="none" stroke="' + SOOT + '" stroke-width="6" stroke-linecap="round"/>';
      s += dot(cx - 8, cy - 14, 2.5, SOOT) + dot(cx + 6, cy - 16, 2.5, SOOT) + dot(cx, cy - 10, 2.2, SOOT);
    } else {
      /* Open air: clean bowl high above with rising gas waves */
      s += '<path d="M' + r1(cx - 28) + ',' + r1(cy - 28) + ' Q' + r1(cx) + ',' + r1(cy - 42) + ' ' + r1(cx + 28) + ',' + r1(cy - 28) + '" fill="none" stroke="' + SLATE + '" stroke-width="2.6"/>';
      s += path('M' + r1(cx - 12) + ',' + r1(cy - 10) + ' Q' + r1(cx - 16) + ',' + r1(cy - 18) + ' ' + r1(cx - 10) + ',' + r1(cy - 24), SURF, 2.2, ' stroke-linecap="round"') +
        path('M' + r1(cx + 12) + ',' + r1(cy - 10) + ' Q' + r1(cx + 8) + ',' + r1(cy - 18) + ' ' + r1(cx + 14) + ',' + r1(cy - 24), SURF, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Sheet of paper showing ink or marker strokes, optional smudge or water drop. */
  function paperSheet(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, PAPER, SLATE, 2, 6);
    var col1 = opts.line1 || INK_DARK;
    var col2 = opts.line2 || null;
    if (opts.patchy) {
      s += path('M' + r1(x + 12) + ',' + r1(y + h * 0.36) + ' H' + r1(x + w * 0.38), col1, 4, ' stroke-linecap="round"') +
        path('M' + r1(x + w * 0.5) + ',' + r1(y + h * 0.36) + ' H' + r1(x + w - 12), INK_PALE, 3, ' stroke-linecap="round"') +
        dot(x + w * 0.42, y + h * 0.64, 5, INK_PALE) + dot(x + w * 0.62, y + h * 0.68, 4, INK_PALE);
    } else {
      s += path('M' + r1(x + 12) + ',' + r1(y + h * 0.35) + ' Q' + r1(x + w * 0.5) + ',' + r1(y + h * 0.25) + ' ' + r1(x + w - 12) + ',' + r1(y + h * 0.35), col1, 4.5, ' stroke-linecap="round"');
      if (col2) {
        s += path('M' + r1(x + 12) + ',' + r1(y + h * 0.66) + ' Q' + r1(x + w * 0.5) + ',' + r1(y + h * 0.56) + ' ' + r1(x + w - 12) + ',' + r1(y + h * 0.66), col2, 4.5, ' stroke-linecap="round"');
      } else {
        s += path('M' + r1(x + 16) + ',' + r1(y + h * 0.64) + ' H' + r1(x + w - 16), col1, 3.8, ' stroke-linecap="round"');
      }
    }
    if (opts.wet) {
      s += ellipse(x + w * 0.52, y + h * 0.5, w * 0.22, h * 0.2, WATER, SURF, 1.6);
      s += path('M' + r1(x + w * 0.36) + ',' + r1(y + h * 0.5) + ' H' + r1(x + w * 0.68), INK_PALE, 5, ' stroke-linecap="round"');
    }
    return s;
  }

  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function inkCasePic(kind) {
    if (kind === 'grindMore') {
      return inkstone(44, 72, 112, 76, { shape: 'square', pool: INK_MID, stick: true, motion: true });
    }
    if (kind === 'addWater') {
      return bowl(48, 86, 104, 68, { fill: INK_MID }) +
        dot(90, 40, 6, WATER, SURF) + dot(108, 56, 6, WATER, SURF) + dot(98, 70, 5, WATER, SURF) +
        path('M100,24 V74', SURF, 2.5, ' stroke-dasharray="4 4"');
    }
    if (kind === 'noGlue') {
      return bowl(24, 72, 86, 74, { fill: WATER }) +
        dot(67, 50, 9, SOOT, INK) +
        rect(128, 62, 42, 42, GLUE_LIGHT, GLUE, 2, 8) +
        crossMark(149, 83, 13);
    }
    if (kind === 'squareStone') {
      return inkstone(20, 68, 64, 64, { shape: 'round', pool: INK_MID }) +
        path('M92,100 H110 M104,94 L110,100 L104,106', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        inkstone(118, 68, 64, 64, { shape: 'square', pool: INK_MID });
    }
    if (kind === 'ceramicCup') {
      return bowl(20, 74, 64, 64, { fill: INK_MID }) +
        path('M92,106 H110 M104,100 L110,106 L104,112', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        bowl(118, 74, 64, 64, { fill: '#f8fafc', rim: BLUE });
    }
    /* evaporate */
    return inkstone(44, 86, 112, 66, { shape: 'square', pool: INK_MID }) +
      path('M74,74 Q68,58 76,42 M100,72 Q94,54 102,38 M126,74 Q120,58 128,42', SURF, 2.6, ' stroke-linecap="round"');
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'potmetal') {
      return rect(cx - 10, cy - 6, 20, 12, '#cbd5e1', LINE, 1.6, 3) +
        dot(cx - 4, cy + 9, 2.5, '#94a3b8') + dot(cx + 4, cy + 8, 2.5, '#94a3b8');
    }
    if (kind === 'ashglue') {
      return dot(cx - 6, cy + 3, 3.5, WOOD) + dot(cx + 5, cy - 3, 3.5, WOOD) + dot(cx + 2, cy + 6, 3, AMBER);
    }
    if (kind === 'sootburn') {
      return poly((cx - 8) + ',' + (cy + 8) + ' ' + cx + ',' + (cy - 4) + ' ' + (cx + 8) + ',' + (cy + 8), ORANGE, RED, 1.4) +
        dot(cx - 4, cy - 8, 3, SOOT) + dot(cx + 4, cy - 9, 3, SOOT);
    }
    if (kind === 'fastdry') {
      return dot(cx - 5, cy - 5, 5, YELLOW, ORANGE) +
        path('M' + (cx + 3) + ',' + (cy - 8) + ' L' + (cx + 8) + ',' + cy + ' L' + (cx + 2) + ',' + (cy + 8), RED, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'toomuchsoot') {
      return rect(cx - 9, cy - 9, 18, 18, '#e2e8f0', SLATE, 1.6, 3) + dot(cx, cy, 3, SOOT);
    }
    if (kind === 'moldbad') {
      return path('M' + (cx - 10) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy + 8) + ' ' + (cx + 10) + ',' + (cy - 6), WOOD, 3, ' stroke-linecap="round"');
    }
    if (kind === 'noglue') {
      return rect(cx - 9, cy - 9, 18, 18, GLUE_LIGHT, GLUE, 1.6, 4) + crossMark(cx, cy, 6);
    }
    if (kind === 'wetpaper') {
      return rect(cx - 10, cy - 8, 20, 16, PAPER, SLATE, 1.6, 2);
    }
    if (kind === 'oldink') {
      return dot(cx - 5, cy + 2, 4.5, WATER, SURF) + dot(cx + 5, cy - 3, 4.5, WATER, SURF);
    }
    if (kind === 'badwick') {
      return path('M' + cx + ',' + (cy - 9) + ' V' + (cy + 9), LINE, 3) + dot(cx + 6, cy, 3.5, WATER, SURF);
    }
    if (kind === 'lowair') {
      return dot(cx - 5, cy - 4, 4, SOOT) + dot(cx + 5, cy - 6, 4.5, SOOT) +
        poly((cx - 6) + ',' + (cy + 10) + ' ' + cx + ',' + (cy + 1) + ' ' + (cx + 6) + ',' + (cy + 10), ORANGE, RED, 1.2);
    }
    if (kind === 'hotglass') {
      return rect(cx - 7, cy - 10, 14, 20, MIST, SURF, 1.6, 3);
    }
    if (kind === 'fadeblue') {
      return dot(cx - 5, cy, 5, BLUE) + dot(cx + 5, cy, 5, RED);
    }
    if (kind === 'thinout') {
      return dot(cx - 8, cy - 6, 2.8, SOOT) + dot(cx + 8, cy - 4, 2.8, SOOT) + dot(cx, cy + 7, 2.8, SOOT);
    }
    if (kind === 'paperbleed') {
      return rect(cx - 10, cy - 8, 20, 16, '#ffffff', BLUE, 1.6, 3);
    }
    if (kind === 'whiteink') {
      return dot(cx - 5, cy, 5, SOOT) + dot(cx + 5, cy, 5, '#ffffff', SLATE);
    }
    if (kind === 'gluedry') {
      return rect(cx - 9, cy - 7, 18, 14, GLUE_LIGHT, GLUE, 1.6, 4);
    }
    /* ashleft */
    return poly((cx - 11) + ',' + (cy + 8) + ' ' + cx + ',' + (cy - 6) + ' ' + (cx + 11) + ',' + (cy + 8), ASH, SLATE, 1.6);
  }

  /* ---------- Game 1: How will the ink turn out? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var INK_OPTS = [
    q('Đen đậm hơn mực chuẩn', 'Darker than standard ink'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Kém đi (nhạt, vón hoặc dễ bong)', 'Worse (pale, clumpy, or rubs off)')
  ];
  var INK_SHORT = [
    q('Đậm hơn', 'Darker'),
    q('Không đổi', 'Unchanged'),
    q('Kém đi', 'Worse')
  ];
  function mCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'ink', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: INK_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var INKS = [
    mCase('m1', 'grindMore', 'Mài thêm', 'Grind longer', 0,
      q('Giả sử con mài thỏi mực thêm một lúc nữa trong cùng lượng nước trên nghiên, mọi thứ khác giữ nguyên. Mực sẽ ra sao?',
        'Suppose you grind the ink stick a bit longer in the same amount of water on the inkstone, keeping everything else equal. How will the ink turn out?'),
      q('Mài thêm trong cùng lượng nước đưa thêm nhiều hạt muội và keo vào nước nên mực đen đậm hơn.',
        'Grinding longer in the same water adds more soot grains and glue, making the ink darker.')),
    mCase('m2', 'addWater', 'Thêm nước', 'More water', 2,
      q('Giả sử con đổ thêm thật nhiều nước sạch vào bát mực đang viết tốt, mọi thứ khác giữ nguyên. Mực sẽ ra sao?',
        'Suppose you pour a lot more clean water into a good bowl of ink, keeping everything else equal. How will the ink turn out?'),
      q('Thêm nhiều nước làm các hạt muội thưa ra xa nhau hơn nên nét mực bị nhạt dần thành màu xám.',
        'Adding lots of water spreads the soot grains farther apart, turning the ink paler and greyer.')),
    mCase('m3', 'noGlue', 'Bỏ hẳn keo', 'No glue', 2,
      q('Giả sử dùng muội đen khuấy thẳng với nước mà bỏ hẳn keo, mọi thứ khác giữ nguyên. Mực sẽ ra sao?',
        'Suppose you stir black soot straight into water while leaving out all glue, keeping everything else equal. How will the ink turn out?'),
      q('Khi bỏ hẳn keo, bột muội vón thành cụm, nổi váng hoặc lắng đáy và nét viết khô rất dễ bong ra.',
        'With no glue at all, soot clumps, floats or settles, and dried strokes easily rub off.')),
    mCase('m4', 'squareStone', 'Nghiên vuông', 'Square stone', 1,
      q('Giả sử đổi chiếc nghiên tròn sang chiếc nghiên vuông có cùng độ nhám, giữ nguyên thỏi mực và lượng nước. Mực sẽ ra sao?',
        'Suppose you swap a round inkstone for a square one of the same roughness, keeping the same stick and water. How will the ink turn out?'),
      q('Dáng viền nghiên tròn hay vuông cùng độ nhám không làm đổi lượng muội, keo hay nước nên mực gần như không đổi.',
        'Round or square edges with the same roughness keep soot, glue, and water the same, so the ink stays nearly unchanged.')),
    mCase('m5', 'ceramicCup', 'Sang chén sứ', 'Ceramic cup', 1,
      q('Giả sử rót hết bát mực vừa mài sang một chén sứ sạch khác, mọi thứ khác giữ nguyên. Mực sẽ ra sao?',
        'Suppose you pour the freshly ground ink into another clean ceramic cup, keeping everything else equal. How will the ink turn out?'),
      q('Rót sang chén sứ sạch khác không thêm hay bớt muội, keo hay nước nên chất lượng mực gần như không đổi.',
        'Pouring into another clean ceramic cup neither adds nor removes soot, glue, or water, so the ink stays nearly unchanged.')),
    mCase('m6', 'evaporate', 'Bay bớt nước', 'Water dries', 0,
      q('Giả sử để nghiên mực mở ngoài chỗ thoáng cho nước bay hơi bớt một phần, mọi thứ khác giữ nguyên. Mực sẽ ra sao?',
        'Suppose you leave the inkstone uncovered so part of the water evaporates, keeping everything else equal. How will the ink turn out?'),
      q('Một phần nước bay hơi đi trong khi hạt muội vẫn ở lại, nên hạt dày đặc hơn và nước mực đen đậm hơn.',
        'Some water evaporates while the soot grains remain behind, packing them closer so the ink turns darker.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['potmetal', 'Vỏ nồi bị chảy', 'Pot metal melted'],
      ['ashglue', 'Bụi đất bay vào', 'Soil dust stuck'],
      ['sootburn', 'Muội cháy chưa hết', 'Incomplete soot']
    ], 2,
      q('Đáy nồi nấu trên bếp củi lâu ngày thường bám một lớp bột đen mịn. Dấu này nói gì?',
        'The bottom of a pot heated over a wood stove often gathers a fine black powder layer. What does this clue tell you?'),
      q('Lửa củi chạm đáy nồi mát hơn bị cháy không hết, sinh các hạt muội carbon đen bám lại dưới đáy.',
        'Wood flames touching a cooler pot burn incompletely, leaving black carbon soot grains stuck to the bottom.')),
    sCase('s2', [
      ['fastdry', 'Mất nước quá nhanh', 'Dried far too fast'],
      ['toomuchsoot', 'Thỏi quá ít muội', 'Too little soot'],
      ['moldbad', 'Khuôn gỗ bị cong', 'Warped wood mould']
    ], 0,
      q('Một thỏi mực mới ép khuôn đem phơi ngay ngoài nắng gắt nên nứt toác bề mặt. Dấu này nói gì?',
        'A freshly moulded ink stick placed straight in harsh sun cracks across its surface. What does this clue tell you?'),
      q('Phơi nắng gắt làm vỏ ngoài mất nước và co lại nhanh hơn phần ruột bên trong nên thỏi mực bị nứt.',
        'Harsh sun dries and shrinks the outer surface faster than the damp inside, causing the ink stick to crack.')),
    sCase('s3', [
      ['noglue', 'Mực bị thiếu keo', 'Not enough glue'],
      ['wetpaper', 'Giấy quá dày mịn', 'Paper too smooth'],
      ['oldink', 'Mực quá nhiều nước', 'Too much water']
    ], 0,
      q('Nét chữ viết trên giấy đã khô hẳn, nhưng quệt nhẹ ngón tay lại dính bột đen. Dấu này nói gì?',
        'Writing on paper is completely dry, yet a light finger swipe picks up black powder. What does this clue tell you?'),
      q('Không đủ keo để dán các hạt muội lên sợi giấy nên khi nước khô đi, bột muội dễ bong ra tay.',
        'Without enough glue to stick soot grains onto paper fibres, dry powder easily rubs off onto fingers.')),
    sCase('s4', [
      ['badwick', 'Bấc bông bị ướt', 'Cotton wick is wet'],
      ['lowair', 'Thiếu khí cho dầu', 'Air short for oil'],
      ['hotglass', 'Ống khói quá lạnh', 'Glass chimney cold']
    ], 1,
      q('Ngọn đèn dầu vặn bấc vừa thì sáng và ít khói; vặn bấc thật cao thì bốc khói đen. Dấu này nói gì?',
        'An oil lamp with a medium wick burns bright with little smoke; turned very high, it pours black smoke. What does this clue tell you?'),
      q('Vặn bấc quá cao làm hơi dầu bốc lên nhiều, không khí xung quanh không đủ nên cháy dở và sinh khói muội đen.',
        'Turning the wick too high sends up more oil vapour than nearby air can burn completely, creating black smoke.')),
    sCase('s5', [
      ['fadeblue', 'Nước làm đổi chất', 'Water changed soot'],
      ['thinout', 'Hạt đen thưa ra', 'Black bits spread'],
      ['paperbleed', 'Nước có màu trắng', 'Water is white dye']
    ], 1,
      q('Nhỏ thêm nước sạch vào giọt mực tàu, màu chuyển xám dần chứ không đổi sang màu khác. Dấu này nói gì?',
        'Adding clean water to a drop of ink makes it turn greyer without changing to another colour. What does this clue tell you?'),
      q('Nước chỉ làm các hạt muội đen tách thưa nhau ra nên nhìn nhạt dần thành nhiều độ xám, hạt vẫn màu đen.',
        'Water simply spaces the black soot grains farther apart so they look greyer while each grain stays black.')),
    sCase('s6', [
      ['whiteink', 'Muội tự đổi màu', 'Soot turned white'],
      ['gluedry', 'Hồ nếp khô lại', 'Rice paste dried'],
      ['ashleft', 'Cháy hết, còn tro', 'Burnt out to ash']
    ], 2,
      q('Chỗ đốt lá tre để cháy rụi hoàn toàn chỉ còn lại lớp bột nhẹ màu trắng xám. Dấu này nói gì?',
        'Where bamboo leaves burnt completely to the end, only a light grey-white powder remains. What does this clue tell you?'),
      q('Phần carbon đã cháy gần sạch nên lớp bột nhẹ đó chỉ là tro khoáng, không còn màu đen của than.',
        'Most carbon has burnt away, so that light powder is only mineral ash with no black charcoal left.'))
  ];

  var GAMES = [
    {
      id: 'ink', task: 'c8mt-t1',
      name: q('Mực sẽ ra sao?', 'How will the ink turn out?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi đúng một thứ so với bát mực viết đang tốt (mài từ thỏi mực có muội và keo với nước vừa đủ). Con đoán kết quả.',
        'Every case is a made-up model changing just one thing from a good ink bowl (soot-and-glue stick ground with enough water). Predict the result.'),
      cases: INKS
    },
    {
      id: 'sign', task: 'c8mt-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quen thuộc quanh muội, thỏi mực, đèn dầu và than lá tre rồi chọn một trong ba ý A, B, C.',
        'Read each familiar observation around soot, ink sticks, oil lamps, and bamboo charcoal, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawInk(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += inkCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'darker' : c.answer === 1 ? 'same' : 'worse';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 94 : 48;
      var barCol = c.answer === 0 ? INK_DARK : c.answer === 1 ? INK_MID : INK_PALE;
      var bowlOpts = c.answer === 0 ? { fill: INK_DARK, evenSpecks: true }
        : c.answer === 1 ? { fill: INK_MID }
        : c.kind === 'noGlue' ? { fill: WATER, clumps: true, scum: true, sediment: 14 }
        : { fill: INK_PALE, sparseSpecks: true };
      s += '<g class="found" data-state="' + st + '">';
      s += bowl(244, 24, 112, 80, bowlOpts);
      /* Ink quality bar: full dark = darker, mid = unchanged, short pale = worse */
      s += rect(226, 122, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 122, barW, 28, barCol, null, 0, 6, ' class="ink-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Mực ra sao?', 'How is ink?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = INK_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'ink' ? drawInk(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-ink-stick-w', '.c8mt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8mt .wk-seg{flex-wrap:wrap}.c8mt .wk-seg button{min-height:46px;min-width:48px}.c8mt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8mt'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'ink' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, INKS: INKS, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      bowl: bowl, inkstone: inkstone, inkStick: inkStick, sootGrain: sootGrain,
      flameBowl: flameBowl, paperSheet: paperSheet, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-ink-stick/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
