/* Widget for c8-ash-cake: (1) whether sticky rice softens faster, the same, or slower when
 * one thing changes compared with a standard ash-water batch (pH 11, 25 °C); (2) what six
 * real observations about ash water, aluminium tubs, ash mud, rinse water, and ash cakes
 * tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. All batches
 * in Game 1 are made up (giả sử); Game 2 presents real observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (J|g|kg|L|mL|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (J|g|kg|L|mL|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
    AMBER = '#d97706', ORANGE = '#ea580c', GOLD = '#f59e0b', GOLD_SOFT = '#fef3c7',
    ASH = '#94a3b8', ASH_DARK = '#64748b', CLAY = '#b45309', PLASTIC = '#38bdf8',
    LEAF = '#16a34a', PURPLE = '#a855f7', SAND = '#fde68a';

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
  function beaker(x, y, w, h, liqFill, sedH) {
    var liqY = y + Math.round(h * 0.34);
    var liqH = h - Math.round(h * 0.34) - 3;
    var s = rect(x - 3, y - 3, w + 6, 6, '#cbd5e1', LINE, 1.8, 3) +
      rect(x, y + 3, w, h - 3, '#ffffff', LINE, 2.2, 6) +
      rect(x + 3, liqY, w - 6, liqH, liqFill || GOLD_SOFT, null, 0, 4);
    if (sedH && sedH > 0) {
      s += rect(x + 3, y + h - sedH - 3, w - 6, sedH, ASH_DARK, null, 0, 3);
    }
    return s;
  }
  function basin(x, y, w, h, wallFill, liqFill, grainFill, grainCount) {
    var s = rect(x - 4, y - 4, w + 8, 8, wallFill || CLAY, LINE, 1.8, 4) +
      rect(x, y + 4, w, h - 4, wallFill || CLAY, LINE, 2.2, 10) +
      rect(x + 6, y + 10, w - 12, h - 18, liqFill || GOLD_SOFT, null, 0, 6);
    var n = grainCount || 0;
    for (var i = 0; i < n; i++) {
      var gx = x + 16 + (i % 4) * ((w - 32) / 3);
      var gy = y + h - 16 - Math.floor(i / 4) * 10;
      s += ellipse(gx, gy, 5.5, 3.2, grainFill || '#ffffff', SLATE, 1.2);
    }
    return s;
  }
  function litmus(cx, y, w, h, tipFill) {
    var half = Math.round(h * 0.52);
    return rect(cx - w / 2, y, w, half, '#c084fc', LINE, 1.6, 2) +
      rect(cx - w / 2, y + half - 2, w, h - half + 2, tipFill || '#2563eb', LINE, 1.6, 2);
  }
  function ashPile(cx, yBottom, w, h, fill) {
    var col = fill || ASH;
    return '<path d="M' + r1(cx - w / 2) + ',' + r1(yBottom) +
      ' Q' + r1(cx) + ',' + r1(yBottom - h * 1.7) + ' ' + r1(cx + w / 2) + ',' + r1(yBottom) +
      ' Z" fill="' + col + '" stroke="' + LINE + '" stroke-width="2"/>' +
      dot(cx - w * 0.16, yBottom - h * 0.35, 2.5, ASH_DARK) +
      dot(cx + w * 0.14, yBottom - h * 0.25, 2.5, ASH_DARK) +
      dot(cx, yBottom - h * 0.55, 2.5, '#e2e8f0');
  }
  function ashCake(cx, cy, w, h, golden) {
    var x = cx - w / 2, y = cy - h / 2;
    if (golden) {
      return rect(x, y, w, h, GOLD, AMBER, 2.4, 12) +
        rect(x + 8, y + 8, w - 16, h - 16, '#fde68a', null, 0, 8);
    }
    var s = rect(x, y, w, h, '#f8fafc', SLATE, 2.4, 12);
    var pts = [[-0.24, -0.22], [0.02, -0.24], [0.24, -0.18], [-0.2, 0.12], [0.06, 0.1], [0.22, 0.22]];
    pts.forEach(function (p) {
      s += ellipse(cx + p[0] * w, cy + p[1] * h, 6, 3.6, '#ffffff', SLATE, 1.3);
    });
    return s;
  }
  function riceGrain(cx, cy, rx, ry, fill, stroke) {
    return ellipse(cx, cy, rx || 14, ry || 8, fill || '#ffffff', stroke || LINE, 2);
  }
  function leafBundle(x, y, w, h) {
    return ellipse(x + w / 2, y + h / 2, w / 2, h / 2, '#bbf7d0', LEAF, 2) +
      path('M' + r1(x + 6) + ',' + r1(y + h / 2) + ' H' + r1(x + w - 6), LEAF, 2) +
      path('M' + r1(x + w * 0.45) + ',' + r1(y + 4) + ' V' + r1(y + h - 4) +
        ' M' + r1(x + w * 0.55) + ',' + r1(y + 4) + ' V' + r1(y + h - 4), CLAY, 2.2);
  }
  function thermo(x, y, h, level, color) {
    var fillH = Math.round(h * level);
    return rect(x - 6, y, 12, h, '#ffffff', LINE, 1.8, 6, ' class="thermo" data-level="' + r1(level) + '"') +
      rect(x - 3.5, y + h - fillH, 7, fillH, color || RED, null, 0, 3) +
      dot(x, y + h + 5, 9, color || RED, LINE);
  }
  function bottle(cx, y, w, h, liqFill) {
    var nw = Math.round(w * 0.42), nh = Math.round(h * 0.22);
    return rect(cx - nw / 2 - 2, y, nw + 4, 8, RED, LINE, 1.8, 2) +
      rect(cx - nw / 2, y + 8, nw, nh, '#f8fafc', LINE, 2, 2) +
      rect(cx - w / 2, y + 8 + nh, w, h - nh - 8, '#ffffff', LINE, 2.2, 8) +
      rect(cx - w / 2 + 4, y + 8 + nh + Math.round((h - nh - 8) * 0.25), w - 8, Math.round((h - nh - 8) * 0.7), liqFill || '#fde68a', null, 0, 5);
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function softCasePic(kind) {
    if (kind === 'moreAsh') {
      return ashPile(58, 72, 54, 34, ASH) +
        KL.svg.arrow(88, 60, 114, 78, AMBER, 4) +
        basin(82, 82, 92, 74, CLAY, '#fde68a', '#ffffff', 6);
    }
    if (kind === 'dilute') {
      return beaker(26, 26, 38, 56, MIST, 0) +
        KL.svg.arrow(70, 54, 98, 76, SURF, 4) +
        basin(84, 84, 92, 72, CLAY, '#f0f9ff', '#ffffff', 6);
    }
    if (kind === 'sand') {
      return ashPile(56, 74, 54, 32, SAND) +
        KL.svg.arrow(88, 60, 112, 78, AMBER, 4) +
        basin(82, 84, 92, 72, CLAY, MIST, '#ffffff', 6);
    }
    if (kind === 'plastic') {
      return basin(22, 68, 62, 66, CLAY, GOLD_SOFT, '#ffffff', 4) +
        KL.svg.arrow(88, 100, 112, 100, SURF, 4) +
        basin(118, 68, 62, 66, PLASTIC, GOLD_SOFT, '#ffffff', 4);
    }
    if (kind === 'leaves') {
      return basin(22, 64, 94, 78, CLAY, GOLD_SOFT, '#ffffff', 6) +
        leafBundle(124, 96, 56, 40);
    }
    /* warm */
    return basin(24, 70, 98, 76, CLAY, GOLD_SOFT, '#ffffff', 6) +
      thermo(154, 34, 88, 0.78, RED);
  }

  /* Every miniIcon stays strictly inside x in [48, 80] and y in [yc - 16, yc + 16] */
  function miniIcon(cx, cy, kind) {
    if (kind === 'acid') {
      return rect(cx - 5, cy - 12, 10, 12, '#c084fc', LINE, 1.5, 2) +
        rect(cx - 5, cy, 10, 12, RED, LINE, 1.5, 2);
    }
    if (kind === 'dust') {
      return rect(cx - 12, cy - 10, 24, 20, '#e2e8f0', LINE, 1.6, 4) +
        dot(cx - 5, cy, 2.5, ASH_DARK) + dot(cx + 4, cy + 3, 2.5, ASH_DARK) + dot(cx + 2, cy - 4, 2.5, ASH_DARK);
    }
    if (kind === 'alkali') {
      return rect(cx - 5, cy - 12, 10, 12, '#c084fc', LINE, 1.5, 2) +
        rect(cx - 5, cy, 10, 12, '#2563eb', LINE, 1.5, 2);
    }
    if (kind === 'react') {
      return rect(cx - 12, cy - 4, 24, 14, '#cbd5e1', LINE, 1.6, 3) +
        dot(cx - 5, cy - 9, 3, SURF, BLUE) + dot(cx + 3, cy - 11, 2.5, SURF, BLUE) + dot(cx + 7, cy - 7, 2, SURF, BLUE);
    }
    if (kind === 'boil') {
      return rect(cx - 12, cy - 6, 24, 16, MIST, LINE, 1.6, 3) +
        path('M' + (cx - 5) + ',' + (cy - 10) + ' Q' + (cx - 2) + ',' + (cy - 14) + ' ' + (cx - 5) + ',' + (cy - 15) +
          ' M' + (cx + 4) + ',' + (cy - 10) + ' Q' + (cx + 7) + ',' + (cy - 14) + ' ' + (cx + 4) + ',' + (cy - 15), RED, 2);
    }
    if (kind === 'safe') {
      return dot(cx, cy, 11, MIST, SURF) + dot(cx, cy, 4, '#ffffff');
    }
    if (kind === 'settle') {
      return rect(cx - 11, cy - 11, 22, 22, MIST, LINE, 1.6, 4) +
        rect(cx - 9, cy + 3, 18, 6, ASH_DARK, null, 0, 2);
    }
    if (kind === 'stir') {
      return rect(cx - 11, cy - 8, 22, 18, MIST, LINE, 1.6, 4) +
        path('M' + (cx - 4) + ',' + (cy - 13) + ' L' + (cx + 5) + ',' + (cy + 5), CLAY, 2.8, ' stroke-linecap="round"');
    }
    if (kind === 'empty') {
      return rect(cx - 11, cy - 10, 22, 20, '#f8fafc', LINE, 1.6, 4) +
        path('M' + (cx - 6) + ',' + (cy - 4) + ' L' + (cx + 6) + ',' + (cy + 4) + ' M' + (cx + 6) + ',' + (cy - 4) + ' L' + (cx - 6) + ',' + (cy + 4), SLATE, 2.2);
    }
    if (kind === 'clean') {
      return rect(cx - 5, cy - 12, 10, 24, '#c084fc', LINE, 1.5, 2);
    }
    if (kind === 'dead') {
      return rect(cx - 5, cy - 12, 10, 24, '#e2e8f0', SLATE, 1.5, 2) +
        path('M' + (cx - 8) + ',' + (cy - 5) + ' L' + (cx + 8) + ',' + (cy + 5), RED, 2.2);
    }
    if (kind === 'grind') {
      return dot(cx, cy + 2, 10, '#e2e8f0', LINE) +
        path('M' + (cx - 3) + ',' + (cy - 11) + ' L' + (cx + 4) + ',' + (cy + 2), CLAY, 3, ' stroke-linecap="round"');
    }
    if (kind === 'fuse') {
      return rect(cx - 11, cy - 10, 22, 20, GOLD, AMBER, 1.8, 6) +
        rect(cx - 6, cy - 5, 12, 10, '#fde68a', null, 0, 3);
    }
    if (kind === 'raw') {
      return ellipse(cx - 4, cy - 2, 5, 3, '#ffffff', SLATE, 1.3) +
        ellipse(cx + 5, cy + 3, 5, 3, '#ffffff', SLATE, 1.3) +
        ellipse(cx - 2, cy + 6, 5, 3, '#ffffff', SLATE, 1.3);
    }
    if (kind === 'short') {
      return dot(cx, cy, 11, '#ffffff', LINE) +
        path('M' + cx + ',' + cy + ' V' + (cy - 7) + ' M' + cx + ',' + cy + ' L' + (cx + 5) + ',' + cy, BLUE, 2, ' stroke-linecap="round"');
    }
    if (kind === 'sugar') {
      return rect(cx - 11, cy - 6, 22, 14, '#92400e', LINE, 1.6, 5) +
        ellipse(cx, cy - 6, 11, 3.5, '#b45309', LINE, 1.4);
    }
    /* harsh */
    return '<polygon points="' + cx + ',' + (cy - 12) + ' ' + (cx - 12) + ',' + (cy + 10) + ' ' + (cx + 12) + ',' + (cy + 10) + '" fill="#fef08a" stroke="' + RED + '" stroke-width="2" stroke-linejoin="round"/>' +
      path('M' + cx + ',' + (cy - 4) + ' V' + (cy + 3), RED, 2.2, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does rice soften faster or slower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SOFT_OPTS = [
    q('Nhanh hơn mẻ chuẩn', 'Faster than standard'),
    q('Vẫn mềm như cũ', 'Same speed'),
    q('Chậm hơn mẻ chuẩn', 'Slower than standard')
  ];
  var SOFT_SHORT = [
    q('Nhanh hơn', 'Faster'),
    q('Vẫn thế', 'Same speed'),
    q('Chậm hơn', 'Slower')
  ];
  function soCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'soft', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SOFT_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SOFT = [
    soCase('so1', 'moreAsh', 'Thêm tro', 'More ash', 0,
      q('Giả sử hoà thêm nhiều tro thực vật vào nước rồi gạn lấy phần trong, giữ 25 °C. Gạo mềm nhanh hay chậm hơn mẻ chuẩn?',
        'Suppose you mix extra plant ash into water and decant the clear liquid at 25 °C. Does the rice soften faster or slower than standard?'),
      q('Nhiều tro hơn cho thêm chất kiềm tan vào nước gạn, nên hạt gạo ngấm kiềm và mềm nhanh hơn.',
        'Extra ash puts more dissolved alkali into the clear water, so the rice grains soften faster.')),
    soCase('so2', 'dilute', 'Pha loãng', 'Diluted', 2,
      q('Giả sử pha loãng thật nhiều mẻ nước tro chuẩn bằng nước lã, giữ 25 °C. Gạo mềm nhanh hay chậm hơn mẻ chuẩn?',
        'Suppose you dilute the standard ash water heavily with plain water at 25 °C. Does the rice soften faster or slower?'),
      q('Pha quá loãng khiến lượng chất kiềm trong mỗi lít nước giảm mạnh, nên hạt gạo mềm chậm hơn hẳn.',
        'Heavy dilution sharply cuts the alkali in each litre of water, so the rice softens much more slowly.')),
    soCase('so3', 'sand', 'Dùng cát', 'Clean sand', 2,
      q('Giả sử thay toàn bộ tro bằng cát sạch khuấy nước rồi gạn phần trong, giữ 25 °C. Gạo mềm nhanh hay chậm hơn mẻ chuẩn?',
        'Suppose you replace all the ash with clean sand, stir, and decant clear water at 25 °C. Does the rice soften faster or slower?'),
      q('Cát không tan thành chất kiềm; nước gạn chỉ giống nước lã nên hạt gạo mềm chậm hơn nhiều.',
        'Sand does not dissolve into alkali; the clear water acts like plain water, so the rice softens much more slowly.')),
    soCase('so4', 'plastic', 'Chậu nhựa', 'Plastic tub', 1,
      q('Giả sử đổ nguyên mẻ nước tro chuẩn từ chậu sành sang chậu nhựa cùng cỡ, giữ 25 °C. Gạo mềm nhanh hay chậm hơn?',
        'Suppose you pour the same standard ash water from a ceramic tub into a plastic tub of equal size at 25 °C. Does it soften faster or slower?'),
      q('Chậu sành và chậu nhựa đều không làm đổi độ kiềm hay nhiệt độ của nước tro, nên gạo mềm như cũ.',
        'Both ceramic and plastic tubs leave alkalinity and temperature unchanged, so the rice softens at the same speed.')),
    soCase('so5', 'leaves', 'Lá bên cạnh', 'Leaves near', 1,
      q('Giả sử buộc sẵn một bó lá dong để bên cạnh chậu nước tro, không thả vào nước, giữ 25 °C. Gạo mềm nhanh hay chậm hơn?',
        'Suppose you tie a bundle of wrapping leaves beside the tub without putting them in at 25 °C. Does the rice soften faster or slower?'),
      q('Lá dong đặt ngoài chậu không chạm vào nước hay gạo, nên tốc độ làm mềm hạt gạo vẫn như cũ.',
        'Leaves sitting outside touch neither the water nor the rice, so softening speed stays the same.')),
    soCase('so6', 'warm', 'Ấm 35 °C', 'Warm 35 °C', 0,
      q('Giả sử đặt chậu nước tro chuẩn ở chỗ ấm 35 °C thay vì 25 °C, giữ nguyên độ kiềm. Gạo mềm nhanh hay chậm hơn?',
        'Suppose you place the standard ash-water tub in a warm 35 °C spot instead of 25 °C, with equal alkalinity. Does it soften faster or slower?'),
      q('Ở chỗ ấm 35 °C, chất kiềm thấm và tác động lên hạt gạo nhanh hơn so với 25 °C, nên gạo mềm nhanh hơn.',
        'At a warmer 35 °C, alkali enters and acts on the rice faster than at 25 °C, so the grains soften faster.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['acid', 'Nước có tính acid', 'Water is acidic'],
      ['dust', 'Chỉ là nước đục', 'Just muddy water'],
      ['alkali', 'Có chất tan kiềm', 'Has alkaline solute']
    ], 2,
      q('Nhúng giấy quỳ tím vào cốc nước tro đã gạn trong thì giấy chuyển sang màu xanh. Dấu này nói gì?',
        'Dipping purple litmus into clear decanted ash water turns the paper blue. What does this clue tell you?'),
      q('Quỳ tím hoá xanh chứng tỏ trong tro có chất tan được vào nước, tạo dung dịch có tính kiềm.',
        'Blue litmus proves ash holds a soluble substance that makes the water alkaline.')),
    sCase('s2', [
      ['react', 'Kiềm ăn mòn nhôm', 'Alkali corrodes pot'],
      ['boil', 'Nước tự sôi lên', 'Water is boiling'],
      ['safe', 'Nước tro rất nhẹ', 'Ash water is mild']
    ], 0,
      q('Đựng nước tro trong chiếc chậu nhôm, lát sau thấy mặt nhôm sủi bọt li ti và xỉn màu. Dấu này nói gì?',
        'Holding ash water in an aluminium tub causes tiny bubbles and dulls the metal surface. What does this show?'),
      q('Nước tro có tính kiềm ăn mòn kim loại như nhôm, kẽm nên người làm bánh chỉ đựng bằng đồ sành, sứ hay nhựa.',
        'Alkaline ash water corrodes metals like aluminium and zinc, so makers use ceramic or plastic tubs.')),
    sCase('s3', [
      ['settle', 'Có chất không tan', 'Insoluble part left'],
      ['stir', 'Khuấy chưa đủ kĩ', 'Not stirred enough'],
      ['empty', 'Chẳng có gì tan', 'Nothing dissolves']
    ], 0,
      q('Hoà tro vào nước, khuấy kĩ rồi để lắng, dưới đáy vẫn còn lớp bùn tro không tan thêm nữa. Dấu này nói gì?',
        'After stirring ash in water and letting it sit, a layer of ash mud stays undissolved at the bottom. What does this show?'),
      q('Tro gồm cả phần tan được tạo tính kiềm lẫn phần khoáng không tan lắng đáy, nên mới phải gạn lấy nước trong.',
        'Ash contains both soluble alkaline matter and insoluble minerals that settle, which is why you decant the clear liquid.')),
    sCase('s4', [
      ['acid', 'Gạo đã bị chua đi', 'Rice turned sour'],
      ['clean', 'Kiềm dư đã xả bớt', 'Extra alkali rinsed'],
      ['dead', 'Giấy quỳ bị hỏng', 'Litmus paper broke']
    ], 1,
      q('Rửa gạo sau khi ngâm nước tro; tới nước xả lần 4, nhúng quỳ tím thấy giấy gần như không đổi màu. Dấu này nói gì?',
        'While rinsing soaked rice, purple litmus dipped into the 4th rinse barely changes colour. What does this clue tell you?'),
      q('Quỳ gần như giữ nguyên màu tím cho biết lượng kiềm dư bám ngoài gạo đã trôi đi gần hết, giúp bánh đỡ nồng.',
        'Litmus staying nearly purple shows most leftover alkali on the rice has washed away, keeping the cake mild.')),
    sCase('s5', [
      ['grind', 'Phải xay gạo trước', 'Rice was ground up'],
      ['fuse', 'Hạt nở, quyện khối', 'Grains fused smooth'],
      ['raw', 'Bánh còn bị sống', 'Cake is still raw']
    ], 1,
      q('Gạo nếp giữ nguyên hạt đem ngâm nước tro rồi luộc, nhưng khi cắt chiếc bánh gio chín ra lại không còn thấy từng hạt. Dấu này nói gì?',
        'Whole sticky-rice grains were soaked in ash water and boiled, yet the cut cake shows no separate grains. What does this tell you?'),
      q('Hạt gạo sau khi ngâm nước tro rồi luộc đã nở mạnh và quyện nhuyễn vào nhau thành khối dẻo mịn dù không xay.',
        'After ash-water soaking and boiling, the whole grains swelled and merged into one smooth chewy mass without grinding.')),
    sCase('s6', [
      ['short', 'Ngâm gạo quá ngắn', 'Soaked too briefly'],
      ['sugar', 'Chưa chấm mật mía', 'Needs cane molasses'],
      ['harsh', 'Còn nhiều kiềm dư', 'Too much alkali left']
    ], 2,
      q('Cắn thử một miếng bánh gio mới luộc thấy vị đắng nồng và hơi rát đầu lưỡi. Dấu này nói gì?',
        'A freshly boiled ash cake tastes harsh, bitter, and slightly stinging on the tongue. What does this clue tell you?'),
      q('Nước tro quá đậm, ngâm quá lâu hoặc rửa chưa kĩ làm còn nhiều kiềm dư, gây vị nồng đắng. Gặp vậy thì nhả ra, súc miệng, không ăn tiếp và báo người lớn.',
        'Ash water that is too strong, soaking too long, or weak rinsing leaves extra alkali, causing harshness. If this happens, spit it out, rinse your mouth, stop eating and tell an adult.'))
  ];

  var GAMES = [
    {
      id: 'soft', task: 'c8ah-t1',
      name: q('Gạo mềm nhanh hay chậm?', 'Does the rice soften faster or slower?'),
      rule: q('Mọi mẻ thử đều là giả sử, chỉ đổi đúng một thứ so với mẻ chuẩn (nước tro pH 11, 25 °C). Con đoán gạo mềm nhanh hơn, vẫn thế hay chậm hơn.',
        'Every test batch is made up and changes just one thing from a standard batch (ash water pH 11, 25 °C). Guess faster, same speed, or slower.'),
      cases: SOFT
    },
    {
      id: 'sign', task: 'c8ah-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quanh nước tro và bánh gio rồi chọn một trong ba ý A, B, C.',
        'Read each observation about ash water and ash cakes, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawSoft(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="8" width="184" height="164" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += softCasePic(c.kind);
    s += path('M200,12 V172', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'faster' : c.answer === 1 ? 'same' : 'slower';
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += basin(236, 70, 106, 78, CLAY, '#fde68a', '#fef08a', 6) +
          dot(358, 42, 15, '#ffffff', GREEN) + checkMark(358, 42);
      } else if (c.answer === 1) {
        s += basin(236, 70, 106, 78, CLAY, GOLD_SOFT, '#ffffff', 6) +
          dot(358, 42, 15, '#ffffff', BLUE) +
          path('M350,38 H366 M350,46 H366', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += basin(236, 70, 106, 78, CLAY, MIST, '#e2e8f0', 6) +
          dot(358, 42, 15, '#ffffff', RED) + crossMark(358, 42, 6);
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, 'Mềm nhanh?', 'Softer fast?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SOFT_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'soft' ? drawSoft(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-ash-cake-w', '.c8ah .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ah .wk-seg{flex-wrap:wrap}.c8ah .wk-seg button{min-height:46px;min-width:48px}.c8ah .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ah'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'soft' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SOFT: SOFT, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse,
      beaker: beaker, basin: basin, litmus: litmus, ashPile: ashPile,
      ashCake: ashCake, riceGrain: riceGrain, leafBundle: leafBundle,
      thermo: thermo, bottle: bottle, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-ash-cake/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
