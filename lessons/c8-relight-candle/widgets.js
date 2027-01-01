/* Widget: c8-relight-candle/lab — hai trò đoán trước cho bài Nến sinh nhật thổi hoài không tắt.
 * Trò 1: Tự bén lại mấy lần? (mẫu giả sử trong phòng thử nghiệm: chờ 30 giây rồi máy thổi, đếm 10 lần bén lại).
 * Trò 2: Ai đang làm việc này? (A = tàn đỏ, B = hạt magnesium, C = hơi sáp).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    PINK = '#fbcfe8', PINK_S = '#db2777', SILVER = '#cbd5e1', GOLD = '#eab308', ORANGE = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mm|giây|phút|lần|cây|hộp|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|mm|s|sec|min|minutes?|times?|relights?|candles?|boxes?|cases?|°C)(?![a-z²³])/g, '$1\u00a0$2');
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
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 6) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  /* Cây nến: thanh đứng hồng nhạt (hoặc màu tùy chọn), bấc xám đậm ở đỉnh */
  function candle(cx, bottomY, hBar, fill, stroke, wickH) {
    var w = 24, topY = bottomY - hBar, wh = wickH || 16;
    return rect(cx - w / 2, topY, w, hBar, fill || PINK, stroke || PINK_S, 2, 4) +
      path('M' + cx + ',' + topY + ' V' + (topY - wh), LINE, 3);
  }
  /* Hạt magnesium bạc nhỏ viền xám trong bấc */
  function mgSpeck(x, y, r) {
    return dot(x, y, r || 3.4, SILVER, SLATE, 1.5);
  }
  /* Tàn đỏ ở đầu bấc */
  function ember(x, y, r) {
    return dot(x, y, r || 4.8, RED, '#991b1b', 1.2);
  }
  /* Làn hơi sáp xám nhạt bay lên */
  function waxVapor(x, y) {
    return path('M' + x + ',' + y + ' Q' + (x - 10) + ',' + (y - 12) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 10) + ',' + (y - 34) + ' ' + (x - 2) + ',' + (y - 44), '#94a3b8', 3);
  }
  /* Tia sáng vàng ngắn toả ra */
  function spark(x, y) {
    return path('M' + (x - 12) + ',' + (y - 6) + ' L' + (x - 4) + ',' + (y - 2) +
      ' M' + (x + 12) + ',' + (y - 6) + ' L' + (x + 4) + ',' + (y - 2) +
      ' M' + x + ',' + (y - 14) + ' V' + (y - 6) +
      ' M' + (x - 10) + ',' + (y + 5) + ' L' + (x - 4) + ',' + (y + 2) +
      ' M' + (x + 10) + ',' + (y + 5) + ' L' + (x + 4) + ',' + (y + 2), GOLD, 2.5);
  }
  /* Ngọn lửa giọt vàng cam */
  function flame(x, baseY, sc) {
    var k = sc || 1;
    var outer = 'M' + x + ',' + (baseY - 30 * k) +
      ' C' + (x + 11 * k) + ',' + (baseY - 16 * k) + ' ' + (x + 11 * k) + ',' + (baseY - 4 * k) + ' ' + x + ',' + baseY +
      ' C' + (x - 11 * k) + ',' + (baseY - 4 * k) + ' ' + (x - 11 * k) + ',' + (baseY - 16 * k) + ' ' + x + ',' + (baseY - 30 * k) + ' Z';
    var inner = 'M' + x + ',' + (baseY - 18 * k) +
      ' C' + (x + 5 * k) + ',' + (baseY - 10 * k) + ' ' + (x + 5 * k) + ',' + (baseY - 3 * k) + ' ' + x + ',' + baseY +
      ' C' + (x - 5 * k) + ',' + (baseY - 3 * k) + ' ' + (x - 5 * k) + ',' + (baseY - 10 * k) + ' ' + x + ',' + (baseY - 18 * k) + ' Z';
    return path(outer, ORANGE, 1.5, ORANGE) + path(inner, GOLD, 1, '#facc15');
  }
  /* Hộp đựng nến */
  function candleBox(x, y, w, hh, accent) {
    return rect(x, y, w, hh, '#f8fafc', LINE, 2, 6) +
      dot(x + w / 2, y + hh / 2, 10, accent || BLUE, LINE, 1.4);
  }

  function frame(left, right, capVi, capEn, col) {
    return card(
      rect(10, 16, 210, 148, '#f8fafc', LINE, 2, 10) + left +
      right +
      lab(200, 198, capVi, capEn, col || BLUE),
      238
    );
  }
  function mystery() {
    return rect(228, 32, 168, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(312, 104, '?', RED, 40);
  }
  function resultBox(vi, en, col, fill) {
    return rect(228, 48, 168, 84, fill || '#eff6ff', col || BLUE, 2.5, 12, ' class="found"') +
      lab(312, 82, vi, en, col || BLUE);
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Tự bén lại mấy lần?', 'How many relights?'),
      picks: [
        q('Ít hơn 10 lần', 'Fewer than 10'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 10 lần', 'More than 10')
      ],
      cases: [
        {
          label: q('Đổi sang sáp xanh', 'Blue wax'),
          answer: 1,
          why: q('Vẫn cỡ 10 lần: phẩm màu sáp không đổi phản ứng của hơi sáp và hạt magnesium.', 'Still about 10: wax dye does not change how wax vapour and magnesium react.'),
          before: frame(
            candle(80, 152, 74, PINK, PINK_S) + mgSpeck(80, 68) + flame(80, 60, 0.85) +
            S.arrow(108, 108, 136, 108, BLUE, 3) +
            candle(166, 152, 74, '#bfdbfe', BLUE) + mgSpeck(166, 68) + flame(166, 60, 0.85),
            mystery(), 'sáp hồng đổi sang xanh', 'pink wax changed to blue', BLUE
          ),
          after: frame(
            candle(80, 152, 74, PINK, PINK_S) + mgSpeck(80, 68) + flame(80, 60, 0.85) +
            S.arrow(108, 108, 136, 108, BLUE, 3) +
            candle(166, 152, 74, '#bfdbfe', BLUE) + mgSpeck(166, 68) + flame(166, 60, 0.85),
            resultBox('cỡ 10 lần', 'about 10', BLUE, '#eff6ff'), 'màu sáp không đổi số lần', 'wax colour keeps count', BLUE
          )
        },
        {
          label: q('Bấc không magnesium', 'No magnesium'),
          answer: 0,
          why: q('Ít hơn hẳn (0 lần): thiếu hạt magnesium, tàn đỏ không tự mồi được hơi sáp.', 'Far fewer (0): without magnesium specks, the ember cannot ignite wax vapour.'),
          before: frame(
            candle(123, 152, 74, PINK, PINK_S) + ember(123, 62) + waxVapor(123, 56),
            mystery(), 'bấc trơn, không hạt Mg', 'plain wick with no specks', RED
          ),
          after: frame(
            candle(123, 152, 74, PINK, PINK_S) + ember(123, 62) + waxVapor(123, 56),
            resultBox('0 lần', '0 times', RED, '#fef2f2'), 'tắt luôn như nến thường', 'stays out like normal', RED
          )
        },
        {
          label: q('Nến ngắn một nửa', 'Half-length'),
          answer: 0,
          why: q('Ít hơn 10 lần: sáp và bấc chỉ còn một nửa nên nến cháy hết sớm hơn.', 'Fewer than 10: half the wax and wick burns out sooner.'),
          before: frame(
            candle(82, 152, 82, PINK, PINK_S) + mgSpeck(82, 60) +
            candle(164, 152, 41, PINK, PINK_S) + mgSpeck(164, 101) + flame(164, 93, 0.85),
            mystery(), 'cây nến chỉ dài bằng nửa', 'candle is only half as tall', RED
          ),
          after: frame(
            candle(82, 152, 82, PINK, PINK_S) + mgSpeck(82, 60) +
            candle(164, 152, 41, PINK, PINK_S) + mgSpeck(164, 101) + flame(164, 93, 0.85),
            resultBox('cỡ nửa', 'about half', RED, '#fef2f2'), 'ít sáp nên sớm hết cây', 'less wax finishes sooner', RED
          )
        },
        {
          label: q('Nến dài gấp đôi', 'Double-length'),
          answer: 2,
          why: q('Nhiều hơn 10 lần (cỡ 20 lần): gấp đôi sáp và đoạn bấc có hạt magnesium.', 'More than 10 (about 20): twice the wax and magnesium-lined wick.'),
          before: frame(
            candle(82, 152, 44, PINK, PINK_S) + mgSpeck(82, 98) +
            candle(164, 152, 88, PINK, PINK_S) + mgSpeck(164, 54) + flame(164, 46, 0.85),
            mystery(), 'cây nến dài gấp đôi mẫu', 'candle is twice as tall', GREEN
          ),
          after: frame(
            candle(82, 152, 44, PINK, PINK_S) + mgSpeck(82, 98) +
            candle(164, 152, 88, PINK, PINK_S) + mgSpeck(164, 54) + flame(164, 46, 0.85),
            resultBox('cỡ 20 lần', 'about 20', GREEN, '#f0fdf4'), 'nhiều sáp nên bén thêm đợt', 'more wax adds relights', GREEN
          )
        },
        {
          label: q('Chờ 10 giây đã thổi', 'Blow at 10 s'),
          answer: 2,
          why: q('Nhiều hơn 10 lần (cỡ 24 lần): mỗi lượt cháy ngắn hơn nên hao ít sáp mỗi lượt.', 'More than 10 (about 24): shorter burns use less wax per round.'),
          before: frame(
            candle(88, 152, 74, PINK, PINK_S) + mgSpeck(88, 68) + flame(88, 60, 0.85) +
            dot(158, 92, 28, '#eff6ff', BLUE, 2.5) +
            path('M158,92 V74 M158,92 L172,92', BLUE, 2.8) +
            lab(158, 138, '10 giây', '10 s', BLUE),
            mystery(), 'máy thổi sớm sau 10 giây', 'machine blows after 10 s', GREEN
          ),
          after: frame(
            candle(88, 152, 74, PINK, PINK_S) + mgSpeck(88, 68) + flame(88, 60, 0.85) +
            dot(158, 92, 28, '#eff6ff', BLUE, 2.5) +
            path('M158,92 V74 M158,92 L172,92', BLUE, 2.8) +
            lab(158, 138, '10 giây', '10 s', BLUE),
            resultBox('cỡ 24 lần', 'about 24', GREEN, '#f0fdf4'), 'mỗi lượt cháy ít sáp hơn', 'less wax lost each round', GREEN
          )
        },
        {
          label: q('Đổi hình vỏ hộp', 'New box art'),
          answer: 1,
          why: q('Vẫn cỡ 10 lần: hình in ngoài hộp không chạm tới sáp hay bấc nến.', 'Still about 10: pictures on the box do not touch the wax or wick.'),
          before: frame(
            candleBox(42, 74, 52, 68, BLUE) +
            S.arrow(102, 108, 126, 108, SLATE, 3) +
            candleBox(134, 74, 52, 68, ORANGE),
            mystery(), 'chỉ đổi hình in vỏ hộp', 'only box artwork changed', BLUE
          ),
          after: frame(
            candleBox(42, 74, 52, 68, BLUE) +
            S.arrow(102, 108, 126, 108, SLATE, 3) +
            candleBox(134, 74, 52, 68, ORANGE),
            resultBox('cỡ 10 lần', 'about 10', BLUE, '#eff6ff'), 'vỏ hộp không đổi cây nến', 'box art changes nothing', BLUE
          )
        }
      ]
    },
    {
      name: q('Ai đang làm việc này?', 'Who is doing this job?'),
      picks: [
        q('A · Tàn đỏ', 'A · Red ember'),
        q('B · Hạt magnesium', 'B · Magnesium'),
        q('C · Hơi sáp', 'C · Wax vapour')
      ],
      cases: [
        {
          label: q('Chấm đỏ ở đầu bấc', 'Red tip glow'),
          answer: 0,
          why: q('Tàn đỏ còn nóng ở đầu bấc ngay khi ngọn lửa vừa tắt.', 'The red ember stays hot at the wick tip right after blowout.'),
          before: frame(
            candle(123, 152, 74, PINK, PINK_S) + ember(123, 62, 6),
            mystery(), 'còn nóng đỏ khi vừa tắt', 'glows red after blowout', RED
          ),
          after: frame(
            candle(123, 152, 74, PINK, PINK_S) + ember(123, 62, 6),
            resultBox('A · Tàn đỏ', 'A · Ember', RED, '#fef2f2'), 'chấm nóng đỏ trên đầu bấc', 'hot red glow on wick tip', RED
          )
        },
        {
          label: q('Làn khói trắng bay', 'White trail'),
          answer: 2,
          why: q('Làn khói trắng bốc lên từ đầu bấc chính là hơi sáp.', 'The white trail rising from the wick is wax vapour.'),
          before: frame(
            candle(123, 152, 70, PINK, PINK_S) + ember(123, 66, 4) + waxVapor(123, 60) + waxVapor(135, 64),
            mystery(), 'bay lên thành làn khói trắng', 'rises as a white trail', SLATE
          ),
          after: frame(
            candle(123, 152, 70, PINK, PINK_S) + ember(123, 66, 4) + waxVapor(123, 60) + waxVapor(135, 64),
            resultBox('C · Hơi sáp', 'C · Vapour', BLUE, '#eff6ff'), 'sáp hoá hơi thành làn khói', 'wax turns into white vapour', BLUE
          )
        },
        {
          label: q('Cháy thành lửa vàng', 'Yellow flame'),
          answer: 2,
          why: q('Chính hơi sáp phản ứng với oxygen tạo nên ngọn lửa vàng.', 'Wax vapour reacts with oxygen to form the yellow flame.'),
          before: frame(
            candle(123, 152, 70, PINK, PINK_S) + flame(123, 64, 1.15),
            mystery(), 'cháy thành ngọn lửa vàng', 'burns as a yellow flame', AMBER
          ),
          after: frame(
            candle(123, 152, 70, PINK, PINK_S) + flame(123, 64, 1.15),
            resultBox('C · Hơi sáp', 'C · Vapour', AMBER, '#fff7ed'), 'hơi sáp cháy giữ ngọn lửa', 'wax vapour feeds the flame', AMBER
          )
        },
        {
          label: q('Loé tia sáng li ti', 'Tiny sparks'),
          answer: 1,
          why: q('Hạt magnesium bén lửa loé ra các tia sáng li ti ở đầu bấc.', 'Magnesium specks ignite and flash tiny sparks at the wick tip.'),
          before: frame(
            candle(123, 152, 72, PINK, PINK_S) + mgSpeck(123, 66) + spark(123, 62),
            mystery(), 'loé thành tia sáng li ti', 'flashes tiny bright sparks', AMBER
          ),
          after: frame(
            candle(123, 152, 72, PINK, PINK_S) + mgSpeck(123, 66) + spark(123, 62),
            resultBox('B · Hạt Mg', 'B · Mg speck', AMBER, '#fff7ed'), 'hạt magnesium loé sáng gắt', 'magnesium flashes bright', AMBER
          )
        },
        {
          label: q('Tạo bột trắng mới', 'White powder'),
          answer: 1,
          why: q('Hạt magnesium phản ứng với oxygen tạo ra chất rắn trắng magnesium oxide.', 'Magnesium reacts with oxygen to form white magnesium oxide.'),
          before: frame(
            candle(100, 152, 72, PINK, PINK_S) + mgSpeck(100, 66) + spark(100, 62) +
            S.arrow(126, 78, 156, 78, LINE, 3) +
            dot(182, 78, 10, '#ffffff', SLATE, 2),
            mystery(), 'gặp oxygen tạo bột trắng', 'meets oxygen, forms white', GREEN
          ),
          after: frame(
            candle(100, 152, 72, PINK, PINK_S) + mgSpeck(100, 66) + spark(100, 62) +
            S.arrow(126, 78, 156, 78, LINE, 3) +
            dot(182, 78, 10, '#ffffff', SLATE, 2),
            resultBox('B · Hạt Mg', 'B · Mg speck', GREEN, '#f0fdf4'), 'tạo ra magnesium oxide', 'forms magnesium oxide', GREEN
          )
        },
        {
          label: q('Mồi nhiệt hạt kim loại', 'Heats metal'),
          answer: 0,
          why: q('Tàn đỏ giữ nhiệt đủ cao để mồi cho hạt kim loại trong bấc bén lửa.', 'The red ember stays hot enough to ignite the metal speck.'),
          before: frame(
            candle(123, 152, 72, PINK, PINK_S) + ember(118, 64, 5) + mgSpeck(132, 62, 4) +
            S.arrow(110, 44, 132, 54, RED, 2.5),
            mystery(), 'mồi nhiệt cho hạt Mg', 'heats the metal speck up', RED
          ),
          after: frame(
            candle(123, 152, 72, PINK, PINK_S) + ember(118, 64, 5) + mgSpeck(132, 62, 4) +
            S.arrow(110, 44, 132, 54, RED, 2.5),
            resultBox('A · Tàn đỏ', 'A · Ember', RED, '#fef2f2'), 'tàn đỏ truyền nhiệt mồi', 'ember passes heat to spark', RED
          )
        }
      ]
    }
  ];

  function marks(done, lock, n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(done[i] ? 'done' : lock[i] ? 'lock' : 'open');
    return out;
  }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var st = {
      mode: 0, idx: [0, 0], seen: [{}, {}], done: [{}, {}], lock: [{}, {}],
      note: [null, null], taskDone: [false, false]
    };
    var TASK_IDS = ['c8nx-t1', 'c8nx-t2'];

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var pic = h('div', { 'data-role': 'picture' });
    var msg = h('p.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, [g.name.vi]), h('span.en', null, [g.name.en])]);
      b.addEventListener('click', function () { st.mode = i; render(); });
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = GAMES[0].cases.map(function (_, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, ['']), h('span.en', null, [''])]);
      b.addEventListener('click', function () {
        st.idx[st.mode] = i;
        st.note[st.mode] = null;
        render();
      });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = GAMES[0].picks.map(function (_, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, ['']), h('span.en', null, [''])]);
      b.addEventListener('click', function () { onPick(i); });
      pickRow.appendChild(b);
      return b;
    });

    function onPick(p) {
      var m = st.mode, g = GAMES[m], id = st.idx[m], c = g.cases[id];
      var done = st.done[m], lock = st.lock[m], seen = st.seen[m];
      if (done[id]) {
        st.note[m] = q('Câu này đã tính xong. Con chọn câu khác.', 'This case is already counted. Pick another case.');
        render();
        return;
      }
      if (lock[id]) {
        st.note[m] = q('Câu này đã hiện kết quả nên đang khoá; con làm một câu khác rồi quay lại.', 'This case already showed the result and is locked; try another case first.');
        render();
        return;
      }
      seen[id] = true;
      var unlocked = false;
      if (p === c.answer) {
        Object.keys(lock).forEach(function (k) {
          if (String(k) !== String(id) && lock[k]) {
            delete lock[k];
            delete seen[k];
            unlocked = true;
          }
        });
        done[id] = true;
        var cnt = Object.keys(done).length;
        if (cnt >= NEED && !st.taskDone[m]) {
          st.taskDone[m] = true;
          if (ctx && ctx.done) ctx.done(TASK_IDS[m]);
          else if (ctx && ctx.completeTask) ctx.completeTask(TASK_IDS[m]);
        }
        st.note[m] = q(
          'Khớp ngay lần đầu (' + cnt + '/' + NEED + '): ' + c.why.vi + (unlocked ? ' Câu khoá trước đã mở lại.' : ''),
          'First-try match (' + cnt + '/' + NEED + '): ' + c.why.en + (unlocked ? ' Earlier locked case reopened.' : '')
        );
      } else {
        lock[id] = true;
        var openCount = g.cases.filter(function (_, k) { return !done[k] && !lock[k]; }).length;
        if (openCount === 0) {
          g.cases.forEach(function (_, k) { if (lock[k]) { delete lock[k]; delete seen[k]; } });
          seen[id] = true;
          st.note[m] = q(
            'Chưa khớp: ' + c.why.vi + ' Các câu khoá đã mở lại, con bấm thử tiếp.',
            'Not a match: ' + c.why.en + ' Locked cases reopened—try again.'
          );
        } else {
          st.note[m] = q(
            'Chưa khớp: ' + c.why.vi + ' Câu này tạm khoá; làm câu khác rồi quay lại.' + (unlocked ? ' Câu khoá trước đã mở lại.' : ''),
            'Not a match: ' + c.why.en + ' Case locked; try another then return.' + (unlocked ? ' Earlier locked case reopened.' : '')
          );
        }
      }
      render();
    }

    function render() {
      var m = st.mode, g = GAMES[m], id = st.idx[m], c = g.cases[id];
      var mk = marks(st.done[m], st.lock[m], g.cases.length);
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === m ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        b.children[0].textContent = (i + 1) + '. ' + g.cases[i].label.vi;
        b.children[1].textContent = (i + 1) + '. ' + g.cases[i].label.en;
        b.setAttribute('aria-pressed', i === id ? 'true' : 'false');
        b.setAttribute('data-mark', mk[i]);
      });
      pickBtns.forEach(function (b, i) {
        b.children[0].textContent = g.picks[i].vi;
        b.children[1].textContent = g.picks[i].en;
      });
      var showAfter = !!st.seen[m][id];
      pic.innerHTML = showAfter ? c.after : c.before;
      var note = st.note[m] || q('Đoán trước bằng 1 trong 3 nút bên dưới rồi mới thấy kết quả.', 'Guess using one of the 3 buttons below to reveal the result.');
      clear(msg).appendChild(bi(note));
    }

    container.appendChild(modeRow);
    container.appendChild(caseRow);
    container.appendChild(pic);
    container.appendChild(pickRow);
    container.appendChild(msg);
    render();
  }

  mount.model = {
    marks: marks,
    GAMES: GAMES,
    NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, candle: candle, mgSpeck: mgSpeck, ember: ember, waxVapor: waxVapor, spark: spark, flame: flame, candleBox: candleBox }
  };
  KL.registerWidget('c8-relight-candle/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
