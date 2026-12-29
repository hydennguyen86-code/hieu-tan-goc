/* Widget for p8-chimney: (1) how smoke draft changes when one factor changes, (2) choosing the right fix for a chimney fault.
 * Every guess comes before its result; only the first guess of each case counts.
 * Draft follows delta_p = (d_out - d_in) * h (ignoring drag): taller pipe or clearing a blocked top strengthens draft;
 * shorter pipe or cool air leaking in weakens draft; outside paint or flower pots clear of the intake leave draft unchanged.
 * Pure SVG string helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|Pa|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|Pa|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', PIPE = '#94a3b8', PIPE_BG = '#e2e8f0',
    HOT = '#fed7aa', COOL = '#bae6fd', RED = '#dc2626', ORANGE = '#ea580c',
    BLUE = '#1d4ed8', GREEN = '#15803d', WALL = '#f1f5f9', ROOF = '#b91c1c',
    BRICK = '#d97706', SMOKE = '#64748b', EARTH = '#a16207';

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
  function flame(cx, baseY, scale) {
    var k = scale || 1;
    return poly(
      r1(cx - 8 * k) + ',' + r1(baseY) + ' ' + r1(cx - 5 * k) + ',' + r1(baseY - 12 * k) + ' ' +
      r1(cx) + ',' + r1(baseY - 19 * k) + ' ' + r1(cx + 6 * k) + ',' + r1(baseY - 11 * k) + ' ' +
      r1(cx + 8 * k) + ',' + r1(baseY), ORANGE, null, 0) +
      poly(
        r1(cx - 4 * k) + ',' + r1(baseY) + ' ' + r1(cx) + ',' + r1(baseY - 11 * k) + ' ' +
        r1(cx + 4 * k) + ',' + r1(baseY), '#fde047', null, 0);
  }
  function stove(cx, baseY, w, h, lit) {
    var x = cx - w / 2, y = baseY - h;
    var s = rect(x, y, w, h, '#475569', INK, 2, 4);
    /* firebox opening */
    s += rect(cx - w * 0.28, baseY - h * 0.68, w * 0.56, h * 0.44, '#1e293b', null, 0, 3);
    /* lower air intake slot */
    s += rect(cx - w * 0.22, baseY - h * 0.16, w * 0.44, h * 0.11, '#cbd5e1', INK, 1, 2);
    if (lit !== false) s += flame(cx, baseY - h * 0.26, Math.min(1, h / 38));
    return s;
  }
  function chimney(cx, baseY, topY, w, pipeFill, gasFill, extra) {
    var h = baseY - topY, x = cx - w / 2;
    return rect(x, topY, w, h, pipeFill || PIPE, INK, 2, 2, ' class="flue" data-h="' + Math.round(h) + '"' + (extra || '')) +
      rect(x + 4, topY + 2, w - 8, h - 2, gasFill || PIPE_BG, null, 0, 0);
  }
  function smokePuff(cx, topY, scale) {
    var k = scale || 1;
    return dot(cx - 4 * k, topY - 10 * k, r1(6 * k), '#cbd5e1', SMOKE) +
      dot(cx + 5 * k, topY - 16 * k, r1(7.5 * k), '#e2e8f0', SMOKE) +
      dot(cx - 1 * k, topY - 23 * k, r1(6.5 * k), '#f1f5f9', SMOKE);
  }
  function snowflake(cx, cy, r) {
    return path('M' + (cx - r) + ',' + cy + ' H' + (cx + r) +
      ' M' + cx + ',' + (cy - r) + ' V' + (cy + r) +
      ' M' + r1(cx - r * 0.7) + ',' + r1(cy - r * 0.7) + ' L' + r1(cx + r * 0.7) + ',' + r1(cy + r * 0.7) +
      ' M' + r1(cx + r * 0.7) + ',' + r1(cy - r * 0.7) + ' L' + r1(cx - r * 0.7) + ',' + r1(cy + r * 0.7),
      BLUE, 2, ' stroke-linecap="round"');
  }
  function flowerPot(cx, baseY) {
    return poly((cx - 9) + ',' + baseY + ' ' + (cx - 12) + ',' + (baseY - 16) + ' ' +
      (cx + 12) + ',' + (baseY - 16) + ' ' + (cx + 9) + ',' + baseY, '#c2410c', INK, 1.5) +
      path('M' + cx + ',' + (baseY - 16) + ' V' + (baseY - 28), GREEN, 2.5) +
      dot(cx, baseY - 31, 5, '#f43f5e', INK) +
      dot(cx - 7, baseY - 22, 4, '#22c55e') + dot(cx + 7, baseY - 22, 4, '#22c55e');
  }
  function checkMark(x, y) {
    return path('M' + (x - 10) + ',' + y + ' L' + (x - 2) + ',' + (y + 9) + ' L' + (x + 12) + ',' + (y - 9),
      GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /* ---------- Game 1: "Khói đi thế nào?" (answer sequence [0, 2, 2, 1, 1, 0]) ---------- */
  var MOVE_OPTS = [
    q('Hút mạnh hơn', 'Pulls stronger'),
    q('Vẫn như cũ', 'Stays the same'),
    q('Hút yếu đi', 'Pulls weaker')
  ];
  function mvCase(id, kind, answer, ask, why) {
    return { id: id, game: 'move', kind: kind, opts: MOVE_OPTS, answer: answer, ask: ask, why: why };
  }
  var MOVE = [
    mvCase('m1', 'taller', 0,
      q('Bếp đang cháy đều. Thợ nối thêm một đoạn ống thẳng đứng lên cao (độ nóng khí giữ nguyên).',
        'The fire burns steadily. A worker extends the straight pipe higher (gas heat stays the same).'),
      q('Cột khí nóng dài hơn làm độ chênh áp suất ở chân ống lớn hơn nên khói bị đẩy lên mạnh hơn.',
        'A taller hot column gives a larger base pressure difference, pushing smoke up harder.')),
    mvCase('m2', 'shorter', 2,
      q('Bếp đang cháy đều. Thợ tháo bớt phần trên làm ống khói thấp hẳn xuống.',
        'The fire burns steadily. A worker removes the upper section, making the pipe much shorter.'),
      q('Ống ngắn đi thì cột khí nóng ngắn lại, độ chênh áp suất giảm nên sức hút yếu đi.',
        'A shorter pipe holds a shorter hot column, cutting the pressure difference and draft.')),
    mvCase('m3', 'leak', 2,
      q('Khớp nối giữa thân ống bị hở khe rộng nên không khí mát bên ngoài lọt thẳng vào ống.',
        'A wide gap opens at a pipe joint so cool outside air leaks straight into the chimney.'),
      q('Không khí mát lọt vào làm khí trong ống nguội và nặng hơn, giảm độ chênh áp suất nên hút yếu đi.',
        'Cool air leaking in cools and weighs down the gas inside, shrinking the pressure gap and draft.')),
    mvCase('m4', 'paint', 1,
      q('Thợ sơn mặt ngoài ống khói từ màu xám sang màu xanh; chiều cao và độ nóng trong ống giữ nguyên.',
        'A worker paints the outside pipe from grey to blue; height and inside gas heat stay the same.'),
      q('Đổi màu sơn ngoài không làm đổi chiều cao hay trọng lượng cột khí bên trong nên sức hút vẫn như cũ.',
        'Outside paint does not change pipe height or hot-column weight, so the draft stays the same.')),
    mvCase('m5', 'pots', 1,
      q('Đặt thêm hai chậu cây hoa dưới sân cạnh chân ống khói, không che cửa lấy gió của bếp.',
        'Two flower pots are placed in the yard beside the chimney base, clear of the stove air intake.'),
      q('Chậu hoa không che cửa gió và không đổi hai cột khí nên sức hút vẫn như cũ.',
        'The pots do not block airflow or change either air column, so the draft stays the same.')),
    mvCase('m6', 'nest', 0,
      q('Ban đầu có tổ chim khô bịt nửa miệng đầu ống khói. Thợ lên mái gỡ sạch tổ chim đó đi.',
        'At first a dry bird nest blocks half the chimney top. A worker climbs up and clears the nest away.'),
      q('Hết chỗ nghẽn ở miệng ống thì dòng khí bớt bị cản nên khói thoát lên mạnh hơn.',
        'With the blockage gone from the top, airflow meets less drag so smoke rises faster.'))
  ];

  /* ---------- Game 2: "Chọn cách sửa nào?" (answer sequence [2, 0, 0, 1, 1, 2]) ---------- */
  function fxCase(id, kind, answer, ask, opts, why, beforeLab, afterLab) {
    return {
      id: id, game: 'fix', kind: kind, answer: answer, ask: ask,
      opts: opts, why: why, beforeLab: beforeLab, afterLab: afterLab
    };
  }
  var FIX = [
    fxCase('f1', 'joint', 2,
      q('Mối nối giữa hai đoạn ống khói bị hở khe lớn làm khói thoát lên rất yếu.',
        'A wide gap opens between two chimney sections, making smoke rise very weakly.'),
      [
        q('A. Sơn lại mặt ngoài thân ống', 'A. Paint the outside of the pipe'),
        q('B. Khoét thêm lỗ ở thân ống', 'B. Cut another hole in the pipe'),
        q('C. Nhờ thợ bịt kín mối nối hở', 'C. Have a worker seal the gap')
      ],
      q('Bịt kín mối nối ngăn không khí mát lọt vào làm nguội cột khí nóng trong ống.',
        'Sealing the joint stops cool outside air from leaking in and cooling the hot column.'),
      q('khớp nối bị hở', 'leaky pipe joint'),
      q('đã bịt kín khớp', 'joint sealed')),
    fxCase('f2', 'soot', 0,
      q('Ống khói dùng lâu bám đầy muội than làm lòng ống hẹp nghẽn, khói lên chậm hẳn.',
        'After long use, thick soot clogs the inside of the pipe and slows smoke down.'),
      [
        q('A. Nhờ thợ quét sạch muội trong ống', 'A. Have a sweep clean the soot'),
        q('B. Dội nước lạnh vào miệng ống khói', 'B. Pour cold water down the top'),
        q('C. Đóng kín cửa lấy gió dưới bếp', 'C. Close the stove air intake')
      ],
      q('Muội bám dày cản mạnh dòng khí. Làm sạch lòng ống giúp khói thoát lên dễ dàng hơn.',
        'Thick soot resists airflow. Cleaning the inside lets smoke rise smoothly again.'),
      q('ống bám đầy muội', 'soot-clogged pipe'),
      q('lòng ống đã sạch', 'pipe cleaned')),
    fxCase('f3', 'intake', 0,
      q('Cửa lấy gió dưới gầm bếp bị khay tro chặn kín nên lửa yếu và khói lùa ra cửa bếp.',
        'An ash tray blocks the air intake under the stove, leaving a weak fire and smoky opening.'),
      [
        q('A. Dọn thoáng cửa lấy gió dưới bếp', 'A. Clear the lower air intake'),
        q('B. Che bớt miệng đầu ống trên mái', 'B. Partly cover the chimney top'),
        q('C. Quạt thẳng vào miệng cửa bếp', 'C. Fan straight into the stove mouth')
      ],
      q('Không khí ngoài cần lối vào dưới bếp để đẩy khói lên. Dọn thoáng cửa gió giúp dòng khí chạy đều.',
        'Outside air needs a path in below to push smoke up. Clearing the intake restores airflow.'),
      q('cửa gió bị chặn', 'blocked air intake'),
      q('cửa gió thông thoáng', 'intake cleared')),
    fxCase('f4', 'bends', 1,
      q('Đường ống khói uốn ngoằn ngoèo qua ba khúc gấp vuông góc nên khói bị cản mạnh.',
        'The flue twists through three sharp right-angle bends, strongly resisting smoke flow.'),
      [
        q('A. Nối thêm hai khúc gấp nữa cho gọn', 'A. Add two more sharp bends'),
        q('B. Nhờ thợ nắn ống thẳng, bớt khúc gấp', 'B. Have a worker straighten the pipe'),
        q('C. Đổi màu sơn ống cho sáng hơn', 'C. Paint the pipe a lighter colour')
      ],
      q('Nhiều khúc gấp tăng ma sát cản dòng khí. Ống thẳng giúp khói lên êm và giữ tốt sức hút.',
        'Sharp bends add heavy friction. A straighter flue lets smoke rise with much less drag.'),
      q('ống nhiều khúc gấp', 'too many bends'),
      q('ống thẳng ít cản', 'straighter pipe')),
    fxCase('f5', 'outdoor', 1,
      q('Ống khói thép trần chạy hẳn ngoài tường đón gió lạnh nên khí trong ống nguội rất nhanh.',
        'A bare steel pipe runs outdoors in cold wind, cooling the gas inside very quickly.'),
      [
        q('A. Gỡ bỏ hết phần che quanh ống', 'A. Strip all cover off the pipe'),
        q('B. Nhờ thợ bọc lớp cách nhiệt giữ ấm ống', 'B. Have a worker insulate the pipe'),
        q('C. Đục thêm khe dọc thân ống ngoài trời', 'C. Cut slits along the outdoor pipe')
      ],
      q('Bọc cách nhiệt giúp cột khí trong ống lâu nguội, giữ trọng lượng riêng nhỏ và sức hút ổn định.',
        'Insulating keeps the hot column from cooling fast, preserving low weight and steady draft.'),
      q('ống lạnh ngoài tường', 'cold outdoor pipe'),
      q('đã bọc giữ ấm', 'pipe insulated')),
    fxCase('f6', 'rain', 2,
      q('Đầu ống khói trên mái để hở trơn nên nước mưa và lá khô rơi thẳng vào làm ướt lạnh ống.',
        'The open chimney top lets rain and dry leaves drop straight in, soaking and cooling the pipe.'),
      [
        q('A. Hàn bịt kín hẳn miệng đầu ống', 'A. Seal the chimney top shut'),
        q('B. Đặt chậu hứng nước dưới cửa bếp', 'B. Put a bucket by the stove door'),
        q('C. Nhờ thợ gắn chụp che mưa hở xung quanh', 'C. Have a worker fit an open rain cap')
      ],
      q('Chụp che mưa hở xung quanh chắn nước mưa và lá cây mà vẫn chừa lối rộng cho khói thoát ra.',
        'An open rain cap blocks rain and leaves while leaving plenty of room for smoke to exit.'),
      q('mưa rơi vào ống', 'rain enters pipe'),
      q('có chụp che mưa', 'open rain cap'))
  ];

  var GAMES = [
    {
      id: 'move', task: 'p8cy-t1',
      name: q('Khói đi thế nào?', 'How does smoke move?'),
      rule: q('Mỗi câu đổi đúng một thứ so với bếp ban đầu (bên trái). Con đoán xem sức hút ống khói thay đổi thế nào.',
        'Each case changes just one thing from the starting stove (left). Guess how the chimney draft changes.'),
      cases: MOVE
    },
    {
      id: 'fix', task: 'p8cy-t2',
      name: q('Chọn cách sửa nào?', 'Which fix works?'),
      rule: q('Mỗi câu có một trục trặc làm khói lên yếu. Con chọn cách xử lí hợp lí nhất (việc trên mái hay tháo lắp ống luôn để thợ làm).',
        'Each case shows a fault weakening the draft. Pick the best fix (roof or pipe work is always for a worker).'),
      cases: FIX
    }
  ];

  var NEED = 4, BASE_H = 70, TALL_H = 104, SHORT_H = 42, ARROW_BASE = 40, ARROW_STRONG = 68, ARROW_WEAK = 20;

  function nest(cx, baseY) {
    return poly((cx - 10) + ',' + baseY + ' ' + (cx - 7) + ',' + (baseY - 12) + ' ' +
      (cx + 8) + ',' + (baseY - 11) + ' ' + (cx + 11) + ',' + baseY, '#92400e', INK, 1.5) +
      path('M' + (cx - 8) + ',' + (baseY - 6) + ' L' + (cx + 8) + ',' + (baseY - 8) +
        ' M' + (cx - 6) + ',' + (baseY - 3) + ' L' + (cx + 9) + ',' + (baseY - 4), '#fde68a', 1.5);
  }

  function drawMove(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    /* left panel: baseline stove + chimney (h = 70) + baseline upward draft arrow (len = 40) */
    s += stove(82, 184, 52, 36, true);
    s += chimney(82, 148, 148 - BASE_H, 24, PIPE, HOT);
    if (c.kind === 'nest') {
      s += nest(88, 148 - BASE_H);
      s += dot(74, 148 - BASE_H - 12, 5, '#cbd5e1', SMOKE) + dot(70, 148 - BASE_H - 22, 6, '#e2e8f0', SMOKE);
    } else {
      s += smokePuff(82, 148 - BASE_H, 0.9);
    }
    s += KL.svg.arrow(146, 130, 146, 130 - ARROW_BASE, BLUE, 5);
    s += path('M14,184 H190', LINE, 2.5);
    /* center divider */
    s += path('M200,14 V192', '#cbd5e1', 2);

    var hR = c.kind === 'taller' ? TALL_H : c.kind === 'shorter' ? SHORT_H : BASE_H;
    var pipeColor = c.kind === 'paint' ? '#60a5fa' : PIPE;
    var gasColor = c.kind === 'leak' ? '#cbd5e1' : HOT;
    s += stove(282, 184, 52, 36, true);
    s += chimney(282, 148, 148 - hR, 24, pipeColor, gasColor);
    if (c.kind === 'leak') {
      /* gap on left wall + cool air arrow entering */
      s += rect(269, 108, 7, 14, '#f1f5f9', null, 0, 0);
      s += KL.svg.arrow(224, 115, 266, 115, BLUE, 4);
    }
    if (c.kind === 'pots') {
      s += flowerPot(228, 184) + flowerPot(334, 184);
    }
    if (c.kind === 'nest') {
      s += nest(232, 184);
    }
    s += path('M210,184 H386', LINE, 2.5);

    if (!done) {
      s += KL.svg.t(356, 116, '?', '?', { size: 34, weight: 800, fill: RED });
    } else {
      var len = c.answer === 0 ? ARROW_STRONG : c.answer === 1 ? ARROW_BASE : ARROW_WEAK;
      var col = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      var dir = c.answer === 0 ? 'stronger' : c.answer === 1 ? 'same' : 'weaker';
      var y0 = 136;
      s += '<g class="found" data-dir="' + dir + '" data-len="' + len + '">';
      s += KL.svg.arrow(356, y0, 356, y0 - len, col, c.answer === 0 ? 6 : 5);
      if (c.answer === 2) {
        /* weak puff near stove mouth */
        s += dot(246, 158, 5, '#cbd5e1', SMOKE) + dot(236, 150, 6, '#e2e8f0', SMOKE);
      } else {
        s += smokePuff(282, 148 - hR, c.answer === 0 ? 1.15 : 0.9);
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 218, 'ban đầu', 'before', { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 218, 'kết quả: ?', 'result: ?', { size: 22, weight: 700, fill: RED });
    } else if (c.answer === 0) {
      s += KL.svg.t(300, 218, 'mạnh hơn', 'stronger', { size: 22, weight: 800, fill: GREEN });
    } else if (c.answer === 1) {
      s += KL.svg.t(300, 218, 'vẫn như cũ', 'same', { size: 22, weight: 800, fill: BLUE });
    } else {
      s += KL.svg.t(300, 218, 'yếu đi', 'weaker', { size: 22, weight: 800, fill: RED });
    }
    return s;
  }

  function drawFix(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    s += path('M18,184 H382', LINE, 2.5);

    if (c.kind === 'joint') {
      s += stove(180, 184, 62, 40, true);
      s += chimney(180, 144, 48, 28, PIPE, done ? HOT : '#cbd5e1');
      if (!done) {
        s += rect(165, 92, 9, 16, '#f1f5f9', null, 0, 0);
        s += KL.svg.arrow(112, 100, 162, 100, BLUE, 4);
      } else {
        s += rect(162, 88, 36, 22, '#22c55e', INK, 2, 3);
      }
    } else if (c.kind === 'soot') {
      s += stove(180, 184, 62, 40, true);
      s += chimney(180, 144, 48, 30, PIPE, done ? HOT : PIPE_BG);
      if (!done) {
        s += rect(169, 54, 7, 86, '#1e293b', null, 0, 2) + rect(184, 54, 7, 86, '#1e293b', null, 0, 2);
      }
    } else if (c.kind === 'intake') {
      s += stove(180, 184, 66, 44, true);
      s += chimney(180, 140, 48, 28, PIPE, done ? HOT : '#cbd5e1');
      if (!done) {
        s += rect(154, 168, 52, 16, '#78716c', INK, 2, 2);
        s += dot(134, 152, 6, '#cbd5e1', SMOKE) + dot(122, 144, 7, '#e2e8f0', SMOKE);
      } else {
        s += KL.svg.arrow(108, 174, 154, 174, BLUE, 4);
      }
    } else if (c.kind === 'bends') {
      s += stove(140, 184, 58, 38, true);
      if (!done) {
        s += path('M140,146 V112 H226 V78 H152 V46', PIPE, 18, ' stroke-linejoin="miter"');
        s += path('M140,146 V112 H226 V78 H152 V46', '#cbd5e1', 10, ' stroke-linejoin="miter"');
      } else {
        s += chimney(140, 146, 46, 26, PIPE, HOT);
      }
    } else if (c.kind === 'outdoor') {
      s += rect(46, 56, 114, 128, '#fef3c7', LINE, 2, 2);
      s += rect(200, 16, 176, 168, '#e0f2fe', null, 0, 8);
      s += snowflake(290, 46, 8) + snowflake(306, 108, 7);
      s += stove(104, 184, 52, 36, true);
      s += path('M130,156 H198', PIPE, 16) + path('M130,156 H198', HOT, 8);
      if (!done) {
        s += chimney(204, 164, 48, 24, PIPE, '#cbd5e1');
      } else {
        s += rect(184, 48, 40, 116, '#fde68a', EARTH, 2, 4);
        s += chimney(204, 164, 48, 22, PIPE, HOT);
      }
    } else {
      /* rain */
      s += stove(180, 184, 62, 40, true);
      s += chimney(180, 144, 62, 28, PIPE, done ? HOT : '#cbd5e1');
      if (!done) {
        s += path('M166,22 L172,42 M182,18 L186,40 M194,24 L188,44', BLUE, 3, ' stroke-linecap="round"');
        s += dot(178, 52, 4, '#65a30d');
      } else {
        s += path('M169,62 V46 M191,62 V46', INK, 2.5);
        s += poly('152,46 180,30 208,46', '#475569', INK, 2);
      }
    }

    if (!done) {
      s += KL.svg.t(344, 98, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.beforeLab.vi, c.beforeLab.en, { size: 22, weight: 700, fill: RED });
    } else {
      var topCx = c.kind === 'bends' ? 140 : c.kind === 'outdoor' ? 204 : 180;
      var topY = c.kind === 'rain' ? 30 : 48;
      s += '<g class="found" data-fix="' + c.kind + '">';
      s += smokePuff(topCx, topY, 0.95);
      s += KL.svg.arrow(254, 134, 254, 66, GREEN, 5);
      s += checkMark(344, 86);
      s += '</g>';
      s += KL.svg.t(200, 218, c.afterLab.vi, c.afterLab.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  function draw(c, done) {
    return c.game === 'move' ? drawMove(c, done) : drawFix(c, done);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-chimney-w', '.p8cy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8cy .wk-seg{flex-wrap:wrap}.p8cy .wk-seg button{min-height:46px;min-width:48px}.p8cy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8cy'), redraw = [];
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
    marks: marks, MOVE: MOVE, FIX: FIX, GAMES: GAMES, NEED: NEED,
    BASE_H: BASE_H, TALL_H: TALL_H, SHORT_H: SHORT_H,
    ARROW_BASE: ARROW_BASE, ARROW_STRONG: ARROW_STRONG, ARROW_WEAK: ARROW_WEAK,
    draw: {
      path: path, rect: rect, poly: poly, dot: dot, flame: flame, stove: stove,
      chimney: chimney, smokePuff: smokePuff, snowflake: snowflake, flowerPot: flowerPot, checkMark: checkMark
    }
  };
  KL.registerWidget('p8-chimney/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
