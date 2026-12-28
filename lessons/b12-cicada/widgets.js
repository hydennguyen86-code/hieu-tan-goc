/* Widget for b12-cicada: (1) how prey survive; (2) how often two cycles coincide.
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
  /** way game: k = 0 too many at once, 1 hides, 2 fights back. meet game: w = 0 every time, 1 every other time, 2 very seldom. */
  function found(c) { return c.game === 'way' ? c.k : c.w; }
  var WAYS = [q('Đông quá ăn không xuể', 'Too many to eat'), q('Trốn cho khó thấy', 'Hard to find'), q('Chống trả', 'Fights back')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'way', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Rùa biển con nở và bò ra biển cùng một đêm', 'Baby sea turtles all dash to the sea in one night', q('Chim và cua bắt không kịp.', 'Birds and crabs cannot keep up.')),
    g1('a2', 2, 2, 'Nhím xù gai', 'A porcupine raises its quills', q('Kẻ đói cũng phải nghĩ lại.', 'Even a hungry hunter thinks again.')),
    g1('a3', 2, 2, 'Bầy ong đốt kẻ phá tổ', 'Bees sting a nest robber', q('Nọc ong làm kẻ thù bỏ chạy.', 'Their venom drives the enemy off.')),
    g1('a4', 1, 1, 'Bọ que giống hệt cành khô', 'A stick insect looks like a dry twig', q('Nhìn thẳng vào mà không nhận ra.', 'You can stare straight at it and miss it.')),
    g1('a5', 1, 1, 'Thỏ chui xuống hang', 'A rabbit dives into its burrow', q('Khuất mắt là sống.', 'Out of sight means alive.')),
    g1('a6', 0, 0, 'Cây dẻ cả rừng rụng hạt đầy đất trong cùng một mùa', 'A whole beech wood drops its nuts in one season', q('Sóc ăn no rồi vẫn còn hạt nảy mầm.', 'Squirrels are full, and seeds still sprout.'))
  ];
  var TIMES = [q('Lần nào cũng gặp', 'Every time'), q('Cách một lần', 'Every other time'), q('Rất hiếm', 'Very seldom')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'meet', w: w, opts: TIMES, answer: answer, ask: q(vi, e), why: why }; }
  var PAIRS = [
    g2('b1', 2, 2, 'Ve 17 năm, kẻ thù đông lên mỗi 5 năm', '17-year cicadas, enemies that peak every 5 years', q('85 năm mới trùng một lần.', 'They coincide just once in 85 years.')),
    g2('b2', 0, 0, 'Ve 12 năm, kẻ thù đông lên mỗi 3 năm', '12-year cicadas, enemies that peak every 3 years', q('12 chia hết cho 3.', '3 goes into 12 exactly.')),
    g2('b3', 0, 0, 'Ve 12 năm, kẻ thù đông lên mỗi 4 năm', '12-year cicadas, enemies that peak every 4 years', q('12 chia hết cho 4.', '4 goes into 12 exactly.')),
    g2('b4', 1, 1, 'Ve 12 năm, kẻ thù đông lên mỗi 8 năm', '12-year cicadas, enemies that peak every 8 years', q('24 năm trùng một lần.', 'They coincide once in 24 years.')),
    g2('b5', 1, 1, 'Ve 14 năm, kẻ thù đông lên mỗi 4 năm', '14-year cicadas, enemies that peak every 4 years', q('28 năm trùng một lần.', 'They coincide once in 28 years.')),
    g2('b6', 2, 2, 'Ve 13 năm, kẻ thù đông lên mỗi 5 năm', '13-year cicadas, enemies that peak every 5 years', q('65 năm mới trùng một lần.', 'They coincide just once in 65 years.'))
  ];
  var GAMES = [
    { id: 'way', task: 'b12cd-t1', name: q('Sống sót kiểu nào', 'Ways to survive'), rule: q('Loài này thoát khỏi kẻ ăn thịt bằng cách nào?', 'How does this one escape being eaten?'), cases: THINGS },
    { id: 'meet', task: 'b12cd-t2', name: q('Hai chiếc đồng hồ', 'Two clocks'), rule: q('Mỗi lần ve chui lên, có gặp lúc kẻ thù đông không?', 'When the cicadas come up, are their enemies at a peak?'), cases: PAIRS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bug(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="21" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/><circle cx="' + (x - 9) + '" cy="' + (y - 17) + '" r="5" fill="' + RED + '"/><circle cx="' + (x + 9) + '" cy="' + (y - 17) + '" r="5" fill="' + RED + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#ecfccb"/>', n = found(c), i, j, x, hit;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'way') {
      if (n === 0) { for (i = 0; i < 3; i++) for (j = 0; j < 6; j++) s += bug(60 + j * 56, 66 + i * 72, '#334155'); return s + '</g>'; }
      if (n === 1) return s + path('M40,200 H360 M80,200 V60 M150,200 V90 M320,200 V70 M250,200 V100', '#78350f', 16) + '<ellipse cx="200" cy="150" rx="10" ry="46" fill="#78350f" stroke="' + INK + '" stroke-width="3"/><circle cx="196" cy="118" r="3" fill="#fff"/></g>';
      return s + path('M200,190 V40 M200,190 L120,60 M200,190 L280,60 M200,190 L70,110 M200,190 L330,110', INK, 11) + '<circle cx="200" cy="196" r="42" fill="#a16207" stroke="' + INK + '" stroke-width="8"/></g>';
    }
    for (i = 0; i < 5; i++) { x = 60 + i * 70; hit = n === 0 || (n === 1 && i % 2 === 0) || (n === 2 && i === 0); s += '<circle cx="' + x + '" cy="137" r="26" fill="' + (hit ? RED : '#bbf7d0') + '" stroke="' + INK + '" stroke-width="6"/>'; }
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-cicada-w', '.b12cd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12cd .wk-seg{flex-wrap:wrap}.b12cd .wk-seg button{min-height:46px;min-width:48px}.b12cd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12cd'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, PAIRS: PAIRS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-cicada/two-clocks', mount);
})(typeof window !== 'undefined' ? window : globalThis);
