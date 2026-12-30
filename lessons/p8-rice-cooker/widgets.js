/* Widget for p8-rice-cooker: (1) whether the switch clicks later, at the same time, or sooner vs a standard batch,
 * (2) what a clue on the mechanical rice cooker tells (A, B or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|J\/g|J\/s|J|g|giây|phút|giờ)(?![a-zà-ỹ\/])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|J\/g|J\/s|J|g|s|min|h)(?![a-z\/])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SHELL = '#f8fafc', SHELL_RED = '#ef4444',
    METAL = '#cbd5e1', METAL_DARK = '#64748b', WATER = '#bae6fd', SURF = '#0284c7',
    RICE = '#fef3c7', RICE_SCORCH = '#d97706', HOT = '#ea580c', RED = '#dc2626',
    BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#f59e0b', PURPLE = '#7c3aed',
    GREY = '#cbd5e1', WOOD = '#b45309', STONE = '#94a3b8';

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

  /** Zigzag coil spring from (cx, y1) to (cx, y2). */
  function spring(cx, y1, y2, w, coils, col) {
    var n = coils || 4, hw = (w || 14) / 2, step = (y2 - y1) / (n * 2);
    var d = 'M' + r1(cx) + ',' + r1(y1);
    for (var i = 0; i < n * 2; i++) {
      var x = i % 2 === 0 ? cx - hw : cx + hw;
      var y = y1 + step * (i + 0.5);
      d += ' L' + r1(x) + ',' + r1(y);
    }
    d += ' L' + r1(cx) + ',' + r1(y2);
    return path(d, col || LINE, 2.2, ' stroke-linejoin="round"');
  }

  /** Rising wavy steam lines above (cx, baseY). */
  function steam(cx, baseY, count, h, col) {
    var n = count || 3, ht = h || 24, gap = 16, s = '';
    var x0 = cx - (n - 1) * gap / 2;
    for (var i = 0; i < n; i++) {
      var x = x0 + i * gap, y0 = baseY, y1 = baseY - ht * 0.5, y2 = baseY - ht;
      s += path('M' + r1(x) + ',' + r1(y0) + ' Q' + r1(x - 6) + ',' + r1(y0 - ht * 0.25) + ' ' + r1(x) + ',' + r1(y1) +
        ' Q' + r1(x + 6) + ',' + r1(y1 - ht * 0.25) + ' ' + r1(x) + ',' + r1(y2),
        col || '#94a3b8', 2.4, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Simple mercury-style thermometer at x, from topY down to bulb at topY + h. level in [0..1]. */
  function thermometer(cx, topY, h, level, col) {
    var lv = Math.max(0.08, Math.min(0.95, level == null ? 0.5 : level));
    var tubeH = h - 14, fillH = tubeH * lv, fillY = topY + tubeH - fillH;
    var c = col || RED;
    var s = rect(cx - 5, topY, 10, tubeH + 4, '#ffffff', LINE, 2, 5) +
      rect(cx - 3, fillY, 6, fillH + 4, c, null, 0, 2, ' class="tlevel" data-level="' + r1(lv) + '"') +
      dot(cx, topY + h - 8, 9, c, LINE);
    for (var i = 1; i <= 4; i++) {
      var ty = topY + tubeH * i / 5;
      s += path('M' + r1(cx + 5) + ',' + r1(ty) + ' H' + r1(cx + 10), LINE, 1.6);
    }
    return s;
  }

  /** Lift-off-lid mechanical rice cooker centred at cx, standing on botY.
   *  opts: { w, h, shell, cutaway, waterFrac, riceFrac, boil, hotPlate, strongHeat, scorch,
   *          grain, lever ('cook'|'warm'), lidOpen, steamCount, steamH, coldWater, table ('wood'|'stone') } */
  function cooker(cx, botY, opts) {
    opts = opts || {};
    var w = opts.w || 132, h = opts.h || 84;
    var x0 = cx - w / 2, y0 = botY - h;
    var shell = opts.shell || SHELL;
    var lever = opts.lever || 'cook';
    var s = '';

    /* Optional table surface underneath */
    if (opts.table) {
      var tCol = opts.table === 'stone' ? STONE : WOOD;
      s += rect(cx - w * 0.72, botY, w * 1.44, 10, tCol, INK, 2, 3);
    }

    /* Cooker feet */
    s += rect(x0 + 14, botY - 8, 16, 8, LINE, INK, 1.5, 2) +
      rect(x0 + w - 30, botY - 8, 16, 8, LINE, INK, 1.5, 2);

    /* Side handles */
    s += rect(x0 - 11, y0 + 12, 13, 12, LINE, INK, 1.8, 4) +
      rect(x0 + w - 2, y0 + 12, 13, 12, LINE, INK, 1.8, 4);

    /* Outer body */
    s += rect(x0, y0, w, h - 6, shell, INK, 2.2, 10, ' class="cooker-body" data-state="' + lever + '"');

    if (opts.cutaway) {
      /* Inner pot inside outer shell */
      var pw = w - 24, ph = h - 28, px = cx - pw / 2, py = y0 + 4;
      var lift = opts.grain ? 5 : 0;
      s += rect(px, py - lift, pw, ph, '#f1f5f9', METAL_DARK, 2, 4);

      /* Rice layer at bottom of inner pot */
      var rf = opts.riceFrac != null ? opts.riceFrac : 0.34;
      var rh = Math.round(ph * rf);
      var rCol = opts.scorch ? RICE_SCORCH : RICE;
      if (rh > 0) {
        s += rect(px + 2, py - lift + ph - rh - 1, pw - 4, rh, rCol, null, 0, 2);
        if (opts.scorch) {
          s += rect(px + 2, py - lift + ph - 7, pw - 4, 6, '#92400e', null, 0, 2);
        }
      }

      /* Water layer above rice */
      var wf = opts.waterFrac != null ? opts.waterFrac : 0.45;
      var wh = Math.round(ph * wf);
      if (wh > 0) {
        var wy = py - lift + ph - rh - wh;
        var wCol = opts.coldWater ? '#7dd3fc' : WATER;
        s += rect(px + 2, wy, pw - 4, wh, wCol, null, 0, 1);
        s += path('M' + r1(px + 2) + ',' + r1(wy) + ' H' + r1(px + pw - 2), SURF, 2.2);
        if (opts.boil) {
          s += dot(cx - 22, wy + wh * 0.55, 3, '#ffffff', SURF) +
            dot(cx + 4, wy + wh * 0.35, 3.5, '#ffffff', SURF) +
            dot(cx + 24, wy + wh * 0.6, 2.8, '#ffffff', SURF);
        }
      }

      /* Heating plate & centre button */
      var plateY = py + ph + 3;
      var pCol = opts.strongHeat ? RED : opts.hotPlate ? HOT : '#94a3b8';
      s += rect(px + 4, plateY, pw - 8, 9, pCol, INK, 1.6, 3);
      s += rect(cx - 10, plateY - 3, 20, 7, AMBER, INK, 1.6, 2);

      /* Optional stuck grain lifting the inner pot */
      if (opts.grain) {
        s += '<ellipse cx="' + r1(cx + 18) + '" cy="' + r1(plateY - 1) + '" rx="5" ry="2.6" fill="#fef08a" stroke="' + INK + '" stroke-width="1.4"/>';
      }

      /* Mini switch indicator on lower rim */
      var swY = lever === 'cook' ? botY - 12 : botY - 17;
      s += rect(cx - 14, botY - 20, 28, 12, '#e2e8f0', LINE, 1.4, 3) +
        rect(cx - 7, swY, 14, 5, lever === 'cook' ? RED : AMBER, INK, 1.2, 2);
    } else {
      /* Closed front face: two indicator lights + single lever switch */
      var cookOn = lever === 'cook';
      s += dot(cx - 18, y0 + 26, 5.5, cookOn ? RED : '#e2e8f0', INK) +
        dot(cx + 18, y0 + 26, 5.5, cookOn ? '#e2e8f0' : AMBER, INK);
      s += rect(cx - 18, y0 + 40, 36, 28, '#e2e8f0', LINE, 1.8, 5);
      var ly = cookOn ? y0 + 55 : y0 + 44;
      s += rect(cx - 11, ly, 22, 9, cookOn ? RED : AMBER, INK, 1.8, 3, ' class="lever" data-y="' + r1(ly) + '"');
    }

    /* Lift-off lid (closed or tilted open) */
    if (!opts.noLid) {
      if (opts.lidOpen) {
        s += '<g transform="rotate(-26 ' + r1(x0 + 4) + ' ' + r1(y0) + ')">' +
          rect(x0 - 2, y0 - 11, w + 4, 11, METAL, INK, 2, 5) +
          rect(cx - 14, y0 - 20, 28, 9, LINE, INK, 1.8, 4) +
          '</g>';
      } else {
        s += rect(x0 - 2, y0 - 11, w + 4, 11, METAL, INK, 2, 5) +
          rect(cx - 14, y0 - 20, 28, 9, LINE, INK, 1.8, 4);
        /* Steam vent hole on right side of lid */
        s += dot(cx + w * 0.28, y0 - 6, 3, LINE, null);
      }
    }

    /* Optional steam rising */
    if (opts.steamCount) {
      var sx = opts.lidOpen || opts.noLid ? cx : cx + w * 0.28;
      var sy = opts.lidOpen || opts.noLid ? y0 - 6 : y0 - 14;
      s += steam(sx, sy, opts.steamCount, opts.steamH || 24);
    }

    /* Optional glow lines under strong heating plate */
    if (opts.strongHeat) {
      s += path('M' + r1(cx - 30) + ',' + r1(botY - 12) + ' H' + r1(cx + 30), RED, 2.5, ' stroke-dasharray="4 4"');
    }
    return s;
  }

  /** Zoomed cross-section of the magnetic thermostat below the inner pot bottom.
   *  opts: { tripped (bool), hot (bool), scale (number) } */
  function thermostat(cx, topY, opts) {
    opts = opts || {};
    var tripped = !!opts.tripped;
    var hot = opts.hot != null ? opts.hot : tripped;
    var s = '';
    /* Inner pot bottom bar */
    s += rect(cx - 72, topY, 144, 14, hot ? '#fed7aa' : '#e2e8f0', INK, 2, 3);
    /* Outer cup & outer spring pressing button up */
    s += rect(cx - 32, topY + 14, 64, 26, '#e2e8f0', INK, 2, 4);
    s += spring(cx - 24, topY + 40, topY + 72, 10, 3, METAL_DARK) +
      spring(cx + 24, topY + 40, topY + 72, 10, 3, METAL_DARK);
    /* Special alloy disk inside button */
    s += rect(cx - 20, topY + 18, 40, 16, hot ? HOT : PURPLE, INK, 2, 3, ' class="alloy" data-hot="' + (hot ? 1 : 0) + '"');
    /* Magnet below alloy: stuck when !tripped, pulled down when tripped */
    var magY = tripped ? topY + 62 : topY + 36;
    s += rect(cx - 18, magY, 18, 16, RED, INK, 1.8, 2, ' class="magnet" data-y="' + r1(magY) + '"') +
      rect(cx, magY, 18, 16, BLUE, INK, 1.8, 2);
    /* Inner spring pulling magnet downward */
    s += spring(cx, magY + 16, topY + 106, 12, 3, LINE);
    /* Base plate */
    s += rect(cx - 60, topY + 106, 120, 8, METAL_DARK, INK, 1.8, 3);
    /* Lever arm attached to magnet */
    var levEndY = tripped ? magY + 14 : magY + 2;
    s += path('M' + r1(cx + 18) + ',' + r1(magY + 8) + ' L' + r1(cx + 68) + ',' + r1(levEndY), INK, 4, ' stroke-linecap="round"') +
      dot(cx + 68, levEndY, 5, tripped ? AMBER : RED, INK);
    return s;
  }

  /* ---------- Game 1: Later or sooner? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var TIME_OPTS = [
    q('Muộn hơn', 'Later'),
    q('Vẫn thế', 'Same time'),
    q('Sớm hơn', 'Sooner')
  ];
  var TIMING = [
    {
      id: 't1', game: 'timing', kind: 'moreWater', answer: 0, opts: TIME_OPTS,
      tag: q('đong thêm nước', 'more water added'),
      ask: q('Giả sử vẫn lượng gạo và chiếc nồi ấy, nhưng con đong thêm nước so với lần nấu chuẩn. Lúc nút nhảy sẽ thế nào?',
        'Suppose you keep the same rice and cooker, but pour in more water than the standard batch. When does the switch click?'),
      why: q('Nhiều nước hơn thì mâm nhiệt mất thêm thời gian đun sôi và làm bay hơi hết nước, nên nút nhảy muộn hơn.',
        'Extra water takes more time to heat and boil away before the bottom dries, so the switch clicks later.')
    },
    {
      id: 't2', game: 'timing', kind: 'lessWater', answer: 2, opts: TIME_OPTS,
      tag: q('đong bớt nước', 'less water added'),
      ask: q('Giả sử vẫn lượng gạo và chiếc nồi ấy, nhưng con đong bớt nước so với lần nấu chuẩn. Lúc nút nhảy sẽ thế nào?',
        'Suppose you keep the same rice and cooker, but pour in less water than the standard batch. When does the switch click?'),
      why: q('Ít nước hơn nên nước cạn nhanh hơn, đáy nồi sớm nóng vượt mức ngắt khiến nút nhảy sớm hơn.',
        'Less water runs dry faster, so the pot bottom jumps past the trip point and clicks sooner.')
    },
    {
      id: 't3', game: 'timing', kind: 'strongHeater', answer: 2, opts: TIME_OPTS,
      tag: q('mâm nhiệt mạnh hơn', 'stronger heating plate'),
      ask: q('Giả sử cùng gạo và nước như lần chuẩn, nhưng mâm nhiệt mỗi giây cấp nhiều năng lượng hơn. Lúc nút nhảy sẽ thế nào?',
        'Suppose rice and water match the standard batch, but the heating plate supplies more energy each second. When does it click?'),
      why: q('Mâm nhiệt cấp năng lượng nhanh hơn làm nước mau sôi và mau bay hơi hết hơn, nên nút nhảy sớm hơn.',
        'Faster heating brings the water to a boil and boils it dry in less time, so the switch clicks sooner.')
    },
    {
      id: 't4', game: 'timing', kind: 'redShell', answer: 1, opts: TIME_OPTS,
      tag: q('đổi vỏ nồi màu đỏ', 'red outer shell'),
      ask: q('Giả sử mọi thứ bên trong giữ nguyên, chỉ đổi màu vỏ ngoài của nồi từ trắng sang đỏ. Lúc nút nhảy sẽ thế nào?',
        'Suppose everything inside stays identical, and only the outer shell changes from white to red. When does the switch click?'),
      why: q('Màu vỏ ngoài không đổi lượng nước hay năng lượng mâm nhiệt cấp vào lòng nồi, nên lúc nút nhảy vẫn thế.',
        'Outer shell colour changes neither the water nor the heater’s output, so the switch clicks at the same time.')
    },
    {
      id: 't5', game: 'timing', kind: 'stoneTable', answer: 1, opts: TIME_OPTS,
      tag: q('đặt trên bàn đá', 'placed on stone table'),
      ask: q('Giả sử đặt nồi trên bàn đá thay vì bàn gỗ (coi như không ảnh hưởng tới lòng nồi bên trong). Lúc nút nhảy sẽ thế nào?',
        'Suppose the cooker sits on a stone table instead of wood, assuming no effect on the inner pot. When does it click?'),
      why: q('Mặt bàn bên dưới không đổi lượng nước hay mâm nhiệt bên trong nồi, nên thời gian tới lúc nút nhảy vẫn thế.',
        'The table surface does not alter the water or heater inside, so the switch clicks at the same time.')
    },
    {
      id: 't6', game: 'timing', kind: 'coldWater', answer: 0, opts: TIME_OPTS,
      tag: q('dùng nước lạnh hơn', 'colder starting water'),
      ask: q('Giả sử cùng lượng gạo và lượng nước như lần chuẩn, nhưng dùng nước ban đầu lạnh hơn. Lúc nút nhảy sẽ thế nào?',
        'Suppose the amounts of rice and water match the standard batch, but the starting water is colder. When does it click?'),
      why: q('Nước lạnh hơn cần thêm thời gian để nóng tới lúc sôi, nên tổng thời gian tới khi cạn nước và nhảy nút muộn hơn.',
        'Colder water needs extra time to warm up to boiling, so total time until dry-out and switching is later.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'steamNotClicked', answer: 2,
      tag: q('hơi mạnh, nút chưa nhảy', 'strong steam, still on'),
      resTag: q('C. còn nước đang sôi', 'C. still boiling water'),
      ask: q('Hơi nước đang phun mạnh qua lỗ nắp nồi mà cần gạt vẫn đứng yên ở nấc Nấu. Dấu này nói gì?',
        'Steam is jetting hard from the lid vent while the lever stays down on Cook. What does this tell?'),
      opts: [
        q('A. Nút gạt đã bị kẹt hỏng nên không thể bật lên được nữa', 'A. The switch lever is jammed and can no longer flip up'),
        q('B. Cơm bên trong đã khô cạn hẳn và bắt đầu cháy ở đáy nồi', 'B. The rice inside is already dry and starting to scorch'),
        q('C. Trong nồi vẫn còn nước sôi nên đáy chưa đủ nóng để tự ngắt', 'C. Boiling water still remains, so the bottom is not hot enough to trip')
      ],
      why: q('Hơi phun mạnh cho thấy nước vẫn đang sôi; chừng nào còn nước ở đáy thì nhiệt độ chưa vượt mức để nút bật.',
        'Heavy steam shows water is still boiling; while water remains at the bottom, temperature stays below the trip point.')
    },
    {
      id: 'd2', game: 'clue', kind: 'clickWarm', answer: 0,
      tag: q('tiếng “tách”, sang Giữ ấm', '“click” to Keep Warm'),
      resTag: q('A. cạn nước, hợp kim nhả', 'A. dry pot, alloy released'),
      ask: q('Bỗng nghe tiếng “tách” nhỏ, cần gạt bật lên và đèn chuyển sang Giữ ấm. Dấu này báo gì?',
        'You hear a crisp click, the lever pops up, and the light switches to Keep Warm. What does this signal?'),
      opts: [
        q('A. Đáy nồi vừa cạn nước và nóng vượt mức nên hợp kim nhả nam châm', 'A. The pot dried and heated past the trip point, so the alloy let go'),
        q('B. Bộ đếm giờ gắn bên trong nồi cơ vừa chạy hết số phút đặt sẵn', 'B. An internal minute counter inside the cooker just ran out'),
        q('C. Nguồn điện trong nhà vừa mất hẳn nên nồi cơm tắt ngang', 'C. House electricity just went out so the cooker shut down')
      ],
      why: q('Tiếng “tách” là lúc lò xo kéo nam châm rời miếng hợp kim vừa mất từ tính khi đáy nồi cạn nước và nóng vọt.',
        'The click is the spring pulling the magnet off the alloy once the dry bottom heats past its trip point.')
    },
    {
      id: 'd3', game: 'clue', kind: 'repressFail', answer: 0,
      tag: q('gạt lại ngay không dính', 'won’t latch right away'),
      resTag: q('A. hợp kim còn quá nóng', 'A. alloy still too hot'),
      ask: q('Nút vừa bật sang Giữ ấm, thử gạt xuống nấc Nấu ngay nhưng nút cứ bật ngược lên, không dính. Vì sao?',
        'Right after clicking to Keep Warm, pressing the lever back to Cook makes it pop straight up. Why?'),
      opts: [
        q('A. Miếng hợp kim còn quá nóng nên chưa bị nam châm hút lại được', 'A. The alloy is still too hot for the magnet to attract it'),
        q('B. Miếng hợp kim đã hỏng hẳn sau lần nấu này, phải thay cái mới', 'B. The alloy is ruined after one batch and must be replaced'),
        q('C. Nồi nhận ra bên trong đã có cơm chín nên khoá cứng cần gạt', 'C. The cooker detects cooked rice and locks the lever shut')
      ],
      why: q('Miếng hợp kim vẫn đang nóng quá mức mất từ tính nên nam châm chưa hút dính; chờ nguội bớt sẽ dính lại.',
        'The alloy is still above its demagnetising temperature, so the magnet cannot hold it until it cools down.')
    },
    {
      id: 'd4', game: 'clue', kind: 'earlyRaw', answer: 1,
      tag: q('nhảy sớm, gạo còn sống', 'early click, raw rice'),
      resTag: q('B. quên đong đủ nước', 'B. too little water'),
      ask: q('Mới bật được vài phút mà nút đã nhảy sang Giữ ấm, mở nắp thấy gạo còn sống và khô. Do đâu?',
        'Only minutes after starting, the switch clicks to Keep Warm and the rice is dry and raw. What likely happened?'),
      opts: [
        q('A. Mâm nhiệt quá khoẻ nên đã nấu chín cơm nhanh gấp nhiều lần', 'A. The heater was so strong that it finished cooking super fast'),
        q('B. Quên đong đủ nước nên đáy nồi nhanh khô và nóng vọt rất sớm', 'B. Too little water was added, so the bottom dried and jumped early'),
        q('C. Hơi nước chưa kịp bay lên để giữ chiếc cần gạt ở nấc Nấu', 'C. Steam had not risen yet to hold the lever down on Cook')
      ],
      why: q('Ít nước làm đáy nồi khô và nóng vọt ngay từ sớm, khiến nút bật sang Giữ ấm dù gạo chưa kịp chín.',
        'Too little water makes the bottom dry and overheat early, tripping the switch before the rice can cook.')
    },
    {
      id: 'd5', game: 'clue', kind: 'scorchLate', answer: 1,
      tag: q('cháy đáy, nút nhảy trễ', 'scorched, late click'),
      resTag: q('B. vướng hạt gạo ở đáy', 'B. grain under the pot'),
      ask: q('Cơm ở đáy nồi bị vàng cháy mà nút lại nhảy rất trễ. Dấu này hay gặp khi nào?',
        'Rice at the bottom turns scorched while the switch clicks late. When does this commonly happen?'),
      opts: [
        q('A. Đổ quá nhiều nước làm nồi nấu quá lâu nên đáy nồi tự cháy', 'A. Adding too much water makes cooking so long that it scorches'),
        q('B. Đáy nồi vướng hạt gạo khiến nút tròn không áp sát để đo đúng', 'B. A rice grain under the pot stops the button sitting flush'),
        q('C. Lò xo dưới nút quá yếu nên lần nấu nào cũng làm cháy đáy', 'C. The spring under the button is too weak and always scorches rice')
      ],
      why: q('Hạt gạo kẹt giữa mâm và lòng nồi làm nút tròn không áp sát nên nóng chậm hơn đáy nồi, dẫn tới nhảy trễ và cháy đáy.',
        'A grain trapped underneath keeps the button from sitting flush, so it heats slower than the pot and trips late.')
    },
    {
      id: 'd6', game: 'clue', kind: 'keepWarm', answer: 2,
      tag: q('vài giờ cơm vẫn ấm', 'still warm hours later'),
      resTag: q('C. Giữ ấm cấp nhiệt nhỏ', 'C. low Keep Warm heat'),
      ask: q('Nút đã bật sang Giữ ấm vài giờ mà cơm trong nồi vẫn còn âm ấm, không bị cháy đáy. Vì sao?',
        'Hours after switching to Keep Warm, the rice is still gently warm without scorching. Why?'),
      opts: [
        q('A. Nồi đã ngắt hoàn toàn điện, chỉ nhờ vỏ kín nên giữ nóng mãi', 'A. Power is fully off; the sealed shell alone keeps it warm forever'),
        q('B. Mâm nhiệt vẫn cấp nhiệt mạnh y như lúc nấu nhưng có quạt làm nguội', 'B. The plate runs at full cooking power while a fan cools it'),
        q('C. Nấc Giữ ấm cấp một lượng nhiệt nhỏ vừa đủ giữ cơm âm ấm', 'C. Keep Warm supplies a small amount of heat just to keep rice warm')
      ],
      why: q('Ở nấc Giữ ấm, nồi chuyển sang cấp lượng nhiệt nhỏ để bù nhiệt thất thoát, giữ cơm ấm mà không làm cháy.',
        'On Keep Warm, the cooker supplies low heat to offset heat loss, keeping rice warm without scorching.')
    }
  ];

  var GAMES = [
    {
      id: 'timing', task: 'p8rc-t1',
      name: q('Nút nhảy muộn hơn hay sớm hơn?', 'Will the switch click later or sooner?'),
      rule: q('So với lần nấu chuẩn (cùng gạo, cùng nước, cùng nồi). Mỗi ca giả sử đổi đúng một thứ. Con đoán nút nhảy muộn hơn, vẫn thế hay sớm hơn.',
        'Compare with a standard batch (same rice, water and cooker). Each made-up case changes one thing. Guess if the switch clicks later, at the same time, or sooner.'),
      cases: TIMING
    },
    {
      id: 'clue', task: 'p8rc-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Nhìn dấu hiệu trên hình nồi cơm điện cơ, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue on the rice cooker picture and pick the best choice A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function timeIndicator(ans) {
    /* Reference tick in the middle (x = 346).
     * 0 (later) -> right (370, RED), 1 (same) -> middle (346, BLUE), 2 (sooner) -> left (322, GREEN). */
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var px = ans === 0 ? 370 : ans === 1 ? 346 : 322;
    var s = rect(308, 66, 76, 54, '#ffffff', '#64748b', 2, 10) +
      path('M318,93 H374', GREY, 4, ' stroke-linecap="round"') +
      path('M346,79 V107', '#94a3b8', 2.2, ' stroke-dasharray="3 3"');
    if (ans === 0) s += KL.svg.arrow(348, 93, 366, 93, RED, 3.5);
    if (ans === 2) s += KL.svg.arrow(344, 93, 326, 93, GREEN, 3.5);
    s += dot(px, 93, 7, col, INK, ' class="timedot" data-x="' + px + '"');
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'timing') {
      var opts = {
        w: 136, h: 86, cutaway: true, riceFrac: 0.3, waterFrac: 0.34,
        hotPlate: true, lever: 'cook'
      };
      if (c.kind === 'moreWater') opts.waterFrac = 0.56;
      if (c.kind === 'lessWater') opts.waterFrac = 0.14;
      if (c.kind === 'strongHeater') opts.strongHeat = true;
      if (c.kind === 'redShell') opts.shell = SHELL_RED;
      if (c.kind === 'stoneTable') opts.table = 'stone';
      if (c.kind === 'coldWater') opts.coldWater = true;

      s += cooker(154, 174, opts);
      /* Extra visual cue for cold water: thermometer with low blue column beside cooker */
      if (c.kind === 'coldWater') {
        s += thermometer(258, 92, 74, 0.22, BLUE);
      }
      if (c.kind === 'strongHeater') {
        s += KL.svg.arrow(120, 186, 120, 166, RED, 4) +
          KL.svg.arrow(154, 186, 154, 166, RED, 4) +
          KL.svg.arrow(188, 186, 188, 166, RED, 4);
      }

      if (!done) {
        s += KL.svg.t(348, 106, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + timeIndicator(c.answer) + '</g>';
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += KL.svg.t(200, 220, TIME_OPTS[c.answer].vi, TIME_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue (all drawings stay inside x = 24..286, y = 36..190) */
    if (c.kind === 'steamNotClicked') {
      s += cooker(154, 176, { w: 136, h: 86, lever: 'cook', steamCount: 3, steamH: 34 });
    } else if (c.kind === 'clickWarm') {
      s += cooker(154, 176, { w: 136, h: 86, lever: 'warm', steamCount: 1, steamH: 18 });
      s += KL.svg.arrow(248, 146, 248, 114, AMBER, 4);
    } else if (c.kind === 'repressFail') {
      s += cooker(154, 176, { w: 136, h: 86, lever: 'warm', hotPlate: true });
      s += KL.svg.arrow(248, 120, 248, 148, LINE, 4) +
        KL.svg.arrow(266, 148, 266, 116, RED, 4);
    } else if (c.kind === 'earlyRaw') {
      s += cooker(154, 176, { w: 136, h: 86, cutaway: true, riceFrac: 0.3, waterFrac: 0, hotPlate: true, lever: 'warm', lidOpen: true });
    } else if (c.kind === 'scorchLate') {
      s += cooker(154, 176, { w: 136, h: 86, cutaway: true, riceFrac: 0.34, waterFrac: 0, hotPlate: true, scorch: true, grain: true, lever: 'warm' });
    } else {
      s += cooker(154, 176, { w: 136, h: 86, cutaway: true, riceFrac: 0.42, waterFrac: 0, hotPlate: false, lever: 'warm', steamCount: 2, steamH: 18 });
      s += thermometer(258, 94, 74, 0.52, AMBER);
    }

    if (!done) {
      s += KL.svg.t(346, 104, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(308, 58, 74, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(345, 100, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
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
    KL.ui.addStyle('p8-rice-cooker-w', '.p8rc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8rc .wk-seg{flex-wrap:wrap}.p8rc .wk-seg button{min-height:46px;min-width:48px}.p8rc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8rc'), redraw = [];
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
      alt: q('Hình nồi cơm điện cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Rice cooker picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, TIMING: TIMING, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      spring: spring, steam: steam, thermometer: thermometer,
      cooker: cooker, thermostat: thermostat
    }
  };
  KL.registerWidget('p8-rice-cooker/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
