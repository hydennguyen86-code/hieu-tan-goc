/* Widget for c8-coffee-roast: (1) whether a made-up change to a baseline roasting batch
 * (medium flame, 1 kg dry green coffee beans, stirred evenly) makes the beans brown faster,
 * stay nearly unchanged, or brown slower; (2) what six observations about early steam on cold
 * glass, cooled brown beans, roasted beans floating in water, glossy black smoky beans, gas
 * turning limewater cloudy, and porous broken beans tell you (Option A, B, or C). Every guess
 * comes before its result; only the first guess of each case counts. Pure SVG drawing helpers
 * are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|phút|ngày|câu|lát)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|minutes?|min|days?|cases?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    BEAN_GREEN = '#84a973', BEAN_GREEN_DARK = '#4d7c3f',
    BEAN_YELLOW = '#e5b84b', BEAN_YELLOW_DARK = '#a16207',
    BEAN_BROWN = '#7c4a21', BEAN_BROWN_DARK = '#451a03',
    BEAN_CHAR = '#1c1917', BEAN_CHAR_DARK = '#09090b',
    STEEL = '#cbd5e1', CLAY = '#d6d3d1', BAMBOO = '#eab676', ARECA = '#8d5524';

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
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Oval coffee bean with centre crease; state: 'green' | 'yellow' | 'brown' | 'char'. */
  function coffeeBean(cx, cy, rx, ry, opts) {
    opts = opts || {};
    var st = opts.state || 'green';
    var fill = st === 'char' ? BEAN_CHAR : st === 'brown' ? BEAN_BROWN : st === 'yellow' ? BEAN_YELLOW : BEAN_GREEN;
    var dark = st === 'char' ? BEAN_CHAR_DARK : st === 'brown' ? BEAN_BROWN_DARK : st === 'yellow' ? BEAN_YELLOW_DARK : BEAN_GREEN_DARK;
    var crease = st === 'char' ? '#57534e' : dark;
    var s = ellipse(cx, cy, rx, ry, fill, dark, opts.sw || 1.8);
    /* Centre crease curving gently down the oval */
    s += path('M' + r1(cx - rx * 0.08) + ',' + r1(cy - ry * 0.78) +
      ' Q' + r1(cx + rx * 0.24) + ',' + r1(cy - ry * 0.15) + ' ' + r1(cx) + ',' + r1(cy) +
      ' Q' + r1(cx - rx * 0.24) + ',' + r1(cy + ry * 0.18) + ' ' + r1(cx + rx * 0.08) + ',' + r1(cy + ry * 0.78),
      crease, Math.max(1.4, rx * 0.16), ' stroke-linecap="round"');
    if (opts.pores) {
      s += dot(cx - rx * 0.42, cy - ry * 0.25, Math.max(1.4, rx * 0.12), '#d6b492') +
        dot(cx + rx * 0.4, cy - ry * 0.18, Math.max(1.5, rx * 0.13), '#d6b492') +
        dot(cx - rx * 0.35, cy + ry * 0.3, Math.max(1.4, rx * 0.12), '#d6b492') +
        dot(cx + rx * 0.36, cy + ry * 0.28, Math.max(1.3, rx * 0.11), '#d6b492');
    }
    if (opts.holes) {
      s += dot(cx - rx * 0.42, cy - ry * 0.28, Math.max(1.8, rx * 0.16), '#1e293b') +
        dot(cx + rx * 0.4, cy - ry * 0.12, Math.max(1.8, rx * 0.16), '#1e293b') +
        dot(cx - rx * 0.34, cy + ry * 0.34, Math.max(1.8, rx * 0.16), '#1e293b') +
        dot(cx + rx * 0.34, cy + ry * 0.32, Math.max(1.8, rx * 0.16), '#1e293b');
    }
    if (opts.crack) {
      s += path('M' + r1(cx - rx - 4) + ',' + r1(cy - ry * 0.5) + ' L' + r1(cx - rx - 12) + ',' + r1(cy - ry * 0.8) +
        ' M' + r1(cx + rx + 4) + ',' + r1(cy - ry * 0.5) + ' L' + r1(cx + rx + 12) + ',' + r1(cy - ry * 0.8) +
        ' M' + r1(cx + rx + 5) + ',' + r1(cy + ry * 0.15) + ' L' + r1(cx + rx + 14) + ',' + r1(cy + ry * 0.22),
        ORANGE, 2.4, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Roasting pan on a stove with beans inside, optional flame level, steam/smoke, stirring stick, lid. */
  function roastPan(cx, baseY, w, h, opts) {
    opts = opts || {};
    var stoveH = opts.stove === false ? 0 : h * 0.42;
    var panTopY = baseY - h;
    var panBotY = baseY - stoveH;
    var lx = cx - w / 2, rx = cx + w / 2;
    var s = '';
    if (opts.stove !== false) {
      s += rect(cx - w * 0.38, panBotY, w * 0.76, stoveH, CLAY, LINE, 2, 4);
      var fbW = w * 0.4, fbH = stoveH * 0.68;
      s += rect(cx - fbW / 2, baseY - fbH, fbW, fbH, '#44403c', LINE, 1.6, 3);
      if (opts.fire === 'high') {
        s += poly(r1(cx - fbW * 0.44) + ',' + r1(baseY - 2) + ' ' + r1(cx - fbW * 0.18) + ',' + r1(panBotY - 3) + ' ' +
          r1(cx) + ',' + r1(baseY - fbH * 0.58) + ' ' + r1(cx + fbW * 0.18) + ',' + r1(panBotY - 5) + ' ' +
          r1(cx + fbW * 0.44) + ',' + r1(baseY - 2), RED, ORANGE, 1.6) +
          poly(r1(cx - fbW * 0.24) + ',' + r1(baseY - 2) + ' ' + r1(cx) + ',' + r1(panBotY + 3) + ' ' +
            r1(cx + fbW * 0.24) + ',' + r1(baseY - 2), '#fde047', null, 0);
      } else if (opts.fire === 'mid' || opts.fire === 'low') {
        var topF = opts.fire === 'mid' ? baseY - fbH * 0.86 : baseY - fbH * 0.62;
        s += poly(r1(cx - fbW * 0.3) + ',' + r1(baseY - 2) + ' ' + r1(cx) + ',' + r1(topF) + ' ' +
          r1(cx + fbW * 0.3) + ',' + r1(baseY - 2), ORANGE, RED, 1.4);
      }
    }
    /* Pan body */
    s += poly(r1(lx) + ',' + r1(panTopY) + ' ' + r1(rx) + ',' + r1(panTopY) + ' ' +
      r1(cx + w * 0.36) + ',' + r1(panBotY) + ' ' + r1(cx - w * 0.36) + ',' + r1(panBotY), STEEL, LINE, 2.2);
    /* Pan handles */
    s += path('M' + r1(lx - 7) + ',' + r1(panTopY + 3) + ' H' + r1(lx + 2) +
      ' M' + r1(rx - 2) + ',' + r1(panTopY + 3) + ' H' + r1(rx + 7), LINE, 3, ' stroke-linecap="round"');
    /* Coffee beans inside pan */
    var bState = opts.beanState || 'green';
    var amount = opts.amount || 'normal';
    var brx = bState === 'brown' || bState === 'char' ? 7 : 5.5;
    var bry = bState === 'brown' || bState === 'char' ? 5.2 : 4.2;
    var pts = amount === 'few'
      ? [[-0.14, 0.72], [0.02, 0.74], [0.16, 0.72]]
      : amount === 'double'
        ? [[-0.3, 0.7], [-0.15, 0.72], [0, 0.72], [0.15, 0.72], [0.3, 0.7],
          [-0.25, 0.44], [-0.09, 0.42], [0.09, 0.42], [0.25, 0.44],
          [-0.16, 0.18], [0, 0.14], [0.16, 0.18]]
        : [[-0.26, 0.72], [-0.09, 0.74], [0.09, 0.74], [0.26, 0.72],
          [-0.17, 0.48], [0, 0.46], [0.17, 0.48]];
    pts.forEach(function (p) {
      s += coffeeBean(cx + w * p[0], panTopY + (panBotY - panTopY) * p[1], brx, bry, { state: bState, sw: 1.2 });
    });
    if (opts.lid) {
      s += rect(lx - 2, panTopY - 6, w + 4, 6, '#94a3b8', LINE, 1.8, 3) +
        rect(cx - 10, panTopY - 12, 20, 6, LINE, null, 0, 2);
    }
    if (opts.stir) {
      var stCol = opts.stir === 'areca' ? ARECA : BAMBOO;
      s += path('M' + r1(cx + w * 0.06) + ',' + r1(panBotY - 5) + ' L' + r1(cx + w * 0.34) + ',' + r1(panTopY - 22),
        stCol, 4.5, ' stroke-linecap="round"');
    }
    if (opts.steam) {
      [-0.22, 0, 0.22].forEach(function (off) {
        var sx = cx + w * off;
        s += path('M' + r1(sx) + ',' + r1(panTopY - 4) + ' Q' + r1(sx - 5) + ',' + r1(panTopY - 12) + ' ' +
          r1(sx) + ',' + r1(panTopY - 20), SLATE, 2.2, ' stroke-linecap="round"');
      });
    }
    if (opts.smoke) {
      [-0.2, 0.04, 0.24].forEach(function (off) {
        var sx = cx + w * off;
        s += path('M' + r1(sx) + ',' + r1(panTopY - 4) + ' Q' + r1(sx - 7) + ',' + r1(panTopY - 14) + ' ' +
          r1(sx + 3) + ',' + r1(panTopY - 24), '#475569', 3.4, ' stroke-linecap="round"');
      });
    }
    return s;
  }

  /** Round woven bamboo cooling tray (met) with roasted beans and optional fan airflow lines. */
  function bambooTray(cx, cy, rx, ry, opts) {
    opts = opts || {};
    var s = ellipse(cx, cy, rx, ry, '#fef3c7', AMBER, 2.4) +
      ellipse(cx, cy, rx * 0.86, ry * 0.78, '#fde68a', '#d97706', 1.4);
    if (opts.beans !== false) {
      var st = opts.beanState || 'brown';
      [[-0.45, -0.15], [-0.12, -0.25], [0.22, -0.12], [0.48, 0.05], [-0.32, 0.22], [0.05, 0.2], [0.34, 0.26]].forEach(function (p) {
        s += coffeeBean(cx + rx * p[0], cy + ry * p[1], 6, 4.5, { state: st, sw: 1.2 });
      });
    }
    if (opts.fan) {
      var fy = cy - ry - 18;
      s += path('M' + r1(cx - rx * 0.65) + ',' + r1(fy) + ' H' + r1(cx + rx * 0.45) +
        ' M' + r1(cx + rx * 0.34) + ',' + r1(fy - 5) + ' L' + r1(cx + rx * 0.45) + ',' + r1(fy) + ' L' + r1(cx + rx * 0.34) + ',' + r1(fy + 5),
        SURF, 2.6, ' stroke-linecap="round" stroke-linejoin="round"') +
        path('M' + r1(cx - rx * 0.5) + ',' + r1(fy + 9) + ' H' + r1(cx + rx * 0.6) +
          ' M' + r1(cx + rx * 0.49) + ',' + r1(fy + 4) + ' L' + r1(cx + rx * 0.6) + ',' + r1(fy + 9) + ' L' + r1(cx + rx * 0.49) + ',' + r1(fy + 14),
          SURF, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    return s;
  }

  /** Coffee storage bag: optional one-way valve dot near top opening with arrow pointing OUT only, or puffed sides. */
  function coffeeBag(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var s = '';
    /* Top seal crimping */
    s += rect(lx + 4, ty, w - 8, 10, '#d97706', LINE, 1.8, 2);
    if (opts.puffed) {
      var d = 'M' + r1(lx + 4) + ',' + r1(ty + 10) +
        ' Q' + r1(lx - 14) + ',' + r1(ty + h * 0.55) + ' ' + r1(lx + 4) + ',' + r1(baseY) +
        ' H' + r1(lx + w - 4) +
        ' Q' + r1(lx + w + 14) + ',' + r1(ty + h * 0.55) + ' ' + r1(lx + w - 4) + ',' + r1(ty + 10) + ' Z';
      s += '<path d="' + d + '" fill="#fed7aa" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>';
    } else {
      s += rect(lx, ty + 10, w, h - 10, '#fed7aa', LINE, 2, 6);
    }
    /* Small bean emblem in centre of bag */
    s += coffeeBean(cx, ty + h * 0.62, Math.min(10, w * 0.16), Math.min(14, h * 0.16), { state: 'brown', sw: 1.4 });
    /* One-way valve: small round dot near top opening, arrow ONLY pointing out */
    if (opts.valve) {
      var vx = cx, vy = ty + 24;
      s += dot(vx, vy, 5, '#ffffff', LINE) + dot(vx, vy, 2, LINE);
      if (opts.gasOut !== false) {
        s += path('M' + r1(vx + 8) + ',' + r1(vy) + ' H' + r1(lx + w + 24) +
          ' M' + r1(lx + w + 17) + ',' + r1(vy - 6) + ' L' + r1(lx + w + 24) + ',' + r1(vy) + ' L' + r1(lx + w + 17) + ',' + r1(vy + 6),
          BLUE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"');
      }
    }
    return s;
  }

  /** Clear glass beaker / cup with water or limewater and optional floating/sinking beans. */
  function glassCup(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var liqY = ty + h * 0.32;
    var liqCol = opts.cloudy ? '#e2e8f0' : WATER;
    var s = poly(r1(lx) + ',' + r1(ty) + ' ' + r1(lx + w) + ',' + r1(ty) + ' ' +
      r1(lx + w * 0.88) + ',' + r1(baseY) + ' ' + r1(lx + w * 0.12) + ',' + r1(baseY), '#ffffff', LINE, 2);
    s += poly(r1(lx + w * 0.04) + ',' + r1(liqY) + ' ' + r1(lx + w * 0.96) + ',' + r1(liqY) + ' ' +
      r1(lx + w * 0.86) + ',' + r1(baseY - 2) + ' ' + r1(lx + w * 0.14) + ',' + r1(baseY - 2), liqCol, null, 0);
    s += path('M' + r1(lx + w * 0.04) + ',' + r1(liqY) + ' H' + r1(lx + w * 0.96), SURF, 1.8);
    if (opts.sinkBean) {
      s += coffeeBean(cx - 8, baseY - 8, 5.5, 4, { state: 'green', sw: 1.2 }) +
        coffeeBean(cx + 8, baseY - 8, 5.5, 4, { state: 'green', sw: 1.2 });
    }
    if (opts.floatBean) {
      s += coffeeBean(cx - 10, liqY + 1, 7, 5, { state: 'brown', sw: 1.2 }) +
        coffeeBean(cx + 10, liqY + 1, 7, 5, { state: 'brown', sw: 1.2 });
    }
    if (opts.cloudy) {
      s += dot(cx - 10, baseY - 14, 3, '#ffffff', SLATE) +
        dot(cx + 6, baseY - 20, 3.5, '#ffffff', SLATE) +
        dot(cx + 10, baseY - 10, 2.8, '#ffffff', SLATE);
    }
    return s;
  }

  /** Laboratory digital scale holding a sealed heat-proof jar with beans inside. */
  function sealedScale(cx, baseY, w, h, opts) {
    opts = opts || {};
    var panY = baseY - h * 0.3;
    var s = rect(cx - w * 0.48, panY, w * 0.96, h * 0.3, STEEL, LINE, 2, 6) +
      rect(cx - w * 0.28, baseY - h * 0.22, w * 0.56, h * 0.14, '#ffffff', SLATE, 1.4, 3);
    /* Sealed glass jar on top of scale */
    var jw = w * 0.62, jh = h * 0.64;
    var jx = cx - jw / 2, jy = panY - jh;
    s += rect(jx, jy + 10, jw, jh - 10, '#ffffff', LINE, 2, 8) +
      rect(jx + jw * 0.14, jy, jw * 0.72, 10, '#475569', LINE, 1.8, 3);
    var st = opts.beanState || 'green';
    var rx = st === 'brown' ? 7 : 5.5, ry = st === 'brown' ? 5 : 4;
    s += coffeeBean(cx - 10, panY - 10, rx, ry, { state: st, sw: 1.2 }) +
      coffeeBean(cx + 10, panY - 10, rx, ry, { state: st, sw: 1.2 }) +
      coffeeBean(cx, panY - 18, rx, ry, { state: st, sw: 1.2 });
    if (opts.gasInside) {
      s += dot(cx - 10, jy + 22, 3, MIST, SURF) +
        dot(cx + 8, jy + 26, 3, MIST, SURF) +
        dot(cx - 2, jy + 34, 2.5, '#cbd5e1', SLATE);
    }
    return s;
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function roastCasePic(kind) {
    if (kind === 'highFire') {
      return roastPan(100, 158, 120, 88, { fire: 'high', beanState: 'green', amount: 'normal', stir: 'bamboo' });
    }
    if (kind === 'doubleBeans') {
      return roastPan(100, 158, 120, 88, { fire: 'mid', beanState: 'green', amount: 'double', stir: 'bamboo' });
    }
    if (kind === 'dampBeans') {
      return dot(74, 34, 4, WATER, SURF) + dot(100, 28, 4, WATER, SURF) + dot(126, 36, 4, WATER, SURF) +
        roastPan(100, 158, 120, 82, { fire: 'mid', beanState: 'green', amount: 'normal', stir: 'bamboo' });
    }
    if (kind === 'woodSwap') {
      return path('M38,144 L76,42', BAMBOO, 7, ' stroke-linecap="round"') +
        path('M86,94 H114 M107,88 L114,94 L107,100', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        path('M124,144 L162,42', ARECA, 7, ' stroke-linecap="round"');
    }
    if (kind === 'traySwap') {
      return roastPan(64, 154, 78, 68, { fire: 'mid', beanState: 'green', amount: 'normal' }) +
        bambooTray(152, 134, 30, 17, { beans: false });
    }
    /* smallBatch */
    return roastPan(100, 158, 120, 88, { fire: 'mid', beanState: 'green', amount: 'few', stir: 'bamboo' });
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'glassAir') {
      return rect(cx - 11, cy - 8, 22, 16, MIST, SURF, 1.5, 2) +
        dot(cx, cy, 4, WATER, BLUE);
    }
    if (kind === 'newLiquid') {
      return dot(cx - 5, cy + 3, 5, '#fca5a5', RED) + dot(cx + 6, cy - 4, 4, '#fde047', AMBER);
    }
    if (kind === 'steamDrop') {
      return path('M' + (cx - 12) + ',' + (cy - 7) + ' L' + (cx + 12) + ',' + (cy - 10), SLATE, 2.2) +
        dot(cx - 3, cy + 4, 4.5, WATER, SURF) + dot(cx + 6, cy + 6, 3.5, WATER, SURF);
    }
    if (kind === 'brownNew') {
      return coffeeBean(cx, cy, 8, 11, { state: 'brown', sw: 1.4 });
    }
    if (kind === 'stillHot') {
      return path('M' + (cx - 6) + ',' + (cy + 9) + ' Q' + (cx - 10) + ',' + cy + ' ' + (cx - 6) + ',' + (cy - 9) +
        ' M' + (cx + 5) + ',' + (cy + 9) + ' Q' + (cx + 1) + ',' + cy + ' ' + (cx + 5) + ',' + (cy - 9), RED, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'justDry') {
      return coffeeBean(cx - 4, cy + 2, 6, 8, { state: 'green', sw: 1.2 }) +
        path('M' + (cx + 7) + ',' + (cy + 6) + ' V' + (cy - 8), SLATE, 2);
    }
    if (kind === 'floatBean') {
      return rect(cx - 11, cy - 2, 22, 12, WATER, SURF, 1.4, 2) +
        coffeeBean(cx, cy - 4, 8, 5.5, { state: 'brown', sw: 1.2 });
    }
    if (kind === 'oilCoat') {
      return rect(cx - 11, cy - 6, 22, 14, WATER, SURF, 1.4, 2) +
        rect(cx - 9, cy - 4, 18, 4, '#fde047', AMBER, 1.2, 1);
    }
    if (kind === 'waterPush') {
      return rect(cx - 11, cy - 8, 22, 18, '#93c5fd', BLUE, 1.5, 2) +
        path('M' + cx + ',' + (cy + 6) + ' V' + (cy - 4), BLUE, 2.2);
    }
    if (kind === 'notDry') {
      return coffeeBean(cx - 3, cy + 1, 6, 9, { state: 'green', sw: 1.2 }) +
        dot(cx + 8, cy - 5, 3.5, WATER, SURF);
    }
    if (kind === 'charBean') {
      return coffeeBean(cx, cy + 1, 8, 10, { state: 'char', sw: 1.4 }) +
        path('M' + (cx + 9) + ',' + (cy - 2) + ' Q' + (cx + 6) + ',' + (cy - 8) + ' ' + (cx + 10) + ',' + (cy - 12), '#475569', 2);
    }
    if (kind === 'bestRoast') {
      return coffeeBean(cx - 3, cy + 2, 7, 9, { state: 'brown', sw: 1.4 }) +
        path('M' + (cx + 7) + ',' + (cy - 2) + ' Q' + (cx + 11) + ',' + (cy - 7) + ' ' + (cx + 8) + ',' + (cy - 11), AMBER, 2);
    }
    if (kind === 'limeSteam') {
      return rect(cx - 10, cy - 4, 20, 14, WATER, SURF, 1.4, 2) +
        path('M' + cx + ',' + (cy - 6) + ' V' + (cy - 12), SLATE, 2);
    }
    if (kind === 'limeCloud') {
      return rect(cx - 10, cy - 4, 20, 14, '#e2e8f0', LINE, 1.5, 2) +
        dot(cx - 4, cy + 3, 2.5, '#ffffff', SLATE) + dot(cx + 4, cy + 1, 2.8, '#ffffff', SLATE);
    }
    if (kind === 'limeAir') {
      return rect(cx - 10, cy - 6, 20, 14, '#ffffff', SLATE, 1.4, 2) +
        path('M' + (cx - 12) + ',' + cy + ' H' + (cx - 2), BLUE, 2);
    }
    if (kind === 'bugHole') {
      return coffeeBean(cx - 2, cy, 7, 9, { state: 'brown', sw: 1.2 }) +
        dot(cx + 8, cy - 6, 3, RED);
    }
    if (kind === 'saltMelt') {
      return rect(cx - 8, cy - 4, 7, 7, '#ffffff', SLATE, 1.4, 1) +
        rect(cx + 1, cy + 1, 7, 7, '#ffffff', SLATE, 1.4, 1);
    }
    /* poreGas */
    return coffeeBean(cx, cy + 1, 8, 10, { state: 'brown', pores: true, sw: 1.4 });
  }

  /* ---------- Game 1: Beans brown faster or slower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var ROAST_OPTS = [
    q('Nâu nhanh hơn', 'Browns faster'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Nâu chậm hơn', 'Browns slower')
  ];
  var ROAST_SHORT = [
    q('Nhanh hơn', 'Faster'),
    q('Không đổi', 'Unchanged'),
    q('Chậm hơn', 'Slower')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'roast', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: ROAST_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var ROAST_CASES = [
    s1Case('r1', 'highFire', 'Tăng lửa bếp', 'Higher flame', 0,
      q('Giả sử tăng lửa to hơn để chảo nóng hơn hẳn mẻ mẫu. Hạt nâu nhanh hay chậm hơn?',
        'Suppose you turn the flame higher so the pan gets much hotter than the baseline. Do beans brown faster or slower?'),
      q('Chảo nóng hơn truyền nhiệt nhanh hơn, hạt sớm đạt mức hoá nâu nên nâu nhanh hơn.',
        'A hotter pan passes heat faster, so beans reach browning temperature sooner and brown faster.')),
    s1Case('r2', 'doubleBeans', 'Gấp đôi hạt', 'Double beans', 2,
      q('Giả sử cho gấp đôi lượng hạt xanh vào chảo nhưng giữ nguyên lửa vừa. Hạt nâu nhanh hay chậm hơn?',
        'Suppose you pour in twice as many green beans while keeping the same medium flame. Do they brown faster or slower?'),
      q('Cùng ngọn lửa phải làm nóng lượng hạt gấp đôi nên mỗi hạt nóng lên chậm hơn và nâu chậm hơn.',
        'The same flame must warm twice as many beans, so each bean heats up and browns more slowly.')),
    s1Case('r3', 'dampBeans', 'Hạt còn ẩm', 'Damp beans', 2,
      q('Giả sử dùng mẻ hạt còn ẩm vì mới bị mưa, giữ nguyên lửa và lượng hạt. Hạt nâu nhanh hay chậm hơn?',
        'Suppose the beans are still damp after rain, with the same flame and batch size. Do they brown faster or slower?'),
      q('Phải tốn thêm nhiệt làm bay hết lượng nước dư trước khi hạt nóng lên cao nên hạt nâu chậm hơn.',
        'Extra heat goes into evaporating the extra water before beans get hot enough, so they brown slower.')),
    s1Case('r4', 'woodSwap', 'Đổi gỗ đũa', 'Swap stick', 1,
      q('Giả sử đổi cây đũa đảo từ gỗ tre sang gỗ cau cùng cỡ, cách đảo và lửa giữ nguyên. Hạt nâu thế nào?',
        'Suppose you swap a bamboo stirring stick for an areca-wood one of the same size, same flame and stirring. How fast do beans brown?'),
      q('Hai cây đũa gỗ cùng cỡ đảo đều như nhau, không đổi nhiệt vào hạt nên tốc độ nâu gần như không đổi.',
        'Both wooden sticks stir the same way without changing heat into the beans, so browning speed stays nearly unchanged.')),
    s1Case('r5', 'traySwap', 'Đổi cái mẹt', 'Swap tray', 1,
      q('Giả sử đổi cái mẹt sẽ đựng hạt sau khi rang, còn lúc đang rang mọi thứ y như cũ. Hạt nâu thế nào?',
        'Suppose you switch the bamboo tray waiting for after roasting, while everything during roasting stays the same. How fast do beans brown?'),
      q('Cái mẹt chỉ dùng sau khi rang xong, không tác động gì tới hạt trong chảo nên tốc độ nâu gần như không đổi.',
        'The tray is only used after roasting ends and does not affect beans in the pan, so browning stays nearly unchanged.')),
    s1Case('r6', 'smallBatch', 'Ít hạt hơn', 'Fewer beans', 0,
      q('Giả sử rang ít hạt hơn hẳn mẻ mẫu mà giữ nguyên mức lửa vừa. Hạt nâu nhanh hay chậm hơn?',
        'Suppose you roast far fewer beans than the baseline over the same medium flame. Do they brown faster or slower?'),
      q('Cùng ngọn lửa chỉ phải làm nóng ít hạt hơn nên hạt mau nóng tới mức hoá nâu và nâu nhanh hơn.',
        'The same flame heats far fewer beans, so they reach browning temperature sooner and brown faster.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['glassAir', 'Kính tự sinh nước', 'Glass makes water'],
      ['newLiquid', 'Chất lỏng mới sinh', 'Brand new liquid'],
      ['steamDrop', 'Nước cũ bay hơi ra', 'Water only condensed']
    ], 2,
      q('Đầu mẻ rang, hơi bốc từ hạt gặp tấm kính lạnh đọng thành giọt nước trong. Dấu này nói gì?',
        'Early in roasting, vapour rising from beans hits cold glass and condenses into clear water drops. What does this clue tell you?'),
      q('Đó là nước vốn có trong hạt xanh bay hơi rồi ngưng tụ lại, chưa phải chất mới.',
        'That is water already inside the green beans evaporating and condensing back, not a new substance.')),
    s2Case('s2', [
      ['brownNew', 'Có chất nâu mới', 'New brown substance'],
      ['stillHot', 'Hạt vẫn còn nóng', 'Beans are still hot'],
      ['justDry', 'Hạt chỉ bị khô đi', 'Beans merely dried']
    ], 0,
      q('Hạt rang xong để nguội hẳn tới hôm sau vẫn nâu, không trở lại xanh. Dấu này nói gì?',
        'Roasted beans cooled completely until the next day stay brown and never turn green again. What does this clue tell you?'),
      q('Phản ứng lúc rang đã tạo chất màu nâu mới, nên để nguội hạt không tự quay lại chất cũ.',
        'Roasting reactions formed a new brown substance, so cooling does not turn the beans back.')),
    s2Case('s3', [
      ['floatBean', 'Hạt phồng, nhẹ xốp', 'Puffed, light bean'],
      ['oilCoat', 'Mỡ dính nâng hạt', 'Grease lifts bean'],
      ['waterPush', 'Nước đặc hơn trước', 'Water got thicker']
    ], 0,
      q('Hạt lúc xanh thả vào nước thì chìm nghỉm, còn hạt đã rang thả vào nước lại nổi. Dấu này nói gì?',
        'Green beans sink straight down in water, whereas roasted beans float on the surface. What does this clue tell you?'),
      q('Rang xong hạt vừa mất khối lượng vừa phồng xốp nên nhẹ hơn so với thể tích và nổi trên nước.',
        'Roasted beans get lighter while swelling porous, so they weigh less for their size and float.')),
    s2Case('s4', [
      ['notDry', 'Hạt chưa khô nước', 'Beans are still wet'],
      ['charBean', 'Rang quá, hoá than', 'Over-roasted, charred'],
      ['bestRoast', 'Đạt độ thơm vừa ý', 'Ideal fragrant roast']
    ], 1,
      q('Trong mẻ rang có nhiều hạt đen bóng, bốc khói và có mùi khét nồng. Dấu này nói gì?',
        'Many beans in a batch look glossy black, smoke heavily, and smell sharply burnt. What does this clue tell you?'),
      q('Mẻ đã bị rang quá lửa nên một phần hạt hoá thành than đen, khét và đắng.',
        'The batch was over-roasted, turning part of the beans into black, burnt, bitter char.')),
    s2Case('s5', [
      ['limeSteam', 'Chỉ là hơi nước', 'Only water vapour'],
      ['limeCloud', 'Hạt nhả khí CO₂', 'Beans emit CO₂ gas'],
      ['limeAir', 'Hạt hút không khí', 'Beans pull air in']
    ], 1,
      q('Ống dẫn khí từ hũ hạt mới rang sang cốc nước vôi trong làm nước vẩn đục. Dấu này nói gì?',
        'A tube carrying gas from a jar of freshly roasted beans into clear limewater turns it cloudy. What does this clue tell you?'),
      q('Nước vôi trong vẩn đục cho thấy hạt mới rang đang tiếp tục nhả khí carbon dioxide.',
        'Cloudy limewater shows the freshly roasted beans are still releasing carbon dioxide gas.')),
    s2Case('s6', [
      ['bugHole', 'Sâu nhỏ đã đục hạt', 'Tiny bugs bored it'],
      ['saltMelt', 'Muối trong hạt tan', 'Salt melted inside'],
      ['poreGas', 'Hơi, khí thoát ra', 'Steam & gas escaped']
    ], 2,
      q('Bẻ đôi hạt cà phê đã rang thấy bên trong có vô số lỗ nhỏ li ti. Dấu này nói gì?',
        'Snapping a roasted coffee bean open reveals countless tiny pores inside. What does this clue tell you?'),
      q('Hơi nước và khí ép căng rồi thoát ra từ bên trong đã để lại vô số lỗ rỗng làm hạt xốp giòn.',
        'Pressurised steam and gas escaping from inside left countless tiny pores that make the bean airy and crisp.'))
  ];

  var GAMES = [
    {
      id: 'roast', task: 'c8cf-t1',
      name: q('Hạt nâu nhanh hay chậm?', 'Beans brown faster or slower?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi một thứ so với mẻ mẫu: chảo lửa vừa, 1 kg hạt xanh khô, đảo đều. Con đoán hạt nâu nhanh hay chậm hơn.',
        'Every case is a made-up model changing one thing from a baseline batch: medium flame, 1 kg dry green beans, stirred evenly. Predict how fast they brown.'),
      cases: ROAST_CASES
    },
    {
      id: 'sign', task: 'c8cf-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu quanh hạt cà phê lúc rang và sau khi rang rồi chọn một trong ba ý A, B, C.',
        'Read each observation during and after coffee roasting, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawRoast(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += roastCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'faster' : c.answer === 1 ? 'same' : 'slower';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 84 : 28;
      var barCol = c.answer === 0 ? RED : c.answer === 1 ? SLATE : GREEN;
      var bState = c.answer === 0 ? 'brown' : c.answer === 1 ? 'yellow' : 'green';
      var brx = bState === 'brown' ? 14 : 11, bry = bState === 'brown' ? 19 : 15;
      s += '<g class="found" data-state="' + st + '">';
      s += coffeeBean(278, 70, brx, bry, { state: bState }) +
        coffeeBean(322, 70, brx, bry, { state: bState });
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="speed-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nâu ra sao?', 'How fast?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = ROAST_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'roast' ? drawRoast(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-coffee-roast-w', '.c8cf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8cf .wk-seg{flex-wrap:wrap}.c8cf .wk-seg button{min-height:46px;min-width:48px}.c8cf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8cf'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'roast' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, ROAST_CASES: ROAST_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      coffeeBean: coffeeBean, roastPan: roastPan, bambooTray: bambooTray,
      coffeeBag: coffeeBag, glassCup: glassCup, sealedScale: sealedScale,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-coffee-roast/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
