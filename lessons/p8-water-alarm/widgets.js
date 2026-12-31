/* Widget for p8-water-alarm:
 * (1) Does the alarm sound sooner or later? (6 assumed cases from a 20-min baseline,
 *     answers: [0, 2, 2, 1, 1, 0]).
 * (2) What does this clue tell? (6 real-world tank alarm clues, answers: [2, 0, 0, 1, 1, 2]).
 * Every guess comes before its result; only the first guess of each case counts (NEED = 4).
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|g|ml|V|dB|phút|giây|câu|lần|vòi|li|hộp|đầu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m|g|ml|V|dB|min|s|sec|seconds?|minutes?|cases?|times?|taps?|cups?|boxes?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', TANK = '#334155', SLATE = '#64748b',
    WATER = '#bae6fd', WATER_LINE = '#0284c7', BLUE = '#1d4ed8',
    PROBE = '#c2410c', PROBE_LIGHT = '#ea580c',
    BATT = '#94a3b8', BATT_POS = '#dc2626',
    BUZZ = '#0f172a', WIRE = '#0f172a',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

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

  /** Grey battery cylinder with red positive band. */
  function battery(x, y, w, h) {
    var cap = Math.max(4, w * 0.14);
    var band = Math.max(7, w * 0.24);
    return rect(x, y, w, h, BATT, TANK, 1.6, 3) +
      rect(x + w - band, y, band, h, BATT_POS, TANK, 1.4, 2) +
      rect(x + w, y + h * 0.28, cap, h * 0.44, BATT_POS, TANK, 1.2, 1);
  }

  /** Black circular buzzer with 3 light sound holes. */
  function buzzer(cx, cy, r, ringing) {
    var s = dot(cx, cy, r, BUZZ, TANK) +
      dot(cx - r * 0.36, cy - r * 0.16, r * 0.13, '#e2e8f0') +
      dot(cx + r * 0.36, cy - r * 0.16, r * 0.13, '#e2e8f0') +
      dot(cx, cy + r * 0.34, r * 0.13, '#e2e8f0');
    if (ringing) {
      s += path('M' + r1(cx + r + 4) + ',' + r1(cy - r * 0.5) + ' Q' + r1(cx + r + 10) + ',' + cy + ' ' + r1(cx + r + 4) + ',' + r1(cy + r * 0.5), AMBER, 2.4) +
        path('M' + r1(cx + r + 9) + ',' + r1(cy - r * 0.8) + ' Q' + r1(cx + r + 17) + ',' + cy + ' ' + r1(cx + r + 9) + ',' + r1(cy + r * 0.8), AMBER, 2.2);
    }
    return s;
  }

  /** Open-top dark-grey tank with light-blue water fill and hanging black wires + orange bare probes. */
  function tankScene(x, y, w, h, opts) {
    var o = opts || {};
    var waterFrac = o.waterFrac == null ? 0.4 : o.waterFrac;
    var probeFrac = o.probeFrac == null ? 0.78 : o.probeFrac;
    var wh = Math.max(0, Math.min(1, waterFrac)) * (h - 4);
    var wy = y + h - 2 - wh;
    var py = y + (1 - probeFrac) * h;
    var pGap = o.gap == null ? 16 : o.gap;
    var px1 = x + w * 0.5 - pGap * 0.5;
    var px2 = x + w * 0.5 + pGap * 0.5;
    var s = rect(x, y, w, h, '#ffffff', null);
    if (wh > 1) {
      s += rect(x + 2, wy, w - 4, wh, WATER, null) +
        path('M' + r1(x + 2) + ',' + r1(wy) + ' H' + r1(x + w - 2), WATER_LINE, 2);
    }
    /* Open-top tank walls */
    s += path('M' + r1(x) + ',' + r1(y) + ' V' + r1(y + h) + ' H' + r1(x + w) + ' V' + r1(y), TANK, 3);
    /* Wires down to bare probe tips */
    var tipH = Math.min(18, Math.max(10, h * 0.16));
    var wireEnd = Math.max(y + 4, py - tipH);
    s += path('M' + r1(px1) + ',' + r1(y - 10) + ' V' + r1(wireEnd), WIRE, 2.2) +
      path('M' + r1(px2) + ',' + r1(y - 10) + ' V' + r1(wireEnd), WIRE, 2.2);
    /* Two earthy-orange bare tips */
    s += path('M' + r1(px1) + ',' + r1(wireEnd) + ' V' + r1(py), PROBE, 4, ' stroke-linecap="round"') +
      path('M' + r1(px2) + ',' + r1(wireEnd) + ' V' + r1(py), PROBE, 4, ' stroke-linecap="round"');
    return s;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does the alarm sound sooner or later? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var TIME_OPTS = [
    q('Sớm hơn 20 phút', 'Sooner than 20 min'),
    q('Gần như vẫn thế', 'About the same'),
    q('Trễ hơn 20 phút', 'Later than 20 min')
  ];
  function g1Case(id, kind, tag, answer, mins, ask, why) {
    return { id: id, game: 'time', kind: kind, tag: tag, opts: TIME_OPTS, answer: answer, mins: mins, ask: ask, why: why };
  }
  var TIME_CASES = [
    g1Case('s1', 'lower', q('hạ đầu dây 20 cm', 'probes 20 cm lower'), 0, 14,
      q('Giả sử thùng mẫu mở vòi từ lúc cạn thì 20 phút sau chuông kêu. Nếu hạ hai đầu dây xuống thấp hơn 20 cm thì chuông kêu sớm hơn, gần như vẫn thế hay trễ hơn?',
        'Suppose the empty model tank triggers the alarm in 20 min. If both probe tips hang 20 cm lower, does it buzz sooner, about the same, or later?'),
      q('Giả sử khoảng 14 phút: đầu dây thấp hơn nên nước dâng ít hơn là đã chạm tới.',
        'Assumed about 14 min: lower tips mean water has less height to climb before touching them.')),
    g1Case('s2', 'halfTap', q('vòi nhỏ còn một nửa', 'tap at half flow'), 2, 40,
      q('Giả sử thùng mẫu mất 20 phút thì chuông kêu. Nếu vặn vòi nhỏ lại chỉ còn một nửa dòng chảy thì chuông kêu sớm hơn, gần như vẫn thế hay trễ hơn?',
        'Suppose the model tank takes 20 min. If the tap is turned down to half the flow, does the alarm buzz sooner, about the same, or later?'),
      q('Giả sử khoảng 40 phút: nước chảy vô chậm một nửa nên mất gấp đôi thời gian để tới đầu dây.',
        'Assumed about 40 min: half the flow takes twice as long to reach the probe tips.')),
    g1Case('s3', 'wideTank', q('thùng to gấp đôi', 'tank twice as wide'), 2, 40,
      q('Giả sử thùng mẫu mất 20 phút thì chuông kêu. Nếu thay bằng thùng cùng chiều cao nhưng sức chứa gấp đôi thì chuông kêu sớm hơn, gần như vẫn thế hay trễ hơn?',
        'Suppose the model tank takes 20 min. If replaced by a tank of the same height but twice the volume, does it buzz sooner, about the same, or later?'),
      q('Giả sử khoảng 40 phút: cùng vòi nước mà thùng chứa gấp đôi nên mặt nước dâng chậm hơn.',
        'Assumed about 40 min: with the same tap and double the volume, the water level rises slower.')),
    g1Case('s4', 'redBox', q('đổi hộp sang màu đỏ', 'switch to red box'), 1, 20,
      q('Giả sử thùng mẫu mất 20 phút thì chuông kêu. Nếu chỉ đổi vỏ hộp chuông từ màu trắng sang màu đỏ thì chuông kêu sớm hơn, gần như vẫn thế hay trễ hơn?',
        'Suppose the model tank takes 20 min. If only the alarm box color changes from white to red, does it buzz sooner, about the same, or later?'),
      q('Giả sử vẫn khoảng 20 phút: màu vỏ hộp không làm thay đổi tốc độ nước dâng hay vị trí đầu dây.',
        'Assumed about 20 min: box color does not change water flow rate or probe height.')),
    g1Case('s5', 'timer', q('đổi người bấm giờ', 'change timer person'), 1, 20,
      q('Giả sử thùng mẫu mất 20 phút thì chuông kêu. Nếu chỉ đổi người đứng cầm đồng hồ bấm giờ thì chuông kêu sớm hơn, gần như vẫn thế hay trễ hơn?',
        'Suppose the model tank takes 20 min. If only the person holding the stopwatch changes, does it buzz sooner, about the same, or later?'),
      q('Giả sử vẫn khoảng 20 phút: đổi người bấm giờ không đổi lượng nước chảy vô thùng.',
        'Assumed about 20 min: changing who times it does not alter how fast the tank fills.')),
    g1Case('s6', 'twoTaps', q('mở thêm một vòi nữa', 'open a second tap'), 0, 10,
      q('Giả sử thùng mẫu mất 20 phút thì chuông kêu. Nếu mở thêm một vòi giống hệt cùng chảy vô thùng thì chuông kêu sớm hơn, gần như vẫn thế hay trễ hơn?',
        'Suppose the model tank takes 20 min. If a second identical tap also pours in, does the alarm buzz sooner, about the same, or later?'),
      q('Giả sử khoảng 10 phút: hai vòi cùng chảy làm nước dâng nhanh gấp đôi nên mau chạm đầu dây.',
        'Assumed about 10 min: two taps double the inflow, so water reaches the tips twice as fast.'))
  ];

  /* ---------- Game 2: What does this clue tell? Answers: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function g2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, answer: answer, ask: ask, why: why };
  }
  var CLUE_CASES = [
    g2Case('u1', [
      ['heavyWire', q('để dây nặng hơn', 'make wire heavier')],
      ['blockWave', q('chắn nước văng', 'block water waves')],
      ['bareTip', q('nhựa cách điện', 'plastic insulates')]
    ], 2,
      q('Sợi dây thòng xuống thùng được bọc nhựa kín dọc thân, chỉ chừa hai đầu kim loại để trần. Vì sao làm vậy?',
        'The wires hanging into the tank are plastic-coated, leaving only the metal tips bare. Why?'),
      q('Nhựa là vật cách điện giúp hai sợi dây không nối sớm dọc thân; chỉ đầu trần chạm nước mới khép mạch (Ý C).',
        'Plastic insulates the wire length so only the bare tips complete the circuit at the chosen level (Choice C).')),
    g2Case('u2', [
      ['rustLess', q('ít bị ăn mòn hơn', 'resists corrosion')],
      ['louderBeep', q('còi kêu to hơn', 'much louder buzz')],
      ['lessVolt', q('giảm vôn của pin', 'lowers cell volts')]
    ], 0,
      q('Đầu dây nhúng nước của bộ chuông làm bằng thép không gỉ thay vì sắt thường. Lợi ích chính là gì?',
        'The probe tips dipped in water are stainless steel instead of plain iron. What is the main benefit?'),
      q('Thép không gỉ nằm trong nước lâu mà ít bị gỉ sét ăn mòn nên đầu dò bền hơn (Ý A).',
        'Stainless steel stays in water with far less rust and corrosion, keeping the probes durable (Choice A).')),
    g2Case('u3', [
      ['keepDry', q('giữ pin mạch khô', 'keeps parts dry')],
      ['coolBox', q('hứng gió cho mát', 'catches cool wind')],
      ['pullWater', q('hút nước lên cao', 'pulls water higher')]
    ], 0,
      q('Hộp chứa pin và còi luôn gắn cao ngoài thành thùng và có nắp đậy kín. Vì sao cần đặt như vậy?',
        'The box holding the battery and buzzer sits high outside the tank with a closed lid. Why?'),
      q('Gắn cao và đậy nắp giúp giữ cho pin và mạch điện tử bên trong luôn khô ráo, không bị nước bắn vào (Ý A).',
        'Mounting it high with a lid keeps the battery and electronics dry and safe from splashes (Choice A).')),
    g2Case('u4', [
      ['fillFast', q('mở vòi chảy mạnh', 'opens tap faster')],
      ['testRun', q('thử pin và còi', 'checks cell/buzz')],
      ['cleanTank', q('tự rửa sạch bồn', 'cleans the tank')]
    ], 1,
      q('Trên mặt hộp chuông có một nút nhỏ ghi chữ Test. Nút này dùng để làm gì?',
        'On the front of the alarm box is a small button labeled Test. What is it for?'),
      q('Bấm nút Test để kiểm tra xem pin còn điện và còi còn kêu tốt hay không trước khi dùng (Ý B).',
        'Pressing Test checks whether the battery still has power and the buzzer works before use (Choice B).')),
    g2Case('u5', [
      ['moreWater', q('bồn nhiều nước', 'water is deeper')],
      ['lowBatt', q('pin đã gần cạn', 'battery is low')],
      ['longWire', q('dây dẫn dài ra', 'wire grew longer')]
    ], 1,
      q('Mấy hôm nay còi vẫn kêu khi nước chạm đầu dây nhưng tiếng nhỏ và rè dần. Khả năng cao nhất là gì?',
        'Lately the buzzer still sounds when water hits the tips, yet it sounds weaker and raspy. What is most likely?'),
      q('Tiếng còi nhỏ và rè dần là dấu hiệu thường gặp khi pin trong hộp đã gần cạn, cần thay pin mới (Ý B).',
        'A fading, raspy buzz is a common sign that the battery is running low and needs replacing (Choice B).')),
    g2Case('u6', [
      ['doubleBeep', q('kêu hai điệu nhạc', 'plays two tunes')],
      ['spareWire', q('dây dự phòng đứt', 'spare if one snaps')],
      ['lowHigh', q('báo cạn, báo đầy', 'low & full alerts')]
    ], 2,
      q('Một số bồn lớn gắn hai cặp đầu dây ở hai độ cao: một cặp gần đáy, một cặp gần miệng. Để làm gì?',
        'Some large tanks have two probe pairs: one near the bottom and one near the top. Why?'),
      q('Cặp thấp báo khi nước sắp cạn để mở bơm, còn cặp cao báo khi nước đầy để tắt kịp lúc (Ý C).',
        'The low pair warns when the tank is nearly empty, and the high pair warns when it is full (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'time', task: 'p8bn-t1',
      name: q('Chuông kêu sớm hơn hay trễ hơn?', 'Does the alarm sound sooner or later?'),
      rule: q('Mốc giả sử: mở vòi từ lúc thùng cạn thì 20 phút sau chuông kêu. Đoán thời gian kêu khi đổi đúng một chi tiết.',
        'Assumed baseline: filling an empty tank triggers the alarm in 20 min. Predict the time after one change.'),
      cases: TIME_CASES
    },
    {
      id: 'clue', task: 'p8bn-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc kĩ chi tiết trên bộ chuông báo bồn đầy rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each detail on the tank alarm carefully, then pick Choice A, B, or C.'),
      cases: CLUE_CASES
    }
  ];

  var NEED = 4;

  function drawTimeEvent(kind) {
    /* Left panel x=18..182, y=18..162 */
    var tw = kind === 'wideTank' ? 124 : 78;
    var tx = kind === 'wideTank' ? 38 : 61;
    var pf = kind === 'lower' ? 0.48 : 0.78;
    var s = rect(18, 18, 164, 144, '#f8fafc', SLATE, 1.5, 10) +
      tankScene(tx, 60, tw, 90, { waterFrac: 0.16, probeFrac: pf, gap: 18 });
    /* Tap stream(s) */
    if (kind === 'halfTap') {
      s += path('M92,30 V74', WATER_LINE, 2);
    } else if (kind === 'twoTaps') {
      s += path('M76,30 V74 M114,30 V74', WATER_LINE, 4);
    } else {
      s += path('M92,30 V74', WATER_LINE, 4);
    }
    /* Alarm box */
    var boxFill = kind === 'redBox' ? '#fecaca' : '#ffffff';
    var boxStroke = kind === 'redBox' ? RED : TANK;
    s += rect(138, 24, 34, 24, boxFill, boxStroke, 2, 4);
    if (kind === 'timer') {
      s += dot(42, 40, 12, '#ffffff', TANK) + path('M42,40 V32 M42,40 H49', INK, 1.8);
    }
    return s;
  }

  function drawTimeResult(c) {
    var bg = c.answer === 0 ? '#f0fdf4' : c.answer === 2 ? '#fef2f2' : '#ffffff';
    var bd = c.answer === 0 ? GREEN : c.answer === 2 ? RED : TANK;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      buzzer(303, 66, 20, true) +
      KL.svg.t(303, 128, '~' + c.mins + '\u00a0phút', '~' + c.mins + '\u00a0min', { size: 22, weight: 800, fill: bd });
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', TANK, 1.5, 6);
    if (kind === 'bareTip' || kind === 'heavyWire') {
      s += path('M' + (cx - 8) + ',' + (cy - 16) + ' V' + (cy + 2) + ' M' + (cx + 8) + ',' + (cy - 16) + ' V' + (cy + 2), WIRE, 3) +
        path('M' + (cx - 8) + ',' + (cy + 2) + ' V' + (cy + 14) + ' M' + (cx + 8) + ',' + (cy + 2) + ' V' + (cy + 14), PROBE, 4);
    } else if (kind === 'blockWave' || kind === 'pullWater' || kind === 'moreWater') {
      s += rect(cx - 18, cy + 2, 36, 14, WATER, WATER_LINE, 1.2, 2);
    } else if (kind === 'rustLess') {
      s += path('M' + (cx - 6) + ',' + (cy - 14) + ' V' + (cy + 14) + ' M' + (cx + 6) + ',' + (cy - 14) + ' V' + (cy + 14), '#94a3b8', 4);
    } else if (kind === 'louderBeep' || kind === 'doubleBeep') {
      s += buzzer(cx - 4, cy, 10, true);
    } else if (kind === 'lessVolt' || kind === 'lowBatt') {
      s += battery(cx - 16, cy - 7, 26, 14);
    } else if (kind === 'keepDry') {
      s += rect(cx - 14, cy - 12, 28, 20, '#ffffff', TANK, 2, 4) + path('M' + (cx - 16) + ',' + (cy - 12) + ' H' + (cx + 16), TANK, 3);
    } else if (kind === 'coolBox') {
      s += path('M' + (cx - 14) + ',' + (cy - 4) + ' H' + (cx + 14) + ' M' + (cx - 10) + ',' + (cy + 6) + ' H' + (cx + 14), WATER_LINE, 2);
    } else if (kind === 'fillFast') {
      s += path('M' + cx + ',' + (cy - 14) + ' V' + (cy + 14), WATER_LINE, 4);
    } else if (kind === 'testRun') {
      s += dot(cx, cy, 10, '#fee2e2', RED) + dot(cx, cy, 4, RED);
    } else if (kind === 'cleanTank') {
      s += rect(cx - 14, cy - 10, 28, 22, '#ffffff', TANK, 2, 2);
    } else if (kind === 'longWire' || kind === 'spareWire') {
      s += path('M' + (cx - 14) + ',' + (cy - 10) + ' Q' + cx + ',' + (cy + 12) + ' ' + (cx + 14) + ',' + (cy - 10), WIRE, 2.4);
    } else if (kind === 'lowHigh') {
      s += path('M' + (cx - 8) + ',' + (cy - 14) + ' V' + (cy - 2) + ' M' + (cx + 8) + ',' + (cy - 14) + ' V' + (cy + 12), PROBE, 3.6);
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
    if (c.game === 'time') {
      s += drawTimeEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, WATER_LINE, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawTimeResult(c);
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
    KL.ui.addStyle('p8-water-alarm-w', '.p8bn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8bn .wk-seg{flex-wrap:wrap}.p8bn .wk-seg button{min-height:46px;min-width:48px}.p8bn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8bn'), redraw = [];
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
    marks: marks, TIME_CASES: TIME_CASES, CLUE_CASES: CLUE_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot,
      battery: battery, buzzer: buzzer, tankScene: tankScene,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-water-alarm/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
