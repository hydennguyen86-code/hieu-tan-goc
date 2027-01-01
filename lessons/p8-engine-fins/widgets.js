/* Widget: p8-engine-fins/lab — Hai trò chơi dự đoán trước về chùm lá nhôm làm mát máy xe số */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', BLUE = '#2563eb', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    ENG = '#334155', ENG_S = '#0f172a', FIN = '#cbd5e1', FIN_S = '#64748b',
    FIRE = '#f97316', HOT = '#fb923c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|phút|lần|câu|lá)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|min|times?|cases?|fins?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.5); }

  /* Vẽ khối máy xe (xám đậm), chùm lá nhôm hai bên (xám sáng) và đốm lửa cam ở giữa */
  function engineFins(cx, cy, bodyW, bodyH, finCount, finLen, withFlame) {
    var x0 = cx - bodyW / 2, y0 = cy - bodyH / 2, s = '';
    if (finCount > 0) {
      var step = finCount > 1 ? (bodyH - 12) / (finCount - 1) : 0;
      for (var i = 0; i < finCount; i++) {
        var fy = Math.round(y0 + 6 + i * step);
        s += rect(x0 - finLen, fy - 3, finLen + 2, 6, FIN, FIN_S, 1.4, 2);
        s += rect(x0 + bodyW - 2, fy - 3, finLen + 2, 6, FIN, FIN_S, 1.4, 2);
      }
    }
    s += rect(x0, y0, bodyW, bodyH, ENG, ENG_S, 2.2, 6);
    if (withFlame !== false) {
      s += path('M' + cx + ',' + (cy - 14) + ' Q' + (cx + 12) + ',' + (cy + 2) + ' ' + cx + ',' + (cy + 14) +
        ' Q' + (cx - 12) + ',' + (cy + 2) + ' ' + cx + ',' + (cy - 14) + ' Z', '#c2410c', 1.6, FIRE);
    }
    return s;
  }

  function heatArrows(cx, cy, span) {
    return go(cx - 10, cy, cx - span, cy, RED, 3) + go(cx + 10, cy, cx + span, cy, RED, 3);
  }

  function windCool(x, y, len) {
    return go(x, y - 14, x + len, y - 14, BLUE, 3) + go(x, y + 14, x + len, y + 14, BLUE, 3);
  }

  function airHot(x, y, len) {
    return go(x, y - 14, x + len, y - 14, HOT, 3) + go(x, y + 14, x + len, y + 14, HOT, 3);
  }

  var DRAW = {
    path: path, rect: rect, circle: circle, engineFins: engineFins,
    heatArrows: heatArrows, windCool: windCool, airHot: airHot
  };

  /* Trò 1: Máy nóng hơn hay mát hơn? Xe mẫu giả sử: chạy 30 phút vỏ máy 100 °C.
   * 0 = mát hơn 100 °C, 1 = gần như vẫn thế, 2 = nóng hơn 100 °C.
   * Dãy đúng: [1, 0, 0, 2, 2, 1] */
  var TEMP_CASES = [
    {
      name: q('Đổi màu yên xe', 'New seat colour'),
      note: q('Xe mẫu chạy 30 phút thì vỏ máy 100 °C. Bọc lại yên màu khác.', 'Sample bike runs 30 min at 100 °C. Re-cover the seat in a new colour.'),
      ans: 1, shortVi: '~100 °C', shortEn: '~100 °C', color: BLUE,
      res: q('Vỏ máy giả sử ~100 °C: màu yên xe không đổi lá nhôm hay gió quanh máy.', 'Supposed ~100 °C: seat colour does not change the fins or airflow.'),
      draw: function () {
        return engineFins(104, 88, 34, 62, 5, 18, true) +
          rect(70, 26, 68, 16, '#9333ea', '#581c87', 1.8, 6);
      }
    },
    {
      name: q('Trời mát hơn 10 °C', 'Air 10 °C cooler'),
      note: q('Chạy đúng quãng đường ấy vào bữa trời mát hơn 10 °C.', 'Ride the same route on a day with air 10 °C cooler.'),
      ans: 0, shortVi: '~91 °C', shortEn: '~91 °C', color: GREEN,
      res: q('Vỏ máy giả sử ~91 °C: không khí mát hơn lấy nhiệt từ lá nhôm nhanh hơn.', 'Supposed ~91 °C: cooler air carries heat away from the fins faster.'),
      draw: function () {
        return engineFins(118, 84, 34, 64, 5, 18, true) + windCool(26, 84, 36);
      }
    },
    {
      name: q('Thêm nhiều lá nhôm', 'More metal fins'),
      note: q('Đúc vỏ máy có nhiều lá nhôm hơn, diện tích chạm gió rộng hơn.', 'Cast the casing with more metal fins for a wider air-contact area.'),
      ans: 0, shortVi: '~86 °C', shortEn: '~86 °C', color: GREEN,
      res: q('Vỏ máy giả sử ~86 °C: nhiều lá hơn giúp không khí lấy nhiệt nhanh hơn.', 'Supposed ~86 °C: extra fins give air more area to carry heat away.'),
      draw: function () {
        return engineFins(104, 84, 32, 76, 8, 22, true);
      }
    },
    {
      name: q('Chỉ còn nửa số lá', 'Only half the fins'),
      note: q('Vỏ máy chỉ đúc còn một nửa số lá nhôm so với xe mẫu.', 'Engine casing cast with only half as many metal fins as the sample.'),
      ans: 2, shortVi: '~124 °C', shortEn: '~124 °C', color: RED,
      res: q('Vỏ máy giả sử ~124 °C: ít lá nên diện tích chạm gió hẹp, nhiệt thoát chậm.', 'Supposed ~124 °C: fewer fins leave less air contact so heat escapes slowly.'),
      draw: function () {
        return engineFins(104, 84, 34, 64, 2, 16, true);
      }
    },
    {
      name: q('Chở nặng leo dốc dài', 'Heavy load uphill'),
      note: q('Chở nặng leo dốc dài nên xăng cháy nhiều hơn mỗi phút.', 'Carry a heavy load up a long hill, burning more fuel each minute.'),
      ans: 2, shortVi: '~120 °C', shortEn: '~120 °C', color: RED,
      res: q('Vỏ máy giả sử ~120 °C: xăng cháy nhiều toả thêm nhiệt trong khối máy.', 'Supposed ~120 °C: burning more fuel releases extra heat inside the engine.'),
      draw: function () {
        return path('M28,128 L178,70', SLATE, 3) + engineFins(104, 72, 34, 54, 5, 16, true);
      }
    },
    {
      name: q('Thay cặp kiếng chiếu hậu', 'Swap rear mirrors'),
      note: q('Thay cặp kiếng chiếu hậu trên tay lái, giữ nguyên máy và đường chạy.', 'Swap the handlebar mirrors while keeping engine and route unchanged.'),
      ans: 1, shortVi: '~100 °C', shortEn: '~100 °C', color: BLUE,
      res: q('Vỏ máy giả sử ~100 °C: kiếng ở tay lái không đụng tới việc thoát nhiệt của máy.', 'Supposed ~100 °C: handlebar mirrors do not affect engine heat loss.'),
      draw: function () {
        return engineFins(104, 92, 34, 58, 5, 16, true) +
          circle(66, 36, 12, '#e2e8f0', LINE, 1.8) + circle(142, 36, 12, '#e2e8f0', LINE, 1.8);
      }
    }
  ];

  /* Trò 2: Thứ nào lo việc này? 0 = Lá nhôm, 1 = Gió, 2 = Xăng cháy.
   * Dãy đúng: [0, 2, 2, 1, 1, 0] */
  var PART_CASES = [
    {
      name: q('Thêm chỗ chạm khí', 'More air contact'),
      note: q('Thứ nào làm tăng diện tích tiếp xúc với không khí quanh máy?', 'Which part widens the surface area touching outside air?'),
      ans: 0, shortVi: 'Lá nhôm', shortEn: 'Metal fins', color: BLUE,
      res: q('Chùm lá nhôm mỏng mở rộng diện tích tiếp xúc gấp nhiều lần vỏ trơn.', 'Thin metal fins multiply the surface area touching the air.'),
      draw: function () { return engineFins(104, 84, 32, 72, 7, 22, false); }
    },
    {
      name: q('Sinh nhiệt trong máy', 'Heat inside engine'),
      note: q('Thứ nào sinh ra phần lớn nhiệt bên trong khối máy xe số?', 'What produces most of the heat inside the motorbike engine?'),
      ans: 2, shortVi: 'Xăng cháy', shortEn: 'Fuel burn', color: AMBER,
      res: q('Xăng cháy trong máy toả ra nhiệt lượng rất lớn.', 'Burning fuel inside the engine releases large amounts of heat.'),
      draw: function () { return engineFins(104, 84, 40, 66, 4, 14, true); }
    },
    {
      name: q('Đẩy xe chạy đi', 'Drives bike ahead'),
      note: q('Thứ nào cung cấp năng lượng đẩy chiếc xe chạy trên đường?', 'What supplies the energy that drives the motorbike forward?'),
      ans: 2, shortVi: 'Xăng cháy', shortEn: 'Fuel burn', color: AMBER,
      res: q('Một phần năng lượng từ xăng cháy đẩy xe chạy trên đường.', 'Part of the energy from burning fuel drives the bike forward.'),
      draw: function () {
        return engineFins(92, 84, 36, 60, 4, 14, true) + go(136, 84, 178, 84, GREEN, 4);
      }
    },
    {
      name: q('Cuốn khí nóng đi', 'Sweeps hot air'),
      note: q('Thứ nào cuốn lớp không khí đã nóng lên rời khỏi các khe lá?', 'What sweeps warmed air away from the gaps between fins?'),
      ans: 1, shortVi: 'Gió', shortEn: 'Wind', color: GREEN,
      res: q('Luồng gió lùa qua khe cuốn khí nóng đi theo đối lưu.', 'Airflow sweeps heated air out of the fin gaps by convection.'),
      draw: function () {
        return engineFins(82, 84, 30, 62, 5, 14, false) + airHot(124, 84, 46);
      }
    },
    {
      name: q('Đem khí mát tới', 'Brings cool air'),
      note: q('Thứ nào liên tục đưa lớp không khí mát tràn vào chạm mặt lá?', 'What keeps bringing fresh cool air against the fin surfaces?'),
      ans: 1, shortVi: 'Gió', shortEn: 'Wind', color: GREEN,
      res: q('Gió đưa không khí mát tràn vô thế chỗ lớp khí nóng vừa bay đi.', 'Wind brings fresh cool air in to replace warmed air.'),
      draw: function () {
        return windCool(26, 84, 44) + engineFins(126, 84, 30, 62, 5, 14, false);
      }
    },
    {
      name: q('Dẫn nhiệt ra ngoài', 'Conducts heat out'),
      note: q('Thứ nào dẫn nhiệt từ thành máy kim loại ra tới mép ngoài?', 'Which part conducts heat from the engine wall out to its edges?'),
      ans: 0, shortVi: 'Lá nhôm', shortEn: 'Metal fins', color: BLUE,
      res: q('Nhôm dẫn nhiệt tốt, đưa nhiệt từ thành máy ra khắp các lá mỏng.', 'Aluminium conducts heat well from the casing out along each fin.'),
      draw: function () {
        return engineFins(104, 84, 34, 64, 5, 20, true) + heatArrows(104, 84, 42);
      }
    }
  ];

  var TEMP_PICKS = [
    q('Mát hơn 100 °C', 'Cooler than 100 °C'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nóng hơn 100 °C', 'Hotter than 100 °C')
  ];
  var PART_PICKS = [
    q('Lá nhôm', 'Metal fins'),
    q('Gió', 'Wind'),
    q('Xăng cháy', 'Burning fuel')
  ];

  function drawState(mode, idx, revealed, isRight) {
    var list = mode === 'temp' ? TEMP_CASES : PART_CASES;
    var c = list[idx];
    var left = rect(14, 16, 178, 136, '#f8fafc', LINE, 2, 10) + c.draw();
    var right;
    if (!revealed) {
      right = rect(206, 22, 174, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
        same(293, 96, '?', RED, 40);
    } else {
      right = rect(206, 22, 174, 62, '#ffffff', c.color, 2.5, 10) +
        lab(293, 44, c.shortVi, c.shortEn, c.color, 22) +
        rect(206, 94, 174, 52, isRight ? '#f0fdf4' : '#fef2f2', isRight ? GREEN : RED, 2, 10) +
        lab(293, 114, isRight ? 'Đúng rồi' : 'Chưa đúng', isRight ? 'Correct' : 'Not yet', isRight ? GREEN : RED, 22);
    }
    return card(left + right, 168);
  }

  var MODEL = {
    need: 4,
    tempCases: TEMP_CASES,
    partCases: PART_CASES,
    tempPicks: TEMP_PICKS,
    partPicks: PART_PICKS,
    drawState: drawState,
    draw: DRAW
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'temp', idx = 0;
    var lock = { temp: {}, part: {} };
    var hit = { temp: {}, part: {} };
    var picked = { temp: {}, part: {} };
    var done = { temp: false, part: false };

    function countHits(m) { return Object.keys(hit[m]).length; }
    function countLocked(m) { return Object.keys(lock[m]).length; }
    function reopenIfNeeded(m) {
      if (countLocked(m) >= 6 && countHits(m) < MODEL.need) {
        for (var i = 0; i < 6; i++) {
          if (!hit[m][i]) { delete lock[m][i]; delete picked[m][i]; }
        }
      }
    }

    function render() {
      clear(container);
      var list = mode === 'temp' ? TEMP_CASES : PART_CASES;
      var picks = mode === 'temp' ? TEMP_PICKS : PART_PICKS;
      var c = list[idx];
      var revealed = picked[mode][idx] !== undefined;
      var isRight = revealed && picked[mode][idx] === c.ans;

      var modeRow = h('div.wk-seg', { 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'temp', 'data-value': '0',
          'aria-pressed': String(mode === 'temp'),
          onclick: function () { mode = 'temp'; idx = 0; render(); }
        }, [bi(q('1. Nóng hơn hay mát hơn?', '1. Hotter or cooler?'))]),
        h('button', {
          type: 'button', 'data-mode': 'part', 'data-value': '1',
          'aria-pressed': String(mode === 'part'),
          onclick: function () { mode = 'part'; idx = 0; render(); }
        }, [bi(q('2. Thứ nào lo việc này?', '2. Which one does this?'))])
      ]);

      var caseRow = h('div.wk-seg', { 'data-role': 'case' }, list.map(function (it, i) {
        var mark = hit[mode][i] ? ' ✓' : (lock[mode][i] ? ' ·' : '');
        return h('button', {
          type: 'button', 'data-case': String(i), 'data-value': String(i),
          'aria-pressed': String(i === idx),
          onclick: function () { idx = i; render(); }
        }, [bi(q((i + 1) + '. ' + it.name.vi + mark, (i + 1) + '. ' + it.name.en + mark))]);
      }));

      var pic = h('div', { 'data-role': 'picture' });
      pic.innerHTML = drawState(mode, idx, revealed, isRight);

      var pickRow = h('div.wk-seg', { 'data-role': 'pick' }, picks.map(function (p, i) {
        return h('button', {
          type: 'button', 'data-pick': String(i), 'data-value': String(i),
          'aria-pressed': String(picked[mode][idx] === i),
          onclick: function () {
            var k = idx;
            var wasLocked = !!lock[mode][k];
            picked[mode][k] = i;
            if (!wasLocked) {
              lock[mode][k] = true;
              if (i === c.ans) hit[mode][k] = true;
              if (countHits(mode) >= MODEL.need && !done[mode]) {
                done[mode] = true;
                var tid = mode === 'temp' ? 'p8tn-t1' : 'p8tn-t2';
                if (ctx && ctx.done) ctx.done(tid);
                else if (ctx && ctx.completeTask) ctx.completeTask(tid);
              }
              reopenIfNeeded(mode);
            }
            render();
          }
        }, [bi(p)]);
      }));

      var scoreVi = 'Lần đầu trúng: ' + countHits(mode) + '/' + MODEL.need + '. ';
      var scoreEn = 'First-try hits: ' + countHits(mode) + '/' + MODEL.need + '. ';
      var msgText = revealed
        ? q(scoreVi + c.res.vi, scoreEn + c.res.en)
        : q(scoreVi + c.note.vi, scoreEn + c.note.en);
      var msg = h('div.wk-msg', { 'data-role': 'msg' }, [bi(msgText)]);

      container.appendChild(modeRow);
      container.appendChild(caseRow);
      container.appendChild(pic);
      container.appendChild(pickRow);
      container.appendChild(msg);
    }

    render();
  }

  mount.model = MODEL;
  KL.registerWidget('p8-engine-fins/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
