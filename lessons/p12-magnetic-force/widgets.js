/* Widget for p12-magnetic-force: (1) direction of the force on a level wire; (2) size from F = BIL sin.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (T|A|cm|°|N|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** push game: direction of I x B for a level wire. size game: F = B I L sin(angle), in newtons. */
  var SIZES = [1, 2, 3];
  /* right-handed axes: x to the right, y up the page, z out of the page towards the reader */
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function force(c) { return c.b * c.i * c.cm / 100 * Math.sin(c.deg * Math.PI / 180); }
  function found(c) {
    if (c.game === 'push') { var up = cross(c.i, c.b)[1]; return up > 0 ? 0 : up < 0 ? 2 : 1; }
    return SIZES.indexOf(Math.round(force(c) * 1000) / 1000);
  }
  var PUSH = [q('Đẩy lên', 'Pushed up'), q('Không có lực', 'No force'), q('Đẩy xuống', 'Pushed down')];
  var WAY = { '1': q('sang phải', 'to the right'), '-1': q('sang trái', 'to the left') };
  function push(id, ix, b, answer, why) {
    var f = b[2] ? (b[2] < 0 ? q('đi vào trong trang giấy, ra xa con', 'points into the page, away from you') : q('đi từ trang giấy ra, về phía con', 'points out of the page, towards you')) : q('hướng sang phải', 'points to the right');
    return { id: id, game: 'push', i: [ix, 0, 0], b: b, opts: PUSH, answer: answer, ask: q('Dây nằm ngang, dòng điện chạy ' + WAY[ix].vi + '. Từ trường ' + f.vi + '. Lực từ lên dây thế nào?', 'A level wire carries current ' + WAY[ix].en + '. The field ' + f.en + '. What is the magnetic force on it?'), why: why };
  }
  var PUSHES = [
    push('a1', 1, [0, 0, -1], 0, q('Lòng bàn tay trái hướng về phía con, ngón cái chỉ lên.', 'Left palm facing you, the thumb points up.')),
    push('a2', -1, [0, 0, -1], 2, q('Đổi chiều dòng điện thì lực đổi chiều.', 'Reverse the current and the force reverses.')),
    push('a3', 1, [0, 0, 1], 2, q('Đổi chiều từ trường thì lực cũng đổi chiều.', 'Reverse the field and the force reverses too.')),
    push('a4', 1, [1, 0, 0], 1, q('Dòng điện chạy dọc theo từ trường.', 'The current runs along the field.')),
    push('a5', -1, [1, 0, 0], 1, q('Ngược chiều nhưng vẫn nằm dọc theo từ trường.', 'Opposite, yet still along the field.')),
    push('a6', -1, [0, 0, 1], 0, q('Đổi cả hai thì lực trở về chiều ban đầu.', 'Reverse both and the force is back as it was.'))
  ];
  var SIZE = [q('1 N', '1 N'), q('2 N', '2 N'), q('3 N', '3 N')];
  function size(id, b, i, cm, deg, answer, why) { return { id: id, game: 'size', b: b, i: i, cm: cm, deg: deg, opts: SIZE, answer: answer, ask: q('Từ trường ' + b + ' T, dòng điện ' + i + ' A, dây dài ' + cm + ' cm, góc giữa dây và từ trường là ' + deg + '°. Lực từ bao nhiêu?', 'Field ' + b + ' T, current ' + i + ' A, wire ' + cm + ' cm long, angle between wire and field ' + deg + '°. How big is the force?'), why: why }; }
  var SIZECASES = [
    size('b1', 1, 6, 50, 90, 2, q('Nửa mét dây, dòng 6 A.', 'Half a metre of wire at 6 A.')),
    size('b2', 1, 5, 20, 90, 0, q('Một phần năm mét, dòng 5 A.', 'A fifth of a metre at 5 A.')),
    size('b3', 2, 2, 50, 30, 0, q('Nằm chéo 30° thì chỉ còn một nửa.', 'Slanted at 30°, just half is left.')),
    size('b4', 2, 2, 50, 90, 1, q('Vuông góc nên được trọn lực.', 'At right angles you get the full force.')),
    size('b5', 2, 8, 25, 30, 1, q('Một phần tư mét, rồi lấy một nửa vì nằm chéo.', 'A quarter of a metre, then half for the slant.')),
    size('b6', 2, 15, 10, 90, 2, q('Dây ngắn nhưng dòng lớn.', 'A short wire, but a large current.'))
  ];
  var GAMES = [
    { id: 'push', task: 'p12mg-t1', name: q('Bàn tay trái', 'Left hand'), rule: q('Tay trái: từ trường xuyên vào lòng bàn tay, bốn ngón theo dòng điện, ngón cái là lực.', 'Left hand: the field enters the palm, four fingers follow the current, the thumb is the force.'), cases: PUSHES },
    { id: 'size', task: 'p12mg-t2', name: q('Lực lớn cỡ nào', 'How big a force'), rule: q('F = B × I × L (mét). Dây chéo 30° thì lấy một nửa.', 'F = B × I × L (metres). For a 30° slant, take half.'), cases: SIZECASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function arrow(x, y, dx, dy, len, c, w) { var ex = x + dx * len, ey = y + dy * len; return path('M' + x + ',' + y + ' L' + ex + ',' + ey + ' M' + (ex - dx * 14 - dy * 12) + ',' + (ey - dy * 14 - dx * 12) + ' L' + ex + ',' + ey + ' L' + (ex - dx * 14 + dy * 12) + ',' + (ey - dy * 14 + dx * 12), c, w || 7); }
  function mark(x, y, out) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fff" stroke="#0f766e" stroke-width="4"/>' + (out ? '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#0f766e"/>' : path('M' + (x - 5) + ',' + (y - 5) + ' L' + (x + 5) + ',' + (y + 5) + ' M' + (x + 5) + ',' + (y - 5) + ' L' + (x - 5) + ',' + (y + 5), '#0f766e', 4)); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), isPush = c.game === 'push', z = isPush && c.b[2];
    if (z) [60, 340].forEach(function (x) { [70, 204].forEach(function (y) { s += mark(x, y, z > 0); }); });
    else s += arrow(36, 60, 1, 0, 320, '#0f766e', 5) + arrow(36, 214, 1, 0, 320, '#0f766e', 5);
    var a = isPush ? 0 : c.deg * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), w = 62;
    s += path('M' + (200 - ux * w) + ',' + (137 - uy * w) + ' L' + (200 + ux * w) + ',' + (137 + uy * w), '#b45309', 14);
    if (isPush) s += arrow(200 - 30 * c.i[0], 137, c.i[0], 0, 60, '#fff', 5);
    if (!done) return s + big(isPush ? 200 : 312, isPush ? 104 : 148, '?', RED, 44);
    s += '<g class="found" data-n="' + n + '">';
    if (isPush) s += n === 1 ? big(200, 108, '0', RED, 40) : arrow(200, n ? 152 : 122, 0, n ? 1 : -1, 48, RED);
    else s += big(312, 148, SIZES[n] + ' N', RED, 40);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-magnetic-force-w', '.p12mg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12mg .wk-seg{flex-wrap:wrap}.p12mg .wk-seg button{min-height:46px;min-width:48px}.p12mg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12mg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PUSHES: PUSHES, SIZECASES: SIZECASES, SIZES: SIZES, force: force, cross: cross, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-magnetic-force/force-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
