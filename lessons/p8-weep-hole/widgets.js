/* Widget for p8-weep-hole: (1) whether a made-up change to a baseline hillside retaining wall
 * (3 m tall, half of weep holes open, moderate rain) makes the push on the wall lighter,
 * nearly unchanged, or stronger; (2) sorting six wall parts into holding soil in place (A),
 * letting water drain out (B), or trapping soil grains while letting water pass (C).
 * Every guess comes before its result; only the first guess of each case counts. Pure SVG
 * drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|ml|kPa|Pa|giây|phút|giờ|ngày|tháng|câu|lỗ|lần|triệu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|ml|kPa|Pa|seconds?|s|minutes?|min|hours?|h|days?|months?|cases?|holes?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG drawing helpers (retaining wall palette) ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', WATER = '#bae6fd', WATER_LIGHT = '#dbeafe',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    WALL = '#94a3b8', WALL_DARK = '#475569', SOIL = '#b08968', SOIL_DARK = '#7f5539',
    GRAVEL = '#cbd5e1', FABRIC = '#475569';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }
  function arrowRight(x1, x2, y, col, w) {
    var sw = w || 2.6;
    return path('M' + r1(x1) + ',' + r1(y) + ' H' + r1(x2) +
      ' M' + r1(x2 - 6) + ',' + r1(y - 4.5) + ' L' + r1(x2) + ',' + r1(y) + ' L' + r1(x2 - 6) + ',' + r1(y + 4.5),
      col || ORANGE, sw, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /** Cross-section of hillside retaining wall: soil on left, optional gravel/fabric, grey tapered wall, optional weep pipe, water table, rain, orange push arrows. */
  function wallScene(x, baseY, w, h, opts) {
    opts = opts || {};
    var topY = baseY - h;
    var wallLeft = x + w * 0.56;
    var wallTopW = w * 0.14;
    var wallBotW = w * 0.24;
    var s = '';
    /* Soil mass behind wall (brown) */
    s += rect(x, topY + 6, wallLeft - x + 2, h - 6, SOIL, SOIL_DARK, 1.6, 2);
    /* Trapped water overlay inside soil (light blue + dashed blue water table) */
    if (opts.waterFrac && opts.waterFrac > 0) {
      var wh = (h - 10) * opts.waterFrac;
      var wy = baseY - wh;
      s += rect(x + 1, wy, wallLeft - x, wh, WATER_LIGHT, null, 0, 0, ' opacity="0.72"') +
        path('M' + r1(x + 2) + ',' + r1(wy) + ' H' + r1(wallLeft - 1), BLUE, 2, ' stroke-dasharray="5 3"');
    }
    /* Gravel strip (light grey dots between soil and wall) */
    if (opts.gravel) {
      var gx = wallLeft - 14;
      s += rect(gx, topY + 10, 14, h - 12, '#e2e8f0', SLATE, 1.1, 1);
      for (var gy = topY + 16; gy < baseY - 6; gy += 11) {
        s += dot(gx + 4.5, gy, 2.6, GRAVEL, SLATE) + dot(gx + 10, gy + 5, 2.4, GRAVEL, SLATE);
      }
    }
    /* Filter fabric line */
    if (opts.fabric) {
      var fx = opts.gravel ? wallLeft - 15 : wallLeft - 3;
      s += path('M' + r1(fx) + ',' + r1(topY + 10) + ' V' + r1(baseY - 2), FABRIC, 2.4, ' stroke-dasharray="4 2"');
    }
    /* Wall cross-section: grey trapezoid wider at base than top */
    var wallFill = opts.wallFill || WALL;
    var pts = r1(wallLeft) + ',' + r1(topY) + ' ' +
      r1(wallLeft + wallTopW) + ',' + r1(topY) + ' ' +
      r1(wallLeft + wallBotW) + ',' + r1(baseY) + ' ' +
      r1(wallLeft) + ',' + r1(baseY);
    if (opts.tilt) {
      pts = r1(wallLeft + 8) + ',' + r1(topY) + ' ' +
        r1(wallLeft + wallTopW + 8) + ',' + r1(topY) + ' ' +
        r1(wallLeft + wallBotW) + ',' + r1(baseY) + ' ' +
        r1(wallLeft) + ',' + r1(baseY);
    }
    s += poly(pts, wallFill, WALL_DARK, 2);
    /* Buried footing if requested */
    if (opts.footing) {
      s += rect(wallLeft - 24, baseY - 10, wallBotW + 30, 12, WALL, WALL_DARK, 2, 2);
    }
    /* Ground line */
    s += path('M' + r1(x - 4) + ',' + r1(baseY) + ' H' + r1(x + w + 4), SOIL_DARK, 2.2);
    /* Weep pipe(s): white tube with dark grey border, tilted slightly outward */
    if (opts.pipe) {
      var py = baseY - h * 0.28;
      var px1 = wallLeft - 2, px2 = wallLeft + wallBotW + 4;
      s += '<path d="M' + r1(px1) + ',' + r1(py - 3) + ' L' + r1(px2) + ',' + r1(py + 1) +
        ' L' + r1(px2) + ',' + r1(py + 7) + ' L' + r1(px1) + ',' + r1(py + 3) + ' Z" fill="' +
        (opts.plugged ? WALL_DARK : '#ffffff') + '" stroke="' + WALL_DARK + '" stroke-width="1.6"/>';
      if (opts.drip && !opts.plugged) {
        s += path('M' + r1(px2 + 1) + ',' + r1(py + 4) + ' Q' + r1(px2 + 10) + ',' + r1(py + 10) + ' ' + r1(px2 + 12) + ',' + r1(baseY - 2),
          opts.muddy ? '#92400e' : SURF, 2.6, ' stroke-linecap="round"');
      }
    }
    /* Rain streaks (blue slanted lines) */
    if (opts.rain) {
      var n = opts.rain === 'heavy' ? 6 : 3;
      for (var i = 0; i < n; i++) {
        var rx = x + 8 + i * ((w * 0.72) / n);
        s += path('M' + r1(rx + 4) + ',' + r1(topY - 20) + ' L' + r1(rx) + ',' + r1(topY - 4), SURF, 1.8, ' stroke-linecap="round"');
      }
    }
    /* Orange push arrows pointing into wall, longer deeper down */
    if (opts.arrows) {
      var aN = opts.arrows === 'strong' ? 3 : opts.arrows === 'light' ? 1 : 2;
      for (var j = 0; j < aN; j++) {
        var ay = baseY - 14 - j * 22;
        var len = (opts.arrows === 'strong' ? 30 : 20) - j * 5;
        s += arrowRight(wallLeft - 4 - len, wallLeft - 3, ay, ORANGE, 2.6);
      }
    }
    return s;
  }

  /* Left-side scene for Game 1 (strictly inside x in [16..186], y in [16..164]) */
  function pushCasePic(kind) {
    if (kind === 'paintBlue') {
      return wallScene(26, 152, 136, 94, { waterFrac: 0.45, pipe: true, drip: true, wallFill: '#60a5fa' }) +
        rect(144, 58, 22, 14, '#2563eb', LINE, 1.6, 3) +
        path('M155,72 V94', LINE, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'clearHoles') {
      return wallScene(26, 152, 136, 94, { waterFrac: 0.22, pipe: true, drip: true, gravel: true }) +
        path('M148,118 H172', SURF, 2.4, ' stroke-linecap="round"') +
        path('M148,128 H168', SURF, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'dryMonth') {
      return dot(150, 42, 14, '#fde047', AMBER) +
        path('M150,20 V24 M150,60 V64 M128,42 H132 M168,42 H172', AMBER, 2, ' stroke-linecap="round"') +
        wallScene(26, 152, 136, 94, { waterFrac: 0, pipe: true });
    }
    if (kind === 'heavyRain') {
      return wallScene(26, 152, 136, 94, { waterFrac: 0.8, pipe: true, drip: true, rain: 'heavy' });
    }
    if (kind === 'stoneTruck') {
      return wallScene(26, 152, 136, 94, { waterFrac: 0.45, pipe: true, drip: true }) +
        rect(36, 32, 42, 22, '#cbd5e1', LINE, 1.8, 3) +
        rect(78, 38, 18, 16, '#fbbf24', LINE, 1.8, 3) +
        dot(46, 56, 6, LINE) + dot(70, 56, 6, LINE) + dot(88, 56, 6, LINE);
    }
    /* flowersAcross */
    return wallScene(20, 152, 108, 90, { waterFrac: 0.45, pipe: true, drip: true }) +
      path('M144,152 V130 M162,152 V132', GREEN, 2.2) +
      dot(144, 126, 6, '#f472b6', '#be185d') + dot(162, 128, 6, '#fde047', AMBER);
  }

  /* Left-side scene for Game 2 (strictly inside x in [16..186], y in [16..164]) */
  function partCasePic(kind) {
    if (kind === 'wallBody') {
      return wallScene(26, 152, 136, 96, { waterFrac: 0.25 }) +
        rect(96, 52, 44, 102, 'none', RED, 2.4, 4, ' stroke-dasharray="5 3"');
    }
    if (kind === 'filterSheet') {
      return wallScene(26, 152, 136, 96, { waterFrac: 0.35, gravel: true, fabric: true, pipe: true }) +
        rect(78, 62, 16, 88, 'none', RED, 2.4, 4, ' stroke-dasharray="5 3"');
    }
    if (kind === 'pipeMesh') {
      return rect(36, 62, 46, 66, SOIL, SOIL_DARK, 1.6, 4) +
        rect(82, 54, 40, 82, WALL, WALL_DARK, 2, 3) +
        rect(76, 84, 78, 22, '#ffffff', WALL_DARK, 2, 4) +
        rect(68, 82, 14, 26, '#e2e8f0', RED, 2.2, 3) +
        path('M71,82 V108 M75,82 V108 M79,82 V108 M68,90 H82 M68,100 H82', LINE, 1.2);
    }
    if (kind === 'weepPipe') {
      return wallScene(26, 152, 136, 96, { waterFrac: 0.35, pipe: true, drip: true }) +
        rect(96, 114, 46, 24, 'none', RED, 2.4, 4, ' stroke-dasharray="5 3"');
    }
    if (kind === 'baseDrain') {
      return rect(24, 52, 148, 82, SOIL, SOIL_DARK, 1.6, 4) +
        rect(24, 116, 148, 20, '#ffffff', WALL_DARK, 2, 8) +
        dot(46, 126, 3, SURF) + dot(72, 126, 3, SURF) + dot(98, 126, 3, SURF) + dot(124, 126, 3, SURF) +
        arrowRight(140, 168, 126, SURF, 2.6);
    }
    /* footing */
    return wallScene(32, 144, 132, 86, { footing: true }) +
      rect(76, 130, 74, 22, 'none', RED, 2.4, 4, ' stroke-dasharray="5 3"');
  }

  /* ---------- Game 1: Pushed less hard or harder? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var PUSH_OPTS = [
    q('Nhẹ hơn', 'Less hard'),
    q('Gần như vẫn thế', 'Nearly unchanged'),
    q('Mạnh hơn', 'Harder')
  ];
  var PUSH_SHORT = [
    q('Nhẹ hơn', 'Less hard'),
    q('Vẫn thế', 'Unchanged'),
    q('Mạnh hơn', 'Harder')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'push', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: PUSH_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PUSH_CASES = [
    s1Case('u1', 'paintBlue', 'Sơn tường', 'Paint wall', 1,
      q('Giả sử giữ y ca mẫu (tường kè cao 3 m, lỗ thoát thông một nửa, mưa vừa), chỉ sơn mặt ngoài tường màu xanh. Tường bị đẩy thế nào?',
        'Suppose we keep the baseline (3 m wall, half of holes open, moderate rain) and only paint the front face blue. How hard is the wall pushed?'),
      q('Lớp sơn bên ngoài không đổi lượng nước sau tường và không đè thêm phía trên, nên tường bị đẩy gần như vẫn thế.',
        'Outside paint changes neither the water behind the wall nor the load above, so the push stays nearly unchanged.')),
    s1Case('u2', 'clearHoles', 'Thông hết lỗ', 'Clear holes', 0,
      q('Giả sử giữ y ca mẫu (tường 3 m, mưa vừa), rồi thợ thông hết mấy lỗ còn nghẹt. Tường bị đẩy thế nào?',
        'Suppose we keep the baseline (3 m wall, moderate rain) and workers clear all blocked holes. How hard is the wall pushed?'),
      q('Lỗ thông hết nên nước sau tường thoát ra nhiều hơn, mặt nước hạ thấp và tường bị đẩy nhẹ hơn.',
        'With all holes clear, more water drains out, the water level drops, and the wall is pushed less hard.')),
    s1Case('u3', 'dryMonth', 'Nắng 1 tháng', 'Dry 1 month', 0,
      q('Giả sử giữ y ca mẫu (tường 3 m, lỗ thông một nửa), nhưng trời nắng khô suốt 1 tháng. Tường bị đẩy thế nào?',
        'Suppose we keep the baseline (3 m wall, half of holes open), yet dry sunny weather lasts 1 month. How hard is the wall pushed?'),
      q('Nắng khô lâu nên nước sau tường ít hẳn đi, gần như chỉ còn đất khô đẩy, tường bị đẩy nhẹ hơn.',
        'Long dry weather leaves far less water behind the wall, so the push on the wall is less hard.')),
    s1Case('u4', 'heavyRain', 'Mưa gấp 3', '3x rain', 2,
      q('Giả sử giữ y ca mẫu (tường 3 m, lỗ thông một nửa), nhưng trời mưa to gấp 3 lần. Tường bị đẩy thế nào?',
        'Suppose we keep the baseline (3 m wall, half of holes open), yet rain falls 3 times heavier. How hard is the wall pushed?'),
      q('Nước dồn sau tường nhiều hơn tốc độ chảy qua lỗ, mặt nước dâng cao nên tường bị đẩy mạnh hơn.',
        'Water builds up behind the wall faster than holes drain it, raising the water level and pushing harder.')),
    s1Case('u5', 'stoneTruck', 'Xe tải đá', 'Stone truck', 2,
      q('Giả sử giữ y ca mẫu (tường 3 m, lỗ thông một nửa, mưa vừa), thêm xe tải chở đá đậu sát mép trên tường. Tường bị đẩy thế nào?',
        'Suppose we keep the baseline (3 m wall, half of holes open, moderate rain) and park a loaded stone truck right at the top edge. How hard is the wall pushed?'),
      q('Xe tải đè thêm trọng lượng lớn lên đất ngay sát phía trên, làm phần đất sau tường ép mạnh hơn vào tường.',
        'The heavy truck presses down on the soil right behind the top edge, pushing the wall harder.')),
    s1Case('u6', 'flowersAcross', 'Hoa lề đường', 'Road flowers', 1,
      q('Giả sử giữ y ca mẫu (tường 3 m, lỗ thông một nửa, mưa vừa), rồi trồng thêm hàng hoa ở lề đường đối diện. Tường bị đẩy thế nào?',
        'Suppose we keep the baseline (3 m wall, half of holes open, moderate rain) and plant flowers across the road. How hard is the wall pushed?'),
      q('Hàng hoa nằm bên kia đường, không đổi lượng nước sau tường và không đè lên đất sau tường, nên lực đẩy gần như vẫn thế.',
        'Flowers across the road change neither the water behind the wall nor the load above it, so the push stays nearly unchanged.'))
  ];

  /* ---------- Game 2: What job does this part do? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var PART_OPTS = [
    q('A: Giữ đất đứng yên', 'A: Holds the soil in place'),
    q('B: Cho nước đi ra', 'B: Lets water drain out'),
    q('C: Giữ hạt đất, chỉ cho nước qua', 'C: Traps soil grains, lets water pass')
  ];
  var PART_SHORT = [
    q('A: Giữ đất', 'A: Holds soil'),
    q('B: Thoát nước', 'B: Drains water'),
    q('C: Lọc đất', 'C: Filters soil')
  ];
  function s2Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'part', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: PART_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PART_CASES = [
    s2Case('k1', 'wallBody', 'Thân tường', 'Wall body', 0,
      q('Thân tường bê tông dày nằm chắn ngang sườn đồi. Bộ phận này lo việc nào?',
        'The thick concrete wall body stands across the hillside. Which job does it do?'),
      q('Thân tường bê tông dày chịu lực đẩy của sườn đồi để giữ khối đất đứng yên (việc A).',
        'The thick concrete body resists the hillside push to hold the soil mass in place (Job A).')),
    s2Case('k2', 'filterSheet', 'Tấm vải lọc', 'Filter sheet', 2,
      q('Tấm vải lọc lót sát mặt sau tường, giữa khối đất đồi và lớp sỏi. Bộ phận này lo việc nào?',
        'A filter fabric sheet lines the back of the wall between soil and gravel. Which job does it do?'),
      q('Tấm vải có kẽ rất nhỏ, giữ hạt đất ở lại sườn đồi và chỉ cho nước đi qua (việc C).',
        'Its tiny pores hold soil grains back on the slope while letting water pass through (Job C).')),
    s2Case('k3', 'pipeMesh', 'Lưới đầu ống', 'Pipe mesh', 2,
      q('Miếng lưới mịn bọc kín đầu trong của ống nhựa phía sau tường. Bộ phận này lo việc nào?',
        'A fine mesh wraps the inner end of the plastic pipe behind the wall. Which job does it do?'),
      q('Lưới mịn chặn đất cát khỏi chui vào làm nghẹt ống, chỉ cho nước chảy qua (việc C).',
        'The fine mesh keeps soil and sand from clogging the pipe while letting water pass (Job C).')),
    s2Case('k4', 'weepPipe', 'Ống xuyên', 'Wall pipe', 1,
      q('Khúc ống nhựa đặt xuyên qua thân tường, đầu ngoài hơi chúc xuống. Bộ phận này lo việc nào?',
        'A short plastic pipe runs through the wall body, tilted slightly outward. Which job does it do?'),
      q('Ống xuyên tường hơi chúc ra ngoài tạo lối cho nước sau tường tự chảy ra (việc B).',
        'The outward-tilted pipe gives trapped water a path to drain out on its own (Job B).')),
    s2Case('k5', 'baseDrain', 'Ống chân', 'Base pipe', 1,
      q('Ống dài có đục nhiều lỗ nhỏ nằm dọc chân tường, dẫn tới mương thoát bên cạnh. Bộ phận này lo việc nào?',
        'A long perforated pipe runs along the wall base toward a side ditch. Which job does it do?'),
      q('Ống dọc chân tường gom nước từ phía sau tường rồi dẫn ra mương để nước thoát đi (việc B).',
        'The base pipe collects water from behind the wall and leads it out to the ditch (Job B).')),
    s2Case('k6', 'footing', 'Đế tường', 'Wall footing', 0,
      q('Phần đế tường rộng chìm dưới đất, có khối đất phía sau đè lên. Bộ phận này lo việc nào?',
        'The wide wall footing sits buried underground with soil pressing down on it. Which job does it do?'),
      q('Đế tường rộng có đất đè lên giúp cả bức tường bám chắc, không trượt để giữ đất đứng yên (việc A).',
        'The wide buried footing with soil weight on it anchors the wall so it holds soil in place (Job A).'))
  ];

  var GAMES = [
    {
      id: 'push', task: 'p8ul-t1',
      name: q('Tường bị đẩy nhẹ hơn hay mạnh hơn?', 'Pushed less hard or harder?'),
      rule: q('Ca mẫu giả sử: tường kè cao 3 m, lỗ thoát còn thông một nửa, trời mưa vừa. Mỗi ca đổi đúng một thứ; đoán tường bị đẩy thế nào.',
        'Made-up baseline: 3 m retaining wall, half of weep holes open, moderate rain. Each case changes one thing; predict the push on the wall.'),
      cases: PUSH_CASES
    },
    {
      id: 'part', task: 'p8ul-t2',
      name: q('Bộ phận này lo việc gì?', 'What job does this part do?'),
      rule: q('Xem từng bộ phận của tường kè rồi chọn việc nó làm: A (giữ đất đứng yên), B (cho nước đi ra) hay C (giữ hạt đất, chỉ cho nước qua).',
        'Look at each retaining-wall part and pick its job: A (holds soil in place), B (lets water drain out), or C (traps soil grains, lets water pass).'),
      cases: PART_CASES
    }
  ];

  var NEED = 4;

  function drawPush(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += pushCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var barW = c.answer === 0 ? 38 : c.answer === 1 ? 86 : 138;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : ORANGE;
      var arrType = c.answer === 0 ? 'light' : c.answer === 1 ? 'mid' : 'strong';
      s += '<g class="found">' +
        '<g class="badge" data-ans="' + c.answer + '">' +
        wallScene(228, 106, 144, 72, { waterFrac: c.answer === 0 ? 0.18 : c.answer === 1 ? 0.45 : 0.78, pipe: true, arrows: arrType }) +
        rect(226, 124, 148, 26, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 26, barCol, null, 0, 6) +
        '</g></g>';
    }

    s += KL.svg.t(100, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, 'Đẩy thế nào?', 'How hard?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = PUSH_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : ORANGE;
      s += '<g class="found">' + KL.svg.t(300, 206, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawPart(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += partCasePic(c.kind);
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

    s += KL.svg.t(100, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, 'Việc A, B, C?', 'Job A, B, C?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = PART_SHORT[c.answer];
      s += '<g class="found">' + KL.svg.t(300, 206, res.vi, res.en, { size: 22, weight: 800, fill: GREEN }) + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'push' ? drawPush(c, done) : drawPart(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-weep-hole-w', '.p8ul .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ul .wk-seg{flex-wrap:wrap}.p8ul .wk-seg button{min-height:46px;min-width:48px}.p8ul .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ul'), redraw = [];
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
    marks: marks, PUSH_CASES: PUSH_CASES, PART_CASES: PART_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      arrowRight: arrowRight, wallScene: wallScene, checkMark: checkMark
    }
  };
  KL.registerWidget('p8-weep-hole/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
