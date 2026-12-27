/* Widget for c8-firefly: (1) whether a test tube with light-making substance, enzyme, and
 * oxygen glows brighter, the same, or dimmer/dark when one factor changes compared with a
 * standard tube; (2) what six clues about fireflies, glow sticks, glow stickers, and bulbs
 * tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. All test
 * tubes in Game 1 are made up (giả sử); Game 2 presents real observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (J|g|kg|L|mL|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (J|g|kg|L|mL|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?)(?![a-z²³])/g, '$1\u00a0$2');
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
    AMBER = '#d97706', ORANGE = '#ea580c', GLOW = '#fde047', GLOW_SOFT = '#fef9c3',
    GLOW_LIME = '#bef264', NIGHT = '#1e293b', DARK = '#334155', WING = '#cbd5e1',
    STICK_BG = '#dcfce7', POT_BG = '#475569';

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
  function rays(cx, cy, rIn, rOut, count, color, w) {
    var s = '';
    for (var i = 0; i < count; i++) {
      var a = i * 2 * Math.PI / count;
      s += path('M' + r1(cx + rIn * Math.cos(a)) + ',' + r1(cy + rIn * Math.sin(a)) +
        ' L' + r1(cx + rOut * Math.cos(a)) + ',' + r1(cy + rOut * Math.sin(a)), color || AMBER, w || 2.2, ' stroke-linecap="round"');
    }
    return s;
  }
  function tube(x, y, w, h, liqFill, glowLevel, square) {
    var rx = square ? 3 : Math.round(w / 2);
    var liqY = y + Math.round(h * 0.42), liqH = h - Math.round(h * 0.42) - 4;
    var s = '';
    if (glowLevel >= 2) s += rays(x + w / 2, liqY + liqH / 2, Math.max(w, liqH) * 0.56, Math.max(w, liqH) * 0.78, 8, AMBER, 2.4);
    else if (glowLevel === 1) s += rays(x + w / 2, liqY + liqH / 2, Math.max(w, liqH) * 0.56, Math.max(w, liqH) * 0.68, 6, AMBER, 1.8);
    s += rect(x - 4, y - 4, w + 8, 8, '#cbd5e1', LINE, 1.8, 3) +
      rect(x, y + 4, w, h - 4, '#ffffff', LINE, 2.2, rx) +
      rect(x + 4, liqY, w - 8, liqH, liqFill || GLOW_SOFT, null, 0, Math.max(2, rx - 3));
    return s;
  }
  function firefly(cx, cy, s, lit) {
    var r = s || 12;
    var out = '';
    if (lit) {
      out += dot(cx + r * 1.45, cy, r * 1.1, GLOW_SOFT) +
        rays(cx + r * 1.45, cy, r * 0.95, r * 1.45, 8, AMBER, 2);
    }
    out += ellipse(cx + r * 0.1, cy - r * 0.72, r * 0.95, r * 0.38, WING, SLATE, 1.5) +
      ellipse(cx + r * 0.1, cy + r * 0.72, r * 0.95, r * 0.38, WING, SLATE, 1.5) +
      ellipse(cx - r * 0.25, cy, r * 0.85, r * 0.52, DARK, INK, 1.8) +
      ellipse(cx + r * 1.15, cy, r * 0.78, r * 0.5, lit ? GLOW_LIME : '#64748b', lit ? AMBER : INK, 1.8) +
      dot(cx - r * 1.25, cy, r * 0.44, INK) +
      path('M' + r1(cx - r * 1.55) + ',' + r1(cy - r * 0.2) + ' L' + r1(cx - r * 2.05) + ',' + r1(cy - r * 0.65) +
        ' M' + r1(cx - r * 1.55) + ',' + r1(cy + r * 0.2) + ' L' + r1(cx - r * 2.05) + ',' + r1(cy + r * 0.65), INK, 1.8, ' stroke-linecap="round"');
    return out;
  }
  function glowStick(x, y, w, h, lit, broken) {
    var fill = lit ? GLOW_LIME : '#e2e8f0';
    var out = '';
    if (lit) {
      out += rect(x - 4, y - 4, w + 8, h + 8, GLOW_SOFT, null, 0, Math.round((h + 8) / 2)) +
        path('M' + r1(x + w * 0.25) + ',' + r1(y - 6) + ' V' + r1(y - 13) +
          ' M' + r1(x + w * 0.5) + ',' + r1(y - 6) + ' V' + r1(y - 14) +
          ' M' + r1(x + w * 0.75) + ',' + r1(y - 6) + ' V' + r1(y - 13) +
          ' M' + r1(x + w * 0.25) + ',' + r1(y + h + 6) + ' V' + r1(y + h + 13) +
          ' M' + r1(x + w * 0.5) + ',' + r1(y + h + 6) + ' V' + r1(y + h + 14) +
          ' M' + r1(x + w * 0.75) + ',' + r1(y + h + 6) + ' V' + r1(y + h + 13), GREEN, 2, ' stroke-linecap="round"');
    }
    out += rect(x, y, w, h, fill, lit ? GREEN : LINE, 2.2, Math.round(Math.min(w, h) / 2));
    if (!broken) {
      out += rect(x + w * 0.22, y + h * 0.28, w * 0.56, h * 0.44, '#ffffff', SLATE, 1.4, 3);
    } else {
      out += path('M' + r1(x + w * 0.35) + ',' + r1(y + h * 0.35) + ' L' + r1(x + w * 0.5) + ',' + r1(y + h * 0.65) +
        ' L' + r1(x + w * 0.65) + ',' + r1(y + h * 0.35), GREEN, 1.8, ' stroke-linecap="round"');
    }
    return out;
  }
  function bulb(cx, cy, r, lit) {
    var out = '';
    if (lit) {
      out += dot(cx, cy, r * 1.38, '#ffedd5') +
        rays(cx, cy, r * 1.15, r * 1.55, 8, ORANGE, 2.4);
    }
    out += dot(cx, cy, r, lit ? GLOW : '#f1f5f9', lit ? ORANGE : LINE) +
      path('M' + r1(cx - r * 0.35) + ',' + r1(cy + r * 0.45) + ' L' + r1(cx - r * 0.2) + ',' + r1(cy - r * 0.15) +
        ' L' + r1(cx) + ',' + r1(cy + r * 0.1) + ' L' + r1(cx + r * 0.2) + ',' + r1(cy - r * 0.15) +
        ' L' + r1(cx + r * 0.35) + ',' + r1(cy + r * 0.45), lit ? RED : SLATE, 2.2, ' stroke-linecap="round" stroke-linejoin="round"') +
      rect(cx - r * 0.42, cy + r * 0.88, r * 0.84, r * 0.52, '#cbd5e1', LINE, 1.8, 3) +
      path('M' + r1(cx - r * 0.35) + ',' + r1(cy + r * 1.14) + ' H' + r1(cx + r * 0.35), LINE, 1.6);
    return out;
  }
  function flame(cx, y, s) {
    var r = s || 10;
    return '<path d="M' + r1(cx) + ',' + r1(y - r * 1.3) +
      ' Q' + r1(cx + r) + ',' + r1(y - r * 0.2) + ' ' + r1(cx + r * 0.65) + ',' + r1(y + r * 0.6) +
      ' Q' + r1(cx) + ',' + r1(y + r) + ' ' + r1(cx - r * 0.65) + ',' + r1(y + r * 0.6) +
      ' Q' + r1(cx - r) + ',' + r1(y - r * 0.2) + ' ' + r1(cx) + ',' + r1(y - r * 1.3) +
      ' Z" fill="' + ORANGE + '" stroke="' + RED + '" stroke-width="1.8"/>' +
      '<path d="M' + r1(cx) + ',' + r1(y - r * 0.45) +
      ' Q' + r1(cx + r * 0.4) + ',' + r1(y + r * 0.1) + ' ' + r1(cx) + ',' + r1(y + r * 0.5) +
      ' Q' + r1(cx - r * 0.4) + ',' + r1(y + r * 0.1) + ' ' + r1(cx) + ',' + r1(y - r * 0.45) + ' Z" fill="' + GLOW + '"/>';
  }
  function candle(cx, yBottom, w, h, lit) {
    var topY = yBottom - h;
    return rect(cx - w / 2, topY, w, h, '#fef3c7', AMBER, 2, 4) +
      path('M' + r1(cx) + ',' + r1(topY) + ' V' + r1(topY - 8), INK, 2) +
      (lit ? flame(cx, topY - 18, 10) : '');
  }
  function thermo(x, y, h, level, color) {
    var fillH = Math.round(h * level);
    return rect(x - 6, y, 12, h, '#ffffff', LINE, 1.8, 6, ' class="thermo" data-level="' + r1(level) + '"') +
      rect(x - 3.5, y + h - fillH, 7, fillH, color || RED, null, 0, 3) +
      dot(x, y + h + 5, 9, color || RED, LINE);
  }
  function o2Dot(x, y) {
    return dot(x - 3.5, y, 4, SURF, BLUE) + dot(x + 3.5, y, 4, SURF, BLUE);
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function tubeCasePic(kind) {
    if (kind === 'addSub') {
      return tube(76, 56, 44, 98, GLOW_SOFT, 1) +
        rect(90, 20, 16, 18, '#e2e8f0', LINE, 1.8, 3) +
        path('M98,38 L98,46', LINE, 2.2) +
        dot(98, 52, 4.5, AMBER, INK) + dot(98, 66, 4.5, AMBER, INK) +
        KL.svg.arrow(136, 40, 136, 84, AMBER, 4);
    }
    if (kind === 'noAir') {
      return rect(32, 34, 114, 122, '#f8fafc', LINE, 2.2, 10) +
        tube(68, 52, 42, 92, GLOW_SOFT, 0) +
        KL.svg.arrow(132, 92, 178, 92, RED, 4.5) +
        o2Dot(156, 60) + o2Dot(164, 122);
    }
    if (kind === 'boiledEnz') {
      return rect(44, 42, 112, 78, POT_BG, INK, 2.2, 10) +
        rect(52, 52, 96, 58, MIST, null, 0, 6) +
        dot(82, 72, 6, GREEN, INK) + dot(112, 82, 6, GREEN, INK) +
        crossMark(132, 64, 6) +
        flame(82, 142, 9) + flame(118, 142, 9);
    }
    if (kind === 'squareTube') {
      return tube(36, 54, 40, 96, GLOW_SOFT, 1) +
        KL.svg.arrow(86, 102, 118, 102, SURF, 4.5) +
        tube(128, 54, 42, 96, GLOW_SOFT, 1, true);
    }
    if (kind === 'newLabel') {
      return tube(78, 48, 44, 104, GLOW_SOFT, 1) +
        rect(128, 68, 44, 30, '#fef3c7', AMBER, 2, 4) +
        path('M136,78 H164 M136,88 H156', LINE, 2.2, ' stroke-linecap="round"') +
        KL.svg.arrow(126, 84, 112, 84, BLUE, 3.5);
    }
    /* bubbleAir */
    return tube(72, 46, 48, 108, GLOW_SOFT, 1) +
      path('M162,36 H132 V134 H104', SURF, 3.5, ' stroke-linecap="round" stroke-linejoin="round"') +
      dot(96, 122, 4, MIST, SURF) + dot(90, 106, 4.5, MIST, SURF) + dot(100, 92, 4, MIST, SURF) +
      o2Dot(162, 64);
  }

  /* Every miniIcon stays strictly inside x in [48, 80] and y in [yc - 16, yc + 16] */
  function miniIcon(cx, cy, kind) {
    if (kind === 'cell') {
      return rect(cx - 12, cy - 8, 22, 16, '#e2e8f0', LINE, 1.8, 3) +
        rect(cx + 10, cy - 4, 4, 8, LINE, null, 0, 1) +
        path('M' + (cx - 5) + ',' + cy + ' H' + (cx + 3), RED, 2.2);
    }
    if (kind === 'warm') {
      return flame(cx, cy + 2, 8);
    }
    if (kind === 'mix') {
      return dot(cx - 6, cy + 2, 7, MIST, BLUE) + dot(cx + 6, cy + 2, 7, GLOW_LIME, GREEN) +
        path('M' + (cx - 4) + ',' + (cy - 10) + ' L' + (cx + 4) + ',' + (cy - 10), GREEN, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'empty') {
      return rect(cx - 12, cy - 10, 24, 20, '#f8fafc', LINE, 1.8, 4) +
        path('M' + (cx - 6) + ',' + (cy - 4) + ' L' + (cx + 6) + ',' + (cy + 4) + ' M' + (cx + 6) + ',' + (cy - 4) + ' L' + (cx - 6) + ',' + (cy + 4), SLATE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'intact') {
      return rect(cx - 13, cy - 7, 26, 14, '#e2e8f0', LINE, 1.8, 7) +
        rect(cx - 7, cy - 3, 14, 6, '#ffffff', SLATE, 1.4, 2);
    }
    if (kind === 'star') {
      return dot(cx, cy, 10, GLOW_SOFT, AMBER) +
        rays(cx, cy, 10, 14, 6, AMBER, 1.8);
    }
    if (kind === 'chem') {
      return dot(cx - 6, cy + 2, 7, GLOW_SOFT, AMBER) + dot(cx + 6, cy + 2, 7, GLOW_LIME, GREEN) +
        path('M' + (cx - 2) + ',' + (cy - 10) + ' L' + (cx + 4) + ',' + (cy - 10), RED, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'enz') {
      return dot(cx, cy, 10, '#bbf7d0', GREEN) + dot(cx, cy, 4, GREEN);
    }
    if (kind === 'mate') {
      return dot(cx - 7, cy, 5, GLOW_LIME, GREEN) + dot(cx + 7, cy, 5, GLOW_LIME, GREEN) +
        path('M' + (cx - 2) + ',' + cy + ' H' + (cx + 2), AMBER, 2);
    }
    if (kind === 'warn') {
      return '<polygon points="' + cx + ',' + (cy - 12) + ' ' + (cx - 12) + ',' + (cy + 10) + ' ' + (cx + 12) + ',' + (cy + 10) + '" fill="' + GLOW + '" stroke="' + RED + '" stroke-width="2" stroke-linejoin="round"/>' +
        path('M' + cx + ',' + (cy - 4) + ' V' + (cy + 3), RED, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'egg') {
      return ellipse(cx, cy, 8, 11, GLOW_SOFT, AMBER, 1.8);
    }
    if (kind === 'fade') {
      return dot(cx - 6, cy, 6, GLOW, AMBER) + dot(cx + 7, cy, 5, '#cbd5e1', SLATE);
    }
    if (kind === 'code') {
      return rect(cx - 13, cy - 8, 9, 6, GLOW_LIME, GREEN, 1.5, 2) +
        rect(cx, cy - 8, 13, 6, GLOW_LIME, GREEN, 1.5, 2) +
        rect(cx - 13, cy + 3, 13, 6, GLOW, AMBER, 1.5, 2) +
        rect(cx + 4, cy + 3, 9, 6, GLOW, AMBER, 1.5, 2);
    }
    if (kind === 'wind') {
      return path('M' + (cx - 12) + ',' + (cy - 5) + ' H' + (cx + 10) + ' M' + (cx - 8) + ',' + (cy + 5) + ' H' + (cx + 12), SURF, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'ash') {
      return dot(cx - 5, cy + 5, 4, SLATE) + dot(cx + 4, cy + 6, 5, DARK) + flame(cx, cy - 5, 6);
    }
    /* sameWire */
    return dot(cx, cy - 2, 9, GLOW_SOFT, ORANGE) +
      rect(cx - 4, cy + 7, 8, 5, '#cbd5e1', LINE, 1.5, 2);
  }

  /* ---------- Game 1: Brighter or dimmer tube? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var BRIGHT_OPTS = [
    q('Sáng hơn ống chuẩn', 'Brighter than standard'),
    q('Vẫn sáng như cũ', 'Same brightness'),
    q('Yếu hơn hay tắt', 'Dimmer or dark')
  ];
  var BRIGHT_SHORT = [
    q('Sáng hơn', 'Brighter'),
    q('Vẫn thế', 'Same glow'),
    q('Yếu hay tắt', 'Dim or dark')
  ];
  function brCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'bright', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: BRIGHT_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var BRIGHT = [
    brCase('br1', 'addSub', 'Thêm chất', 'More liquid', 0,
      q('Giả sử nhỏ thêm chất phát sáng vào ống chuẩn, lượng enzyme và oxygen giữ nguyên. Ánh sáng đổi thế nào?',
        'Suppose you add more light-making substance to the standard tube, keeping enzyme and oxygen the same. How does the glow change?'),
      q('Có thêm chất phản ứng khi enzyme và oxygen vẫn sẵn nên phản ứng chạy mạnh hơn, ống sáng hơn.',
        'Adding more reacting substance while enzyme and oxygen are present speeds the reaction, making the tube brighter.')),
    brCase('br2', 'noAir', 'Hút hết O₂', 'Remove O₂', 2,
      q('Giả sử hút sạch khí oxygen ra khỏi ống chuẩn rồi đậy kín, dung dịch giữ nguyên. Ánh sáng đổi thế nào?',
        'Suppose all oxygen gas is pumped out of the standard tube and it is sealed, keeping the liquid unchanged. How does the glow change?'),
      q('Thiếu oxygen thì chất phát sáng không còn phản ứng được, nên ánh sáng yếu hẳn rồi tắt.',
        'Without oxygen the light-making substance can no longer react, so the glow fades and goes dark.')),
    brCase('br3', 'boiledEnz', 'Đun enzyme', 'Boiled enzyme', 2,
      q('Giả sử thay bằng enzyme đã đun sôi kĩ rồi để nguội hẳn, mọi thứ khác như ống chuẩn. Ánh sáng đổi thế nào?',
        'Suppose the enzyme was boiled thoroughly and cooled back down before use, all else matching the standard tube. How does the glow change?'),
      q('Đun sôi làm hỏng enzyme. Mất chất xúc tác giúp sức, phản ứng chậm hẳn nên ống yếu hay tắt.',
        'Boiling damages the enzyme. Without a working catalyst the reaction slows right down, leaving the tube dim or dark.')),
    brCase('br4', 'squareTube', 'Ống vuông', 'Square tube', 1,
      q('Giả sử rót nguyên lượng dung dịch của ống chuẩn sang một ống hình vuông trong suốt cùng kích cỡ. Ánh sáng đổi thế nào?',
        'Suppose you pour the exact contents of the standard tube into a clear square tube of the same size. How does the glow change?'),
      q('Đổi hình dáng ống không làm đổi lượng chất hay oxygen bên trong nên độ sáng vẫn như cũ.',
        'Changing the tube shape does not alter the chemicals or oxygen inside, so brightness stays the same.')),
    brCase('br5', 'newLabel', 'Đổi nhãn', 'New label', 1,
      q('Giả sử dán thêm mảnh giấy ghi nhãn khác lên mép trên mặt ngoài ống chuẩn, không che dung dịch. Ánh sáng đổi thế nào?',
        'Suppose you stick a different paper label onto the upper outside rim of the standard tube without covering the liquid. How does the glow change?'),
      q('Nhãn giấy bên ngoài không ảnh hưởng gì tới phản ứng bên trong nên ống vẫn sáng như cũ.',
        'A paper label outside does not affect the reaction inside, so the glow stays the same.')),
    brCase('br6', 'bubbleAir', 'Sục khí vào', 'Bubble air', 0,
      q('Giả sử sục thêm bọt không khí nhẹ vào ống chuẩn đang hơi ít oxygen, lượng chất khác giữ nguyên. Ánh sáng đổi thế nào?',
        'Suppose you gently bubble extra air into the standard tube that was slightly low on oxygen, keeping other amounts equal. How does the glow change?'),
      q('Bọt không khí cung cấp thêm oxygen cho chất phát sáng nên phản ứng mạnh hơn, ống sáng hơn.',
        'Air bubbles supply extra oxygen to the light-making substance, boosting the reaction so the tube glows brighter.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['cell', 'Đánh thức pin nhỏ', 'Wakes a tiny cell'],
      ['warm', 'Tay làm que nóng', 'Hand warms stick'],
      ['mix', 'Hai chất trộn nhau', 'Two liquids mix']
    ], 2,
      q('Que phát sáng mua về để yên trong hộp thì tối; bẻ nhẹ nghe tiếng tách mới bắt đầu sáng. Dấu này nói gì?',
        'A new glow stick sits dark in its box; bending it until it snaps makes it start glowing. What does this clue tell you?'),
      q('Bên trong có ống mỏng ngăn hai dung dịch. Bẻ làm vỡ ống để chúng trộn vào nhau và phản ứng phát sáng.',
        'A thin inner tube separates two liquids. Bending breaks it so they mix and react to produce light.')),
    sCase('s2', [
      ['empty', 'Chất phản ứng hết', 'Reactants used up'],
      ['cell', 'Pin nhỏ đã cạn', 'Tiny cell drained'],
      ['intact', 'Ống nhỏ chưa vỡ', 'Inner tube intact']
    ], 0,
      q('Một que phát sáng đã sáng cả đêm rồi tắt hẳn; hôm sau bẻ thêm vài chỗ nữa vẫn tối om. Dấu này nói gì?',
        'A glow stick shone all night and went completely dark; bending it again the next day gives no light. What does this tell you?'),
      q('Các chất tham gia phản ứng trong que đã biến đổi hết thành chất mới nên bẻ thêm cũng không sáng lại.',
        'The reacting substances inside have all turned into new matter, so bending it again cannot restart the glow.')),
    sCase('s3', [
      ['star', 'Tích sáng, vật lí', 'Stores light only'],
      ['chem', 'Tạo chất phát mới', 'Makes new matter'],
      ['enz', 'Có enzyme đom đóm', 'Has firefly enzyme']
    ], 0,
      q('Miếng dán ngôi sao dạ quang chỉ sáng sau khi được chiếu đèn phòng; tối lâu thì mờ, chiếu đèn lại sáng tiếp. Dấu này nói gì?',
        'A glow-in-the-dark star sticker shines only after room light hits it, fades in the dark, and brightens again under light. What does this show?'),
      q('Miếng dạ quang chỉ tích ánh sáng rồi nhả dần ra và dùng lại nhiều lần, khác với que phát sáng chạy bằng phản ứng hoá học.',
        'The sticker merely stores light and releases it repeatedly, unlike a glow stick powered by a chemical reaction.')),
    sCase('s4', [
      ['mate', 'Gọi bạn cùng loài', 'Calling a mate'],
      ['warn', 'Báo vị dở, tự vệ', 'Warns predators'],
      ['egg', 'Sưởi ấm vỏ trứng', 'Warms egg shell']
    ], 1,
      q('Ở nhiều loài đom đóm, ngay cả trứng và ấu trùng chưa tìm bạn cũng phát sáng mờ trong đêm. Dấu này nói gì?',
        'In many firefly species, even eggs and larvae that do not look for mates glow faintly at night. What does this clue tell you?'),
      q('Ánh sáng mờ có thể báo cho kẻ săn biết chúng có vị khó ăn, nên phát sáng còn giúp tự vệ.',
        'The faint glow may warn predators that they taste bad, showing that glowing also serves as a defence.')),
    sCase('s5', [
      ['fade', 'Loài kia sắp tắt', 'One is fading out'],
      ['code', 'Nhận ra cùng loài', 'Species mate code'],
      ['wind', 'Gió đổi nhịp chớp', 'Wind alters blink']
    ], 1,
      q('Trên cùng bãi cỏ tối, hai loài đom đóm bay lẫn nhau nhưng mỗi loài chớp theo nhịp dài ngắn riêng. Dấu này nói gì?',
        'Over the same dark meadow, two firefly species fly together yet each blinks in its own pattern of dashes. What does this show?'),
      q('Mỗi loài có nhịp chớp riêng như tín hiệu nhận diện để tìm đúng bạn cùng loài trong bóng tối.',
        'Each species has its own blink rhythm acting like a signal so partners find the right species in the dark.')),
    sCase('s6', [
      ['ash', 'Cháy thành tro mới', 'Burns to new ash'],
      ['enz', 'Có enzyme đom đóm', 'Firefly enzymes'],
      ['sameWire', 'Không có chất mới', 'No new substance']
    ], 2,
      q('Bóng đèn sợi đốt sáng nhiều giờ liền; khi tắt, mở ra thấy dây kim loại bên trong vẫn nguyên chất cũ. Dấu này nói gì?',
        'A filament bulb glows for many hours, yet once switched off the metal wire inside is still the same substance. What does this tell you?'),
      q('Dây kim loại trong bóng đèn không biến thành chất khác; không phải nguồn sáng nào cũng là phản ứng hoá học.',
        'The metal wire does not turn into a new substance; not every light source works through a chemical reaction.'))
  ];

  var GAMES = [
    {
      id: 'bright', task: 'c8ff-t1',
      name: q('Ống nghiệm sáng hơn hay yếu hơn?', 'Brighter or dimmer tube?'),
      rule: q('Mọi ống thử đều là giả sử, chỉ đổi đúng một thứ so với ống chuẩn (có enzyme, ít chất phát sáng, hơi ít oxygen). Con đoán ống sáng hơn, vẫn thế hay yếu hơn.',
        'Every test tube is made up and changes just one thing from a standard tube (has enzyme, little light-making substance, slightly low oxygen). Guess brighter, same, or dimmer.'),
      cases: BRIGHT
    },
    {
      id: 'sign', task: 'c8ff-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng về đom đóm, que phát sáng và nguồn sáng khác rồi chọn một trong ba ý A, B, C.',
        'Read each clue about fireflies, glow sticks, and other lights, then pick A, B, or C to match what it tells you.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawBright(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="8" width="184" height="164" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    /* Left: what changed compared with standard tube */
    s += tubeCasePic(c.kind);
    s += path('M200,12 V172', '#cbd5e1', 2);

    /* Right: before vs after guess */
    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'brighter' : c.answer === 1 ? 'same' : 'dimmer';
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += tube(276, 42, 46, 108, GLOW, 2) +
          dot(352, 44, 15, '#ffffff', GREEN) + checkMark(352, 44);
      } else if (c.answer === 1) {
        s += tube(276, 42, 46, 108, GLOW_SOFT, 1) +
          dot(352, 44, 15, '#ffffff', BLUE) +
          path('M344,40 H360 M344,48 H360', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += tube(276, 42, 46, 108, '#cbd5e1', 0) +
          dot(352, 44, 15, '#ffffff', RED) + crossMark(352, 44, 6);
      }
      s += '</g>';
    }

    /* Bottom captions strictly below y = 172 */
    s += KL.svg.t(100, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, 'Sáng hơn?', 'Brighter?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = BRIGHT_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 206, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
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
      s += KL.svg.t(24, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(64, yc, row[0]) +
        KL.svg.t(220, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'bright' ? drawBright(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-firefly-w', '.c8ff .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ff .wk-seg{flex-wrap:wrap}.c8ff .wk-seg button{min-height:46px;min-width:48px}.c8ff .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ff'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'bright' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, BRIGHT: BRIGHT, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, rays: rays,
      tube: tube, firefly: firefly, glowStick: glowStick, bulb: bulb,
      flame: flame, candle: candle, thermo: thermo, o2Dot: o2Dot,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-firefly/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
