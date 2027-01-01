/* Widget for c8-tomato-glasshouse:
 * (1) Do tomatoes make sugar slower, almost the same, or faster after one supposed change
 *     from a sample glasshouse (mild sunny noon, closed glasshouse, enough water, no added CO2):
 *     repaint door, pull half-shade curtain, forget watering so leaves wilt, blow clean CO2 under
 *     leaves, open roof vent for outside breeze, swap variety name sign.
 *     Answer places: [1, 0, 0, 2, 2, 1].
 * (2) What forms when each substance burns completely (A: CO2 and water / B: water only / C: solid oxide):
 *     methane in glasshouse furnace, aluminium shavings in oxygen jar, heated copper wire in lab,
 *     hydrogen in rocket engine, hydrogen in teacher's test tube, candle wax.
 *     Answer places: [0, 2, 2, 1, 1, 0].
 * Every guess comes before its result; only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|m³|m|cm|câu|con|ngày|giờ|buồng|ô|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg|m³|m|cm|cases?|days?|hours?|chambers?|squares?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#eff6ff', SURF = '#0284c7', BLUE = '#1d4ed8', WATER = '#7dd3fc',
    GREEN = '#15803d', RED = '#dc2626', YELLOW = '#facc15', AMBER = '#d97706';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  function co2Mol(x, y, s) {
    var k = s || 1;
    return dot(x - 6 * k, y, 3.5 * k, RED) + dot(x, y, 4 * k, LINE) + dot(x + 6 * k, y, 3.5 * k, RED);
  }
  function tomatoPlant(x, y, wilted) {
    var col = wilted ? '#a16207' : GREEN;
    var s = path('M' + x + ',' + y + ' V' + (y - 40), col, 3.2, ' stroke-linecap="round"');
    if (wilted) {
      s += path('M' + x + ',' + (y - 26) + ' Q' + (x - 10) + ',' + (y - 22) + ' ' + (x - 14) + ',' + (y - 12), col, 2.4) +
        path('M' + x + ',' + (y - 20) + ' Q' + (x + 10) + ',' + (y - 16) + ' ' + (x + 14) + ',' + (y - 8), col, 2.4);
    } else {
      s += path('M' + x + ',' + (y - 28) + ' L' + (x - 12) + ',' + (y - 34) + ' M' + x + ',' + (y - 20) + ' L' + (x + 12) + ',' + (y - 26), col, 2.6);
    }
    return s + dot(x - 7, y - 16, 4.2, RED) + dot(x + 7, y - 24, 4.2, RED);
  }
  function glasshouse(x, y, w, h, roofOpen) {
    var mid = x + w / 2, top = y, eave = y + 32;
    var s = '<polygon points="' + x + ',' + eave + ' ' + mid + ',' + top + ' ' + (x + w) + ',' + eave + ' ' + (x + w) + ',' + (y + h) + ' ' + x + ',' + (y + h) + '" fill="#ffffff" fill-opacity="0.72" stroke="' + SLATE + '" stroke-width="2"/>';
    if (roofOpen) {
      s += path('M' + (mid + 8) + ',' + (top + 6) + ' L' + (mid + 34) + ',' + (top - 2), SURF, 3, ' stroke-linecap="round"');
    }
    return s;
  }

  var SUGAR_OPTS = [
    q('Chậm hơn', 'Slower'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Nhanh hơn', 'Faster')
  ];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'sugar', kind: kind, tag: tag, keys: [0, 1, 2], opts: SUGAR_OPTS, answer: answer, ask: ask, why: why };
  }
  var SUGAR_CASES = [
    sCase('s1', 'door', q('sơn lại cửa', 'repaint door'), 1,
      q('Giả sử nhà kính mẫu đóng kín, trưa nắng vừa, đủ nước, chưa thổi thêm khí. Nếu sơn lại cánh cửa ra vô, cây làm đường ra sao?',
        'Suppose the sample glasshouse is closed on a mild sunny noon with enough water and no added gas. If the door is repainted, how does sugar making change?'),
      q('Sơn lại cửa không đổi ánh nắng, nước hay carbon dioxide nên cây làm đường gần như vẫn thế.',
        'Repainting the door changes neither light, water nor carbon dioxide, so sugar making stays almost the same.')),
    sCase('s2', 'shade', q('kéo rèm che nắng', 'pull shade half'), 0,
      q('Giả sử nhà kính mẫu giữ nguyên nước và không khí, chỉ kéo rèm che bớt phân nửa nắng. Cây làm ra đường ra sao?',
        'Suppose water and air stay unchanged, but a curtain blocks half the sunlight. How does sugar making change?'),
      q('Lá nhận ít ánh nắng hơn nên quang hợp chậm lại, làm ra đường chậm hơn.',
        'Leaves receive less sunlight, so photosynthesis slows and sugar forms slower.')),
    sCase('s3', 'dry', q('quên tưới, lá héo', 'unwatered leaves'), 0,
      q('Giả sử trưa nắng vừa, nhưng người trồng quên tưới nên lá cà chua héo rũ. Cây làm ra đường ra sao?',
        'Suppose noon sunlight is unchanged, but staff forget to water so tomato leaves wilt. How does sugar making change?'),
      q('Thiếu nước là thiếu một nguyên liệu cần cho quang hợp, nên lá làm ra đường chậm hơn.',
        'Without enough water, a key input for photosynthesis is missing, so leaves make sugar slower.')),
    sCase('s4', 'co2', q('thổi thêm CO₂ sạch', 'blow clean CO₂'), 2,
      q('Giả sử trưa nắng vừa, đủ nước trong nhà kính đóng kín, nay thổi thêm carbon dioxide sạch dưới tán lá. Cây làm đường ra sao?',
        'Suppose a closed glasshouse has enough light and water, and clean carbon dioxide is blown under the leaves. How does sugar making change?'),
      q('Nhà kính đang thiếu carbon dioxide; thổi thêm khí sạch giúp lá đủ cả nắng, nước, khí nên làm đường nhanh hơn.',
        'The closed house was low on carbon dioxide; adding clean gas gives leaves light, water and gas to make sugar faster.')),
    sCase('s5', 'roof', q('mở cửa mái đón gió', 'open roof vent'), 2,
      q('Giả sử nhà kính đóng kín đang cạn carbon dioxide, nắng và nước đủ; nay mở cửa mái cho gió ngoài trời lùa vô. Cây làm đường ra sao?',
        'Suppose a closed glasshouse is low on carbon dioxide while light and water are fine; opening roof vents lets outside air blow in. How does sugar making change?'),
      q('Gió ngoài trời mang thêm carbon dioxide vô nhà kính đang cạn khí nên lá làm ra đường nhanh hơn.',
        'Outside breeze brings fresh carbon dioxide into the depleted glasshouse, so leaves make sugar faster.')),
    sCase('s6', 'label', q('thay bảng tên giống', 'swap name sign'), 1,
      q('Giả sử nhà kính mẫu giữ nguyên nắng, nước và không khí, chỉ thay tấm bảng ghi tên giống cà chua. Cây làm đường ra sao?',
        'Suppose light, water and air stay unchanged, and only the tomato variety sign is swapped. How does sugar making change?'),
      q('Thay tấm bảng tên không đổi nắng, nước hay carbon dioxide nên cây làm đường gần như vẫn thế.',
        'Swapping a sign changes neither light, water nor carbon dioxide, so sugar making stays almost the same.'))
  ];

  var BURN_OPTS = [
    q('A. Carbon dioxide và nước', 'A. Carbon dioxide and water'),
    q('B. Chỉ có nước', 'B. Water only'),
    q('C. Một oxide rắn', 'C. A solid oxide')
  ];
  var BURN_ROWS = [
    ['co2h2o', q('CO₂ và nước', 'CO₂ and water')],
    ['h2o', q('chỉ có nước', 'water only')],
    ['oxide', q('một oxide rắn', 'a solid oxide')]
  ];
  function bCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'burn', kind: kind, tag: tag, rows: BURN_ROWS, keys: [0, 1, 2], opts: BURN_OPTS, answer: answer, ask: ask, why: why };
  }
  var BURN_CASES = [
    bCase('b1', 'ch4', q('methane trong lò', 'furnace methane'), 0,
      q('Khí methane CH₄ cháy hết với oxygen trong lò của nhà kính. Cháy hết thì ra chất gì?',
        'Methane gas CH₄ burns completely with oxygen in the glasshouse furnace. What forms?'),
      q('Methane chứa carbon và hydrogen, cháy hết với oxygen cho carbon dioxide và nước (A).',
        'Methane holds carbon and hydrogen, burning completely with oxygen into carbon dioxide and water (A).')),
    bCase('b2', 'al', q('nhôm vụn trong O₂', 'aluminium in O₂'), 2,
      q('Miếng nhôm vụn cháy sáng trong bình oxygen ở phòng thí nghiệm. Cháy hết thì ra chất gì?',
        'Aluminium shavings burn brightly in an oxygen jar in the lab. What forms?'),
      q('Nhôm kết hợp với oxygen tạo ra oxide rắn Al₂O₃, không có carbon hay hydrogen (C).',
        'Aluminium combines with oxygen to form solid oxide Al₂O₃, with no carbon or hydrogen (C).')),
    bCase('b3', 'cu', q('dây đồng nung đỏ', 'heated copper'), 2,
      q('Dây đồng nung đỏ trong không khí ở phòng thí nghiệm. Phản ứng hết thì ra chất gì?',
        'Copper wire is heated red-hot in air in the lab. What forms?'),
      q('Đồng tác dụng với oxygen tạo lớp oxide rắn màu đen CuO (C).',
        'Copper reacts with oxygen to form black solid copper oxide CuO (C).')),
    bCase('b4', 'h2r', q('hydrogen tên lửa', 'rocket hydrogen'), 1,
      q('Khí hydrogen cháy hết với oxygen trong động cơ tên lửa. Cháy hết thì ra chất gì?',
        'Hydrogen gas burns completely with oxygen inside a rocket engine. What forms?'),
      q('Hydrogen chỉ kết hợp với oxygen thành nước, không có carbon nên không tạo CO₂ (B).',
        'Hydrogen combines with oxygen to form water only, with no carbon for CO₂ (B).')),
    bCase('b5', 'h2t', q('hydrogen ống nghiệm', 'lab hydrogen'), 1,
      q('Khí hydrogen cháy hết trong ống nghiệm của cô giáo. Cháy hết thì ra chất gì?',
        'Hydrogen gas burns completely in the teacher’s test tube. What forms?'),
      q('Dù cháy ở ống nghiệm hay tên lửa, hydrogen gặp oxygen đều chỉ tạo ra nước (B).',
        'Whether in a test tube or a rocket, hydrogen burning with oxygen makes water only (B).')),
    bCase('b6', 'wax', q('sáp cây nến', 'candle wax'), 0,
      q('Sáp của cây nến cháy hết trong không khí thoáng. Cháy hết thì ra chất gì?',
        'Candle wax burns completely in open air. What forms?'),
      q('Sáp nến chứa carbon và hydrogen, nên khi cháy hết cũng cho carbon dioxide và nước (A).',
        'Candle wax contains carbon and hydrogen, so complete burning gives carbon dioxide and water (A).'))
  ];

  var GAMES = [
    {
      id: 'sugar', task: 'c8tp-t1',
      name: q('Cà chua làm ra đường chậm hơn hay nhanh hơn?', 'Do tomatoes make sugar slower or faster?'),
      rule: q('Mỗi câu giả sử đổi một thứ so với nhà kính mẫu (trưa nắng vừa, đóng kín, đủ nước, chưa thổi thêm khí). Con đoán trước rồi xem kết quả.',
        'Each case changes one thing from a supposed glasshouse (mild sunny noon, closed, enough water, no added gas). Guess first.'),
      cases: SUGAR_CASES
    },
    {
      id: 'burn', task: 'c8tp-t2',
      name: q('Cháy hết thì ra chất gì?', 'What forms when it burns completely?'),
      rule: q('Xem chất đang cháy chứa nguyên tố gì rồi chọn sản phẩm cháy hết đúng nhất: A, B hoặc C.',
        'Check what elements are in the burning substance, then pick the complete combustion product: A, B or C.'),
      cases: BURN_CASES
    }
  ];

  var NEED = 4;

  function drawSugarEvent(kind) {
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      dot(154, 40, 13, YELLOW, AMBER) +
      glasshouse(36, 48, 114, 106, kind === 'roof') +
      tomatoPlant(74, 150, kind === 'dry') +
      tomatoPlant(112, 150, kind === 'dry');
    if (kind === 'door') {
      s += rect(38, 112, 20, 42, '#2563eb', '#1e3a8a', 1.5, 2);
    } else if (kind === 'shade') {
      s += rect(38, 80, 56, 12, '#94a3b8', LINE, 1.4, 2);
    } else if (kind === 'co2') {
      s += rect(46, 144, 94, 7, '#ffffff', SLATE, 1.2, 3) + co2Mol(74, 134, 0.7) + co2Mol(112, 134, 0.7);
    } else if (kind === 'roof') {
      s += KL.svg.arrow(144, 44, 114, 68, SURF, 3.2);
    } else if (kind === 'label') {
      s += rect(126, 118, 22, 16, '#fef3c7', AMBER, 1.4, 2);
    }
    return s;
  }

  function drawSugarResult(ans) {
    var bg = ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff';
    var bd = ans === 2 ? GREEN : ans === 0 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    if (ans === 2) {
      s += KL.svg.arrow(266, 118, 266, 52, GREEN, 5) + checkMark(332, 90);
    } else if (ans === 1) {
      s += path('M264,76 H342 M264,102 H342', BLUE, 5, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(266, 52, 266, 118, RED, 5) + crossMark(332, 90, 9);
    }
    return s + '</g>';
  }

  function burnIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'co2h2o') {
      s += co2Mol(cx, cy - 7, 0.85) + dot(cx - 7, cy + 10, 4, WATER, SURF) + dot(cx + 7, cy + 10, 4, WATER, SURF);
    } else if (kind === 'h2o') {
      s += dot(cx - 9, cy, 5, WATER, SURF) + dot(cx + 7, cy - 6, 4.5, WATER, SURF) + dot(cx + 5, cy + 9, 4.5, WATER, SURF);
    } else {
      s += rect(cx - 14, cy - 8, 28, 18, '#cbd5e1', LINE, 1.4, 3);
    }
    return s;
  }

  function burnRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      burnIcon(row[0], 72, yc) +
      KL.svg.t(229, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'sugar') {
      s += drawSugarEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSugarResult(c.answer);
      }
      s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      s += burnRow(46 + 82 * i, row, 'ABC'[i], i === c.answer, done);
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 7);
      }).join('') + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-tomato-glasshouse-w', '.c8tp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8tp .wk-seg{flex-wrap:wrap}.c8tp .wk-seg button{min-height:46px;min-width:48px}.c8tp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8tp'), redraw = [];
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SUGAR_CASES: SUGAR_CASES, BURN_CASES: BURN_CASES, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, co2Mol: co2Mol, tomatoPlant: tomatoPlant, glasshouse: glasshouse, checkMark: checkMark, crossMark: crossMark }
  };
  KL.registerWidget('c8-tomato-glasshouse/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
