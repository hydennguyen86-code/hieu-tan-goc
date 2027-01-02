/* Widget for c8-shoe-polish: (1) does polish dry slower/same/faster, (2) dissolves in water / oil / neither.
 * Every guess comes before its result; only the first guess of a case counts. All Game 1 cases are assumed. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|cases|times)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', SLATE = '#334155', MUTED = '#64748b';
  var LEATHER = '#78350f', WAX = '#facc15', SOLV = '#bae6fd', BLUE = '#0284c7';
  var GREEN = '#16a34a', RED = '#dc2626';

  function R(x, y, w, h, fill, stroke, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"'
      + (rx ? ' rx="' + rx + '"' : '')
      + ' fill="' + fill + '"'
      + (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function L(x1, y1, x2, y2, stroke, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke
      + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, size, anchor) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return KL.svg.t(x, y, v, v, { size: size || 22, weight: 700, fill: fill || INK });
  }

  var NEED = 4;
  var OPTS_G1 = [
    q('Chậm hơn', 'Slower'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Mau hơn', 'Faster')
  ];
  var OPTS_G2 = [
    q('A. Tan trong nước', 'A. Water'),
    q('B. Tan trong dầu', 'B. Oil only'),
    q('C. Không tan cả hai', 'C. Neither')
  ];

  /* Game 1 answers: [1, 0, 0, 2, 2, 1] */
  var DRY_CASES = [
    {
      id: 'd1', game: 'dry', answer: 1, opts: OPTS_G1, scene: 'label',
      ask: q('Giả sử dán nhãn tên ở mặt sau miếng da.', 'Suppose you stick a name label on the back of the leather.'),
      why: q('Nhãn ở mặt sau không chắn mặt xi nên dung môi bay ra gần như vẫn thế.',
        'A label on the back does not block the polish side, so evaporation stays almost the same.')
    },
    {
      id: 'd2', game: 'dry', answer: 0, opts: OPTS_G1, scene: 'box',
      ask: q('Giả sử úp cái hộp kín trùm lên miếng da.', 'Suppose you cover the leather with a sealed box.'),
      why: q('Hộp kín giữ hơi lại sát mặt da nên dung môi bay ra khó hơn và khô chậm hơn.',
        'A sealed box traps vapour over the leather, so the solvent evaporates more slowly.')
    },
    {
      id: 'd3', game: 'dry', answer: 0, opts: OPTS_G1, scene: 'cool',
      ask: q('Giả sử phòng mát xuống còn 18 °C.', 'Suppose the room cools down to 18 °C.'),
      why: q('Không khí mát hơn làm dung môi bay hơi khó hơn nên xi khô chậm hơn.',
        'Cooler air slows solvent evaporation, so the polish dries more slowly.')
    },
    {
      id: 'd4', game: 'dry', answer: 2, opts: OPTS_G1, scene: 'fan',
      ask: q('Giả sử bật quạt thổi ngang qua miếng da.', 'Suppose you turn on a fan blowing across the leather.'),
      why: q('Gió quạt cuốn hơi đi liên tục giúp dung môi bay ra dễ hơn và khô mau hơn.',
        'Moving air sweeps vapour away so the solvent evaporates faster.')
    },
    {
      id: 'd5', game: 'dry', answer: 2, opts: OPTS_G1, scene: 'warm',
      ask: q('Giả sử phòng ấm lên tới 35 °C.', 'Suppose the room warms up to 35 °C.'),
      why: q('Phòng ấm hơn làm dung môi bay hơi dễ hơn nên xi khô mau hơn.',
        'Warmer air speeds up solvent evaporation, so the polish dries faster.')
    },
    {
      id: 'd6', game: 'dry', answer: 1, opts: OPTS_G1, scene: 'table',
      ask: q('Giả sử đổi cái bàn kê gỗ sang bàn kê nhựa.', 'Suppose you switch the wooden table for a plastic table.'),
      why: q('Mặt bàn nằm dưới miếng da không đổi không khí phía trên nên dung môi bay gần như vẫn thế.',
        'The table under the leather does not change air above it, so evaporation stays almost the same.')
    }
  ];

  /* Game 2 answers: [0, 2, 2, 1, 1, 0] */
  var SOL_CASES = [
    {
      id: 's1', game: 'sol', answer: 0, opts: OPTS_G2, scene: 'salt',
      ask: q('Muối hột bỏ vô tô canh.', 'Coarse salt dropped into a bowl of soup.'),
      why: q('Muối ăn tan được trong nước canh nóng hay nguội.',
        'Table salt dissolves in the water of the soup.')
    },
    {
      id: 's2', game: 'sol', answer: 2, opts: OPTS_G2, scene: 'sand',
      ask: q('Hạt cát trong rổ rau.', 'Grains of sand in a vegetable basket.'),
      why: q('Cát không tan trong nước và cũng không tan trong dầu.',
        'Sand dissolves in neither water nor oil.')
    },
    {
      id: 's3', game: 'sol', answer: 2, opts: OPTS_G2, scene: 'marble',
      ask: q('Viên bi thuỷ tinh.', 'A glass marble.'),
      why: q('Thuỷ tinh không tan trong nước cũng không tan trong dầu.',
        'Glass dissolves in neither water nor oil.')
    },
    {
      id: 's4', game: 'sol', answer: 1, opts: OPTS_G2, scene: 'crayon',
      ask: q('Vết sáp màu trên tay, lau bằng dầu ăn thì ra.', 'Crayon wax on a hand, wiped off with cooking oil.'),
      why: q('Sáp màu không tan trong nước nhưng tan được trong dầu ăn.',
        'Crayon wax does not dissolve in water, yet dissolves in cooking oil.')
    },
    {
      id: 's5', game: 'sol', answer: 1, opts: OPTS_G2, scene: 'lipstick',
      ask: q('Vết son môi trên li, lau bằng dầu dừa thì ra.', 'Lipstick mark on a glass, wiped off with coconut oil.'),
      why: q('Lớp sáp dầu của son không tan trong nước nhưng tan trong dầu dừa.',
        'The waxy lipstick does not dissolve in water, yet dissolves in coconut oil.')
    },
    {
      id: 's6', game: 'sol', answer: 0, opts: OPTS_G2, scene: 'sugar',
      ask: q('Đường cát bỏ vô li nước chanh.', 'Granulated sugar stirred into lemonade.'),
      why: q('Đường tan tốt trong nước của li nước chanh.',
        'Sugar dissolves easily in the water of lemonade.')
    }
  ];

  var GAMES = [
    {
      id: 'dry', task: 'c8xd-t1',
      name: q('Xi khô chậm hơn hay mau hơn?', 'Does the polish dry slower or faster?'),
      rule: q('Ca mẫu (giả sử): lớp xi trét đều trên miếng da, để trong phòng 27 °C, quạt tắt. Đổi một thứ rồi đoán.',
        'Baseline (assumed): polish spread evenly on leather in a 27 °C room with the fan off. Change one thing and guess.'),
      cases: DRY_CASES
    },
    {
      id: 'sol', task: 'c8xd-t2',
      name: q('Nó tan trong gì?', 'What does it dissolve in?'),
      rule: q('Chọn xem chất này tan trong nước, không tan trong nước nhưng tan trong dầu, hay không tan trong cả hai.',
        'Decide whether it dissolves in water, only in oil, or in neither.'),
      cases: SOL_CASES
    }
  ];

  function drawDryScene(scene, done, ans) {
    var s = R(18, 16, 364, 162, '#f8fafc', '#94a3b8', 10);
    // Table top
    var tblCol = scene === 'table' ? '#cbd5e1' : '#d6b38c';
    s += R(34, 146, 332, 20, tblCol, '#64748b', 4);
    // Leather strip with wet polish layer on top
    s += R(114, 122, 172, 24, LEATHER, '#451a03', 3);
    s += R(114, 114, 172, 9, SOLV, '#38bdf8', 2);
    s += '<circle cx="144" cy="118" r="2.5" fill="' + WAX + '"/><circle cx="176" cy="118" r="2.5" fill="' + WAX + '"/>';
    s += '<circle cx="210" cy="118" r="2.5" fill="' + WAX + '"/><circle cx="246" cy="118" r="2.5" fill="' + WAX + '"/>';

    if (scene === 'label') {
      s += R(164, 134, 72, 12, '#fef08a', '#ca8a04', 2);
    } else if (scene === 'box') {
      s += R(92, 66, 216, 80, 'none', '#475569', 6);
      s += R(92, 66, 216, 12, '#94a3b8', '#475569', 3);
    } else if (scene === 'cool') {
      s += R(290, 34, 84, 74, '#e0f2fe', BLUE, 8);
      s += same(332, 80, '18 °C', '#0369a1', 22);
    } else if (scene === 'fan') {
      s += '<circle cx="64" cy="86" r="24" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>';
      s += L(64, 66, 64, 106, '#475569', 2.4) + L(44, 86, 84, 86, '#475569', 2.4);
      s += KL.svg.arrow(98, 86, 160, 86, BLUE, 3);
      s += KL.svg.arrow(98, 102, 160, 102, BLUE, 3);
    } else if (scene === 'warm') {
      s += R(290, 34, 84, 74, '#ffedd5', '#ea580c', 8);
      s += same(332, 80, '35 °C', '#c2410c', 22);
    }

    if (done) {
      if (ans === 2) {
        s += KL.svg.arrow(156, 104, 156, 62, BLUE, 3);
        s += KL.svg.arrow(200, 104, 200, 62, BLUE, 3);
        s += KL.svg.arrow(244, 104, 244, 62, BLUE, 3);
      } else if (ans === 0) {
        s += KL.svg.arrow(200, 104, 200, 88, '#94a3b8', 2.2);
      } else {
        s += KL.svg.arrow(176, 104, 176, 76, BLUE, 2.5);
        s += KL.svg.arrow(224, 104, 224, 76, BLUE, 2.5);
      }
    }
    return s;
  }

  function drawSolScene(scene) {
    var s = R(16, 18, 164, 158, '#f8fafc', '#94a3b8', 10);
    if (scene === 'salt') {
      s += '<path d="M 46 92 Q 98 150 150 92 Z" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>';
      s += '<ellipse cx="98" cy="92" rx="52" ry="12" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>';
      s += R(84, 56, 10, 10, '#ffffff', '#64748b', 2) + R(102, 62, 10, 10, '#ffffff', '#64748b', 2);
    } else if (scene === 'sand') {
      s += R(44, 84, 108, 56, '#dcfce7', '#15803d', 12);
      s += '<circle cx="76" cy="126" r="4" fill="#b45309"/><circle cx="92" cy="130" r="4" fill="#b45309"/>';
      s += '<circle cx="108" cy="126" r="4" fill="#b45309"/><circle cx="122" cy="130" r="4" fill="#b45309"/>';
    } else if (scene === 'marble') {
      s += '<circle cx="98" cy="96" r="34" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>';
      s += '<path d="M 78 82 Q 98 66 118 82" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>';
      s += '<circle cx="88" cy="108" r="8" fill="#38bdf8" opacity="0.6"/>';
    } else if (scene === 'crayon') {
      s += R(54, 72, 88, 22, '#ef4444', '#991b1b', 4);
      s += '<polygon points="142,72 158,83 142,94" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>';
      s += '<ellipse cx="98" cy="132" rx="34" ry="12" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>';
    } else if (scene === 'lipstick') {
      s += R(62, 54, 72, 92, '#e0f2fe', '#64748b', 6);
      s += '<ellipse cx="120" cy="76" rx="12" ry="7" fill="#e11d48" stroke="#9f1239" stroke-width="1.3"/>';
      s += '<circle cx="76" cy="126" r="10" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.4"/>';
    } else {
      s += R(62, 54, 72, 92, '#fef9c3', '#ca8a04', 6);
      s += R(84, 34, 8, 8, '#ffffff', '#94a3b8', 1) + R(98, 40, 8, 8, '#ffffff', '#94a3b8', 1);
      s += '<circle cx="98" cy="112" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="1.4"/>';
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'dry') {
      s += drawDryScene(c.scene, done, c.answer);
      if (!done) {
        s += R(110, 192, 180, 52, '#ffffff', '#94a3b8', 10);
        s += same(200, 226, '?', SLATE, 26);
      } else {
        var bg = c.answer === 2 ? '#dcfce7' : (c.answer === 0 ? '#fee2e2' : '#e0f2fe');
        var bd = c.answer === 2 ? GREEN : (c.answer === 0 ? RED : BLUE);
        var tx = c.answer === 2 ? '#166534' : (c.answer === 0 ? '#991b1b' : '#075985');
        s += '<g class="found"><g class="badge" data-ans="' + c.answer + '">';
        s += R(68, 190, 264, 58, bg, bd, 10);
        s += lab(200, 214, OPTS_G1[c.answer].vi, OPTS_G1[c.answer].en, tx, 22);
        s += '</g></g>';
      }
      return s;
    }
    s += drawSolScene(c.scene);
    var letters = ['A', 'B', 'C'];
    var shortVi = ['Tan nước', 'Tan dầu', 'Không'];
    var shortEn = ['In water', 'In oil', 'Neither'];
    for (var i = 0; i < 3; i++) {
      var y = 14 + i * 78;
      var hit = done && i === c.answer;
      s += '<g' + (hit ? ' class="found"' : '') + '>';
      s += R(186, y, 200, 68, hit ? '#dcfce7' : '#ffffff', hit ? GREEN : '#cbd5e1', 10);
      s += R(194, y + 18, 32, 32, hit ? GREEN : '#e2e8f0', null, 6);
      s += same(210, y + 41, letters[i], hit ? '#ffffff' : SLATE, 22);
      s += lab(238, y + 32, shortVi[i], shortEn[i], hit ? '#166534' : SLATE, 22, 'start');
      if (hit) {
        s += '<path d="M 368 ' + (y + 34) + ' l 4 4 l 8 -10" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      s += '</g>';
    }
    if (!done) {
      s += same(98, 224, '?', MUTED, 28);
    } else {
      s += R(54, 194, 88, 46, '#dcfce7', GREEN, 10);
      s += same(98, 225, letters[c.answer], '#166534', 24);
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-shoe-polish-w', '.c8xd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8xd .wk-seg{flex-wrap:wrap}.c8xd .wk-seg button{min-height:46px;min-width:48px}.c8xd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8xd'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 256, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('c8-shoe-polish/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
