/* Widget for b11-dialysis: (1) which way a substance crosses the membrane; (2) what a change does to the cleaning.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mL|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** move game: small = fits the holes of the membrane, b and d = how much of it is in the blood and in the washing fluid. clean game: k = waste removed compared with a normal session. */
  function move(c) { return !c.small || c.b === c.d ? 1 : c.b > c.d ? 0 : 2; }
  function clean(c) { return c.k > 1 ? 0 : c.k < 1 ? 2 : 1; }
  function found(c) { return c.game === 'move' ? move(c) : clean(c); }
  var MOVE = [q('Từ máu ra dịch lọc', 'From blood to fluid'), q('Không dồn về bên nào', 'To neither side'), q('Từ dịch lọc vào máu', 'From fluid to blood')];
  function g1(id, small, b, d, answer, vi, e, why) { return { id: id, game: 'move', small: small, b: b, d: d, opts: MOVE, answer: answer, ask: q(vi, e), why: why }; }
  var MOVES = [
    g1('a1', true, 9, 0, 0, 'Urea: trong máu rất nhiều, dịch lọc không có', 'Urea: plenty in the blood, none in the fluid', q('Bên kia trống trơn nên nó tràn sang.', 'The other side is empty, so it spreads over.')),
    g1('a2', true, 2, 4, 2, 'Chất khử acid: máu người bệnh thiếu, dịch lọc pha nhiều hơn', 'An acid-fighter: low in the patient, higher in the fluid', q('Người ta cố ý pha nhiều để bù cho máu.', 'It is made high on purpose, to top up the blood.')),
    g1('a3', true, 2, 3, 2, 'Calcium: máu đang thiếu, dịch lọc pha nhỉnh hơn', 'Calcium: low in the blood, slightly higher in the fluid', q('Nhỉnh hơn một chút là đủ để nó đi vào.', 'Slightly higher is enough for it to move in.')),
    g1('a4', false, 9, 0, 1, 'Hồng cầu: máu đầy, dịch lọc không có', 'Red blood cells: blood is full of them, the fluid has none', q('To hơn lỗ màng rất nhiều nên ở yên trong máu.', 'Far bigger than the holes, so they stay put.')),
    g1('a5', true, 5, 5, 1, 'Đường glucose: hai bên pha bằng nhau', 'Glucose: made equal on both sides', q('Đi qua bao nhiêu thì quay lại bấy nhiêu.', 'As much crosses one way as the other.')),
    g1('a6', true, 7, 2, 0, 'Muối thừa: máu nhiều hơn dịch lọc', 'Excess salt: more in the blood than in the fluid', q('Vẫn đi từ chỗ nhiều sang chỗ ít.', 'Still from more to less.'))
  ];
  var CLEAN = [q('Lọc được nhiều rác hơn', 'More waste removed'), q('Như cũ', 'Just the same'), q('Lọc được ít rác hơn', 'Less waste removed')];
  function g2(id, k, answer, vi, e, why) { return { id: id, game: 'clean', k: k, opts: CLEAN, answer: answer, ask: q(vi, e), why: why }; }
  var CLEANS = [
    g2('b1', 0.6, 2, 'Máu đông làm bít mất một phần màng', 'Clots block part of the membrane', q('Vì vậy người ta thêm thuốc chống đông.', 'That is why medicine against clotting is added.')),
    g2('b2', 1.3, 0, 'Kéo dài buổi lọc thêm một tiếng', 'The session runs an hour longer', q('Càng lâu, rác từ trong tế bào càng kịp ra.', 'The longer it runs, the more waste comes out of the cells.')),
    g2('b3', 1.5, 0, 'Dùng quả lọc có màng rộng hơn', 'A filter with a larger membrane is used', q('Thêm cửa thì thêm người ra được cùng lúc.', 'More doors let more out at once.')),
    g2('b4', 1, 1, 'Người bệnh xem phim trong lúc lọc', 'The patient watches a film meanwhile', q('Cứ xem thoải mái, máy vẫn chạy đều.', 'Enjoy the film. The machine runs on.')),
    g2('b5', 1, 1, 'Dời giường ra gần cửa sổ cho sáng', 'The bed is moved nearer the window', q('Sáng sủa thì vui hơn, còn màng thì không đổi.', 'It is more cheerful, but the membrane is unchanged.')),
    g2('b6', 0.7, 2, 'Gắn nhầm ống: máu và dịch chảy cùng chiều', 'Tubes swapped: blood and fluid run the same way', q('Cuối đường hai bên gần bằng nhau, rác hết muốn đi.', 'By the end both sides are nearly equal, and waste stops moving.'))
  ];
  var GAMES = [
    { id: 'move', task: 'b11dl-t1', name: q('Chất này đi về bên nào', 'Which way does it go'), rule: q('Máu và dịch lọc cách nhau một lớp màng. Chất này đi đâu?', 'A thin membrane parts blood and fluid. Where does this go?'), cases: MOVES },
    { id: 'clean', task: 'b11dl-t2', name: q('Buổi lọc máu thay đổi', 'A change to the session'), rule: q('So với một buổi bình thường, rác được lọc ra sao?', 'Compared with a normal session, how much waste is removed?'), cases: CLEANS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'clean') return s + (n === 1 ? path('M100,110 H300 M100,166 H300', GREEN, 16) : n === 0 ? path('M200,220 V60 M150,110 L200,56 L250,110', GREEN, 16) : path('M200,56 V216 M150,166 L200,220 L250,166', RED, 16)) + '</g>';
    s += '<rect x="40" y="44" width="152" height="186" fill="#fecaca"/><rect x="208" y="44" width="152" height="186" fill="#e0f2fe"/>';
    for (i = 0; i < 5; i++) s += path('M200,' + (48 + i * 40) + ' V' + (66 + i * 40), INK, 8);
    if (n === 1) return s + '<circle cx="116" cy="137" r="26" fill="' + (c.small ? '#facc15' : '#ef4444') + '" stroke="' + INK + '" stroke-width="6"/></g>';
    return s + (n === 0 ? path('M120,117 H280 M248,87 L282,117 L248,147', BLUE, 14) : path('M280,117 H120 M152,87 L118,117 L152,147', BLUE, 14)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-dialysis-w', '.b11dl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11dl .wk-seg{flex-wrap:wrap}.b11dl .wk-seg button{min-height:46px;min-width:48px}.b11dl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11dl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MOVES: MOVES, CLEANS: CLEANS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-dialysis/membrane', mount);
})(typeof window !== 'undefined' ? window : globalThis);
