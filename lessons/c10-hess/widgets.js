/* Widget for c10-hess: (1) how the heat changes when a known reaction is flipped or multiplied; (2) where the energy ends after two steps.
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
  /** turn game: a known reaction gives out heat; k = what we do to it (negative = run it backwards). sum game: up = heat taken in by step one and step two. */
  function turn(c) { return c.k < 0 ? 2 : c.k > 1 ? 0 : 1; }
  function sum(c) { var d = c.up[0] + c.up[1]; return d < 0 ? 0 : d > 0 ? 2 : 1; }
  function found(c) { return c.game === 'turn' ? turn(c) : sum(c); }
  var TN = [q('Toả nhiều hơn', 'Gives out more'), q('Toả ít hơn', 'Gives out less'), q('Lấy nhiệt vào', 'Takes heat in')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'turn', k: k, opts: TN, answer: answer, ask: q(vi, e), why: why }; }
  var TURNS = [
    g1('a1', 2, 0, 'Đốt cạn hai bình ga thay vì một bình.', 'Burn two gas bottles instead of one.', q('Gấp đôi chất thì gấp đôi nhiệt.', 'Twice the stuff, twice the heat.')),
    g1('a2', -1, 2, 'Đốt hydrogen thành nước thì toả nhiệt. Giờ tách nước ra lại.', 'Burning hydrogen to water gives out heat. Now split the water again.', q('Đảo chiều thì toả đổi thành thu.', 'Run it backwards and giving becomes taking.')),
    g1('a3', -0.5, 2, 'Đốt đường thì toả nhiệt. Cây ghép CO₂ và nước lại thành đường.', 'Burning sugar gives out heat. A plant joins CO₂ and water back into sugar.', q('Phần ấy cây lấy từ ánh sáng.', 'The plant gets that share from light.')),
    g1('a4', 0.5, 1, 'Đốt nửa cây nến thay vì cả cây.', 'Burn half a candle instead of a whole one.', q('Một nửa chất cho một nửa nhiệt.', 'Half the stuff gives half the heat.')),
    g1('a5', 0.3, 1, 'Đốt một nắm than thay vì cả lò than.', 'Burn a handful of coal instead of a whole stove.', q('Nhiệt đi theo lượng chất đã cháy.', 'Heat follows the amount burned.')),
    g1('a6', 3, 0, 'Đốt ba cây nến thay vì một cây.', 'Burn three candles instead of one.', q('Mỗi cây góp một phần bằng nhau.', 'Each one adds an equal share.'))
  ];
  var SM = [q('Thấp hơn lúc đầu', 'Lower than the start'), q('Bằng lúc đầu', 'Level with the start'), q('Cao hơn lúc đầu', 'Higher than the start')];
  function g2(id, x, y, answer, vi, e, why) { return { id: id, game: 'sum', up: [x, y], opts: SM, answer: answer, ask: q(vi, e), why: why }; }
  var SUMS = [
    g2('b1', 60, -20, 2, 'Bước một thu 60 kJ, bước hai toả 20 kJ.', 'Step one takes in 60 kJ, step two gives out 20 kJ.', q('Lên nhiều, xuống ít, nên vẫn ở cao.', 'Far up, a little down, so still high.')),
    g2('b2', -30, -40, 0, 'Bước một toả 30 kJ, bước hai toả 40 kJ.', 'Step one gives out 30 kJ, step two gives out 40 kJ.', q('Hai lần xuống thì cộng dồn.', 'Two drops add up.')),
    g2('b3', 10, -50, 0, 'Bước một thu 10 kJ, bước hai toả 50 kJ.', 'Step one takes in 10 kJ, step two gives out 50 kJ.', q('Lên một chút rồi xuống sâu hơn nhiều.', 'A little up, then much further down.')),
    g2('b4', -40, 40, 1, 'Bước một toả 40 kJ, bước hai thu 40 kJ.', 'Step one gives out 40 kJ, step two takes in 40 kJ.', q('Xuống bao nhiêu lại lên bấy nhiêu.', 'Down and up by the same amount.')),
    g2('b5', 25, -25, 1, 'Bước một thu 25 kJ, bước hai toả 25 kJ.', 'Step one takes in 25 kJ, step two gives out 25 kJ.', q('Hai bước xoá hết nhau.', 'The two steps cancel out.')),
    g2('b6', -20, 70, 2, 'Bước một toả 20 kJ, bước hai thu 70 kJ.', 'Step one gives out 20 kJ, step two takes in 70 kJ.', q('Phần lên thắng phần xuống.', 'The climb beats the drop.'))
  ];
  var GAMES = [
    { id: 'turn', task: 'c10hs-t1', name: q('Lật và nhân', 'Flip and multiply'), rule: q('So với phản ứng ban đầu, nhiệt bây giờ thế nào?', 'Compared with the first reaction, what about the heat now?'), cases: TURNS },
    { id: 'sum', task: 'c10hs-t2', name: q('Cộng hai bước', 'Add two steps'), rule: q('Thu nhiệt là đi lên, toả nhiệt là đi xuống. Cuối cùng năng lượng ở đâu?', 'Taking in heat goes up, giving out goes down. Where does the energy end?'), cases: SUMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function shaft(x, a, b, c, w) { var d = b > a ? -15 : 15; return path('M' + x + ',' + a + ' V' + b + ' M' + (x - 13) + ',' + (b + d) + ' L' + x + ',' + b + ' L' + (x + 13) + ',' + (b + d), c, w || 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'turn') {
      s += path('M34,90 H154 M34,170 H154', INK, 6) + shaft(94, 98, 160, RED) + path('M184,30 V244', '#94a3b8', 5);
      if (!done) return s + big(290, 164, '?', RED, 84);
      var a = [44, 110, 170][n], b = [230, 150, 90][n];
      return s + '<g class="found" data-n="' + n + '">' + path('M220,' + a + ' H360 M220,' + b + ' H360', INK, 6) + shaft(290, a + (b > a ? 8 : -8), b + (b > a ? -10 : 10), n === 2 ? BLUE : RED, n ? 8 : 13) + '</g>';
    }
    var u = 1.2, y0 = 142, y1 = y0 - c.up[0] * u, y2 = y1 - c.up[1] * u;
    s += path('M26,' + y0 + ' H116', INK, 7) + path('M136,' + y1 + ' H226', INK, 7) + path('M116,' + y0 + ' L136,' + y1, c.up[0] > 0 ? BLUE : RED, 5);
    if (!done) return s + big(320, 170, '?', RED, 84);
    s += path('M226,' + y1 + ' L246,' + y2, c.up[1] > 0 ? BLUE : RED, 5) + path('M126,' + y0 + ' H134 M' + 234 + ',' + y0 + ' H242 M258,' + y0 + ' H272 M288,' + y0 + ' H302 M318,' + y0 + ' H332', '#94a3b8', 4);
    return s + '<g class="found" data-n="' + n + '">' + path('M246,' + y2 + ' H340', GREEN, 11) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-hess-w', '.c10hs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10hs .wk-seg{flex-wrap:wrap}.c10hs .wk-seg button{min-height:46px;min-width:48px}.c10hs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10hs'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TURNS: TURNS, SUMS: SUMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-hess/route-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
