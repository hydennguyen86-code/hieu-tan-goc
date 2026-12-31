/* Widget for c8-baking-powder: (1) whether a baked cake rises higher, stays the same,
 * or rises lower compared with a standard batch (slightly less baking powder than the recipe,
 * wet batter left 10 minutes before baking) when one thing changes;
 * (2) what six kitchen observations around baking powder and baking soda (tiny bubbles on
 * freshly mixed wet batter, uneven pores across baked crumb, wet batter clinging to a bamboo
 * skewer, dark yellow-brown soapy spots from clumped baking soda, cake shooting up then
 * sinking in the middle from too much baking powder, hard caked baking powder in a damp jar)
 * tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents familiar observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|lít|L|mm|cm|m|%|°C|bar|giây|phút|giờ|ngày|tuần|tháng|năm|lần|mẻ|cốc|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|litres?|L|mm|cm|m|%|°C|bar|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|batches?|cups?|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    CAKE = '#fde68a', CAKE_DARK = '#d97706', BATTER = '#fef3c7',
    PAN = '#94a3b8', PAN_RED = '#ef4444', PAN_GREEN = '#22c55e',
    POWDER = '#ffffff', WATER = '#bae6fd', WOOD = '#b45309', OVEN = '#cbd5e1';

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
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }

  /** Cake in a baking pan: base at (x, yBottom), width w, pan height panH, dome height riseH.
   *  opts: { panFill, cakeFill, pores, dipped, raw } */
  function cakePan(x, yBottom, w, panH, riseH, opts) {
    opts = opts || {};
    var panY = yBottom - panH;
    var cx = x + w / 2;
    var s = '<g class="cake-pan" data-rise="' + r1(riseH) + '">';
    if (opts.dipped) {
      /* Cake with a sunken dip in the middle */
      s += '<path d="M' + r1(x + 4) + ',' + r1(panY) +
        ' Q' + r1(x + w * 0.25) + ',' + r1(panY - riseH) + ' ' + r1(cx) + ',' + r1(panY + 6) +
        ' Q' + r1(x + w * 0.75) + ',' + r1(panY - riseH) + ' ' + r1(x + w - 4) + ',' + r1(panY) + ' Z"' +
        ' fill="' + (opts.cakeFill || CAKE) + '" stroke="' + CAKE_DARK + '" stroke-width="2"/>';
    } else if (riseH > 0) {
      /* Domed top above pan rim */
      s += '<path d="M' + r1(x + 4) + ',' + r1(panY) +
        ' Q' + r1(cx) + ',' + r1(panY - riseH * 1.9) + ' ' + r1(x + w - 4) + ',' + r1(panY) + ' Z"' +
        ' fill="' + (opts.cakeFill || CAKE) + '" stroke="' + CAKE_DARK + '" stroke-width="2"/>';
    }
    /* Cake body inside pan (visible cutaway) */
    s += rect(x + 4, panY, w - 8, panH - 4, opts.cakeFill || CAKE, null, 0, 2);
    /* Pores inside cake */
    if (opts.pores) {
      var n = opts.pores;
      for (var i = 0; i < n; i++) {
        var px = x + 14 + ((i * 23) % Math.max(12, w - 28));
        var py = panY + 8 + ((i * 17) % Math.max(10, panH - 18));
        var pr = (i % 3 === 0) ? 3.2 : 2.1;
        s += dot(px, py, pr, '#fffbeb', CAKE_DARK);
      }
      if (riseH >= 18 && !opts.dipped) {
        s += dot(cx - 12, panY - riseH * 0.42, 2.4, '#fffbeb', CAKE_DARK) +
          dot(cx + 10, panY - riseH * 0.36, 2.8, '#fffbeb', CAKE_DARK);
      }
    }
    /* Pan outline (U-shape open top) */
    s += path('M' + r1(x) + ',' + r1(panY) + ' L' + r1(x + 4) + ',' + r1(yBottom) +
      ' H' + r1(x + w - 4) + ' L' + r1(x + w) + ',' + r1(panY), opts.panFill || LINE, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
    return s + '</g>';
  }

  /** Mixing bowl with batter or powder inside. */
  function bowl(x, y, w, h, fill, rimFill) {
    var cx = x + w / 2;
    return '<path d="M' + r1(x) + ',' + r1(y) +
      ' Q' + r1(x + w * 0.06) + ',' + r1(y + h) + ' ' + r1(cx) + ',' + r1(y + h) +
      ' Q' + r1(x + w * 0.94) + ',' + r1(y + h) + ' ' + r1(x + w) + ',' + r1(y) + ' Z"' +
      ' fill="' + (rimFill || '#f8fafc') + '" stroke="' + LINE + '" stroke-width="2.2"/>' +
      ellipse(cx, y + 3, w * 0.44, Math.min(8, h * 0.2), fill || BATTER, LINE, 1.5);
  }

  /** Small baking powder jar with optional open lid. */
  function jar(x, y, w, h, openLid) {
    var s = rect(x, y + 12, w, h - 12, '#ffffff', LINE, 2, 6) +
      rect(x + 4, y + 22, w - 8, h - 30, '#fef9c3', AMBER, 1.5, 3);
    if (openLid) {
      s += rect(x + w * 0.55, y - 2, w * 0.52, 10, RED, LINE, 1.8, 3);
    } else {
      s += rect(x + 4, y + 2, w - 8, 12, RED, LINE, 1.8, 3);
    }
    return s;
  }

  /** Compact kitchen oven icon. */
  function oven(x, y, w, h) {
    return rect(x, y, w, h, OVEN, LINE, 2.2, 8) +
      rect(x + 10, y + 24, w - 20, h - 34, '#fff7ed', ORANGE, 2, 4) +
      dot(x + 16, y + 12, 3.5, LINE) + dot(x + 30, y + 12, 3.5, LINE) + dot(x + w - 16, y + 12, 3.5, RED);
  }

  /** Rising gas bubble. */
  function bubble(cx, cy, r) {
    return dot(cx, cy, r || 5, '#dbeafe', BLUE);
  }

  /** Clock icon for waiting time. */
  function clockIcon(cx, cy, r) {
    return dot(cx, cy, r, '#ffffff', BLUE) +
      path('M' + r1(cx) + ',' + r1(cy) + ' V' + r1(cy - r * 0.6) +
        ' M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx + r * 0.48) + ',' + r1(cy + r * 0.28), RED, 2.4, ' stroke-linecap="round"');
  }

  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function riseCasePic(kind) {
    if (kind === 'enoughPowder') {
      return bowl(36, 94, 96, 52, BATTER) +
        jar(136, 44, 36, 48, true) +
        dot(114, 72, 3, SLATE) + dot(102, 82, 3, SLATE) + dot(92, 90, 3, SLATE) +
        path('M114,56 V76 M106,68 L114,76 L122,68', GREEN, 3, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'waitHour') {
      return bowl(24, 96, 86, 48, BATTER) +
        bubble(48, 84, 4) + bubble(66, 70, 4.5) + bubble(82, 80, 3.5) +
        clockIcon(148, 86, 26);
    }
    if (kind === 'dampJar') {
      return jar(56, 58, 62, 82, true) +
        dot(36, 52, 6, WATER, SURF) + dot(148, 56, 6, WATER, SURF) +
        dot(154, 94, 5, WATER, SURF) + dot(34, 98, 5, WATER, SURF) +
        path('M44,60 L60,72 M140,62 L124,72', SURF, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'greenPan') {
      return cakePan(22, 134, 62, 42, 0, { panFill: PAN_RED, cakeFill: BATTER }) +
        path('M92,110 H110 M104,104 L110,110 L104,116', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
        cakePan(118, 134, 62, 42, 0, { panFill: PAN_GREEN, cakeFill: BATTER });
    }
    if (kind === 'woodSpoon') {
      return bowl(28, 96, 128, 50, BATTER) +
        path('M64,96 L48,46', SLATE, 5, ' stroke-linecap="round"') +
        ellipse(45, 42, 8, 5, '#cbd5e1', LINE, 1.8) +
        path('M94,68 H114 M108,62 L114,68 L108,74', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        path('M124,96 L142,46', WOOD, 5.5, ' stroke-linecap="round"') +
        ellipse(145, 42, 9, 6, '#d97706', WOOD, 1.8);
    }
    /* bakeNow */
    return bowl(22, 96, 66, 44, BATTER) +
      path('M94,110 H112 M106,104 L112,110 L106,116', GREEN, 3.2, ' stroke-linecap="round" stroke-linejoin="round"') +
      oven(118, 54, 64, 86);
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'boil') {
      return rect(cx - 10, cy + 2, 20, 10, WATER, SURF, 1.6, 2) +
        path('M' + (cx - 5) + ',' + (cy - 1) + ' Q' + (cx - 8) + ',' + (cy - 6) + ' ' + (cx - 4) + ',' + (cy - 11) +
          ' M' + (cx + 4) + ',' + (cy - 1) + ' Q' + (cx + 1) + ',' + (cy - 6) + ' ' + (cx + 5) + ',' + (cy - 11), RED, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'spoil') {
      return rect(cx - 9, cy - 8, 18, 20, '#fef9c3', AMBER, 1.6, 3) +
        path('M' + (cx - 5) + ',' + (cy + 2) + ' Q' + cx + ',' + (cy - 4) + ' ' + (cx + 5) + ',' + (cy + 2), ORANGE, 2);
    }
    if (kind === 'wetgas') {
      return dot(cx - 6, cy + 5, 4.5, WATER, SURF) +
        bubble(cx + 5, cy - 5, 4.5) + bubble(cx - 2, cy - 6, 3.2) + bubble(cx + 6, cy + 6, 3);
    }
    if (kind === 'pores') {
      return rect(cx - 11, cy - 10, 22, 20, CAKE, CAKE_DARK, 1.6, 4) +
        dot(cx - 5, cy - 3, 2.6, '#fffbeb', CAKE_DARK) + dot(cx + 4, cy - 4, 2, '#fffbeb', CAKE_DARK) +
        dot(cx - 2, cy + 4, 2.2, '#fffbeb', CAKE_DARK) + dot(cx + 5, cy + 4, 2.5, '#fffbeb', CAKE_DARK);
    }
    if (kind === 'sugar') {
      return rect(cx - 9, cy - 9, 8, 8, '#ffffff', SLATE, 1.5, 1) +
        rect(cx + 1, cy - 4, 8, 8, '#ffffff', SLATE, 1.5, 1) +
        rect(cx - 6, cy + 2, 8, 8, '#ffffff', SLATE, 1.5, 1);
    }
    if (kind === 'poke') {
      return rect(cx - 11, cy - 2, 22, 12, CAKE, CAKE_DARK, 1.6, 2) +
        path('M' + cx + ',' + (cy - 12) + ' V' + (cy + 6), LINE, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'raw') {
      return rect(cx - 11, cy - 8, 22, 18, CAKE, CAKE_DARK, 1.6, 3) +
        dot(cx, cy + 2, 5.5, '#fef9c3', AMBER);
    }
    if (kind === 'nogas') {
      return rect(cx - 11, cy + 2, 22, 8, CAKE, CAKE_DARK, 1.6, 2) +
        path('M' + (cx - 6) + ',' + (cy - 10) + ' L' + (cx + 6) + ',' + (cy - 2) +
          ' M' + (cx + 6) + ',' + (cy - 10) + ' L' + (cx - 6) + ',' + (cy - 2), RED, 2);
    }
    if (kind === 'starch') {
      return poly(r1(cx - 11) + ',' + r1(cy + 10) + ' ' + r1(cx) + ',' + r1(cy - 9) + ' ' + r1(cx + 11) + ',' + r1(cy + 10), '#ffffff', SLATE, 1.8);
    }
    if (kind === 'burnt') {
      return rect(cx - 11, cy - 8, 22, 18, CAKE, LINE, 1.6, 3) +
        rect(cx - 11, cy + 4, 22, 6, '#451a03', LINE, 1.4, 2);
    }
    if (kind === 'clump') {
      return rect(cx - 11, cy - 10, 22, 20, CAKE, CAKE_DARK, 1.6, 4) +
        dot(cx - 4, cy - 2, 3.5, '#b45309') + dot(cx + 5, cy + 3, 3.2, '#b45309');
    }
    if (kind === 'salt') {
      return rect(cx - 8, cy - 9, 16, 18, '#f8fafc', SLATE, 1.6, 3) +
        dot(cx - 3, cy - 2, 1.6, SLATE) + dot(cx + 3, cy - 2, 1.6, SLATE) + dot(cx, cy + 4, 1.6, SLATE);
    }
    if (kind === 'coldoven') {
      return rect(cx - 10, cy - 10, 20, 20, MIST, BLUE, 1.6, 3) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6) + ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 6), BLUE, 1.8);
    }
    if (kind === 'toomuch') {
      return dot(cx - 2, cy - 2, 9, '#dbeafe', RED) +
        path('M' + (cx + 4) + ',' + (cy - 9) + ' L' + (cx + 10) + ',' + (cy - 12) +
          ' M' + (cx + 6) + ',' + (cy + 4) + ' L' + (cx + 11) + ',' + (cy + 8), RED, 2, ' stroke-linecap="round"');
    }
    if (kind === 'nosugar') {
      return rect(cx - 7, cy - 7, 14, 14, '#ffffff', SLATE, 1.6, 2) +
        path('M' + (cx - 9) + ',' + (cy - 9) + ' L' + (cx + 9) + ',' + (cy + 9), RED, 2.2);
    }
    if (kind === 'fresh') {
      return dot(cx - 5, cy + 4, 2.5, SLATE) + dot(cx + 1, cy + 5, 2.5, SLATE) + dot(cx + 6, cy + 3, 2.5, SLATE) +
        dot(cx - 2, cy - 3, 2.5, SLATE) + dot(cx + 4, cy - 4, 2.5, SLATE);
    }
    if (kind === 'frozen') {
      return rect(cx - 10, cy - 10, 20, 20, '#e0f2fe', SURF, 1.6, 3) +
        path('M' + (cx - 5) + ',' + (cy - 5) + ' L' + (cx + 5) + ',' + (cy + 5) +
          ' M' + (cx + 5) + ',' + (cy - 5) + ' L' + (cx - 5) + ',' + (cy + 5), SURF, 1.8);
    }
    /* humid */
    return rect(cx - 10, cy - 2, 20, 12, '#e2e8f0', LINE, 1.8, 3) +
      dot(cx - 5, cy - 8, 3.5, WATER, SURF) + dot(cx + 5, cy - 7, 3.5, WATER, SURF);
  }

  /* ---------- Game 1: Rises higher or lower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var RISE_OPTS = [
    q('Phồng cao hơn mẻ chuẩn', 'Rises higher than standard'),
    q('Chiều cao bánh vẫn thế', 'Same baked height'),
    q('Phồng thấp hơn mẻ chuẩn', 'Rises lower than standard')
  ];
  var RISE_SHORT = [
    q('Cao hơn', 'Higher'),
    q('Vẫn thế', 'Same'),
    q('Thấp hơn', 'Lower')
  ];
  function rCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'rise', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: RISE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var RISES = [
    rCase('r1', 'enoughPowder', 'Đủ bột nở', 'Right amount', 0,
      q('Giả sử thêm lượng bột nở cho vừa đúng công thức (mẻ chuẩn vốn hơi thiếu), mọi thứ khác giữ nguyên. Bánh nướng xong ra sao?',
        'Suppose you add baking powder up to the full recipe amount (the standard batch was slightly short), keeping everything else equal. How tall is the baked cake?'),
      q('Đủ bột nở hơn giúp sinh thêm nhiều bọt khí nhỏ trong lò, nên ổ bánh phồng cao hơn mẻ chuẩn.',
        'Having the full amount of baking powder produces more tiny gas bubbles in the oven, so the cake rises higher.')),
    rCase('r2', 'waitHour', 'Đợi một giờ', 'Wait an hour', 2,
      q('Giả sử trộn ướt xong rồi đặt bát bột trên bàn suốt một giờ mới đem nướng. Bánh nướng xong ra sao?',
        'Suppose the wet batter sits on the table for a full hour before baking. How tall is the baked cake?'),
      q('Đợi tới một giờ khiến phần lớn bọt khí vỡ và thoát mất khi bột còn lỏng, nên ổ bánh thấp hơn.',
        'Waiting a full hour lets most gas escape while the batter is still runny, leaving a shorter cake.')),
    rCase('r3', 'dampJar', 'Bột hút ẩm', 'Damp powder', 2,
      q('Giả sử thay bột nở mới bằng hộp bột nở đã mở nắp hút ẩm nhiều tháng. Bánh nướng xong ra sao?',
        'Suppose you replace fresh baking powder with a jar left open in a damp spot for months. How tall is the baked cake?'),
      q('Bột nở hút ẩm đã tự phản ứng mất một phần ngay trong hộp nên sinh ít khí hơn, làm bánh thấp hơn.',
        'Damp baking powder has already reacted partly inside the jar, so it releases less gas and the cake stays lower.')),
    rCase('r4', 'greenPan', 'Đổi màu khuôn', 'Green pan', 1,
      q('Giả sử đổi khuôn nướng từ màu đỏ sang màu xanh lá cùng cỡ, cùng chất liệu, mọi thứ khác giữ nguyên. Bánh ra sao?',
        'Suppose you swap a red pan for a green one of the same size and material, keeping everything else equal. How tall is the cake?'),
      q('Màu sơn bên ngoài khuôn không làm đổi phản ứng sinh khí hay độ đông của bột, nên chiều cao vẫn thế.',
        'Outer paint colour changes neither gas production nor how the batter sets, so cake height stays the same.')),
    rCase('r5', 'woodSpoon', 'Đổi thìa gỗ', 'Wood spoon', 1,
      q('Giả sử trộn bột bằng thìa gỗ thay cho thìa inox với cùng số vòng khuấy như mẻ chuẩn. Bánh nướng xong ra sao?',
        'Suppose you mix the batter with a wooden spoon instead of a steel spoon for the same number of turns. How tall is the cake?'),
      q('Cùng số vòng khuấy và cùng nguyên liệu nên lượng khí giữ lại trong bột như nhau, chiều cao bánh vẫn thế.',
        'With the same ingredients and turns, the batter keeps the same gas, so baked height stays the same.')),
    rCase('r6', 'bakeNow', 'Nướng ngay', 'Bake at once', 0,
      q('Giả sử trộn ướt xong thì đưa khuôn vào lò nóng liền tay thay vì đợi mười phút như mẻ chuẩn. Bánh ra sao?',
        'Suppose the wet batter goes straight into the hot oven instead of waiting ten minutes like the standard batch. How tall is the cake?'),
      q('Nướng liền giúp giữ lại phần bọt khí vừa hình thành để kịp nở to trong lò nóng, nên bánh cao hơn.',
        'Baking right away keeps freshly formed bubbles inside to expand in the oven heat, making a taller cake.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['boil', 'Bột đang sôi nóng', 'Batter is boiling'],
      ['spoil', 'Sữa bị hỏng chua', 'Milk went sour'],
      ['wetgas', 'Gặp nước, sinh khí', 'Water starts gas']
    ], 2,
      q('Bát bột bánh vừa trộn ướt xong, còn nguội, vậy mà trên mặt đã nổi lăn tăn nhiều bọt nhỏ. Dấu này nói gì?',
        'A bowl of freshly mixed wet batter is still cool, yet tiny bubbles already dot its surface. What does this clue tell you?'),
      q('Khi có nước, các chất trong bột nở hoà tan, gặp nhau và bắt đầu sinh ra một phần nhỏ bọt khí ngay.',
        'Once water is added, the dry ingredients in baking powder dissolve, meet, and start releasing a small share of gas.')),
    sCase('s2', [
      ['pores', 'Dấu bọt khí để lại', 'Left by gas bubbles'],
      ['sugar', 'Đường tan thành lỗ', 'Melted sugar holes'],
      ['poke', 'Que đánh chọc thủng', 'Whisk poked holes']
    ], 0,
      q('Bẻ đôi ổ bánh bông lan vừa nướng chín thấy rất nhiều lỗ nhỏ to nằm rải khắp ruột bánh. Dấu này nói gì?',
        'Breaking open a freshly baked sponge cake reveals tiny and medium pores all through the crumb. What does this clue tell you?'),
      q('Đó là chỗ của hàng nghìn bọt khí nở phồng trong bột dẻo; khi ruột bánh đông cứng lại, các lỗ ấy được giữ nguyên.',
        'Those pores are where thousands of bubbles puffed up in soft batter; once the crumb set firm, the holes stayed open.')),
    sCase('s3', [
      ['raw', 'Ruột chưa đông xong', 'Core has not set'],
      ['nogas', 'Bánh không có khí', 'No gas was made'],
      ['starch', 'Cho quá nhiều bột', 'Too much flour']
    ], 0,
      q('Cắm chiếc que tre sạch vào giữa ổ bánh đang nướng rồi rút ra thấy đầu que vẫn dính bột lỏng ướt. Dấu này nói gì?',
        'A clean bamboo skewer pushed into the middle of a baking cake comes out coated with wet batter. What does this clue tell you?'),
      q('Tinh bột và trứng ở giữa bánh vẫn còn lỏng, chưa đông thành khung cứng nên bánh cần nướng tiếp.',
        'The starch and egg at the centre are still runny and have not set into a solid frame yet, so it needs more baking.')),
    sCase('s4', [
      ['burnt', 'Lò cháy khét đáy', 'Oven burnt bottom'],
      ['clump', 'Soda vón chưa đều', 'Clumped soda spots'],
      ['salt', 'Quên bỏ muối ăn', 'Forgot table salt']
    ], 1,
      q('Ổ bánh có vài đốm vàng nâu sậm, ăn trúng chỗ đó thấy hơi ngang vị xà phòng, còn chỗ khác vẫn thơm ngon. Dấu này nói gì?',
        'A cake has a few dark yellow-brown flecks with a slightly soapy taste in those spots, while the rest tastes fine. What does this clue tell you?'),
      q('Hạt baking soda bị vón cục và trộn chưa đều, nên riêng tại các đốm ấy bị dư cục bộ và đổi màu, đổi vị.',
        'Lumps of baking soda were not blended evenly, leaving local excess spots that darkened and tasted soapy.')),
    sCase('s5', [
      ['coldoven', 'Lò chưa bật nóng', 'Oven was not hot'],
      ['toomuch', 'Quá nhiều bột nở', 'Too much powder'],
      ['nosugar', 'Bánh thiếu đường', 'Not enough sugar']
    ], 1,
      q('Không hề mở cửa lò, vậy mà ổ bánh đang phồng vọt rất cao bỗng lõm sụp hẳn ở phần giữa. Dấu này nói gì?',
        'Without anyone opening the oven door, a cake shoots up very high and then suddenly caves in at the middle. What does this clue tell you?'),
      q('Quá tay bột nở tạo các túi khí quá lớn khiến lớp bột mỏng quanh bọt bị rách, khí thoát ồ ạt nên mặt bánh sụp xuống.',
        'Too much baking powder makes huge gas pockets that tear thin batter walls; gas rushes out and the centre collapses.')),
    sCase('s6', [
      ['fresh', 'Bột mới, còn mạnh', 'Fresh and strong'],
      ['frozen', 'Bột bị đông đá', 'Powder froze solid'],
      ['humid', 'Bột đã bị hút ẩm', 'Absorbed moisture']
    ], 2,
      q('Mở hộp bột nở cũ ra thấy bột không còn tơi mịn mà đóng thành từng cục cứng, ấn khó vỡ. Dấu này nói gì?',
        'Opening an old baking powder jar shows hard lumps instead of fine, loose powder. What does this clue tell you?'),
      q('Bột đã hút hơi ẩm từ không khí nên kết cục lại; hai chất khô bên trong có thể đã phản ứng bớt với nhau.',
        'The powder absorbed moisture from humid air and caked together; its dry reactants may already have reacted partly.'))
  ];

  var GAMES = [
    {
      id: 'rise', task: 'c8bp-t1',
      name: q('Phồng cao hơn hay thấp hơn?', 'Rises higher or lower?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi đúng một thứ so với mẻ chuẩn (bột nở hơi ít hơn công thức, trộn ướt xong đợi mười phút mới nướng). Con đoán chiều cao bánh sau khi nướng.',
        'Every case is a made-up model changing just one thing from a standard batch (slightly short on baking powder, wet batter left ten minutes before baking). Guess the baked height.'),
      cases: RISES
    },
    {
      id: 'sign', task: 'c8bp-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quen thuộc khi làm bánh với bột nở rồi chọn một trong ba ý A, B, C.',
        'Read each familiar baking observation around baking powder, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawRise(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += riseCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'higher' : c.answer === 1 ? 'same' : 'lower';
      var riseH = c.answer === 0 ? 32 : c.answer === 1 ? 18 : 6;
      var pores = c.answer === 0 ? 8 : c.answer === 1 ? 5 : 2;
      s += '<g class="found" data-state="' + st + '">';
      s += cakePan(232, 148, 102, 54, riseH, { pores: pores });
      if (c.answer === 0) {
        s += dot(360, 44, 15, '#ffffff', GREEN) +
          path('M360,52 V36 M354,42 L360,36 L366,42', GREEN, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
      } else if (c.answer === 1) {
        s += dot(360, 44, 15, '#ffffff', BLUE) +
          path('M352,40 H368 M352,48 H368', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += dot(360, 44, 15, '#ffffff', RED) +
          path('M360,36 V52 M354,46 L360,52 L366,46', RED, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Cao hay thấp?', 'Tall or flat?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = RISE_SHORT[c.answer];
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
        KL.svg.t(220, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'rise' ? drawRise(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-baking-powder-w', '.c8bp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8bp .wk-seg{flex-wrap:wrap}.c8bp .wk-seg button{min-height:46px;min-width:48px}.c8bp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8bp'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'rise' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, RISES: RISES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      cakePan: cakePan, bowl: bowl, jar: jar, oven: oven, bubble: bubble,
      clockIcon: clockIcon, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-baking-powder/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
