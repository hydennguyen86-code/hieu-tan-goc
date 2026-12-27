/* Widget for c11-formula: (1) what two molecules share: atom ratio or molar mass; (2) CO2 against H2O when a substance burns.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  var SUB = '₀₁₂₃₄₅₆₇₈₉', MASS = { C: 12, H: 1, O: 16 };
  /** Atom counts of a formula such as C₆H₁₂O₆. */
  function atoms(f) { var a = { C: 0, H: 0, O: 0 }; f.replace(/([CHO])([₀-₉]*)/g, function (m, el, s) { a[el] += s ? +s.split('').map(function (d) { return SUB.indexOf(d); }).join('') : 1; return m; }); return a; }
  function molar(f) { var a = atoms(f); return a.C * MASS.C + a.H * MASS.H + a.O * MASS.O; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function simplest(f) { var a = atoms(f), g = gcd(gcd(a.C, a.H), a.O); return [a.C / g, a.H / g, a.O / g].join(':'); }
  /** Moles of CO2 and H2O from one mole. */
  function burn(f) { var a = atoms(f); return [a.C, a.H / 2]; }
  function found(c) {
    if (c.game === 'pair') return simplest(c.a) === simplest(c.b) ? 0 : molar(c.a) === molar(c.b) ? 1 : 2;
    var b = burn(c.a); return b[0] > b[1] ? 0 : b[0] < b[1] ? 1 : 2;
  }
  var SAME = [q('Cùng tỉ lệ nguyên tử', 'Same atom ratio'), q('Cùng khối lượng mol', 'Same molar mass'), q('Khác cả hai', 'Neither')];
  function pair(id, a, b, answer, ask, why) { return { id: id, game: 'pair', a: a, b: b, opts: SAME, answer: answer, ask: ask, why: why }; }
  var PAIRS = [
    pair('a1', 'CH₂O', 'C₆H₁₂O₆', 0, q('Formaldehyde và glucose giống nhau ở điểm nào?', 'What do formaldehyde and glucose share?'), q('Rút gọn C₆H₁₂O₆ cho 6 là ra CH₂O. Một chất độc, một chất nuôi cơ thể.', 'Divide C₆H₁₂O₆ by 6 and you get CH₂O. One is toxic, one feeds you.')),
    pair('a2', 'CH₄', 'C₂H₆', 2, q('Methane và ethane giống nhau ở điểm nào?', 'What do methane and ethane share?'), q('Tỉ lệ C và H là 1 : 4 và 1 : 3. Khối lượng là 16 và 30.', 'C to H is 1 : 4 and 1 : 3. The masses are 16 and 30.')),
    pair('a3', 'CH₄O', 'C₃H₈O', 2, q('Hai loại cồn này giống nhau ở điểm nào?', 'What do these two alcohols share?'), q('Cùng họ hàng, nhưng tỉ lệ và khối lượng đều khác.', 'They are relatives, but ratio and mass both differ.')),
    pair('a4', 'C₂H₆O', 'CH₂O₂', 1, q('Cồn và chất trong nọc kiến giống nhau ở điểm nào?', 'What do ethanol and the acid in ant stings share?'), q('Đều 46 g/mol. Chỉ cân phân tử thì không phân biệt được.', 'Both are 46 g/mol. Weighing molecules alone cannot tell them apart.')),
    pair('a5', 'C₃H₈', 'C₂H₄O', 1, q('Gas propane và acetaldehyde giống nhau ở điểm nào?', 'What do propane and acetaldehyde share?'), q('Một nguyên tử O nặng đúng bằng một C và bốn H.', 'One O weighs just as much as one C and four H.')),
    pair('a6', 'C₂H₂', 'C₆H₆', 0, q('Acetylene và benzene giống nhau ở điểm nào?', 'What do acetylene and benzene share?'), q('Cả hai đều một C với một H, nhưng phân tử benzene nặng gấp ba.', 'Both are one C to one H, but benzene is three times as heavy.'))
  ];
  var MORE = [q('CO₂ nhiều hơn', 'More CO₂'), q('H₂O nhiều hơn', 'More H₂O'), q('Bằng nhau', 'Equal')];
  function fire(id, a, answer, ask, why) { return { id: id, game: 'fire', a: a, opts: MORE, answer: answer, ask: ask, why: why }; }
  var FIRES = [
    fire('b1', 'C₂H₄', 2, q('Đốt hết C₂H₄. So số phân tử CO₂ và H₂O.', 'Burn C₂H₄ completely. Compare molecules of CO₂ and H₂O.'), q('H gấp đôi C, mà mỗi H₂O dùng hai H, nên bằng nhau.', 'There is twice as much H as C, and each H₂O uses two, so they match.')),
    fire('b2', 'C₆H₆', 0, q('Đốt hết C₆H₆. So số phân tử CO₂ và H₂O.', 'Burn C₆H₆ completely. Compare molecules of CO₂ and H₂O.'), q('6 CO₂ và 3 H₂O. Nhiều C ít H nên lửa hay có muội.', '6 CO₂ and 3 H₂O. Rich in C, poor in H: such flames tend to be sooty.')),
    fire('b3', 'C₄H₆', 0, q('Đốt hết C₄H₆. So số phân tử CO₂ và H₂O.', 'Burn C₄H₆ completely. Compare molecules of CO₂ and H₂O.'), q('4 CO₂ nhưng chỉ 3 H₂O.', '4 CO₂ but only 3 H₂O.')),
    fire('b4', 'CH₄', 1, q('Đốt hết CH₄. So số phân tử CO₂ và H₂O.', 'Burn CH₄ completely. Compare molecules of CO₂ and H₂O.'), q('1 CO₂ và 2 H₂O. Vì vậy đáy nồi lạnh đọng nước khi vừa bật bếp gas.', '1 CO₂ and 2 H₂O. That is why a cold pan gets wet over a gas flame.')),
    fire('b5', 'C₂H₆O', 1, q('Đốt hết C₂H₆O. So số phân tử CO₂ và H₂O.', 'Burn C₂H₆O completely. Compare molecules of CO₂ and H₂O.'), q('2 CO₂ và 3 H₂O. O có sẵn không làm đổi phép đếm C và H.', '2 CO₂ and 3 H₂O. The O already there does not change the count of C and H.')),
    fire('b6', 'C₆H₁₂O₆', 2, q('Đốt hết C₆H₁₂O₆. So số phân tử CO₂ và H₂O.', 'Burn C₆H₁₂O₆ completely. Compare molecules of CO₂ and H₂O.'), q('6 và 6. Cơ thể con cũng đốt glucose ra đúng như vậy.', '6 and 6. Your body burns glucose to just the same.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'c11fo-t1', name: q('Hai phân tử', 'Two molecules'), rule: q('C = 12, H = 1, O = 16. Đếm nguyên tử, rút gọn, rồi cộng khối lượng.', 'C = 12, H = 1, O = 16. Count atoms, simplify, then add up the mass.'), cases: PAIRS },
    { id: 'fire', task: 'c11fo-t2', name: q('Đốt rồi đếm', 'Burn and count'), rule: q('Mỗi C thành một CO₂. Hai H thành một H₂O.', 'Each C becomes one CO₂. Two H become one H₂O.'), cases: FIRES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  var TINT = { C: '#334155', H: '#f8fafc', O: '#ef4444' };
  /** All atoms of a molecule as small balls in rows of six. */
  function balls(f, x, y) { var a = atoms(f), l = [], s = ''; ['C', 'H', 'O'].forEach(function (k) { for (var i = 0; i < a[k]; i++) l.push(k); }); l.forEach(function (k, i) { s += '<circle cx="' + (x + (i % 6) * 26) + '" cy="' + (y + Math.floor(i / 6) * 26) + '" r="' + (k === 'H' ? 8 : 11) + '" fill="' + TINT[k] + '" stroke="' + INK + '" stroke-width="2.5"/>'; }); return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), b, i;
    if (c.game === 'pair') {
      s += big(100, 48, c.a, INK, 28) + big(300, 48, c.b, INK, 28) + balls(c.a, 36, 88) + balls(c.b, 236, 88) + path('M200,24 V250', '#94a3b8', 3);
      if (!done) return s;
      return s + '<g class="found" data-n="' + n + '" data-m="' + molar(c.a) + ';' + molar(c.b) + '" data-r="' + simplest(c.a) + ';' + simplest(c.b) + '">' + big(100, 212, simplest(c.a).split(':').join(' : '), GREEN, 27) + big(300, 212, simplest(c.b).split(':').join(' : '), GREEN, 27) + big(100, 252, molar(c.a) + ' g', RED, 27) + big(300, 252, molar(c.b) + ' g', RED, 27) + '</g>';
    }
    b = burn(c.a);
    s += big(100, 48, c.a, INK, 28) + balls(c.a, 36, 88) + go(204, 40, 254, 40, '#f97316') + big(320, 48, '+ O₂', INK, 27) + path('M20,176 H380', '#94a3b8', 3);
    if (!done) return s;
    s += '<g class="found" data-n="' + n + '" data-b="' + b.join(';') + '">' + big(60, 214, 'CO₂', INK, 25) + big(60, 254, 'H₂O', BLUE, 25);
    for (i = 0; i < b[0]; i++) s += dot(130 + i * 34, 206, 12, '#334155');
    for (i = 0; i < b[1]; i++) s += dot(130 + i * 34, 246, 12, '#38bdf8');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-formula-w', '.c11fo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11fo .wk-seg{flex-wrap:wrap}.c11fo .wk-seg button{min-height:46px;min-width:48px}.c11fo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11fo'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAIRS: PAIRS, FIRES: FIRES, atoms: atoms, molar: molar, simplest: simplest, burn: burn, balls: balls, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-formula/formula-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
