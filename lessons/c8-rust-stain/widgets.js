/* Widget for c8-rust-stain: (1) whether a made-up change to a baseline rust stain
 * (fresh rust, 10 drops lemon juice, 25 °C, ~30 min to fade mostly) lifts faster,
 * about the same, or slower; (2) what six observations around lemon juice, rinse water,
 * litmus paper, plastic-coated wire, second application, vinegar on rusty nail, and
 * dyed fabric tell you (Option A, B, or C). Every guess comes before its result; only
 * the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mL|g|%|phút|giọt|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mL|g|%|min|drops?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', RUST = '#c2410c', LEMON = '#eab308',
    LEMON_G = '#84cc16', CLOTH = '#ffffff', BOWL = '#e2e8f0', WIRE = '#94a3b8';

  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  function bowlCloth(cx, cy, opts) {
    opts = opts || {};
    var bf = opts.bowl || BOWL;
    var s = '<ellipse cx="' + cx + '" cy="' + (cy + 24) + '" rx="48" ry="12" fill="' + bf + '" stroke="' + LINE + '" stroke-width="1.6"/>';
    if (opts.horizontal) {
      s += rect(cx - 38, cy - 16, 76, 34, CLOTH, SLATE, 1.5, 5);
    } else {
      s += rect(cx - 28, cy - 22, 56, 44, CLOTH, SLATE, 1.5, 5);
    }
    s += dot(cx, cy, opts.thick ? 15 : 11, RUST);
    if (opts.thick) s += dot(cx + 8, cy - 3, 8, '#9a3412') + dot(cx - 7, cy + 5, 8, '#9a3412');
    return s;
  }

  function speedCasePic(kind) {
    if (kind === 'cold8') {
      return rect(34, 24, 132, 132, '#e0f2fe', BLUE, 1.8, 10) +
        bowlCloth(100, 96, {}) +
        KL.svg.t(100, 50, '8 °C', '8 °C', { size: 22, weight: 800, fill: BLUE });
    }
    if (kind === 'warm40') {
      return rect(34, 24, 132, 132, '#fef3c7', '#d97706', 1.8, 10) +
        bowlCloth(100, 96, {}) +
        KL.svg.t(100, 50, '40 °C', '40 °C', { size: 22, weight: 800, fill: RED });
    }
    if (kind === 'strong3') {
      return bowlCloth(76, 104, {}) +
        rect(134, 42, 46, 76, '#fef9c3', '#ca8a04', 1.8, 6) +
        KL.svg.t(157, 86, '×3', '×3', { size: 22, weight: 800, fill: RED });
    }
    if (kind === 'bowlCol') {
      return bowlCloth(60, 102, { bowl: '#bfdbfe' }) +
        bowlCloth(144, 102, { bowl: '#fecaca' });
    }
    if (kind === 'rotate') {
      return bowlCloth(58, 102, {}) +
        bowlCloth(144, 102, { horizontal: true });
    }
    return bowlCloth(100, 96, { thick: true }) +
      KL.svg.t(100, 48, '×4', '×4', { size: 22, weight: 800, fill: RUST });
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'rinseYellow') return rect(cx - 10, cy - 10, 20, 20, '#fef08a', LINE, 1.4, 3);
    if (kind === 'rinseClear') return rect(cx - 10, cy - 10, 20, 20, '#e0f2fe', LINE, 1.4, 3);
    if (kind === 'peelDye') return dot(cx, cy, 10, LEMON, LEMON_G);
    if (kind === 'litmusRed') return rect(cx - 5, cy - 11, 10, 11, '#3b82f6', LINE, 1.2, 1) + rect(cx - 5, cy, 10, 11, RED, LINE, 1.2, 1);
    if (kind === 'litmusBlue') return rect(cx - 5, cy - 11, 10, 11, '#a855f7', LINE, 1.2, 1) + rect(cx - 5, cy, 10, 11, BLUE, LINE, 1.2, 1);
    if (kind === 'wetDrop') return dot(cx, cy, 8, '#38bdf8', BLUE);
    if (kind === 'wireCoat') return path('M' + (cx - 12) + ',' + cy + ' H' + (cx + 12), WIRE, 4) + rect(cx - 8, cy - 4, 16, 8, '#38bdf8', BLUE, 1.2, 2);
    if (kind === 'dryFast') return rect(cx - 9, cy - 9, 18, 18, '#fef3c7', '#d97706', 1.3, 3);
    if (kind === 'nightDew') return dot(cx - 4, cy, 6, '#94a3b8', LINE) + dot(cx + 5, cy - 4, 4, '#38bdf8');
    if (kind === 'secondDrop') return dot(cx - 4, cy + 2, 7, LEMON, '#ca8a04') + dot(cx + 6, cy - 5, 5, LEMON, '#ca8a04');
    if (kind === 'evap') return path('M' + (cx - 5) + ',' + (cy + 8) + ' V' + (cy - 8) + ' M' + (cx + 5) + ',' + (cy + 8) + ' V' + (cy - 8), SLATE, 2);
    if (kind === 'newRust') return dot(cx, cy, 9, RUST, '#7c2d12');
    if (kind === 'nailBright') return rect(cx - 11, cy - 4, 22, 8, '#cbd5e1', LINE, 1.3, 2);
    if (kind === 'nailPaint') return rect(cx - 11, cy - 4, 22, 8, '#f8fafc', BLUE, 1.3, 2);
    if (kind === 'nailAl') return rect(cx - 11, cy - 4, 22, 8, '#94a3b8', LINE, 1.3, 2);
    if (kind === 'fadeDye') return rect(cx - 10, cy - 10, 20, 20, '#2563eb', LINE, 1.3, 3) + dot(cx, cy, 5, '#93c5fd');
    if (kind === 'soapLeft') return rect(cx - 10, cy - 10, 20, 20, '#e0f2fe', LINE, 1.3, 3) + dot(cx, cy, 5, '#ffffff', SLATE);
    return rect(cx - 10, cy - 10, 20, 20, '#dbeafe', LINE, 1.3, 3);
  }

  /* ---------- Game 1: Faster or slower? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var SPEED_OPTS = [
    q('Nhanh hơn', 'Faster'),
    q('Gần như vẫn thế', 'About the same'),
    q('Chậm hơn', 'Slower')
  ];
  var SPEED_SHORT = [
    q('Nhanh hơn', 'Faster'),
    q('Vẫn thế', 'Unchanged'),
    q('Chậm hơn', 'Slower')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'speed', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SPEED_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SPEED_CASES = [
    s1Case('r1', 'cold8', 'Ngăn mát 8 °C', 'Fridge 8 °C', 2,
      q('Giả sử đặt miếng vải mẫu nhỏ chanh vào ngăn mát 8 °C thay vì để ở phòng 25 °C. Vết gỉ lợt nhanh hơn hay chậm hơn?',
        'Suppose you put the baseline lemon-treated cloth in an 8 °C fridge instead of 25 °C room air. Does it lift faster or slower?'),
      q('Giả sử sau 30 phút vết mới lợt ít: 8 °C lạnh hơn 25 °C nên phản ứng diễn ra chậm hơn.',
        'Supposed: after 30 min it barely fades—8 °C is cooler than 25 °C so the reaction slows.')),
    s1Case('r2', 'warm40', 'Chỗ ấm 40 °C', 'Warm 40 °C', 0,
      q('Giả sử đặt miếng vải mẫu nhỏ chanh ở chỗ ấm 40 °C thay vì 25 °C. Vết gỉ lợt nhanh hơn hay chậm hơn?',
        'Suppose you keep the baseline lemon-treated cloth in a warm 40 °C spot instead of 25 °C. Does it lift faster or slower?'),
      q('Giả sử khoảng 18 phút đã lợt gần hết: 40 °C ấm hơn 25 °C làm tốc độ phản ứng tăng.',
        'Supposed: about 18 min to fade mostly—40 °C is warmer than 25 °C so the reaction speeds up.')),
    s1Case('r3', 'strong3', 'Acid đặc ×3', '3× stronger', 0,
      q('Giả sử thay nước chanh bằng cùng số giọt dung dịch citric acid đặc gấp ba do người lớn pha. Vết gỉ lợt thế nào?',
        'Suppose you swap lemon juice for the same drops of 3× stronger citric acid prepared by an adult. How does it lift?'),
      q('Giả sử khoảng 15 phút đã lợt gần hết: nhiều acid hơn trong mỗi giọt làm phản ứng nhanh hơn.',
        'Supposed: about 15 min—more acid in each drop speeds up the reaction with rust.')),
    s1Case('r4', 'bowlCol', 'Đổi màu chén', 'Swap bowl', 1,
      q('Giả sử đổi cái chén đựng miếng vải từ màu xanh sang màu hồng cùng cỡ, mọi thứ khác giữ nguyên. Vết gỉ lợt thế nào?',
        'Suppose you swap the blue bowl holding the cloth for an identical pink bowl, keeping all else equal. How does it lift?'),
      q('Giả sử vẫn khoảng 30 phút: màu cái chén không làm thay đổi phản ứng hoá học trên vải.',
        'Supposed: still about 30 min—the bowl colour does not affect the chemical reaction.')),
    s1Case('r5', 'rotate', 'Xoay vải', 'Turn cloth', 1,
      q('Giả sử xoay miếng vải nằm ngang thay vì đặt dọc trong chén, lượng chanh và nhiệt độ giữ nguyên. Vết gỉ lợt thế nào?',
        'Suppose you lay the cloth horizontally instead of vertically, keeping lemon and temperature equal. How does it lift?'),
      q('Giả sử vẫn khoảng 30 phút: xoay hướng miếng vải không đổi lượng acid hay nhiệt độ.',
        'Supposed: still about 30 min—turning the cloth changes neither acid amount nor temperature.')),
    s1Case('r6', 'thick4', 'Vết dày ×4', '4× thicker', 2,
      q('Giả sử vết gỉ bám dày gấp bốn lần miếng mẫu nhưng vẫn nhỏ cùng số giọt nước chanh. Vết gỉ lợt nhanh hơn hay chậm hơn?',
        'Suppose the rust layer is four times thicker than baseline with the same drops of lemon juice. Does it lift faster or slower?'),
      q('Giả sử sau 30 phút vết vẫn còn đậm: lượng gỉ nhiều hơn hẳn nên cần lâu hơn mới tan hết.',
        'Supposed: still dark after 30 min—four times as much rust takes much longer to dissolve.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['peelDye', 'Vỏ chanh nhuộm', 'Peel dyed water'],
      ['rinseYellow', 'Sắt tan theo nước', 'Iron rinsed out'],
      ['rinseClear', 'Vải cũ ngả vàng', 'Old cloth yellowed']
    ], 1,
      q('Nước xả từ miếng vải nhỏ chanh có màu vàng nhạt, còn nước xả miếng nhỏ nước lã thì trong. Dấu này nói gì?',
        'Rinse water from the lemon-treated cloth turns pale yellow, while the plain-water rinse stays clear. What does this clue say?'),
      q('Màu vàng nhạt cho thấy sắt từ vết gỉ đã tan vào dung dịch rồi trôi ra theo nước xả.',
        'The pale yellow tint shows iron from the rust dissolved and washed out in the rinse.')),
    s2Case('s2', [
      ['litmusRed', 'Nước chanh có acid', 'Lemon has acid'],
      ['litmusBlue', 'Chanh là base mạnh', 'Lemon is base'],
      ['wetDrop', 'Quỳ ướt là hoá đỏ', 'Any wet turns red']
    ], 0,
      q('Chấm một giọt nước chanh lên giấy quỳ xanh thì giấy chuyển sang màu đỏ. Dấu này nói gì?',
        'A drop of lemon juice turns blue litmus paper red. What does this clue say?'),
      q('Giấy quỳ xanh hoá đỏ chứng tỏ nước chanh có tính acid.',
        'Blue litmus turning red confirms lemon juice contains acid.')),
    s2Case('s3', [
      ['wireCoat', 'Nhựa ngăn gỉ chạm', 'Coat blocks rust'],
      ['dryFast', 'Áo ở đó mau khô', 'Shirt dried sooner'],
      ['nightDew', 'Chỉ gỉ khi phơi đêm', 'Only rusts at night']
    ], 0,
      q('Chỗ dây phơi còn nguyên lớp nhựa bọc thì áo trắng không hề dính vệt nâu. Dấu này nói gì?',
        'Where the clothesline still has its plastic coating, the white shirt gets no brown streak. What does this clue say?'),
      q('Lớp nhựa bọc che kín thép bên trong, ngăn gỉ sắt chạm vào sợi vải ướt.',
        'The intact plastic coat shields the wire and stops rust from touching wet fabric.')),
    s2Case('s4', [
      ['evap', 'Lần đầu chưa ngấm', 'First never soaked'],
      ['newRust', 'Nước rửa gỉ trôi', 'Water washed rust'],
      ['secondDrop', 'Acid cũ gần hết', 'First acid used up']
    ], 2,
      q('Nhỏ thêm nước chanh lần hai lên vết gỉ cũ thì thấy vết lại lợt thêm nữa. Dấu này nói gì?',
        'Adding a second round of lemon juice fades the stain further. What does this clue say?'),
      q('Lượng acid nhỏ lần đầu đã phản ứng gần hết nên thêm acid mới giúp phản ứng tiếp tục.',
        'The first round of acid was mostly used up, so fresh acid let the reaction continue.')),
    s2Case('s5', [
      ['nailPaint', 'Giấm đánh bóng đinh', 'Vinegar waxed it'],
      ['nailAl', 'Bụi trôi, gỉ còn', 'Only dust left'],
      ['nailBright', 'Lớp gỉ tan bớt', 'Outer rust dissolved']
    ], 2,
      q('Ngâm cây đinh gỉ trong giấm một ngày, lấy ra thấy đinh sáng hơn trước. Dấu này nói gì?',
        'A rusty nail soaked in vinegar for a day comes out brighter. What does this clue say?'),
      q('Acid trong giấm đã phản ứng làm tan bớt lớp gỉ bên ngoài, để lộ kim loại sáng hơn.',
        'Acid in vinegar dissolved part of the outer rust layer, exposing brighter metal.')),
    s2Case('s6', [
      ['soapLeft', 'Còn bụi xà phòng', 'Old soap left'],
      ['fadeDye', 'Chanh làm phai màu', 'Lemon fades dye'],
      ['thickFibre', 'Chỗ đó còn ướt', 'Spot is still wet']
    ], 1,
      q('Áo màu chỗ dính nước chanh bị lợt màu hơn vùng vải xung quanh. Dấu này nói gì?',
        'A coloured shirt looks paler where lemon juice landed than the cloth around it. What does this clue say?'),
      q('Acid trong nước chanh có thể làm phai màu nhuộm, nên cần thử trước ở góc khuất của áo.',
        'Acidic lemon juice can fade fabric dye, so testing a hidden corner first is wise.'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8vg-t1',
      name: q('Vết gỉ hết nhanh hơn hay chậm hơn?', 'Does the rust stain lift faster or slower?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với miếng mẫu (vết gỉ mới, 10 giọt chanh, 25 °C, 30 phút lợt gần hết). Con đoán nhanh hay chậm hơn.',
        'All cases are supposed, changing one thing from baseline (fresh rust, 10 lemon drops, 25 °C, ~30 min to fade). Predict faster or slower.'),
      cases: SPEED_CASES
    },
    {
      id: 'sign', task: 'c8vg-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quanh nước chanh, gỉ sắt và sợi vải rồi chọn một trong ba ý A, B, C.',
        'Read each observation around lemon juice, rust, and cloth, then pick Option A, B, or C.'),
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
      var st = c.answer === 0 ? 'fast' : c.answer === 1 ? 'same' : 'slow';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 84 : 32;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
      s += '<g class="found" data-state="' + st + '">';
      s += '<circle cx="300" cy="70" r="30" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>' +
        path('M300,70 V50 M300,70 L' + (c.answer === 0 ? 316 : c.answer === 1 ? 318 : 310) + ',' + (c.answer === 0 ? 60 : c.answer === 1 ? 70 : 84), barCol, 3);
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="sp-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nhanh / chậm?', 'Speed?', { size: 22, weight: 700, fill: BLUE });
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
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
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
    KL.ui.addStyle('c8-rust-stain-w', '.c8vg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8vg .wk-seg{flex-wrap:wrap}.c8vg .wk-seg button{min-height:46px;min-width:48px}.c8vg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8vg'), redraw = [];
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
        var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
    marks: marks, SPEED_CASES: SPEED_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('c8-rust-stain/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
