/* Widget for c12-chocolate: (1) hard, soft or melted; (2) what a white layer is.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** warm game: t = temperature of the place, m = melting point. white game: k = what the white layer is. */
  function found(c) { return c.game === 'warm' ? (c.t > c.m ? 2 : c.t > c.m - 8 ? 1 : 0) : c.k; }
  var WARM = [q('Vẫn cứng', 'Stays hard'), q('Mềm ra', 'Goes soft'), q('Chảy lỏng', 'Melts')];
  function g1(id, t, m, answer, vi, e, why) { return { id: id, game: 'warm', t: t, m: m, opts: WARM, answer: answer, ask: q(vi, e), why: why }; }
  var WARMS = [
    g1('a1', 24, 34, 0, 'Sô-cô-la trong phòng máy lạnh', 'Chocolate in an air-conditioned room', q('Còn xa mới tới chỗ bơ ca cao chảy.', 'Far below where cocoa butter melts.')),
    g1('a2', 55, 34, 2, 'Sô-cô-la trong xe đậu ngoài nắng', 'Chocolate in a car parked in the sun', q('Trong xe nóng hơn ngoài trời rất nhiều.', 'A parked car gets far hotter than the air outside.')),
    g1('a3', 120, 35, 2, 'Bơ sữa trên chảo nóng', 'Butter in a hot pan', q('Bơ là chất béo, chảy rất sớm.', 'Butter is a fat and melts early.')),
    g1('a4', 33, 34, 1, 'Sô-cô-la để trên bàn trưa hè', 'Chocolate on a table at a summer noon', q('Gần tới chỗ chảy nên đã nhũn.', 'Close to melting, so it is already limp.')),
    g1('a5', 33, 38, 1, 'Hũ mỡ heo trong bếp trưa hè', 'A jar of lard in a summer kitchen', q('Mỡ heo có nhiều loại phân tử nên nhũn dần.', 'Lard is a mix of molecules, so it softens bit by bit.')),
    g1('a6', 33, 58, 0, 'Cây nến trên bàn trưa hè', 'A candle on a table at a summer noon', q('Sáp nến chảy ở nhiệt độ cao hơn nhiều.', 'Candle wax melts at a much higher temperature.'))
  ];
  var WHITE = [q('Bơ ca cao trồi lên', 'Cocoa butter coming up'), q('Đường kết lại', 'Sugar settling'), q('Có thể là mốc', 'Possibly mould')];
  function g2(id, k, answer, vi, e, why) { return { id: id, game: 'white', k: k, opts: WHITE, answer: answer, ask: q(vi, e), why: why }; }
  var WHITES = [
    g2('b1', 2, 2, 'Đốm có lông tơ trên viên kẹo nhân trái cây', 'Fuzzy spots on a fruit-filled sweet', q('Nhân ẩm nuôi được mốc. Bỏ đi.', 'A moist filling can feed mould. Throw it out.')),
    g2('b2', 0, 0, 'Kẹo chảy ngoài nắng rồi đông lại, có vệt trắng', 'Melted in the sun, set again, pale streaks', q('Bơ ca cao đông lại lộn xộn.', 'The cocoa butter set untidily.')),
    g2('b3', 0, 0, 'Lớp mờ trắng, ngón tay ấm chà vào thì tan', 'A pale film that melts under a warm finger', q('Tan nhờ hơi ấm thì là chất béo.', 'If warmth melts it, it is fat.')),
    g2('b4', 1, 1, 'Lấy từ tủ lạnh, đọng nước, khô lại thì ráp', 'Out of the fridge, wet with dew, then dry and gritty', q('Nước hoà tan đường, bay đi thì để lại hạt.', 'Water dissolved the sugar, then left grains behind.')),
    g2('b5', 1, 1, 'Lớp trắng ráp, chấm nước thì tan', 'A gritty white layer that dissolves in a drop of water', q('Tan trong nước thì là đường.', 'If water dissolves it, it is sugar.')),
    g2('b6', 2, 2, 'Bánh sô-cô-la ẩm có đốm xù, mùi lạ', 'A moist chocolate cake with furry spots and an odd smell', q('Xù và có mùi lạ thì đừng nếm.', 'Furry and smelly: do not taste it.'))
  ];
  var GAMES = [
    { id: 'warm', task: 'c12cc-t1', name: q('Cứng, mềm hay chảy', 'Hard, soft or melted'), rule: q('Để ở đây thì thứ này ra sao?', 'Left here, what happens to it?'), cases: WARMS },
    { id: 'white', task: 'c12cc-t2', name: q('Lớp trắng là gì', 'What is the white layer'), rule: q('Lớp trắng này là gì?', 'What is this white layer?'), cases: WHITES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, w;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'warm') {
      s += '<rect x="60" y="216" width="280" height="14" rx="6" fill="#94a3b8"/>';
      if (n === 0) return s + '<rect x="120" y="96" width="160" height="120" rx="6" fill="#78350f"/>' + path('M200,96 V216 M120,156 H280', '#451a03', 5) + '</g>';
      if (n === 1) return s + '<path d="M112,216 Q108,130 150,124 Q200,112 250,124 Q292,130 288,216 Z" fill="#78350f"/></g>';
      return s + '<path d="M76,216 Q84,188 140,190 Q200,176 262,190 Q316,190 324,216 Z" fill="#78350f"/></g>';
    }
    s += '<rect x="80" y="70" width="240" height="140" rx="14" fill="#78350f"/>';
    if (n === 0) return s + path('M110,110 Q150,86 190,112 Q230,136 290,104 M110,170 Q160,142 210,172 Q250,190 290,162', '#e7e5e4', 10) + '</g>';
    for (i = 0; i < 12; i++) { w = 112 + (i % 6) * 35; if (n === 1) s += '<rect x="' + (w - 5) + '" y="' + (i < 6 ? 105 : 160) + '" width="12" height="12" fill="#fff"/>'; }
    if (n === 1) return s + '</g>';
    return s + '<circle cx="150" cy="130" r="22" fill="#86efac"/><circle cx="240" cy="154" r="26" fill="#86efac"/>' + path('M150,108 V94 M128,130 H114 M172,130 H186 M240,128 V112 M214,154 H200 M266,154 H282', '#86efac', 5) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-chocolate-w', '.c12cc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12cc .wk-seg{flex-wrap:wrap}.c12cc .wk-seg button{min-height:46px;min-width:48px}.c12cc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12cc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WARMS: WARMS, WHITES: WHITES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-chocolate/crystals', mount);
})(typeof window !== 'undefined' ? window : globalThis);
