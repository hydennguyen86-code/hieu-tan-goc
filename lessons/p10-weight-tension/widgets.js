/* Widget for p10-weight-tension: (1) tension against weight for a moving load, (2) the tension in one marked rope.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from tension(c),
 * and the arrows are drawn from the same numbers. Frame copied from p10-newton-laws. Drawing functions are pure. */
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
  var SIZE = [q('Lớn hơn', 'Larger'), q('Nhỏ hơn', 'Smaller'), q('Bằng nhau', 'Equal')], G = 10;
  /** A 5 kg load on a rope: v is the way it moves (1 up, -1 down, 0 at rest), a its acceleration (up positive). */
  function lift(id, v, a, answer, ask, why) { return { id: id, game: 'lift', m: 5, v: v, a: a, opts: SIZE, answer: answer, ask: ask, why: why }; }
  var LIFTS = [
    lift('j1', 1, 2, 0, q('Vật đi lên, càng lúc càng nhanh.', 'The load moves up, faster and faster.'), q('Muốn nhanh dần hướng lên thì hợp lực phải hướng lên, nên dây kéo mạnh hơn.', 'To speed up upwards the resultant must point up, so the rope pulls harder.')),
    lift('j2', 1, 0, 2, q('Vật đi lên đều.', 'The load moves up at a steady speed.'), q('Vận tốc không đổi thì hợp lực bằng 0, dù vật đang đi lên.', 'A steady velocity means zero resultant, even while going up.')),
    lift('j3', 0, 0, 2, q('Vật treo yên.', 'The load hangs still.'), q('Đứng yên thì hai lực cân bằng.', 'At rest the two forces balance.')),
    lift('j4', 1, -2, 1, q('Vật đang đi lên nhưng chậm dần.', 'The load moves up but slows down.'), q('Chậm dần khi đi lên: gia tốc hướng xuống, trọng lực thắng.', 'Slowing on the way up: the acceleration points down and gravity wins.')),
    lift('j5', -1, -2, 1, q('Vật đi xuống, càng lúc càng nhanh.', 'The load moves down, faster and faster.'), q('Nhanh dần hướng xuống nên hợp lực hướng xuống.', 'Speeding up downwards, so the resultant points down.')),
    lift('j6', -1, 2, 0, q('Vật đang đi xuống nhưng chậm dần.', 'The load moves down but slows down.'), q('Hãm lại khi đi xuống cần hợp lực hướng lên.', 'Braking on the way down needs an upward resultant.'))
  ];
  /** set: how the loads hang. Masses in kg, f in N. */
  function rope(id, set, d, keys, answer, ask, why) { return { id: id, game: 'rope', set: set, d: d, keys: keys, opts: keys.map(function (n) { return q(n + ' N', n + ' N'); }), answer: answer, ask: ask, why: why }; }
  var ROPES = [
    rope('k1', 'hang', [5], [5, 500, 50], 2, q('Vật 5 kg treo yên.', 'A 5 kg load hangs still.'), q('Trọng lượng là 5 × 10. Dây kéo lên đúng bằng thế.', 'The weight is 5 × 10. The rope pulls up just as hard.')),
    rope('k2', 'pulley', [5], [50, 25, 100], 0, q('Vẫn vật ấy, dây vắt qua ròng rọc cố định, con giữ đầu kia.', 'The same load, with the rope over a fixed pulley and you holding the other end.'), q('Ròng rọc cố định đổi hướng dây, không đổi lực căng.', 'A fixed pulley turns the rope without changing the tension.')),
    rope('k3', 'twin', [8], [40, 80, 160], 0, q('Vật 8 kg treo bằng hai dây đứng giống nhau. Hỏi một dây.', 'An 8 kg load on two identical vertical ropes. What about one rope?'), q('Hai dây cùng gánh 80 N, mỗi dây một nửa.', 'The two ropes share 80 N, half each.')),
    rope('k4', 'top', [2, 3], [20, 50, 30], 1, q('Vật 2 kg ở trên, vật 3 kg ở dưới. Hỏi dây trên cùng.', 'A 2 kg load above, a 3 kg load below. What about the top rope?'), q('Dây trên phải gánh cả hai vật.', 'The top rope carries both loads.')),
    rope('k5', 'low', [2, 3], [50, 30, 20], 1, q('Vẫn hai vật ấy. Hỏi sợi dây ở giữa.', 'The same two loads. What about the rope between them?'), q('Dây giữa chỉ gánh vật ở dưới.', 'The middle rope carries only the lower load.')),
    rope('k6', 'tug', [60], [0, 120, 60], 2, q('Hai bạn kéo hai đầu dây, mỗi bạn 60 N. Dây nằm yên.', 'Two friends pull the ends of a rope with 60 N each. It stays still.'), q('Thay một bạn bằng cái cột, dây vẫn căng y như vậy.', 'Swap one friend for a post and the rope is just as tight.'))
  ];
  var GAMES = [
    { id: 'lift', task: 'p10wt-t1', name: q('Dây căng hơn không?', 'Is the rope tighter?'), rule: q('So lực căng dây với trọng lượng của vật. Mũi tên xanh lá là chiều chuyển động.', 'Compare the rope’s tension with the load’s weight. The green arrow is the way it moves.'), cases: LIFTS },
    { id: 'rope', task: 'p10wt-t2', name: q('Dây căng bao nhiêu?', 'How much tension?'), rule: q('Dây rất nhẹ, lấy g = 10 m/s². Con xem dây có dấu hỏi phải gánh những gì.', 'The ropes are very light; take g = 10 m/s². See what the marked rope has to carry.'), cases: ROPES }
  ];
  var NEED = 4;

  var GREY = '#64748b';
  function load(x, y, m, c) { return '<rect x="' + (x - 40) + '" y="' + y + '" width="80" height="44" rx="6" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>' + num(x, y + 30, m, 'kg'); }
  function beam(x1, x2, y) { return path('M' + x1 + ',' + y + ' H' + x2, INK, 7); }
  function cord(x, y1, y2) { return path('M' + x + ',' + y1 + ' V' + y2, GREY, 4); }
  /** Tension in newtons: load on a moving rope, or one of the still ropes. */
  function tension(c) {
    if (c.game === 'lift') return c.m * (G + c.a);
    var d = c.d; return { hang: d[0] * G, pulley: d[0] * G, twin: d[0] * G / 2, top: (d[0] + d[1]) * G, low: d[1] * G, tug: d[0] }[c.set];
  }
  function still(c) {   // the picture, and where the asked rope is: [svg, x, y]
    var d = c.d;
    if (c.set === 'hang') return [beam(150, 250, 34) + cord(200, 38, 140) + load(200, 140, d[0]), 256, 96];
    if (c.set === 'pulley') return [beam(150, 250, 24) + dot(200, 74, 28, '#e2e8f0') + dot(200, 74, 5, INK) + path('M172,74 V150 M228,74 V160', GREY, 4) + load(172, 150, d[0]) + dot(228, 168, 8, '#f2c79b'), 286, 124];
    if (c.set === 'twin') return [beam(130, 270, 34) + cord(180, 38, 140) + cord(220, 38, 140) + load(200, 140, d[0]), 276, 96];
    if (c.set === 'tug') return [path('M120,120 H280', GREY, 5) + KL.svg.arrow(112, 120, 52, 120, BLUE, 6) + KL.svg.arrow(288, 120, 348, 120, BLUE, 6) + num(74, 98, d[0], 'N', BLUE) + num(326, 98, d[0], 'N', BLUE), 200, 100];
    return [beam(150, 250, 24) + cord(200, 28, 80) + load(200, 80, d[0]) + cord(200, 126, 176) + load(200, 176, d[1]), 262, c.set === 'top' ? 62 : 160];
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', T = tension(c);
    if (c.game === 'rope') { var p = still(c); return s + p[0] + (done ? '<g class="found" data-t="' + T + '">' + num(p[1], p[2], T, 'N', RED) + '</g>' : same(p[1], p[2], '?', RED)); }
    s += beam(200, 300, 24) + cord(250, 28, 110) + load(250, 110, c.m);
    s += c.v ? KL.svg.arrow(340, c.v > 0 ? 164 : 100, 340, c.v > 0 ? 100 : 164, GREEN, 6) + same(368, 140, 'v', GREEN) : same(346, 140, 'v = 0', GREEN);
    if (done) { var P = c.m * G; s += '<g class="found" data-t="' + T + '" data-p="' + P + '">' + KL.svg.arrow(70, 130, 70, 130 - 1.5 * T, BLUE, 6) + KL.svg.arrow(70, 146, 70, 146 + 1.5 * P, ORANGE, 6) + dot(70, 138, 7, INK) + num(116, 96, T, 'N', BLUE) + num(116, 194, P, 'N', ORANGE) + '</g>'; }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-weight-tension-w', '.p10wt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10wt .wk-seg{flex-wrap:wrap}.p10wt .wk-seg button{min-height:46px;min-width:48px}.p10wt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10wt'), redraw = [];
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

  mount.model = { marks: marks, LIFTS: LIFTS, ROPES: ROPES, GAMES: GAMES, NEED: NEED, tension: tension, load: load, beam: beam, cord: cord, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-weight-tension/rope-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
