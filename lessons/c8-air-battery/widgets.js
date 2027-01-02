/* Widget for c8-air-battery: (1) whether a made-up change to a baseline zinc-air button
 * battery (sticker peeled, 2 small holes on the shell, sitting in a normal room) lets less,
 * nearly unchanged, or more oxygen enter the battery; (2) sorting six everyday or lab events
 * into reactions with oxygen (A), shape or state changes (B), or reactions without oxygen (C).
 * Every guess comes before its result; only the first guess of each case counts. Pure SVG
 * drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|giây|phút|giờ|ngày|tuần|năm|câu|lỗ|viên|lát)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|seconds?|s|minutes?|min|hours?|h|days?|weeks?|years?|yr|cases?|holes?|slices?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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
    RED = '#dc2626', AMBER = '#d97706', ORANGE = '#f97316',
    SILVER = '#cbd5e1', SILVER_LIGHT = '#e2e8f0', BEIGE = '#e7d3b7', BEIGE_DARK = '#b08968',
    ZINC = '#64748b', BROWN = '#92400e';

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

  /** Oxygen molecule: pair of joined red circles. */
  function o2Pair(x, y, r) {
    var rad = r || 4.5;
    return dot(x - rad * 0.85, y, rad, RED, '#991b1b') +
      dot(x + rad * 0.85, y, rad, RED, '#991b1b');
  }

  /** Top-down silver button battery with dark-grey rim, optional black air holes and orange sticker tab. */
  function buttonBattery(cx, cy, r, opts) {
    opts = opts || {};
    var holes = opts.holes === undefined ? 2 : opts.holes;
    var s = dot(cx, cy, r, SILVER, LINE) +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="none" stroke="' + LINE + '" stroke-width="2.4"/>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r * 0.78) + '" fill="' + SILVER_LIGHT + '" stroke="' + SLATE + '" stroke-width="1.2"/>';
    if (holes === 2) {
      s += dot(cx - r * 0.28, cy, Math.max(2.6, r * 0.11), INK) +
        dot(cx + r * 0.28, cy, Math.max(2.6, r * 0.11), INK);
      if (opts.blockOne) {
        s += rect(cx + r * 0.08, cy - r * 0.22, r * 0.4, r * 0.44, ORANGE, '#c2410c', 1.5, 3);
      }
    } else if (holes === 4) {
      var off = r * 0.3;
      s += dot(cx - off, cy - off * 0.65, Math.max(2.4, r * 0.1), INK) +
        dot(cx + off, cy - off * 0.65, Math.max(2.4, r * 0.1), INK) +
        dot(cx - off, cy + off * 0.65, Math.max(2.4, r * 0.1), INK) +
        dot(cx + off, cy + off * 0.65, Math.max(2.4, r * 0.1), INK);
    }
    if (opts.sticker === 'on') {
      s += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r * 0.72) + '" fill="' + ORANGE + '" stroke="#c2410c" stroke-width="1.6"/>' +
        rect(cx + r * 0.45, cy - r * 0.24, r * 0.72, r * 0.48, ORANGE, '#c2410c', 1.6, 5);
    } else if (opts.sticker === 'peeling') {
      s += rect(cx + r * 0.35, cy - r * 0.78, r * 0.85, r * 0.42, ORANGE, '#c2410c', 1.6, 5) +
        path('M' + r1(cx + r * 0.25) + ',' + r1(cy - r * 0.35) + ' Q' + r1(cx + r * 0.65) + ',' + r1(cy - r * 0.82) + ' ' + r1(cx + r * 0.95) + ',' + r1(cy - r * 0.62), '#c2410c', 2);
    }
    return s;
  }

  /** Cross-section of a zinc-air battery showing grey Zn grains and/or white grey-rimmed ZnO grains. */
  function batteryCut(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var s = rect(lx, ty, w, h, SILVER_LIGHT, LINE, 2.4, 8);
    /* Top holes */
    var holes = opts.holes || 2;
    if (holes === 2) {
      s += rect(cx - w * 0.26, ty - 2, 8, 6, '#f8fafc') +
        rect(cx + w * 0.18, ty - 2, 8, 6, '#f8fafc');
    }
    /* Sticker on top */
    if (opts.sealed) {
      s += rect(lx + 4, ty - 8, w - 8, 8, ORANGE, '#c2410c', 1.6, 3) +
        rect(lx + w - 4, ty - 8, 20, 8, ORANGE, '#c2410c', 1.6, 3);
    }
    /* Grains inside: grey Zn or white ZnO with grey border */
    var pts = [[-0.3, 0.72], [-0.1, 0.78], [0.12, 0.74], [0.3, 0.76],
      [-0.22, 0.54], [0.02, 0.58], [0.24, 0.56], [-0.12, 0.42], [0.14, 0.42]];
    var znoCount = opts.znoCount || 0;
    pts.forEach(function (p, i) {
      var gx = cx + w * p[0], gy = ty + h * p[1];
      if (i < znoCount) {
        s += dot(gx, gy, 5.2, '#ffffff', SLATE);
      } else {
        s += dot(gx, gy, 5.2, ZINC, LINE);
      }
    });
    if (opts.o2In) {
      s += o2Pair(cx - w * 0.22, ty - 14, 3.8) + o2Pair(cx + w * 0.22, ty - 14, 3.8) +
        path('M' + r1(cx - w * 0.22) + ',' + r1(ty - 6) + ' V' + r1(ty + 14), RED, 2) +
        path('M' + r1(cx + w * 0.22) + ',' + r1(ty - 6) + ' V' + r1(ty + 14), RED, 2);
    }
    return s;
  }

  /** Behind-the-ear beige bean-shaped hearing aid with a thin clear tube. */
  function hearingAid(cx, cy, scale, opts) {
    opts = opts || {};
    var k = scale || 1;
    var s = '<path d="M' + r1(cx - 18 * k) + ',' + r1(cy - 22 * k) +
      ' C' + r1(cx + 12 * k) + ',' + r1(cy - 32 * k) + ' ' + r1(cx + 26 * k) + ',' + r1(cy + 14 * k) + ' ' + r1(cx + 6 * k) + ',' + r1(cy + 30 * k) +
      ' C' + r1(cx - 10 * k) + ',' + r1(cy + 38 * k) + ' ' + r1(cx - 20 * k) + ',' + r1(cy + 18 * k) + ' ' + r1(cx - 10 * k) + ',' + r1(cy + 2 * k) +
      ' C' + r1(cx - 4 * k) + ',' + r1(cy - 8 * k) + ' ' + r1(cx - 26 * k) + ',' + r1(cy - 14 * k) + ' ' + r1(cx - 18 * k) + ',' + r1(cy - 22 * k) +
      ' Z" fill="' + BEIGE + '" stroke="' + BEIGE_DARK + '" stroke-width="2.2"/>';
    /* Clear ear tube */
    s += path('M' + r1(cx - 14 * k) + ',' + r1(cy - 20 * k) + ' Q' + r1(cx - 34 * k) + ',' + r1(cy - 28 * k) + ' ' + r1(cx - 36 * k) + ',' + r1(cy + 6 * k),
      SURF, 2.4, ' stroke-linecap="round"') +
      dot(cx - 36 * k, cy + 10 * k, 4.5 * k, MIST, SURF);
    /* Battery door line */
    s += path('M' + r1(cx - 6 * k) + ',' + r1(cy + 14 * k) + ' H' + r1(cx + 12 * k), BEIGE_DARK, 1.8);
    if (opts.flower) {
      s += dot(cx + 4 * k, cy + 18 * k, 6 * k, '#f472b6', '#be185d') +
        dot(cx + 4 * k, cy + 18 * k, 2.2 * k, '#fde047');
    }
    if (opts.beep) {
      s += path('M' + r1(cx + 24 * k) + ',' + r1(cy - 16 * k) + ' Q' + r1(cx + 32 * k) + ',' + r1(cy - 8 * k) + ' ' + r1(cx + 24 * k) + ',' + r1(cy), RED, 2.2, ' stroke-linecap="round"') +
        path('M' + r1(cx + 31 * k) + ',' + r1(cy - 22 * k) + ' Q' + r1(cx + 42 * k) + ',' + r1(cy - 8 * k) + ' ' + r1(cx + 31 * k) + ',' + r1(cy + 6 * k), RED, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Glass jar container for gas cases. */
  function jar(cx, baseY, w, h, fill) {
    var lx = cx - w / 2, ty = baseY - h;
    return rect(lx, ty + 10, w, h - 10, fill || '#f8fafc', LINE, 2.2, 10) +
      rect(lx + w * 0.14, ty, w * 0.72, 12, '#cbd5e1', LINE, 2, 3);
  }

  /* Left-side scene for Game 1 (strictly inside x in [16..186], y in [16..164]) */
  function o2CasePic(kind) {
    if (kind === 'packColor') {
      return rect(24, 48, 54, 78, '#fed7aa', ORANGE, 2, 6) +
        buttonBattery(51, 96, 14, { holes: 2 }) +
        path('M86,88 H110 M103,82 L110,88 L103,94', SLATE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"') +
        rect(118, 48, 54, 78, '#d6b89c', BROWN, 2, 6) +
        buttonBattery(145, 96, 14, { holes: 2 });
    }
    if (kind === 'blockOne') {
      return buttonBattery(100, 92, 46, { holes: 2, blockOne: true });
    }
    if (kind === 'lowO2') {
      return jar(100, 152, 114, 116, '#f1f5f9') +
        buttonBattery(100, 118, 26, { holes: 2 }) +
        o2Pair(70, 74, 4);
    }
    if (kind === 'fourHoles') {
      return buttonBattery(100, 92, 46, { holes: 4 });
    }
    if (kind === 'richO2') {
      return jar(100, 152, 114, 116, '#fff1f2') +
        buttonBattery(100, 122, 24, { holes: 2 }) +
        o2Pair(64, 68, 4) + o2Pair(100, 62, 4) + o2Pair(136, 70, 4) +
        o2Pair(66, 94, 4) + o2Pair(134, 96, 4);
    }
    /* swapEar */
    return hearingAid(64, 92, 0.9) +
      path('M92,92 H116 M109,86 L116,92 L109,98', SLATE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"') +
      hearingAid(156, 92, 0.9);
  }

  /* Left-side scene for Game 2 (strictly inside x in [16..186], y in [16..164]) */
  function sortCasePic(kind) {
    if (kind === 'candle') {
      return rect(44, 112, 112, 38, '#fde68a', AMBER, 2, 6) +
        rect(44, 112, 112, 12, '#fbcfe8', '#db2777', 1.6, 4) +
        rect(94, 72, 12, 40, '#ffffff', LINE, 1.8, 2) +
        '<path d="M100,38 Q112,56 100,70 Q88,56 100,38 Z" fill="' + ORANGE + '" stroke="' + RED + '" stroke-width="1.6"/>' +
        o2Pair(62, 54, 4) + o2Pair(138, 54, 4);
    }
    if (kind === 'fizzTab') {
      return rect(64, 54, 72, 96, '#ffffff', LINE, 2.2, 6) +
        rect(66, 82, 68, 66, WATER, SURF, 1.4, 3) +
        dot(100, 134, 9, '#f8fafc', SLATE) +
        dot(88, 114, 3.5, '#ffffff', SURF) + dot(104, 102, 4, '#ffffff', SURF) +
        dot(114, 118, 3, '#ffffff', SURF) + dot(96, 90, 3.2, '#ffffff', SURF) +
        dot(108, 72, 3.5, '#ffffff', SLATE);
    }
    if (kind === 'vinegarSoda') {
      return rect(60, 62, 80, 88, '#ffffff', LINE, 2.2, 6) +
        rect(62, 92, 76, 56, '#fef3c7', AMBER, 1.4, 3) +
        poly('78,146 122,146 112,130 88,130', '#ffffff', SLATE, 1.6) +
        dot(84, 84, 5, '#ffffff', SLATE) + dot(100, 76, 6, '#ffffff', SLATE) +
        dot(116, 86, 5, '#ffffff', SLATE) + dot(92, 66, 4, '#ffffff', SLATE) +
        dot(108, 62, 4.5, '#ffffff', SLATE);
    }
    if (kind === 'iceTray') {
      return rect(34, 72, 132, 64, '#e0f2fe', SURF, 2.2, 8) +
        rect(44, 82, 32, 44, '#bae6fd', BLUE, 1.8, 4) +
        rect(84, 82, 32, 44, '#bae6fd', BLUE, 1.8, 4) +
        rect(124, 82, 32, 44, '#bae6fd', BLUE, 1.8, 4) +
        path('M100,32 V56 M88,44 H112 M92,36 L108,52 M108,36 L92,52', BLUE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'tornPaper') {
      return poly('36,48 92,48 86,86 96,118 82,144 36,144', '#ffffff', LINE, 2) +
        poly('108,48 164,48 164,144 114,144 122,114 104,84', '#ffffff', LINE, 2) +
        path('M52,74 H76 M52,96 H74 M126,74 H148 M128,96 H150', '#cbd5e1', 2);
    }
    /* mgBurn */
    return path('M40,142 L94,88', SLATE, 4.5, ' stroke-linecap="round"') +
      dot(106, 78, 22, '#fef08a', AMBER) +
      dot(106, 78, 11, '#ffffff', ORANGE) +
      path('M106,42 V50 M106,106 V114 M70,78 H78 M134,78 H142 M82,54 L88,60 M124,96 L130,102 M130,54 L124,60 M88,96 L82,102', AMBER, 2.4, ' stroke-linecap="round"') +
      o2Pair(154, 54, 4);
  }

  /* ---------- Game 1: Less or more oxygen into the battery? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var O2_OPTS = [
    q('Ít hơn', 'Less'),
    q('Gần như vẫn thế', 'Nearly unchanged'),
    q('Nhiều hơn', 'More')
  ];
  var O2_SHORT = [
    q('Ít hơn', 'Less'),
    q('Vẫn thế', 'Unchanged'),
    q('Nhiều hơn', 'More')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'o2', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: O2_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var O2_CASES = [
    s1Case('o1', 'packColor', 'Đổi màu vỉ', 'Pack colour', 1,
      q('Giả sử giữ y ca mẫu (đã bóc miếng dán, vỏ 2 lỗ trong phòng), chỉ đổi vỉ giấy màu cam thành màu nâu. Oxygen vô viên pin thế nào?',
        'Suppose we keep the baseline (peeled, 2 holes, normal room) and only change the orange pack to brown. How does oxygen entering change?'),
      q('Màu vỉ giấy không làm lối vô rộng hay hẹp hơn và không đổi lượng oxygen quanh pin, nên oxygen vô gần như vẫn thế.',
        'Pack colour does not widen or narrow the holes or change oxygen around the battery, so oxygen entering stays nearly unchanged.')),
    s1Case('o2', 'blockOne', 'Bịt 1 lỗ', 'Block 1 hole', 0,
      q('Giả sử giữ y ca mẫu (đã bóc miếng dán, vỏ 2 lỗ trong phòng), rồi bịt bớt một lỗ trên vỏ. Oxygen vô viên pin thế nào?',
        'Suppose we keep the baseline (peeled, 2 holes, normal room) and cover one of the two holes. How does oxygen entering change?'),
      q('Chỉ còn một lỗ mở nên lối vô hẹp đi một nửa trong khi oxygen quanh pin giữ nguyên, nên oxygen vô ít hơn.',
        'Only one hole stays open, cutting the entry path in half while outside oxygen stays the same, so less oxygen enters.')),
    s1Case('o3', 'lowO2', 'Hũ ít O₂', 'Low-O₂ jar', 0,
      q('Giả sử giữ y ca mẫu (đã bóc miếng dán, vỏ 2 lỗ), rồi bỏ viên pin vô hũ có ít oxygen hơn không khí. Oxygen vô viên pin thế nào?',
        'Suppose we keep the baseline (peeled, 2 holes) and place the battery in a jar with less oxygen than air. How does oxygen entering change?'),
      q('Hai lỗ vẫn rộng như cũ nhưng oxygen quanh viên pin ít hơn nhiều, nên oxygen thấm vô ít hơn.',
        'Both holes stay just as wide, yet oxygen around the battery is scarcer, so less oxygen enters.')),
    s1Case('o4', 'fourHoles', 'Vỏ 4 lỗ', '4 holes', 2,
      q('Giả sử giữ y ca mẫu trong phòng bình thường, chỉ đổi vỏ pin từ 2 lỗ sang 4 lỗ cùng cỡ. Oxygen vô viên pin thế nào?',
        'Suppose we keep the baseline in a normal room, changing the shell from 2 holes to 4 holes of the same size. How does oxygen entering change?'),
      q('Có 4 lỗ cùng cỡ nên lối vô rộng gấp đôi trong khi oxygen quanh pin vẫn vậy, nên oxygen vô nhiều hơn.',
        'With 4 same-size holes, the entry path is twice as wide while surrounding oxygen stays the same, so more oxygen enters.')),
    s1Case('o5', 'richO2', 'Bình nhiều O₂', 'Rich-O₂ jar', 2,
      q('Giả sử phòng thử nghiệm đặt viên pin ca mẫu (đã bóc, 2 lỗ) vào bình có nhiều oxygen hơn không khí. Oxygen vô viên pin thế nào?',
        'Suppose a test lab puts the baseline battery (peeled, 2 holes) in a jar with more oxygen than air. How does oxygen entering change?'),
      q('Lối vô giữ nguyên 2 lỗ nhưng oxygen quanh pin nhiều hơn hẳn, nên oxygen thấm vô pin nhiều hơn.',
        'The 2 holes stay the same size, yet oxygen around the battery is richer, so more oxygen enters.')),
    s1Case('o6', 'swapEar', 'Đổi bên tai', 'Swap ear', 1,
      q('Giả sử giữ y ca mẫu trong cùng phòng, chỉ đeo máy trợ thính ở tai trái thay vì tai phải. Oxygen vô viên pin thế nào?',
        'Suppose we keep the baseline in the same room and wear the hearing aid on the left ear instead of the right. How does oxygen entering change?'),
      q('Tai trái hay tai phải đều chung không khí phòng và cùng cỡ lỗ pin, nên oxygen vô gần như vẫn thế.',
        'Left or right ear shares the same room air and the same shell holes, so oxygen entering stays nearly unchanged.'))
  ];

  /* ---------- Game 2: Which group does this belong to? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var SORT_OPTS = [
    q('A: Phản ứng có oxygen', 'A: Reaction with oxygen'),
    q('B: Đổi hình hay đổi thể', 'B: Shape or state change'),
    q('C: Phản ứng không có oxygen', 'C: Reaction without oxygen')
  ];
  var SORT_SHORT = [
    q('A: Có O₂', 'A: Uses O₂'),
    q('B: Đổi thể', 'B: Physical'),
    q('C: Không O₂', 'C: No O₂')
  ];
  function s2Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'sort', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SORT_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SORT_CASES = [
    s2Case('s1', 'candle', 'Nến cháy', 'Candle burns', 0,
      q('Cây nến đang cháy trên bánh sinh nhật, sáp nóng lên rồi ngắn dần cùng ngọn lửa sáng. Chuyện này thuộc loại nào?',
        'A candle burns on a birthday cake, getting shorter with a bright flame. Which group does this belong to?'),
      q('Cháy cần oxygen từ không khí để tạo chất mới, nên nến cháy là phản ứng có oxygen (loại A).',
        'Burning needs oxygen from air to make new substances, so a burning candle is a reaction with oxygen (Type A).')),
    s2Case('s2', 'fizzTab', 'Viên sủi', 'Fizzing tablet', 2,
      q('Thả một viên sủi vào li nước lọc, bọt khí nổi lên rào rào dù không đốt nóng. Chuyện này thuộc loại nào?',
        'Drop a fizzing tablet into plain water and gas bubbles rush up without heating. Which group does this belong to?'),
      q('Các chất sẵn trong viên sủi gặp nước phản ứng sinh khí mới mà không cần oxygen không khí (loại C).',
        'Substances inside the tablet react in water to make a new gas without needing oxygen from air (Type C).')),
    s2Case('s3', 'vinegarSoda', 'Giấm + soda', 'Vinegar + soda', 2,
      q('Đổ giấm ăn vào thìa baking soda, hỗn hợp sủi bọt khí mạnh ngay lập tức. Chuyện này thuộc loại nào?',
        'Pour vinegar onto a spoon of baking soda and the mix fizzes strongly right away. Which group does this belong to?'),
      q('Giấm và baking soda phản ứng trực tiếp với nhau sinh khí mới, không cần oxygen tham gia (loại C).',
        'Vinegar and baking soda react directly to form a new gas without oxygen taking part (Type C).')),
    s2Case('s4', 'iceTray', 'Nước thành đá', 'Water freezes', 1,
      q('Đặt khay nước lỏng vào ngăn đá tủ lạnh, vài giờ sau nước đông cứng thành viên đá. Chuyện này thuộc loại nào?',
        'Place a tray of liquid water in a freezer; hours later it freezes into solid ice. Which group does this belong to?'),
      q('Nước chỉ đổi từ thể lỏng sang thể rắn, vẫn là nước chứ không có chất mới (loại B).',
        'Water only changes from liquid to solid; it is still water with no new substance (Type B).')),
    s2Case('s5', 'tornPaper', 'Xé giấy', 'Torn paper', 1,
      q('Một tờ giấy trắng bị xé vụn thành nhiều mảnh nhỏ rải trên bàn. Chuyện này thuộc loại nào?',
        'A white sheet of paper is torn into many small scraps on a desk. Which group does this belong to?'),
      q('Tờ giấy chỉ đổi hình dạng và kích thước, từng mảnh vẫn là giấy như cũ (loại B).',
        'The paper only changes shape and size; every scrap is still paper (Type B).')),
    s2Case('s6', 'mgBurn', 'Đốt dây Mg', 'Mg wire burns', 0,
      q('Trong phòng thí nghiệm, cô đốt dây magnesium thấy cháy sáng rực tạo bột trắng mới. Chuyện này thuộc loại nào?',
        'In the lab, a teacher burns magnesium wire with a bright flame, leaving new white powder. Which group does this belong to?'),
      q('Magnesium phản ứng với oxygen trong không khí tạo oxide màu trắng, nên là phản ứng có oxygen (loại A).',
        'Magnesium reacts with oxygen in air to form a white oxide, so it is a reaction with oxygen (Type A).'))
  ];

  var GAMES = [
    {
      id: 'o2', task: 'c8cy-t1',
      name: q('Oxygen vô viên pin ít hơn hay nhiều hơn?', 'Less or more oxygen into the battery?'),
      rule: q('Ca mẫu giả sử: viên pin đã bóc miếng dán, vỏ có 2 lỗ nhỏ, nằm trong phòng bình thường. Mỗi ca đổi một thứ; đoán oxygen vô pin thế nào.',
        'Made-up baseline: sticker peeled, 2 small holes on the shell, in a normal room. Each case changes one thing; predict how oxygen enters.'),
      cases: O2_CASES
    },
    {
      id: 'sort', task: 'c8cy-t2',
      name: q('Chuyện này thuộc loại nào?', 'Which group does this belong to?'),
      rule: q('Đọc từng hiện tượng rồi xếp vào A (phản ứng có oxygen), B (chỉ đổi hình dạng hay đổi thể) hoặc C (phản ứng không có oxygen).',
        'Read each event and sort it into A (reaction with oxygen), B (shape or state change only), or C (reaction without oxygen).'),
      cases: SORT_CASES
    }
  ];

  var NEED = 4;

  function drawO2(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += o2CasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'less' : c.answer === 1 ? 'same' : 'more';
      var barW = c.answer === 0 ? 34 : c.answer === 1 ? 86 : 142;
      var barCol = c.answer === 0 ? AMBER : c.answer === 1 ? SLATE : GREEN;
      var pairs = c.answer === 0 ? [o2Pair(300, 68, 4.5)]
        : c.answer === 1 ? [o2Pair(278, 68, 4.5), o2Pair(322, 68, 4.5)]
        : [o2Pair(264, 58, 4.5), o2Pair(300, 58, 4.5), o2Pair(336, 58, 4.5), o2Pair(282, 84, 4.5), o2Pair(318, 84, 4.5)];
      s += '<g class="found" data-state="' + st + '">' +
        pairs.join('') +
        rect(226, 118, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 118, barW, 28, barCol, null, 0, 6, ' class="o2-bar"') +
        '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'O₂ vô pin?', 'O₂ entering?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = O2_SHORT[c.answer];
      var rCol = c.answer === 0 ? AMBER : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSort(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += sortCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-group="' + letter + '">' +
        rect(256, 36, 88, 88, '#ffffff', GREEN, 2.5, 14) +
        KL.svg.t(300, 94, letter, letter, { size: 40, weight: 800, fill: GREEN }) +
        checkMark(358, 42) +
        '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Loại A, B, C?', 'Type A, B, C?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SORT_SHORT[c.answer];
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: GREEN }) + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'o2' ? drawO2(c, done) : drawSort(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-air-battery-w', '.c8cy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8cy .wk-seg{flex-wrap:wrap}.c8cy .wk-seg button{min-height:46px;min-width:48px}.c8cy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8cy'), redraw = [];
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, O2_CASES: O2_CASES, SORT_CASES: SORT_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      o2Pair: o2Pair, buttonBattery: buttonBattery, batteryCut: batteryCut,
      hearingAid: hearingAid, jar: jar,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-air-battery/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
