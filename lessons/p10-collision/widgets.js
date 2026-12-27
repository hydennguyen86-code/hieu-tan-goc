/* Widget for p10-collision: (1) two carts hit and stick, (2) two carts at rest are pushed apart.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from found(): total momentum stays the same.
 * Frame copied from p10-momentum. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg·m\/s|N·m|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function speeds(keys) { return keys.map(function (n) { var d = dec(n); return q(d.vi + ' m/s', d.en + ' m/s'); }); }
  /** Cart A (mass a, velocity u) and cart B (mass b, velocity w) hit and stick. Right is positive. */
  function stick(id, a, u, b, w, keys, answer, ask, why) { return { id: id, game: 'stick', a: a, u: u, b: b, w: w, keys: keys, opts: speeds(keys), answer: answer, ask: ask, why: why }; }
  var STICKS = [
    stick('j1', 1, 4, 1, 0, [2, 4, 1], 0, q('Hai xe bằng nhau, xe B đứng yên. Dính nhau rồi chạy bao nhiêu?', 'Equal carts, B at rest. They stick. How fast do they go?'), q('Vẫn 4 kg·m/s ấy, nay chia cho 2 kg.', 'The same 4 kg·m/s, now shared by 2 kg.')),
    stick('j2', 1, 6, 2, 0, [6, 3, 2], 2, q('Xe B nặng gấp đôi xe A và đứng yên.', 'B has twice the mass of A and is at rest.'), q('6 kg·m/s chia cho 3 kg.', '6 kg·m/s shared by 3 kg.')),
    stick('j3', 3, 4, 1, 0, [4, 2, 3], 2, q('Lần này xe A nặng hơn.', 'This time A is heavier.'), q('12 kg·m/s chia cho 4 kg.', '12 kg·m/s shared by 4 kg.')),
    stick('j4', 2, 3, 2, -3, [3, 0, 6], 1, q('Hai xe lao thẳng vào nhau.', 'The carts run head-on.'), q('+6 và −6 cộng lại bằng 0.', '+6 and −6 add up to 0.')),
    stick('j5', 1, 6, 1, -2, [4, 2, 8], 1, q('Xe A nhanh hơn, hai xe ngược chiều.', 'A is faster, and they move opposite ways.'), q('+6 và −2 còn 4, chia cho 2 kg.', '+6 and −2 leave 4, shared by 2 kg.')),
    stick('j6', 1, 3, 3, -5, [-3, 3, -1], 0, q('Xe B vừa nặng vừa nhanh hơn. Dấu trừ là chạy sang trái.', 'B is heavier and faster. A minus sign means to the left.'), q('+3 và −15 còn −12, chia cho 4 kg.', '+3 and −15 leave −12, shared by 4 kg.'))
  ];
  /** Two carts at rest pushed apart by a spring: A (mass a) goes left at speed u. How fast does B (mass b) go right? */
  function split(id, a, u, b, keys, answer, ask, why) { return { id: id, game: 'split', a: a, u: u, b: b, keys: keys, opts: speeds(keys), answer: answer, ask: ask, why: why }; }
  var SPLITS = [
    split('k1', 2, 3, 2, [0, 6, 3], 2, q('Lò xo bung, đẩy hai xe bằng nhau ra hai phía. Xe B chạy bao nhiêu?', 'A spring pushes two equal carts apart. How fast does B go?'), q('Tổng phải vẫn bằng 0, nên hai bên cân nhau.', 'The total must stay 0, so the two sides balance.')),
    split('k2', 4, 1, 1, [4, 1, 0.25], 0, q('Xe A nặng gấp bốn xe B.', 'A has four times the mass of B.'), q('4 × 1 = 1 × 4. Nhẹ hơn bốn lần thì nhanh gấp bốn.', '4 × 1 = 1 × 4. Four times lighter, four times faster.')),
    split('k3', 1, 8, 8, [1, 8, 64], 0, q('Xe B nặng gấp tám xe A.', 'B has eight times the mass of A.'), q('8 kg·m/s chia cho 8 kg.', '8 kg·m/s shared by 8 kg.')),
    split('k4', 3, 2, 2, [2, 3, 6], 1, q('Xe A nặng hơn một chút.', 'A is a little heavier.'), q('6 kg·m/s chia cho 2 kg.', '6 kg·m/s shared by 2 kg.')),
    split('k5', 6, 2, 3, [12, 4, 1], 1, q('Xe A nặng gấp đôi xe B.', 'A has twice the mass of B.'), q('Nhẹ bằng nửa thì nhanh gấp đôi: 12 : 3.', 'Half the mass, twice the speed: 12 : 3.')),
    split('k6', 5, 3, 10, [3, 6, 1.5], 2, q('Xe B nặng gấp đôi xe A.', 'B has twice the mass of A.'), q('15 kg·m/s chia cho 10 kg.', '15 kg·m/s shared by 10 kg.'))
  ];
  var GAMES = [
    { id: 'stick', task: 'p10cl-t1', name: q('Đâm rồi dính', 'Hit and stick'), rule: q('Đường trơn. Sang phải là chiều dương.', 'The track is smooth. To the right is positive.'), cases: STICKS },
    { id: 'split', task: 'p10cl-t2', name: q('Đẩy nhau ra', 'Push apart'), rule: q('Đường trơn. Lúc đầu cả hai đứng yên.', 'The track is smooth. Both start at rest.'), cases: SPLITS }
  ];
  var NEED = 4;

  function found(c) { return c.game === 'stick' ? Math.round((c.a * c.u + c.b * c.w) / (c.a + c.b) * 100) / 100 : Math.round(c.a * c.u / c.b * 100) / 100; }
  function wide(m) { return 30 + m * 4; }
  /** A cart on a road at height y: body size follows mass m, arrow follows velocity v. */
  function cart(x, y, m, v, fill) {
    var w = wide(m), h = 16 + m * 3, g = v > 0 ? 1 : -1;
    return '<rect x="' + r1(x - w / 2) + '" y="' + (y - 12 - h) + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (fill || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x - w / 3, y - 8, 8, INK) + dot(x + w / 3, y - 8, 8, INK) + (v ? KL.svg.arrow(r1(x + g * (w / 2 + 6)), y - 20, r1(x + g * (w / 2 + 14) + v * 7), y - 20, GREEN, 6) : '');
  }
  /** Two carts touching at x = mid, moving together at v. */
  function pair(mid, y, a, b, v) { return cart(mid - wide(a) / 2, y, a, v < 0 ? v : 0) + cart(mid + wide(b) / 2, y, b, v > 0 ? v : 0, '#93c5fd'); }
  function draw(c, done) {
    var n = found(c), s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' + path('M20,110 H380 M20,232 H380', '#64748b', 4) + lab(48, 36, 'trước', 'before') + lab(44, 166, 'sau', 'after');
    if (c.game === 'stick') {
      s += cart(140, 110, c.a, c.u) + cart(300, 110, c.b, c.w, '#93c5fd') + num(140, 46, Math.abs(c.u), 'm/s', GREEN) + num(300, 46, Math.abs(c.w), 'm/s', GREEN) + num(140, 138, c.a, 'kg') + num(300, 138, c.b, 'kg');
      return s + pair(200, 232, c.a, c.b, done ? n : 0) + (done ? '<g class="found" data-n="' + n + '">' + num(200, 172, n, 'm/s', RED) + '</g>' : same(200, 172, '?', RED));
    }
    s += pair(200, 110, c.a, c.b, 0) + lab(332, 50, 'đứng yên', 'at rest', GREEN) + num(150, 138, c.a, 'kg') + num(250, 138, c.b, 'kg');
    s += cart(136, 232, c.a, -c.u) + num(136, 172, c.u, 'm/s', GREEN) + cart(250, 232, c.b, done ? n : 0, '#93c5fd');
    return s + (done ? '<g class="found" data-n="' + n + '">' + num(342, 172, n, 'm/s', RED) + '</g>' : same(342, 172, '?', RED));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-collision-w', '.p10cl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10cl .wk-seg{flex-wrap:wrap}.p10cl .wk-seg button{min-height:46px;min-width:48px}.p10cl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10cl'), redraw = [];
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

  mount.model = { marks: marks, STICKS: STICKS, SPLITS: SPLITS, GAMES: GAMES, NEED: NEED, found: found, cart: cart, pair: pair, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-collision/cart-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
