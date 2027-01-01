/* Widget: b8-winged-fruit/lab — Hai trò chơi dự đoán trước về trái dầu hai cánh */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', BLUE = '#2563eb', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    TRUNK = '#92400e', LEAF = '#16a34a', NUT = '#78350f', WING = '#ea580c',
    SOIL = '#713f12', SUN = '#eab308';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|kg|giờ|ngày|lần|lượt|trái|cây|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|kg|h|days?|times?|trials?|fruits?|trees?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Vẽ cây dầu: thân nâu cao thẳng, tán xanh lá nhỏ trên ngọn */
  function tallTree(x, baseY, h) {
    var topY = baseY - h;
    return rect(x - 6, topY + 18, 12, h - 18, TRUNK, '#713f12', 1.6, 2) +
      circle(x, topY + 14, 18, LEAF, '#15803d', 1.6) +
      circle(x - 14, topY + 20, 12, LEAF, '#15803d', 1.4) +
      circle(x + 14, topY + 20, 12, LEAF, '#15803d', 1.4);
  }

  /* Vẽ trái dầu: hạt tròn nâu + hai cánh dài cam đỏ chụm phía trên + nét cong xoay xám */
  function wingedFruit(cx, cy, scale, withSpin) {
    var sc = scale || 1;
    var r = Math.round(7 * sc), wl = Math.round(28 * sc), wx = Math.round(11 * sc);
    var s = path('M' + cx + ',' + (cy - r) + ' Q' + (cx - wx) + ',' + (cy - wl) + ' ' + (cx - wx - 4) + ',' + (cy - wl - 4) +
      ' Q' + (cx - 2) + ',' + (cy - wl + 4) + ' ' + cx + ',' + (cy - r) + ' Z', '#9a3412', 1.4, WING) +
      path('M' + cx + ',' + (cy - r) + ' Q' + (cx + wx) + ',' + (cy - wl) + ' ' + (cx + wx + 4) + ',' + (cy - wl - 4) +
      ' Q' + (cx + 2) + ',' + (cy - wl + 4) + ' ' + cx + ',' + (cy - r) + ' Z', '#9a3412', 1.4, WING) +
      circle(cx, cy, r, NUT, '#451a03', 1.6);
    if (withSpin) {
      s += path('M' + (cx - 16) + ',' + (cy - wl + 10) + ' Q' + cx + ',' + (cy - wl + 2) + ' ' + (cx + 16) + ',' + (cy - wl + 10), SLATE, 1.8);
    }
    return s;
  }

  function windArrows(x, y, len, count) {
    var s = '', n = count || 2;
    for (var i = 0; i < n; i++) {
      var yy = y + (i - (n - 1) / 2) * 18;
      s += go(x, yy, x + len, yy, BLUE, 3);
    }
    return s;
  }

  function sprout(x, groundY) {
    return path('M' + x + ',' + groundY + ' V' + (groundY - 14), '#15803d', 2.2) +
      path('M' + x + ',' + (groundY - 14) + ' Q' + (x - 10) + ',' + (groundY - 22) + ' ' + (x - 12) + ',' + (groundY - 14) + ' Z', '#15803d', 1.4, '#22c55e') +
      path('M' + x + ',' + (groundY - 14) + ' Q' + (x + 10) + ',' + (groundY - 22) + ' ' + (x + 12) + ',' + (groundY - 14) + ' Z', '#15803d', 1.4, '#22c55e');
  }

  function ground(x, y, w) {
    return rect(x, y, w, 14, SOIL, '#451a03', 1.4, 4);
  }

  var DRAW = {
    path: path, rect: rect, circle: circle, tallTree: tallTree,
    wingedFruit: wingedFruit, windArrows: windArrows, sprout: sprout, ground: ground
  };

  /* Trò 1: Trái rớt gần hay xa? Trái mẫu giả sử đáp xuống cách gốc 8 m.
   * 0 = gần hơn 8 m, 1 = gần như vẫn thế, 2 = xa hơn 8 m.
   * Dãy đúng: [1, 0, 0, 2, 2, 1] */
  var DIST_CASES = [
    {
      name: q('Quét vôi gốc cây', 'Whitewash trunk'),
      note: q('Trái mẫu đáp cách gốc 8 m. Người ta quét vôi trắng quanh gốc cây.', 'Sample fruit lands 8 m from trunk. Workers whitewash the lower trunk.'),
      ans: 1, shortVi: '~8 m', shortEn: '~8 m', color: BLUE,
      res: q('Giả sử vẫn ~8 m: lớp vôi dưới gốc không đổi gió hay hai cánh trái.', 'Supposed ~8 m: whitewash on the trunk does not change wind or wings.'),
      draw: function () {
        return ground(20, 128, 166) + tallTree(52, 128, 92) +
          rect(45, 102, 14, 26, '#f8fafc', SLATE, 1.4, 2) +
          wingedFruit(124, 92, 0.9, true);
      }
    },
    {
      name: q('Gió yếu hơn', 'Weaker wind'),
      note: q('Trái rời cùng cành đó nhưng lúc gió thổi yếu hơn hẳn.', 'Fruit leaves the same branch while the wind blows much more weakly.'),
      ans: 0, shortVi: '~5 m', shortEn: '~5 m', color: GREEN,
      res: q('Giả sử còn ~5 m: gió yếu đẩy trái dạt sang bên ít hơn.', 'Supposed ~5 m: weaker wind pushes the falling fruit less sideways.'),
      draw: function () {
        return ground(20, 128, 166) + tallTree(52, 128, 92) +
          windArrows(82, 66, 26, 1) + wingedFruit(118, 96, 0.9, true);
      }
    },
    {
      name: q('Rời cành thấp hơn', 'Lower branch'),
      note: q('Trái rời từ một cành thấp hơn trên thân cây trong cùng cơn gió.', 'Fruit drops from a lower branch on the tree in the same breeze.'),
      ans: 0, shortVi: '~5 m', shortEn: '~5 m', color: GREEN,
      res: q('Giả sử còn ~5 m: rơi từ chỗ thấp thì mau chạm đất, gió ít thì giờ đẩy.', 'Supposed ~5 m: dropping lower gives less fall time for wind to push it.'),
      draw: function () {
        return ground(20, 128, 166) + tallTree(52, 128, 62) +
          windArrows(82, 82, 34, 2) + wingedFruit(126, 108, 0.85, true);
      }
    },
    {
      name: q('Gió mạnh hơn', 'Stronger wind'),
      note: q('Trái rời cùng cành đó đúng lúc cơn gió ngang thổi mạnh hơn.', 'Fruit leaves the same branch right as a stronger crosswind blows.'),
      ans: 2, shortVi: '~13 m', shortEn: '~13 m', color: AMBER,
      res: q('Giả sử tới ~13 m: gió mạnh đẩy trái dạt ra xa gốc hơn.', 'Supposed ~13 m: stronger wind pushes the spinning fruit farther out.'),
      draw: function () {
        return ground(20, 128, 166) + tallTree(48, 128, 92) +
          windArrows(76, 66, 52, 3) + wingedFruit(150, 92, 0.9, true);
      }
    },
    {
      name: q('Rời cành cao hơn', 'Higher branch'),
      note: q('Trái rời từ ngọn cao hơn trên cây trong cùng cơn gió.', 'Fruit drops from a higher treetop branch in the same breeze.'),
      ans: 2, shortVi: '~11 m', shortEn: '~11 m', color: AMBER,
      res: q('Giả sử tới ~11 m: ở cao hơn nên trái rơi lâu hơn, gió đẩy đi xa hơn.', 'Supposed ~11 m: starting higher gives longer fall time for wind drift.'),
      draw: function () {
        return ground(20, 128, 166) + tallTree(48, 128, 106) +
          windArrows(76, 50, 44, 2) + wingedFruit(144, 78, 0.9, true);
      }
    },
    {
      name: q('Dời băng ghế dưới tán', 'Move park bench'),
      note: q('Người ta dời cái băng ghế đá dưới tán cây sang bên khác.', 'Workers move a stone bench under the canopy to the other side.'),
      ans: 1, shortVi: '~8 m', shortEn: '~8 m', color: BLUE,
      res: q('Giả sử vẫn ~8 m: dời băng ghế dưới đất không đổi gió hay thời gian rơi.', 'Supposed ~8 m: moving a bench on the ground does not change wind or fall time.'),
      draw: function () {
        return ground(20, 128, 166) + tallTree(52, 128, 92) +
          rect(86, 114, 34, 14, '#cbd5e1', LINE, 1.6, 2) +
          wingedFruit(138, 86, 0.9, true);
      }
    }
  ];

  /* Trò 2: Thứ nào lo việc này? 0 = Hai cánh, 1 = Hột, 2 = Gió.
   * Dãy đúng: [0, 2, 2, 1, 1, 0] */
  var PART_CASES = [
    {
      name: q('Xoay và rơi chậm', 'Spins and slows'),
      note: q('Thứ nào làm trái dầu xoay tròn và rơi chậm lại trong không khí?', 'Which part makes the fruit spin and fall more slowly in air?'),
      ans: 0, shortVi: 'Hai cánh', shortEn: 'Two wings', color: AMBER,
      res: q('Hai cánh dài xoè phía trên làm trái xoay tròn và giảm tốc độ rơi.', 'The two long top wings make the fruit spin and slow its fall.'),
      draw: function () { return wingedFruit(104, 108, 1.35, true); }
    },
    {
      name: q('Đẩy trái dạt xa', 'Pushes sideways'),
      note: q('Thứ nào đẩy trái đang rơi chậm dạt sang bên khỏi gốc cây mẹ?', 'What pushes the slowly falling fruit sideways away from the parent tree?'),
      ans: 2, shortVi: 'Gió', shortEn: 'Wind', color: BLUE,
      res: q('Gió thổi ngang đẩy trái dạt xa gốc cây mẹ trong lúc trái đang rơi.', 'Crosswind pushes the fruit away from the trunk while it falls.'),
      draw: function () { return windArrows(30, 84, 54, 3) + wingedFruit(138, 102, 1.1, true); }
    },
    {
      name: q('Nhân tố vô sinh', 'Abiotic factor'),
      note: q('Trong ba thứ dưới đây, thứ nào là nhân tố vô sinh của môi trường?', 'Among these three, which one is an abiotic factor of the environment?'),
      ans: 2, shortVi: 'Gió', shortEn: 'Wind', color: BLUE,
      res: q('Gió thuộc phần không sống của môi trường nên là nhân tố vô sinh.', 'Wind is part of the non-living environment, making it an abiotic factor.'),
      draw: function () { return windArrows(44, 84, 114, 3); }
    },
    {
      name: q('Chứa mầm cây con', 'Holds embryo'),
      note: q('Thứ nào nằm bên dưới và chứa mầm cây dầu con ở bên trong?', 'Which part sits at the bottom and holds the young tree embryo inside?'),
      ans: 1, shortVi: 'Hột', shortEn: 'Seed nut', color: GREEN,
      res: q('Bên trong phần hột tròn nặng có chứa mầm cây dầu con.', 'Inside the heavy round seed nut lies the young seedling embryo.'),
      draw: function () { return wingedFruit(104, 112, 1.3, false) + sprout(148, 126); }
    },
    {
      name: q('Nặng nên chúc xuống', 'Heavy end down'),
      note: q('Thứ nào nặng hơn nên luôn chúc xuống dưới trước khi trái rơi?', 'Which part is heavier so it always points downward as the fruit falls?'),
      ans: 1, shortVi: 'Hột', shortEn: 'Seed nut', color: GREEN,
      res: q('Hột tròn nặng hơn hai cánh nên khi rời cành nó luôn chúc xuống trước.', 'The round seed nut is heavier than the wings, so it points downward first.'),
      draw: function () { return wingedFruit(104, 96, 1.2, false) + go(104, 112, 104, 140, RED, 3); }
    },
    {
      name: q('Mọc từ đài hoa', 'Grows from calyx'),
      note: q('Thứ nào lớn lên từ phần đài của bông hoa dầu?', 'Which part grows out from the calyx of the flower?'),
      ans: 0, shortVi: 'Hai cánh', shortEn: 'Two wings', color: AMBER,
      res: q('Hai cánh dài của trái dầu lớn lên từ phần đài của bông hoa.', 'The two long wings grow out from the calyx of the flower.'),
      draw: function () { return wingedFruit(104, 114, 1.4, false); }
    }
  ];

  var DIST_PICKS = [
    q('Gần hơn 8 m', 'Closer than 8 m'),
    q('Gần như vẫn thế', 'About the same'),
    q('Xa hơn 8 m', 'Farther than 8 m')
  ];
  var PART_PICKS = [
    q('Hai cánh', 'Two wings'),
    q('Hột', 'Seed nut'),
    q('Gió', 'Wind')
  ];

  function drawState(mode, idx, revealed, isRight) {
    var list = mode === 'dist' ? DIST_CASES : PART_CASES;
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
    distCases: DIST_CASES,
    partCases: PART_CASES,
    distPicks: DIST_PICKS,
    partPicks: PART_PICKS,
    drawState: drawState,
    draw: DRAW
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'dist', idx = 0;
    var lock = { dist: {}, part: {} };
    var hit = { dist: {}, part: {} };
    var picked = { dist: {}, part: {} };
    var done = { dist: false, part: false };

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
      var list = mode === 'dist' ? DIST_CASES : PART_CASES;
      var picks = mode === 'dist' ? DIST_PICKS : PART_PICKS;
      var c = list[idx];
      var revealed = picked[mode][idx] !== undefined;
      var isRight = revealed && picked[mode][idx] === c.ans;

      var modeRow = h('div.wk-seg', { 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'dist', 'data-value': '0',
          'aria-pressed': String(mode === 'dist'),
          onclick: function () { mode = 'dist'; idx = 0; render(); }
        }, [bi(q('1. Rớt gần hay xa?', '1. Closer or farther?'))]),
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
                var tid = mode === 'dist' ? 'b8xc-t1' : 'b8xc-t2';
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
  KL.registerWidget('b8-winged-fruit/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
