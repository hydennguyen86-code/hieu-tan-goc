/* Widget for c8-bordeaux-mix: (1) whether a made-up change to a baseline Bordeaux batch
 * (slightly short on lime so a little dissolved copper sulfate remains) leaves more,
 * nearly unchanged, or less dissolved copper; (2) what six observations about settling blue
 * grains, rain-resistant blue bark coat, brick-red iron nail, blue litmus, dilute acid
 * clearing the blue solid, and fizzing old lime tell you (Option A, B, or C). Every guess
 * comes before its result; only the first guess of each case counts. Pure SVG drawing helpers
 * are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|phút|ngày|năm|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|minutes?|min|days?|years?|yr|cases?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    CUSO4_CLEAR = '#38bdf8', BORDEAUX = '#60a5fa', BORDEAUX_LIGHT = '#93c5fd',
    LIME_CLOUD = '#e2e8f0', BARK = '#92400e', BARK_DARK = '#78350f',
    LEAF = '#15803d', LEAF_DARK = '#14532d',
    IRON = '#94a3b8', COPPER_RED = '#c2410c', LITMUS_PURPLE = '#a855f7',
    WOOD = '#b45309', WOOD_LIGHT = '#d97706';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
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
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Glass beaker with liquid (cuso4, limeCloudy, limeClear, bordeaux, settled, naoh, fecl3, acidClear). */
  function beaker(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var lv = opts.level || 0.64;
    var liqY = baseY - h * lv;
    var kind = opts.liq || 'bordeaux';
    var fill = kind === 'cuso4' ? CUSO4_CLEAR
      : kind === 'limeCloudy' ? LIME_CLOUD
      : kind === 'limeClear' || kind === 'naoh' || kind === 'acidClear' ? MIST
      : kind === 'fecl3' ? '#fbbf24'
      : kind === 'settled' ? MIST
      : kind === 'deepBlue' ? '#2563eb'
      : kind === 'paleBlue' ? '#bae6fd'
      : BORDEAUX;
    var s = rect(lx, ty, w, h, '#ffffff', LINE, 2.2, 6);
    s += rect(lx + 2, liqY, w - 4, baseY - liqY - 2, fill, null, 0, 4);
    if (kind === 'settled') {
      var sedH = Math.max(10, (baseY - liqY) * 0.34);
      s += rect(lx + 2, baseY - sedH - 2, w - 4, sedH, BORDEAUX, null, 0, 3);
      s += dot(cx - w * 0.2, baseY - sedH * 0.55, 2.2, BLUE) +
        dot(cx + w * 0.14, baseY - sedH * 0.45, 2.4, BLUE) +
        dot(cx, baseY - sedH * 0.72, 2, '#dbeafe');
    } else if (kind === 'bordeaux' || opts.specks) {
      var sp = [[-0.24, 0.28], [0.16, 0.22], [-0.06, 0.48], [0.24, 0.54], [-0.22, 0.74], [0.06, 0.78], [0.22, 0.82]];
      sp.forEach(function (p, idx) {
        var sy = liqY + (baseY - liqY - 4) * p[1];
        s += dot(cx + w * p[0], sy, idx % 2 ? 2.4 : 2.0, idx % 3 ? BLUE : '#dbeafe');
      });
    } else if (kind === 'limeCloudy') {
      [[-0.22, 0.3], [0.18, 0.35], [-0.08, 0.62], [0.2, 0.72], [-0.18, 0.78]].forEach(function (p) {
        var sy = liqY + (baseY - liqY - 4) * p[1];
        s += dot(cx + w * p[0], sy, 2.3, '#ffffff', SLATE);
      });
    }
    /* Liquid top surface line */
    s += path('M' + r1(lx + 2) + ',' + r1(liqY) + ' H' + r1(lx + w - 2),
      kind === 'limeCloudy' ? SLATE : kind === 'fecl3' ? AMBER : SURF, 2);
    /* Top rim of glass beaker */
    s += path('M' + r1(lx - 4) + ',' + r1(ty) + ' H' + r1(lx + w + 4), LINE, 2.6, ' stroke-linecap="round"');
    if (opts.stir) {
      s += path('M' + r1(cx - 2) + ',' + r1(baseY - 6) + ' L' + r1(cx + w * 0.28) + ',' + r1(ty - 18),
        WOOD, 4, ' stroke-linecap="round"');
    }
    if (opts.bubbles) {
      s += dot(cx - w * 0.16, liqY + 8, 2.6, '#ffffff', SLATE) +
        dot(cx + w * 0.08, liqY + 14, 3, '#ffffff', SLATE) +
        dot(cx + w * 0.18, liqY - 6, 2.6, '#ffffff', SLATE) +
        dot(cx - w * 0.04, liqY - 11, 2.2, '#ffffff', SLATE);
    }
    return s;
  }

  /** Orchard tree trunk with green canopy, optional sky-blue Bordeaux coat band, rain or burnt leaf. */
  function treeTrunk(cx, baseY, w, h, opts) {
    opts = opts || {};
    var tw = w * 0.34, ty = baseY - h * 0.66;
    var s = rect(cx - w * 0.52, baseY - 6, w * 1.04, 6, '#a16207', LINE, 1.5, 2);
    /* Brown trunk */
    s += rect(cx - tw / 2, ty, tw, baseY - ty - 6, BARK, BARK_DARK, 1.8, 3);
    /* Sky-blue Bordeaux band around lower trunk */
    if (opts.band) {
      var bh = (baseY - ty - 6) * 0.56;
      var by = baseY - 6 - bh;
      s += rect(cx - tw / 2, by, tw, bh, opts.band === 'faded' ? '#bae6fd' : CUSO4_CLEAR, SURF, 1.6, 2);
      if (opts.band !== 'faded') {
        s += dot(cx - tw * 0.18, by + bh * 0.32, 1.8, BLUE) +
          dot(cx + tw * 0.16, by + bh * 0.62, 1.8, '#dbeafe');
      }
    }
    /* Canopy */
    var cy = ty - h * 0.04;
    s += ellipse(cx, cy, w * 0.44, h * 0.28, opts.burnt ? '#ca8a04' : LEAF, LEAF_DARK, 1.8) +
      ellipse(cx - w * 0.22, cy + 6, w * 0.24, h * 0.18, opts.burnt ? '#a16207' : '#22c55e', LEAF_DARK, 1.5) +
      ellipse(cx + w * 0.22, cy + 6, w * 0.24, h * 0.18, opts.burnt ? '#92400e' : '#22c55e', LEAF_DARK, 1.5);
    if (opts.rain) {
      [-0.36, -0.1, 0.16, 0.38].forEach(function (off) {
        var rx = cx + w * off;
        s += path('M' + r1(rx) + ',' + r1(ty - h * 0.42) + ' L' + r1(rx - 4) + ',' + r1(ty - h * 0.28),
          SURF, 2.2, ' stroke-linecap="round"');
      });
    }
    return s;
  }

  /** Vertical or slightly angled iron nail; opts.copper coats the lower section brick-red. */
  function ironNail(cx, topY, len, opts) {
    opts = opts || {};
    var sw = opts.w || 8;
    var s = rect(cx - sw * 1.15, topY, sw * 2.3, 6, IRON, LINE, 1.8, 2);
    var tipY = topY + len;
    var splitY = topY + len * 0.48;
    if (opts.copper) {
      s += rect(cx - sw / 2, topY + 6, sw, splitY - topY - 6, IRON, LINE, 1.6, 0) +
        poly(r1(cx - sw / 2) + ',' + r1(splitY) + ' ' + r1(cx + sw / 2) + ',' + r1(splitY) + ' ' +
          r1(cx + sw / 2) + ',' + r1(tipY - 12) + ' ' + r1(cx) + ',' + r1(tipY) + ' ' +
          r1(cx - sw / 2) + ',' + r1(tipY - 12), COPPER_RED, '#7c2d12', 1.8);
    } else {
      s += poly(r1(cx - sw / 2) + ',' + r1(topY + 6) + ' ' + r1(cx + sw / 2) + ',' + r1(topY + 6) + ' ' +
        r1(cx + sw / 2) + ',' + r1(tipY - 12) + ' ' + r1(cx) + ',' + r1(tipY) + ' ' +
        r1(cx - sw / 2) + ',' + r1(tipY - 12), IRON, LINE, 1.8);
    }
    return s;
  }

  /** Litmus paper strip: top stays purple, dipped bottom is blue or stays purple. */
  function litmusStrip(cx, topY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, split = topY + h * 0.52;
    var botCol = opts.blue ? BLUE : LITMUS_PURPLE;
    return rect(lx, topY, w, h * 0.52, LITMUS_PURPLE, LINE, 1.6, 2) +
      rect(lx, split, w, h * 0.48, botCol, LINE, 1.6, 2);
  }

  /** Plastic or iron bucket with handle and optional liquid / red corrosion spots. */
  function bucket(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var mat = opts.material || 'plasticBlue';
    var fill = mat === 'plasticRed' ? '#f87171'
      : mat === 'plasticGreen' ? '#4ade80'
      : mat === 'iron' ? '#cbd5e1'
      : '#93c5fd';
    var s = path('M' + r1(lx + 4) + ',' + r1(ty + 4) + ' Q' + r1(cx) + ',' + r1(ty - h * 0.34) + ' ' +
      r1(lx + w - 4) + ',' + r1(ty + 4), LINE, 2.4, ' stroke-linecap="round"');
    s += poly(r1(lx) + ',' + r1(ty) + ' ' + r1(lx + w) + ',' + r1(ty) + ' ' +
      r1(lx + w * 0.86) + ',' + r1(baseY) + ' ' + r1(lx + w * 0.14) + ',' + r1(baseY), fill, LINE, 2.2);
    s += rect(lx - 3, ty - 2, w + 6, 7, fill, LINE, 2, 3);
    if (opts.liq) {
      var lCol = opts.liq === 'cuso4' ? CUSO4_CLEAR : opts.liq === 'lime' ? '#f1f5f9' : BORDEAUX;
      s += ellipse(cx, ty + 3, w * 0.42, 4, lCol, SURF, 1.2);
    }
    if (opts.redSpots) {
      s += dot(cx - w * 0.18, ty + h * 0.46, 5, COPPER_RED, '#7c2d12') +
        dot(cx + w * 0.16, ty + h * 0.64, 4.2, COPPER_RED, '#7c2d12') +
        dot(cx, ty + h * 0.34, 3.5, COPPER_RED);
    }
    return s;
  }

  /** Bag of slaked lime: fresh sealed bag vs old open clumped bag. */
  function limeBag(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var old = opts.state === 'old';
    var s = rect(lx, ty + 12, w, h - 12, old ? '#e2e8f0' : '#ffffff', LINE, 2, 8);
    if (old) {
      /* Open ragged top with white-grey lumps inside */
      s += poly(r1(lx + 4) + ',' + r1(ty + 12) + ' ' + r1(lx + w * 0.28) + ',' + r1(ty + 2) + ' ' +
        r1(cx) + ',' + r1(ty + 10) + ' ' + r1(lx + w * 0.72) + ',' + r1(ty + 2) + ' ' +
        r1(lx + w - 4) + ',' + r1(ty + 12), '#cbd5e1', LINE, 1.8);
      s += dot(cx - 8, ty + h * 0.56, 6, '#cbd5e1', SLATE) +
        dot(cx + 8, ty + h * 0.62, 7, '#cbd5e1', SLATE) +
        dot(cx, ty + h * 0.76, 5.5, '#cbd5e1', SLATE);
    } else {
      /* Sealed neat top with tie */
      s += poly(r1(lx + 10) + ',' + r1(ty + 12) + ' ' + r1(lx + 6) + ',' + r1(ty) + ' ' +
        r1(lx + w - 6) + ',' + r1(ty) + ' ' + r1(lx + w - 10) + ',' + r1(ty + 12), '#e2e8f0', LINE, 1.8) +
        path('M' + r1(lx + 10) + ',' + r1(ty + 12) + ' H' + r1(lx + w - 10), GREEN, 3.5, ' stroke-linecap="round"');
    }
    return s;
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function mixCasePic(kind) {
    if (kind === 'moreCu') {
      return beaker(70, 82, 42, 46, { liq: 'cuso4', level: 0.72 }) +
        path('M96,62 Q122,62 126,90', CUSO4_CLEAR, 4, ' stroke-linecap="round"') +
        beaker(130, 156, 62, 68, { liq: 'bordeaux', level: 0.62 });
    }
    if (kind === 'moreLime') {
      return beaker(70, 82, 42, 46, { liq: 'limeCloudy', level: 0.72 }) +
        path('M96,62 Q122,62 126,90', '#cbd5e1', 4, ' stroke-linecap="round"') +
        beaker(130, 156, 62, 68, { liq: 'bordeaux', level: 0.62 });
    }
    if (kind === 'addNaoh') {
      return rect(116, 22, 16, 28, '#ffffff', LINE, 1.8, 4) +
        poly('118,50 130,50 124,68', '#ffffff', LINE, 1.8) +
        dot(124, 78, 3.5, MIST, SURF) +
        beaker(124, 158, 66, 70, { liq: 'bordeaux', level: 0.6 });
    }
    if (kind === 'swapStick') {
      return path('M46,144 L66,86', WOOD, 7, ' stroke-linecap="round"') +
        path('M84,104 H114 M107,98 L114,104 L107,110', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        path('M130,152 L162,32', WOOD_LIGHT, 7, ' stroke-linecap="round"');
    }
    if (kind === 'swapBucket') {
      return bucket(56, 148, 56, 64, { material: 'plasticRed', liq: 'bordeaux' }) +
        path('M92,114 H112 M106,108 L112,114 L106,120', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        bucket(150, 148, 56, 64, { material: 'plasticGreen', liq: 'bordeaux' });
    }
    /* oldLime */
    return limeBag(54, 150, 50, 74, { state: 'fresh' }) +
      path('M88,112 H112 M105,106 L112,112 L105,118', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
      limeBag(148, 150, 52, 74, { state: 'old' });
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'evapSalt') {
      return rect(cx - 10, cy - 2, 20, 12, MIST, LINE, 1.4, 2) +
        path('M' + (cx - 4) + ',' + (cy - 4) + ' V' + (cy - 12) + ' M' + (cx + 4) + ',' + (cy - 4) + ' V' + (cy - 12), SLATE, 1.8);
    }
    if (kind === 'blueDye') {
      return rect(cx - 10, cy - 8, 20, 18, CUSO4_CLEAR, LINE, 1.4, 2);
    }
    if (kind === 'settleBlue') {
      return rect(cx - 10, cy - 10, 20, 20, MIST, LINE, 1.4, 2) +
        rect(cx - 9, cy + 2, 18, 7, BORDEAUX, null, 0, 1) +
        dot(cx - 3, cy + 5, 1.8, BLUE) + dot(cx + 4, cy + 6, 1.8, BLUE);
    }
    if (kind === 'barkCoat') {
      return rect(cx - 7, cy - 11, 14, 22, BARK, BARK_DARK, 1.4, 2) +
        rect(cx - 7, cy - 2, 14, 11, CUSO4_CLEAR, SURF, 1.2, 1);
    }
    if (kind === 'rainBlue') {
      return path('M' + (cx - 7) + ',' + (cy - 10) + ' L' + (cx - 10) + ',' + (cy - 2) +
        ' M' + cx + ',' + (cy - 10) + ' L' + (cx - 3) + ',' + (cy - 2) +
        ' M' + (cx + 7) + ',' + (cy - 10) + ' L' + (cx + 4) + ',' + (cy - 2), SURF, 2) +
        rect(cx - 10, cy + 2, 20, 8, CUSO4_CLEAR, SURF, 1.2, 2);
    }
    if (kind === 'barkSelf') {
      return rect(cx - 7, cy - 11, 14, 22, BARK, BARK_DARK, 1.4, 2) +
        dot(cx, cy, 3.5, CUSO4_CLEAR);
    }
    if (kind === 'nailCu') {
      return rect(cx - 3, cy - 11, 6, 10, IRON, LINE, 1.2, 1) +
        rect(cx - 3, cy - 1, 6, 12, COPPER_RED, '#7c2d12', 1.2, 1);
    }
    if (kind === 'nailRust') {
      return rect(cx - 3, cy - 11, 6, 22, IRON, LINE, 1.2, 1) +
        dot(cx + 7, cy - 4, 3, WATER, SURF);
    }
    if (kind === 'limeRed') {
      return dot(cx - 4, cy + 2, 6, LIME_CLOUD, SLATE) + dot(cx + 5, cy - 3, 5, COPPER_RED);
    }
    if (kind === 'litmusRed') {
      return rect(cx - 5, cy - 11, 10, 11, LITMUS_PURPLE, LINE, 1.2, 1) +
        rect(cx - 5, cy, 10, 11, RED, LINE, 1.2, 1);
    }
    if (kind === 'litmusBlue') {
      return rect(cx - 5, cy - 11, 10, 11, LITMUS_PURPLE, LINE, 1.2, 1) +
        rect(cx - 5, cy, 10, 11, BLUE, LINE, 1.2, 1);
    }
    if (kind === 'paperDye') {
      return rect(cx - 6, cy - 11, 12, 22, '#ffffff', LINE, 1.3, 1) +
        dot(cx, cy + 3, 4.5, CUSO4_CLEAR);
    }
    if (kind === 'sinkFast') {
      return rect(cx - 10, cy - 10, 20, 20, MIST, LINE, 1.4, 2) +
        path('M' + cx + ',' + (cy - 6) + ' V' + (cy + 5), SLATE, 2);
    }
    if (kind === 'acidClear') {
      return rect(cx - 10, cy - 8, 20, 18, CUSO4_CLEAR, LINE, 1.4, 2) +
        dot(cx, cy - 11, 2.8, AMBER);
    }
    if (kind === 'diluteMix') {
      return rect(cx - 10, cy - 8, 20, 18, WATER, SURF, 1.4, 2) +
        dot(cx - 4, cy + 2, 2, BLUE) + dot(cx + 5, cy + 4, 2, BLUE);
    }
    if (kind === 'freshBag') {
      return rect(cx - 8, cy - 10, 16, 20, '#ffffff', LINE, 1.4, 3) +
        path('M' + (cx - 6) + ',' + (cy - 6) + ' H' + (cx + 6), GREEN, 2.5);
    }
    if (kind === 'dampLime') {
      return dot(cx - 4, cy + 3, 6, LIME_CLOUD, SLATE) + dot(cx + 6, cy - 5, 3.5, WATER, SURF);
    }
    /* fizzCarb */
    return rect(cx - 10, cy - 2, 20, 12, LIME_CLOUD, LINE, 1.4, 2) +
      dot(cx - 5, cy - 7, 2.6, '#ffffff', SLATE) + dot(cx + 2, cy - 10, 3, '#ffffff', SLATE) +
      dot(cx + 7, cy - 5, 2.2, '#ffffff', SLATE);
  }

  /* ---------- Game 1: More or less dissolved copper left? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var MIX_OPTS = [
    q('Nhiều hơn', 'More'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Ít hơn', 'Less')
  ];
  var MIX_SHORT = [
    q('Nhiều hơn', 'More'),
    q('Không đổi', 'Unchanged'),
    q('Ít hơn', 'Less')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'mix', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: MIX_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var MIX_CASES = [
    s1Case('m1', 'moreCu', 'Thêm đồng', 'More CuSO₄', 0,
      q('Giả sử cho thêm nước đồng sunfat vào mẻ mẫu trong khi giữ nguyên lượng vôi. Lượng đồng còn tan thay đổi thế nào?',
        'Suppose you add more copper sulfate to the baseline batch while keeping the same lime. How does dissolved copper change?'),
      q('Vôi không tăng thêm nên phần đồng sunfat mới đổ vào không có vôi phản ứng cùng, làm lượng đồng còn tan nhiều hơn.',
        'With no extra lime, the added copper sulfate cannot react, so more dissolved copper remains.')),
    s1Case('m2', 'moreLime', 'Thêm vôi', 'Add lime', 2,
      q('Giả sử đổ thêm nước vôi mới vào mẻ mẫu đang hơi thiếu vôi rồi khuấy đều. Lượng đồng còn tan thay đổi thế nào?',
        'Suppose you stir fresh limewater into the baseline batch that was short on lime. How does dissolved copper change?'),
      q('Nước vôi mới tiếp tục phản ứng với phần đồng sunfat còn lại, biến nó thành hạt rắn nên đồng còn tan ít hơn.',
        'Fresh limewater reacts with leftover copper sulfate to form solid grains, so less dissolved copper remains.')),
    s1Case('m3', 'addNaoh', 'Nhỏ NaOH', 'Add NaOH', 2,
      q('Giả sử trong phòng thí nghiệm, thầy cô nhỏ thêm dung dịch NaOH vào một ít mẻ mẫu. Lượng đồng còn tan thay đổi thế nào?',
        'Suppose in the lab a teacher adds NaOH solution to a sample of the baseline batch. How does dissolved copper change?'),
      q('NaOH cũng là một base tan, phản ứng với phần đồng sunfat còn dư để tạo chất rắn xanh nên đồng còn tan ít hơn.',
        'NaOH is also a soluble base that reacts with leftover copper sulfate into blue solid, leaving less dissolved copper.')),
    s1Case('m4', 'swapStick', 'Đổi que gỗ', 'Swap stick', 1,
      q('Giả sử đổi que khuấy gỗ ngắn sang que gỗ dài hơn, cách pha và lượng các chất giữ nguyên. Lượng đồng còn tan thế nào?',
        'Suppose you switch a short wooden stick for a longer one while keeping amounts and mixing the same. How does dissolved copper change?'),
      q('Que gỗ dài hay ngắn không thêm hay bớt chất phản ứng nào, nên lượng đồng còn tan gần như không đổi.',
        'A longer or shorter wooden stick changes none of the reacting substances, so dissolved copper stays nearly unchanged.')),
    s1Case('m5', 'swapBucket', 'Đổi màu xô', 'Swap bucket', 1,
      q('Giả sử đổi xô nhựa đỏ sang xô nhựa xanh cùng cỡ để pha mẻ y hệt. Lượng đồng còn tan thay đổi thế nào?',
        'Suppose you switch a red plastic bucket for a green plastic one of the same size with the exact same mix. How does dissolved copper change?'),
      q('Hai xô nhựa chỉ khác màu vỏ, nhựa không phản ứng với thuốc nên lượng đồng còn tan gần như không đổi.',
        'Both plastic buckets only differ in colour and do not react with the mix, so dissolved copper stays nearly unchanged.')),
    s1Case('m6', 'oldLime', 'Dùng vôi cũ', 'Old lime', 0,
      q('Giả sử thay vôi mới bằng cùng lượng vôi đã để hở lâu ngày ngoài không khí. Lượng đồng còn tan thay đổi thế nào?',
        'Suppose you replace fresh lime with the same amount of lime left open in air for a long time. How does dissolved copper change?'),
      q('Vôi để hở lâu đã giảm hẳn sức phản ứng, không đổi hết đồng sunfat được như vôi mới nên đồng còn tan nhiều hơn.',
        'Lime left open loses its ability to react, changing far less copper sulfate than fresh lime, so more dissolved copper stays.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['evapSalt', 'Muối đã bay hơi', 'Salt evaporated away'],
      ['blueDye', 'Nước có phẩm màu', 'Water holds blue dye'],
      ['settleBlue', 'Hạt xanh không tan', 'Blue solid insoluble']
    ], 2,
      q('Để yên cốc thuốc pha xong một lúc, lớp xanh lắng dần xuống đáy còn nước ở trên gần như không màu. Dấu này nói gì?',
        'Left standing, the blue layer settles to the bottom while the water above turns nearly colourless. What does this clue tell you?'),
      q('Lớp xanh tách khỏi nước lắng xuống đáy chứng tỏ đó là các hạt rắn không tan, không còn tan đều trong nước.',
        'The blue layer settling out of water shows it consists of insoluble solid grains rather than a dissolved liquid.')),
    s2Case('s2', [
      ['barkCoat', 'Chất không tan bám', 'Insoluble coat stays'],
      ['rainBlue', 'Mưa tạo thêm màu', 'Rain makes more blue'],
      ['barkSelf', 'Vỏ cây tự đổi màu', 'Bark dyed itself blue']
    ], 0,
      q('Mưa rơi mấy trận mà gốc cây vẫn còn lớp màu xanh da trời bám rõ. Dấu này nói gì?',
        'After several rain showers, the tree trunk still keeps a clear sky-blue coat. What does this clue tell you?'),
      q('Chất màu xanh không tan nên nước mưa khó cuốn đi ngay, giúp lớp thuốc bám lại lâu trên vỏ cây.',
        'Because the blue solid is insoluble, rain cannot wash it away at once, so the coat clings to bark.')),
    s2Case('s3', [
      ['nailCu', 'Còn CuSO₄ chưa hết', 'CuSO₄ still left'],
      ['nailRust', 'Đinh chỉ bị gỉ sét', 'Nail only rusted'],
      ['limeRed', 'Vôi nhuộm đỏ đinh', 'Lime dyed nail red']
    ], 0,
      q('Nhúng đinh sắt mài sáng vào cốc thuốc vừa pha, vài phút sau đinh bị phủ lớp đỏ gạch. Dấu này nói gì?',
        'Dipping a shiny iron nail into freshly mixed liquid coats it brick-red after a few minutes. What does this clue tell you?'),
      q('Còn đồng sunfat tan nên sắt đẩy đồng ra bám lớp đỏ gạch lên đinh, báo hiệu mẻ này thiếu vôi.',
        'Leftover dissolved copper sulfate lets iron displace copper onto the nail as a brick-red coat, showing lime is short.')),
    s2Case('s4', [
      ['litmusRed', 'Thuốc vẫn còn chua', 'Mixture still acidic'],
      ['litmusBlue', 'Đủ vôi, tính base', 'Enough lime, basic'],
      ['paperDye', 'Thuốc nhuộm giấy', 'Blue liquid dyed it']
    ], 1,
      q('Nhúng giấy quỳ tím vào cốc thuốc vừa pha thấy giấy chuyển sang màu xanh. Dấu này nói gì?',
        'Dipping purple litmus paper into the fresh mixture turns the paper blue. What does this clue tell you?'),
      q('Giấy quỳ chuyển xanh cho biết hỗn hợp có tính base, tức là đã có đủ vôi.',
        'Blue litmus shows the mixture is basic, meaning enough lime was added.')),
    s2Case('s5', [
      ['sinkFast', 'Hạt chìm nhanh hơn', 'Grains sank faster'],
      ['acidClear', 'Acid hoà tan base', 'Acid dissolves base'],
      ['diluteMix', 'Chỉ là thêm nước', 'Only diluted it']
    ], 1,
      q('Thầy cô lấy ít chất xanh, nhỏ acid loãng vào thì đục hoá thành nước xanh trong. Dấu này nói gì?',
        'A teacher adds dilute acid to a bit of the blue solid and the cloudy mix turns clear blue. What does this clue tell you?'),
      q('Chất xanh là base không tan; gặp acid loãng nó phản ứng tạo muối đồng tan nên dung dịch trong trở lại.',
        'The blue solid is an insoluble base; with dilute acid it reacts into a soluble copper salt, clearing the liquid.')),
    s2Case('s6', [
      ['freshBag', 'Vôi còn rất mới', 'Lime is still fresh'],
      ['dampLime', 'Vôi chỉ bị ẩm nước', 'Lime is only damp'],
      ['fizzCarb', 'Vôi đã hoá CaCO₃', 'Lime became CaCO₃']
    ], 2,
      q('Thầy cô nhỏ vài giọt acid loãng vào ít vôi tôi để hở lâu ngày thì thấy sủi bọt nhiều. Dấu này nói gì?',
        'A teacher puts dilute acid drops on slaked lime left open a long time and it fizzes strongly. What does this clue tell you?'),
      q('Vôi để hở lâu gặp khí carbon dioxide đã tạo thành CaCO₃, nên khi gặp acid loãng mới sủi bọt khí.',
        'Slaked lime left open met carbon dioxide and turned into CaCO₃, which fizzes strongly with dilute acid.'))
  ];

  var GAMES = [
    {
      id: 'mix', task: 'c8bd-t1',
      name: q('Còn đồng tan nhiều hay ít hơn?', 'More or less dissolved copper left?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với mẻ mẫu hơi thiếu vôi nên còn ít đồng sunfat tan. Con đoán lượng đồng còn tan nhiều hay ít hơn.',
        'All cases are made up, changing one thing from a baseline slightly short on lime with a little dissolved copper sulfate. Predict leftover dissolved copper.'),
      cases: MIX_CASES
    },
    {
      id: 'sign', task: 'c8bd-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu quanh thuốc Boóc-đô và vôi rồi chọn một trong ba ý A, B, C.',
        'Read each observation around Bordeaux mixture and lime, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawMix(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += mixCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'less';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 84 : 28;
      var barCol = c.answer === 0 ? RED : c.answer === 1 ? SLATE : GREEN;
      var liqKind = c.answer === 0 ? 'deepBlue' : c.answer === 1 ? 'cuso4' : 'paleBlue';
      s += '<g class="found" data-state="' + st + '">';
      s += beaker(300, 106, 62, 74, { liq: liqKind, level: 0.66, specks: c.answer === 2 });
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="cu-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Đồng tan?', 'Dissolved?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = MIX_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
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
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'mix' ? drawMix(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-bordeaux-mix-w', '.c8bd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8bd .wk-seg{flex-wrap:wrap}.c8bd .wk-seg button{min-height:46px;min-width:48px}.c8bd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8bd'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'mix' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, MIX_CASES: MIX_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      beaker: beaker, treeTrunk: treeTrunk, ironNail: ironNail,
      litmusStrip: litmusStrip, bucket: bucket, limeBag: limeBag,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-bordeaux-mix/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
