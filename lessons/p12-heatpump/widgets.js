/* Widget for p12-heatpump: (1) heat taken in or given out at each part; (2) what happens to the room.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** part game: q = heat taken in (+1), given out (-1) or neither (0). room game: e = change in the room's heat after a while: +1 warmer, 0 same, -1 cooler. */
  function found(c) { return c.game === 'part' ? (c.q > 0 ? 0 : c.q < 0 ? 1 : 2) : (c.e < 0 ? 0 : c.e > 0 ? 1 : 2); }
  var PART = [q('Hút nhiệt vào', 'Takes heat in'), q('Nhả nhiệt ra', 'Gives heat out'), q('Hầu như không', 'Hardly either')];
  function g1(id, d, answer, vi, e, why) { return { id: id, game: 'part', q: d, opts: PART, answer: answer, ask: q(vi, e), why: why }; }
  var PARTS = [
    g1('a1', 1, 0, 'Dàn ống trong phòng, chất lỏng đang bay hơi', 'The indoor coil, where liquid is evaporating', q('Bay hơi thì phải lấy nhiệt của phòng.', 'To evaporate it must take heat from the room.')),
    g1('a2', 0, 2, 'Chỗ hẹp, chất lỏng phun qua rồi nở ra', 'The narrow gap where liquid sprays through and expands', q('Quá nhanh, nhiệt không kịp ra vào. Nó tự lạnh đi.', 'Too quick for heat to pass. It cools by itself.')),
    g1('a3', 0, 2, 'Ống đồng bọc xốp nối trong nhà với ngoài trời', 'The foam-wrapped copper pipe between indoors and out', q('Lớp xốp giữ cho nhiệt khỏi lọt dọc đường.', 'The foam keeps heat from leaking on the way.')),
    g1('a4', -1, 1, 'Dàn ống ngoài trời, hơi đang ngưng tụ', 'The outdoor coil, where gas is condensing', q('Ngưng tụ thì trả nhiệt ra ngoài trời.', 'Condensing gives the heat to the outdoors.')),
    g1('a5', -1, 1, 'Hai bên hông tủ lạnh, sờ thấy ấm', 'The warm sides of a fridge', q('Ống nóng của tủ thường giấu trong vách.', 'The hot pipes are often hidden in the walls.')),
    g1('a6', 1, 0, 'Vách lạnh trong ngăn đá', 'The cold wall inside a freezer', q('Nhiệt của đồ ăn chui vào chất trong ống.', 'Heat from the food goes into the fluid in the pipe.'))
  ];
  var ROOM = [q('Phòng mát đi', 'The room cools'), q('Phòng nóng lên', 'The room warms'), q('Gần như không đổi', 'Hardly any change')];
  function g2(id, d, answer, vi, e, why) { return { id: id, game: 'room', e: d, opts: ROOM, answer: answer, ask: q(vi, e), why: why }; }
  var ROOMS = [
    g2('b1', 0, 2, 'Hé cửa tủ lạnh vài giây rồi đóng lại', 'Opening the fridge for a few seconds, then closing it', q('Chút khí lạnh thoát ra quá ít so với cả phòng.', 'The little cold air that escapes is too small for a whole room.')),
    g2('b2', -1, 0, 'Bật máy lạnh, cục nóng đặt ngoài trời', 'Running an air conditioner with its hot unit outdoors', q('Nhiệt bị chở ra khỏi phòng.', 'Heat is carried out of the room.')),
    g2('b3', -1, 0, 'Đặt một tảng nước đá lớn giữa phòng kín', 'Standing a big block of ice in a closed room', q('Đá tan thì lấy nhiệt của không khí.', 'Melting ice takes heat from the air.')),
    g2('b4', 1, 1, 'Để quạt chạy cả ngày trong phòng kín, không ai ở nhà', 'A fan left on all day in a closed room with nobody home', q('Điện biến hết thành nhiệt. Quạt chỉ làm mát người.', 'All its electricity ends as heat. A fan cools people, not rooms.')),
    g2('b5', 1, 1, 'Đặt cả cục nóng của máy lạnh vào trong phòng', 'Putting the air conditioner’s hot unit in the room too', q('Nhiệt chở ra rồi lại đổ về, thêm phần điện.', 'Heat goes out and comes straight back, plus the electricity.')),
    g2('b6', 0, 2, 'Dời cái bàn từ góc này sang góc kia', 'Moving a table from one corner to another', q('Không có nhiệt nào vào hay ra đáng kể.', 'No real heat goes in or out.'))
  ];
  var GAMES = [
    { id: 'part', task: 'p12bn-t1', name: q('Chỗ này hút hay nhả nhiệt', 'Heat in or heat out'), rule: q('Chất chạy trong ống ở chỗ này làm gì?', 'What does the fluid in the pipe do here?'), cases: PARTS },
    { id: 'room', task: 'p12bn-t2', name: q('Phòng sẽ ra sao', 'What happens to the room'), rule: q('Vài giờ sau, cả phòng thế nào?', 'Some hours later, how is the room as a whole?'), cases: ROOMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), k;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'part') {
      s += '<rect x="60" y="112" width="280" height="50" rx="25" fill="' + (n === 0 ? '#bfdbfe' : n === 1 ? '#fecaca' : '#e2e8f0') + '"/>' + path('M60,112 H340 M60,162 H340', INK, 5);
      if (n === 0) return s + path('M120,38 V96 M104,80 L120,98 L136,80 M200,38 V96 M184,80 L200,98 L216,80 M280,38 V96 M264,80 L280,98 L296,80', RED, 8) + '</g>';
      if (n === 1) return s + path('M120,98 V40 M104,56 L120,38 L136,56 M200,98 V40 M184,56 L200,38 L216,56 M280,98 V40 M264,56 L280,38 L296,56', RED, 8) + '</g>';
      return s + path('M110,137 H290 M272,121 L292,137 L272,153', '#475569', 8) + '</g>';
    }
    k = [60, 160, 110][n];
    return s + '<rect x="176" y="30" width="48" height="186" rx="24" fill="#fff" stroke="' + INK + '" stroke-width="5"/><rect x="190" y="' + (210 - k) + '" width="20" height="' + k + '" fill="' + [BLUE, RED, '#64748b'][n] + '"/><circle cx="200" cy="224" r="32" fill="' + [BLUE, RED, '#64748b'][n] + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-heatpump-w', '.p12bn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12bn .wk-seg{flex-wrap:wrap}.p12bn .wk-seg button{min-height:46px;min-width:48px}.p12bn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12bn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PARTS: PARTS, ROOMS: ROOMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-heatpump/carry-heat', mount);
})(typeof window !== 'undefined' ? window : globalThis);
