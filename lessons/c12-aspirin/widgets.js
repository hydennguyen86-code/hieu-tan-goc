/* Widget for c12-aspirin: (1) how well aspirin keeps in a given place; (2) does a molecule have an ester group or a phenol OH.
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
  /** keep game: wet = can water get at it, hot = is it warm. group game: ester group, phenol OH. */
  function found(c) { return c.game === 'keep' ? (c.wet ? 1 : 0) + (c.hot ? 1 : 0) : (c.ester ? 0 : c.phenol ? 1 : 2); }
  var KEEP = [q('Còn tốt lâu', 'Keeps well'), q('Hư từ từ', 'Slowly breaks down'), q('Hư nhanh', 'Breaks down fast')];
  function g1(id, wet, hot, answer, vi, e, why) { return { id: id, game: 'keep', wet: wet, hot: hot, opts: KEEP, answer: answer, ask: q(vi, e), why: why }; }
  var KEEPS = [
    g1('a1', 0, 0, 0, 'Lọ đậy kín, để trên kệ khô mát', 'A closed bottle on a cool dry shelf', q('Không nước, không nóng.', 'No water, no heat.')),
    g1('a2', 1, 1, 2, 'Lọ hở nắp trong phòng tắm nước nóng', 'An open bottle in a steamy bathroom', q('Vừa ẩm vừa nóng, đủ cả hai.', 'Damp and hot: both at once.')),
    g1('a3', 1, 1, 2, 'Viên đã pha ra nước, để cạnh bếp', 'A tablet already in water, left by the stove', q('Nước ở ngay bên, lại được hâm nóng.', 'The water is right there, and it is being warmed.')),
    g1('a4', 1, 0, 1, 'Lọ hở nắp trong phòng ẩm mà mát', 'An open bottle in a damp, cool room', q('Có hơi nước nhưng mát nên chậm.', 'There is moisture, but the cool slows it.')),
    g1('a5', 0, 1, 1, 'Lọ kín bỏ quên trong xe phơi nắng', 'A closed bottle forgotten in a car in the sun', q('Kín vẫn còn chút hơi ẩm bên trong, và nóng thì mọi thứ nhanh hơn.', 'A little damp is sealed in, and heat speeds everything up.')),
    g1('a6', 0, 0, 0, 'Vỉ nhôm chưa bóc, cất trong ngăn tủ khô', 'An unopened foil strip in a dry drawer', q('Lá nhôm chặn hơi nước rất tốt.', 'Foil keeps water vapour out very well.'))
  ];
  var GROUP = [q('Có nhóm ester', 'Has an ester group'), q('Có OH gắn vòng thơm, không có ester', 'OH on a ring, no ester'), q('Không có cả hai', 'Has neither')];
  function g2(id, ester, phenol, answer, vi, e, why) { return { id: id, game: 'group', ester: ester, phenol: phenol, opts: GROUP, answer: answer, ask: q(vi, e), why: why }; }
  var GROUPS = [
    g2('b1', 0, 0, 2, 'Acetic acid, CH₃COOH', 'Acetic acid, CH₃COOH', q('Chỉ có nhóm acid.', 'It has an acid group and no more.')),
    g2('b2', 1, 0, 0, 'Dầu chuối, CH₃COO–C₅H₁₁', 'Banana oil, CH₃COO–C₅H₁₁', q('–COO– nối hai mảnh carbon.', '–COO– joins two carbon pieces.')),
    g2('b3', 1, 0, 0, 'Aspirin, CH₃COO–C₆H₄–COOH', 'Aspirin, CH₃COO–C₆H₄–COOH', q('Có cả nhóm acid, nhưng –COO– ở giữa là ester.', 'It has an acid group too, but the –COO– in the middle is an ester.')),
    g2('b4', 0, 1, 1, 'Salicylic acid, HO–C₆H₄–COOH', 'Salicylic acid, HO–C₆H₄–COOH', q('Đây là aspirin khi chưa gắn thêm mảnh nào.', 'This is aspirin before the extra piece goes on.')),
    g2('b5', 0, 1, 1, 'Paracetamol, HO–C₆H₄–NHCOCH₃', 'Paracetamol, HO–C₆H₄–NHCOCH₃', q('–NHCO– là amide, không phải ester.', '–NHCO– is an amide, not an ester.')),
    g2('b6', 0, 0, 2, 'Ethanol, C₂H₅OH', 'Ethanol, C₂H₅OH', q('OH này gắn vào carbon thường, không phải vòng thơm.', 'This OH sits on an ordinary carbon, not a ring.'))
  ];
  var GAMES = [
    { id: 'keep', task: 'c12as-t1', name: q('Cất thuốc ở đâu', 'Where to keep tablets'), rule: q('Aspirin cất như vậy thì ra sao?', 'Aspirin is kept like this. What happens to it?'), cases: KEEPS },
    { id: 'group', task: 'c12as-t2', name: q('Tìm nhóm chức', 'Find the group'), rule: q('Phân tử này có nhóm nào?', 'Which group does this molecule have?'), cases: GROUPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'keep') {
      for (var i = 0; i < 6; i++) {
        var x = 100 + (i % 3) * 100, y = i < 3 ? 88 : 188, bad = i < [0, 2, 5][n];
        s += '<circle cx="' + x + '" cy="' + y + '" r="36" fill="' + (bad ? '#fde68a' : '#fff') + '" stroke="' + INK + '" stroke-width="7"/>' + (bad ? path('M' + (x - 14) + ',' + (y - 20) + ' L' + (x + 4) + ',' + (y - 4) + ' L' + (x - 8) + ',' + (y + 8) + ' L' + (x + 12) + ',' + (y + 22), RED, 6) : path('M' + (x - 22) + ',' + y + ' H' + (x + 22), '#94a3b8', 5));
      }
      return s + '</g>';
    }
    if (n < 2) s += '<path d="M130,76 L184,107 V169 L130,200 L76,169 V107 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="7"/><circle cx="130" cy="138" r="30" fill="none" stroke="' + INK + '" stroke-width="5"/>' + path('M184,138 H226', INK, 7);
    if (n === 0) s += '<rect x="226" y="98" width="130" height="80" rx="16" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="7"/>' + big(291, 151, 'COO', GREEN, 40);
    if (n === 1) s += '<rect x="226" y="98" width="110" height="80" rx="16" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="7"/>' + big(281, 151, 'OH', ORANGE, 40);
    if (n === 2) s += path('M130,78 L270,198 M270,78 L130,198', RED, 14);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-aspirin-w', '.c12as .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12as .wk-seg{flex-wrap:wrap}.c12as .wk-seg button{min-height:46px;min-width:48px}.c12as .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12as'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KEEPS: KEEPS, GROUPS: GROUPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-aspirin/tablet-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
