/* Widget for c8-green-boil:
 * (1) Whether a made-up change to a baseline boiling pot (1 bunch of greens, medium pot,
 *     steady boil, LID ON, 6 minutes) makes the greens turn olive slower, about the same,
 *     or faster; answers: [2, 0, 0, 1, 1, 2].
 * (2) What six observations around boiling greens, pH drops under the lid, cold-water soak,
 *     two batches in one pot, ice-water bath, pickled okra, and baking soda tell you
 *     (Option A, B, or C); answers: [1, 2, 2, 0, 0, 1].
 * Every guess comes before its result; only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|%|°C|cm|phút|ngày|năm|câu|thìa|nắm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|%|°C|cm|minutes?|min|days?|years?|cases?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd', GREEN = '#15803d',
    LEAF = '#22c55e', OLIVE = '#6b7738', OLIVE_DARK = '#4d5724',
    RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c', POT = '#cbd5e1';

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
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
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

  function pot(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var leafCol = opts.leaf || LEAF;
    var s = rect(lx, ty, w, h, POT, LINE, 2, 7) +
      rect(lx + 4, ty + 14, w - 8, h - 18, WATER, null, 0, 4) +
      ellipse(cx - w * 0.16, baseY - 18, w * 0.24, 9, leafCol, LINE, 1.2) +
      ellipse(cx + w * 0.16, baseY - 14, w * 0.24, 9, leafCol, LINE, 1.2);
    if (opts.lid === 'closed') {
      s += rect(lx - 4, ty - 8, w + 8, 8, SLATE, LINE, 1.6, 3) +
        rect(cx - 10, ty - 14, 20, 6, LINE, null, 0, 2);
    } else if (opts.lid === 'glass') {
      s += rect(lx - 4, ty - 8, w + 8, 8, MIST, SURF, 1.8, 3) +
        rect(cx - 10, ty - 14, 20, 6, SURF, null, 0, 2);
    } else if (opts.lid === 'open') {
      s += path('M' + r1(cx - 18) + ',' + r1(ty - 4) + ' Q' + r1(cx - 24) + ',' + r1(ty - 18) + ' ' + r1(cx - 16) + ',' + r1(ty - 30), SLATE, 2) +
        path('M' + r1(cx + 18) + ',' + r1(ty - 4) + ' Q' + r1(cx + 12) + ',' + r1(ty - 18) + ' ' + r1(cx + 20) + ',' + r1(ty - 30), SLATE, 2);
    }
    if (opts.tie) {
      s += path('M' + r1(cx) + ',' + r1(baseY - 26) + ' V' + r1(baseY - 6), AMBER, 3.2);
    }
    return s;
  }

  /* Left-side action scene for Game 1 (x in [18..184], y in [18..164]): shows ONLY what changes */
  function speedCasePic(kind) {
    if (kind === 'vinegar') {
      return rect(34, 26, 32, 46, '#fef3c7', AMBER, 1.8, 5) +
        path('M66,46 Q94,46 100,72', AMBER, 3.5, ' stroke-linecap="round"') +
        pot(118, 154, 96, 66, { lid: 'closed', leaf: LEAF });
    }
    if (kind === 'open') {
      return pot(102, 154, 108, 72, { lid: 'open', leaf: LEAF });
    }
    if (kind === 'short') {
      return pot(88, 154, 92, 66, { lid: 'closed', leaf: LEAF }) +
        dot(154, 62, 22, '#ffffff', LINE) +
        path('M154,62 V48 M154,62 L164,66', GREEN, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'glass') {
      return pot(102, 154, 108, 72, { lid: 'glass', leaf: LEAF });
    }
    if (kind === 'tie') {
      return pot(102, 154, 108, 72, { lid: 'closed', leaf: LEAF, tie: true });
    }
    /* long */
    return pot(88, 154, 92, 66, { lid: 'closed', leaf: LEAF }) +
      dot(154, 62, 22, '#ffffff', ORANGE) +
      path('M154,62 V46 M154,62 L168,62', RED, 2.5, ' stroke-linecap="round"');
  }

  /* Mini icons for Game 2 rows (strictly inside x in [48..76], y in [yc-14..yc+14], cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'steamAcid') {
      return rect(cx - 11, cy - 11, 22, 5, SLATE, LINE, 1.2, 2) +
        dot(cx - 4, cy + 1, 3, SURF) + dot(cx + 4, cy + 4, 3, SURF) +
        rect(cx - 8, cy + 8, 16, 5, '#fed7aa', ORANGE, 1.2, 1);
    }
    if (kind === 'saltLid') {
      return rect(cx - 11, cy - 11, 22, 5, SLATE, LINE, 1.2, 2) +
        dot(cx - 4, cy + 4, 3, '#ffffff', SLATE) + dot(cx + 4, cy + 4, 3, '#ffffff', SLATE);
    }
    if (kind === 'rustLid') {
      return rect(cx - 11, cy - 11, 22, 5, ORANGE, LINE, 1.2, 2) +
        dot(cx, cy + 5, 4, ORANGE);
    }
    if (kind === 'newSub') {
      return dot(cx - 6, cy, 6, LEAF, LINE) +
        path('M' + (cx + 1) + ',' + cy + ' H' + (cx + 4), LINE, 1.6) +
        dot(cx + 8, cy, 6, OLIVE, LINE);
    }
    if (kind === 'coldOnly') {
      return rect(cx - 10, cy - 8, 20, 16, WATER, SURF, 1.4, 3) +
        ellipse(cx, cy + 2, 7, 4, LEAF, LINE, 1);
    }
    if (kind === 'washOut') {
      return rect(cx - 10, cy - 8, 20, 16, '#dcfce7', GREEN, 1.4, 3) +
        dot(cx, cy, 3, LEAF);
    }
    if (kind === 'moreTime') {
      return dot(cx, cy, 11, '#ffffff', ORANGE) +
        path('M' + cx + ',' + cy + ' V' + (cy - 7) + ' M' + cx + ',' + cy + ' L' + (cx + 6) + ',' + (cy + 2), RED, 2);
    }
    if (kind === 'lessWater') {
      return rect(cx - 10, cy - 8, 20, 18, '#ffffff', LINE, 1.3, 2) +
        rect(cx - 9, cy + 3, 18, 6, WATER, null, 0, 1);
    }
    if (kind === 'weakFire') {
      return ellipse(cx, cy + 6, 9, 4, '#fdba74', ORANGE, 1.2);
    }
    if (kind === 'iceSlow') {
      return rect(cx - 10, cy - 8, 20, 16, MIST, SURF, 1.4, 3) +
        rect(cx - 6, cy - 4, 6, 6, '#ffffff', SURF, 1.2, 1) +
        rect(cx + 1, cy - 2, 6, 6, '#ffffff', SURF, 1.2, 1);
    }
    if (kind === 'iceAdd') {
      return dot(cx, cy, 9, LEAF, GREEN) + dot(cx + 6, cy - 6, 4, MIST, SURF);
    }
    if (kind === 'iceBase') {
      return rect(cx - 9, cy - 8, 18, 16, '#dbeafe', BLUE, 1.4, 2);
    }
    if (kind === 'jarAcid') {
      return rect(cx - 9, cy - 10, 18, 20, '#fef3c7', AMBER, 1.4, 3) +
        rect(cx - 4, cy - 4, 8, 11, OLIVE, OLIVE_DARK, 1, 2);
    }
    if (kind === 'jarDark') {
      return rect(cx - 9, cy - 10, 18, 20, '#334155', INK, 1.4, 3);
    }
    if (kind === 'jarAir') {
      return rect(cx - 9, cy - 10, 18, 20, '#ffffff', SLATE, 1.4, 3) +
        dot(cx, cy - 2, 4, MIST, SURF);
    }
    if (kind === 'sodaSoft') {
      return rect(cx - 10, cy - 8, 20, 16, MIST, SURF, 1.4, 3) +
        ellipse(cx, cy + 2, 8, 4, LEAF, GREEN, 1.2);
    }
    if (kind === 'sodaAcid') {
      return rect(cx - 10, cy - 8, 20, 16, '#fed7aa', ORANGE, 1.4, 3);
    }
    /* sodaRaw */
    return ellipse(cx, cy, 9, 5, OLIVE, OLIVE_DARK, 1.2);
  }

  /* ---------- Game 1: Faster or slower? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var SPEED_OPTS = [
    q('Ngả ô liu chậm hơn', 'Turns olive slower'),
    q('Gần như vẫn thế', 'Nearly unchanged'),
    q('Ngả ô liu nhanh hơn', 'Turns olive faster')
  ];
  var SPEED_SHORT = [
    q('Chậm hơn', 'Slower'),
    q('Vẫn thế', 'Same'),
    q('Nhanh hơn', 'Faster')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'speed', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SPEED_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SPEED_CASES = [
    s1Case('g1', 'vinegar', 'Thêm giấm', 'Add vinegar', 2,
      q('Giả sử cho 1 thìa giấm vào nồi nước mẫu rồi luộc như cũ. Rau ngả màu ô liu nhanh hơn hay chậm hơn?',
        'Suppose you add 1 spoonful of vinegar to the baseline pot and boil as before. Do the greens turn olive faster or slower?'),
      q('Giấm là acid nên nồng độ acid trong nồi tăng vọt, đẩy phản ứng đổi màu diệp lục chạy nhanh hơn hẳn.',
        'Vinegar adds acid, raising acidity in the pot so chlorophyll turns olive much faster.')),
    s1Case('g2', 'open', 'Mở nắp', 'Lid off', 0,
      q('Giả sử mở nắp suốt 6 phút luộc thay vì đậy kín, mọi thứ khác giữ nguyên. Rau ngả màu nhanh hơn hay chậm hơn?',
        'Suppose you keep the lid off for all 6 minutes while keeping everything else the same. Faster or slower?'),
      q('Mở nắp giúp hơi nước mang bớt một phần acid nhẹ bay ra ngoài thay vì đọng lại rơi xuống nồi, nên rau đổi màu chậm hơn.',
        'An open lid lets steam carry mild plant acid away instead of dripping back in, so the colour shifts slower.')),
    s1Case('g3', 'short', 'Chỉ 2 phút', 'Only 2 min', 0,
      q('Giả sử vớt rau ra sau 2 phút thay vì để đủ 6 phút, vẫn đậy nắp. Rau ngả màu nhanh hơn hay chậm hơn?',
        'Suppose you lift the greens out after 2 minutes instead of 6 minutes, still covered. Faster or slower?'),
      q('Rau ở trong nồi nóng ít thời gian hơn nhiều nên lượng diệp lục kịp phản ứng với acid ít hơn hẳn.',
        'Less time in the hot pot means far less chlorophyll reacts with acid, keeping the greens brighter.')),
    s1Case('g4', 'glass', 'Đổi vung kính', 'Glass lid', 1,
      q('Giả sử đổi vung nhôm bằng vung kính nhưng vẫn đậy kín như cũ. Rau ngả màu nhanh hơn hay chậm hơn?',
        'Suppose you swap an aluminium lid for a glass lid, still closed tight. Faster or slower?'),
      q('Vung kính vẫn đậy kín nên hơi mang acid vẫn bị giữ lại và nhỏ ngược vào nồi, tốc độ đổi màu gần như vẫn thế.',
        'A closed glass lid still traps acidic steam and drips it back in, so the rate stays nearly unchanged.')),
    s1Case('g5', 'tie', 'Buộc sợi lạt', 'Tie bunch', 1,
      q('Giả sử buộc nắm rau bằng một sợi lạt mỏng cho gọn trước khi thả vào nồi mẫu. Rau ngả màu thế nào?',
        'Suppose you tie the bunch loosely with a thin bamboo strip before putting it in the baseline pot. Faster or slower?'),
      q('Sợi lạt không làm đổi lượng acid, nhiệt độ hay thời gian luộc nên tốc độ đổi màu gần như vẫn thế.',
        'A thin bamboo tie changes neither acidity, heat, nor time, so the rate stays nearly unchanged.')),
    s1Case('g6', 'long', 'Luộc thêm nữa', 'Boil longer', 2,
      q('Giả sử vẫn đậy nắp và luộc thêm mười phút nữa so với nồi mẫu. Rau ngả màu nhanh hơn hay chậm hơn?',
        'Suppose you keep the lid on and boil for ten more minutes past the baseline. Faster or slower?'),
      q('Nằm thêm lâu trong nồi nóng đậy nắp khiến phản ứng chạy tiếp mãi, chất màu ô liu tạo ra nhiều hơn hẳn.',
        'Staying much longer in the hot covered pot lets the reaction keep going, building far more olive pigment.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var CLUE_CASES = [
    s2Case('k1', [
      ['saltLid', 'Muối bay theo hơi', 'Salt rose in steam'],
      ['steamAcid', 'Acid bay theo hơi', 'Acid rose in steam'],
      ['rustLid', 'Vung nồi bị gỉ', 'Pot lid rusted']
    ], 1,
      q('Chạm giấy đo pH vào giọt nước đọng dưới nắp vung, giấy báo hơi có tính acid. Dấu này nói gì?',
        'Touching pH paper to drops under the pot lid shows mild acid. What does this clue say?'),
      q('Một phần acid nhẹ từ rau bay theo hơi nước rồi đọng dưới vung; đậy kín thì giọt hơi acid rơi trở lại nồi.',
        'Some mild plant acid rises with steam and condenses under the lid, then drips back when the pot is covered.')),
    s2Case('k2', [
      ['coldOnly', 'Chưa đủ lạnh thôi', 'Just not cold enough'],
      ['washOut', 'Màu xanh đã tan', 'Green washed out'],
      ['newSub', 'Đã thành chất khác', 'New substance formed']
    ], 2,
      q('Rau đã ngả ô liu đem ngâm nước lạnh mãi vẫn giữ nguyên màu ô liu. Dấu này nói gì?',
        'Olive-coloured greens soaked in cold water stay olive. What does this clue say?'),
      q('Làm nguội không lấy lại được màu xanh vì diệp lục đã biến thành một chất màu mới qua phản ứng hoá học.',
        'Cooling cannot restore the bright green because chlorophyll chemically turned into a new substance.')),
    s2Case('k3', [
      ['weakFire', 'Lửa bếp yếu dần', 'Stove flame weakened'],
      ['lessWater', 'Nước đã hết acid', 'Water lost all acid'],
      ['moreTime', 'Ở lâu nên đổi thêm', 'Longer time changed more']
    ], 2,
      q('Hai mẻ rau thả cùng một nồi nước sôi, mẻ vớt ra sau luôn xỉn màu hơn mẻ vớt trước. Dấu này nói gì?',
        'Two batches in the same boiling pot: the one lifted later is always duller. What does this clue say?'),
      q('Thời gian rau nằm trong nước nóng có acid dài hơn nên phản ứng diễn ra thêm, tạo nhiều chất màu ô liu hơn.',
        'Longer time in hot acidic water lets the reaction run further, producing more olive pigment.')),
    s2Case('k4', [
      ['iceSlow', 'Lạnh làm chậm hẳn', 'Cold slows reaction'],
      ['iceAdd', 'Nước đá thêm xanh', 'Ice adds green dye'],
      ['iceBase', 'Nước đá là base', 'Ice water is a base']
    ], 0,
      q('Rau vừa luộc chín vớt ra nhúng nhanh vào thau nước đá thì giữ được màu xanh lâu hơn. Dấu này nói gì?',
        'Dipping freshly boiled greens briefly into ice water keeps them bright green longer. What does this clue say?'),
      q('Hạ nhiệt độ thật nhanh làm tốc độ phản ứng đổi màu của diệp lục chậm hẳn lại.',
        'Dropping the temperature quickly slows the chlorophyll colour-change reaction way down.')),
    s2Case('k5', [
      ['jarAcid', 'Ở lâu trong acid', 'Long time in acid'],
      ['jarDark', 'Trong lọ thiếu sáng', 'Jar lacked sunlight'],
      ['jarAir', 'Do đậy nắp kín gió', 'Sealed from fresh air']
    ], 0,
      q('Đậu bắp ngâm giấm đóng lọ để lâu có màu ô liu dù chẳng hề đun trên bếp. Dấu này nói gì?',
        'Pickled okra in a vinegar jar turns olive over time without ever being heated. What does this clue say?'),
      q('Ở lâu trong môi trường acid mạnh như giấm vẫn đủ lấy mất magnesium của diệp lục; nhiệt chỉ làm phản ứng nhanh hơn.',
        'Long exposure to strong acid like vinegar still removes magnesium from chlorophyll; heat only speeds it up.')),
    s2Case('k6', [
      ['sodaAcid', 'Soda tăng acid nồi', 'Soda adds more acid'],
      ['sodaSoft', 'Base giữ xanh, nhũn', 'Base: green, mushy'],
      ['sodaRaw', 'Rau chưa kịp chín', 'Greens stayed raw']
    ], 1,
      q('Nồi luộc có thêm chút baking soda: rau xanh rực nhưng cầm lên thấy mềm nhũn. Dấu này nói gì?',
        'A pot with a pinch of baking soda makes greens bright green yet mushy. What does this clue say?'),
      q('Baking soda có tính base nên trung hoà bớt acid giúp giữ màu xanh, nhưng base lại làm mềm nhũn thành rau.',
        'Baking soda is a base that neutralises acid to keep green colour, yet it softens plant walls into mush.'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8rx-t1',
      name: q('Rau đổi màu nhanh hơn hay chậm hơn?', 'Do greens change colour faster or slower?'),
      rule: q('Mọi ca đều giả sử, đổi đúng một thứ so với nồi mẫu: 1 nắm rau, nồi nước vừa, sôi vừa, ĐẬY nắp, 6 phút. Con đoán tốc độ ngả ô liu.',
        'All cases are made up, changing one thing from a baseline pot: 1 bunch, medium pot, steady boil, LID ON, 6 min. Predict colour change.'),
      cases: SPEED_CASES
    },
    {
      id: 'clue', task: 'c8rx-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu trong bếp rồi chọn kết luận phù hợp nhất trong ba ý A, B, C.',
        'Read each kitchen observation and pick the best conclusion among Options A, B, and C.'),
      cases: CLUE_CASES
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
      var st = c.answer === 0 ? 'slower' : c.answer === 1 ? 'same' : 'faster';
      var barW = c.answer === 0 ? 34 : c.answer === 1 ? 84 : 138;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
      var resLeaf = c.answer === 0 ? LEAF : c.answer === 1 ? '#84a942' : OLIVE;
      s += '<g class="found" data-state="' + st + '">';
      s += pot(300, 106, 82, 62, { lid: c.kind === 'open' ? 'open' : 'closed', leaf: resLeaf });
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="rate-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Đổi màu?', 'Colour rate?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SPEED_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawClue(c, done) {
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

  function draw(c, done) { return c.game === 'speed' ? drawSpeed(c, done) : drawClue(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-green-boil-w', '.c8rx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8rx .wk-seg{flex-wrap:wrap}.c8rx .wk-seg button{min-height:46px;min-width:48px}.c8rx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8rx'), redraw = [];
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
    marks: marks, SPEED_CASES: SPEED_CASES, CLUE_CASES: CLUE_CASES, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('c8-green-boil/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
