/* Widget for c8-straw-burning: (1) whether a supposed sample burn (moderately dry straw,
 * medium pile, same total mass) gives less, about the same, or more black smoke and toxic gas
 * when one thing changes: burning only half and baling the rest, dew-wet straw, tightly packed
 * pile, same rice variety from the left plot instead of the right, repainting the field stake,
 * composting instead of burning; (2) reading six clues about straw burning (ash far lighter than
 * straw, unburned black char inside a pile, cold glass fogging above a flame, ash water turning
 * litmus blue, grey ash vanishing after rains, pale yellow rice leaves despite plenty of ash).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|m|tấn|ngày|bao|hạt|câu|lần|chặng|cốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg|g|m|tonnes?|days?|bags?|beans?|cases?|tries|stages?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', SOIL = '#a16207', SOIL_LT = '#fef3c7',
    STRAW = '#eab308', STRAW_DK = '#ca8a04',
    FIRE = '#f97316', FIRE_IN = '#fde047',
    SMOKE = '#cbd5e1', SMOKE_DK = '#64748b', ASH = '#475569',
    NITRO = '#15803d', POTAS = '#7e22ce', CARB = '#64748b',
    RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', WATER = '#38bdf8';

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

  /** Harvested rice field strip: sky, soil, rows of short yellow stubble. */
  function fieldBg(x, y, w, h) {
    var gy = y + h * 0.68;
    var s = rect(x, y, w, h, SKY, LINE, 1.8, 10) +
      rect(x + 1, gy, w - 2, h - (gy - y) - 1, '#d6b98c', null, 0, 6) +
      path('M' + r1(x + 1) + ',' + r1(gy) + ' H' + r1(x + w - 1), SOIL, 1.8);
    for (var rx = x + 16; rx < x + w - 14; rx += 22) {
      s += path('M' + r1(rx) + ',' + r1(gy + 12) + ' V' + r1(gy + 3) +
        ' M' + r1(rx + 4) + ',' + r1(gy + 12) + ' L' + r1(rx + 6) + ',' + r1(gy + 4), STRAW_DK, 2);
    }
    return s;
  }

  /** Yellow straw mound centered at cx, resting on ground y = gy. */
  function strawPile(cx, gy, w, h, dark) {
    var fill = dark ? '#ca8a04' : STRAW;
    var d = 'M' + r1(cx - w / 2) + ',' + r1(gy) +
      ' Q' + r1(cx - w * 0.25) + ',' + r1(gy - h * 1.15) + ' ' + r1(cx) + ',' + r1(gy - h) +
      ' Q' + r1(cx + w * 0.25) + ',' + r1(gy - h * 1.15) + ' ' + r1(cx + w / 2) + ',' + r1(gy) + ' Z';
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + SOIL + '" stroke-width="1.6"/>' +
      path('M' + r1(cx - w * 0.3) + ',' + r1(gy - h * 0.28) + ' L' + r1(cx - w * 0.1) + ',' + r1(gy - h * 0.55) +
        ' M' + r1(cx + w * 0.08) + ',' + r1(gy - h * 0.65) + ' L' + r1(cx + w * 0.26) + ',' + r1(gy - h * 0.3), SOIL, 1.5);
  }

  /** Low orange flame sitting at (cx, gy). */
  function flame(cx, gy, s) {
    var k = s || 1;
    var d1 = 'M' + r1(cx - 10 * k) + ',' + r1(gy) +
      ' Q' + r1(cx - 12 * k) + ',' + r1(gy - 14 * k) + ' ' + r1(cx) + ',' + r1(gy - 24 * k) +
      ' Q' + r1(cx + 12 * k) + ',' + r1(gy - 14 * k) + ' ' + r1(cx + 10 * k) + ',' + r1(gy) + ' Z';
    var d2 = 'M' + r1(cx - 5 * k) + ',' + r1(gy) +
      ' Q' + r1(cx - 5 * k) + ',' + r1(gy - 8 * k) + ' ' + r1(cx) + ',' + r1(gy - 14 * k) +
      ' Q' + r1(cx + 5 * k) + ',' + r1(gy - 8 * k) + ' ' + r1(cx + 5 * k) + ',' + r1(gy) + ' Z';
    return '<path d="' + d1 + '" fill="' + FIRE + '"/>' + '<path d="' + d2 + '" fill="' + FIRE_IN + '"/>';
  }

  /** Slanted grey-white smoke plume drifting right with wind. */
  function smokePlume(cx, cy, s, dark) {
    var k = s || 1;
    var col = dark ? SMOKE_DK : SMOKE;
    return dot(cx + 8 * k, cy - 8 * k, 10 * k, col) +
      dot(cx + 24 * k, cy - 18 * k, 13 * k, col) +
      dot(cx + 44 * k, cy - 26 * k, 15 * k, col) +
      dot(cx + 64 * k, cy - 32 * k, 13 * k, col);
  }

  /** Thin dark-grey ash layer on ground. */
  function ashLayer(cx, gy, w) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(gy + 1) + '" rx="' + r1(w / 2) + '" ry="5.5" fill="' + ASH + '" stroke="' + LINE + '" stroke-width="1.2"/>';
  }

  /** Simple fertilizer bag with single-letter label N or K. */
  function fertBag(x, y, w, h, letter, color) {
    return rect(x, y + 8, w, h - 8, '#ffffff', color, 2.2, 8) +
      path('M' + r1(x + 8) + ',' + r1(y + 8) + ' L' + r1(x + 4) + ',' + r1(y) + ' H' + r1(x + w - 4) + ' L' + r1(x + w - 8) + ',' + r1(y + 8), color, 2) +
      KL.svg.t(x + w / 2, y + h * 0.68, letter, letter, { size: 22, weight: 800, fill: color });
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: More or less black smoke and toxic gas? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var SMOKE_OPTS = [
    q('Ít hơn', 'Less'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn', 'More')
  ];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'smoke', kind: kind, tag: tag, keys: [0, 1, 2], opts: SMOKE_OPTS, answer: answer, ask: ask, why: why };
  }
  var SMOKE_CASES = [
    sCase('s1', 'halfBale', q('đốt một nửa thôi', 'burn only half'), 0,
      q('Giả sử thay vì đốt cả đống rơm mẫu, nhà nông chỉ đốt một nửa, nửa kia đem cuộn cho bò ăn. Khói đen và khí độc ra sao?',
        'Suppose instead of burning the whole sample pile, only half is burned and the other half is baled for cattle. How much smoke and toxic gas form?'),
      q('Lượng rơm bị đốt giảm đi một nửa nên khói đen và khí độc sinh ra ít hơn rõ rệt.',
        'Burning half as much straw produces clearly less black smoke and toxic gas.')),
    sCase('s2', 'dewWet', q('rơm còn ướt sương', 'straw wet with dew'), 2,
      q('Giả sử vẫn khối lượng rơm mẫu đó nhưng sáng sớm rơm còn ướt sương dày. Khói đen và khí độc ra sao?',
        'Suppose the same mass of straw is still heavy with morning dew. How much black smoke and toxic gas form?'),
      q('Hơi nước làm hạ nhiệt và cản oxygen, khiến rơm cháy không hết, sinh nhiều khói đen và khí độc hơn.',
        'Moisture cools the fire and blocks oxygen, causing incomplete burning with more black smoke and toxic gas.')),
    sCase('s3', 'tightPile', q('nén đống thật chặt', 'packed tightly'), 2,
      q('Giả sử cùng lượng rơm khô mẫu nhưng gom nén thành một đống thật dày và chặt. Khói đen và khí độc ra sao?',
        'Suppose the same dry straw is packed into one thick, tight heap. How much black smoke and toxic gas form?'),
      q('Đống chặt khiến oxygen khó lọt vào giữa, rơm cháy âm ỉ nên sinh nhiều khói bụi và carbon monoxide hơn.',
        'A tight heap starves the inside of oxygen, so it smoulders with more soot and carbon monoxide.')),
    sCase('s4', 'leftPlot', q('rơm thửa bên trái', 'same rice left plot'), 1,
      q('Giả sử vẫn cùng giống lúa, cùng độ khô và khối lượng, chỉ khác là rơm lấy ở thửa bên trái thay vì bên phải. Khói đen và khí độc ra sao?',
        'Suppose it is the same rice variety, dryness and mass, just gathered from the left plot instead of the right. How much smoke and toxic gas form?'),
      q('Cùng giống, cùng độ khô và cách chất đống thì phản ứng cháy giống nhau, lượng khói khí gần như vẫn thế.',
        'With the same variety, dryness and piling, the burning is unchanged, so smoke and gas stay about the same.')),
    sCase('s5', 'paintStake', q('sơn lại cọc ruộng', 'repaint field stake'), 1,
      q('Giả sử người ta sơn lại cái cọc mốc bờ ruộng từ trắng sang đỏ, còn đống rơm mẫu giữ nguyên. Khói đen và khí độc ra sao?',
        'Suppose the boundary stake at the edge of the field is repainted red while the sample pile stays the same. How much smoke and toxic gas form?'),
      q('Màu cọc mốc bờ ruộng không ảnh hưởng gì tới ngọn lửa hay lượng oxygen, nên khói khí gần như vẫn thế.',
        'The colour of a boundary stake has no effect on the fire or oxygen, so smoke and gas stay about the same.')),
    sCase('s6', 'compost', q('ủ mục không đốt', 'compost, no fire'), 0,
      q('Giả sử thay vì châm lửa đốt, người ta đem cả đống rơm mẫu đi ủ mục ngoài bờ ruộng. Khói đen và khí độc ra sao?',
        'Suppose instead of lighting it, the whole sample pile is composted at the field edge. How much black smoke and toxic gas form?'),
      q('Không có phản ứng đốt cháy nên không sinh khói đen hay carbon monoxide, lượng khói khí ít hơn hẳn.',
        'Without burning, neither black smoke nor carbon monoxide is produced, so smoke and toxic gas drop sharply.'))
  ];

  /* ---------- Game 2: What does this clue say? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['vanish', q('chất biến mất', 'matter vanished')],
      ['toGas', q('thành khí bay', 'turned to gas')],
      ['soilAte', q('đất hút hết', 'soil drank it')]
    ], 1,
      q('Cân lớp tro còn lại thấy nhẹ hơn đống rơm ban đầu rất nhiều lần. Dấu này nói gì?',
        'Weighing the leftover ash shows it is far lighter than the original straw pile. What does this clue say?'),
      q('Khối lượng không biến mất; phần lớn chất của rơm đã biến thành khí và hơi nước bay lên trời (Ý B).',
        'Mass did not vanish; most of the straw turned into gases and vapour that rose into the air (Choice B).')),
    cCase('u2', [
      ['lowO2', q('thiếu oxygen', 'short of O2')],
      ['tooDry', q('rơm quá khô', 'too dry')],
      ['noSalt', q('thiếu muối', 'no minerals')]
    ], 0,
      q('Sáng hôm sau, bới giữa đống tro thấy còn nhiều cục than đen chưa cháy hết. Dấu này nói gì?',
        'The next morning, digging inside the pile reveals black unburned char. What does this clue say?'),
      q('Bên trong đống rơm bị bí khí, thiếu oxygen nên carbon không cháy hết thành khí mà còn lại than đen (Ý A).',
        'Inside the heap oxygen was scarce, so carbon could not burn completely and left black char (Choice A).')),
    cCase('u3', [
      ['hasVapor', q('sinh hơi nước', 'makes vapour')],
      ['glassMelt', q('kính bị chảy', 'glass melted')],
      ['ashStick', q('tro bám kính', 'ash stuck')]
    ], 0,
      q('Giữ tấm kính lạnh phía trên ngọn lửa rơm, mặt kính nhanh chóng bị mờ một lớp hơi nước. Dấu này nói gì?',
        'A cold glass plate held above a straw flame quickly fogs with moisture. What does this clue say?'),
      q('Hydrogen trong rơm kết hợp với oxygen tạo ra hơi nước bay lên, gặp kính lạnh thì ngưng tụ lại (Ý A).',
        'Hydrogen in straw combines with oxygen to form water vapour, which condenses on the cold glass (Choice A).')),
    cCase('u4', [
      ['hasAcid', q('tro có acid', 'ash is acidic')],
      ['pureWater', q('nước tinh khiết', 'pure water')],
      ['hasAlkali', q('tro có chất kiềm', 'alkaline K salt')]
    ], 2,
      q('Hoà tro rơm vào nước rồi nhúng giấy quỳ tím thấy giấy chuyển sang màu xanh. Dấu này nói gì?',
        'Stirring straw ash into water turns purple litmus paper blue. What does this clue say?'),
      q('Tro giữ lại hợp chất chứa potassium có tính kiềm tan trong nước nên làm quỳ tím hoá xanh (Ý C).',
        'Ash retains alkaline potassium compounds that dissolve in water and turn litmus blue (Choice C).')),
    cCase('u5', [
      ['evap', q('tro tự bốc hơi', 'ash evaporated')],
      ['sinkRock', q('tro hoá đá', 'turned to rock')],
      ['washAway', q('nước cuốn trôi', 'washed away')]
    ], 2,
      q('Mấy trận mưa lớn đi qua, lớp tro xám phủ trên mặt ruộng biến mất gần hết. Dấu này nói gì?',
        'After several heavy rains, the grey ash layer on the field is almost gone. What does this clue say?'),
      q('Nhiều chất khoáng trong tro dễ tan và hạt tro rất nhẹ nên bị nước mưa cuốn trôi khỏi mặt ruộng (Ý C).',
        'Soluble minerals and light ash grains are easily washed off the field by rainwater (Choice C).')),
    cCase('u6', [
      ['tooMuchK', q('thừa kali', 'extra potassium')],
      ['shortN', q('nghi thiếu đạm', 'likely low N')],
      ['coldSun', q('thiếu nắng', 'low sunlight')]
    ], 1,
      q('Dù ruộng có khá nhiều tro rơm nhưng lá lúa vụ sau vẫn nhạt màu vàng. Dấu này nói gì?',
        'Even with plenty of straw ash on the field, rice leaves in the next crop look pale yellow. What does this clue say?'),
      q('Khi đốt rơm, phần lớn nitrogen bay mất nên ruộng chỉ có tro rất dễ bị nghi là thiếu chất này (Ý B).',
        'Burning drives off most nitrogen as gas, so an ash-only field is likely short of nitrogen (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'smoke', task: 'c8dr-t1',
      name: q('Khói đen và khí độc nhiều hơn hay ít hơn?', 'More or less black smoke and toxic gas?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với lần đốt mẫu (rơm khô vừa, chất đống vừa, cùng khối lượng). Con đoán khói đen và khí độc ra sao.',
        'Each case changes one thing from a supposed sample burn (moderately dry straw, medium pile, same mass). Guess the smoke and toxic gas.'),
      cases: SMOKE_CASES
    },
    {
      id: 'clue', task: 'c8dr-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu khi đốt rơm rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each clue from straw burning carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSmokeEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the smoke outcome */
    var s = fieldBg(18, 18, 164, 144);
    var gy = 116;
    if (kind === 'halfBale') {
      s += strawPile(68, gy, 54, 34, false) +
        /* Rolled bale on right */
        dot(140, gy - 16, 16, STRAW, SOIL) + dot(140, gy - 16, 8, STRAW_DK, SOIL);
    } else if (kind === 'dewWet') {
      s += strawPile(100, gy, 90, 44, true) +
        dot(72, 62, 4, WATER, BLUE) + dot(102, 54, 4, WATER, BLUE) + dot(128, 64, 4, WATER, BLUE);
    } else if (kind === 'tightPile') {
      s += strawPile(100, gy, 72, 54, true) +
        KL.svg.arrow(52, 74, 72, 82, LINE, 3) + KL.svg.arrow(148, 74, 128, 82, LINE, 3);
    } else if (kind === 'leftPlot') {
      s += path('M100,116 V160', SOIL, 2, ' stroke-dasharray="4 3"') +
        strawPile(64, gy, 62, 36, false);
    } else if (kind === 'paintStake') {
      s += strawPile(86, gy, 80, 40, false) +
        rect(146, gy - 32, 10, 34, RED, LINE, 1.5, 2);
    } else if (kind === 'compost') {
      s += rect(52, gy - 40, 96, 42, '#d9f99d', GREEN, 2, 6) +
        strawPile(100, gy - 2, 72, 28, true);
    }
    return s;
  }

  function drawSmokeResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    if (ans === 0) {
      s += dot(286, 94, 12, SMOKE) + dot(308, 82, 14, SMOKE) + checkMark(354, 140);
    } else if (ans === 1) {
      s += dot(274, 96, 13, SMOKE) + dot(296, 84, 15, SMOKE) +
        path('M328,82 H360 M328,96 H360', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += smokePlume(250, 106, 1.25, true) + crossMark(354, 140, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'vanish') {
      s += crossMark(cx, cy, 8);
    } else if (kind === 'toGas') {
      s += KL.svg.arrow(cx - 8, cy + 12, cx - 8, cy - 12, SMOKE_DK, 2.5) +
        KL.svg.arrow(cx + 8, cy + 12, cx + 8, cy - 12, SMOKE_DK, 2.5);
    } else if (kind === 'soilAte') {
      s += rect(cx - 16, cy + 2, 32, 14, '#d6b98c', SOIL, 1.2, 2) +
        KL.svg.arrow(cx, cy - 14, cx, cy + 2, SOIL, 2.5);
    } else if (kind === 'lowO2') {
      s += dot(cx, cy, 11, '#1e293b', LINE) + crossMark(cx + 10, cy - 10, 4.5);
    } else if (kind === 'tooDry') {
      s += dot(cx, cy, 8, STRAW, SOIL);
    } else if (kind === 'noSalt') {
      s += rect(cx - 8, cy - 8, 16, 16, '#ffffff', SLATE, 1.5, 2);
    } else if (kind === 'hasVapor') {
      s += dot(cx - 8, cy - 4, 4, WATER, BLUE) + dot(cx + 6, cy - 8, 4, WATER, BLUE) + dot(cx + 2, cy + 8, 4, WATER, BLUE);
    } else if (kind === 'glassMelt') {
      s += path('M' + (cx - 12) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy + 12) + ' ' + (cx + 12) + ',' + (cy - 4), SLATE, 3);
    } else if (kind === 'ashStick') {
      s += dot(cx - 6, cy, 5, ASH) + dot(cx + 6, cy + 4, 5, ASH);
    } else if (kind === 'hasAcid') {
      s += rect(cx - 6, cy - 12, 12, 24, '#fca5a5', RED, 1.5, 2);
    } else if (kind === 'pureWater') {
      s += rect(cx - 10, cy - 10, 20, 20, '#e0f2fe', WATER, 1.5, 3);
    } else if (kind === 'hasAlkali') {
      s += rect(cx - 6, cy - 12, 12, 24, '#93c5fd', BLUE, 1.5, 2);
    } else if (kind === 'evap') {
      s += KL.svg.arrow(cx, cy + 10, cx, cy - 12, ASH, 2.5);
    } else if (kind === 'sinkRock') {
      s += poly((cx - 12) + ',' + (cy + 10) + ' ' + cx + ',' + (cy - 10) + ' ' + (cx + 12) + ',' + (cy + 10), SLATE, LINE, 1.4);
    } else if (kind === 'washAway') {
      s += KL.svg.arrow(cx - 14, cy + 6, cx + 14, cy + 6, WATER, 2.8) +
        dot(cx - 4, cy - 6, 3.5, WATER, BLUE) + dot(cx + 6, cy - 8, 3.5, WATER, BLUE);
    } else if (kind === 'tooMuchK') {
      s += dot(cx - 6, cy, 5, POTAS) + dot(cx + 6, cy, 5, POTAS) + dot(cx, cy - 8, 5, POTAS);
    } else if (kind === 'shortN') {
      s += dot(cx, cy, 7, '#fef08a', STRAW_DK) + dot(cx + 10, cy - 8, 4, NITRO);
    } else if (kind === 'coldSun') {
      s += dot(cx, cy, 8, FIRE_IN, FIRE);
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
    if (c.game === 'smoke') {
      s += drawSmokeEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SLATE, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSmokeResult(c.answer);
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
    KL.ui.addStyle('c8-straw-burning-w', '.c8dr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8dr .wk-seg{flex-wrap:wrap}.c8dr .wk-seg button{min-height:46px;min-width:48px}.c8dr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8dr'), redraw = [];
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
    marks: marks, SMOKE_CASES: SMOKE_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      fieldBg: fieldBg, strawPile: strawPile, flame: flame,
      smokePlume: smokePlume, ashLayer: ashLayer, fertBag: fertBag,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-straw-burning/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
