/* Widget for p8-stilts: (1) whether a supposed stilt walker on two bamboo stilts with medium
 * tips over sandy-mud seabed in calm sea sinks less, about the same, or more after one change:
 * tying a blue string around the middle of a pole, carrying a full basket of tiny shrimp on the
 * back, sharpening both bamboo tips, taking off a stone pouch at the waist, lashing wider bamboo
 * slats onto both tips, switching from a brown shirt to a white shirt; (2) reading six real-world
 * clues (row of deep small round holes evenly spaced with no footprints, holes suddenly getting
 * deeper, old stilt tips splayed and worn, walker leaning slightly then taking a quick step,
 * stilts lined up on the porch on a windy day, stretchy cord loop at the knee).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kPa|Pa|N|giờ|tháng|câu|lần|bước)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|kPa|Pa|N|hours?|months?|cases?|steps?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', SEA = '#7dd3fc', SEA_DARK = '#0284c7', BLUE = '#1d4ed8',
    SAND = '#eab308', MUD = '#92400e', BAMBOO = '#ca8a04', BAMBOO_DK = '#854d0e',
    WOOD = '#b45309', SHIRT = '#78350f', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : '') + tr + '/>';
  }

  /** Sea + seabed backdrop box */
  function beachBox(x, y, w, h, waterY, bedY, mud) {
    var s = rect(x, y, w, h, SKY, LINE, 2, 10) +
      rect(x + 2, waterY, w - 4, bedY - waterY, SEA, null, 0, 0) +
      path('M' + (x + 2) + ',' + r1(waterY) + ' H' + (x + w - 2), SEA_DARK, 2) +
      rect(x + 2, bedY, w - 4, y + h - bedY - 2, mud ? MUD : SAND, null, 0, 4) +
      path('M' + (x + 2) + ',' + r1(bedY) + ' H' + (x + w - 2), mud ? '#451a03' : '#a16207', 2);
    return s;
  }

  /** Accurate stilt walker: two separate straight bamboo poles tied to shins from footrest up to
   *  knee; footrest mid-pole above waterline; feet on footrests; optional round wooden footpads,
   *  sharp tips, lifted right stilt, V-net with pole touching seabed, basket on back, blue string,
   *  white shirt, or sink depth into seabed. */
  function stiltWalker(cx, bedY, opts) {
    var o = opts || {};
    var sink = o.sink || 0;
    var h = o.tall ? 96 : 74;
    var lift = o.step ? 18 : 0;
    var footY = bedY - h * 0.44 + sink;
    var kneeY = footY - 20;
    var hipY = kneeY - 12;
    var headY = hipY - 22;
    var xL = cx - 9, xR = cx + 9;
    var botL = bedY + sink;
    var botR = bedY + sink - lift;
    var out = '';

    /* Left and right separate straight bamboo poles from knee down to seabed */
    out += path('M' + r1(xL) + ',' + r1(kneeY) + ' V' + r1(botL), BAMBOO, 4.2, ' stroke-linecap="round"') +
      path('M' + r1(xR) + ',' + r1(kneeY - lift * 0.5) + ' V' + r1(botR), BAMBOO, 4.2, ' stroke-linecap="round"');

    /* Sharp tips or wide footpads / bamboo slats */
    if (o.sharp) {
      out += '<polygon points="' + r1(xL - 3) + ',' + r1(botL - 6) + ' ' + r1(xL + 3) + ',' + r1(botL - 6) + ' ' + r1(xL) + ',' + r1(botL + 4) + '" fill="' + BAMBOO_DK + '"/>' +
        '<polygon points="' + r1(xR - 3) + ',' + r1(botR - 6) + ' ' + r1(xR + 3) + ',' + r1(botR - 6) + ' ' + r1(xR) + ',' + r1(botR + 4) + '" fill="' + BAMBOO_DK + '"/>';
    }
    if (o.pad) {
      out += rect(xL - 10, botL - 4, 20, 6, WOOD, INK, 1.2, 2) +
        rect(xR - 10, botR - 4, 20, 6, WOOD, INK, 1.2, 2);
    }
    if (o.blueString) {
      out += path('M' + r1(xL - 4) + ',' + r1(footY + 12) + ' H' + r1(xL + 4) +
        ' M' + r1(xR - 4) + ',' + r1(footY + 12) + ' H' + r1(xR + 4), BLUE, 3.5);
    }

    /* Footrests mid-pole & shin ties at knee */
    out += path('M' + r1(xL - 4) + ',' + r1(footY) + ' H' + r1(xL + 4) +
      ' M' + r1(xR - 4) + ',' + r1(footY - lift * 0.5) + ' H' + r1(xR + 4), INK, 3) +
      path('M' + r1(xL - 3) + ',' + r1(kneeY + 2) + ' H' + r1(xL + 3) +
        ' M' + r1(xR - 3) + ',' + r1(kneeY + 2 - lift * 0.5) + ' H' + r1(xR + 3), '#475569', 2.4);

    /* Legs, torso, head, hat */
    out += path('M' + r1(cx - 4) + ',' + r1(hipY) + ' L' + r1(xL) + ',' + r1(kneeY) + ' L' + r1(xL) + ',' + r1(footY) +
      ' M' + r1(cx + 4) + ',' + r1(hipY) + ' L' + r1(xR) + ',' + r1(kneeY - lift * 0.5) + ' L' + r1(xR) + ',' + r1(footY - lift * 0.5),
      '#1e293b', 3, ' stroke-linecap="round"');
    out += rect(cx - 7, headY + 7, 14, 17, o.whiteShirt ? '#f8fafc' : SHIRT, INK, 1.3, 4);
    out += dot(cx, headY, 5.5, '#fde68a', LINE);

    /* Optional heavy basket on back */
    if (o.basket) {
      out += rect(cx - 19, headY + 6, 12, 16, '#cbd5e1', INK, 1.3, 3);
    }
    /* Optional stone pouch removed */
    if (o.dropPouch) {
      out += oval(cx - 22, hipY + 2, 7, 5, '#64748b', INK) +
        KL.svg.arrow(cx - 12, hipY + 2, cx - 32, hipY + 2, GREEN, 3);
    }
    /* Optional V-shaped push net with bamboo pole touching seabed */
    if (o.net) {
      var nx = cx + 28;
      out += path('M' + r1(cx + 5) + ',' + r1(headY + 12) + ' L' + r1(nx) + ',' + r1(bedY), BAMBOO_DK, 2.8, ' stroke-linecap="round"') +
        '<polygon points="' + r1(nx - 6) + ',' + r1(bedY - 22) + ' ' + r1(nx + 16) + ',' + r1(bedY - 12) + ' ' + r1(nx + 2) + ',' + r1(bedY) + '" fill="#cbd5e1" fill-opacity="0.7" stroke="' + LINE + '" stroke-width="1.3"/>';
    }
    return out;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Sinks more or less? Sequence: [1, 2, 2, 0, 0, 1] ---------- */
  var SINK_OPTS = [
    q('Lún ít hơn', 'Sinks less'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lún hơn', 'Sinks more')
  ];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'sink', kind: kind, tag: tag, keys: [0, 1, 2], opts: SINK_OPTS, answer: answer, ask: ask, why: why };
  }
  var SINK_CASES = [
    sCase('s1', 'blueString', q('quấn dây xanh thân kheo', 'tie blue string on pole'), 1,
      q('Giả sử một người đứng trên hai chân kheo tre đầu vừa, đáy cát pha bùn, biển lặng. Người đó chỉ quấn thêm một đoạn dây xanh nhẹ quanh giữa thân kheo. Chân kheo lún ra sao?',
        'Suppose a walker stands on two medium-tipped bamboo stilts over sandy mud in calm sea. They merely wrap a light blue string around the middle of each pole. How do the stilts sink?'),
      q('Đoạn dây nhẹ không làm đổi đáng kể trọng lượng cũng không đổi diện tích đầu kheo chạm đáy nên độ lún gần như vẫn thế.',
        'A light string barely changes weight or tip contact area, so sinking stays about the same.')),
    sCase('s2', 'basket', q('cõng thêm giỏ moi đầy', 'carry full shrimp basket'), 2,
      q('Giả sử người mẫu đang đứng trên hai chân kheo tre đầu vừa, đáy cát pha bùn. Người đó cõng thêm một giỏ moi đầy nặng lên lưng. Chân kheo lún ra sao?',
        'Suppose the sample walker stands on two medium-tipped stilts over sandy mud. They hoist a heavy full shrimp basket onto their back. How do the stilts sink?'),
      q('Trọng lượng đè xuống tăng trong khi diện tích đầu kheo giữ nguyên, nên áp suất tăng và chân kheo lún hơn.',
        'Downward weight rises while tip area stays the same, so pressure rises and the stilts sink more.')),
    sCase('s3', 'sharp', q('vót nhọn hai đầu tre', 'sharpen both tips'), 2,
      q('Giả sử cùng người mẫu đứng trên đáy cát pha bùn, nhưng hai đầu tre dưới đáy được vót nhọn nhỏ lại. Chân kheo lún ra sao?',
        'Suppose the same sample walker stands on sandy mud, but both lower bamboo tips are whittled to sharp points. How do the stilts sink?'),
      q('Cùng trọng lượng mà diện tích chạm đáy nhỏ đi nhiều, áp suất tăng vọt nên chân kheo lún hơn.',
        'With the same weight on a much smaller tip area, pressure jumps and the stilts sink more.')),
    sCase('s4', 'dropPouch', q('bỏ túi đá ở thắt lưng', 'remove waist stone pouch'), 0,
      q('Giả sử người mẫu đứng trên hai chân kheo có buộc sẵn túi đá ở thắt lưng; nay họ tháo bỏ túi đá ấy xuống. Chân kheo lún ra sao?',
        'Suppose the sample walker wears a stone pouch at the waist and now takes it off. How do the stilts sink?'),
      q('Bỏ túi đá đi thì áp lực đè xuống đáy giảm trong khi đầu kheo vẫn vậy, áp suất giảm nên lún ít hơn.',
        'Removing the pouch lowers downward force on the same tips, reducing pressure so the stilts sink less.')),
    sCase('s5', 'wideSlat', q('lót nẹp tre bè đầu kheo', 'add wide bamboo slats'), 0,
      q('Giả sử cùng người mẫu đứng trên đáy cát pha bùn, nhưng hai đầu kheo được lót thêm nẹp tre bè rộng ra. Chân kheo lún ra sao?',
        'Suppose the same sample walker stands on sandy mud, but wide bamboo slats are lashed onto both stilt tips. How do the stilts sink?'),
      q('Nẹp bè làm tăng diện tích bị ép dưới đầu kheo; cùng trọng lượng nên áp suất giảm và chân kheo lún ít hơn.',
        'Wide slats enlarge contact area under the tips; for the same weight, pressure drops so they sink less.')),
    sCase('s6', 'whiteShirt', q('đổi áo nâu sang áo trắng', 'switch to white shirt'), 1,
      q('Giả sử người mẫu vẫn đứng trên đôi kheo cũ ở bãi cát pha bùn, chỉ đổi chiếc áo mỏng màu nâu sang chiếc áo mỏng màu trắng. Chân kheo lún ra sao?',
        'Suppose the sample walker stands on the same stilts over sandy mud, only swapping a thin brown shirt for a thin white one. How do the stilts sink?'),
      q('Màu áo không làm đổi áp lực hay diện tích chạm đáy nên áp suất và độ lún gần như vẫn thế.',
        'Shirt colour changes neither force nor contact area, so pressure and sinking stay about the same.'))
  ];

  /* ---------- Game 2: What does this clue say? Sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['crabHoles', q('hang cua biển đào', 'crab burrows')],
      ['rainDrops', q('vết giọt mưa rơi', 'raindrop pits')],
      ['stiltTrack', q('người đi kheo qua', 'stilt walker passed')]
    ], 2,
      q('Trên bãi cát ướt có một hàng lỗ tròn nhỏ sâu, cách đều nhau, không thấy dấu bàn chân nào. Dấu này nói gì?',
        'On wet sand lies an even row of small deep round holes with no footprints. What does this clue say?'),
      q('Hai đầu tre nhỏ nhấn xuống cát từng bước đều đặn tạo thành hàng lỗ tròn không có dấu bàn chân (Ý C).',
        'Two narrow bamboo tips stepping evenly press round holes without leaving footprints (Choice C).')),
    cCase('u2', [
      ['softBed', q('đáy mềm hơn', 'softer bed')],
      ['tallerPole', q('cây kheo dài ra', 'stilts grew longer')],
      ['seaDry', q('nước biển cạn', 'sea dried up')]
    ], 0,
      q('Đi theo hàng lỗ tròn trên bãi biển, thấy tới một đoạn các lỗ tự nhiên sâu hẳn xuống. Dấu này nói gì?',
        'Following the row of round holes along the shore, you see the holes suddenly get much deeper. What does this clue say?'),
      q('Cùng người và đôi kheo đó mà lún sâu hơn nghĩa là nền cát bùn ở đoạn ấy mềm hơn, chịu áp suất kém hơn (Ý A).',
        'The same walker and stilts sinking deeper means the bed there is softer and gives way more easily (Choice A).')),
    cCase('u3', [
      ['highWear', q('áp suất, cọ cát', 'pressure, grit')],
      ['wormBite', q('mối ăn trong nhà', 'termites indoors')],
      ['paintPeel', q('lớp sơn bị phai', 'faded paint')]
    ], 0,
      q('Đầu dưới của những cây cà kheo dùng lâu năm thường bị toè xơ và mòn vẹt hẳn đi. Dấu này nói gì?',
        'The bottom tips of well-used sea stilts are often frayed and worn down. What does this clue say?'),
      q('Đầu kheo nhỏ phải chịu áp suất rất lớn và liên tục cọ xát với cát đáy biển mỗi bước đi (Ý A).',
        'The small tip bears high pressure and scrapes constantly against seabed sand with every step (Choice A).')),
    cCase('u4', [
      ['jumpHigh', q('lấy đà nhảy cao', 'wind up to jump')],
      ['catchFall', q('đưa chân về thân', 'step under body')],
      ['stopDead', q('đứng im một chỗ', 'freeze in place')]
    ], 1,
      q('Người đi kheo vừa thấy thân nghiêng nhẹ sang một bên là bước nhanh ngay một bước về phía nghiêng. Dấu này nói gì?',
        'As soon as a stilt walker leans slightly to one side, they take a quick step toward the lean. What does this clue say?'),
      q('Bước nhanh đưa đầu kheo về lại dưới thân giúp giữ thăng bằng và tránh bị đổ ngã (Ý B).',
        'Stepping quickly brings the stilt back under the body to stay balanced and avoid falling (Choice B).')),
    cCase('u5', [
      ['dryBamboo', q('phơi tre cho giòn', 'bake bamboo dry')],
      ['calmOnly', q('đi khi biển lặng', 'calm days only')],
      ['sellPoles', q('bày bán cho khách', 'display for sale')]
    ], 1,
      q('Hôm trời nổi gió lớn, sóng đánh trắng bờ, thấy nhiều cặp cà kheo dựng im cả hàng ở hiên nhà. Dấu này nói gì?',
        'On a windy day with choppy whitecaps, pairs of stilts stand lined up on house porches. What does this clue say?'),
      q('Sóng gió mạnh dễ quật ngã người đứng trên kheo cao, nên ngư dân chỉ đi khi ít gió và biển lặng (Ý B).',
        'Strong wind and waves easily knock a walker off tall stilts, so fishers only go out in calm weather (Choice B).')),
    cCase('u6', [
      ['decor', q('buộc cho đẹp mắt', 'pure decoration')],
      ['lockKnee', q('khóa cứng gối', 'lock knee stiff')],
      ['flexHold', q('vẫn gập được gối', 'bend knee freely')]
    ], 2,
      q('Vòng dây buộc cây cà kheo ở ngang đầu gối người đi luôn có độ co giãn vừa phải. Dấu này nói gì?',
        'The strap tying a stilt to the walker’s leg at knee height always has some stretch. What does this clue say?'),
      q('Vòng dây co giãn giữ chặt cây kheo áp theo ống chân mà người đi vẫn gập gối linh hoạt khi bước (Ý C).',
        'A stretchy loop keeps the pole snug against the shin while letting the knee bend smoothly to step (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'sink', task: 'p8kh-t1',
      name: q('Chân kheo lún hơn hay ít hơn?', 'Do the stilts sink more or less?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với người mẫu đứng trên hai chân kheo tre đầu vừa, đáy cát pha bùn, biển lặng. Con đoán độ lún đổi ra sao.',
        'Each case changes one detail on a supposed walker on two medium-tipped bamboo stilts over sandy mud in calm sea. Guess how sinking changes.'),
      cases: SINK_CASES
    },
    {
      id: 'clue', task: 'p8kh-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế ở bãi biển có người đi cà kheo rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world clue from a stilt-fishing beach, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSinkEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NOT the resulting sink depth */
    var s = beachBox(18, 18, 164, 144, 108, 134, true);
    var opts = { sink: 4 };
    if (kind === 'blueString') opts.blueString = true;
    else if (kind === 'basket') opts.basket = true;
    else if (kind === 'sharp') opts.sharp = true;
    else if (kind === 'dropPouch') opts.dropPouch = true;
    else if (kind === 'wideSlat') opts.pad = true;
    else if (kind === 'whiteShirt') opts.whiteShirt = true;
    s += stiltWalker(100, 134, opts);
    return s;
  }

  function drawSinkResult(ans) {
    /* Right panel x=224..382, y=18..162: shows resulting sink depth after guess */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var sink = ans === 0 ? 1 : ans === 2 ? 16 : 6;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      rect(226, 108, 154, 24, SEA, null, 0, 0) +
      rect(226, 132, 154, 28, MUD, null, 0, 4) +
      path('M226,132 H380', '#451a03', 2) +
      stiltWalker(292, 132, { sink: sink, pad: ans === 0 });
    if (ans === 0) {
      s += KL.svg.arrow(356, 126, 356, 74, GREEN, 5);
    } else if (ans === 1) {
      s += path('M340,94 H368 M340,108 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(356, 74, 356, 128, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'stiltTrack') {
      s += dot(cx - 12, cy + 4, 3.5, MUD) + dot(cx, cy + 4, 3.5, MUD) + dot(cx + 12, cy + 4, 3.5, MUD);
    } else if (kind === 'crabHoles') {
      s += oval(cx - 6, cy + 2, 6, 4, AMBER, INK) + oval(cx + 8, cy - 4, 5, 3, AMBER, INK);
    } else if (kind === 'rainDrops') {
      s += dot(cx - 10, cy - 6, 2.5, BLUE) + dot(cx + 4, cy + 6, 2.5, BLUE) + dot(cx + 10, cy - 4, 2.5, BLUE);
    } else if (kind === 'softBed') {
      s += rect(cx - 18, cy + 2, 36, 14, MUD, null, 0, 2) +
        path('M' + (cx - 10) + ',' + (cy - 10) + ' V' + (cy + 5) + ' M' + (cx + 8) + ',' + (cy - 10) + ' V' + (cy + 14), BAMBOO, 3.5);
    } else if (kind === 'tallerPole') {
      s += path('M' + cx + ',' + (cy + 14) + ' V' + (cy - 14), BAMBOO, 4) + KL.svg.arrow(cx + 11, cy + 8, cx + 11, cy - 12, BLUE, 2.5);
    } else if (kind === 'seaDry') {
      s += rect(cx - 18, cy + 4, 36, 10, SAND, AMBER, 1, 2);
    } else if (kind === 'highWear') {
      s += path('M' + cx + ',' + (cy - 14) + ' V' + (cy + 6), BAMBOO, 5) +
        path('M' + cx + ',' + (cy + 6) + ' L' + (cx - 7) + ',' + (cy + 14) + ' M' + cx + ',' + (cy + 6) + ' L' + (cx + 7) + ',' + (cy + 14), BAMBOO_DK, 2.2);
    } else if (kind === 'wormBite') {
      s += oval(cx, cy, 10, 5, '#64748b', INK);
    } else if (kind === 'paintPeel') {
      s += rect(cx - 12, cy - 8, 24, 16, '#cbd5e1', LINE, 1.2, 2);
    } else if (kind === 'catchFall') {
      s += path('M' + (cx - 8) + ',' + (cy - 12) + ' L' + (cx + 4) + ',' + (cy + 14), BAMBOO, 3.2) +
        KL.svg.arrow(cx - 12, cy + 12, cx + 12, cy + 12, GREEN, 3);
    } else if (kind === 'jumpHigh') {
      s += KL.svg.arrow(cx, cy + 12, cx, cy - 12, AMBER, 3.2);
    } else if (kind === 'stopDead') {
      s += path('M' + (cx - 6) + ',' + (cy - 12) + ' V' + (cy + 14) + ' M' + (cx + 6) + ',' + (cy - 12) + ' V' + (cy + 14), SLATE, 3.5);
    } else if (kind === 'calmOnly') {
      s += path('M' + (cx - 14) + ',' + (cy + 14) + ' L' + (cx - 14) + ',' + (cy - 12) + ' M' + (cx - 6) + ',' + (cy + 14) + ' L' + (cx - 6) + ',' + (cy - 12), BAMBOO, 3.2) +
        path('M' + (cx + 4) + ',' + (cy + 6) + ' Q' + (cx + 10) + ',' + (cy - 2) + ' ' + (cx + 16) + ',' + (cy + 6), SEA_DARK, 2.5);
    } else if (kind === 'dryBamboo') {
      s += dot(cx, cy - 6, 7, '#facc15', AMBER);
    } else if (kind === 'sellPoles') {
      s += rect(cx - 12, cy - 8, 24, 16, '#fef08a', AMBER, 1.3, 3);
    } else if (kind === 'flexHold') {
      s += path('M' + (cx - 4) + ',' + (cy - 14) + ' V' + (cy + 14), BAMBOO, 4) +
        oval(cx + 2, cy, 10, 5, 'none', BLUE);
    } else if (kind === 'decor') {
      s += dot(cx, cy, 7, '#f472b6', INK);
    } else if (kind === 'lockKnee') {
      s += rect(cx - 10, cy - 8, 20, 16, '#94a3b8', INK, 1.6, 2);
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
    if (c.game === 'sink') {
      s += drawSinkEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SEA_DARK, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSinkResult(c.answer);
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
    KL.ui.addStyle('p8-stilts-w', '.p8kh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8kh .wk-seg{flex-wrap:wrap}.p8kh .wk-seg button{min-height:46px;min-width:48px}.p8kh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8kh'), redraw = [];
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
    marks: marks, SINK_CASES: SINK_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      beachBox: beachBox, stiltWalker: stiltWalker, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-stilts/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
