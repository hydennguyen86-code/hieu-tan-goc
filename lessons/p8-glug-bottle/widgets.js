/* Widget for p8-glug-bottle: (1) change one thing on an assumed inverted 5 L rigid jug
 * (mouth sealed by water, no air vent) and predict whether the jug empties faster,
 * in almost the same time, or slower;
 * (2) read a pouring clue and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|N\/m³|mL|m|lít|giây|phút|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kPa|Pa|N\/m³|mL|m|L|s|min|minute|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', GREY = '#cbd5e1',
    BLUE = '#1d4ed8', WATER = '#38bdf8', WATER_DEEP = '#0284c7', AIR = '#f8fafc',
    RED = '#dc2626', ORANGE = '#ea580c', GREEN = '#15803d',
    HONEY = '#f59e0b', HONEY_EDGE = '#b45309', JUG_ALT = '#ccfbf1', TEAL = '#0f766e';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function shape(d, fill, stroke, w, more) {
    return '<path d="' + d + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + (more || '') + '/>';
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

  /** Upside-down jug centred at cx, top (jug base) at topY, narrow mouth pointing down.
   *  Air pocket sits at the top, liquid sits in the lower half and neck.
   *  opts: { w, bodyH, shoulderH, neckH, neckW, airFrac, fillLiq, fillAir, stroke,
   *          vent, ventPlug, noBottom, dented, bubbles, stream, airArrow, label,
   *          swirl, paperAtVent, neutral, cls } */
  function jug(cx, topY, opts) {
    opts = opts || {};
    var w = opts.w || 84;
    var bodyH = opts.bodyH || 66;
    var shH = opts.shoulderH || 14;
    var neckH = opts.neckH || 14;
    var nw = opts.neckW || 24;
    var airFrac = opts.airFrac != null ? opts.airFrac : 0.38;
    var neutral = !!opts.neutral;
    var liqFill = opts.fillLiq || (neutral ? '#cbd5e1' : WATER);
    var liqEdge = opts.liqEdge || (neutral ? '#64748b' : WATER_DEEP);
    var airFill = opts.fillAir || AIR;
    var wallCol = opts.stroke || (neutral ? '#475569' : INK);
    var xL = cx - w / 2, xR = cx + w / 2;
    var ySh = topY + bodyH;
    var yNeckTop = ySh + shH;
    var yMouth = yNeckTop + neckH;
    var waterY = topY + bodyH * airFrac;
    var nxL = cx - nw / 2, nxR = cx + nw / 2;
    var dent = opts.dented ? 10 : 0;
    var s = '<g class="jug' + (opts.cls ? ' ' + opts.cls : '') + '" data-nw="' + nw + '">';

    /* Full interior background (air pocket) */
    var bodyPath;
    if (opts.dented) {
      bodyPath = 'M' + r1(xL) + ',' + r1(topY) +
        ' H' + r1(xR) +
        ' Q' + r1(xR - dent) + ',' + r1(topY + bodyH * 0.5) + ' ' + r1(xR) + ',' + r1(ySh) +
        ' L' + r1(nxR) + ',' + r1(yNeckTop) +
        ' V' + r1(yMouth) + ' H' + r1(nxL) +
        ' V' + r1(yNeckTop) + ' L' + r1(xL) + ',' + r1(ySh) +
        ' Q' + r1(xL + dent) + ',' + r1(topY + bodyH * 0.5) + ' ' + r1(xL) + ',' + r1(topY) + ' Z';
    } else {
      bodyPath = 'M' + r1(xL) + ',' + r1(topY) +
        ' H' + r1(xR) + ' V' + r1(ySh) +
        ' L' + r1(nxR) + ',' + r1(yNeckTop) +
        ' V' + r1(yMouth) + ' H' + r1(nxL) +
        ' V' + r1(yNeckTop) + ' L' + r1(xL) + ',' + r1(ySh) + ' Z';
    }
    s += shape(bodyPath, airFill, null);

    /* Water region (below waterY down to mouth) */
    var wLeft = opts.dented ? xL + dent * 0.45 : xL;
    var wRight = opts.dented ? xR - dent * 0.45 : xR;
    var waterPath = 'M' + r1(wLeft) + ',' + r1(waterY) +
      ' H' + r1(wRight) +
      (opts.dented ? ' Q' + r1(xR - dent * 0.3) + ',' + r1((waterY + ySh) / 2) + ' ' + r1(xR) + ',' + r1(ySh) : ' V' + r1(ySh)) +
      ' L' + r1(nxR) + ',' + r1(yNeckTop) +
      ' V' + r1(yMouth) + ' H' + r1(nxL) +
      ' V' + r1(yNeckTop) + ' L' + r1(xL) + ',' + r1(ySh) +
      (opts.dented ? ' Q' + r1(xL + dent * 0.3) + ',' + r1((waterY + ySh) / 2) + ' ' + r1(wLeft) + ',' + r1(waterY) : ' V' + r1(waterY)) + ' Z';
    s += shape(waterPath, liqFill, null);
    s += path('M' + r1(wLeft) + ',' + r1(waterY) + ' H' + r1(wRight), liqEdge, 2);

    /* Swirl vortex hollow core */
    if (opts.swirl) {
      var vxTop = cx, vxW = Math.max(5, nw * 0.24);
      s += poly(
        r1(vxTop - vxW * 1.4) + ',' + r1(waterY - 1) + ' ' +
        r1(vxTop + vxW * 1.4) + ',' + r1(waterY - 1) + ' ' +
        r1(vxTop + vxW * 0.7) + ',' + r1(yMouth) + ' ' +
        r1(vxTop - vxW * 0.7) + ',' + r1(yMouth),
        airFill, liqEdge, 1.4
      );
    }

    /* Jug outline (open at mouth, optionally open at top or vented) */
    var outD;
    if (opts.noBottom) {
      outD = 'M' + r1(xL) + ',' + r1(topY) + ' V' + r1(ySh) +
        ' L' + r1(nxL) + ',' + r1(yNeckTop) + ' V' + r1(yMouth) +
        ' M' + r1(nxR) + ',' + r1(yMouth) + ' V' + r1(yNeckTop) +
        ' L' + r1(xR) + ',' + r1(ySh) + ' V' + r1(topY);
    } else if (opts.vent) {
      var vx = opts.ventX || (cx + w * 0.22);
      outD = 'M' + r1(vx - 6) + ',' + r1(topY) + ' H' + r1(xL) + ' V' + r1(ySh) +
        ' L' + r1(nxL) + ',' + r1(yNeckTop) + ' V' + r1(yMouth) +
        ' M' + r1(nxR) + ',' + r1(yMouth) + ' V' + r1(yNeckTop) +
        ' L' + r1(xR) + ',' + r1(ySh) + ' V' + r1(topY) + ' H' + r1(vx + 6);
    } else if (opts.dented) {
      outD = 'M' + r1(nxL) + ',' + r1(yMouth) + ' V' + r1(yNeckTop) +
        ' L' + r1(xL) + ',' + r1(ySh) +
        ' Q' + r1(xL + dent) + ',' + r1(topY + bodyH * 0.5) + ' ' + r1(xL) + ',' + r1(topY) +
        ' H' + r1(xR) +
        ' Q' + r1(xR - dent) + ',' + r1(topY + bodyH * 0.5) + ' ' + r1(xR) + ',' + r1(ySh) +
        ' L' + r1(nxR) + ',' + r1(yNeckTop) + ' V' + r1(yMouth);
    } else {
      outD = 'M' + r1(nxL) + ',' + r1(yMouth) + ' V' + r1(yNeckTop) +
        ' L' + r1(xL) + ',' + r1(ySh) + ' V' + r1(topY) +
        ' H' + r1(xR) + ' V' + r1(ySh) +
        ' L' + r1(nxR) + ',' + r1(yNeckTop) + ' V' + r1(yMouth);
    }
    s += path(outD, wallCol, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');

    /* Vent plug (finger or red stopper) */
    if (opts.vent && opts.ventPlug) {
      var vpx = opts.ventX || (cx + w * 0.22);
      s += rect(vpx - 9, topY - 12, 18, 12, '#fca5a5', RED, 2, 5, ' class="vent-plug"');
    }

    /* Paper strip pulled onto vent */
    if (opts.paperAtVent) {
      var pvx = opts.ventX || (cx + w * 0.22);
      s += shape('M' + r1(pvx - 16) + ',' + r1(topY - 3) + ' Q' + r1(pvx) + ',' + r1(topY + 2) + ' ' + r1(pvx + 14) + ',' + r1(topY - 9),
        '#fef08a', ORANGE, 2.4);
    }

    /* Decorative side label (Game 1 s4) */
    if (opts.label) {
      s += rect(cx - w * 0.34, topY + bodyH * 0.34, w * 0.68, 22, '#fef08a', '#ca8a04', 1.8, 4, ' class="jug-label"');
      s += path('M' + r1(cx - w * 0.22) + ',' + r1(topY + bodyH * 0.34 + 8) + ' H' + r1(cx + w * 0.22) +
        ' M' + r1(cx - w * 0.16) + ',' + r1(topY + bodyH * 0.34 + 15) + ' H' + r1(cx + w * 0.16), '#854d0e', 2);
    }

    /* Rising air bubbles inside the liquid */
    if (opts.bubbles) {
      s += dot(cx - 2, yNeckTop - 3, 6.5, '#ffffff', ORANGE, ' stroke-width="2" class="bubble"');
      s += dot(cx + 7, (waterY + ySh) * 0.54, 7.5, '#ffffff', ORANGE, ' stroke-width="2" class="bubble"');
      s += dot(cx - 8, waterY + 12, 5.5, '#ffffff', ORANGE, ' stroke-width="1.8" class="bubble"');
    }

    /* Outgoing liquid stream below mouth */
    if (opts.stream === 'smooth') {
      s += rect(cx - nw * 0.34, yMouth, nw * 0.68, 24, liqFill, liqEdge, 1.5, 4, ' class="stream-smooth"');
      if (!neutral) s += KL.svg.arrow(cx, yMouth + 4, cx, yMouth + 22, BLUE, 3.4);
    } else if (opts.stream === 'glug') {
      s += ell(cx - 3, yMouth + 9, nw * 0.32, 6, liqFill, liqEdge, 1.5, ' class="stream-glug"');
      s += ell(cx + 5, yMouth + 21, nw * 0.28, 5, liqFill, liqEdge, 1.5);
      s += dot(cx - 12, yMouth + 18, 3, liqFill, liqEdge);
      s += dot(cx + 14, yMouth + 14, 2.8, liqFill, liqEdge);
    } else if (opts.stream === 'pause') {
      s += shape('M' + r1(nxL) + ',' + r1(yMouth) + ' Q' + r1(cx) + ',' + r1(yMouth + 8) + ' ' + r1(nxR) + ',' + r1(yMouth) + ' Z',
        liqFill, liqEdge, 1.8);
    }

    /* Incoming air arrows (orange — clearly different from blue water arrows) */
    if (opts.airArrow === 'mouth') {
      s += KL.svg.arrow(cx + nw * 0.2, yMouth + 20, cx + nw * 0.1, yNeckTop - 2, ORANGE, 3.4);
    } else if (opts.airArrow === 'top') {
      var ax = opts.vent ? (opts.ventX || (cx + w * 0.22)) : cx;
      s += KL.svg.arrow(ax, topY - 20, ax, topY + 12, ORANGE, 3.6);
    } else if (opts.airArrow === 'hold') {
      s += KL.svg.arrow(cx - 14, yMouth + 22, cx - 14, yMouth + 4, ORANGE, 3.4);
      s += KL.svg.arrow(cx + 14, yMouth + 22, cx + 14, yMouth + 4, ORANGE, 3.4);
    }

    s += '</g>';
    return s;
  }

  /** Tilted offset-mouth jug with a genuinely HORIZONTAL water surface inside.
   *  mouthTop=true: mouth sits on the upper side of the tilted jug (smooth pour).
   *  mouthTop=false: mouth sits on the lower side of the tilted jug (water seals mouth). */
  function tiltedJug(cx, cy, opts) {
    opts = opts || {};
    var mouthTop = opts.mouthTop !== false;
    var s = '<g class="tilted-jug" data-top="' + (mouthTop ? '1' : '0') + '">';
    if (mouthTop) {
      /* Tilted right ~30 deg, mouth on upper-right shoulder */
      var body = 'M' + r1(cx - 56) + ',' + r1(cy - 18) +
        ' L' + r1(cx + 8) + ',' + r1(cy - 44) +
        ' L' + r1(cx + 20) + ',' + r1(cy - 34) +
        ' L' + r1(cx + 38) + ',' + r1(cy - 40) +
        ' L' + r1(cx + 46) + ',' + r1(cy - 20) +
        ' L' + r1(cx + 28) + ',' + r1(cy - 14) +
        ' L' + r1(cx + 34) + ',' + r1(cy + 14) +
        ' L' + r1(cx - 32) + ',' + r1(cy + 40) + ' Z';
      s += shape(body, AIR, null);
      /* Horizontal water surface at y = cy - 16 */
      var wat = 'M' + r1(cx - 54) + ',' + r1(cy - 14) +
        ' H' + r1(cx + 43) +
        ' L' + r1(cx + 46) + ',' + r1(cy - 20) +
        ' L' + r1(cx + 28) + ',' + r1(cy - 14) +
        ' L' + r1(cx + 34) + ',' + r1(cy + 14) +
        ' L' + r1(cx - 32) + ',' + r1(cy + 40) + ' Z';
      /* Simpler clean horizontal water polygon inside body below y = cy - 14 */
      var watClean = poly(
        r1(cx - 53) + ',' + r1(cy - 10) + ' ' +
        r1(cx + 39) + ',' + r1(cy - 10) + ' ' +
        r1(cx + 34) + ',' + r1(cy + 14) + ' ' +
        r1(cx - 32) + ',' + r1(cy + 40),
        WATER, null
      );
      s += watClean;
      s += path('M' + r1(cx - 53) + ',' + r1(cy - 10) + ' H' + r1(cx + 39), WATER_DEEP, 2);
      s += shape(body, 'none', INK, 2.5, ' stroke-linejoin="round"');
      /* Smooth blue stream from lower half of mouth + orange air arrow into upper half */
      s += shape('M' + r1(cx + 42) + ',' + r1(cy - 22) + ' Q' + r1(cx + 62) + ',' + r1(cy - 8) + ' ' + r1(cx + 64) + ',' + r1(cy + 34),
        'none', WATER_DEEP, 6, ' stroke-linecap="round"');
      s += KL.svg.arrow(cx + 56, cy - 42, cx + 28, cy - 30, ORANGE, 3.4);
    } else {
      /* Tilted right ~30 deg, mouth on lower-right corner (flooded by water) */
      var bodyLow = 'M' + r1(cx - 54) + ',' + r1(cy - 24) +
        ' L' + r1(cx + 14) + ',' + r1(cy - 44) +
        ' L' + r1(cx + 34) + ',' + r1(cy + 8) +
        ' L' + r1(cx + 50) + ',' + r1(cy + 2) +
        ' L' + r1(cx + 56) + ',' + r1(cy + 20) +
        ' L' + r1(cx + 34) + ',' + r1(cy + 28) +
        ' L' + r1(cx - 28) + ',' + r1(cy + 44) + ' Z';
      s += shape(bodyLow, AIR, null);
      /* Horizontal water surface at y = cy - 6 completely covers lower mouth */
      s += poly(
        r1(cx - 46) + ',' + r1(cy - 6) + ' ' +
        r1(cx + 28) + ',' + r1(cy - 6) + ' ' +
        r1(cx + 34) + ',' + r1(cy + 8) + ' ' +
        r1(cx + 50) + ',' + r1(cy + 2) + ' ' +
        r1(cx + 56) + ',' + r1(cy + 20) + ' ' +
        r1(cx + 34) + ',' + r1(cy + 28) + ' ' +
        r1(cx - 28) + ',' + r1(cy + 44),
        WATER, null
      );
      s += path('M' + r1(cx - 46) + ',' + r1(cy - 6) + ' H' + r1(cx + 28), WATER_DEEP, 2);
      s += shape(bodyLow, 'none', INK, 2.5, ' stroke-linejoin="round"');
      /* Jerky glug blobs */
      s += ell(cx + 62, cy + 24, 6, 4.5, WATER, WATER_DEEP, 1.5);
      s += dot(cx + 70, cy + 36, 4.5, WATER, WATER_DEEP);
      s += dot(cx + 26, cy + 12, 5.5, '#ffffff', ORANGE, ' stroke-width="1.8"');
    }
    s += '</g>';
    return s;
  }

  /** Inverted 20 L water dispenser jug sitting in a tray below (used in d4 & a2). */
  function cooler(cx, trayY, opts) {
    opts = opts || {};
    var s = '<g class="cooler">';
    /* Dispenser tray below */
    var waterTop = opts.overflow ? trayY - 2 : (opts.lowTray ? trayY + 12 : trayY + 6);
    s += rect(cx - 56, trayY, 112, 30, '#e2e8f0', INK, 2.2, 4);
    s += rect(cx - 54, waterTop, 108, trayY + 29 - waterTop, WATER, WATER_DEEP, 1.5, 2);
    /* Overflow spills if cracked */
    if (opts.overflow) {
      s += path('M' + r1(cx - 58) + ',' + r1(trayY + 2) + ' Q' + r1(cx - 66) + ',' + r1(trayY + 14) + ' ' + r1(cx - 64) + ',' + r1(trayY + 30), WATER_DEEP, 4, ' stroke-linecap="round"');
      s += path('M' + r1(cx + 58) + ',' + r1(trayY + 2) + ' Q' + r1(cx + 66) + ',' + r1(trayY + 14) + ' ' + r1(cx + 64) + ',' + r1(trayY + 30), WATER_DEEP, 4, ' stroke-linecap="round"');
    }
    /* Tap on right side of tray */
    if (opts.tap) {
      s += path('M' + r1(cx + 56) + ',' + r1(trayY + 16) + ' H' + r1(cx + 76) + ' V' + r1(trayY + 24), LINE, 4, ' stroke-linecap="round"');
      if (opts.pouring) {
        s += path('M' + r1(cx + 76) + ',' + r1(trayY + 26) + ' V' + r1(trayY + 40), WATER_DEEP, 4, ' stroke-linecap="round"');
      }
    }
    /* Inverted 20 L jug above tray */
    s += jug(cx, trayY - 82, {
      w: 68, bodyH: 58, shoulderH: 12, neckH: 18, neckW: 20, airFrac: 0.34,
      bubbles: !!opts.bubbles, stream: 'none'
    });
    /* Crack near top of jug (for a2) */
    if (opts.crack) {
      s += path('M' + r1(cx + 14) + ',' + r1(trayY - 84) + ' L' + r1(cx + 20) + ',' + r1(trayY - 74) + ' L' + r1(cx + 16) + ',' + r1(trayY - 64), RED, 3, ' stroke-linecap="round"');
      if (opts.airArrow) {
        s += KL.svg.arrow(cx + 38, trayY - 96, cx + 22, trayY - 78, ORANGE, 3.2);
      }
    }
    s += '</g>';
    return s;
  }

  /** Funnel sitting in a bottle neck (for Game 2 d5). */
  function funnelBottle(cx, botY, opts) {
    opts = opts || {};
    var lifted = !!opts.lifted;
    var s = '<g class="funnel-bottle">';
    /* Lower bottle */
    s += shape(
      'M' + r1(cx - 12) + ',' + r1(botY - 68) + ' V' + r1(botY - 54) +
      ' L' + r1(cx - 38) + ',' + r1(botY - 40) + ' V' + r1(botY) +
      ' H' + r1(cx + 38) + ' V' + r1(botY - 40) +
      ' L' + r1(cx + 12) + ',' + r1(botY - 54) + ' V' + r1(botY - 68),
      AIR, INK, 2.4
    );
    if (lifted) {
      /* Water flowing into lower bottle */
      s += rect(cx - 36, botY - 24, 72, 22, WATER, WATER_DEEP, 1.5, 2);
      s += path('M' + r1(cx) + ',' + r1(botY - 64) + ' V' + r1(botY - 24), WATER_DEEP, 4);
      /* Escaping air arrows around lifted funnel */
      s += KL.svg.arrow(cx - 16, botY - 56, cx - 22, botY - 76, ORANGE, 3);
      s += KL.svg.arrow(cx + 16, botY - 56, cx + 22, botY - 76, ORANGE, 3);
    }
    /* Funnel cone (slightly higher if lifted) */
    var fy = lifted ? botY - 124 : botY - 114;
    s += poly(
      r1(cx - 36) + ',' + r1(fy) + ' ' + r1(cx + 36) + ',' + r1(fy) + ' ' +
      r1(cx + 8) + ',' + r1(fy + 38) + ' ' + r1(cx - 8) + ',' + r1(fy + 38),
      WATER, INK, 2.2
    );
    s += rect(cx - 6, fy + 38, 12, 16, WATER, INK, 2, 0);
    s += '</g>';
    return s;
  }

  /* ---------- Game 1: Does water drain faster or slower? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var CHANGE_OPTS = [
    q('Nhanh cạn hơn', 'Empties faster'),
    q('Gần như không đổi', 'Almost unchanged'),
    q('Lâu cạn hơn', 'Takes longer')
  ];
  var CHANGE_RES = [
    q('nhanh cạn hơn', 'empties faster'),
    q('gần như không đổi', 'almost unchanged'),
    q('lâu cạn hơn', 'takes longer')
  ];
  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'addVent', answer: 0, opts: CHANGE_OPTS,
      tag: q('mở thêm lỗ khí trên cao', 'open air vent on top'),
      ask: q('So với can mẫu giả sử (can cứng 5 lít, dốc ngược, miệng bịt kín nước, không lỗ khí), người ta mở thêm một lỗ khí ở phần can đang nằm trên cao. Thời gian để can cạn nước sẽ thế nào?',
        'Compared with the assumed jug (rigid 5 L, inverted, mouth sealed by water, no vent), an air vent is opened at the upper end. How does the time to empty change?'),
      why: q('Lỗ ở trên cao cho không khí đi vào liên tục, không phải chờ chen qua miệng can nên nước xả cạn nhanh hơn.',
        'An upper hole lets air stream in steadily without crowding the spout, so the jug drains much faster.')
    },
    {
      id: 's2', game: 'change', kind: 'narrowMouth', answer: 2, opts: CHANGE_OPTS,
      tag: q('lắp đầu nối miệng hẹp', 'narrower mouth adapter'),
      ask: q('Lắp thêm đầu nối làm miệng can mẫu hẹp lại rõ rệt, vẫn dốc ngược và không có lỗ khí. Thời gian để can cạn nước sẽ thế nào?',
        'Fit an adapter that makes the jug mouth noticeably narrower, still inverted with no vent. How does the time to empty change?'),
      why: q('Miệng càng hẹp thì cả dòng nước ra lẫn bọt khí chui vào đều bị cản nhiều hơn, nên can lâu cạn hơn.',
        'A narrower mouth restricts both leaving water and entering air bubbles, so the jug takes longer to empty.')
    },
    {
      id: 's3', game: 'change', kind: 'thickHoney', answer: 2, opts: CHANGE_OPTS,
      tag: q('thay bằng mật ong đặc', 'replace with thick honey'),
      ask: q('Thay nước trong can mẫu bằng cùng thể tích mật ong đặc rồi dốc ngược như cũ. Thời gian để can cạn sẽ thế nào?',
        'Replace the water in the jug with an equal volume of thick honey and invert it the same way. How does the time to empty change?'),
      why: q('Mật ong đặc chảy chậm hơn nước rất nhiều và bọt khí cũng khó nổi qua lớp mật đặc, nên can lâu cạn hơn hẳn.',
        'Thick honey pours far more slowly than water and bubbles struggle to rise through it, so it takes much longer.')
    },
    {
      id: 's4', game: 'change', kind: 'stickLabel', answer: 1, opts: CHANGE_OPTS,
      tag: q('dán nhãn tên lên thân', 'stick a label on body'),
      ask: q('Dán một tờ nhãn tên bằng giấy lên mặt ngoài thân can mẫu, không đổi miệng can hay lượng nước. Thời gian để can cạn nước sẽ thế nào?',
        'Stick a paper name label onto the outside of the jug without changing the mouth or water. How does the time to empty change?'),
      why: q('Nhãn giấy ngoài thân không làm đổi miệng can hay lối đi của không khí, nên thời gian cạn gần như không đổi.',
        'An outside paper label changes neither the mouth nor the airflow path, so emptying time stays almost unchanged.')
    },
    {
      id: 's5', game: 'change', kind: 'otherColor', answer: 1, opts: CHANGE_OPTS,
      tag: q('đổi can khác màu cùng cỡ', 'different colour, same size'),
      ask: q('Đổi sang một can cứng màu khác nhưng cùng cỡ 5 lít, cùng miệng và cùng lượng nước rồi dốc ngược. Thời gian để can cạn nước sẽ thế nào?',
        'Switch to a rigid jug of another colour with the same 5 L size, mouth, and water, then invert it. How does the time to empty change?'),
      why: q('Màu sắc của vỏ can không ảnh hưởng tới dòng nước hay áp suất không khí, nên thời gian cạn gần như không đổi.',
        'The colour of the jug wall has no effect on water flow or air pressure, so draining time stays almost unchanged.')
    },
    {
      id: 's6', game: 'change', kind: 'wideMouth', answer: 0, opts: CHANGE_OPTS,
      tag: q('miệng rộng gấp đôi', 'mouth twice as wide'),
      ask: q('Thay bằng một can cứng cùng cỡ 5 lít, cùng lượng nước nhưng miệng can rộng gấp đôi, vẫn dốc ngược. Thời gian để can cạn nước sẽ thế nào?',
        'Switch to an equal 5 L rigid jug with a mouth twice as wide, holding the same water, inverted. How does the time to empty change?'),
      why: q('Miệng rộng gấp đôi giúp nước thoát ra nhiều hơn và không khí dễ lách vào cùng lúc, nên can nhanh cạn hơn.',
        'A mouth twice as wide lets more water out and makes it easier for air to slip in, so the jug empties faster.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'bigBubbles', answer: 2,
      tag: q('bọt to nổi từ miệng lên', 'big bubbles rise from mouth'),
      resTag: q('C. khí vào thế chỗ nước', 'C. air enters for water'),
      ask: q('Khi dốc ngược can nước, con thấy từng bọt khí to cứ nổi ngược từ miệng lên trong can giữa hai đợt nước tuôn. Dấu này nói gì?',
        'When a water jug is held upside down, big bubbles rise from the mouth inside the jug between bursts. What does this clue tell?'),
      opts: [
        q('A. Nước bên trong can đang tự sôi lên khi chảy qua miệng hẹp', 'A. Water inside the jug starts boiling as it passes the mouth'),
        q('B. Miệng can tự đẩy hết không khí cũ trong can ra ngoài theo nước', 'B. The mouth pushes old trapped air out along with the water'),
        q('C. Không khí bên ngoài đang đi vào trong can để thế chỗ nước ra', 'C. Outside air is entering the jug to take the place of water')
      ],
      why: q('Mỗi bọt to chính là lượng không khí bên ngoài chen qua miệng vào trong can để thế chỗ phần nước vừa chảy ra.',
        'Each big bubble is outside air pushing in through the mouth to replace the water that just poured out.')
    },
    {
      id: 'd2', game: 'clue', kind: 'softDent', answer: 0,
      tag: q('chai mềm hóp thân lại', 'soft bottle dents inward'),
      resTag: q('A. áp suất trong thấp hơn', 'A. inside pressure is lower'),
      ask: q('Dốc ngược một chai nhựa mỏng vỏ mềm, giữa hai tiếng ục con thấy thân chai bị hóp lõm vào trong. Dấu này nói gì?',
        'Invert a thin soft plastic bottle: between two glugs, its side walls dent inward. What does this clue tell?'),
      opts: [
        q('A. Áp suất không khí trong chai thấp hơn áp suất khí quyển ngoài', 'A. Air pressure inside the bottle is lower than outside air'),
        q('B. Vỏ nhựa bị nước lạnh làm co cứng lại mỗi khi nước chạy qua', 'B. Cold water shrinks the plastic wall whenever water moves'),
        q('C. Lực đẩy bên trong chai tăng vọt nên kéo vỏ nhựa gập vào trong', 'C. Rising pressure inside pulls the plastic wall inward')
      ],
      why: q('Khi nước chảy ra mà khí chưa kịp vào, áp suất trong chai thấp hơn bên ngoài nên khí quyển ép vỏ chai mềm hóp lại.',
        'As water leaves before air enters, inside pressure falls below outside air pressure, which squeezes the soft walls inward.')
    },
    {
      id: 'd3', game: 'clue', kind: 'paperVent', answer: 0,
      tag: q('giấy dính sát lỗ khí', 'paper pulled onto vent'),
      resTag: q('A. không khí đang đi vào', 'A. outside air is entering'),
      ask: q('Một can đang rót nước êm nhờ lỗ khí nhỏ ở phía trên. Để mảnh giấy mỏng sát lỗ ấy thì giấy bị kéo dính vào lỗ. Dấu này nói gì?',
        'A jug pours smoothly using a small vent hole on top. Hold a thin paper strip near that vent and it sticks to the hole. What does this clue tell?'),
      opts: [
        q('A. Không khí bên ngoài đang đi vào trong can qua lỗ khí nhỏ đó', 'A. Outside air is flowing into the jug through that small vent'),
        q('B. Hơi nước từ trong can đang thổi mạnh ra ngoài qua lỗ khí đó', 'B. Water vapour is blowing outward hard through that small vent'),
        q('C. Miệng lỗ khí có dính nước nên kéo mảnh giấy bay ngược lên', 'C. Wetness around the vent pulls the paper strip upward')
      ],
      why: q('Mảnh giấy bị ép dính sát vào lỗ chứng tỏ luồng không khí bên ngoài đang chạy vào trong can để thế chỗ nước chảy ra.',
        'The paper sticking against the hole shows outside air is flowing inward into the jug to replace leaving water.')
    },
    {
      id: 'd4', game: 'clue', kind: 'coolerBubble', answer: 1,
      tag: q('lấy nước thì bình sủi bọt', 'bubbles when water drawn'),
      resTag: q('B. khay hạ, hở lối khí', 'B. tray drops, air enters'),
      ask: q('Bình nước uống úp ngược trên máy đứng yên khi không ai dùng, chỉ sủi vài bọt khí to đúng lúc có người mở vòi lấy nước. Dấu này nói gì?',
        'An inverted dispenser jug sits still until someone opens the tap, when big bubbles rise inside it. What does this clue tell?'),
      opts: [
        q('A. Mở vòi làm máy bật bơm thổi bọt khí từ đáy khay lên bình', 'A. Opening the tap turns on a pump blowing bubbles upward'),
        q('B. Mực nước khay hạ xuống, hở lối cho không khí vào bình rồi nước ra', 'B. Tray water drops, uncovering a path for air in and water out'),
        q('C. Khi vòi đóng thì nước trong bình đã đông đặc lại không chảy được', 'C. When the tap shuts, water in the jug freezes too stiff to flow')
      ],
      why: q('Lấy nước làm mực khay hạ thấp hơn miệng bình, không khí liền chui vào bình cho nước chảy xuống tới khi mực khay bịt miệng lại.',
        'Drawing water lowers the tray below the jug rim so air enters and water flows down until the tray seals the rim again.')
    },
    {
      id: 'd5', game: 'clue', kind: 'tightFunnel', answer: 1,
      tag: q('nhấc phễu lên thì chảy', 'lift funnel and it flows'),
      resTag: q('B. khí trong chai ra được', 'B. trapped air can escape'),
      ask: q('Cắm phễu thật khít vào cổ chai rồi rót nước đầy phễu thì nước đứng lại. Nhấc phễu lên một chút, nước chảy ngay xuống chai. Dấu này nói gì?',
        'Press a funnel tightly into a bottle neck and fill it—water stalls. Lift the funnel slightly and water runs straight in. What does this clue tell?'),
      opts: [
        q('A. Nhấc phễu làm đuôi phễu dài hơn nên kéo nước chảy nhanh xuống', 'A. Lifting makes the funnel spout longer so it pulls water down'),
        q('B. Khe hở mới mở giúp không khí đang bị nhốt trong chai thoát ra ngoài', 'B. The small gap lets trapped air inside the bottle escape outward'),
        q('C. Cổ chai trước đó bóp bẹp ống phễu nên nước không chui lọt được', 'C. The bottle neck had crushed the funnel spout flat before')
      ],
      why: q('Nước muốn vào chai thì không khí trong chai phải đi ra được. Phễu cắm khít bịt kín lối ra; nhấc lên mở khe cho khí thoát.',
        'For water to enter, air inside the bottle must get out. A tight funnel blocks that exit; lifting it opens a gap for air.')
    },
    {
      id: 'd6', game: 'clue', kind: 'cutBottom', answer: 2,
      tag: q('cắt đáy chai, chảy êm', 'cut bottom, smooth flow'),
      resTag: q('C. khí vào từ phía trên', 'C. air enters from above'),
      ask: q('Lấy chai nhựa đã cắt bỏ hoàn toàn phần đáy rồi bịt miệng đổ đầy nước, sau đó mở miệng dốc ngược. Nước chảy êm một mạch, không kêu. Dấu này nói gì?',
        'Take a plastic bottle with its bottom cut off, hold the mouth shut, fill it, then release it upside down. Water streams smoothly without glugging. What does this clue tell?'),
      opts: [
        q('A. Bỏ đáy làm chai nhẹ đi nhiều nên nước tự rơi nhanh và êm hơn', 'A. Removing the bottom makes the bottle lighter so water falls faster'),
        q('B. Miệng chai tự giãn rộng gấp nhiều lần khi không còn phần đáy giữ', 'B. The bottle mouth widens many times once the bottom is gone'),
        q('C. Không khí tràn vào từ đầu cắt phía trên nên khỏi tranh lối ở miệng', 'C. Air pours in freely from the open top instead of fighting at the mouth')
      ],
      why: q('Đáy đã cắt mở toang giúp không khí vào ngay từ phía trên, áp suất trên mặt nước luôn bằng khí quyển nên nước chảy êm.',
        'With the bottom cut open, air enters freely from above, keeping atmospheric pressure on the water so it pours smoothly.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8gb-t1',
      name: q('Nước ra nhanh hơn hay chậm hơn?', 'Does water drain faster or slower?'),
      rule: q('Mỗi ca đổi một điều so với can mẫu giả sử: can cứng 5 lít, dốc ngược, miệng bịt kín nước, không lỗ khí. Đoán thời gian để can cạn nước.',
        'Each case changes one thing from an assumed rigid 5 L inverted jug with a water-sealed mouth and no vent. Predict how emptying time changes.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'p8gb-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Quan sát dấu hiệu khi rót nước hoặc dùng bình úp rồi chọn ý A, B hay C đúng nhất.',
        'Look at the pouring or water-jug clue and choose the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function changeBadge(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(326, 84, 60, 58, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(356, 96, 356, 130, GREEN, 4.5);
    else if (ans === 1) s += path('M341,108 H371 M341,118 H371', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(356, 130, 356, 96, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'change') {
      /* Left: reference jug (standard); right: modified jug (before guess shows only change; after guess shows result flow) */
      s += jug(92, 62, { w: 72, bodyH: 60, shoulderH: 14, neckH: 14, neckW: 22, stream: done ? 'glug' : 'none', bubbles: done });
      s += KL.svg.arrow(144, 112, 174, 112, LINE, 3.6);
      if (c.kind === 'addVent') {
        s += jug(234, 62, { w: 72, bodyH: 60, shoulderH: 14, neckH: 14, neckW: 22, vent: true,
          stream: done ? 'smooth' : 'none', airArrow: done ? 'top' : null });
      } else if (c.kind === 'narrowMouth') {
        s += jug(234, 62, { w: 72, bodyH: 60, shoulderH: 14, neckH: 16, neckW: 12,
          stream: done ? 'pause' : 'none', bubbles: done });
      } else if (c.kind === 'thickHoney') {
        s += jug(234, 62, { w: 72, bodyH: 60, shoulderH: 14, neckH: 14, neckW: 22, fillLiq: HONEY, liqEdge: HONEY_EDGE,
          stream: done ? 'pause' : 'none' });
      } else if (c.kind === 'stickLabel') {
        s += jug(234, 62, { w: 72, bodyH: 60, shoulderH: 14, neckH: 14, neckW: 22, label: true,
          stream: done ? 'glug' : 'none', bubbles: done });
      } else if (c.kind === 'otherColor') {
        s += jug(234, 62, { w: 72, bodyH: 60, shoulderH: 14, neckH: 14, neckW: 22, fillAir: JUG_ALT, stroke: TEAL,
          stream: done ? 'glug' : 'none', bubbles: done });
      } else {
        /* wideMouth: visibly twice as wide neck (44 vs 22) */
        s += jug(234, 62, { w: 72, bodyH: 60, shoulderH: 14, neckH: 14, neckW: 44,
          stream: done ? 'smooth' : 'none', airArrow: done ? 'mouth' : null });
      }

      if (!done) {
        s += KL.svg.t(356, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + changeBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, CHANGE_RES[c.answer].vi, CHANGE_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'bigBubbles') {
      s += jug(156, 62, { w: 86, bodyH: 66, shoulderH: 14, neckH: 14, neckW: 24,
        bubbles: true, stream: 'glug', airArrow: done ? 'mouth' : null });
    } else if (c.kind === 'softDent') {
      s += jug(156, 62, { w: 84, bodyH: 66, shoulderH: 14, neckH: 14, neckW: 22,
        dented: true, stream: 'pause' });
      if (done) {
        s += KL.svg.arrow(86, 102, 114, 102, ORANGE, 3.6);
        s += KL.svg.arrow(226, 102, 198, 102, ORANGE, 3.6);
      }
    } else if (c.kind === 'paperVent') {
      s += jug(156, 68, { w: 84, bodyH: 62, shoulderH: 14, neckH: 14, neckW: 22,
        vent: true, paperAtVent: true, stream: 'smooth', airArrow: done ? 'top' : null });
    } else if (c.kind === 'coolerBubble') {
      s += cooler(152, 146, { tap: true, pouring: true, lowTray: true, bubbles: true });
    } else if (c.kind === 'tightFunnel') {
      s += funnelBottle(104, 186, { lifted: false });
      s += KL.svg.arrow(152, 128, 174, 128, LINE, 3.4);
      s += funnelBottle(222, 186, { lifted: done });
    } else {
      /* cutBottom */
      s += jug(156, 68, { w: 84, bodyH: 62, shoulderH: 14, neckH: 14, neckW: 22,
        noBottom: true, stream: 'smooth', airArrow: done ? 'top' : null });
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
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
    KL.ui.addStyle('p8-glug-bottle-w', '.p8gb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8gb .wk-seg{flex-wrap:wrap}.p8gb .wk-seg button{min-height:46px;min-width:48px}.p8gb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8gb'), redraw = [];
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
      alt: q('Hình can nước giả sử hoặc dấu hiệu rót nước cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed water jug or pouring clue picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, CHANGE: CHANGE, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, shape: shape, rect: rect, poly: poly, dot: dot, ell: ell,
      jug: jug, tiltedJug: tiltedJug, cooler: cooler, funnelBottle: funnelBottle
    }
  };
  KL.registerWidget('p8-glug-bottle/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
