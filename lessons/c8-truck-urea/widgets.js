/* Widget for c8-truck-urea: (1) whether a made-up change to a sample diesel truck
 * (long steady highway run, 5-ton load, older ceramic core, normal urea spray) lets
 * less, about the same, or more NO out of the exhaust; (2) matching six items inside
 * the exhaust system to their role (A: reactant, B: product, C: unchanged).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|g|kg|tấn|lít|L|%|°C|phút|giờ|tháng|năm|lần|lượt|miếng|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|g|kg|tons?|litres?|liters?|L|%|°C|minutes?|min|hours?|hr|months?|mo|years?|yr|times?|runs?|pieces?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    TRUCK_BLUE = '#2563eb', CAB_LIGHT = '#dbeafe', PIPE = '#475569',
    CORE_BG = '#fed7aa', CORE_LINE = '#ea580c', DROP = '#38bdf8',
    GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c',
    GRAY_TANK = '#94a3b8';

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

  /** Simple truck: two rounded blue rectangles + black wheels. */
  function truck(x, y, scale, bodyColor) {
    var sc = scale || 1;
    var fill = bodyColor || TRUCK_BLUE;
    return rect(x, y, 76 * sc, 42 * sc, fill, INK, 1.8, 6 * sc) +
      rect(x + 78 * sc, y + 12 * sc, 34 * sc, 30 * sc, TRUCK_BLUE, INK, 1.8, 6 * sc) +
      rect(x + 86 * sc, y + 17 * sc, 18 * sc, 12 * sc, CAB_LIGHT, LINE, 1.2, 3 * sc) +
      dot(x + 22 * sc, y + 44 * sc, 9 * sc, INK, '#475569', 1.6) +
      dot(x + 92 * sc, y + 44 * sc, 9 * sc, INK, '#475569', 1.6);
  }

  /** Diesel tank: horizontal gray cylinder. */
  function dieselTank(x, y, w, h) {
    return rect(x, y, w, h, GRAY_TANK, LINE, 1.8, h / 2) +
      rect(x + w * 0.65, y - 5, 10, 6, '#475569', LINE, 1.2, 2);
  }

  /** Urea tank: white box with blue cap. */
  function ureaTank(x, y, w, h, level) {
    var lv = level == null ? 0.72 : level;
    var inner = '';
    if (lv > 0) {
      var lh = Math.max(4, (h - 8) * lv);
      inner = rect(x + 4, y + h - 4 - lh, w - 8, lh, '#bae6fd', null, 0, 3);
    }
    return rect(x, y, w, h, '#ffffff', LINE, 1.8, 6) + inner +
      rect(x + w * 0.3, y - 8, w * 0.4, 9, BLUE, INK, 1.4, 3);
  }

  /** Dark gray exhaust pipe segment. */
  function exhaustPipe(x, y, w, h) {
    return rect(x, y, w, h, PIPE, INK, 1.6, 5);
  }

  /** Ceramic honeycomb core: light orange rectangle with grid lines. */
  function ceramicCore(x, y, w, h) {
    var s = rect(x, y, w, h, CORE_BG, CORE_LINE, 1.8, 5);
    for (var ix = x + 10; ix < x + w - 4; ix += 10) {
      s += path('M' + r1(ix) + ',' + r1(y + 4) + ' V' + r1(y + h - 4), CORE_LINE, 1.2);
    }
    for (var iy = y + 10; iy < y + h - 4; iy += 10) {
      s += path('M' + r1(x + 4) + ',' + r1(iy) + ' H' + r1(x + w - 4), CORE_LINE, 1.2);
    }
    return s;
  }

  /** Light blue spray droplets. */
  function sprayDrop(x, y, sc) {
    var k = sc || 1;
    var d = 'M' + r1(x) + ',' + r1(y - 7 * k) +
      ' Q' + r1(x + 6 * k) + ',' + r1(y + 1 * k) + ' ' + r1(x) + ',' + r1(y + 6 * k) +
      ' Q' + r1(x - 6 * k) + ',' + r1(y + 1 * k) + ' ' + r1(x) + ',' + r1(y - 7 * k) + ' Z';
    return '<path d="' + d + '" fill="' + DROP + '" stroke="' + BLUE + '" stroke-width="1.2"/>';
  }

  /** Atom circle: N blue, O red, H white with gray border. */
  function atom(cx, cy, kind, r) {
    var rad = r || 20;
    var fill = kind === 'N' ? '#2563eb' : kind === 'O' ? '#dc2626' : '#ffffff';
    var stroke = kind === 'H' ? '#64748b' : '#0f172a';
    var tCol = kind === 'H' ? INK : '#ffffff';
    return dot(cx, cy, rad, fill, stroke, 1.6) +
      '<text x="' + r1(cx) + '" y="' + r1(cy + 7) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + tCol + '">' + kind + '</text>';
  }

  /** Smoke puff with NO dots inside. */
  function noPuff(x, y, count) {
    var s = '';
    for (var i = 0; i < count; i++) {
      s += dot(x + (i % 3) * 26, y + Math.floor(i / 3) * 24, 9, '#cbd5e1', SLATE, 1.5);
    }
    return s;
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..188], y in [18..164]) */
  function truckCasePic(kind) {
    if (kind === 'paint') {
      return truck(36, 74, 1.15, '#eab308') +
        rect(48, 36, 26, 20, '#fef08a', '#ca8a04', 1.6, 4);
    }
    if (kind === 'newcore') {
      return exhaustPipe(26, 86, 152, 28) +
        ceramicCore(72, 74, 62, 52) +
        path('M103,44 V66 M96,59 L103,67 L110,59', GREEN, 3, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'halffreight') {
      return truck(36, 78, 1.15, TRUCK_BLUE) +
        rect(44, 48, 34, 24, '#e2e8f0', LINE, 1.6, 4) +
        path('M84,60 H108', SLATE, 2.2, ' stroke-dasharray="4 3"');
    }
    if (kind === 'empty') {
      return ureaTank(76, 48, 52, 76, 0) +
        crossMark(102, 88, 10);
    }
    if (kind === 'halfspray') {
      return ureaTank(36, 52, 42, 68, 0.7) +
        exhaustPipe(90, 74, 88, 28) +
        sprayDrop(126, 88, 1.0);
    }
    /* toolbox */
    return truck(36, 78, 1.15, TRUCK_BLUE) +
      rect(112, 42, 34, 22, '#94a3b8', LINE, 1.6, 3) +
      path('M120,42 V36 H138 V42', LINE, 2);
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'react') return atom(cx - 10, cy, 'N', 20) + atom(cx + 32, cy, 'O', 20);
    if (kind === 'prod') return atom(cx - 10, cy, 'N', 20) + atom(cx + 32, cy, 'N', 20);
    return ceramicCore(cx - 10, cy - 16, 48, 32);
  }

  /* ---------- Game 1: Less, same, or more NO out? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var NO_OPTS = [
    q('Ít NO hơn', 'Less NO'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều NO hơn', 'More NO')
  ];
  var NO_SHORT = [
    q('Ít NO hơn', 'Less NO'),
    q('Vẫn thế', 'Same'),
    q('Nhiều NO hơn', 'More NO')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'truck', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: NO_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var TRUCK_CASES = [
    s1Case('g1', 'paint', 'Sơn thùng', 'Paint body', 1,
      q('Giả sử chủ xe sơn lại thùng hàng sang màu khác, máy và ống xả giữ nguyên. NO thoát ra sao?',
        'Suppose the owner repaints the cargo box another color while engine and exhaust stay the same. How does NO out change?'),
      q('Màu sơn không đổi phản ứng trong ống xả nên lượng NO gần như vẫn thế.',
        'Box paint does not affect the exhaust reaction, so NO out stays about the same.')),
    s1Case('g2', 'newcore', 'Thay lõi mới', 'New core', 0,
      q('Giả sử thợ thay lõi gốm cũ đã mòn bằng lõi gốm mới cùng cỡ. NO thoát ra sao?',
        'Suppose a mechanic replaces the worn ceramic core with a new one of the same size. How does NO out change?'),
      q('Lõi mới có lớp chất xúc tác tốt hơn nên NO gặp NH₃ phản ứng nhiều hơn, thoát ra ít hơn.',
        'A fresh core helps NO meet NH₃ more effectively, so less NO exits.')),
    s1Case('g3', 'halffreight', 'Bớt nửa hàng', 'Half load', 0,
      q('Giả sử xe bỏ bớt một nửa số hàng nên máy chạy nhẹ hơn hẳn. NO thoát ra sao?',
        'Suppose the truck drops half its cargo so the engine works much lighter. How does NO out change?'),
      q('Máy chạy nhẹ hơn nên sinh ra ít NO hơn từ đầu, lượng NO thoát ra giảm theo.',
        'A lighter load creates less NO in the engine, so less NO exits.')),
    s1Case('g4', 'empty', 'Bình cạn khô', 'Empty tank', 2,
      q('Giả sử bình dung dịch nắp xanh cạn khô giữa chuyến đi. NO thoát ra sao?',
        'Suppose the blue-capped solution tank runs completely dry mid-trip. How does NO out change?'),
      q('Không còn NH₃ để phản ứng với NO nên NO thoát ra nhiều hơn hẳn.',
        'With no NH₃ left to react with NO, much more NO escapes.')),
    s1Case('g5', 'halfspray', 'Phun nửa mức', 'Half spray', 2,
      q('Giả sử bộ phun chỉ phun được nửa lượng dung dịch cần dùng. NO thoát ra sao?',
        'Suppose the injector delivers only half the needed spray. How does NO out change?'),
      q('NH₃ bị thiếu nên một phần NO không kịp phản ứng và thoát ra nhiều hơn.',
        'NH₃ runs short, leaving more NO unreacted as it exits.')),
    s1Case('g6', 'toolbox', 'Đổi hộp đồ', 'Move box', 1,
      q('Giả sử tài xế dời hộp đồ nghề từ ghế phụ ra sau ghế lái. NO thoát ra sao?',
        'Suppose the driver moves a toolbox from the passenger seat behind the cab seat. How does NO out change?'),
      q('Đổi chỗ hộp đồ nghề không đụng tới máy hay ống xả nên NO gần như vẫn thế.',
        'Moving a toolbox changes nothing in the engine or exhaust, so NO stays about the same.'))
  ];

  /* ---------- Game 2: What is it in the exhaust? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var ROLE_ROWS = [
    ['react', 'Chất tham gia', 'Reactant'],
    ['prod', 'Sản phẩm', 'Product'],
    ['keep', 'Không bị đổi', 'Unchanged']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'role', rows: ROLE_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var ROLES = [
    s2Case('r1', 0,
      q('Khí NO có trong khói máy dầu.',
        'NO gas in diesel engine exhaust.'),
      q('NO tham gia phản ứng với NH₃ nên là chất tham gia.',
        'NO enters the reaction with NH₃, so it is a reactant.')),
    s2Case('r2', 2,
      q('Chất xúc tác phủ trên lõi gốm.',
        'Catalyst coating on the ceramic core.'),
      q('Chất xúc tác giúp phản ứng chạy nhanh hơn mà không bị biến đổi.',
        'A catalyst speeds up the reaction without being used up.')),
    s2Case('r3', 2,
      q('Vỏ thép của ống xả.',
        'Steel shell of the exhaust pipe.'),
      q('Vỏ thép chỉ dẫn khói đi qua, không tham gia phản ứng hoá học.',
        'The steel pipe only guides exhaust and does not react chemically.')),
    s2Case('r4', 1,
      q('Hơi nước mang nguyên tử H lấy từ ammonia.',
        'Water vapour carrying H atoms from ammonia.'),
      q('Hơi nước được tạo thành sau phản ứng nên là sản phẩm.',
        'Water vapour forms during the reaction, so it is a product.')),
    s2Case('r5', 1,
      q('Khí nitrogen ghép từ N của NO và N của ammonia.',
        'Nitrogen gas built from N in NO and N in ammonia.'),
      q('Khí N₂ là chất mới sinh ra sau phản ứng nên là sản phẩm.',
        'N₂ gas is newly formed in the reaction, so it is a product.')),
    s2Case('r6', 0,
      q('Ammonia do urea đổi thành trong ống xả nóng.',
        'Ammonia formed from urea in the hot exhaust.'),
      q('NH₃ kết hợp với NO để tạo N₂ và nước nên là chất tham gia.',
        'NH₃ reacts with NO to make N₂ and water, so it is a reactant.'))
  ];

  var GAMES = [
    {
      id: 'truck', task: 'c8hy-t1',
      name: q('NO thoát ra ít hơn hay nhiều hơn?', 'Less or more NO out?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với xe mẫu (chạy đều đường dài, chở 5 tấn hàng, lõi gốm cũ, phun đúng mức). Con đoán lượng NO thoát ra.',
        'All cases are made up, changing one thing from the sample truck (steady highway run, 5-ton load, older core, normal spray). Predict NO out.'),
      cases: TRUCK_CASES
    },
    {
      id: 'role', task: 'c8hy-t2',
      name: q('Trong ống xả, nó là gì?', 'What is it in the exhaust?'),
      rule: q('Đọc từng ý rồi chọn: A Chất tham gia, B Sản phẩm hay C Không bị đổi.',
        'Read each item and pick: A Reactant, B Product, or C Unchanged.'),
      cases: ROLES
    }
  ];

  var NEED = 4;

  function drawTruck(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += truckCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'less' : c.answer === 1 ? 'same' : 'more';
      var count = c.answer === 0 ? 1 : c.answer === 1 ? 3 : 6;
      s += '<g class="found" data-state="' + st + '">' +
        rect(234, 38, 132, 114, '#f8fafc', LINE, 1.5, 10) +
        noPuff(264, 80, count) + '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'NO sao?', 'NO?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = NO_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawRole(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(68, yc, row[0]) +
        KL.svg.t(236, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'truck' ? drawTruck(c, done) : drawRole(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-truck-urea-w', '.c8hy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8hy .wk-seg{flex-wrap:wrap}.c8hy .wk-seg button{min-height:46px;min-width:48px}.c8hy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8hy'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'truck' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, TRUCK_CASES: TRUCK_CASES, ROLES: ROLES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, truck: truck, dieselTank: dieselTank,
      ureaTank: ureaTank, exhaustPipe: exhaustPipe, ceramicCore: ceramicCore,
      sprayDrop: sprayDrop, atom: atom, noPuff: noPuff, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-truck-urea/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
