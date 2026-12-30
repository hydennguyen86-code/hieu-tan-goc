/* Widget for c8-jackfruit-sap: (1) whether a made-up change to a baseline method of loosening
 * jackfruit sap (rubbing very little cooking oil briefly so only part comes off) removes more sap,
 * leaves the result nearly unchanged, or removes less sap; (2) what six observations about water
 * beads on sap, oily paper marks, soapy emulsion, sugar in oil, oiled knives, and dried oil-sap
 * residue tell you (Option A, B, or C). Every guess comes before its result; only the first guess
 * of each case counts. Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|giây|phút|giờ|ngày|lần|chén|giọt|vệt|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|seconds?|minutes?|hours?|days?|times?|bowls?|drops?|stains?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c', OIL = '#fde047',
    OIL_SOFT = '#fef9c3', SAP = '#fffbeb', SAP_EDGE = '#b45309', SKIN = '#fed7aa',
    SKIN_EDGE = '#9a3412', TEAL = '#0d9488', SOAP = '#99f6e4', STEEL = '#cbd5e1',
    WOOD = '#92400e', SUGAR = '#ffffff';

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
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Stylised hand palm seen from above with optional jackfruit sap patch, thin oil sheen, beaded water drops, or soap foam. */
  function handPatch(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w * 0.42, py = baseY - h * 0.56, pw = w * 0.84, ph = h * 0.54;
    var fw = w * 0.16, fh = h * 0.42, fy = baseY - h;
    var s = '';
    /* Four fingers + thumb */
    for (var i = 0; i < 4; i++) {
      var fx = lx + w * 0.06 + i * (w * 0.19);
      var fTop = fy + (i === 0 || i === 3 ? h * 0.08 : 0);
      s += rect(fx, fTop, fw, py - fTop + 8, SKIN, SKIN_EDGE, 1.8, fw * 0.45);
    }
    s += rect(lx - w * 0.12, py + h * 0.06, w * 0.2, h * 0.24, SKIN, SKIN_EDGE, 1.8, 7);
    /* Palm */
    s += rect(lx, py, pw, ph, SKIN, SKIN_EDGE, 2, 12);
    /* Optional thin oil layer */
    if (opts.oil) {
      s += ellipse(cx, py + ph * 0.48, pw * 0.36, ph * 0.3, OIL_SOFT, AMBER, 1.4);
    }
    /* Sticky jackfruit sap patch */
    var sap = opts.sap || 'none';
    if (sap === 'heavy') {
      s += ellipse(cx - w * 0.04, py + ph * 0.46, pw * 0.34, ph * 0.28, SAP, SAP_EDGE, 2) +
        ellipse(cx + w * 0.12, py + ph * 0.6, pw * 0.18, ph * 0.15, SAP, SAP_EDGE, 1.8) +
        path('M' + r1(cx - w * 0.12) + ',' + r1(py + ph * 0.34) + ' Q' + r1(cx) + ',' + r1(py + ph * 0.22) + ' ' + r1(cx + w * 0.1) + ',' + r1(py + ph * 0.38), SAP_EDGE, 1.4, ' stroke-linecap="round"');
    } else if (sap === 'medium') {
      s += ellipse(cx - w * 0.02, py + ph * 0.5, pw * 0.22, ph * 0.18, SAP, SAP_EDGE, 1.8) +
        dot(cx + w * 0.14, py + ph * 0.56, Math.max(3, w * 0.055), SAP, SAP_EDGE);
    } else if (sap === 'light') {
      s += dot(cx - w * 0.06, py + ph * 0.5, Math.max(2.5, w * 0.04), SAP, SAP_EDGE) +
        dot(cx + w * 0.08, py + ph * 0.54, Math.max(2, w * 0.03), SAP, SAP_EDGE);
    }
    /* Water drops beading on top of sap or oil */
    if (opts.waterDrops) {
      s += dot(cx - w * 0.14, py + ph * 0.36, Math.max(3.5, w * 0.055), WATER, SURF) +
        dot(cx + w * 0.06, py + ph * 0.44, Math.max(4, w * 0.06), WATER, SURF) +
        dot(cx - w * 0.02, py + ph * 0.62, Math.max(3.5, w * 0.05), WATER, SURF);
    }
    /* Soap bubbles */
    if (opts.soapFoam) {
      s += dot(cx - w * 0.16, py + ph * 0.32, Math.max(4, w * 0.07), '#ffffff', TEAL) +
        dot(cx + w * 0.14, py + ph * 0.36, Math.max(5, w * 0.08), SOAP, TEAL) +
        dot(cx, py + ph * 0.52, Math.max(4.5, w * 0.075), '#ffffff', TEAL);
    }
    return s;
  }

  /** Small bowl or cup holding water, oil, salt water, emulsion, or liquid with sugar grains at the bottom. */
  function bowl(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, rx = cx + w / 2, ty = baseY - h;
    var bl = lx + w * 0.16, br = rx - w * 0.16;
    var liqY = ty + h * 0.28;
    var kind = opts.kind || 'water';
    var bodyFill = opts.ceramic ? '#f8fafc' : '#ffffff';
    var bodyStroke = opts.ceramic ? BLUE : LINE;
    var liqFill = kind === 'oil' ? OIL_SOFT : kind === 'emulsion' ? '#f1f5f9' : kind === 'sugar' ? WATER : WATER;
    var surfStroke = kind === 'oil' ? AMBER : kind === 'emulsion' ? SLATE : SURF;
    var s = poly(r1(lx) + ',' + r1(ty) + ' ' + r1(rx) + ',' + r1(ty) + ' ' + r1(br) + ',' + r1(baseY) + ' ' + r1(bl) + ',' + r1(baseY), bodyFill, bodyStroke, 2.2);
    var il = lx + w * 0.07, ir = rx - w * 0.07;
    s += poly(r1(il) + ',' + r1(liqY) + ' ' + r1(ir) + ',' + r1(liqY) + ' ' + r1(br - 2) + ',' + r1(baseY - 2) + ' ' + r1(bl + 2) + ',' + r1(baseY - 2), liqFill, null, 0);
    s += path('M' + r1(il) + ',' + r1(liqY) + ' H' + r1(ir), surfStroke, 2);
    if (opts.ceramic) {
      s += path('M' + r1(lx + 4) + ',' + r1(ty + 6) + ' H' + r1(rx - 4), BLUE, 2, ' stroke-dasharray="5 3"');
    }
    if (kind === 'salt') {
      s += dot(cx - w * 0.16, baseY - h * 0.28, 2.5, SUGAR, SLATE) +
        dot(cx + w * 0.12, baseY - h * 0.4, 2.5, SUGAR, SLATE) +
        dot(cx - w * 0.02, baseY - h * 0.18, 2.5, SUGAR, SLATE);
    }
    if (opts.bottomGrains) {
      s += rect(cx - w * 0.22, baseY - 9, 6, 5, SUGAR, SLATE, 1.2, 1) +
        rect(cx - w * 0.06, baseY - 10, 6, 5, SUGAR, SLATE, 1.2, 1) +
        rect(cx + w * 0.08, baseY - 9, 6, 5, SUGAR, SLATE, 1.2, 1);
    }
    if (kind === 'emulsion') {
      s += dot(cx - w * 0.16, liqY + h * 0.2, 4, OIL, TEAL) +
        dot(cx + w * 0.12, liqY + h * 0.26, 4.5, OIL, TEAL) +
        dot(cx - w * 0.02, liqY + h * 0.44, 4, OIL, TEAL) +
        dot(cx + w * 0.16, liqY + h * 0.48, 3.5, OIL, TEAL);
    }
    if (opts.oilTop) {
      s += rect(il + 2, liqY - 4, ir - il - 4, 8, OIL, AMBER, 1.4, 3);
    }
    return s;
  }

  /** Cooking oil bottle (upright). */
  function oilBottle(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var capCol = opts.capColor || ORANGE;
    var lblCol = opts.labelColor || '#fed7aa';
    return rect(cx - w * 0.2, ty, w * 0.4, h * 0.14, capCol, LINE, 1.6, 2) +
      rect(cx - w * 0.16, ty + h * 0.14, w * 0.32, h * 0.14, OIL_SOFT, LINE, 1.6, 1) +
      rect(lx, ty + h * 0.28, w, h * 0.72, OIL, AMBER, 2, 7) +
      rect(lx + w * 0.14, ty + h * 0.48, w * 0.72, h * 0.28, lblCol, AMBER, 1.4, 3);
  }

  /** Folded dry paper sheet, optionally showing a sticky brownish-oil wipe smudge. */
  function paperTissue(cx, cy, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = cy - h / 2;
    var s = rect(lx, ty, w, h, '#ffffff', SLATE, 2, 5) +
      path('M' + r1(lx + w * 0.65) + ',' + r1(ty) + ' L' + r1(lx + w) + ',' + r1(ty + h * 0.32) + ' H' + r1(lx + w * 0.65) + ' Z', SLATE, 1.6);
    if (opts.sapMark) {
      s += ellipse(cx - w * 0.06, cy + h * 0.06, w * 0.28, h * 0.22, OIL_SOFT, AMBER, 1.4) +
        ellipse(cx - w * 0.08, cy + h * 0.06, w * 0.16, h * 0.12, '#d97706', SAP_EDGE, 1.4);
    }
    return s;
  }

  /** Kitchen knife with handle on the left and blade on the right; optional sap blobs or golden oil film. */
  function knifeBlade(x, y, w, h, opts) {
    opts = opts || {};
    var hw = w * 0.32, bw = w * 0.68;
    var s = rect(x, y + h * 0.22, hw, h * 0.56, WOOD, LINE, 1.8, 4) +
      poly(r1(x + hw) + ',' + r1(y) + ' ' + r1(x + w) + ',' + r1(y + h * 0.14) + ' ' + r1(x + w - 8) + ',' + r1(y + h) + ' ' + r1(x + hw) + ',' + r1(y + h), STEEL, LINE, 2);
    if (opts.oilFilm) {
      s += rect(x + hw + 4, y + h * 0.18, bw - 14, h * 0.64, OIL_SOFT, AMBER, 1.4, 4);
    }
    if (opts.sap) {
      s += ellipse(x + hw + bw * 0.38, y + h * 0.52, bw * 0.18, h * 0.28, SAP, SAP_EDGE, 1.6) +
        ellipse(x + hw + bw * 0.66, y + h * 0.46, bw * 0.12, h * 0.22, SAP, SAP_EDGE, 1.6);
    }
    return s;
  }

  /** Soap bar with small foam bubbles. */
  function soapBar(cx, cy, w, h) {
    return rect(cx - w / 2, cy - h / 2, w, h, SOAP, TEAL, 2, h * 0.45) +
      rect(cx - w * 0.3, cy - h * 0.22, w * 0.6, h * 0.44, '#ccfbf1', TEAL, 1.2, h * 0.25) +
      dot(cx + w * 0.46, cy - h * 0.44, 5, '#ffffff', TEAL) +
      dot(cx + w * 0.6, cy - h * 0.18, 3.5, SOAP, TEAL);
  }

  /** Zoom circle: soap particles (water-loving blue head + oil-loving amber tail) surrounding an oil droplet in water. */
  function soapMicelle(cx, cy, r) {
    var s = dot(cx, cy, r, MIST, LINE);
    var coreR = r * 0.34;
    s += dot(cx, cy, coreR, OIL, AMBER);
    var n = 8;
    for (var i = 0; i < n; i++) {
      var a = i * Math.PI * 2 / n;
      var x1 = cx + Math.cos(a) * (coreR * 0.85), y1 = cy + Math.sin(a) * (coreR * 0.85);
      var x2 = cx + Math.cos(a) * (r * 0.66), y2 = cy + Math.sin(a) * (r * 0.66);
      s += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), ORANGE, 2.2, ' stroke-linecap="round"') +
        dot(x2, y2, Math.max(4, r * 0.11), SURF, BLUE);
    }
    return s;
  }

  /** Zoom circle showing solvent-solute matching: 'noMix' (water slides past resin), 'oilMix' (resin loosens in oil), 'sugarWater', 'sugarOil'. */
  function moleculeMatch(cx, cy, r, mode) {
    var bg = mode === 'oilMix' || mode === 'sugarOil' ? OIL_SOFT : MIST;
    var s = dot(cx, cy, r, bg, LINE);
    if (mode === 'noMix') {
      /* Resin chunk on bottom, water beads rolling off top */
      s += ellipse(cx, cy + r * 0.32, r * 0.56, r * 0.28, SAP, SAP_EDGE, 2) +
        dot(cx - r * 0.34, cy - r * 0.26, r * 0.15, WATER, SURF) +
        dot(cx + r * 0.04, cy - r * 0.36, r * 0.17, WATER, SURF) +
        dot(cx + r * 0.38, cy - r * 0.2, r * 0.14, WATER, SURF);
    } else if (mode === 'oilMix') {
      /* Softened resin breaking into smaller pieces in golden oil */
      s += ellipse(cx - r * 0.2, cy + r * 0.2, r * 0.32, r * 0.22, SAP, SAP_EDGE, 1.8) +
        dot(cx + r * 0.28, cy + r * 0.04, r * 0.14, SAP, SAP_EDGE) +
        dot(cx + r * 0.12, cy - r * 0.3, r * 0.12, SAP, SAP_EDGE) +
        dot(cx - r * 0.34, cy - r * 0.22, r * 0.1, SAP, SAP_EDGE);
    } else if (mode === 'sugarWater') {
      /* Sugar grains dispersed evenly in water */
      var pts = [[-0.36, -0.26], [0.28, -0.3], [-0.04, -0.02], [-0.34, 0.26], [0.3, 0.22]];
      pts.forEach(function (p) { s += rect(cx + p[0] * r - 5, cy + p[1] * r - 5, 10, 10, SUGAR, SURF, 1.6, 2); });
    } else {
      /* sugarOil: sugar grains stuck at the bottom of oil */
      s += rect(cx - r * 0.34, cy + r * 0.28, 11, 11, SUGAR, SLATE, 1.6, 2) +
        rect(cx - r * 0.06, cy + r * 0.32, 11, 11, SUGAR, SLATE, 1.6, 2) +
        rect(cx + r * 0.2, cy + r * 0.28, 11, 11, SUGAR, SLATE, 1.6, 2);
    }
    return s;
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function sapCasePic(kind) {
    if (kind === 'moreOil') {
      return oilBottle(54, 152, 34, 78, { capColor: ORANGE }) +
        dot(86, 86, 5, OIL, AMBER) +
        handPatch(134, 154, 76, 68, { sap: 'heavy', oil: true });
    }
    if (kind === 'plainWater') {
      return bowl(58, 152, 62, 54, { kind: 'water' }) +
        dot(96, 84, 5, WATER, SURF) +
        handPatch(136, 154, 74, 68, { sap: 'heavy' });
    }
    if (kind === 'saltWater') {
      return bowl(58, 152, 62, 54, { kind: 'salt' }) +
        dot(96, 84, 5, WATER, SURF) +
        handPatch(136, 154, 74, 68, { sap: 'heavy' });
    }
    if (kind === 'swapOil') {
      return oilBottle(60, 150, 38, 84, { capColor: ORANGE, labelColor: '#fed7aa' }) +
        path('M92,108 H120 M112,100 L120,108 L112,116', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        oilBottle(146, 150, 38, 84, { capColor: GREEN, labelColor: '#bbf7d0' });
    }
    if (kind === 'ceramicBowl') {
      return bowl(58, 146, 60, 50, { kind: 'oil', ceramic: false }) +
        path('M94,118 H116 M108,110 L116,118 L108,126', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        bowl(148, 146, 60, 50, { kind: 'oil', ceramic: true });
    }
    /* wipeFirst */
    return paperTissue(56, 84, 54, 42, { sapMark: false }) +
      oilBottle(56, 158, 28, 52, { capColor: ORANGE }) +
      handPatch(136, 154, 76, 68, { sap: 'heavy' });
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'sapWater') {
      return rect(cx - 11, cy - 8, 22, 16, WATER, SURF, 1.6, 3) + dot(cx - 4, cy, 2.5, SAP, SAP_EDGE) + dot(cx + 4, cy + 2, 2.5, SAP, SAP_EDGE);
    }
    if (kind === 'sapDry') {
      return rect(cx - 11, cy - 7, 22, 14, '#e2e8f0', SLATE, 1.6, 3) + path('M' + (cx - 6) + ',' + cy + ' L' + (cx + 6) + ',' + cy, SLATE, 1.6);
    }
    if (kind === 'sapBead') {
      return rect(cx - 11, cy + 2, 22, 8, SAP, SAP_EDGE, 1.6, 3) + dot(cx, cy - 4, 5, WATER, SURF);
    }
    if (kind === 'paperSap') {
      return rect(cx - 11, cy - 8, 22, 16, '#ffffff', SLATE, 1.6, 3) + ellipse(cx, cy, 6, 4, '#d97706', SAP_EDGE, 1.4);
    }
    if (kind === 'paperDye') {
      return rect(cx - 11, cy - 8, 22, 16, '#fde68a', AMBER, 1.6, 3);
    }
    if (kind === 'oilGone') {
      return dot(cx, cy, 8, '#f8fafc', SLATE) + path('M' + (cx - 5) + ',' + (cy - 5) + ' L' + (cx + 5) + ',' + (cy + 5), SLATE, 1.8);
    }
    if (kind === 'emulsion') {
      return rect(cx - 11, cy - 8, 22, 16, MIST, SURF, 1.6, 3) + dot(cx - 4, cy - 1, 3, OIL, TEAL) + dot(cx + 4, cy + 2, 3, OIL, TEAL);
    }
    if (kind === 'oilWater') {
      return rect(cx - 11, cy - 8, 22, 16, WATER, SURF, 1.6, 3);
    }
    if (kind === 'clearSol') {
      return rect(cx - 11, cy - 8, 22, 16, '#e0f2fe', BLUE, 1.6, 3) + path('M' + (cx - 7) + ',' + (cy - 3) + ' L' + (cx + 7) + ',' + (cy - 3), '#ffffff', 1.6);
    }
    if (kind === 'coldOil') {
      return path('M' + (cx - 8) + ',' + cy + ' H' + (cx + 8) + ' M' + cx + ',' + (cy - 8) + ' V' + (cy + 8), SURF, 2, ' stroke-linecap="round"');
    }
    if (kind === 'noSolOil') {
      return rect(cx - 11, cy - 8, 22, 16, OIL_SOFT, AMBER, 1.6, 3) + rect(cx - 6, cy + 2, 4, 4, SUGAR, SLATE, 1.2, 1) + rect(cx + 2, cy + 2, 4, 4, SUGAR, SLATE, 1.2, 1);
    }
    if (kind === 'meltSugar') {
      return rect(cx - 11, cy - 8, 22, 16, OIL_SOFT, AMBER, 1.6, 3) + dot(cx, cy, 2, SUGAR, SLATE);
    }
    if (kind === 'steelNo') {
      return rect(cx - 11, cy - 5, 22, 10, STEEL, LINE, 1.6, 2);
    }
    if (kind === 'oilShield') {
      return rect(cx - 11, cy - 6, 22, 12, STEEL, LINE, 1.6, 2) + rect(cx - 9, cy - 8, 18, 4, OIL, AMBER, 1.2, 2);
    }
    if (kind === 'dryFruit') {
      return dot(cx, cy, 8, '#bbf7d0', GREEN);
    }
    if (kind === 'oilToSap') {
      return dot(cx - 5, cy, 5, OIL, AMBER) + dot(cx + 5, cy, 5, SAP, SAP_EDGE);
    }
    if (kind === 'newSub') {
      return dot(cx, cy, 8, '#fecaca', RED) + dot(cx, cy, 3, RED);
    }
    /* sameSap */
    return ellipse(cx, cy, 9, 6, SAP, SAP_EDGE, 1.8) + dot(cx + 3, cy - 1, 2, AMBER);
  }

  /* ---------- Game 1: What happens to the sap? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SAP_OPTS = [
    q('Nhựa ra nhiều hơn', 'More sap comes off'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Nhựa ra ít hơn', 'Less sap comes off')
  ];
  var SAP_SHORT = [
    q('Ra nhiều hơn', 'More comes off'),
    q('Không đổi', 'Unchanged'),
    q('Ra ít hơn', 'Less comes off')
  ];
  function jCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'sap', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SAP_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SAP_CASES = [
    jCase('j1', 'moreOil', 'Thêm dầu, xoa', 'More oil, rub', 0,
      q('Giả sử cho thêm chút dầu ăn và xoa kĩ hơn so với cách ban đầu. Lượng nhựa gỡ ra thay đổi thế nào?',
        'Suppose you add a bit more cooking oil and rub more thoroughly than in the starting method. How does sap removal change?'),
      q('Thêm dầu ăn và xoa kĩ hơn giúp dầu thấm đều vào nhựa, làm nhựa mềm và tách ra nhiều hơn.',
        'More oil and thorough rubbing let oil reach the sap evenly, softening and loosening more of it.')),
    jCase('j2', 'plainWater', 'Dùng nước lã', 'Plain water', 2,
      q('Giả sử thay chỗ dầu ăn đó bằng nước lã rồi chà trong cùng thời gian. Lượng nhựa gỡ ra thay đổi thế nào?',
        'Suppose you replace that cooking oil with plain water and rub for the same time. How does sap removal change?'),
      q('Nước lã không hợp làm dung môi cho nhựa mít nên chỉ trượt qua mặt nhựa, nhựa ra ít hẳn.',
        'Plain water does not act as a solvent for jackfruit sap, so it slides off and far less sap leaves.')),
    jCase('j3', 'saltWater', 'Nước muối', 'Salt water', 2,
      q('Giả sử thay chỗ dầu ăn đó bằng nước muối rồi chà như cũ. Lượng nhựa gỡ ra thay đổi thế nào?',
        'Suppose you replace that cooking oil with salt water and rub as before. How does sap removal change?'),
      q('Nước muối vẫn có dung môi là nước nên không làm mềm lớp nhựa giống dầu, nhựa ra ít hơn hẳn.',
        'Salt water is still water-based and fails to soften oil-like sap, so far less sap comes off.')),
    jCase('j4', 'swapOil', 'Đổi loại dầu', 'Swap food oil', 1,
      q('Giả sử đổi từ chai dầu đậu nành sang dầu hướng dương với đúng lượng và cách xoa như cũ. Nhựa ra thế nào?',
        'Suppose you switch from soybean oil to sunflower oil using the exact same amount and rubbing. How does sap removal change?'),
      q('Hai loại dầu ăn đều có tính chất tương tự nhau nên khả năng làm mềm và gỡ nhựa gần như không đổi.',
        'Both cooking oils behave similarly, so how much sap softens and comes off stays nearly unchanged.')),
    jCase('j5', 'ceramicBowl', 'Đổi chén sứ', 'Ceramic bowl', 1,
      q('Giả sử rót đúng lượng dầu ăn đó từ chén sứ thay vì chén nhựa trước khi xoa. Nhựa ra thế nào?',
        'Suppose you take that same amount of cooking oil from a ceramic bowl instead of a plastic bowl. How does sap removal change?'),
      q('Chất liệu cái chén đựng dầu bên ngoài không đổi tính chất dầu ăn nên lượng nhựa gỡ ra gần như không đổi.',
        'The bowl holding the oil does not change the oil itself, so sap removal stays nearly unchanged.')),
    jCase('j6', 'wipeFirst', 'Lau giấy khô', 'Wipe dry first', 0,
      q('Giả sử lau bớt lớp nhựa dính bằng giấy khô trước, rồi mới xoa đúng lượng dầu ít đó. Nhựa ra thế nào?',
        'Suppose you wipe excess sap off with dry paper first, then rub that same small amount of oil. How does sap removal change?'),
      q('Giấy khô đã lấy bớt lớp nhựa dày nên cùng lượng dầu nhỏ đó xử lí phần nhựa còn lại hiệu quả hơn.',
        'Dry paper removes bulky sap first, so that same small amount of oil cleans the leftover sap much better.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['sapWater', 'Nhựa tan vào nước', 'Sap dissolves well'],
      ['sapDry', 'Vết nhựa đã khô hết', 'Sap dried out fully'],
      ['sapBead', 'Không tan vào nước', 'Insoluble in water']
    ], 2,
      q('Nước chảy thành giọt tròn trên vệt nhựa mít mà không thấm vào. Dấu này nói gì?',
        'Water rolls in round beads over a jackfruit sap smear without soaking in. What does this clue tell you?'),
      q('Nước đọng giọt tròn và trượt đi chứng tỏ chất trong nhựa mít không tan vào nước.',
        'Water beading up and rolling off shows that jackfruit sap does not dissolve in water.')),
    sCase('s2', [
      ['paperSap', 'Nhựa trôi theo dầu', 'Sap leaves with oil'],
      ['paperDye', 'Giấy tự đổi màu nâu', 'Paper turned brown'],
      ['oilGone', 'Dầu ăn đã biến mất', 'Oil all vanished']
    ], 0,
      q('Sau khi xoa dầu ăn rồi lau, tờ giấy có vệt nâu dẻo lẫn dầu. Dấu này nói gì?',
        'After rubbing cooking oil and wiping, the paper shows sticky brown streaks mixed with oil. What does this clue tell you?'),
      q('Vệt dẻo nằm trên giấy lau chứng tỏ nhựa đã rời khỏi da và đi theo lớp dầu ăn.',
        'The sticky mark on the paper shows that the sap lifted off skin and moved away with the oil.')),
    sCase('s3', [
      ['emulsion', 'Tạo nhũ tương dầu', 'Forms oil emulsion'],
      ['oilWater', 'Dầu biến thành nước', 'Oil became water'],
      ['clearSol', 'Tạo dung dịch trong', 'Forms clear solution']
    ], 0,
      q('Nhỏ xà phòng vào cốc nước có váng dầu rồi lắc nhẹ, nước hoá đục trắng. Dấu này nói gì?',
        'Adding soap to water with an oil film and shaking turns the water milky cloudy. What does this clue tell you?'),
      q('Váng dầu đã tách thành nhiều giọt nhỏ lơ lửng trong nước đục, tạo thành nhũ tương chứ không thành dung dịch trong.',
        'The oil broke into suspended droplets in cloudy water, forming an emulsion rather than a clear solution.')),
    sCase('s4', [
      ['coldOil', 'Dầu đang quá lạnh', 'Oil is too cold'],
      ['noSolOil', 'Không tan trong dầu', 'Insoluble in oil'],
      ['meltSugar', 'Đường đã tan sạch', 'Sugar all dissolved']
    ], 1,
      q('Khuấy mãi thìa đường trong chén dầu ăn mà hạt đường vẫn nằm nguyên ở đáy. Dấu này nói gì?',
        'Stirring a spoon of sugar in a bowl of cooking oil still leaves solid grains at the bottom. What does this clue tell you?'),
      q('Hạt đường vẫn còn nguyên dưới đáy chén cho thấy đường không tan được vào dầu ăn.',
        'Grains staying intact at the bottom show that sugar cannot dissolve in cooking oil.')),
    sCase('s5', [
      ['steelNo', 'Dao sắt không dính', 'Steel never sticks'],
      ['oilShield', 'Dầu ngăn nhựa bám', 'Oil blocks sticking'],
      ['dryFruit', 'Mít này không nhựa', 'Fruit had no sap']
    ], 1,
      q('Lưỡi dao được thoa dầu trước khi bổ mít, bổ xong lau một lượt là sạch bong. Dấu này nói gì?',
        'A knife blade coated with oil before cutting jackfruit wipes clean in one pass afterwards. What does this clue tell you?'),
      q('Lớp dầu mỏng phủ sẵn trên lưỡi dao đã ngăn nhựa mít chạm thẳng và bám chặt vào thép.',
        'The thin oil coat on the blade kept jackfruit sap from gripping directly onto the metal.')),
    sCase('s6', [
      ['oilToSap', 'Dầu đổi thành nhựa', 'Oil turned to sap'],
      ['newSub', 'Đã sinh ra chất mới', 'New substance made'],
      ['sameSap', 'Nhựa vẫn là chất cũ', 'Sap stayed the same']
    ], 2,
      q('Lấy giấy thấm bớt dầu khỏi chỗ nhựa mít vừa gỡ ra, ta lại thấy lớp dẻo dính như cũ. Dấu này nói gì?',
        'After paper soaks oil out of the loosened sap, a sticky layer shows up again as before. What does this clue tell you?'),
      q('Lớp dẻo dính còn lại chứng tỏ nhựa không biến thành chất khác; dầu ăn chỉ làm biến đổi vật lí.',
        'The tacky residue shows sap did not turn into a new substance; cooking oil caused only a physical change.'))
  ];

  var GAMES = [
    {
      id: 'sap', task: 'c8nm-t1',
      name: q('Làm thế thì nhựa ra sao?', 'What happens to the sap?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi một thứ so với cách gỡ ban đầu: xoa rất ít dầu ăn trong thời gian ngắn, nhựa mới ra một phần. Con đoán kết quả.',
        'Every case is a made-up model changing one thing from a starting try: rubbing very little cooking oil briefly so only part of the sap comes off. Predict the result.'),
      cases: SAP_CASES
    },
    {
      id: 'sign', task: 'c8nm-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quanh nhựa mít, dầu ăn, đường và xà phòng rồi chọn một trong ba ý A, B, C.',
        'Read each observation about jackfruit sap, cooking oil, sugar, and soap, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawSap(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += sapCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'less';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 84 : 26;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
      s += '<g class="found" data-state="' + st + '">';
      s += handPatch(300, 108, 86, 66, {
        sap: c.answer === 0 ? 'light' : c.answer === 1 ? 'medium' : 'heavy',
        oil: c.answer !== 2,
        waterDrops: c.answer === 2
      });
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="clean-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nhựa ra sao?', 'What happens?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SAP_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'sap' ? drawSap(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-jackfruit-sap-w', '.c8nm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8nm .wk-seg{flex-wrap:wrap}.c8nm .wk-seg button{min-height:46px;min-width:48px}.c8nm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8nm'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'sap' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SAP_CASES: SAP_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      handPatch: handPatch, bowl: bowl, oilBottle: oilBottle, paperTissue: paperTissue,
      knifeBlade: knifeBlade, soapBar: soapBar, soapMicelle: soapMicelle,
      moleculeMatch: moleculeMatch, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-jackfruit-sap/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
