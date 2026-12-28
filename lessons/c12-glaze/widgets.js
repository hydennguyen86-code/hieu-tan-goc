/* Widget for c12-glaze: (1) what each ingredient does; (2) what a kiln mistake does to the glaze.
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
  /** job game: k = 0 makes the glass, 1 helps it melt, 2 gives colour. fault game: w = 0 cracks, 1 runs down, 2 stays rough. */
  function found(c) { return c.game === 'job' ? c.k : c.w; }
  var JOBS = [q('Làm nên thuỷ tinh', 'Makes the glass'), q('Giúp dễ chảy', 'Helps it melt'), q('Cho màu', 'Gives colour')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'job', k: k, opts: JOBS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Bột cát thạch anh', 'Ground quartz sand', q('Nó gần như chỉ có SiO₂.', 'It is almost pure SiO₂.')),
    g1('a2', 2, 2, 'Một nhúm oxide cobalt', 'A pinch of cobalt oxide', q('Đó là màu lam của gốm hoa lam.', 'That is the blue of blue-and-white ware.')),
    g1('a3', 2, 2, 'Một ít oxide sắt', 'A little iron oxide', q('Nó cho màu nâu, vàng hoặc xanh ngọc.', 'It gives brown, yellow or jade green.')),
    g1('a4', 1, 1, 'Đá vôi nghiền', 'Crushed limestone', q('Trong lò nó thành CaO, phá bớt mạng silica.', 'In the kiln it turns into CaO, which loosens the silica network.')),
    g1('a5', 1, 1, 'Tro củi', 'Wood ash', q('Tro có nhiều oxide của calcium và potassium.', 'Ash is rich in oxides of calcium and potassium.')),
    g1('a6', 0, 0, 'Tro vỏ trấu', 'Rice husk ash', q('Vỏ trấu chứa rất nhiều silica.', 'Rice husks hold a great deal of silica.'))
  ];
  var FAULTS = [q('Rạn chân chim', 'Fine cracks'), q('Chảy tuột xuống', 'Runs down'), q('Nhám, không bóng', 'Rough and dull')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'fault', w: w, opts: FAULTS, answer: answer, ask: q(vi, e), why: why }; }
  var MISHAPS = [
    g2('b1', 2, 2, 'Lò chưa đủ nóng', 'The kiln was not hot enough', q('Bột chưa chảy hết thành thuỷ tinh.', 'The powder did not fully melt into glass.')),
    g2('b2', 0, 0, 'Khi nguội, men co nhiều hơn đất', 'On cooling, the glaze shrinks more than the clay', q('Lớp men bị kéo căng tới nứt.', 'The coat is stretched until it cracks.')),
    g2('b3', 0, 0, 'Lấy tô còn nóng dội nước lạnh', 'Cold water on a bowl that is still hot', q('Mặt ngoài co đột ngột.', 'The outside shrinks all at once.')),
    g2('b4', 1, 1, 'Cho quá nhiều chất trợ chảy', 'Far too much flux', q('Men loãng ra như nước.', 'The glaze turns as thin as water.')),
    g2('b5', 1, 1, 'Nung quá nóng, quá lâu', 'Fired too hot for too long', q('Men nóng thì bớt sánh.', 'Hot glaze is less sticky.')),
    g2('b6', 2, 2, 'Cho quá nhiều alumina', 'Far too much alumina', q('Men đặc quá, không chảy phẳng ra được.', 'It is too stiff to flow out smooth.'))
  ];
  var GAMES = [
    { id: 'job', task: 'c12gz-t1', name: q('Việc của từng chất', 'Who does what'), rule: q('Chất này làm gì trong men?', 'What does this do in a glaze?'), cases: THINGS },
    { id: 'fault', task: 'c12gz-t2', name: q('Mẻ lò bị lỗi', 'A batch gone wrong'), rule: q('Lớp men sẽ ra sao?', 'What becomes of the glaze?'), cases: MISHAPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function pot(c) { return '<path d="M110,70 H290 Q286,210 230,222 H170 Q114,210 110,70 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="8"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'job') {
      if (n === 0) return s + path('M130,80 L200,50 L270,80 L270,160 L200,200 L130,160 Z M200,50 V110 M130,160 L200,110 L270,160', BLUE, 9) + '<circle cx="200" cy="110" r="16" fill="#1e3a8a"/><circle cx="130" cy="80" r="14" fill="#f87171"/><circle cx="270" cy="80" r="14" fill="#f87171"/><circle cx="200" cy="200" r="14" fill="#f87171"/></g>';
      if (n === 1) return s + '<path d="M200,40 Q276,120 256,184 Q240,230 200,232 Q160,230 144,184 Q124,120 200,40 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="8"/>' + '<path d="M200,130 Q232,166 222,196 Q212,214 200,214 Q188,214 178,196 Q168,166 200,130 Z" fill="#fde047"/></g>';
      return s + '<circle cx="130" cy="137" r="44" fill="#1d4ed8" stroke="' + INK + '" stroke-width="7"/><circle cx="200" cy="137" r="44" fill="#16a34a" stroke="' + INK + '" stroke-width="7"/><circle cx="270" cy="137" r="44" fill="#b45309" stroke="' + INK + '" stroke-width="7"/></g>';
    }
    if (n === 0) return s + pot('#99f6e4') + path('M150,76 L168,116 L144,148 M168,116 L210,130 L230,90 M210,130 L204,176 L170,190 M204,176 L244,186 M230,90 L262,120', INK, 4) + '</g>';
    if (n === 1) return s + pot('#99f6e4') + '<path d="M150,214 Q146,252 160,254 Q174,252 170,216 Z M226,214 Q224,244 238,246 Q250,244 246,204 Z" fill="#14b8a6" stroke="' + INK + '" stroke-width="5"/></g>';
    return s + pot('#d6d3d1') + path('M150,110 H160 M190,96 H200 M236,114 H246 M168,146 H178 M214,150 H224 M250,150 H260 M190,186 H200 M228,188 H238', '#78716c', 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-glaze-w', '.c12gz .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12gz .wk-seg{flex-wrap:wrap}.c12gz .wk-seg button{min-height:46px;min-width:48px}.c12gz .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12gz'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, MISHAPS: MISHAPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-glaze/kiln-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
