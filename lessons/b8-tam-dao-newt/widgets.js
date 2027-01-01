/* Interactive lab for b8-tam-dao-newt: predict first, picture updates after. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', LINE = '#334155',
    WATER = '#bae6fd', STREAM = '#0284c7', CANOPY = '#166534', TRUNK = '#78350f', STUMP = '#fef3c7',
    SUN = '#f59e0b', NEWT = '#573b26', BELLY = '#f97316', ROCK = '#94a3b8', GREY = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mg|m|lít|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|mg|m|L|cases|times)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function path(d, stroke, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 3) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') +
      '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '/>';
  }
  function newt(x, y, sc) {
    var k = sc || 1;
    function p(dx, dy) { return (x + dx * k).toFixed(1) + ',' + (y + dy * k).toFixed(1); }
    return '<g class="newt">' +
      '<path d="M' + p(-46, 2) + ' Q' + p(-22, -16) + ' ' + p(12, -10) +
      ' Q' + p(38, -6) + ' ' + p(54, -2) + ' Q' + p(34, 12) + ' ' + p(6, 10) +
      ' Q' + p(-24, 14) + ' ' + p(-46, 2) + ' Z" fill="' + NEWT + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M' + p(-26, 6) + ' Q' + p(-4, 13) + ' ' + p(16, 8) + ' L' + p(14, 12) +
      ' Q' + p(-4, 16) + ' ' + p(-24, 10) + ' Z" fill="' + BELLY + '"/>' +
      dot(x - 12 * k, y + 10 * k, 2 * k, INK) + dot(x + 2 * k, y + 10 * k, 2 * k, INK) +
      dot(x - 36 * k, y - 2 * k, 2.5 * k, '#ffffff', INK, 1.2) +
      path('M' + p(-22, 10) + ' L' + p(-26, 20) + ' M' + p(-14, 10) + ' L' + p(-12, 20) +
        ' M' + p(8, 10) + ' L' + p(4, 20) + ' M' + p(16, 10) + ' L' + p(20, 20), NEWT, 3.2 * k, ' stroke-linecap="round"') +
      '</g>';
  }
  function streamBand(y0, h0, fill) {
    return rect(24, y0, 352, h0, fill || WATER, STREAM, 2.2, 8) +
      path('M48,' + (y0 + 18) + ' Q80,' + (y0 + 10) + ' 112,' + (y0 + 18) + ' M180,' + (y0 + 26) + ' Q214,' + (y0 + 18) + ' 248,' + (y0 + 26) +
        ' M284,' + (y0 + 16) + ' Q316,' + (y0 + 10) + ' 348,' + (y0 + 16), STREAM, 2.2, ' stroke-linecap="round"') +
      dot(96, y0 + h0 - 12, 10, ROCK, LINE, 1.8) + dot(292, y0 + h0 - 10, 12, ROCK, LINE, 1.8);
  }
  function canopy(cx, cy, r) {
    var rad = r || 28;
    return rect(cx - 7, cy + rad - 6, 14, 34, TRUNK, INK, 1.6, 2) +
      dot(cx - 14, cy + 4, rad * 0.72, CANOPY) +
      dot(cx + 14, cy + 4, rad * 0.72, CANOPY) +
      dot(cx, cy - 4, rad * 0.85, CANOPY, '#14532d', 2);
  }
  function stump(x, y) {
    return rect(x, y, 28, 22, TRUNK, INK, 1.8, 3) +
      rect(x + 2, y, 24, 6, STUMP, TRUNK, 1.4, 2);
  }
  function sunRay(x1, y1, x2, y2) { return S.arrow(x1, y1, x2, y2, SUN, 4); }
  function o2Dot(cx, cy) { return dot(cx, cy, 6, '#ffffff', BLUE, 2.2); }
  function thermo(x, y, levelH, fill) {
    return rect(x - 6, y, 12, 58, '#ffffff', LINE, 2, 6) +
      rect(x - 3, y + 54 - levelH, 6, levelH, fill || RED) +
      dot(x, y + 60, 10, fill || RED, LINE, 2);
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

  /* Game 0: 6 cases, answers [1, 0, 0, 2, 2, 1] */
  var G0_OPTS = [q('Mát hơn', 'Cooler'), q('Gần như vẫn thế', 'Nearly the same'), q('Ấm hơn', 'Warmer')];
  var G0 = [
    {
      id: 'sign', game: 0, answer: 1, opts: G0_OPTS,
      ask: q('Giả sử một khúc suối có cây che phân nửa, trưa nắng. Người ta cắm tấm bảng gỗ nhỏ ghi tên suối bên bờ. Nước suối đổi sao?',
        'Suppose a half-shaded stream at sunny noon gets a small wooden name sign on the bank. How does the water change?'),
      why: q('Tấm bảng nhỏ không đổi lượng nắng chiếu xuống suối, nên nhiệt độ nước gần như vẫn thế.',
        'A small sign barely changes sunlight on the stream, so water temperature stays nearly the same.')
    },
    {
      id: 'canopy', game: 0, answer: 0, opts: G0_OPTS,
      ask: q('Giả sử ở khúc suối nửa nắng đó, cây hai bên bờ lớn lên và tán lá khép kín che ngang mặt suối. Trưa hè nước đổi sao?',
        'Suppose along that half-shaded stream, bank trees grow until their canopies meet over the water. How does noon water change?'),
      why: q('Tán cây khép kín chặn bớt nắng chiếu xuống mặt suối, nên nước trưa hè mát hơn.',
        'Closed canopies block more sunlight from hitting the stream, so midday water stays cooler.')
    },
    {
      id: 'clouds', game: 0, answer: 0, opts: G0_OPTS,
      ask: q('Giả sử khúc suối nửa nắng đó gặp hôm trời kéo mây dày che kín suốt buổi trưa. Nước suối trưa đó đổi sao?',
        'Suppose thick clouds cover the sky over that half-shaded stream all midday. How does the water change?'),
      why: q('Mây dày cản bớt ánh nắng chiếu xuống nước, nên nước suối mát hơn trưa nắng gắt.',
        'Thick clouds cut down sunlight reaching the water, so the stream stays cooler than on a bright noon.')
    },
    {
      id: 'clearcut', game: 0, answer: 2, opts: G0_OPTS,
      ask: q('Giả sử người ta chặt hết hàng cây hai bên bờ khúc suối đó, mặt suối trống trơn giữa trưa nắng. Nước suối đổi sao?',
        'Suppose all trees on both banks of that stream are cut down, leaving the water exposed at sunny noon. How does the water change?'),
      why: q('Mất tán cây, nắng chiếu thẳng xuống mặt nước nhiều hơn hẳn nên nước suối ấm hơn.',
        'Without tree canopy, direct sunlight hits the water much more strongly, making the stream warmer.')
    },
    {
      id: 'shallow', game: 0, answer: 2, opts: G0_OPTS,
      ask: q('Giả sử người ta be khúc suối đó thành vũng rộng mà cạn, phơi mặt nước ra giữa trưa nắng. Nước trong vũng đổi sao?',
        'Suppose people dam that stream into a wide, shallow pool exposed to sunny noon. How does the pool water change?'),
      why: q('Mặt nước rộng và nông nhận nhiều nắng chiếu vào một lớp nước mỏng nên ấm lên nhanh hơn.',
        'A wide, shallow sheet of water absorbs sunlight across a thin layer and warms up faster.')
    },
    {
      id: 'ranger', game: 0, answer: 1, opts: G0_OPTS,
      ask: q('Giả sử bác giữ rừng đi bộ dọc bờ khúc suối nửa nắng đó để đếm cá cóc rồi đi tiếp. Nước suối đổi sao?',
        'Suppose a forest ranger walks along the bank of that half-shaded stream to count newts and moves on. How does the water change?'),
      why: q('Đi ngang đếm cá cóc không đổi lượng nắng chiếu xuống mặt suối, nên nước gần như vẫn thế.',
        'Walking past to count newts does not change sunlight reaching the stream, so water stays nearly the same.')
    }
  ];

  /* Game 1: 6 cases, exact required order [0, 2, 2, 1, 1, 0] */
  var G1_OPTS = [q('A. Vô sinh', 'A. Abiotic'), q('B. Hữu sinh', 'B. Biotic'), q('C. Con người', 'C. Human')];
  var G1 = [
    {
      id: 'coolwater', game: 1, answer: 0, opts: G1_OPTS,
      ask: q('Nước suối mát 20 °C chảy qua khe đá nơi cá cóc sinh sống. Với cá cóc, đây là nhân tố nào?',
        'Cool 20 °C stream water flows over the rocks where the newt lives. For the newt, which factor is this?'),
      why: q('Nhiệt độ nước là điều kiện không sống nên thuộc nhân tố vô sinh.',
        'Water temperature is a non-living condition, so it is an abiotic factor.')
    },
    {
      id: 'oldnet', game: 1, answer: 2, opts: G1_OPTS,
      ask: q('Một tấm lưới cũ ai đó bỏ lại vướng ngang giữa lòng suối. Với cá cóc, đây là nhân tố nào?',
        'An old fishing net left tangled across the middle of the stream. For the newt, which factor is this?'),
      why: q('Tấm lưới bỏ lại do hoạt động của người để ra, nên thuộc tác động của nhân tố con người.',
        'A discarded fishing net comes from human activity, so it is a human factor.')
    },
    {
      id: 'newroad', game: 1, answer: 2, opts: G1_OPTS,
      ask: q('Một con đường mới mở sát mé suối làm đất cát dễ trôi xuống nước. Với cá cóc, đây là nhân tố nào?',
        'A new road built right beside the stream bank lets dirt wash into the water. For the newt, which factor is this?'),
      why: q('Việc mở đường sát mé suối là hoạt động do con người làm thay đổi nơi sống của cá cóc.',
        'Building a road beside the stream is a human activity altering the newt’s habitat.')
    },
    {
      id: 'snake', game: 1, answer: 1, opts: G1_OPTS,
      ask: q('Một con rắn nước nằm rình bên cục đá để săn mồi dưới suối. Với cá cóc, đây là nhân tố nào?',
        'A water snake waits beside a rock to hunt in the stream. For the newt, which factor is this?'),
      why: q('Rắn nước là sinh vật sống khác có thể săn cá cóc, nên thuộc nhân tố hữu sinh.',
        'A water snake is another living organism that can prey on newts, making it a biotic factor.')
    },
    {
      id: 'larvae', game: 1, answer: 1, opts: G1_OPTS,
      ask: q('Các ấu trùng côn trùng nhỏ bám dưới mặt đá mà cá cóc bắt ăn. Với cá cóc, đây là nhân tố nào?',
        'Small insect larvae clinging under stream rocks that the newt catches to eat. For the newt, which factor is this?'),
      why: q('Ấu trùng côn trùng là sinh vật sống làm thức ăn cho cá cóc, nên thuộc nhân tố hữu sinh.',
        'Insect larvae are living organisms eaten by the newt, making them a biotic factor.')
    },
    {
      id: 'sunlight', game: 1, answer: 0, opts: G1_OPTS,
      ask: q('Những tia nắng trưa lọt qua kẽ lá chiếu xuống mặt suối. Với cá cóc, đây là nhân tố nào?',
        'Midday sunbeams filtering through gaps in the leaves onto the stream. For the newt, which factor is this?'),
      why: q('Ánh nắng là yếu tố vật lí không sống nên thuộc nhân tố vô sinh.',
        'Sunlight is a non-living physical condition, so it is an abiotic factor.')
    }
  ];

  var GAMES = [
    {
      id: 'temp', task: 'b8hc-t1',
      name: q('Trưa hè, nước suối mát hơn hay ấm hơn?', 'On a sunny noon, is the stream cooler or warmer?'),
      rule: q('Mỗi câu giả sử đổi đúng một chi tiết ở khúc suối nửa nắng lúc trưa hè. Con đoán nhiệt độ nước đổi sao.',
        'Each case changes one detail on an assumed half-shaded stream at sunny noon. Guess how water temperature changes.'),
      cases: G0
    },
    {
      id: 'factor', task: 'b8hc-t2',
      name: q('Với cá cóc, đây là nhân tố nào?', 'For the newt, which ecological factor is this?'),
      rule: q('Đọc từng yếu tố quanh cá cóc rồi chọn A (vô sinh), B (hữu sinh) hay C (con người).',
        'Read each factor around the newt, then pick A (abiotic), B (biotic), or C (human).'),
      cases: G1
    }
  ];
  var NEED = 4;

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 0) {
      s += lab(200, 26, 'Trưa hè: mát hay ấm hơn?', 'Noon: cooler or warmer?', BLUE);
      var waterCol = done ? (c.answer === 0 ? '#7dd3fc' : c.answer === 2 ? '#fed7aa' : WATER) : WATER;
      s += streamBand(142, 46, waterCol);
      if (c.id === 'sign') {
        s += canopy(96, 84, 24) + sunRay(240, 60, 240, 132) +
          rect(276, 96, 52, 28, '#fde68a', TRUNK, 2, 4) + rect(299, 124, 6, 20, TRUNK);
      } else if (c.id === 'canopy') {
        s += canopy(92, 84, 26) + canopy(192, 80, 28) + canopy(292, 84, 26);
      } else if (c.id === 'clouds') {
        s += canopy(86, 86, 22) + dot(196, 82, 22, GREY, LINE, 2) + dot(228, 78, 26, GREY, LINE, 2) + dot(260, 84, 20, GREY, LINE, 2);
      } else if (c.id === 'clearcut') {
        s += stump(68, 114) + stump(278, 114) + sunRay(146, 60, 146, 134) + sunRay(204, 60, 204, 134) + sunRay(252, 60, 252, 134);
      } else if (c.id === 'shallow') {
        s += rect(34, 160, 332, 22, waterCol, STREAM, 2.2, 6) +
          sunRay(130, 64, 130, 150) + sunRay(200, 64, 200, 150) + sunRay(270, 64, 270, 150);
      } else {
        s += canopy(96, 84, 24) + sunRay(206, 62, 206, 132) +
          dot(304, 84, 10, '#f5d0fe', INK, 2) + rect(296, 96, 16, 28, GREEN, INK, 2, 4) +
          path('M300,124 L296,142 M308,124 L312,142', INK, 2.6);
      }
      if (!done) {
        s += lab(200, 222, 'Chọn rồi xem nhiệt kế', 'Pick to check the water', INK);
      } else {
        var ansLab = c.answer === 0 ? q('mát hơn', 'cooler') : c.answer === 2 ? q('ấm hơn', 'warmer') : q('gần như cũ', 'nearly same');
        var col = c.answer === 0 ? BLUE : c.answer === 2 ? RED : LINE;
        var lvl = c.answer === 0 ? 18 : c.answer === 2 ? 46 : 32;
        s += '<g class="found" data-ans="' + c.answer + '">' +
          thermo(356, 72, lvl, col) +
          rect(90, 196, 220, 46, '#ffffff', col, 2.4, 10, ' class="badge"') +
          lab(200, 212, ansLab.vi, ansLab.en, col) + '</g>';
      }
      return s;
    }
    s += lab(200, 26, 'Nhân tố nào quanh cá cóc?', 'Which factor around newts?', BLUE);
    s += streamBand(132, 54, WATER) + newt(116, 160, 0.85);
    if (c.id === 'coolwater') {
      s += thermo(286, 68, 22, BLUE) + o2Dot(216, 152) + o2Dot(246, 164);
    } else if (c.id === 'oldnet') {
      s += rect(218, 128, 120, 44, 'none', '#475569', 2.4, 6) +
        path('M238,128 V172 M268,128 V172 M298,128 V172 M218,150 H338', '#475569', 2);
    } else if (c.id === 'newroad') {
      s += rect(190, 74, 174, 42, '#64748b', INK, 2, 4) +
        path('M204,95 H238 M260,95 H294 M316,95 H350', '#f8fafc', 3);
    } else if (c.id === 'snake') {
      s += path('M226,154 Q256,120 286,154 Q314,182 344,148', '#15803d', 8, ' stroke-linecap="round"') +
        dot(224, 152, 6, '#15803d', INK, 1.6);
    } else if (c.id === 'larvae') {
      s += dot(252, 154, 7, '#a16207', INK, 1.6) + dot(276, 164, 7, '#a16207', INK, 1.6) +
        dot(300, 150, 7, '#a16207', INK, 1.6);
    } else {
      s += canopy(104, 80, 22) + sunRay(236, 60, 212, 128) + sunRay(286, 60, 262, 128);
    }
    if (!done) {
      s += lab(200, 222, 'Chọn A, B hay C', 'Pick A, B, or C', INK);
    } else {
      var code = 'ABC'[c.answer];
      var txt = c.answer === 0 ? q('A. Vô sinh', 'A. Abiotic') : c.answer === 1 ? q('B. Hữu sinh', 'B. Biotic') : q('C. Con người', 'C. Human');
      var col1 = c.answer === 0 ? BLUE : c.answer === 1 ? GREEN : RED;
      s += '<g class="found" data-ans="' + code + '">' +
        rect(90, 196, 220, 46, '#ffffff', col1, 2.4, 10) +
        lab(200, 212, txt.vi, txt.en, col1) + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-tam-dao-newt-w', '.b8hc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8hc .wk-seg{flex-wrap:wrap}.b8hc .wk-seg button{min-height:46px;min-width:48px}.b8hc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8hc'), redraw = [];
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
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      newt: newt, streamBand: streamBand, canopy: canopy, stump: stump,
      sunRay: sunRay, o2Dot: o2Dot, thermo: thermo
    }
  };
  KL.registerWidget('b8-tam-dao-newt/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
