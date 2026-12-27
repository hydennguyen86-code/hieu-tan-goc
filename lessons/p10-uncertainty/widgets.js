/* Widget for p10-uncertainty: (1) what sort of error; (2) which reading has the smaller relative error.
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
  /** kind game: a slip, the same shift every time, or a shift that changes. closer game: error divided by the value. */
  function kind(c) { return c.slip ? 2 : c.same ? 0 : 1; }
  function rel(p) { return p[1] / p[0] * 100; }
  function closer(c) { var l = rel(c.l), r = rel(c.r); return Math.abs(l - r) < 0.05 ? 2 : l < r ? 0 : 1; }
  function found(c) { return c.game === 'kind' ? kind(c) : closer(c); }
  var KT = [q('Lệch đều một phía', 'Same shift each time'), q('Lệch mỗi lần một kiểu', 'Different shift each time'), q('Làm nhầm', 'A slip')];
  function k1(id, same, slip, v, e, answer, why) { return { id: id, game: 'kind', same: same, slip: slip, opts: KT, answer: answer, ask: q(v, e), why: why }; }
  var KINDS = [
    k1('a1', true, false, 'Cái cân chưa đặt gì đã chỉ 30 g.', 'A scale reads 30 g with nothing on it.', 0, q('Lần nào cũng thừa đúng chừng ấy.', 'Every reading is too big by that much.')),
    k1('a2', false, true, 'Đo được 52 cm mà ghi vào vở là 25 cm.', 'The ruler shows 52 cm but 25 cm goes in the notebook.', 2, q('Ghi nhầm thì gạch đi, đo lại.', 'Cross out a wrong note and measure again.')),
    k1('a3', false, true, 'Nhìn nhầm hàng số inch thay vì centimét.', 'Someone reads the inch row instead of centimetres.', 2, q('Đọc nhầm thang, không phải lỗi của thước.', 'Wrong scale read; the ruler is fine.')),
    k1('a4', false, false, 'Thả tờ giấy rơi, gió lúc mạnh lúc nhẹ.', 'A sheet of paper falls while the breeze comes and goes.', 1, q('Mỗi lần thả, thời gian rơi lại khác.', 'Each drop takes a different time.')),
    k1('a5', false, false, 'Tay bấm đồng hồ lúc sớm, lúc muộn một chút.', 'The thumb on the stopwatch is now early, now late.', 1, q('Khi thừa khi thiếu, quanh giá trị thật.', 'Sometimes over, sometimes under the true value.')),
    k1('a6', true, false, 'Thước dây cũ bị giãn dài ra.', 'An old tape measure has stretched.', 0, q('Vạch thưa ra nên lần nào cũng đọc thiếu.', 'Its marks are spread out, so it always reads short.'))
  ];
  var CT = [q('Bên trái', 'The left'), q('Bên phải', 'The right'), q('Như nhau', 'The same')];
  function c1(id, l, r, unit, answer, why) { function s(p) { return p[0] + ' ± ' + p[1] + ' ' + unit; } return { id: id, game: 'closer', l: l, r: r, opts: CT, answer: answer, ask: q('Trái: ' + s(l) + '. Phải: ' + s(r) + '. So với cả số đo, bên nào lệch ít hơn?', 'Left: ' + s(l) + '. Right: ' + s(r) + '. Set against the whole value, which is off by less?'), why: why }; }
  var CLOSERS = [
    c1('b1', [100, 2], [50, 1], 'cm', 2, q('Đều là hai phần trăm.', 'Both are two per cent.')),
    c1('b2', [200, 1], [20, 1], 'g', 0, q('Cùng lệch một gam, nhưng bên trái nặng hơn nhiều.', 'Both are off by one gram, but the left weighs far more.')),
    c1('b3', [80, 2], [30, 3], 's', 0, q('Trái chưa tới ba phần trăm, phải tới mười.', 'Under three per cent on the left, ten on the right.')),
    c1('b4', [10, 1], [90, 3], 'cm', 1, q('Phải lệch nhiều hơn mà vẫn đúng hơn, vì số đo lớn.', 'The right is off by more yet does better, as the value is large.')),
    c1('b5', [40, 4], [70, 1], 'kg', 1, q('Một trên bảy mươi là rất nhỏ.', 'One in seventy is very small.')),
    c1('b6', [300, 6], [200, 4], 'm', 2, q('Chia ra đều được hai phần trăm.', 'Divide, and both give two per cent.'))
  ];
  var GAMES = [
    { id: 'kind', task: 'p10un-t1', name: q('Lệch kiểu nào', 'What sort of error'), rule: q('Đo lại mười lần thì chỗ lệch có y như cũ không? Hay là do người nhầm?', 'Measure ten times: is the shift the same? Or did someone slip?'), cases: KINDS },
    { id: 'closer', task: 'p10un-t2', name: q('Bên nào đúng hơn', 'Which is closer'), rule: q('Lấy phần lệch chia cho số đo.', 'Divide the error by the value.'), cases: CLOSERS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), xs;
    if (c.game === 'kind') {
      s += path('M36,200 H364', INK, 6) + path('M200,184 V216', GREEN, 10) + path('M80,190 V210 M120,190 V210 M160,190 V210 M240,190 V210 M280,190 V210 M320,190 V210', INK, 4);
      if (!done) return s + big(200, 140, '?', RED, 84);
      xs = n === 0 ? [[286, 160], [300, 136], [314, 160], [300, 108]] : n === 1 ? [[128, 150], [178, 120], [236, 150], [280, 116]] : [[186, 160], [200, 132], [214, 160], [336, 150]];
      return s + '<g class="found" data-n="' + n + '">' + xs.map(function (p, i) { return dot(p[0], p[1], 11, n === 2 && i === 3 ? '#f87171' : '#38bdf8'); }).join('') + (n === 2 ? path('M322,96 L350,124 M350,96 L322,124', RED, 9) : '') + '</g>';
    }
    s += path('M40,230 H360', INK, 5) + big(120, 58, c.l[0] + '±' + c.l[1], INK, 32) + big(280, 58, c.r[0] + '±' + c.r[1], INK, 32);
    if (!done) return s + big(200, 178, '?', RED, 84);
    return s + '<g class="found" data-n="' + n + '">' + [[90, rel(c.l), 0], [250, rel(c.r), 1]].map(function (b) { var h = b[1] * 13; return '<rect x="' + b[0] + '" y="' + (228 - h) + '" width="60" height="' + h + '" fill="' + (n === 2 || n === b[2] ? '#4ade80' : '#f87171') + '" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-uncertainty-w', '.p10un .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10un .wk-seg{flex-wrap:wrap}.p10un .wk-seg button{min-height:46px;min-width:48px}.p10un .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10un'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KINDS: KINDS, CLOSERS: CLOSERS, kind: kind, rel: rel, closer: closer, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-uncertainty/error-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
