/* Widget: c8-space-air/lab — hai trò đoán trước cho bài Tàu vũ trụ đóng kín mít.
 * Trò 1: Hộp dùng được bao lâu? (mẫu giả sử: 2 người thở thì hộp dùng được 20 giờ).
 * Trò 2: Chất nào đây? (A = carbon dioxide, B = lithium hydroxide, C = lithium carbonate).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', ORANGE = '#f97316', SLATE = '#64748b', LINE = '#334155',
    CABIN = '#e2e8f0', CAN = '#475569';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|kg|mm|phút|lần|người|ngày|hộp|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (hours?|h|kg|mm|min|minutes?|times?|people|days?|canisters?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Khoang tàu: hình chữ nhật bo góc xám bạc có ô cửa tròn */
  function cabin(x, y, w, hh) {
    return rect(x, y, w, hh, CABIN, SLATE, 2.2, 14) +
      dot(x + w - 26, y + 24, 10, '#bfdbfe', SLATE, 2);
  }
  /* Hộp lọc: hộp vuông xám đậm có nắp lưới đỏ và hạt LiOH trắng viền xanh bên trong */
  function canister(x, y, w, hh, bodyCol, pellets) {
    var s = rect(x, y, w, hh, bodyCol || CAN, INK, 2, 6) +
      rect(x + 4, y + 4, w - 8, 10, '#fee2e2', RED, 1.8, 3);
    var n = pellets === undefined ? 6 : pellets;
    var cols = 3;
    for (var i = 0; i < n; i++) {
      var r = Math.floor(i / cols), c = i % cols;
      var px = x + Math.round((w / (cols + 1)) * (c + 1));
      var py = y + 24 + r * 14;
      if (py < y + hh - 6) s += dot(px, py, 4.2, '#ffffff', BLUE, 1.6);
    }
    return s;
  }
  /* Quạt: hình tròn ba cánh xanh lá */
  function fan(cx, cy, r) {
    var rr = r || 16;
    return dot(cx, cy, rr, '#dcfce7', GREEN, 2) +
      path('M' + cx + ',' + cy + ' L' + cx + ',' + (cy - rr + 4), GREEN, 3) +
      path('M' + cx + ',' + cy + ' L' + (cx - Math.round(rr * 0.7)) + ',' + (cy + Math.round(rr * 0.5)), GREEN, 3) +
      path('M' + cx + ',' + cy + ' L' + (cx + Math.round(rr * 0.7)) + ',' + (cy + Math.round(rr * 0.5)), GREEN, 3) +
      dot(cx, cy, 3.5, GREEN);
  }
  /* Hình người giản lược (đầu + vai) */
  function person(cx, cy, sc) {
    var k = sc || 1;
    return dot(cx, cy - Math.round(10 * k), Math.round(6.5 * k), '#ffffff', LINE, 2) +
      path('M' + (cx - Math.round(11 * k)) + ',' + (cy + Math.round(10 * k)) +
        ' Q' + cx + ',' + (cy - Math.round(3 * k)) + ' ' + (cx + Math.round(11 * k)) + ',' + (cy + Math.round(10 * k)),
        LINE, 2.2, '#cbd5e1');
  }
  /* Chấm cam khí thở ra CO2 */
  function co2Dots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 3.8, ORANGE, RED, 1); }).join('');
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
      name: q('Hộp dùng được bao lâu?', 'How long does one canister last?'),
      picks: [
        q('Ngắn hơn 20 giờ', 'Shorter than 20 h'),
        q('Gần như vẫn thế', 'About the same'),
        q('Lâu hơn 20 giờ', 'Longer than 20 h')
      ],
      cases: [
        {
          label: q('Sơn vỏ hộp màu khác', 'Paint canister shell'),
          answer: 1,
          why: q('Vẫn cỡ 20 giờ: màu sơn vỏ hộp không đổi lượng hạt bên trong hay lượng khí thở ra.', 'Still about 20 h: shell paint changes neither the pellets inside nor exhaled gas.'),
          before: frame(
            canister(42, 62, 54, 60, CAN, 6) + S.arrow(104, 92, 128, 92, BLUE, 3) + canister(136, 62, 54, 60, '#2563eb', 6),
            mystery(), 'sơn lại vỏ hộp màu khác', 'paint canister another hue', BLUE
          ),
          after: frame(
            canister(42, 62, 54, 60, CAN, 6) + S.arrow(104, 92, 128, 92, BLUE, 3) + canister(136, 62, 54, 60, '#2563eb', 6),
            resultBox('cỡ 20 giờ', 'about 20 h', BLUE, '#eff6ff'), 'màu vỏ không đổi thời gian', 'shell colour keeps 20 h', BLUE
          )
        },
        {
          label: q('Có bốn người cùng thở', 'Four people breathing'),
          answer: 0,
          why: q('Ngắn hơn 20 giờ (giả sử cỡ 10 giờ): bốn người thở ra lượng khí gấp đôi nên hộp mau đầy.', 'Shorter than 20 h (suppose 10 h): four people exhale twice as much gas, using the box twice as fast.'),
          before: frame(
            cabin(24, 34, 182, 112) +
            person(56, 86, 0.85) + person(86, 86, 0.85) + person(56, 124, 0.85) + person(86, 124, 0.85) +
            canister(132, 68, 54, 58, CAN, 6),
            mystery(), 'bốn người cùng thở một hộp', 'four people share one box', RED
          ),
          after: frame(
            cabin(24, 34, 182, 112) +
            person(56, 86, 0.85) + person(86, 86, 0.85) + person(56, 124, 0.85) + person(86, 124, 0.85) +
            canister(132, 68, 54, 58, CAN, 6),
            resultBox('cỡ 10 giờ', 'about 10 h', RED, '#fef2f2'), 'thở ra gấp đôi, mau hết', 'double gas, lasts half', RED
          )
        },
        {
          label: q('Đạp xe tập suốt buổi', 'Cycling workout'),
          answer: 0,
          why: q('Ngắn hơn 20 giờ (giả sử cỡ 13 giờ): vận động mạnh làm thở nhanh và thải nhiều khí hơn.', 'Shorter than 20 h (suppose 13 h): heavy exercise speeds breathing and exhales more gas.'),
          before: frame(
            cabin(24, 34, 182, 112) +
            person(68, 86, 0.95) + dot(58, 124, 12, 'none', LINE, 2.5) + dot(94, 124, 12, 'none', LINE, 2.5) +
            co2Dots([[98, 72], [110, 82], [118, 68]]) + canister(136, 70, 52, 56, CAN, 6),
            mystery(), 'đạp xe tập thể lực suốt buổi', 'exercising hard on a bike', RED
          ),
          after: frame(
            cabin(24, 34, 182, 112) +
            person(68, 86, 0.95) + dot(58, 124, 12, 'none', LINE, 2.5) + dot(94, 124, 12, 'none', LINE, 2.5) +
            co2Dots([[98, 72], [110, 82], [118, 68]]) + canister(136, 70, 52, 56, CAN, 6),
            resultBox('cỡ 13 giờ', 'about 13 h', RED, '#fef2f2'), 'vận động thở nhiều khí hơn', 'exercise adds exhaled gas', RED
          )
        },
        {
          label: q('Hộp chứa gấp đôi hạt', 'Double the pellets'),
          answer: 2,
          why: q('Lâu hơn 20 giờ (giả sử cỡ 40 giờ): lượng hạt gấp đôi thì giữ được lượng khí gấp đôi.', 'Longer than 20 h (suppose 40 h): twice the pellets can react with twice as much gas.'),
          before: frame(
            canister(34, 64, 52, 56, CAN, 6) + S.arrow(92, 92, 110, 92, GREEN, 3) +
            canister(116, 42, 86, 98, CAN, 12),
            mystery(), 'hộp chứa lượng hạt gấp đôi', 'canister holds double load', GREEN
          ),
          after: frame(
            canister(34, 64, 52, 56, CAN, 6) + S.arrow(92, 92, 110, 92, GREEN, 3) +
            canister(116, 42, 86, 98, CAN, 12),
            resultBox('cỡ 40 giờ', 'about 40 h', GREEN, '#f0fdf4'), 'gấp đôi hạt, lâu gấp đôi', 'double load lasts twice', GREEN
          )
        },
        {
          label: q('Chỉ còn một người thở', 'Only one person'),
          answer: 2,
          why: q('Lâu hơn 20 giờ (giả sử cỡ 40 giờ): một người thở ra một nửa lượng khí so với hai người.', 'Longer than 20 h (suppose 40 h): one person exhales half as much gas as two.'),
          before: frame(
            cabin(24, 34, 182, 112) + person(72, 102, 1.05) + canister(132, 68, 54, 58, CAN, 6),
            mystery(), 'chỉ một người trong khoang', 'only one person onboard', GREEN
          ),
          after: frame(
            cabin(24, 34, 182, 112) + person(72, 102, 1.05) + canister(132, 68, 54, 58, CAN, 6),
            resultBox('cỡ 40 giờ', 'about 40 h', GREEN, '#f0fdf4'), 'ít người thở, hộp dùng lâu', 'fewer breaths, lasts longer', GREEN
          )
        },
        {
          label: q('Tắt bớt một bóng đèn', 'Turn off one lamp'),
          answer: 1,
          why: q('Vẫn cỡ 20 giờ: tắt bớt bóng đèn trong khoang không làm đổi lượng khí người thở ra.', 'Still about 20 h: switching off a cabin lamp does not change exhaled gas.'),
          before: frame(
            cabin(24, 34, 182, 112) +
            dot(70, 62, 14, '#f1f5f9', SLATE, 2) + path('M60,52 L80,72', SLATE, 2) +
            canister(126, 68, 54, 58, CAN, 6),
            mystery(), 'tắt bớt một bóng đèn khoang', 'turn off one cabin lamp', BLUE
          ),
          after: frame(
            cabin(24, 34, 182, 112) +
            dot(70, 62, 14, '#f1f5f9', SLATE, 2) + path('M60,52 L80,72', SLATE, 2) +
            canister(126, 68, 54, 58, CAN, 6),
            resultBox('cỡ 20 giờ', 'about 20 h', BLUE, '#eff6ff'), 'tắt đèn không đổi khí thở', 'lamp off changes nothing', BLUE
          )
        }
      ]
    },
    {
      name: q('Chất nào đây?', 'Which substance is this?'),
      picks: [
        q('A · Carbon dioxide', 'A · Carbon dioxide'),
        q('B · Lithium hydroxide', 'B · Lithium hydroxide'),
        q('C · Lithium carbonate', 'C · Lithium carbonate')
      ],
      cases: [
        {
          label: q('Có trong hơi thở ra', 'In exhaled breath'),
          answer: 0,
          why: q('Carbon dioxide là khí người thở ra mỗi nhịp và cần được lọc khỏi khoang kín.', 'Carbon dioxide is exhaled with every breath and must be scrubbed from a sealed cabin.'),
          before: frame(
            person(70, 96, 1.15) + S.arrow(98, 90, 142, 90, ORANGE, 3.5) +
            co2Dots([[158, 76], [174, 92], [160, 108]]),
            mystery(), 'khí có trong hơi thở ra', 'gas inside exhaled breath', ORANGE
          ),
          after: frame(
            person(70, 96, 1.15) + S.arrow(98, 90, 142, 90, ORANGE, 3.5) +
            co2Dots([[158, 76], [174, 92], [160, 108]]),
            resultBox('A · CO₂', 'A · CO₂', ORANGE, '#fff7ed'), 'carbon dioxide từ hơi thở', 'carbon dioxide from breath', ORANGE
          )
        },
        {
          label: q('Muối sinh ra trong hộp', 'Salt formed inside'),
          answer: 2,
          why: q('Lithium carbonate là muối rắn tạo thành trong hộp lọc sau phản ứng.', 'Lithium carbonate is the solid salt formed inside the canister after reacting.'),
          before: frame(
            canister(76, 56, 78, 72, CAN, 0) +
            dot(100, 90, 5, '#fde68a', AMBER, 1.5) + dot(116, 98, 5, '#fde68a', AMBER, 1.5) + dot(132, 90, 5, '#fde68a', AMBER, 1.5),
            mystery(), 'muối rắn sinh ra trong hộp', 'solid salt formed inside', AMBER
          ),
          after: frame(
            canister(76, 56, 78, 72, CAN, 0) +
            dot(100, 90, 5, '#fde68a', AMBER, 1.5) + dot(116, 98, 5, '#fde68a', AMBER, 1.5) + dot(132, 90, 5, '#fde68a', AMBER, 1.5),
            resultBox('C · Li₂CO₃', 'C · Li₂CO₃', AMBER, '#fff7ed'), 'muối rắn lithium carbonate', 'solid lithium carbonate', AMBER
          )
        },
        {
          label: q('Nhiều dần khi hộp chạy', 'Builds up over time'),
          answer: 2,
          why: q('Lithium carbonate là sản phẩm phản ứng nên ngày càng nhiều lên khi hộp lọc chạy.', 'Lithium carbonate is a reaction product, so it builds up as the canister runs.'),
          before: frame(
            rect(46, 106, 36, 26, '#fde68a', AMBER, 2, 4) +
            rect(96, 82, 36, 50, '#fde68a', AMBER, 2, 4) +
            rect(146, 54, 36, 78, '#fde68a', AMBER, 2, 4) +
            S.arrow(52, 86, 162, 38, AMBER, 3),
            mystery(), 'nhiều dần lên khi hộp chạy', 'builds up while running', AMBER
          ),
          after: frame(
            rect(46, 106, 36, 26, '#fde68a', AMBER, 2, 4) +
            rect(96, 82, 36, 50, '#fde68a', AMBER, 2, 4) +
            rect(146, 54, 36, 78, '#fde68a', AMBER, 2, 4) +
            S.arrow(52, 86, 162, 38, AMBER, 3),
            resultBox('C · Li₂CO₃', 'C · Li₂CO₃', AMBER, '#fff7ed'), 'sản phẩm muối tăng dần', 'salt product increases', AMBER
          )
        },
        {
          label: q('Base sẵn trong hộp mới', 'Base in fresh canister'),
          answer: 1,
          why: q('Lithium hydroxide là base dạng hạt trắng nạp sẵn trong hộp lọc mới.', 'Lithium hydroxide is the white pellet base loaded into every fresh canister.'),
          before: frame(
            canister(76, 54, 78, 74, CAN, 9),
            mystery(), 'base nằm sẵn trong hộp mới', 'base packed in fresh box', BLUE
          ),
          after: frame(
            canister(76, 54, 78, 74, CAN, 9),
            resultBox('B · LiOH', 'B · LiOH', BLUE, '#eff6ff'), 'hạt base lithium hydroxide', 'lithium hydroxide pellets', BLUE
          )
        },
        {
          label: q('Vơi dần khi hộp chạy', 'Used up over time'),
          answer: 1,
          why: q('Lithium hydroxide là chất tham gia phản ứng nên vơi dần khi hộp lọc chạy lâu.', 'Lithium hydroxide is consumed in the reaction, so it drops as the canister runs.'),
          before: frame(
            rect(46, 54, 36, 78, '#bfdbfe', BLUE, 2, 4) +
            rect(96, 82, 36, 50, '#bfdbfe', BLUE, 2, 4) +
            rect(146, 108, 36, 24, '#bfdbfe', BLUE, 2, 4) +
            S.arrow(56, 40, 166, 92, BLUE, 3),
            mystery(), 'vơi dần đi khi hộp chạy lâu', 'drops as canister runs', BLUE
          ),
          after: frame(
            rect(46, 54, 36, 78, '#bfdbfe', BLUE, 2, 4) +
            rect(96, 82, 36, 50, '#bfdbfe', BLUE, 2, 4) +
            rect(146, 108, 36, 24, '#bfdbfe', BLUE, 2, 4) +
            S.arrow(56, 40, 166, 92, BLUE, 3),
            resultBox('B · LiOH', 'B · LiOH', BLUE, '#eff6ff'), 'base LiOH vơi dần đi', 'base LiOH gets used up', BLUE
          )
        },
        {
          label: q('Là oxide acid', 'An acidic oxide'),
          answer: 0,
          why: q('Carbon dioxide (CO₂) là oxide acid, dễ phản ứng với base để tạo muối và nước.', 'Carbon dioxide (CO₂) is an acidic oxide that reacts with a base to form salt and water.'),
          before: frame(
            co2Dots([[72, 82], [96, 102], [116, 76]]) +
            S.arrow(128, 90, 162, 90, ORANGE, 3.5) +
            rect(168, 68, 36, 44, '#eff6ff', BLUE, 2, 6),
            mystery(), 'oxide acid phản ứng với base', 'acidic oxide meets base', ORANGE
          ),
          after: frame(
            co2Dots([[72, 82], [96, 102], [116, 76]]) +
            S.arrow(128, 90, 162, 90, ORANGE, 3.5) +
            rect(168, 68, 36, 44, '#eff6ff', BLUE, 2, 6),
            resultBox('A · CO₂', 'A · CO₂', ORANGE, '#fff7ed'), 'CO₂ là một oxide acid', 'CO₂ is an acidic oxide', ORANGE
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
    var TASK_IDS = ['c8vt-t1', 'c8vt-t2'];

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
            'Chưa khớp: ' + c.why.vi + ' Câu này tạm khoá; làm câu khác rồi quay lại.',
            'Not a match: ' + c.why.en + ' Case locked; try another then return.'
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
    draw: { path: path, rect: rect, dot: dot, cabin: cabin, canister: canister, fan: fan, person: person, co2Dots: co2Dots }
  };
  KL.registerWidget('c8-space-air/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
