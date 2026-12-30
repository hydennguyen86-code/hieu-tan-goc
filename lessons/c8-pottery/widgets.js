/* Widget for c8-pottery: (1) what happens when six clay and ceramic objects soak overnight
 * (turns to mud, soaks water while staying solid, or barely lets water in); (2) what six
 * everyday pottery clues tell you (Choice A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. All batch setups
 * and situations are made up (giả sử). Pure SVG drawing helpers are exported on mount.model.draw
 * and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|L|mL|cm|m|%|°C|phút|giờ|ngày|tuần|tháng|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|L|mL|cm|m|%|°C|minutes?|hours?|days?|weeks?|months?|years?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', WATER = '#bae6fd', MUD_WATER = '#e7d7bd',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    RAW_CLAY = '#d6b48a', FIRED_CLAY = '#c25934', STONEWARE = '#78350f',
    PORCELAIN = '#f8fafc', GLAZE = '#38bdf8', MUD = '#92400e';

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
  function pot(cx, y, w, h, fill, stroke, gloss) {
    var hw = w / 2, rim = Math.round(w * 0.36);
    var d = 'M' + r1(cx - rim) + ',' + r1(y) + ' H' + r1(cx + rim) +
      ' Q' + r1(cx + hw) + ',' + r1(y + h * 0.45) + ' ' + r1(cx + rim * 0.9) + ',' + r1(y + h) +
      ' H' + r1(cx - rim * 0.9) +
      ' Q' + r1(cx - hw) + ',' + r1(y + h * 0.45) + ' ' + r1(cx - rim) + ',' + r1(y) + ' Z';
    var s = '<path d="' + d + '" fill="' + (fill || FIRED_CLAY) + '" stroke="' + (stroke || LINE) + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      rect(cx - rim - 3, y - 5, rim * 2 + 6, 8, fill || FIRED_CLAY, stroke || LINE, 2, 3);
    if (gloss) {
      s += path('M' + r1(cx - hw * 0.45) + ',' + r1(y + h * 0.28) + ' Q' + r1(cx - hw * 0.55) + ',' + r1(y + h * 0.5) + ' ' + r1(cx - hw * 0.4) + ',' + r1(y + h * 0.7), '#ffffff', 3, ' stroke-linecap="round"');
    }
    return s;
  }
  function cup(cx, y, w, h, fill, stroke, gloss) {
    var hw = w / 2, bw = w * 0.36;
    var d = 'M' + r1(cx - hw) + ',' + r1(y) + ' H' + r1(cx + hw) +
      ' L' + r1(cx + bw) + ',' + r1(y + h) + ' H' + r1(cx - bw) + ' Z';
    var s = '<path d="' + d + '" fill="' + (fill || RAW_CLAY) + '" stroke="' + (stroke || LINE) + '" stroke-width="2.2" stroke-linejoin="round"/>';
    if (gloss) {
      s += path('M' + r1(cx + hw) + ',' + r1(y + h * 0.22) + ' Q' + r1(cx + hw + 16) + ',' + r1(y + h * 0.48) + ' ' + r1(cx + bw + 2) + ',' + r1(y + h * 0.76), stroke || LINE, 3, ' stroke-linecap="round"') +
        path('M' + r1(cx - hw * 0.55) + ',' + r1(y + h * 0.22) + ' L' + r1(cx - bw * 0.6) + ',' + r1(y + h * 0.72), GLAZE, 3, ' stroke-linecap="round"');
    }
    return s;
  }
  function flame(cx, y, s) {
    var r = s || 16;
    return '<path d="M' + r1(cx) + ',' + r1(y - r * 1.4) +
      ' Q' + r1(cx + r) + ',' + r1(y - r * 0.2) + ' ' + r1(cx + r * 0.65) + ',' + r1(y + r * 0.6) +
      ' Q' + r1(cx) + ',' + r1(y + r) + ' ' + r1(cx - r * 0.65) + ',' + r1(y + r * 0.6) +
      ' Q' + r1(cx - r) + ',' + r1(y - r * 0.2) + ' ' + r1(cx) + ',' + r1(y - r * 1.4) + ' Z" fill="' + ORANGE + '" stroke="' + RED + '" stroke-width="2"/>' +
      '<path d="M' + r1(cx) + ',' + r1(y - r * 0.5) +
      ' Q' + r1(cx + r * 0.45) + ',' + r1(y + r * 0.1) + ' ' + r1(cx) + ',' + r1(y + r * 0.55) +
      ' Q' + r1(cx - r * 0.45) + ',' + r1(y + r * 0.1) + ' ' + r1(cx) + ',' + r1(y - r * 0.5) + ' Z" fill="#fde047"/>';
  }
  function kiln(cx, y, w, h) {
    var hw = w / 2, archY = y + Math.round(h * 0.36);
    var d = 'M' + r1(cx - hw) + ',' + r1(y + h) + ' V' + r1(archY) +
      ' Q' + r1(cx - hw) + ',' + r1(y) + ' ' + r1(cx) + ',' + r1(y) +
      ' Q' + r1(cx + hw) + ',' + r1(y) + ' ' + r1(cx + hw) + ',' + r1(archY) +
      ' V' + r1(y + h) + ' Z';
    return '<path d="' + d + '" fill="#fed7aa" stroke="' + STONEWARE + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      rect(cx - hw * 0.42, y + h * 0.46, hw * 0.84, h * 0.54, '#7c2d12', STONEWARE, 2, 6) +
      flame(cx, y + h * 0.78, Math.round(h * 0.15));
  }
  function steam(cx, y) {
    return path('M' + r1(cx - 10) + ',' + r1(y) + ' Q' + r1(cx - 16) + ',' + r1(y - 10) + ' ' + r1(cx - 10) + ',' + r1(y - 20), SURF, 2.4, ' stroke-linecap="round"') +
      path('M' + r1(cx + 2) + ',' + r1(y - 2) + ' Q' + r1(cx + 8) + ',' + r1(y - 12) + ' ' + r1(cx + 2) + ',' + r1(y - 22), SURF, 2.4, ' stroke-linecap="round"') +
      path('M' + r1(cx + 14) + ',' + r1(y) + ' Q' + r1(cx + 8) + ',' + r1(y - 10) + ' ' + r1(cx + 14) + ',' + r1(y - 20), SURF, 2.4, ' stroke-linecap="round"');
  }
  function tub(x, y, w, h, waterFill) {
    return rect(x, y, w, h, '#e2e8f0', LINE, 2.2, 8) +
      rect(x + 5, y + 16, w - 10, h - 22, waterFill || WATER, null, 0, 5) +
      path('M' + r1(x + 5) + ',' + r1(y + 16) + ' H' + r1(x + w - 5), SURF, 2.4);
  }
  function mudPile(cx, y, w, h) {
    var hw = w / 2;
    return '<path d="M' + r1(cx - hw) + ',' + r1(y + h) +
      ' Q' + r1(cx - hw * 0.5) + ',' + r1(y + h * 0.1) + ' ' + r1(cx) + ',' + r1(y + h * 0.25) +
      ' Q' + r1(cx + hw * 0.5) + ',' + r1(y) + ' ' + r1(cx + hw) + ',' + r1(y + h) + ' Z" fill="' + MUD + '" stroke="' + LINE + '" stroke-width="2"/>' +
      dot(cx - 22, y + h - 8, 3, RAW_CLAY) + dot(cx + 18, y + h - 10, 3.5, RAW_CLAY) + dot(cx - 4, y + h - 14, 3, '#b45309');
  }
  function sun(cx, cy, r) {
    var s = dot(cx, cy, r, '#fde047', AMBER);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4, x1 = r1(cx + (r + 3) * Math.cos(a)), y1 = r1(cy + (r + 3) * Math.sin(a)),
        x2 = r1(cx + (r + 8) * Math.cos(a)), y2 = r1(cy + (r + 8) * Math.sin(a));
      s += path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, AMBER, 2, ' stroke-linecap="round"');
    }
    return s;
  }
  function cloud(cx, cy) {
    return '<path d="M' + (cx - 16) + ',' + (cy + 6) + ' Q' + (cx - 18) + ',' + (cy - 4) + ' ' + (cx - 8) + ',' + (cy - 5) +
      ' Q' + (cx - 2) + ',' + (cy - 14) + ' ' + (cx + 8) + ',' + (cy - 6) +
      ' Q' + (cx + 18) + ',' + (cy - 5) + ' ' + (cx + 16) + ',' + (cy + 6) + ' Z" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="2"/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  function soakObject(cx, cy, kind, scale) {
    var k = scale || 1;
    if (kind === 'rawBrick') {
      return rect(cx - 42 * k, cy - 22 * k, 84 * k, 44 * k, RAW_CLAY, LINE, 2.2, 4) +
        path('M' + r1(cx - 32 * k) + ',' + r1(cy) + ' H' + r1(cx + 32 * k), '#a16207', 1.6, ' stroke-dasharray="5 5"');
    }
    if (kind === 'porcelain') {
      return cup(cx, cy - 34 * k, 64 * k, 68 * k, PORCELAIN, BLUE, true);
    }
    if (kind === 'stoneware') {
      return pot(cx, cy - 38 * k, 74 * k, 76 * k, STONEWARE, INK, true);
    }
    if (kind === 'tile') {
      return '<path d="M' + r1(cx - 44 * k) + ',' + r1(cy + 16 * k) + ' Q' + r1(cx) + ',' + r1(cy - 32 * k) + ' ' + r1(cx + 44 * k) + ',' + r1(cy + 16 * k) +
        ' L' + r1(cx + 36 * k) + ',' + r1(cy + 26 * k) + ' Q' + r1(cx) + ',' + r1(cy - 14 * k) + ' ' + r1(cx - 36 * k) + ',' + r1(cy + 26 * k) + ' Z" fill="' + FIRED_CLAY + '" stroke="' + LINE + '" stroke-width="2.2" stroke-linejoin="round"/>';
    }
    if (kind === 'pot') {
      return pot(cx, cy - 34 * k, 76 * k, 68 * k, FIRED_CLAY, LINE, false);
    }
    /* dried clay figurine */
    return dot(cx, cy - 22 * k, 18 * k, RAW_CLAY, LINE) +
      rect(cx - 24 * k, cy - 4 * k, 48 * k, 38 * k, RAW_CLAY, LINE, 2.2, 12);
  }

  /* Every miniIcon stays strictly inside x in [48, 80] and y in [yc - 16, yc + 16] */
  function miniIcon(cx, cy, kind) {
    if (kind === 'burn') {
      return dot(cx, cy + 2, 11, '#94a3b8', LINE) +
        path('M' + (cx - 6) + ',' + (cy - 10) + ' Q' + cx + ',' + (cy - 16) + ' ' + (cx + 6) + ',' + (cy - 10), SLATE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'black') {
      return rect(cx - 12, cy - 10, 24, 20, '#1e293b', INK, 2, 4);
    }
    if (kind === 'knead') {
      return dot(cx - 4, cy + 2, 9, RAW_CLAY, LINE) + dot(cx + 6, cy - 2, 8, RAW_CLAY, LINE);
    }
    if (kind === 'solidWater') {
      return rect(cx - 13, cy - 8, 26, 20, WATER, SURF, 1.8, 4) +
        rect(cx - 7, cy - 2, 14, 10, FIRED_CLAY, LINE, 1.8, 2);
    }
    if (kind === 'ash') {
      return rect(cx - 11, cy - 8, 22, 18, FIRED_CLAY, LINE, 1.8, 3) +
        dot(cx - 5, cy - 11, 2.5, SLATE) + dot(cx + 2, cy - 12, 2.5, SLATE) + dot(cx + 8, cy - 10, 2.5, SLATE);
    }
    if (kind === 'warm') {
      return rect(cx - 10, cy - 4, 20, 16, FIRED_CLAY, LINE, 1.8, 3) +
        path('M' + (cx - 5) + ',' + (cy - 8) + ' V' + (cy - 14) + ' M' + (cx + 5) + ',' + (cy - 8) + ' V' + (cy - 14), ORANGE, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'uneven') {
      return rect(cx - 13, cy - 10, 11, 20, RAW_CLAY, LINE, 1.8, 2) +
        rect(cx - 2, cy - 4, 15, 8, RAW_CLAY, LINE, 1.8, 2) +
        path('M' + (cx - 2) + ',' + (cy - 10) + ' L' + (cx - 2) + ',' + (cy + 10), RED, 2.4);
    }
    if (kind === 'heavy') {
      return rect(cx - 11, cy - 10, 22, 16, RAW_CLAY, LINE, 1.8, 3) +
        path('M' + cx + ',' + (cy + 7) + ' V' + (cy + 14), LINE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'swell') {
      return dot(cx, cy, 12, RAW_CLAY, LINE) +
        path('M' + (cx - 14) + ',' + cy + ' H' + (cx - 10) + ' M' + (cx + 10) + ',' + cy + ' H' + (cx + 14), RED, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'smoke') {
      return dot(cx - 5, cy - 4, 6, '#94a3b8', SLATE) + dot(cx + 4, cy - 6, 7, '#cbd5e1', SLATE) +
        rect(cx - 9, cy + 4, 18, 8, FIRED_CLAY, LINE, 1.6, 2);
    }
    if (kind === 'gentle') {
      return flame(cx, cy + 4, 8) +
        path('M' + (cx - 7) + ',' + (cy - 10) + ' Q' + (cx - 10) + ',' + (cy - 14) + ' ' + (cx - 6) + ',' + (cy - 16) +
          ' M' + (cx + 6) + ',' + (cy - 10) + ' Q' + (cx + 3) + ',' + (cy - 14) + ' ' + (cx + 7) + ',' + (cy - 16), SURF, 2, ' stroke-linecap="round"');
    }
    if (kind === 'softFirst') {
      return rect(cx - 11, cy - 9, 22, 18, '#fde68a', AMBER, 2, 6);
    }
    if (kind === 'cool') {
      return dot(cx, cy, 11, WATER, SURF) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6) + ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 6), BLUE, 2, ' stroke-linecap="round"');
    }
    if (kind === 'dry') {
      return dot(cx, cy, 11, '#fef3c7', AMBER) +
        path('M' + (cx - 5) + ',' + cy + ' L' + (cx - 1) + ',' + (cy + 4) + ' L' + (cx + 6) + ',' + (cy - 4), GREEN, 2.4, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'skin') {
      return rect(cx - 12, cy - 10, 24, 20, RAW_CLAY, LINE, 2, 4) +
        rect(cx - 6, cy - 5, 12, 10, WATER, SURF, 1.4, 2);
    }
    if (kind === 'lowFire') {
      return flame(cx, cy + 4, 7);
    }
    if (kind === 'noWater') {
      return dot(cx, cy, 9, WATER, SURF) + crossMark(cx, cy, 7);
    }
    /* tooHot */
    return flame(cx - 5, cy + 4, 9) + flame(cx + 6, cy + 4, 9);
  }

  /* ---------- Game 1: Soak in water: what happens? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SOAK_OPTS = [
    q('Rã thành bùn', 'Turns to mud'),
    q('Thấm nước, còn nguyên', 'Soaks water, stays solid'),
    q('Gần như không thấm', 'Barely lets water in')
  ];
  var SOAK_SHORT = [
    q('Rã thành bùn', 'Turns to mud'),
    q('Thấm, nguyên', 'Soaks, intact'),
    q('Ít thấm nước', 'Barely soaks')
  ];
  function wCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'soak', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SOAK_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SOAK = [
    wCase('w1', 'rawBrick', 'Gạch mộc khô', 'Unfired brick', 0,
      q('Giả sử một viên gạch đất sét mới phơi khô ngoài sân, chưa đưa vào lò nung, đem ngâm nước qua đêm. Điều gì xảy ra?',
        'Suppose a clay brick was dried in the yard without kiln firing, then soaked in water overnight. What happens?'),
      q('Gạch mộc chưa nung vẫn là đất sét cũ; ngâm qua đêm, nước chui vào giữa các hạt nên viên gạch rã thành bùn.',
        'An unfired brick is still raw clay; soaked overnight, water slips between its grains and turns it back to mud.')),
    wCase('w2', 'porcelain', 'Chén sứ men', 'Glazed cup', 2,
      q('Giả sử một chiếc chén sứ đã nung rất nóng và phủ kín lớp men bóng bên ngoài, đem ngâm nước qua đêm. Điều gì xảy ra?',
        'Suppose a porcelain cup was fired very hot and coated with smooth glaze, then soaked overnight. What happens?'),
      q('Chén sứ nung rất nóng lại có lớp men bóng bịt kín mặt ngoài nên giữ nguyên hình và gần như không thấm nước.',
        'The high-fired porcelain cup has a smooth glaze sealing its surface, so it stays whole and barely lets water in.')),
    wCase('w3', 'stoneware', 'Chum sành', 'Stoneware jar', 2,
      q('Giả sử một mảnh chum sành nung ở nhiệt độ rất cao khoảng 1 200 °C nên các hạt dính khít, đem ngâm nước qua đêm. Ra sao?',
        'Suppose a stoneware jar shard fired very hot at about 1,200 °C so its grains fused tight is soaked overnight. What happens?'),
      q('Sành nung rất nóng làm các hạt gắn chặt và khít lại với nhau nên mảnh chum giữ nguyên và gần như không thấm nước.',
        'Very hot firing fuses stoneware grains tightly together, so the shard stays intact and barely lets water in.')),
    wCase('w4', 'tile', 'Ngói đất nung', 'Clay roof tile', 1,
      q('Giả sử một viên ngói đất nung không tráng men đã nung khoảng 1 000 °C, đem ngâm trong chậu nước qua đêm. Ra sao?',
        'Suppose an unglazed clay roof tile fired at about 1,000 °C is soaked in a water tub overnight. What happens?'),
      q('Viên ngói đã nung nên giữ nguyên hình, nhưng không có men và nung mức vừa nên còn lỗ nhỏ li ti cho nước thấm vào.',
        'The fired tile keeps its shape, yet without glaze at medium firing heat it keeps tiny pores that soak up water.')),
    wCase('w5', 'pot', 'Nồi đất nung', 'Clay pot', 1,
      q('Giả sử một mảnh nồi đất nung Bàu Trúc không tráng men, nung lửa lộ thiên khoảng 800 °C, đem ngâm nước qua đêm. Ra sao?',
        'Suppose an unglazed Bau Truc earthenware pot shard fired outdoors at about 800 °C is soaked overnight. What happens?'),
      q('Nồi đất nung lửa lộ thiên không rã trong nước, nhưng không tráng men nên thành nồi vẫn xốp nhẹ và thấm nước.',
        'The outdoor-fired clay pot does not break down in water, yet without glaze its wall stays slightly porous and absorbs water.')),
    wCase('w6', 'figurine', 'Tượng đất khô', 'Dried clay toy', 0,
      q('Giả sử một bức tượng đất sét hong khô trong nhà hai tuần cho cứng lại, chưa hề nung, đem ngâm nước qua đêm. Ra sao?',
        'Suppose a clay figurine air-dried indoors for two weeks until hard, never fired, is soaked overnight. What happens?'),
      q('Dù hong khô cứng trong nhà, đất chưa nung gặp nước vẫn hút nước trở lại và nhanh chóng mềm rã thành bùn.',
        'Even after drying hard indoors, unfired clay absorbs water again and soon breaks down into soft mud.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['burn', 'Có mùi khét lạ', 'Smells strongly burnt'],
      ['black', 'Đổi màu đen sẫm', 'Turns jet black'],
      ['knead', 'Vò lại vẫn dẻo cũ', 'Kneads back to clay']
    ], 2,
      q('Giả sử thợ gốm nhào đất sét với nước rồi cán mỏng thành tấm. Dấu nào cho thấy đây chỉ là biến đổi vật lí?',
        'Suppose a potter kneads clay with water and rolls it flat. Which clue shows this is only a physical change?'),
      q('Nhào và cán chỉ đổi hình dáng bên ngoài; vò lại vẫn ra đúng thứ đất sét dẻo ban đầu, không sinh chất mới.',
        'Kneading and rolling only alter shape; gathering it back gives the exact same soft clay with no new substance.')),
    sCase('s2', [
      ['solidWater', 'Ngâm không rã bùn', 'Stays whole in water'],
      ['ash', 'Ngoài có tro bám', 'Ash sticks outside'],
      ['warm', 'Sờ còn hơi ấm tay', 'Still feels warm']
    ], 0,
      q('Giả sử thợ lấy một mảnh đất từ lò ra để kiểm tra xem mẻ nung đã đạt thành gốm chưa. Dấu nào đáng tin nhất?',
        'Suppose a potter pulls a test shard from the kiln to check if firing succeeded. Which clue is most reliable?'),
      q('Tro bám có thể lau sạch, còn ấm rồi sẽ nguội; chỉ khi ngâm nước mà mảnh thử không rã bùn mới tỏ ra đã thành gốm.',
        'Ash wipes off and warmth fades; only staying whole in water shows the clay has truly changed into pottery.')),
    sCase('s3', [
      ['uneven', 'Chỗ mỏng co trước', 'Thin wall shrinks first'],
      ['heavy', 'Chỗ dày tự gãy', 'Thick wall snaps itself'],
      ['swell', 'Đất nở to khi khô', 'Clay swells as it dries']
    ], 0,
      q('Giả sử lúc nặn, thành bình dày cộm mà đáy lại rất mỏng; khi khô, chỗ nối bị nứt. Dấu này nói lên điều gì?',
        'Suppose a vase has a very thick wall joined to a thin base, and the joint cracks while drying. What does this show?'),
      q('Khi khô, đất sét co lại. Chỗ mỏng mất nước và co trước chỗ dày nên kéo căng, làm nứt ngay chỗ nối.',
        'Clay shrinks as it dries. The thin base dries and shrinks before the thick wall, pulling the joint into a crack.')),
    sCase('s4', [
      ['smoke', 'Khói nhuộm đỏ gốm', 'Smoke dyes clay red'],
      ['gentle', 'Ẩm sót thoát ra êm', 'Leftover damp leaves'],
      ['softFirst', 'Đất mềm rồi cứng', 'Clay softens first']
    ], 1,
      q('Giả sử lò đã xếp đồ khô, thợ đốt lửa nhỏ liu riu lúc đầu rồi mới tăng nhiệt dần. Vì sao phải tăng lửa từ từ?',
        'Suppose a kiln holds dried pieces and the potter starts with a gentle fire before raising heat. Why heat up slowly?'),
      q('Đồ nhìn khô vẫn còn chút hơi ẩm bên trong. Tăng nhiệt từ từ giúp phần ẩm sót đó bay hơi thoát ra êm.',
        'Even dry-looking clay still holds traces of damp. Raising heat slowly lets that leftover moisture escape gently.')),
    sCase('s5', [
      ['cool', 'Áp má thấy mát lạnh', 'Feels cool on cheek'],
      ['dry', 'Áp má hết thấy mát', 'No longer feels cool'],
      ['skin', 'Mặt ngoài vừa se', 'Only outside skinned']
    ], 1,
      q('Giả sử trước khi xếp đồ mộc vào lò, thợ áp nhẹ từng chiếc bát vào má. Dấu nào cho thấy bát đã khô hẳn?',
        'Suppose before loading the kiln, the potter touches each unfired bowl lightly to their cheek. Which clue means it is fully dry?'),
      q('Đồ còn ẩm sẽ bay hơi nhẹ nên áp vào da thấy mát; khi áp vào má không còn thấy mát mới là đã khô hẳn.',
        'Damp clay still evaporates slightly and feels cool against skin; when it no longer feels cool, it is truly dry.')),
    sCase('s6', [
      ['lowFire', 'Lò thiếu lửa nóng', 'Kiln was too cool'],
      ['noWater', 'Đất thiếu nước nhào', 'Clay lacked water'],
      ['tooHot', 'Lò nóng quá mức', 'Kiln got too hot']
    ], 2,
      q('Giả sử mẻ đồ vừa ra lò có vài chiếc cốc bị oằn xuống, chảy méo hẳn dáng. Dấu này nói lên điều gì?',
        'Suppose a batch comes out of the kiln with several cups slumped and badly warped. What does this clue tell you?'),
      q('Khi nhiệt độ lò vượt quá mức chịu của đất sét, đồ gốm bắt đầu mềm chảy và mất hình dáng ban đầu.',
        'When kiln heat goes beyond what that clay can take, the pottery softens, slumps, and loses its shape.'))
  ];

  var GAMES = [
    {
      id: 'soak', task: 'c8gm-t1',
      name: q('Ngâm nước thì sao?', 'Soak in water: what happens?'),
      rule: q('Mọi vật dưới đây đều là giả sử. Đọc cách làm từng vật rồi đoán xem ngâm nước qua đêm sẽ rã thành bùn, thấm nước nhưng còn nguyên hay gần như không thấm.',
        'All objects below are made up. Read how each was made, then guess if soaking overnight turns it to mud, lets water soak in while staying solid, or barely lets water in.'),
      cases: SOAK
    },
    {
      id: 'sign', task: 'c8gm-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng tình huống giả sử khi làm gốm rồi chọn một trong ba ý A, B, C giải thích đúng dấu hiệu đó.',
        'Read each made-up pottery situation and pick A, B, or C to match what the clue tells you.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawSoak(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="8" width="184" height="164" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    /* Left: object before soaking */
    s += soakObject(100, 96, c.kind, 1);
    s += path('M200,12 V172', '#cbd5e1', 2);

    /* Right: before vs after soaking */
    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'mud' : c.answer === 1 ? 'soak' : 'seal';
      s += '<g class="found" data-state="' + st + '">';
      s += tub(224, 58, 152, 98, c.answer === 0 ? MUD_WATER : WATER);
      if (c.answer === 0) {
        s += mudPile(300, 108, 108, 42);
      } else if (c.answer === 1) {
        s += soakObject(300, 114, c.kind, 0.72) +
          dot(284, 104, 3.5, BLUE) + dot(300, 114, 3.5, BLUE) + dot(314, 106, 3.5, BLUE) +
          dot(292, 126, 3.5, BLUE) + dot(308, 124, 3.5, BLUE);
      } else {
        s += soakObject(300, 114, c.kind, 0.72) +
          path('M244,96 Q256,88 264,96', SURF, 2.4, ' stroke-linecap="round"') +
          path('M356,96 Q344,88 336,96', SURF, 2.4, ' stroke-linecap="round"') +
          dot(248, 116, 3.5, SURF) + dot(352, 116, 3.5, SURF);
      }
      s += '</g>';
    }

    /* Bottom captions cleanly below y = 172 */
    s += KL.svg.t(100, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, 'Ngâm qua đêm?', 'Soak overnight?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SOAK_SHORT[c.answer];
      var rCol = c.answer === 0 ? MUD : c.answer === 1 ? BLUE : GREEN;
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

  function draw(c, done) { return c.game === 'soak' ? drawSoak(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-pottery-w', '.c8gm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8gm .wk-seg{flex-wrap:wrap}.c8gm .wk-seg button{min-height:46px;min-width:48px}.c8gm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8gm'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'soak' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SOAK: SOAK, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, pot: pot, cup: cup,
      flame: flame, kiln: kiln, steam: steam, tub: tub, mudPile: mudPile,
      sun: sun, cloud: cloud, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-pottery/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
