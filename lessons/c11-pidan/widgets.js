/* Widget for c11-pidan: (1) heat, acid or alkali sets the protein; (2) iron sulfide, gas, or alkali on protein.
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
  /** set game: k = 0 heat, 1 acid, 2 alkali. sign game: w = 0 iron with sulfur, 1 escaping gas, 2 alkali on protein. */
  function found(c) { return c.game === 'set' ? c.k : c.w; }
  var CAUSES = [q('Nhiệt', 'Heat'), q('Axit', 'Acid'), q('Kiềm', 'Alkali')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'set', k: k, opts: CAUSES, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Trứng gà luộc', 'A boiled egg', q('Nước sôi làm đạm đông lại.', 'Boiling water sets the protein.')),
    g1('a2', 2, 2, 'Trứng ủ trong bùn vôi, soda và tro', 'An egg kept in a paste of lime, soda and ash', q('Vôi với soda tạo ra kiềm mạnh.', 'Lime and soda make a strong alkali.')),
    g1('a3', 2, 2, 'Trứng ngâm trong nước xút loãng ở xưởng', 'An egg soaked in weak caustic soda at a factory', q('Xút là NaOH.', 'Caustic soda is NaOH.')),
    g1('a4', 1, 1, 'Lòng trắng nhỏ vào ly giấm', 'Egg white dripped into a glass of vinegar', q('Giấm có axit axetic.', 'Vinegar holds acetic acid.')),
    g1('a5', 1, 1, 'Lát cá trộn nước cốt chanh, thịt thành trắng đục', 'Fish slices in lime juice turning white', q('Đạm đổi dạng, nhưng vi khuẩn chưa chắc chết.', 'The protein changes, but germs may survive.')),
    g1('a6', 0, 0, 'Trứng chiên trên chảo', 'An egg fried in a pan', q('Chảo nóng, đạm đông rất nhanh.', 'A hot pan sets it fast.'))
  ];
  var SIGNS = [q('Sắt gặp lưu huỳnh', 'Iron meets sulfur'), q('Khí thoát ra', 'A gas getting out'), q('Kiềm làm đạm đổi dạng', 'Alkali reshapes protein')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'sign', w: w, opts: SIGNS, answer: answer, ask: q(vi, e), why: why }; }
  var TRACES = [
    g2('b1', 2, 2, 'Lòng trắng trong và dai như thạch', 'The white is clear and firm like jelly', q('Không có lửa mà vẫn đông.', 'It set with no fire at all.')),
    g2('b2', 0, 0, 'Viền xanh xám quanh lòng đỏ trứng luộc quá lâu', 'A grey-green ring round the yolk of an overboiled egg', q('Cùng một chất màu với trứng bắc thảo.', 'The same coloured substance as in a century egg.')),
    g2('b3', 0, 0, 'Lòng đỏ trứng bắc thảo xanh đen', 'The dark green yolk of a century egg', q('Lòng đỏ vốn có sẵn sắt.', 'A yolk already holds iron.')),
    g2('b4', 1, 1, 'Vừa bóc vỏ đã nghe mùi khai', 'A sharp smell as soon as you peel it', q('Mũi bắt được khí bay lên.', 'Your nose catches a rising gas.')),
    g2('b5', 1, 1, 'Để đĩa trứng ngoài gió một lúc thì bớt nồng', 'Left in a breeze for a while, the smell fades', q('Khí bay đi bớt.', 'Some of the gas drifts off.')),
    g2('b6', 2, 2, 'Thêm chút nước tro, sợi mì dai và vàng hơn', 'A little lye water makes noodles springier and yellower', q('Đạm trong bột mì cũng đổi theo.', 'The protein in the flour changes too.'))
  ];
  var GAMES = [
    { id: 'set', task: 'c11bt-t1', name: q('Ai làm đạm đông lại', 'What set the protein'), rule: q('Thứ gì làm nó đông hoặc đục?', 'What made it set or turn white?'), cases: THINGS },
    { id: 'sign', task: 'c11bt-t2', name: q('Dấu vết này do đâu', 'What left this sign'), rule: q('Điều gì tạo ra dấu vết này?', 'What caused this sign?'), cases: TRACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function egg(x, y, s, fill) { return '<path d="M' + x + ',' + (y - s) + ' C' + (x + s * 0.8) + ',' + (y - s) + ' ' + (x + s) + ',' + (y + s * 0.8) + ' ' + x + ',' + (y + s * 0.8) + ' C' + (x - s) + ',' + (y + s * 0.8) + ' ' + (x - s * 0.8) + ',' + (y - s) + ' ' + x + ',' + (y - s) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="8"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'set') {
      s += egg(200, 112, 76, ['#fff', '#f1f5f9', '#a16207'][n]);
      if (n === 0) return s + path('M130,244 Q116,222 134,200 M200,250 Q186,228 204,206 M270,244 Q256,222 274,200', RED, 12) + '</g>';
      if (n === 1) return s + big(200, 244, 'H⁺', RED, 50) + '</g>';
      return s + big(200, 244, 'OH⁻', BLUE, 50) + '</g>';
    }
    if (n === 0) return s + egg(200, 140, 104, '#fff') + '<circle cx="200" cy="150" r="50" fill="#fbbf24" stroke="#4d7c0f" stroke-width="16"/></g>';
    if (n === 1) return s + egg(200, 186, 66, '#a16207') + path('M150,104 Q134,80 152,56 Q168,34 152,18 M200,104 Q184,80 202,56 Q218,34 202,18 M250,104 Q234,80 252,56 Q268,34 252,18', GREEN, 10) + '</g>';
    return s + path('M60,80 Q110,40 160,80 Q210,120 260,80 Q310,40 340,80 M60,150 Q110,110 160,150 Q210,190 260,150 Q310,110 340,150 M60,220 Q110,180 160,220 Q210,250 260,220 Q310,180 340,220', '#a16207', 10) + path('M110,60 V130 M210,100 V170 M300,60 V130 M110,130 V200 M210,170 V236 M300,130 V200', BLUE, 7) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-pidan-w', '.c11bt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11bt .wk-seg{flex-wrap:wrap}.c11bt .wk-seg button{min-height:46px;min-width:48px}.c11bt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11bt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, TRACES: TRACES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-pidan/egg-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
