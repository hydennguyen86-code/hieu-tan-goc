/* Widget for b11-scoliosis: (1) does this sign need a doctor; (2) what the measured angle leads to.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** sign game: k = 0 get it checked, 1 normal, 2 go at once. angle game: w = 0 follow up, 1 a brace, 2 discuss surgery. */
  function found(c) { return c.game === 'sign' ? c.k : c.w; }
  var WAYS = [q('Hẹn đi khám', 'Book a check-up'), q('Bình thường', 'Normal'), q('Đi cấp cứu ngay', 'Emergency, go now')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'sign', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var SIGNS = [
    g1('a1', 0, 0, 'Đứng thẳng mà vai phải luôn cao hơn hẳn', 'Standing straight, the right shoulder is always clearly higher', q('Chưa chắc là vẹo, nên phải đo.', 'It may not be scoliosis, so measure.')),
    g1('a2', 2, 2, 'Đau lưng, hai chân tê yếu, không nhịn tiểu được', 'Back pain with numb, weak legs and no bladder control', q('Dây thần kinh có thể đang bị chèn.', 'Nerves may be getting squeezed.')),
    g1('a3', 2, 2, 'Ngã từ trên cao, đau lưng, không nhấc chân nổi', 'A fall from a height, back pain, legs will not lift', q('Để nằm yên, gọi 115.', 'Keep the person still and call 115.')),
    g1('a4', 1, 1, 'Mỏi lưng sau buổi dọn nhà, hôm sau hết', 'A tired back after house cleaning, gone next day', q('Cơ mệt rồi tự hồi phục.', 'Tired muscles recover by themselves.')),
    g1('a5', 1, 1, 'Nhìn từ bên hông, lưng cong nhẹ như chữ S', 'Seen from the side, the back curves gently like an S', q('Lưng ai nhìn ngang cũng cong vậy.', 'Everyone’s back looks so from the side.')),
    g1('a6', 0, 0, 'Cạp quần lúc nào cũng xệ về một bên', 'Trousers always sit lower on one side', q('Có thể hông lệch hay hai chân dài khác nhau.', 'Hips may tilt, or legs differ in length.'))
  ];
  var CARE = [q('Theo dõi, đo lại', 'Watch and measure again'), q('Thường đeo áo nẹp', 'Usually a brace'), q('Bàn chuyện mổ', 'Discuss surgery')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'angle', w: w, opts: CARE, answer: answer, ask: q(vi, e), why: why }; }
  var ANGLES = [
    g2('b1', 2, 2, 'Đang tuổi lớn, góc 62°', 'Still growing, angle 62°', q('Cong nhiều, nẹp khó giữ nổi.', 'A big curve that a brace can hardly hold.')),
    g2('b2', 0, 0, 'Đang tuổi lớn, góc 14°', 'Still growing, angle 14°', q('Cong nhẹ, nhiều bạn không bao giờ nặng thêm.', 'A mild curve; many never get worse.')),
    g2('b3', 0, 0, 'Đang tuổi lớn, góc 19°', 'Still growing, angle 19°', q('Vẫn nhẹ, nhưng đừng bỏ hẹn.', 'Still mild, but keep the appointments.')),
    g2('b4', 1, 1, 'Đang tuổi lớn, góc 31°', 'Still growing, angle 31°', q('Nẹp giúp nhiều đường cong thôi nặng thêm.', 'A brace keeps many curves from growing.')),
    g2('b5', 1, 1, 'Đang tuổi lớn, góc 36°', 'Still growing, angle 36°', q('Đeo càng đủ giờ càng có ích.', 'The more hours worn, the more it helps.')),
    g2('b6', 2, 2, 'Đang tuổi lớn, góc 55°', 'Still growing, angle 55°', q('Bác sĩ và gia đình cùng cân nhắc.', 'Doctors and family weigh it up together.'))
  ];
  var GAMES = [
    { id: 'sign', task: 'b11sc-t1', name: q('Có cần đi khám', 'Does it need a doctor'), rule: q('Gặp chuyện này thì làm gì?', 'What should you do about this?'), cases: SIGNS },
    { id: 'angle', task: 'b11sc-t2', name: q('Góc này thì sao', 'What about this angle'), rule: q('Bác sĩ thường làm gì với góc này?', 'What do doctors usually do at this angle?'), cases: ANGLES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function spine(b) {
    var s = '', i, x, y, m;
    for (i = 0; i < 9; i++) {
      y = 36 + i * 25; x = 200 + b * Math.sin(i / 8 * Math.PI); m = -b * 0.0095 * Math.cos(i / 8 * Math.PI);
      s += '<path d="M' + (x - 20).toFixed(1) + ',' + (y - 20 * m - 8).toFixed(1) + ' L' + (x + 20).toFixed(1) + ',' + (y + 20 * m - 8).toFixed(1) + ' L' + (x + 20).toFixed(1) + ',' + (y + 20 * m + 8).toFixed(1) + ' L' + (x - 20).toFixed(1) + ',' + (y - 20 * m + 8).toFixed(1) + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="5"/>';
    }
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdf4"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'sign') {
      if (n === 0) return s + '<circle cx="182" cy="120" r="62" fill="#ffffff" stroke="' + BLUE + '" stroke-width="14"/>' + path('M228,166 L286,226', BLUE, 20) + '</g>';
      if (n === 1) return s + path('M126,142 L180,198 L282,84', GREEN, 20) + '</g>';
      return s + '<rect x="110" y="47" width="180" height="180" rx="26" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' + path('M200,82 V192 M145,137 H255', RED, 32) + '</g>';
    }
    if (n === 1) s += '<path d="M142,72 Q170,137 142,202 H282 Q264,137 282,72 Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="7"/>';
    return s + spine([18, 34, 74][n]) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-scoliosis-w', '.b11sc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11sc .wk-seg{flex-wrap:wrap}.b11sc .wk-seg button{min-height:46px;min-width:48px}.b11sc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11sc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SIGNS: SIGNS, ANGLES: ANGLES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-scoliosis/spine-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
