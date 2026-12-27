/* Widget for c11-carboxylic: (1) gas, reaction without gas or nothing with acetic acid; (2) ester, salt or acid.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|COO|COOH|CH₃COOH|CH₃COONa|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
    if (c.game === 'meet') return !c.out ? 2 : / H₂$| CO₂/.test(c.out) ? 0 : 1;
    return /COOH$/.test(c.f) ? 2 : /Na$/.test(c.f) ? 1 : 0;
  }
  var MEET = [q('Sủi bọt khí', 'Gas bubbles'), q('Phản ứng, không có khí', 'It reacts, no gas'), q('Không phản ứng', 'No reaction')];
  function meet(id, plus, out, answer, ask, why) { return { id: id, game: 'meet', plus: plus, out: out, opts: MEET, answer: answer, ask: ask, why: why }; }
  var MEETS = [
    meet('a1', 'Na₂CO₃', '2 CH₃COONa + H₂O + CO₂', 0, q('Nhỏ giấm vào soda giặt. Thấy gì?', 'Drip vinegar on washing soda. What do you see?'), q('Acetic acid mạnh hơn carbonic acid nên đẩy được CO₂ ra.', 'Acetic acid is stronger than carbonic acid, so it drives out CO₂.')),
    meet('a2', 'Cu', '', 2, q('Thả đồng sạch vào giấm. Thấy gì?', 'Drop clean copper into vinegar. What do you see?'), q('Đồng đứng sau hydrogen trong dãy hoạt động.', 'Copper comes after hydrogen in the reactivity series.')),
    meet('a3', 'NaCl', '', 2, q('Trộn muối ăn vào giấm. Thấy gì?', 'Mix table salt into vinegar. What do you see?'), q('Acid yếu không đẩy được HCl ra khỏi muối.', 'A weak acid cannot push HCl out of its salt.')),
    meet('a4', 'NaOH', 'CH₃COONa + H₂O', 1, q('Rót giấm vào dung dịch kiềm. Thấy gì?', 'Pour vinegar into an alkali solution. What do you see?'), q('Trung hoà: cốc ấm lên, ra muối và nước.', 'Neutralisation: the beaker warms, giving a salt and water.')),
    meet('a5', 'CuO', '(CH₃COO)₂Cu + H₂O', 1, q('Bột CuO đen gặp giấm ấm. Thấy gì?', 'Black CuO powder meets warm vinegar. What do you see?'), q('Bột đen tan dần, dung dịch hoá xanh lam.', 'The black powder slowly dissolves and the solution turns blue.')),
    meet('a6', 'Mg', '(CH₃COO)₂Mg + H₂', 0, q('Thả dải magnesium vào giấm. Thấy gì?', 'Drop magnesium ribbon into vinegar. What do you see?'), q('Magnesium đẩy hydrogen ra.', 'Magnesium pushes hydrogen out.'))
  ];
  var FAM = [q('Ester', 'An ester'), q('Muối', 'A salt'), q('Acid', 'An acid')];
  function fam(id, f, answer, ask, why) { return { id: id, game: 'fam', f: f, opts: FAM, answer: answer, ask: ask, why: why }; }
  var FAMS = [
    fam('b1', 'H–COOH', 2, q('Chất trong nọc nhiều loài kiến. Thuộc họ nào?', 'Found in the venom of many ants. Which family?'), q('Formic acid, chất nhỏ nhất của họ.', 'Formic acid, the smallest of the family.')),
    fam('b2', 'CH₃COO–C₂H₅', 0, q('Có trong dung môi pha sơn, mùi thơm nhẹ. Thuộc họ nào?', 'Used in paint thinner, with a light sweet smell. Which family?'), q('Chỗ của H đã thay bằng nhóm C₂H₅.', 'The place of H is taken by C₂H₅.')),
    fam('b3', 'C₃H₇COO–CH₃', 0, q('Có mùi giống táo. Thuộc họ nào?', 'It smells of apples. Which family?'), q('Nhiều mùi trái cây là do họ này tạo ra.', 'Many fruit smells come from this family.')),
    fam('b4', 'C₁₇H₃₅COO–Na', 1, q('Thành phần chính của bánh xà phòng. Thuộc họ nào?', 'The main part of a bar of soap. Which family?'), q('H đã nhường chỗ cho ion Na⁺.', 'H has given way to the ion Na⁺.')),
    fam('b5', 'C₆H₅COO–Na', 1, q('Ghi trên nhãn tương ớt là E211, chất bảo quản. Thuộc họ nào?', 'Listed on chilli sauce as E211, a preservative. Which family?'), q('Sodium benzoate, muối của benzoic acid.', 'Sodium benzoate, the salt of benzoic acid.')),
    fam('b6', 'CH₂=CH–COOH', 2, q('Nguyên liệu làm hạt siêu thấm trong tã. Thuộc họ nào?', 'Used to make the absorbing beads in nappies. Which family?'), q('Có nối đôi, nhưng nhóm COOH vẫn còn nguyên H.', 'It has a double bond, yet its COOH still keeps the H.'))
  ];
  var GAMES = [
    { id: 'meet', task: 'c11ca-t1', name: q('Giấm gặp ai', 'Who vinegar meets'), rule: q('Kim loại đứng trước H, oxide, kiềm và muối carbonate đều phản ứng.', 'Metals before H, oxides, alkalis and carbonates all react.'), cases: MEETS },
    { id: 'fam', task: 'c11ca-t2', name: q('Chỗ của H', 'The place of H'), rule: q('Nhìn sau COO: còn H là acid, kim loại là muối, gốc carbon là ester.', 'Look after COO: H means acid, a metal means salt, a carbon group means ester.'), cases: FAMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'fam') {
      s += big(200, 110, c.f, INK, 38);
      return !done ? s : s + '<g class="found" data-n="' + n + '"><rect x="90" y="160" width="220" height="60" rx="14" fill="' + ['#fef08a', '#bfdbfe', '#fecaca'][n] + '" stroke="' + INK + '" stroke-width="4"/>' + big(200, 202, ['COO–C', 'COO–Na', 'COO–H'][n], INK, 34) + '</g>';
    }
    s += big(200, 50, 'CH₃COOH + ' + c.plus, INK, 30) + '<path d="M140,84 V190 H260 V84" fill="none" stroke="' + INK + '" stroke-width="6"/><rect x="143" y="116" width="114" height="71" fill="' + (done && c.plus === 'CuO' ? '#93c5fd' : '#fef9c3') + '"/>';
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? [[165, 170], [185, 148], [205, 166], [225, 140], [240, 164], [180, 126], [212, 124]].map(function (p) { return dot(p[0], p[1], 7, '#fff'); }).join('') : n === 2 ? path('M176,130 L224,176 M224,130 L176,176', RED, 9) : '') + (c.out ? big(200, 242, c.out, GREEN, 27) : '') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-carboxylic-w', '.c11ca .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11ca .wk-seg{flex-wrap:wrap}.c11ca .wk-seg button{min-height:46px;min-width:48px}.c11ca .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11ca'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MEETS: MEETS, FAMS: FAMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-carboxylic/acid-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
