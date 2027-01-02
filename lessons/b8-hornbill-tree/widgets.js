/* Widget for b8-hornbill-tree: (1) is raising a chick harder or easier this season, (2) who handles this job.
 * Every guess comes before its result; only the first guess of a case counts. All season cases are made up
 * (giả sử) for comparison. The drawing functions are pure SVG strings. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|ngày|lượt|trái)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|days|trips|figs)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', TRUNK = '#78350f', HOLLOW = '#451a03',
    SEAL = '#d6b88c', LEAF = '#16a34a', FIG = '#9d174d', BEAK = '#facc15', CASQUE = '#f97316',
    BODY = '#1e293b', NECK = '#fef08a', PUSH = '#dc2626';

  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function hornbill(x, y, scale) {
    scale = scale || 1;
    var s = '<g transform="translate(' + x + ',' + y + ') scale(' + scale + ')">';
    s += '<ellipse cx="0" cy="0" rx="18" ry="11" fill="' + BODY + '"/>';
    s += '<path d="M-8,-2 L8,-2 L4,4 L-6,4 Z" fill="#ffffff"/>';
    s += '<rect x="-32" y="-3" width="16" height="7" rx="2" fill="#ffffff" stroke="' + BODY + '" stroke-width="1"/>';
    s += '<rect x="-26" y="-3" width="4" height="7" fill="' + BODY + '"/>';
    s += '<circle cx="14" cy="-8" r="7" fill="' + NECK + '"/>';
    s += '<path d="M19,-11 Q34,-8 36,1 Q28,0 19,-4 Z" fill="' + BEAK + '" stroke="' + INK + '" stroke-width="1"/>';
    s += '<path d="M18,-16 L30,-15 L28,-10 L18,-11 Z" fill="' + CASQUE + '"/>';
    s += '</g>';
    return s;
  }
  function treeBase(x, y, w, h, figs) {
    var s = rect(x, y, w, h, '#ecfdf5', '#94a3b8', 2, 10);
    s += '<ellipse cx="' + (x + w / 2) + '" cy="' + (y + 24) + '" rx="' + Math.round(w * 0.4) + '" ry="20" fill="' + LEAF + '"/>';
    s += rect(x + Math.round(w * 0.36), y + 36, Math.round(w * 0.28), h - 40, TRUNK, null, 0, 4);
    s += rect(x + Math.round(w * 0.43), y + 58, Math.round(w * 0.14), 38, HOLLOW, null, 0, 5);
    s += rect(x + Math.round(w * 0.43), y + 58, Math.round(w * 0.11), 38, SEAL, null, 0, 2);
    for (var i = 0; i < figs; i++) {
      var fx = x + 22 + (i % 4) * 28, fy = y + 18 + Math.floor(i / 4) * 14;
      s += '<circle cx="' + fx + '" cy="' + fy + '" r="4.5" fill="' + FIG + '"/>';
    }
    return s;
  }

  /* ---------- Game 1: harder / same / easier ---------- */
  var G1_OPTS = [q('Khó hơn', 'Harder'), q('Gần như vẫn thế', 'About the same'), q('Dễ hơn', 'Easier')];
  /* Answer places: [1, 0, 0, 2, 2, 1] */
  var G1_CASES = [
    {
      id: 's1', answer: 1, opts: G1_OPTS, scene: 'sign',
      ask: q('Giả sử cổng rừng thay một tấm bảng tên mới.', 'Suppose the forest gate gets a new signboard.'),
      why: q('Tấm bảng ở cổng không đổi lượng sung hay độ yên gần tổ, nên mùa nuôi con gần như vẫn thế.',
        'A gate signboard does not change figs or quiet around the nest, so the season stays about the same.')
    },
    {
      id: 's2', answer: 0, opts: G1_OPTS, scene: 'scarce',
      ask: q('Giả sử năm đó sung mất mùa, chỉ còn một phần ba số trái.', 'Suppose figs fail that year, leaving only a third of the fruit.'),
      why: q('Cái ăn ít hẳn đi, chim bố phải bay xa hơn nhiều để kiếm trái nên nuôi con khó hơn.',
        'With far less food, the father must fly much farther for fruit, making raising a chick harder.')
    },
    {
      id: 's3', answer: 0, opts: G1_OPTS, scene: 'road',
      ask: q('Giả sử người ta mở đường, máy chạy ầm ầm ngay dưới gốc cây.', 'Suppose a road opens and loud machines rumble right beneath the tree.'),
      why: q('Gốc cây ồn ào liên tục làm mất chỗ yên, đôi chim dễ hoảng nên nuôi con khó hơn.',
        'Constant loud noise below removes the quiet the pair needs, making raising a chick harder.')
    },
    {
      id: 's4', answer: 2, opts: G1_OPTS, scene: 'plenty',
      ask: q('Giả sử thêm mấy cây sung gần đó chín rộ cùng lúc.', 'Suppose several nearby fig trees ripen heavily at the same time.'),
      why: q('Nhiều trái chín ngay gần tổ giúp chim bố kiếm ăn nhanh và đều, nên nuôi con dễ hơn.',
        'Plenty of ripe fruit right near the nest lets the father feed quickly and steadily, making it easier.')
    },
    {
      id: 's5', answer: 2, opts: G1_OPTS, scene: 'guard',
      ask: q('Giả sử kiểm lâm canh giữ, suốt mùa không ai lại gần.', 'Suppose rangers guard the area so nobody comes close all season.'),
      why: q('Quanh tổ luôn yên tĩnh suốt mùa, đôi chim ít bị quấy rầy nên nuôi con dễ hơn.',
        'Keeping the nest area quiet all season avoids disturbance, making raising a chick easier.')
    },
    {
      id: 's6', answer: 1, opts: G1_OPTS, scene: 'butterfly',
      ask: q('Giả sử một đàn bướm bay ngang qua tán cây.', 'Suppose a group of butterflies flutters past the treetop.'),
      why: q('Đàn bướm không làm đổi lượng trái chín hay độ yên quanh tổ, nên mùa nuôi con gần như vẫn thế.',
        'Butterflies do not change the ripe fruit or quiet around the nest, so the season stays about the same.')
    }
  ];

  /* ---------- Game 2: who handles this job ---------- */
  var G2_OPTS = [
    q('A: Chim mẹ', 'A: Mother'),
    q('B: Chim bố', 'B: Father'),
    q('C: Cả hai con', 'C: Both')
  ];
  /* Answer places: [0, 2, 2, 1, 1, 0] */
  var G2_CASES = [
    {
      id: 'j1', job: 'incubate', answer: 0, opts: G2_OPTS,
      ask: q('Nằm ấp trứng trong bóng tối bên trong hốc cây.', 'Sitting on the eggs in the dark inside the tree hollow.'),
      why: q('Chim mẹ ở bên trong hốc kín suốt thời gian ấp trứng nên chim mẹ lo việc này.',
        'The mother stays inside the sealed hollow throughout incubation, so she handles this job.')
    },
    {
      id: 'j2', job: 'scout', answer: 2, opts: G2_OPTS,
      ask: q('Đi tìm cái hốc vừa ý trong thân cây to trước mùa đẻ.', 'Searching for a suitable hollow in a large tree before laying.'),
      why: q('Trước khi trát cửa, cả chim bố và chim mẹ cùng đi tìm hốc cây vừa ý.',
        'Before sealing the entrance, both the mother and father search for a good hollow.')
    },
    {
      id: 'j3', job: 'bothfeed', answer: 2, opts: G2_OPTS,
      ask: q('Kiếm ăn cho chim con sau khi cửa tổ đã được phá ra lần đầu.', 'Bringing food for the chick after the wall is broken open the first time.'),
      why: q('Khi chim con lớn hơn, chim mẹ phá cửa ra và cả hai con cùng bay đi kiếm ăn.',
        'Once the chick grows bigger, the mother breaks out and both parents forage together.')
    },
    {
      id: 'j4', job: 'regurg', answer: 1, opts: G2_OPTS,
      ask: q('Nuốt trái sung chở về rồi đưa từng trái qua khe suốt lúc ấp.', 'Swallowing figs, flying back, and passing them through the slit during incubation.'),
      why: q('Chim mẹ ở trong hốc và thay lông nên chim bố là con nuốt trái mang về đưa qua khe.',
        'While the mother stays inside and moults, the father swallows figs and passes them through the slit.')
    },
    {
      id: 'j5', job: 'forage', answer: 1, opts: G2_OPTS,
      ask: q('Bay khắp rừng tìm cây có trái chín trong suốt 40 ngày ấp.', 'Flying across the forest to find ripe fruit during the 40 days of incubation.'),
      why: q('Suốt 40 ngày chim mẹ nằm ấp trong hốc, một mình chim bố bay khắp rừng kiếm trái.',
        'During the 40 days the mother incubates inside, the father alone flies out to find ripe fruit.')
    },
    {
      id: 'j6', job: 'defend', answer: 0, opts: G2_OPTS,
      ask: q('Mổ con thú thò mõm vô khe cửa lúc đang ấp trong hốc.', 'Pecking any predator that pokes its snout into the slit during incubation.'),
      why: q('Chim mẹ ở ngay sau khe hẹp nên dùng chiếc mỏ cứng mổ đuổi con thú thò mõm vô.',
        'Sitting right behind the narrow slit, the mother uses her strong beak to peck intruders away.')
    }
  ];

  var GAMES = [
    {
      id: 'season', task: 'b8hv-t1',
      name: q('Mùa này đôi chim khó nuôi con hơn hay dễ hơn?', 'Is raising a chick harder or easier this season?'),
      rule: q('Ca mẫu giả sử: một đôi hồng hoàng đã có hốc vừa, sung chín vừa phải, chỗ khá yên. Mỗi ca đổi đúng một thứ.',
        'Assumed baseline: a hornbill pair has a good hollow, moderate figs, and a fairly quiet tree. Each case changes one thing.'),
      cases: G1_CASES
    },
    {
      id: 'who', task: 'b8hv-t2',
      name: q('Việc này ai lo?', 'Who handles this job?'),
      rule: q('Đọc từng việc trong mùa làm tổ của hồng hoàng rồi đoán chim mẹ, chim bố hay cả hai con lo.',
        'Read each job in the hornbill nesting season and guess whether the mother, father, or both handle it.'),
      cases: G2_CASES
    }
  ];
  var NEED = 4;

  function drawJob(job) {
    var s = rect(14, 18, 174, 168, '#f8fafc', '#94a3b8', 2, 12);
    if (job === 'incubate') {
      s += rect(46, 36, 110, 134, TRUNK, null, 0, 8) +
        rect(64, 54, 74, 98, HOLLOW, null, 0, 8) +
        '<ellipse cx="101" cy="134" rx="16" ry="11" fill="#ffffff" stroke="' + LINE + '" stroke-width="1.5"/>';
    } else if (job === 'scout') {
      s += rect(34, 42, 44, 122, TRUNK, null, 0, 6) +
        rect(48, 70, 18, 34, HOLLOW, null, 0, 5) +
        hornbill(132, 74, 0.8) + hornbill(132, 126, 0.8);
    } else if (job === 'bothfeed') {
      s += rect(28, 42, 52, 122, TRUNK, null, 0, 6) +
        rect(42, 72, 24, 38, HOLLOW, null, 0, 5) +
        '<circle cx="102" cy="88" r="5" fill="' + FIG + '"/>' +
        '<circle cx="102" cy="124" r="5" fill="' + FIG + '"/>' +
        hornbill(144, 78, 0.78) + hornbill(144, 130, 0.78);
    } else if (job === 'regurg') {
      s += rect(34, 38, 60, 130, TRUNK, null, 0, 6) +
        rect(54, 68, 26, 48, HOLLOW, null, 0, 5) +
        rect(54, 68, 20, 48, SEAL, null, 0, 2) +
        '<circle cx="96" cy="94" r="5" fill="' + FIG + '"/>' +
        hornbill(136, 94, 0.85);
    } else if (job === 'forage') {
      s += '<ellipse cx="101" cy="68" rx="64" ry="28" fill="' + LEAF + '"/>' +
        '<circle cx="72" cy="66" r="5" fill="' + FIG + '"/>' +
        '<circle cx="102" cy="60" r="5" fill="' + FIG + '"/>' +
        '<circle cx="130" cy="70" r="5" fill="' + FIG + '"/>' +
        hornbill(100, 134, 0.9);
    } else {
      s += rect(34, 38, 66, 130, TRUNK, null, 0, 6) +
        rect(56, 66, 28, 52, HOLLOW, null, 0, 5) +
        rect(56, 66, 20, 52, SEAL, null, 0, 2) +
        '<path d="M82,92 L110,86 L106,98 Z" fill="' + BEAK + '" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<ellipse cx="144" cy="96" rx="22" ry="14" fill="#64748b"/>';
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.job) {
      s += drawJob(c.job);
      var labels = [
        ['A: Chim mẹ', 'A: Mother'],
        ['B: Chim bố', 'B: Father'],
        ['C: Cả hai', 'C: Both']
      ];
      labels.forEach(function (lb, i) {
        var y = 64 + i * 64;
        var txt = KL.svg.t(278, y, lb[0], lb[1], { size: 22, weight: done && i === c.answer ? 800 : 700, fill: done && i === c.answer ? '#15803d' : INK });
        if (done && i === c.answer) {
          s += '<g class="found"><g class="best">' + txt + '</g>' +
            '<path d="M364,' + (y - 6) + ' l6,7 l13,-14" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>';
        } else {
          s += txt;
        }
      });
      if (!done) s += KL.svg.t(101, 228, '?', '?', { size: 28, weight: 800, fill: PUSH });
      return s;
    }

    /* Game 1: Baseline vs New case */
    s += KL.svg.t(102, 22, 'Mốc mẫu', 'Baseline', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(298, 22, 'Cảnh mới', 'New case', { size: 22, weight: 700, fill: INK });
    s += treeBase(16, 58, 172, 134, 4);
    var figs = c.scene === 'scarce' ? 1 : c.scene === 'plenty' ? 8 : 4;
    s += treeBase(212, 58, 172, 134, figs);
    if (c.scene === 'sign') {
      s += rect(340, 146, 30, 22, '#fde68a', LINE, 1.5, 3) + path('M355,168 L355,188', LINE, 2.5);
    } else if (c.scene === 'road') {
      s += rect(216, 170, 164, 18, '#64748b', null, 0, 2) +
        rect(226, 148, 34, 20, '#f59e0b', INK, 1.5, 3) +
        path('M272,144 Q282,136 272,128 M282,146 Q294,136 282,126', PUSH, 2.5);
    } else if (c.scene === 'guard') {
      s += '<circle cx="348" cy="144" r="9" fill="#15803d"/>' +
        rect(338, 155, 20, 28, '#15803d', null, 0, 4);
    } else if (c.scene === 'butterfly') {
      s += '<circle cx="346" cy="84" r="5" fill="#f59e0b"/><circle cx="356" cy="84" r="5" fill="#f59e0b"/>' +
        '<circle cx="330" cy="100" r="4" fill="#38bdf8"/><circle cx="338" cy="100" r="4" fill="#38bdf8"/>';
    }

    if (!done) {
      s += KL.svg.t(298, 232, '?', '?', { size: 30, weight: 800, fill: PUSH });
    } else {
      var tagVi = c.answer === 0 ? 'Khó hơn' : c.answer === 1 ? 'Vẫn thế' : 'Dễ hơn';
      var tagEn = c.answer === 0 ? 'Harder' : c.answer === 1 ? 'Same' : 'Easier';
      s += '<g class="found"><g class="badge" data-ans="' + c.answer + '">' +
        KL.svg.t(298, 220, tagVi, tagEn, { size: 22, weight: 800, fill: '#15803d' }) +
        '</g></g>';
    }
    s += KL.svg.t(102, 220, 'Hốc · Sung', 'Hollow · Figs', { size: 22, weight: 700, fill: LINE });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-hornbill-tree-w', '.b8hv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8hv .wk-seg{flex-wrap:wrap}.b8hv .wk-seg button{min-height:46px;min-width:48px}.b8hv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8hv'), redraw = [];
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
    draw: { rect: rect, path: path, hornbill: hornbill, treeBase: treeBase }
  };
  KL.registerWidget('b8-hornbill-tree/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
