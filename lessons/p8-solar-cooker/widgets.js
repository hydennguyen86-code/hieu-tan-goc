/* Widget for p8-solar-cooker: (1) whether a made-up change to a sample solar cooker
 * (1 m dish, 2 L water, strong sun, light wind) makes water boil slower, about the same,
 * or faster; (2) matching six scenes to how heat travels (A: radiation, B: conduction,
 * C: convection). Every guess comes before its result; only the first guess counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km\/h|m|cm|lít|L|J|%|°C|giờ|phút|giây|lần|nồi|bếp|li|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km\/h|m|cm|litres?|liters?|L|J|%|°C|hours?|hr|minutes?|min|seconds?|s|times?|pots?|cookers?|cups?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SILVER = '#cbd5e1', POT_GRAY = '#94a3b8', SUN_Y = '#facc15',
    ORANGE = '#ea580c', HOT_RED = '#ef4444', WATER = '#bae6fd',
    GREEN = '#15803d', RED = '#dc2626';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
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

  /** Concave shiny dish opening upward, with stand below. */
  function dish(cx, cy, w, standCol) {
    var hw = w / 2, depth = Math.round(w * 0.26);
    var d = 'M' + r1(cx - hw) + ',' + r1(cy) +
      ' Q' + r1(cx) + ',' + r1(cy + depth * 2) + ' ' + r1(cx + hw) + ',' + r1(cy);
    var st = standCol || LINE;
    return path(d, LINE, 8, ' stroke-linecap="round"') +
      path(d, SILVER, 4.5, ' stroke-linecap="round"') +
      path('M' + r1(cx) + ',' + r1(cy + depth + 4) + ' V' + r1(cy + depth + 24) +
        ' M' + r1(cx - 18) + ',' + r1(cy + depth + 24) + ' H' + r1(cx + 18), st, 3.5, ' stroke-linecap="round"');
  }

  /** Rounded gray pot with two side handles and optional water level (0..1). */
  function pot(cx, cy, w, h, waterLevel) {
    var x = cx - w / 2, y = cy - h / 2;
    var out = path('M' + r1(x - 7) + ',' + r1(y + 8) + ' H' + r1(x) +
      ' M' + r1(x + w) + ',' + r1(y + 8) + ' H' + r1(x + w + 7), LINE, 3, ' stroke-linecap="round"') +
      rect(x, y, w, h, POT_GRAY, LINE, 1.8, 5);
    if (waterLevel > 0) {
      var wh = Math.max(4, (h - 6) * waterLevel);
      out += rect(x + 3, y + h - 3 - wh, w - 6, wh, WATER, null, 0, 2);
    }
    return out;
  }

  /** Yellow sun with short rays. */
  function sun(cx, cy, r) {
    var rad = r || 12, s = dot(cx, cy, rad, SUN_Y, ORANGE, 1.6);
    for (var i = 0; i < 8; i++) {
      var a = (i * Math.PI) / 4;
      s += path('M' + r1(cx + Math.cos(a) * (rad + 3)) + ',' + r1(cy + Math.sin(a) * (rad + 3)) +
        ' L' + r1(cx + Math.cos(a) * (rad + 8)) + ',' + r1(cy + Math.sin(a) * (rad + 8)), ORANGE, 1.8, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Thin orange ray arrow. */
  function ray(x1, y1, x2, y2) {
    return KL.svg.arrow(x1, y1, x2, y2, ORANGE);
  }

  /** Orange-red concentrated hot spot under pot bottom. */
  function hotSpot(cx, cy, r) {
    return dot(cx, cy, r || 6, HOT_RED, ORANGE, 1.4);
  }

  /** Cloud shape for shade case. */
  function cloud(cx, cy) {
    return dot(cx - 16, cy + 2, 12, '#cbd5e1', SLATE, 1.4) +
      dot(cx, cy - 4, 15, '#cbd5e1', SLATE, 1.4) +
      dot(cx + 18, cy + 2, 12, '#cbd5e1', SLATE, 1.4);
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..188], y in [18..164]) */
  function cookerCasePic(kind) {
    if (kind === 'paint') {
      return sun(44, 38, 10) + dish(104, 104, 92, '#eab308') + pot(104, 80, 34, 24, 0.5) + hotSpot(104, 96, 5);
    }
    if (kind === 'cloud') {
      return sun(46, 38, 10) + cloud(72, 46) + dish(104, 104, 92) + pot(104, 80, 34, 24, 0.5);
    }
    if (kind === 'morewater') {
      return sun(44, 38, 10) + dish(104, 108, 92) + pot(104, 80, 44, 32, 0.92) + hotSpot(104, 100, 5);
    }
    if (kind === 'bigdish') {
      return sun(42, 34, 10) + dish(104, 98, 134) + pot(104, 74, 34, 24, 0.5) + hotSpot(104, 90, 6);
    }
    if (kind === 'lesswater') {
      return sun(44, 38, 10) + dish(104, 104, 92) + pot(104, 80, 34, 24, 0.25) + hotSpot(104, 96, 5);
    }
    /* chair moved */
    return sun(44, 38, 10) + dish(90, 104, 86) + pot(90, 80, 32, 22, 0.5) + hotSpot(90, 95, 5) +
      path('M152,102 V142 M152,122 H174 V142', SLATE, 2.5, ' stroke-linecap="round"');
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'rad') return sun(cx - 10, cy, 8) + ray(cx + 2, cy, cx + 22, cy);
    if (kind === 'cond') return rect(cx - 18, cy - 6, 36, 12, POT_GRAY, LINE, 1.5, 3) + dot(cx - 12, cy, 4, HOT_RED);
    return rect(cx - 16, cy - 14, 32, 28, WATER, BLUE, 1.4, 4) +
      path('M' + cx + ',' + (cy + 8) + ' V' + (cy - 8) + ' M' + (cx - 5) + ',' + (cy - 3) + ' L' + cx + ',' + (cy - 9) + ' L' + (cx + 5) + ',' + (cy - 3),
        ORANGE, 2.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /* ---------- Game 1: Slower, same, or faster? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var BOIL_OPTS = [
    q('Chậm hơn', 'Slower'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhanh hơn', 'Faster')
  ];
  var BOIL_SHORT = [
    q('Chậm hơn', 'Slower'),
    q('Vẫn thế', 'Same'),
    q('Nhanh hơn', 'Faster')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'cooker', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: BOIL_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var COOKER_CASES = [
    s1Case('g1', 'paint', 'Sơn chân bếp', 'Paint stand', 1,
      q('Giả sử người ta sơn lại chân đỡ dưới gầm bếp sang màu khác. Nước sôi ra sao?',
        'Suppose workers repaint the metal stand under the dish another color. How does boiling change?'),
      q('Màu chân bếp không đổi năng lượng dồn về nồi nên nước sôi gần như vẫn thế.',
        'Stand color does not change energy reaching the pot, so boiling time stays about the same.')),
    s1Case('g2', 'cloud', 'Mây che nắng', 'Half cloudy', 0,
      q('Giả sử mây che kín nắng hết một nửa thời gian đun. Nước sôi ra sao?',
        'Suppose clouds cover the sun for half of the cooking time. How does boiling change?'),
      q('Năng lượng dồn về nồi ít hẳn đi trong lúc có mây nên nước sôi chậm hơn.',
        'Far less energy reaches the pot while clouded, so the water boils slower.')),
    s1Case('g3', 'morewater', '4 lít nước', '4 L water', 0,
      q('Giả sử người lớn đổ thêm cho đủ 4 lít nước thay vì 2 lít. Nước sôi ra sao?',
        'Suppose an adult fills 4 L of water instead of 2 L. How does boiling change?'),
      q('Lượng nước nhiều gấp đôi nên cần nhiều năng lượng hơn, nước sôi chậm hơn.',
        'Twice as much water needs more thermal energy, so it boils slower.')),
    s1Case('g4', 'bigdish', 'Chảo 1,4 m', '1.4 m dish', 2,
      q('Giả sử đổi sang cái chảo rộng 1,4 m cùng độ bóng, lượng nước giữ nguyên. Nước sôi ra sao?',
        'Suppose you switch to a shiny 1.4 m dish with the same water. How does boiling change?'),
      q('Mặt chảo rộng hứng được nhiều nắng hơn nên dồn nhiều năng lượng hơn, sôi nhanh hơn.',
        'A wider dish gathers more sunlight and sends more energy to the pot, boiling faster.')),
    s1Case('g5', 'lesswater', '1 lít nước', '1 L water', 2,
      q('Giả sử chỉ nấu 1 lít nước thay vì 2 lít trên cùng bếp mẫu. Nước sôi ra sao?',
        'Suppose you heat only 1 L of water instead of 2 L on the same cooker. How does boiling change?'),
      q('Lượng nước ít đi một nửa nên cần ít năng lượng hơn, nước sôi nhanh hơn.',
        'Half as much water needs less energy to heat, so it boils faster.')),
    s1Case('g6', 'chair', 'Dời ghế sau', 'Move chair', 1,
      q('Giả sử người nhà dời cái ghế đang để sau lưng bếp đi chỗ khác. Nước sôi ra sao?',
        'Suppose someone moves a chair sitting behind the cooker out of the way. How does boiling change?'),
      q('Ghế ở sau bếp không che nắng hay đổi lượng nước nên nước sôi gần như vẫn thế.',
        'A chair behind the dish neither blocks sun nor changes water, so boiling stays about the same.'))
  ];

  /* ---------- Game 2: How is heat moving? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var WAY_ROWS = [
    ['rad', 'Bức xạ nhiệt', 'Radiation'],
    ['cond', 'Dẫn nhiệt', 'Conduction'],
    ['conv', 'Đối lưu', 'Convection']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'way', rows: WAY_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var WAYS = [
    s2Case('w1', 0,
      q('Nắng từ mặt trời truyền thẳng tới mặt chảo.',
        'Sunlight travels straight from the sun to the dish.'),
      q('Năng lượng từ mặt trời truyền qua khoảng trống bằng bức xạ nhiệt.',
        'Energy from the sun crosses space by thermal radiation.')),
    s2Case('w2', 2,
      q('Nước nóng ở đáy nồi nổi lên trên, nước nguội chìm xuống.',
        'Hot water at the pot bottom rises while cooler water sinks.'),
      q('Dòng nước nóng lên, nguội xuống mang nhiệt đi là đối lưu.',
        'Rising hot water and sinking cool water form convection.')),
    s2Case('w3', 2,
      q('Không khí nóng quanh thân nồi bay lên cao.',
        'Hot air around the pot sides rises upward.'),
      q('Dòng không khí nóng đi lên mang theo nhiệt là đối lưu.',
        'A rising stream of hot air carrying heat is convection.')),
    s2Case('w4', 1,
      q('Nhiệt đi từ mặt ngoài đáy nồi qua lớp kim loại vô trong.',
        'Heat passes from outside the pot base through metal to the inside.'),
      q('Nhiệt truyền trực tiếp qua lớp kim loại rắn là dẫn nhiệt.',
        'Heat moving through solid metal is conduction.')),
    s2Case('w5', 1,
      q('Cán muỗng kim loại nóng dần khi đầu muỗng nằm trong nước nóng.',
        'A metal spoon handle warms up when its bowl sits in hot water.'),
      q('Nhiệt truyền dọc theo thanh kim loại rắn là dẫn nhiệt.',
        'Heat travelling along a solid metal spoon is conduction.')),
    s2Case('w6', 0,
      q('Nắng dội từ mặt chảo bóng đi thẳng tới đáy nồi.',
        'Sunlight reflects from the shiny dish straight to the pot base.'),
      q('Tia nắng dội đi thẳng qua không khí tới đáy nồi là bức xạ nhiệt.',
        'Reflected sun rays travelling straight to the pot base are radiation.'))
  ];

  var GAMES = [
    {
      id: 'cooker', task: 'p8qt-t1',
      name: q('Ấm nước sôi chậm hơn hay nhanh hơn?', 'Does water boil slower or faster?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với bếp mẫu (chảo rộng 1 m, nấu 2 lít nước, nắng gắt, gió nhẹ). Con đoán ấm nước sôi ra sao.',
        'All cases are made up, changing one thing from the sample cooker (1 m dish, 2 L water, strong sun, light wind). Predict how fast it boils.'),
      cases: COOKER_CASES
    },
    {
      id: 'way', task: 'p8qt-t2',
      name: q('Nhiệt đang truyền cách nào?', 'How is heat moving?'),
      rule: q('Đọc từng cảnh rồi chọn: A Bức xạ nhiệt, B Dẫn nhiệt hay C Đối lưu.',
        'Read each scene and pick: A Radiation, B Conduction, or C Convection.'),
      cases: WAYS
    }
  ];

  var NEED = 4;

  function drawCooker(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += cookerCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'slower' : c.answer === 1 ? 'same' : 'faster';
      var bars = c.answer === 0 ? 1 : c.answer === 1 ? 2 : 3;
      var inner = pot(300, 104, 48, 36, 0.7);
      for (var i = 0; i < bars; i++) {
        var bx = 282 + i * 18;
        inner += path('M' + bx + ',78 Q' + (bx - 5) + ',64 ' + bx + ',52', ORANGE, 2.8, ' stroke-linecap="round"');
      }
      s += '<g class="found" data-state="' + st + '">' +
        rect(234, 34, 132, 120, '#f8fafc', LINE, 1.5, 10) + inner + '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Sôi sao?', 'Boil?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = BOIL_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawWay(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(72, yc, row[0]) +
        KL.svg.t(232, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'cooker' ? drawCooker(c, done) : drawWay(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-solar-cooker-w', '.p8qt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8qt .wk-seg{flex-wrap:wrap}.p8qt .wk-seg button{min-height:46px;min-width:48px}.p8qt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8qt'), redraw = [];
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'cooker' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, COOKER_CASES: COOKER_CASES, WAYS: WAYS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, dish: dish, pot: pot, sun: sun,
      ray: ray, hotSpot: hotSpot, cloud: cloud, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-solar-cooker/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
