/* Widget for p10-newton-laws: (1) what the forces do to a cart's velocity, (2) the acceleration from resultant and mass.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from forces and mass,
 * and the trail of dots is drawn from the same numbers. Frame copied from p10-projectile. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var FATE = [q('Nhanh dần', 'Speeds up'), q('Chậm dần', 'Slows down'), q('Giữ nguyên', 'Stays the same')];
  /** A 4 kg cart moving right at v (m/s), pushed on with f and held back with b (N). */
  function fate(id, v, f, b, answer, ask, why) { return { id: id, game: 'fate', m: 4, v: v, f: f, b: b, opts: FATE, answer: answer, ask: ask, why: why }; }
  var FATES = [
    fate('j1', 0, 6, 2, 0, q('Xe đang đứng yên. Lực đẩy 6 N, lực cản 2 N.', 'The cart is at rest. The push is 6 N, the drag 2 N.'), q('Lực đẩy thắng nên xe bắt đầu chạy, càng lúc càng nhanh.', 'The push wins, so the cart starts and gets faster and faster.')),
    fate('j2', 4, 4, 4, 2, q('Xe đang chạy. Lực đẩy 4 N, lực cản cũng 4 N.', 'The cart is moving. The push is 4 N and so is the drag.'), q('Hai lực cân bằng. Vận tốc không đổi, chứ xe không dừng.', 'The forces balance. The velocity stays, and the cart does not stop.')),
    fate('j3', 4, 0, 0, 2, q('Xe đang trượt trên mặt băng rất nhẵn. Không ai đẩy, không gì cản.', 'The cart glides on very smooth ice. Nobody pushes, nothing drags.'), q('Không có lực thì không có gì làm vận tốc thay đổi.', 'With no force, nothing changes the velocity.')),
    fate('j4', 4, 0, 3, 1, q('Xe đang chạy thì con buông tay. Chỉ còn lực cản 3 N.', 'The cart is moving and you let go. Only a drag of 3 N is left.'), q('Lực ngược chiều chạy làm xe chậm lại.', 'A force against the motion slows it.')),
    fate('j5', 4, 3, 5, 1, q('Xe đang chạy. Con vẫn đẩy 3 N nhưng lực cản tới 5 N.', 'The cart is moving. You still push with 3 N but the drag is 5 N.'), q('Vẫn đẩy, nhưng hợp lực hướng về sau nên xe chậm dần.', 'You still push, but the resultant points backwards, so it slows.')),
    fate('j6', 4, 7, 3, 0, q('Xe đang chạy. Lực đẩy 7 N, lực cản 3 N.', 'The cart is moving. The push is 7 N, the drag 3 N.'), q('Còn dư 4 N về phía trước nên xe nhanh thêm.', 'There are 4 N left over forwards, so it gets faster.'))
  ];
  function acc(id, m, f, b, keys, answer, ask, why) { return { id: id, game: 'acc', m: m, f: f, b: b, keys: keys, opts: keys.map(function (n) { return q(dec(n).vi + ' m/s²', dec(n).en + ' m/s²'); }), answer: answer, ask: ask, why: why }; }
  var ACCS = [
    acc('k1', 2, 6, 0, [12, 8, 3], 2, q('Hộp 2 kg, một lực 6 N.', 'A 2 kg box, one force of 6 N.'), q('Mỗi kg được chia 3 N.', 'Each kg gets 3 N.')),
    acc('k2', 2, 12, 0, [6, 3, 24], 0, q('Vẫn hộp ấy, lực gấp đôi.', 'The same box, twice the force.'), q('Lực gấp đôi thì gia tốc gấp đôi.', 'Twice the force, twice the acceleration.')),
    acc('k3', 4, 12, 0, [3, 6, 48], 0, q('Vẫn lực 12 N, nhưng hộp nặng gấp đôi.', 'Still 12 N, but the box has twice the mass.'), q('Cùng lực mà khối lượng gấp đôi thì gia tốc còn một nửa.', 'The same force on twice the mass gives half the acceleration.')),
    acc('k4', 3, 10, 4, [6, 2, 7], 1, q('Hộp 3 kg, đẩy 10 N, ma sát 4 N.', 'A 3 kg box, a 10 N push, 4 N of friction.'), q('Hợp lực 6 N chia cho 3 kg.', 'The resultant 6 N is shared by 3 kg.')),
    acc('k5', 5, 10, 10, [2, 0, 4], 1, q('Hộp 5 kg đang trượt, đẩy 10 N, ma sát 10 N.', 'A 5 kg box is sliding, a 10 N push, 10 N of friction.'), q('Hợp lực bằng 0 nên vận tốc không đổi.', 'The resultant is 0, so the velocity stays.')),
    acc('k6', 6, 2, 14, [2, 12, -2], 2, q('Hộp 6 kg đang trượt sang phải, đẩy 2 N, ma sát 14 N. Chiều dương sang phải.', 'A 6 kg box slides right, a 2 N push, 14 N of friction. Right is positive.'), q('Hợp lực 12 N hướng về sau, nên gia tốc mang dấu âm.', 'The resultant is 12 N backwards, so the acceleration is negative.'))
  ];
  var GAMES = [
    { id: 'fate', task: 'p10nl-t1', name: q('Xe sẽ ra sao?', 'What will the cart do?'), rule: q('Mũi tên xanh lá là vận tốc, hai mũi tên kia là lực. Vận tốc của xe sẽ thế nào?', 'The green arrow is velocity, the others are forces. What will happen to the velocity?'), cases: FATES },
    { id: 'acc', task: 'p10nl-t2', name: q('Gia tốc bao nhiêu?', 'What acceleration?'), rule: q('Con tìm hợp lực trước, rồi chia cho khối lượng.', 'Find the resultant first, then share it over the mass.'), cases: ACCS }
  ];
  var NEED = 4, GROUND = 184;

  function cart(x, base, m, c) {   // a cart with its mass written on it
    return '<rect x="' + (x - 36) + '" y="' + (base - 62) + '" width="72" height="48" rx="6" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x - 20, base - 7, 7, '#475569') + dot(x + 20, base - 7, 7, '#475569') + num(x, base - 30, m, 'kg');
  }
  /** Where the cart is after t = 0..4 equal times. */
  function spots(c) { var a = (c.f - c.b) / c.m; return [0, 1, 2, 3, 4].map(function (t) { return c.v * t + a * t * t / 2; }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + path('M14,' + GROUND + ' H386', '#94a3b8', 4), y = GROUND - 38, k = 9;
    s += cart(200, GROUND, c.m);
    if (c.f) s += KL.svg.arrow(238, y, 238 + c.f * k, y, BLUE, 6) + num(r1(Math.max(268, 238 + c.f * k / 2)), y - 16, c.f, 'N', BLUE);
    if (c.b) s += KL.svg.arrow(162, y, 162 - c.b * k, y, ORANGE, 6) + num(r1(Math.min(132, 162 - c.b * k / 2)), y - 16, c.b, 'N', ORANGE);
    if (c.game === 'fate') {
      s += c.v ? KL.svg.arrow(170, 84, 230, 84, GREEN, 6) + same(200, 66, 'v', GREEN) : same(200, 76, 'v = 0', GREEN);
      if (done) { var p = spots(c), u = 320 / p[4]; s += '<g class="found" data-u="' + u + '">' + p.map(function (n) { return dot(40 + n * u, 222, 8, '#86efac'); }).join('') + '</g>'; }
      return s;
    }
    var a = (c.f - c.b) / c.m;
    if (done) s += '<g class="found" data-k="18">' + (a ? KL.svg.arrow(200, 216, 200 + a * 18, 216, RED, 7) : dot(200, 216, 6, RED, RED)) + num(200, 256, a, 'm/s²', RED) + '</g>';
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-newton-laws-w', '.p10nl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10nl .wk-seg{flex-wrap:wrap}.p10nl .wk-seg button{min-height:46px;min-width:48px}.p10nl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10nl'), redraw = [];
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

  mount.model = { marks: marks, FATES: FATES, ACCS: ACCS, GAMES: GAMES, NEED: NEED, spots: spots, cart: cart, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-newton-laws/push-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
