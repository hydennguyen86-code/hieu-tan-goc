/* Widget for p8-bike-gears: (1) how many times does the rear wheel turn, (2) which of three gears is the easiest to push.
 * Every guess comes before its result; only the first guess of a case counts. The gears are made up; answers follow from the teeth:
 * wheel turns = pedal turns x front teeth : rear teeth; the push needed on the same road is in proportion to front : rear.
 * Friction is ignored. Radii are in proportion to the teeth. The drawing functions are pure (SVG strings) and are used by lesson.js too. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (m|N)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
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

  /* ---------- drawings ---------- */
  var LINE = '#334155', CHAIN = '#a16207', PUSH = '#dc2626', FRONT = '#93c5fd', REAR = '#fcd34d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  /** A toothed disc: radius = teeth x k, one dash of the outer ring for each tooth. */
  function disc(x, y, teeth, k, fill) {
    var r = teeth * k, R = r + 2.5, step = Math.PI * R / teeth;
    return '<circle class="gear" data-teeth="' + teeth + '" cx="' + x + '" cy="' + y + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r1(R) + '" fill="none" stroke="' + LINE + '" stroke-width="4" stroke-dasharray="' + step.toFixed(3) + ' ' + step.toFixed(3) + '"/>' + dot(x, y, 3, LINE);
  }
  /** The chain around two discs of radius ra (left, at xa) and rb (right, at xb): two common tangents and two arcs. */
  function chain(xa, xb, y, ra, rb, w) {
    var nx = (ra - rb) / (xb - xa), ny = Math.sqrt(1 - nx * nx), f = function (n) { return n.toFixed(1); };
    return path('M' + f(xa + ra * nx) + ',' + f(y - ra * ny) + ' L' + f(xb + rb * nx) + ',' + f(y - rb * ny) + ' A' + f(rb) + ',' + f(rb) + ' 0 ' + (rb > ra ? 1 : 0) + ' 1 ' + f(xb + rb * nx) + ',' + f(y + rb * ny) +
      ' L' + f(xa + ra * nx) + ',' + f(y + ra * ny) + ' A' + f(ra) + ',' + f(ra) + ' 0 ' + (ra > rb ? 1 : 0) + ' 1 ' + f(xa + ra * nx) + ',' + f(y - ra * ny), CHAIN, w || 4, ' class="chain" stroke-dasharray="6 2"');
  }
  /** Rear sprocket on the left, front chainring on the right, as seen from the right-hand side of a bike. */
  function pair(xa, xb, y, front, rear, k) { return disc(xa, y, rear, k, REAR) + disc(xb, y, front, k, FRONT) + chain(xa, xb, y, rear * k + 4, front * k + 4); }
  /** One small wheel for each full turn. */
  function turns(x, y, n) { var s = ''; for (var i = 0; i < n; i++) s += '<g class="turn">' + dot(x + i * 28, y, 10, '#fff') + path('M' + (x + i * 28) + ',' + (y - 9) + ' v18', LINE, 2) + '</g>'; return s; }

  /* ---------- cases ---------- */
  function v(n) { return n === 0.5 ? q('Nửa vòng', 'Half a turn') : q(n + ' vòng', n + (n === 1 ? ' turn' : ' turns')); }
  function turn(id, front, rear, pedal, keys, answer, why) {
    return { id: id, game: 'turn', front: front, rear: rear, pedal: pedal, keys: keys, opts: keys.map(v), answer: answer, why: why,
      ask: q('Đĩa ' + front + ' răng, líp ' + rear + ' răng. Con đạp ' + pedal + ' vòng.', 'The chainring has ' + front + ' teeth, the sprocket ' + rear + '. You pedal ' + pedal + (pedal === 1 ? ' turn.' : ' turns.')) };
  }
  var TURN = [
    turn('t1', 45, 15, 1, [3, 1, 2], 0, q('Đĩa đẩy xích đi 45 răng. Líp chỉ có 15 răng nên phải quay 3 vòng mới hết.', 'The chainring moves the chain by 45 teeth. The sprocket has only 15, so it must turn 3 times.')),
    turn('t2', 32, 32, 1, [2, 0.5, 1], 2, q('Hai bên cùng 32 răng. Đĩa quay hết một vòng thì líp cũng vừa hết một vòng.', 'Both have 32 teeth. When the chainring has gone round once, so has the sprocket.')),
    turn('t3', 48, 12, 1, [1, 2, 4], 2, q('48 răng xích chạy qua một cái líp 12 răng, đủ cho 4 vòng.', '48 teeth of chain run over a sprocket with 12 teeth. That makes 4 turns.')),
    turn('t4', 50, 20, 2, [4, 5, 2], 1, q('Hai vòng đạp kéo 100 răng xích. Chia cho 20 răng của líp được 5 vòng.', 'Two pedal turns pull 100 teeth of chain. Divide by the 20 teeth of the sprocket: 5 turns.')),
    turn('t5', 42, 28, 2, [2, 3, 4], 1, q('Hai vòng đạp kéo 84 răng xích. Líp 28 răng nên quay 3 vòng.', 'Two pedal turns pull 84 teeth of chain. The sprocket has 28, so it turns 3 times.')),
    turn('t6', 24, 32, 4, [3, 4, 5], 0, q('Bốn vòng đạp kéo 96 răng xích. Líp có tới 32 răng nên chỉ quay được 3 vòng.', 'Four pedal turns pull 96 teeth of chain. The sprocket has as many as 32, so it turns only 3 times.'))
  ];
  var ABC = [q('Số A', 'Gear A'), q('Số B', 'Gear B'), q('Số C', 'Gear C')];
  function push(id, gears, answer, ask, why) { return { id: id, game: 'push', gears: gears, keys: [0, 1, 2], opts: ABC, answer: answer, ask: ask, why: why }; }   // gears: [front, rear] of A, B, C
  var PUSHES = [
    push('p1', [[40, 12], [40, 28], [40, 18]], 1, q('Ba số cùng một đĩa, khác líp.', 'Three gears with the same chainring but different sprockets.'), q('Đĩa như nhau thì líp to nhất cho đạp nhẹ nhất. Mũi tên đỏ ngắn là ấn nhẹ.', 'With the same chainring, the largest sprocket is the easiest. A short red arrow means a light push.')),
    push('p2', [[28, 20], [36, 20], [46, 20]], 0, q('Ba số cùng một líp, khác đĩa.', 'Three gears with the same sprocket but different chainrings.'), q('Líp như nhau thì đĩa nhỏ nhất cho đạp nhẹ nhất. Phía trước ngược với phía sau.', 'With the same sprocket, the smallest chainring is the easiest. The front works the other way round from the back.')),
    push('p3', [[32, 32], [44, 32], [32, 16]], 0, q('Có hai số giống líp, hai số giống đĩa.', 'Two gears share a sprocket, two share a chainring.'), q('Số A có cả đĩa nhỏ lẫn líp to. Mỗi vòng đạp bánh chỉ quay 1 vòng nên ấn nhẹ.', 'Gear A has both a small chainring and a large sprocket. The wheel turns only once per pedal turn, so the push is light.')),
    push('p4', [[28, 14], [48, 16], [36, 30]], 2, q('Số A có đĩa nhỏ nhất. Vậy nó có nhẹ nhất không?', 'Gear A has the smallest chainring. Does that make it the easiest?'), q('Phải xem cả hai bên. Số A quay bánh 2 vòng mỗi vòng đạp, số C chỉ hơn 1 vòng.', 'You must look at both ends. Gear A turns the wheel twice per pedal turn, gear C only a little over once.')),
    push('p5', [[48, 28], [40, 24], [24, 20]], 2, q('Số A có líp to nhất. Vậy nó có nhẹ nhất không?', 'Gear A has the largest sprocket. Does that make it the easiest?'), q('Líp A to nhưng đĩa A cũng to. Ở số C, đĩa chỉ nhiều hơn líp một chút.', 'Sprocket A is large, but so is chainring A. In gear C the chainring has only a few more teeth than the sprocket.')),
    push('p6', [[36, 12], [42, 28], [46, 23]], 1, q('Ba số khác nhau cả đĩa lẫn líp.', 'Three gears, all different at both ends.'), q('Lấy răng đĩa chia răng líp thì A được 3, B được 1,5, C được 2. Số nhỏ nhất là nhẹ nhất.', 'Divide front teeth by rear teeth: A gives 3, B gives 1.5, C gives 2. The smallest is the easiest.'))
  ];
  var GAMES = [
    { id: 'turn', task: 'p8ge-t1', name: q('Bánh quay mấy vòng?', 'How many wheel turns?'), rule: q('Líp gắn với bánh sau. Con đoán xem bánh sau quay mấy vòng.', 'The sprocket is fixed to the rear wheel. Guess how many times the rear wheel turns.'), cases: TURN },
    { id: 'push', task: 'p8ge-t2', name: q('Số nào nhẹ nhất?', 'Which gear is easiest?'), rule: q('Cùng một xe, cùng một con dốc, số nào đạp nhẹ nhất? Bên trái là số răng líp, bên phải là số răng đĩa.', 'Same bike, same hill. Which gear is the easiest to push? The sprocket teeth are on the left, the chainring teeth on the right.'), cases: PUSHES }
  ];
  var NEED = 4, SCALE = 22;   // px of arrow for a ratio of 1 in the second game

  function row(y, g, name) {
    return pair(120, 230, y, g[0], g[1], 0.72) + KL.svg.t(24, y + 8, name, name, { size: 22, weight: 800, fill: '#0f172a' }) +
      KL.svg.t(68, y + 8, String(g[1]), String(g[1]), { size: 22, weight: 700, fill: '#0f172a' }) + KL.svg.t(294, y + 8, String(g[0]), String(g[0]), { size: 22, weight: 700, fill: '#0f172a' });
  }
  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'turn') {
      s += '<circle cx="110" cy="108" r="94" fill="none" stroke="#94a3b8" stroke-width="8"/>' + pair(110, 288, 108, c.front, c.rear, 1) + path('M288,108 L370,108', LINE, 7, ' stroke-linecap="round"') + path('M356,99 H384', LINE, 8);
      s += KL.svg.t(110, 225, 'líp ' + c.rear, 'sprocket ' + c.rear, { size: 22, weight: 700, fill: '#0f172a' }) + KL.svg.t(288, 225, 'đĩa ' + c.front, 'chainring ' + c.front, { size: 22, weight: 700, fill: '#0f172a' });
      return s + (done ? '<g class="found" data-n="' + c.keys[c.answer] + '">' + turns(232, 20, c.keys[c.answer]) + '</g>' : '');
    }
    if (done) s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    c.gears.forEach(function (g, i) { s += row(46 + 82 * i, g, 'ABC'[i]); });
    if (done) s += '<g class="found">' + c.gears.map(function (g, i) { return KL.svg.arrow(318, 46 + 82 * i, r1(318 + SCALE * g[0] / g[1]), 46 + 82 * i, PUSH, 6); }).join('') + '</g>';
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-bike-gears-w', '.p8ge .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ge .wk-seg{flex-wrap:wrap}.p8ge .wk-seg button{min-height:46px;min-width:48px}.p8ge .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ge'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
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
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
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

  mount.model = { marks: marks, TURN: TURN, PUSHES: PUSHES, GAMES: GAMES, NEED: NEED, SCALE: SCALE,
    draw: { path: path, dot: dot, disc: disc, chain: chain, pair: pair, turns: turns } };
  KL.registerWidget('p8-bike-gears/gear-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
