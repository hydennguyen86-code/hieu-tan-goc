/* Widget for b8-two-stomatopods: (1) spearer hunting harder/same/easier tonight, (2) smasher / both / spearer.
 * Every guess comes before its result; only the first guess of a case counts. All Game 1 cases are assumed. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|cm|mm|cases|times)(?![a-z²³])/g, '$1\u00a0$2');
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
  var WATER = '#e0f2fe', SAND = '#fde68a', BURROW = '#78350f', ROCK = '#d6d3d1';
  var SMASH = '#16a34a', CLUB = '#ea580c', SPEAR = '#b45309', FISH = '#94a3b8';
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
  function fish(cx, cy, dir) {
    var d = dir || 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="6" fill="' + FISH + '" stroke="' + SLATE + '" stroke-width="1.2"/>'
      + '<polygon points="' + (cx - 11 * d) + ',' + cy + ' ' + (cx - 19 * d) + ',' + (cy - 5) + ' ' + (cx - 19 * d) + ',' + (cy + 5) + '" fill="' + FISH + '" stroke="' + SLATE + '" stroke-width="1"/>'
      + '<circle cx="' + (cx + 6 * d) + '" cy="' + (cy - 1.5) + '" r="1.5" fill="' + INK + '"/>';
  }
  function burrowEyes(bx, by) {
    return R(bx - 14, by, 28, 44, BURROW, '#451a03', 4)
      + '<circle cx="' + (bx - 5) + '" cy="' + (by - 4) + '" r="4" fill="#ffffff" stroke="' + INK + '" stroke-width="1.4"/>'
      + '<circle cx="' + (bx + 5) + '" cy="' + (by - 4) + '" r="4" fill="#ffffff" stroke="' + INK + '" stroke-width="1.4"/>'
      + '<circle cx="' + (bx - 5) + '" cy="' + (by - 4) + '" r="1.6" fill="' + INK + '"/>'
      + '<circle cx="' + (bx + 5) + '" cy="' + (by - 4) + '" r="1.6" fill="' + INK + '"/>';
  }

  var NEED = 4;
  var OPTS_G1 = [
    q('Khó hơn', 'Harder'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Dễ hơn', 'Easier')
  ];
  var OPTS_G2 = [
    q('A. Hợp càng búa', 'A. Fits smasher'),
    q('B. Hai nhóm như nhau', 'B. Same for both'),
    q('C. Hợp càng lao', 'C. Fits spearer')
  ];

  /* Game 1 answers: [1, 0, 0, 2, 2, 1] */
  var HUNT_CASES = [
    {
      id: 'h1', game: 'hunt', answer: 1, opts: OPTS_G1, scene: 'shell',
      ask: q('Giả sử một cái vỏ ốc rỗng nằm ở tuốt đằng xa.', 'Suppose an empty snail shell lies far away.'),
      why: q('Vỏ ốc rỗng ở xa không đổi số mồi hay độ trong của nước, nên gần như vẫn thế.',
        'A distant empty shell changes neither prey nor water clarity, so hunting stays almost the same.')
    },
    {
      id: 'h2', game: 'hunt', answer: 0, opts: OPTS_G1, scene: 'away',
      ask: q('Giả sử đàn cá con kéo nhau đi chỗ khác.', 'Suppose the school of small fish moves away.'),
      why: q('Mồi ít hẳn đi quanh miệng hang nên tôm khó bắt mồi hơn.',
        'With far fewer fish near the burrow mouth, hunting is harder.')
    },
    {
      id: 'h3', game: 'hunt', answer: 0, opts: OPTS_G1, scene: 'murky',
      ask: q('Giả sử sóng lớn khuấy nước đục ngầu, chẳng thấy gì.', 'Suppose big waves stir up muddy water so nothing is clear.'),
      why: q('Nước đục ngầu làm tôm khó nhìn thấy mồi bơi ngang nên khó bắt hơn.',
        'Murky water keeps the shrimp from spotting passing prey, making hunting harder.')
    },
    {
      id: 'h4', game: 'hunt', answer: 2, opts: OPTS_G1, scene: 'school',
      ask: q('Giả sử một đàn cá con ghé lại kiếm ăn quanh đó.', 'Suppose a school of small fish stops nearby to feed.'),
      why: q('Nhiều mồi bơi quanh miệng hang và nước trong nên tôm dễ bắt mồi hơn.',
        'More prey feeding near the burrow in clear water makes hunting easier.')
    },
    {
      id: 'h5', game: 'hunt', answer: 2, opts: OPTS_G1, scene: 'drift',
      ask: q('Giả sử dòng nước dồn tôm nhỏ trôi sát miệng hang.', 'Suppose a current pushes small shrimp right past the burrow.'),
      why: q('Mồi trôi sát tầm phóng càng nên tôm dễ ghim được hơn.',
        'Prey drifting right into strike range makes catching them easier.')
    },
    {
      id: 'h6', game: 'hunt', answer: 1, opts: OPTS_G1, scene: 'cloud',
      ask: q('Giả sử một đám mây bay ngang trên trời.', 'Suppose a cloud drifts across the sky above.'),
      why: q('Đám mây trên trời không làm đổi mồi hay độ trong dưới đáy nên gần như vẫn thế.',
        'A passing cloud changes neither prey nor clarity near the bottom, so hunting stays almost the same.')
    }
  ];

  /* Game 2 answers: [0, 2, 2, 1, 1, 0] */
  var CLAW_CASES = [
    {
      id: 'k1', game: 'claw', answer: 0, opts: OPTS_G2, scene: 'snail',
      ask: q('Con ốc vỏ dày bò chậm trên đá.', 'A thick-shelled snail crawling slowly on rock.'),
      why: q('Ốc có vỏ cứng và đi chậm, hợp với càng búa để đập vỡ vỏ.',
        'A slow, thick-shelled snail suits a smasher that cracks hard shells.')
    },
    {
      id: 'k2', game: 'claw', answer: 2, opts: OPTS_G2, scene: 'fish',
      ask: q('Con cá con bơi vụt qua miệng hang.', 'A small fish darting past a burrow mouth.'),
      why: q('Cá thân mềm và bơi lẹ, hợp với càng lao vươn dài ra ghim.',
        'A fast, soft-bodied fish suits a spearer shooting out to impale it.')
    },
    {
      id: 'k3', game: 'claw', answer: 2, opts: OPTS_G2, scene: 'squid',
      ask: q('Con mực nhỏ thân mềm lướt ngang.', 'A soft-bodied little squid gliding past.'),
      why: q('Mực thân mềm và di chuyển nhanh, hợp với càng lao có hàng gai.',
        'A soft, quick squid suits a spearer with long spiny claws.')
    },
    {
      id: 'k4', game: 'claw', answer: 1, opts: OPTS_G2, scene: 'sea',
      ask: q('Cần nước biển mặn để sống.', 'Needs salty seawater to live.'),
      why: q('Cả hai nhóm tôm tích đều là động vật biển nên như nhau.',
        'Both mantis shrimp groups live in seawater, so this is the same for both.')
    },
    {
      id: 'k5', game: 'claw', answer: 1, opts: OPTS_G2, scene: 'eggs',
      ask: q('Mẹ giữ trứng ở trong chỗ núp.', 'Mother guards her eggs inside a shelter.'),
      why: q('Tôm tích mẹ ở cả hai nhóm đều giữ trứng trong hang hoặc kẽ núp.',
        'Mothers in both groups guard their eggs inside a burrow or crevice.')
    },
    {
      id: 'k6', game: 'claw', answer: 0, opts: OPTS_G2, scene: 'crab',
      ask: q('Con cua nấp trong kẽ đá.', 'A crab hiding inside a rock crevice.'),
      why: q('Cua có mai cứng sống ở kẽ đá, hợp với nhóm càng búa.',
        'A hard-shelled crab in a rock crevice suits the smasher group.')
    }
  ];

  var GAMES = [
    {
      id: 'hunt', task: 'b8ti-t1',
      name: q('Tối nay tôm càng lao dễ bắt mồi hơn hay khó hơn?', 'Is hunting easier or harder for the spearer tonight?'),
      rule: q('Ca mẫu (giả sử): tôm càng lao ở trong hang, nước khá trong, thỉnh thoảng có cá con bơi ngang. Đổi một thứ rồi đoán.',
        'Baseline (assumed): spearer in its burrow, fairly clear water, small fish pass now and then. Change one thing and guess.'),
      cases: HUNT_CASES
    },
    {
      id: 'claw', task: 'b8ti-t2',
      name: q('Cái này hợp với càng nào?', 'Which claw type does this fit?'),
      rule: q('Xem món mồi hay thói quen này hợp càng búa, càng lao hay cả hai nhóm như nhau.',
        'Decide whether this prey or habit fits a smasher, a spearer, or both groups equally.'),
      cases: CLAW_CASES
    }
  ];

  function drawHuntScene(scene, done, ans) {
    var waterCol = scene === 'murky' ? '#cbd5e1' : WATER;
    var s = R(18, 16, 364, 162, waterCol, '#94a3b8', 10);
    // Soft sand bottom
    s += R(18, 132, 364, 46, SAND, '#d97706', 4);
    // Burrow + eyes
    s += burrowEyes(92, 132);
    if (scene === 'shell') {
      s += fish(190, 84, -1);
      s += '<circle cx="342" cy="126" r="10" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>';
      s += '<circle cx="342" cy="126" r="5" fill="none" stroke="#fef3c7" stroke-width="1.4"/>';
    } else if (scene === 'away') {
      s += fish(310, 68, 1) + fish(344, 88, 1);
      s += KL.svg.arrow(240, 78, 286, 78, MUTED, 2.8);
    } else if (scene === 'murky') {
      s += '<path d="M 40 52 Q 90 36 140 52 Q 190 68 240 52 Q 290 36 340 52" fill="none" stroke="#64748b" stroke-width="3"/>';
      s += '<circle cx="150" cy="96" r="18" fill="#94a3b8" opacity="0.5"/>';
      s += '<circle cx="220" cy="84" r="22" fill="#94a3b8" opacity="0.5"/>';
      s += '<circle cx="290" cy="102" r="16" fill="#94a3b8" opacity="0.5"/>';
    } else if (scene === 'school') {
      s += fish(156, 86, -1) + fish(204, 72, -1) + fish(226, 102, -1) + fish(268, 84, -1);
    } else if (scene === 'drift') {
      s += KL.svg.arrow(270, 96, 146, 114, '#0284c7', 3);
      s += '<ellipse cx="150" cy="112" rx="9" ry="4" fill="#fb923c" stroke="#9a3412" stroke-width="1.2"/>';
      s += '<ellipse cx="188" cy="106" rx="9" ry="4" fill="#fb923c" stroke="#9a3412" stroke-width="1.2"/>';
      s += '<ellipse cx="224" cy="100" rx="9" ry="4" fill="#fb923c" stroke="#9a3412" stroke-width="1.2"/>';
    } else {
      s += fish(192, 86, -1);
      s += '<ellipse cx="268" cy="36" rx="34" ry="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>';
      s += '<ellipse cx="294" cy="38" rx="22" ry="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>';
    }
    if (done && ans === 2) {
      // Spearer extends spiny claw slightly upward after guess
      s += L(92, 128, 124, 98, SPEAR, 4);
      s += L(110, 112, 118, 116, SPEAR, 2) + L(116, 106, 124, 110, SPEAR, 2);
    }
    return s;
  }

  function drawClawScene(scene) {
    var s = R(16, 18, 164, 158, WATER, '#94a3b8', 10);
    if (scene === 'snail') {
      s += R(16, 134, 164, 42, ROCK, '#94a3b8', 4);
      s += '<ellipse cx="96" cy="128" rx="26" ry="9" fill="#d6d3d1" stroke="' + SLATE + '" stroke-width="1.3"/>';
      s += '<circle cx="94" cy="112" r="20" fill="#92400e" stroke="#451a03" stroke-width="1.8"/>';
      s += '<circle cx="94" cy="112" r="10" fill="none" stroke="#fde68a" stroke-width="2"/>';
    } else if (scene === 'fish') {
      s += R(16, 134, 164, 42, SAND, '#d97706', 4);
      s += burrowEyes(58, 134);
      s += fish(126, 86, -1);
      s += KL.svg.arrow(152, 86, 104, 86, '#0284c7', 2.4);
    } else if (scene === 'squid') {
      s += '<polygon points="122,74 152,92 122,110" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.4"/>';
      s += '<ellipse cx="96" cy="92" rx="26" ry="13" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.4"/>';
      s += L(70, 86, 44, 80, '#9d174d', 2) + L(70, 92, 42, 92, '#9d174d', 2) + L(70, 98, 44, 104, '#9d174d', 2);
      s += '<circle cx="80" cy="88" r="2.2" fill="' + INK + '"/>';
    } else if (scene === 'sea') {
      s += '<path d="M 32 76 Q 64 60 96 76 Q 128 92 160 76" fill="none" stroke="#0284c7" stroke-width="3.2"/>';
      s += '<path d="M 32 104 Q 64 88 96 104 Q 128 120 160 104" fill="none" stroke="#0284c7" stroke-width="3.2"/>';
      s += '<path d="M 32 132 Q 64 116 96 132 Q 128 148 160 132" fill="none" stroke="#0284c7" stroke-width="3.2"/>';
    } else if (scene === 'eggs') {
      s += R(36, 56, 124, 92, BURROW, '#451a03', 14);
      s += '<circle cx="88" cy="102" r="8" fill="#fb923c" stroke="#9a3412" stroke-width="1.2"/>';
      s += '<circle cx="104" cy="98" r="8" fill="#fb923c" stroke="#9a3412" stroke-width="1.2"/>';
      s += '<circle cx="96" cy="112" r="8" fill="#fb923c" stroke="#9a3412" stroke-width="1.2"/>';
      s += '<circle cx="112" cy="110" r="8" fill="#fb923c" stroke="#9a3412" stroke-width="1.2"/>';
    } else {
      s += R(16, 130, 164, 46, ROCK, '#94a3b8', 4);
      s += '<ellipse cx="98" cy="114" rx="22" ry="14" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>';
      s += L(78, 120, 62, 130, '#991b1b', 2.2) + L(118, 120, 134, 130, '#991b1b', 2.2);
      s += '<circle cx="76" cy="98" r="6" fill="#dc2626" stroke="#991b1b" stroke-width="1.4"/>';
      s += '<circle cx="120" cy="98" r="6" fill="#dc2626" stroke="#991b1b" stroke-width="1.4"/>';
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'hunt') {
      s += drawHuntScene(c.scene, done, c.answer);
      if (!done) {
        s += R(110, 192, 180, 52, '#ffffff', '#94a3b8', 10);
        s += same(200, 226, '?', SLATE, 26);
      } else {
        var bg = c.answer === 2 ? '#dcfce7' : (c.answer === 0 ? '#fee2e2' : '#e0f2fe');
        var bd = c.answer === 2 ? GREEN : (c.answer === 0 ? RED : '#0284c7');
        var tx = c.answer === 2 ? '#166534' : (c.answer === 0 ? '#991b1b' : '#075985');
        s += '<g class="found"><g class="badge" data-ans="' + c.answer + '">';
        s += R(68, 190, 264, 58, bg, bd, 10);
        s += lab(200, 214, OPTS_G1[c.answer].vi, OPTS_G1[c.answer].en, tx, 22);
        s += '</g></g>';
      }
      return s;
    }
    s += drawClawScene(c.scene);
    var letters = ['A', 'B', 'C'];
    var shortVi = ['Càng búa', 'Như nhau', 'Càng lao'];
    var shortEn = ['Smasher', 'Both', 'Spearer'];
    for (var i = 0; i < 3; i++) {
      var y = 14 + i * 78;
      var hit = done && i === c.answer;
      s += '<g' + (hit ? ' class="found"' : '') + '>';
      s += R(194, y, 190, 68, hit ? '#dcfce7' : '#ffffff', hit ? GREEN : '#cbd5e1', 10);
      s += R(202, y + 18, 32, 32, hit ? GREEN : '#e2e8f0', null, 6);
      s += same(218, y + 41, letters[i], hit ? '#ffffff' : SLATE, 22);
      s += lab(242, y + 32, shortVi[i], shortEn[i], hit ? '#166534' : SLATE, 22, 'start');
      if (hit) {
        s += '<path d="M 366 ' + (y + 34) + ' l 4 4 l 8 -10" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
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
    KL.ui.addStyle('b8-two-stomatopods-w', '.b8ti .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ti .wk-seg{flex-wrap:wrap}.b8ti .wk-seg button{min-height:46px;min-width:48px}.b8ti .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ti'), redraw = [];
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
  KL.registerWidget('b8-two-stomatopods/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
