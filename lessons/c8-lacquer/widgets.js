/* Widget for c8-lacquer: (1) how fast a traditional tree-lacquer coat hardens when one
 * factor changes compared with a standard board (faster, same speed, or slower);
 * (2) what six everyday lacquerware clues tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. All test
 * boards and setups in Game 1 are made up (giả sử); Game 2 presents real craft clues.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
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
    SURF = '#0284c7', WATER = '#bae6fd', MIST = '#e0f2fe', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c', PURPLE = '#7c3aed',
    WOOD = '#92400e', WOOD_LT = '#d97706', SAP = '#fef3c7', LACQ = '#78350f',
    LACQ_DARK = '#451a03', SHINE = '#fbbf24', PAPER = '#fefce8', POT_BG = '#475569';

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
  function board(x, y, w, h, coatFill, stroke) {
    return rect(x, y, w, h, coatFill || LACQ, stroke || INK, 2.2, 6) +
      path('M' + r1(x + 12) + ',' + r1(y + 14) + ' L' + r1(x + 28) + ',' + r1(y + 14), SHINE, 2.5, ' stroke-linecap="round"') +
      path('M' + r1(x + 12) + ',' + r1(y + 22) + ' L' + r1(x + 20) + ',' + r1(y + 22), SHINE, 2, ' stroke-linecap="round"');
  }
  function chamber(x, y, w, h, fill) {
    return rect(x, y, w, h, fill || MIST, LINE, 2.4, 8) +
      path('M' + r1(x + 10) + ',' + r1(y + h - 14) + ' H' + r1(x + w - 10), SURF, 2.2, ' stroke-linecap="round"');
  }
  function drop(cx, cy, r, fill, stroke) {
    return '<path d="M' + r1(cx) + ',' + r1(cy - r * 1.4) +
      ' Q' + r1(cx + r * 1.1) + ',' + r1(cy + r * 0.2) + ' ' + r1(cx) + ',' + r1(cy + r) +
      ' Q' + r1(cx - r * 1.1) + ',' + r1(cy + r * 0.2) + ' ' + r1(cx) + ',' + r1(cy - r * 1.4) +
      ' Z" fill="' + (fill || SURF) + '" stroke="' + (stroke || BLUE) + '" stroke-width="1.6"/>';
  }
  function thermo(x, y, h, level, color) {
    var fillH = Math.round(h * level);
    return rect(x - 5, y, 10, h, '#ffffff', LINE, 1.8, 5) +
      rect(x - 3, y + h - fillH, 6, fillH, color || RED, null, 0, 3) +
      dot(x, y + h + 5, 8, color || RED, LINE);
  }
  function jar(x, y, w, h, fill) {
    return rect(x + w * 0.16, y, w * 0.68, 12, '#cbd5e1', LINE, 2, 3) +
      rect(x, y + 12, w, h - 12, '#ffffff', LINE, 2.2, 8) +
      rect(x + 4, y + 26, w - 8, h - 30, fill || SAP, null, 0, 5);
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
  function flame(cx, y, s) {
    var r = s || 10;
    return '<path d="M' + r1(cx) + ',' + r1(y - r * 1.3) +
      ' Q' + r1(cx + r) + ',' + r1(y - r * 0.2) + ' ' + r1(cx + r * 0.65) + ',' + r1(y + r * 0.6) +
      ' Q' + r1(cx) + ',' + r1(y + r) + ' ' + r1(cx - r * 0.65) + ',' + r1(y + r * 0.6) +
      ' Q' + r1(cx - r) + ',' + r1(y - r * 0.2) + ' ' + r1(cx) + ',' + r1(y - r * 1.3) +
      ' Z" fill="' + ORANGE + '" stroke="' + RED + '" stroke-width="1.8"/>' +
      '<path d="M' + r1(cx) + ',' + r1(y - r * 0.45) +
      ' Q' + r1(cx + r * 0.4) + ',' + r1(y + r * 0.1) + ' ' + r1(cx) + ',' + r1(y + r * 0.5) +
      ' Q' + r1(cx - r * 0.4) + ',' + r1(y + r * 0.1) + ' ' + r1(cx) + ',' + r1(y - r * 0.45) + ' Z" fill="#fde047"/>';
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
    if (kind === 'warmDamp') {
      return chamber(26, 36, 118, 114, MIST) +
        board(50, 60, 70, 64, LACQ, INK) +
        drop(42, 54, 5, SURF, BLUE) + drop(128, 54, 5, SURF, BLUE) +
        thermo(164, 48, 86, 0.72, ORANGE);
    }
    if (kind === 'boiledSap') {
      return rect(44, 44, 112, 82, POT_BG, INK, 2.2, 10) +
        rect(52, 54, 96, 62, LACQ, null, 0, 6) +
        dot(82, 74, 5, SHINE) + dot(104, 68, 4, SHINE) + dot(122, 82, 5, SHINE) +
        flame(82, 146, 9) + flame(118, 146, 9);
    }
    if (kind === 'vacuum') {
      return chamber(36, 36, 128, 112, '#f8fafc') +
        board(66, 60, 68, 62, LACQ, INK) +
        KL.svg.arrow(138, 92, 180, 92, RED, 4.5) +
        dot(154, 58, 3.5, SLATE) + dot(172, 122, 3.5, SLATE);
    }
    if (kind === 'lotus') {
      return board(38, 36, 124, 114, LACQ_DARK, INK) +
        '<path d="M100,60 Q114,82 100,104 Q86,82 100,60 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="1.8"/>' +
        '<path d="M100,104 Q124,94 128,74 Q112,78 100,104 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="1.8"/>' +
        '<path d="M100,104 Q76,94 72,74 Q88,78 100,104 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="1.8"/>' +
        path('M76,120 Q100,128 124,120', GREEN, 3, ' stroke-linecap="round"');
    }
    if (kind === 'turnWall') {
      return chamber(26, 34, 148, 116, MIST) +
        board(66, 56, 68, 66, LACQ, INK) +
        path('M58,46 A48,48 0 0 1 142,46', BLUE, 3, ' stroke-linecap="round"') +
        path('M134,42 L144,46 L138,56', BLUE, 3, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    /* thinnerCoat */
    return rect(34, 108, 132, 36, WOOD_LT, WOOD, 2.2, 6) +
      rect(34, 96, 132, 12, LACQ, INK, 2, 3) +
      KL.svg.arrow(72, 46, 72, 86, SURF, 4) +
      KL.svg.arrow(100, 46, 100, 86, SURF, 4) +
      KL.svg.arrow(128, 46, 128, 86, SURF, 4);
  }

  /* Every miniIcon stays strictly inside x in [48, 80] and y in [yc - 16, yc + 16] */
  function miniIcon(cx, cy, kind) {
    if (kind === 'dust') {
      return rect(cx - 12, cy - 8, 24, 18, SAP, LINE, 1.8, 3) +
        dot(cx - 5, cy - 11, 2.5, SLATE) + dot(cx + 4, cy - 12, 2.5, SLATE) + dot(cx, cy - 3, 2, SLATE);
    }
    if (kind === 'cool') {
      return dot(cx, cy, 11, WATER, SURF) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6) + ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 6), BLUE, 2, ' stroke-linecap="round"');
    }
    if (kind === 'chem') {
      return dot(cx - 6, cy + 2, 7, SAP, AMBER) + dot(cx + 6, cy + 2, 7, LACQ, INK) +
        path('M' + (cx - 2) + ',' + (cy - 10) + ' L' + (cx + 4) + ',' + (cy - 10), RED, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'sand') {
      return rect(cx - 13, cy + 2, 26, 10, LACQ, INK, 1.8, 3) +
        rect(cx - 8, cy - 10, 16, 10, '#e2e8f0', LINE, 1.8, 3) +
        dot(cx + 10, cy - 8, 3, SURF);
    }
    if (kind === 'cure') {
      return chamber(cx - 12, cy - 12, 24, 24, MIST) +
        rect(cx - 6, cy - 6, 12, 10, LACQ, INK, 1.5, 2);
    }
    if (kind === 'darken') {
      return dot(cx - 5, cy, 8, SAP, LINE) + dot(cx + 5, cy, 8, LACQ, INK);
    }
    if (kind === 'thick') {
      return rect(cx - 13, cy + 4, 26, 8, WOOD_LT, WOOD, 1.6, 2) +
        rect(cx - 13, cy - 10, 26, 14, LACQ, INK, 1.8, 2);
    }
    if (kind === 'thin') {
      return rect(cx - 13, cy + 2, 26, 10, WOOD_LT, WOOD, 1.6, 2) +
        rect(cx - 13, cy - 3, 26, 5, LACQ, INK, 1.6, 2);
    }
    if (kind === 'water') {
      return rect(cx - 12, cy + 3, 24, 9, LACQ, INK, 1.6, 2) +
        drop(cx - 5, cy - 7, 4, SURF, BLUE) + drop(cx + 6, cy - 7, 4, SURF, BLUE);
    }
    if (kind === 'wet') {
      return rect(cx - 12, cy - 10, 24, 20, LACQ, INK, 1.8, 3) +
        dot(cx - 4, cy, 3.5, AMBER) + dot(cx + 5, cy + 2, 3.5, AMBER);
    }
    if (kind === 'cured') {
      return rect(cx - 12, cy - 10, 24, 20, '#ffffff', LINE, 1.8, 4) +
        path('M' + (cx - 6) + ',' + cy + ' L' + (cx - 1) + ',' + (cy + 5) + ' L' + (cx + 7) + ',' + (cy - 5), GREEN, 2.8, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'weak') {
      return rect(cx - 12, cy - 10, 24, 20, '#fee2e2', RED, 1.8, 4) +
        path('M' + (cx - 5) + ',' + (cy - 5) + ' L' + (cx + 5) + ',' + (cy + 5) + ' M' + (cx + 5) + ',' + (cy - 5) + ' L' + (cx - 5) + ',' + (cy + 5), RED, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'airOut') {
      return rect(cx - 12, cy - 10, 24, 20, '#e2e8f0', LINE, 1.8, 4) +
        path('M' + (cx - 6) + ',' + (cy - 4) + ' L' + (cx + 6) + ',' + (cy + 4) + ' M' + (cx + 6) + ',' + (cy - 4) + ' L' + (cx - 6) + ',' + (cy + 4), SLATE, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'damp') {
      return rect(cx - 12, cy - 11, 24, 22, MIST, BLUE, 1.8, 4) +
        drop(cx, cy + 1, 5, SURF, BLUE);
    }
    if (kind === 'hot') {
      return flame(cx, cy + 2, 9);
    }
    if (kind === 'shiny') {
      return rect(cx - 12, cy - 10, 24, 20, LACQ, INK, 1.8, 4) +
        path('M' + (cx - 6) + ',' + (cy - 4) + ' L' + (cx + 4) + ',' + (cy - 4) + ' M' + (cx - 6) + ',' + (cy + 2) + ' L' + (cx) + ',' + (cy + 2), SHINE, 2.4, ' stroke-linecap="round"');
    }
    /* seal */
    return rect(cx - 11, cy - 8, 22, 20, SAP, LINE, 1.8, 4) +
      path('M' + (cx - 11) + ',' + (cy - 2) + ' H' + (cx + 11), ORANGE, 3.2, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does the lacquer harden faster or slower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SPEED_OPTS = [
    q('Nhanh hơn tấm chuẩn', 'Faster than standard'),
    q('Vẫn cứng như cũ', 'Same speed'),
    q('Chậm hơn tấm chuẩn', 'Slower than standard')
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
  var SPEED = [
    spCase('sp1', 'warmDamp', 'Ấm 26 °C, ẩm', 'Warm 26 °C', 0,
      q('Giả sử buồng ủ vẫn đủ ẩm nhưng ấm lên 26 °C thay vì mát 18 °C như tấm chuẩn. Lớp sơn cứng thế nào?',
        'Suppose the room stays damp yet warms to 26 °C instead of a cool 18 °C like the standard board. How does it harden?'),
      q('Ấm vừa quanh 26 °C mà vẫn đủ ẩm giúp phản ứng làm cứng sơn diễn ra nhanh hơn khi trời mát 18 °C.',
        'Gentle 26 °C warmth with damp air speeds up the hardening reaction compared with a cool 18 °C.')),
    spCase('sp2', 'boiledSap', 'Sơn đun sôi', 'Boiled sap', 2,
      q('Giả sử nhựa sơn đã bị đun sôi lâu làm hỏng enzyme rồi mới quét lên tấm vóc, các điều kiện ủ khác như tấm chuẩn. Lớp sơn cứng thế nào?',
        'Suppose the sap was boiled a long time, damaging its enzyme, before brushing on, all else matching the standard board. How does it harden?'),
      q('Đun sôi lâu làm hỏng enzyme. Mất chất xúc tác thì lớp sơn cứng chậm đi rất nhiều.',
        'Long boiling ruins the enzyme. Without its catalyst the coat hardens far more slowly.')),
    spCase('sp3', 'vacuum', 'Ít không khí', 'Almost no air', 2,
      q('Giả sử tấm thử đặt trong hộp vẫn ẩm và mát 18 °C nhưng đã hút gần hết không khí ra ngoài. Lớp sơn cứng thế nào?',
        'Suppose the test board sits in a damp 18 °C box with almost all air pumped out. How does it harden?'),
      q('Không khí trong hộp quá ít khiến phản ứng làm cứng thiếu chất cần thiết nên diễn ra chậm hẳn lại.',
        'With almost no air left in the box, the hardening reaction lacks needed gas and runs much more slowly.')),
    spCase('sp4', 'lotus', 'Vẽ hoa sen', 'Lotus motif', 1,
      q('Giả sử trên tấm vóc vẽ hình hoa sen thay cho hình cá chép, cùng độ dày sơn và cùng buồng ủ chuẩn. Lớp sơn cứng thế nào?',
        'Suppose the board shows a lotus instead of a carp, with the same coat thickness and standard room. How does it harden?'),
      q('Hình vẽ khác nhau không làm thay đổi lớp sơn hay điều kiện buồng ủ nên tốc độ cứng vẫn thế.',
        'Changing the picture motif does not alter the lacquer or curing room, so hardening speed stays the same.')),
    spCase('sp5', 'turnWall', 'Xoay mặt tấm', 'Turned board', 1,
      q('Giả sử xoay tấm vóc quay mặt sang bức tường khác trong cùng một buồng ủ chuẩn, mọi thứ giữ nguyên. Lớp sơn cứng thế nào?',
        'Suppose the board is turned to face another wall inside the same standard room, all else equal. How does it harden?'),
      q('Trong cùng một buồng ủ thì độ ẩm, nhiệt độ và không khí quanh tấm vóc vẫn như cũ nên tốc độ cứng không đổi.',
        'Inside the same room, humidity, warmth, and air around the board stay unchanged, so hardening speed is the same.')),
    spCase('sp6', 'thinCoat', 'Lớp mỏng hơn', 'Thinner coat', 0,
      q('Giả sử thợ quét lớp sơn ta mỏng hơn tấm chuẩn rồi đặt vào cùng buồng ủ. Lớp sơn cứng thế nào?',
        'Suppose the maker brushes a thinner coat than the standard board in the same curing room. How does it harden?'),
      q('Lớp sơn mỏng hơn giúp không khí thấm đều vào sát đáy lớp sơn nên cả lớp cứng nhanh hơn.',
        'A thinner coat lets air reach the bottom of the layer evenly, so the whole coat hardens faster.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['dust', 'Bụi đen bám mặt', 'Dark dust on top'],
      ['cool', 'Nhựa nguội sẫm', 'Cooling darkens it'],
      ['chem', 'Đã có chất mới', 'New substance made']
    ], 2,
      q('Nhựa sơn ta mới lấy từ cây có màu trắng đục, nhưng để ngoài không khí một lát thì sẫm nâu dần. Dấu này báo gì?',
        'Fresh lacquer sap from the tree is milky white, yet soon turns dark brown in air. What does this clue tell you?'),
      q('Màu chuyển hẳn từ trắng đục sang nâu sẫm khi gặp không khí cho thấy nhựa sơn đang biến đổi hoá học tạo chất mới.',
        'Shifting from milky white to dark brown in air shows the sap is undergoing a chemical change into a new substance.')),
    sCase('s2', [
      ['sand', 'Mài, dán vỏ trứng', 'Sand, inlay shell'],
      ['cure', 'Ủ cứng lớp sơn', 'Cure lacquer coat'],
      ['darken', 'Nhựa gặp khí nâu', 'Sap browns in air']
    ], 0,
      q('Trong ba công đoạn làm tranh sơn mài dưới đây, bước nào chỉ là biến đổi vật lí?',
        'Among these three lacquer painting steps, which one is only a physical change?'),
      q('Mài phẳng và dán vỏ trứng chỉ đổi hình dáng, vị trí chứ không tạo chất mới, còn ủ cứng và nhựa hoá nâu đều là biến đổi hoá học.',
        'Sanding smooth and inlaying eggshell change only shape and placement, whereas curing and browning in air are chemical changes.')),
    sCase('s3', [
      ['thick', 'Quét lớp quá dày', 'Too thick a coat'],
      ['thin', 'Quét lớp quá mỏng', 'Too thin a coat'],
      ['water', 'Mài phẳng có nước', 'Wet sanding step']
    ], 0,
      q('Một tấm sơn ta sau khi ủ bị nhăn nheo mặt trên, còn bên dưới vẫn mềm. Dấu này thường báo lỗi nào?',
        'After curing, a lacquer coat looks wrinkled on top while still soft underneath. Which mistake usually causes this?'),
      q('Quét quá dày khiến mặt ngoài cứng trước, còn bên trong lâu cứng nên co kéo làm mặt sơn bị nhăn.',
        'Brushing too thickly makes the top skin harden first while the inside stays soft, pulling the surface into wrinkles.')),
    sCase('s4', [
      ['wet', 'Lớp sơn còn ướt', 'Coat is still wet'],
      ['cured', 'Lớp sơn cứng hẳn', 'Coat fully cured'],
      ['weak', 'Cồn làm hỏng màu', 'Alcohol spoils it']
    ], 1,
      q('Thợ dùng khăn thấm cồn lau thử góc tấm vóc đã ủ, thấy khăn vẫn trắng nguyên, không dây màu sơn. Dấu này báo gì?',
        'A maker wipes the corner of a cured board with an alcohol cloth and the cloth stays clean with no colour. What does this show?'),
      q('Sơn ta sau khi cứng hẳn không còn bị cồn lau trôi, nên khăn sạch là dấu hiệu lớp sơn đã cứng.',
        'Fully cured tree lacquer does not wipe off in alcohol, so a clean cloth shows the coat has hardened.')),
    sCase('s5', [
      ['airOut', 'Chặn hết khí vào', 'Block all air out'],
      ['damp', 'Giữ ẩm ổn định', 'Keep damp steady'],
      ['hot', 'Đun nóng buồng ủ', 'Heat the room hot']
    ], 1,
      q('Buồng ủ sơn ta thường đóng cửa và che kín gió lùa, không để quạt gió thổi qua. Làm vậy nhằm mục đích gì?',
        'Lacquer curing rooms keep doors closed and drafts blocked, with no fans blowing through. What is the main reason?'),
      q('Gió lùa mạnh cuốn hơi nước tản nhanh ra ngoài. Che kín gió giúp giữ ẩm ổn định và đỡ bụi bám lên mặt sơn.',
        'Strong drafts carry moisture away quickly. Blocking drafts keeps humidity steady and keeps dust off the wet coat.')),
    sCase('s6', [
      ['cool', 'Giữ sơn thật lạnh', 'Keep the sap cold'],
      ['shiny', 'Làm sơn thêm bóng', 'Make lacquer shiny'],
      ['seal', 'Chắn khí làm màng', 'Stop air skinning']
    ], 2,
      q('Khi chưa dùng hết sơn ta trong hũ, thợ đặt tờ giấy dầu áp sát ngay mặt sơn trước khi đậy nắp. Cách đó để làm gì?',
        'When leftover lacquer stays in a jar, makers press oiled paper straight onto the surface before lidding it. Why do that?'),
      q('Tờ giấy áp sát ngăn không khí chạm mặt nhựa trong hũ, tránh tạo lớp màng cứng gây hao sơn.',
        'Paper pressed onto the surface keeps air away from the sap so a hard skin does not form and waste lacquer.'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8lq-t1',
      name: q('Lớp sơn cứng nhanh hay chậm?', 'Faster or slower hardening?'),
      rule: q('Mọi tấm thử đều là giả sử, chỉ đổi đúng một thứ so với tấm chuẩn (buồng ẩm, mát 18 °C, lớp vừa phải). Con đoán lớp sơn cứng nhanh hơn, vẫn thế hay chậm hơn.',
        'Every test board is made up and changes just one thing from a standard board (damp room, cool 18 °C, medium coat). Guess whether it hardens faster, the same, or slower.'),
      cases: SPEED
    },
    {
      id: 'sign', task: 'c8lq-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu trong nghề làm sơn ta rồi chọn một trong ba ý A, B, C giải thích đúng dấu hiệu đó.',
        'Read each clue from traditional lacquer craft and pick A, B, or C to match what it tells you.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawSpeed(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="8" width="184" height="164" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    /* Left: what changed compared with standard board */
    s += speedCasePic(c.kind);
    s += path('M200,12 V172', '#cbd5e1', 2);

    /* Right: before vs after guess */
    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'faster' : c.answer === 1 ? 'same' : 'slower';
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += board(246, 44, 108, 104, LACQ_DARK, GREEN) +
          path('M286,96 L302,80 L302,90 L318,80 L318,112 L302,102 L302,112 Z', SHINE, 2.2, ' stroke-linejoin="round"') +
          dot(350, 44, 15, '#ffffff', GREEN) + checkMark(350, 44);
      } else if (c.answer === 1) {
        s += board(246, 44, 108, 104, LACQ, BLUE) +
          dot(350, 44, 15, '#ffffff', BLUE) +
          path('M342,40 H358 M342,48 H358', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += board(246, 44, 108, 104, WOOD_LT, RED) +
          dot(280, 96, 6, AMBER) + dot(304, 112, 5, AMBER) + dot(324, 88, 6, AMBER) +
          dot(350, 44, 15, '#ffffff', RED) + crossMark(350, 44, 6);
      }
      s += '</g>';
    }

    /* Bottom captions strictly below y = 172 */
    s += KL.svg.t(100, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, 'Cứng nhanh?', 'How fast?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SPEED_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'speed' ? drawSpeed(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-lacquer-w', '.c8lq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8lq .wk-seg{flex-wrap:wrap}.c8lq .wk-seg button{min-height:46px;min-width:48px}.c8lq .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8lq'), redraw = [];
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
    marks: marks, SPEED: SPEED, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, board: board, chamber: chamber,
      drop: drop, thermo: thermo, jar: jar, sun: sun, flame: flame,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-lacquer/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
