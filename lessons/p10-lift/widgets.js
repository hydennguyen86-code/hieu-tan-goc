/* Widget for p10-lift: (1) how lift changes; (2) which way air pushes the thing.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kN|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** lift game: d = change in lift: +1 up, 0 same, -1 down. push game: f = where the air pushes the thing: 1 up, 2 down, 3 sideways. */
  function found(c) { return c.game === 'lift' ? (c.d > 0 ? 0 : c.d < 0 ? 1 : 2) : c.f - 1; }
  var LIFT = [q('Lực nâng tăng', 'Lift goes up'), q('Lực nâng giảm', 'Lift goes down'), q('Gần như không đổi', 'Hardly changes')];
  function g1(id, d, answer, vi, e, why) { return { id: id, game: 'lift', d: d, opts: LIFT, answer: answer, ask: q(vi, e), why: why }; }
  var LIFTS = [
    g1('a1', 1, 0, 'Bay nhanh hơn, độ nghiêng cánh giữ nguyên', 'Flying faster with the wings at the same tilt', q('Mỗi giây có nhiều không khí bị đẩy xuống hơn, và đẩy mạnh hơn.', 'More air is pushed down each second, and harder.')),
    g1('a2', 0, 2, 'Sơn thân máy bay sang màu khác', 'Painting the body another colour', q('Không khí không biết màu.', 'Air does not see colour.')),
    g1('a3', 0, 2, 'Tắt hết đèn trong khoang khách', 'Turning off the cabin lights', q('Gió qua cánh vẫn y như cũ.', 'The air past the wings is the same.')),
    g1('a4', -1, 1, 'Bay chậm lại, độ nghiêng cánh giữ nguyên', 'Slowing down with the wings at the same tilt', q('Chậm quá thì không đủ nâng.', 'Too slow and there is not enough.')),
    g1('a5', -1, 1, 'Lên chỗ không khí loãng hơn, tốc độ như cũ', 'Climbing into thinner air at the same speed', q('Ít không khí để đẩy hơn.', 'There is less air to push on.')),
    g1('a6', 1, 0, 'Thay đôi cánh rộng hơn, mọi thứ khác giữ nguyên', 'Fitting larger wings, all else the same', q('Cánh rộng chạm được nhiều không khí hơn.', 'Larger wings meet more air.'))
  ];
  var PUSH = [q('Bị đẩy lên', 'Pushed up'), q('Bị đẩy xuống', 'Pushed down'), q('Bị đẩy ngang', 'Pushed sideways')];
  function g2(id, f, answer, vi, e, why) { return { id: id, game: 'push', f: f, opts: PUSH, answer: answer, ask: q(vi, e), why: why }; }
  var PUSHES = [
    g2('b1', 3, 2, 'Quạt nhỏ đặt trên xe đồ chơi, thổi gió ra sau', 'A small fan on a toy car, blowing air backwards', q('Gió ra sau, xe chạy tới trước.', 'Air goes back, the car goes forward.')),
    g2('b2', 1, 0, 'Cánh quạt trực thăng thổi gió xuống đất', 'Helicopter blades blowing air at the ground', q('Vì vậy đứng dưới thấy gió rất mạnh.', 'That is why it is so windy underneath.')),
    g2('b3', 1, 0, 'Chim vỗ cánh, hắt không khí xuống', 'A bird beating its wings, throwing air down', q('Đẩy không khí xuống thì người chim đi lên.', 'Push air down and the bird goes up.')),
    g2('b4', 2, 1, 'Tấm gió sau xe đua hắt không khí lên trời', 'The rear wing of a racing car throwing air upward', q('Xe bị ép xuống nên bám đường hơn.', 'The car is pressed down and grips the road.')),
    g2('b5', 2, 1, 'Con diều bị lật, hắt gió lên trên', 'A flipped kite sending the wind upward', q('Nó cắm đầu xuống đất.', 'It dives at the ground.')),
    g2('b6', 3, 2, 'Cánh buồm bẻ cho gió đi về phía sau thuyền', 'A sail turning the wind towards the back of the boat', q('Cánh buồm giống cái cánh dựng đứng.', 'A sail is like a wing standing upright.'))
  ];
  var GAMES = [
    { id: 'lift', task: 'p10lf-t1', name: q('Lực nâng đổi thế nào', 'What lift does'), rule: q('So với trước, lực nâng ra sao?', 'Compared with before, what happens to lift?'), cases: LIFTS },
    { id: 'push', task: 'p10lf-t2', name: q('Gió đẩy đi đâu', 'Which way the push goes'), rule: q('Không khí đẩy vật này theo hướng nào?', 'Which way does the air push this thing?'), cases: PUSHES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c), k;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'lift') {
      k = [44, 124, 84][n];
      return s + '<path d="M90,214 Q110,178 170,184 L310,214 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="5"/>' + path('M200,170 V' + k + ' M178,' + (k + 24) + ' L200,' + k + ' L222,' + (k + 24), [GREEN, RED, '#64748b'][n], 12) + '</g>';
    }
    if (n === 0) return s + path('M200,130 V44 M172,74 L200,44 L228,74', GREEN, 14) + path('M130,160 V226 M114,208 L130,228 L146,208 M270,160 V226 M254,208 L270,228 L286,208', BLUE, 7) + '</g>';
    if (n === 1) return s + path('M200,144 V230 M172,200 L200,230 L228,200', RED, 14) + path('M130,114 V48 M114,66 L130,46 L146,66 M270,114 V48 M254,66 L270,46 L286,66', BLUE, 7) + '</g>';
    return s + path('M220,137 H350 M320,109 L350,137 L320,165', ORANGE, 14) + path('M180,90 H70 M90,74 L68,90 L90,106 M180,184 H70 M90,168 L68,184 L90,200', BLUE, 7) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-lift-w', '.p10lf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10lf .wk-seg{flex-wrap:wrap}.p10lf .wk-seg button{min-height:46px;min-width:48px}.p10lf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10lf'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LIFTS: LIFTS, PUSHES: PUSHES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-lift/wing-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
