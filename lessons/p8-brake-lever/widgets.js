/* Widget for p8-brake-lever: (1) finger squeeze lighter/same/harder, (2) does this force make the object turn?
 * Every guess comes before its result; only the first guess of a case counts. All distances and forces in Game 1 are assumed. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|N|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|N|cases|times)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', SLATE = '#334155', MUTED = '#64748b', GREY = '#475569';
  var RED = '#dc2626', BLUE = '#1e3a8a', GREEN = '#16a34a', SKIN = '#fde68a';

  function R(x, y, w, h, fill, stroke, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"'
      + (rx ? ' rx="' + rx + '"' : '')
      + ' fill="' + fill + '"'
      + (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '')
      + (extra ? ' ' + extra : '') + '/>';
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
    q('Nhẹ hơn', 'Lighter'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Mạnh hơn', 'Harder')
  ];
  var OPTS_G2 = [
    q('A. Quay dễ nhờ lực đặt xa trục', 'A. Turns easily with force far from axis'),
    q('B. Vật trượt hay đi thẳng, không có trục quay', 'B. Slides or moves straight, no axis'),
    q('C. Lực đặt ngay trục nên không quay', 'C. Force right at axis, no turn')
  ];

  /* Game 1 answers: [1, 0, 0, 2, 2, 1] */
  var FORCE_CASES = [
    {
      id: 'f1', game: 'force', answer: 1, opts: OPTS_G1,
      finger: 60, cable: 20, pull: 150, paint: true,
      ask: q('Sơn tay thắng sang màu đỏ.', 'Paint the brake lever red.'),
      why: q('Màu sơn không đổi khoảng cách tới chốt hay lực dây, nên lực bóp gần như vẫn thế.',
        'Paint changes neither distance from the pivot nor cable pull, so finger force stays almost the same.')
    },
    {
      id: 'f2', game: 'force', answer: 0, opts: OPTS_G1,
      finger: 80, cable: 20, pull: 150,
      ask: q('Dời ngón ra cách chốt 80 mm.', 'Move fingers out to 80 mm from pivot.'),
      why: q('Ngón xa chốt hơn (80 mm > 60 mm), dây giữ nguyên nên bóp nhẹ hơn.',
        'Fingers are farther from the pivot (80 mm > 60 mm) with the same cable pull, so squeezing is lighter.')
    },
    {
      id: 'f3', game: 'force', answer: 0, opts: OPTS_G1,
      finger: 60, cable: 20, pull: 100,
      ask: q('Dây chỉ cần kéo 100 N.', 'Cable only needs a 100 N pull.'),
      why: q('Hai khoảng cách như cũ nhưng dây ghì yếu hơn (100 N < 150 N), nên bóp nhẹ hơn.',
        'Distances stay the same while the cable pulls less (100 N < 150 N), so squeezing is lighter.')
    },
    {
      id: 'f4', game: 'force', answer: 2, opts: OPTS_G1,
      finger: 40, cable: 20, pull: 150,
      ask: q('Dời ngón vô cách chốt 40 mm.', 'Move fingers in to 40 mm from pivot.'),
      why: q('Ngón gần chốt hơn (40 mm < 60 mm), dây giữ nguyên nên phải bóp mạnh hơn.',
        'Fingers are closer to the pivot (40 mm < 60 mm) with the same cable pull, so you must squeeze harder.')
    },
    {
      id: 'f5', game: 'force', answer: 2, opts: OPTS_G1,
      finger: 60, cable: 30, pull: 150,
      ask: q('Dây móc ra cách chốt 30 mm.', 'Hook cable out at 30 mm from pivot.'),
      why: q('Dây móc xa chốt hơn (30 mm > 20 mm) nên dây ghì quay mạnh hơn, ngón phải bóp mạnh hơn.',
        'The cable sits farther from the pivot (30 mm > 20 mm), increasing its resisting turn, so fingers squeeze harder.')
    },
    {
      id: 'f6', game: 'force', answer: 1, opts: OPTS_G1,
      finger: 60, cable: 20, pull: 150, bell: true,
      ask: q('Đổi sang cái chuông xe kêu to hơn.', 'Switch to a louder bike bell.'),
      why: q('Cái chuông không dính tới chốt quay hay sợi dây thắng, nên lực bóp gần như vẫn thế.',
        'The bell does not touch the pivot or brake cable, so finger force stays almost the same.')
    }
  ];

  /* Game 2 answers: [0, 2, 2, 1, 1, 0] */
  var TURN_CASES = [
    {
      id: 't1', game: 'turn', answer: 0, opts: OPTS_G2, scene: 'wrench',
      ask: q('Cầm cuối cán cờ lê để vặn ốc.', 'Hold the end of a wrench to turn a bolt.'),
      why: q('Tâm ốc là trục quay; tay ấn ở cuối cán xa trục nên ốc quay dễ.',
        'The bolt centre is the axis; pushing at the far handle end turns it easily.')
    },
    {
      id: 't2', game: 'turn', answer: 2, opts: OPTS_G2, scene: 'hinge',
      ask: q('Đẩy ngay vô cây bản lề của cánh cửa.', 'Push right on the hinge pin of a door.'),
      why: q('Bản lề chính là trục quay; lực đặt ngay trục thì cửa không quay được.',
        'The hinge is the axis; pushing right on the axis cannot turn the door.')
    },
    {
      id: 't3', game: 'turn', answer: 2, opts: OPTS_G2, scene: 'seesaw',
      ask: q('Ấn tay đúng chỗ chốt giữa của bập bênh.', 'Press right on the middle pivot of a seesaw.'),
      why: q('Chốt giữa là điểm tựa của bập bênh; ấn ngay chốt thì thanh không quay.',
        'The middle pin is the seesaw pivot; pressing right on it does not turn the board.')
    },
    {
      id: 't4', game: 'turn', answer: 1, opts: OPTS_G2, scene: 'crate',
      ask: q('Kéo cái thùng trượt trên sàn.', 'Pull a crate sliding across the floor.'),
      why: q('Thùng trượt thẳng dọc mặt sàn, không có trục quay cố định nào.',
        'The crate slides straight along the floor with no fixed axis of rotation.')
    },
    {
      id: 't5', game: 'turn', answer: 1, opts: OPTS_G2, scene: 'book',
      ask: q('Nhấc quyển sách thẳng lên khỏi bàn.', 'Lift a book straight up off a table.'),
      why: q('Quyển sách đi thẳng lên trên, không quay quanh trục nào cả.',
        'The book rises straight up without turning around any axis.')
    },
    {
      id: 't6', game: 'turn', answer: 0, opts: OPTS_G2, scene: 'shears',
      ask: q('Cầm cuối hai cán kéo tỉa cây mà bóp.', 'Squeeze the far ends of pruning shears handles.'),
      why: q('Hai cán kéo quay quanh chốt giữa; tay đặt ở cuối cán xa chốt nên bóp nhẹ.',
        'Both handles pivot on the centre pin; squeezing at the far ends turns them easily.')
    }
  ];

  var GAMES = [
    {
      id: 'force', task: 'p8bt-t1',
      name: q('Ngón tay phải bóp nhẹ hơn hay mạnh hơn?', 'Must your fingers squeeze lighter or harder?'),
      rule: q('Ca mẫu (giả sử): ngón cách chốt 60 mm, dây cách chốt 20 mm, dây cần kéo 150 N. Đổi một thứ rồi đoán.',
        'Baseline (assumed): fingers 60 mm from pivot, cable 20 mm from pivot, cable needs 150 N. Change one thing and guess.'),
      cases: FORCE_CASES
    },
    {
      id: 'turn', task: 'p8bt-t2',
      name: q('Lực này có làm vật quay không?', 'Does this force make the object turn?'),
      rule: q('Xem vật có trục quay không và lực đặt xa trục hay ngay trục.',
        'Check whether the object has an axis and whether the force acts far from or right on it.'),
      cases: TURN_CASES
    }
  ];

  function drawLeverPanel(ox, oy, c, isRef, showRes, ans) {
    var s = '';
    s += lab(ox + 88, oy + 20, isRef ? 'Ca mẫu' : 'Ca này', isRef ? 'Ref' : 'This', SLATE, 22);
    // Handlebar
    s += R(ox + 12, oy + 54, 152, 12, BLUE, INK, 5);
    var px = ox + 34, py = oy + 72;
    var levCol = (!isRef && c.paint) ? RED : GREY;
    s += '<path d="M ' + (px - 6) + ' ' + py + ' Q ' + (px + 54) + ' ' + (py + 14) + ' ' + (px + 124) + ' ' + (py + 18)
      + ' L ' + (px + 122) + ' ' + (py + 28) + ' Q ' + (px + 50) + ' ' + (py + 24) + ' ' + (px - 8) + ' ' + (py + 10)
      + ' Z" fill="' + levCol + '" stroke="#1e293b" stroke-width="1.2"/>';
    // Cable
    var cabDist = isRef ? 20 : c.cable;
    var cabX = px + Math.round(cabDist * 1.1);
    s += L(cabX, py + 8, cabX - 16, oy + 54, RED, 2.5);
    s += '<circle cx="' + cabX + '" cy="' + (py + 10) + '" r="3.5" fill="' + RED + '" data-cable="' + cabDist + '"/>';
    // Pivot
    s += '<circle cx="' + px + '" cy="' + py + '" r="5" fill="' + INK + '" stroke="#ffffff" stroke-width="2"/>';
    // Finger
    var finDist = isRef ? 60 : c.finger;
    var finX = px + Math.round(finDist * 1.25);
    s += '<ellipse cx="' + finX + '" cy="' + (py + 34) + '" rx="12" ry="6" fill="' + SKIN + '" stroke="#92400e" stroke-width="1.3" data-finger="' + finDist + '"/>';
    // Bell
    if (!isRef && c.bell) {
      s += '<circle cx="' + (ox + 148) + '" cy="' + (oy + 48) + '" r="6" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>';
    }
    var arrowLen = 18, arrowCol = MUTED;
    if (!isRef && showRes) {
      arrowLen = ans === 0 ? 12 : (ans === 2 ? 24 : 18);
      arrowCol = GREEN;
    }
    s += KL.svg.arrow(finX, py + 34 + arrowLen, finX, py + 41, arrowCol, 3);
    var pull = isRef ? 150 : c.pull;
    s += lab(ox + 88, oy + 148, finDist + ' mm · ' + pull + ' N', finDist + ' mm, ' + pull + ' N', SLATE, 22);
    return s;
  }

  function drawSceneG2(scene) {
    var s = '';
    if (scene === 'wrench') {
      s += '<polygon points="40,104 48,92 62,92 70,104 62,116 48,116" fill="#94a3b8" stroke="' + SLATE + '" stroke-width="1.5"/>';
      s += R(64, 98, 92, 12, GREY, '#1e293b', 4);
      s += '<circle cx="55" cy="104" r="4" fill="' + INK + '" stroke="#ffffff" stroke-width="1.5"/>';
      s += KL.svg.arrow(146, 62, 146, 94, GREEN, 3.4);
    } else if (scene === 'hinge') {
      s += R(48, 52, 98, 96, '#e2e8f0', GREY, 4);
      s += R(42, 68, 10, 22, INK, '#ffffff', 2);
      s += R(42, 114, 10, 22, INK, '#ffffff', 2);
      s += KL.svg.arrow(20, 79, 40, 79, GREEN, 3.4);
    } else if (scene === 'seesaw') {
      s += '<polygon points="98,114 82,148 114,148" fill="' + GREY + '" stroke="#1e293b" stroke-width="1.5"/>';
      s += R(28, 106, 140, 10, MUTED, '#1e293b', 3);
      s += '<circle cx="98" cy="111" r="4.5" fill="' + INK + '" stroke="#ffffff" stroke-width="1.5"/>';
      s += KL.svg.arrow(98, 66, 98, 102, GREEN, 3.4);
    } else if (scene === 'crate') {
      s += L(24, 144, 172, 144, MUTED, 2.2);
      s += R(44, 94, 66, 50, '#cbd5e1', GREY, 4);
      s += KL.svg.arrow(114, 119, 158, 119, GREEN, 3.4);
    } else if (scene === 'book') {
      s += L(24, 144, 172, 144, MUTED, 2.2);
      s += R(54, 112, 88, 22, '#93c5fd', BLUE, 3);
      s += KL.svg.arrow(98, 108, 98, 66, GREEN, 3.4);
    } else {
      s += '<path d="M 36 82 L 94 102 L 154 78" fill="none" stroke="' + GREY + '" stroke-width="6" stroke-linecap="round"/>';
      s += '<path d="M 36 122 L 94 104 L 154 128" fill="none" stroke="' + GREY + '" stroke-width="6" stroke-linecap="round"/>';
      s += '<circle cx="94" cy="103" r="4.5" fill="' + INK + '" stroke="#ffffff" stroke-width="1.5"/>';
      s += KL.svg.arrow(148, 52, 148, 74, GREEN, 3.2);
      s += KL.svg.arrow(148, 154, 148, 132, GREEN, 3.2);
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'force') {
      s += drawLeverPanel(16, 10, c, true, false, 1);
      s += L(200, 14, 200, 182, '#cbd5e1', 1.6);
      s += drawLeverPanel(208, 10, c, false, done, c.answer);
      if (!done) {
        s += R(110, 192, 180, 52, '#ffffff', '#94a3b8', 10);
        s += same(200, 226, '?', SLATE, 26);
      } else {
        var bg = c.answer === 0 ? '#dcfce7' : (c.answer === 2 ? '#fee2e2' : '#e0f2fe');
        var bd = c.answer === 0 ? GREEN : (c.answer === 2 ? RED : '#0284c7');
        var tx = c.answer === 0 ? '#166534' : (c.answer === 2 ? '#991b1b' : '#075985');
        s += '<g class="found"><g class="badge" data-ans="' + c.answer + '">';
        s += R(68, 190, 264, 58, bg, bd, 10);
        s += lab(200, 214, OPTS_G1[c.answer].vi, OPTS_G1[c.answer].en, tx, 22);
        s += '</g></g>';
      }
      return s;
    }
    // Game 2
    s += R(16, 20, 164, 156, '#ffffff', '#cbd5e1', 10);
    s += drawSceneG2(c.scene);
    var letters = ['A', 'B', 'C'];
    var shortVi = ['Xa trục', 'Thẳng', 'Tại trục'];
    var shortEn = ['Far', 'Straight', 'On axis'];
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
    KL.ui.addStyle('p8-brake-lever-w', '.p8bt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8bt .wk-seg{flex-wrap:wrap}.p8bt .wk-seg button{min-height:46px;min-width:48px}.p8bt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8bt'), redraw = [];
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
  KL.registerWidget('p8-brake-lever/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
