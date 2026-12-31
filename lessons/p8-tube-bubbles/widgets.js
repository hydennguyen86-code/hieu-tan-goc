/* Widget for p8-tube-bubbles: (1) whether a made-up change to a baseline inner tube
 * (moderately inflated, 1 mm hole, 10 cm deep, 20 bubbles in 10 s) gives more, about
 * the same, or fewer bubbles; (2) what six observations around a bike tube tell you
 * (Option A, B, or C). Every guess comes before its result; only the first guess counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|phút|giây|bọt|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|min|s|bubbles?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
    GREEN = '#15803d', RED = '#dc2626', WATER = '#e0f2fe', WATER_LINE = '#0284c7',
    TUBE = '#334155', ORANGE = '#ea580c', BRASS = '#b45309';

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

  function tubPic(kind) {
    var tubStroke = kind === 'metalTub' ? '#64748b' : '#0284c7';
    var tubFill = kind === 'metalTub' ? '#e2e8f0' : '#f8fafc';
    var s = path('M24,40 L38,154 H164 L178,40 Z', tubStroke, 2.2, ' fill="' + tubFill + '"') +
      path('M29,64 L39,150 H163 L173,64 Z', WATER_LINE, 1.4, ' fill="' + WATER + '"') +
      rect(46, 108, 110, 26, TUBE, INK, 1.6, 13) +
      rect(144, 96, 6, 12, BRASS, INK, 1, 2);
    if (kind === 'widerHole') {
      s += dot(96, 108, 6, RED);
    } else {
      s += dot(96, 108, 3.5, RED);
    }
    if (kind === 'squeeze') {
      s += path('M60,82 V102 M132,82 V102', ORANGE, 3.2) +
        path('M55,96 L60,104 L65,96 M127,96 L132,104 L137,96', ORANGE, 2.4);
    } else if (kind === 'halfTape') {
      s += rect(92, 103, 14, 10, '#facc15', '#a16207', 1.2, 2);
    } else if (kind === 'wait15') {
      s += dot(148, 52, 13, '#ffffff', LINE) + path('M148,52 V44 M148,52 H155', LINE, 2);
    } else if (kind === 'chalk') {
      s += path('M66,116 H80 M73,116 V126', '#ffffff', 2.4);
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'coolAir') return path('M' + (cx - 10) + ',' + (cy - 4) + ' H' + (cx + 10) + ' M' + (cx - 8) + ',' + (cy + 3) + ' H' + (cx + 8), '#0284c7', 2.2);
    if (kind === 'wet') return dot(cx, cy + 2, 7, '#38bdf8', '#0284c7');
    if (kind === 'coldRubber') return rect(cx - 10, cy - 6, 20, 12, TUBE, INK, 1.3, 5);
    if (kind === 'floatUp') return dot(cx, cy + 4, 6, TUBE, INK) + path('M' + cx + ',' + (cy - 2) + ' V' + (cy - 11), BLUE, 2.4);
    if (kind === 'glue') return rect(cx - 8, cy - 8, 16, 16, '#facc15', '#a16207', 1.2, 3);
    if (kind === 'soap') return dot(cx, cy, 9, '#e0f2fe', BLUE) + dot(cx - 3, cy - 3, 2, '#ffffff');
    if (kind === 'twoCuts') return path('M' + (cx - 5) + ',' + (cy - 7) + ' V' + (cy + 7) + ' M' + (cx + 5) + ',' + (cy - 7) + ' V' + (cy + 7), RED, 2.6);
    if (kind === 'innerRim') return dot(cx, cy, 10, 'none', SLATE) + dot(cx, cy + 6, 3, RED);
    if (kind === 'slowLeak') return rect(cx - 10, cy - 6, 20, 12, '#cbd5e1', LINE, 1.3, 5) + path('M' + (cx + 4) + ',' + (cy - 9) + ' L' + (cx + 10) + ',' + (cy - 12), SLATE, 1.8);
    return dot(cx, cy, 8, '#cbd5e1', LINE);
  }

  /* ---------- Game 1: More or fewer bubbles? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var BUB_OPTS = [
    q('Nhiều hơn', 'More'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Fewer')
  ];
  var BUB_SHORT = [
    q('Nhiều hơn', 'More'),
    q('Vẫn thế', 'Unchanged'),
    q('Ít hơn', 'Fewer')
  ];
  function g1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'bub', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: BUB_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var BUB_CASES = [
    g1Case('b1', 'metalTub', 'Thau nhôm', 'Metal tub', 1,
      q('Giả sử đổi chậu nhựa sang thau nhôm cùng cỡ, vẫn dìm lỗ sâu 10 cm. Số bọt trong 10 giây thế nào?',
        'Suppose you swap the plastic tub for a metal tub of the same size at 10 cm depth. Bubbles in 10 s?'),
      q('Giả sử vẫn khoảng 20 bọt: chất liệu chậu không đổi áp suất nước hay áp suất khí.',
        'Supposed: still about 20 bubbles—the tub material changes neither water nor air pressure.')),
    g1Case('b2', 'squeeze', 'Bóp mạnh', 'Squeeze', 0,
      q('Giả sử lấy hai tay bóp mạnh khúc ruột kế bên lúc đang dìm lỗ sâu 10 cm. Số bọt trong 10 giây thế nào?',
        'Suppose you squeeze the tube hard next to the submerged 10 cm hole. Bubbles in 10 s?'),
      q('Giả sử tăng lên khoảng 35 bọt: bóp mạnh làm khí trong ruột bị nén thêm và đẩy ra nhanh hơn.',
        'Supposed: rises to about 35 bubbles—squeezing compresses air inside so it pushes out faster.')),
    g1Case('b3', 'widerHole', 'Lỗ rộng ×2', '2× hole', 0,
      q('Giả sử lỗ bị rách rộng gấp đôi so với lỗ 1 mm ban đầu, các thứ khác giữ nguyên. Số bọt trong 10 giây thế nào?',
        'Suppose the hole tears twice as wide as the 1 mm baseline, all else equal. Bubbles in 10 s?'),
      q('Giả sử tăng lên khoảng 40 bọt: lỗ rộng hơn cho luồng khí thoát qua nhiều hơn mỗi giây.',
        'Supposed: rises to about 40 bubbles—a wider opening lets more air escape each second.')),
    g1Case('b4', 'halfTape', 'Che nửa lỗ', 'Half taped', 2,
      q('Giả sử dán tạm băng keo che bớt nửa cái lỗ rồi dìm sâu 10 cm như cũ. Số bọt trong 10 giây thế nào?',
        'Suppose tape covers half the hole while keeping depth at 10 cm. Bubbles in 10 s?'),
      q('Giả sử tụt còn khoảng 10 bọt: đường thoát bị thu hẹp nên khí ra chậm hơn.',
        'Supposed: drops to about 10 bubbles—a narrower opening slows escaping air.')),
    g1Case('b5', 'wait15', 'Dìm 15 phút', 'After 15 min', 2,
      q('Giả sử cứ dìm ruột suốt 15 phút không bơm thêm rồi mới bắt đầu đếm 10 giây. Số bọt thế nào?',
        'Suppose the tube stays submerged for 15 min without pumping before you count 10 s. Bubbles?'),
      q('Giả sử tụt còn khoảng 4 bọt: khí đã thoát bớt suốt 15 phút nên áp suất trong giảm hẳn.',
        'Supposed: drops to about 4 bubbles—air leaked out over 15 min, lowering pressure inside.')),
    g1Case('b6', 'chalk', 'Viết phấn', 'Chalk mark', 1,
      q('Giả sử lấy phấn viết một con số lên thân ruột rồi dìm sâu 10 cm như cũ. Số bọt trong 10 giây thế nào?',
        'Suppose you write a chalk number on the tube and dunk it 10 cm deep as before. Bubbles in 10 s?'),
      q('Giả sử vẫn khoảng 20 bọt: nét phấn trên vỏ cao su không đổi kích thước lỗ hay áp suất.',
        'Supposed: stays around 20 bubbles—chalk on rubber changes neither hole size nor pressure.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    g2Case('s1', [
      ['coolAir', 'Luồng khí đang xì', 'Air jet escaping'],
      ['coldRubber', 'Chỗ đó còn ướt', 'Spot is still wet'],
      ['wet', 'Cao su chỗ đó mỏng', 'Rubber is thin there']
    ], 0,
      q('Đưa ruột xe đã bơm lướt gần má, thấy một điểm mát mát thổi nhẹ vào da. Dấu này nói gì?',
        'Passing an inflated tube near your cheek, you feel a cool spot blowing on skin. What does this clue say?'),
      q('Luồng khí bị nén đang xì ra từ lỗ nhỏ tại đúng điểm đó.',
        'A narrow jet of compressed air is escaping from a tiny hole at that spot.')),
    g2Case('s2', [
      ['glue', 'Cao su nhẹ hơn nước', 'Rubber is lighter'],
      ['coldRubber', 'Ruột cong bật lại', 'Tube springs back'],
      ['floatUp', 'Khí nhẹ hơn nước', 'Air-filled, buoyant']
    ], 2,
      q('Buông tay ra thì khúc ruột đang dìm dưới nước tự trồi lên mạnh. Dấu này nói gì?',
        'When you let go, the submerged tube section shoots strongly upward. What does this clue say?'),
      q('Khúc ruột chứa đầy khí nhẹ hơn nước rất nhiều nên lực đẩy Archimedes nâng nó lên.',
        'Full of air much lighter than water, the tube is pushed up by buoyant force.')),
    g2Case('s3', [
      ['wet', 'Xà phòng tự sủi bọt', 'Soap foams itself'],
      ['glue', 'Cao su đang nở ra', 'Rubber is swelling'],
      ['soap', 'Khí đẩy màng nước', 'Air inflates film']
    ], 2,
      q('Quét nước rửa chén pha loãng lên một chỗ trên ruột, thấy một bong bóng phồng to dần. Dấu này nói gì?',
        'Brushing soapy water onto one spot forms a bubble that grows larger. What does this clue say?'),
      q('Khí từ trong ruột đang thoát ra và đẩy màng nước xà phòng phồng lên.',
        'Air escaping from inside the tube is pushing the soap film outward.')),
    g2Case('s4', [
      ['coldRubber', 'Hai cây đinh cắm', 'Two nails at once'],
      ['twoCuts', 'Bị kẹp vào vành', 'Pinched on the rim'],
      ['wet', 'Do ngâm nước lâu', 'Soaked too long']
    ], 1,
      q('Tháo ruột ra thấy hai vết rách nhỏ nằm song song sát cạnh nhau. Dấu này nói gì?',
        'Checking the tube shows two tiny slits lying parallel right beside each other. What does this clue say?'),
      q('Ruột bị kẹp giữa vành xe và vật cứng trên đường khi bánh đang non hơi.',
        'The tube was pinched between the rim and a hard bump while under-inflated.')),
    g2Case('s5', [
      ['coldRubber', 'Đinh từ mặt đường', 'Nail from the road'],
      ['innerRim', 'Lỗi ở vành hay căm', 'Rim or spoke end'],
      ['wet', 'Bơm quá căng tay', 'Pumped too hard']
    ], 1,
      q('Lỗ thủng nằm ở mặt trong của vòng ruột, phía áp sát vào vành xe. Dấu này nói gì?',
        'The puncture lies on the inner side of the tube, facing the wheel rim. What does this clue say?'),
      q('Thủ phạm nằm ở phía vành xe hay đầu căm nhô lên, không phải đinh từ mặt đường.',
        'The cause is on the rim or a protruding spoke end, not a road nail.')),
    g2Case('s6', [
      ['slowLeak', 'Khí lọt rất chậm', 'Slow rubber seep'],
      ['twoCuts', 'Có lỗ chưa tìm ra', 'A hidden hole'],
      ['wet', 'Ruột mới bị giãn ra', 'New tube stretched']
    ], 0,
      q('Ruột mới tinh, không có lỗ thủng nào, để yên cả tháng bánh vẫn mềm đi. Dấu này nói gì?',
        'A brand-new tube with no hole still goes soft after sitting a whole month. What does this clue say?'),
      q('Khí vẫn lọt ra rất chậm qua lớp cao su nên ruột không thủng cũng mất hơi dần theo tuần.',
        'Air seeps very slowly through rubber, so even unpunctured tubes lose air over weeks.'))
  ];

  var GAMES = [
    {
      id: 'bub', task: 'p8vr-t1',
      name: q('Bọt ra nhiều hơn hay ít hơn?', 'More bubbles or fewer?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với ruột mẫu (bơm vừa, lỗ 1 mm, sâu 10 cm, 20 bọt trong 10 giây). Đoán nhiều hay ít hơn.',
        'All cases are supposed, changing one thing from baseline (moderate air, 1 mm hole, 10 cm deep, 20 bubbles in 10 s). Predict more or fewer.'),
      cases: BUB_CASES
    },
    {
      id: 'sign', task: 'p8vr-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quanh ruột xe đạp rồi chọn một trong ba ý A, B, C.',
        'Read each observation around a bicycle tube, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawBub(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += tubPic(c.kind);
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
        s += dot(bx, 68 - (k % 2) * 14, 7, '#ffffff', BLUE);
      }
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="bb-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nhiều / ít?', 'More / less?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = BUB_SHORT[c.answer];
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

  function draw(c, done) { return c.game === 'bub' ? drawBub(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-tube-bubbles-w', '.p8vr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8vr .wk-seg{flex-wrap:wrap}.p8vr .wk-seg button{min-height:46px;min-width:48px}.p8vr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8vr'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'bub' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, BUB_CASES: BUB_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('p8-tube-bubbles/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
