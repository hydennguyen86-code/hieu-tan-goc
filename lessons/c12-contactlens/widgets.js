/* Widget for c12-contactlens: (1) lens habits; (2) how oxygen crosses each material.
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
  /** habit game: k = 0 do it, 1 see an eye doctor, 2 do not. path game: w = 0 through water, 1 through silicone, 2 hardly at all. */
  function found(c) { return c.game === 'habit' ? c.k : c.w; }
  var WAYS = [q('Nên làm', 'Good habit'), q('Đi khám mắt', 'See an eye doctor'), q('Đừng làm', 'Do not')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'habit', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var HABITS = [
    g1('a1', 0, 0, 'Rửa tay, lau thật khô rồi mới cầm kính', 'Wash and fully dry your hands before handling lenses', q('Tay sạch mà còn ướt vẫn mang nước vào mắt.', 'Clean but wet hands still carry water to the eye.')),
    g1('a2', 2, 2, 'Hết nước ngâm, lấy nước máy tráng kính', 'Out of solution, so rinse the lens in tap water', q('Nước máy có thể có amip sống.', 'Tap water can hold living amoebas.')),
    g1('a3', 2, 2, 'Đeo kính áp tròng đi bơi cho dễ nhìn', 'Swim in contact lenses to see better', q('Nước hồ kẹt dưới kính.', 'Pool water gets trapped under the lens.')),
    g1('a4', 1, 1, 'Mắt đỏ, nhức, sợ ánh sáng, dù đã tháo kính', 'A red, aching, light-shy eye even with the lens out', q('Có thể giác mạc đang nhiễm trùng, đi ngay.', 'The cornea may be infected; go at once.')),
    g1('a5', 1, 1, 'Lần đầu muốn đeo kính áp tròng', 'Wanting contact lenses for the first time', q('Phải đo độ cong và độ khô của mắt.', 'The eye’s curve and dryness must be measured.')),
    g1('a6', 0, 0, 'Đổ nước ngâm cũ, thay hộp đựng đều đặn', 'Tip out old solution and replace the case regularly', q('Hộp cũ dễ có màng vi khuẩn.', 'Old cases can grow a film of bacteria.'))
  ];
  var PATHS = [q('Theo nước trong gel', 'Through water in the gel'), q('Theo phần silicone', 'Through the silicone'), q('Gần như không qua', 'Hardly gets through')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'path', w: w, opts: PATHS, answer: answer, ask: q(vi, e), why: why }; }
  var STUFF = [
    g2('b1', 2, 2, 'Kính nhựa cứng PMMA đời đầu', 'An early hard PMMA lens', q('Nhựa đặc, không có lối đi.', 'Dense plastic leaves no way through.')),
    g2('b2', 0, 0, 'Kính mềm bằng gel HEMA', 'A soft lens of HEMA gel', q('Oxygen tan trong nước rồi đi qua.', 'Oxygen dissolves in the water and moves on.')),
    g2('b3', 0, 0, 'Gel ưa nước, hơn nửa khối lượng là nước', 'A water-loving gel, over half water by mass', q('Nhiều nước thì nhiều lối đi, nhưng dễ rách.', 'More water means more ways through, but it tears easily.')),
    g2('b4', 1, 1, 'Kính silicone hydrogel', 'A silicone hydrogel lens', q('Silicone cho oxygen lọt qua rất dễ.', 'Silicone lets oxygen through very easily.')),
    g2('b5', 1, 1, 'Màng cao su silicone khô', 'A dry sheet of silicone rubber', q('Không có nước mà oxygen vẫn qua.', 'No water, yet oxygen still crosses.')),
    g2('b6', 2, 2, 'Kính áp tròng thuỷ tinh thời xưa', 'An old-time glass contact lens', q('Thuỷ tinh kín khí.', 'Glass is airtight.'))
  ];
  var GAMES = [
    { id: 'habit', task: 'c12cl-t1', name: q('Nên hay đừng', 'Do or do not'), rule: q('Chuyện này thì sao?', 'What about this?'), cases: HABITS },
    { id: 'path', task: 'c12cl-t2', name: q('Oxygen đi lối nào', 'Which way does oxygen go'), rule: q('Oxygen đi qua chất này bằng lối nào?', 'How does oxygen cross this material?'), cases: STUFF }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0f9ff"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'habit') {
      if (n === 0) return s + path('M126,142 L180,198 L282,84', GREEN, 20) + '</g>';
      if (n === 1) return s + '<path d="M80,137 Q200,40 320,137 Q200,234 80,137 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="8"/><circle cx="200" cy="137" r="42" fill="#7dd3fc" stroke="' + INK + '" stroke-width="6"/>' + path('M200,112 V162 M175,137 H225', RED, 14) + '</g>';
      return s + path('M146,82 L254,192 M254,82 L146,192', RED, 18) + '</g>';
    }
    s += '<rect x="70" y="106" width="260" height="66" rx="10" fill="' + ['#bae6fd', '#fed7aa', '#94a3b8'][n] + '" stroke="' + INK + '" stroke-width="7"/>';
    for (i = 0; i < 3; i++) {
      var x = 120 + i * 80;
      s += '<circle cx="' + x + '" cy="38" r="15" fill="' + RED + '" stroke="' + INK + '" stroke-width="4"/>';
      s += n === 2 ? path('M' + x + ',62 V92 M' + (x - 14) + ',92 H' + (x + 14), RED, 8) : path('M' + x + ',62 V214 M' + (x - 14) + ',198 L' + x + ',216 L' + (x + 14) + ',198', n ? ORANGE : BLUE, 8);
    }
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-contactlens-w', '.c12cl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12cl .wk-seg{flex-wrap:wrap}.c12cl .wk-seg button{min-height:46px;min-width:48px}.c12cl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12cl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HABITS: HABITS, STUFF: STUFF, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-contactlens/lens-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
