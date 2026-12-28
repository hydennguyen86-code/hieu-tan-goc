/* Widget for p12-mpemba: (1) what cools a hot cup faster; (2) what makes a fair test.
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
  /** cool game: k = 0 faster, 1 same, 2 slower. test game: w = 0 fairer, 1 no effect, 2 spoils it. */
  function found(c) { return c.game === 'cool' ? c.k : c.w; }
  var ENDS = [q('Nguội nhanh hơn', 'Cools faster'), q('Không ảnh hưởng', 'No effect'), q('Nguội chậm hơn', 'Cools slower')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'cool', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var CUPS = [
    g1('a1', 0, 0, 'Mở nắp ly', 'Taking the lid off', q('Hơi nước bay đi mang theo nhiệt.', 'Vapour leaves and takes heat along.')),
    g1('a2', 2, 2, 'Bọc ly bằng xốp', 'Wrapping the cup in foam', q('Xốp giữ nhiệt lại.', 'Foam holds the heat in.')),
    g1('a3', 2, 2, 'Quấn khăn dày quanh ly', 'Winding a thick towel round it', q('Không khí trong khăn cản nhiệt.', 'Air in the towel blocks the heat.')),
    g1('a4', 1, 1, 'Dán tên con lên ly', 'Sticking your name on it', q('Miếng giấy nhỏ xíu không cản gì.', 'A tiny label blocks nothing.')),
    g1('a5', 1, 1, 'Xoay hình trên ly ra ngoài', 'Turning its picture outwards', q('Ly vẫn ở chỗ cũ, vẫn chừng ấy nước.', 'Same place, same amount of water.')),
    g1('a6', 0, 0, 'Quạt thổi ngang miệng ly', 'Blowing a fan across the top', q('Gió đẩy lớp khí nóng đi chỗ khác.', 'The breeze sweeps the warm air away.'))
  ];
  var MEANS = [q('So sánh tốt hơn', 'Fairer test'), q('Không ảnh hưởng', 'No effect'), q('Hỏng so sánh', 'Spoils the test')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'test', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var TESTS = [
    g2('b1', 2, 2, 'Ly nóng rót đầy, ly lạnh rót nửa', 'Filling the hot cup, half filling the cold', q('Lượng nước khác nhau rồi.', 'The amounts of water now differ.')),
    g2('b2', 0, 0, 'Hai ly cùng loại, cùng lượng nước', 'Same cups, same amount of water', q('Chỉ còn nhiệt độ là khác.', 'Just the temperature differs.')),
    g2('b3', 0, 0, 'Đổi chỗ hai ly rồi làm lại', 'Swapping places and trying again', q('Biết được có phải do chỗ đặt không.', 'It shows whether the spot mattered.')),
    g2('b4', 1, 1, 'Mặc áo đỏ lúc đo', 'Wearing red while measuring', q('Màu áo không chạm tới nước.', 'Your shirt does not touch the water.')),
    g2('b5', 1, 1, 'Ghi bằng bút chì thay vì bút mực', 'Writing in pencil, not pen', q('Số ghi ra vẫn vậy.', 'The numbers are the same.')),
    g2('b6', 2, 2, 'Ghi lại mỗi lần ra đúng ý mình', 'Writing down just the runs you like', q('Giấu kết quả là tự lừa mình.', 'Hiding results fools yourself.'))
  ];
  var GAMES = [
    { id: 'cool', task: 'p12mp-t1', name: q('Nguội nhanh hay chậm', 'Fast or slow to cool'), rule: q('Ly nước nóng. Làm vậy thì sao?', 'A cup of hot water. What does this do?'), cases: CUPS },
    { id: 'test', task: 'p12mp-t2', name: q('So sánh cho công bằng', 'A fair test'), rule: q('So hai ly nước. Việc này thì sao?', 'Comparing two cups. What about this?'), cases: TESTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'cool') {
      s += '<path d="M150,70 H250 L236,212 H164 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 1) return s + path('M172,140 H228', '#94a3b8', 14) + '</g>';
      if (n === 0) return s + path('M286,72 V188 M262,164 L286,190 L310,164', BLUE, 14) + '</g>';
      return s + '<path d="M130,60 H270 L254,224 H146 Z" fill="none" stroke="' + ORANGE + '" stroke-width="12"/></g>';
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
    KL.ui.addStyle('p12-mpemba-w', '.p12mp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12mp .wk-seg{flex-wrap:wrap}.p12mp .wk-seg button{min-height:46px;min-width:48px}.p12mp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12mp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CUPS: CUPS, TESTS: TESTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-mpemba/fair-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
