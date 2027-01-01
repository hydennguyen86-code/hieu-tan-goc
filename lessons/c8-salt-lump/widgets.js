/* Widget for c8-salt-lump: (1) whether a supposed 50 g dish of table salt left open for one day
 * at 85% humidity (gaining 2 g of water) absorbs more mass, about the same, or less mass after
 * one change: leaving it for three days, switching ceramic dish to a same-size glass dish,
 * changing who reads the scale, moving it to a 50% humidity room, sealing the lid tightly,
 * spreading the same 50 g thinly on a wide tray; (2) reading six real-world salt clues (white
 * streak after a drop dries, square cube grains under a loupe, coarse sea salt wetting first,
 * anti-caking agent on the label, clogged shaker holes, rusted metal ring near the jar lid).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mg\/kg|mg|kg|g|ngày|tuần|giờ|phút|bước|hũ|hạt|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|mg\/kg|mg|kg|g|days?|weeks?|hours?|minutes?|steps?|jars?|grains?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    JAR_BG = '#f8fafc', SALT = '#ffffff',
    FILM = '#93c5fd', FILM_BG = '#dbeafe',
    BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d',
    AMBER = '#d97706', ORANGE = '#ea580c', RUST = '#b45309',
    WARM_BG = '#fff7ed', WHITE = '#ffffff';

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
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + tr + '/>';
  }

  /** Salt crystal grain: white square with gray border; optional light-blue salty film */
  function saltGrain(x, y, size, wet) {
    var s = '';
    if (wet) {
      s += rect(x - 3, y - 3, size + 6, size + 6, FILM_BG, FILM, 1.8, 4);
    }
    return s + rect(x, y, size, size, SALT, SLATE, 1.5, 2);
  }

  /** Solid salt bridge between two grains: white bar with dark blue border */
  function saltBridge(x, y, w, h) {
    return rect(x, y, w, h, SALT, BLUE, 2, 2);
  }

  /** Water vapor dots (blue) */
  function vaporDots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], p[2] || 3, BLUE); }).join('');
  }

  /** Clear glass salt jar with gray border. opts: { lid, lump, water, rust, wet } */
  function saltJar(x, y, w, h, opts) {
    var o = opts || {};
    var neckW = w * 0.66, neckX = x + (w - neckW) / 2;
    var out = rect(x, y + 12, w, h - 12, JAR_BG, SLATE, 2, 10) +
      rect(neckX, y, neckW, 14, JAR_BG, SLATE, 1.8, 3);
    if (o.water) {
      out += rect(x + 4, y + h - 16, w - 8, 12, FILM_BG, FILM, 1.4, 4);
    }
    /* Salt grains inside */
    var gx = x + 10, gy = y + h - 24;
    if (o.lump) {
      out += rect(x + 12, y + h - 38, w - 24, 24, SALT, SLATE, 2, 6) +
        saltGrain(x + 18, y + h - 34, 10, false) +
        saltGrain(x + 30, y + h - 34, 10, false) +
        saltGrain(x + 24, y + h - 24, 10, false);
    } else {
      for (var i = 0; i < 4; i++) {
        out += saltGrain(gx + i * ((w - 28) / 3.2), gy + (i % 2 ? -6 : 0), 8, o.wet);
      }
      for (var j = 0; j < 3; j++) {
        out += saltGrain(gx + 6 + j * ((w - 34) / 2.4), gy - 11, 8, o.wet);
      }
    }
    if (o.rust) {
      out += rect(neckX - 2, y + 6, neckW + 4, 6, RUST, '#78350f', 1.2, 2);
    }
    if (o.lid) {
      out += rect(neckX - 4, y - 6, neckW + 8, 9, '#cbd5e1', LINE, 1.8, 3);
    }
    return out;
  }

  /** Shallow salt dish */
  function saltDish(x, y, w, h, opts) {
    var o = opts || {};
    var fill = o.glass ? '#e0f2fe' : '#f1f5f9', st = o.glass ? BLUE : SLATE;
    var out = path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 8) + ',' + r1(y + h) +
      ' H' + r1(x + w - 8) + ' L' + r1(x + w) + ',' + r1(y) + ' Z', st, 2, ' fill="' + fill + '"');
    var n = o.wide ? 6 : 4;
    for (var i = 0; i < n; i++) {
      var gx = x + 12 + i * ((w - 30) / Math.max(1, n - 1));
      out += saltGrain(gx, y - 7 + (i % 2 ? -2 : 1), 7, o.wet);
    }
    if (o.lid) {
      out += rect(x - 2, y - 14, w + 4, 7, '#cbd5e1', LINE, 1.8, 3);
    }
    return out;
  }

  /** Round humidity dial with percent number (size 22) */
  function humidDial(cx, cy, r, pct) {
    var high = pct >= 75;
    return dot(cx, cy, r, high ? FILM_BG : WARM_BG, high ? BLUE : AMBER) +
      KL.svg.t(cx, cy + 7, pct + '%', pct + '%', { size: 22, weight: 800, fill: high ? BLUE : AMBER });
  }

  function scaleIcon(x, y, w, h) {
    return rect(x, y + 8, w, h - 8, '#e2e8f0', LINE, 1.8, 6) +
      rect(x + 6, y, w - 12, 8, '#cbd5e1', LINE, 1.5, 2) +
      rect(x + 10, y + 14, w - 20, 14, WHITE, SLATE, 1.2, 3);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does salt absorb more or less moisture? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var MASS_OPTS = [
    q('Nặng thêm nhiều hơn', 'Gains more mass'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nặng thêm ít hơn', 'Gains less mass')
  ];
  function mCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'mass', kind: kind, tag: tag, keys: [0, 1, 2], opts: MASS_OPTS, answer: answer, ask: ask, why: why };
  }
  var MASS_CASES = [
    mCase('m1', 'threeDays', q('để hở tới ba ngày', 'left open three days'), 0,
      q('Giả sử dĩa nhỏ có 50 g muối ăn để hở 1 ngày ở phòng độ ẩm 85% thì nặng thêm 2 g. Nếu để hở tới ba ngày thì dĩa muối ra sao?',
        'Suppose a small dish of 50 g salt left open 1 day at 85% humidity gains 2 g. If left open for three days, how does its mass change?'),
      q('Thời gian tiếp xúc không khí ẩm dài hơn nên muối hút thêm nhiều hơi nước và nặng thêm nhiều hơn.',
        'Longer exposure to humid air lets the salt take in more water vapor, so it gains more mass.')),
    mCase('m2', 'glassDish', q('đổi sang dĩa thuỷ tinh', 'same-size glass dish'), 1,
      q('Giả sử dĩa sứ nhỏ có 50 g muối ăn để hở 1 ngày ở phòng độ ẩm 85% thì nặng thêm 2 g. Nếu đổi sang dĩa thuỷ tinh cùng cỡ thì sao?',
        'Suppose a small ceramic dish of 50 g salt left open 1 day at 85% humidity gains 2 g. If switched to a same-size glass dish, what happens?'),
      q('Dĩa sứ và dĩa thuỷ tinh cùng cỡ cho diện tích mặt muối tiếp xúc không khí như nhau, nên lượng hút ẩm gần như vẫn thế.',
        'Ceramic and glass dishes of the same size expose the same salt surface to air, so the mass gain stays about the same.')),
    mCase('m3', 'otherReader', q('đổi người đọc cân', 'another person reads scale'), 1,
      q('Giả sử dĩa nhỏ có 50 g muối ăn để hở 1 ngày ở phòng độ ẩm 85% thì nặng thêm 2 g. Nếu đổi người khác đọc cùng chiếc cân ấy thì sao?',
        'Suppose a small dish of 50 g salt left open 1 day at 85% humidity gains 2 g. If another person reads the same scale, what happens?'),
      q('Đổi người đọc cân nhưng muối, dĩa và độ ẩm phòng giữ nguyên thì lượng nước hút vô gần như vẫn thế.',
        'Changing who reads the scale while keeping the salt, dish and humidity unchanged leaves the mass gain about the same.')),
    mCase('m4', 'dryRoom', q('đem vô phòng độ ẩm 50%', 'move to 50% humidity room'), 2,
      q('Giả sử dĩa nhỏ có 50 g muối ăn để hở 1 ngày ở phòng độ ẩm 85% thì nặng thêm 2 g. Nếu đem vô phòng độ ẩm chỉ 50% thì sao?',
        'Suppose a small dish of 50 g salt left open 1 day at 85% humidity gains 2 g. If moved to a room at only 50% humidity, what happens?'),
      q('Độ ẩm 50% thấp hơn mốc khoảng 75% nên không khí khô hơn nhiều, muối hầu như không hút thêm nước và nặng thêm ít hơn.',
        'At 50% humidity, well below the roughly 75% mark, the air is much drier so the salt absorbs far less water and gains less mass.')),
    mCase('m5', 'tightLid', q('đậy nắp kín suốt ngày', 'sealed tight all day'), 2,
      q('Giả sử dĩa nhỏ có 50 g muối ăn để hở 1 ngày ở phòng độ ẩm 85% thì nặng thêm 2 g. Nếu đậy nắp kín suốt ngày thì dĩa muối ra sao?',
        'Suppose a small dish of 50 g salt left open 1 day at 85% humidity gains 2 g. If kept sealed tightly all day, how does it change?'),
      q('Nắp kín chặn hơi nước từ không khí bên ngoài tràn vô chạm vào muối, nên dĩa muối nặng thêm ít hơn hẳn.',
        'A tight lid blocks outside water vapor from reaching the salt, so the dish gains far less mass.')),
    mCase('m6', 'wideTray', q('trải mỏng ra mâm rộng', 'spread thin on wide tray'), 0,
      q('Giả sử dĩa nhỏ có 50 g muối ăn để hở 1 ngày ở phòng độ ẩm 85% thì nặng thêm 2 g. Nếu trải mỏng 50 g ấy ra mâm rộng thì sao?',
        'Suppose a small dish of 50 g salt left open 1 day at 85% humidity gains 2 g. If the same 50 g is spread thinly on a wide tray, what happens?'),
      q('Trải mỏng trên mâm rộng làm nhiều hạt muối tiếp xúc trực tiếp với không khí ẩm hơn, nên muối hút nước nhanh và nặng thêm nhiều hơn.',
        'Spreading it thinly on a wide tray exposes more grains directly to humid air, so it takes in water faster and gains more mass.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['pureDrop', q('nước mưa sạch', 'pure rainwater')],
      ['saltStreak', q('nước có muối tan', 'water holds salt')],
      ['dishPaint', q('màu dĩa bị phai', 'dish color fades')]
    ], 1,
      q('Quẹt giọt nước ở đáy hũ muối lên dĩa đen; lúc nước khô đi để lại vệt trắng. Dấu này nói gì?',
        'A drop from the bottom of a salt jar is wiped on a dark dish; when dry it leaves a white streak. What does this clue say?'),
      q('Nước bay hơi hết còn lại vệt muối trắng, chứng tỏ trong giọt nước ấy đã có muối hoà tan (Ý B).',
        'After the water evaporates, a white salt streak remains, showing the drop contained dissolved salt (Choice B).')),
    cCase('u2', [
      ['machineCut', q('máy cắt thành khối', 'machine-cut cubes')],
      ['softClay', q('hạt mềm như đất', 'soft like clay')],
      ['crystalCube', q('hạt là tinh thể', 'grains are crystals')]
    ], 2,
      q('Soi kính lúp thấy các hạt muối nhỏ đều có dạng hình khối vuông vức. Dấu này nói gì?',
        'Under a magnifying glass, tiny salt grains look like neat little cubes. What does this clue say?'),
      q('Hình khối vuông đều là dạng tinh thể tự nhiên của muối ăn khi kết tinh (Ý C).',
        'Neat cubic shapes are the natural crystal form of table salt when it crystallizes (Choice C).')),
    cCase('u3', [
      ['bigHolds', q('hạt to tự chảy', 'big grains melt')],
      ['fineWrong', q('muối tinh giả', 'fine salt is fake')],
      ['impureWet', q('lẫn chất hút ẩm', 'impurities draw water')]
    ], 2,
      q('Để chung một chỗ ẩm, muối biển thô thường ướt trước muối tinh. Dấu này nói gì?',
        'Kept in the same damp spot, coarse sea salt turns wet before refined salt. What does this clue say?'),
      q('Muối biển thô còn lẫn thêm các muối khác hút nước từ không khí mạnh hơn NaCl tinh khiết (Ý C).',
        'Coarse sea salt still contains other salts that pull moisture from air more strongly than pure NaCl (Choice C).')),
    cCase('u4', [
      ['antiCake', q('ít chất ngăn dính', 'tiny anti-caking bit')],
      ['addSugar', q('pha thêm đường', 'mixed with sugar')],
      ['wetPack', q('gói đã bị ướt', 'pack got wet')]
    ], 0,
      q('Trên bao bì một loại muối ăn có ghi dòng chữ chứa chất chống vón. Dấu này nói gì?',
        'A table salt package lists an anti-caking agent on the label. What does this clue say?'),
      q('Nhà sản xuất thêm một lượng rất nhỏ chất chống vón để các hạt muối khó dính liền với nhau (Ý A).',
        'Makers add a tiny amount of anti-caking agent so the salt grains do not easily stick together (Choice A).')),
    cCase('u5', [
      ['lumpBlock', q('cục to hơn lỗ nắp', 'lump blocks holes')],
      ['jarEmpty', q('lọ đã hết muối', 'shaker is empty')],
      ['saltLight', q('muối nhẹ nên bay', 'salt floats up')]
    ], 0,
      q('Lắc lọ rắc muối hoài mà muối vẫn không rơi ra, dù trong lọ còn đầy. Dấu này nói gì?',
        'You shake a full salt shaker hard, yet no salt comes out. What does this clue say?'),
      q('Các hạt đã dính thành cục lớn hơn những lỗ nhỏ trên nắp nên bị kẹt lại bên trong (Ý A).',
        'Grains have stuck into lumps larger than the small holes in the cap, blocking the way out (Choice A).')),
    cCase('u6', [
      ['lidOld', q('sắt tự đổi màu', 'iron fades alone')],
      ['saltRust', q('nước mặn mau gỉ', 'salty water rusts')],
      ['airDry', q('phòng quá khô ráo', 'room is too dry')]
    ], 1,
      q('Vòng sắt quanh nắp hũ muối dùng ít lâu đã mau gỉ hơn nắp hũ đựng đường. Dấu này nói gì?',
        'The metal ring around a salt jar lid rusts faster than the lid of a sugar jar. What does this clue say?'),
      q('Hơi ẩm gặp muối tạo lớp nước mặn bám quanh miệng hũ làm sắt bị gỉ nhanh hơn nhiều (Ý B).',
        'Moisture plus salt forms salty water around the rim, causing iron to rust much faster (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'mass', task: 'c8mu-t1',
      name: q('Muối hút ẩm nhiều hơn hay ít hơn?', 'Does the salt absorb more or less moisture?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết ở dĩa 50 g muối để hở 1 ngày tại 85% độ ẩm (nặng thêm 2 g). Con đoán lượng nặng thêm đổi ra sao.',
        'Each case changes one detail of a supposed 50 g salt dish left open 1 day at 85% humidity (gaining 2 g). Guess how its mass gain changes.'),
      cases: MASS_CASES
    },
    {
      id: 'clue', task: 'c8mu-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thật quanh hũ muối ở bếp rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world clue around the kitchen salt jar, then pick Choice A, B or C.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawMassEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = rect(18, 18, 164, 144, WARM_BG, LINE, 2, 10);
    if (kind === 'threeDays') {
      s += saltDish(48, 114, 104, 24, { wet: true }) +
        dot(62, 54, 14, '#fef08a', AMBER) + dot(100, 54, 14, '#fef08a', AMBER) + dot(138, 54, 14, '#fef08a', AMBER) +
        vaporDots([[54, 90], [82, 84], [116, 86], [142, 92]]);
    } else if (kind === 'glassDish') {
      s += saltDish(48, 106, 104, 26, { glass: true, wet: true }) +
        vaporDots([[60, 74], [96, 68], [134, 74]]);
    } else if (kind === 'otherReader') {
      s += scaleIcon(58, 96, 84, 46) + saltDish(70, 82, 60, 14, { wet: false }) +
        dot(64, 46, 12, '#fde68a', LINE) + dot(136, 46, 12, '#fed7aa', LINE) +
        KL.svg.arrow(82, 46, 118, 46, SLATE, 2.6);
    } else if (kind === 'dryRoom') {
      s += saltDish(42, 116, 92, 22, { wet: false }) + humidDial(136, 64, 30, 50);
    } else if (kind === 'tightLid') {
      s += saltDish(48, 112, 104, 24, { lid: true, wet: false }) +
        vaporDots([[54, 62], [96, 56], [140, 62]]);
    } else if (kind === 'wideTray') {
      s += saltDish(28, 116, 144, 18, { wide: true, wet: true }) +
        vaporDots([[44, 80], [76, 74], [108, 76], [142, 82]]);
    }
    return s;
  }

  function drawMassResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#eff6ff' : ans === 2 ? '#f0fdf4' : WHITE;
    var bd = ans === 0 ? BLUE : ans === 2 ? GREEN : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      scaleIcon(240, 96, 86, 48) +
      saltDish(252, 82, 62, 14, { wet: ans === 0 });
    if (ans === 0) {
      s += KL.svg.arrow(352, 116, 352, 54, BLUE, 4.4);
    } else if (ans === 1) {
      s += path('M338,80 H362 M338,92 H362', SLATE, 3.8, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(352, 54, 352, 116, GREEN, 4.4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'pureDrop') {
      s += dot(cx, cy + 2, 9, FILM_BG, BLUE);
    } else if (kind === 'saltStreak') {
      s += rect(cx - 16, cy - 10, 32, 20, '#1e293b', LINE, 1.2, 4) +
        path('M' + (cx - 10) + ',' + cy + ' Q' + cx + ',' + (cy - 6) + ' ' + (cx + 10) + ',' + (cy + 3), WHITE, 4, ' stroke-linecap="round"');
    } else if (kind === 'dishPaint') {
      s += rect(cx - 16, cy - 10, 32, 20, '#94a3b8', LINE, 1.2, 4) +
        rect(cx - 6, cy - 4, 14, 10, '#e2e8f0', null, 0, 2);
    } else if (kind === 'machineCut') {
      s += rect(cx - 12, cy - 8, 16, 16, WHITE, SLATE, 1.3, 1) +
        path('M' + (cx + 8) + ',' + (cy - 12) + ' L' + (cx + 8) + ',' + (cy + 12), RED, 2.2);
    } else if (kind === 'softClay') {
      s += oval(cx, cy + 2, 13, 9, '#d6d3d1', SLATE);
    } else if (kind === 'crystalCube') {
      s += saltGrain(cx - 12, cy - 10, 12, false) + saltGrain(cx + 1, cy - 2, 12, false);
    } else if (kind === 'bigHolds') {
      s += saltGrain(cx - 9, cy - 9, 18, false) + dot(cx + 11, cy + 10, 3, BLUE);
    } else if (kind === 'fineWrong') {
      s += saltGrain(cx - 6, cy - 6, 12, false) + crossMark(cx, cy, 7);
    } else if (kind === 'impureWet') {
      s += saltGrain(cx - 12, cy - 6, 12, true) + dot(cx + 9, cy - 2, 4, AMBER, LINE) + dot(cx + 9, cy + 10, 3, BLUE);
    } else if (kind === 'antiCake') {
      s += saltGrain(cx - 15, cy - 6, 11, false) + dot(cx, cy, 3, AMBER) + saltGrain(cx + 5, cy - 6, 11, false);
    } else if (kind === 'addSugar') {
      s += rect(cx - 14, cy - 10, 28, 20, '#fef9c3', AMBER, 1.3, 3);
    } else if (kind === 'wetPack') {
      s += rect(cx - 12, cy - 12, 24, 24, FILM_BG, BLUE, 1.4, 3) + dot(cx, cy + 4, 4, BLUE);
    } else if (kind === 'lumpBlock') {
      s += rect(cx - 14, cy - 14, 28, 7, '#cbd5e1', LINE, 1.2, 2) +
        rect(cx - 10, cy - 3, 20, 16, WHITE, SLATE, 1.8, 4);
    } else if (kind === 'jarEmpty') {
      s += rect(cx - 11, cy - 12, 22, 24, WHITE, SLATE, 1.4, 4);
    } else if (kind === 'saltLight') {
      s += saltGrain(cx - 6, cy, 12, false) + KL.svg.arrow(cx, cy - 2, cx, cy - 16, SLATE, 2.2);
    } else if (kind === 'lidOld') {
      s += rect(cx - 14, cy - 8, 28, 16, '#cbd5e1', SLATE, 1.4, 3);
    } else if (kind === 'saltRust') {
      s += rect(cx - 14, cy - 12, 28, 10, RUST, '#78350f', 1.3, 2) +
        dot(cx - 6, cy + 6, 3, BLUE) + dot(cx + 6, cy + 6, 3, BLUE);
    } else if (kind === 'airDry') {
      s += dot(cx, cy, 10, '#fef08a', AMBER);
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(229, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'mass') {
      s += drawMassEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, BLUE, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawMassResult(c.answer);
      }
      s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      s += clueRow(46 + 82 * i, row, 'ABC'[i], i === c.answer, done);
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 7);
      }).join('') + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-salt-lump-w', '.c8mu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8mu .wk-seg{flex-wrap:wrap}.c8mu .wk-seg button{min-height:46px;min-width:48px}.c8mu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8mu'), redraw = [];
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, MASS_CASES: MASS_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, saltGrain: saltGrain,
      saltBridge: saltBridge, vaporDots: vaporDots, saltJar: saltJar,
      saltDish: saltDish, humidDial: humidDial, scaleIcon: scaleIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-salt-lump/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
