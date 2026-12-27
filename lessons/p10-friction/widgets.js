/* Widget for p10-friction: (1) how large is the friction on a pushed crate, (2) what one change does to sliding friction.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from friction(c)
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
  var MAX = 40, SLIDE = 30;   // the crate starts to slide above MAX newtons; while it slides the friction is SLIDE
  /** push in N; moving: does the crate slide? */
  function shove(id, push, moving, keys, answer, ask, why) { return { id: id, game: 'shove', push: push, moving: moving, keys: keys, opts: keys.map(function (n) { return q(n + ' N', n + ' N'); }), answer: answer, ask: ask, why: why }; }
  var SHOVES = [
    shove('j1', 0, false, [0, 30, 40], 0, q('Chưa ai đẩy, thùng đứng yên.', 'Nobody pushes; the crate is at rest.'), q('Không có gì để cản thì ma sát cũng không có.', 'With nothing to resist, there is no friction.')),
    shove('j2', 20, false, [40, 30, 20], 2, q('Đẩy 20 N, thùng vẫn yên.', 'Push with 20 N: still at rest.'), q('Đứng yên thì hai lực cân bằng, nên ma sát bằng đúng lực đẩy.', 'At rest the forces balance, so friction equals the push.')),
    shove('j3', 35, false, [40, 30, 35], 2, q('Đẩy 35 N, thùng vẫn yên.', 'Push with 35 N: still at rest.'), q('Ma sát nghỉ tự tăng theo lực đẩy, chưa chạm mức cao nhất.', 'Static friction grows with the push and is not at its limit yet.')),
    shove('j4', 50, true, [50, 30, 40], 1, q('Đẩy 50 N, thùng trượt.', 'Push with 50 N: the crate slides.'), q('Đã trượt thì ma sát tụt xuống mức ma sát trượt.', 'Once it slides, friction drops to its sliding value.')),
    shove('j5', 70, true, [70, 30, 40], 1, q('Đẩy 70 N, thùng trượt nhanh hơn.', 'Push with 70 N: it slides faster.'), q('Đẩy mạnh hơn hay trượt nhanh hơn, ma sát trượt vẫn vậy.', 'Harder push or higher speed: sliding friction is the same.')),
    shove('j6', 0, true, [30, 0, 40], 0, q('Con buông tay, thùng còn đang trượt.', 'You let go while the crate still slides.'), q('Còn trượt là còn ma sát trượt. Chính nó làm thùng dừng.', 'While it slides there is sliding friction. That is what stops it.'))
  ];
  var MORE = [q('Tăng', 'It grows'), q('Giảm', 'It drops'), q('Như cũ', 'No change')], BASE = [0.3, 100];
  /** The same crate after one change: mu and the pressing force n (N). art: which picture. */
  function change(id, art, mu, n, answer, ask, why) { return { id: id, game: 'change', art: art, mu: mu, n: n, opts: MORE, answer: answer, ask: ask, why: why }; }
  var CHANGES = [
    change('k1', 'fast', 0.3, 100, 2, q('Kéo cho thùng trượt nhanh gấp đôi.', 'Drag the crate twice as fast.'), q('Ma sát trượt gần như không phụ thuộc tốc độ.', 'Sliding friction hardly depends on speed.')),
    change('k2', 'stack', 0.3, 200, 0, q('Chất thêm một thùng y hệt lên trên.', 'Put an identical crate on top.'), q('Ép xuống sàn mạnh gấp đôi thì ma sát gấp đôi.', 'Pressed twice as hard, twice the friction.')),
    change('k3', 'rough', 0.6, 100, 0, q('Dán giấy nhám xuống sàn.', 'Stick sandpaper on the floor.'), q('Mặt nhám hơn thì hệ số ma sát lớn hơn.', 'A rougher surface has a larger coefficient.')),
    change('k4', 'soap', 0.1, 100, 1, q('Đổ nước xà phòng ra sàn.', 'Pour soapy water on the floor.'), q('Lớp nước tách hai mặt ra nên hệ số ma sát nhỏ đi.', 'The film keeps the surfaces apart, so the coefficient drops.')),
    change('k5', 'tilt', 0.3, 80, 1, q('Kéo bằng dây chếch lên thay vì kéo ngang.', 'Pull with a rope slanting upwards, not level.'), q('Dây nhấc bớt thùng lên, thùng ép sàn nhẹ hơn.', 'The rope lifts part of the weight, so the crate presses less.')),
    change('k6', 'flip', 0.3, 100, 2, q('Dựng thùng lên, cho nằm trên mặt nhỏ.', 'Stand the crate on its small face.'), q('Mặt chạm nhỏ đi nhưng lực ép vẫn thế, nên ma sát không đổi.', 'Less area but the same pressing force, so the friction is the same.'))
  ];
  var GAMES = [
    { id: 'shove', task: 'p10fr-t1', name: q('Ma sát bao nhiêu?', 'How much friction?'), rule: q('Đẩy quá 40 N thùng mới trượt. Lúc trượt, ma sát là 30 N.', 'It takes over 40 N to start the crate. While it slides, friction is 30 N.'), cases: SHOVES },
    { id: 'change', task: 'p10fr-t2', name: q('Đổi một thứ', 'Change one thing'), rule: q('Lúc đầu thùng trượt với ma sát 30 N. Đổi một thứ, ma sát trượt thế nào?', 'At first the crate slides with 30 N of friction. After one change, what happens to it?'), cases: CHANGES }
  ];
  var NEED = 4, GROUND = 170;

  function crate(x, y, w, h, c) { return '<rect x="' + (x - w / 2) + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" rx="4" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function friction(c) { return c.game === 'shove' ? (c.moving ? SLIDE : c.push) : Math.round(c.mu * c.n); }
  function shovePic(c, done) {
    var s = path('M14,' + GROUND + ' H386', '#94a3b8', 4) + crate(200, GROUND - 2, 90, 64), f = friction(c), k = 1.6;
    if (c.push) s += KL.svg.arrow(248, 138, 248 + c.push * k, 138, BLUE, 6) + num(Math.max(284, 248 + c.push * k / 2), 118, c.push, 'N', BLUE);
    s += c.moving ? KL.svg.arrow(170, 80, 230, 80, GREEN, 6) + same(200, 62, 'v', GREEN) : same(200, 74, 'v = 0', GREEN);
    if (done) s += '<g class="found" data-f="' + f + '">' + (f ? KL.svg.arrow(152, 158, 152 - f * k, 158, RED, 6) : dot(152, 158, 6, RED)) + num(110, 136, f, 'N', RED) + '</g>';
    return s;
  }
  function changePic(c, done) {
    var a = c.art, s = path('M14,' + GROUND + ' H386', a === 'rough' ? '#92400e' : a === 'soap' ? '#38bdf8' : '#94a3b8', a === 'rough' ? 9 : 5);
    s += a === 'flip' ? crate(200, GROUND - 4, 64, 90) : crate(200, GROUND - 4, 90, 64);
    if (a === 'stack') s += crate(200, GROUND - 68, 90, 64, '#fed7aa');
    if (a === 'soap') s += [60, 100, 300, 340].map(function (x) { return dot(x, 156, 6, '#e0f2fe'); }).join('');
    s += a === 'tilt' ? KL.svg.arrow(248, 130, 312, 98, BLUE, 6) : KL.svg.arrow(248, 134, 318, 134, BLUE, 6);
    if (a === 'fast') s += KL.svg.arrow(150, 76, 250, 76, GREEN, 6);
    if (done) { var f = friction(c); s += '<g class="found" data-f="' + f + '">' + KL.svg.arrow(150, 200, 150 - 30 * 1.6, 200, GREY, 6) + num(190, 208, 30, 'N', GREY) + KL.svg.arrow(150, 240, 150 - f * 1.6, 240, RED, 7) + num(190, 248, f, 'N', RED) + '</g>'; }
    return s;
  }
  var GREY = '#64748b';
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'shove' ? shovePic(c, done) : changePic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-friction-w', '.p10fr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10fr .wk-seg{flex-wrap:wrap}.p10fr .wk-seg button{min-height:46px;min-width:48px}.p10fr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10fr'), redraw = [];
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

  mount.model = { marks: marks, SHOVES: SHOVES, CHANGES: CHANGES, GAMES: GAMES, NEED: NEED, MAX: MAX, SLIDE: SLIDE, BASE: BASE, friction: friction, crate: crate, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-friction/crate-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
