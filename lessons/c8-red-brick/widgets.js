/* Widget for c8-red-brick: (1) whether a made-up change to a baseline red brick (redness
 * level 5 on a 10-level colour card) makes the fired brick paler, nearly the same, or redder;
 * (2) what six observations about ringing bricks, round holes, white powder on new walls,
 * lighter fired bricks, centuries-old red shards, and slight shrinkage tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. Pure SVG drawing
 * helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|giờ|phút|ngày|năm|câu|viên|mức)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|hours?|h|minutes?|min|days?|years?|yr|cases?|bricks?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#2563eb',
    OXY = '#2563eb', IRON = '#78350f', CLAY = '#9ca3af', CLAY_DARK = '#78716c',
    RAW_BRICK = '#94a3b8', RED_BRICK = '#d9480f', RED_DARK = '#9a3412',
    PALE_BRICK = '#f59e0b', WHITE_CLAY = '#e2e8f0', KILN = '#475569',
    FIRE = '#f97316', FIRE_IN = '#fde047', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', BLACK_CORE = '#334155';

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

  /** Grey-brown clay lump, optionally with dark-brown iron dots or pale white clay tone. */
  function clayLump(cx, cy, w, h, opts) {
    opts = opts || {};
    var fill = opts.white ? WHITE_CLAY : CLAY;
    var stroke = opts.white ? SLATE : CLAY_DARK;
    var s = ellipse(cx, cy + h * 0.08, w * 0.48, h * 0.36, fill, stroke, 2) +
      ellipse(cx - w * 0.16, cy - h * 0.12, w * 0.3, h * 0.26, fill, stroke, 1.8) +
      ellipse(cx + w * 0.18, cy - h * 0.06, w * 0.26, h * 0.24, fill, stroke, 1.8);
    if (opts.iron) {
      var n = opts.iron === 'many' ? 6 : 3;
      var pts = [[-0.22, 0.04], [0.14, 0.12], [-0.02, -0.1], [0.24, -0.06], [-0.14, 0.2], [0.06, 0.22]];
      for (var i = 0; i < n; i++) {
        s += dot(cx + w * pts[i][0], cy + h * pts[i][1], 4, IRON);
      }
    }
    return s;
  }

  /** Unfired grey brick rectangle, optional white slip coat or mould stamp. */
  function rawBrick(cx, cy, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = cy - h / 2;
    var s = rect(lx, ty, w, h, RAW_BRICK, LINE, 2.2, 4);
    if (opts.holes) {
      s += dot(cx - w * 0.22, cy, Math.min(w, h) * 0.16, '#f1f5f9', LINE) +
        dot(cx + w * 0.22, cy, Math.min(w, h) * 0.16, '#f1f5f9', LINE);
    }
    if (opts.whiteSlip) {
      s += rect(lx, ty, w, h * 0.24, '#f8fafc', SLATE, 1.6, 3);
    }
    if (opts.stamp) {
      s += rect(cx - w * 0.24, cy - h * 0.2, w * 0.48, h * 0.4, '#cbd5e1', LINE, 1.5, 2);
    }
    return s;
  }

  /** Fired red-orange brick rectangle with 2 round holes (or solid / broken dark core / pale / deep). */
  function redBrick(cx, cy, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = cy - h / 2;
    var fill = opts.tone === 'pale' ? '#f59e0b'
      : opts.tone === 'cream' ? '#fde68a'
      : opts.tone === 'deep' ? '#991b1b'
      : opts.tone === 'blotchy' ? '#b45309'
      : RED_BRICK;
    var s = rect(lx, ty, w, h, fill, RED_DARK, 2.2, 4);
    if (opts.blotchy) {
      s += ellipse(cx - w * 0.18, cy - h * 0.08, w * 0.18, h * 0.22, BLACK_CORE, null, 0) +
        ellipse(cx + w * 0.2, cy + h * 0.12, w * 0.15, h * 0.2, BLACK_CORE, null, 0);
    }
    if (opts.blackCore) {
      s += rect(lx + w * 0.18, ty + h * 0.22, w * 0.64, h * 0.56, BLACK_CORE, INK, 1.6, 3);
    } else if (!opts.solid) {
      var hr = Math.min(w, h) * 0.17;
      s += dot(cx - w * 0.22, cy, hr, '#f8fafc', RED_DARK) +
        dot(cx + w * 0.22, cy, hr, '#f8fafc', RED_DARK);
    }
    return s;
  }

  /** Dark-grey dome kiln with orange fire inside. */
  function kilnDome(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, rx = cx + w / 2, ty = baseY - h;
    var d = 'M' + r1(lx) + ',' + r1(baseY) + ' L' + r1(lx) + ',' + r1(ty + h * 0.45) +
      ' Q' + r1(lx) + ',' + r1(ty) + ' ' + r1(cx) + ',' + r1(ty) +
      ' Q' + r1(rx) + ',' + r1(ty) + ' ' + r1(rx) + ',' + r1(ty + h * 0.45) +
      ' L' + r1(rx) + ',' + r1(baseY) + ' Z';
    var s = '<path d="' + d + '" fill="' + KILN + '" stroke="' + INK + '" stroke-width="2.2"/>';
    /* Chimney */
    s += rect(cx - w * 0.12, ty - h * 0.18, w * 0.24, h * 0.22, KILN, INK, 2, 2);
    /* Fire arch opening */
    var fw = w * 0.48, fh = h * 0.46;
    var fd = 'M' + r1(cx - fw / 2) + ',' + r1(baseY) + ' L' + r1(cx - fw / 2) + ',' + r1(baseY - fh * 0.55) +
      ' Q' + r1(cx) + ',' + r1(baseY - fh * 1.1) + ' ' + r1(cx + fw / 2) + ',' + r1(baseY - fh * 0.55) +
      ' L' + r1(cx + fw / 2) + ',' + r1(baseY) + ' Z';
    s += '<path d="' + fd + '" fill="#1e293b" stroke="' + INK + '" stroke-width="1.6"/>';
    /* Orange flame inside */
    s += poly(r1(cx - fw * 0.34) + ',' + r1(baseY - 2) + ' ' + r1(cx - fw * 0.14) + ',' + r1(baseY - fh * 0.62) + ' ' +
      r1(cx) + ',' + r1(baseY - fh * 0.85) + ' ' + r1(cx + fw * 0.18) + ',' + r1(baseY - fh * 0.55) + ' ' +
      r1(cx + fw * 0.34) + ',' + r1(baseY - 2), FIRE, null, 0);
    s += poly(r1(cx - fw * 0.16) + ',' + r1(baseY - 2) + ' ' + r1(cx) + ',' + r1(baseY - fh * 0.52) + ' ' +
      r1(cx + fw * 0.16) + ',' + r1(baseY - 2), FIRE_IN, null, 0);
    if (opts.air) {
      s += o2Pair(lx - 18, baseY - h * 0.36, 4.5) +
        o2Pair(rx + 18, baseY - h * 0.36, 4.5);
    }
    return s;
  }

  /** Pair of blue dots representing O₂. */
  function o2Pair(cx, cy, r) {
    var rad = r || 5;
    return dot(cx - rad * 0.8, cy, rad, OXY, INK) + dot(cx + rad * 0.8, cy, rad, OXY, INK);
  }

  /** Simple brick truck (for swapTruck case). */
  function brickTruck(cx, baseY, col) {
    return rect(cx - 32, baseY - 34, 42, 24, col || '#3b82f6', INK, 1.8, 3) +
      rect(cx + 10, baseY - 26, 20, 16, col || '#3b82f6', INK, 1.8, 3) +
      rect(cx + 14, baseY - 23, 12, 8, '#e0f2fe', INK, 1.2, 1) +
      dot(cx - 18, baseY - 6, 7, '#1e293b') + dot(cx + 18, baseY - 6, 7, '#1e293b');
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..186], y in [18..164]): shows ONLY the action before the result */
  function shadeCasePic(kind) {
    if (kind === 'moreFe') {
      return clayLump(102, 108, 118, 86, { iron: 'many' }) +
        dot(72, 46, 5.5, IRON) + dot(102, 40, 5.5, IRON) + dot(132, 46, 5.5, IRON) +
        path('M102,52 V72', INK, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'whiteClay') {
      return clayLump(54, 112, 56, 46, { iron: 'few' }) +
        path('M94,112 H110 M102,104 V120', INK, 3, ' stroke-linecap="round"') +
        clayLump(150, 112, 56, 46, { white: true });
    }
    if (kind === 'whiteSlip') {
      return rawBrick(102, 118, 104, 54, { whiteSlip: true }) +
        rect(62, 46, 80, 16, '#f8fafc', SLATE, 1.8, 4) +
        path('M102,66 V86', INK, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'swapStamp') {
      return rawBrick(58, 114, 62, 40, { stamp: true }) +
        path('M94,114 H114 M108,108 L114,114 L108,120', INK, 2.6, ' stroke-linecap="round" stroke-linejoin="round"') +
        rawBrick(150, 114, 62, 40, { stamp: true }) +
        dot(150, 114, 4, LINE);
    }
    if (kind === 'swapTruck') {
      return brickTruck(62, 86, '#3b82f6') +
        path('M102,94 V110 M96,104 L102,110 L108,104', INK, 2.6, ' stroke-linecap="round" stroke-linejoin="round"') +
        brickTruck(134, 152, '#16a34a');
    }
    /* redOxide */
    return clayLump(102, 120, 112, 74, { iron: 'few' }) +
      poly('84,48 120,48 102,66', RED_BRICK, RED_DARK, 1.6) +
      dot(96, 74, 3.2, RED_BRICK) + dot(108, 78, 3.2, RED_BRICK) + dot(102, 84, 3.2, RED_BRICK);
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'wetBrick') {
      return rect(cx - 11, cy - 6, 22, 14, RAW_BRICK, LINE, 1.4, 2) +
        dot(cx + 8, cy - 9, 3, OXY);
    }
    if (kind === 'ringOk') {
      return rect(cx - 11, cy - 6, 22, 14, RED_BRICK, RED_DARK, 1.4, 2) +
        path('M' + (cx - 6) + ',' + (cy - 10) + ' Q' + cx + ',' + (cy - 15) + ' ' + (cx + 6) + ',' + (cy - 10), INK, 1.8);
    }
    if (kind === 'metalIn') {
      return rect(cx - 11, cy - 7, 22, 14, '#cbd5e1', LINE, 1.4, 2) +
        dot(cx, cy, 3.5, IRON);
    }
    if (kind === 'savePaint') {
      return rect(cx - 10, cy - 7, 20, 14, RED_BRICK, RED_DARK, 1.4, 2) +
        path('M' + (cx - 8) + ',' + (cy - 7) + ' L' + (cx + 8) + ',' + (cy + 7), '#fde047', 2);
    }
    if (kind === 'holdWater') {
      return rect(cx - 11, cy - 7, 22, 14, RED_BRICK, RED_DARK, 1.4, 2) +
        dot(cx - 4, cy, 3, OXY) + dot(cx + 4, cy, 3, OXY);
    }
    if (kind === 'evenHeat') {
      return rect(cx - 11, cy - 7, 22, 14, RED_BRICK, RED_DARK, 1.4, 2) +
        dot(cx - 4, cy, 2.8, '#ffffff', RED_DARK) + dot(cx + 4, cy, 2.8, '#ffffff', RED_DARK);
    }
    if (kind === 'whitePaint') {
      return rect(cx - 10, cy - 8, 20, 16, '#ffffff', SLATE, 1.4, 2) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6), SLATE, 2);
    }
    if (kind === 'mould') {
      return rect(cx - 10, cy - 8, 20, 16, RED_BRICK, RED_DARK, 1.4, 2) +
        dot(cx - 4, cy - 2, 2.5, '#22c55e') + dot(cx + 4, cy + 3, 2.5, '#22c55e');
    }
    if (kind === 'saltOut') {
      return rect(cx - 11, cy - 6, 22, 14, RED_BRICK, RED_DARK, 1.4, 2) +
        dot(cx - 5, cy - 9, 2.2, '#ffffff', SLATE) + dot(cx + 1, cy - 10, 2.2, '#ffffff', SLATE) +
        dot(cx + 6, cy - 8, 2.2, '#ffffff', SLATE);
    }
    if (kind === 'waterGone') {
      return rect(cx - 11, cy - 2, 22, 12, RED_BRICK, RED_DARK, 1.4, 2) +
        path('M' + (cx - 4) + ',' + (cy - 4) + ' V' + (cy - 12) + ' M' + (cx + 4) + ',' + (cy - 4) + ' V' + (cy - 12), OXY, 1.8);
    }
    if (kind === 'ironGone') {
      return rect(cx - 11, cy - 6, 22, 14, RAW_BRICK, LINE, 1.4, 2) +
        crossMark(cx, cy + 1, 5);
    }
    if (kind === 'airLight') {
      return rect(cx - 11, cy - 6, 22, 14, RED_BRICK, RED_DARK, 1.4, 2) +
        path('M' + (cx - 6) + ',' + (cy - 10) + ' H' + (cx + 6), SLATE, 1.8);
    }
    if (kind === 'durableFe') {
      return rect(cx - 10, cy - 7, 20, 14, RED_BRICK, RED_DARK, 1.4, 2) +
        dot(cx, cy, 3.2, IRON);
    }
    if (kind === 'repainted') {
      return rect(cx - 10, cy - 7, 20, 14, '#f87171', RED, 1.4, 2) +
        path('M' + (cx - 6) + ',' + (cy - 11) + ' L' + (cx + 6) + ',' + (cy - 11), RED, 2.5);
    }
    if (kind === 'sunRed') {
      return dot(cx, cy, 7, '#facc15', AMBER);
    }
    if (kind === 'mouldBig') {
      return rect(cx - 11, cy - 8, 22, 16, '#ffffff', SLATE, 1.4, 2, ' stroke-dasharray="3 2"') +
        rect(cx - 7, cy - 5, 14, 10, RAW_BRICK, LINE, 1.2, 1);
    }
    if (kind === 'shrinkDry') {
      return rect(cx - 11, cy - 8, 22, 16, '#ffffff', SLATE, 1.2, 2, ' stroke-dasharray="3 2"') +
        rect(cx - 8, cy - 5, 16, 10, RED_BRICK, RED_DARK, 1.4, 1);
    }
    /* meltBrick */
    return ellipse(cx, cy + 4, 11, 5, RED_BRICK, RED_DARK, 1.4);
  }

  /* ---------- Game 1: Redder or paler? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var SHADE_OPTS = [
    q('Nhạt hơn mức 5', 'Paler than level 5'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Đỏ hơn mức 5', 'Redder than level 5')
  ];
  var SHADE_SHORT = [
    q('Nhạt hơn', 'Paler'),
    q('Vẫn thế', 'Same'),
    q('Đỏ hơn', 'Redder')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, lvl, ask, why) {
    return {
      id: id, game: 'shade', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SHADE_OPTS, answer: answer, lvl: lvl, ask: ask, why: why
    };
  }
  var SHADE_CASES = [
    s1Case('m1', 'moreFe', 'Thêm sắt', 'More iron', 2, 7,
      q('Giả sử lấy đất có nhiều sắt hơn một chút so với viên mẫu mức 5, cách nung giữ nguyên. Viên gạch mới ra màu thế nào?',
        'Suppose the clay has a bit more iron than the level 5 sample brick, with firing kept the same. How does the new brick look?'),
      q('Giả sử lên mức 7: nhiều sắt hơn tạo thêm oxide sắt đỏ nâu nên màu đỏ đậm hơn.',
        'Made-up level 7: more iron forms more red-brown iron oxide, making the brick redder.')),
    s1Case('m2', 'whiteClay', 'Đất trắng', 'White clay', 0, 3,
      q('Giả sử trộn thêm đất trắng rất ít sắt vào đất mẫu mức 5 rồi nung như cũ. Viên gạch mới ra màu thế nào?',
        'Suppose you mix white low-iron clay into the level 5 sample clay and fire as before. How does the new brick look?'),
      q('Giả sử xuống mức 3: tỉ lệ sắt trong hỗn hợp đất giảm đi nên lượng oxide sắt đỏ tạo ra ít hơn.',
        'Made-up level 3: the iron share in the clay mix drops, so less red iron oxide forms.')),
    s1Case('m3', 'whiteSlip', 'Phủ trắng', 'White slip', 0, 2,
      q('Giả sử phủ một lớp đất trắng mỏng rất ít sắt lên mặt viên gạch mẫu trước khi nung. Mặt viên gạch ra màu thế nào?',
        'Suppose a thin coat of low-iron white clay covers the sample brick face before firing. How does the face look?'),
      q('Giả sử xuống mức 2: lớp đất trắng ít sắt ngoài mặt che bớt phần đỏ nên mặt gạch nhạt hơn hẳn.',
        'Made-up level 2: the thin low-iron white clay coat makes the outer face much paler.')),
    s1Case('m4', 'swapStamp', 'Đổi khuôn', 'Swap stamp', 1, 5,
      q('Giả sử đổi khuôn khắc tên lò trên mặt viên gạch, còn đất và cách nung giữ nguyên như mẫu mức 5. Màu gạch thế nào?',
        'Suppose you swap the kiln-name stamp on the mould while keeping clay and firing the same as level 5. How is the colour?'),
      q('Giả sử vẫn mức 5: đổi nét chữ khắc trên khuôn không đổi lượng sắt hay phản ứng trong lò.',
        'Made-up level 5: changing the stamp mark alters neither the iron content nor the kiln reaction.')),
    s1Case('m5', 'swapTruck', 'Đổi xe chở', 'Swap truck', 1, 5,
      q('Giả sử đổi xe chở gạch sau khi nung sang chiếc xe khác màu, mọi khâu trước đó giữ y như mẫu mức 5. Màu gạch thế nào?',
        'Suppose you switch to a different brick truck after firing while keeping everything before it the same as level 5. How is the colour?'),
      q('Giả sử vẫn mức 5: xe chở gạch chỉ vận chuyển sau khi nung, không làm đổi chất tạo màu trong viên gạch.',
        'Made-up level 5: the truck only moves finished bricks and cannot change the coloured substance inside.')),
    s1Case('m6', 'redOxide', 'Thêm bột đỏ', 'Red oxide', 2, 8,
      q('Giả sử trộn thêm một ít bột oxide sắt đỏ vào mẻ đất mẫu mức 5 rồi nung như cũ. Viên gạch mới ra màu thế nào?',
        'Suppose you mix a little red iron oxide powder into the level 5 sample clay and fire as before. How does the brick look?'),
      q('Giả sử lên mức 8: có sẵn thêm oxide sắt đỏ nâu trong đất nên viên gạch ra màu đỏ hơn mức 5.',
        'Made-up level 8: extra red-brown iron oxide already in the clay makes the fired brick redder than level 5.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['wetBrick', 'Gạch còn ướt trong', 'Brick still wet'],
      ['ringOk', 'Chín đều, ít nứt', 'Evenly fired'],
      ['metalIn', 'Đúc bằng kim loại', 'Cast from metal']
    ], 1,
      q('Thợ xây cầm hai viên gạch gõ nhẹ vào nhau, nghe tiếng kêu thanh và trong. Dấu này nói gì?',
        'A builder taps two bricks gently together and hears a clear ringing sound. What does this clue tell you?'),
      q('Tiếng gõ thanh cho thấy gạch chín đều, ít vết nứt ngầm; gạch nứt hay sống thường kêu bụp đục.',
        'A clear ring shows the brick is evenly fired with few hidden cracks; cracked or underfired bricks sound dull.')),
    s2Case('s2', [
      ['savePaint', 'Đỡ tốn sơn mặt', 'Saves outer paint'],
      ['holdWater', 'Giữ nước cho mát', 'Holds water in'],
      ['evenHeat', 'Nhẹ, nóng khô đều', 'Light, heats even']
    ], 2,
      q('Nhiều viên gạch xây nhà được ép sẵn hai hoặc bốn lỗ tròn chạy dọc thân. Dấu này nói gì?',
        'Many building bricks are moulded with two or four round holes along the body. What does this clue tell you?'),
      q('Có lỗ giúp viên gạch nhẹ hơn, đồng thời hơi ẩm thoát nhanh và nhiệt truyền đều khi phơi, nung.',
        'Holes make the brick lighter and help moisture escape and heat spread evenly during drying and firing.')),
    s2Case('s3', [
      ['whitePaint', 'Quét nhầm vôi trắng', 'Wrongly limed'],
      ['mould', 'Nấm mốc từ đất', 'Mould from clay'],
      ['saltOut', 'Muối theo nước khô', 'Salts dried out']
    ], 2,
      q('Bức tường gạch mới xây sau vài đợt mưa nắng hiện lớp phấn trắng mỏng trên mặt gạch. Dấu này nói gì?',
        'A new brick wall shows a thin white powdery film after rain and sun. What does this clue tell you?'),
      q('Muối tan trong gạch và vữa theo nước thấm ra mặt ngoài, khi nước bay hơi thì muối kết lại thành lớp phấn trắng.',
        'Soluble salts in brick and mortar travel out with water and dry as a thin white powder on the surface.')),
    s2Case('s4', [
      ['waterGone', 'Nước đã bay đi', 'Water left kiln'],
      ['ironGone', 'Sắt cháy biến mất', 'Iron burned off'],
      ['airLight', 'Gạch hút khí nhẹ', 'Trapped light gas']
    ], 0,
      q('Cùng một viên gạch, sau khi nung ra lò thì cân thấy nhẹ hơn lúc còn là viên gạch mộc. Dấu này nói gì?',
        'The same brick weighs less after leaving the kiln than it did as a raw unfired brick. What does this clue tell you?'),
      q('Khi nung nóng, nước còn giữ trong đất sét bay hơi thoát ra ngoài nên khối lượng viên gạch giảm đi.',
        'During firing, water held inside the clay evaporates away, so the brick weighs less.')),
    s2Case('s5', [
      ['durableFe', 'Oxide sắt rất bền', 'Iron oxide lasts'],
      ['repainted', 'Hay được sơn lại', 'Repainted often'],
      ['sunRed', 'Nắng nhuộm đỏ thêm', 'Sun dyed it red']
    ], 0,
      q('Những mảnh gạch ở tháp cổ xây từ mấy trăm năm trước bị vỡ ra vẫn giữ màu đỏ nâu. Dấu này nói gì?',
        'Broken brick shards from centuries-old towers still keep their red-brown colour. What does this clue tell you?'),
      q('Oxide sắt tạo thành trong lòng gạch rất bền, không phai như lớp sơn hay phẩm màu phủ bên ngoài.',
        'The iron oxide formed inside the brick is durable and does not fade like surface paint or dye.')),
    s2Case('s6', [
      ['mouldBig', 'Khuôn bị giãn to', 'Mould stretched'],
      ['shrinkDry', 'Đất co khi mất nước', 'Clay shrinks dry'],
      ['meltBrick', 'Gạch bị chảy mềm', 'Brick melted']
    ], 1,
      q('Đo viên gạch đã nung thấy kích thước nhỏ hơn lòng cái khuôn ép lúc đầu một chút. Dấu này nói gì?',
        'Measuring a fired brick shows it is slightly smaller than the mould that shaped it. What does this clue tell you?'),
      q('Khi nước thoát khỏi khe giữa các hạt đất sét và các hạt dính sát lại lúc nung, viên gạch hơi co nhỏ.',
        'As water leaves spaces between clay particles and grains fuse closer in the kiln, the brick shrinks slightly.'))
  ];

  var GAMES = [
    {
      id: 'shade', task: 'c8gd-t1',
      name: q('Đỏ hơn hay nhạt hơn?', 'Redder or paler?'),
      rule: q('Mọi ca đều giả sử, đổi đúng một thứ so với viên gạch mẫu đỏ mức 5 trên thẻ màu 10 mức. Con đoán viên gạch mới đỏ hơn, nhạt hơn hay vẫn thế.',
        'All cases are made up, changing one thing from a sample brick at red level 5 on a 10-step colour card. Predict redder, paler, or the same.'),
      cases: SHADE_CASES
    },
    {
      id: 'sign', task: 'c8gd-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu quen thuộc của viên gạch đất nung rồi chọn một trong ba ý A, B, C.',
        'Read each familiar clue about fired clay bricks, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawShade(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += shadeCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'paler' : c.answer === 1 ? 'same' : 'redder';
      var tone = c.answer === 0 ? 'pale' : c.answer === 2 ? 'deep' : 'normal';
      var barW = Math.round(140 * (c.lvl / 10));
      var barCol = c.answer === 0 ? AMBER : c.answer === 1 ? RED_BRICK : '#991b1b';
      s += '<g class="found" data-state="' + st + '">';
      s += redBrick(300, 74, 108, 52, { tone: tone });
      s += rect(230, 122, 140, 26, '#ffffff', SLATE, 2, 6) +
        rect(230, 122, barW, 26, barCol, null, 0, 6, ' class="red-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Màu gạch?', 'Brick shade?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SHADE_SHORT[c.answer];
      var rCol = c.answer === 0 ? AMBER : c.answer === 1 ? BLUE : RED;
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

  function draw(c, done) { return c.game === 'shade' ? drawShade(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-red-brick-w', '.c8gd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8gd .wk-seg{flex-wrap:wrap}.c8gd .wk-seg button{min-height:46px;min-width:48px}.c8gd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8gd'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'shade' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SHADE_CASES: SHADE_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      clayLump: clayLump, rawBrick: rawBrick, redBrick: redBrick,
      kilnDome: kilnDome, o2Pair: o2Pair, brickTruck: brickTruck,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-red-brick/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
