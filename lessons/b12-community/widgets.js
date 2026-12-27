/* Widget for b12-community: (1) who gains or loses when two species live together; (2) diversity of two plots by species number and evenness.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** pair game: what each side gets, +1, 0 or -1. mix game: Shannon index of two plots of twelve plants. */
  function pair(c) { return c.two === 1 ? 0 : c.two === 0 ? 1 : 2; }
  function rich(a) { var n = a.reduce(function (x, y) { return x + y; }, 0); return a.reduce(function (h, v) { return v ? h - v / n * Math.log(v / n) : h; }, 0); }
  function mix(c) { var d = rich(c.A) - rich(c.B); return Math.abs(d) < 1e-9 ? 2 : d > 0 ? 0 : 1; }
  function found(c) { return c.game === 'pair' ? pair(c) : mix(c); }
  var PT = [q('Cả hai cùng lợi', 'Both gain'), q('Bên kia không sao', 'The other is unaffected'), q('Bên kia bị hại', 'The other is harmed')];
  function r(id, two, v, e, answer, why) { return { id: id, game: 'pair', one: 1, two: two, opts: PT, answer: answer, ask: q(v, e), why: why }; }
  var PAIRS = [
    r('a1', 1, 'Cá hề nấp giữa tua độc của hải quỳ, và đuổi những con cá đến rỉa hải quỳ.', 'A clownfish hides in an anemone’s stinging arms and chases off fish that nibble it.', 0, q('Một bên có nhà, một bên có người canh.', 'One gets a home, the other a guard.')),
    r('a2', -1, 'Giun đũa sống trong ruột người, ăn thức ăn đã tiêu hoá.', 'Roundworms live in a person’s gut and eat the digested food.', 2, q('Giun no, người gầy đi.', 'The worm is fed; the person grows thin.')),
    r('a3', -1, 'Tu hú đẻ trứng vào tổ chích, để chích nuôi con cho mình.', 'A cuckoo lays in a warbler’s nest and leaves the warbler to raise the chick.', 2, q('Con của chích thường bị đẩy ra khỏi tổ.', 'The warbler’s own young are often pushed out.')),
    r('a4', 0, 'Phong lan bám trên cành cao để đón nắng, rễ chỉ hút nước mưa.', 'An orchid sits on a high branch for light; its roots take up just rainwater.', 1, q('Cây to chẳng mất gì.', 'The big tree loses nothing.')),
    r('a5', 0, 'Cá ép bám vào bụng cá mập để đi nhờ và nhặt mẩu vụn.', 'A remora clings under a shark for a ride and picks up scraps.', 1, q('Cá mập gần như không bị ảnh hưởng.', 'The shark is hardly affected.')),
    r('a6', 1, 'Vi khuẩn trong rễ đậu biến khí nitrogen thành chất nuôi cây, đậu cho lại đường.', 'Bacteria in bean roots turn nitrogen gas into plant food; the bean pays in sugar.', 0, q('Bên góp đạm, bên góp đường.', 'One gives nitrogen, the other sugar.'))
  ];
  var MT = [q('Bên trái', 'The left one'), q('Bên phải', 'The right one'), q('Như nhau', 'The same')];
  function m(id, A, B, v, e, answer, why) { return { id: id, game: 'mix', A: A, B: B, opts: MT, answer: answer, ask: q(v + ' Bên nào đa dạng hơn?', e + ' Which is more diverse?'), why: why }; }
  var MIXES = [
    m('b1', [4, 4, 4, 0], [0, 4, 4, 4], 'Hai bờ ruộng.', 'Two field banks.', 2, q('Khác loài, nhưng số loài và độ đều như nhau.', 'Different species, but equally many and equally even.')),
    m('b2', [3, 3, 3, 3], [9, 1, 1, 1], 'Hai mảnh đồi.', 'Two hill plots.', 0, q('Cùng số loài, bên trái chia đều hơn.', 'Same number of species; the left is more even.')),
    m('b3', [4, 4, 4, 0], [12, 0, 0, 0], 'Vườn nhà và vườn trồng một thứ.', 'A home garden and a one-crop plot.', 0, q('Bên phải chỉ có một loài.', 'The right has just one species.')),
    m('b4', [6, 6, 0, 0], [3, 3, 3, 3], 'Hai bãi cỏ.', 'Two meadows.', 1, q('Bên phải nhiều loài hơn, lại đều.', 'The right has more species, and evenly.')),
    m('b5', [10, 1, 1, 0], [4, 4, 4, 0], 'Hai góc rừng.', 'Two forest corners.', 1, q('Bên trái một loài lấn át cả.', 'On the left one species swamps the rest.')),
    m('b6', [6, 3, 3, 0], [3, 6, 3, 0], 'Hai bên suối.', 'Two sides of a stream.', 2, q('Loài đông nhất khác nhau, còn cách chia giống nhau.', 'The commonest differs, but the split is alike.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'b12co-t1', name: q('Ai được lợi', 'Who gains'), rule: q('Một bên luôn được lợi. Bên còn lại thì sao?', 'One side always gains. What about the other?'), cases: PAIRS },
    { id: 'mix', task: 'b12co-t2', name: q('Đa dạng', 'Diversity'), rule: q('Mỗi hình là một loài. Đếm số loài, rồi xem chúng chia có đều không.', 'Each shape is a species. Count the species, then see how evenly they are shared.'), cases: MIXES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function poly(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function plant(k, x, y) {
    if (k === 0) return dot(x, y, 11, '#4ade80');
    if (k === 1) return poly('M' + (x - 10) + ',' + (y - 10) + ' H' + (x + 10) + ' V' + (y + 10) + ' H' + (x - 10) + ' Z', '#fb923c');
    if (k === 2) return poly('M' + x + ',' + (y - 13) + ' L' + (x + 13) + ',' + (y + 10) + ' H' + (x - 13) + ' Z', '#60a5fa');
    return poly('M' + x + ',' + (y - 14) + ' L' + (x + 13) + ',' + y + ' L' + x + ',' + (y + 14) + ' L' + (x - 13) + ',' + y + ' Z', '#f9a8d4');
  }
  function plot(x0, a, on) {
    var list = [], s = '<rect x="' + x0 + '" y="30" width="160" height="196" rx="12" fill="' + (on ? '#bbf7d0' : '#fff') + '" stroke="' + (on ? GREEN : INK) + '" stroke-width="' + (on ? 7 : 3) + '"/>';
    a.forEach(function (n, k) { for (var i = 0; i < n; i += 1) list.push(k); });
    return s + list.map(function (k, i) { var j = i * 5 % 12; return plant(k, x0 + 32 + j % 3 * 48, 56 + Math.floor(j / 3) * 48); }).join('');
  }
  function face(x, v, c) { return dot(x, 104, 42, c) + dot(x - 15, 94, 3, INK) + dot(x + 15, 94, 3, INK) + path(v > 0 ? 'M' + (x - 18) + ',114 Q' + x + ',134 ' + (x + 18) + ',114' : v < 0 ? 'M' + (x - 18) + ',126 Q' + x + ',108 ' + (x + 18) + ',126' : 'M' + (x - 16) + ',120 H' + (x + 16), INK, 5); }
  function mark(x, v) { return v > 0 ? path('M' + (x - 18) + ',208 H' + (x + 18) + ' M' + x + ',190 V226', GREEN, 9) : v < 0 ? path('M' + (x - 18) + ',208 H' + (x + 18), RED, 9) : '<circle cx="' + x + '" cy="208" r="15" fill="none" stroke="#64748b" stroke-width="8"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'mix') {
      if (!done) return s + plot(28, c.A, false) + plot(212, c.B, false);
      return s + '<g class="found" data-n="' + n + '">' + plot(28, c.A, n !== 1) + plot(212, c.B, n !== 0) + '</g>';
    }
    if (!done) return s + face(118, 1, '#bbf7d0') + mark(118, 1) + dot(282, 104, 42, '#e2e8f0') + big(282, 122, '?', RED, 50);
    return s + face(118, 1, '#bbf7d0') + mark(118, 1) + '<g class="found" data-n="' + n + '">' + face(282, c.two, c.two > 0 ? '#bbf7d0' : c.two < 0 ? '#fecaca' : '#e2e8f0') + mark(282, c.two) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-community-w', '.b12co .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12co .wk-seg{flex-wrap:wrap}.b12co .wk-seg button{min-height:46px;min-width:48px}.b12co .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12co'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAIRS: PAIRS, MIXES: MIXES, pair: pair, mix: mix, rich: rich, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-community/who-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
