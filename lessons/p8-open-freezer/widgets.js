/* Widget for p8-open-freezer: (1) whether the top ice-cream tub in a supposed open-top chest
 * freezer (room 27 °C, top tub −18 °C) gets warmer, stays about the same, or gets colder after
 * one change: standing fan blowing across the rim, sticking a new price tag outside, another
 * person reading with the same thermometer, placing a clear glass lid on top, moving that tub
 * down to the bottom, pouring in a fresh −5 °C tub right next to it; (2) reading six real-world
 * freezer clues (thin white mist on opening, white frost on inner wall, cool-free outer wall,
 * warm breeze behind the freezer, compressor cycling on after a pause, fogged glass lid on
 * opening).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kWh|đồng|giờ|phút|ngày|tuần|câu|hộp|tủ|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kWh|VND|hours?|minutes?|days?|weeks?|cases?|tubs?|freezers?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
    WARM_BG = '#fff7ed', COLD_BG = '#dbeafe', COLD_DEEP = '#bfdbfe',
    WALL = '#94a3b8', WALL_DARK = '#475569',
    TUB = '#fbcfe8', TUB_LINE = '#be185d',
    COIL = '#1d4ed8', GLASS = '#e0f2fe',
    RED = '#dc2626', ORANGE = '#ea580c', AMBER = '#d97706',
    GREEN = '#15803d', BLUE = '#2563eb', WHITE = '#ffffff';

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

  /** Dark blue zigzag cooling coil segment */
  function coilZigzag(x1, x2, y, amp) {
    var a = amp || 4, steps = 6, dx = (x2 - x1) / steps, d = 'M' + r1(x1) + ',' + r1(y);
    for (var i = 1; i <= steps; i++) {
      d += ' L' + r1(x1 + dx * i) + ',' + r1(y + (i % 2 ? -a : a));
    }
    return path(d, COIL, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /** Pink ice-cream tub */
  function iceTub(x, y, w, h, warm) {
    var fill = warm ? '#fed7aa' : TUB, st = warm ? ORANGE : TUB_LINE;
    return rect(x, y, w, h, fill, st, 1.5, 4) +
      rect(x - 1.5, y - 2, w + 3, 4, fill, st, 1.2, 2);
  }

  /** Open-top chest freezer (wide low box, thick gray walls, cold blue air, pink tubs).
   *  opts: { lid, redLine, overstack, coil, coilBottom, tubs, warmTub, frost } */
  function chestFreezer(x, y, w, h, opts) {
    var o = opts || {}, t = o.wall || 9;
    var ix = x + t, iy = y + 3, iw = w - 2 * t, ih = h - t - 3;
    var out = rect(ix, iy, iw, ih, COLD_BG, null, 0, 2);
    if (o.frost) {
      out += rect(ix, iy + 6, 4, ih - 10, WHITE, '#93c5fd', 1, 2) +
        rect(ix + iw - 4, iy + 6, 4, ih - 10, WHITE, '#93c5fd', 1, 2);
    }
    if (o.redLine) {
      out += path('M' + r1(ix + 2) + ',' + r1(iy + 16) + ' H' + r1(ix + iw - 2), RED, 2.2, ' stroke-dasharray="5 3"');
    }
    if (o.tubs !== false) {
      var tw = (iw - 18) / 3, th = Math.min(18, ih * 0.34);
      for (var i = 0; i < 3; i++) {
        out += iceTub(ix + 5 + i * (tw + 4), iy + ih - th - 4, tw, th, false);
        if (!o.bottomOnly) {
          out += iceTub(ix + 5 + i * (tw + 4), iy + ih - 2 * th - 10, tw, th, o.warmTub && i === 2);
        }
      }
      if (o.overstack) {
        out += iceTub(ix + 5 + (tw + 4), iy - 10, tw, th, true);
      }
    }
    if (o.coil !== false) {
      var cy = o.coilBottom ? (iy + ih - 5) : (iy + 9);
      out += coilZigzag(ix + 6, ix + iw - 6, cy, 3.5);
    }
    /* U-shaped thick gray walls (left, bottom, right) */
    out += rect(x, y, t, h, WALL, WALL_DARK, 1.6, 2) +
      rect(x + w - t, y, t, h, WALL, WALL_DARK, 1.6, 2) +
      rect(x, y + h - t, w, t, WALL, WALL_DARK, 1.6, 2);
    if (o.lid) {
      out += rect(x + 2, y - 6, w - 4, 6, GLASS, BLUE, 1.8, 3);
    }
    return out;
  }

  /** Upright freezer (tall box, open front on right side, shelves with pink tubs). */
  function uprightFreezer(x, y, w, h, opts) {
    var o = opts || {}, t = o.wall || 8;
    var ix = x + t, iy = y + t, iw = w - t - 2, ih = h - 2 * t;
    var out = rect(ix, iy, iw, ih, COLD_BG, null, 0, 2);
    /* Top, left, bottom thick gray walls; right side is open front */
    out += rect(x, y, w, t, WALL, WALL_DARK, 1.6, 2) +
      rect(x, y, t, h, WALL, WALL_DARK, 1.6, 2) +
      rect(x, y + h - t, w, t, WALL, WALL_DARK, 1.6, 2);
    /* Two shelves with tubs */
    [0.36, 0.68].forEach(function (f) {
      var sy = iy + ih * f;
      out += path('M' + r1(ix + 2) + ',' + r1(sy) + ' H' + r1(ix + iw - 2), WALL_DARK, 2.2) +
        iceTub(ix + 6, sy - 16, iw * 0.4, 14, false) +
        iceTub(ix + 10 + iw * 0.4, sy - 16, iw * 0.38, 14, false);
    });
    out += iceTub(ix + 6, iy + ih - 16, iw * 0.4, 14, false);
    if (o.doorOpen) {
      out += path('M' + r1(x + w) + ',' + r1(y) + ' L' + r1(x + w + 14) + ',' + r1(y - 6) +
        ' V' + r1(y + h - 6) + ' L' + r1(x + w) + ',' + r1(y + h), WALL_DARK, 2.2);
    }
    return out;
  }

  function fanIcon(cx, cy, r) {
    var out = dot(cx, cy, r, WHITE, LINE) +
      oval(cx, cy - r * 0.45, r * 0.28, r * 0.42, '#93c5fd', BLUE) +
      oval(cx + r * 0.4, cy + r * 0.25, r * 0.28, r * 0.42, '#93c5fd', BLUE, 120) +
      oval(cx - r * 0.4, cy + r * 0.25, r * 0.28, r * 0.42, '#93c5fd', BLUE, 240) +
      dot(cx, cy, 3, LINE);
    return out;
  }

  function thermIcon(x, y, h, warm) {
    var col = warm ? RED : BLUE;
    return rect(x - 4, y, 8, h, WHITE, LINE, 1.5, 4) +
      rect(x - 2, y + (warm ? h * 0.28 : h * 0.62), 4, warm ? h * 0.72 : h * 0.38, col, null, 0, 2) +
      dot(x, y + h + 2, 6, col, LINE);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Top tub warmer or colder? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var TEMP_OPTS = [
    q('Ấm hơn', 'Warmer'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lạnh hơn', 'Colder')
  ];
  function tCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'temp', kind: kind, tag: tag, keys: [0, 1, 2], opts: TEMP_OPTS, answer: answer, ask: ask, why: why };
  }
  var TEMP_CASES = [
    tCase('t1', 'fan', q('quạt thổi ngang miệng tủ', 'fan blows across top'), 0,
      q('Giả sử tủ kem nằm để hở trong phòng 27 °C, hộp kem trên cùng đang −18 °C. Nếu bật quạt cây thổi ngang sát miệng tủ thì hộp kem đó ra sao?',
        'Suppose an open-top chest freezer sits in a 27 °C room with the top tub at −18 °C. If a standing fan blows across the rim, how does that tub change?'),
      q('Gió quạt cuốn lớp không khí lạnh ra khỏi tủ và đẩy không khí ấm vô thế chỗ, nên hộp kem trên cùng ấm hơn.',
        'The fan sweeps cold air out and mixes warm room air in, so the top tub gets warmer.')),
    tCase('t2', 'priceTag', q('dán bảng giá ngoài vỏ', 'price tag on outside'), 1,
      q('Giả sử tủ kem nằm để hở trong phòng 27 °C, hộp kem trên cùng đang −18 °C. Nếu dán thêm một tờ bảng giá mới bên ngoài vách tủ thì hộp kem ra sao?',
        'Suppose an open-top chest freezer sits in a 27 °C room with the top tub at −18 °C. If you stick a new price tag on the outer wall, how does the tub change?'),
      q('Tờ giấy dán bên ngoài vỏ tủ không làm đổi lớp không khí lạnh bên trong, nên hộp kem gần như vẫn thế.',
        'A paper tag on the outside does not change the cold air inside, so the tub stays about the same.')),
    tCase('t3', 'otherPerson', q('đổi người đo cùng nhiệt kế', 'other person measures'), 1,
      q('Giả sử tủ kem nằm để hở trong phòng 27 °C, hộp kem trên cùng đang −18 °C. Nếu đổi bạn khác cầm cùng chiếc nhiệt kế đó để đo thì hộp kem ra sao?',
        'Suppose an open-top chest freezer sits in a 27 °C room with the top tub at −18 °C. If another person reads it with the same thermometer, how does the tub change?'),
      q('Đổi người đo nhưng tủ, phòng và nhiệt kế giữ nguyên thì nhiệt độ hộp kem gần như vẫn thế.',
        'Changing who takes the reading while keeping the freezer, room and thermometer unchanged leaves the tub about the same.')),
    tCase('t4', 'glassLid', q('đậy tấm kính trong lên', 'clear glass lid on top'), 2,
      q('Giả sử tủ kem nằm để hở trong phòng 27 °C, hộp kem trên cùng đang −18 °C. Nếu kéo tấm kính trong đậy kín miệng tủ lại thì hộp kem ra sao?',
        'Suppose an open-top chest freezer sits in a 27 °C room with the top tub at −18 °C. If you slide a clear glass lid across the top, how does the tub change?'),
      q('Tấm kính chắn luồng khí ấm trộn vào miệng tủ nên hộp kem trên cùng giữ lạnh tốt hơn và lạnh hơn.',
        'The glass lid blocks warm room air from mixing in at the top, so the top tub gets colder.')),
    tCase('t5', 'moveBottom', q('dời hộp xuống tận đáy tủ', 'move tub to bottom'), 2,
      q('Giả sử tủ kem nằm để hở trong phòng 27 °C, hộp kem trên cùng đang −18 °C. Nếu dời chính hộp kem đó xuống tận đáy tủ thì nó ra sao?',
        'Suppose an open-top chest freezer sits in a 27 °C room with the top tub at −18 °C. If you move that same tub down to the very bottom, how does it change?'),
      q('Không khí lạnh nhất nặng hơn nên chìm và tụ sát đáy tủ, làm hộp kem dời xuống đáy lạnh hơn.',
        'The coldest air is densest and settles at the bottom of the chest, so moving the tub down makes it colder.')),
    tCase('t6', 'warmTubs', q('đổ kế bên thùng −5 °C', 'add −5 °C tub beside'), 0,
      q('Giả sử tủ kem nằm để hở trong phòng 27 °C, hộp kem trên cùng đang −18 °C. Nếu vừa đặt sát bên một thùng kem mới còn −5 °C thì hộp cũ ra sao?',
        'Suppose an open-top chest freezer sits in a 27 °C room with the top tub at −18 °C. If you place a fresh −5 °C tub right next to it, how does the old tub change?'),
      q('Thùng kem −5 °C ấm hơn truyền bớt nhiệt sang hộp −18 °C nằm sát cạnh, nên hộp kem ban đầu ấm hơn.',
        'The warmer −5 °C tub transfers heat to the −18 °C tub beside it, so the original tub gets warmer.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['smokeFire', q('tủ có khói cháy', 'smoke from fire')],
      ['coldMist', q('hơi nước tụ giọt', 'vapor condenses')],
      ['iceFly', q('đá bay thành bụi', 'ice turns dust')]
    ], 1,
      q('Vừa mở tủ đông thấy làn khói trắng mỏng lơ lửng rồi chìm xuống. Dấu này nói gì?',
        'Opening a freezer shows a thin white mist hanging and sinking. What does this clue say?'),
      q('Hơi nước trong không khí phòng gặp lạnh tụ thành các giọt nước li ti trông như làn khói trắng (Ý B).',
        'Water vapor from room air cools into tiny liquid droplets that look like white mist (Choice B).')),
    cCase('u2', [
      ['iceLeak', q('kem chảy ra vách', 'ice cream leaks')],
      ['paintPeel', q('sơn vách bị bong', 'wall paint peels')],
      ['vaporFreeze', q('hơi phòng đông lại', 'room vapor freezes')]
    ], 2,
      q('Sau nhiều ngày sử dụng, vách trong của tủ đông bám một lớp tuyết trắng xốp. Dấu này nói gì?',
        'After days of use, a fluffy white layer of frost builds up on the inner freezer wall. What does this clue say?'),
      q('Hơi nước từ không khí phòng lọt vô gặp vách rất lạnh đã đông lại thành lớp tuyết trắng (Ý C).',
        'Water vapor entering from the room freezes onto the very cold inner wall as white frost (Choice C).')),
    cCase('u3', [
      ['fridgeOff', q('tủ đã mất điện', 'freezer is off')],
      ['ironCold', q('vỏ sắt giữ nóng', 'metal holds heat')],
      ['foamWall', q('vách có lớp xốp', 'foam in the wall')]
    ], 2,
      q('Sờ tay vào vách ngoài tủ đông đang chạy −18 °C thấy gần như không lạnh. Dấu này nói gì?',
        'Touching the outer wall of a freezer running at −18 °C does not feel cold. What does this clue say?'),
      q('Bên trong vách tủ có lớp xốp dẫn nhiệt kém nên ngăn nhiệt phòng truyền nhanh vô trong (Ý C).',
        'Foam insulation inside the wall conducts heat poorly, slowing room heat from getting in (Choice C).')),
    cCase('u4', [
      ['heatOut', q('nhiệt tủ thải ra', 'heat pumped out')],
      ['wallFire', q('dây điện đang cháy', 'wire is burning')],
      ['sunBack', q('nắng chiếu sau tủ', 'sun hits the back')]
    ], 0,
      q('Đứng phía sau lưng tủ đông đang chạy thấy có luồng gió ấm thổi ra. Dấu này nói gì?',
        'Standing behind a running freezer, you feel a warm breeze blowing out. What does this clue say?'),
      q('Máy của tủ lấy nhiệt từ bên trong tủ và thải lượng nhiệt ấy ra phía sau lưng tủ (Ý A).',
        'The freezer unit pulls heat out of the inside and releases that heat out the back (Choice A).')),
    cCase('u5', [
      ['warmCycle', q('tủ ấm, máy chạy', 'warms, unit runs')],
      ['unitBroke', q('máy vừa bị hỏng', 'unit just broke')],
      ['powerCut', q('điện nhà chập chờn', 'power is failing')]
    ], 0,
      q('Máy của tủ đông im ắng một lúc rồi tự kêu rì rì chạy lại, lặp đi lặp lại trong ngày. Dấu này nói gì?',
        'A freezer’s motor goes quiet for a while and then hums back on again through the day. What does this clue say?'),
      q('Nhiệt từ ngoài lọt vô làm tủ ấm lên một chút, nên máy tự chạy tiếp để giữ tủ đủ lạnh (Ý A).',
        'Heat creeping in warms the freezer slightly, so the unit turns back on to keep it cold (Choice A).')),
    cCase('u6', [
      ['glassMelt', q('kính đang bị tan', 'glass is melting')],
      ['dewGlass', q('hơi đọng lên kính', 'vapor on cold lid')],
      ['dustDrop', q('bụi rơi kín mặt', 'dust coats glass')]
    ], 1,
      q('Nắp kính tủ đông đang trong veo, vừa kéo mở ra tiếp xúc khí phòng đã mờ đục hẳn. Dấu này nói gì?',
        'A clear freezer glass lid turns foggy as soon as it slides open to room air. What does this clue say?'),
      q('Hơi nước trong không khí phòng gặp mặt kính rất lạnh liền ngưng tụ thành lớp sương mờ (Ý B).',
        'Water vapor in room air hits the very cold glass and condenses into a misty film (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'temp', task: 'p8tk-t1',
      name: q('Hộp kem trên cùng ấm lên hay lạnh thêm?', 'Does the top ice-cream tub get warmer or colder?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết ở tủ kem nằm để hở (phòng 27 °C, hộp trên cùng −18 °C). Con đoán nhiệt độ hộp đó đổi ra sao.',
        'Each case changes one detail of a supposed open chest freezer (27 °C room, top tub −18 °C). Guess how its temperature changes.'),
      cases: TEMP_CASES
    },
    {
      id: 'clue', task: 'p8tk-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thật quanh tủ đông siêu thị hoặc tủ ở nhà rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world clue around a supermarket or home freezer, then pick Choice A, B or C.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawTempEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = rect(18, 18, 164, 144, WARM_BG, LINE, 2, 10);
    if (kind === 'fan') {
      s += chestFreezer(66, 76, 104, 72, { coil: true }) +
        fanIcon(42, 62, 16) +
        path('M60,56 H94 M60,66 H102', ORANGE, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'priceTag') {
      s += chestFreezer(38, 72, 124, 76, { coil: true }) +
        rect(112, 102, 34, 24, '#fef08a', AMBER, 1.8, 3) +
        path('M118,110 H140 M118,118 H134', LINE, 2);
    } else if (kind === 'otherPerson') {
      s += chestFreezer(38, 76, 124, 72, { coil: true }) +
        dot(72, 42, 10, '#fde68a', LINE) + dot(128, 42, 10, '#fed7aa', LINE) +
        thermIcon(100, 34, 32, false);
    } else if (kind === 'glassLid') {
      s += chestFreezer(38, 76, 124, 72, { coil: true, lid: true });
    } else if (kind === 'moveBottom') {
      s += chestFreezer(38, 72, 124, 76, { coil: true, bottomOnly: true }) +
        iceTub(86, 82, 28, 16, false) +
        KL.svg.arrow(100, 100, 100, 120, BLUE, 3);
    } else if (kind === 'warmTubs') {
      s += chestFreezer(38, 72, 124, 76, { coil: true, warmTub: true });
    }
    return s;
  }

  function drawTempResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#fef2f2' : ans === 2 ? '#eff6ff' : WHITE;
    var bd = ans === 0 ? RED : ans === 2 ? BLUE : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      chestFreezer(236, 78, 96, 68, { coil: true, lid: ans === 2 }) +
      thermIcon(356, 42, 68, ans === 0);
    if (ans === 0) {
      s += KL.svg.arrow(342, 92, 342, 48, RED, 4.2);
    } else if (ans === 1) {
      s += path('M334,74 H352 M334,84 H352', SLATE, 3.6, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(342, 48, 342, 92, BLUE, 4.2);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'smokeFire') {
      s += oval(cx, cy + 8, 9, 6, ORANGE, RED) + oval(cx, cy + 2, 6, 8, '#facc15', ORANGE);
    } else if (kind === 'coldMist') {
      s += oval(cx - 6, cy + 2, 10, 6, COLD_BG, BLUE) + oval(cx + 6, cy - 2, 9, 6, WHITE, BLUE) +
        dot(cx - 4, cy + 12, 2.2, BLUE) + dot(cx + 5, cy + 12, 2.2, BLUE);
    } else if (kind === 'iceFly') {
      s += rect(cx - 10, cy + 2, 12, 12, COLD_DEEP, BLUE, 1.3, 2) +
        dot(cx + 8, cy - 6, 2, SLATE) + dot(cx + 12, cy + 2, 2, SLATE);
    } else if (kind === 'iceLeak') {
      s += iceTub(cx - 12, cy - 6, 24, 14, false) + dot(cx + 12, cy + 12, 3, TUB, TUB_LINE);
    } else if (kind === 'paintPeel') {
      s += rect(cx - 14, cy - 12, 28, 24, WALL, WALL_DARK, 1.3, 2) +
        path('M' + (cx - 4) + ',' + (cy - 4) + ' L' + (cx + 8) + ',' + (cy + 8), WHITE, 3);
    } else if (kind === 'vaporFreeze') {
      s += rect(cx - 16, cy - 14, 8, 28, WALL, WALL_DARK, 1.2, 1) +
        rect(cx - 8, cy - 12, 6, 24, WHITE, BLUE, 1.3, 2) +
        dot(cx + 8, cy - 4, 2.5, BLUE) + dot(cx + 10, cy + 6, 2.5, BLUE);
    } else if (kind === 'fridgeOff') {
      s += rect(cx - 12, cy - 10, 24, 20, WALL, WALL_DARK, 1.3, 2) + crossMark(cx, cy, 6);
    } else if (kind === 'ironCold') {
      s += rect(cx - 14, cy - 10, 28, 20, '#cbd5e1', LINE, 1.4, 2) +
        path('M' + (cx - 8) + ',' + cy + ' H' + (cx + 8), ORANGE, 2.5);
    } else if (kind === 'foamWall') {
      s += rect(cx - 16, cy - 14, 7, 28, WALL, WALL_DARK, 1.1, 1) +
        rect(cx - 9, cy - 14, 18, 28, '#fef9c3', AMBER, 1.2, 1) +
        rect(cx + 9, cy - 14, 7, 28, WALL, WALL_DARK, 1.1, 1) +
        dot(cx - 3, cy - 5, 1.6, AMBER) + dot(cx + 3, cy + 5, 1.6, AMBER);
    } else if (kind === 'heatOut') {
      s += rect(cx - 18, cy - 12, 16, 24, WALL, WALL_DARK, 1.3, 2) +
        KL.svg.arrow(cx + 2, cy - 5, cx + 18, cy - 5, ORANGE, 2.4) +
        KL.svg.arrow(cx + 2, cy + 6, cx + 18, cy + 6, ORANGE, 2.4);
    } else if (kind === 'wallFire') {
      s += path('M' + (cx - 16) + ',' + (cy + 8) + ' Q' + cx + ',' + (cy - 4) + ' ' + (cx + 16) + ',' + (cy + 8), INK, 2.2) +
        oval(cx, cy - 4, 6, 8, ORANGE, RED);
    } else if (kind === 'sunBack') {
      s += dot(cx + 6, cy - 6, 8, '#facc15', AMBER) + rect(cx - 18, cy - 8, 12, 22, WALL, WALL_DARK, 1.2, 2);
    } else if (kind === 'warmCycle') {
      s += thermIcon(cx - 8, cy - 14, 22, true) + dot(cx + 10, cy, 8, COLD_BG, BLUE) +
        path('M' + (cx + 6) + ',' + cy + ' H' + (cx + 14), BLUE, 2.2);
    } else if (kind === 'unitBroke') {
      s += dot(cx, cy, 11, '#e2e8f0', LINE) + crossMark(cx, cy, 6);
    } else if (kind === 'powerCut') {
      s += path('M' + (cx + 2) + ',' + (cy - 14) + ' L' + (cx - 8) + ',' + (cy + 2) + ' H' + (cx + 1) + ' L' + (cx - 3) + ',' + (cy + 14), AMBER, 2.6);
    } else if (kind === 'glassMelt') {
      s += rect(cx - 14, cy - 8, 28, 10, GLASS, BLUE, 1.3, 2) + dot(cx - 4, cy + 10, 3, BLUE) + dot(cx + 6, cy + 12, 3, BLUE);
    } else if (kind === 'dewGlass') {
      s += rect(cx - 16, cy - 10, 32, 20, GLASS, BLUE, 1.4, 3) +
        dot(cx - 8, cy - 2, 2.2, WHITE, BLUE) + dot(cx, cy + 3, 2.2, WHITE, BLUE) + dot(cx + 8, cy - 3, 2.2, WHITE, BLUE);
    } else if (kind === 'dustDrop') {
      s += rect(cx - 16, cy + 4, 32, 8, GLASS, LINE, 1.2, 2) +
        dot(cx - 8, cy - 6, 2, SLATE) + dot(cx, cy - 10, 2, SLATE) + dot(cx + 8, cy - 4, 2, SLATE);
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
    if (c.game === 'temp') {
      s += drawTempEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, BLUE, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawTempResult(c.answer);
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
    KL.ui.addStyle('p8-open-freezer-w', '.p8tk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8tk .wk-seg{flex-wrap:wrap}.p8tk .wk-seg button{min-height:46px;min-width:48px}.p8tk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8tk'), redraw = [];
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
    marks: marks, TEMP_CASES: TEMP_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, coilZigzag: coilZigzag,
      iceTub: iceTub, chestFreezer: chestFreezer, uprightFreezer: uprightFreezer,
      fanIcon: fanIcon, thermIcon: thermIcon, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-open-freezer/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
