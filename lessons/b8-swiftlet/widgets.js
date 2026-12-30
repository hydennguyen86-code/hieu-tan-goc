/* Widget for b8-swiftlet: (1) which of three swiftlet houses will swiftlets stay in (temperature, humidity,
 * dimness/quiet/predators), (2) which nest can safely be harvested or which hour is suitable to enter.
 * Every guess comes before its result; only the first guess of a case counts. All house readings, nest days,
 * and visiting times are made up (giả sử); decisions follow MARD 2023 guidance (24–31 °C, 75–95 %, dim & quiet,
 * no predators; collect only empty nests after chicks fledge; enter 8–16 h, never at night).
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|lux|dBA|ngày|tháng|năm|giờ|phút|cm|m)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|lux|dBA|days?|months?|years?|hours?|minutes?|cm|m)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', WALL = '#cbd5e1',
    DARK = '#1e293b', ROOF = '#475569', SKY = '#bae6fd', DUSK = '#1e3a8a',
    BLUE = '#1d4ed8', SURF = '#0284c7', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', WOOD = '#b45309', NEST = '#fef9c3', EGG = '#ffffff';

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
  /** Stylised flying swiftlet silhouette with crescent wings centred at (x, y). */
  function bird(x, y, s, col) {
    var k = s || 1, c = col || INK;
    return '<path d="M' + r1(x - 16 * k) + ',' + r1(y - 5 * k) +
      ' Q' + r1(x - 6 * k) + ',' + r1(y - 10 * k) + ' ' + r1(x) + ',' + r1(y - 1 * k) +
      ' Q' + r1(x + 6 * k) + ',' + r1(y - 10 * k) + ' ' + r1(x + 16 * k) + ',' + r1(y - 5 * k) +
      ' Q' + r1(x + 6 * k) + ',' + r1(y + 1 * k) + ' ' + r1(x) + ',' + r1(y + 5 * k) +
      ' Q' + r1(x - 6 * k) + ',' + r1(y + 1 * k) + ' ' + r1(x - 16 * k) + ',' + r1(y - 5 * k) +
      ' Z" fill="' + c + '"/>';
  }
  /** Concrete swiftlet house (windowless tower + roof entrance box) rooted at bottom (x, y+h). */
  function house(x, y, w, h) {
    var topW = Math.round(w * 0.42), topX = x + Math.round((w - topW) / 2), topH = Math.round(h * 0.24);
    var holeW = Math.round(topW * 0.42), holeH = Math.round(topH * 0.56);
    return rect(x, y + topH, w, h - topH, '#e2e8f0', LINE, 2, 4) +
      rect(topX, y, topW, topH + 2, '#cbd5e1', LINE, 2, 3) +
      rect(topX + Math.round((topW - holeW) / 2), y + Math.round((topH - holeH) / 2), holeW, holeH, DARK, LINE, 1.5, 2) +
      path('M' + r1(x + 12) + ',' + r1(y + topH + 18) + ' H' + r1(x + w - 12) +
        ' M' + r1(x + 12) + ',' + r1(y + topH + 34) + ' H' + r1(x + w - 12), '#94a3b8', 2);
  }
  /** Cup-shaped swiftlet nest attached to a vertical board, centred near (cx, cy).
   *  stage: 'new' | 'eggs' | 'chicks' | 'fledged'. */
  function nest(cx, cy, stage, s) {
    var k = s || 1;
    var cup = '<path d="M' + r1(cx - 16 * k) + ',' + r1(cy - 2 * k) +
      ' Q' + r1(cx - 14 * k) + ',' + r1(cy + 14 * k) + ' ' + r1(cx) + ',' + r1(cy + 14 * k) +
      ' Q' + r1(cx + 14 * k) + ',' + r1(cy + 14 * k) + ' ' + r1(cx + 16 * k) + ',' + r1(cy - 2 * k) +
      ' Z" fill="' + NEST + '" stroke="' + AMBER + '" stroke-width="2"/>';
    var rim = path('M' + r1(cx - 14 * k) + ',' + r1(cy + 2 * k) + ' Q' + r1(cx) + ',' + r1(cy + 7 * k) + ' ' + r1(cx + 14 * k) + ',' + r1(cy + 2 * k), '#ca8a04', 1.4);
    var inside = '';
    if (stage === 'eggs') {
      inside = '<ellipse cx="' + r1(cx - 5 * k) + '" cy="' + r1(cy - 3 * k) + '" rx="' + r1(4.2 * k) + '" ry="' + r1(5.4 * k) + '" fill="' + EGG + '" stroke="' + SLATE + '" stroke-width="1.5"/>' +
        '<ellipse cx="' + r1(cx + 5 * k) + '" cy="' + r1(cy - 3 * k) + '" rx="' + r1(4.2 * k) + '" ry="' + r1(5.4 * k) + '" fill="' + EGG + '" stroke="' + SLATE + '" stroke-width="1.5"/>';
    } else if (stage === 'chicks') {
      inside = dot(cx - 5 * k, cy - 5 * k, r1(5 * k), '#fed7aa', LINE) +
        dot(cx + 5 * k, cy - 5 * k, r1(5 * k), '#fed7aa', LINE) +
        dot(cx - 6 * k, cy - 6 * k, r1(1.3 * k), INK) + dot(cx + 4 * k, cy - 6 * k, r1(1.3 * k), INK) +
        path('M' + r1(cx - 5 * k) + ',' + r1(cy - 3 * k) + ' L' + r1(cx - 3 * k) + ',' + r1(cy - 1 * k) +
          ' M' + r1(cx + 5 * k) + ',' + r1(cy - 3 * k) + ' L' + r1(cx + 7 * k) + ',' + r1(cy - 1 * k), AMBER, 1.8);
    } else if (stage === 'fledged') {
      inside = bird(cx + 2 * k, cy - 12 * k, 0.52 * k, LINE);
    } else if (stage === 'new') {
      inside = path('M' + r1(cx - 7 * k) + ',' + r1(cy - 8 * k) + ' L' + r1(cx - 4 * k) + ',' + r1(cy - 13 * k) +
        ' M' + r1(cx) + ',' + r1(cy - 9 * k) + ' L' + r1(cx) + ',' + r1(cy - 15 * k) +
        ' M' + r1(cx + 7 * k) + ',' + r1(cy - 8 * k) + ' L' + r1(cx + 4 * k) + ',' + r1(cy - 13 * k), AMBER, 1.8, ' stroke-linecap="round"');
    }
    return inside + cup + rim;
  }
  /** Small flying insect centred at (x, y). */
  function insect(x, y, s) {
    var k = s || 1;
    return dot(x, y, r1(3 * k), INK) +
      '<ellipse cx="' + r1(x - 4 * k) + '" cy="' + r1(y - 3 * k) + '" rx="' + r1(4 * k) + '" ry="' + r1(2 * k) + '" fill="#e0f2fe" stroke="' + SLATE + '" stroke-width="1"/>' +
      '<ellipse cx="' + r1(x + 4 * k) + '" cy="' + r1(y - 3 * k) + '" rx="' + r1(4 * k) + '" ry="' + r1(2 * k) + '" fill="#e0f2fe" stroke="' + SLATE + '" stroke-width="1"/>';
  }
  /** Sun or moon badge for time-of-day rows, centred at (cx, cy). */
  function skyIcon(cx, cy, kind) {
    if (kind === 'out') {
      return dot(cx, cy, 9, '#f59e0b', AMBER) +
        path('M' + cx + ',' + (cy - 15) + ' V' + (cy - 12) + ' M' + cx + ',' + (cy + 12) + ' V' + (cy + 15) +
          ' M' + (cx - 15) + ',' + cy + ' H' + (cx - 12) + ' M' + (cx + 12) + ',' + cy + ' H' + (cx + 15), AMBER, 2, ' stroke-linecap="round"');
    }
    if (kind === 'sleep') {
      return '<path d="M' + (cx + 6) + ',' + (cy - 12) +
        ' Q' + (cx - 12) + ',' + (cy - 8) + ' ' + (cx - 10) + ',' + cy +
        ' Q' + (cx - 12) + ',' + (cy + 8) + ' ' + (cx + 6) + ',' + (cy + 12) +
        ' Q' + (cx - 2) + ',' + cy + ' ' + (cx + 6) + ',' + (cy - 12) +
        ' Z" fill="#1e3a8a" stroke="' + LINE + '" stroke-width="1.5"/>';
    }
    return path('M' + (cx - 14) + ',' + (cy + 6) + ' H' + (cx + 14), LINE, 2) +
      '<path d="M' + (cx - 9) + ',' + (cy + 6) + ' A9,9 0 0,1 ' + (cx + 9) + ',' + (cy + 6) + ' Z" fill="#fb923c" stroke="' + AMBER + '" stroke-width="1.5"/>';
  }
  /** Horn loudspeaker icon facing right from (x, y). */
  function speaker(x, y, s) {
    var k = s || 1;
    return rect(x - 10 * k, y - 5 * k, 10 * k, 10 * k, '#94a3b8', LINE, 1.8, 2) +
      '<polygon points="' + r1(x) + ',' + r1(y - 5 * k) + ' ' + r1(x + 15 * k) + ',' + r1(y - 13 * k) +
      ' ' + r1(x + 15 * k) + ',' + r1(y + 13 * k) + ' ' + r1(x) + ',' + r1(y + 5 * k) + '" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="1.8" stroke-linejoin="round"/>';
  }
  /** Sound wave arcs radiating right from (x, y). */
  function waves(x, y, n, col) {
    var s = '', c = col || SURF;
    for (var i = 0; i < (n || 3); i++) {
      var r = 8 + i * 7;
      s += path('M' + r1(x + r * 0.5) + ',' + r1(y - r * 0.7) + ' Q' + r1(x + r * 1.05) + ',' + y + ' ' + r1(x + r * 0.5) + ',' + r1(y + r * 0.7), c, 2.5, ' stroke-linecap="round"');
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

  /* ---------- Game 1: Stay or leave? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var HOUSE_ABC = [q('Nhà A', 'House A'), q('Nhà B', 'House B'), q('Nhà C', 'House C')];
  var COND_TXT = {
    ok: q('tối, yên', 'dim, quiet'),
    bright: q('đèn sáng', 'bright'),
    noisy: q('ồn gắt', 'noisy'),
    rats: q('có chuột', 'has rats')
  };
  /* rows: [tempC, humPct, condKey] for A, B, C.
   * Suitable (MARD 2023): 24 <= tempC <= 31 && 75 <= humPct <= 95 && cond === 'ok'. */
  function hCase(id, rows, answer, ask, why) {
    return { id: id, game: 'house', rows: rows, keys: [0, 1, 2], opts: HOUSE_ABC, answer: answer, ask: ask, why: why };
  }
  var HOUSE = [
    hCase('h1', [[36, 82, 'ok'], [19, 84, 'ok'], [27, 83, 'ok']], 2,
      q('Ba nhà yến (giả sử) đều tối, yên và ẩm vừa. Nhà nào có nhiệt độ hợp để chim ở lại?',
        'Three houses (suppose) are dim, quiet and humid enough. Which has suitable warmth?'),
      q('Nhà C ấm 27 °C, nằm trong khoảng 24–31 °C. Nhà A quá nóng (36 °C) còn nhà B quá lạnh (19 °C).',
        'House C is 27 °C, inside 24–31 °C. House A is too hot (36 °C) and House B is too cold (19 °C).')),
    hCase('h2', [[28, 86, 'ok'], [28, 52, 'ok'], [29, 60, 'ok']], 0,
      q('Ba nhà yến (giả sử) đều ấm vừa, tối và yên. Nhà nào có độ ẩm hợp với chim yến?',
        'Three houses (suppose) are warm, dim and quiet. Which has suitable humidity for swiftlets?'),
      q('Nhà A ẩm 86 %, nằm trong mức 75–95 %. Nhà B (52 %) và nhà C (60 %) đều quá khô.',
        'House A is 86 %, inside 75–95 %. House B (52 %) and House C (60 %) are too dry.')),
    hCase('h3', [[26, 88, 'ok'], [27, 85, 'bright'], [29, 80, 'noisy']], 0,
      q('Cả ba nhà (giả sử) đều đạt nhiệt độ và độ ẩm. Nhà nào chim dễ ở lại nhất?',
        'All three houses (suppose) meet warmth and humidity. Which will swiftlets most likely stay in?'),
      q('Nhà A tối mờ và yên tĩnh. Nhà B quá sáng còn nhà C ồn gắt dễ làm đàn chim bỏ đi.',
        'House A is dim and quiet. House B is too bright and House C is noisy, driving birds away.')),
    hCase('h4', [[28, 82, 'rats'], [30, 81, 'ok'], [34, 85, 'ok']], 1,
      q('Nhà A ấm 28 °C, ẩm 82 %. Chim yến có dễ ở lại nhà A không?',
        'House A is 28 °C and 82 % humid. Will swiftlets easily stay in House A?'),
      q('Nhà A có chuột là kẻ thù nên chim dễ bỏ đi; nhà C quá nóng (34 °C). Chỉ nhà B đạt đủ mọi điều kiện.',
        'House A has rats, a predator, and House C is too hot (34 °C). Only House B fits every factor.')),
    hCase('h5', [[27, 58, 'ok'], [25, 90, 'ok'], [28, 84, 'bright']], 1,
      q('Cả ba nhà đều ấm trong khoảng 24–31 °C. Con xem kĩ độ ẩm và ánh sáng để chọn nhà phù hợp.',
        'All three sit inside 24–31 °C. Check humidity and light to pick the suitable house.'),
      q('Nhà A quá khô (58 %), nhà C lại sáng đèn. Chỉ nhà B đủ ẩm (90 %), tối và yên.',
        'House A is too dry (58 %) and House C is bright. Only House B is humid (90 %), dim and quiet.')),
    hCase('h6', [[20, 88, 'ok'], [29, 86, 'noisy'], [28, 79, 'ok']], 2,
      q('Nhà B đạt 29 °C và ẩm 86 %. Trong ba nhà, chim dễ ở lại nhà nào?',
        'House B hits 29 °C and 86 % humidity. Of the three, which house suits swiftlets?'),
      q('Nhà A quá lạnh (20 °C), nhà B lại ồn gắt. Nhà C ấm 28 °C, ẩm 79 %, tối và yên nên chim dễ ở lại.',
        'House A is too cold (20 °C) and House B is noisy. House C is 28 °C, 79 %, dim and quiet.'))
  ];

  /* ---------- Game 2: Which nest can be taken? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var NEST_ABC = [q('Tổ A', 'Nest A'), q('Tổ B', 'Nest B'), q('Tổ C', 'Nest C')];
  var TIME_ABC = [q('Giờ A', 'Time A'), q('Giờ B', 'Time B'), q('Giờ C', 'Time C')];
  var STAGE_TXT = {
    'new': q('mới xây', 'just built'),
    eggs: q('có trứng', 'has eggs'),
    chicks: q('chim non', 'chicks'),
    fledged: q('đã bay đi', 'chicks left')
  };
  var TIME_TXT = {
    out: q('đi ăn', 'foraging'),
    leave: q('sắp bay', 'leaving'),
    back: q('bay về', 'returning'),
    sleep: q('đang ngủ', 'sleeping')
  };
  /* Nest case rows: [dayNum, stageKey]; valid iff stageKey === 'fledged'.
   * Time case rows: [hourNum, actKey]; valid iff actKey === 'out' (8–16 h). */
  function vCase(id, sub, rows, answer, ask, why) {
    return { id: id, game: 'harvest', sub: sub, rows: rows, keys: [0, 1, 2], opts: sub === 'nest' ? NEST_ABC : TIME_ABC, answer: answer, ask: ask, why: why };
  }
  var HARVEST = [
    vCase('v1', 'nest', [[34, 'new'], [114, 'fledged'], [52, 'eggs']], 1,
      q('Ba tổ trên vách (giả sử) ở các ngày khác nhau. Tổ nào người nuôi có thể thu hoạch?',
        'Three nests on the board (suppose) at different days. Which nest can be harvested?'),
      q('Tổ B đã tới ngày 114 và chim non đã bay đi. Tổ A mới xây chưa đẻ, tổ C có trứng nên phải giữ lại.',
        'Nest B is at day 114 and chicks have left. Nest A is newly built and Nest C holds eggs, so keep both.')),
    vCase('v2', 'nest', [[118, 'fledged'], [86, 'chicks'], [31, 'new']], 0,
      q('Tổ C mới xây xong rất sạch, tổ A đã trống sau khi chim non bay đi. Chọn tổ nào?',
        'Nest C is freshly built and clean; Nest A is empty after chicks fledged. Which can be taken?'),
      q('Chỉ lấy tổ A vì chim non đã bay đi. Lấy tổ C mới xây làm chim bố mẹ mất chỗ đẻ trứng.',
        'Take only Nest A since chicks fledged. Taking newly built Nest C leaves parents with nowhere to lay.')),
    vCase('v3', 'time', [[10, 'out'], [19, 'back'], [22, 'sleep']], 0,
      q('Người lớn cần vào nhà yến thu hoạch các tổ đã trống. Giờ nào ít làm phiền chim nhất?',
        'Adults need to enter the swiftlet house to collect empty nests. Which hour disturbs birds least?'),
      q('10 giờ nằm trong khung 8–16 giờ khi hầu hết chim lớn đi ăn. Vào tối hay ban đêm làm cả đàn hoảng.',
        '10:00 sits in 8:00–16:00 when most adults forage outside. Entering at dusk or night scares the flock.')),
    vCase('v4', 'nest', [[56, 'eggs'], [92, 'chicks'], [112, 'fledged']], 2,
      q('Tổ B đã sang ngày 92 nhưng vẫn còn chim non bên trong. Tổ nào đủ điều kiện lấy?',
        'Nest B is already at day 92 but still has chicks inside. Which nest can be collected?'),
      q('Tổ A đang ấp trứng, tổ B vẫn còn chim non. Chỉ tổ C đã trống sau khi chim non bay đi.',
        'Nest A has eggs and Nest B still holds chicks. Only Nest C is empty after chicks left.')),
    vCase('v5', 'time', [[5, 'leave'], [18, 'back'], [14, 'out']], 2,
      q('Chọn khung giờ phù hợp để người lớn vào nhà kiểm tra và lấy tổ đã trống.',
        'Pick a suitable hour for adults to enter the house and collect empty nests.'),
      q('14 giờ nằm trong khung 8–16 giờ khi chim đi ăn. 5 giờ chim đang bay ra, 18 giờ chim đang về tổ.',
        '14:00 is inside 8:00–16:00 while birds forage. At 5:00 they leave and at 18:00 they return.')),
    vCase('v6', 'nest', [[33, 'new'], [116, 'fledged'], [78, 'chicks']], 1,
      q('Kiểm tra ba tổ vào giữa trưa (giả sử). Tổ nào người nuôi có thể thu hoạch?',
        'Inspecting three nests at midday (suppose). Which nest is ready to harvest?'),
      q('Chỉ tổ B đã trống sau khi chim non bay đi. Tổ A mới xây và tổ C có chim non đều phải giữ nguyên.',
        'Only Nest B is empty after chicks fledged. Newly built Nest A and Nest C with chicks must stay.'))
  ];

  var GAMES = [
    {
      id: 'house', task: 'b8sw-t1',
      name: q('Chim ở lại hay bỏ đi?', 'Stay or leave?'),
      rule: q('Chim yến dễ ở nơi 24–31 °C, ẩm 75–95 %, tối mờ, yên tĩnh và không có chuột, cú. Chọn nhà chim dễ ở lại.',
        'Swiftlets stay where it is 24–31 °C, 75–95 % humid, dim, quiet and free of rats or owls. Pick the best house.'),
      cases: HOUSE
    },
    {
      id: 'harvest', task: 'b8sw-t2',
      name: q('Tổ nào lấy được?', 'Which nest can be taken?'),
      rule: q('Chỉ lấy tổ khi chim non đã bay đi, và chỉ vào nhà lúc 8–16 giờ khi chim đi ăn. Chọn tổ hoặc giờ hợp lí.',
        'Take a nest only after chicks have left, and enter only between 8:00 and 16:00 while birds forage. Pick the right choice.'),
      cases: HARVEST
    }
  ];

  var NEED = 4;

  function houseRow(yc, row, name, done) {
    var tempS = nbVi(row[0] + ' °C'), humS = nbVi(row[1] + ' %'), st = COND_TXT[row[2]];
    var badTemp = done && (row[0] < 24 || row[0] > 31), badHum = done && (row[1] < 75 || row[1] > 95), badCond = done && row[2] !== 'ok';
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(90, yc + 8, tempS, tempS, { size: 22, weight: 700, fill: badTemp ? RED : INK }) +
      KL.svg.t(172, yc + 8, humS, humS, { size: 22, weight: 700, fill: badHum ? RED : INK }) +
      KL.svg.t(280, yc - 5, st.vi, st.en, { size: 22, weight: 700, fill: badCond ? RED : INK });
  }

  function harvestRow(yc, row, name, sub, done) {
    var icon = sub === 'nest' ? nest(64, yc + 4, row[1], 0.95) : skyIcon(64, yc, row[1]);
    var col3 = sub === 'nest'
      ? KL.svg.t(152, yc - 5, nbVi('ngày ' + row[0]), nbEn('day ' + row[0]), { size: 22, weight: 700, fill: INK })
      : KL.svg.t(152, yc - 5, nbVi(row[0] + ' giờ'), row[0] + ':00', { size: 22, weight: 700, fill: INK });
    var st = sub === 'nest' ? STAGE_TXT[row[1]] : TIME_TXT[row[1]];
    var good = done && (sub === 'nest' ? row[1] === 'fledged' : row[1] === 'out');
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      icon + col3 +
      KL.svg.t(282, yc - 5, st.vi, st.en, { size: 22, weight: 700, fill: good ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 46 + 82 * i;
      s += c.game === 'house' ? houseRow(yc, row, 'ABC'[i], done) : harvestRow(yc, row, 'ABC'[i], c.sub, done);
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 8);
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
    KL.ui.addStyle('b8-swiftlet-w', '.b8sw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sw .wk-seg{flex-wrap:wrap}.b8sw .wk-seg button{min-height:46px;min-width:48px}.b8sw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sw'), redraw = [];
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
    marks: marks, HOUSE: HOUSE, HARVEST: HARVEST, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, bird: bird, house: house, nest: nest, insect: insect, skyIcon: skyIcon, speaker: speaker, waves: waves, checkMark: checkMark, crossMark: crossMark }
  };
  KL.registerWidget('b8-swiftlet/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
