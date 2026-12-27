/* Widget for p10-drag: (1) a skydiver: drag against weight, (2) a cyclist: what one change does to the drag.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up; drag goes as shape x area x speed squared.
 * Answers follow from drag(c), and arrows and bars are drawn from the same numbers. Frame copied from p10-newton-laws. Drawing functions are pure. */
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
  var NEXT = [q('Nhanh dần', 'Faster'), q('Chậm dần', 'Slower'), q('Rơi đều', 'Steady')], W = 800;   // an 80 kg skydiver, g = 10
  /** d: drag in N; chute: is the parachute open? */
  function fall(id, d, chute, answer, ask, why) { return { id: id, game: 'fall', d: d, chute: chute, opts: NEXT, answer: answer, ask: ask, why: why }; }
  var FALLS = [
    fall('j1', 0, false, 0, q('Vừa rời máy bay, gần như chưa bị cản.', 'Just out of the plane, with hardly any drag.'), q('Chỉ có trọng lực, nên rơi như rơi tự do.', 'Only gravity acts, so this is like free fall.')),
    fall('j2', 800, false, 2, q('Rơi một lúc, lực cản lên tới 800 N.', 'After a while the drag has reached 800 N.'), q('Hai lực cân bằng, vận tốc không tăng nữa.', 'The forces balance, so the velocity stops growing.')),
    fall('j3', 800, true, 2, q('Mở dù đã lâu, lực cản là 800 N.', 'Long after the chute opened, the drag is 800 N.'), q('Lại cân bằng, nhưng lần này ở một vận tốc nhỏ.', 'Balanced again, but this time at a low velocity.')),
    fall('j4', 2000, true, 1, q('Dù vừa bung, lực cản vọt lên 2000 N.', 'The chute has just opened; the drag jumps to 2000 N.'), q('Lực cản thắng nên người rơi chậm lại.', 'The drag wins, so the fall slows down.')),
    fall('j5', 1200, true, 1, q('Dù mở được vài giây, lực cản còn 1200 N.', 'Some seconds later the drag is down to 1200 N.'), q('Vẫn hơn trọng lượng, nên còn chậm thêm.', 'Still above the weight, so it keeps slowing.')),
    fall('j6', 500, false, 0, q('Đang rơi, chưa mở dù, lực cản 500 N.', 'Falling with the chute closed; the drag is 500 N.'), q('Trọng lực còn hơn 300 N nên vẫn nhanh thêm, chỉ là ít hơn lúc đầu.', 'Gravity is still 300 N ahead, so it speeds up, just less than at first.'))
  ];
  var MORE = [q('Tăng', 'It grows'), q('Giảm', 'It drops'), q('Như cũ', 'No change')];
  /** A cyclist after one change. v: speed, a: frontal area, c: shape, all against the start; drag goes as c·a·v². */
  function ride(id, v, a, c, answer, ask, why) { return { id: id, game: 'ride', v: v, a: a, c: c, opts: MORE, answer: answer, ask: ask, why: why }; }
  var RIDES = [
    ride('k1', 1, 1, 1, 2, q('Đổi khung xe nặng thêm 5 kg, hình dạng y hệt.', 'A frame 5 kg heavier, exactly the same shape.'), q('Không khí chỉ biết hình dạng và tốc độ, không biết xe nặng bao nhiêu.', 'The air knows shape and speed, not how heavy the bike is.')),
    ride('k2', 2, 1, 1, 0, q('Đạp nhanh gấp đôi.', 'Ride twice as fast.'), q('Nhanh gấp đôi, lực cản tăng tới khoảng bốn lần.', 'At twice the speed the drag is about four times as large.')),
    ride('k3', 1, 1.6, 1, 0, q('Mặc áo mưa rộng phồng lên.', 'Wear a baggy raincoat that fills with air.'), q('Mặt chắn gió to ra.', 'There is more area facing the wind.')),
    ride('k4', 1, 0.7, 1, 1, q('Cúi rạp người xuống tay lái.', 'Crouch low over the handlebars.'), q('Mặt chắn gió nhỏ lại.', 'There is less area facing the wind.')),
    ride('k5', 1, 1, 0.6, 1, q('Đội nón đuôi thon và mặc áo bó sát.', 'Wear a tapered helmet and a tight suit.'), q('Không khí lướt qua êm hơn, ít xoáy phía sau.', 'The air slides past smoothly with less swirl behind.')),
    ride('k6', 1, 1, 1, 2, q('Quay đầu chạy ngược lại, cùng tốc độ, trời lặng gió.', 'Turn round and ride back at the same speed, with no wind.'), q('Hướng nào cũng vậy, lực cản luôn ngược chiều chạy.', 'Any direction is alike: drag always points against the motion.'))
  ];
  var GAMES = [
    { id: 'fall', task: 'p10dg-t1', name: q('Người nhảy dù', 'The skydiver'), rule: q('Người và dù nặng 800 N. So lực cản với trọng lượng: vận tốc sắp tới thế nào?', 'Skydiver and chute weigh 800 N. Compare drag with weight: what happens to the velocity next?'), cases: FALLS },
    { id: 'ride', task: 'p10dg-t2', name: q('Đạp xe trong gió', 'Riding through air'), rule: q('Lúc đầu không khí cản 20 N. Đổi một thứ, lực cản thế nào?', 'At first the air resists with 20 N. After one change, what happens to the drag?'), cases: RIDES }
  ];
  var NEED = 4, GREY = '#64748b', START = 20;

  function drag(c) { return c.game === 'fall' ? c.d : Math.round(START * c.c * c.a * c.v * c.v); }
  /** A falling person at (x, y), arms out; with a chute above if open. */
  function diver(x, y, chute) {
    return (chute ? '<path d="M' + (x - 62) + ',' + (y - 62) + ' A80,80 0 0 1 ' + (x + 62) + ',' + (y - 62) + ' Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x - 58) + ',' + (y - 60) + ' L' + x + ',' + (y - 6) + ' L' + (x + 58) + ',' + (y - 60), GREY, 2.5) : '')
      + path('M' + (x - 24) + ',' + (y - 8) + ' L' + x + ',' + y + ' L' + (x + 24) + ',' + (y - 8) + ' M' + x + ',' + y + ' V' + (y + 20) + ' M' + (x - 14) + ',' + (y + 38) + ' L' + x + ',' + (y + 20) + ' L' + (x + 14) + ',' + (y + 38), '#7c3aed', 8, ' stroke-linecap="round" stroke-linejoin="round"') + dot(x, y - 14, 10, '#f2c79b');
  }
  function rider(x, y) {   // a cyclist going right; (x, y) is between the wheels on the road
    return '<circle cx="' + (x - 34) + '" cy="' + (y - 20) + '" r="19" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="' + (x + 34) + '" cy="' + (y - 20) + '" r="19" fill="none" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - 34) + ',' + (y - 20) + ' L' + (x - 14) + ',' + (y - 52) + ' L' + (x + 26) + ',' + (y - 52) + ' L' + (x + 34) + ',' + (y - 20), '#dc2626', 5) + path('M' + (x - 14) + ',' + (y - 58) + ' L' + (x + 10) + ',' + (y - 88) + ' L' + (x + 30) + ',' + (y - 60), '#0d9488', 9, ' stroke-linecap="round" stroke-linejoin="round"') + dot(x + 18, y - 102, 11, '#f2c79b');
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', f = drag(c);
    if (c.game === 'fall') {
      s += diver(130, 150, c.chute) + KL.svg.arrow(280, 150, 280, 150 + W * 0.04, ORANGE, 6) + num(332, 180, W, 'N', ORANGE);
      s += f ? KL.svg.arrow(280, 134, 280, 134 - f * 0.04, RED, 6) + num(332, 118, f, 'N', RED) : '';
      s += dot(280, 142, 6, INK);
      if (done) s += '<g class="found" data-d="' + f + '">' + (f === W ? same(200, 250, 'a = 0', GREEN) : KL.svg.arrow(200, f > W ? 262 : 218, 200, f > W ? 218 : 262, GREEN, 6) + same(226, 248, 'a', GREEN)) + '</g>';
      return s;
    }
    s += path('M14,160 H386', '#94a3b8', 5) + rider(180, 158) + KL.svg.arrow(240, 60, 240 + 40 * c.v, 60, GREEN, 6) + same(226, 52, 'v', GREEN);
    if (done) s += '<g class="found" data-d="' + f + '">' + '<rect x="30" y="182" width="' + START * 2.4 + '" height="22" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2"/>' + num(START * 2.4 + 76, 201, START, 'N', GREY) + '<rect x="30" y="226" width="' + r1(f * 2.4) + '" height="22" fill="#fca5a5" stroke="' + INK + '" stroke-width="2"/>' + num(r1(f * 2.4 + 76), 245, f, 'N', RED) + '</g>';
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-drag-w', '.p10dg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10dg .wk-seg{flex-wrap:wrap}.p10dg .wk-seg button{min-height:46px;min-width:48px}.p10dg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10dg'), redraw = [];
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

  mount.model = { marks: marks, FALLS: FALLS, RIDES: RIDES, GAMES: GAMES, NEED: NEED, W: W, START: START, drag: drag, diver: diver, rider: rider, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-drag/air-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
