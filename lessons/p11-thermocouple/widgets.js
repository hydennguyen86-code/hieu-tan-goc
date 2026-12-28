/* Widget for p11-thermocouple: (1) voltage from two junctions; (2) what holds a stove gas valve.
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
  /** volt game: k = 0 no voltage, 1 a little, 2 the most. valve game: w = 0 held by the magnet, 1 shut, 2 held by hand. */
  function found(c) { return c.game === 'volt' ? c.k : c.w; }
  var VOLTS = [q('Không có gì', 'Nothing'), q('Có chút xíu', 'A tiny bit'), q('Nhiều hẳn', 'Much more')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'volt', k: k, opts: VOLTS, answer: answer, ask: q(vi, e), why: why }; }
  var ENDS = [
    g1('a1', 0, 0, 'Cả hai đầu cùng ngâm trong nước sôi', 'Both ends in the same boiling water', q('Nóng như nhau thì không có chênh lệch.', 'Equally hot means no difference.')),
    g1('a2', 2, 2, 'Một đầu trong lửa bếp gas, một đầu ngoài phòng', 'One end in a gas flame, one in the room', q('Chênh nhau hàng trăm độ.', 'Hundreds of degrees apart.')),
    g1('a3', 2, 2, 'Một đầu trong lò nung gốm, một đầu ngoài sân', 'One end in a pottery kiln, one in the yard', q('Thợ gốm đọc nhiệt độ lò theo cách này.', 'Potters read their kilns in this way.')),
    g1('a4', 1, 1, 'Một đầu nắm trong tay, một đầu ở phòng mát', 'One end in your fist, one in a cool room', q('Chênh chừng chục độ thôi.', 'Just ten degrees or so apart.')),
    g1('a5', 1, 1, 'Một đầu trong nước ấm, một đầu trong nước nguội', 'One end in warm water, one in cool water', q('Có chênh, nhưng ít.', 'There is a gap, but a small one.')),
    g1('a6', 0, 0, 'Cả hai đầu vùi trong đá đang tan', 'Both ends buried in melting ice', q('Lạnh mà lạnh đều thì cũng bằng không.', 'Cold, but equally cold, gives zero.'))
  ];
  var VALVES = [q('Mở, nam châm giữ', 'Open, magnet holds'), q('Đóng', 'Shut'), q('Mở, tay đang giữ', 'Open, hand holds')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'valve', w: w, opts: VALVES, answer: answer, ask: q(vi, e), why: why }; }
  var COOKS = [
    g2('b1', 2, 2, 'Vừa bén lửa, ngón tay còn nhấn núm', 'Just lit, a finger still pressing the knob', q('Tay mình đang ép lò xo lại.', 'Your hand is squeezing the spring.')),
    g2('b2', 0, 0, 'Nồi canh sôi, không ai chạm vào bếp', 'Soup boiling, nobody touching the stove', q('Lửa vẫn liếm vào đầu dò.', 'The flame still licks the probe.')),
    g2('b3', 0, 0, 'Kho cá lửa nhỏ, lửa vẫn chạm đầu dò', 'Fish on low heat, flame still on the probe', q('Lửa nhỏ vẫn nóng đủ.', 'A low flame is still hot enough.')),
    g2('b4', 1, 1, 'Canh trào tắt lửa, đã qua một phút', 'Soup boiled over and killed the flame a minute ago', q('Đầu dò nguội rồi, lò xo thắng.', 'The probe has cooled, and the spring wins.')),
    g2('b5', 1, 1, 'Nửa đêm, bếp nguội ngắt', 'Midnight, the stove stone cold', q('Không lửa thì không có gì giữ van.', 'No flame, so nothing holds the valve.')),
    g2('b6', 2, 2, 'Chưa bén lửa, tay vẫn nhấn núm mồi lại', 'Not lit yet, still pressing the knob to retry', q('Gas đang ra. Vài giây không bén thì thả tay, mở cửa cho bay hết.', 'Gas is coming out. If it fails for a few seconds, let go and air the room.'))
  ];
  var GAMES = [
    { id: 'volt', task: 'p11th-t1', name: q('Vôn kế chỉ gì', 'What the meter shows'), rule: q('Hai dây khác loại, đặt hai đầu như vầy thì điện áp ra sao?', 'Two unlike wires with ends placed like this: how much voltage?'), cases: ENDS },
    { id: 'valve', task: 'p11th-t2', name: q('Van gas thế nào', 'How is the gas valve'), rule: q('Lúc này van gas mở hay đóng, nhờ đâu?', 'Is the gas valve open or shut now, and what holds it?'), cases: COOKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'volt') {
      s += '<path d="M70,200 Q70,60 200,60 Q330,60 330,200 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="8"/>' + path('M100,160 L118,168 M132,104 L144,120 M200,84 V104 M268,104 L256,120 M300,160 L282,168', INK, 6);
      if (n === 0) s += path('M200,198 L128,176', RED, 10);
      if (n === 1) s += path('M200,198 L160,128', RED, 10);
      if (n === 2) s += path('M200,198 L272,176', RED, 10);
      return s + '<circle cx="200" cy="200" r="14" fill="' + INK + '"/></g>';
    }
    s += path('M40,110 H360 M40,190 H160 M240,190 H360', INK, 8);
    if (n === 1) return s + '<rect x="172" y="114" width="56" height="112" rx="6" fill="' + RED + '" stroke="' + INK + '" stroke-width="7"/></g>';
    s += path('M60,150 H330 M304,128 L330,150 L304,172', BLUE, 10) + '<rect x="172" y="196" width="56" height="44" rx="6" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 0) return s + path('M150,96 V60 Q150,34 200,34 Q250,34 250,60 V96', RED, 18) + '</g>';
    return s + '<path d="M184,30 H216 V80 Q216,98 200,98 Q184,98 184,80 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="7"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-thermocouple-w', '.p11th .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11th .wk-seg{flex-wrap:wrap}.p11th .wk-seg button{min-height:46px;min-width:48px}.p11th .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11th'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ENDS: ENDS, COOKS: COOKS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-thermocouple/flame-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
