/* Widget: c8-hydroponic-ab/lab — Hai trò chơi dự đoán trước về phân thuỷ canh chai A và chai B */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', BLUE = '#2563eb', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    BOT_A = '#ea580c', BOT_B = '#7c3aed', SOL = '#dbeafe',
    LEAF = '#16a34a', ROOT = '#fef3c7', TROUGH = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|ml|lít|L|°C|phút|tuần|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|ml|L|°C|min|weeks?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Vẽ chai A (viền cam) hoặc chai B (viền tím), nhãn A/B đặt gọn dưới đáy chai */
  function bottle(x, y, w, h, letter, color, fillRatio) {
    var bodyH = h - 26;
    var neckW = Math.round(w * 0.44), neckX = x + Math.round((w - neckW) / 2);
    var liqH = Math.round((bodyH - 14) * (fillRatio || 0.72));
    var liqY = y + bodyH - liqH - 2;
    var x1 = x + 2, x2 = x + w - 2, y2 = y + bodyH - 2;
    return rect(neckX, y, neckW, 10, '#f8fafc', color, 2, 3) +
      rect(x, y + 10, w, bodyH - 10, '#ffffff', color, 2.2, 7) +
      path('M' + x1 + ',' + liqY + ' H' + x2 + ' V' + y2 + ' H' + x1 + ' Z', 'none', 0, SOL) +
      same(x + w / 2, y + h - 4, letter, color, 22);
  }

  /* Vẽ cốc dung dịch có hoặc không có cặn trắng ở đáy */
  function beaker(x, y, w, h, pptHeight) {
    var s = rect(x, y + 14, w, h - 14, SOL, null, 0, 4);
    if (pptHeight > 0) {
      s += rect(x + 2, y + h - pptHeight - 2, w - 4, pptHeight, '#ffffff', SLATE, 1.5, 4);
    }
    s += rect(x, y, w, h, 'none', LINE, 2.2, 6);
    return s;
  }

  /* Vẽ rau xà lách (lá xanh, rễ trắng ngà) trên máng xám */
  function hydroPlant(cx, troughY) {
    return rect(cx - 46, troughY, 92, 32, SOL, TROUGH, 2.2, 6) +
      path('M' + (cx - 10) + ',' + troughY + ' Q' + (cx - 14) + ',' + (troughY + 14) + ' ' + (cx - 8) + ',' + (troughY + 24), '#cbd5e1', 2) +
      path('M' + cx + ',' + troughY + ' V' + (troughY + 26), '#cbd5e1', 2) +
      path('M' + (cx + 10) + ',' + troughY + ' Q' + (cx + 14) + ',' + (troughY + 14) + ' ' + (cx + 8) + ',' + (troughY + 24), '#cbd5e1', 2) +
      circle(cx - 14, troughY - 12, 12, LEAF, GREEN, 1.5) +
      circle(cx + 14, troughY - 12, 12, LEAF, GREEN, 1.5) +
      circle(cx, troughY - 18, 14, '#22c55e', GREEN, 1.5);
  }

  var DRAW = {
    path: path, rect: rect, circle: circle, bottle: bottle, beaker: beaker, hydroPlant: hydroPlant
  };

  /* Trò 1: Cặn nhiều hay ít? Mẻ mẫu giả sử: rót thẳng A vô B, lọc ra 14 g cặn khô.
   * 0 = ít hơn 14 g, 1 = gần như vẫn thế, 2 = nhiều hơn 14 g.
   * Dãy đúng: [1, 0, 0, 2, 2, 1] */
  var PPT_CASES = [
    {
      name: q('Dán nhãn chai mới', 'New bottle label'),
      note: q('Mẻ mẫu rót thẳng A vô B tạo 14 g cặn. Chỉ đổi tờ nhãn ngoài chai.', 'Sample direct A+B mix gives 14 g sediment. Only swap the outer paper label.'),
      ans: 1, shortVi: '~14 g', shortEn: '~14 g', color: BLUE,
      res: q('Giả sử vẫn ~14 g: tờ nhãn bên ngoài không đổi lượng hai muối trong chai.', 'Supposed ~14 g: a new outer label does not change the salts inside.'),
      draw: function () {
        return bottle(30, 38, 44, 92, 'A', BOT_A, 0.72) +
          bottle(126, 38, 44, 92, 'B', BOT_B, 0.72) +
          rect(82, 68, 36, 22, '#fef08a', AMBER, 1.6, 4);
      }
    },
    {
      name: q('Chai A nửa lượng muối', 'Half salt in A'),
      note: q('Chai A chỉ chứa một nửa lượng calcium nitrate so với mẻ mẫu.', 'Bottle A holds only half as much calcium nitrate as the sample.'),
      ans: 0, shortVi: '~7 g', shortEn: '~7 g', color: GREEN,
      res: q('Giả sử còn ~7 g: ít calcium nitrate hơn nên cặn sinh ra ít hơn.', 'Supposed ~7 g: less calcium nitrate forms less white sediment.'),
      draw: function () {
        return bottle(36, 38, 44, 92, 'A', BOT_A, 0.36) +
          bottle(120, 38, 44, 92, 'B', BOT_B, 0.72);
      }
    },
    {
      name: q('Rót mỗi chai một nửa', 'Pour half of each'),
      note: q('Thợ chỉ rót một nửa lượng dung dịch chai A và một nửa chai B.', 'Worker pours only half as much bottle A and half as much bottle B.'),
      ans: 0, shortVi: '~7 g', shortEn: '~7 g', color: GREEN,
      res: q('Giả sử còn ~7 g: tổng hai muối giảm một nửa nên lượng cặn giảm theo.', 'Supposed ~7 g: halving both reactants cuts the sediment formed in half.'),
      draw: function () {
        return bottle(36, 38, 44, 92, 'A', BOT_A, 0.36) +
          bottle(120, 38, 44, 92, 'B', BOT_B, 0.36);
      }
    },
    {
      name: q('Rót gấp đôi cả hai', 'Double both pours'),
      note: q('Thợ rót gấp đôi lượng dung dịch ở cả chai A lẫn chai B.', 'Worker pours twice as much solution from both bottle A and bottle B.'),
      ans: 2, shortVi: '~28 g', shortEn: '~28 g', color: RED,
      res: q('Giả sử tới ~28 g: tăng gấp đôi cả hai chất phản ứng làm cặn nhiều lên.', 'Supposed ~28 g: doubling both reactants produces roughly twice the sediment.'),
      draw: function () {
        return bottle(24, 30, 52, 102, 'A', BOT_A, 0.85) +
          bottle(124, 30, 52, 102, 'B', BOT_B, 0.85);
      }
    },
    {
      name: q('Cả hai đặc gấp rưỡi', 'Both 1.5x stronger'),
      note: q('Cùng thể tích rót nhưng cả chai A và chai B đều đặc gấp rưỡi.', 'Same volume poured, but both bottle A and bottle B are 1.5 times stronger.'),
      ans: 2, shortVi: '~21 g', shortEn: '~21 g', color: RED,
      res: q('Giả sử tới ~21 g: nồng độ cao hơn nghĩa là nhiều muối gặp nhau hơn.', 'Supposed ~21 g: higher strength means more dissolved salts react together.'),
      draw: function () {
        return bottle(36, 38, 44, 92, 'A', BOT_A, 0.88) +
          bottle(120, 38, 44, 92, 'B', BOT_B, 0.88);
      }
    },
    {
      name: q('Đổi cây đũa khuấy', 'Swap stirring rod'),
      note: q('Rót y như mẻ mẫu nhưng đổi từ đũa thuỷ tinh sang đũa nhựa sạch.', 'Pour the same sample amounts, just swapping a glass rod for a clean plastic one.'),
      ans: 1, shortVi: '~14 g', shortEn: '~14 g', color: BLUE,
      res: q('Giả sử vẫn ~14 g: đổi cây đũa sạch không đổi lượng hai muối phản ứng.', 'Supposed ~14 g: swapping a clean rod does not change how much salt reacts.'),
      draw: function () {
        return beaker(54, 46, 98, 86, 0) + path('M132,26 L92,118', SLATE, 3.5);
      }
    }
  ];

  /* Trò 2: Muối nào đây? 0 = Calcium nitrate, 1 = Magnesium sulfate, 2 = Calcium sulfate.
   * Dãy đúng: [0, 2, 2, 1, 1, 0] */
  var SALT_CASES = [
    {
      name: q('Nằm sẵn ở chai A', 'Inside bottle A'),
      note: q('Muối nào nằm sẵn trong chai phân thuỷ canh A?', 'Which salt is stored inside hydroponic bottle A?'),
      ans: 0, shortVi: 'Ca(NO₃)₂', shortEn: 'Ca(NO₃)₂', color: BOT_A,
      res: q('Chai A chứa calcium nitrate, công thức Ca(NO₃)₂.', 'Bottle A holds calcium nitrate, formula Ca(NO₃)₂.'),
      draw: function () { return bottle(78, 30, 50, 102, 'A', BOT_A, 0.76); }
    },
    {
      name: q('Lớp cặn trắng đáy', 'White bottom crust'),
      note: q('Khi rót thẳng chai A vô chai B, lớp cặn trắng lắng xuống là muối nào?', 'When A is poured straight into B, which salt forms the white bottom crust?'),
      ans: 2, shortVi: 'CaSO₄', shortEn: 'CaSO₄', color: SLATE,
      res: q('Calcium sulfate (CaSO₄) tạo thành lớp cặn trắng lắng dưới đáy.', 'Calcium sulfate (CaSO₄) settles as the white bottom sediment.'),
      draw: function () { return beaker(56, 40, 94, 92, 24); }
    },
    {
      name: q('Muối ít tan nhất', 'Least soluble salt'),
      note: q('Trong ba muối này, muối nào ít tan trong nước nên dễ kết tủa?', 'Among these three salts, which dissolves poorly in water and precipitates?'),
      ans: 2, shortVi: 'CaSO₄', shortEn: 'CaSO₄', color: SLATE,
      res: q('Calcium sulfate ít tan trong nước nên dễ tách ra thành cặn.', 'Calcium sulfate is sparingly soluble, so it separates out as sediment.'),
      draw: function () { return beaker(56, 40, 94, 92, 18); }
    },
    {
      name: q('Nằm sẵn ở chai B', 'Inside bottle B'),
      note: q('Muối nào nằm sẵn trong chai phân thuỷ canh B?', 'Which salt is stored inside hydroponic bottle B?'),
      ans: 1, shortVi: 'MgSO₄', shortEn: 'MgSO₄', color: BOT_B,
      res: q('Chai B chứa magnesium sulfate, công thức MgSO₄.', 'Bottle B holds magnesium sulfate, formula MgSO₄.'),
      draw: function () { return bottle(78, 30, 50, 102, 'B', BOT_B, 0.76); }
    },
    {
      name: q('Cho rau magnesium', 'Gives magnesium'),
      note: q('Muối nào trong bộ phân cung cấp nguyên tố magnesium cho rau?', 'Which salt in the pair supplies magnesium for the lettuce?'),
      ans: 1, shortVi: 'MgSO₄', shortEn: 'MgSO₄', color: BOT_B,
      res: q('Magnesium sulfate (MgSO₄) cung cấp magnesium cho cây rau.', 'Magnesium sulfate (MgSO₄) supplies magnesium to the plants.'),
      draw: function () { return hydroPlant(103, 94); }
    },
    {
      name: q('Cho rau nguồn đạm', 'Gives nitrogen'),
      note: q('Trong ba muối này, muối nào cung cấp nguồn đạm (nitrate) cho rau?', 'Among these three salts, which supplies nitrogen (nitrate) for the lettuce?'),
      ans: 0, shortVi: 'Ca(NO₃)₂', shortEn: 'Ca(NO₃)₂', color: BOT_A,
      res: q('Calcium nitrate Ca(NO₃)₂ vừa cho calcium vừa cho nguồn đạm.', 'Calcium nitrate Ca(NO₃)₂ supplies both calcium and nitrogen.'),
      draw: function () { return hydroPlant(103, 94); }
    }
  ];

  var PPT_PICKS = [
    q('Ít hơn 14 g', 'Less than 14 g'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 14 g', 'More than 14 g')
  ];
  var SALT_PICKS = [
    q('Calcium nitrate', 'Calcium nitrate'),
    q('Magnesium sulfate', 'Magnesium sulfate'),
    q('Calcium sulfate', 'Calcium sulfate')
  ];

  function drawState(mode, idx, revealed, isRight) {
    var list = mode === 'ppt' ? PPT_CASES : SALT_CASES;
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
    pptCases: PPT_CASES,
    saltCases: SALT_CASES,
    pptPicks: PPT_PICKS,
    saltPicks: SALT_PICKS,
    drawState: drawState,
    draw: DRAW
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'ppt', idx = 0;
    var lock = { ppt: {}, salt: {} };
    var hit = { ppt: {}, salt: {} };
    var picked = { ppt: {}, salt: {} };
    var done = { ppt: false, salt: false };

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
      var list = mode === 'ppt' ? PPT_CASES : SALT_CASES;
      var picks = mode === 'ppt' ? PPT_PICKS : SALT_PICKS;
      var c = list[idx];
      var revealed = picked[mode][idx] !== undefined;
      var isRight = revealed && picked[mode][idx] === c.ans;

      var modeRow = h('div.wk-seg', { 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'ppt', 'data-value': '0',
          'aria-pressed': String(mode === 'ppt'),
          onclick: function () { mode = 'ppt'; idx = 0; render(); }
        }, [bi(q('1. Cặn nhiều hay ít?', '1. More or less sediment?'))]),
        h('button', {
          type: 'button', 'data-mode': 'salt', 'data-value': '1',
          'aria-pressed': String(mode === 'salt'),
          onclick: function () { mode = 'salt'; idx = 0; render(); }
        }, [bi(q('2. Muối nào đây?', '2. Which salt is this?'))])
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
                var tid = mode === 'ppt' ? 'c8tc-t1' : 'c8tc-t2';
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
  KL.registerWidget('c8-hydroponic-ab/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
