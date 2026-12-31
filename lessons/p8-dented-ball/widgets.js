/* Widget: p8-dented-ball/lab — Phòng thử bóng bàn móp (hai trò đoán trước) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    WATER = '#bae6fd', WATER_ST = '#0284c7', BOWL = '#475569', AIR = '#2563eb';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|giây|cm|mm|g|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|s|cm|mm|g|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function bowl(glass) {
    var fill = glass ? '#e0f2fe' : BOWL;
    var stroke = glass ? WATER_ST : INK;
    return path('M102,52 L124,126 L276,126 L298,52 Z', stroke, 2, fill) +
      path('M108,66 L126,120 L274,120 L292,66 Z', WATER_ST, 1.4, WATER);
  }

  function steam(xs) {
    var s = '';
    xs.forEach(function (x) {
      s += path('M' + x + ',54 Q' + (x - 5) + ',44 ' + x + ',34 Q' + (x + 5) + ',26 ' + x + ',18', '#94a3b8', 2);
    });
    return s;
  }

  function ball(cx, cy, r, opts) {
    var o = opts || {};
    var s = '';
    if (o.dented) {
      s += path('M' + (cx - r) + ',' + cy +
        ' A' + r + ',' + r + ' 0 1,0 ' + (cx + r) + ',' + cy +
        ' A' + r + ',' + r + ' 0 0,0 ' + (cx + r * 0.55) + ',' + (cy - r * 0.82) +
        ' Q' + cx + ',' + (cy - r * 0.25) + ' ' + (cx - r * 0.55) + ',' + (cy - r * 0.82) +
        ' A' + r + ',' + r + ' 0 0,0 ' + (cx - r) + ',' + cy + ' Z', SLATE, 2, '#ffffff');
    } else {
      s += circ(cx, cy, r, '#ffffff', SLATE, 2);
    }
    if (o.dots) {
      [[-6, 4], [5, 6], [0, -2], [-8, -5], [7, -4]].forEach(function (p) {
        s += circ(cx + p[0], cy + p[1], 2.2, AIR);
      });
    }
    if (o.star) {
      s += path('M' + cx + ',' + (cy - 7) + ' L' + (cx + 2) + ',' + (cy - 2) + ' L' + (cx + 7) + ',' + (cy - 2) +
        ' L' + (cx + 3) + ',' + (cy + 1) + ' L' + (cx + 5) + ',' + (cy + 6) + ' L' + cx + ',' + (cy + 3) +
        ' L' + (cx - 5) + ',' + (cy + 6) + ' L' + (cx - 3) + ',' + (cy + 1) + ' L' + (cx - 7) + ',' + (cy - 2) +
        ' L' + (cx - 2) + ',' + (cy - 2) + ' Z', AMBER, 1.2, '#fbbf24');
    }
    if (o.crease) {
      s += path('M' + (cx - 9) + ',' + (cy - 8) + ' Q' + cx + ',' + (cy - 2) + ' ' + (cx + 9) + ',' + (cy - 8), '#cbd5e1', 3);
    }
    if (o.waterIn) {
      s += path('M' + (cx - 14) + ',' + (cy + 6) + ' Q' + cx + ',' + (cy + 12) + ' ' + (cx + 14) + ',' + (cy + 6) +
        ' A' + (r - 2) + ',' + (r - 2) + ' 0 0,1 ' + (cx - 14) + ',' + (cy + 6) + ' Z', WATER_ST, 1.2, WATER);
    }
    return s;
  }

  function thermo(x, y, level) {
    return rect(x, y, 12, 54, '#ffffff', SLATE, 1.4, 6) +
      circ(x + 6, y + 54, 8, RED, SLATE, 1.2) +
      rect(x + 3, y + 54 - level, 6, level, RED);
  }

  function drawG1(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 372, 122, '#f8fafc', '#cbd5e1', 1.4, 10);
    s += bowl(ci === 4);
    if (ci === 0) {
      s += steam([150, 195, 240]) + thermo(326, 38, 44) + ball(200, 94, 21, { dented: !revealed, dots: true });
    } else if (ci === 1) {
      s += thermo(326, 38, 20) + ball(200, 94, 21, { dented: true, dots: true });
    } else if (ci === 2) {
      s += steam([155, 245]) + ball(200, 68, 21, { dented: true, dots: true });
    } else if (ci === 3) {
      s += steam([160, 235]) + ball(200, 94, 21, { dented: !revealed, star: true });
    } else if (ci === 4) {
      s += steam([160, 235]) + ball(200, 94, 21, { dented: !revealed, dots: true });
    } else {
      s += steam([160, 235]) + circ(64, 46, 13, '#fde047', AMBER, 1.6) + ball(200, 94, 21, { dented: !revealed, dots: true });
    }

    if (revealed) {
      var ans = GAMES[0].cases[ci].answer;
      var col = ans === 0 ? GREEN : (ans === 1 ? BLUE : RED);
      var viLbl = ans === 0 ? 'bật ra nhanh hơn' : (ans === 1 ? 'vẫn cỡ 10 giây' : 'chậm hoặc không bật');
      var enLbl = ans === 0 ? 'pops back faster' : (ans === 1 ? 'still ~10 s' : 'slower or stays');
      s += '<g class="found">' + lab(200, 174, viLbl, enLbl, col, 22) + '</g>';
    } else {
      s += lab(200, 172, 'nhanh, như cũ, hay chậm?', 'faster, same, or slower?', INK, 22);
    }
    return s;
  }

  function drawG2(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 372, 122, '#f8fafc', '#cbd5e1', 1.4, 10);
    if (ci === 0) {
      s += bowl(false) + ball(200, 94, 21, { dented: true }) +
        circ(218, 72, 4, '#ffffff', WATER_ST, 1.4) + circ(224, 58, 5, '#ffffff', WATER_ST, 1.4) + circ(219, 44, 4, '#ffffff', WATER_ST, 1.4);
    } else if (ci === 1) {
      s += ball(200, 76, 26, { waterIn: true }) +
        path('M152,66 Q146,76 152,86 M248,66 Q254,76 248,86', SLATE, 2.2);
    } else if (ci === 2) {
      s += bowl(false) + steam([145, 255]) + ball(200, 66, 22, { dented: true });
    } else if (ci === 3) {
      s += bowl(false) + ball(200, 92, 22, { dots: true }) +
        path('M162,76 L152,68 M238,76 L248,68 M200,62 L200,50', RED, 2.4);
    } else if (ci === 4) {
      s += path('M40,120 H360', LINE, 2) +
        ball(132, 82, 18, {}) + path('M132,102 V118', SLATE, 2) +
        ball(268, 54, 18, {}) + path('M268,74 V118', AMBER, 2.4) +
        circ(322, 42, 11, '#fde047', AMBER, 1.5);
    } else {
      s += ball(200, 76, 26, { crease: true });
    }
    if (revealed) {
      var tags = [
        q('vỏ có vết nứt', 'shell has a crack'),
        q('nước lọt qua khe hở', 'water leaked inside'),
        q('chưa đủ nóng ở đó', 'not warmed enough'),
        q('chỗ móp bật ra', 'dent popped out'),
        q('bóng ấm áp suất lớn', 'warmer ball, more push'),
        q('vỏ bị gập quá mức', 'shell creased too far')
      ];
      s += '<g class="found">' + lab(200, 174, tags[ci].vi, tags[ci].en, GREEN, 22) + '</g>';
    } else {
      s += lab(200, 172, 'dấu này cho biết điều gì?', 'what does this clue tell?', INK, 22);
    }
    return s;
  }

  var G1_OPTS = [
    q('Nhanh hơn', 'Faster'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Chậm hơn hoặc không bật', 'Slower or stays dented')
  ];

  var GAMES = [
    {
      id: 'speed',
      name: q('Chỗ móp bật ra nhanh hơn hay chậm hơn?', 'Does the dent pop back faster or slower?'),
      rule: q('Mỗi ca giả sử đổi một thứ so với lần mẫu (bóng kín, móp vừa, dìm ngập nước 70 °C, bật sau 10 giây). Đoán tốc độ đổi ra sao.',
        'Each supposed case changes one thing from baseline (sealed ball, medium dent, submerged in 70 °C water, pops in 10 s). Guess the change.'),
      task: 'p8mb-t1',
      cases: [
        {
          id: 'g1c1',
          ask: q('Ca 1 (giả sử): dùng nước nóng 80 °C thay vì 70 °C, vẫn dìm ngập quả bóng. Chỗ móp bật ra thế nào?', 'Case 1 (supposed): use 80 °C water instead of 70 °C, still submerged. How fast does it pop?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Giả sử bật sau khoảng 6 giây: nước nóng hơn truyền nhiệt nhanh hơn nên áp suất bên trong tăng sớm hơn.', 'Supposed time drops to ~6 s: hotter water transfers heat faster, so inner pressure rises sooner.')
        },
        {
          id: 'g1c2',
          ask: q('Ca 2 (giả sử): nước chỉ ấm 45 °C thay vì 70 °C, vẫn dìm ngập quả bóng. Chỗ móp bật ra thế nào?', 'Case 2 (supposed): water is only 45 °C instead of 70 °C, still submerged. What happens?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử mất lâu hoặc không bật nổi: nước ít nóng nên áp suất không khí bên trong tăng ít.', 'Supposed result is slow or stuck: cooler water raises inner air pressure only slightly.')
        },
        {
          id: 'g1c3',
          ask: q('Ca 3 (giả sử): không đè chìm mà để bóng nổi, chỉ ngập một nửa trong nước 70 °C. Chỗ móp ra sao?', 'Case 3 (supposed): let the ball float half-submerged in 70 °C water instead of pushing it under. What happens?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử chậm hẳn hoặc không bật hết: chỉ nửa vỏ chạm nước nên không khí bên trong nóng lên ít hơn.', 'Supposed result is much slower or stuck: only half the shell touches hot water, warming air less.')
        },
        {
          id: 'g1c4',
          ask: q('Ca 4 (giả sử): lấy bút vẽ một ngôi sao nhỏ lên vỏ bóng rồi dìm ngập trong nước 70 °C. Chỗ móp ra sao?', 'Case 4 (supposed): draw a tiny star on the shell with a pen, then submerge in 70 °C water. What happens?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Giả sử vẫn khoảng 10 giây: nét mực vẽ trên vỏ không làm đổi sự truyền nhiệt hay độ kín của bóng.', 'Supposed time stays ~10 s: ink on the shell does not change heat transfer or air inside.')
        },
        {
          id: 'g1c5',
          ask: q('Ca 5 (giả sử): đổi từ tô sứ sang tô thuỷ tinh, nước vẫn 70 °C và vẫn dìm ngập. Chỗ móp ra sao?', 'Case 5 (supposed): switch from a ceramic bowl to a glass bowl, still submerged in 70 °C water. What happens?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Giả sử vẫn khoảng 10 giây: quả bóng tiếp xúc trực tiếp với nước 70 °C chứ không phụ thuộc chất liệu tô.', 'Supposed time stays ~10 s: the ball touches 70 °C water directly, regardless of bowl material.')
        },
        {
          id: 'g1c6',
          ask: q('Ca 6 (giả sử): trước khi nhúng vào nước 70 °C, bóng đã để chỗ ấm 40 °C thay vì 28 °C. Chỗ móp ra sao?', 'Case 6 (supposed): before dipping in 70 °C water, the ball sat at 40 °C instead of 28 °C. What happens?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Giả sử bật sau khoảng 7 giây: không khí bên trong đã ấm sẵn nên cần thêm ít nhiệt hơn để đạt mức đẩy.', 'Supposed time drops to ~7 s: already-warm air needs less extra heating to reach popping pressure.')
        }
      ],
      draw: drawG1
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh quả bóng bàn rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world clue around the table tennis ball, then pick A, B, or C.'),
      task: 'p8mb-t2',
      cases: [
        {
          id: 'g2c1',
          ask: q('Ca 1: khi dìm quả bóng xuống nước nóng, thấy một chuỗi bọt nhỏ chui ra từ vỏ bóng. Dấu này nói gì?', 'Case 1: while holding the ball under hot water, a trail of tiny bubbles escapes from the shell. What does this mean?'),
          opts: [
            q('A. Khí từ nước nóng', 'A. Air from the hot water'),
            q('B. Vỏ bóng có vết nứt', 'B. The shell has a crack'),
            q('C. Nước sắp sôi', 'C. The water is about to boil')
          ],
          answer: 1,
          why: q('Bọt khí nổi lên liên tục cho thấy vỏ không còn kín mà có vết nứt nhỏ cho khí chui qua.', 'Rising bubbles show the shell is no longer sealed and has a tiny crack letting air escape.')
        },
        {
          id: 'g2c2',
          ask: q('Ca 2: vớt quả bóng ra khỏi tô nước, lắc nhẹ bên tai nghe tiếng nước lọc xọc bên trong. Dấu này nói gì?', 'Case 2: lifting the ball from the bowl and shaking it produces a sloshing sound inside. What does this mean?'),
          opts: [
            q('A. Hơi nước đọng lại', 'A. Steam turned to water'),
            q('B. Keo bên trong chảy ra', 'B. Glue inside has melted'),
            q('C. Nước đã lọt qua chỗ hở', 'C. Water leaked through a gap')
          ],
          answer: 2,
          why: q('Vỏ bóng bàn kín thì nước không vào được; nghe tiếng nước chứng tỏ có chỗ hở để nước lọt vào.', 'A sealed shell blocks water; hearing liquid slosh means water entered through a leak.')
        },
        {
          id: 'g2c3',
          ask: q('Ca 3: quả bóng nổi lềnh bềnh, chỗ móp nằm nguyên trên mặt nước nên mãi không tròn lại. Dấu này nói gì?', 'Case 3: the ball floats with the dented side sitting above the hot water, staying dented. What does this mean?'),
          opts: [
            q('A. Vỏ chỗ đó dày hơn', 'A. The shell is thicker there'),
            q('B. Khí đã thoát hết rồi', 'B. All the air has escaped'),
            q('C. Phần ấy chưa đủ nóng', 'C. That part is not warm enough')
          ],
          answer: 2,
          why: q('Nằm trên mặt nước nên nhiệt truyền vào ít, phần vỏ và khí ở đó chưa đủ nóng để bật ra.', 'Sitting above water receives less heat, so the air and shell there are not warmed enough.')
        },
        {
          id: 'g2c4',
          ask: q('Ca 4: đang đè bóng dưới nước nóng thì nghe tiếng "bụp" nhỏ rồi quả bóng tròn vo. Dấu này nói gì?', 'Case 4: while holding the ball under hot water, a soft pop sounds and the ball turns round. What does this mean?'),
          opts: [
            q('A. Chỗ móp vừa bật ra', 'A. The dent just popped out'),
            q('B. Vỏ vừa bị nứt', 'B. The shell just cracked'),
            q('C. Bọt khí vừa vỡ', 'C. A bubble just burst')
          ],
          answer: 0,
          why: q('Áp suất khí bên trong vượt đủ lớn đã đẩy vùng vỏ lõm bật nhanh trở lại dáng tròn, tạo tiếng bụp nhỏ.', 'Inner air pressure grew strong enough to snap the indented shell outward with a soft pop.')
        },
        {
          id: 'g2c5',
          ask: q('Ca 5: quả bóng để ngoài nắng nảy cao hơn quả bóng để trong tủ lạnh một chút. Dấu này nói gì?', 'Case 5: a ball warmed in sunlight bounces slightly higher than one chilled in a fridge. What does this mean?'),
          opts: [
            q('A. Bóng ấm có áp suất lớn hơn', 'A. Warmer ball has higher pressure'),
            q('B. Bóng lạnh nặng hơn', 'B. The cold ball is heavier'),
            q('C. Nắng làm vỏ dày thêm', 'C. Sun made the shell thicker')
          ],
          answer: 0,
          why: q('Khi ấm hơn, phân tử khí bên trong va vào vỏ mạnh hơn nên áp suất lớn hơn và bóng căng nảy hơn.', 'Warmer air molecules strike the shell harder, raising pressure so the ball stays firmer and bouncier.')
        },
        {
          id: 'g2c6',
          ask: q('Ca 6: quả bóng đã tròn lại nhưng ngay chỗ móp cũ vẫn còn một đường nếp màu trắng. Dấu này nói gì?', 'Case 6: the ball is round again, yet a pale white crease line remains where the dent was. What does this mean?'),
          opts: [
            q('A. Cặn nước bám vào', 'A. Water scale stuck on'),
            q('B. Vỏ nhựa bị gập quá mức', 'B. Plastic shell creased too far'),
            q('C. Khí đang rỉ ra', 'C. Air is leaking out')
          ],
          answer: 1,
          why: q('Khi bị giẫm sâu, lớp nhựa gập gãy quá mức để lại nếp trắng vĩnh viễn dù hình dáng đã bật tròn lại.', 'A deep stomp bends the thin plastic past its limit, leaving a permanent white crease even after popping back.')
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
    KL.ui.addStyle('p8-dented-ball-w', '.p8mb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8mb .wk-seg{flex-wrap:wrap}.p8mb .wk-seg button{min-height:46px;min-width:48px}.p8mb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8mb'), redraw = [];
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
  KL.registerWidget('p8-dented-ball/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
