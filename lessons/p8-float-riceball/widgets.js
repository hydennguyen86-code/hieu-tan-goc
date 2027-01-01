/* Interactive lab for p8-float-riceball:
 * Two predict-before-result games (6 cases x 3 picks each, need 4 first-try hits):
 *  - Game 1 (time): "Mấy phút thì nổi?" — sample supposed chilled rice ball floats in 4 min in boiling water.
 *  - Game 2 (part): "Thứ nào đang làm việc?" — dough layer vs trapped air bubbles vs water in the pot.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    WATER = '#bfdbfe', BUBBLE = '#f97316', POT = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giây|g|cm³|ml|°C|viên|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|minutes?|s|g|cm³|ml|°C|balls?|runs?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, r, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || INK) + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  /* Shared drawing helpers exported via MODEL.draw */
  function pot(x, y, w, h, bodyColor) {
    var wall = bodyColor || POT;
    return rect(x + 4, y + 26, w - 8, h - 30, WATER, 'none', 0, 4) +
      path('M' + x + ',' + y + ' V' + (y + h - 8) + ' Q' + x + ',' + (y + h) + ' ' + (x + 8) + ',' + (y + h) + ' H' + (x + w - 8) + ' Q' + (x + w) + ',' + (y + h) + ' ' + (x + w) + ',' + (y + h - 8) + ' V' + y, wall, 5, 'none') +
      path('M' + (x + 6) + ',' + (y + 26) + ' Q' + (x + w * 0.28) + ',' + (y + 21) + ' ' + (x + w * 0.5) + ',' + (y + 26) + ' Q' + (x + w * 0.72) + ',' + (y + 31) + ' ' + (x + w - 6) + ',' + (y + 26), '#60a5fa', 2.2);
  }
  function riceBall(cx, cy, r, bubbles) {
    var s = dot(cx, cy, r, '#ffffff', SLATE, 2.2);
    if (bubbles) {
      var pts = [[-0.38, -0.22], [0.32, -0.26], [-0.12, 0.34], [0.36, 0.22], [0, -0.02]];
      pts.slice(0, bubbles).forEach(function (p) {
        s += dot(cx + p[0] * r, cy + p[1] * r, Math.max(2.2, r * 0.14), BUBBLE, 'none', 0);
      });
    }
    return s;
  }
  function forceDown(x, y1, y2) { return S.arrow(x, y1, x, y2, RED, 3.5); }
  function forceUp(x, y1, y2) { return S.arrow(x, y1, x, y2, GREEN, 3.5); }
  function bowl(x, y, w, h, color) {
    return path('M' + x + ',' + y + ' Q' + x + ',' + (y + h) + ' ' + (x + w / 2) + ',' + (y + h) + ' Q' + (x + w) + ',' + (y + h) + ' ' + (x + w) + ',' + y + ' Z', LINE, 2, color || '#fde68a');
  }

  var NEED = 4;
  var TIME_PICKS = [
    q('Sớm hơn 4 phút', 'Faster than 4 min'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lâu hơn 4 phút', 'Slower than 4 min')
  ];
  var PART_PICKS = [
    q('Lớp bột', 'Dough layer'),
    q('Bọt khí trong bột', 'Trapped air bubbles'),
    q('Nước trong nồi', 'Water in the pot')
  ];

  /* Game 1: exact answer sequence [1, 0, 0, 2, 2, 1] */
  var TIME_CASES = [
    {
      name: q('Đổi cái tô đựng', 'Swap serving bowl'),
      ans: 1,
      res: q('~4 phút', '~4 min'),
      note: q('Giả sử vẫn chừng 4 phút: tô đựng ở ngoài đâu chạm tới nồi nước sôi.', 'Still ~4 min (supposed): the serving bowl outside never touches the pot.'),
      scene: function () {
        return pot(14, 22, 108, 108) + riceBall(68, 106, 14, 2) + bowl(128, 84, 44, 26, '#fca5a5');
      }
    },
    {
      name: q('Viên nhỏ bằng nửa', 'Half-sized ball'),
      ans: 0,
      res: q('~2 phút', '~2 min'),
      note: q('Giả sử còn chừng 2 phút: viên nhỏ nóng xuyên nhanh hơn nên nở sớm hơn.', 'Down to ~2 min (supposed): a smaller ball heats through and swells sooner.'),
      scene: function () {
        return pot(16, 22, 148, 108) + riceBall(101, 110, 10, 2);
      }
    },
    {
      name: q('Để ngoài hết lạnh', 'Room-temp ball'),
      ans: 0,
      res: q('~3 phút', '~3 min'),
      note: q('Giả sử còn chừng 3 phút: viên ấm sẵn ít lạnh hơn nên nhanh tới độ nở.', 'Down to ~3 min (supposed): starting warmer reaches swelling temperature sooner.'),
      scene: function () {
        return pot(16, 22, 148, 108) + riceBall(101, 106, 15, 2) +
          path('M76,82 Q82,74 88,82', AMBER, 2.2) + path('M114,82 Q120,74 126,82', AMBER, 2.2);
      }
    },
    {
      name: q('Viên to gấp đôi', 'Double-sized ball'),
      ans: 2,
      res: q('~7 phút', '~7 min'),
      note: q('Giả sử lên chừng 7 phút: viên to cần lâu hơn để nhiệt thấm vào trong.', 'Up to ~7 min (supposed): a double-sized ball takes longer for heat to reach inside.'),
      scene: function () {
        return pot(16, 22, 148, 108) + riceBall(101, 98, 22, 3);
      }
    },
    {
      name: q('Đông cứng ngăn đá', 'Frozen solid ball'),
      ans: 2,
      res: q('~9 phút', '~9 min'),
      note: q('Giả sử lên chừng 9 phút: viên đông cứng tốn thời gian rã lạnh rồi mới nở.', 'Up to ~9 min (supposed): a frozen ball needs extra time to thaw before swelling.'),
      scene: function () {
        return pot(16, 22, 148, 108) + riceBall(101, 106, 15, 2) +
          path('M70,78 L80,78 M75,73 L75,83', BLUE, 2) + path('M122,78 L132,78 M127,73 L127,83', BLUE, 2);
      }
    },
    {
      name: q('Đổi màu cái nồi', 'Change pot colour'),
      ans: 1,
      res: q('~4 phút', '~4 min'),
      note: q('Giả sử vẫn chừng 4 phút: màu lớp sơn ngoài nồi không đổi chuyện nước sôi.', 'Still ~4 min (supposed): the paint colour outside does not change boiling water.'),
      scene: function () {
        return pot(16, 22, 148, 108, '#9333ea') + riceBall(101, 106, 15, 2);
      }
    }
  ];

  /* Game 2: exact answer sequence [0, 2, 2, 1, 1, 0] */
  var PART_CASES = [
    {
      name: q('Hút nước phồng mềm', 'Soaks water, swells'),
      ans: 0,
      note: q('Lớp bột hút nước nóng rồi trương mềm ra làm viên bánh lớn thêm.', 'The dough layer absorbs hot water and swells softer, adding volume.'),
      scene: function () {
        return pot(16, 22, 148, 108) + riceBall(101, 90, 21, 2) +
          S.arrow(58, 90, 74, 90, BLUE, 3) + S.arrow(144, 90, 128, 90, BLUE, 3);
      }
    },
    {
      name: q('Truyền nhiệt vô vỏ', 'Heats the surface'),
      ans: 2,
      note: q('Nước sôi trong nồi truyền nhiệt trực tiếp vào mặt ngoài viên bánh.', 'Boiling water in the pot transfers heat directly into the ball’s surface.'),
      scene: function () {
        return pot(16, 22, 148, 108) + riceBall(101, 92, 16, 2) +
          S.arrow(56, 70, 82, 82, AMBER, 3) + S.arrow(146, 70, 120, 82, AMBER, 3);
      }
    },
    {
      name: q('Đẩy bánh từ dưới lên', 'Pushes ball upward'),
      ans: 2,
      note: q('Nước trong nồi tạo lực đẩy Archimedes nâng viên bánh rời đáy.', 'Water in the pot produces the upward buoyant force lifting the ball.'),
      scene: function () {
        return pot(24, 22, 154, 108) + riceBall(101, 74, 18, 3) + forceUp(101, 120, 96);
      }
    },
    {
      name: q('Nở to nhất khi nóng', 'Expands most hot'),
      ans: 1,
      note: q('Bọt khí kẹt trong bột nở vì nhiệt mạnh nhất khi gặp nước sôi.', 'Trapped air bubbles expand most strongly when heated in boiling water.'),
      scene: function () {
        return pot(24, 22, 154, 108) + riceBall(101, 88, 22, 5);
      }
    },
    {
      name: q('Nhẹ nhất cùng cỡ', 'Lightest per volume'),
      ans: 1,
      note: q('Cùng một thể tích, bọt khí nhẹ hơn rất nhiều so với bột và nước.', 'For the same volume, trapped air is far lighter than dough or water.'),
      scene: function () {
        return rect(24, 34, 48, 48, '#ffffff', SLATE, 2, 6) +
          rect(82, 34, 48, 48, '#fff7ed', BUBBLE, 2, 6) + dot(106, 58, 8, BUBBLE, 'none', 0) +
          rect(140, 34, 48, 48, WATER, BLUE, 2, 6);
      }
    },
    {
      name: q('Bọc kín giữ khí lại', 'Seals air inside'),
      ans: 0,
      note: q('Lớp bột dẻo bọc kín giúp bọt khí nở ra mà không thoát mất vào nước.', 'The dough layer seals in the expanding air bubbles so they stay trapped.'),
      scene: function () {
        return pot(24, 22, 154, 108) + riceBall(101, 86, 20, 4) +
          dot(101, 86, 23, 'none', LINE, 1.8);
      }
    }
  ];

  function drawState(mode, idx, revealed) {
    var list = mode === 'time' ? TIME_CASES : PART_CASES;
    var c = list[idx];
    var inner = c.scene();
    if (!revealed) {
      inner += rect(210, 22, 168, 62, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        same(294, 62, '?', RED, 34) +
        lab(294, 114, 'đoán trước đã', 'guess first', BLUE, 22);
    } else if (mode === 'time') {
      var col = c.ans === 0 ? GREEN : c.ans === 2 ? RED : BLUE;
      var bg = c.ans === 0 ? '#f0fdf4' : c.ans === 2 ? '#fef2f2' : '#eff6ff';
      var tShort = [q('Sớm hơn', 'Faster'), q('Vẫn thế', 'Same'), q('Lâu hơn', 'Slower')][c.ans];
      inner += rect(210, 22, 168, 62, bg, col, 2.5, 10) +
        lab(294, 44, c.res.vi, c.res.en, col, 22) +
        lab(294, 114, tShort.vi, tShort.en, col, 22);
    } else {
      var pCol = c.ans === 0 ? INK : c.ans === 1 ? AMBER : BLUE;
      var pBg = c.ans === 0 ? '#f8fafc' : c.ans === 1 ? '#fff7ed' : '#eff6ff';
      var pShort = [q('A: Lớp bột', 'A: Dough'), q('B: Bọt khí', 'B: Air'), q('C: Nước nồi', 'C: Water')][c.ans];
      inner += rect(210, 22, 168, 62, pBg, pCol, 2.5, 10) +
        lab(294, 44, pShort.vi, pShort.en, pCol, 22) +
        lab(294, 114, 'xong câu này', 'case solved', GREEN, 22);
    }
    return S.card(inner, 162);
  }

  var MODEL = {
    need: NEED,
    timeCases: TIME_CASES,
    partCases: PART_CASES,
    timePicks: TIME_PICKS,
    partPicks: PART_PICKS,
    drawState: drawState,
    draw: {
      path: path, rect: rect, dot: dot, pot: pot, riceBall: riceBall,
      forceDown: forceDown, forceUp: forceUp, bowl: bowl
    }
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'time', idx = 0;
    var lock = { time: {}, part: {} };
    var hit = { time: {}, part: {} };
    var done = { time: false, part: false };

    function score(m) { return Object.keys(hit[m]).length; }

    function stuck() {
      return !done[mode] && Object.keys(lock[mode]).length >= 6;
    }

    /* Every case used but too few hits: open the missed ones again. */
    function reopen() {
      if (!stuck()) return;
      Object.keys(lock[mode]).forEach(function (i) { if (!hit[mode][i]) delete lock[mode][i]; });
    }

    function pick(choice) {
      var list = mode === 'time' ? TIME_CASES : PART_CASES;
      var k = String(idx);
      if (!lock[mode][k]) {
        lock[mode][k] = true;
        if (choice === list[idx].ans) hit[mode][k] = true;
      }
      if (!done[mode] && score(mode) >= NEED) {
        done[mode] = true;
        if (ctx && ctx.done) ctx.done(mode === 'time' ? 'p8bg-t1' : 'p8bg-t2');
      }
      render();
    }

    function render() {
      clear(container);
      var list = mode === 'time' ? TIME_CASES : PART_CASES;
      var picks = mode === 'time' ? TIME_PICKS : PART_PICKS;
      var k = String(idx);
      var revealed = !!lock[mode][k];
      var c = list[idx];

      var modeRow = h('div', { class: 'wk-seg', 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'time', 'data-value': '0',
          'aria-pressed': String(mode === 'time'),
          onclick: function () { mode = 'time'; idx = 0; render(); }
        }, [bi(q('1. Mấy phút thì nổi? (' + score('time') + '/' + NEED + ')', '1. Minutes to float? (' + score('time') + '/' + NEED + ')'))]),
        h('button', {
          type: 'button', 'data-mode': 'part', 'data-value': '1',
          'aria-pressed': String(mode === 'part'),
          onclick: function () { mode = 'part'; idx = 0; render(); }
        }, [bi(q('2. Thứ nào đang làm việc? (' + score('part') + '/' + NEED + ')', '2. Which part works? (' + score('part') + '/' + NEED + ')'))])
      ]);

      var caseRow = h('div', { class: 'wk-seg', 'data-role': 'case' }, list.map(function (it, i) {
        var mark = hit[mode][String(i)] ? ' ✓' : (lock[mode][String(i)] ? ' •' : '');
        return h('button', {
          type: 'button', 'data-case': String(i), 'data-value': String(i),
          'aria-pressed': String(i === idx),
          onclick: function () { idx = i; reopen(); render(); }
        }, [bi(q((i + 1) + '. ' + it.name.vi + mark, (i + 1) + '. ' + it.name.en + mark))]);
      }));

      var pic = h('div', { 'data-role': 'picture' });
      pic.innerHTML = drawState(mode, idx, revealed);

      var pickRow = h('div', { class: 'wk-seg', 'data-role': 'pick' }, picks.map(function (p, i) {
        return h('button', {
          type: 'button', 'data-pick': String(i), 'data-value': String(i),
          'aria-pressed': String(revealed && c.ans === i),
          onclick: function () { pick(i); }
        }, [bi(p)]);
      }));

      var msgText = !revealed
        ? (mode === 'time'
          ? q('Viên mẫu giả sử nổi sau 4 phút. Con đoán trước rồi bấm chọn một trong ba mức.', 'Sample ball floats in 4 min (supposed). Predict first, then choose one of the three.')
          : q('Đọc mô tả câu ' + (idx + 1) + ', đoán xem thứ nào đang làm việc rồi bấm chọn.', 'Read case ' + (idx + 1) + ', predict which part is doing the job, then choose.'))
        : (hit[mode][k]
          ? q('Trúng ngay lần đầu! ' + c.note.vi, 'Right on the first try! ' + c.note.en)
          : q('Chưa khớp lần đầu: ' + c.note.vi, 'Missed first try: ' + c.note.en));
      if (stuck()) msgText = q(msgText.vi + ' Bấm một câu để đoán lại các câu chưa trúng.', msgText.en + ' Tap a case to retry the ones you missed.');

      var msg = h('div', { class: 'wk-msg', 'data-role': 'msg' }, [bi(msgText)]);
      container.appendChild(modeRow);
      container.appendChild(caseRow);
      container.appendChild(pic);
      container.appendChild(pickRow);
      container.appendChild(msg);
    }

    render();
  }

  mount.model = MODEL;
  KL.registerWidget('p8-float-riceball/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
