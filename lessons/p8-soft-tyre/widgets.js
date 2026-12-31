/* Widget: p8-soft-tyre/lab — Phòng thử bánh xe non hơi (hai trò đoán trước) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    ROAD = '#a16207', ROAD_BG = '#fef3c7', AIR = '#2563eb', TYRE = '#1e293b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (bar|cm²|N|tuần|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (bar|cm²|N|weeks?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }

  function road() {
    return rect(24, 114, 352, 14, ROAD_BG, ROAD, 1.5, 4) +
      path('M24,114 H376', ROAD, 2.4);
  }

  function wheel(cx, cy, r, opts) {
    var o = opts || {};
    var flat = o.flat || 18;
    var s = '';
    var spokes = [[0, -1], [0.86, -0.5], [0.86, 0.5], [0, 1], [-0.86, 0.5], [-0.86, -0.5]];
    spokes.forEach(function (v) {
      s += path('M' + cx + ',' + cy + ' L' + (cx + v[0] * (r - 12)).toFixed(1) + ',' + (cy + v[1] * (r - 12)).toFixed(1), '#94a3b8', 1.2);
    });
    s += circ(cx, cy, r - 11, 'none', SLATE, 3);
    s += circ(cx, cy, 4, SLATE);
    if (o.soft) {
      s += path('M' + (cx - flat) + ',' + (cy + r - 3) +
        ' L' + (cx + flat) + ',' + (cy + r - 3) +
        ' A' + r + ',' + r + ' 0 1,0 ' + (cx - flat) + ',' + (cy + r - 3) + ' Z', TYRE, 7, 'none');
    } else {
      s += circ(cx, cy, r - 2, 'none', TYRE, 7);
    }
    var dotCount = o.dots || 8;
    for (var i = 0; i < dotCount; i++) {
      var ang = (Math.PI * 2 * i) / dotCount;
      s += circ(cx + Math.cos(ang) * (r - 6), cy + Math.sin(ang) * (r - 6), 2.1, AIR);
    }
    if (o.valve) {
      s += path('M' + (cx + r - 14) + ',' + cy + ' H' + (cx + r - 22), SLATE, 2.4) +
        circ(cx + r - 23, cy, 3.2, o.valve);
    }
    s += path('M' + (cx - flat) + ',' + 114 + ' H' + (cx + flat), RED, 4.5);
    return s;
  }

  function downArrow(cx, y1, y2, heavy) {
    var sw = heavy ? 4.2 : 2.6;
    return path('M' + cx + ',' + y1 + ' V' + y2, RED, sw) +
      path('M' + (cx - 7) + ',' + (y2 - 8) + ' L' + cx + ',' + y2 + ' L' + (cx + 7) + ',' + (y2 - 8), RED, sw);
  }

  function drawG1(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 372, 122, '#f8fafc', '#cbd5e1', 1.4, 10) + road();
    var flat = 18;
    if (revealed) {
      var ans = GAMES[0].cases[ci].answer;
      flat = ans === 0 ? 32 : (ans === 2 ? 10 : 18);
    }
    if (ci === 0) {
      s += wheel(200, 74, 40, { flat: flat, soft: revealed, dots: 8 });
      s += downArrow(200, 18, 42, true);
      s += rect(278, 36, 46, 30, '#fde68a', AMBER, 1.8, 6);
    } else if (ci === 1) {
      s += wheel(200, 74, 40, { flat: flat, dots: 8, valve: BLUE });
      s += downArrow(200, 18, 38, false);
    } else if (ci === 2) {
      s += wheel(200, 74, 40, { flat: flat, dots: 8 });
      s += path('M92,54 H132 M102,46 L92,54 L102,62', SLATE, 2.4) +
        path('M268,54 H308 M298,46 L308,54 L298,62', SLATE, 2.4);
    } else if (ci === 3) {
      s += wheel(200, 74, 40, { flat: flat, dots: 14 });
      s += downArrow(200, 18, 38, false);
      s += rect(296, 44, 16, 56, '#e2e8f0', LINE, 1.6, 3) +
        path('M288,44 H320 M304,34 V44 M296,92 H260', LINE, 2);
    } else if (ci === 4) {
      s += wheel(200, 74, 40, { flat: flat, dots: 8 });
      s += path('M200,22 V36 M195,31 L200,36 L205,31', SLATE, 2);
    } else {
      s += wheel(200, 74, 40, { flat: flat, soft: revealed, dots: 4 });
      s += downArrow(200, 18, 38, false);
      s += path('M258,64 Q270,58 282,64 M262,74 Q274,68 286,74', AIR, 2);
    }

    if (revealed) {
      var a = GAMES[0].cases[ci].answer;
      var col = a === 0 ? RED : (a === 1 ? BLUE : GREEN);
      var viLbl = a === 0 ? 'chỗ bẹt rộng hơn' : (a === 1 ? 'gần như vẫn thế' : 'chỗ bẹt hẹp hơn');
      var enLbl = a === 0 ? 'flat patch widens' : (a === 1 ? 'nearly the same' : 'flat patch narrows');
      s += '<g class="found">' + lab(200, 174, viLbl, enLbl, col, 22) + '</g>';
    } else {
      s += lab(200, 172, 'rộng hơn, như cũ, hay hẹp?', 'wider, same, or narrower?', INK, 22);
    }
    return s;
  }

  function drawG2(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 372, 122, '#f8fafc', '#cbd5e1', 1.4, 10);
    if (ci === 0) {
      s += road() + wheel(200, 76, 38, { flat: 30, soft: true, dots: 4 }) +
        path('M152,96 L140,96 M248,96 L260,96', AMBER, 2.6);
    } else if (ci === 1) {
      s += rect(154, 30, 92, 86, '#334155', TYRE, 2, 16) +
        rect(158, 34, 18, 78, '#cbd5e1', 'none', 0, 6) +
        rect(224, 34, 18, 78, '#cbd5e1', 'none', 0, 6) +
        rect(182, 34, 36, 78, '#0f172a', 'none', 0, 4);
    } else if (ci === 2) {
      s += rect(154, 30, 92, 86, '#334155', TYRE, 2, 16) +
        rect(182, 34, 36, 78, '#cbd5e1', 'none', 0, 6) +
        rect(158, 34, 18, 78, '#0f172a', 'none', 0, 4) +
        rect(224, 34, 18, 78, '#0f172a', 'none', 0, 4);
    } else if (ci === 3) {
      s += road() + wheel(200, 72, 38, { flat: 8, dots: 14 }) +
        circ(200, 110, 6, SLATE, INK, 1.4) +
        path('M170,28 L178,38 L186,28 M214,28 L222,38 L230,28', RED, 2.4);
    } else if (ci === 4) {
      s += road() + wheel(200, 74, 38, { flat: 24, soft: true, dots: 6 }) +
        path('M136,68 Q130,58 136,48 M264,68 Q270,58 264,48 M200,28 Q194,20 200,14', AMBER, 2.4);
    } else {
      s += rect(36, 36, 328, 78, ROAD_BG, ROAD, 1.5, 8) +
        rect(62, 60, 110, 14, '#d97706', 'none', 0, 4) +
        rect(210, 52, 130, 30, '#b45309', 'none', 0, 4);
    }
    if (revealed) {
      var tags = [
        q('áp suất trong bánh thấp', 'low air pressure inside'),
        q('hay chạy khi non hơi', 'often ridden too soft'),
        q('hay chạy khi quá căng', 'often ridden over-inflated'),
        q('bánh bơm quá căng', 'tyre pumped too hard'),
        q('vỏ bẻ cong sinh nhiệt', 'flexing turns energy to heat'),
        q('bánh sau bị đè nặng hơn', 'rear wheel carries more load')
      ];
      s += '<g class="found">' + lab(200, 174, tags[ci].vi, tags[ci].en, GREEN, 22) + '</g>';
    } else {
      s += lab(200, 172, 'dấu này cho biết điều gì?', 'what does this clue tell?', INK, 22);
    }
    return s;
  }

  var G1_OPTS = [
    q('Rộng hơn', 'Wider'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Hẹp hơn', 'Narrower')
  ];

  var GAMES = [
    {
      id: 'patch',
      name: q('Chỗ bẹt rộng ra hay hẹp lại?', 'Does the flat patch widen or narrow?'),
      rule: q('Mỗi ca giả sử đổi một thứ so với lần mẫu (bánh sau chịu lực đè 400 N, áp suất 4 bar, chỗ bẹt 10 cm²). Đoán chỗ bẹt đổi ra sao.',
        'Each supposed case changes one thing from baseline (rear tyre load 400 N, pressure 4 bar, patch 10 cm²). Guess how the patch changes.'),
      task: 'p8nt-t1',
      cases: [
        {
          id: 'g1c1',
          ask: q('Ca 1 (giả sử): chở thêm một bao gạo phía sau, áp suất trong bánh vẫn 4 bar. Chỗ bẹt đổi ra sao?', 'Case 1 (supposed): add a sack of rice on the rear rack, pressure stays 4 bar. How does the patch change?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Lực đè tăng mà áp suất không đổi, nên bánh phải bẹt rộng hơn để đỡ hết sức nặng mới.', 'Load rises while pressure stays fixed, so the tyre flattens wider to support the extra weight.')
        },
        {
          id: 'g1c2',
          ask: q('Ca 2 (giả sử): đổi nắp van màu đỏ sang nắp màu xanh, lực đè và áp suất vẫn giữ nguyên. Chỗ bẹt ra sao?', 'Case 2 (supposed): swap the red valve cap for a blue one, load and pressure unchanged. How does the patch change?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Màu nắp van không làm đổi lực đè hay áp suất hơi bên trong, nên chỗ bẹt gần như vẫn thế.', 'Valve cap colour changes neither load nor air pressure, so the contact patch stays nearly the same.')
        },
        {
          id: 'g1c3',
          ask: q('Ca 3 (giả sử): quay đầu xe sang hướng ngược lại trên cùng mặt sân phẳng, lực đè và áp suất giữ nguyên. Chỗ bẹt ra sao?', 'Case 3 (supposed): turn the bike the opposite way on the same flat yard, load and pressure unchanged. What happens?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Hướng xe trên mặt sân phẳng không đổi lực đè hay áp suất bên trong bánh, nên chỗ bẹt vẫn như cũ.', 'Facing direction on a flat yard changes neither load nor inner pressure, so the patch stays unchanged.')
        },
        {
          id: 'g1c4',
          ask: q('Ca 4 (giả sử): bơm bánh sau từ 4 bar lên 5 bar, người ngồi vẫn giữ nguyên lực đè 400 N. Chỗ bẹt ra sao?', 'Case 4 (supposed): pump the rear tyre from 4 bar to 5 bar with the same 400 N load. How does the patch change?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Áp suất hơi lớn hơn giúp mỗi phần diện tích đỡ được nhiều lực hơn, nên chỗ bẹt thu hẹp lại.', 'Higher air pressure supports more force per unit area, so the flat patch narrows.')
        },
        {
          id: 'g1c5',
          ask: q('Ca 5 (giả sử): người ngồi bước xuống xe, áp suất trong bánh vẫn 4 bar. Chỗ bẹt đổi ra sao?', 'Case 5 (supposed): the rider steps off the bike while pressure stays 4 bar. How does the patch change?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Lực đè lên bánh giảm mạnh trong khi áp suất không đổi, nên chỗ bẹt co hẹp lại rõ rệt.', 'Load on the tyre drops sharply while pressure stays the same, so the patch narrows clearly.')
        },
        {
          id: 'g1c6',
          ask: q('Ca 6 (giả sử): để xe 3 tuần nên hơi rỉ dần còn 2 bar, cùng người ngồi như cũ. Chỗ bẹt đổi ra sao?', 'Case 6 (supposed): after 3 weeks air leaks down to 2 bar, with the same rider seated. How does the patch change?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Áp suất hơi giảm xuống thấp, nên đáy bánh phải bẹt rộng ra hơn mới đỡ nổi cùng trọng lượng.', 'Inner air pressure drops, so the tyre bottom must flatten wider to support the same weight.')
        }
      ],
      draw: drawG1
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế trên bánh xe đạp rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world clue on a bicycle tyre, then pick A, B, or C.'),
      task: 'p8nt-t2',
      cases: [
        {
          id: 'g2c1',
          ask: q('Ca 1: khi có người ngồi lên yên, phần đáy bánh phình mạnh sang hai bên. Dấu này nói gì?', 'Case 1: when a rider sits on the saddle, the tyre bottom bulges out wide on both sides. What does this mean?'),
          opts: [
            q('A. Vành xe bị cong nặng', 'A. The metal rim is bent'),
            q('B. Áp suất trong bánh thấp', 'B. Air pressure inside is low'),
            q('C. Sân đường bị nghiêng', 'C. The flat yard is tilted')
          ],
          answer: 1,
          why: q('Áp suất không khí bên trong yếu nên đáy bánh xẹp sâu và phình rộng ra hai bên để đỡ trọng lượng.', 'Weak inner air pressure lets the tyre sink and bulge sideways to carry the weight.')
        },
        {
          id: 'g2c2',
          ask: q('Ca 2: quan sát thấy vỏ xe mòn nhiều ở hai mép, còn dải giữa vẫn dày. Dấu này nói gì?', 'Case 2: the tyre tread wears down on both outer edges while the centre strip stays thick. What does this mean?'),
          opts: [
            q('A. Hay chạy khi bánh non hơi', 'A. Often ridden under-inflated'),
            q('B. Xe hay dựng ngoài nắng', 'B. Bike often parked in sun'),
            q('C. Vành xe quá nhẹ', 'C. The wheel rim is too light')
          ],
          answer: 0,
          why: q('Chạy bánh non hơi khiến phần giữa hơi lõm lên còn hai mép tì mạnh xuống đường nên mòn nhanh hơn.', 'Riding under-inflated presses the outer edges harder against the road, wearing them faster.')
        },
        {
          id: 'g2c3',
          ask: q('Ca 3: vỏ xe mòn trơ dải giữa trong khi hai mép ngoài vẫn còn gai khá mới. Dấu này nói gì?', 'Case 3: the centre strip is worn smooth while both outer edges still have deep tread. What does this mean?'),
          opts: [
            q('A. Hay chạy khi bánh quá căng', 'A. Often ridden over-inflated'),
            q('B. Xe ít khi được bơm hơi', 'B. Bike is rarely pumped up'),
            q('C. Bánh xe bị dính nước mưa', 'C. Tyre got wet in the rain')
          ],
          answer: 0,
          why: q('Bơm quá căng làm bánh phồng tròn cứng, dồn phần lớn lực tì vào dải giữa nên giữa vỏ mau mòn.', 'Over-inflation rounds the tyre tightly, concentrating load on the centre strip so it wears fastest.')
        },
        {
          id: 'g2c4',
          ask: q('Ca 4: chạy qua vài viên đá nhỏ mà tay lái và yên xe dằn xóc rất mạnh. Dấu này nói gì?', 'Case 4: rolling over small pebbles sends harsh jolts up the handlebars and saddle. What does this mean?'),
          opts: [
            q('A. Bánh xe đang xì hết hơi', 'A. Tyre is completely flat'),
            q('B. Dây xích xe bị chùng', 'B. The bike chain is loose'),
            q('C. Bánh đang bơm quá căng', 'C. Tyre is pumped too hard')
          ],
          answer: 2,
          why: q('Bánh căng cứng ít nhún ôm lấy gờ đá nên truyền rung xóc trực tiếp lên khung xe và người lái.', 'An over-hard tyre barely flexes over bumps, sending harsh vibrations straight into frame and rider.')
        },
        {
          id: 'g2c5',
          ask: q('Ca 5: sau khi chạy một đoạn dài rồi dừng hẳn, người lớn sờ vỏ xe thấy ấm lên rõ. Dấu này nói gì?', 'Case 5: after a long ride and a full stop, an adult feels the tyre and finds it warm. What does this mean?'),
          opts: [
            q('A. Ruột xe đang bị xì hơi', 'A. The inner tube is leaking'),
            q('B. Vành nhôm tự phát nóng', 'B. Rim heated up on its own'),
            q('C. Vỏ bẻ cong sinh ra nhiệt', 'C. Flexing rubber makes heat')
          ],
          answer: 2,
          why: q('Mỗi vòng quay vỏ xe bị ép bẹt rồi bật tròn lại, làm một phần năng lượng chuyển thành nhiệt ấm vỏ.', 'Each turn flattens and rebounds the rubber, converting part of the pedalling energy into heat.')
        },
        {
          id: 'g2c6',
          ask: q('Ca 6: cùng bơm một mức áp suất nhưng vệt bánh sau trên cát rộng hơn vệt bánh trước. Dấu này nói gì?', 'Case 6: both tyres hold the same pressure, yet the rear track on sand is wider than the front. What does this mean?'),
          opts: [
            q('A. Bánh sau quay chậm hơn', 'A. Rear wheel spins slower'),
            q('B. Bánh sau bị đè nặng hơn', 'B. Rear tyre carries more load'),
            q('C. Cát dưới bánh sau ướt hơn', 'C. Sand under rear is wetter')
          ],
          answer: 1,
          why: q('Yên xe nằm gần bánh sau nên bánh sau đỡ phần lớn trọng lượng người ngồi, phải bẹt rộng hơn bánh trước.', 'The saddle sits closer to the rear wheel, so it carries more weight and flattens wider than the front.')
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
    KL.ui.addStyle('p8-soft-tyre-w', '.p8nt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8nt .wk-seg{flex-wrap:wrap}.p8nt .wk-seg button{min-height:46px;min-width:48px}.p8nt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8nt'), redraw = [];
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
  KL.registerWidget('p8-soft-tyre/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
