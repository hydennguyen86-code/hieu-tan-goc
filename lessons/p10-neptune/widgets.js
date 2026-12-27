/* Widget for p10-neptune: (1) which part of a physicist’s work this is; (2) whether a guess survives a look at the world.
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
  /** step game: k = what the person is doing (calc = predict with a law, test = try it out, draw = simplify). check game: seen = has anybody been able to look, ok = did the look match the guess. */
  function step(c) { return c.k === 'calc' ? 0 : c.k === 'test' ? 1 : 2; }
  function check(c) { return !c.seen ? 2 : c.ok ? 0 : 1; }
  function found(c) { return c.game === 'step' ? step(c) : check(c); }
  var STEP = [q('Tính trước bằng định luật', 'Predicting with a law'), q('Đo, thử ngoài đời', 'Testing for real'), q('Vẽ lại cho đơn giản', 'Making a simple model')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'step', k: k, opts: STEP, answer: answer, ask: q(vi, e), why: why }; }
  var STEPS = [
    g1('a1', 'calc', 0, 'Tìm ra ngày giờ nhật thực của năm sau', 'Working out the date and hour of next year’s solar eclipse', q('Chuyện chưa xảy ra mà đã biết giờ.', 'It has not happened, yet the hour is known.')),
    g1('a2', 'draw', 2, 'Coi cả chiếc xe buýt là một chấm khi vẽ đường nó đi', 'Treating a whole bus as a dot when drawing its route', q('Đường dài thì xe to hay nhỏ cũng vậy.', 'On a long road the size of the bus does not matter.')),
    g1('a3', 'draw', 2, 'Làm quả địa cầu để trên bàn học', 'Making a globe for a desk', q('Giữ hình tròn và bản đồ, bỏ hết nhà cửa, cây cối.', 'It keeps the shape and the map and drops houses and trees.')),
    g1('a4', 'test', 1, 'Thả viên bi từ nhiều độ cao rồi bấm giờ', 'Dropping a marble from several heights and timing it', q('Để thiên nhiên trả lời.', 'Nature gives the answer.')),
    g1('a5', 'test', 1, 'Kéo một đoạn cáp mới tới khi nó đứt, trong xưởng', 'Pulling a new cable in a workshop until it snaps', q('Thà nó đứt ở xưởng còn hơn đứt trên cầu.', 'Better that it snaps there than on a bridge.')),
    g1('a6', 'calc', 0, 'Trước khi xây, tìm xem cây cầu chịu nổi mấy xe tải', 'Before building, finding how many trucks a bridge can bear', q('Cầu chưa có mà đã biết nó chịu được bao nhiêu.', 'There is no bridge yet, but its strength is known.'))
  ];
  var CHECK = [q('Lời đoán đứng vững', 'The guess holds'), q('Phải xem lại', 'It needs a rethink'), q('Chưa biết được', 'Nobody can tell yet')];
  function g2(id, seen, ok, answer, vi, e, why) { return { id: id, game: 'check', seen: seen, ok: ok, opts: CHECK, answer: answer, ask: q(vi, e), why: why }; }
  var GUESSES = [
    g2('b1', false, false, 2, 'Đoán: trong lòng một ngôi sao rất xa có kim cương. Chưa có cách nào đo tới', 'Guess: a far-off star has diamond inside. There is no way to measure it yet', q('Nghe hay, nhưng còn phải chờ.', 'It sounds lovely, but we must wait.')),
    g2('b2', true, true, 0, 'Đoán: chín giờ sáng có nhật thực. Đúng chín giờ, Mặt Trăng che Mặt Trời', 'Guess: an eclipse at nine. At nine sharp the Moon covers the Sun', q('Thêm một lần thử nữa mà nó vẫn đứng.', 'It has stood up to another test.')),
    g2('b3', true, true, 0, 'Đoán: bóng rơi mất một giây. Đo mười lần, lần nào cũng gần một giây', 'Guess: the ball falls in a second. Ten tries all come close to that', q('Đo thì luôn lệch chút xíu; lệch trong mức sai số là được.', 'Readings always vary a little; within the error is fine.')),
    g2('b4', true, false, 1, 'Đoán: hòn đá to rơi nhanh gấp đôi. Thả thử, hai hòn chạm đất cùng lúc', 'Guess: the big stone falls twice as fast. Dropped together, both land together', q('Thiên nhiên không chịu nghe theo lời đoán.', 'Nature will not obey a guess.')),
    g2('b5', true, false, 1, 'Đoán: có hành tinh nằm sát Mặt Trời. Tìm mấy chục năm không thấy', 'Guess: a planet hugs the Sun. Decades of searching find nothing', q('Tìm kĩ mà không có thì lời đoán phải thua.', 'If a careful search finds nothing, the guess must give way.')),
    g2('b6', false, false, 2, 'Đoán: sang năm có người tới một ngôi sao khác. Mà nay còn chưa hết năm', 'Guess: next year people reach another star. But this year is not over', q('Chưa tới ngày kiểm thì chưa nói đúng sai, dù khó tin tới mấy.', 'Until the day comes it is not settled, however unlikely.'))
  ];
  var GAMES = [
    { id: 'step', task: 'p10ef-t1', name: q('Họ đang làm gì', 'What are they doing'), rule: q('Nhà vật lí đang làm việc nào?', 'Which kind of work is this?'), cases: STEPS },
    { id: 'check', task: 'p10ef-t2', name: q('Lời đoán ra sao', 'How did the guess do'), rule: q('Đem lời đoán ra so với ngoài đời thì sao?', 'Hold the guess up against the world. What then?'), cases: GUESSES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'step') {
      if (n === 0) return s + '<rect x="110" y="60" width="180" height="150" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + path('M134,96 H232 M134,126 H252 M134,156 H206', '#94a3b8', 7) + path('M286,196 L322,232', ORANGE, 14) + '</g>';
      if (n === 1) return s + path('M90,220 H310', INK, 7) + path('M200,64 V160 M184,144 L200,160 L216,144', BLUE, 7) + dot(200, 194, 22, '#fb923c') + '</g>';
      return s + dot(130, 140, 60, '#bfdbfe') + path('M208,140 H262 M246,124 L262,140 L246,156', INK, 7) + dot(306, 140, 12, '#1e293b') + '</g>';
    }
    s += '<circle cx="200" cy="140" r="82" fill="none" stroke="#94a3b8" stroke-width="6" stroke-dasharray="12 9"/>';
    if (n === 0) return s + dot(200, 140, 40, '#4ade80') + '</g>';
    if (n === 1) return s + dot(330, 60, 30, '#f87171') + '</g>';
    return s + path('M150,140 H250', '#94a3b8', 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-neptune-w', '.p10ef .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10ef .wk-seg{flex-wrap:wrap}.p10ef .wk-seg button{min-height:46px;min-width:48px}.p10ef .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10ef'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STEPS: STEPS, GUESSES: GUESSES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-neptune/guess-check', mount);
})(typeof window !== 'undefined' ? window : globalThis);
