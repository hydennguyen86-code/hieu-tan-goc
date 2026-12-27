/* Widget for p10-action-reaction: (1) find the partner of a force, (2) two carts pushing apart: equal forces, unequal accelerations.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. In game 1 the right option is the one
 * whose key swaps the two objects ('ba'); in game 2 it follows from the masses. Frame copied from p10-newton-laws. Drawing functions are pure. */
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
  /** A force of the first thing on the second. how: push (side by side), pull (apart), down (first on top), back (first on top, sideways). */
  function force(id, how, a, b, keys, texts, answer, ask, why) { return { id: id, game: 'pair', how: how, a: a, b: b, keys: keys, opts: texts, answer: answer, ask: ask, why: why }; }
  var PAIRS = [
    force('j1', 'push', q('tay', 'hand'), q('tường', 'wall'), ['ba', 'xa', 'xb'], [q('Tường đẩy tay', 'The wall pushes the hand'), q('Sàn đẩy chân', 'The floor pushes the feet'), q('Nền giữ tường', 'The ground holds the wall')], 0, q('Tay đẩy tường.', 'A hand pushes a wall.'), q('Đổi chỗ hai vật là ra ngay. Con đẩy tường, tường đẩy lại con.', 'Swap the two objects. You push the wall and it pushes you back.')),
    force('j2', 'back', q('chân', 'foot'), q('đất', 'ground'), ['xa', 'ax', 'ba'], [q('Cơ thể đè lên chân', 'The body presses on the foot'), q('Chân nâng cơ thể', 'The foot lifts the body'), q('Đất đẩy chân tới', 'The ground pushes the foot on')], 2, q('Con đang đi. Chân đạp đất về phía sau.', 'You are walking. Your foot pushes the ground backwards.'), q('Chính lực của đất đẩy con tới trước.', 'It is the ground’s force that moves you forwards.')),
    force('j3', 'down', q('sách', 'book'), q('bàn', 'table'), ['xa', 'bx', 'ba'], [q('Trái Đất hút sách', 'The Earth pulls the book'), q('Bàn ép sàn nhà', 'The table presses the floor'), q('Bàn đẩy sách lên', 'The table pushes the book up')], 2, q('Sách nằm yên, ép xuống mặt bàn.', 'A book at rest presses down on a table.'), q('Cặp lực luôn chỉ có hai vật. Ở đây là sách và bàn.', 'A pair involves two objects only: here the book and the table.')),
    force('j4', 'pull', q('Trái Đất', 'Earth'), q('Mặt Trăng', 'Moon'), ['xb', 'ba', 'xa'], [q('Mặt Trời hút Mặt Trăng', 'The Sun pulls the Moon'), q('Mặt Trăng hút Trái Đất', 'The Moon pulls the Earth'), q('Mặt Trời hút Trái Đất', 'The Sun pulls the Earth')], 1, q('Trái Đất hút Mặt Trăng.', 'The Earth pulls the Moon.'), q('Không chạm nhau vẫn thành cặp. Lực của Mặt Trăng gây ra thuỷ triều.', 'A pair needs no contact. The Moon’s pull raises the tides.')),
    force('j5', 'down', q('tên lửa', 'rocket'), q('khí', 'gas'), ['xa', 'ba', 'bx'], [q('Không khí nâng tên lửa', 'The air lifts the rocket'), q('Khí đẩy tên lửa lên', 'The gas pushes the rocket up'), q('Khí đẩy mặt đất', 'The gas pushes the ground')], 1, q('Tên lửa phụt khí xuống dưới.', 'A rocket pushes gas downwards.'), q('Tên lửa đẩy khí, khí đẩy lại tên lửa.', 'The rocket pushes the gas and the gas pushes back.')),
    force('j6', 'pull', q('nam châm', 'magnet'), q('đinh', 'nail'), ['ba', 'xb', 'ax'], [q('Đinh hút nam châm', 'The nail pulls the magnet'), q('Bàn đỡ cái đinh', 'The table holds the nail'), q('Nam châm ép bàn', 'The magnet presses the table')], 0, q('Nam châm hút cái đinh sắt.', 'A magnet pulls an iron nail.'), q('Giữ chặt cái đinh rồi buông nam châm, nam châm sẽ chạy tới đinh.', 'Hold the nail and free the magnet: the magnet moves to the nail.'))
  ];
  var SIDES = [q('Xe trái', 'The left cart'), q('Xe phải', 'The right cart'), q('Bằng nhau', 'The same')];
  /** Two carts, l and r kg, pushing each other apart with f newtons. of: what is compared, 'f' or 'a'. */
  function two(id, l, r, f, of, answer, ask, why) { return { id: id, game: 'two', l: l, r: r, f: f, of: of, opts: SIDES, answer: answer, ask: ask, why: why }; }
  var TWOS = [
    two('k1', 40, 80, 80, 'f', 2, q('Hai bạn ngồi xe đẩy nhau ra. Xe nào chịu lực lớn hơn?', 'Two riders push each other apart. Which cart gets the larger force?'), q('Hai lực của một cặp luôn lớn bằng nhau, dù hai xe nặng khác nhau.', 'The two forces of a pair are always equal, whatever the masses.')),
    two('k2', 40, 80, 80, 'a', 0, q('Vẫn hai xe ấy. Xe nào có gia tốc lớn hơn?', 'The same carts. Which has the larger acceleration?'), q('Cùng độ lớn lực, xe nhẹ hơn đổi vận tốc nhanh hơn.', 'With equal forces the lighter cart changes velocity faster.')),
    two('k3', 25, 75, 75, 'a', 0, q('Chỉ bạn bên phải đẩy, bạn bên trái ngồi im. Xe nào có gia tốc lớn hơn?', 'Only the right rider pushes; the left one sits still. Which cart has the larger acceleration?'), q('Ai chủ động đẩy cũng thế: cả hai cùng chịu lực, xe nhẹ nhanh hơn.', 'It does not matter who pushes: both feel the force and the lighter one is quicker.')),
    two('k4', 90, 45, 90, 'a', 1, q('Bây giờ xe bên trái nặng hơn. Xe nào có gia tốc lớn hơn?', 'Now the left cart is heavier. Which has the larger acceleration?'), q('Xe phải nhẹ bằng nửa nên gia tốc gấp đôi.', 'The right cart has half the mass, so twice the acceleration.')),
    two('k5', 70, 35, 140, 'a', 1, q('Bạn bên trái khoẻ hơn và đẩy thật mạnh. Xe nào có gia tốc lớn hơn?', 'The left rider is stronger and pushes hard. Which cart has the larger acceleration?'), q('Đẩy mạnh thì lực lên cả hai xe đều lớn. Xe nhẹ vẫn nhanh hơn.', 'A hard push makes both forces large. The lighter cart is still quicker.')),
    two('k6', 90, 15, 90, 'f', 2, q('Xe nặng tông vào xe nhẹ đang đứng yên. Lúc chạm nhau, xe nào chịu lực lớn hơn?', 'A heavy cart hits a light one at rest. Which gets the larger force as they touch?'), q('Lực vẫn như nhau. Xe nhẹ văng mạnh vì khối lượng nhỏ, không vì chịu lực lớn hơn.', 'The forces are equal. The light cart flies off for its small mass, not for a larger force.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'p10ar-t1', name: q('Tìm lực cùng cặp', 'Find the partner force'), rule: q('Mũi tên xanh là một lực. Lực nào cùng cặp với nó?', 'The blue arrow is a force. Which force is its partner?'), cases: PAIRS },
    { id: 'two', task: 'p10ar-t2', name: q('Hai xe đẩy nhau', 'Two carts push apart'), rule: q('Con đọc kĩ: câu hỏi về lực hay về gia tốc?', 'Read closely: is it about force or acceleration?'), cases: TWOS }
  ];
  var NEED = 4, GROUND = 150;

  function cart(x, base, m, c) {   // a cart with its mass written on it
    return '<rect x="' + (x - 42) + '" y="' + (base - 62) + '" width="84" height="48" rx="6" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x - 20, base - 7, 7, '#475569') + dot(x + 20, base - 7, 7, '#475569') + num(x, base - 30, m, 'kg');
  }
  /** Two boxes and two arrows [x1, y1, x2, y2]: act sits on the second thing, re on the first. */
  var SCENE = {
    push: { a: [84, 110, 110], b: [206, 110, 110], act: [322, 138, 382, 138], re: [78, 138, 18, 138] },
    pull: { a: [10, 110, 142], b: [248, 110, 142], act: [244, 138, 206, 138], re: [156, 138, 194, 138] },
    down: { a: [135, 80, 130], b: [135, 140, 130], act: [200, 200, 200, 256], re: [200, 76, 200, 20] },
    back: { a: [135, 80, 130], b: [135, 140, 130], act: [130, 168, 70, 168], re: [270, 108, 330, 108] }
  };
  function thing(p, n, c) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="56" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>' + KL.svg.t(p[0] + p[2] / 2, p[1] + 25, n.vi, n.en, { size: 22, weight: 800, fill: INK }); }
  function arr(v, c) { return KL.svg.arrow(v[0], v[1], v[2], v[3], c, 7); }
  function pairPic(c, done) { var z = SCENE[c.how]; return thing(z.a, c.a, '#fde68a') + thing(z.b, c.b, '#bae6fd') + arr(z.act, BLUE) + (done ? '<g class="found">' + arr(z.re, RED) + '</g>' : ''); }
  /** Lengths of the two acceleration arrows, on one scale. */
  function speeds(c) { var l = c.f / c.l, r = c.f / c.r, u = 80 / Math.max(l, r); return [r1(l * u), r1(r * u)]; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'pair') return s + pairPic(c, done);
    s += path('M14,' + GROUND + ' H386', '#94a3b8', 4) + cart(157, GROUND, c.l) + cart(243, GROUND, c.r);
    if (!done) return s;
    var y = GROUND - 38, d = speeds(c);
    return s + '<g class="found" data-l="' + d[0] + '" data-r="' + d[1] + '">' + KL.svg.arrow(111, y, 41, y, BLUE, 6) + KL.svg.arrow(289, y, 359, y, BLUE, 6) + num(64, y - 18, c.f, 'N', BLUE) + num(336, y - 18, c.f, 'N', BLUE)
      + KL.svg.arrow(160, 186, 160 - d[0], 186, RED, 6) + KL.svg.arrow(240, 186, 240 + d[1], 186, RED, 6) + num(110, 226, c.f / c.l, 'm/s²', RED) + num(290, 226, c.f / c.r, 'm/s²', RED) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-action-reaction-w', '.p10ar .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10ar .wk-seg{flex-wrap:wrap}.p10ar .wk-seg button{min-height:46px;min-width:48px}.p10ar .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10ar'), redraw = [];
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

  mount.model = { marks: marks, PAIRS: PAIRS, TWOS: TWOS, GAMES: GAMES, NEED: NEED, SCENE: SCENE, speeds: speeds, cart: cart, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-action-reaction/pair-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
