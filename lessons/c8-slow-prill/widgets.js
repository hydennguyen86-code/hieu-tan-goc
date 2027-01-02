/* Widget for c8-slow-prill: (1) does fertilizer release slower or faster, (2) which type of event is this.
 * Every guess comes before its result; only the first guess of a case counts. All cases are assumed (giả sử).
 * Drawing functions are pure SVG strings rendered into KL.svg.create(400, 256). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|°C|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|°C)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SHELL = '#ea580c', BEAD = '#ca8a04',
    WATER = '#0284c7', WET = '#bae6fd', POT = '#92400e', LEAF = '#15803d',
    PUSH = '#dc2626', OK = '#15803d';

  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function beadCut(cx, cy, r, sw, wet) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (wet ? WET : '#fef9c3') + '" stroke="' + SHELL + '" stroke-width="' + sw + '"/>';
    s += '<circle cx="' + (cx - 8) + '" cy="' + (cy - 6) + '" r="3.5" fill="#ffffff" stroke="#64748b" stroke-width="1"/>';
    s += '<circle cx="' + (cx + 7) + '" cy="' + (cy - 5) + '" r="3.5" fill="#ffffff" stroke="#64748b" stroke-width="1"/>';
    s += '<circle cx="' + (cx - 5) + '" cy="' + (cy + 7) + '" r="3.5" fill="#ffffff" stroke="#64748b" stroke-width="1"/>';
    s += '<circle cx="' + (cx + 6) + '" cy="' + (cy + 6) + '" r="3.5" fill="#ffffff" stroke="#64748b" stroke-width="1"/>';
    return s;
  }
  function potScene(x, y, w, h, square, tempColor, shellW) {
    var s = rect(x, y, w, h, '#f8fafc', '#94a3b8', 2, 10);
    if (square) {
      s += rect(x + 36, y + 66, 84, 52, POT, INK, 1.5, 4);
    } else {
      s += '<polygon points="' + (x + 32) + ',' + (y + 66) + ' ' + (x + 124) + ',' + (y + 66) + ' ' + (x + 112) + ',' + (y + 118) + ' ' + (x + 44) + ',' + (y + 118) + '" fill="' + POT + '" stroke="' + INK + '" stroke-width="1.5"/>';
    }
    s += '<path d="M' + (x + 78) + ',' + (y + 66) + ' Q' + (x + 56) + ',' + (y + 34) + ' ' + (x + 44) + ',' + (y + 42) + ' Q' + (x + 62) + ',' + (y + 52) + ' ' + (x + 78) + ',' + (y + 66) + ' Z" fill="' + LEAF + '"/>';
    s += '<path d="M' + (x + 78) + ',' + (y + 66) + ' Q' + (x + 100) + ',' + (y + 34) + ' ' + (x + 112) + ',' + (y + 42) + ' Q' + (x + 94) + ',' + (y + 52) + ' ' + (x + 78) + ',' + (y + 66) + ' Z" fill="' + LEAF + '"/>';
    s += beadCut(x + 78, y + 92, 18, shellW, true);
    /* simple thermometer on right */
    s += rect(x + 142, y + 26, 10, 62, '#e2e8f0', LINE, 1.5, 5);
    var fh = tempColor === '#dc2626' ? 46 : tempColor === '#0284c7' ? 18 : 32;
    s += rect(x + 144, y + 86 - fh, 6, fh, tempColor, null, 0, 3);
    s += '<circle cx="' + (x + 147) + '" cy="' + (y + 92) + '" r="8" fill="' + tempColor + '"/>';
    return s;
  }

  /* ---------- Game 1: slower / same / faster ---------- */
  var G1_OPTS = [q('Chậm hơn', 'Slower'), q('Gần như vẫn thế', 'About the same'), q('Mau hơn', 'Faster')];
  /* Answer places: [1, 0, 0, 2, 2, 1] */
  var G1_CASES = [
    {
      id: 'r1', answer: 1, opts: G1_OPTS, scene: 'label',
      ask: q('Giả sử dán thêm một tờ nhãn ghi tên cây lên ngoài thành chậu.', 'Suppose you stick a plant-name label onto the outside of the pot.'),
      why: q('Tờ nhãn ngoài chậu không đổi độ dày vỏ hay độ ấm của đất, nên phân ra gần như vẫn thế.',
        'A label on the pot does not change shell thickness or soil warmth, so release stays about the same.')
    },
    {
      id: 'r2', answer: 0, opts: G1_OPTS, scene: 'thick',
      ask: q('Giả sử dùng loại hạt có lớp vỏ bọc dày gấp đôi.', 'Suppose you use beads with a shell twice as thick.'),
      why: q('Lớp vỏ dày hơn làm nước và chất tan thấm qua khó hơn, nên phân ra chậm hơn.',
        'A thicker shell slows water and solute passing through, so fertilizer releases slower.')
    },
    {
      id: 'r3', answer: 0, opts: G1_OPTS, scene: 'cool',
      ask: q('Giả sử đất ẩm trong chậu mát hơn, chỉ còn 15 °C.', 'Suppose the moist soil in the pot is cooler, down to 15 °C.'),
      why: q('Đất mát hơn làm nước và chất tan thấm qua vỏ chậm lại, nên phân ra chậm hơn.',
        'Cooler soil slows water and solute moving through the shell, so release is slower.')
    },
    {
      id: 'r4', answer: 2, opts: G1_OPTS, scene: 'thin',
      ask: q('Giả sử dùng loại hạt có lớp vỏ bọc mỏng chỉ còn một nửa.', 'Suppose you use beads with a shell only half as thick.'),
      why: q('Lớp vỏ mỏng hơn giúp nước và chất tan thấm qua dễ hơn, nên phân ra mau hơn.',
        'A thinner shell lets water and solute pass through more easily, so release is faster.')
    },
    {
      id: 'r5', answer: 2, opts: G1_OPTS, scene: 'warm',
      ask: q('Giả sử đất ẩm trong chậu ấm lên tới 35 °C.', 'Suppose the moist soil in the pot warms up to 35 °C.'),
      why: q('Đất ấm hơn làm nước và chất tan thấm qua vỏ nhanh hơn, nên phân ra mau hơn.',
        'Warmer soil speeds up water and solute moving through the shell, so release is faster.')
    },
    {
      id: 'r6', answer: 1, opts: G1_OPTS, scene: 'square',
      ask: q('Giả sử đổi chậu tròn sang chậu vuông có cùng lượng đất ẩm 25 °C.', 'Suppose you switch from a round pot to a square pot with the same 25 °C moist soil.'),
      why: q('Hình dáng chậu không đổi lớp vỏ hay nhiệt độ đất, nên phân ra gần như vẫn thế.',
        'Pot shape does not change the shell or soil temperature, so release stays about the same.')
    }
  ];

  /* ---------- Game 2: which type of event ---------- */
  var G2_OPTS = [
    q('A: Chất tan đi vô nước', 'A: Solute dissolves in water'),
    q('B: Đổi thể, không cần nước', 'B: State change, no water'),
    q('C: Không tan, bị giữ lại', 'C: Insoluble, held back')
  ];
  /* Answer places: [0, 2, 2, 1, 1, 0] */
  var G2_CASES = [
    {
      id: 'e1', kind: 'syrup', answer: 0, opts: G2_OPTS,
      ask: q('Đổ một muỗng siro vô li nước rồi khuấy đều.', 'Pour a spoonful of syrup into a glass of water and stir.'),
      why: q('Siro hoà đều vào nước thành một dung dịch, đó là chất tan đi vô nước.',
        'Syrup mixes evenly into water to form a solution: a solute dissolving in water.')
    },
    {
      id: 'e2', kind: 'sand', answer: 2, opts: G2_OPTS,
      ask: q('Đổ nước đục qua tấm khăn vải, cát nằm lại trên khăn.', 'Pour muddy water through a cloth and sand stays on the cloth.'),
      why: q('Hạt cát không tan trong nước nên bị tấm khăn giữ lại trên mặt.',
        'Sand grains do not dissolve in water, so the cloth holds them back.')
    },
    {
      id: 'e3', kind: 'beans', answer: 2, opts: G2_OPTS,
      ask: q('Xả nước vo đậu xanh trong rổ, hạt đậu nằm lại trên rổ.', 'Rinse mung beans in a colander and the beans stay inside.'),
      why: q('Hạt đậu không tan trong nước và lớn hơn lỗ rổ nên bị giữ lại.',
        'Mung beans do not dissolve in water and are held back by the colander.')
    },
    {
      id: 'e4', kind: 'butter', answer: 1, opts: G2_OPTS,
      ask: q('Bỏ miếng bơ vào chảo ấm, bơ chảy lỏng ra.', 'Put a pat of butter in a warm pan and it melts into liquid.'),
      why: q('Bơ chỉ nóng chảy từ rắn sang lỏng, không cần nước hoà tan.',
        'Butter simply melts from solid to liquid with no water needed to dissolve it.')
    },
    {
      id: 'e5', kind: 'wax', answer: 1, opts: G2_OPTS,
      ask: q('Đốt cây nến, lớp sáp quanh tim đèn chảy lỏng xuống.', 'Light a candle and the wax around the wick melts into liquid.'),
      why: q('Sáp nến gặp nóng thì chảy lỏng, chỉ đổi thể chứ không tan vào nước.',
        'Candle wax melts when heated—only a change of state, not dissolving in water.')
    },
    {
      id: 'e6', kind: 'salt', answer: 0, opts: G2_OPTS,
      ask: q('Bỏ muối hột vô nồi canh nóng rồi khuấy, hạt muối biến mất.', 'Drop coarse salt into a pot of soup and stir until the grains vanish.'),
      why: q('Muối hột tan hoàn toàn vào nước canh thành dung dịch, nên không còn thấy hạt.',
        'Coarse salt dissolves completely into the broth to form a solution.')
    }
  ];

  var GAMES = [
    {
      id: 'rate', task: 'c8pn-t1',
      name: q('Phân ra ngoài chậm hơn hay mau hơn?', 'Does fertilizer release slower or faster?'),
      rule: q('Ca mẫu giả sử: 10 g hạt bọc vỏ còn nguyên, vùi trong chậu đất ẩm 25 °C. Mỗi ca đổi đúng một thứ.',
        'Assumed baseline: 10 g intact coated beads buried in 25 °C moist soil. Each case changes one thing.'),
      cases: G1_CASES
    },
    {
      id: 'type', task: 'c8pn-t2',
      name: q('Chuyện này thuộc loại nào?', 'Which type of event is this?'),
      rule: q('Đọc từng hiện tượng quen thuộc rồi đoán xem đó là tan vô nước, đổi thể hay không tan bị giữ lại.',
        'Read each everyday event and guess whether it dissolves in water, changes state, or is held back.'),
      cases: G2_CASES
    }
  ];
  var NEED = 4;

  function drawEvent(kind) {
    var s = rect(14, 18, 160, 168, '#f8fafc', '#94a3b8', 2, 12);
    if (kind === 'syrup') {
      s += rect(50, 56, 88, 108, '#fee2e2', LINE, 2, 8) +
        rect(54, 82, 80, 78, '#f87171', null, 0, 4) +
        path('M94,34 L94,76', '#dc2626', 6);
    } else if (kind === 'sand') {
      s += path('M36,92 Q94,112 152,92', LINE, 3) +
        '<circle cx="70" cy="92" r="5" fill="#d97706"/><circle cx="90" cy="96" r="5" fill="#d97706"/>' +
        '<circle cx="110" cy="94" r="5" fill="#d97706"/><circle cx="126" cy="90" r="5" fill="#d97706"/>' +
        '<circle cx="94" cy="134" r="6" fill="' + WATER + '"/><circle cx="94" cy="158" r="6" fill="' + WATER + '"/>';
    } else if (kind === 'beans') {
      s += '<path d="M36,86 Q94,144 152,86 Z" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2"/>' +
        '<circle cx="72" cy="100" r="6" fill="' + LEAF + '"/><circle cx="92" cy="106" r="6" fill="' + LEAF + '"/>' +
        '<circle cx="112" cy="100" r="6" fill="' + LEAF + '"/>' +
        path('M94,40 L94,80', WATER, 5);
    } else if (kind === 'butter') {
      s += '<ellipse cx="94" cy="126" rx="58" ry="26" fill="#475569" stroke="' + INK + '" stroke-width="2"/>' +
        '<ellipse cx="94" cy="126" rx="36" ry="14" fill="#fde047"/>' +
        rect(78, 108, 28, 18, '#facc15', '#a16207', 1.5, 3);
    } else if (kind === 'wax') {
      s += rect(77, 86, 34, 82, '#fef3c7', LINE, 1.5, 4) +
        '<ellipse cx="94" cy="64" rx="8" ry="16" fill="#f97316"/>' +
        '<ellipse cx="94" cy="68" rx="4" ry="8" fill="#fde047"/>' +
        path('M82,92 Q76,118 80,140', '#fde68a', 5);
    } else {
      s += rect(40, 76, 108, 88, '#e2e8f0', LINE, 2, 8) +
        rect(44, 96, 100, 64, '#fef08a', null, 0, 4) +
        '<circle cx="82" cy="54" r="4" fill="#ffffff" stroke="#64748b" stroke-width="1"/>' +
        '<circle cx="98" cy="62" r="4" fill="#ffffff" stroke="#64748b" stroke-width="1"/>' +
        '<circle cx="110" cy="52" r="4" fill="#ffffff" stroke="#64748b" stroke-width="1"/>';
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.kind) {
      s += drawEvent(c.kind);
      var labels = [
        ['A: Tan', 'A: Dissolve'],
        ['B: Đổi thể', 'B: Melt'],
        ['C: Giữ lại', 'C: Kept']
      ];
      labels.forEach(function (lb, i) {
        var y = 64 + i * 64;
        var txt = KL.svg.t(268, y, lb[0], lb[1], { size: 22, weight: done && i === c.answer ? 800 : 700, fill: done && i === c.answer ? OK : INK });
        if (done && i === c.answer) {
          s += '<g class="found"><g class="best">' + txt + '</g>' +
            '<path d="M368,' + (y - 6) + ' l6,7 l13,-14" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>';
        } else {
          s += txt;
        }
      });
      if (!done) s += KL.svg.t(94, 228, '?', '?', { size: 28, weight: 800, fill: PUSH });
      return s;
    }

    /* Game 1: Baseline vs New case */
    s += KL.svg.t(102, 22, 'Mốc 25 °C', '25 °C base', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(298, 22, 'Cảnh mới', 'New case', { size: 22, weight: 700, fill: INK });
    s += potScene(16, 56, 172, 134, false, '#f59e0b', 4);
    var sq = c.scene === 'square';
    var tc = c.scene === 'cool' ? '#0284c7' : c.scene === 'warm' ? '#dc2626' : '#f59e0b';
    var sw = c.scene === 'thick' ? 7 : c.scene === 'thin' ? 2 : 4;
    s += potScene(212, 56, 172, 134, sq, tc, sw);
    if (c.scene === 'label') {
      s += rect(272, 134, 34, 18, '#fef08a', INK, 1.5, 3);
    }

    if (!done) {
      s += KL.svg.t(298, 232, '?', '?', { size: 30, weight: 800, fill: PUSH });
    } else {
      var tagVi = c.answer === 0 ? 'Chậm hơn' : c.answer === 1 ? 'Vẫn thế' : 'Mau hơn';
      var tagEn = c.answer === 0 ? 'Slower' : c.answer === 1 ? 'Same' : 'Faster';
      s += '<g class="found"><g class="badge" data-ans="' + c.answer + '">' +
        KL.svg.t(298, 220, tagVi, tagEn, { size: 22, weight: 800, fill: OK }) +
        '</g></g>';
    }
    s += KL.svg.t(102, 220, '10 g · ẩm', '10 g · wet', { size: 22, weight: 700, fill: LINE });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-slow-prill-w', '.c8pn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8pn .wk-seg{flex-wrap:wrap}.c8pn .wk-seg button{min-height:46px;min-width:48px}.c8pn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8pn'), redraw = [];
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
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
    marks: marks, G1_CASES: G1_CASES, G2_CASES: G2_CASES, GAMES: GAMES, NEED: NEED,
    draw: { rect: rect, path: path, beadCut: beadCut, potScene: potScene }
  };
  KL.registerWidget('c8-slow-prill/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
