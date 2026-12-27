/* Widget for c11-mirror: (1) same, mirror pair or different joining; (2) which forms a reaction gives.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** pair game: bond = joined up in the same way, fit = one can be turned to match the other. make game: hand = the product has a left and a right form, bias = something one-handed steers the reaction. */
  function found(c) { return c.game === 'pair' ? (!c.bond ? 2 : c.fit ? 0 : 1) : (!c.hand ? 2 : c.bias ? 0 : 1); }
  var PAIR = [q('Vẫn là một', 'Just the same thing'), q('Cặp trái – phải', 'A left–right pair'), q('Nối khác hẳn nhau', 'Joined up differently')];
  function g1(id, bond, fit, answer, vi, e, why) { return { id: id, game: 'pair', bond: bond, fit: fit, opts: PAIR, answer: answer, ask: q(vi, e), why: why }; }
  var PAIRS = [
    g1('a1', true, true, 0, 'Quả bóng trơn và hình của nó trong gương', 'A plain ball and its mirror image', q('Bóng tròn đều, xoay kiểu gì cũng khớp.', 'A plain ball matches however you turn it.')),
    g1('a2', false, false, 2, 'Rượu uống C₂H₅OH và khí CH₃OCH₃', 'Drinking alcohol C₂H₅OH and the gas CH₃OCH₃', q('Oxygen nằm ở chỗ khác. Đó là đồng phân cấu tạo.', 'The oxygen sits elsewhere: structural isomers.')),
    g1('a3', false, false, 2, 'Bốn C nối thẳng hàng và bốn C có nhánh', 'Four carbons in a line, and four with a branch', q('Đổi trật tự nối thì không cần tới gương.', 'The order of joining differs. No mirror needed.')),
    g1('a4', true, false, 1, 'Găng tay trái và găng tay phải', 'A left glove and a right glove', q('Đủ năm ngón như nhau mà đeo lẫn thì không vừa.', 'Same five fingers, yet they do not swap.')),
    g1('a5', true, false, 1, 'C gắn H, F, Cl, Br và hình trong gương của nó', 'C holding H, F, Cl, Br and its mirror image', q('Bốn nhóm khác hết nhau nên không xoay cho khớp được.', 'Four different groups, so no turning will match them.')),
    g1('a6', true, true, 0, 'Phân tử nước và hình trong gương của nó', 'A water molecule and its mirror image', q('Hai H giống nhau, xoay lại là khớp.', 'The two H atoms are alike. Turn it and it matches.'))
  ];
  var MAKE = [q('Gần như chỉ một dạng', 'Nearly all one form'), q('Hai dạng bằng nhau', 'Equal shares of both'), q('Chất này không có hai dạng', 'It has no two forms')];
  function g2(id, hand, bias, answer, vi, e, why) { return { id: id, game: 'make', hand: hand, bias: bias, opts: MAKE, answer: answer, ask: q(vi, e), why: why }; }
  var MAKES = [
    g2('b1', false, false, 2, 'Đốt hydrogen để làm ra nước', 'Burning hydrogen to make water', q('Nước không có trái phải.', 'Water has no left or right.')),
    g2('b2', true, true, 0, 'Tế bào của con tự làm ra một amino acid', 'Your cells build an amino acid', q('Enzyme cũng có chiều tay nên chỉ làm một kiểu.', 'Enzymes are one-handed too, so they make one kind.')),
    g2('b3', true, true, 0, 'Dùng chất xúc tác chỉ có dạng tay phải', 'Using a catalyst that is right-handed', q('Xúc tác lệch thì sản phẩm cũng lệch theo.', 'A one-sided catalyst gives a one-sided product.')),
    g2('b4', true, false, 1, 'Phản ứng trong bình, không có gì phân biệt trái phải', 'A reaction with nothing to tell left from right', q('Như tung đồng xu rất nhiều lần.', 'It is like tossing a coin a great many times.')),
    g2('b5', true, false, 1, 'Trộn hai lọ, mỗi lọ một dạng, lượng như nhau', 'Mixing two bottles, one form in each, same amounts', q('Trộn xong thì mỗi dạng một nửa.', 'You end up with half of each.')),
    g2('b6', false, false, 2, 'Đốt than ra khí CO₂', 'Burning coal to give CO₂', q('CO₂ thẳng hàng, soi gương vẫn là nó.', 'CO₂ is a straight line, the same in a mirror.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'c11gu-t1', name: q('Hai thứ này là sao', 'What are these two'), rule: q('So hai thứ này: chúng là gì của nhau?', 'Compare the two. How are they related?'), cases: PAIRS },
    { id: 'make', task: 'c11gu-t2', name: q('Làm ra dạng nào', 'Which form comes out'), rule: q('Làm xong thì trong bình có gì?', 'What is in the flask at the end?'), cases: MAKES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function mol(x, side) { return path('M' + x + ',122 V66 M' + x + ',122 L' + (x - 50 * side) + ',164 M' + x + ',122 L' + (x + 50 * side) + ',164', INK, 7) + '<path d="M' + x + ',122 L' + (x - 13) + ',204 H' + (x + 13) + ' Z" fill="' + INK + '"/><circle cx="' + x + '" cy="122" r="19" fill="#475569"/><circle cx="' + x + '" cy="58" r="17" fill="' + BLUE + '"/><circle cx="' + (x - 50 * side) + '" cy="168" r="17" fill="' + ORANGE + '"/><circle cx="' + (x + 50 * side) + '" cy="168" r="17" fill="' + GREEN + '"/><circle cx="' + x + '" cy="212" r="19" fill="#facc15"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'make') return s + (n === 0 ? mol(200, 1) : n === 1 ? path('M200,40 V234', '#94a3b8', 4) + mol(104, 1) + mol(296, -1) : path('M130,137 H270', INK, 9) + '<circle cx="130" cy="137" r="30" fill="' + RED + '"/><circle cx="270" cy="137" r="30" fill="' + RED + '"/><circle cx="200" cy="137" r="32" fill="#475569"/>') + '</g>';
    if (n === 0) return s + path('M120,112 H280 M120,166 H280', GREEN, 20) + '</g>';
    if (n === 1) return s + path('M200,40 V234', '#94a3b8', 4) + mol(104, 1) + mol(296, -1) + '</g>';
    return s + path('M130,68 L270,208 M270,68 L130,208', RED, 20) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-mirror-w', '.c11gu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11gu .wk-seg{flex-wrap:wrap}.c11gu .wk-seg button{min-height:46px;min-width:48px}.c11gu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11gu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAIRS: PAIRS, MAKES: MAKES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-mirror/hands', mount);
})(typeof window !== 'undefined' ? window : globalThis);
