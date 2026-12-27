/* Widget for p8-mud-sled: (1) deeper, same or shallower sinking vs a standard fisher on even mud,
 * (2) what a clue on the mudflat or sled shows (A, B or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|cm²|cm|mm|m|kg|Pa|N\/m²|N\/kg|N)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m²|cm²|cm|mm|m|kg|Pa|N\/m²|N\/kg|N)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', MUD = '#b08d6a', MUD_DARK = '#78563a',
    MUD_DEEP = '#8c6a4a', WOOD = '#d97706', WOOD_LIGHT = '#fde68a',
    RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#ea580c',
    SURF = '#0284c7', WATER = '#bae6fd', GREY = '#cbd5e1', SKIN = '#fdba74',
    ALU = '#cbd5e1';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function poly(points, fill, stroke, sw, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + r1(x - 10) + ',' + r1(y) + ' L' + r1(x - 2) + ',' + r1(y + 9) + ' L' + r1(x + 12) + ',' + r1(y - 9),
      GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y) {
    return path('M' + r1(x - 9) + ',' + r1(y - 9) + ' L' + r1(x + 9) + ',' + r1(y + 9) +
      ' M' + r1(x + 9) + ',' + r1(y - 9) + ' L' + r1(x - 9) + ',' + r1(y + 9),
      RED, 5, ' stroke-linecap="round"');
  }

  /** Mudflat band from y to y + h. Optional wet sheen lines or deeper firm layer. */
  function mud(x, y, w, h, opts) {
    opts = opts || {};
    var fill = opts.wet ? '#9c7c5c' : MUD;
    var s = rect(x, y, w, h, fill, null, 0, 6);
    if (opts.deepLayer && h >= 44) {
      s += rect(x, y + Math.round(h * 0.56), w, Math.round(h * 0.44), MUD_DEEP, null, 0, 4);
    }
    if (opts.wet) {
      s += path('M' + r1(x + 18) + ',' + r1(y + 12) + ' H' + r1(x + 56) +
        ' M' + r1(x + w - 70) + ',' + r1(y + 16) + ' H' + r1(x + w - 24), WATER, 2.5, ' stroke-linecap="round"');
    }
    s += path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), MUD_DARK, 3);
    return s;
  }

  /** Side view of a mud sled (chiec mong) with smooth flat bottom, curved nose on the right, and handle bar. */
  function sled(cx, botY, len, opts) {
    opts = opts || {};
    var half = len / 2;
    var lx = cx - half, rx = cx + half - 14, tipX = cx + half;
    var thick = opts.thick || 8;
    var fill = opts.fill || WOOD_LIGHT;
    var stroke = opts.stroke || WOOD;
    var s = '<path class="sled" data-len="' + r1(len) + '" data-y="' + r1(botY) + '" d="' +
      'M' + r1(lx) + ',' + r1(botY - thick) +
      ' H' + r1(rx) +
      ' Q' + r1(rx + 10) + ',' + r1(botY - thick) + ' ' + r1(tipX) + ',' + r1(botY - thick - 14) +
      ' L' + r1(tipX + 4) + ',' + r1(botY - thick - 10) +
      ' Q' + r1(rx + 14) + ',' + r1(botY) + ' ' + r1(rx) + ',' + r1(botY) +
      ' H' + r1(lx) + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (!opts.noHandle) {
      var hx = cx + half * 0.28;
      var hh = opts.handleH || 34;
      s += path('M' + r1(hx) + ',' + r1(botY - thick) + ' V' + r1(botY - thick - hh) +
        ' M' + r1(hx - 10) + ',' + r1(botY - thick - hh) + ' H' + r1(hx + 10),
        stroke, 3.5, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Standing fisher on mud. sink = px below mudY (positive means sunk into mud). */
  function personStand(cx, mudY, opts) {
    opts = opts || {};
    var sink = opts.sink || 0;
    var footY = mudY + sink;
    var dir = opts.dir || 1;
    var shirt = opts.shirt || BLUE;
    var hipY = footY - 34, shY = footY - 64, headY = footY - 78;
    var s = '<g class="fisher" data-sink="' + r1(sink) + '">';
    /* Optional basket on back */
    if (opts.basket) {
      var bx = dir > 0 ? cx - 26 : cx + 10;
      s += rect(bx, shY + 2, 16, 22, '#f59e0b', '#92400e', 2, 3);
    }
    /* Optional extra clam sack on shoulder */
    if (opts.sack) {
      var sx = dir > 0 ? cx + 8 : cx - 28;
      s += rect(sx, shY - 12, 20, 22, '#e2e8f0', LINE, 2, 6);
    }
    /* Legs */
    if (opts.oneLeg) {
      s += path('M' + r1(cx - 2) + ',' + r1(hipY) + ' L' + r1(cx - 2) + ',' + r1(footY) +
        ' M' + r1(cx + 4) + ',' + r1(hipY) + ' L' + r1(cx + 18) + ',' + r1(hipY + 14) + ' L' + r1(cx + 12) + ',' + r1(hipY + 24),
        LINE, 5, ' stroke-linecap="round" stroke-linejoin="round"');
    } else {
      s += path('M' + r1(cx - 7) + ',' + r1(hipY) + ' L' + r1(cx - 10) + ',' + r1(footY) +
        ' M' + r1(cx + 7) + ',' + r1(hipY) + ' L' + r1(cx + 10) + ',' + r1(footY),
        LINE, 5, ' stroke-linecap="round"');
    }
    /* Wide boards tied under feet */
    if (opts.boards) {
      s += rect(cx - 32, footY - 4, 28, 6, WOOD_LIGHT, WOOD, 2, 2) +
        rect(cx + 4, footY - 4, 28, 6, WOOD_LIGHT, WOOD, 2, 2);
    }
    /* Torso */
    s += rect(cx - 10, shY, 20, 32, shirt, INK, 2, 5);
    /* Head + facing eye dot */
    s += dot(cx, headY, 10, SKIN, INK) +
      dot(cx + dir * 4, headY - 1, 1.8, INK);
    s += '</g>';
    return s;
  }

  /** Fisher riding a mud sled: right knee on sled, hands on handle, left foot pushing in mud (or on a second smooth board). */
  function personSled(cx, mudY, opts) {
    opts = opts || {};
    var sledSink = opts.sledSink != null ? opts.sledSink : 3;
    var footSink = opts.footSink != null ? opts.footSink : 16;
    var sledY = mudY + sledSink;
    var s = sled(cx + 12, sledY, opts.len || 104, opts);
    /* Kneeling leg on sled + pushing leg behind */
    var hipX = cx - 4, hipY = sledY - 34;
    var shX = cx + 16, shY = sledY - 52;
    var footX = cx - 48, footY = mudY + footSink;
    if (opts.secondBoard) {
      footY = mudY + 2;
      s += sled(footX, footY, 52, { noHandle: true, thick: 6 });
    }
    /* Pushing leg */
    s += path('M' + r1(hipX) + ',' + r1(hipY) + ' L' + r1(footX) + ',' + r1(footY),
      LINE, 5, ' stroke-linecap="round"');
    /* Kneeling leg */
    s += path('M' + r1(hipX) + ',' + r1(hipY) + ' L' + r1(cx + 10) + ',' + r1(sledY - 10) + ' L' + r1(cx - 12) + ',' + r1(sledY - 10),
      LINE, 5, ' stroke-linecap="round" stroke-linejoin="round"');
    /* Torso */
    s += path('M' + r1(hipX) + ',' + r1(hipY) + ' L' + r1(shX) + ',' + r1(shY),
      BLUE, 12, ' stroke-linecap="round"');
    /* Arm holding handle */
    s += path('M' + r1(shX) + ',' + r1(shY + 4) + ' L' + r1(cx + 28) + ',' + r1(sledY - 40),
      LINE, 4, ' stroke-linecap="round"');
    /* Head */
    s += dot(shX + 12, shY - 10, 10, SKIN, INK);
    return s;
  }

  /** Close-up foot or shoe in thick mud, with optional low-pressure pocket, air/water gap or stuck sandal. */
  function footInMud(cx, mudY, depth, opts) {
    opts = opts || {};
    var soleY = mudY + depth;
    var s = '';
    if (opts.suction) {
      s += rect(cx - 24, soleY, 48, 12, '#e0f2fe', SURF, 2, 4);
    }
    if (opts.air) {
      s += dot(cx - 26, soleY - 12, 4, WATER, SURF) +
        dot(cx - 20, soleY + 4, 4, WATER, SURF) +
        dot(cx + 18, soleY + 4, 4, WATER, SURF);
    }
    /* Lower leg + foot */
    var lift = opts.lift || 0;
    var legCol = opts.shoe ? '#2563eb' : SKIN;
    s += rect(cx - 10, mudY - 48 - lift, 20, 48 + depth - 10, SKIN, INK, 2, 4);
    s += rect(cx - 22, soleY - 14 - lift, 46, 14, legCol, INK, 2, 5);
    if (opts.sandal) {
      s += rect(cx - 24, soleY - 6, 50, 8, ORANGE, INK, 2, 3);
    }
    return s;
  }

  /* ---------- Game 1: Deeper, same or shallower? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var SINK_OPTS = [
    q('Sâu hơn', 'Deeper'),
    q('Vẫn thế', 'Stays the same'),
    q('Nông hơn', 'Shallower')
  ];
  var SINK = [
    {
      id: 's1', game: 'sink', kind: 'oneLeg', answer: 0, opts: SINK_OPTS,
      tag: q('co một chân lên', 'stand on one foot'),
      ask: q('Giả sử người chuẩn co một chân lên, đứng yên bằng một chân trần trên bãi bùn đều. Vết lún đổi thế nào?',
        'Suppose the standard fisher lifts one foot and stands still on one bare foot on even mud. How does the sink depth change?'),
      why: q('Trọng lượng giữ nguyên nhưng diện tích chạm bùn giảm một nửa nên áp suất tăng gấp đôi, lún sâu hơn.',
        'Weight stays the same while contact area drops by half, doubling pressure so the foot sinks deeper.')
    },
    {
      id: 's2', game: 'sink', kind: 'boards', answer: 2, opts: SINK_OPTS,
      tag: q('buộc tấm gỗ dưới chân', 'wide boards under feet'),
      ask: q('Giả sử người chuẩn buộc thêm dưới mỗi bàn chân một tấm gỗ rộng rồi đứng yên trên bãi bùn. Vết lún đổi thế nào?',
        'Suppose the standard fisher ties a wide wooden board under each foot and stands still on the mud. How does the sink depth change?'),
      why: q('Hai tấm gỗ rộng làm diện tích tiếp xúc lớn hơn hẳn, giảm áp suất lên bùn nên vết lún nông hơn.',
        'Wide wooden boards greatly enlarge the contact area, lowering pressure on the mud so the prints are shallower.')
    },
    {
      id: 's3', game: 'sink', kind: 'dropBasket', answer: 2, opts: SINK_OPTS,
      tag: q('đặt giỏ cá sang mong', 'set fish basket aside'),
      ask: q('Giả sử người chuẩn đặt giỏ cá nặng đang đeo lên chiếc mong bên cạnh rồi đứng yên bằng hai chân. Vết lún đổi thế nào?',
        'Suppose the standard fisher places the heavy fish basket onto a sled nearby and stands still on both feet. How does the sink depth change?'),
      why: q('Bỏ giỏ cá làm áp lực ép xuống hai bàn chân nhỏ đi trong khi diện tích không đổi nên lún nông hơn.',
        'Removing the basket lowers the force on both feet while their area stays unchanged, so they sink less.')
    },
    {
      id: 's4', game: 'sink', kind: 'shirt', answer: 1, opts: SINK_OPTS,
      tag: q('đổi áo cùng khối lượng', 'swap shirt, same mass'),
      ask: q('Giả sử người chuẩn đổi chiếc áo xanh sang áo đỏ có cùng khối lượng rồi đứng yên như cũ. Vết lún đổi thế nào?',
        'Suppose the standard fisher swaps the blue shirt for a red shirt of the exact same mass and stands as before. How does the sink depth change?'),
      why: q('Màu áo không làm thay đổi tổng trọng lượng hay diện tích chạm bùn nên áp suất và vết lún vẫn thế.',
        'Shirt colour changes neither total weight nor contact area, so pressure and sink depth stay the same.')
    },
    {
      id: 's5', game: 'sink', kind: 'turn', answer: 1, opts: SINK_OPTS,
      tag: q('quay mặt ra biển', 'turn to face the sea'),
      ask: q('Giả sử người chuẩn xoay người quay mặt ra biển thay vì quay vào bờ trên bãi bùn đều. Vết lún đổi thế nào?',
        'Suppose the standard fisher turns around to face the sea instead of the shore on even mud. How does the sink depth change?'),
      why: q('Quay hướng đứng không đổi trọng lượng hay diện tích hai bàn chân trên mặt bùn đều nên độ lún vẫn thế.',
        'Facing another direction changes neither weight nor foot area on even mud, so sink depth stays the same.')
    },
    {
      id: 's6', game: 'sink', kind: 'sack', answer: 0, opts: SINK_OPTS,
      tag: q('vác thêm một bao sò', 'carry an extra clam sack'),
      ask: q('Giả sử người chuẩn vác thêm một bao sò lên vai rồi đứng yên bằng hai chân trần. Vết lún đổi thế nào?',
        'Suppose the standard fisher lifts an extra sack of clams onto a shoulder and stands still barefoot. How does the sink depth change?'),
      why: q('Thêm bao sò làm áp lực xuống hai bàn chân lớn hơn trong khi diện tích vẫn vậy, nên áp suất tăng và lún sâu hơn.',
        'Adding the sack increases force on the same two feet, raising pressure so they sink deeper.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'm1', game: 'clue', kind: 'tracks', answer: 2,
      tag: q('rãnh nông và hàng hố sâu', 'shallow groove & deep holes'),
      resTag: q('C. vết mong và vết chân', 'C. sled track & foot prints'),
      ask: q('Sau lưng người đi mong có một rãnh rộng nông chạy dài và một hàng hố sâu bên cạnh. Hai dấu vết ấy do đâu tạo ra?',
        'Behind a mud-sledder lie one wide shallow groove and a row of deep holes beside it. What made each mark?'),
      opts: [
        q('A. Rãnh rộng là vết hai chân kéo lê, hàng hố là vết mũi ván cắm xuống', 'A. The wide groove is dragged feet, and the holes are the sled nose'),
        q('B. Cả rãnh nông lẫn hàng hố đều do sóng triều rút tự tạo trên bãi bùn', 'B. Both the shallow groove and the deep holes were carved by the tide'),
        q('C. Rãnh rộng nông là vết mặt ván trượt qua, hàng hố là vết bàn chân đạp', 'C. The wide groove is the sled gliding, and the holes are the pushing foot')
      ],
      why: q('Mặt chiếc mong rộng nên chỉ hằn rãnh nông, còn bàn chân đạp nhỏ nên cắm sâu thành từng hố.',
        'The broad sled leaves only a shallow groove, while the small pushing foot prints deep holes.')
    },
    {
      id: 'm2', game: 'clue', kind: 'pop', answer: 0,
      tag: q('tiếng “ọp” rồi chân nhẹ hẳn', 'a “pop” then foot feels light'),
      resTag: q('A. khí hay nước lọt vào', 'A. air or water slipped in'),
      ask: q('Nhấc bàn chân khỏi bùn đặc, nghe tiếng “ọp” rồi chân nhẹ hẳn. Dấu hiệu này nói gì?',
        'Pulling a foot from thick mud makes a “pop” sound and suddenly feels light. What happened?'),
      opts: [
        q('A. Khí hay nước vừa lọt xuống dưới bàn chân nên lực giữ bùn biến mất', 'A. Air or water just entered under the foot so the mud’s grip broke'),
        q('B. Lớp bùn quanh cổ chân vừa tự khô cứng thành cát tơi trong nháy mắt', 'B. Mud around the ankle instantly dried into loose dry sand'),
        q('C. Trọng lượng bàn chân đột ngột giảm đi một nửa so với khi ở dưới bùn', 'C. The foot suddenly lost half of its weight as soon as it moved')
      ],
      why: q('Khi không khí hay nước len vào khoảng trống dưới đế, áp suất cân bằng nên lực níu giữ biến mất.',
        'When air or water rushes into the space under the sole, pressure evens out and the grip breaks.')
    },
    {
      id: 'm3', game: 'clue', kind: 'sandal', answer: 0,
      tag: q('chân lên còn dép ở lại', 'foot rises, sandal stays'),
      resTag: q('A. bùn níu mạnh dưới đế', 'A. mud grips beneath sole'),
      ask: q('Khi nhấc mạnh chân khỏi bùn đặc, bàn chân thoát ra còn chiếc dép tụt ở lại trong bùn. Dấu này cho thấy gì?',
        'Pulling hard out of thick mud frees the foot while the sandal stays stuck in the mud. What does this show?'),
      opts: [
        q('A. Bùn đặc giữ mặt dưới dép mạnh hơn lực quai dép giữ vào bàn chân', 'A. Thick mud holds the sole harder than the strap holds the foot'),
        q('B. Chiếc dép ngấm bùn ướt nên bỗng nặng hơn cả cơ thể người đi dép', 'B. Wet mud makes the sandal heavier than the person’s whole body'),
        q('C. Quai dép chỉ bám được trên nền khô, hễ dính chút nước là tự tuột', 'C. Sandal straps only hold on dry ground and slip off in any water')
      ],
      why: q('Khoảng áp suất thấp dưới đế dép tạo lực níu giữ lớn hơn sức bám của quai dép vào bàn chân.',
        'The low-pressure gap under the sole holds the sandal harder than its strap clings to the foot.')
    },
    {
      id: 'm4', game: 'clue', kind: 'nose', answer: 1,
      tag: q('mũi chiếc mong uốn cong', 'curved-up sled nose'),
      resTag: q('B. tránh mũi cắm xuống bùn', 'B. stops nose digging in'),
      ask: q('Ngư dân hơ lửa uốn cong mũi chiếc mong vểnh lên. Dấu thiết kế này có tác dụng gì?',
        'Fishers heat and bend the mud sled’s nose upward. What is this shape for?'),
      opts: [
        q('A. Để múc thêm nhiều bùn lên ván cho chiếc mong nặng và đầm hơn', 'A. To scoop mud onto the board so the sled becomes heavier'),
        q('B. Để mũi ván lướt qua mặt bùn mềm mà không cắm chúi xuống bùn', 'B. To let the nose glide over soft mud instead of digging into it'),
        q('C. Để bàn chân đạp đặt ngay lên mũi cong mà không cần chạm bùn', 'C. To rest the pushing foot on the curved tip without touching mud')
      ],
      why: q('Mũi ván phẳng dễ găm thẳng vào bùn mỗi khi đạp tới; mũi cong vểnh giúp ván trượt êm trên mặt.',
        'A flat nose easily digs into soft mud on a push; an upturned nose rides smoothly over the surface.')
    },
    {
      id: 'm5', game: 'clue', kind: 'smooth', answer: 1,
      tag: q('mặt dưới ván bào nhẵn', 'planed smooth sled base'),
      resTag: q('B. giảm ma sát khi lướt', 'B. cuts sliding friction'),
      ask: q('Mặt dưới chiếc mong được bào thật nhẵn trước khi mang xuống bãi bùn ướt. Cách làm này giúp gì?',
        'The underside of a mud sled is planed smooth before going onto wet mud. How does that help?'),
      opts: [
        q('A. Tăng độ bám chặt để chiếc mong đứng yên một chỗ không bị trượt', 'A. Increases grip so the sled stays fixed in one spot on the mud'),
        q('B. Giảm ma sát với lớp bùn ướt giúp mỗi nhịp đạp lướt đi dễ và xa hơn', 'B. Lowers friction on wet mud so each push glides easier and farther'),
        q('C. Làm gỗ nhẹ đi nhiều lần để ván nổi trên nước như chiếc thuyền lớn', 'C. Makes the wood much lighter so it floats like a large boat')
      ],
      why: q('Gỗ bào nhẵn trượt trên bùn ướt có ma sát nhỏ hơn gỗ nhám nên mỗi cú đạp đưa ván đi xa hơn.',
        'Smooth wood slides over wet mud with less friction than rough wood, so each push travels farther.')
    },
    {
      id: 'm6', game: 'clue', kind: 'bird', answer: 2,
      tag: q('chim ngón dài xoè rộng', 'bird with long spread toes'),
      resTag: q('C. tăng diện tích, đỡ lún', 'C. wider area, less sinking'),
      ask: q('Chim kiếm ăn trên bãi bùn có các ngón chân dài xoè rộng ra mà đi ít lún. Dấu này cho thấy điều gì?',
        'A wading bird on a mudflat has long toes spread wide and barely sinks. What does this show?'),
      opts: [
        q('A. Ngón dài cắm thẳng xuống sâu để neo chặt chân chim trong lớp bùn', 'A. Long toes dig straight down deep to anchor the bird in mud'),
        q('B. Khi xoè ngón rộng ra thì trọng lượng cơ thể con chim giảm đi một nửa', 'B. Spreading its toes cuts the bird’s body weight in half'),
        q('C. Ngón xoè rộng tăng diện tích chạm bùn nên giảm áp suất, giúp đỡ lún', 'C. Spread toes increase contact area, lowering pressure so it sinks less')
      ],
      why: q('Các ngón dài xoè rộng chia trọng lượng chim ra diện tích mặt bùn lớn hơn nên áp suất nhỏ và ít lún.',
        'Long spread toes share the bird’s weight across a wider patch of mud, keeping pressure low.')
    }
  ];

  var GAMES = [
    {
      id: 'sink', task: 'p8ms-t1',
      name: q('Lún sâu hay nông hơn?', 'Sink deeper or shallower?'),
      rule: q('So với người chuẩn (đứng yên hai chân trần trên bãi bùn đều, đeo giỏ cá nặng). Mỗi ca giả sử đổi đúng một thứ. Con đoán vết lún sâu hơn, vẫn thế hay nông hơn.',
        'Compare with a standard fisher (standing still barefoot on even mud, carrying a heavy fish basket). Each made-up case changes one thing. Guess deeper, same, or shallower.'),
      cases: SINK
    },
    {
      id: 'clue', task: 'p8ms-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Nhìn dấu hiệu trên hình, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue in the picture and pick the best choice A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function sinkBar(ans) {
    /* Deeper (0) = red tall bar pointing down, Same (1) = blue medium, Shallower (2) = green short */
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var h = ans === 0 ? 84 : ans === 1 ? 52 : 22;
    return rect(334, 42, 34, 96, '#ffffff', '#64748b', 2, 6) +
      rect(338, 46, 26, h, col, null, 0, 4, ' class="sinkbar" data-h="' + h + '"');
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'sink') {
      var mudY = 138;
      /* Left: standard fisher (2 feet, basket, sink 18 px); Right: test fisher */
      s += mud(12, mudY, 128, 52, { deepLayer: true });
      s += personStand(76, mudY, { basket: true, sink: 18 });
      s += mud(152, mudY, 152, 52, { deepLayer: true });
      var opts = { basket: true, sink: done ? (c.answer === 0 ? 34 : c.answer === 1 ? 18 : 6) : 0 };
      if (c.kind === 'oneLeg') opts.oneLeg = true;
      if (c.kind === 'boards') opts.boards = true;
      if (c.kind === 'dropBasket') {
        opts.basket = false;
        s += sled(272, mudY + 2, 46, { noHandle: true, thick: 5 }) +
          rect(264, mudY - 22, 16, 20, '#f59e0b', '#92400e', 2, 3);
      }
      if (c.kind === 'shirt') opts.shirt = RED;
      if (c.kind === 'turn') opts.dir = -1;
      if (c.kind === 'sack') opts.sack = true;
      s += personStand(218, mudY, opts);
      s += path('M146,28 V190', GREY, 2);
      if (!done) {
        s += KL.svg.t(350, 102, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + sinkBar(c.answer) + '</g>';
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += KL.svg.t(200, 220, SINK_OPTS[c.answer].vi, SINK_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'tracks') {
      /* Top-down mudflat view: one wide shallow groove + row of deep footprint holes */
      s += mud(22, 34, 260, 154, { wet: true });
      s += rect(36, 56, 232, 36, '#9c7c5c', MUD_DARK, 2, 8);
      [58, 114, 170, 226].forEach(function (hx) {
        s += '<ellipse cx="' + hx + '" cy="138" rx="14" ry="18" fill="' + MUD_DARK + '" stroke="' + INK + '" stroke-width="2"/>';
      });
    } else if (c.kind === 'pop') {
      s += mud(22, 126, 260, 64, { deepLayer: true });
      s += footInMud(152, 126, 28, { lift: 10, air: true });
      s += KL.svg.arrow(212, 118, 212, 68, GREEN, 5);
    } else if (c.kind === 'sandal') {
      s += mud(22, 126, 260, 64, { deepLayer: true });
      s += footInMud(152, 126, 30, { lift: 24, sandal: true });
      s += KL.svg.arrow(214, 108, 214, 58, RED, 5);
    } else if (c.kind === 'nose') {
      s += mud(22, 146, 260, 44, { wet: true });
      s += sled(146, 148, 168, { thick: 10 });
      s += KL.svg.arrow(224, 120, 252, 92, ORANGE, 4);
    } else if (c.kind === 'smooth') {
      s += mud(22, 144, 260, 46, { wet: true });
      s += sled(148, 146, 160, { thick: 10 });
      s += path('M80,152 H200 M94,160 H186', WATER, 3, ' stroke-linecap="round"');
      s += KL.svg.arrow(204, 110, 260, 110, BLUE, 5);
    } else {
      /* Wading bird with long spread toes on mud */
      s += mud(22, 146, 260, 44, { wet: true });
      s += '<ellipse cx="148" cy="78" rx="34" ry="20" fill="#f8fafc" stroke="' + LINE + '" stroke-width="2.5"/>' +
        dot(184, 62, 10, '#f8fafc', LINE) +
        poly('193,59 214,64 193,67', ORANGE, LINE, 1.5) +
        path('M138,96 L132,146 M158,96 L164,146', ORANGE, 3.5, ' stroke-linecap="round"') +
        path('M132,146 L106,150 M132,146 L132,154 M132,146 L154,150', ORANGE, 3, ' stroke-linecap="round"') +
        path('M164,146 L144,150 M164,146 L166,154 M164,146 L192,150', ORANGE, 3, ' stroke-linecap="round"');
    }

    if (!done) {
      s += KL.svg.t(346, 102, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(306, 56, 76, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(344, 98, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 220, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-mud-sled-w', '.p8ms .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ms .wk-seg{flex-wrap:wrap}.p8ms .wk-seg button{min-height:46px;min-width:48px}.p8ms .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ms'), redraw = [];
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
      alt: q('Hình bãi bùn và chiếc mong cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Mudflat and mud-sled picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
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
    marks: marks, SINK: SINK, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      mud: mud, sled: sled, personStand: personStand, personSled: personSled,
      footInMud: footInMud, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-mud-sled/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
