/* Widget for c11-carbonyl: (1) aldehyde, ketone or neither; (2) silver mirror, iodoform or neither.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|CO|CHO|HCHO|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function found(c) {
    if (c.game === 'kind') return /CHO$/.test(c.f) ? 0 : /–CO–/.test(c.f) ? 1 : 2;
    return /CHO$/.test(c.f) ? 0 : /^CH₃–CO–/.test(c.f) ? 1 : 2;
  }
  var KIND = [q('Aldehyde', 'An aldehyde'), q('Ketone', 'A ketone'), q('Không phải cả hai', 'Neither')];
  function kind(id, f, left, right, answer, ask, why) { return { id: id, game: 'kind', f: f, left: left, right: right, opts: KIND, answer: answer, ask: ask, why: why }; }
  var KINDS = [
    kind('a1', 'CH₃–CHO', 'CH₃', 'H', 0, q('Một bên của C=O là H. Đây là gì?', 'One side of C=O is H. What is it?'), q('Acetaldehyde, chất gây đau đầu sau khi uống rượu.', 'Acetaldehyde, behind the headache after drinking.')),
    kind('a2', 'CH₃–CH₂–OH', '', '', 2, q('Có O, nhưng O nối đơn với C. Đây là gì?', 'There is O, but singly bonded to C. What is it?'), q('Ethanol, không có C=O.', 'Ethanol, with no C=O.')),
    kind('a3', 'CH₃–COOH', 'CH₃', 'OH', 2, q('Có C=O, nhưng C ấy mang thêm OH. Đây là gì?', 'There is C=O, but that C also holds OH. What is it?'), q('Acetic acid trong giấm. OH ngay cạnh C=O tạo ra họ acid, bài sau con sẽ học.', 'Acetic acid in vinegar. OH beside C=O makes the acid family, coming next lesson.')),
    kind('a4', 'CH₃–CO–CH₃', 'CH₃', 'CH₃', 1, q('Hai bên C=O đều là CH₃. Đây là gì?', 'Both sides of C=O are CH₃. What is it?'), q('Acetone, chất nhỏ nhất của họ này.', 'Acetone, the smallest of its family.')),
    kind('a5', 'C₆H₅–CO–CH₃', 'C₆H₅', 'CH₃', 1, q('Một bên là vòng thơm, một bên là CH₃. Đây là gì?', 'An aromatic ring one side, CH₃ the other. What is it?'), q('Vòng thơm cũng nối bằng C, nên hai bên đều là C.', 'The aromatic ring joins through C, so both sides are C.')),
    kind('a6', 'C₆H₅–CHO', 'C₆H₅', 'H', 0, q('Vòng thơm một bên, H một bên. Đây là gì?', 'An aromatic ring one side, H the other. What is it?'), q('Benzaldehyde, có mùi hạnh nhân.', 'Benzaldehyde, which smells of almonds.'))
  ];
  var TEST = [q('Có gương bạc', 'A silver mirror'), q('Có kết tủa vàng', 'A yellow solid'), q('Không thử nào có', 'Neither test works')];
  function test(id, f, answer, ask, why) { return { id: id, game: 'test', f: f, opts: TEST, answer: answer, ask: ask, why: why }; }
  var TESTS = [
    test('b1', 'C₂H₅–CO–C₂H₅', 2, q('Hai bên đều là C₂H₅. Thử cả hai cách, thấy gì?', 'C₂H₅ on both sides. Try both tests. What shows?'), q('Không có CHO, cũng không có CH₃ sát bên C=O.', 'No CHO, and no CH₃ right beside C=O.')),
    test('b2', 'HCHO', 0, q('Formaldehyde, chất nhỏ nhất. Thấy gì?', 'Formaldehyde, the smallest. What shows?'), q('Hai bên đều là H nên bị oxi hoá rất dễ.', 'With H on both sides it is very easily oxidised.')),
    test('b3', 'C₂H₅–CHO', 0, q('Propanal, mạch ba C. Thấy gì?', 'Propanal, a three-C chain. What shows?'), q('Có CHO nên khử ion bạc thành bạc kim loại.', 'It has CHO, so it reduces silver ions to silver metal.')),
    test('b4', 'CH₃–CO–CH₃', 1, q('Acetone trong chai tẩy sơn. Thấy gì?', 'Acetone from nail polish remover. What shows?'), q('CH₃ sát bên C=O nhận iodine rồi tách ra, thành CHI₃ màu vàng.', 'CH₃ beside C=O takes iodine and breaks off as yellow CHI₃.')),
    test('b5', 'CH₃–CO–C₂H₅', 1, q('Mạch bốn C, C=O ở vị trí thứ hai. Thấy gì?', 'A four-C chain, C=O at the second place. What shows?'), q('Chỉ cần một bên là CH₃ là đủ.', 'CH₃ on just one side is enough.')),
    test('b6', 'CH₃–O–CH₃', 2, q('Có O nhưng không có C=O. Thấy gì?', 'There is O but no C=O. What shows?'), q('Đây là ether, cả hai phép thử đều cần C=O.', 'This is an ether; both tests need C=O.'))
  ];
  var GAMES = [
    { id: 'kind', task: 'c11cb-t1', name: q('Hai bên C=O', 'Either side of C=O'), rule: q('Có H ở một bên là aldehyde. Hai bên đều là C thì ketone.', 'H on one side: aldehyde. C on both sides: ketone.'), cases: KINDS },
    { id: 'test', task: 'c11cb-t2', name: q('Hai ống thử', 'Two test tubes'), rule: q('Ống bạc tìm CHO. Ống iodine và kiềm tìm CH₃–CO–.', 'The silver tube finds CHO. The iodine and alkali tube finds CH₃–CO–.'), cases: TESTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tube(x, fill, hit) { return '<path d="M' + (x - 24) + ',100 V206 Q' + x + ',240 ' + (x + 24) + ',206 V100 Z" fill="' + (hit ? fill : '#fff') + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'kind') {
      s += big(200, 246, c.f, INK, 34);
      s += c.left ? path('M193,96 V58 M207,96 V58 M184,120 L132,150 M216,120 L268,150', INK, 6) + dot(200, 112, 19, '#334155') + dot(200, 44, 18, '#dc2626') + big(92, 180, c.left, '#334155', 32) + big(306, 180, c.right, c.right === 'H' ? BLUE : c.right === 'OH' ? RED : '#334155', 32)
        : path('M90,130 H180 H270', INK, 6) + dot(90, 130, 19, '#334155') + dot(180, 130, 19, '#334155') + dot(276, 130, 18, '#dc2626');
      return !done ? s : s + '<g class="found" data-n="' + n + '"><rect x="20" y="20" width="60" height="26" rx="13" fill="' + ['#16a34a', '#2563eb', '#94a3b8'][n] + '"/></g>';
    }
    s += big(200, 54, c.f, INK, 36) + big(58, 164, 'Ag⁺', INK, 28) + big(346, 164, 'I₂', '#b45309', 28);
    s += tube(130, '#cbd5e1', done && n === 0) + tube(270, '#fde047', done && n === 1);
    return !done ? s : s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M116,116 V196', '#fff', 7) : n === 1 ? [[260, 206], [270, 214], [280, 204]].map(function (p) { return dot(p[0], p[1], 6, '#ca8a04'); }).join('') : path('M112,130 L148,190 M148,130 L112,190 M252,130 L288,190 M288,130 L252,190', RED, 7)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-carbonyl-w', '.c11cb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11cb .wk-seg{flex-wrap:wrap}.c11cb .wk-seg button{min-height:46px;min-width:48px}.c11cb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11cb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KINDS: KINDS, TESTS: TESTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-carbonyl/carbonyl-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
