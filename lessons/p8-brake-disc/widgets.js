/* Widget for p8-brake-disc (v1):
 * (1) "Đĩa nóng hơn hay mát hơn?" — 6 assumed cases changing one factor from a reference stop reaching 80 °C
 *     (answer places: [1, 0, 0, 2, 2, 1]).
 * (2) "Dấu này nói gì?" — 6 real-world observational clues on brake discs and pads
 *     (answer places: [0, 1, 1, 2, 2, 0]).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kJ|km\/h|km|lỗ|lần|phút|bao|ly|câu|nghìn|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kJ|km\/h|km|holes?|times?|min|minutes?|bags?|cups?|cases?|k|%)(?![a-z²³])/g, '$1\u00a0$2');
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
    WHEEL = '#1e293b', DISC = '#cbd5e1', SOLID = '#94a3b8', PAD = '#92400e',
    WIND = '#1d4ed8', HEAT = '#ea580c', GREEN = '#15803d', RED = '#dc2626', AMBER = '#b45309';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }

  /* Brake disc: light-grey ring with neat holes (or solid grey ring without holes) */
  function brakeDisc(cx, cy, r, opts) {
    var o = opts || {};
    var solid = !!o.solid;
    var fill = o.pale ? '#cbd5e1' : (solid ? SOLID : DISC);
    var stroke = o.pale ? '#64748b' : LINE;
    var inner = r * 0.44;
    var s = circle(cx, cy, r, fill, stroke, 2);
    s += circle(cx, cy, inner, '#ffffff', stroke, 1.6);
    if (!solid) {
      var n = o.holes || 12;
      var hr = Math.max(2, r * 0.075);
      for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2;
        var hx = cx + Math.cos(a) * (r * 0.72);
        var hy = cy + Math.sin(a) * (r * 0.72);
        s += circle(hx, hy, hr, '#ffffff', stroke, 1);
      }
    }
    if (o.pad) {
      s += rect(cx + r * 0.48, cy - r * 0.24, r * 0.46, r * 0.48, o.pale ? '#94a3b8' : PAD, '#451a03', 1.6, 4);
    }
    return s;
  }

  function wheelWithDisc(cx, cy, r, opts) {
    var s = circle(cx, cy, r, 'none', WHEEL, Math.max(5, r * 0.16));
    s += brakeDisc(cx, cy, r * 0.62, opts);
    return s;
  }

  function thermoBox(x, y, w, h, text, fill, stroke, textFill) {
    var s = rect(x, y, w, h, fill || '#ffffff', stroke || LINE, 2, 8);
    s += KL.svg.t(x + w / 2, y + h / 2 + 7, text, text, { size: 22, weight: 800, fill: textFill || INK });
    return s;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2);
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8);
  }

  /* ---------- Game 1: Đĩa nóng hơn hay mát hơn? [1, 0, 0, 2, 2, 1] ---------- */
  var TEMP_OPTS = [
    q('Thấp hơn 80 °C', 'Below 80 °C'),
    q('Gần như vẫn thế', 'About the same'),
    q('Cao hơn 80 °C', 'Above 80 °C')
  ];
  function tCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'temp', kind: kind, tag: tag, keys: [0, 1, 2], opts: TEMP_OPTS, answer: answer, ask: ask, why: why };
  }
  var TEMP_CASES = [
    tCase('d1', 'paintFairing', q('sơn lại yếm xe màu khác', 'repaint front fairing'), 1,
      q('Giả sử sau một lần dừng xe, đĩa mẫu nóng nhất 80 °C. Xe chỉ sơn lại yếm màu khác, tốc độ và tải giữ nguyên. Đĩa sẽ ra sao?',
        'Assume the sample stop heats the disc to 80 °C. Only the fairing is repainted while speed and load stay equal. How hot is the disc?'),
      q('Giả sử vẫn quanh 80 °C: đổi màu sơn yếm xe không làm đổi động năng lúc dừng.',
        'Assumed near 80 °C: repainting the fairing does not change kinetic energy at braking.')),
    tCase('d2', 'slower', q('xe chạy chậm hơn trước', 'slower before braking'), 0,
      q('Giả sử sau một lần dừng xe, đĩa mẫu nóng nhất 80 °C. Lần này xe chạy chậm hơn trước khi thắng dừng hẳn. Đĩa sẽ ra sao?',
        'Assume the sample stop heats the disc to 80 °C. This time the bike runs slower before stopping. How hot is the disc?'),
      q('Giả sử chỉ khoảng 55 °C: chạy chậm hơn nên động năng nhỏ hơn, ít nhiệt sinh ra hơn.',
        'Assumed about 55 °C: slower speed means less kinetic energy turning into heat.')),
    tCase('d3', 'lighter', q('xe chở nhẹ hơn lúc trước', 'lighter load on bike'), 0,
      q('Giả sử sau một lần dừng xe, đĩa mẫu nóng nhất 80 °C. Lần này xe chở nhẹ hơn, chạy cùng tốc độ rồi dừng. Đĩa sẽ ra sao?',
        'Assume the sample stop heats the disc to 80 °C. This time the bike carries less load at the same speed. How hot is the disc?'),
      q('Giả sử chỉ khoảng 65 °C: xe nhẹ hơn nên động năng ít hơn, đĩa nhận ít nhiệt hơn.',
        'Assumed about 65 °C: lighter load means less kinetic energy and less heat in the disc.')),
    tCase('d4', 'twoBags', q('xe chở thêm hai bao gạo', 'carries two rice bags'), 2,
      q('Giả sử sau một lần dừng xe, đĩa mẫu nóng nhất 80 °C. Lần này xe chở thêm 2 bao gạo, chạy cùng tốc độ rồi dừng. Đĩa sẽ ra sao?',
        'Assume the sample stop heats the disc to 80 °C. Now the bike carries 2 extra rice bags at the same speed. How hot is the disc?'),
      q('Giả sử lên khoảng 105 °C: chở nặng hơn làm động năng lớn hơn, nhiều nhiệt sinh ra ở đĩa hơn.',
        'Assumed about 105 °C: extra load raises kinetic energy, putting more heat into the disc.')),
    tCase('d5', 'faster', q('xe chạy nhanh hơn trước', 'faster before braking'), 2,
      q('Giả sử sau một lần dừng xe, đĩa mẫu nóng nhất 80 °C. Lần này xe chạy nhanh hơn trước khi thắng dừng hẳn. Đĩa sẽ ra sao?',
        'Assume the sample stop heats the disc to 80 °C. This time the bike runs faster before stopping. How hot is the disc?'),
      q('Giả sử lên khoảng 115 °C: chạy nhanh hơn làm động năng lớn hơn nhiều nên đĩa nóng hơn rõ rệt.',
        'Assumed about 115 °C: higher speed gives much more kinetic energy, heating the disc more.')),
    tCase('d6', 'newHorn', q('thay cái kèn xe mới', 'install a new horn'), 1,
      q('Giả sử sau một lần dừng xe, đĩa mẫu nóng nhất 80 °C. Thợ chỉ thay cái kèn xe mới, không đổi gì ở bánh và tải. Đĩa sẽ ra sao?',
        'Assume the sample stop heats the disc to 80 °C. Only the horn is replaced while wheel and load stay equal. How hot is the disc?'),
      q('Giả sử vẫn quanh 80 °C: thay cái kèn không đổi tốc độ, khối lượng hay bộ thắng.',
        'Assumed near 80 °C: a new horn does not change speed, mass, or the brake disc.'))
  ];

  /* ---------- Game 2: Dấu này nói gì? [0, 1, 1, 2, 2, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['padMark', q('chỗ má thắng ép', 'pad presses here')],
      ['paintBand', q('vòng sơn trang trí', 'painted trim ring')],
      ['oilTrace', q('vệt dầu bôi trơn', 'oil smear ring')]
    ], 0,
      q('Trên mặt đĩa thắng có một vành tròn sáng bóng chạy quanh đĩa. Dấu này nói gì?',
        'A shiny circular band runs around the brake disc face. What does this clue say?'),
      q('Đó là chỗ hai má thắng thường xuyên ép và cọ vô mặt đĩa mỗi khi bóp thắng (Ý A).',
        'That shiny ring is where the brake pads press and rub against the disc (Choice A).')),
    cCase('u2', [
      ['looseRing', q('đĩa đứng yên luôn', 'disc stays still')],
      ['spinTogether', q('quay cùng bánh xe', 'spins with wheel')],
      ['holdAir', q('giữ hơi lốp xe', 'holds tire air')]
    ], 1,
      q('Đĩa thắng được bắt nhiều ốc gắn chặt vô trục bánh xe. Dấu này nói gì?',
        'The brake disc is bolted tightly onto the wheel hub. What does this clue say?'),
      q('Nhờ gắn chặt vô bánh nên khi đĩa quay chậm lại thì bánh xe cũng chậm theo (Ý B).',
        'Bolting it tightly means slowing the disc slows the wheel right along with it (Choice B).')),
    cCase('u3', [
      ['easyPaint', q('dễ sơn màu đẹp', 'easy to paint')],
      ['windPass', q('để gió thổi qua', 'lets wind pass')],
      ['catchMud', q('hứng bùn từ đường', 'catches road mud')]
    ], 1,
      q('Ở bánh trước xe máy, đĩa thắng nằm lộ ra ngoài chứ không bị che kín. Dấu này nói gì?',
        'On a motorbike front wheel, the brake disc sits exposed rather than sealed. What does this clue say?'),
      q('Nằm lộ ra ngoài để gió thổi thẳng qua mặt đĩa, mang bớt nhiệt đi cho đĩa mau nguội (Ý B).',
        'Staying exposed lets moving air blow past the disc and carry heat away (Choice B).')),
    cCase('u4', [
      ['padMelts', q('nắng làm chảy má', 'sun melts the pad')],
      ['padShrinks', q('mưa làm co lại', 'rain shrinks pad')],
      ['wearsDown', q('ma sát làm mòn', 'friction wears it')]
    ], 2,
      q('Sau nhiều tháng sử dụng, miếng má thắng mỏng đi rõ rệt so với lúc mới thay. Dấu này nói gì?',
        'After months of riding, the brake pad is visibly thinner than when new. What does this clue say?'),
      q('Mỗi lần bóp thắng, ma sát giữa má thắng và đĩa làm má thắng bị mài mòn dần (Ý C).',
        'Each brake squeeze creates friction between pad and disc, gradually wearing the pad down (Choice C).')),
    cCase('u5', [
      ['sunHeats', q('nắng chiếu mỗi đĩa', 'sun heats disc')],
      ['tireWarms', q('lốp truyền vô đĩa', 'tire warms disc')],
      ['heatInDisc', q('động năng ra nhiệt', 'motion to heat')]
    ], 2,
      q('Ngay sau khi xe dừng, thợ dùng nhiệt kế đo thấy đĩa thắng nóng hơn vành bánh nhiều. Dấu này nói gì?',
        'Right after a stop, a mechanic measures the disc much hotter than the wheel rim. What does this clue say?'),
      q('Khi thắng xe, phần lớn động năng của xe đã chuyển thành năng lượng nhiệt ngay tại đĩa thắng (Ý C).',
        'During braking, most of the bike’s kinetic energy turned into thermal energy at the disc (Choice C).')),
    cCase('u6', [
      ['carVents', q('khe cho gió luồn', 'slots let air in')],
      ['storeOil', q('chứa dầu trong đĩa', 'holds oil inside')],
      ['saveMetal', q('tiết kiệm kim loại', 'just saves metal')]
    ], 0,
      q('Đĩa thắng xe hơi dày hơn xe máy và ở giữa có những khe rỗng thông từ trong ra mép ngoài. Dấu này nói gì?',
        'A car brake disc is thicker and has hollow channels running through its middle. What does this clue say?'),
      q('Những khe rỗng đó là một cách khác giúp gió luồn qua bên trong đĩa để mang nhiệt đi (Ý A).',
        'Those internal channels are another way to let air flow through the disc and remove heat (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'temp', task: 'p8td-t1',
      name: q('Đĩa nóng hơn hay mát hơn?', 'Hotter or cooler disc?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với lần dừng mẫu đĩa nóng nhất 80 °C. Con đoán nhiệt độ đĩa đổi ra sao.',
        'Each case changes one feature from an assumed stop heating the disc to 80 °C. Predict how disc temperature shifts.'),
      cases: TEMP_CASES
    },
    {
      id: 'clue', task: 'p8td-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát được ở đĩa thắng và má thắng rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation on a brake disc or pad, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawTempEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the event, NEVER the outcome */
    var s = rect(18, 18, 164, 144, '#f8fafc', LINE, 2, 10);
    s += wheelWithDisc(96, 98, 44, { pad: true });
    if (kind === 'paintFairing') {
      s += rect(126, 28, 44, 28, '#fde047', '#a16207', 1.8, 6);
    } else if (kind === 'slower') {
      s += KL.svg.arrow(34, 40, 82, 40, WIND, 3);
    } else if (kind === 'lighter') {
      s += rect(132, 32, 32, 22, '#dcfce7', GREEN, 1.8, 4);
    } else if (kind === 'twoBags') {
      s += rect(116, 28, 28, 24, '#fef3c7', AMBER, 1.8, 6) + rect(148, 28, 28, 24, '#fef3c7', AMBER, 1.8, 6);
    } else if (kind === 'faster') {
      s += KL.svg.arrow(28, 34, 106, 34, HEAT, 3.6) + KL.svg.arrow(28, 48, 106, 48, HEAT, 3.6);
    } else if (kind === 'newHorn') {
      s += circle(148, 42, 14, '#e2e8f0', LINE, 1.8) + circle(148, 42, 5, SLATE, null, 0);
    }
    return s;
  }

  function drawTempResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    s += brakeDisc(282, 92, 38, {});
    if (ans === 0) {
      s += KL.svg.arrow(352, 46, 352, 130, GREEN, 5);
    } else if (ans === 1) {
      s += path('M334,78 H368 M334,96 H368', WIND, 4.2);
    } else {
      s += KL.svg.arrow(352, 130, 352, 46, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'padMark') {
      s += brakeDisc(cx, cy, 16, { pad: true, holes: 8 });
    } else if (kind === 'paintBand') {
      s += circle(cx, cy, 15, '#fde047', AMBER, 1.6) + circle(cx, cy, 7, '#ffffff', AMBER, 1.2);
    } else if (kind === 'oilTrace') {
      s += circle(cx, cy, 14, '#e2e8f0', SLATE, 1.4) + circle(cx + 4, cy + 2, 5, '#475569', null, 0);
    } else if (kind === 'looseRing') {
      s += circle(cx, cy, 15, DISC, SLATE, 1.4) + crossMark(cx, cy, 5);
    } else if (kind === 'spinTogether') {
      s += wheelWithDisc(cx, cy, 17, { holes: 6 });
    } else if (kind === 'holdAir') {
      s += circle(cx, cy, 14, '#e0f2fe', WIND, 1.8) + circle(cx, cy, 6, '#ffffff', WIND, 1.2);
    } else if (kind === 'easyPaint') {
      s += rect(cx - 14, cy - 10, 28, 20, '#fef08a', AMBER, 1.6, 4);
    } else if (kind === 'windPass') {
      s += brakeDisc(cx, cy, 14, { holes: 6 }) + KL.svg.arrow(cx - 20, cy - 12, cx + 20, cy - 12, WIND, 2.2);
    } else if (kind === 'catchMud') {
      s += circle(cx, cy, 14, '#a16207', '#713f12', 1.4);
    } else if (kind === 'padMelts') {
      s += circle(cx - 8, cy - 8, 6, '#fde047', AMBER, 1.2) + rect(cx - 4, cy + 2, 18, 10, PAD, '#451a03', 1.2, 2);
    } else if (kind === 'padShrinks') {
      s += path('M' + (cx - 10) + ',' + (cy - 10) + ' V' + (cy - 2) + ' M' + cx + ',' + (cy - 12) + ' V' + (cy - 4) + ' M' + (cx + 10) + ',' + (cy - 10) + ' V' + (cy - 2), WIND, 2) + rect(cx - 8, cy + 4, 16, 8, PAD, '#451a03', 1.2, 2);
    } else if (kind === 'wearsDown') {
      s += rect(cx - 14, cy - 10, 12, 20, PAD, '#451a03', 1.2, 2) + rect(cx + 6, cy - 10, 6, 20, PAD, '#451a03', 1.2, 2);
    } else if (kind === 'sunHeats') {
      s += circle(cx - 8, cy - 8, 6, '#fde047', AMBER, 1.2) + brakeDisc(cx + 6, cy + 4, 11, { holes: 6 });
    } else if (kind === 'tireWarms') {
      s += circle(cx, cy, 15, 'none', WHEEL, 4) + KL.svg.arrow(cx + 12, cy, cx + 2, cy, HEAT, 2);
    } else if (kind === 'heatInDisc') {
      s += brakeDisc(cx - 4, cy + 2, 12, { holes: 6 }) + KL.svg.arrow(cx + 12, cy + 10, cx + 12, cy - 12, HEAT, 2.4);
    } else if (kind === 'carVents') {
      s += rect(cx - 14, cy - 14, 10, 28, DISC, LINE, 1.4, 2) + rect(cx + 4, cy - 14, 10, 28, DISC, LINE, 1.4, 2) + KL.svg.arrow(cx, cy + 12, cx, cy - 12, WIND, 2.2);
    } else if (kind === 'storeOil') {
      s += rect(cx - 12, cy - 12, 24, 24, '#fef3c7', AMBER, 1.5, 4);
    } else if (kind === 'saveMetal') {
      s += rect(cx - 14, cy - 8, 28, 16, SOLID, LINE, 1.5, 3);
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
      s += drawTempEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, WIND, 5);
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
    KL.ui.addStyle('p8-brake-disc-w', '.p8td .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8td .wk-seg{flex-wrap:wrap}.p8td .wk-seg button{min-height:46px;min-width:48px}.p8td .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8td'), redraw = [];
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
      path: path, rect: rect, circle: circle,
      brakeDisc: brakeDisc, wheelWithDisc: wheelWithDisc, thermoBox: thermoBox,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-brake-disc/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
