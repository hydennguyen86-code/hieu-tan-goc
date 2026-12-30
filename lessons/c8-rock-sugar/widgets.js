/* Widget for c8-rock-sugar: (1) whether a sealed tub of hot thick syrup grows more crystals,
 * the same mass of crystals, or fewer crystals after seven days when one thing changes
 * compared with a standard tub (hot thick syrup, stretched threads, sealed lid, cool spot);
 * (2) what six observations from traditional rock sugar making (thread inside a lump,
 * syrup drop dissolving in cold water, sweet syrup pouring out, yellow lumps from yellow sugar,
 * grey foam after adding egg and limewater, flat sparkling crystal faces) tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents real observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|L|mm|cm|m|%|°C|giây|phút|giờ|ngày|mẻ|lần|cốc|lọ|thùng|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|g|kg|mL|L|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|batches?|times?|cups?|jars?|tubs?|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SYRUP = '#fef3c7', SYRUP_DARK = '#fde68a', SYRUP_LINE = '#b45309',
    CRYSTAL = '#e0f2fe', CRYSTAL_EDGE = '#0284c7', CRYSTAL_GOLD = '#fef08a',
    TUB = '#cbd5e1', TUB_FILL = '#f8fafc', WOOD = '#b45309';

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
  /** A faceted hexagonal crystal centred on (cx, cy) with radius r. */
  function crystal(cx, cy, r, fill, stroke) {
    var f = fill || CRYSTAL, st = stroke || CRYSTAL_EDGE;
    var p = [
      r1(cx - r * 0.55) + ',' + r1(cy - r * 0.9),
      r1(cx + r * 0.55) + ',' + r1(cy - r * 0.9),
      r1(cx + r) + ',' + r1(cy),
      r1(cx + r * 0.55) + ',' + r1(cy + r * 0.9),
      r1(cx - r * 0.55) + ',' + r1(cy + r * 0.9),
      r1(cx - r) + ',' + r1(cy)
    ].join(' ');
    return poly(p, f, st, 1.8) +
      path('M' + r1(cx - r * 0.45) + ',' + r1(cy - r * 0.4) + ' L' + r1(cx + r * 0.15) + ',' + r1(cy - r * 0.65) +
        ' M' + r1(cx - r * 0.25) + ',' + r1(cy + r * 0.45) + ' L' + r1(cx + r * 0.45) + ',' + r1(cy + r * 0.15),
        '#ffffff', 1.8, ' stroke-linecap="round"');
  }
  /** A heap of granulated sugar centred on (cx, cy). */
  function sugarHeap(cx, cy, w, h, fill, stroke) {
    var x0 = r1(cx - w / 2), x1 = r1(cx + w / 2), y0 = r1(cy), yt = r1(cy - h);
    return '<path d="M' + x0 + ',' + y0 + ' Q' + r1(cx) + ',' + r1(yt - h * 0.25) + ' ' + x1 + ',' + y0 + ' Z" fill="' +
      (fill || '#ffffff') + '" stroke="' + (stroke || SLATE) + '" stroke-width="1.8" stroke-linejoin="round"/>';
  }
  /** A crystallisation tub with optional lid, syrup, threads, and crystal level ('none'|'low'|'mid'|'high'). */
  function sugarTub(x, y, w, h, opts) {
    opts = opts || {};
    var lid = opts.lid !== false;
    var syrupH = opts.syrupH != null ? opts.syrupH : h * 0.72;
    var level = opts.level || 'none';
    var threadCol = opts.threadColor || SLATE;
    var syrupCol = opts.syrupColor || SYRUP;
    var cryCol = opts.crystalColor || CRYSTAL;
    var cryEdge = opts.crystalEdge || CRYSTAL_EDGE;
    var s = '<g class="sugar-tub" data-level="' + level + '">';
    /* Outer tub body */
    s += rect(x, y + 10, w, h - 10, TUB_FILL, LINE, 2.2, 6);
    /* Syrup fill */
    var sy = y + h - syrupH;
    if (syrupH > 0) {
      s += rect(x + 2, sy, w - 4, syrupH - 2, syrupCol, null, 0, 4);
      s += path('M' + r1(x + 2) + ',' + r1(sy) + ' H' + r1(x + w - 2), SYRUP_LINE, 2);
    }
    /* Stretched threads inside tub */
    if (opts.threads !== false) {
      var cols = [0.28, 0.5, 0.72];
      cols.forEach(function (f) {
        var tx = r1(x + w * f);
        s += path('M' + tx + ',' + r1(y + 14) + ' V' + r1(y + h - 6), threadCol, 1.8);
      });
      if (level !== 'none') {
        var rSize = level === 'high' ? 10 : level === 'low' ? 4.5 : 7;
        var rows = level === 'high' ? [0.42, 0.64, 0.84] : level === 'low' ? [0.68] : [0.52, 0.78];
        cols.forEach(function (f) {
          var tx = x + w * f;
          rows.forEach(function (rf) {
            var cy = y + h * rf;
            if (cy > sy + rSize) s += crystal(tx, cy, rSize, cryCol, cryEdge);
          });
        });
      }
    }
    /* Lid */
    if (lid) {
      s += rect(x - 4, y + 2, w + 8, 10, TUB, LINE, 2, 4);
    }
    return s + '</g>';
  }
  /** Simple beaker with liquid for laboratory / solubility scenes. */
  function beaker(x, y, w, h, fill, levelFrac) {
    var lh = h * (levelFrac || 0.68);
    return rect(x, y, w, h, '#ffffff', LINE, 2.2, 5) +
      rect(x + 2, y + h - lh, w - 4, lh - 2, fill || MIST, null, 0, 3) +
      path('M' + r1(x + 2) + ',' + r1(y + h - lh) + ' H' + r1(x + w - 2), SURF, 2);
  }
  /** Thermometer icon with level ('cool'|'warm'|'hot'). */
  function thermo(cx, y, h, level) {
    var col = level === 'hot' ? RED : level === 'warm' ? ORANGE : SURF;
    var fillH = level === 'hot' ? h * 0.72 : level === 'warm' ? h * 0.48 : h * 0.25;
    return rect(cx - 5, y, 10, h - 8, '#ffffff', LINE, 1.8, 5) +
      rect(cx - 3, y + h - 8 - fillH, 6, fillH, col, null, 0, 3) +
      dot(cx, y + h - 6, 9, col, LINE);
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function yieldCasePic(kind) {
    if (kind === 'moreSugar') {
      return sugarTub(32, 54, 88, 98, { level: 'none', syrupColor: SYRUP_DARK }) +
        sugarHeap(150, 146, 56, 36, '#ffffff', AMBER) +
        path('M150,74 V102 M138,88 H162', AMBER, 4, ' stroke-linecap="round"');
    }
    if (kind === 'addWater') {
      return sugarTub(26, 54, 88, 98, { level: 'none' }) +
        beaker(132, 68, 42, 54, MIST, 0.7) +
        path('M130,86 Q116,92 108,104', SURF, 3.5, ' stroke-linecap="round"') +
        dot(108, 114, 3.5, SURF);
    }
    if (kind === 'warmerSpot') {
      return sugarTub(28, 54, 90, 98, { level: 'none' }) +
        thermo(154, 52, 92, 'hot') +
        path('M136,72 Q130,62 136,52', ORANGE, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'yellowThread') {
      return sugarTub(52, 50, 102, 102, { level: 'none', threadColor: GOLD }) +
        dot(168, 78, 9, YELLOW, AMBER);
    }
    if (kind === 'dateLabel') {
      return sugarTub(46, 50, 108, 102, { level: 'none' }) +
        rect(68, 86, 64, 34, '#ffffff', BLUE, 2, 4) +
        path('M78,98 H122 M78,108 H110', SLATE, 2.4, ' stroke-linecap="round"');
    }
    /* coolerEnd */
    return sugarTub(28, 54, 90, 98, { level: 'none' }) +
      thermo(154, 52, 92, 'cool') +
      path('M134,58 V86 M128,80 L134,86 L140,80', BLUE, 3, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'dirty') {
      return crystal(cx, cy, 11, CRYSTAL, CRYSTAL_EDGE) +
        dot(cx - 3, cy - 2, 2.5, '#78350f') + dot(cx + 4, cy + 3, 2, '#78350f');
    }
    if (kind === 'grow') {
      return path('M' + (cx - 10) + ',' + cy + ' H' + (cx + 10), AMBER, 3) +
        dot(cx, cy - 6, 3, RED) + dot(cx, cy + 6, 3, RED);
    }
    if (kind === 'seed') {
      return path('M' + cx + ',' + (cy - 12) + ' V' + (cy + 12), SLATE, 2) +
        crystal(cx, cy, 9, CRYSTAL, CRYSTAL_EDGE);
    }
    if (kind === 'thin') {
      return ellipse(cx, cy + 4, 12, 6, MIST, SURF, 1.6) +
        dot(cx - 4, cy - 4, 3, SYRUP_DARK, AMBER) + dot(cx + 4, cy - 2, 2.5, SYRUP_DARK, AMBER);
    }
    if (kind === 'burnt') {
      return ellipse(cx, cy + 4, 12, 6, '#78350f', LINE, 1.6) +
        path('M' + (cx - 4) + ',' + (cy - 3) + ' Q' + cx + ',' + (cy - 11) + ' ' + (cx + 4) + ',' + (cy - 3), ORANGE, 2.2);
    }
    if (kind === 'ready') {
      return ellipse(cx, cy + 4, 12, 6, MIST, SURF, 1.6) +
        dot(cx, cy, 5, AMBER, SYRUP_LINE);
    }
    if (kind === 'sat') {
      return rect(cx - 10, cy - 9, 20, 18, SYRUP_DARK, SYRUP_LINE, 1.6, 3) +
        dot(cx - 4, cy, 2, AMBER) + dot(cx + 3, cy - 3, 2, AMBER) + dot(cx + 2, cy + 4, 2, AMBER);
    }
    if (kind === 'fail') {
      return rect(cx - 10, cy - 9, 20, 18, '#fee2e2', RED, 1.6, 3) +
        crossMark(cx, cy, 5);
    }
    if (kind === 'plain') {
      return rect(cx - 10, cy - 9, 20, 18, MIST, SURF, 1.6, 3);
    }
    if (kind === 'dye') {
      return rect(cx - 7, cy - 6, 14, 15, YELLOW, AMBER, 1.6, 3) +
        dot(cx, cy - 10, 3, ORANGE);
    }
    if (kind === 'raw') {
      return sugarHeap(cx, cy + 9, 22, 16, CRYSTAL_GOLD, AMBER);
    }
    if (kind === 'other') {
      return poly(r1(cx - 9) + ',' + r1(cy + 8) + ' ' + r1(cx) + ',' + r1(cy - 9) + ' ' + r1(cx + 9) + ',' + r1(cy + 8), '#e2e8f0', LINE, 1.6);
    }
    if (kind === 'waste') {
      return path('M' + (cx - 5) + ',' + (cy + 8) + ' Q' + (cx - 8) + ',' + cy + ' ' + (cx - 5) + ',' + (cy - 8), SLATE, 2.2) +
        path('M' + (cx + 5) + ',' + (cy + 8) + ' Q' + (cx + 8) + ',' + cy + ' ' + (cx + 5) + ',' + (cy - 8), SLATE, 2.2);
    }
    if (kind === 'foam') {
      return rect(cx - 11, cy, 22, 9, SYRUP, SYRUP_LINE, 1.5, 2) +
        dot(cx - 6, cy - 2, 4, '#cbd5e1', SLATE) + dot(cx, cy - 4, 4.5, '#cbd5e1', SLATE) + dot(cx + 6, cy - 2, 4, '#cbd5e1', SLATE);
    }
    if (kind === 'solid') {
      return rect(cx - 10, cy - 9, 20, 18, '#e2e8f0', LINE, 1.8, 2);
    }
    if (kind === 'cut') {
      return path('M' + (cx - 10) + ',' + (cy + 8) + ' L' + (cx + 10) + ',' + (cy - 8), LINE, 3, ' stroke-linecap="round"') +
        rect(cx - 4, cy + 2, 8, 6, CRYSTAL, CRYSTAL_EDGE, 1.4, 1);
    }
    if (kind === 'glass') {
      return poly(r1(cx - 9) + ',' + r1(cy + 7) + ' ' + r1(cx - 2) + ',' + r1(cy - 8) + ' ' + r1(cx + 9) + ',' + r1(cy + 5), '#bbf7d0', GREEN, 1.5);
    }
    /* order */
    return crystal(cx, cy, 11, CRYSTAL, CRYSTAL_EDGE);
  }

  /* ---------- Game 1: More or fewer crystals? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var YIELD_OPTS = [
    q('Nhiều tinh thể hơn thùng chuẩn', 'More crystals than standard'),
    q('Khối lượng tinh thể vẫn thế', 'Same amount of crystals'),
    q('Ít tinh thể hơn thùng chuẩn', 'Fewer crystals than standard')
  ];
  var YIELD_SHORT = [
    q('Nhiều hơn', 'More'),
    q('Vẫn thế', 'Same'),
    q('Ít hơn', 'Fewer')
  ];
  function yCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'yield', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: YIELD_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var YIELDS = [
    yCase('y1', 'moreSugar', 'Đặc hơn', 'More sugar', 0,
      q('Giả sử mẻ nấu hoà thêm đường vào cùng lượng nước nóng rồi đổ vào thùng chuẩn. Sau 7 ngày, lượng tinh thể ra sao?',
        'Suppose the batch dissolves extra sugar in the same hot water before pouring into the standard tub. After 7 days, how much crystal forms?'),
      q('Cùng lượng nước mà lúc nóng chứa nhiều đường hơn, nên phần đường dư lớn hơn và thu được nhiều tinh thể hơn.',
        'With the same water holding more sugar when hot, the surplus is larger and more crystals form.')),
    yCase('y2', 'addWater', 'Thêm nước', 'Add water', 2,
      q('Giả sử trước khi đậy thùng chuẩn, thợ rót thêm một ca nước nóng vào. Sau 7 ngày, lượng tinh thể ra sao?',
        'Suppose makers pour an extra mug of hot water into the standard tub before sealing it. After 7 days, how much crystal forms?'),
      q('Thêm nước giúp dung dịch giữ lại được nhiều đường tan hơn, nên phần tách thành tinh thể ít đi.',
        'More water lets the liquid keep more sugar dissolved, so less separates into crystals.')),
    yCase('y3', 'warmerSpot', 'Chỗ ấm hơn', 'Warmer spot', 2,
      q('Giả sử đặt thùng chuẩn ở góc ấm hơn trong xưởng suốt 7 ngày. Lượng tinh thể thu được ra sao?',
        'Suppose the standard tub sits in a warmer corner of the workshop for all 7 days. How much crystal forms?'),
      q('Nhiệt độ cao hơn thì nước hoà tan được nhiều đường hơn, nên phần tách ra thành tinh thể giảm đi.',
        'At a higher temperature water dissolves more sugar, so less separates into crystals.')),
    yCase('y4', 'yellowThread', 'Chỉ vàng', 'Yellow thread', 1,
      q('Giả sử thợ đổi sợi chỉ trắng sang sợi chỉ vàng cùng cỡ, giữ nguyên mọi thứ khác. Lượng tinh thể ra sao?',
        'Suppose makers swap the white thread for a yellow thread of the same size while everything else stays equal. How much crystal forms?'),
      q('Màu sợi chỉ không đổi lượng đường hay nhiệt độ của thùng, nên khối lượng tinh thể vẫn thế.',
        'Thread colour does not change the sugar amount or temperature, so crystal mass stays the same.')),
    yCase('y5', 'dateLabel', 'Dán nhãn', 'Date label', 1,
      q('Giả sử thợ dán thêm tờ nhãn ghi ngày lên mặt ngoài thùng chuẩn. Sau 7 ngày, lượng tinh thể ra sao?',
        'Suppose makers stick a paper date label onto the outside of the standard tub. After 7 days, how much crystal forms?'),
      q('Tờ nhãn dán ngoài vỏ thùng không ảnh hưởng tới nước đường bên trong, nên lượng tinh thể vẫn thế.',
        'A paper label outside the tub has no effect on the syrup inside, so crystal mass stays the same.')),
    yCase('y6', 'coolerEnd', 'Mát thêm', 'Cooler end', 0,
      q('Giả sử mấy ngày cuối, nơi để thùng mát hơn vài độ so với thùng chuẩn. Lượng tinh thể ra sao?',
        'Suppose the spot turns a few degrees cooler than the standard one for the last few days. How much crystal forms?'),
      q('Nhiệt độ hạ thêm vài độ làm khả năng hoà tan của nước giảm xuống, nên thêm đường tách khỏi mật.',
        'A cooler finish lowers how much sugar water can hold, so extra sugar separates from the syrup.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['dirty', 'Chỉ rơi bẩn vào', 'Stray dirt thread'],
      ['grow', 'Chỉ tự sinh đường', 'Thread makes sugar'],
      ['seed', 'Chỗ đường bám vào', 'Place for crystals']
    ], 2,
      q('Bẻ đôi cục đường phèn to, con thấy một sợi chỉ mảnh chạy xuyên qua giữa cục đường. Dấu này nói gì?',
        'Breaking a big rock sugar lump in half reveals a thin thread running right through its middle. What does this clue tell you?'),
      q('Thợ căng vỉ chỉ để hạt đường có chỗ bám vào và lớn dần thành cục; sợi chỉ là phần của cách làm, không phải bẩn.',
        'Makers stretch threads so sugar has a surface to cling to and grow; the thread is part of the craft, not dirt.')),
    sCase('s2', [
      ['thin', 'Chưa đặc, nấu thêm', 'Too thin, boil more'],
      ['burnt', 'Đường đã bị khét', 'Syrup got scorched'],
      ['ready', 'Đã tới, đổ thùng', 'Ready to pour now']
    ], 0,
      q('Lúc đang đun, thợ nhỏ một giọt nước đường vào đĩa nước lạnh thì giọt ấy tan mất ngay. Dấu này nói gì?',
        'While boiling, a maker drops syrup into a dish of cold water and the drop dissolves at once. What does this clue tell you?'),
      q('Giọt nước đường tan ra cho thấy nước đường còn loãng, chưa tới độ đặc nên thợ phải nấu thêm.',
        'A drop that dissolves shows the syrup is still too thin and needs more boiling before pouring.')),
    sCase('s3', [
      ['sat', 'Nước còn giữ đường', 'Water still holds it'],
      ['fail', 'Cả mẻ bị hỏng rồi', 'Whole batch failed'],
      ['plain', 'Chỉ còn nước lã', 'Only plain water']
    ], 0,
      q('Sau hơn một tuần, thợ nghiêng thùng thấy vẫn còn nhiều mật lỏng rất ngọt chảy ra. Dấu này nói gì?',
        'After more than a week, tilting the tub pours out plenty of very sweet liquid syrup. What does this clue tell you?'),
      q('Khi đường thừa tách xong, nước vẫn còn lại và giữ đường ở mức bão hoà nên mật vẫn lỏng và rất ngọt.',
        'Once excess sugar separates, the water remains and holds sugar at saturation, leaving sweet liquid syrup.')),
    sCase('s4', [
      ['dye', 'Thợ pha phẩm màu', 'Yellow dye added'],
      ['raw', 'Màu theo đường nấu', 'From raw sugar used'],
      ['other', 'Đã thành chất khác', 'Became new matter']
    ], 1,
      q('Cùng một lò, mẻ nấu từ đường cát trắng cho cục trắng trong, còn mẻ đường cát vàng cho tinh thể vàng. Dấu này nói gì?',
        'In the same workshop, white granulated sugar yields clear lumps while yellow sugar yields yellow crystals. What does this clue tell you?'),
      q('Đường phèn vàng có màu do nấu từ đường cát vàng ban đầu, không phải phẩm màu hay chất mới.',
        'Yellow rock sugar gets its colour from the yellow granulated sugar used, not from dye or a new substance.')),
    sCase('s5', [
      ['waste', 'Đường đang bay hơi', 'Sugar boiling off'],
      ['foam', 'Chất bẩn được gom', 'Dirt clumps on top'],
      ['solid', 'Đường sắp đông đặc', 'Syrup turning solid']
    ], 1,
      q('Khi chảo nước đường đang sôi, thợ cho trứng gà và ít nước vôi trong thì thấy bọt xám nổi lên. Dấu này nói gì?',
        'When makers add egg and a little limewater to boiling syrup, grey foam rises to the top. What does this clue tell you?'),
      q('Trứng gà và ít nước vôi trong gom chất bẩn nổi lên thành bọt để thợ dễ vớt bỏ rồi lọc trong.',
        'Egg and a little limewater gather impurities into floating foam so makers can skim them off and strain.')),
    sCase('s6', [
      ['cut', 'Thợ gọt từng mặt', 'Carved by hand'],
      ['glass', 'Có lẫn mảnh kính', 'Mixed with glass'],
      ['order', 'Hạt tự xếp đều đặn', 'Neat natural faces']
    ], 2,
      q('Đem cục đường phèn vừa thu ra nắng, con thấy cục đường có nhiều mặt phẳng nhẵn, lấp lánh. Dấu này nói gì?',
        'Held in sunlight, a fresh rock sugar lump shows smooth flat faces that sparkle. What does this clue tell you?'),
      q('Khi đường tách ra thành tinh thể, các hạt tự xếp thành mặt phẳng nhẵn nên lấp lánh dưới nắng, không phải do gọt.',
        'As sugar forms crystals, particles arrange into smooth natural flat faces that catch light without carving.'))
  ];

  var GAMES = [
    {
      id: 'yield', task: 'c8rs-t1',
      name: q('Tinh thể nhiều hơn hay ít hơn?', 'More crystals or fewer crystals?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi đúng một thứ so với thùng chuẩn (nước đường nóng đặc, vỉ chỉ, đậy kín, để nơi mát). Con đoán lượng tinh thể sau 7 ngày.',
        'Every case is a made-up model changing just one thing from a standard tub (hot thick syrup, threads, sealed lid, cool spot). Guess the crystal yield after 7 days.'),
      cases: YIELDS
    },
    {
      id: 'sign', task: 'c8rs-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quen thuộc quanh nghề làm đường phèn rồi chọn một trong ba ý A, B, C.',
        'Read each familiar observation from rock sugar making, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawYield(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += yieldCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'fewer';
      var lvl = c.answer === 0 ? 'high' : c.answer === 1 ? 'mid' : 'low';
      s += '<g class="found" data-state="' + st + '">';
      s += sugarTub(236, 48, 100, 108, { level: lvl, threadColor: c.kind === 'yellowThread' ? GOLD : SLATE });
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
      s += KL.svg.t(300, 204, 'Nhiều hay ít?', 'More or fewer?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = YIELD_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'yield' ? drawYield(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-rock-sugar-w', '.c8rs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8rs .wk-seg{flex-wrap:wrap}.c8rs .wk-seg button{min-height:46px;min-width:48px}.c8rs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8rs'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'yield' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, YIELDS: YIELDS, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      crystal: crystal, sugarHeap: sugarHeap, sugarTub: sugarTub,
      beaker: beaker, thermo: thermo, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-rock-sugar/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
