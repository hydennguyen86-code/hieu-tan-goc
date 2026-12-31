/* Widget for p8-boat-rudder: (1) whether a supposed sample boat (medium speed, 20-degree rudder
 * angle, medium rudder board) turns faster, about the same, or slower when one thing changes:
 * throttling down to go much slower, throttling up so the propeller blasts more water onto the
 * rudder, fitting a larger rudder at the same angle, repainting the wooden tiller, swapping a
 * small bow flag, reducing the rudder angle to 5 degrees; (2) reading six real-world clues about
 * boat steering (stern sweeping left while bow turns right, stationary boat ignoring tiller moves,
 * tiller left while rudder points right, excessive angle causing swirling water and drag, letting
 * go so the rudder straightens itself, tiller feeling heavier at higher speed).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|N|giây|độ|câu|lần|chặng|bộ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|N|s|sec|degrees?|cases?|tries|stages?|sets?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    WATER = '#e0f2fe', DEEP = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    WOOD = '#b45309', HULL = '#d97706', HULL_IN = '#fef3c7', TILLER = '#78350f',
    RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706', TEAL = '#0d9488';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"' : '') + '/>';
  }
  function rad(deg) { return deg * Math.PI / 180; }

  /** Top-down wooden Mekong river boat facing UP (bow at top, stern at bottom).
   *  Because the boat faces UP: screen-left = boat's LEFT, screen-right = boat's RIGHT!
   *  rudderDeg > 0 tilts the rudder board to the RIGHT (and tiller to the LEFT), pushing stern LEFT and bow RIGHT.
   *  opts: { rudderDeg, rudderLen, tillerLen, tillerColor, flagColor, noRudder, rudderPosY } */
  function boatTop(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var halfL = 44 * k, halfW = 16 * k;
    var topY = cy - halfL, botY = cy + halfL;
    var hullD = 'M' + r1(cx) + ',' + r1(topY) +
      ' Q' + r1(cx + halfW) + ',' + r1(cy - 18 * k) + ' ' + r1(cx + halfW * 0.85) + ',' + r1(botY) +
      ' L' + r1(cx - halfW * 0.85) + ',' + r1(botY) +
      ' Q' + r1(cx - halfW) + ',' + r1(cy - 18 * k) + ' ' + r1(cx) + ',' + r1(topY) + ' Z';
    var inD = 'M' + r1(cx) + ',' + r1(topY + 9 * k) +
      ' Q' + r1(cx + halfW * 0.68) + ',' + r1(cy - 14 * k) + ' ' + r1(cx + halfW * 0.6) + ',' + r1(botY - 5 * k) +
      ' L' + r1(cx - halfW * 0.6) + ',' + r1(botY - 5 * k) +
      ' Q' + r1(cx - halfW * 0.68) + ',' + r1(cy - 14 * k) + ' ' + r1(cx) + ',' + r1(topY + 9 * k) + ' Z';
    var out = '<path d="' + hullD + '" fill="' + HULL + '" stroke="' + LINE + '" stroke-width="' + r1(1.8 * k) + '"/>' +
      '<path d="' + inD + '" fill="' + HULL_IN + '" stroke="' + WOOD + '" stroke-width="' + r1(1.1 * k) + '"/>' +
      /* Two wooden thwarts */
      path('M' + r1(cx - halfW * 0.62) + ',' + r1(cy - 10 * k) + ' H' + r1(cx + halfW * 0.62) +
        ' M' + r1(cx - halfW * 0.62) + ',' + r1(cy + 14 * k) + ' H' + r1(cx + halfW * 0.62), WOOD, r1(2.2 * k));
    if (o.flagColor) {
      out += path('M' + r1(cx) + ',' + r1(topY + 3 * k) + ' V' + r1(topY - 12 * k), LINE, r1(1.5 * k)) +
        poly(r1(cx) + ',' + r1(topY - 12 * k) + ' ' + r1(cx + 12 * k) + ',' + r1(topY - 8 * k) + ' ' + r1(cx) + ',' + r1(topY - 4 * k), o.flagColor, LINE, 1);
    }
    if (!o.noRudder) {
      var px = cx, py = (typeof o.rudderPosY === 'number') ? o.rudderPosY : botY;
      var a = rad(o.rudderDeg || 0);
      var rLen = (o.rudderLen || 22) * k;
      var tLen = (o.tillerLen || 28) * k;
      /* Rudder points DOWN (+y) and RIGHT (+x) for positive rudderDeg */
      var rx = px + Math.sin(a) * rLen, ry = py + Math.cos(a) * rLen;
      /* Tiller lies on the SAME line through the pivot, pointing UP (-y) and LEFT (-x) */
      var tx = px - Math.sin(a) * tLen, ty = py - Math.cos(a) * tLen;
      out += path('M' + r1(px) + ',' + r1(py) + ' L' + r1(rx) + ',' + r1(ry), '#1e293b', r1(4.2 * k), ' stroke-linecap="round"') +
        path('M' + r1(px) + ',' + r1(py) + ' L' + r1(tx) + ',' + r1(ty), o.tillerColor || TILLER, r1(3.2 * k), ' stroke-linecap="round"') +
        dot(px, py, 3.8 * k, '#ffffff', INK);
    }
    return out;
  }

  /** Side-view stern section showing submerged rudder behind propeller, vertical shaft, tiller inside boat. */
  function sternSide(x, y, s) {
    var k = s || 1;
    var wy = y + 36 * k;
    return rect(x, y, 220 * k, 108 * k, '#f0f9ff', LINE, 1.8, 8) +
      rect(x + 2, wy, 216 * k, 108 * k - 36 * k - 2, DEEP, null, 0, 4) +
      path('M' + r1(x + 2) + ',' + r1(wy) + ' H' + r1(x + 218 * k), SURF, 2) +
      /* Boat hull stern (left half, pointing left) */
      poly(r1(x + 12 * k) + ',' + r1(y + 18 * k) + ' ' + r1(x + 128 * k) + ',' + r1(y + 18 * k) + ' ' +
        r1(x + 118 * k) + ',' + r1(wy + 16 * k) + ' ' + r1(x + 12 * k) + ',' + r1(wy + 16 * k), HULL, LINE, 1.8) +
      /* Propeller shaft + blades under stern */
      path('M' + r1(x + 90 * k) + ',' + r1(wy + 16 * k) + ' L' + r1(x + 132 * k) + ',' + r1(wy + 34 * k), SLATE, 3 * k) +
      path('M' + r1(x + 132 * k) + ',' + r1(wy + 24 * k) + ' V' + r1(wy + 44 * k), INK, 3.2 * k, ' stroke-linecap="round"') +
      /* Rudder post (vertical), submerged rudder blade, tiller pointing forward into boat */
      path('M' + r1(x + 150 * k) + ',' + r1(y + 16 * k) + ' V' + r1(wy + 48 * k), INK, 3.2 * k) +
      rect(x + 150 * k, wy + 14 * k, 24 * k, 34 * k, '#334155', INK, 1.6, 3) +
      path('M' + r1(x + 150 * k) + ',' + r1(y + 18 * k) + ' L' + r1(x + 96 * k) + ',' + r1(y + 14 * k), TILLER, 4 * k, ' stroke-linecap="round"') +
      dot(x + 150 * k, y + 18 * k, 3.5 * k, '#ffffff', INK) +
      /* Water flow from prop onto rudder */
      KL.svg.arrow(x + 136 * k, wy + 32 * k, x + 196 * k, wy + 32 * k, BLUE, 2.8);
  }

  /** Downward water flow arrows (from bow toward stern). */
  function flowDown(xs, y1, y2, color, w) {
    return xs.map(function (x) { return KL.svg.arrow(x, y1, x, y2, color || SURF, w || 2.8); }).join('');
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does the boat turn faster or slower? Answers: [2, 0, 0, 1, 1, 2] ---------- */
  var TURN_OPTS = [
    q('Nhanh hơn', 'Faster'),
    q('Gần như vẫn thế', 'About the same'),
    q('Chậm hơn', 'Slower')
  ];
  function tCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'turn', kind: kind, tag: tag, keys: [0, 1, 2], opts: TURN_OPTS, answer: answer, ask: ask, why: why };
  }
  var TURN_CASES = [
    tCase('s1', 'slowDown', q('giảm máy chạy chậm', 'throttle way down'), 2,
      q('Giả sử ghe mẫu đang chạy vừa, tấm lái cỡ vừa chéo 20 độ. Bác giảm máy cho ghe chạy chậm hẳn lại. Ghe quay ra sao?',
        'Suppose the sample boat cruises at medium speed with a medium rudder angled 20 degrees. You throttle way down. How does it turn?'),
      q('Nước chảy qua tấm lái yếu đi nên lực đẩy sang bên nhỏ lại, ghe quay chậm hơn.',
        'Slower water past the rudder makes a smaller sideways push, so the boat turns slower.')),
    tCase('s2', 'speedUp', q('tăng máy phun mạnh', 'throttle up harder'), 0,
      q('Giả sử ở lần bẻ lái mẫu ấy, bác tăng máy để chân vịt phun nước mạnh hơn thẳng vào tấm lái. Ghe quay ra sao?',
        'Suppose on that same sample turn, you throttle up so the propeller blasts stronger water onto the rudder. How does it turn?'),
      q('Dòng nước qua tấm lái mạnh hơn làm lực đẩy ngang vào đuôi lớn hơn, ghe quay nhanh hơn.',
        'Faster water hitting the rudder creates a larger sideways push on the stern, turning the boat faster.')),
    tCase('s3', 'bigRudder', q('tấm lái to hơn', 'larger rudder board'), 0,
      q('Giả sử bác thay tấm lái cỡ vừa bằng tấm lái bản to hơn, vẫn giữ góc lái 20 độ và cùng tốc độ. Ghe quay ra sao?',
        'Suppose you fit a larger rudder board, keeping the same 20-degree angle and boat speed. How does it turn?'),
      q('Tấm lái rộng hơn đổi hướng được nhiều nước hơn nên lực đẩy ngang lớn hơn, ghe quay nhanh hơn.',
        'A larger rudder deflects more water, creating a stronger sideways push and a faster turn.')),
    tCase('s4', 'paintTiller', q('sơn lại cần lái', 'repaint the tiller'), 1,
      q('Giả sử bác sơn lại cây cần lái gỗ từ màu nâu sang màu xanh, vẫn giữ nguyên tấm lái, góc 20 độ và tốc độ. Ghe quay ra sao?',
        'Suppose you repaint the wooden tiller from brown to green, keeping the same rudder, 20-degree angle and speed. How does it turn?'),
      q('Màu sơn trên cần lái không đổi dòng nước hay kích thước tấm lái, nên ghe quay gần như vẫn thế.',
        'Paint colour on the tiller changes neither water flow nor rudder size, so the turn stays about the same.')),
    tCase('s5', 'swapFlag', q('đổi lá cờ mũi ghe', 'swap small bow flag'), 1,
      q('Giả sử bác đổi lá cờ nhỏ cắm trên mũi ghe sang màu khác, còn tốc độ và tấm lái chéo 20 độ giữ nguyên. Ghe quay ra sao?',
        'Suppose you swap the small flag at the bow for another colour, keeping speed and the 20-degree rudder unchanged. How does it turn?'),
      q('Lá cờ nhỏ trên mũi không làm đổi lực nước ở tấm lái sau đuôi, nên ghe quay gần như vẫn thế.',
        'A small bow flag does not change the water force on the stern rudder, so the turn stays about the same.')),
    tCase('s6', 'smallAngle', q('chỉ bẻ chéo 5 độ', 'only 5 degrees angle'), 2,
      q('Giả sử vẫn tốc độ và tấm lái ấy, nhưng bác chỉ bẻ lái chéo 5 độ thay vì 20 độ. Ghe quay ra sao?',
        'Suppose at the same speed with the same rudder, you angle the rudder only 5 degrees instead of 20 degrees. How does it turn?'),
      q('Góc lái nhỏ làm dòng nước chỉ lệch đi chút ít, lực đẩy ngang yếu hơn nên ghe quay chậm hơn.',
        'A smaller angle deflects the water much less, giving a weaker sideways push and a slower turn.'))
  ];

  /* ---------- Game 2: What does this clue say? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['bowPull', q('mũi bị kéo sang', 'bow gets pulled')],
      ['sternSwing', q('đuôi văng ngoài', 'stern swings')],
      ['noTurn', q('ghe đi thẳng', 'goes straight')]
    ], 1,
      q('Ghe quay mũi sang phải, nhưng vệt sóng trên sông cho thấy phần đuôi ghe quét rộng sang bên trái. Dấu này nói gì?',
        'The bow turns right, yet the wake shows the stern sweeping wide to the left. What does this clue say?'),
      q('Nước đẩy đuôi ghe dạt sang trái nên khi ghe quay, đuôi luôn văng ra ngoài vòng cua (Ý B).',
        'Water pushes the stern to the left, so the stern always swings wide on a turn (Choice B).')),
    cCase('u2', [
      ['noFlow', q('không nước chảy', 'no water flow')],
      ['brokenWood', q('tấm lái gãy hết', 'rudder broke')],
      ['heavyBoat', q('ghe quá nặng', 'boat too heavy')]
    ], 0,
      q('Tắt máy trên mặt nước lặng, ghe đứng yên; bác đẩy cần lái qua lại mấy lần mà mũi ghe không nhúc nhích. Dấu này nói gì?',
        'Engine off on still water, the boat sits stopped; moving the tiller back and forth does not turn the bow. What does this clue say?'),
      q('Bánh lái chỉ tạo lực khi có dòng nước chảy qua nó; ghe đứng yên so với nước thì xoay tấm lái vô ích (Ý A).',
        'A rudder only pushes sideways when water flows past it; with no flow, turning it does nothing (Choice A).')),
    cCase('u3', [
      ['twoSides', q('hai bên trục', 'two sides')],
      ['looseBolt', q('trục lỏng lẻo', 'loose pivot')],
      ['bentBar', q('cần cong ngược', 'bent tiller')]
    ], 0,
      q('Nhìn từ trên xuống, cần lái đang nằm chéo sang trái thì tấm lái sau đuôi lại nằm chéo sang phải. Dấu này nói gì?',
        'Seen from above, the tiller angles left while the rudder behind the stern angles right. What does this clue say?'),
      q('Cần lái và tấm lái nối cứng ở hai phía trục quay đứng, nên đầu này sang trái thì đầu kia sang phải (Ý A).',
        'Tiller and rudder sit on opposite sides of the vertical pivot, so pushing one left swings the other right (Choice A).')),
    cCase('u4', [
      ['fasterTurn', q('quay gấp hơn', 'sharper turn')],
      ['calmFlow', q('nước chảy êm', 'smooth flow')],
      ['waterStall', q('nước tách tấm', 'flow separates')]
    ], 2,
      q('Bẻ lái quá gắt, phía sau tấm lái nước xoáy cuộn mạnh và chiếc ghe chậm hẳn lại. Dấu này nói gì?',
        'Pushing the rudder way over makes water swirl wildly behind it and slows the boat sharply. What does this clue say?'),
      q('Góc quá lớn (trên khoảng 35–40 độ) làm nước không còn chảy êm sát tấm lái, lực quay giảm mà sức cản tăng (Ý C).',
        'Too large an angle (past about 35–40 degrees) breaks smooth flow off the rudder, cutting turning force and adding drag (Choice C).')),
    cCase('u5', [
      ['magnet', q('nam châm giữ', 'magnet holds')],
      ['rusty', q('trục kẹt rỉ', 'rusty post')],
      ['streamAlign', q('nước đẩy thẳng', 'flow aligns')]
    ], 2,
      q('Ghe đang chạy thẳng, bác hơi bẻ lái rồi buông tay ra thì tấm lái tự xoay trở về nằm thẳng dọc thân ghe. Dấu này nói gì?',
        'While cruising, you angle the rudder slightly and let go; the rudder swings back straight on its own. What does this clue say?'),
      q('Dòng nước chảy dọc thân ghe luôn đẩy tấm lái xoay về vị trí thẳng hàng với dòng chảy khi không có tay giữ (Ý C).',
        'Water flowing past the hull pushes an unheld rudder back into line with the flow (Choice C).')),
    cCase('u6', [
      ['rustMore', q('trục khô dầu', 'dry post')],
      ['biggerPush', q('nước đẩy mạnh', 'stronger push')],
      ['shorterBar', q('cần ngắn đi', 'shorter tiller')]
    ], 1,
      q('Giữ cùng một góc lái, lúc ghe chạy nhanh bác thấy tay giữ cần nặng hơn rõ rệt so với lúc chạy chậm. Dấu này nói gì?',
        'At the same rudder angle, the tiller feels much heavier to hold at high speed than at low speed. What does this clue say?'),
      q('Ghe chạy càng nhanh thì dòng nước đập vào tấm lái càng mạnh, tạo lực lớn hơn nên tay phải giữ nặng hơn (Ý B).',
        'Higher boat speed sends faster water against the rudder, making a larger force for your hand to hold (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'turn', task: 'p8bl-t1',
      name: q('Ghe quay nhanh hơn hay chậm hơn?', 'Does the boat turn faster or slower?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với lần bẻ lái mẫu (chạy vừa, góc 20 độ, tấm lái cỡ vừa). Con đoán ghe quay ra sao.',
        'Each case changes one thing from a supposed sample turn (medium speed, 20 degrees, medium rudder). Guess how it turns.'),
      cases: TURN_CASES
    },
    {
      id: 'clue', task: 'p8bl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu khi lái ghe rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each boating clue carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawTurnEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the turning speed outcome */
    var s = rect(18, 18, 164, 144, WATER, LINE, 2, 10);
    if (kind === 'slowDown') {
      s += flowDown([46, 154], 54, 96, SURF, 2.2) + boatTop(100, 86, 0.92, { rudderDeg: 20 });
    } else if (kind === 'speedUp') {
      s += flowDown([42, 62, 138, 158], 34, 142, BLUE, 3.2) + boatTop(100, 86, 0.92, { rudderDeg: 20 });
    } else if (kind === 'bigRudder') {
      s += flowDown([46, 154], 42, 130, SURF, 2.6) + boatTop(100, 82, 0.92, { rudderDeg: 20, rudderLen: 34 });
    } else if (kind === 'paintTiller') {
      s += flowDown([46, 154], 42, 130, SURF, 2.6) + boatTop(100, 86, 0.92, { rudderDeg: 20, tillerColor: GREEN });
    } else if (kind === 'swapFlag') {
      s += flowDown([46, 154], 42, 130, SURF, 2.6) + boatTop(100, 92, 0.88, { rudderDeg: 20, flagColor: RED });
    } else if (kind === 'smallAngle') {
      s += flowDown([46, 154], 42, 130, SURF, 2.6) + boatTop(100, 86, 0.92, { rudderDeg: 5 });
    }
    return s;
  }

  function drawTurnResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      boatTop(294, 88, 0.86, { rudderDeg: 20 });
    if (ans === 0) {
      s += KL.svg.arrow(300, 42, 344, 52, GREEN, 4.5) + KL.svg.arrow(300, 56, 338, 64, GREEN, 3.2) +
        checkMark(356, 142);
    } else if (ans === 1) {
      s += path('M334,78 H368 M334,94 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(302, 46, 326, 52, RED, 3.2) + crossMark(356, 142, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'bowPull') {
      s += boatTop(cx, cy, 0.34, { rudderDeg: 0 }) + KL.svg.arrow(cx + 2, cy - 14, cx + 18, cy - 14, AMBER, 2.4);
    } else if (kind === 'sternSwing') {
      s += boatTop(cx + 4, cy, 0.34, { rudderDeg: 25 }) + KL.svg.arrow(cx, cy + 14, cx - 18, cy + 14, RED, 2.4);
    } else if (kind === 'noTurn') {
      s += boatTop(cx, cy + 2, 0.34, { rudderDeg: 0 }) + KL.svg.arrow(cx, cy - 10, cx, cy - 18, SLATE, 2.2);
    } else if (kind === 'noFlow') {
      s += boatTop(cx, cy, 0.34, { rudderDeg: 25 }) + crossMark(cx - 14, cy - 10, 4.5);
    } else if (kind === 'brokenWood') {
      s += boatTop(cx, cy - 2, 0.34, { noRudder: true }) + path('M' + (cx - 5) + ',' + (cy + 14) + ' L' + (cx + 5) + ',' + (cy + 18), RED, 2);
    } else if (kind === 'heavyBoat') {
      s += rect(cx - 12, cy - 8, 24, 16, HULL, LINE, 1.4, 3) + KL.svg.arrow(cx, cy + 8, cx, cy + 18, SLATE, 2.2);
    } else if (kind === 'twoSides') {
      s += dot(cx, cy, 4, '#ffffff', INK) +
        path('M' + (cx - 12) + ',' + (cy - 14) + ' L' + (cx + 12) + ',' + (cy + 14), TILLER, 3, ' stroke-linecap="round"');
    } else if (kind === 'looseBolt') {
      s += dot(cx, cy, 5, '#fef3c7', AMBER) + path('M' + (cx - 10) + ',' + (cy - 10) + ' L' + (cx + 10) + ',' + (cy + 10), SLATE, 1.8, ' stroke-dasharray="3 2"');
    } else if (kind === 'bentBar') {
      s += path('M' + (cx - 10) + ',' + (cy - 14) + ' L' + cx + ',' + cy + ' L' + (cx - 10) + ',' + (cy + 14), TILLER, 2.8);
    } else if (kind === 'fasterTurn') {
      s += boatTop(cx - 4, cy, 0.34, { rudderDeg: 30 }) + KL.svg.arrow(cx + 4, cy - 12, cx + 18, cy - 8, GREEN, 2.4);
    } else if (kind === 'calmFlow') {
      s += flowDown([cx - 8, cx + 8], cy - 14, cy + 14, SURF, 2);
    } else if (kind === 'waterStall') {
      s += path('M' + (cx - 12) + ',' + (cy - 4) + ' L' + (cx + 10) + ',' + (cy - 4), INK, 3.2) +
        path('M' + (cx - 10) + ',' + (cy + 8) + ' Q' + cx + ',' + (cy + 2) + ' ' + (cx + 10) + ',' + (cy + 10), RED, 2);
    } else if (kind === 'magnet') {
      s += path('M' + (cx - 8) + ',' + (cy + 10) + ' V' + (cy - 4) + ' A8,8 0 0 1 ' + (cx + 8) + ',' + (cy - 4) + ' V' + (cy + 10), RED, 3);
    } else if (kind === 'rusty') {
      s += dot(cx, cy, 7, '#d97706', WOOD) + crossMark(cx, cy, 4);
    } else if (kind === 'streamAlign') {
      s += flowDown([cx - 12, cx + 12], cy - 14, cy + 14, SURF, 2) +
        path('M' + cx + ',' + (cy - 10) + ' V' + (cy + 12), INK, 3.2);
    } else if (kind === 'rustMore') {
      s += dot(cx, cy, 6, '#b45309', LINE) + dot(cx + 8, cy - 8, 3, '#b45309');
    } else if (kind === 'biggerPush') {
      s += flowDown([cx - 10, cx, cx + 10], cy - 14, cy + 12, BLUE, 2.4);
    } else if (kind === 'shorterBar') {
      s += path('M' + cx + ',' + (cy - 6) + ' V' + (cy + 12), TILLER, 3) + dot(cx, cy + 4, 3, '#ffffff', INK);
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
    if (c.game === 'turn') {
      s += drawTurnEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawTurnResult(c.answer);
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
    KL.ui.addStyle('p8-boat-rudder-w', '.p8bl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8bl .wk-seg{flex-wrap:wrap}.p8bl .wk-seg button{min-height:46px;min-width:48px}.p8bl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8bl'), redraw = [];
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
    marks: marks, TURN_CASES: TURN_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      boatTop: boatTop, sternSide: sternSide, flowDown: flowDown,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-boat-rudder/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
