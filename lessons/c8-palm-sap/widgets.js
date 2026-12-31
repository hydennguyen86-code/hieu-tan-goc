/* Widget for c8-palm-sap: (1) whether a made-up change to a baseline can of palmyra sap
 * (clean plastic can kept in shade from morning, slightly sour by noon) makes it sour faster,
 * stay nearly unchanged, or sour slower; (2) what six observations about midday bubbles, blue
 * litmus paper, roof steam drops, thickening syrup, burnt pan crust, and damp sugar blocks tell
 * you (Option A, B, or C). Every guess comes before its result; only the first guess of each case
 * counts. Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mL|L|g|kg|%|°C|giờ|phút|lít|câu|muỗng|can)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mL|L|g|kg|%|°C|hours?|h|minutes?|cases?|spoons?|sentences?|cans?)(?![a-z²³])/g, '$1\u00a0$2');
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
    LEAF = '#22c55e', RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    SAP_FRESH = '#fef9c3', SAP_MID = '#fde68a', SAP_SOUR = '#fcd34d',
    SYRUP_DARK = '#b45309', BURNT = '#451a03', WOOD = '#92400e',
    STEEL = '#cbd5e1', CLAY = '#d6d3d1', SUGAR = '#f59e0b', LIME = '#f8fafc';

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

  /** Warm sun icon with short rays. */
  function sunIcon(cx, cy, r) {
    var s = dot(cx, cy, r, '#fde047', AMBER);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += path('M' + r1(cx + Math.cos(a) * (r + 3)) + ',' + r1(cy + Math.sin(a) * (r + 3)) +
        ' L' + r1(cx + Math.cos(a) * (r + 8)) + ',' + r1(cy + Math.sin(a) * (r + 8)), AMBER, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Tall straight palmyra palm with fan crown, fruit cluster on left, flower stalk with hanging jar on right. */
  function palmTree(cx, baseY, h, opts) {
    opts = opts || {};
    var topY = baseY - h;
    var tw = Math.max(10, h * 0.11);
    var s = '';
    /* Tall straight trunk */
    s += poly(r1(cx - tw * 0.65) + ',' + r1(baseY) + ' ' + r1(cx - tw * 0.42) + ',' + r1(topY + h * 0.24) + ' ' +
      r1(cx + tw * 0.42) + ',' + r1(topY + h * 0.24) + ' ' + r1(cx + tw * 0.65) + ',' + r1(baseY), WOOD, LINE, 1.8);
    /* Trunk rings */
    for (var k = 1; k <= 4; k++) {
      var ry = topY + h * (0.28 + k * 0.15);
      s += path('M' + r1(cx - tw * 0.48) + ',' + r1(ry) + ' H' + r1(cx + tw * 0.48), '#78350f', 1.4);
    }
    /* Fan-shaped fronds radiating from crown */
    var cy = topY + h * 0.24;
    var fR = h * 0.27;
    var angles = [-155, -125, -90, -55, -25];
    angles.forEach(function (deg) {
      var rad = deg * Math.PI / 180;
      var x2 = cx + Math.cos(rad) * fR, y2 = cy + Math.sin(rad) * fR;
      var xL = cx + Math.cos(rad - 0.28) * (fR * 0.84), yL = cy + Math.sin(rad - 0.28) * (fR * 0.84);
      var xR = cx + Math.cos(rad + 0.28) * (fR * 0.84), yR = cy + Math.sin(rad + 0.28) * (fR * 0.84);
      s += poly(r1(cx) + ',' + r1(cy) + ' ' + r1(xL) + ',' + r1(yL) + ' ' + r1(x2) + ',' + r1(y2) + ' ' + r1(xR) + ',' + r1(yR), LEAF, GREEN, 1.6);
    });
    /* Optional fruit cluster on left (showing sap is NOT from fruit) */
    if (opts.fruits !== false) {
      s += dot(cx - tw * 1.1, cy + h * 0.1, Math.max(5, h * 0.055), '#422006', LINE) +
        dot(cx - tw * 1.7, cy + h * 0.15, Math.max(5, h * 0.055), '#57534e', LINE);
    }
    /* Flower stalk on right with dripping sap into hanging jar */
    if (opts.jar !== false) {
      var sx = cx + tw * 0.4, sy = cy + h * 0.06;
      var ex = cx + h * 0.28, ey = cy + h * 0.15;
      s += path('M' + r1(sx) + ',' + r1(sy) + ' Q' + r1(cx + h * 0.18) + ',' + r1(sy - 2) + ' ' + r1(ex) + ',' + r1(ey), '#65a30d', 3.5, ' stroke-linecap="round"');
      /* Sap drop */
      s += dot(ex, ey + 7, 2.5, SAP_SOUR, AMBER);
      /* Small hanging jar tied under stalk */
      var jw = Math.max(16, h * 0.17), jh = Math.max(22, h * 0.23);
      s += path('M' + r1(ex - 4) + ',' + r1(ey) + ' L' + r1(ex - jw * 0.35) + ',' + r1(ey + 12) +
        ' M' + r1(ex + 4) + ',' + r1(ey) + ' L' + r1(ex + jw * 0.35) + ',' + r1(ey + 12), LINE, 1.4);
      s += rect(ex - jw / 2, ey + 12, jw, jh, '#ffffff', LINE, 1.8, 4) +
        rect(ex - jw / 2 + 2, ey + 12 + jh * 0.42, jw - 4, jh * 0.54, SAP_FRESH, AMBER, 1.2, 2);
    }
    return s;
  }

  /** Plastic sap can / jug with lid, handle, liquid state, optional sour bubbles, old residue, or ice tub. */
  function sapCan(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var capCol = opts.capColor || BLUE;
    var fillKind = opts.fill || 'fresh';
    var liqCol = fillKind === 'sour' ? SAP_SOUR : fillKind === 'mid' ? SAP_MID : SAP_FRESH;
    var s = '';
    /* Cap and neck */
    s += rect(cx - w * 0.2, ty, w * 0.4, h * 0.13, capCol, LINE, 1.8, 2);
    s += rect(cx - w * 0.15, ty + h * 0.12, w * 0.3, h * 0.1, '#ffffff', LINE, 1.6, 1);
    /* Handle on right shoulder */
    s += path('M' + r1(cx + w * 0.22) + ',' + r1(ty + h * 0.26) + ' H' + r1(lx + w - 4) + ' V' + r1(ty + h * 0.48), LINE, 2.2, ' stroke-linecap="round" stroke-linejoin="round"');
    /* Body */
    s += rect(lx, ty + h * 0.22, w, h * 0.78, '#ffffff', LINE, 2, 7);
    /* Liquid inside */
    var liqTop = ty + h * 0.4;
    var liqH = baseY - liqTop - 3;
    s += rect(lx + 3, liqTop, w - 6, liqH, liqCol, null, 0, 4);
    s += path('M' + r1(lx + 3) + ',' + r1(liqTop) + ' H' + r1(lx + w - 3), AMBER, 1.6);
    /* Optional old sour residue layer at bottom */
    if (opts.residue) {
      s += rect(lx + 3, baseY - Math.max(9, h * 0.14), w - 6, Math.max(6, h * 0.11), SYRUP_DARK, null, 0, 3);
    }
    /* Optional fizz bubbles for sour sap */
    if (opts.bubbles) {
      s += dot(cx - w * 0.18, liqTop + liqH * 0.35, 3, '#ffffff', AMBER) +
        dot(cx + w * 0.12, liqTop + liqH * 0.24, 3.5, '#ffffff', AMBER) +
        dot(cx - w * 0.02, liqTop + liqH * 0.56, 2.8, '#ffffff', AMBER) +
        dot(cx + w * 0.2, liqTop + liqH * 0.62, 2.5, '#ffffff', AMBER) +
        dot(cx - w * 0.1, liqTop - 5, 3, '#ffffff', AMBER) +
        dot(cx + w * 0.1, liqTop - 6, 2.5, '#ffffff', AMBER);
    }
    return s;
  }

  /** Wide shallow palm-sugar boiling pan on a clay stove; lower level = darker thicker syrup. */
  function widePan(cx, baseY, w, h, opts) {
    opts = opts || {};
    var stoveH = h * 0.44;
    var panTopY = baseY - h;
    var panBotY = baseY - stoveH;
    var lx = cx - w / 2, rx = cx + w / 2;
    var level = opts.level || 'high';
    var liqY = level === 'low' ? panTopY + (panBotY - panTopY) * 0.58 :
      level === 'mid' ? panTopY + (panBotY - panTopY) * 0.36 : panTopY + (panBotY - panTopY) * 0.18;
    var liqCol = level === 'low' ? SYRUP_DARK : level === 'mid' ? SUGAR : SAP_FRESH;
    var s = '';
    /* Clay stove base */
    if (opts.stove !== false) {
      s += rect(cx - w * 0.38, panBotY, w * 0.76, stoveH, CLAY, LINE, 2, 4);
      /* Firebox opening */
      var fbW = w * 0.36, fbH = stoveH * 0.66;
      s += rect(cx - fbW / 2, baseY - fbH, fbW, fbH, '#44403c', LINE, 1.6, 3);
      if (opts.fire === 'high') {
        s += poly(r1(cx - fbW * 0.42) + ',' + r1(baseY - 2) + ' ' + r1(cx - fbW * 0.16) + ',' + r1(panBotY - 2) + ' ' +
          r1(cx) + ',' + r1(baseY - fbH * 0.55) + ' ' + r1(cx + fbW * 0.18) + ',' + r1(panBotY - 4) + ' ' +
          r1(cx + fbW * 0.42) + ',' + r1(baseY - 2), RED, ORANGE, 1.6) +
          poly(r1(cx - fbW * 0.24) + ',' + r1(baseY - 2) + ' ' + r1(cx) + ',' + r1(panBotY + 3) + ' ' +
            r1(cx + fbW * 0.24) + ',' + r1(baseY - 2), '#fde047', null, 0);
      } else if (opts.fire === 'low') {
        s += poly(r1(cx - fbW * 0.26) + ',' + r1(baseY - 2) + ' ' + r1(cx) + ',' + r1(baseY - fbH * 0.72) + ' ' +
          r1(cx + fbW * 0.26) + ',' + r1(baseY - 2), ORANGE, RED, 1.2);
      }
    }
    /* Wide pan body (curved basin) */
    s += poly(r1(lx) + ',' + r1(panTopY) + ' ' + r1(rx) + ',' + r1(panTopY) + ' ' +
      r1(cx + w * 0.36) + ',' + r1(panBotY) + ' ' + r1(cx - w * 0.36) + ',' + r1(panBotY), STEEL, LINE, 2.2);
    /* Pan handles */
    s += path('M' + r1(lx - 6) + ',' + r1(panTopY + 3) + ' H' + r1(lx + 2) +
      ' M' + r1(rx - 2) + ',' + r1(panTopY + 3) + ' H' + r1(rx + 6), LINE, 3, ' stroke-linecap="round"');
    /* Syrup fill inside pan */
    var frac = (liqY - panTopY) / (panBotY - panTopY);
    var liqL = lx + w * 0.14 * frac + 3;
    var liqR = rx - w * 0.14 * frac - 3;
    s += poly(r1(liqL) + ',' + r1(liqY) + ' ' + r1(liqR) + ',' + r1(liqY) + ' ' +
      r1(cx + w * 0.34) + ',' + r1(panBotY - 2) + ' ' + r1(cx - w * 0.34) + ',' + r1(panBotY - 2), liqCol, null, 0);
    s += path('M' + r1(liqL) + ',' + r1(liqY) + ' H' + r1(liqR), '#92400e', 1.6);
    /* Optional burnt crust on pan bottom */
    if (opts.burnt) {
      s += rect(cx - w * 0.3, panBotY - 8, w * 0.6, 6, BURNT, null, 0, 2);
    }
    /* Optional rising steam wisps */
    if (opts.steam) {
      [-0.2, 0, 0.2].forEach(function (off) {
        var sx = cx + w * off;
        s += path('M' + r1(sx) + ',' + r1(panTopY - 4) + ' Q' + r1(sx - 5) + ',' + r1(panTopY - 12) + ' ' +
          r1(sx) + ',' + r1(panTopY - 20), SLATE, 2.2, ' stroke-linecap="round"');
      });
    }
    /* Optional wooden stirring paddle */
    if (opts.stir) {
      s += path('M' + r1(cx + w * 0.08) + ',' + r1(panBotY - 4) + ' L' + r1(cx + w * 0.32) + ',' + r1(panTopY - 20), WOOD, 4, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Round golden palm sugar block/cake, optionally inside a jar or wet from humidity. */
  function sugarBlock(cx, baseY, w, h, opts) {
    opts = opts || {};
    var s = '';
    if (opts.jar) {
      var jw = w * 1.45, jh = h * 2.1;
      var jx = cx - jw / 2, jy = baseY - jh;
      s += rect(jx, jy + 10, jw, jh - 10, '#ffffff', LINE, 2, 8);
      if (opts.jar === 'closed') {
        s += rect(jx + jw * 0.14, jy, jw * 0.72, 12, AMBER, LINE, 1.8, 3);
      } else {
        /* Open lid tilted off to the side */
        s += rect(jx + jw * 0.56, jy - 6, jw * 0.54, 10, AMBER, LINE, 1.6, 3);
      }
    }
    /* Domed palm sugar block */
    s += rect(cx - w / 2, baseY - h, w, h - 2, SUGAR, SYRUP_DARK, 2, Math.min(12, h * 0.45));
    s += ellipse(cx, baseY - h + 4, w * 0.34, h * 0.16, '#fde68a', null, 0);
    if (opts.wet) {
      s += ellipse(cx, baseY - 2, w * 0.62, 5, '#bae6fd', SURF, 1.5) +
        dot(cx - w * 0.28, baseY - h * 0.55, 3.5, WATER, SURF) +
        dot(cx + w * 0.3, baseY - h * 0.4, 4, WATER, SURF);
    }
    return s;
  }

  /** Magnified circle showing sugar particles, microbes, acid, gas bubbles, or water. */
  function microbeZoom(cx, cy, r, mode) {
    var bg = mode === 'dry' ? '#fffbeb' : mode === 'sour' ? '#fef3c7' : MIST;
    var s = dot(cx, cy, r, bg, LINE);
    if (mode === 'fresh') {
      [[-0.36, -0.22], [0.26, -0.26], [-0.04, 0.02], [-0.3, 0.28], [0.3, 0.22]].forEach(function (p) {
        s += rect(cx + p[0] * r - 5, cy + p[1] * r - 5, 10, 10, '#ffffff', AMBER, 1.6, 2);
      });
      s += dot(cx + r * 0.06, cy - r * 0.36, 3.5, LEAF, GREEN);
    } else if (mode === 'sour') {
      /* Fewer sugar squares, more microbes, acid red dots, and gas bubbles */
      s += rect(cx - r * 0.34, cy + r * 0.22, 9, 9, '#ffffff', AMBER, 1.5, 2);
      s += ellipse(cx - r * 0.18, cy - r * 0.1, 7, 4, LEAF, GREEN, 1.4) +
        ellipse(cx + r * 0.2, cy + r * 0.16, 7, 4, LEAF, GREEN, 1.4) +
        ellipse(cx + r * 0.14, cy - r * 0.24, 6, 3.5, LEAF, GREEN, 1.4);
      s += dot(cx - r * 0.36, cy - r * 0.24, 4.5, RED, '#991b1b') +
        dot(cx + r * 0.38, cy - r * 0.02, 4.5, RED, '#991b1b') +
        dot(cx - r * 0.04, cy + r * 0.34, 4.5, RED, '#991b1b');
      s += dot(cx - r * 0.04, cy - r * 0.44, 5, '#ffffff', SLATE) +
        dot(cx + r * 0.28, cy - r * 0.42, 4, '#ffffff', SLATE);
    } else if (mode === 'dry') {
      /* Tightly packed golden sugar crystals, almost no water */
      [[-0.36, -0.24], [0, -0.26], [0.34, -0.22], [-0.34, 0.12], [0.02, 0.12], [0.36, 0.14], [-0.16, 0.38], [0.2, 0.38]].forEach(function (p) {
        s += rect(cx + p[0] * r - 6, cy + p[1] * r - 6, 12, 12, SUGAR, SYRUP_DARK, 1.4, 2);
      });
    } else {
      /* wet: sugar crystals separated by water drops and microbes */
      [[-0.34, 0.22], [0.22, 0.24], [-0.08, -0.02]].forEach(function (p) {
        s += rect(cx + p[0] * r - 5, cy + p[1] * r - 5, 10, 10, SUGAR, SYRUP_DARK, 1.4, 2);
      });
      s += dot(cx - r * 0.28, cy - r * 0.24, 5, WATER, SURF) +
        dot(cx + r * 0.28, cy - r * 0.2, 5, WATER, SURF) +
        ellipse(cx + r * 0.02, cy - r * 0.36, 7, 4, LEAF, GREEN, 1.4);
    }
    return s;
  }

  /** Cup of sap with blue litmus paper strip dipped in (turns red at bottom when acid=true). */
  function litmusTest(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var liqY = ty + h * 0.42;
    var s = poly(r1(lx) + ',' + r1(ty + h * 0.24) + ' ' + r1(lx + w) + ',' + r1(ty + h * 0.24) + ' ' +
      r1(lx + w * 0.86) + ',' + r1(baseY) + ' ' + r1(lx + w * 0.14) + ',' + r1(baseY), '#ffffff', LINE, 2);
    s += poly(r1(lx + w * 0.05) + ',' + r1(liqY) + ' ' + r1(lx + w * 0.95) + ',' + r1(liqY) + ' ' +
      r1(lx + w * 0.84) + ',' + r1(baseY - 2) + ' ' + r1(lx + w * 0.16) + ',' + r1(baseY - 2), opts.acid ? SAP_SOUR : SAP_FRESH, null, 0);
    /* Litmus strip */
    s += rect(cx - 6, ty, 12, liqY - ty + 4, '#3b82f6', BLUE, 1.4, 2);
    s += rect(cx - 6, liqY, 12, baseY - liqY - 8, opts.acid ? RED : '#3b82f6', opts.acid ? '#991b1b' : BLUE, 1.4, 1);
    return s;
  }

  /** Small spoon holding white lime powder. */
  function limeSpoon(cx, cy, w, h) {
    return path('M' + r1(cx - w * 0.5) + ',' + r1(cy) + ' H' + r1(cx + w * 0.12), LINE, 3.5, ' stroke-linecap="round"') +
      ellipse(cx + w * 0.28, cy, w * 0.22, h * 0.36, STEEL, LINE, 1.8) +
      ellipse(cx + w * 0.28, cy - h * 0.16, w * 0.17, h * 0.26, LIME, SLATE, 1.4);
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function sourCasePic(kind) {
    if (kind === 'sunWarm') {
      return sunIcon(148, 44, 15) +
        sapCan(82, 156, 68, 86, { capColor: BLUE, fill: 'fresh' });
    }
    if (kind === 'iceTub') {
      return rect(34, 108, 132, 50, MIST, SURF, 2, 8) +
        rect(44, 120, 14, 12, '#ffffff', SURF, 1.4, 2) +
        rect(142, 118, 14, 12, '#ffffff', SURF, 1.4, 2) +
        rect(48, 138, 12, 10, '#ffffff', SURF, 1.4, 2) +
        rect(140, 138, 12, 10, '#ffffff', SURF, 1.4, 2) +
        sapCan(100, 148, 60, 78, { capColor: BLUE, fill: 'fresh' });
    }
    if (kind === 'boilSeal') {
      return widePan(84, 154, 96, 56, { fire: 'low', level: 'high', steam: true }) +
        path('M136,112 H152 M146,106 L152,112 L146,118', SLATE, 2.5, ' stroke-linecap="round" stroke-linejoin="round"') +
        sapCan(168, 154, 30, 54, { capColor: BLUE, fill: 'fresh' });
    }
    if (kind === 'capColor') {
      return sapCan(56, 152, 54, 74, { capColor: BLUE, fill: 'fresh' }) +
        path('M90,114 H110 M104,108 L110,114 L104,120', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        sapCan(144, 152, 54, 74, { capColor: RED, fill: 'fresh' });
    }
    if (kind === 'hutSide') {
      return poly('22,60 100,26 178,60', CLAY, SLATE, 2) +
        path('M32,60 V156 M168,60 V156', SLATE, 2.5) +
        rect(44, 94, 36, 56, '#f8fafc', SLATE, 1.8, 5, ' stroke-dasharray="4 3"') +
        path('M86,122 H112 M105,116 L112,122 L105,128', SLATE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"') +
        sapCan(140, 154, 42, 62, { capColor: BLUE, fill: 'fresh' });
    }
    /* dirtyCan */
    return rect(34, 38, 42, 26, SAP_FRESH, LINE, 1.8, 4) +
      path('M76,56 Q96,62 102,82', AMBER, 3.5, ' stroke-linecap="round"') +
      sapCan(118, 156, 68, 84, { capColor: BLUE, fill: 'fresh', residue: true });
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'shakeAir') {
      return rect(cx - 8, cy - 10, 16, 20, SAP_FRESH, LINE, 1.6, 3) +
        path('M' + (cx - 13) + ',' + (cy - 4) + ' L' + (cx - 13) + ',' + (cy + 4) +
          ' M' + (cx + 13) + ',' + (cy - 4) + ' L' + (cx + 13) + ',' + (cy + 4), SLATE, 1.8);
    }
    if (kind === 'boilPot') {
      return rect(cx - 10, cy - 6, 20, 12, STEEL, LINE, 1.6, 2) +
        poly((cx - 5) + ',' + (cy + 11) + ' ' + cx + ',' + (cy + 6) + ' ' + (cx + 5) + ',' + (cy + 11), ORANGE, RED, 1.2);
    }
    if (kind === 'microGas') {
      return dot(cx - 4, cy + 3, 5, LEAF, GREEN) +
        dot(cx + 5, cy - 5, 4, '#ffffff', SLATE) +
        dot(cx - 2, cy - 8, 3, '#ffffff', SLATE);
    }
    if (kind === 'acidRed') {
      return rect(cx - 4, cy - 11, 8, 11, '#3b82f6', BLUE, 1.3, 1) +
        rect(cx - 4, cy, 8, 11, RED, '#991b1b', 1.3, 1);
    }
    if (kind === 'moreSugar') {
      return rect(cx - 9, cy - 4, 8, 8, '#ffffff', AMBER, 1.4, 1) +
        rect(cx + 1, cy - 4, 8, 8, '#ffffff', AMBER, 1.4, 1) +
        rect(cx - 4, cy - 11, 8, 7, '#ffffff', AMBER, 1.4, 1);
    }
    if (kind === 'baseBlue') {
      return rect(cx - 4, cy - 11, 8, 22, '#3b82f6', BLUE, 1.4, 1);
    }
    if (kind === 'waterDrop') {
      return path('M' + (cx - 12) + ',' + (cy - 7) + ' L' + (cx + 12) + ',' + (cy - 10), SLATE, 2.2) +
        dot(cx - 3, cy + 3, 4.5, WATER, SURF) + dot(cx + 6, cy + 6, 3.5, WATER, SURF);
    }
    if (kind === 'sugarFly') {
      return rect(cx - 4, cy - 9, 8, 8, SUGAR, SYRUP_DARK, 1.3, 1) +
        path('M' + cx + ',' + (cy + 10) + ' V' + (cy + 1), AMBER, 2);
    }
    if (kind === 'rainRoof') {
      return path('M' + (cx - 12) + ',' + (cy - 5) + ' L' + (cx + 12) + ',' + (cy - 5), SLATE, 2.2) +
        path('M' + (cx - 5) + ',' + (cy - 12) + ' L' + (cx - 7) + ',' + (cy + 8) +
          ' M' + (cx + 5) + ',' + (cy - 12) + ' L' + (cx + 3) + ',' + (cy + 8), SURF, 1.8);
    }
    if (kind === 'extraSug') {
      return rect(cx - 10, cy - 5, 9, 9, SUGAR, SYRUP_DARK, 1.4, 1) +
        path('M' + (cx + 3) + ',' + cy + ' H' + (cx + 11) + ' M' + (cx + 7) + ',' + (cy - 4) + ' V' + (cy + 4), RED, 2);
    }
    if (kind === 'lessWater') {
      return rect(cx - 11, cy - 6, 22, 14, '#ffffff', LINE, 1.5, 2) +
        rect(cx - 9, cy + 1, 18, 6, SYRUP_DARK, null, 0, 1) +
        path('M' + cx + ',' + (cy - 7) + ' V' + (cy - 12), SLATE, 1.8);
    }
    if (kind === 'oilMix') {
      return rect(cx - 11, cy - 7, 22, 15, WATER, SURF, 1.4, 2) +
        rect(cx - 9, cy - 5, 18, 5, '#fde047', AMBER, 1.2, 1);
    }
    if (kind === 'panDust') {
      return dot(cx - 5, cy + 2, 2.5, SLATE) + dot(cx + 3, cy - 3, 2.5, SLATE) + dot(cx + 5, cy + 5, 2.5, SLATE);
    }
    if (kind === 'burntNew') {
      return rect(cx - 11, cy - 6, 22, 13, STEEL, LINE, 1.5, 2) +
        rect(cx - 9, cy + 1, 18, 5, BURNT, null, 0, 1);
    }
    if (kind === 'pureSug') {
      return rect(cx - 10, cy - 7, 20, 14, SUGAR, SYRUP_DARK, 1.6, 5);
    }
    if (kind === 'sugarMelt') {
      return rect(cx - 9, cy - 7, 18, 12, SUGAR, SYRUP_DARK, 1.5, 4) +
        dot(cx, cy + 8, 3, WATER, SURF);
    }
    if (kind === 'roofLeak') {
      return path('M' + (cx - 11) + ',' + (cy - 10) + ' L' + (cx - 2) + ',' + (cy + 2) +
        ' M' + (cx + 2) + ',' + (cy - 10) + ' L' + (cx + 11) + ',' + (cy + 2), BLUE, 2);
    }
    /* drawAir */
    return rect(cx - 8, cy - 2, 16, 11, SUGAR, SYRUP_DARK, 1.5, 4) +
      dot(cx - 6, cy - 8, 3.5, WATER, SURF) + dot(cx + 6, cy - 8, 3.5, WATER, SURF);
  }

  /* ---------- Game 1: Sour faster or slower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SOUR_OPTS = [
    q('Chua nhanh hơn', 'Sours faster'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Chua chậm hơn', 'Sours slower')
  ];
  var SOUR_SHORT = [
    q('Nhanh hơn', 'Faster'),
    q('Không đổi', 'Unchanged'),
    q('Chậm hơn', 'Slower')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'sour', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SOUR_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SOUR_CASES = [
    s1Case('p1', 'sunWarm', 'Ra nắng ấm', 'Warm sun', 0,
      q('Giả sử đặt can nước ra chỗ nắng ấm hơn hẳn bóng râm. Nước chua nhanh hay chậm hơn?',
        'Suppose you move the can out into warmer sunlight instead of shade. Does it sour faster or slower?'),
      q('Trời ấm hơn làm các vi sinh vật trong can hoạt động mạnh hơn nên nước chua nhanh hơn.',
        'Warmer conditions make the microbes inside work faster, so the sap sours sooner.')),
    s1Case('p2', 'iceTub', 'Ngâm nước đá', 'Ice water', 2,
      q('Giả sử đặt can nước ngâm trong thùng nước đá lạnh suốt buổi sáng. Nước chua nhanh hay chậm hơn?',
        'Suppose you set the can in a tub of ice water all morning. Does it sour faster or slower?'),
      q('Nhiệt độ lạnh làm vi sinh vật hoạt động chậm hẳn lại nên nước giữ ngọt lâu hơn.',
        'Cold slows the microbes down sharply, so the sap stays sweet much longer.')),
    s1Case('p3', 'boilSeal', 'Nấu sôi sớm', 'Boiled early', 2,
      q('Giả sử đun cho nước sôi kĩ từ sáng rồi rót bình sạch, đậy nắp. Nước chua nhanh hay chậm hơn?',
        'Suppose you heat the sap to a rolling boil early, then cap it in a clean jar. Does it sour faster or slower?'),
      q('Nhiệt độ sôi diệt phần lớn vi sinh vật nên nước giữ được lâu hơn hẳn.',
        'Boiling heat kills most microbes, so the sap keeps much longer.')),
    s1Case('p4', 'capColor', 'Đổi màu nắp', 'Red lid swap', 1,
      q('Giả sử thay chiếc nắp nhựa màu xanh bằng nắp màu đỏ cùng cỡ, đậy kín như cũ. Nước chua thế nào?',
        'Suppose you swap the blue plastic lid for a red one of the same size, sealed the same way. How fast does it sour?'),
      q('Màu sắc chiếc nắp không đổi nhiệt độ hay lượng vi sinh vật trong can nên tốc độ chua gần như không đổi.',
        'Lid colour does not change temperature or microbes inside the can, so souring stays nearly unchanged.')),
    s1Case('p5', 'hutSide', 'Đổi bên chòi', 'Other corner', 1,
      q('Giả sử đặt can bên trái chòi thay vì bên phải, cả hai góc đều râm mát như nhau. Nước chua thế nào?',
        'Suppose you set the can on the left side of the hut instead of the right, both equally shady. How fast does it sour?'),
      q('Cả hai góc chòi đều có bóng râm và độ mát như nhau nên tốc độ chua gần như không đổi.',
        'Both sides of the hut share the same shade and temperature, so souring stays nearly unchanged.')),
    s1Case('p6', 'dirtyCan', 'Can còn cặn', 'Old residue', 0,
      q('Giả sử rót nước tươi vào can còn sót lớp cặn nước chua từ hôm qua. Nước chua nhanh hay chậm hơn?',
        'Suppose you pour fresh sap into a can still holding sour residue from yesterday. Does it sour faster or slower?'),
      q('Lớp cặn cũ mang sẵn rất nhiều vi sinh vật nên chúng làm nước mới hoá chua nhanh hơn hẳn.',
        'Old residue already carries plenty of microbes, so they turn the fresh sap sour much faster.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['shakeAir', 'Ai đó đã lắc can', 'Someone shook can'],
      ['boilPot', 'Nước đang tự sôi', 'Sap is boiling now'],
      ['microGas', 'Sinh khí từ đường', 'Gas made from sugar']
    ], 2,
      q('Can nước thốt nốt để tới trưa nổi nhiều bọt li ti dù không ai lắc. Dấu này nói gì?',
        'A can of palmyra sap left till noon forms many tiny bubbles though nobody shook it. What does this clue tell you?'),
      q('Vi sinh vật trong can đã ăn đường và nhả ra chất khí tạo nên các bọt li ti.',
        'Microbes inside the can fed on sugar and gave off gas, forming those tiny bubbles.')),
    s2Case('s2', [
      ['acidRed', 'Nước đã có acid', 'Acid has formed'],
      ['moreSugar', 'Nước thêm đường', 'More sugar formed'],
      ['baseBlue', 'Nước có nhiều base', 'Rich in base now']
    ], 0,
      q('Nhúng mẩu giấy quỳ xanh vào nước thốt nốt để lâu thấy giấy hoá đỏ. Dấu này nói gì?',
        'Dipping blue litmus paper into old palmyra sap turns it red. What does this clue tell you?'),
      q('Giấy quỳ xanh hoá đỏ cho thấy nước để lâu đã sinh ra acid có vị chua.',
        'Blue litmus turning red shows the old sap now contains sour-tasting acid.')),
    s2Case('s3', [
      ['waterDrop', 'Nước bay lên mái', 'Water rises away'],
      ['sugarFly', 'Đường bay lên theo', 'Sugar rises up too'],
      ['rainRoof', 'Mái tôn bị dột', 'Roof is leaking']
    ], 0,
      q('Hơi bốc lên từ chảo nấu đường gặp mái tôn mát liền đọng thành giọt nước nhạt. Dấu này nói gì?',
        'Steam rising from the sugar pan hits the cool tin roof and condenses into plain water drops. What does this clue tell you?'),
      q('Giọt đọng lại là nước nhạt, chứng tỏ nước bay hơi đi còn đường ở lại trong chảo.',
        'The drops are plain water, showing that water evaporates while sugar stays in the pan.')),
    s2Case('s4', [
      ['extraSug', 'Đun thêm ra đường', 'Heat makes sugar'],
      ['lessWater', 'Bớt nước nên đặc', 'Less water: thicker'],
      ['oilMix', 'Có dầu chảy vào', 'Oil leaked inside']
    ], 1,
      q('Sau nhiều giờ đun, mực nước trong chảo tụt xuống rõ mà nước đường lại sánh hơn hẳn. Dấu này nói gì?',
        'After hours of boiling, the level in the pan drops clearly while the syrup turns much thicker. What does this clue tell you?'),
      q('Nước bay hơi bớt làm đường nằm gọn trong ít nước hơn nên dung dịch đặc sánh lại.',
        'Water evaporated, leaving the sugar in less water so the solution grew thicker.')),
    s2Case('s5', [
      ['panDust', 'Chỉ là bụi bếp rơi', 'Just kitchen dust'],
      ['burntNew', 'Có chất mới tạo ra', 'New substance made'],
      ['pureSug', 'Đường ngon hơn hẳn', 'Sugar tastes better']
    ], 1,
      q('Quên giảm lửa làm đáy chảo bám lớp nâu sẫm, có mùi khét. Dấu này nói gì?',
        'Leaving the fire too high leaves a dark brown, burnt-smelling crust on the pan floor. What does this clue tell you?'),
      q('Đun quá lửa khiến một phần đường biến đổi thành chất mới sẫm màu và khét.',
        'Overheating turned part of the sugar into a dark, burnt new substance.')),
    s2Case('s6', [
      ['sugarMelt', 'Đường tự sinh nước', 'Sugar makes water'],
      ['roofLeak', 'Mưa tạt vào hũ', 'Rain splashed in'],
      ['drawAir', 'Hút ẩm từ khí trời', 'Draws air moisture']
    ], 2,
      q('Viên đường thốt nốt để hở trong nhà vào ngày trời ẩm bị ướt dính mặt ngoài. Dấu này nói gì?',
        'A palm sugar block left uncovered indoors on a damp day turns wet and sticky outside. What does this clue tell you?'),
      q('Đường đã hút hơi nước ẩm từ không khí xung quanh nên bề mặt chảy ướt.',
        'The sugar drew water vapour from the humid air, making its surface wet.'))
  ];

  var GAMES = [
    {
      id: 'sour', task: 'c8ps-t1',
      name: q('Chua nhanh hay chậm?', 'Sour faster or slower?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi một thứ so với can nước thốt nốt ban đầu: can nhựa sạch, để trong bóng râm từ sáng, tới trưa hơi chua. Con đoán tốc độ chua.',
        'Every case is a made-up model changing one thing from a starting can of palmyra sap: a clean plastic can kept in the shade from morning, slightly sour by noon. Predict how fast it sours.'),
      cases: SOUR_CASES
    },
    {
      id: 'sign', task: 'c8ps-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu quanh nước thốt nốt, chảo nấu và viên đường rồi chọn một trong ba ý A, B, C.',
        'Read each observation about palmyra sap, the boiling pan, and palm sugar, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawSour(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += sourCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'faster' : c.answer === 1 ? 'same' : 'slower';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 84 : 28;
      var barCol = c.answer === 0 ? RED : c.answer === 1 ? SLATE : GREEN;
      s += '<g class="found" data-state="' + st + '">';
      s += sapCan(300, 106, 62, 74, {
        capColor: BLUE,
        fill: c.answer === 0 ? 'sour' : c.answer === 1 ? 'mid' : 'fresh',
        bubbles: c.answer === 0
      });
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="speed-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Chua ra sao?', 'How fast?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SOUR_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'sour' ? drawSour(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-palm-sap-w', '.c8ps .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ps .wk-seg{flex-wrap:wrap}.c8ps .wk-seg button{min-height:46px;min-width:48px}.c8ps .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ps'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'sour' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SOUR_CASES: SOUR_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      sunIcon: sunIcon, palmTree: palmTree, sapCan: sapCan, widePan: widePan,
      sugarBlock: sugarBlock, microbeZoom: microbeZoom, litmusTest: litmusTest,
      limeSpoon: limeSpoon, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-palm-sap/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
