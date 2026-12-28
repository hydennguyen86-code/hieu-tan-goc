/* Widget for b10-dandruff: (1) what eases or worsens dandruff; (2) home care or doctor.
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
  /** habit game: k = 0 eases, 1 unrelated, 2 worsens. care game: w = 0 home, 1 unrelated, 2 doctor. */
  function found(c) { return c.game === 'habit' ? c.k : c.w; }
  var ENDS = [q('Dễ đỡ hơn', 'Likely to ease'), q('Không liên quan', 'Nothing to do with it'), q('Dễ nặng thêm', 'Likely to worsen')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'habit', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var HABITS = [
    g1('a1', 0, 0, 'Dùng dầu gội trị gàu đều đặn, đúng theo nhãn', 'Using dandruff shampoo regularly, as the label says', q('Phải đều thì mới có tác dụng.', 'It works when used regularly.')),
    g1('a2', 2, 2, 'Lấy móng tay cào da đầu', 'Scratching the scalp with fingernails', q('Da bị xước lại càng rát.', 'Scratched skin gets sorer.')),
    g1('a3', 2, 2, 'Lo lắng, thức khuya nhiều ngày liền', 'Worry and late nights for days on end', q('Căng thẳng hay làm gàu nặng lên.', 'Stress often makes dandruff worse.')),
    g1('a4', 1, 1, 'Đổi lược xanh qua lược đỏ', 'Swapping a blue comb for a red one', q('Màu lược không đổi được gì.', 'Comb colour changes nothing.')),
    g1('a5', 1, 1, 'Rẽ ngôi bên trái hay bên phải', 'Parting on the left or on the right', q('Rẽ bên nào thì da đầu vẫn vậy.', 'The scalp is the same either side.')),
    g1('a6', 0, 0, 'Xả thật sạch keo xịt tóc', 'Rinsing hairspray right out', q('Keo đọng lại dễ làm da ngứa.', 'Leftover spray can make skin itch.'))
  ];
  var MEANS = [q('Cứ chăm ở nhà', 'Home care is fine'), q('Không liên quan', 'Nothing to do with it'), q('Đi bác sĩ khám', 'See a doctor')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'care', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CARE = [
    g2('b1', 2, 2, 'Rụng tóc thành mảng tròn', 'Hair falling out in round patches', q('Có thể là nấm tóc, bệnh này lây.', 'It may be scalp ringworm, which spreads.')),
    g2('b2', 0, 0, 'Vài vụn trắng, không ngứa', 'A few white flakes, no itch', q('Nhẹ vậy thì theo dõi ở nhà.', 'That mild, you can watch it at home.')),
    g2('b3', 0, 0, 'Hơi ngứa, vừa bắt đầu dầu gội trị gàu', 'A slight itch, dandruff shampoo just begun', q('Cho nó thời gian vài tuần.', 'Give it a few weeks.')),
    g2('b4', 1, 1, 'Tóc dài ngang vai', 'Shoulder-length hair', q('Dài hay ngắn đều có da đầu.', 'Long or short, there is a scalp.')),
    g2('b5', 1, 1, 'Hôm nay mặc áo trắng', 'Wearing a white shirt today', q('Áo chỉ làm vụn trắng khó thấy.', 'It just hides the flakes.')),
    g2('b6', 2, 2, 'Da đầu đỏ, sưng, rỉ nước', 'A red, swollen, weeping scalp', q('Có thể đã nhiễm trùng.', 'It may be infected.'))
  ];
  var GAMES = [
    { id: 'habit', task: 'b10gu-t1', name: q('Gàu đỡ hay nặng', 'Better or worse dandruff'), rule: q('Đang có gàu. Chuyện này thì sao?', 'You have dandruff. What about this?'), cases: HABITS },
    { id: 'care', task: 'b10gu-t2', name: q('Ở nhà hay đi khám', 'Home or doctor'), rule: q('Thấy vậy thì làm gì?', 'You notice this. What now?'), cases: CARE }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdf4"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'habit') {
      s += path('M92,190 Q200,150 308,190', '#fdba74', 26) + path('M140,166 V88 M180,156 V72 M220,156 V72 M260,166 V88', INK, 8);
      if (n === 0) return s + path('M168,226 L190,244 L236,206', GREEN, 12) + '</g>';
      if (n === 1) return s + path('M172,226 H228', '#64748b', 12) + '</g>';
      return s + '<rect x="112" y="124" width="16" height="12" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="192" y="112" width="16" height="12" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="276" y="128" width="16" height="12" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="152" y="214" width="16" height="12" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="236" y="216" width="16" height="12" fill="#fff" stroke="' + INK + '" stroke-width="4"/></g>';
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
    KL.ui.addStyle('b10-dandruff-w', '.b10gu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10gu .wk-seg{flex-wrap:wrap}.b10gu .wk-seg button{min-height:46px;min-width:48px}.b10gu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10gu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HABITS: HABITS, CARE: CARE, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-dandruff/scalp-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
