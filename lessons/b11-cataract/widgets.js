/* Widget for b11-cataract: (1) how soon an eye sign needs a doctor; (2) what helps or harms the lens.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'sign' ? c.k : c.w; }
  var ENDS = [q('Hẹn đi khám mắt', 'Book an eye check'), q('Chuyện bình thường', 'Quite normal'), q('Đi cấp cứu ngay', 'Emergency care now')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'sign', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var SIGNS = [
    g1('a1', 0, 0, 'Mờ dần mấy năm nay, màu nào cũng ngả vàng', 'Sight dimming for years, every colour yellowish', q('Chuyện tới từ từ, nhưng cần đo mắt.', 'It creeps up slowly, yet the eyes need testing.')),
    g1('a2', 2, 2, 'Tự nhiên một mắt không thấy gì', 'One eye suddenly sees nothing', q('Mất thị lực đột ngột thì từng giờ đều quý.', 'With sudden sight loss, every hour counts.')),
    g1('a3', 2, 2, 'Mắt đau dữ, đỏ, buồn nôn, nhìn đèn có quầng', 'Fierce eye pain, redness, nausea, halos round lamps', q('Có thể áp lực trong mắt đang tăng vọt.', 'Pressure inside the eye may be shooting up.')),
    g1('a4', 1, 1, 'Chớp mắt cả ngày mà không để ý', 'Blinking all day without noticing', q('Chớp mắt để trải nước mắt cho đều.', 'Blinking spreads tears evenly.')),
    g1('a5', 1, 1, 'Con ngươi nhỏ lại khi ra nắng', 'Pupils shrinking in sunlight', q('Mống mắt đang bớt ánh sáng vào.', 'The iris is cutting down the light.')),
    g1('a6', 0, 0, 'Tối nay chói đèn xe hơn hẳn năm ngoái', 'Headlights dazzle far more than they did last year', q('Chói dần lên là dấu nên đi đo mắt.', 'Growing glare is a reason to get tested.'))
  ];
  var MEANS = [q('Đỡ hại', 'Protects'), q('Không liên quan', 'No link'), q('Thêm hại', 'Adds harm')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'habit', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var HABITS = [
    g2('b1', 2, 2, 'Hút thuốc lá nhiều năm', 'Smoking for many years', q('Khói thuốc làm thuỷ tinh thể đục sớm hơn.', 'Smoke clouds the lens earlier.')),
    g2('b2', 0, 0, 'Đội nón rộng vành ra nắng', 'Wearing a wide hat in the sun', q('Vành nón che bớt tia UV.', 'The brim blocks some UV.')),
    g2('b3', 0, 0, 'Đeo kính râm có ghi chống tia UV', 'Wearing sunglasses marked as UV-blocking', q('Phải có ghi chống UV, tối màu thôi chưa đủ.', 'They must say UV-blocking; dark is not enough.')),
    g2('b4', 1, 1, 'Đổi gọng kính sang màu xanh', 'Changing to a blue frame', q('Cái gọng không lọc ánh sáng.', 'A frame filters no light.')),
    g2('b5', 1, 1, 'Chải tóc trước khi ngủ', 'Combing hair before bed', q('Lược không đụng tới mắt.', 'A comb goes nowhere near the eye.')),
    g2('b6', 2, 2, 'Tự mua thuốc nhỏ mắt có corticoid xài hoài', 'Buying steroid eye drops and using them on and on', q('Loại này xài lâu phải có bác sĩ theo dõi.', 'Long use of these needs a doctor watching.'))
  ];
  var GAMES = [
    { id: 'sign', task: 'b11ct-t1', name: q('Khám lúc nào', 'When to be seen'), rule: q('Thấy vậy thì làm sao?', 'You notice this. What now?'), cases: SIGNS },
    { id: 'habit', task: 'b11ct-t2', name: q('Hại hay đỡ', 'Harm or help'), rule: q('Việc này với thuỷ tinh thể thì sao?', 'What does this do for the lens?'), cases: HABITS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0f9ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'sign') {
      s += path('M70,120 Q200,20 330,120 Q200,220 70,120 Z', INK, 8) + '<circle cx="200" cy="120" r="42" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/><circle cx="200" cy="120" r="17" fill="' + INK + '"/>';
      if (n === 0) return s + '<rect x="172" y="196" width="56" height="50" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + path('M172,212 H228', BLUE, 7) + '</g>';
      if (n === 1) return s + path('M172,220 L192,240 L236,200', GREEN, 13) + '</g>';
      return s + path('M200,192 V250 M171,221 H229', RED, 16) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-cataract-w', '.b11ct .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ct .wk-seg{flex-wrap:wrap}.b11ct .wk-seg button{min-height:46px;min-width:48px}.b11ct .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ct'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SIGNS: SIGNS, HABITS: HABITS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-cataract/lens-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
