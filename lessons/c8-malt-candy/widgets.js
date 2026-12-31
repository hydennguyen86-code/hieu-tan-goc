/* Widget for c8-malt-candy: (1) how fast a resting batch sweetens (faster, same, or slower)
 * when changing exactly one thing from a normal batch; (2) what six craft and kitchen signs
 * tell you (Choice A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. All batch
 * setups and situations are made up (giả sử). Pure SVG drawing helpers are exported on
 * mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|L|mL|cm|m|%|°C|phút|giờ|ngày|lạng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|L|mL|cm|m|%|°C|minutes?|hours?|days?|min)(?![a-z²³])/g, '$1\u00a0$2');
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
    INDIGO = '#1e3a8a', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706',
    SURF = '#0284c7', CLAY = '#b45309', STONE = '#64748b', RICE = '#fef9c3',
    SYRUP = '#f59e0b', DEEP_SYRUP = '#b45309', SPROUT = '#65a30d';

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
  /** Cooking or resting pot centered at cx, top rim at y, width w, height h. */
  function pot(cx, y, w, h, fill, wallFill, lidFill) {
    var x0 = cx - w / 2, innerY = y + h * 0.24, innerH = h * 0.66;
    var s = rect(x0, y + 6, w, h - 6, wallFill || CLAY, LINE, 2.2, 8) +
      rect(x0 + 6, innerY, w - 12, innerH, fill || RICE, LINE, 1.5, 4);
    if (lidFill) {
      s += rect(x0 - 4, y - 2, w + 8, 9, lidFill, LINE, 2, 4) +
        rect(cx - 8, y - 9, 16, 7, lidFill, LINE, 1.8, 3);
    } else {
      s += rect(x0 - 4, y, w + 8, 8, wallFill || CLAY, LINE, 2, 4);
    }
    return s;
  }
  /** Rice grain centered at (cx, cy); sprouted = true adds green shoot and white roots. */
  function grain(cx, cy, sprouted) {
    var s = '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="12" ry="7" fill="#fde047" stroke="' + CLAY + '" stroke-width="2"/>';
    if (sprouted) {
      s += path('M' + r1(cx + 10) + ',' + r1(cy - 2) + ' Q' + r1(cx + 20) + ',' + r1(cy - 14) + ' ' + r1(cx + 26) + ',' + r1(cy - 18), GREEN, 3, ' stroke-linecap="round"') +
        path('M' + r1(cx + 10) + ',' + r1(cy + 3) + ' Q' + r1(cx + 18) + ',' + r1(cy + 11) + ' ' + r1(cx + 24) + ',' + r1(cy + 14), '#94a3b8', 2, ' stroke-linecap="round"') +
        path('M' + r1(cx + 8) + ',' + r1(cy + 5) + ' Q' + r1(cx + 13) + ',' + r1(cy + 14) + ' ' + r1(cx + 16) + ',' + r1(cy + 19), '#94a3b8', 2, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Non-colour speed gauge with 1 (slower), 2 (normal), or 3 (faster) horizontal bars. */
  function gauge(x, y, w, h, bars, fill) {
    var s = rect(x, y, w, h, '#ffffff', LINE, 2.2, 8, ' class="speed-gauge" data-bars="' + bars + '"');
    var col = fill || (bars === 3 ? GREEN : bars === 2 ? AMBER : SLATE);
    var gap = 8, bh = Math.round((h - gap * 4) / 3);
    for (var i = 0; i < 3; i++) {
      var by = y + h - gap - (i + 1) * bh - i * gap;
      var active = i < bars;
      s += rect(x + 10, by, w - 20, bh, active ? col : '#e2e8f0', active ? LINE : '#cbd5e1', 1.5, 4);
    }
    return s;
  }
  function thermometer(cx, y, h, ratio, color) {
    var tubeH = h - 18, fillH = Math.round(tubeH * ratio);
    return rect(cx - 5, y, 10, tubeH, '#ffffff', LINE, 2, 5) +
      rect(cx - 3, y + tubeH - fillH, 6, fillH, color || RED, null, 0, 2) +
      dot(cx, y + tubeH + 6, 9, color || RED, LINE);
  }
  function flame(cx, cy) {
    return '<path d="M' + r1(cx) + ',' + r1(cy - 14) + ' Q' + r1(cx + 10) + ',' + r1(cy - 2) + ' ' + r1(cx + 7) + ',' + r1(cy + 8) +
      ' Q' + r1(cx) + ',' + r1(cy + 12) + ' ' + r1(cx - 7) + ',' + r1(cy + 8) +
      ' Q' + r1(cx - 10) + ',' + r1(cy - 2) + ' ' + r1(cx) + ',' + r1(cy - 14) + ' Z" fill="#f97316" stroke="' + RED + '" stroke-width="1.8"/>';
  }
  function steam(cx, y) {
    return path('M' + (cx - 10) + ',' + y + ' Q' + (cx - 15) + ',' + (y - 9) + ' ' + (cx - 10) + ',' + (y - 18), SLATE, 2.2, ' stroke-linecap="round"') +
      path('M' + cx + ',' + (y - 3) + ' Q' + (cx - 5) + ',' + (y - 12) + ' ' + cx + ',' + (y - 21), SLATE, 2.2, ' stroke-linecap="round"') +
      path('M' + (cx + 10) + ',' + y + ' Q' + (cx + 5) + ',' + (y - 9) + ' ' + (cx + 10) + ',' + (y - 18), SLATE, 2.2, ' stroke-linecap="round"');
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'milled') {
      return '<ellipse cx="' + (cx - 6) + '" cy="' + (cy - 3) + '" rx="6" ry="3.5" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.6"/>' +
        '<ellipse cx="' + (cx + 6) + '" cy="' + (cy + 4) + '" rx="6" ry="3.5" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.6"/>';
    }
    if (kind === 'hollow') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="6" fill="none" stroke="' + CLAY + '" stroke-width="2" stroke-dasharray="4 3"/>';
    }
    if (kind === 'plump') {
      return '<ellipse cx="' + (cx - 4) + '" cy="' + (cy + 2) + '" rx="9" ry="5.5" fill="#fde047" stroke="' + CLAY + '" stroke-width="1.8"/>' +
        path('M' + (cx + 4) + ',' + (cy + 1) + ' Q' + (cx + 10) + ',' + (cy - 8) + ' ' + (cx + 14) + ',' + (cy - 10), GREEN, 2.6, ' stroke-linecap="round"');
    }
    if (kind === 'bead') {
      return rect(cx - 14, cy - 8, 28, 18, '#e0f2fe', SURF, 1.8, 5) + dot(cx, cy + 2, 5, SYRUP, CLAY);
    }
    if (kind === 'watery') {
      return rect(cx - 14, cy - 8, 28, 18, '#fef08a', SURF, 1.8, 5) +
        path('M' + (cx - 10) + ',' + cy + ' H' + (cx + 10), AMBER, 1.6, ' stroke-dasharray="3 3"');
    }
    if (kind === 'burnt') {
      return rect(cx - 12, cy - 8, 24, 18, '#334155', INK, 1.8, 4) +
        path('M' + (cx - 5) + ',' + (cy - 10) + ' L' + (cx - 5) + ',' + (cy - 15) + ' M' + (cx + 5) + ',' + (cy - 10) + ' L' + (cx + 5) + ',' + (cy - 15), SLATE, 2);
    }
    if (kind === 'starch') {
      return dot(cx, cy, 11, INDIGO, INK);
    }
    if (kind === 'sweet') {
      return dot(cx, cy, 11, '#fde047', AMBER) + dot(cx - 3, cy - 2, 2.5, '#ffffff') + dot(cx + 3, cy + 3, 2.5, '#ffffff');
    }
    if (kind === 'warm') {
      return rect(cx - 3, cy - 11, 6, 15, '#ffffff', LINE, 1.6, 3) + dot(cx, cy + 7, 5, RED, LINE);
    }
    if (kind === 'char') {
      return rect(cx - 11, cy - 6, 22, 14, '#1e293b', INK, 1.8, 4) +
        path('M' + (cx - 5) + ',' + (cy + 12) + ' Q' + cx + ',' + (cy + 5) + ' ' + (cx + 5) + ',' + (cy + 12), RED, 2.2);
    }
    if (kind === 'steam') {
      return rect(cx - 12, cy + 2, 24, 10, '#e0f2fe', LINE, 1.8, 3) +
        path('M' + (cx - 5) + ',' + (cy - 1) + ' Q' + (cx - 8) + ',' + (cy - 7) + ' ' + (cx - 5) + ',' + (cy - 13), SURF, 2.2, ' stroke-linecap="round"') +
        path('M' + (cx + 5) + ',' + (cy - 1) + ' Q' + (cx + 2) + ',' + (cy - 7) + ' ' + (cx + 5) + ',' + (cy - 13), SURF, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'sour') {
      return rect(cx - 11, cy - 8, 22, 18, '#d9f99d', SPROUT, 1.8, 4) +
        dot(cx - 4, cy - 2, 2, SPROUT) + dot(cx + 4, cy + 3, 2.5, SPROUT);
    }
    if (kind === 'crush') {
      return dot(cx - 6, cy + 4, 3, CLAY) + dot(cx, cy + 5, 3, CLAY) + dot(cx + 6, cy + 4, 3, CLAY) +
        dot(cx - 3, cy - 1, 2.5, AMBER) + dot(cx + 3, cy - 1, 2.5, AMBER);
    }
    if (kind === 'taste') {
      return rect(cx - 14, cy - 7, 10, 14, '#f8fafc', LINE, 1.6, 3) +
        path('M' + (cx - 2) + ',' + cy + ' H' + (cx + 4), AMBER, 2.2) +
        rect(cx + 4, cy - 7, 10, 14, '#fde047', AMBER, 1.6, 3);
    }
    if (kind === 'stir') {
      return rect(cx - 12, cy - 6, 24, 16, '#e0f2fe', LINE, 1.8, 3) +
        path('M' + (cx - 4) + ',' + (cy + 6) + ' L' + (cx + 10) + ',' + (cy - 12), CLAY, 2.6, ' stroke-linecap="round"');
    }
    if (kind === 'plain') {
      return rect(cx - 11, cy - 8, 22, 18, '#f8fafc', SLATE, 1.8, 4);
    }
    return rect(cx - 11, cy - 8, 22, 18, '#fef3c7', LINE, 1.8, 4);
  }

  /* ---------- Game 1: How fast does the batch sweeten? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SPEED_OPTS = [q('Nhanh hơn', 'Faster'), q('Vẫn thế', 'Same'), q('Chậm hơn', 'Slower')];
  function sCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'speed', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SPEED_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SPEEDS = [
    sCase('s1', 'double', 'Gấp đôi mầm', 'Double sprouts', 0,
      q('Giả sử người nấu cho gấp đôi lượng mầm giã vào cùng một nồi xôi như mẻ chuẩn, mọi thứ khác giữ nguyên. Mẻ ủ ngọt lên thế nào?',
        'Suppose the cook mixes twice as much crushed sprout into the same pot of rice, keeping everything else equal. How fast does it sweeten?'),
      q('Có nhiều mầm giã hơn nghĩa là nhiều chất xúc tác từ mầm cùng làm việc một lúc, nên mẻ ủ ngọt nhanh hơn.',
        'More crushed sprouts put more sprout catalyst to work at once, so the batch sweetens faster.')),
    sCase('s2', 'clump', 'Xôi vón cục', 'Clumped rice', 2,
      q('Giả sử xôi nếp bị vón thành những cục to, không xới tơi trước khi trộn mầm giã. So với mẻ chuẩn, mẻ này ngọt lên thế nào?',
        'Suppose the sticky rice clumps into big lumps without fluffing before mixing crushed sprouts. Compared with the normal batch, how fast does it sweeten?'),
      q('Xôi vón cục to làm mặt tiếp xúc giữa xôi và mầm giã bị thu hẹp lại, nên mẻ ủ ngọt chậm hơn.',
        'Big rice clumps shrink the contact surface between rice and sprouts, so the batch sweetens slower.')),
    sCase('s3', 'corner', 'Mầm một góc', 'In one corner', 2,
      q('Giả sử người nấu chỉ đổ mầm giã vào một góc nồi rồi đậy nắp, không đảo đều khắp nồi xôi. Mẻ ủ ngọt lên thế nào?',
        'Suppose the cook pours all crushed sprouts into one corner of the pot without stirring them through the rice. How fast does it sweeten?'),
      q('Mầm dồn vào một góc khiến phần lớn xôi trong nồi không tiếp xúc với mầm, nên cả mẻ ngọt chậm hơn.',
        'Sprouts piled in one corner leave most of the rice out of contact with them, so sweetening is slower.')),
    sCase('s4', 'stone', 'Đổi nồi sành', 'Stoneware pot', 1,
      q('Giả sử đổi từ nồi đất sang nồi sành cùng cỡ và cùng cách ủ như mẻ chuẩn, lượng xôi và mầm giữ y nguyên. Mẻ ủ ngọt lên thế nào?',
        'Suppose the cook switches from a clay pot to an equal-sized stoneware pot rested the same way, with equal rice and sprouts. How fast does it sweeten?'),
      q('Đổi chất liệu nồi nhưng cách ủ, lượng xôi và mầm không đổi nên tốc độ ngọt lên vẫn thế.',
        'Changing pot material while keeping resting conditions, rice, and sprouts equal leaves the speed the same.')),
    sCase('s5', 'lid', 'Nắp khác hoa', 'New lid pattern', 1,
      q('Giả sử thay chiếc nắp trơn bằng chiếc nắp có hoa văn khác nhưng đậy kín hệt như mẻ chuẩn. Mẻ ủ ngọt lên thế nào?',
        'Suppose the cook swaps a plain lid for a patterned lid that fits just as tightly as in the normal batch. How fast does it sweeten?'),
      q('Hoa văn vẽ trên nắp không làm đổi độ kín hay nguyên liệu bên trong nồi, nên mẻ ủ ngọt vẫn thế.',
        'The pattern on the lid changes neither tightness nor ingredients inside the pot, so sweetening stays the same.')),
    sCase('s6', 'fluff', 'Xôi xới tơi', 'Fluffier rice', 0,
      q('Giả sử trước khi trộn mầm, người nấu xới xôi tơi rời từng hạt hơn hẳn mẻ chuẩn, lượng mầm giữ nguyên. Mẻ ủ ngọt lên thế nào?',
        'Suppose before mixing sprouts, the cook fluffs the sticky rice much looser grain by grain than normal, with equal sprouts. How fast does it sweeten?'),
      q('Xôi càng tơi rời thì diện tích tiếp xúc giữa từng hạt xôi với nước mầm càng rộng, nên mẻ ủ ngọt nhanh hơn.',
        'Looser grains give a wider contact surface between rice and sprout liquid, so the batch sweetens faster.'))
  ];

  /* ---------- Game 2: What does this sign mean? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var SIGN_ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function aCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: SIGN_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    aCase('a1', [
      ['milled', 'Gạo trắng xát kĩ', 'Polished white rice'],
      ['hollow', 'Thóc lép rỗng ruột', 'Hollow empty husks'],
      ['plump', 'Thóc chắc còn vỏ', 'Plump whole grains']
    ], 2,
      q('Giả sử có ba rổ nguyên liệu để ngâm lấy mầm làm mạch nha. Rổ nào hợp để hạt nảy mầm tốt nhất?',
        'Suppose you have three baskets of grain to soak for malt sprouts. Which basket sprouts best?'),
      q('Chỉ hạt thóc chắc còn nguyên vỏ và phôi sống mới nảy mầm được; gạo đã xát kĩ hay thóc lép không mọc mầm.',
        'Only plump whole paddy grains with a live germ can sprout; polished rice or hollow husks cannot.')),
    aCase('a2', [
      ['bead', 'Đã đặc, tắt bếp', 'Thick enough, done'],
      ['watery', 'Còn rất loãng', 'Still very watery'],
      ['burnt', 'Kẹo đã cháy khét', 'Already burnt bad']
    ], 0,
      q('Giả sử người nấu nhỏ một giọt kẹo từ chảo vào bát nước nguội, thấy giọt đọng tròn không tan ngay. Dấu này nói gì?',
        'Suppose the cook drops syrup from the pan into cool water and it forms a round bead that does not dissolve right away. What does this sign mean?'),
      q('Giọt mạch nha không tan ngay trong nước nguội là dấu hiệu kẹo đã cô đặc vừa dẻo, có thể dừng nấu.',
        'A drop holding together in cool water without dissolving right away shows the candy is thick enough.')),
    aCase('a3', [
      ['starch', 'Mẫu còn tinh bột', 'Starch is present'],
      ['sweet', 'Mẫu đã rất ngọt', 'Already very sweet'],
      ['warm', 'Mẫu đang rất nóng', 'Sample is very hot']
    ], 0,
      q('Giả sử người lớn nhỏ dung dịch iodine vào một mẫu xôi trắng vừa đồ xong, thấy chuyển màu nâu đỏ đậm. Màu này báo gì?',
        'Suppose an adult drops iodine solution onto freshly steamed sticky rice and it turns dark reddish-brown. What does this colour tell you?'),
      q('Tinh bột gạo nếp làm iodine hoá nâu đỏ, còn tinh bột gạo tẻ làm iodine hoá xanh đen.',
        'Sticky-rice starch turns iodine reddish-brown, while ordinary rice starch turns it blue-black.')),
    aCase('a4', [
      ['char', 'Kẹo cháy đen khét', 'Syrup burns black'],
      ['steam', 'Hơi bốc, nước cạn', 'Steam, water drops'],
      ['sour', 'Nước để bị chua', 'Liquid turns sour']
    ], 1,
      q('Giả sử con thấy ba hiện tượng trong bếp làm mạch nha. Hiện tượng nào chỉ là nước bay hơi, chưa sinh chất mới?',
        'Suppose you see three changes in a malt-candy kitchen. Which one is only water evaporating, with no new substance formed?'),
      q('Hơi nước bốc lên làm mực nước hạ dần chỉ là nước đổi thể; còn cháy đen hay bị chua đã tạo chất mới.',
        'Steam rising as liquid drops is only a state change of water; charring or souring forms new substances.')),
    aCase('a5', [
      ['crush', 'Giã mầm thành bột', 'Crushing to powder'],
      ['taste', 'Xôi nhạt hoá ngọt', 'Rice turns sweet'],
      ['stir', 'Khuấy đều với nước', 'Stirring in water']
    ], 1,
      q('Giả sử con so ba thay đổi trước khi đem nấu kẹo. Dấu hiệu nào rõ nhất cho biết đã xuất hiện chất mới?',
        'Suppose you compare three changes before cooking the candy. Which is the clearest sign that a new substance appeared?'),
      q('Giã nhỏ hay khuấy với nước chỉ đổi cỡ hạt hoặc trộn lẫn; vị ngọt mới xuất hiện cho thấy đã có chất khác.',
        'Crushing or stirring only changes piece size or mixes things; a new sweet taste points to a new substance.')),
    aCase('a6', [
      ['plain', 'Nhạt như nước gạo', 'Plain rice water'],
      ['sour', 'Chua gắt, mùi lạ', 'Sharp sour smell'],
      ['sweet', 'Ngọt thanh, thơm', 'Mild sweet aroma']
    ], 2,
      q('Giả sử người lớn ép một thìa nước từ mẻ ủ để nếm thử trước khi nấu. Vị nào báo mẻ ủ đã đạt để ép nấu kẹo?',
        'Suppose an adult presses a spoonful of liquid from a rested batch to taste before cooking. Which taste shows it is ready to press and cook?'),
      q('Nước ép ngọt thanh và thơm nhẹ là mẻ ủ đã đạt; còn nhạt là chưa đủ ngọt, còn chua gắt là mẻ đã hỏng.',
        'Mildly sweet, pleasant liquid shows the batch is ready; plain liquid needs more time and sour liquid has spoiled.'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8mc-t1',
      name: q('Mẻ ủ ngọt nhanh hay chậm?', 'How fast does it sweeten?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với mẻ chuẩn. Con đoán mẻ ủ ngọt nhanh hơn, vẫn thế hay chậm hơn.',
        'Each made-up case changes one thing from a normal batch. Guess whether sweetening is faster, the same, or slower.'),
      cases: SPEEDS
    },
    {
      id: 'sign', task: 'c8mc-t2',
      name: q('Dấu này nói gì?', 'What does this sign mean?'),
      rule: q('Đọc tình huống giả sử quanh bếp làm mạch nha rồi chọn ý A, B hay C đúng nhất.',
        'Read each made-up malt-candy sign and choose the best meaning among A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawChangePot(kind) {
    if (kind === 'double') {
      return pot(244, 82, 54, 62, RICE, CLAY, CLAY) +
        dot(232, 108, 3, SPROUT) + dot(244, 106, 3, SPROUT) + dot(256, 109, 3, SPROUT) +
        dot(230, 120, 3, SPROUT) + dot(242, 118, 3, SPROUT) + dot(254, 121, 3, SPROUT) +
        dot(236, 132, 3, SPROUT) + dot(250, 132, 3, SPROUT);
    }
    if (kind === 'clump') {
      return pot(244, 82, 54, 62, '#e2e8f0', CLAY, CLAY) +
        dot(238, 114, 10, RICE, AMBER) + dot(252, 126, 9, RICE, AMBER);
    }
    if (kind === 'corner') {
      return pot(244, 82, 54, 62, RICE, CLAY, CLAY) +
        dot(228, 130, 3, SPROUT) + dot(234, 132, 3, SPROUT) +
        dot(228, 123, 3, SPROUT) + dot(235, 125, 3, SPROUT);
    }
    if (kind === 'stone') {
      return pot(244, 82, 54, 62, RICE, STONE, STONE) +
        dot(234, 112, 3, SPROUT) + dot(252, 114, 3, SPROUT) +
        dot(236, 128, 3, SPROUT) + dot(250, 130, 3, SPROUT);
    }
    if (kind === 'lid') {
      return pot(244, 82, 54, 62, RICE, CLAY, '#0284c7') +
        dot(234, 112, 3, SPROUT) + dot(252, 114, 3, SPROUT) +
        dot(236, 128, 3, SPROUT) + dot(250, 130, 3, SPROUT);
    }
    /* fluff: airy separate rice dots + spread sprout dots */
    return pot(244, 82, 54, 62, '#ffffff', CLAY, CLAY) +
      dot(230, 108, 3, '#fde047', AMBER) + dot(244, 108, 3, '#fde047', AMBER) + dot(258, 108, 3, '#fde047', AMBER) +
      dot(237, 120, 3, SPROUT) + dot(251, 120, 3, SPROUT) +
      dot(230, 132, 3, '#fde047', AMBER) + dot(244, 132, 3, '#fde047', AMBER) + dot(258, 132, 3, '#fde047', AMBER);
  }

  function drawSpeed(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="8" width="184" height="164" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    /* Left: normal batch (clay pot + 4 sprout dots + 2-bar gauge) */
    s += pot(58, 82, 54, 62, RICE, CLAY, CLAY) +
      dot(48, 112, 3, SPROUT) + dot(66, 114, 3, SPROUT) +
      dot(50, 128, 3, SPROUT) + dot(64, 130, 3, SPROUT);
    s += gauge(106, 48, 72, 100, 2, AMBER);
    s += path('M200,12 V172', '#cbd5e1', 2);

    /* Right: changed batch */
    s += drawChangePot(c.kind);
    if (!done) {
      s += rect(288, 48, 76, 100, '#ffffff', SLATE, 2.2, 8, ' stroke-dasharray="6 4"') +
        KL.svg.t(326, 110, '?', '?', { size: 34, weight: 800, fill: RED });
    } else {
      var bars = c.answer === 0 ? 3 : c.answer === 1 ? 2 : 1;
      var gCol = c.answer === 0 ? GREEN : c.answer === 1 ? AMBER : SLATE;
      s += '<g class="found">' + gauge(288, 48, 76, 100, bars, gCol) + '</g>';
    }

    /* Bottom captions cleanly below y = 176 */
    s += KL.svg.t(100, 206, 'Mẻ chuẩn', 'Normal batch', { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SPEED_OPTS[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? AMBER : SLATE;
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
        KL.svg.t(224, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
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
    KL.ui.addStyle('c8-malt-candy-w', '.c8mc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8mc .wk-seg{flex-wrap:wrap}.c8mc .wk-seg button{min-height:46px;min-width:48px}.c8mc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8mc'), redraw = [];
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
    marks: marks, SPEEDS: SPEEDS, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, pot: pot, grain: grain,
      gauge: gauge, thermometer: thermometer, flame: flame, steam: steam,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-malt-candy/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
