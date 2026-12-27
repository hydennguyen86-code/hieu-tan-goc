/* Widget for p11-black-hole: (1) does it leave Earth; (2) what a star leaves behind.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (km|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** throw game: v = speed in km/s, side = thrown sideways above the air. fate game: m = star mass in Suns. */
  var ESC = 11.2, ORB = 7.5;
  function found(c) { return c.game === 'throw' ? (c.v >= ESC ? 0 : c.side && c.v >= ORB ? 2 : 1) : (c.m >= 25 ? 0 : c.m < 8 ? 1 : 2); }
  var THROW = [q('Đi luôn, không về', 'Gone for good'), q('Rơi trở lại', 'Falls back'), q('Bay vòng quanh', 'Keeps circling')];
  function g1(id, v, side, answer, vi, e, why) { return { id: id, game: 'throw', v: v, side: side, opts: THROW, answer: answer, ask: q(vi, e), why: why }; }
  var THROWS = [
    g1('a1', 12, true, 0, 'Tàu lên đường tới Sao Hoả', 'A craft setting off for Mars', q('Nó phải vượt tốc độ thoát của Trái Đất.', 'It has to beat Earth’s escape speed.')),
    g1('a2', 7.8, true, 2, 'Vệ tinh thời tiết bay thấp', 'A low-flying weather satellite', q('Nhanh, nhưng chưa đủ để thoát.', 'Fast, but not fast enough to leave.')),
    g1('a3', 7.7, true, 2, 'Trạm vũ trụ', 'The space station', q('Nó rơi hoài mà không chạm đất.', 'It falls for ever and never lands.')),
    g1('a4', 0.03, false, 1, 'Quả bóng sút thẳng lên trời', 'A ball kicked straight up', q('Trọng lực kéo nó dừng lại rồi rơi.', 'Gravity stops it and brings it down.')),
    g1('a5', 1, false, 1, 'Đạn pháo bắn thẳng đứng', 'A cannon shell fired straight up', q('Lên rất cao, nhưng rồi cũng về.', 'Very high, yet back it comes.')),
    g1('a6', 300000, false, 0, 'Tia đèn pin chiếu lên trời', 'A torch beam aimed at the sky', q('Ánh sáng nhanh hơn tốc độ thoát của Trái Đất rất nhiều.', 'Light is far faster than Earth’s escape speed.'))
  ];
  var FATE = [q('Lỗ đen', 'Black hole'), q('Sao lùn trắng', 'White dwarf'), q('Sao neutron', 'Neutron star')];
  function g2(id, m, answer, vi, e, why) { return { id: id, game: 'fate', m: m, opts: FATE, answer: answer, ask: q(vi, e), why: why }; }
  var FATES = [
    g2('b1', 15, 2, 'Sao nặng gấp mười lăm lần Mặt Trời', 'A star fifteen times as heavy as the Sun', q('Lõi bị ép thành một quả cầu cỡ thành phố.', 'Its core is crushed to a ball the size of a city.')),
    g2('b2', 40, 0, 'Sao nặng gấp bốn mươi lần Mặt Trời', 'A star forty times as heavy as the Sun', q('Lõi nặng tới mức không gì đỡ nổi.', 'The core is so heavy that nothing can hold it up.')),
    g2('b3', 30, 0, 'Sao nặng gấp ba mươi lần Mặt Trời', 'A star thirty times as heavy as the Sun', q('Thường thì lõi sụp luôn không dừng.', 'Usually the core falls in without stopping.')),
    g2('b4', 1, 1, 'Mặt Trời của chúng ta', 'Our own Sun', q('Nó quá nhẹ để thành lỗ đen.', 'It is too light to become a black hole.')),
    g2('b5', 2, 1, 'Sao nặng gấp đôi Mặt Trời', 'A star twice as heavy as the Sun', q('Lõi còn lại nguội dần, cỡ bằng Trái Đất.', 'The leftover core cools slowly, about Earth’s size.')),
    g2('b6', 12, 2, 'Sao nặng gấp mười hai lần Mặt Trời', 'A star twelve times as heavy as the Sun', q('Nổ siêu tân tinh, để lại cái lõi cực đặc.', 'It explodes as a supernova and leaves a very dense core.'))
  ];
  var GAMES = [
    { id: 'throw', task: 'p11ld-t1', name: q('Có thoát được không', 'Will it get away'), rule: q('Rời Trái Đất kiểu này thì sao?', 'Leaving Earth like this, what happens?'), cases: THROWS },
    { id: 'fate', task: 'p11ld-t2', name: q('Sao chết thành gì', 'What does the star become'), rule: q('Hết nhiên liệu, sao này để lại gì?', 'Out of fuel, what does this star leave?'), cases: FATES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#0f172a"/>', n = found(c);
    if (!done) return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'throw') {
      s += '<circle cx="200" cy="164" r="52" fill="#3b82f6"/>';
      if (n === 0) return s + path('M200,104 Q230,50 350,34 M330,22 L352,34 L336,54', '#fde047', 8) + '</g>';
      if (n === 1) return s + path('M176,108 Q184,36 210,36 Q230,38 228,96 M214,84 L228,102 L240,82', '#fde047', 8) + '</g>';
      return s + '<circle cx="200" cy="164" r="84" fill="none" stroke="#fde047" stroke-width="8"/><circle cx="260" cy="105" r="11" fill="#fff"/></g>';
    }
    if (n === 0) return s + '<circle cx="200" cy="137" r="88" fill="#fb923c"/><circle cx="200" cy="137" r="54" fill="#020617"/></g>';
    if (n === 1) return s + '<circle cx="200" cy="137" r="46" fill="#f8fafc"/></g>';
    return s + '<circle cx="200" cy="137" r="16" fill="#a5f3fc"/>' + path('M200,108 V40 M200,166 V234', '#a5f3fc', 8) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-black-hole-w', '.p11ld .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11ld .wk-seg{flex-wrap:wrap}.p11ld .wk-seg button{min-height:46px;min-width:48px}.p11ld .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11ld'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THROWS: THROWS, FATES: FATES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-black-hole/escape', mount);
})(typeof window !== 'undefined' ? window : globalThis);
