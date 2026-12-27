/* Widget for c8-green-glass: (1) whether a glass furnace needs more heat, the same heat,
 * or less heat when one thing changes compared with a standard batch (white sand, soda ash,
 * limestone, and a little cullet); (2) what six observations from glassmaking and everyday
 * glass (tiny bubbles, green window edge, honey-like glowing gob, smooth cup rim, unmelted
 * ceramic speck, colour-sorted shards) tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents real observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mm|cm|m|%|°C|giây|phút|giờ|ngày|mẻ|lần|cốc|chai|dòng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|g|kg|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|batches?|times?|cups?|bottles?|rows?)(?![a-z²³])/g, '$1\u00a0$2');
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
    AMBER = '#d97706', ORANGE = '#ea580c', GOLD = '#f59e0b', YELLOW = '#fde047',
    GLASS = '#bbf7d0', GLASS_DARK = '#4ade80', GLASS_LINE = '#15803d',
    CLAY = '#b45309', CLAY_LIGHT = '#d97706', BRICK = '#9a3412',
    SAND = '#fef3c7', SODA = '#e0f2fe', LIME = '#e2e8f0', ASH = '#cbd5e1';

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
  function sandHeap(cx, cy, w, h, fill, stroke) {
    var x0 = r1(cx - w / 2), x1 = r1(cx + w / 2), y0 = r1(cy), yt = r1(cy - h);
    return '<path d="M' + x0 + ',' + y0 + ' Q' + r1(cx) + ',' + r1(yt - h * 0.25) + ' ' + x1 + ',' + y0 + ' Z" fill="' + (fill || SAND) + '" stroke="' + (stroke || LINE) + '" stroke-width="1.8" stroke-linejoin="round"/>';
  }
  function crucible(x, y, w, h, moltenFill) {
    var topY = r1(y + 10);
    return poly(r1(x) + ',' + topY + ' ' + r1(x + w) + ',' + topY + ' ' + r1(x + w - 10) + ',' + r1(y + h) + ' ' + r1(x + 10) + ',' + r1(y + h),
      CLAY, LINE, 2) +
      ellipse(x + w / 2, topY, w / 2, 8, moltenFill || ORANGE, LINE, 2);
  }
  function greenCup(x, y, w, h, bubbles) {
    var s = poly(r1(x) + ',' + r1(y) + ' ' + r1(x + w) + ',' + r1(y) + ' ' + r1(x + w - 7) + ',' + r1(y + h) + ' ' + r1(x + 7) + ',' + r1(y + h),
      GLASS, GLASS_LINE, 2) +
      ellipse(x + w / 2, y, w / 2, 5, '#ecfdf5', GLASS_LINE, 1.8) +
      path('M' + r1(x + 9) + ',' + r1(y + 10) + ' L' + r1(x + 12) + ',' + r1(y + h - 8), '#ffffff', 2.4, ' stroke-linecap="round"');
    if (bubbles) {
      s += dot(x + w * 0.36, y + h * 0.44, 2.6, '#ffffff', GLASS_LINE) +
        dot(x + w * 0.62, y + h * 0.58, 2.2, '#ffffff', GLASS_LINE) +
        dot(x + w * 0.5, y + h * 0.76, 2.4, '#ffffff', GLASS_LINE);
    }
    return s;
  }
  function shards(cx, cy, color) {
    var c = color || GLASS_DARK;
    return poly(r1(cx - 22) + ',' + r1(cy + 8) + ' ' + r1(cx - 12) + ',' + r1(cy - 8) + ' ' + r1(cx - 2) + ',' + r1(cy + 6), c, GLASS_LINE, 1.5) +
      poly(r1(cx - 4) + ',' + r1(cy + 10) + ' ' + r1(cx + 8) + ',' + r1(cy - 10) + ' ' + r1(cx + 16) + ',' + r1(cy + 4), GLASS, GLASS_LINE, 1.5) +
      poly(r1(cx + 8) + ',' + r1(cy + 12) + ' ' + r1(cx + 22) + ',' + r1(cy - 4) + ' ' + r1(cx + 26) + ',' + r1(cy + 10), c, GLASS_LINE, 1.5);
  }
  function furnace(x, y, w, h, level) {
    /* level: 'high' (hotter), 'mid' (same), 'low' (cooler) — flame height matches level */
    var flH = level === 'high' ? 46 : level === 'low' ? 20 : 33;
    var cx = x + w / 2, doorY = y + h - 4, doorW = w * 0.54;
    var s = '<g class="furnace" data-level="' + (level || 'mid') + '">';
    s += rect(x, y + 18, w, h - 18, BRICK, LINE, 2, 8) +
      poly(r1(x + 8) + ',' + r1(y + 18) + ' ' + r1(cx) + ',' + r1(y) + ' ' + r1(x + w - 8) + ',' + r1(y + 18), '#7c2d12', LINE, 2) +
      rect(cx - doorW / 2, y + h - 54, doorW, 50, '#1e293b', LINE, 2, 6);
    s += poly(r1(cx - 16) + ',' + r1(doorY) + ' ' + r1(cx - 6) + ',' + r1(doorY - flH * 0.72) + ' ' +
      r1(cx) + ',' + r1(doorY - flH) + ' ' + r1(cx + 8) + ',' + r1(doorY - flH * 0.7) + ' ' +
      r1(cx + 16) + ',' + r1(doorY), ORANGE, RED, 1.6);
    s += poly(r1(cx - 8) + ',' + r1(doorY) + ' ' + r1(cx) + ',' + r1(doorY - flH * 0.62) + ' ' +
      r1(cx + 8) + ',' + r1(doorY), YELLOW, null, 0);
    return s + '</g>';
  }
  function blowpipe(x, y, len, hasGob) {
    var s = path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x + len) + ',' + r1(y), '#475569', 4, ' stroke-linecap="round"');
    if (hasGob) {
      s += ellipse(x + len + 12, y, 14, 10, ORANGE, RED, 2) +
        ellipse(x + len + 10, y - 2, 6, 4, YELLOW, null, 0);
    }
    return s;
  }
  function ashMound(x, y, w, h) {
    return '<path d="M' + r1(x) + ',' + r1(y + h) + ' Q' + r1(x + w / 2) + ',' + r1(y - h * 0.3) + ' ' + r1(x + w) + ',' + r1(y + h) + ' Z" fill="' + ASH + '" stroke="' + SLATE + '" stroke-width="2"/>' +
      dot(x + w * 0.3, y + h * 0.75, 2, SLATE) + dot(x + w * 0.55, y + h * 0.6, 2, SLATE) + dot(x + w * 0.72, y + h * 0.78, 2, SLATE);
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function heatCasePic(kind) {
    if (kind === 'noSoda') {
      return sandHeap(64, 142, 68, 42, SAND, AMBER) +
        sandHeap(138, 142, 60, 34, SODA, SURF) +
        crossMark(138, 118, 14) +
        shards(100, 68, GLASS_DARK);
    }
    if (kind === 'halfCullet') {
      return crucible(52, 86, 98, 66, GLASS_DARK) +
        shards(84, 58, GLASS_DARK) + shards(122, 62, GLASS);
    }
    if (kind === 'moreSoda') {
      return sandHeap(64, 144, 64, 38, SAND, AMBER) +
        sandHeap(138, 144, 64, 44, SODA, SURF) +
        path('M138,54 V88 M126,71 H150', SURF, 4, ' stroke-linecap="round"');
    }
    if (kind === 'jarMould') {
      return rect(34, 62, 50, 82, '#e2e8f0', LINE, 2, 6) +
        greenCup(43, 76, 32, 54, false) +
        path('M92,102 H112', BLUE, 3.5, ' stroke-linecap="round"') +
        rect(118, 52, 56, 92, '#e2e8f0', LINE, 2, 8) +
        rect(134, 66, 24, 14, GLASS, GLASS_LINE, 1.8, 3) +
        rect(126, 80, 40, 50, GLASS, GLASS_LINE, 1.8, 8);
    }
    if (kind === 'longPipe') {
      return blowpipe(44, 64, 66, true) +
        blowpipe(22, 126, 122, true);
    }
    /* extraSand */
    return sandHeap(76, 146, 94, 64, SAND, AMBER) +
      sandHeap(146, 146, 48, 28, SODA, SURF) +
      path('M76,42 V68 M64,55 H88', AMBER, 4, ' stroke-linecap="round"');
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'salt') {
      return rect(cx - 11, cy - 10, 22, 20, GLASS, GLASS_LINE, 1.6, 3) +
        rect(cx - 6, cy - 4, 5, 5, '#ffffff', SLATE, 1.2, 0) +
        rect(cx + 2, cy + 1, 5, 5, '#ffffff', SLATE, 1.2, 0);
    }
    if (kind === 'hole') {
      return rect(cx - 11, cy - 10, 22, 20, GLASS, GLASS_LINE, 1.6, 3) +
        dot(cx - 3, cy - 2, 3.2, SURF) + dot(cx + 4, cy + 4, 2.8, SURF);
    }
    if (kind === 'bubble') {
      return rect(cx - 11, cy - 10, 22, 20, GLASS, GLASS_LINE, 1.6, 3) +
        dot(cx - 4, cy - 3, 3.2, '#ffffff', GLASS_LINE) + dot(cx + 4, cy + 3, 2.6, '#ffffff', GLASS_LINE);
    }
    if (kind === 'iron') {
      return rect(cx - 11, cy - 10, 22, 20, GLASS, GLASS_LINE, 1.6, 3) +
        dot(cx - 4, cy - 2, 2.8, GREEN) + dot(cx + 4, cy + 3, 2.8, GREEN) + dot(cx + 2, cy - 4, 2.2, GLASS_DARK);
    }
    if (kind === 'paint') {
      return rect(cx - 11, cy - 10, 22, 20, '#f8fafc', LINE, 1.6, 3) +
        rect(cx + 5, cy - 10, 6, 20, '#16a34a', null, 0, 1);
    }
    if (kind === 'moss') {
      return rect(cx - 11, cy - 10, 22, 20, '#f8fafc', LINE, 1.6, 3) +
        path('M' + (cx - 6) + ',' + (cy + 5) + ' Q' + cx + ',' + (cy - 6) + ' ' + (cx + 6) + ',' + (cy + 5), '#65a30d', 2.8);
    }
    if (kind === 'soft') {
      return path('M' + (cx - 10) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy + 10) + ' ' + (cx + 10) + ',' + (cy - 4), ORANGE, 4.5, ' stroke-linecap="round"') +
        dot(cx + 6, cy - 3, 3.2, YELLOW);
    }
    if (kind === 'cold') {
      return rect(cx - 11, cy - 10, 22, 20, MIST, SURF, 1.6, 3) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6) + ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 6), BLUE, 2.2);
    }
    if (kind === 'glue') {
      return rect(cx - 8, cy - 6, 16, 16, '#fef9c3', AMBER, 1.6, 3) +
        poly(r1(cx - 4) + ',' + r1(cy - 6) + ' ' + r1(cx) + ',' + r1(cy - 12) + ' ' + r1(cx + 4) + ',' + r1(cy - 6), AMBER, LINE, 1.2);
    }
    if (kind === 'paintRim') {
      return rect(cx - 10, cy - 8, 20, 18, GLASS, GLASS_LINE, 1.6, 3) +
        rect(cx - 10, cy - 10, 20, 5, '#3b82f6', BLUE, 1.2, 2);
    }
    if (kind === 'fireRim') {
      return rect(cx - 10, cy - 4, 20, 14, GLASS, GLASS_LINE, 1.6, 4) +
        poly(r1(cx - 5) + ',' + r1(cy - 4) + ' ' + r1(cx) + ',' + r1(cy - 13) + ' ' + r1(cx + 5) + ',' + r1(cy - 4), ORANGE, RED, 1.2);
    }
    if (kind === 'pressRim') {
      return rect(cx - 10, cy - 6, 20, 16, GLASS, GLASS_LINE, 1.6, 3) +
        path('M' + (cx - 7) + ',' + (cy - 9) + ' H' + (cx + 7), LINE, 3, ' stroke-linecap="round"');
    }
    if (kind === 'bubble2') {
      return rect(cx - 11, cy - 10, 22, 20, GLASS, GLASS_LINE, 1.6, 3) +
        dot(cx, cy, 5, '#ffffff', SLATE);
    }
    if (kind === 'ceramic') {
      return rect(cx - 11, cy - 10, 22, 20, GLASS, GLASS_LINE, 1.6, 3) +
        poly(r1(cx - 5) + ',' + r1(cy + 4) + ' ' + r1(cx) + ',' + r1(cy - 5) + ' ' + r1(cx + 6) + ',' + r1(cy + 3), '#ffffff', LINE, 1.5);
    }
    if (kind === 'sand2') {
      return rect(cx - 11, cy - 10, 22, 20, SAND, AMBER, 1.6, 3) +
        dot(cx - 4, cy + 2, 1.8, AMBER) + dot(cx, cy - 2, 1.8, AMBER) + dot(cx + 4, cy + 3, 1.8, AMBER);
    }
    if (kind === 'weight') {
      return path('M' + (cx - 10) + ',' + (cy + 2) + ' L' + (cx + 10) + ',' + (cy - 4), LINE, 2.4) +
        dot(cx - 7, cy + 6, 4, GLASS_DARK, GLASS_LINE) + dot(cx + 7, cy - 1, 3, '#f8fafc', SLATE);
    }
    if (kind === 'meltDiff') {
      return rect(cx - 11, cy - 10, 22, 20, '#f8fafc', LINE, 1.6, 3) +
        crossMark(cx, cy, 5);
    }
    /* sortCol */
    return rect(cx - 12, cy - 9, 10, 18, GLASS_DARK, GLASS_LINE, 1.4, 2) +
      rect(cx + 2, cy - 9, 10, 18, '#f8fafc', SLATE, 1.4, 2);
  }

  /* ---------- Game 1: Hotter or cooler furnace? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var HEAT_OPTS = [
    q('Cần lò nóng hơn mẻ chuẩn', 'Needs a hotter furnace'),
    q('Vẫn cần mức nóng như mẻ chuẩn', 'Same heat as standard'),
    q('Lò bớt nóng hơn mẻ chuẩn', 'Needs a cooler furnace')
  ];
  var HEAT_SHORT = [
    q('Nóng hơn', 'Hotter'),
    q('Vẫn thế', 'Same heat'),
    q('Bớt nóng', 'Cooler')
  ];
  function hCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'heat', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: HEAT_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var HEATS = [
    hCase('h1', 'noSoda', 'Bỏ hết soda', 'No soda ash', 0,
      q('Giả sử mẻ nấu bỏ hết soda, chỉ giữ cát trắng, đá vôi và chút mảnh chai như mẻ chuẩn. Lò cần nóng thế nào?',
        'Suppose the batch leaves out all soda ash, keeping white sand, limestone, and a little cullet. What furnace heat is needed?'),
      q('Soda giúp hỗn hợp cát chảy ở nhiệt độ thấp hơn; bỏ hết soda thì lò phải đốt nóng hơn nhiều mẻ mới chảy.',
        'Soda ash helps the sand mix melt at a lower temperature; leaving it out requires a much hotter furnace.')),
    hCase('h2', 'halfCullet', 'Nửa mảnh chai', 'Half cullet', 2,
      q('Giả sử thay một nửa nguyên liệu mới bằng mảnh chai sạch cùng loại thuỷ tinh. Lò cần nóng thế nào?',
        'Suppose half of the fresh raw materials are replaced with clean broken bottles of the same glass. What furnace heat is needed?'),
      q('Mảnh chai vốn đã là thuỷ tinh sẵn, không cần nấu chảy nhiều hạt cát mới nên mẻ nấu bớt tốn nhiệt hơn.',
        'Broken bottles are already glass, so fewer fresh sand grains need melting and the furnace needs less heat.')),
    hCase('h3', 'moreSoda', 'Thêm ít soda', 'More soda ash', 2,
      q('Giả sử thêm một ít soda vào mẻ chuẩn (giữ nguyên các phần khác). Lò cần nóng thế nào?',
        'Suppose a little extra soda ash is added to the standard batch while everything else stays the same. What furnace heat is needed?'),
      q('Thêm một ít soda giúp hạ nhiệt độ chảy của hỗn hợp cát thấp hơn một chút so với mẻ chuẩn.',
        'A little extra soda ash lowers the sand mixture’s melting temperature slightly compared with the standard batch.')),
    hCase('h4', 'jarMould', 'Đổi khuôn lọ', 'Jar mould', 1,
      q('Giả sử vẫn nấu đúng mẻ thuỷ tinh chuẩn, nhưng lúc thổi thợ đổi từ khuôn cốc sang khuôn lọ. Lò cần nóng thế nào?',
        'Suppose the exact standard glass batch is melted, but makers switch from a cup mould to a jar mould. What furnace heat is needed?'),
      q('Khuôn chỉ tạo dáng bên ngoài lúc thổi, không đổi thành phần mẻ nấu nên mức nóng của lò vẫn thế.',
        'The mould only shapes the outside during blowing and does not change the batch, so furnace heat stays the same.')),
    hCase('h5', 'longPipe', 'Ống thổi dài', 'Longer pipe', 1,
      q('Giả sử thợ đổi sang ống thổi kim loại dài hơn một chút, còn mẻ nấu giữ y nguyên mẻ chuẩn. Lò cần nóng thế nào?',
        'Suppose makers switch to a slightly longer metal blowpipe while the batch stays identical to standard. What furnace heat is needed?'),
      q('Chiều dài ống thổi giúp thợ thao tác thuận tay chứ không đổi thành phần trong nồi, nên mức nóng của lò vẫn thế.',
        'Blowpipe length only helps the artisan handle glass and does not change the crucible batch, so furnace heat stays the same.')),
    hCase('h6', 'extraSand', 'Nhiều cát hơn', 'Extra sand', 0,
      q('Giả sử đổ thêm nhiều cát trắng vào mẻ chuẩn mà không thêm soda hay đá vôi. Lò cần nóng thế nào?',
        'Suppose extra white sand is added to the standard batch without adding soda ash or limestone. What furnace heat is needed?'),
      q('Thêm nhiều cát mà không thêm soda làm phần cát khó chảy tăng lên, nên lò phải nóng hơn mẻ chuẩn.',
        'Adding extra hard-to-melt sand without more soda ash raises the melting temperature, so the furnace must run hotter.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['salt', 'Hạt muối chưa tan', 'Undissolved salt'],
      ['hole', 'Lỗ do nước ăn mòn', 'Water-eaten holes'],
      ['bubble', 'Khí kẹt lúc nấu', 'Gas trapped inside']
    ], 2,
      q('Nhìn kĩ vào thành chiếc cốc xanh thủ công, con thấy nhiều bọt tròn nhỏ li ti nằm yên bên trong. Dấu này nói gì?',
        'Looking closely inside the wall of a hand-blown green cup, you spot tiny round bubbles trapped inside. What does this clue tell you?'),
      q('Thuỷ tinh nóng chảy rất sánh nên vài bọt khí nhỏ chưa kịp nổi lên thoát hết trước khi cốc nguội cứng.',
        'Molten glass is very thick, so tiny gas bubbles cannot all rise out before the cup cools solid.')),
    sCase('s2', [
      ['iron', 'Lẫn ít oxide sắt', 'Trace iron oxide'],
      ['paint', 'Quét sơn ở mép', 'Edge painted green'],
      ['moss', 'Rêu bám trong kính', 'Moss inside glass']
    ], 0,
      q('Tấm kính cửa sổ nhìn thẳng thì trong suốt, nhưng nhìn dọc vào mép cạnh lại thấy ánh xanh lá nhạt. Dấu này nói gì?',
        'A windowpane looks clear straight on, yet looking into its cut edge reveals a pale green tint. What does this clue tell you?'),
      q('Cát làm kính thường lẫn một ít oxide sắt tự nhiên; nhìn dọc cạnh dày nên thấy ánh xanh rõ hơn.',
        'Glassmaking sand usually holds trace natural iron oxide; looking through the thicker edge makes the green tint stand out.')),
    sCase('s3', [
      ['soft', 'Mềm dần, dễ thổi', 'Softens gradually'],
      ['cold', 'Lò sắp tắt nguội', 'Furnace nearly off'],
      ['glue', 'Có trộn keo dẻo', 'Glue mixed inside']
    ], 0,
      q('Thợ lấy khối thuỷ tinh đỏ rực ra khỏi nồi: khối ấy kéo dài như mật mà chưa chảy thành nước. Dấu này nói gì?',
        'An artisan lifts a glowing red glass gob from the pot: it stretches like honey without running like water. What does this clue tell you?'),
      q('Thuỷ tinh không có một điểm nóng chảy rõ như nước đá mà mềm dẻo dần theo nhiệt độ, nhờ vậy thợ mới thổi được.',
        'Glass has no sharp melting point like ice; it softens gradually when heated, letting artisans blow it into shapes.')),
    sCase('s4', [
      ['paintRim', 'Đã sơn phủ nhựa', 'Coated in plastic'],
      ['fireRim', 'Đã hơ lửa làm tròn', 'Fire-smoothed rim'],
      ['pressRim', 'Bóp tay cho phẳng', 'Pinched flat']
    ], 1,
      q('Sau khi cắt bỏ phần cổ thừa có mép sắc, chiếc cốc hoàn chỉnh lại có miệng tròn đều và nhẵn mịn. Dấu này nói gì?',
        'After trimming off the sharp extra neck, the finished cup has a smooth, rounded rim with no sharp edge. What does this clue tell you?'),
      q('Thợ đưa miệng cốc vừa cắt vào ngọn lửa hơ nóng cho mép thuỷ tinh hơi chảy mềm rồi tự bo tròn nhẵn lại.',
        'Makers hold the cut rim in a flame so the glass edge softens slightly and rounds off smoothly.')),
    sCase('s5', [
      ['bubble2', 'Bọt khí hoá trắng', 'White air bubble'],
      ['ceramic', 'Sứ không chảy cùng', 'Ceramic won’t melt'],
      ['sand2', 'Sứ biến thành cát', 'Turned into sand']
    ], 1,
      q('Một mảnh bát sứ nhỏ lỡ lẫn vào nồi thuỷ tinh vụn, ra lò vẫn còn nguyên hạt trắng cứng trong thành cốc. Dấu này nói gì?',
        'A tiny ceramic bowl chip accidentally entered the cullet pot and stayed as a hard white speck in the cup wall. What does this tell you?'),
      q('Sứ chịu nhiệt cao hơn thuỷ tinh nên không chảy hoà cùng mẻ nấu, làm yếu thành cốc; vì thế phải nhặt sạch sứ ra.',
        'Ceramic resists higher heat than glass and will not melt into the batch, weakening the cup, so it must be picked out.')),
    sCase('s6', [
      ['weight', 'Đống xanh nặng hơn', 'Green is heavier'],
      ['meltDiff', 'Trắng không chảy', 'Clear won’t melt'],
      ['sortCol', 'Giữ màu cốc đều', 'Keeps colour even']
    ], 2,
      q('Chậu mảnh chai đã rửa sạch ở xưởng luôn được chia riêng thành đống thuỷ tinh xanh và đống trắng. Dấu này nói gì?',
        'Washed broken bottles at the workshop are always sorted into separate green and clear piles. What does this clue tell you?'),
      q('Phân loại theo màu giúp mẻ thuỷ tinh mới có màu đều và trong đẹp, không bị loang lổ hay ngả màu lạ.',
        'Sorting by colour keeps each new glass batch uniform and clean instead of turning muddy or patchy.'))
  ];

  var GAMES = [
    {
      id: 'heat', task: 'c8gl-t1',
      name: q('Lò cần nóng hơn hay bớt nóng?', 'Hotter furnace or cooler furnace?'),
      rule: q('Mọi ca đều là mô hình giả sử, chỉ đổi đúng một thứ so với mẻ chuẩn (cát trắng, soda, đá vôi, một ít mảnh chai). Con đoán lò cần nóng hơn, vẫn thế hay bớt nóng.',
        'Every case is a made-up model changing just one thing from a standard batch (white sand, soda ash, limestone, a little cullet). Guess hotter, same heat, or cooler.'),
      cases: HEATS
    },
    {
      id: 'sign', task: 'c8gl-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quen thuộc về thuỷ tinh và xưởng thổi cốc rồi chọn một trong ba ý A, B, C.',
        'Read each familiar observation about glass and cup blowing, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawHeat(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += heatCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'hotter' : c.answer === 1 ? 'same' : 'cooler';
      var lvl = c.answer === 0 ? 'high' : c.answer === 1 ? 'mid' : 'low';
      s += '<g class="found" data-state="' + st + '">';
      s += furnace(244, 52, 92, 104, lvl);
      if (c.answer === 0) {
        s += dot(358, 44, 15, '#ffffff', RED) +
          path('M358,52 V36 M352,42 L358,36 L364,42', RED, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
      } else if (c.answer === 1) {
        s += dot(358, 44, 15, '#ffffff', BLUE) +
          path('M350,40 H366 M350,48 H366', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += dot(358, 44, 15, '#ffffff', GREEN) +
          path('M358,36 V52 M352,46 L358,52 L364,46', GREEN, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nóng hay bớt?', 'Hotter or less?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = HEAT_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'heat' ? drawHeat(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-green-glass-w', '.c8gl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8gl .wk-seg{flex-wrap:wrap}.c8gl .wk-seg button{min-height:46px;min-width:48px}.c8gl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8gl'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'heat' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, HEATS: HEATS, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      sandHeap: sandHeap, crucible: crucible, greenCup: greenCup, shards: shards,
      furnace: furnace, blowpipe: blowpipe, ashMound: ashMound,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-green-glass/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
