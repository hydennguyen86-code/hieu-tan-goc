/* Widget for c8-vinegar-jar: (1) whether a made-up change to a baseline vinegar jar
 * (medium-mouth glass jar filled 8/10, thin cloth cover, small vinegar mother, kept at 27 °C)
 * makes it turn sour slower, nearly unchanged, or faster; (2) what six clues about surface
 * film, redder litmus, fading alcohol smell, warm aerated tank, weakening sourness after months
 * open, and reusing vinegar mother tell you (Option A, B, or C). Every guess comes before its
 * result; only the first guess of each case counts. Pure SVG helpers are exported on mount.model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|lít|giờ|tuần|tháng|câu|hũ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|litres?|hours?|weeks?|months?|cases?|jars?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    VINEGAR = '#fef08a', VINEGAR_DEEP = '#fde047', BANANA = '#facc15',
    MOTHER = '#f8fafc', CLOTH = '#f1f5f9', CLAY = '#b45309', CLAY_LIGHT = '#d97706',
    LITMUS_PURPLE = '#a855f7';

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

  /** Glass or clay vinegar jar: pale yellow liquid, sunken banana slices, horizontal white mother film
   *  strictly at the liquid surface (never at the bottom), cloth with tie or tight cap, optional O2 arrows. */
  function vinegarJar(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var neckW = opts.narrow ? w * 0.44 : opts.wide ? w * 0.92 : w * 0.72;
    var neckH = opts.wide ? 8 : 14;
    var bodyTop = ty + neckH;
    var lv = opts.level != null ? opts.level : 0.74;
    var liqY = baseY - (baseY - bodyTop) * lv;
    var clay = !!opts.clay;
    var s = '';
    /* Body */
    s += rect(lx, bodyTop, w, baseY - bodyTop, clay ? '#fef3c7' : '#ffffff', clay ? CLAY : LINE, 2.2, 8);
    /* Neck */
    s += rect(cx - neckW / 2, ty, neckW, neckH + 3, clay ? '#fef3c7' : '#ffffff', clay ? CLAY : LINE, 2, 3);
    /* Pale yellow vinegar liquid */
    var liqFill = opts.sour ? VINEGAR_DEEP : VINEGAR;
    if (lv > 0.92) {
      s += rect(cx - neckW / 2 + 2, ty + 6, neckW - 4, bodyTop - ty - 4, liqFill, null, 0, 2);
      s += rect(lx + 2, bodyTop, w - 4, baseY - bodyTop - 2, liqFill, null, 0, 6);
      liqY = ty + 6;
    } else {
      s += rect(lx + 2, liqY, w - 4, baseY - liqY - 2, liqFill, null, 0, 6);
    }
    /* Sunken banana slices near bottom */
    if (!opts.noBanana) {
      var by = baseY - 11;
      s += ellipse(cx - w * 0.2, by, 7, 3.8, BANANA, AMBER, 1.2) +
        ellipse(cx + w * 0.16, by - 3, 7, 3.8, BANANA, AMBER, 1.2) +
        ellipse(cx - w * 0.02, by + 2, 6.5, 3.4, BANANA, AMBER, 1.2);
    }
    /* Mother of vinegar: white translucent horizontal film RIGHT at liquid surface */
    if (opts.mother !== false) {
      var mw = lv > 0.92 ? neckW - 6 : w - 8;
      var mh = opts.thickMother ? 7 : 4.5;
      s += rect(cx - mw / 2, liqY - 1, mw, mh, MOTHER, SLATE, 1.2, 2);
    }
    /* Bubbles if aerated */
    if (opts.bubbles) {
      [[-0.22, 0.72], [0.18, 0.6], [-0.08, 0.45], [0.14, 0.3], [-0.2, 0.28], [0.02, 0.78]].forEach(function (p) {
        s += dot(cx + w * p[0], liqY + (baseY - liqY - 8) * p[1], 2.6, '#ffffff', SURF);
      });
    }
    /* Cover: thin cloth + coloured cord OR sealed screw lid */
    if (opts.cover === 'lid') {
      s += rect(cx - neckW / 2 - 4, ty - 7, neckW + 8, 10, '#64748b', INK, 2, 3);
    } else if (opts.cover !== 'open') {
      var cord = opts.cord || RED;
      s += rect(cx - neckW / 2 - 6, ty - 4, neckW + 12, 11, CLOTH, SLATE, 1.6, 3, ' stroke-dasharray="3 2"');
      s += path('M' + r1(cx - neckW / 2 - 4) + ',' + r1(ty + 6) + ' H' + r1(cx + neckW / 2 + 4), cord, 3, ' stroke-linecap="round"');
    }
    /* Optional sticker label on jar */
    if (opts.sticker) {
      s += rect(cx - 12, bodyTop + (baseY - bodyTop) * 0.46, 24, 14, '#ffffff', SLATE, 1.4, 2) +
        path('M' + r1(cx - 8) + ',' + r1(bodyTop + (baseY - bodyTop) * 0.56) + ' H' + r1(cx + 8), SLATE, 1.4);
    }
    /* Oxygen arrows from outside through cloth down to liquid surface */
    if (opts.o2Arrows) {
      var ax1 = cx - neckW * 0.22, ax2 = cx + neckW * 0.22;
      var topA = ty - 22, endA = Math.min(liqY - 3, ty + 24);
      s += path('M' + r1(ax1) + ',' + r1(topA) + ' V' + r1(endA) + ' M' + r1(ax1 - 4) + ',' + r1(endA - 5) + ' L' + r1(ax1) + ',' + r1(endA) + ' L' + r1(ax1 + 4) + ',' + r1(endA - 5), SURF, 2.2, ' stroke-linecap="round" stroke-linejoin="round"');
      s += path('M' + r1(ax2) + ',' + r1(topA) + ' V' + r1(endA) + ' M' + r1(ax2 - 4) + ',' + r1(endA - 5) + ' L' + r1(ax2) + ',' + r1(endA) + ' L' + r1(ax2 + 4) + ',' + r1(endA - 5), SURF, 2.2, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    return s;
  }

  /** Tall glass bottle for storing finished vinegar (full + sealed cap). */
  function storageBottle(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var nw = w * 0.42;
    var s = rect(lx, ty + h * 0.28, w, h * 0.72, '#ffffff', LINE, 2.2, 6) +
      rect(cx - nw / 2, ty, nw, h * 0.3, '#ffffff', LINE, 2, 2);
    var fillH = opts.full ? h * 0.88 : h * (opts.part || 0.56);
    s += rect(lx + 2, baseY - Math.min(fillH, h * 0.7), w - 4, Math.min(fillH, h * 0.7) - 2, VINEGAR_DEEP, null, 0, 4);
    if (opts.full) s += rect(cx - nw / 2 + 2, ty + 8, nw - 4, h * 0.24, VINEGAR_DEEP, null, 0, 1);
    if (opts.cover !== 'open') {
      s += rect(cx - nw / 2 - 3, ty - 6, nw + 6, 9, '#475569', INK, 1.8, 2);
    }
    return s;
  }

  /** Simple thermometer icon (cold blue vs warm orange). */
  function thermo(cx, baseY, h, opts) {
    opts = opts || {};
    var cold = !!opts.cold;
    var col = cold ? SURF : ORANGE;
    var fillH = cold ? h * 0.28 : h * 0.68;
    return rect(cx - 5, baseY - h, 10, h - 8, '#ffffff', LINE, 1.8, 5) +
      rect(cx - 3, baseY - 12 - fillH, 6, fillH + 4, col, null, 0, 3) +
      dot(cx, baseY - 8, 9, col, LINE);
  }

  /** Litmus paper strip (purple top, dipped red bottom). */
  function litmusStrip(cx, topY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, split = topY + h * 0.5;
    var botCol = opts.red === 'deep' ? RED : opts.red === 'light' ? '#f87171' : LITMUS_PURPLE;
    return rect(lx, topY, w, h * 0.5, LITMUS_PURPLE, LINE, 1.6, 2) +
      rect(lx, split, w, h * 0.5, botCol, LINE, 1.6, 2);
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function rateCasePic(kind) {
    if (kind === 'cold10') {
      return vinegarJar(84, 154, 62, 86, { cover: 'cloth', level: 0.76 }) +
        thermo(152, 152, 76, { cold: true });
    }
    if (kind === 'wideBasin') {
      return vinegarJar(48, 148, 44, 72, { cover: 'cloth', level: 0.74 }) +
        path('M78,112 H100 M94,106 L100,112 L94,118', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        vinegarJar(144, 150, 76, 46, { wide: true, clay: true, cover: 'cloth', level: 0.65 });
    }
    if (kind === 'bigMother') {
      return vinegarJar(104, 156, 68, 86, { cover: 'cloth', level: 0.72, thickMother: true }) +
        ellipse(104, 42, 22, 6, MOTHER, SLATE, 1.8) +
        path('M104,52 V70 M99,64 L104,70 L109,64', AMBER, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'dateLabel') {
      return vinegarJar(102, 156, 68, 88, { cover: 'cloth', level: 0.76, sticker: true });
    }
    if (kind === 'swapCord') {
      return vinegarJar(58, 154, 52, 82, { cover: 'cloth', cord: RED, level: 0.74 }) +
        path('M92,112 H112 M106,106 L112,112 L106,118', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        vinegarJar(148, 154, 52, 82, { cover: 'cloth', cord: BLUE, level: 0.74 });
    }
    /* narrowBottle */
    return vinegarJar(54, 152, 52, 76, { cover: 'cloth', level: 0.74 }) +
      path('M88,112 H110 M104,106 L110,112 L104,118', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
      vinegarJar(146, 154, 46, 108, { narrow: true, cover: 'cloth', level: 0.95 });
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'sinkFilm') {
      return rect(cx - 10, cy - 10, 20, 20, VINEGAR, LINE, 1.4, 2) +
        rect(cx - 8, cy + 4, 16, 4, MOTHER, SLATE, 1, 1);
    }
    if (kind === 'moldRot') {
      return rect(cx - 10, cy - 10, 20, 20, '#dcfce7', LINE, 1.4, 2) +
        dot(cx - 3, cy - 2, 3, GREEN) + dot(cx + 4, cy + 3, 2.5, GREEN);
    }
    if (kind === 'topAir') {
      return rect(cx - 10, cy - 6, 20, 16, VINEGAR, LINE, 1.4, 2) +
        rect(cx - 8, cy - 6, 16, 4, MOTHER, SLATE, 1, 1) +
        path('M' + cx + ',' + (cy - 13) + ' V' + (cy - 8), SURF, 2);
    }
    if (kind === 'moreAcid') {
      return rect(cx - 5, cy - 11, 10, 11, LITMUS_PURPLE, LINE, 1.2, 1) +
        rect(cx - 5, cy, 10, 11, RED, LINE, 1.2, 1);
    }
    if (kind === 'moreAlc') {
      return rect(cx - 9, cy - 8, 18, 18, MIST, LINE, 1.4, 2) +
        dot(cx, cy + 1, 4, SURF);
    }
    if (kind === 'oldPaper') {
      return rect(cx - 5, cy - 11, 10, 22, '#e2e8f0', LINE, 1.2, 1);
    }
    if (kind === 'alcUsed') {
      return rect(cx - 10, cy - 8, 20, 18, VINEGAR_DEEP, LINE, 1.4, 2) +
        path('M' + (cx - 6) + ',' + (cy + 1) + ' H' + (cx + 6), AMBER, 2);
    }
    if (kind === 'alcGone') {
      return rect(cx - 10, cy - 4, 20, 14, MIST, LINE, 1.4, 2) +
        path('M' + (cx - 4) + ',' + (cy - 6) + ' V' + (cy - 12) + ' M' + (cx + 4) + ',' + (cy - 6) + ' V' + (cy - 12), SLATE, 1.8);
    }
    if (kind === 'clothBlock') {
      return rect(cx - 10, cy - 6, 20, 16, VINEGAR, LINE, 1.4, 2) +
        rect(cx - 11, cy - 9, 22, 5, CLOTH, SLATE, 1.2, 1);
    }
    if (kind === 'warmAir') {
      return rect(cx - 10, cy - 6, 20, 16, '#fed7aa', LINE, 1.4, 2) +
        path('M' + cx + ',' + (cy - 12) + ' V' + (cy - 7), ORANGE, 2);
    }
    if (kind === 'exoHeat') {
      return rect(cx - 9, cy - 6, 18, 16, VINEGAR_DEEP, LINE, 1.4, 2) +
        dot(cx + 9, cy - 6, 4, ORANGE, RED);
    }
    if (kind === 'sunHeat') {
      return dot(cx, cy - 4, 6, '#facc15', ORANGE);
    }
    if (kind === 'waterIn') {
      return rect(cx - 10, cy - 6, 20, 16, WATER, SURF, 1.4, 2);
    }
    if (kind === 'acidEat') {
      return rect(cx - 10, cy - 6, 20, 16, '#fef9c3', LINE, 1.4, 2) +
        path('M' + (cx - 5) + ',' + (cy + 2) + ' L' + (cx + 5) + ',' + (cy + 2), SLATE, 2);
    }
    if (kind === 'backAlc') {
      return rect(cx - 10, cy - 6, 20, 16, MIST, LINE, 1.4, 2) +
        path('M' + (cx + 5) + ',' + (cy + 2) + ' H' + (cx - 5), BLUE, 2);
    }
    if (kind === 'carryAcid') {
      return ellipse(cx, cy, 10, 6, VINEGAR_DEEP, AMBER, 1.4);
    }
    if (kind === 'newFruit') {
      return ellipse(cx, cy, 10, 5, BANANA, AMBER, 1.4);
    }
    /* catReuse */
    return rect(cx - 10, cy - 8, 20, 18, VINEGAR, LINE, 1.4, 2) +
      rect(cx - 8, cy - 4, 16, 4, MOTHER, GREEN, 1.4, 1);
  }

  /* ---------- Game 1: Faster or slower to turn sour? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var RATE_OPTS = [
    q('Lâu chua hơn', 'Slower to sour'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Mau chua hơn', 'Faster to sour')
  ];
  var RATE_SHORT = [
    q('Lâu chua hơn', 'Slower'),
    q('Không đổi', 'Unchanged'),
    q('Mau chua hơn', 'Faster')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'rate', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: RATE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var RATE_CASES = [
    s1Case('r1', 'cold10', 'Lạnh 10 °C', 'Cold 10 °C', 0,
      q('Giả sử đem hũ mẫu từ chỗ 27 °C vào nơi lạnh 10 °C, mọi thứ khác giữ nguyên. Hũ sẽ chua thế nào?',
        'Suppose you move the baseline jar from 27 °C to a cold 10 °C spot, keeping all else equal. How fast will it turn sour?'),
      q('Vi khuẩn giấm hoạt động tốt quanh 25–30 °C; ở chỗ lạnh 10 °C phản ứng chậm hẳn nên lâu chua hơn.',
        'Vinegar bacteria work best around 25–30 °C; at a cold 10 °C the reaction slows right down, so it sours slower.')),
    s1Case('r2', 'wideBasin', 'Chậu rộng', 'Wide basin', 2,
      q('Giả sử rót cùng lượng nước ấy sang chậu sành nông có mặt nước rộng gấp ba, vẫn phủ vải thưa. Hũ sẽ chua thế nào?',
        'Suppose you pour the same liquid into a shallow clay basin with three times the surface width, still cloth-covered. How fast will it sour?'),
      q('Mặt nước tiếp xúc không khí rộng gấp ba nên mỗi ngày thêm nhiều oxygen đi vào, giúp giấm mau chua hơn.',
        'With three times the open surface touching air, far more oxygen enters each day, so it turns sour faster.')),
    s1Case('r3', 'bigMother', 'Thêm màng', 'More mother', 2,
      q('Giả sử thả thêm một miếng con giấm lớn từ hũ cũ lên mặt nước, các thứ khác giữ nguyên. Hũ sẽ chua thế nào?',
        'Suppose you place an extra large piece of vinegar mother from an older jar onto the surface, keeping all else equal. How fast will it sour?'),
      q('Miếng con giấm lớn mang theo nhiều vi khuẩn và chất xúc tác tự nhiên hơn nên phản ứng chạy nhanh, mau chua hơn.',
        'A larger vinegar mother brings more bacteria and natural catalyst, speeding up the reaction so it sours faster.')),
    s1Case('r4', 'dateLabel', 'Dán nhãn', 'Date label', 1,
      q('Giả sử dán lên thân ngoài hũ một tờ nhãn giấy nhỏ ghi ngày bắt đầu nuôi. Tốc độ chua đổi thế nào?',
        'Suppose you stick a small paper label with the start date on the outside of the jar. How does the souring speed change?'),
      q('Tờ nhãn dán ngoài thành thuỷ tinh không đổi lượng khí vào, nhiệt độ hay con giấm, nên tốc độ gần như không đổi.',
        'A paper label on the outside glass changes neither airflow, warmth, nor the mother, so the speed stays nearly unchanged.')),
    s1Case('r5', 'swapCord', 'Đổi màu dây', 'Swap cord', 1,
      q('Giả sử đổi sợi dây buộc vải ở cổ hũ từ màu đỏ sang màu xanh, vẫn buộc chặt như cũ. Tốc độ chua đổi thế nào?',
        'Suppose you swap the cord tying the cloth around the neck from red to blue, tied just as snugly. How does the souring speed change?'),
      q('Màu sợi dây buộc ngoài cổ hũ không ảnh hưởng tới oxygen đi qua vải hay hoạt động của vi khuẩn, nên gần như không đổi.',
        'The colour of the outer cord does not affect oxygen passing through cloth or bacterial activity, so speed is nearly unchanged.')),
    s1Case('r6', 'narrowBottle', 'Chai cổ hẹp', 'Narrow neck', 0,
      q('Giả sử rót toàn bộ nước ấy sang chai cao cổ hẹp khiến nước dâng lên tận cổ chai, vẫn bịt vải. Hũ sẽ chua thế nào?',
        'Suppose you pour all the liquid into a tall narrow-necked bottle so the liquid reaches the neck, still cloth-covered. How fast will it sour?'),
      q('Mặt thoáng ở cổ chai bị thu hẹp lại rất nhỏ nên lượng oxygen vào mỗi ngày ít hẳn đi, khiến giấm lâu chua hơn.',
        'The open surface inside the narrow neck is tiny, so far less oxygen enters each day and it turns sour slower.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['sinkFilm', 'Màng nhẹ bị nổi', 'Film only floats'],
      ['moldRot', 'Hũ đã bị mốc hỏng', 'Jar grew bad mould'],
      ['topAir', 'Sống nơi gặp khí', 'Lives where air is']
    ], 2,
      q('Lớp màng trắng đục chỉ dày lên ngay trên mặt nước, còn dưới đáy hũ không có. Dấu này nói gì?',
        'The cloudy white film thickens only right on the liquid surface, with none at the bottom. What does this clue tell you?'),
      q('Vi khuẩn giấm cần oxygen của không khí; mặt thoáng là nơi gặp khí nên chúng tụ lại dệt màng ngay trên mặt.',
        'Vinegar bacteria need oxygen from air; the surface meets air directly, so they gather and weave the film right on top.')),
    s2Case('s2', [
      ['moreAcid', 'Đã sinh thêm acid', 'More acid formed'],
      ['moreAlc', 'Rượu đặc thêm ra', 'Alcohol got denser'],
      ['oldPaper', 'Giấy quỳ bị cũ đi', 'Litmus grew old']
    ], 0,
      q('Nhúng giấy quỳ tím vào hũ tuần này thấy giấy đỏ rõ hơn hẳn lúc mới nuôi tuần đầu. Dấu này nói gì?',
        'Purple litmus dipped this week turns noticeably redder than during the first week. What does this clue tell you?'),
      q('Acetic acid làm giấy quỳ hoá đỏ; giấy đỏ rõ hơn cho biết lượng acid sinh ra trong hũ đã nhiều lên.',
        'Acetic acid turns litmus red; a clearer red shows more acid has formed in the jar.')),
    s2Case('s3', [
      ['alcUsed', 'Rượu bị dùng dần', 'Alcohol used up'],
      ['alcGone', 'Nước tự đặc lại', 'Water got thicker'],
      ['clothBlock', 'Vải chặn hết mùi', 'Cloth blocks scent']
    ], 0,
      q('Cứ qua mỗi tuần, mùi rượu nồng trong hũ nhạt dần đi trong khi nước chua hơn. Dấu này nói gì?',
        'Week by week, the sharp alcohol smell fades while the liquid grows sourer. What does this clue tell you?'),
      q('Rượu là chất tham gia phản ứng; nó đang dần phản ứng với oxygen thành acetic acid nên lượng rượu giảm dần.',
        'Alcohol is a reactant; it gradually reacts with oxygen into acetic acid, so less alcohol remains.')),
    s2Case('s4', [
      ['warmAir', 'Ống thổi khí nóng', 'Pipe blew hot air'],
      ['exoHeat', 'Phản ứng toả nhiệt', 'Reaction gives heat'],
      ['sunHeat', 'Bồn phơi nắng gắt', 'Tank sat in sun']
    ], 1,
      q('Trong nhà máy, bồn giấm lớn đang thổi bọt khí tự ấm lên dù không có bếp đun. Dấu này nói gì?',
        'In a factory, a large aerated vinegar tank warms up on its own with no heater underneath. What does this clue tell you?'),
      q('Phản ứng biến rượu thành giấm là phản ứng toả nhiệt, nên bồn lớn chạy nhanh phải được làm mát.',
        'Turning alcohol into vinegar releases heat, so large fast-running factory tanks must be cooled.')),
    s2Case('s5', [
      ['waterIn', 'Không khí thêm nước', 'Air added water'],
      ['acidEat', 'Vi khuẩn dùng acid', 'Bacteria use acid'],
      ['backAlc', 'Giấm biến lại rượu', 'Vinegar turns back']
    ], 1,
      q('Hũ giấm đã hết sạch mùi rượu nhưng vẫn để hở vải thêm nhiều tháng thì nước lại bớt chua. Dấu này nói gì?',
        'A jar with no alcohol left stays cloth-covered for many extra months and loses sourness. What does this clue tell you?'),
      q('Khi hết rượu mà vẫn còn oxygen, vi khuẩn giấm dùng tiếp chính acetic acid nên giấm nhạt chua dần.',
        'Once alcohol runs out and oxygen keeps entering, vinegar bacteria consume the acetic acid itself, reducing sourness.')),
    s2Case('s6', [
      ['carryAcid', 'Chỉ mang sẵn giấm', 'Only carries acid'],
      ['newFruit', 'Chuối tự hoá giấm', 'Banana turns sour'],
      ['catReuse', 'Xúc tác không hết', 'Catalyst not used']
    ], 2,
      q('Lấy một miếng con giấm từ hũ cũ thả sang hũ rượu mới pha, hũ mới vẫn chua lên nhanh. Dấu này nói gì?',
        'Moving a piece of vinegar mother from an old jar into a fresh alcohol mix still turns the new jar sour quickly. What does this clue tell you?'),
      q('Chất xúc tác sinh học trong con giấm làm phản ứng nhanh lên mà không bị tiêu hao hết như rượu, nên dùng sang hũ khác được.',
        'The biological catalyst in the mother speeds up the reaction without being used up like alcohol, so it can start a new jar.'))
  ];

  var GAMES = [
    {
      id: 'rate', task: 'c8nv-t1',
      name: q('Mau chua hơn hay lâu chua hơn?', 'Faster or slower to turn sour?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với hũ mẫu: hũ thuỷ tinh miệng vừa, đổ 8/10, bịt vải thưa, có con giấm nhỏ, để 27 °C. Đoán hũ chua nhanh hay chậm hơn.',
        'All cases are made up, changing one thing from a baseline: medium-mouth glass jar filled 8/10, thin cloth, small mother, at 27 °C. Predict faster or slower souring.'),
      cases: RATE_CASES
    },
    {
      id: 'sign', task: 'c8nv-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu quanh hũ giấm và bồn giấm rồi chọn một trong ba ý A, B, C.',
        'Read each observation around vinegar jars and tanks, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawRate(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += rateCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'slower' : c.answer === 1 ? 'same' : 'faster';
      var barW = c.answer === 0 ? 34 : c.answer === 1 ? 84 : 140;
      var barCol = c.answer === 0 ? BLUE : c.answer === 1 ? SLATE : GREEN;
      s += '<g class="found" data-state="' + st + '">';
      s += vinegarJar(300, 108, 56, 72, { cover: 'cloth', level: 0.74, sour: c.answer === 2, o2Arrows: c.answer === 2 });
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="rate-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Tốc độ?', 'Speed?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = RATE_SHORT[c.answer];
      var rCol = c.answer === 0 ? BLUE : c.answer === 1 ? SLATE : GREEN;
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

  function draw(c, done) { return c.game === 'rate' ? drawRate(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-vinegar-jar-w', '.c8nv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8nv .wk-seg{flex-wrap:wrap}.c8nv .wk-seg button{min-height:46px;min-width:48px}.c8nv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8nv'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'rate' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, RATE_CASES: RATE_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      vinegarJar: vinegarJar, storageBottle: storageBottle, thermo: thermo,
      litmusStrip: litmusStrip, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-vinegar-jar/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
