/* Widget for c8-biogas: (1) whether a made-up change to a baseline biogas tank
 * (waste from 10 pigs, ~1 m³ gas per day) yields more, about the same, or less gas;
 * (2) what six observations around a biogas tank tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|con|tháng|tuần|ngày|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|pigs?|months?|weeks?|days?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', SOIL = '#a16207', DOME = '#94a3b8',
    SLURRY = '#6b7240', GAS = '#fef08a', PIPE = '#64748b';

  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  function tankPic(kind) {
    var s = rect(18, 86, 168, 72, '#fde68a', SOIL, 1.4, 8) +
      path('M52,148 A50,50 0 0,1 152,148 Z', LINE, 2, ' fill="' + DOME + '"') +
      path('M60,118 Q102,94 144,118 Z', LINE, 1, ' fill="' + GAS + '"') +
      rect(60, 118, 84, 30, SLURRY, LINE, 1.2, 4) +
      rect(24, 62, 26, 26, kind === 'paint' ? '#38bdf8' : '#e2e8f0', LINE, 1.4, 4) +
      rect(154, 66, 24, 22, '#e2e8f0', LINE, 1.4, 4) +
      path('M102,98 V40 H156', PIPE, 3);
    if (kind === 'fewerPigs') {
      s += dot(44, 42, 6, '#f472b6', INK) + dot(62, 42, 6, '#f472b6', INK) +
        dot(80, 42, 6, '#f472b6', INK) + dot(98, 42, 6, '#f472b6', INK);
    } else if (kind === 'addCow') {
      s += rect(34, 30, 36, 22, '#ffffff', INK, 1.5, 6) + dot(46, 38, 4, INK) + dot(60, 44, 3, INK);
    } else if (kind === 'chopVeg') {
      s += dot(42, 40, 7, '#22c55e', GREEN) + dot(58, 44, 6, '#f97316', '#c2410c') + dot(72, 38, 6, '#22c55e', GREEN);
    } else if (kind === 'paint') {
      s += path('M46,36 L58,52', '#0284c7', 4) + rect(36, 28, 16, 12, '#38bdf8', '#0284c7', 1.2, 2);
    } else if (kind === 'newStove') {
      s += rect(138, 30, 38, 18, '#e2e8f0', INK, 1.5, 4) + dot(157, 26, 4, BLUE);
    } else {
      s += dot(152, 34, 10, '#facc15', '#ca8a04') + rect(34, 44, 44, 10, '#d97706', SOIL, 1.2, 3);
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'cleanPot') return rect(cx - 10, cy - 5, 20, 12, '#e2e8f0', INK, 1.4, 3) + dot(cx, cy + 9, 3, BLUE);
    if (kind === 'soot') return rect(cx - 10, cy - 5, 20, 12, '#1e293b', INK, 1.4, 3);
    if (kind === 'plant') return path('M' + cx + ',' + (cy + 9) + ' V' + (cy - 4), GREEN, 2.2) + dot(cx - 5, cy - 2, 5, '#22c55e', GREEN) + dot(cx + 5, cy - 2, 5, '#22c55e', GREEN);
    if (kind === 'gauge') return dot(cx, cy, 10, '#ffffff', LINE) + path('M' + cx + ',' + cy + ' L' + (cx + 6) + ',' + (cy - 5), BLUE, 2.2);
    if (kind === 'drop') return dot(cx, cy + 2, 7, '#38bdf8', '#0284c7');
    if (kind === 'wait') return dot(cx, cy, 10, '#ffffff', LINE) + path('M' + cx + ',' + cy + ' V' + (cy - 6) + ' M' + cx + ',' + cy + ' H' + (cx + 5), LINE, 2);
    if (kind === 'warn') return path('M' + cx + ',' + (cy - 9) + ' L' + (cx + 10) + ',' + (cy + 8) + ' H' + (cx - 10) + ' Z', RED, 2, ' fill="#fef3c7"');
    return dot(cx, cy, 8, '#cbd5e1', LINE);
  }

  /* ---------- Game 1: More or less gas? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var GAS_OPTS = [
    q('Nhiều hơn', 'More'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Less')
  ];
  var GAS_SHORT = [
    q('Nhiều hơn', 'More'),
    q('Vẫn thế', 'Unchanged'),
    q('Ít hơn', 'Less')
  ];
  function g1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'gas', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: GAS_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var GAS_CASES = [
    g1Case('g1', 'fewerPigs', 'Còn 4 con', '4 pigs left', 2,
      q('Giả sử nhà bán bớt heo, trong chuồng chỉ còn 4 con nạp vào hầm mẫu. Lượng khí mỗi ngày thế nào?',
        'Suppose the farm sells pigs until only 4 pigs feed the baseline tank. Daily gas volume?'),
      q('Giả sử tụt còn khoảng 0,4 m³: ít chất hữu cơ nạp vào hơn nên vi sinh vật tạo ít khí hơn.',
        'Supposed: drops to about 0.4 m³—less organic waste fed means less gas made.')),
    g1Case('g2', 'addCow', 'Thêm phân bò', 'Cow waste', 0,
      q('Giả sử nhận thêm chất thải của mấy con bò nhà bên khi hầm mẫu vẫn còn chỗ chứa. Lượng khí mỗi ngày thế nào?',
        'Suppose the tank also receives waste from neighbouring cows while still having space. Daily gas?'),
      q('Giả sử tăng lên khoảng 1,5 m³: thêm chất hữu cơ tươi giúp vi sinh vật sinh thêm khí.',
        'Supposed: rises to about 1.5 m³—extra fresh organic waste yields more gas.')),
    g1Case('g3', 'chopVeg', 'Thêm rau băm', 'Chopped veg', 0,
      q('Giả sử trộn thêm rau củ hư đã băm nhỏ vào bể trộn của hầm mẫu. Lượng khí mỗi ngày thế nào?',
        'Suppose chopped spoiled vegetables are mixed into the baseline tank inlet. Daily gas?'),
      q('Giả sử tăng lên khoảng 1,3 m³: rau củ băm là chất hữu cơ dễ phân giải nên thêm khí.',
        'Supposed: rises to about 1.3 m³—chopped vegetables add easily broken-down organic matter.')),
    g1Case('g4', 'paint', 'Sơn bể trộn', 'Paint tank', 1,
      q('Giả sử quét lớp sơn màu mới lên mặt ngoài thành bể trộn, lượng nạp giữ nguyên. Lượng khí mỗi ngày thế nào?',
        'Suppose you paint the outside wall of the mixing pit while keeping input equal. Daily gas?'),
      q('Giả sử vẫn khoảng 1 m³: sơn mặt ngoài bể không đổi lượng chất hữu cơ hay vi sinh vật trong hầm.',
        'Supposed: stays around 1 m³—outer paint changes neither waste input nor microbes inside.')),
    g1Case('g5', 'newStove', 'Đổi bếp mới', 'New stove', 1,
      q('Giả sử thay cái bếp gas trong nhà bằng bếp mới đẹp hơn, mọi thứ ở hầm giữ nguyên. Lượng khí hầm sinh ra thế nào?',
        'Suppose you install a shiny new kitchen stove while the tank stays unchanged. Daily gas made?'),
      q('Giả sử vẫn khoảng 1 m³: đổi bếp trong nhà không làm hầm dưới đất sinh thêm hay bớt khí.',
        'Supposed: stays around 1 m³—a new kitchen stove does not change gas produced underground.')),
    g1Case('g6', 'driedWaste', 'Phơi 1 tháng', 'Dried 1 mo', 2,
      q('Giả sử đem phân phơi ngoài sân cả tháng cho khô mục rồi mới đổ xuống hầm mẫu. Lượng khí mỗi ngày thế nào?',
        'Suppose waste dries outside for a whole month before entering the tank. Daily gas?'),
      q('Giả sử tụt còn khoảng 0,3 m³: nhiều phần dễ phân giải đã mất bớt ngoài trời trước khi vào hầm.',
        'Supposed: drops to about 0.3 m³—much easily broken-down matter already broke down outside.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 0, 2, 2, 2, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    g2Case('s1', [
      ['soot', 'Lửa hầm nguội hơn', 'Cooler flame'],
      ['cleanPot', 'Cháy sạch, ít muội', 'Burns clean, low soot'],
      ['drop', 'Hơi nước rửa đáy nồi', 'Steam washes the pot']
    ], 1,
      q('Đáy nồi nấu bằng khí từ hầm ít bám đen hơn hẳn so với nấu củi. Dấu này nói gì?',
        'Pot bottoms cooked over biogas stay far cleaner than over wood fires. What does this clue say?'),
      q('Methane cháy khá sạch, tạo ít muội đen bám đáy nồi hơn đốt củi.',
        'Methane burns fairly cleanly, leaving far less black soot than wood.')),
    g2Case('s2', [
      ['plant', 'Còn chất cho cây', 'Nutrients for plants'],
      ['soot', 'Chỉ còn nước lã', 'Only plain water left'],
      ['warn', 'Cây hút khí methane', 'Plants take methane']
    ], 0,
      q('Nước và bã chảy ra bể bên kia đem pha tưới vườn, cây vẫn xanh tốt. Dấu này nói gì?',
        'Liquid and slurry leaving the outlet make garden plants grow green. What does this clue say?'),
      q('Phần nước và bã sau hầm vẫn giữ lại chất dinh dưỡng có ích cho cây trồng.',
        'The outlet slurry still keeps nutrients that help plants grow.')),
    g2Case('s3', [
      ['drop', 'Khí nở ra vì lạnh', 'Cold expands the gas'],
      ['soot', 'Đồng hồ tự chạy sai', 'Gauge is broken'],
      ['gauge', 'Vi sinh vật đang làm', 'Microbes still work']
    ], 2,
      q('Cả đêm không ai nạp thêm gì mà kim đồng hồ đo khí trên ống vẫn nhích lên. Dấu này nói gì?',
        'Overnight with nothing added, the gas pressure gauge still creeps upward. What does this clue say?'),
      q('Vi sinh vật trong hầm vẫn tiếp tục phân giải chất hữu cơ và sinh thêm khí.',
        'Microbes inside the tank keep breaking down organic matter and producing gas.')),
    g2Case('s4', [
      ['soot', 'Nước thải trào lên', 'Waste spilled over'],
      ['plant', 'Nước mưa ngấm vào', 'Rain soaked in'],
      ['drop', 'Khí có lẫn hơi nước', 'Gas holds water vapor']
    ], 2,
      q('Khúc ống dẫn khí nằm thấp nhất thường đọng lại nước bên trong. Dấu này nói gì?',
        'The lowest dip in the gas pipe collects liquid water inside. What does this clue say?'),
      q('Khí đi ra khỏi hầm có lẫn hơi nước nên gặp lạnh sẽ đọng lại ở chỗ thấp.',
        'Gas leaving the tank carries water vapor that condenses at the lowest point.')),
    g2Case('s5', [
      ['soot', 'Hầm bị xây sai', 'Tank built wrong'],
      ['drop', 'Ống dẫn còn quá dài', 'Pipe is too long'],
      ['wait', 'Vi sinh vật cần lâu', 'Microbes need time']
    ], 2,
      q('Hầm mới xây xong và bắt đầu nạp phải chờ vài tuần mới bật được bếp. Dấu này nói gì?',
        'A newly built and loaded tank takes several weeks before the stove lights. What does this clue say?'),
      q('Vi sinh vật cần thời gian để sinh sôi đủ đông rồi mới tạo đủ khí đốt.',
        'Microbes need time to multiply before producing enough fuel gas.')),
    g2Case('s6', [
      ['cleanPot', 'Heo ăn trứng thối', 'Pigs ate bad eggs'],
      ['warn', 'Khí độc, báo lớn', 'Toxic gas, tell adult'],
      ['plant', 'Mùi của hơi nước', 'Smell of water vapor']
    ], 1,
      q('Đứng từ xa gần khu hầm vẫn thoảng thấy mùi trứng thối. Dấu này nói gì?',
        'Even standing back near the tank area you catch a rotten-egg smell. What does this clue say?'),
      q('Trong khí có lẫn một ít khí độc mùi trứng thối: cần tránh ra xa và báo người lớn ngay.',
        'A trace of toxic rotten-egg gas is present: step back and tell an adult right away.'))
  ];

  var GAMES = [
    {
      id: 'gas', task: 'c8bg-t1',
      name: q('Nhiều khí hơn hay ít khí hơn?', 'More gas or less?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với hầm mẫu (chất thải 10 con heo, 1 m³ khí mỗi ngày). Con đoán nhiều hay ít hơn.',
        'All cases are supposed, changing one thing from baseline (10 pigs’ waste, 1 m³ gas per day). Predict more or less.'),
      cases: GAS_CASES
    },
    {
      id: 'sign', task: 'c8bg-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quanh hầm biogas rồi chọn một trong ba ý A, B, C.',
        'Read each observation around a biogas tank, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawGas(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += tankPic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'less';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 82 : 28;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
      var cnt = c.answer === 0 ? 5 : c.answer === 1 ? 3 : 1;
      s += '<g class="found" data-state="' + st + '">';
      for (var k = 0; k < cnt; k++) {
        var bx = 250 + k * 25;
        s += dot(bx, 68 - (k % 2) * 14, 7, GAS, '#ca8a04');
      }
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="bg-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nhiều / ít?', 'More / less?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = GAS_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'gas' ? drawGas(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-biogas-w', '.c8bg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8bg .wk-seg{flex-wrap:wrap}.c8bg .wk-seg button{min-height:46px;min-width:48px}.c8bg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8bg'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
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
        var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'gas' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAS_CASES: GAS_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('c8-biogas/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
