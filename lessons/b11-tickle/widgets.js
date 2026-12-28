/* Widget for b11-tickle: (1) does the brain see a touch coming; (2) which kind of tickle.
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
  /** predict game: k = 0 self-made touch, 1 touch from outside, 2 no touch signal. kind game: w = 0 light tickle, 1 laughing tickle, 2 not a tickle. */
  function found(c) { return c.game === 'predict' ? c.k : c.w; }
  var WAYS = [q('Não đoán trước được', 'The brain sees it coming'), q('Não không đoán trước', 'It comes as news'), q('Không có tín hiệu chạm', 'No touch signal at all')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'predict', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var TOUCHES = [
    g1('a1', 0, 0, 'Tự gãi đầu', 'Scratching your own head', q('Chính não con ra lệnh cho ngón tay.', 'Your own brain gave the order.')),
    g1('a2', 2, 2, 'Nhìn ảnh một chiếc lông chim', 'Looking at a photo of a feather', q('Mắt thấy, nhưng da không bị chạm.', 'The eyes see it, but no skin is touched.')),
    g1('a3', 2, 2, 'Kéo cắt ngang phần ngọn tóc', 'Scissors snip the very tips of the hair', q('Sợi tóc không có dây thần kinh.', 'A strand of hair has no nerves.')),
    g1('a4', 1, 1, 'Chiếc lá rơi trúng gáy', 'A leaf lands on the back of your neck', q('Không ai báo trước cho não.', 'Nobody warned the brain.')),
    g1('a5', 1, 1, 'Con mèo dụi vào chân dưới gầm bàn', 'A cat rubs your leg under the table', q('Não con không điều khiển con mèo.', 'Your brain does not steer the cat.')),
    g1('a6', 0, 0, 'Tự xoa hai bàn tay cho ấm', 'Rubbing your own hands to warm them', q('Cả hai tay đều do con ra lệnh.', 'You gave the orders to both hands.'))
  ];
  var MEANS = [q('Nhột ngứa ngứa', 'The itchy, light kind'), q('Nhột phải bật cười', 'The kind that makes you laugh'), q('Không phải nhột', 'Not a tickle')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'kind', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var KINDS = [
    g2('b1', 2, 2, 'Gai hoa hồng đâm vào ngón tay', 'A rose thorn pricks your finger', q('Đó là đau.', 'That is pain.')),
    g2('b2', 0, 0, 'Sợi tóc vướng trên má', 'A loose hair on your cheek', q('Chạm rất nhẹ, chỉ muốn phủi đi.', 'A very light touch; you just want it off.')),
    g2('b3', 0, 0, 'Con ruồi đậu trên cánh tay', 'A fly lands on your arm', q('Nhẹ mà khó chịu, nhưng không ai cười.', 'Light and annoying, but nobody laughs.')),
    g2('b4', 1, 1, 'Bạn thân chọc liên tục vào sườn', 'A close friend keeps poking your ribs', q('Ấn mạnh hơn, lặp lại, ở chỗ dễ nhột.', 'Firmer, repeated, on a ticklish spot.')),
    g2('b5', 1, 1, 'Chị cù vào nách', 'Your sister tickles your armpit', q('Nách là một trong những chỗ nhột nhất.', 'Armpits are among the most ticklish spots.')),
    g2('b6', 2, 2, 'Cầm cục nước đá', 'Holding an ice cube', q('Đó là lạnh.', 'That is cold.'))
  ];
  var GAMES = [
    { id: 'predict', task: 'b11ti-t1', name: q('Não có đoán trước không', 'Does the brain see it coming'), rule: q('Với não, cú chạm này là gì?', 'What is this touch to the brain?'), cases: TOUCHES },
    { id: 'kind', task: 'b11ti-t2', name: q('Nhột kiểu nào', 'Which kind of tickle'), rule: q('Cảm giác này thuộc kiểu nào?', 'Which kind of feeling is this?'), cases: KINDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function face(m) { return '<circle cx="200" cy="137" r="78" fill="#fed7aa" stroke="' + INK + '" stroke-width="7"/>' + m; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdf4"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'predict') {
      if (n === 2) return s + '<circle cx="200" cy="137" r="62" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' + path('M126,211 L274,63', RED, 14) + '</g>';
      s += '<path d="M92,150 Q72,92 132,78 Q170,52 204,86 Q236,120 208,156 Q180,196 134,184 Q100,184 92,150 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="7"/>';
      return s + (n === 0 ? path('M260,140 L288,168 L336,102', GREEN, 16) : path('M298,84 V152', RED, 18) + '<circle cx="298" cy="186" r="11" fill="' + RED + '"/>') + '</g>';
    }
    if (n === 0) return s + face(path('M160,118 H182 M218,118 H240 M168,170 Q184,158 200,170 Q216,182 232,170', INK, 8)) + '</g>';
    if (n === 1) return s + face(path('M158,122 Q171,102 184,122 M216,122 Q229,102 242,122', INK, 8) + '<path d="M160,148 H240 Q234,196 200,196 Q166,196 160,148 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="7"/>') + '</g>';
    return s + path('M146,83 L254,191 M254,83 L146,191', RED, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-tickle-w', '.b11ti .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ti .wk-seg{flex-wrap:wrap}.b11ti .wk-seg button{min-height:46px;min-width:48px}.b11ti .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ti'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TOUCHES: TOUCHES, KINDS: KINDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-tickle/touch-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
