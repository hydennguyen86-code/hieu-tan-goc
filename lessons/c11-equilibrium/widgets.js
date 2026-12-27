/* Widget for c11-equilibrium: (1) which way a reversible reaction runs faster right now; (2) which way an equilibrium shifts.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Molecules changing each second: pf tenths of A turn into B, pb tenths of B turn into A. */
  function rates(c) { return [c.a * c.pf / 10, c.b * c.pb / 10]; }
  /** Direction of the shift: 1 forward, -1 backward, 0 none. */
  function shift(c) {
    if (c.kind === 'cat') return 0;
    if (c.kind === 'press') return Math.sign((c.left - c.right) * c.up);
    if (c.kind === 'heat') return Math.sign(c.dh * c.up);
    return (c.side === 'left' ? 1 : -1) * c.up;
  }
  function found(c) { var r = c.game === 'flow' ? rates(c) : [shift(c), 0]; return r[0] > r[1] ? 0 : r[0] < r[1] ? 1 : 2; }
  var NET = [q('A thành B nhiều hơn', 'More A turns into B'), q('B thành A nhiều hơn', 'More B turns into A'), q('Hai chiều bằng nhau', 'Both ways equal')];
  function flow(id, a, b, pf, pb, answer, ask, why) { return { id: id, game: 'flow', a: a, b: b, pf: pf, pb: pb, opts: NET, answer: answer, ask: ask, why: why }; }
  var FLOWS = [
    flow('a1', 30, 0, 2, 1, 0, q('Bình mới chỉ có A. Lúc này chiều nào mạnh hơn?', 'The flask holds only A so far. Which way is stronger now?'), q('Chưa có B thì lấy gì mà quay lại.', 'With no B yet, nothing can go back.')),
    flow('a2', 10, 20, 2, 1, 2, q('Sau một lúc, B đã gấp đôi A. Lúc này chiều nào mạnh hơn?', 'After a while there is twice as much B as A. Which way is stronger now?'), q('Mỗi giây 2 phân tử đi, 2 phân tử về. Số lượng đứng yên từ đây.', 'Each second 2 go and 2 come back. The numbers stay still from here.')),
    flow('a3', 4, 20, 5, 1, 2, q('Một phản ứng khác, B nhiều hơn A hẳn. Lúc này chiều nào mạnh hơn?', 'Another reaction, with far more B than A. Which way is stronger now?'), q('A ít nhưng đổi nhanh, B nhiều nhưng đổi chậm.', 'A is scarce but quick, B is plentiful but slow.')),
    flow('a4', 0, 30, 2, 1, 1, q('Bình khác, lúc đầu chỉ có B. Lúc này chiều nào mạnh hơn?', 'Another flask starts with only B. Which way is stronger now?'), q('Đi từ phía nào thì cuối cùng cũng tới cùng một chỗ.', 'Start from either side and you end at the same place.')),
    flow('a5', 10, 30, 2, 1, 1, q('Người ta vừa thả thêm B vào bình đang đứng yên. Chiều nào mạnh hơn?', 'Someone has just added B to a flask that had settled. Which way is stronger?'), q('Thêm B thì chiều về mạnh lên.', 'Extra B strengthens the way back.')),
    flow('a6', 20, 20, 2, 1, 0, q('Người ta vừa thả thêm A vào bình đang đứng yên. Chiều nào mạnh hơn?', 'Someone has just added A to a flask that had settled. Which way is stronger?'), q('Số phân tử bằng nhau, nhưng A đổi nhanh gấp đôi.', 'Equal numbers, but A changes twice as fast.'))
  ];
  var SIDES = [q('Sang phải', 'To the right'), q('Sang trái', 'To the left'), q('Không dịch', 'No shift')];
  function push(id, eq, icon, d, answer, ask, why) { d.id = id; d.game = 'push'; d.eq = eq; d.icon = icon; d.opts = SIDES; d.answer = answer; d.ask = ask; d.why = why; return d; }
  var PUSHES = [
    push('b1', 'N₂ + 3H₂ ⇌ 2NH₃', 'Fe', { kind: 'cat' }, 2, q('Cho thêm bột sắt làm xúc tác vào bình đang cân bằng. Cân bằng dịch về đâu?', 'Add iron powder as a catalyst to a flask at equilibrium. Which way does it shift?'), q('Xúc tác làm cả hai chiều nhanh lên như nhau.', 'A catalyst speeds up both ways alike.')),
    push('b2', 'N₂ + 3H₂ ⇌ 2NH₃', 'press', { kind: 'press', left: 4, right: 2, up: 1 }, 0, q('Nén bình cho áp suất tăng. Cân bằng dịch về đâu?', 'Squeeze the flask to raise the pressure. Which way does it shift?'), q('Bốn phân tử khí thành hai, bình đỡ chật.', 'Four gas molecules become two, so it is less crowded.')),
    push('b3', 'N₂O₄ ⇌ 2NO₂', 'hot', { kind: 'heat', dh: 1, up: 1 }, 0, q('Chiều sang phải thu nhiệt. Nhúng ống vào nước nóng, cân bằng dịch về đâu?', 'The way to the right takes in heat. Dip the tube in hot water: which way does it shift?'), q('Chiều thu nhiệt nuốt bớt nhiệt. Ống nâu đậm lên.', 'The heat-taking way swallows some heat. The tube turns browner.')),
    push('b4', '2SO₂ + O₂ ⇌ 2SO₃', 'hot', { kind: 'heat', dh: -1, up: 1 }, 1, q('Chiều sang phải toả nhiệt. Đun nóng bình, cân bằng dịch về đâu?', 'The way to the right gives out heat. Heat the flask: which way does it shift?'), q('Đang thừa nhiệt thì chiều thu nhiệt thắng.', 'With heat to spare, the heat-taking way wins.')),
    push('b5', 'N₂ + 3H₂ ⇌ 2NH₃', '+NH₃', { kind: 'add', side: 'right', up: 1 }, 1, q('Bơm thêm NH₃ vào bình đang cân bằng. Cân bằng dịch về đâu?', 'Pump extra NH₃ into a flask at equilibrium. Which way does it shift?'), q('Phần thêm vào bị tiêu bớt.', 'Some of what was added gets used up.')),
    push('b6', 'H₂ + I₂ ⇌ 2HI', 'press', { kind: 'press', left: 2, right: 2, up: 1 }, 2, q('Tất cả đều là khí. Nén bình cho áp suất tăng, cân bằng dịch về đâu?', 'All of these are gases. Squeeze the flask to raise the pressure: which way does it shift?'), q('Mỗi bên hai phân tử, dịch về đâu cũng không đỡ chật.', 'Two molecules on each side, so no shift eases the crowding.'))
  ];
  var GAMES = [
    { id: 'flow', task: 'c11eq-t1', name: q('Chiều nào mạnh hơn', 'Which way wins'), rule: q('Mũi tên ghi: cứ 10 phân tử thì mỗi giây có mấy phân tử đổi. Cột cho biết số phân tử đổi thật.', 'Arrows say how many of every 10 molecules change each second. Columns show how many really do.'), cases: FLOWS },
    { id: 'push', task: 'c11eq-t2', name: q('Đẩy cân bằng', 'Push the balance'), rule: q('Bình đang cân bằng. Con tác động vào một thứ.', 'The flask is at equilibrium. You disturb one thing.'), cases: PUSHES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Molecules of A (red) and B (blue) spread on a grid inside w x h at (x, y), 6 across. */
  function crowd(x, y, a, b) { var s = '', i, n = a + b, k; for (i = 0; i < 30 && i < n; i++) { k = (i * 7) % n; s += '<circle cx="' + (x + (i % 6) * 26) + '" cy="' + (y + Math.floor(i / 6) * 24) + '" r="8.5" fill="' + (k < a ? '#ef4444' : '#3b82f6') + '" stroke="' + INK + '" stroke-width="2"/>'; } return s; }
  function flask(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 18) + ' ' + (x - 4) + ',' + (y - 46) + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#b91c1c" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', r, m, h, n = found(c);
    if (c.game === 'flow') {
      s += flask(16, 40, 164, 140) + crowd(33, 62, Math.round(c.a * 30 / (c.a + c.b)), Math.round(c.b * 30 / (c.a + c.b))) + big(52, 28, 'A: ' + c.a, RED, 23) + big(144, 28, 'B: ' + c.b, '#2563eb', 23);
      s += big(214, 76, 'A', RED, 26) + go(232, 67, 296, 67, RED) + big(316, 76, 'B', '#2563eb', 26) + big(360, 76, c.pf + '/10', INK, 22);
      s += big(214, 126, 'A', RED, 26) + go(298, 117, 234, 117, '#2563eb') + big(316, 126, 'B', '#2563eb', 26) + big(360, 126, c.pb + '/10', INK, 22);
      if (!done) return s;
      r = rates(c); m = Math.max(r[0], r[1]); h = r.map(function (v) { return Math.round(v / m * 250); });
      return s + '<g class="found" data-n="' + n + '" data-h="' + h.join(';') + '">' + big(28, 217, r[0], RED, 25) + '<rect x="56" y="196" width="' + h[0] + '" height="26" fill="#ef4444"/>' + big(28, 255, r[1], '#2563eb', 25) + '<rect x="56" y="234" width="' + h[1] + '" height="26" fill="#3b82f6"/></g>';
    }
    s += big(200, 48, c.eq, INK, 28) + flask(130, 80, 140, 86);
    if (c.icon === 'press') s += go(200, 88, 200, 118, RED) + path('M136,124 H264', INK, 7) + [150, 175, 200, 225, 250].map(function (x) { return dot(x, 146, 7, '#64748b'); }).join('');
    else if (c.icon === 'hot') s += flame(200, 150);
    else s += big(200, 132, c.icon, RED, 28);
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '" data-dir="' + (c.kind ? shift(c) : 0) + '">' + (n === 0 ? go(130, 220, 270, 220, GREEN) : n === 1 ? go(270, 220, 130, 220, GREEN) : path('M150,212 H250 M150,230 H250', GREEN, 6)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-equilibrium-w', '.c11eq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11eq .wk-seg{flex-wrap:wrap}.c11eq .wk-seg button{min-height:46px;min-width:48px}.c11eq .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11eq'), redraw = [];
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
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FLOWS: FLOWS, PUSHES: PUSHES, rates: rates, shift: shift, crowd: crowd, flask: flask, flame: flame, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-equilibrium/balance-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
