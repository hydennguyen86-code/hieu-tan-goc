/* Widget for c8-laterite: (1) whether a freshly dug laterite block hardens faster,
 * the same, or slower when one thing changes compared with a standard block (freshly dug,
 * left in an open yard with sun, wind, and occasional rain); (2) what six real observations
 * about laterite underground, its colour, outer crust, old wells, pores, and drying weight
 * tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. All cases
 * in Game 1 are made-up models (giả sử); Game 2 presents real observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (MPa|g|kg|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|viên|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (MPa|g|kg|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|blocks?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', MIST = '#e0f2fe', GREEN = '#15803d', LEAF = '#16a34a',
    RED = '#dc2626', SUN = '#f59e0b', SUN_SOFT = '#fef3c7',
    LAT_SOFT = '#d97706', LAT_MID = '#b45309', LAT_HARD = '#9a3412',
    SOIL = '#78350f', PORE = '#451a03', SAND = '#fde68a', CLAY = '#92400e';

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
  function block(x, y, w, h, hard, extra) {
    var fill = hard ? LAT_HARD : LAT_SOFT;
    var stroke = hard ? '#451a03' : CLAY;
    var s = rect(x, y, w, h, fill, stroke, hard ? 2.6 : 2, 6, extra || '');
    var pts = [[0.22, 0.28, 3.2], [0.5, 0.24, 2.6], [0.78, 0.34, 3], [0.3, 0.68, 2.8], [0.62, 0.64, 3.4], [0.82, 0.74, 2.2]];
    pts.forEach(function (p) {
      var px = x + w * p[0], py = y + h * p[1];
      if (px - p[2] > x + 3 && px + p[2] < x + w - 3 && py - p[2] > y + 3 && py + p[2] < y + h - 3) {
        s += dot(px, py, p[2], hard ? PORE : '#78350f');
      }
    });
    return s;
  }
  function sun(cx, cy, r) {
    var s = dot(cx, cy, r, SUN, '#b45309');
    var L1 = r + 3, L2 = r + 8;
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += path('M' + r1(cx + L1 * Math.cos(a)) + ',' + r1(cy + L1 * Math.sin(a)) +
        ' L' + r1(cx + L2 * Math.cos(a)) + ',' + r1(cy + L2 * Math.sin(a)), SUN, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }
  function rain(x, y, count) {
    var n = count || 3, s = '';
    for (var i = 0; i < n; i++) {
      var dx = x + i * 14, dy = y + (i % 2) * 8;
      s += path('M' + r1(dx) + ',' + r1(dy) + ' L' + r1(dx - 3) + ',' + r1(dy + 9), SURF, 2.6, ' stroke-linecap="round"');
    }
    return s;
  }
  function wind(x, y, w) {
    return path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + w * 0.45) + ',' + r1(y - 7) + ' ' + r1(x + w) + ',' + r1(y) +
      ' M' + r1(x + 8) + ',' + r1(y + 12) + ' Q' + r1(x + w * 0.55) + ',' + r1(y + 5) + ' ' + r1(x + w + 4) + ',' + r1(y + 12),
      SURF, 2.8, ' stroke-linecap="round"');
  }
  function spade(x, y, h) {
    return path('M' + r1(x) + ',' + r1(y) + ' V' + r1(y + h - 18), SLATE, 4.5, ' stroke-linecap="round"') +
      '<polygon points="' + r1(x - 7) + ',' + r1(y + h - 18) + ' ' + r1(x + 7) + ',' + r1(y + h - 18) +
      ' ' + r1(x) + ',' + r1(y + h) + '" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.8" stroke-linejoin="round"/>';
  }
  function tree(cx, yBase, sc) {
    var k = sc || 1;
    return rect(cx - 5 * k, yBase - 24 * k, 10 * k, 24 * k, SOIL, LINE, 1.6, 2) +
      dot(cx, yBase - 36 * k, 18 * k, LEAF, GREEN) +
      dot(cx - 12 * k, yBase - 28 * k, 13 * k, '#22c55e', GREEN) +
      dot(cx + 12 * k, yBase - 28 * k, 13 * k, '#22c55e', GREEN);
  }
  function wall(x, y, cols, rows, bw, bh) {
    var s = '';
    for (var r = 0; r < rows; r++) {
      var off = (r % 2) ? bw * 0.35 : 0;
      for (var c = 0; c < cols; c++) {
        var bx = x + c * (bw + 3) + (c === 0 ? 0 : off);
        var w = (r % 2 && c === 0) ? bw * 0.65 : (r % 2 && c === cols - 1) ? bw * 0.65 : bw;
        if (r % 2 && c > 0) bx = x + bw * 0.65 + 3 + (c - 1) * (bw + 3);
        s += rect(bx, y + r * (bh + 3), w, bh, LAT_HARD, '#451a03', 1.6, 3);
      }
    }
    return s;
  }
  function waterTank(x, y, w, h) {
    var liqY = y + Math.round(h * 0.24);
    return rect(x, y, w, h, '#ffffff', LINE, 2.2, 6) +
      rect(x + 3, liqY, w - 6, h - (liqY - y) - 3, '#bae6fd', null, 0, 4) +
      path('M' + r1(x + 3) + ',' + r1(liqY) + ' H' + r1(x + w - 3), SURF, 2.2);
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function speedCasePic(kind) {
    if (kind === 'thin') {
      /* clearly half thickness compared with dashed original height */
      return rect(44, 58, 112, 76, 'none', SLATE, 2, 6, ' stroke-dasharray="5 4"') +
        block(44, 96, 112, 38, false, ' class="half-block" data-h="38"') +
        sun(158, 34, 10);
    }
    if (kind === 'bag') {
      return rect(34, 42, 132, 104, MIST, SURF, 2.4, 14, ' stroke-dasharray="6 3"') +
        path('M76,42 L100,26 L124,42', SURF, 2.6, ' stroke-linejoin="round"') +
        block(54, 68, 92, 58, false);
    }
    if (kind === 'bury') {
      return rect(24, 54, 152, 98, SOIL, LINE, 2, 8) +
        path('M24,54 H176', '#451a03', 3) +
        block(58, 80, 84, 54, false) +
        dot(40, 72, 3, SURF) + dot(158, 76, 3, SURF) + dot(44, 134, 3, SURF) + dot(156, 130, 3, SURF);
    }
    if (kind === 'chalk') {
      return sun(44, 38, 10) +
        block(46, 74, 108, 66, false) +
        path('M92,94 H108 M100,94 V120', '#ffffff', 3.5, ' stroke-linecap="round"');
    }
    if (kind === 'turn') {
      return sun(154, 38, 10) +
        block(48, 78, 104, 62, false) +
        path('M64,56 Q100,36 136,56', BLUE, 3, ' stroke-linecap="round"') +
        path('M128,48 L138,57 L126,60', BLUE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    /* wind */
    return wind(24, 44, 66) + wind(28, 72, 58) +
      block(92, 76, 86, 62, false) +
      sun(156, 36, 10);
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'crack') {
      return rect(cx - 11, cy - 10, 22, 20, '#cbd5e1', LINE, 1.6, 3) +
        path('M' + (cx - 4) + ',' + (cy - 10) + ' L' + (cx + 2) + ',' + cy + ' L' + (cx - 3) + ',' + (cy + 10), RED, 2);
    }
    if (kind === 'sand') {
      return rect(cx - 11, cy - 10, 22, 20, SAND, LINE, 1.6, 3) +
        dot(cx - 5, cy - 3, 2, CLAY) + dot(cx + 4, cy - 4, 2, CLAY) + dot(cx, cy + 4, 2, CLAY);
    }
    if (kind === 'soft') {
      return rect(cx - 11, cy - 4, 22, 14, LAT_SOFT, CLAY, 1.6, 3) +
        path('M' + cx + ',' + (cy - 13) + ' V' + (cy + 2), SLATE, 3, ' stroke-linecap="round"');
    }
    if (kind === 'iron') {
      return rect(cx - 11, cy - 10, 22, 20, LAT_HARD, '#451a03', 1.6, 4) +
        dot(cx - 4, cy - 2, 3.5, LAT_SOFT) + dot(cx + 5, cy + 3, 3, '#b91c1c');
    }
    if (kind === 'roots') {
      return path('M' + cx + ',' + (cy - 12) + ' V' + (cy + 2) +
        ' M' + cx + ',' + cy + ' L' + (cx - 8) + ',' + (cy + 10) +
        ' M' + cx + ',' + cy + ' L' + (cx + 8) + ',' + (cy + 10), CLAY, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'ash') {
      return '<path d="M' + (cx - 12) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy - 14) + ' ' + (cx + 12) + ',' + (cy + 10) + ' Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.6"/>';
    }
    if (kind === 'crust') {
      return rect(cx - 12, cy - 10, 24, 20, LAT_HARD, '#451a03', 1.8, 4) +
        rect(cx - 6, cy - 5, 12, 10, LAT_SOFT, null, 0, 2);
    }
    if (kind === 'diffSoil') {
      return rect(cx - 12, cy - 10, 12, 20, LAT_SOFT, LINE, 1.5, 2) +
        rect(cx, cy - 10, 12, 20, '#94a3b8', LINE, 1.5, 2);
    }
    if (kind === 'rainMelt') {
      return path('M' + (cx - 6) + ',' + (cy - 11) + ' L' + (cx - 8) + ',' + (cy - 3) +
        ' M' + (cx + 4) + ',' + (cy - 11) + ' L' + (cx + 2) + ',' + (cy - 3), SURF, 2.4, ' stroke-linecap="round"') +
        rect(cx - 11, cy + 1, 22, 9, LAT_SOFT, CLAY, 1.5, 3);
    }
    if (kind === 'lime') {
      return rect(cx - 10, cy - 10, 20, 20, MIST, LINE, 1.6, 4) +
        rect(cx - 8, cy + 2, 16, 6, '#ffffff', SLATE, 1.2, 2);
    }
    if (kind === 'notClay') {
      return rect(cx - 11, cy - 10, 22, 20, MIST, SURF, 1.6, 4) +
        rect(cx - 6, cy - 4, 12, 10, LAT_HARD, '#451a03', 1.5, 2);
    }
    if (kind === 'painted') {
      return rect(cx - 11, cy - 8, 22, 18, '#fde047', LINE, 1.6, 3) +
        path('M' + (cx - 11) + ',' + (cy - 2) + ' H' + (cx + 11), BLUE, 3);
    }
    if (kind === 'float') {
      return rect(cx - 12, cy - 1, 24, 11, MIST, SURF, 1.5, 3) +
        rect(cx - 6, cy - 8, 12, 8, LAT_SOFT, CLAY, 1.5, 2);
    }
    if (kind === 'pores') {
      return rect(cx - 11, cy - 10, 22, 20, LAT_HARD, '#451a03', 1.6, 4) +
        dot(cx - 4, cy - 3, 2.6, '#ffffff') + dot(cx + 4, cy - 2, 2.2, '#ffffff') + dot(cx, cy + 4, 2.6, '#ffffff');
    }
    if (kind === 'lessIron') {
      return rect(cx - 11, cy - 10, 22, 20, '#cbd5e1', LINE, 1.6, 4) +
        dot(cx, cy, 2.5, LAT_HARD);
    }
    if (kind === 'wear') {
      return rect(cx - 11, cy - 8, 18, 16, LAT_HARD, '#451a03', 1.5, 3) +
        dot(cx + 10, cy - 4, 2, LAT_MID) + dot(cx + 11, cy + 3, 2, LAT_MID);
    }
    if (kind === 'gas') {
      return rect(cx - 11, cy + 1, 22, 9, LAT_HARD, '#451a03', 1.5, 2) +
        path('M' + (cx - 5) + ',' + (cy - 2) + ' Q' + (cx - 2) + ',' + (cy - 8) + ' ' + (cx - 5) + ',' + (cy - 12) +
          ' M' + (cx + 5) + ',' + (cy - 2) + ' Q' + (cx + 8) + ',' + (cy - 8) + ' ' + (cx + 5) + ',' + (cy - 12), RED, 2);
    }
    /* waterOut */
    return rect(cx - 11, cy + 1, 22, 9, LAT_HARD, '#451a03', 1.5, 2) +
      path('M' + (cx - 5) + ',' + (cy - 2) + ' V' + (cy - 11) + ' M' + (cx + 5) + ',' + (cy - 2) + ' V' + (cy - 11), SURF, 2.4, ' stroke-linecap="round"') +
      dot(cx - 5, cy - 12, 2, SURF) + dot(cx + 5, cy - 12, 2, SURF);
  }

  /* ---------- Game 1: Does the block harden faster or slower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SPEED_OPTS = [
    q('Nhanh hơn viên chuẩn', 'Faster than standard'),
    q('Vẫn cứng như cũ', 'Same speed'),
    q('Chậm hơn viên chuẩn', 'Slower than standard')
  ];
  var SPEED_SHORT = [
    q('Nhanh hơn', 'Faster'),
    q('Vẫn thế', 'Same speed'),
    q('Chậm hơn', 'Slower')
  ];
  function spCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'speed', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SPEED_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var HARD = [
    spCase('h1', 'thin', 'Đẽo mỏng nửa', 'Cut half thin', 0,
      q('Giả sử đẽo viên đá ong mới đào mỏng đi một nửa rồi đặt ngoài bãi thoáng. Viên đá cứng nhanh hay chậm hơn viên chuẩn?',
        'Suppose you cut a freshly dug block to half its thickness and set it in an open yard. Does it harden faster or slower than standard?'),
      q('Viên mỏng hơn nên hơi ẩm từ lõi thoát ra mặt ngoài nhanh hơn, giúp khối đất cứng sớm hơn.',
        'A thinner block lets moisture escape from the core to the surface faster, so it hardens sooner.')),
    spCase('h2', 'bag', 'Bọc túi nhựa', 'Plastic bag', 2,
      q('Giả sử bọc kín viên đá ong mới đào trong túi nhựa rồi đặt ngoài bãi thoáng. Viên đá cứng nhanh hay chậm hơn viên chuẩn?',
        'Suppose you seal a freshly dug block inside a plastic bag in the open yard. Does it harden faster or slower than standard?'),
      q('Túi nhựa bịt kín giữ ẩm quanh viên đá, nước khó bay hơi ra ngoài nên viên đá chậm cứng hơn nhiều.',
        'The sealed bag traps moisture around the block so water can barely evaporate, making it harden far more slowly.')),
    spCase('h3', 'bury', 'Vùi đất ẩm', 'Buried damp', 2,
      q('Giả sử đào viên đá lên rồi vùi lại ngay xuống lớp đất ẩm bên dưới. Viên đá cứng nhanh hay chậm hơn viên chuẩn?',
        'Suppose you dig a block up and immediately bury it back in damp soil. Does it harden faster or slower than standard?'),
      q('Vùi trong đất ẩm khiến viên đá luôn ướt, không trải qua lúc khô hanh nên hầu như giữ nguyên độ mềm.',
        'Buried in damp soil, the block stays wet and never dries out, so it remains soft much longer.')),
    spCase('h4', 'chalk', 'Viết số phấn', 'Chalk number', 1,
      q('Giả sử dùng phấn trắng viết một con số lên mặt viên đá rồi để ngoài bãi thoáng. Viên đá cứng nhanh hay chậm hơn viên chuẩn?',
        'Suppose you write a number in white chalk on the block in the open yard. Does it harden faster or slower than standard?'),
      q('Vài nét phấn trên mặt không chặn nắng gió hay đổi độ ẩm trong khối đất, nên tốc độ cứng vẫn như cũ.',
        'A few chalk strokes do not block sun, wind, or moisture loss, so hardening speed stays the same.')),
    spCase('h5', 'turn', 'Xoay mặt đá', 'Turned face', 1,
      q('Giả sử xoay viên đá cho mặt phẳng đẹp quay ra phía đường rồi để ngoài bãi thoáng. Viên đá cứng nhanh hay chậm hơn viên chuẩn?',
        'Suppose you turn the neatest face of the block toward the road in the open yard. Does it harden faster or slower than standard?'),
      q('Chỉ đổi hướng mặt quay ra đường trong cùng bãi nắng gió không làm đổi việc thoát ẩm, nên viên đá cứng như cũ.',
        'Turning which face points toward the road in the same open yard does not change drying, so speed stays the same.')),
    spCase('h6', 'wind', 'Gió hanh mạnh', 'Strong dry wind', 0,
      q('Giả sử đặt viên đá ngoài bãi thoáng nơi có gió hanh thổi mạnh hơn hẳn. Viên đá cứng nhanh hay chậm hơn viên chuẩn?',
        'Suppose you place the block in an open yard with a much stronger dry wind. Does it harden faster or slower than standard?'),
      q('Gió hanh thổi mạnh cuốn hơi ẩm khỏi bề mặt nhanh hơn, giúp viên đá sớm khô và cứng nhanh hơn.',
        'A stronger dry wind carries moisture away from the surface faster, helping the block dry and harden sooner.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['crack', 'Đá đã nứt sẵn', 'Already cracked'],
      ['sand', 'Chỉ toàn hạt cát', 'Only loose sand'],
      ['soft', 'Đất còn ẩm nên mềm', 'Damp earth is soft']
    ], 2,
      q('Dưới lòng đất ẩm, người thợ dùng thuổng xắn được khối đá ong thành từng viên vuông vắn. Dấu này nói gì?',
        'Deep in damp ground, workers slice laterite into neat blocks with a spade. What does this clue tell you?'),
      q('Khi nằm sâu trong đất luôn giữ ẩm, khối đá ong còn mềm nên dụng cụ sắt xắn thành viên được.',
        'While buried in constant moisture, the laterite layer stays soft enough for a spade to slice.')),
    sCase('s2', [
      ['iron', 'Có hợp chất sắt', 'Has iron compounds'],
      ['roots', 'Màu từ rễ cây', 'Stained by roots'],
      ['ash', 'Dính tro than cháy', 'Coated in wood ash']
    ], 0,
      q('Mặt viên đá ong mới cắt hiện rõ nhiều đốm màu vàng nâu và đỏ nâu lẫn nhau. Dấu này nói gì?',
        'A freshly cut laterite block clearly shows yellow-brown and reddish-brown patches. What does this tell you?'),
      q('Các đốm vàng nâu và đỏ nâu là màu tự nhiên của những hợp chất sắt giàu trong đất đá ong.',
        'Those yellow-brown and reddish-brown shades are the natural colours of iron compounds inside the earth.')),
    sCase('s3', [
      ['crust', 'Vỏ ngoài khô trước', 'Crust dries first'],
      ['diffSoil', 'Ruột là đất khác', 'Core is other soil'],
      ['rainMelt', 'Mưa làm tan ruột', 'Rain melted core']
    ], 0,
      q('Bổ đôi một tảng đá ong phơi lâu ngoài trời thấy vỏ ngoài cứng nhưng ruột sâu bên trong vẫn mềm hơn. Dấu này nói gì?',
        'Splitting a block left outdoors shows a hard outer shell while the deep core is softer. What does this show?'),
      q('Lớp ngoài gặp nắng gió trực tiếp nên mất ẩm và cứng trước, còn phần sâu trong lõi thoát ẩm chậm hơn.',
        'The outer surface meets sun and wind first so it dries and hardens ahead of the slower-drying core.')),
    sCase('s4', [
      ['lime', 'Nước giếng có vôi', 'Lime in well water'],
      ['notClay', 'Khác đất phơi khô', 'Unlike dried clay'],
      ['painted', 'Đá được sơn kín', 'Blocks are painted']
    ], 1,
      q('Thành giếng xây bằng đá ong ở làng cổ ngâm trong nước mấy trăm năm mà không hề rã. Dấu này nói gì?',
        'Old village well walls built of laterite sit in water for centuries without crumbling. What does this tell you?'),
      q('Thành giếng ngâm nước hàng trăm năm vẫn vững chứng tỏ đá ong sau khi hoá cứng khác hẳn đất sét phơi khô.',
        'Well walls lasting centuries underwater show that hardened laterite behaves very differently from plain dried clay.')),
    sCase('s5', [
      ['float', 'Đất nhẹ hơn nước', 'Grains float well'],
      ['pores', 'Nhiều lỗ khí rỗng', 'Full of air pores'],
      ['lessIron', 'Ít sắt hơn đá đặc', 'Less iron inside']
    ], 1,
      q('Cầm viên đá ong thấy nhẹ tay hơn một khối đá tảng đặc cùng kích thước. Dấu này nói gì?',
        'A laterite block feels lighter in your hand than a solid rock block of the same size. What does this show?'),
      q('Đá ong xốp và có nhiều lỗ hổng chứa không khí giống tổ ong, nên cùng thể tích sẽ nhẹ hơn đá đặc.',
        'Laterite is porous and full of air pockets like a honeycomb, making it lighter than solid stone of equal size.')),
    sCase('s6', [
      ['wear', 'Gió thổi mòn đá', 'Wind wore it down'],
      ['gas', 'Sắt bay thành khí', 'Iron turned to gas'],
      ['waterOut', 'Nước đã thoát đi', 'Water left block']
    ], 2,
      q('Cân một viên đá ong mới đào rồi đem phơi ngoài bãi nhiều tuần, cân lại thấy viên đá nhẹ đi rõ rệt. Dấu này nói gì?',
        'Weighing a freshly dug block again after weeks of outdoor curing shows it is noticeably lighter. What does this show?'),
      q('Trong lúc phơi ngoài bãi thoáng, lượng nước có trong khối đất bay hơi dần nên khối lượng viên đá giảm đi.',
        'During outdoor curing, water inside the damp earth evaporates gradually, reducing the block’s mass.'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8lt-t1',
      name: q('Viên đá cứng nhanh hay chậm?', 'Does the block harden faster or slower?'),
      rule: q('Mọi ca đều là mô hình giả sử, chỉ đổi đúng một thứ so với viên chuẩn (mới đào, để ngoài bãi thoáng có nắng gió và thỉnh thoảng mưa). Con đoán cứng nhanh hơn, vẫn thế hay chậm hơn.',
        'Every case is a made-up model changing just one thing from a standard block (freshly dug in an open yard with sun, wind, and occasional rain). Guess faster, same speed, or slower.'),
      cases: HARD
    },
    {
      id: 'sign', task: 'c8lt-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng có thật về đá ong rồi chọn một trong ba ý A, B, C.',
        'Read each real observation about laterite, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawSpeed(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += speedCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'faster' : c.answer === 1 ? 'same' : 'slower';
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += block(238, 76, 104, 66, true) +
          dot(358, 44, 15, '#ffffff', GREEN) + checkMark(358, 44);
      } else if (c.answer === 1) {
        s += block(238, 76, 104, 66, false) +
          dot(358, 44, 15, '#ffffff', BLUE) +
          path('M350,40 H366 M350,48 H366', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += block(238, 76, 104, 66, false) +
          dot(358, 44, 15, '#ffffff', RED) + crossMark(358, 44, 6);
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Cứng nhanh?', 'Harden fast?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SPEED_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'speed' ? drawSpeed(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-laterite-w', '.c8lt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8lt .wk-seg{flex-wrap:wrap}.c8lt .wk-seg button{min-height:46px;min-width:48px}.c8lt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8lt'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'speed' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, HARD: HARD, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse,
      block: block, sun: sun, rain: rain, wind: wind, spade: spade,
      tree: tree, wall: wall, waterTank: waterTank,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-laterite/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
