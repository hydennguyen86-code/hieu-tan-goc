/* Widget: p8-hair-dryer/lab — hai trò đoán trước về máy sấy tóc. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SHELL = '#14b8a6', SHELL_D = '#0f766e', COIL = '#ea580c',
    FAN = '#94a3b8', BIMET = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|W|J|kJ|phút|giây|gang|lớp|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|W|J|kJ|min|s|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }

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

  function dryer(cx, cy, opts) {
    opts = opts || {};
    var sh = opts.shell || SHELL;
    var shD = opts.shellD || SHELL_D;
    var coilCol = opts.cool ? SLATE : (opts.hot ? RED : COIL);
    var s = rect(cx - 72, cy - 30, 144, 60, sh, shD, 2, 16);
    s += rect(cx - 24, cy + 28, 30, 44, sh, shD, 2, 8);
    s += rect(cx - 62, cy - 22, 128, 44, '#f8fafc', LINE, 1.2, 8);
    /* intake grille */
    s += path('M' + (cx - 68) + ',' + (cy - 18) + ' V' + (cy + 18) +
      ' M' + (cx - 64) + ',' + (cy - 18) + ' V' + (cy + 18), LINE, 2);
    /* 3-blade fan */
    s += '<circle cx="' + (cx - 42) + '" cy="' + cy + '" r="5" fill="' + FAN + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
      path('M' + (cx - 42) + ',' + (cy - 16) + ' L' + (cx - 42) + ',' + (cy + 16) +
        ' M' + (cx - 54) + ',' + (cy - 8) + ' L' + (cx - 30) + ',' + (cy + 8), FAN, 3.2);
    /* mica plate + heating coil */
    s += rect(cx - 12, cy - 4, 68, 8, '#cbd5e1', SLATE, 1.2, 2);
    s += path('M' + (cx - 6) + ',' + (cy - 14) + ' L' + (cx + 4) + ',' + (cy + 14) +
      ' L' + (cx + 14) + ',' + (cy - 14) + ' L' + (cx + 24) + ',' + (cy + 14) +
      ' L' + (cx + 34) + ',' + (cy - 14) + ' L' + (cx + 44) + ',' + (cy + 14) +
      ' L' + (cx + 54) + ',' + (cy - 14), coilCol, 2.6);
    /* air arrows */
    s += S.arrow(cx - 114, cy, cx - 78, cy, opts.warmRoom ? RED : BLUE, 3);
    s += S.arrow(cx + 78, cy, cx + 114, cy, opts.cool ? BLUE : RED, opts.fast ? 4.4 : 3);
    if (opts.cord) {
      s += path('M' + (cx - 9) + ',' + (cy + 72) + ' Q' + (cx - 9) + ',' + (cy + 88) + ' ' + (cx + 68) + ',' + (cy + 88), LINE, 3);
    }
    return s;
  }

  function badge(ans) {
    var col = ans === 0 ? RED : (ans === 2 ? BLUE : SLATE);
    var vi = ans === 0 ? 'nóng hơn' : (ans === 2 ? 'mát hơn' : 'gần như cũ');
    var en = ans === 0 ? 'hotter' : (ans === 2 ? 'cooler' : 'nearly same');
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      rect(100, 194, 200, 54, '#ffffff', col, 2.4, 10) +
      lab(200, 216, vi, en, col, 22) +
      '</g></g>';
  }

  function clueMark(ans) {
    return '<g class="found">' +
      rect(340, 12, 52, 52, '#ffffff', GREEN, 2.4, 8) +
      same(366, 36, 'ABC'[ans], GREEN, 24) +
      '</g>';
  }

  var G1_OPTS = [q('Nóng hơn', 'Hotter'), q('Gần như vẫn thế', 'Nearly the same'), q('Mát hơn', 'Cooler')];

  var G1 = [
    {
      id: 'g1-color', answer: 1, opts: G1_OPTS,
      ask: q('Giả sử đổi vỏ nhựa máy sấy mẫu từ màu xanh ngọc sang màu vàng, mọi phần khác y nguyên.', 'Suppose the baseline dryer shell changes from teal to yellow with all else identical.'),
      why: q('Giả sử vẫn khoảng 60 °C: màu vỏ nhựa không làm đổi nhiệt dây nung hay luồng gió.', 'Suppose still about 60 °C: shell colour does not alter coil heat or airflow.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          dryer(200, 82, { shell: '#facc15', shellD: '#a16207' }) +
          (rev ? badge(1) : lab(200, 188, 'đổi màu vỏ nhựa', 'change shell colour', SLATE, 22));
      }
    },
    {
      id: 'g1-high', answer: 0, opts: G1_OPTS,
      ask: q('Giả sử bật lên nấc nóng cao hơn, vẫn giữ nguyên tốc độ quạt như máy mẫu.', 'Suppose you switch to a higher heat setting while keeping fan speed unchanged.'),
      why: q('Giả sử lên khoảng 75 °C: dây nung toả nhiều nhiệt hơn cho cùng lượng gió đi qua.', 'Suppose about 75 °C: the coil gives more heat to the same airflow.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          dryer(200, 82, { hot: true }) +
          (rev ? badge(0) : lab(200, 188, 'bật nấc nóng cao', 'high heat setting', RED, 22));
      }
    },
    {
      id: 'g1-room', answer: 0, opts: G1_OPTS,
      ask: q('Giả sử đem máy mẫu vào căn phòng nóng 38 °C rồi bật y như cũ.', 'Suppose the baseline dryer runs on the same setting in a warm 38 °C room.'),
      why: q('Giả sử lên khoảng 72 °C: không khí hút vào ban đầu vốn đã nóng hơn phòng 25 °C.', 'Suppose about 72 °C: air entering from the room starts warmer than 25 °C.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          dryer(200, 82, { warmRoom: true }) +
          (rev ? badge(0) : lab(200, 188, 'phòng nóng 38 °C', 'warm 38 °C room', RED, 22));
      }
    },
    {
      id: 'g1-cool', answer: 2, opts: G1_OPTS,
      ask: q('Giả sử gạt công tắc sang nút gió mát khi quạt vẫn đang quay.', 'Suppose you press the cool-air button while the fan keeps spinning.'),
      why: q('Giả sử chỉ còn khoảng 26 °C: dây nung bị ngắt, quạt chỉ đẩy không khí phòng ra.', 'Suppose about 26 °C: the heater cuts off so the fan pushes room air.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          dryer(200, 82, { cool: true }) +
          (rev ? badge(2) : lab(200, 188, 'gạt nút gió mát', 'cool-air button', BLUE, 22));
      }
    },
    {
      id: 'g1-fast', answer: 2, opts: G1_OPTS,
      ask: q('Giả sử quạt quay nhanh gấp đôi mà độ nóng của dây nung vẫn giữ như cũ.', 'Suppose the fan spins twice as fast while the coil puts out the same heat.'),
      why: q('Giả sử hạ còn khoảng 44 °C: gió qua nhanh hơn nên mỗi phần không khí nhận ít nhiệt hơn.', 'Suppose about 44 °C: faster airflow carries heat away with less warming per litre.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          dryer(200, 82, { fast: true }) +
          (rev ? badge(2) : lab(200, 188, 'quạt nhanh gấp đôi', 'double fan speed', BLUE, 22));
      }
    },
    {
      id: 'g1-cord', answer: 1, opts: G1_OPTS,
      ask: q('Giả sử dây điện cắm vào ổ của máy mẫu dài thêm một gang tay.', 'Suppose the power cord of the baseline dryer is one handspan longer.'),
      why: q('Giả sử vẫn khoảng 60 °C: dây đồng nối thêm một gang hầu như không đổi nhiệt dây nung.', 'Suppose still about 60 °C: one handspan of copper cord barely changes coil heat.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          dryer(200, 74, { cord: true }) +
          (rev ? badge(1) : lab(200, 198, 'dây cắm dài thêm', 'longer power cord', SLATE, 22));
      }
    }
  ];

  var G2 = [
    {
      id: 'g2-cool', answer: 0,
      ask: q('Bật nút gió mát, quạt vẫn kêu đều mà nhìn vào trong ống thấy dây hết đỏ.', 'With the cool button pressed, the fan hums steadily while the wire stops glowing.'),
      opts: [
        q('A. Mạch dây nung đã hở, còn mạch quạt vẫn kín', 'A. The heater circuit is open while the fan circuit stays closed'),
        q('B. Điện trong cả nhà đã mất nên dây hết sáng đỏ', 'B. Whole-house power went out so the wire stopped glowing'),
        q('C. Dây nung chuyển sang nóng ít hơn nên chỉ mắt không thấy đỏ', 'C. The wire merely switched to a gentler heat you cannot see')
      ],
      why: q('Quạt vẫn chạy chứng tỏ mạch quạt kín; dây nung hết đỏ vì mạch riêng của nó đã hở.', 'The running fan shows its branch is closed while the heater branch opened.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          dryer(200, 86, { cool: true }) +
          lab(200, 192, 'quạt kêu, dây hết đỏ', 'fan runs, coil dark', BLUE, 22) +
          (rev ? clueMark(0) : '');
      }
    },
    {
      id: 'g2-paper', answer: 1,
      ask: q('Đặt mảnh giấy mỏng gần lưới phía sau máy đang chạy thì giấy bị hút dính lại.', 'Holding a thin scrap of paper near the rear grille pulls it against the mesh.'),
      opts: [
        q('A. Giấy ấm lên vì máy nóng nên tự dính vào mặt lưới', 'A. The paper warms up near the hot dryer and sticks to the mesh'),
        q('B. Quạt đang hút không khí trong phòng vào qua lưới sau', 'B. The fan draws room air inward through the rear grille'),
        q('C. Máy sấy đang thổi gió ngược ra phía lưới sau', 'C. The dryer blows air backward out of the rear grille')
      ],
      why: q('Giấy bị hút sát vào lưới chứng tỏ quạt hút không khí phòng từ phía sau vào trong ống.', 'Paper sticking to the mesh shows the fan pulls room air in from the back.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          dryer(214, 86, {}) +
          rect(108, 66, 18, 40, '#fef08a', LINE, 1.5, 3) +
          lab(200, 192, 'giấy hút sát lưới sau', 'paper pulled to grille', BLUE, 22) +
          (rev ? clueMark(1) : '');
      }
    },
    {
      id: 'g2-dim', answer: 1,
      ask: q('Vòng dây nung ở gần cánh quạt đỏ mờ hơn vòng dây nằm gần miệng gió.', 'Heater coils near the fan glow dimmer than coils near the outlet nozzle.'),
      opts: [
        q('A. Dòng điện chỉ chạy qua nửa trước của cuộn dây nung', 'A. Electric current only flows through the front half of the coil'),
        q('B. Không khí mới vào còn mát nên lấy bớt nhiệt vòng đầu', 'B. Fresh incoming air is cooler and draws more heat off early coils'),
        q('C. Cánh quạt che bớt ánh sáng nên vòng gần quạt trông mờ hơn', 'C. The fan blades block light so nearby coils only look dimmer')
      ],
      why: q('Không khí phòng mới vào phía quạt còn mát, làm nguội bớt mấy vòng dây đầu hơn vòng cuối.', 'Cool room air hits the rear coils first, keeping them cooler and dimmer than front coils.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(76, 54, 248, 64, '#f8fafc', SHELL_D, 2, 10) +
          path('M112,70 L124,102 L136,70 L148,102 L160,70', '#fb923c', 3) +
          path('M216,70 L228,102 L240,70 L252,102 L264,70', RED, 3.6) +
          lab(136, 148, 'đỏ mờ', 'dimmer', BIMET, 22) +
          lab(240, 148, 'đỏ rực', 'brighter', RED, 22) +
          lab(200, 200, 'cùng một dây nung', 'same heating wire', SLATE, 22) +
          (rev ? clueMark(1) : '');
      }
    },
    {
      id: 'g2-click', answer: 2,
      ask: q('Máy tự tắt, chờ một lát cho nguội thì nghe tiếng cạch nhỏ rồi bật lại chạy bình thường.', 'After shutting off and cooling down, a soft click sounds and the dryer runs again.'),
      opts: [
        q('A. Điện trong nhà yếu đi một lúc rồi mạnh trở lại như cũ', 'A. The house supply went weak for a while and then recovered'),
        q('B. Quạt bị kẹt vì nóng, nguội đi thì cánh quạt quay lại được', 'B. The fan jammed from heat and could turn again once cool'),
        q('C. Thanh hai kim loại đã nguội thẳng lại làm mạch kín', 'C. The bimetallic strip cooled flat again, closing the circuit')
      ],
      why: q('Khi ống nguội, thanh hai kim loại thẳng lại, tiếp điểm đóng kín với tiếng cạch nhỏ.', 'Once cool, the bimetallic strip straightens and clicks the contacts closed again.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(76, 62, 104, 10, BIMET, LINE, 1.3, 2) +
          rect(76, 72, 104, 10, FAN, LINE, 1.3, 2) +
          S.arrow(194, 72, 228, 72, GREEN, 3) +
          rect(240, 62, 104, 10, BIMET, LINE, 1.3, 2) +
          rect(240, 72, 104, 10, FAN, LINE, 1.3, 2) +
          '<circle cx="344" cy="72" r="5" fill="' + GREEN + '"/>' +
          lab(200, 162, 'nguội -> cạch -> chạy lại', 'cools -> click -> runs', GREEN, 22) +
          (rev ? clueMark(2) : '');
      }
    },
    {
      id: 'g2-mica', answer: 2,
      ask: q('Người thợ đo thử tấm đỡ đã tháo rời khỏi máy hỏng: tấm chịu nóng tốt mà máy đo báo dòng điện không qua được.', 'A technician tests the plate from a scrapped dryer: it stands great heat, yet the meter shows no current passes.'),
      opts: [
        q('A. Tấm đỡ dẫn nhiệt kém nên dòng điện cũng nóng lên ít hơn', 'A. The plate conducts heat poorly so the current warms up less'),
        q('B. Tấm đỡ quá mỏng nên dòng điện chưa kịp chạy vào trong', 'B. The plate is so thin that current has no time to enter it'),
        q('C. Tấm đỡ làm bằng vật cách điện nên không dẫn điện', 'C. The support plate is an insulator so no current passes through it')
      ],
      why: q('Tấm đỡ chịu nóng tốt và cách điện nên dây nung nóng đỏ mà dòng điện không rò sang vỏ.', 'The heat-resistant insulating plate keeps electricity from leaking to the shell.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(90, 76, 220, 32, '#e2e8f0', LINE, 1.8, 6) +
          path('M118,64 L132,120 L146,64 L160,120 L174,64 L188,120', COIL, 3) +
          lab(200, 182, 'máy đo: điện không qua', 'meter: no current', GREEN, 22) +
          (rev ? clueMark(2) : '');
      }
    },
    {
      id: 'g2-dry', answer: 0,
      ask: q('Tóc ướt mau khô hơn hẳn khi có gió ấm thổi qua so với chỉ ngồi yên trong phòng ấm.', 'Wet hair dries much faster in warm moving air than sitting still in a warm room.'),
      opts: [
        q('A. Luồng gió thổi qua liên tục mang hơi nước bay đi', 'A. Moving air continuously sweeps water vapour away'),
        q('B. Gió đẩy hết giọt nước trên tóc rơi xuống, không bay hơi', 'B. Wind just pushes every drop off the hair with no evaporation'),
        q('C. Phòng ấm mà lặng gió thì nước trên tóc không bay hơi được', 'C. In a warm still room, water on hair cannot evaporate at all')
      ],
      why: q('Gió ấm vừa cung cấp nhiệt vừa cuốn hơi nước quanh sợi tóc đi nên nước bay hơi nhanh hơn.', 'Warm airflow supplies heat and sweeps humid air away so water evaporates faster.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          S.arrow(56, 86, 152, 86, RED, 3.4) +
          path('M186,62 Q204,86 186,110 M204,62 Q222,86 204,110 M222,62 Q240,86 222,110', LINE, 2.8) +
          S.arrow(256, 86, 344, 86, BLUE, 3.2) +
          lab(200, 182, 'gió ấm thổi qua tóc ướt', 'warm wind on wet hair', BLUE, 22) +
          (rev ? clueMark(0) : '');
      }
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8ms-t1',
      name: q('Gió ra nóng hơn hay mát hơn?', 'Is the outlet air hotter or cooler?'),
      rule: q('Mỗi ca đổi một thứ so với máy mẫu giả sử: nấc vừa, gió ra 60 °C, phòng 25 °C, lưới sạch. Đoán gió ra.',
        'Each case changes one thing from an assumed dryer: medium heat, 60 °C outlet, 25 °C room, clean mesh. Predict air.'),
      cases: G1
    },
    {
      id: 'clue', task: 'p8ms-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Quan sát dấu hiệu ở máy sấy tóc rồi chọn ý A, B hay C đúng nhất.',
        'Look at the hair dryer clue and choose the best option A, B or C.'),
      cases: G2
    }
  ];
  var NEED = 4;

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-hair-dryer-w', '.p8ms .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ms .wk-seg{flex-wrap:wrap}.p8ms .wk-seg button{min-height:46px;min-width:48px}.p8ms .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ms'), redraw = [];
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
      alt: q('Hình máy sấy tóc giả sử hoặc dấu hiệu thực tế cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed hair dryer or real clue picture for the chosen case. Result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = now().draw(!!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-hair-dryer/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
