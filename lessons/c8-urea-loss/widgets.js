/* Widget: c8-urea-loss/lab — Phòng thử mất đạm urê (hai trò đoán trước) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#d97706', LINE = '#334155', SLATE = '#64748b',
    SOIL = '#a16207', WATER = '#bae6fd', WATER_ST = '#0284c7',
    PURPLE = '#7c3aed', LEAF = '#15803d';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|mm|kg|giờ|tuần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|mm|kg|h|weeks?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }

  function fieldBase(opts) {
    var o = opts || {};
    var s = rect(14, 14, 372, 122, '#f8fafc', '#cbd5e1', 1.4, 10) +
      rect(14, 88, 372, 48, SOIL, INK, 1.3, 6) +
      rect(14, 80, 372, 10, WATER, WATER_ST, 1.2, 3);
    if (o.sun) s += circ(336, 40, 15, '#facc15', AMBER, 1.6);
    if (o.wind) s += path('M48,38 Q78,30 108,38 M56,52 Q86,44 116,52', SLATE, 2.2);
    if (o.pelletsTop) {
      [140, 168, 196, 224, 252].forEach(function (x) { s += circ(x, 82, 4.5, '#ffffff', SLATE, 1.5); });
    }
    if (o.pelletsBuried) {
      [140, 168, 196, 224, 252].forEach(function (x) { s += circ(x, 110, 4.5, '#ffffff', SLATE, 1.5); });
    }
    if (o.coated) {
      [140, 168, 196, 224, 252].forEach(function (x) { s += circ(x, 82, 5.2, '#fef08a', AMBER, 1.8); });
    }
    if (o.waterPour) {
      [130, 165, 200, 235, 270].forEach(function (x) { s += path('M' + x + ',32 L' + (x - 4) + ',72', WATER_ST, 2.4); });
    }
    if (o.bag) {
      s += rect(34, 34, 54, 42, o.bagCol || '#ffffff', INK, 1.5, 4);
    }
    if (o.gas && o.gas > 0) {
      var xs = o.gas === 3 ? [142, 180, 218, 256] : (o.gas === 2 ? [168, 224] : [200]);
      xs.forEach(function (x) {
        s += path('M' + x + ',76 Q' + (x - 6) + ',60 ' + x + ',46 Q' + (x + 6) + ',34 ' + x + ',24', PURPLE, 2.4);
      });
    }
    return s;
  }

  function drawG1(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>';
    var gasLvl = !revealed ? 0 : (ci === 1 ? 3 : (ci === 0 || ci === 5 ? 2 : 1));
    if (ci === 0) s += fieldBase({ pelletsTop: true, bag: true, bagCol: '#bae6fd', wind: true, gas: gasLvl });
    else if (ci === 1) s += fieldBase({ pelletsTop: true, sun: true, wind: true, gas: gasLvl });
    else if (ci === 2) s += fieldBase({ pelletsBuried: true, wind: true, gas: gasLvl });
    else if (ci === 3) s += fieldBase({ pelletsTop: true, waterPour: true, gas: gasLvl });
    else if (ci === 4) s += fieldBase({ coated: true, wind: true, gas: gasLvl });
    else s += fieldBase({ pelletsTop: true, bag: true, bagCol: '#ffffff', wind: true, gas: gasLvl });

    if (revealed) {
      var ans = GAMES[0].cases[ci].answer;
      var col = ans === 2 ? GREEN : (ans === 1 ? BLUE : RED);
      var viLbl = ans === 0 ? 'bay mất nhiều hơn' : (ans === 1 ? 'vẫn cỡ 20%' : 'bay mất ít hơn');
      var enLbl = ans === 0 ? 'more nitrogen lost' : (ans === 1 ? 'still ~20% lost' : 'less nitrogen lost');
      s += '<g class="found">' + lab(200, 174, viLbl, enLbl, col, 22) + '</g>';
    } else {
      s += lab(200, 172, 'mất nhiều, như cũ, hay ít?', 'more, same, or less lost?', INK, 22);
    }
    return s;
  }

  function drawG2(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 372, 122, '#f8fafc', '#cbd5e1', 1.4, 10);
    if (ci === 0) {
      s += rect(14, 88, 372, 48, SOIL, INK, 1.3, 6) + rect(14, 78, 372, 12, WATER, WATER_ST, 1.2, 3);
    } else if (ci === 1) {
      s += rect(14, 92, 372, 44, SOIL, INK, 1.3, 6) +
        rect(188, 32, 24, 46, '#3b82f6', INK, 1.5, 3) +
        path('M162,88 Q156,70 164,56 M238,88 Q244,70 236,56', PURPLE, 2.2);
    } else if (ci === 2) {
      s += rect(14, 96, 372, 40, SOIL, INK, 1.3, 6) +
        path('M200,96 Q196,62 200,32', LEAF, 3.2) +
        path('M200,82 Q168,78 148,86 M200,82 Q232,78 252,86', '#eab308', 3.4) +
        path('M200,56 Q172,46 154,50 M200,56 Q228,46 246,50', LEAF, 3.2);
    } else if (ci === 3) {
      s += rect(14, 96, 372, 40, SOIL, INK, 1.3, 6) +
        path('M165,96 Q186,62 232,58 M195,96 Q222,68 264,70', '#166534', 3.8);
    } else if (ci === 4) {
      s += rect(154, 42, 92, 74, '#ffffff', INK, 1.6, 6) +
        circ(186, 84, 9, '#e2e8f0', SLATE, 1.4) + circ(202, 88, 10, '#e2e8f0', SLATE, 1.4) + circ(214, 82, 8, '#e2e8f0', SLATE, 1.4) +
        path('M186,28 L186,44 M214,28 L214,44', WATER_ST, 2.2);
    } else {
      s += rect(14, 88, 372, 48, SOIL, INK, 1.3, 6) +
        circ(160, 112, 4.5, '#ffffff', SLATE, 1.4) + circ(200, 112, 4.5, '#ffffff', SLATE, 1.4) + circ(240, 112, 4.5, '#ffffff', SLATE, 1.4);
    }
    if (revealed) {
      var tags = [
        q('hạt tan vào nước mỏng', 'dissolved in thin water'),
        q('có khí ammonia bay lên', 'ammonia gas rising'),
        q('cây đang thiếu đạm', 'plant lacks nitrogen'),
        q('cây thừa quá nhiều đạm', 'too much nitrogen'),
        q('urê hút ẩm không khí', 'urea drew air moisture'),
        q('ít ammonia thoát lên', 'little ammonia escaped')
      ];
      s += '<g class="found">' + lab(200, 174, tags[ci].vi, tags[ci].en, GREEN, 22) + '</g>';
    } else {
      s += lab(200, 172, 'dấu này cho biết điều gì?', 'what does this clue tell?', INK, 22);
    }
    return s;
  }

  var G1_OPTS = [
    q('Mất nhiều hơn', 'More lost'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Mất ít hơn', 'Less lost')
  ];

  var GAMES = [
    {
      id: 'loss',
      name: q('Đạm bay mất nhiều hơn hay ít hơn?', 'More or less nitrogen lost?'),
      rule: q('Mỗi ca giả sử đổi một thứ so với đám mẫu (urê trên mặt đất ẩm, 30 °C, gió nhẹ, mất 20% đạm). Đoán phần đạm mất đổi ra sao.',
        'Each supposed case changes one thing from baseline (surface urea on damp soil, 30 °C, light breeze, 20% lost). Guess the change.'),
      task: 'c8ud-t1',
      cases: [
        {
          id: 'g1c1',
          ask: q('Ca 1 (giả sử): đổi sang bao đựng phân có màu vỏ xanh thay vì trắng, vẫn rải cùng lượng trên mặt đất. Phần đạm mất ra sao?', 'Case 1 (supposed): switch from a white bag to a blue bag while spreading the same way on the surface. How much is lost?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Giả sử vẫn mất khoảng 20%: màu vỏ bao không làm đổi điều kiện đất hay cách phân biến đổi ngoài ruộng.', 'Supposed loss stays ~20%: bag colour does not change soil conditions or how urea behaves on the field.')
        },
        {
          id: 'g1c2',
          ask: q('Ca 2 (giả sử): trời nắng gắt nóng lên tới 37 °C thay vì 30 °C, hạt vẫn nằm trên mặt đất ẩm. Phần đạm mất ra sao?', 'Case 2 (supposed): hot sun raises air temperature to 37 °C instead of 30 °C with urea on damp soil. How much is lost?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Giả sử mất khoảng 32%: trời nóng hơn làm lượng khí thoát lên không khí tăng mạnh hơn.', 'Supposed loss rises to ~32%: hotter weather drives more gas out into the air.')
        },
        {
          id: 'g1c3',
          ask: q('Ca 3 (giả sử): thay vì để hạt trên mặt đất, lấp hạt urê xuống sâu 5 cm. Phần đạm bay mất ra sao?', 'Case 3 (supposed): instead of leaving pellets on top, bury the urea 5 cm into the soil. How much is lost?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử chỉ mất khoảng 6%: hạt phân nằm sâu dưới đất nên lượng đạm bay lên không khí giảm hẳn.', 'Supposed loss drops to ~6%: burying the pellets cuts how much nitrogen escapes into the air.')
        },
        {
          id: 'g1c4',
          ask: q('Ca 4 (giả sử): tưới đủ nước cho thấm sâu xuống đất ngay sau khi rải hạt urê. Phần đạm bay mất ra sao?', 'Case 4 (supposed): water deeply right after spreading so it soaks into the soil. How much is lost?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử chỉ mất khoảng 5%: nước tưới kéo phân xuống lớp đất bên dưới nên rất ít bay lên.', 'Supposed loss drops to ~5%: deep watering carries urea downward so little escapes.')
        },
        {
          id: 'g1c5',
          ask: q('Ca 5 (giả sử): dùng loại hạt urê có lớp bọc tan chậm thay vì hạt trần thông thường. Phần đạm bay mất ra sao?', 'Case 5 (supposed): use slow-release coated urea pellets instead of uncoated ones. How much is lost?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử chỉ mất khoảng 8%: lớp bọc giúp hạt tan từ từ, tránh dồn lượng lớn khí thoát ra cùng lúc.', 'Supposed loss drops to ~8%: the coating slows release so less gas escapes at once.')
        },
        {
          id: 'g1c6',
          ask: q('Ca 6 (giả sử): nhờ người khác rải nhưng vẫn cùng lượng phân, cùng giờ và cùng rải trên mặt đất. Phần đạm mất ra sao?', 'Case 6 (supposed): a different person spreads the exact same amount on the surface at the same time. How much is lost?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Giả sử vẫn mất khoảng 20%: đổi người rải mà không đổi cách bón hay thời tiết thì lượng mất không đổi.', 'Supposed loss stays ~20%: changing who spreads without changing method or weather leaves loss unchanged.')
        }
      ],
      draw: drawG1
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh ruộng bón urê rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world clue around a urea-fertilized field, then pick A, B, or C.'),
      task: 'c8ud-t2',
      cases: [
        {
          id: 'g2c1',
          ask: q('Ca 1: chiều rải hạt urê trắng trên mặt đất ẩm, sáng hôm sau ra xem thấy hạt trắng biến đâu hết. Dấu này nói gì?', 'Case 1: white urea pellets spread on damp soil vanish by the next morning. What does this mean?'),
          opts: [
            q('A. Rễ lúa đã hút sạch hạt', 'A. Roots absorbed every pellet'),
            q('B. Gió đã thổi bay cả hạt', 'B. Wind blew all pellets away'),
            q('C. Hạt tan vào lớp nước mỏng', 'C. Pellets dissolved in thin water')
          ],
          answer: 2,
          why: q('Urê tan rất dễ trong nước nên chỉ cần lớp ẩm mỏng trên mặt đất là hạt đã tan biến khỏi mắt.', 'Urea dissolves readily in water, so even a thin film of surface moisture makes pellets disappear.')
        },
        {
          id: 'g2c2',
          ask: q('Ca 2: treo một mảnh giấy quỳ tím ẩm sát mặt đất mới rải urê, lát sau giấy chuyển sang màu xanh. Dấu này nói gì?', 'Case 2: damp litmus paper hung just above freshly spread urea turns blue. What does this mean?'),
          opts: [
            q('A. Có khí ammonia bay lên', 'A. Ammonia gas is rising'),
            q('B. Đất đang rất chua (acid)', 'B. Soil is strongly acidic'),
            q('C. Nắng làm phai màu giấy', 'C. Sun bleached the paper')
          ],
          answer: 0,
          why: q('Khí ammonia gặp ẩm tạo môi trường kiềm nên làm giấy quỳ tím ẩm đổi sang màu xanh.', 'Ammonia gas forms an alkaline solution on damp paper, turning litmus blue.')
        },
        {
          id: 'g2c3',
          ask: q('Ca 3: quan sát khóm lúa thấy các lá già phía dưới ngả vàng trước, còn lá non phía trên vẫn xanh. Dấu này nói gì?', 'Case 3: older lower rice leaves turn yellow first while younger top leaves stay green. What does this mean?'),
          opts: [
            q('A. Cây đang thiếu chất đạm', 'A. Plant lacks nitrogen'),
            q('B. Cây bị ngập quá sâu', 'B. Plant is flooded too deep'),
            q('C. Cây đã nhận dư đạm', 'C. Plant has excess nitrogen')
          ],
          answer: 0,
          why: q('Thiếu đạm khiến cây rút dưỡng chất từ lá già nuôi lá non, nên lá già phía dưới vàng trước.', 'Nitrogen shortage makes the plant move nutrients to young shoots, yellowing older lower leaves first.')
        },
        {
          id: 'g2c4',
          ask: q('Ca 4: ruộng lúa có màu xanh đậm, thân lá vươn mềm và rất dễ ngã rạp khi gió thổi qua. Dấu này nói gì?', 'Case 4: rice leaves look dark green while stems grow soft and lodge easily in wind. What does this mean?'),
          opts: [
            q('A. Ruộng thiếu ánh nắng', 'A. Field lacks sunlight'),
            q('B. Cây nhận quá nhiều đạm', 'B. Plant got too much nitrogen'),
            q('C. Đất khô nứt thiếu nước', 'C. Soil is too dry')
          ],
          answer: 1,
          why: q('Thừa đạm làm lá xanh đậm nhưng thân vươn nhanh, mô mềm nên cây yếu và dễ đổ ngã.', 'Excess nitrogen produces dark green foliage with soft weak stems that tip over easily.')
        },
        {
          id: 'g2c5',
          ask: q('Ca 5: bao urê để hở miệng vài ngày trong nhà kho ẩm, hạt phân chảy nước và dính cục lại. Dấu này nói gì?', 'Case 5: an open urea bag left in a humid shed turns wet and clumps together. What does this mean?'),
          opts: [
            q('A. Nắng nung hạt chảy ra', 'A. Sun melted the pellets'),
            q('B. Urê hút ẩm từ không khí', 'B. Urea absorbed air moisture'),
            q('C. Phân để quá hạn dùng', 'C. Fertilizer is out of date')
          ],
          answer: 1,
          why: q('Urê có tính hút ẩm mạnh; để hở miệng bao thì hạt hút hơi nước trong không khí rồi chảy dính cục.', 'Urea strongly absorbs moisture from humid air, causing pellets in an open bag to clump.')
        },
        {
          id: 'g2c6',
          ask: q('Ca 6: đám rẫy có lấp phân xuống đất suốt cả tuần đi ngang không nghe mùi khai. Dấu này nói gì?', 'Case 6: a plot with buried urea has no sharp smell all week when you walk past. What does this mean?'),
          opts: [
            q('A. Phân giả không có đạm', 'A. Fake urea with no nitrogen'),
            q('B. Phân chưa hề tan chút nào', 'B. Pellets have not dissolved'),
            q('C. Ít ammonia thoát lên mặt đất', 'C. Little ammonia escapes upward')
          ],
          answer: 2,
          why: q('Không nghe mùi khai cho thấy rất ít khí ammonia thoát lên không khí phía trên mặt ruộng.', 'No sharp smell indicates very little ammonia gas is escaping into the air above the soil.')
        }
      ],
      draw: drawG2
    }
  ];

  var NEED = 4;
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-urea-loss-w', '.c8ud .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ud .wk-seg{flex-wrap:wrap}.c8ud .wk-seg button{min-height:46px;min-width:48px}.c8ud .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ud'), redraw = [];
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

    var pic = KL.svg.create(400, 206, {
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
      pic.innerHTML = GAMES[st.game].draw(st.at[st.game], !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('c8-urea-loss/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
