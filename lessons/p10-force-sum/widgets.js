/* Widget for p10-force-sum: (1) how strong is the total of two forces, (2) which third force keeps a ring still.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from the force vectors and
 * the arrows are drawn from the same vectors. Frame copied from p10-projectile. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function dec(n) { return { vi: String(n).replace('.', ','), en: String(n) }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  /** The total of forces written as [sideways, up] in newtons. */
  function total(list) { return list.reduce(function (a, f) { return [a[0] + f[0], a[1] + f[1]]; }, [0, 0]); }
  function size(f) { return Math.sqrt(f[0] * f[0] + f[1] * f[1]); }
  function polar(n, deg) { var a = deg * Math.PI / 180; return [n * Math.cos(a), n * Math.sin(a)]; }
  /** One force drawn as an arrow from (x, y), k px for 1 N. */
  function pull(x, y, f, k, color, w) { return KL.svg.arrow(r1(x), r1(y), r1(x + f[0] * k), r1(y - f[1] * k), color, w || 6); }
  function add(id, n1, d1, n2, d2, keys, answer, ask, why) { return { id: id, game: 'add', a: [n1, d1], b: [n2, d2], keys: keys, opts: keys.map(function (n) { return q(n + ' N', n + ' N'); }), answer: answer, ask: ask, why: why }; }
  var ADD = [
    add('j1', 3, 0, 5, 0, [8, 2, 4], 0, q('Hai lực 3 N và 5 N cùng kéo sang phải.', 'Forces of 3 N and 5 N both pull to the right.'), q('Cùng hướng thì cộng thẳng.', 'Same direction, so just add.')),
    add('j2', 9, 0, 5, 180, [14, 5, 4], 2, q('Lực 9 N kéo sang phải, lực 5 N kéo sang trái.', '9 N pulls right and 5 N pulls left.'), q('Ngược hướng thì lấy hiệu. Lực lớn hơn thắng.', 'Opposite directions, so subtract. The larger force wins.')),
    add('j3', 4, 0, 3, 90, [7, 1, 5], 2, q('Lực 4 N sang phải, lực 3 N lên trên. Hai lực vuông góc.', '4 N to the right and 3 N upwards, at right angles.'), q('Hợp lực là đường chéo hình chữ nhật: 4² + 3² = 5².', 'The total is the diagonal of the rectangle: 4² + 3² = 5².')),
    add('j4', 6, 30, 6, 150, [12, 6, 0], 1, q('Hai lực 6 N hợp nhau góc 120°.', 'Two forces of 6 N at an angle of 120°.'), q('Hình bình hành này gồm hai tam giác đều, nên đường chéo dài bằng cạnh.', 'This parallelogram is two equilateral triangles, so the diagonal equals a side.')),
    add('j5', 8, 0, 6, 90, [14, 10, 2], 1, q('Lực 8 N sang phải, lực 6 N lên trên.', '8 N to the right and 6 N upwards.'), q('8² + 6² = 10². Chéo nhau nên không cộng thẳng được.', '8² + 6² = 10². They cross, so plain adding fails.')),
    add('j6', 7, 0, 7, 180, [0, 14, 7], 0, q('Hai lực 7 N kéo về hai phía ngược nhau.', 'Two forces of 7 N pull in opposite directions.'), q('Hai lực triệt tiêu nhau. Vòng đứng yên.', 'They cancel out. The ring stays still.'))
  ];
  var LETTERS = [q('Lực A', 'Force A'), q('Lực B', 'Force B'), q('Lực C', 'Force C')];
  function hold(id, f, keys, answer, ask, why) { return { id: id, game: 'hold', f: f, keys: keys, opts: LETTERS, answer: answer, ask: ask, why: why }; }
  var HOLD = [
    hold('k1', [[5, 0]], [[0, 5], [-3, 0], [-5, 0]], 2, q('Mới có một lực kéo vòng sang phải.', 'So far one force pulls the ring to the right.'), q('Lực giữ phải ngược hướng và mạnh bằng lực kia.', 'The holding force must be opposite and just as strong.')),
    hold('k2', [[3, 0], [0, 4]], [[-3, -4], [3, 4], [-4, -3]], 0, q('Một lực sang phải, một lực lên trên.', 'One force pulls right, one pulls up.'), q('Hợp của hai lực chếch lên bên phải. Lực A ngược hẳn với nó.', 'Their total points up and right. Force A is exactly opposite.')),
    hold('k3', [[-4, 2], [4, 2]], [[0, -4], [0, 4], [0, -2]], 0, q('Hai dây kéo chếch lên hai bên, mạnh như nhau.', 'Two ropes pull up to either side, equally hard.'), q('Hai phần ngang triệt tiêu, hai phần hướng lên cộng lại.', 'The sideways parts cancel, the upward parts add up.')),
    hold('k4', [[0, -4], [3, 0]], [[3, -4], [-3, 4], [-3, 0]], 1, q('Quả cầu treo nặng kéo xuống, gió đẩy sang phải.', 'A hanging ball pulls down, wind pushes right.'), q('Dây phải kéo vừa lên vừa sang trái, nên dây bị chếch đi.', 'The string must pull both up and left, so it hangs at a slant.')),
    hold('k5', [[-5, 1], [5, 1]], [[0, -5], [0, -2], [0, 2]], 1, q('Hai dây kéo rất mạnh nhưng gần như nằm ngang.', 'Two ropes pull very hard but almost level.'), q('Hai lực gần như triệt tiêu nhau. Phần hướng lên còn lại nhỏ xíu.', 'They nearly cancel each other. Only a tiny upward part is left.')),
    hold('k6', [[5, 0], [-2, 0]], [[3, 0], [-5, 0], [-3, 0]], 2, q('Hai lực ngược nhau, lực sang phải mạnh hơn.', 'Two opposite forces, the one to the right is stronger.'), q('Còn dư 3 phần sang phải, phải bù đúng 3 phần sang trái.', 'Three parts to the right are left over, so add three to the left.'))
  ];
  var GAMES = [
    { id: 'add', task: 'p10fs-t1', name: q('Hợp lực mạnh bao nhiêu?', 'How strong is the total?'), rule: q('Hai lực cùng kéo một cái vòng. Con đoán xem một lực thay cho cả hai phải mạnh bao nhiêu.', 'Two forces pull on one ring. Guess how strong a single force replacing both must be.'), cases: ADD },
    { id: 'hold', task: 'p10fs-t2', name: q('Giữ vòng đứng yên', 'Keep the ring still'), rule: q('Mũi tên vẽ cùng tỉ lệ. Thêm lực nào vào thì cái vòng ở trên đứng yên?', 'All arrows are to the same scale. Which extra force keeps the ring above still?'), cases: HOLD }
  ];
  var NEED = 4;

  function ring(x, y) { return dot(x, y, 9, '#fde68a'); }
  function tag(x, y, f, k, n, color) {   // the size of a force, written just past its tip
    var l = size(f), ux = f[0] / l, uy = f[1] / l;
    return num(r1(x + f[0] * k + ux * 36), r1(y - f[1] * k - uy * 20 + 8), n, 'N', color);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="300" rx="16" fill="#f1f5f9"/>', k, x, y;
    if (c.game === 'add') {
      var a = polar(c.a[0], c.a[1]), b = polar(c.b[0], c.b[1]), t = total([a, b]);
      k = 16; x = c.a[1] === 0 && c.b[1] !== 180 ? 110 : 180; y = c.b[1] === 90 ? 190 : 150;
      if (c.a[1] === c.b[1]) {
        s += pull(x, y - 16, a, k, BLUE) + pull(x, y + 16, b, k, ORANGE) + num(r1(x + a[0] * k + 36), y - 8, c.a[0], 'N', BLUE) + num(r1(x + b[0] * k + 36), y + 24, c.b[0], 'N', ORANGE);
        y += 60;
        if (done) s += '<g class="found" data-k="' + k + '">' + pull(x, y, t, k, RED, 7) + '</g>';
        s += ring(x, y - 76) + ring(x, y - 44);
      } else {
        if (done && size(t) > 0.01) {
          if (c.b[1] !== 180) s += path('M' + r1(x + a[0] * k) + ',' + r1(y - a[1] * k) + ' L' + r1(x + t[0] * k) + ',' + r1(y - t[1] * k) + ' L' + r1(x + b[0] * k) + ',' + r1(y - b[1] * k), '#94a3b8', 2, ' stroke-dasharray="6 5"');
          s += '<g class="found" data-k="' + k + '">' + pull(x, c.b[1] === 180 ? y + 44 : y, t, k, RED, 7) + '</g>';
        } else if (done) s += '<g class="found" data-k="' + k + '">' + dot(x, y + 44, 5, RED, RED) + '</g>';
        s += pull(x, y, a, k, BLUE) + pull(x, y, b, k, ORANGE) + ring(x, y) + tag(x, y, a, k, c.a[0], BLUE) + tag(x, y, b, k, c.b[0], ORANGE);
      }
      return s + (done ? same(200, 280, 'F = ' + c.keys[c.answer] + '\u00a0N', RED) : same(200, 280, 'F = ?', INK));
    }
    k = 11; x = 200; y = 66;
    s += path('M14,144 H386', '#cbd5e1', 2);
    if (done) s += '<g class="found" data-k="' + k + '">' + pull(x, y, c.keys[c.answer], k, RED) + '</g>';
    c.f.forEach(function (f) { s += pull(x, y, f, k, BLUE); });
    s += ring(x, y);
    c.keys.forEach(function (f, i) { var u = 70 + 130 * i; s += pull(u, 208, f, k, done && i === c.answer ? RED : ORANGE) + dot(u, 208, 5, INK) + same(u - 44, 288, 'ABC'.charAt(i), done && i === c.answer ? RED : INK); });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-force-sum-w', '.p10fs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10fs .wk-seg{flex-wrap:wrap}.p10fs .wk-seg button{min-height:46px;min-width:48px}.p10fs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10fs'), redraw = [];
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
    var pic = KL.svg.create(400, 300, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, ADD: ADD, HOLD: HOLD, GAMES: GAMES, NEED: NEED, total: total, polar: polar, pull: pull, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-force-sum/pull-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
