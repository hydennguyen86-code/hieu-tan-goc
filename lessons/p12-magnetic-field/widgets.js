/* Widget for p12-magnetic-field: (1) attract, repel or neither; (2) field direction around a straight current.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (A|cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** push game: poles attract when unlike, wires attract when currents agree. grip game: field around a wire seen end-on. */
  function found(c) {
    if (c.game === 'push') { var k = c.a * c.b * (c.kind === 'wire' ? 1 : -1); return k > 0 ? 0 : k < 0 ? 1 : 2; }
    var d = field(c); return d[0] < 0 ? 0 : d[0] > 0 ? 2 : 1;
  }
  /* unit field in screen axes (y grows downwards); out = 1 when the current comes towards the reader */
  function field(c) { return [c.out * c.y || 0, -c.out * c.x || 0]; }
  var PUSH = [q('Hút nhau', 'They attract'), q('Đẩy nhau', 'They repel'), q('Không hút, không đẩy', 'Neither')];
  function push(id, kind, a, b, answer, ask, why) { return { id: id, game: 'push', kind: kind, a: a, b: b, opts: PUSH, answer: answer, ask: ask, why: why }; }
  var PUSHES = [
    push('a1', 'pole', 1, -1, 0, q('Đưa cực Bắc của một nam châm tới gần cực Nam của nam châm kia. Hai bên thế nào?', 'You bring the north pole of one magnet near the south pole of another. What do they do?'), q('Hai cực khác tên.', 'The poles are unlike.')),
    push('a2', 'pole', 1, 0, 2, q('Đưa cực Bắc của nam châm tới gần một lon nhôm đứng yên. Hai bên thế nào?', 'You hold the north pole of a magnet beside a still aluminium can. What do they do?'), q('Nam châm hút sắt, thép, nickel, cobalt; không hút nhôm.', 'Magnets pull iron, steel, nickel and cobalt, not aluminium.')),
    push('a3', 'wire', 1, 0, 2, q('Hai dây đồng song song, chỉ dây bên trái có dòng điện. Hai bên thế nào?', 'Two parallel copper wires; just the left one carries a current. What do they do?'), q('Dây không có dòng điện thì không có từ trường riêng.', 'A wire with no current has no field of its own.')),
    push('a4', 'pole', 1, 1, 1, q('Đưa cực Bắc của nam châm này tới gần cực Bắc của nam châm kia. Hai bên thế nào?', 'You bring the north pole of one magnet near the north pole of another. What do they do?'), q('Hai cực cùng tên.', 'The poles are alike.')),
    push('a5', 'wire', 1, -1, 1, q('Hai dây song song, dòng điện bên trái đi lên, bên phải đi xuống. Hai bên thế nào?', 'Two parallel wires: the left current goes up, the right one goes down. What do they do?'), q('Với dây điện thì ngược với cực nam châm: dòng ngược chiều thì xa nhau.', 'Wires are the reverse of poles: opposite currents part.')),
    push('a6', 'wire', 1, 1, 0, q('Hai dây song song, dòng điện cả hai bên cùng đi lên. Hai bên thế nào?', 'Two parallel wires, both with currents going up. What do they do?'), q('Dòng cùng chiều thì kéo nhau lại gần.', 'Currents that agree pull together.'))
  ];
  var GRIP = [q('Sang trái', 'To the left'), q('Xuống dưới', 'Downwards'), q('Sang phải', 'To the right')];
  function grip(id, out, x, y, answer, spot, why) { return { id: id, game: 'grip', out: out, x: x, y: y, opts: GRIP, answer: answer, ask: q('Con nhìn đầu dây điện. Dòng điện đi ' + (out > 0 ? 'về phía con' : 'ra xa con') + '. La bàn đặt ' + spot.vi + ' dây. Cực Bắc của kim chỉ hướng nào?', 'You look at a wire end-on. The current runs ' + (out > 0 ? 'towards you' : 'away from you') + '. A compass sits ' + spot.en + ' the wire. Which way does its north end point?'), why: why }; }
  var UP = q('phía trên', 'above'), DOWN = q('phía dưới', 'below'), LEFT = q('bên trái', 'to the left of'), RIGHT = q('bên phải', 'to the right of');
  var OUTWARD = q('Ngón cái chỉ về phía con, bốn ngón cuộn ngược chiều kim đồng hồ.', 'Thumb towards you: the fingers curl anticlockwise.'), INWARD = q('Ngón cái chỉ ra xa, bốn ngón cuộn cùng chiều kim đồng hồ.', 'Thumb away from you: the fingers curl clockwise.');
  var GRIPS = [
    grip('b1', 1, 0, 1, 2, DOWN, OUTWARD), grip('b2', 1, 0, -1, 0, UP, OUTWARD), grip('b3', -1, 0, 1, 0, DOWN, INWARD),
    grip('b4', 1, -1, 0, 1, LEFT, OUTWARD), grip('b5', -1, 1, 0, 1, RIGHT, INWARD), grip('b6', -1, 0, -1, 2, UP, INWARD)
  ];
  var GAMES = [
    { id: 'push', task: 'p12mf-t1', name: q('Hút hay đẩy', 'Pull or push'), rule: q('Cực từ: khác tên hút, cùng tên đẩy. Dây điện: dòng cùng chiều hút, ngược chiều đẩy.', 'Poles: unlike attract, like repel. Wires: currents that agree attract, opposite ones repel.'), cases: PUSHES },
    { id: 'grip', task: 'p12mf-t2', name: q('Nắm tay phải', 'Right-hand grip'), rule: q('Nắm tay phải quanh dây, ngón cái theo dòng điện. Bốn ngón chỉ chiều từ trường.', 'Grip the wire in your right hand, thumb along the current. Your fingers show the field.'), cases: GRIPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function arrow(x, y, dx, dy, len, c) { var ex = x + dx * len, ey = y + dy * len; return path('M' + x + ',' + y + ' L' + ex + ',' + ey + ' M' + (ex - dx * 14 - dy * 12) + ',' + (ey - dy * 14 - dx * 12) + ' L' + ex + ',' + ey + ' L' + (ex - dx * 14 + dy * 12) + ',' + (ey - dy * 14 + dx * 12), c, 7); }
  function half(x, w, name, c) { return rect(x, 104, w, 60, c) + big(x + w / 2, 143, name, '#fff', 28); }
  function thing(c, side) {
    var v = side < 0 ? c.a : c.b, x = 200 + side * 66;
    if (c.kind === 'wire') return path('M' + x + ',54 V220', v ? '#b45309' : '#94a3b8', 12) + (v ? arrow(x, 137 + v * 30, 0, -v, 60, '#fff') : '');
    if (!v) return rect(x - 26, 92, 52, 86, '#cbd5e1');
    var near = v > 0 ? 'N' : 'S', far = v > 0 ? 'S' : 'N', tone = { N: RED, S: '#2563eb' };
    return side < 0 ? half(38, 60, far, tone[far]) + half(98, 60, near, tone[near]) : half(242, 60, near, tone[near]) + half(302, 60, far, tone[far]);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'push') {
      s += thing(c, -1) + thing(c, 1); if (!done) return s + big(200, 148, '?', RED, 44);
      return s + '<g class="found" data-n="' + n + '">' + (n === 2 ? path('M186,134 H214', INK, 8) : n === 0 ? arrow(110, 246, 1, 0, 58, RED) + arrow(290, 246, -1, 0, 58, RED) : arrow(168, 246, -1, 0, 58, RED) + arrow(232, 246, 1, 0, 58, RED)) + '</g>';
    }
    var cx = 200 + c.x * 88, cy = 137 + c.y * 88, d = field(c);
    s += (done ? '<circle cx="200" cy="137" r="88" fill="none" stroke="#94a3b8" stroke-width="4"/>' : '') + ball(200, 137, 26, '#fbbf24') + (c.out > 0 ? '<circle cx="200" cy="137" r="8" fill="' + INK + '"/>' : path('M190,127 L210,147 M210,127 L190,147', INK, 6)) + ball(cx, cy, 36, '#fff');
    if (!done) return s + big(cx, cy + 12, '?', RED, 36);
    return s + '<g class="found" data-n="' + n + '">' + arrow(cx - d[0] * 24, cy - d[1] * 24, d[0], d[1], 48, RED) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-magnetic-field-w', '.p12mf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12mf .wk-seg{flex-wrap:wrap}.p12mf .wk-seg button{min-height:46px;min-width:48px}.p12mf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12mf'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PUSHES: PUSHES, GRIPS: GRIPS, field: field, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-magnetic-field/field-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
