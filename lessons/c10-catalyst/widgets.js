/* Widget for c10-catalyst: (1) the part something plays in a reaction; (2) how a change alters a catalysed fizz.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** role game: left = share still there afterwards, block = sticks on and stops the catalyst. speed game: a = area, h = how warm, f = free share of the surface; the starting glass is 1 for each. */
  function role(c) { return c.block ? 2 : c.left === 1 ? 0 : 1; }
  function speed(c) { var v = c.a * c.h * c.f; return v > 1 ? 0 : v < 1 ? 2 : 1; }
  function found(c) { return c.game === 'role' ? role(c) : speed(c); }
  var ROLE = [q('Chất xúc tác', 'A catalyst'), q('Chất bị dùng hết', 'Something used up'), q('Thứ phá xúc tác', 'A catalyst killer')];
  function g1(id, left, block, answer, vi, e, why) { return { id: id, game: 'role', left: left, block: block, opts: ROLE, answer: answer, ask: q(vi, e), why: why }; }
  var PARTS = [
    g1('a1', 1, false, 0, 'Bột đen MnO₂ thả vào nước oxy già', 'Black MnO₂ powder in hydrogen peroxide', q('Sủi xong, lọc ra vẫn còn nguyên.', 'After the fizz it can be filtered out whole.')),
    g1('a2', 1, true, 2, 'Chì trong xăng ngày xưa, phủ lên lưới kim loại ở ống xả', 'Lead in old petrol, coating the metal in an exhaust', q('Nó chiếm hết chỗ rồi ở lì.', 'It takes every place and will not leave.')),
    g1('a3', 1, true, 2, 'Lưu huỳnh bám lên sắt ở nhà máy phân đạm', 'Sulfur clinging to the iron in a fertiliser plant', q('Vì vậy khí phải lọc kĩ trước khi vào.', 'So the gas is cleaned well before it enters.')),
    g1('a4', 0, false, 1, 'Vỏ trứng trong ly giấm', 'Eggshell in a glass of vinegar', q('Vỏ mòn dần rồi biến mất.', 'The shell wears away and is gone.')),
    g1('a5', 0, false, 1, 'Xăng trong máy xe', 'Petrol in a car engine', q('Hết xăng thì phải đổ thêm.', 'When it runs out you must buy more.')),
    g1('a6', 1, false, 0, 'Sắt trong lò làm ammonia', 'Iron in an ammonia reactor', q('Một mẻ sắt dùng được nhiều năm.', 'A single load of iron serves for years.'))
  ];
  var SPEED = [q('Nhanh hơn', 'Faster'), q('Như cũ', 'The same'), q('Chậm hơn', 'Slower')];
  function g2(id, a, h, f, answer, vi, e, why) { return { id: id, game: 'speed', a: a, h: h, f: f, opts: SPEED, answer: answer, ask: q(vi, e), why: why }; }
  var TRIES = [
    g2('b1', 1, 1, 0.1, 2, 'Quét sơn gần kín viên đen trước khi thả', 'Paint over nearly all of the black lump first', q('Phân tử không còn chỗ để bám.', 'The molecules have no place to land.')),
    g2('b2', 20, 1, 1, 0, 'Nghiền viên đen thành bột mịn', 'Grind the black lump to fine powder', q('Vẫn ngần ấy gam mà nhiều mặt hơn hẳn.', 'The same grams, far more surface.')),
    g2('b3', 2, 1, 1, 0, 'Thả hai viên thay vì một', 'Drop in two lumps in place of one', q('Thêm chỗ bám thì thêm việc chạy cùng lúc.', 'More places, more work going on at once.')),
    g2('b4', 1, 1, 1, 1, 'Đổi ly nhựa thành ly giấy', 'Change the plastic cup for a paper cup', q('Thành ly không tham gia.', 'The wall of the cup takes no part.')),
    g2('b5', 1, 1, 1, 1, 'Dùng lại viên đen của lần trước, đã rửa sạch', 'Reuse the lump from last time, washed clean', q('Nó có mất gì đâu.', 'It has lost nothing.')),
    g2('b6', 1, 0.3, 1, 2, 'Ngâm ly trong chậu nước đá', 'Stand the cup in icy water', q('Có xúc tác rồi thì lạnh vẫn làm chậm.', 'Even with a catalyst, cold slows things.'))
  ];
  var GAMES = [
    { id: 'role', task: 'c10ct-t1', name: q('Ai là thợ', 'Who is the worker'), rule: q('Trong phản ứng, thứ này đóng vai gì?', 'What part does this play in the reaction?'), cases: PARTS },
    { id: 'speed', task: 'c10ct-t2', name: q('Sủi nhanh hay chậm', 'Fast or slow fizz'), rule: q('Ly oxy già đang sủi nhờ một viên đen. Đổi thế này thì sủi ra sao?', 'Peroxide is fizzing on a black lump. How does this change the fizz?'), cases: TRIES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function slab(c) { return '<rect x="100" y="176" width="200" height="34" rx="5" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, m;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'role') {
      if (n === 0) return s + slab('#94a3b8') + dot(150, 158, 16, '#7dd3fc') + dot(250, 158, 16, '#fda4af') + path('M200,140 V84 M184,100 L200,84 L216,100', GREEN, 8) + '</g>';
      if (n === 1) return s + '<rect x="103" y="140" width="194" height="70" rx="5" fill="none" stroke="#94a3b8" stroke-width="5" stroke-dasharray="12 9"/><rect x="104" y="188" width="46" height="20" rx="4" fill="#fb923c"/></g>';
      return s + slab('#94a3b8') + dot(124, 158, 16, '#475569') + dot(162, 158, 16, '#475569') + dot(200, 158, 16, '#475569') + dot(238, 158, 16, '#475569') + dot(276, 158, 16, '#475569') + '</g>';
    }
    s += '<path d="M136,70 L150,222 H250 L264,70" fill="#e0f2fe" stroke="' + INK + '" stroke-width="6"/><rect x="180" y="192" width="40" height="24" rx="5" fill="#1e293b"/>';
    m = n === 0 ? 12 : n === 1 ? 6 : 2;
    for (i = 0; i < m; i++) s += dot(172 + (i % 3) * 28, 172 - Math.floor(i / 3) * 26, 9, '#fff', 4);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-catalyst-w', '.c10ct .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10ct .wk-seg{flex-wrap:wrap}.c10ct .wk-seg button{min-height:46px;min-width:48px}.c10ct .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10ct'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PARTS: PARTS, TRIES: TRIES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-catalyst/fizz-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
