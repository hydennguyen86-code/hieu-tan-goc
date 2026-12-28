/* Widget for p11-oneway: (1) what you see in half-coated glass; (2) light difference, ordinary mirror, or frosted glass.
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
  /** see game: k = 0 the other side, 1 yourself, 2 both mixed. trick game: w = 0 light difference, 1 ordinary mirror, 2 frosted. */
  function found(c) { return c.game === 'see' ? c.k : c.w; }
  var VIEWS = [q('Phía bên kia', 'The other side'), q('Chính mình', 'Yourself'), q('Lẫn cả hai', 'Both, mixed together')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'see', k: k, opts: VIEWS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Con đứng trong phòng tối, nhìn sang phòng sáng', 'You stand in the dark room and look into the bright one', q('Bên kia gửi sang nhiều ánh sáng hơn.', 'The other side sends more light.')),
    g1('a2', 2, 2, 'Hai phòng bật đèn sáng như nhau', 'Both rooms are lit equally', q('Hai hình chồng lên nhau.', 'Two pictures lie on top of each other.')),
    g1('a3', 2, 2, 'Chạng vạng, trong nhà với ngoài sân sáng gần bằng nhau', 'At dusk, indoors and outdoors are about equally bright', q('Con thấy sân, và thấy cả bóng mình.', 'You see the yard and your own reflection.')),
    g1('a4', 1, 1, 'Ban đêm, trong nhà bật đèn, con nhìn ra cửa sổ tối', 'At night, lamp on indoors, you look at the dark window', q('Ngoài kia gửi vào rất ít ánh sáng.', 'Very little light comes from outside.')),
    g1('a5', 1, 1, 'Con đứng trong phòng sáng, phòng kia tắt đèn', 'You stand in the bright room; the other is unlit', q('Ánh sáng dội lại từ chính con là nhiều nhất.', 'Most of the light is your own coming back.')),
    g1('a6', 0, 0, 'Trưa nắng, con đứng trong nhà mờ tối nhìn ra đường', 'A sunny noon; you look out from a dim room', q('Ngoài đường sáng hơn trong nhà rất nhiều.', 'The street is far brighter than the room.'))
  ];
  var TRICKS = [q('Bên sáng bên tối', 'One side bright, one dark'), q('Gương thường', 'Ordinary mirror'), q('Kính mờ', 'Frosted glass')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'trick', w: w, opts: TRICKS, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g2('b1', 2, 2, 'Cửa kính nhám của phòng tắm', 'The rough glass door of a bathroom', q('Mặt nhám làm ánh sáng toả lung tung.', 'The rough face scatters light every way.')),
    g2('b2', 0, 0, 'Kính mát tráng bạc: người ngoài không thấy mắt con', 'Mirrored sunglasses: others cannot see your eyes', q('Sau tròng kính là chỗ tối.', 'It is dark behind the lenses.')),
    g2('b3', 0, 0, 'Rèm voan: ban ngày trong nhà thấy đường, ngoài đường không thấy vào', 'A thin curtain: by day you see the street, the street does not see you', q('Vải thưa cũng làm được, không cần kim loại.', 'Thin cloth does it too, with no metal.')),
    g2('b4', 1, 1, 'Gương soi trên bồn rửa mặt', 'The mirror over a washbasin', q('Lớp bạc dày, sau lưng còn sơn kín.', 'Thick silver with paint behind it.')),
    g2('b5', 1, 1, 'Gương chiếu hậu của xe máy', 'A motorbike’s rear-view mirror', q('Đứng phía sau thì không nhìn xuyên được.', 'You cannot see through it from behind.')),
    g2('b6', 2, 2, 'Dải dán đục trên vách kính phòng họp', 'The cloudy strip on a meeting-room wall', q('Sáng vẫn vào, chỉ có hình là nhoè.', 'Light gets in, but the picture is blurred.'))
  ];
  var GAMES = [
    { id: 'see', task: 'p11ow-t1', name: q('Con thấy gì', 'What do you see'), rule: q('Nhìn vào tấm kính, con thấy rõ nhất cái gì?', 'Looking at the glass, what stands out?'), cases: THINGS },
    { id: 'trick', task: 'p11ow-t2', name: q('Đây là mẹo nào', 'Which trick is it'), rule: q('Vì sao không nhìn thấu được?', 'Why can people not see through?'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function man(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="26" fill="' + c + '" stroke="' + INK + '" stroke-width="7"/>' + path('M' + (x - 38) + ',' + (y + 92) + ' V' + (y + 72) + ' Q' + (x - 38) + ',' + (y + 38) + ' ' + x + ',' + (y + 38) + ' Q' + (x + 38) + ',' + (y + 38) + ' ' + (x + 38) + ',' + (y + 72) + ' V' + (y + 92), INK, 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'see') {
      s += '<rect x="90" y="24" width="220" height="226" rx="8" fill="' + ['#fef9c3', '#e2e8f0', '#f1f5f9'][n] + '" stroke="' + INK + '" stroke-width="9"/>';
      if (n === 0) return s + '<rect x="130" y="110" width="140" height="110" fill="#fdba74" stroke="' + INK + '" stroke-width="7"/>' + path('M114,114 L200,52 L286,114', INK, 9) + '</g>';
      if (n === 1) return s + man(200, 104, '#fcd9b6') + '</g>';
      return s + '<rect x="150" y="124" width="120" height="96" fill="#fed7aa" stroke="#94a3b8" stroke-width="6"/>' + path('M138,126 L210,70 L282,126', '#94a3b8', 7) + man(160, 116, '#fcd9b6') + '</g>';
    }
    if (n === 0) return s + '<rect x="30" y="40" width="160" height="194" fill="#fde047"/><rect x="210" y="40" width="160" height="194" fill="#1e293b"/>' + path('M200,30 V244', BLUE, 12) + '</g>';
    if (n === 1) return s + '<rect x="176" y="40" width="20" height="194" fill="#cbd5e1" stroke="' + INK + '" stroke-width="6"/><rect x="200" y="40" width="24" height="194" fill="' + INK + '"/>' + path('M50,70 L164,136 L50,202 M66,178 L48,204 L80,206', ORANGE, 11) + '</g>';
    return s + path('M200,36 L186,60 L212,84 L186,108 L212,132 L186,156 L212,180 L186,204 L200,238', '#94a3b8', 14) + path('M40,136 H168 M226,130 L340,60 M230,136 H356 M226,142 L340,212', ORANGE, 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-oneway-w', '.p11ow .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11ow .wk-seg{flex-wrap:wrap}.p11ow .wk-seg button{min-height:46px;min-width:48px}.p11ow .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11ow'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, PLACES: PLACES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-oneway/glass-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
