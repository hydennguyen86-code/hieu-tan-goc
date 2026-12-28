/* Widget for b11-yawn: (1) what makes people yawn more or less; (2) which kind of yawn.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** lab game: k = 0 more yawns, 1 fewer, 2 no change. kind game: w = 0 spontaneous, 1 caught, 2 act now. */
  function found(c) { return c.game === 'lab' ? c.k : c.w; }
  var WAYS = [q('Ngáp nhiều hơn', 'More yawns'), q('Ngáp ít hơn', 'Fewer yawns'), q('Không đổi', 'No change')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'lab', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var TESTS = [
    g1('a1', 0, 0, 'Cho xem video toàn người đang ngáp', 'Watching a video of people yawning', q('Thấy ngáp là một cách gọi ngáp.', 'Seeing yawns is one way to set them off.')),
    g1('a2', 2, 2, 'Cho thở oxygen nguyên chất', 'Breathing pure oxygen', q('Người ta thử năm 1987: ngáp vẫn vậy.', 'Tested in 1987: yawning stayed the same.')),
    g1('a3', 2, 2, 'Đạp xe tới khi nhịp thở tăng gấp đôi', 'Cycling until breathing doubles', q('Cơ thể cần thêm oxygen mà số lần ngáp không tăng.', 'The body needs more oxygen, yet yawns do not rise.')),
    g1('a4', 1, 1, 'Xem video ngáp, trán đắp khăn lạnh', 'Watching yawns with a cold cloth on the forehead', q('Lạ chưa! Lát nữa mình bàn vì sao.', 'Odd! We will come back to why.')),
    g1('a5', 1, 1, 'Xem video ngáp, dặn thở bằng mũi', 'Watching yawns while told to breathe through the nose', q('Thở mũi làm bớt ngáp hẳn.', 'Nose breathing cuts yawning a lot.')),
    g1('a6', 0, 0, 'Vừa thức dậy, so với giữa buổi sáng', 'Just after waking, compared with mid-morning', q('Lúc mới dậy và lúc sắp ngủ ta hay ngáp.', 'We yawn most after waking and before sleep.'))
  ];
  var KINDS = [q('Ngáp tự có', 'A yawn of its own'), q('Ngáp lây', 'A caught yawn'), q('Phải làm gì đó ngay', 'Act at once')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'kind', w: w, opts: KINDS, answer: answer, ask: q(vi, e), why: why }; }
  var YAWNS = [
    g2('b1', 2, 2, 'Người lái xe ngáp liên tục, mắt cứ díp lại', 'A driver yawning non-stop with drooping eyes', q('Tấp vào chỗ an toàn và ngủ một chút.', 'Pull over somewhere safe and nap.')),
    g2('b2', 0, 0, 'Một mình ngồi dậy trên giường và ngáp', 'Alone, sitting up in bed, and yawning', q('Không có ai để bắt chước.', 'There was nobody to copy.')),
    g2('b3', 0, 0, 'Con cá sấu nằm phơi nắng một mình rồi ngáp', 'A crocodile basking alone, then yawning', q('Nhiều loài có xương sống cũng ngáp.', 'Many backboned animals yawn too.')),
    g2('b4', 1, 1, 'Đọc tới chữ “ngáp” trong sách rồi ngáp', 'Reading the word “yawn” in a book, then yawning', q('Đọc hay nghe kể cũng lây được.', 'Reading or hearing about it can do it too.')),
    g2('b5', 1, 1, 'Con chó lớn ngáp ngay sau khi chủ ngáp', 'A grown dog yawning right after its owner', q('Chó con dưới bảy tháng thì hầu như chưa lây.', 'Pups under seven months hardly catch it.')),
    g2('b6', 2, 2, 'Ngáp dồn dập, méo miệng, yếu một bên tay', 'Yawning over and over, with a drooping mouth and one weak arm', q('Dấu hiệu đột quỵ, gọi 115.', 'Signs of a stroke: call 115.'))
  ];
  var GAMES = [
    { id: 'lab', task: 'b11yw-t1', name: q('Thử xem có ngáp', 'Will they yawn'), rule: q('Người ta sẽ ngáp nhiều hơn hay ít hơn?', 'Will people yawn more or less?'), cases: TESTS },
    { id: 'kind', task: 'b11yw-t2', name: q('Ngáp này kiểu gì', 'What kind of yawn'), rule: q('Cái ngáp này thuộc loại nào?', 'Which kind of yawn is this?'), cases: YAWNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function face(x, r) {
    return '<circle cx="' + x + '" cy="137" r="' + r + '" fill="#fcd9b6" stroke="' + INK + '" stroke-width="7"/>' + path('M' + (x - r * 0.6) + ',' + (137 - r * 0.3) + ' L' + (x - r * 0.2) + ',' + (137 - r * 0.2) + ' M' + (x + r * 0.6) + ',' + (137 - r * 0.3) + ' L' + (x + r * 0.2) + ',' + (137 - r * 0.2), INK, 6) +
      '<ellipse cx="' + x + '" cy="' + (137 + r * 0.42) + '" rx="' + (r * 0.28) + '" ry="' + (r * 0.38) + '" fill="#991b1b" stroke="' + INK + '" stroke-width="5"/>';
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#faf5ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'lab') {
      s += face(130, 66);
      return s + path(['M280,204 V74 M250,106 L280,72 L310,106', 'M280,72 V202 M250,170 L280,204 L310,170', 'M236,118 H324 M236,156 H324'][n], [RED, BLUE, GREEN][n], 16) + '</g>';
    }
    if (n === 0) return s + face(200, 86) + '</g>';
    if (n === 1) return s + face(112, 62) + face(288, 62) + path('M186,137 H212 M202,125 L214,137 L202,149', ORANGE, 8) + '</g>';
    return s + '<path d="M200,40 L312,224 H88 Z" fill="#fde047" stroke="' + INK + '" stroke-width="10"/>' + path('M200,104 V162', INK, 16) + '<circle cx="200" cy="194" r="10" fill="' + INK + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-yawn-w', '.b11yw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11yw .wk-seg{flex-wrap:wrap}.b11yw .wk-seg button{min-height:46px;min-width:48px}.b11yw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11yw'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TESTS: TESTS, YAWNS: YAWNS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-yawn/yawn-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
