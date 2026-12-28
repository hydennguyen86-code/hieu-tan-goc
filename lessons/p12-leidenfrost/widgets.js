/* Widget for p12-leidenfrost: (1) what a drop does on a plate; (2) whether a gas film helps or harms.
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
  /** pan game: k = 0 lies still, 1 sizzles, 2 glides. film game: w = 0 film helps, 1 film harms, 2 no film. */
  function found(c) { return c.game === 'pan' ? c.k : c.w; }
  var MOVES = [q('Nằm im, khô dần', 'Lies still, dries slowly'), q('Sôi xèo, cạn nhanh', 'Sizzles away fast'), q('Lăn tròn, lâu cạn', 'Rolls about, lasts long')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'pan', k: k, opts: MOVES, answer: answer, ask: q(vi, e), why: why }; }
  var PANS = [
    g1('a1', 0, 0, 'Chảo mới ấm, 55 °C', 'A pan just warm, 55 °C', q('Chưa tới lúc sôi, nước chỉ bay hơi từ từ.', 'It is below boiling, so water just evaporates slowly.')),
    g1('a2', 2, 2, 'Chảo inox 260 °C', 'A steel pan at 260 °C', q('Hơi sinh ra ào ạt và đỡ giọt nước lên.', 'Steam pours out and holds the drop up.')),
    g1('a3', 2, 2, 'Tấm sắt nung đỏ', 'A red-hot iron plate', q('Càng nóng, nệm hơi càng chắc.', 'The hotter it is, the steadier the cushion.')),
    g1('a4', 1, 1, 'Chảo gang 125 °C', 'An iron pan at 125 °C', q('Nước chạm thẳng kim loại nên sôi dữ dội.', 'Water touches the metal and boils hard.')),
    g1('a5', 1, 1, 'Đế bàn ủi để nấc vừa, 140 °C', 'An iron on medium, 140 °C', q('Nóng đủ để sôi, chưa đủ để có nệm.', 'Hot enough to boil, not enough for a cushion.')),
    g1('a6', 0, 0, 'Mặt bàn trưa hè, 35 °C', 'A table at summer noon, 35 °C', q('Giọt nước khô như mọi vũng nước khác.', 'It dries like any other puddle.'))
  ];
  var FILMS = [q('Có, và nó giúp mình', 'Yes, and it helps'), q('Có, và nó gây hại', 'Yes, and it does harm'), q('Không có lớp hơi', 'There is no film')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'film', w: w, opts: FILMS, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g2('b1', 2, 2, 'Lấy khăn ướt lót tay bưng nồi nóng', 'Holding a hot pot with a wet cloth', q('Nước trong khăn đưa nhiệt vào tay rất nhanh. Dùng khăn khô.', 'Water in the cloth rushes heat to your hand. Use a dry one.')),
    g2('b2', 0, 0, 'Đầu bếp nhỏ nước thử chảo inox, giọt lăn tròn', 'A cook tests a steel pan and the drop rolls', q('Dấu hiệu chảo đã nóng đều.', 'A sign that the pan is hot all over.')),
    g2('b3', 0, 0, 'Nitơ lỏng đổ ra sàn phòng thí nghiệm', 'Liquid nitrogen spilt on a lab floor', q('Nó lăn đi, sàn chưa kịp lạnh tới nứt.', 'It rolls off before the floor chills enough to crack.')),
    g2('b4', 1, 1, 'Thợ rèn nhúng thép đỏ vào nước cho cứng', 'A smith dips red-hot steel in water to harden it', q('Hơi bọc quanh nên thép nguội chậm, chỗ cứng chỗ mềm.', 'Steam wraps it, so it cools slowly, hard here and soft there.')),
    g2('b5', 1, 1, 'Ống lò hơi quá nóng, hơi bọc kín thành ống', 'A boiler tube so hot that steam coats its wall', q('Nước không lấy nhiệt đi được, ống dễ hỏng.', 'Water cannot carry heat away, and the tube may fail.')),
    g2('b6', 2, 2, 'Luộc mì trong nồi nước sôi', 'Cooking noodles in boiling water', q('Bọt bong lên từng hạt, không thành lớp.', 'Bubbles leave one by one and form no layer.'))
  ];
  var GAMES = [
    { id: 'pan', task: 'p12lf-t1', name: q('Giọt nước làm gì', 'What the drop does'), rule: q('Nhỏ một giọt nước lên đây thì sao?', 'What does a drop of water do here?'), cases: PANS },
    { id: 'film', task: 'p12lf-t2', name: q('Có lớp hơi không', 'Is there a steam film'), rule: q('Ở đây có lớp hơi ngăn giữa không? Lợi hay hại?', 'Is there a layer of gas in between? Good or bad?'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pan') {
      s += '<rect x="70" y="200" width="260" height="26" rx="8" fill="' + (n === 0 ? '#cbd5e1' : n === 1 ? '#fdba74' : '#f87171') + '" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + '<path d="M130,196 Q150,150 200,150 Q250,150 270,196 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/></g>';
      if (n === 1) return s + '<path d="M130,196 Q150,166 200,166 Q250,166 270,196 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/>' + path('M150,144 Q136,122 150,100 Q164,78 150,56 M200,144 Q186,122 200,100 Q214,78 200,56 M250,144 Q236,122 250,100 Q264,78 250,56', '#94a3b8', 9) + '</g>';
      return s + '<ellipse cx="180" cy="142" rx="50" ry="38" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/>' + path('M250,142 H320 M296,120 L320,142 L296,164', BLUE, 10) + '</g>';
    }
    s += '<rect x="80" y="190" width="240" height="40" rx="8" fill="#f87171" stroke="' + INK + '" stroke-width="8"/>';
    if (n === 2) return s + '<rect x="80" y="96" width="240" height="90" rx="8" fill="#7dd3fc" stroke="' + INK + '" stroke-width="8"/></g>';
    s += '<rect x="80" y="70" width="240" height="70" rx="8" fill="#7dd3fc" stroke="' + INK + '" stroke-width="8"/>' + path('M96,166 H130 M150,166 H184 M204,166 H238 M258,166 H304', '#94a3b8', 9);
    if (n === 0) return s + path('M176,104 L194,122 L228,86', GREEN, 13) + '</g>';
    return s + path('M180,86 L220,124 M220,86 L180,124', RED, 13) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-leidenfrost-w', '.p12lf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12lf .wk-seg{flex-wrap:wrap}.p12lf .wk-seg button{min-height:46px;min-width:48px}.p12lf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12lf'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PANS: PANS, PLACES: PLACES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-leidenfrost/hot-plate', mount);
})(typeof window !== 'undefined' ? window : globalThis);
