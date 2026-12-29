/* Widget for c8-do-paper: (1) how a handmade do-paper sheet ages when one factor changes
 * compared with a standard sheet (lasts longer, same lifespan, or turns brittle faster);
 * (2) what six everyday papermaking clues tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. All test
 * sheets and situations are made up (giả sử). Pure SVG drawing helpers are exported on
 * mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|L|mL|mm|cm|m|%|°C|phút|giờ|ngày|tuần|tháng|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|L|mL|mm|cm|m|%|°C|minutes?|hours?|days?|weeks?|months?|years?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', WATER = '#bae6fd', LIME_W = '#dbeafe', VAT_W = '#e0f2fe',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    PURPLE = '#7c3aed', BARK = '#854d0e', DARK_BARK = '#451a03',
    PAPER = '#fefce8', OLD_PAPER = '#fde68a', FIBRE = '#ca8a04', BINDER = '#b45309',
    WOOD = '#92400e', POT_BG = '#475569';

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
  function sheet(x, y, w, h, fill, stroke) {
    var f = fill || PAPER, st = stroke || LINE;
    return rect(x, y, w, h, f, st, 2.2, 5) +
      path('M' + r1(x + 12) + ',' + r1(y + h * 0.28) + ' Q' + r1(x + w * 0.5) + ',' + r1(y + h * 0.2) + ' ' + r1(x + w - 12) + ',' + r1(y + h * 0.34), '#d97706', 1.6, ' stroke-linecap="round"') +
      path('M' + r1(x + 14) + ',' + r1(y + h * 0.62) + ' Q' + r1(x + w * 0.48) + ',' + r1(y + h * 0.72) + ' ' + r1(x + w - 14) + ',' + r1(y + h * 0.56), '#ca8a04', 1.6, ' stroke-linecap="round"') +
      path('M' + r1(x + w * 0.3) + ',' + r1(y + 12) + ' Q' + r1(x + w * 0.45) + ',' + r1(y + h * 0.5) + ' ' + r1(x + w * 0.25) + ',' + r1(y + h - 12), '#a16207', 1.4, ' stroke-linecap="round"');
  }
  function brittleSheet(x, y, w, h) {
    return rect(x, y, w, h, OLD_PAPER, BINDER, 2.2, 5) +
      path('M' + r1(x + w * 0.58) + ',' + r1(y) + ' L' + r1(x + w * 0.48) + ',' + r1(y + h * 0.35) + ' L' + r1(x + w * 0.6) + ',' + r1(y + h * 0.62) + ' L' + r1(x + w * 0.44) + ',' + r1(y + h), RED, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
      path('M' + r1(x + 14) + ',' + r1(y + 24) + ' L' + r1(x + 28) + ',' + r1(y + 20) + ' M' + r1(x + 18) + ',' + r1(y + 52) + ' L' + r1(x + 34) + ',' + r1(y + 58) + ' M' + r1(x + w - 28) + ',' + r1(y + 42) + ' L' + r1(x + w - 12) + ',' + r1(y + 38), BINDER, 2, ' stroke-linecap="round"');
  }
  function boilPot(cx, y, w, h, liquidFill) {
    var hw = w / 2;
    return rect(cx - hw, y + 10, w, h - 10, POT_BG, INK, 2.2, 10) +
      rect(cx - hw + 6, y + 18, w - 12, h - 26, liquidFill || LIME_W, null, 0, 6) +
      rect(cx - hw - 6, y + 6, w + 12, 8, '#64748b', INK, 2, 3) +
      path('M' + r1(cx - hw - 8) + ',' + r1(y + 26) + ' Q' + r1(cx - hw - 16) + ',' + r1(y + 34) + ' ' + r1(cx - hw - 8) + ',' + r1(y + 42), INK, 2.5, ' stroke-linecap="round"') +
      path('M' + r1(cx + hw + 8) + ',' + r1(y + 26) + ' Q' + r1(cx + hw + 16) + ',' + r1(y + 34) + ' ' + r1(cx + hw + 8) + ',' + r1(y + 42), INK, 2.5, ' stroke-linecap="round"');
  }
  function flame(cx, y, s) {
    var r = s || 12;
    return '<path d="M' + r1(cx) + ',' + r1(y - r * 1.3) +
      ' Q' + r1(cx + r) + ',' + r1(y - r * 0.2) + ' ' + r1(cx + r * 0.65) + ',' + r1(y + r * 0.6) +
      ' Q' + r1(cx) + ',' + r1(y + r) + ' ' + r1(cx - r * 0.65) + ',' + r1(y + r * 0.6) +
      ' Q' + r1(cx - r) + ',' + r1(y - r * 0.2) + ' ' + r1(cx) + ',' + r1(y - r * 1.3) + ' Z" fill="' + ORANGE + '" stroke="' + RED + '" stroke-width="1.8"/>' +
      '<path d="M' + r1(cx) + ',' + r1(y - r * 0.45) +
      ' Q' + r1(cx + r * 0.4) + ',' + r1(y + r * 0.1) + ' ' + r1(cx) + ',' + r1(y + r * 0.5) +
      ' Q' + r1(cx - r * 0.4) + ',' + r1(y + r * 0.1) + ' ' + r1(cx) + ',' + r1(y - r * 0.45) + ' Z" fill="#fde047"/>';
  }
  function tub(x, y, w, h, waterFill) {
    return rect(x, y, w, h, '#e2e8f0', LINE, 2.2, 8) +
      rect(x + 5, y + 16, w - 10, h - 22, waterFill || WATER, null, 0, 5) +
      path('M' + r1(x + 5) + ',' + r1(y + 16) + ' H' + r1(x + w - 5), SURF, 2.4);
  }
  function litmus(x, y, w, h, bottomColor) {
    var mid = Math.round(h * 0.52);
    return rect(x, y, w, mid, '#ddd6fe', PURPLE, 1.8, 3) +
      rect(x, y + mid - 2, w, h - mid + 2, bottomColor || BLUE, LINE, 1.8, 3);
  }
  function screenFrame(x, y, w, h) {
    var s = rect(x, y, w, h, '#fef3c7', WOOD, 3, 4);
    for (var i = 1; i <= 4; i++) {
      var lx = r1(x + w * i / 5);
      s += path('M' + lx + ',' + r1(y + 3) + ' V' + r1(y + h - 3), '#d97706', 1.4);
    }
    for (var j = 1; j <= 2; j++) {
      var ly = r1(y + h * j / 3);
      s += path('M' + r1(x + 3) + ',' + ly + ' H' + r1(x + w - 3), '#d97706', 1.4);
    }
    return s;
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
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function ageCasePic(kind) {
    if (kind === 'cleanBinder') {
      return tub(30, 56, 140, 86, WATER) +
        path('M54,96 Q100,82 146,98', FIBRE, 3.2, ' stroke-linecap="round"') +
        path('M58,116 Q102,126 142,110', FIBRE, 3.2, ' stroke-linecap="round"') +
        dot(72, 42, 4.5, SURF) + dot(100, 34, 4.5, SURF) + dot(128, 42, 4.5, SURF);
    }
    if (kind === 'harshLye') {
      return boilPot(100, 38, 114, 96, '#fee2e2') +
        path('M68,84 L82,76 M92,98 L108,92 M114,76 L128,84 M78,108 L94,114 M112,110 L126,104', BINDER, 3, ' stroke-linecap="round"') +
        flame(100, 146, 10);
    }
    if (kind === 'acidBox') {
      return rect(34, 48, 132, 98, '#fed7aa', RED, 2.5, 8) +
        rect(54, 68, 92, 58, PAPER, LINE, 2, 4) +
        dot(48, 60, 4.5, RED) + dot(152, 60, 4.5, RED) + dot(48, 134, 4.5, RED) + dot(152, 134, 4.5, RED);
    }
    if (kind === 'rename') {
      return rect(40, 36, 120, 118, '#e0f2fe', BLUE, 2.2, 8) +
        rect(58, 56, 84, 34, '#ffffff', LINE, 1.8, 4) +
        path('M70,73 H130', BLUE, 3, ' stroke-linecap="round"') +
        path('M136,126 L154,108', AMBER, 4.5, ' stroke-linecap="round"');
    }
    if (kind === 'cutRound') {
      return dot(100, 94, 52, PAPER, LINE) +
        path('M68,80 Q100,68 132,82', FIBRE, 2, ' stroke-linecap="round"') +
        path('M68,108 Q100,120 132,106', FIBRE, 2, ' stroke-linecap="round"') +
        path('M144,44 L166,64 M166,44 L144,64', SLATE, 3, ' stroke-linecap="round"');
    }
    /* longerFibres */
    return rect(36, 40, 128, 110, PAPER, LINE, 2.2, 6) +
      path('M44,62 Q100,46 156,66', FIBRE, 3.2, ' stroke-linecap="round"') +
      path('M44,94 Q100,112 156,90', AMBER, 3.2, ' stroke-linecap="round"') +
      path('M44,126 Q100,114 156,130', BINDER, 3.2, ' stroke-linecap="round"') +
      path('M64,48 Q84,96 66,142', FIBRE, 2.4, ' stroke-linecap="round"') +
      path('M132,48 Q112,96 134,142', AMBER, 2.4, ' stroke-linecap="round"');
  }

  /* Every miniIcon stays strictly inside x in [48, 80] and y in [yc - 16, yc + 16] */
  function miniIcon(cx, cy, kind) {
    if (kind === 'pound') {
      return rect(cx - 12, cy + 4, 24, 10, '#cbd5e1', LINE, 1.8, 3) +
        rect(cx - 4, cy - 14, 8, 18, WOOD, INK, 1.8, 3);
    }
    if (kind === 'dry') {
      return rect(cx - 12, cy - 8, 24, 18, PAPER, LINE, 1.8, 3) +
        path('M' + (cx - 5) + ',' + (cy - 10) + ' V' + (cy - 15) + ' M' + (cx + 5) + ',' + (cy - 10) + ' V' + (cy - 15), SURF, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'cook') {
      return rect(cx - 12, cy - 6, 24, 14, POT_BG, INK, 1.8, 4) +
        flame(cx, cy + 10, 5) +
        path('M' + (cx - 5) + ',' + (cy - 10) + ' V' + (cy - 15) + ' M' + (cx + 5) + ',' + (cy - 10) + ' V' + (cy - 15), BLUE, 2, ' stroke-linecap="round"');
    }
    if (kind === 'base') {
      return litmus(cx - 5, cy - 14, 10, 28, BLUE);
    }
    if (kind === 'acid') {
      return litmus(cx - 5, cy - 14, 10, 28, RED);
    }
    if (kind === 'clean') {
      return litmus(cx - 5, cy - 14, 10, 28, PURPLE);
    }
    if (kind === 'weave') {
      return rect(cx - 13, cy - 12, 26, 24, PAPER, LINE, 1.8, 3) +
        path('M' + (cx - 9) + ',' + (cy - 6) + ' L' + (cx + 9) + ',' + (cy + 6) + ' M' + (cx - 9) + ',' + (cy + 6) + ' L' + (cx + 9) + ',' + (cy - 6), FIBRE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'heavy') {
      return rect(cx - 12, cy - 10, 24, 16, WOOD, INK, 1.8, 2) +
        path('M' + cx + ',' + (cy + 7) + ' V' + (cy + 14), INK, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'waterproof') {
      return rect(cx - 12, cy + 2, 24, 10, PAPER, LINE, 1.8, 2) +
        dot(cx - 5, cy - 7, 4, SURF) + dot(cx + 6, cy - 9, 4, SURF);
    }
    if (kind === 'lime') {
      return rect(cx - 13, cy - 11, 26, 22, PAPER, LINE, 1.8, 3) +
        dot(cx - 5, cy - 2, 3, '#cbd5e1', SLATE) + dot(cx + 5, cy + 4, 3, '#cbd5e1', SLATE);
    }
    if (kind === 'bark') {
      return rect(cx - 13, cy - 11, 26, 22, PAPER, LINE, 1.8, 3) +
        dot(cx - 5, cy - 3, 3.2, DARK_BARK) + dot(cx + 5, cy + 4, 3.2, DARK_BARK) + dot(cx + 3, cy - 5, 2.5, BARK);
    }
    if (kind === 'mucilage') {
      return dot(cx, cy + 2, 11, '#fef08a', AMBER) +
        dot(cx - 3, cy - 2, 3, '#ffffff');
    }
    if (kind === 'dissolve') {
      return rect(cx - 13, cy - 10, 26, 20, WATER, SURF, 1.8, 4) +
        dot(cx - 4, cy, 2, BLUE) + dot(cx + 4, cy + 2, 2, BLUE);
    }
    if (kind === 'float') {
      return rect(cx - 13, cy - 10, 26, 20, VAT_W, SURF, 1.8, 4) +
        path('M' + (cx - 9) + ',' + (cy - 4) + ' H' + (cx + 9) + ' M' + (cx - 9) + ',' + (cy + 4) + ' H' + (cx + 9), FIBRE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'cool') {
      return dot(cx, cy, 11, WATER, SURF) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6) + ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 6), BLUE, 2, ' stroke-linecap="round"');
    }
    if (kind === 'acidLeft') {
      return litmus(cx - 5, cy - 14, 10, 28, '#fca5a5');
    }
    if (kind === 'noFibre') {
      return rect(cx - 12, cy - 10, 24, 20, '#ffffff', SLATE, 1.8, 3) + crossMark(cx, cy, 6);
    }
    /* limeLeft */
    return litmus(cx - 5, cy - 14, 10, 28, '#60a5fa');
  }

  /* ---------- Game 1: How will the paper age? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var AGE_OPTS = [
    q('Bền hơn tờ chuẩn', 'Lasts longer'),
    q('Vẫn bền như cũ', 'Same lifespan'),
    q('Mau giòn hơn', 'Turns brittle faster')
  ];
  var AGE_SHORT = [
    q('Bền hơn', 'Lasts longer'),
    q('Vẫn như cũ', 'Same lifespan'),
    q('Mau giòn hơn', 'Brittle fast')
  ];
  function aCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'age', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: AGE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var AGE = [
    aCase('a1', 'cleanBinder', 'Ít chất gắn', 'Less binder', 0,
      q('Giả sử tờ thử làm từ mẻ bột được xả sạch chất gắn hơn tờ chuẩn, mọi thứ khác giữ nguyên. Để lâu sẽ ra sao?',
        'Suppose a test sheet comes from pulp rinsed cleaner of dissolved binders than the standard sheet, all else equal. How will it age?'),
      q('Càng ít chất gắn lignin còn sót lại, tờ giấy càng ít ngả vàng và giữ được độ dai lâu hơn.',
        'With less leftover lignin binder, the sheet yellows less and stays tough longer.')),
    aCase('a2', 'harshLye', 'Xút quá đặc', 'Strong lye', 2,
      q('Giả sử mẻ vỏ bị nấu bằng xút rất đặc khiến sợi đứt vụn đi, các điều kiện khác như tờ chuẩn. Giấy để lâu sẽ ra sao?',
        'Suppose the bark was cooked in very strong lye so fibres broke into short bits, all else matching the standard sheet. How will it age?'),
      q('Sợi bị đứt ngắn vụn không đan móc chắc vào nhau nên tờ giấy nhanh yếu và mau giòn hơn.',
        'Short broken fibres cannot interlace tightly, so the sheet weakens and turns brittle faster.')),
    aCase('a3', 'acidBox', 'Hộp có acid', 'Acidic box', 2,
      q('Giả sử tờ giấy chuẩn được cất lâu năm trong một chiếc hộp giấy có chứa acid, mọi điều kiện khác như cũ. Giấy sẽ ra sao?',
        'Suppose the standard sheet is kept for years inside a paper box containing acid, all else unchanged. How will it age?'),
      q('Acid từ hộp thấm sang giấy, gặp hơi ẩm sẽ cắt ngắn dần chuỗi sợi nên giấy mau giòn hơn.',
        'Acid moves from the box into the sheet; with moisture it shortens the fibre chains, making paper brittle faster.')),
    aCase('a4', 'rename', 'Đổi tên bìa', 'New label', 1,
      q('Giả sử giữ nguyên chất giấy và cách cất như tờ chuẩn, chỉ đổi tên người viết ghi trên bìa tập. Giấy để lâu sẽ ra sao?',
        'Suppose paper and storage match the standard sheet, changing only the writer’s name on the cover. How will it age?'),
      q('Đổi tên ghi ngoài bìa không làm thay đổi sợi giấy, độ acid hay độ ẩm nên giấy vẫn bền như cũ.',
        'Changing the name on the cover alters neither the fibres, acidity, nor moisture, so the paper lasts the same.')),
    aCase('a5', 'cutRound', 'Cắt hình tròn', 'Cut round', 1,
      q('Giả sử cắt tờ giấy chuẩn từ hình chữ nhật thành hình tròn, cất ở cùng một nơi. Tờ giấy để lâu sẽ ra sao?',
        'Suppose the standard sheet is cut from a rectangle into a circle and stored in the same spot. How will it age?'),
      q('Cắt hình chỉ đổi dáng bên ngoài, chất giấy và điều kiện cất giữ không đổi nên tờ giấy vẫn bền như cũ.',
        'Cutting only alters the outline while paper quality and storage stay the same, so lifespan is unchanged.')),
    aCase('a6', 'longerFibres', 'Sợi dài hơn', 'Long fibres', 0,
      q('Giả sử tờ thử làm từ loại vỏ có sợi dài hơn tờ chuẩn, độ sạch và cách cất giữ như nhau. Giấy để lâu sẽ ra sao?',
        'Suppose a test sheet uses bark with longer fibres than the standard sheet, with the same cleanliness and storage. How will it age?'),
      q('Sợi dài hơn đan chéo và bám chặt vào nhau hơn, giúp tờ giấy dai và bền lâu hơn.',
        'Longer fibres cross and cling together more securely, helping the sheet stay tough and last longer.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['pound', 'Giã bột cho tơi', 'Pounding pulp loose'],
      ['dry', 'Ép nước, phơi khô', 'Pressing and drying'],
      ['cook', 'Nấu với nước vôi', 'Cooking in lime']
    ], 2,
      q('Giả sử con quan sát thợ làm giấy qua ba bước dưới đây. Bước nào là biến đổi hoá học?',
        'Suppose you watch a papermaker carry out these three steps. Which step is a chemical change?'),
      q('Giã chỉ làm tơi sợi, còn ép phơi chỉ làm bay nước. Chỉ bước nấu với nước vôi mới làm chất cũ biến đổi.',
        'Pounding loosens fibres and drying removes water. Only cooking in limewater turns substances into new ones.')),
    sCase('s2', [
      ['base', 'Nước có tính base', 'Water is alkaline'],
      ['acid', 'Nước có tính acid', 'Water is acidic'],
      ['clean', 'Nước đã trung tính', 'Water is neutral']
    ], 0,
      q('Giả sử thợ dùng kẹp nhúng mẩu quỳ tím vào chậu nước ngâm vỏ có vôi, giấy hoá xanh. Dấu này báo gì?',
        'Suppose a worker uses tongs to dip purple litmus into lime soaking water and it turns blue. What does this show?'),
      q('Giấy quỳ tím gặp dung dịch có tính base thì chuyển sang màu xanh.',
        'Purple litmus paper turns blue when dipped into an alkaline solution.')),
    sCase('s3', [
      ['weave', 'Dai, khó xé rách', 'Tough to tear'],
      ['heavy', 'Nặng như tấm ván', 'Heavy like wood'],
      ['waterproof', 'Không thấm nước', 'Waterproof sheet']
    ], 0,
      q('Giả sử soi một tờ giấy dó trước ánh đèn, con thấy sợi mảnh đan chéo đủ hướng. Dấu này giúp giấy ra sao?',
        'Suppose you hold a sheet of do paper to the light and see fibres crossing every way. How does that help?'),
      q('Sợi dài đan chéo nhiều hướng bám giữ nhau chắc hơn, giúp tờ giấy dai và khó bị xé toạc.',
        'Long fibres crossing in all directions lock together well, making the sheet tough and hard to tear.')),
    sCase('s4', [
      ['lime', 'Hạt vôi trắng sót', 'Leftover white lime'],
      ['bark', 'Vỏ đen còn sót lại', 'Missed dark bark'],
      ['mucilage', 'Nhựa cây mò đông', 'Set mo mucilage']
    ], 1,
      q('Giả sử trên tờ giấy dó mới làm có vài đốm nâu đen nhỏ xíu. Các đốm nâu ấy thường từ đâu mà có?',
        'Suppose a freshly made sheet of do paper has tiny dark brown specks. Where do those specks usually come from?'),
      q('Lớp vỏ đen bên ngoài cây dó có màu sẫm; nếu nhặt chưa thật kĩ, vài mảnh nhỏ sẽ lẫn thành đốm nâu.',
        'The dark outer bark is deeply coloured; if any tiny bits are missed while picking, they appear as brown specks.')),
    sCase('s5', [
      ['dissolve', 'Cho sợi tan hết', 'To dissolve fibres'],
      ['float', 'Sợi trải đều bể', 'Spread fibres evenly'],
      ['cool', 'Làm nguội nước bể', 'To cool the vat']
    ], 1,
      q('Giả sử bể bột giấy để yên một lúc, thợ phải khuấy đều lại trước mỗi lần seo. Thợ làm vậy để làm gì?',
        'Suppose the pulp vat sits briefly and the worker stirs it well before each dip. Why stir the vat?'),
      q('Sợi không tan mà chỉ lơ lửng trong nước; khuấy đều giúp sợi phân bố khắp bể để tờ giấy dày đều.',
        'Fibres stay suspended rather than dissolving; stirring spreads them evenly so the lifted sheet has even thickness.')),
    sCase('s6', [
      ['acidLeft', 'Vỏ còn nhiều acid', 'Acid left in bark'],
      ['noFibre', 'Sợi đã tan mất hết', 'Fibres all dissolved'],
      ['limeLeft', 'Vẫn còn chút base', 'Some base remains']
    ], 2,
      q('Giả sử thợ dùng kẹp thử nước xả bằng mẩu quỳ tím, thấy quỳ vẫn hơi ngả xanh nhạt. Dấu này báo điều gì?',
        'Suppose a worker tests the rinse water with purple litmus using tongs and it still turns pale blue. What does this show?'),
      q('Quỳ còn ngả xanh nhạt cho biết trong nước xả vẫn còn sót một ít chất có tính base.',
        'Pale blue litmus shows that a small amount of alkaline substance still remains in the rinse water.'))
  ];

  var GAMES = [
    {
      id: 'age', task: 'c8dp-t1',
      name: q('Giấy để lâu sẽ ra sao?', 'How will the paper age?'),
      rule: q('Mọi tờ thử dưới đây đều là giả sử, chỉ đổi đúng một thứ so với tờ chuẩn. Con đoán xem tờ giấy sẽ bền hơn, vẫn bền như cũ hay mau giòn hơn.',
        'Every test sheet below is made up and changes just one thing from a standard sheet. Guess whether it lasts longer, stays the same, or turns brittle faster.'),
      cases: AGE
    },
    {
      id: 'sign', task: 'c8dp-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng tình huống giả sử khi làm giấy dó rồi chọn một trong ba ý A, B, C giải thích đúng dấu hiệu đó.',
        'Read each made-up papermaking situation and pick A, B, or C to match what the clue tells you.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawAge(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="8" width="184" height="164" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    /* Left: what changed compared with standard sheet */
    s += ageCasePic(c.kind);
    s += path('M200,12 V172', '#cbd5e1', 2);

    /* Right: before vs after ageing */
    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'longer' : c.answer === 1 ? 'same' : 'brittle';
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += sheet(246, 32, 108, 120, PAPER, GREEN) +
          dot(350, 44, 15, '#ffffff', GREEN) + checkMark(350, 44);
      } else if (c.answer === 1) {
        s += sheet(246, 32, 108, 120, PAPER, BLUE) +
          dot(350, 44, 15, '#ffffff', BLUE) +
          path('M342,40 H358 M342,48 H358', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += brittleSheet(246, 32, 108, 120) +
          dot(350, 44, 15, '#ffffff', RED) + crossMark(350, 44, 6);
      }
      s += '</g>';
    }

    /* Bottom captions strictly below y = 172 */
    s += KL.svg.t(100, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, 'Để lâu sao?', 'Years later?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = AGE_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'age' ? drawAge(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-do-paper-w', '.c8dp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8dp .wk-seg{flex-wrap:wrap}.c8dp .wk-seg button{min-height:46px;min-width:48px}.c8dp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8dp'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'age' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, AGE: AGE, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, sheet: sheet, brittleSheet: brittleSheet,
      boilPot: boilPot, flame: flame, tub: tub, litmus: litmus, screenFrame: screenFrame,
      sun: sun, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-do-paper/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
