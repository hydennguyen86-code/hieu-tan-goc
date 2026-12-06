/* [Opus] m2-more-less widgets (grade 2, docs/LOP1-LOP2.md §3.4).
 * "bars": two bars of blocks, An (top) and Bin (bottom), lined up on the left. The part one bar has more than the
 * other gets a bracket with its size. The child gets a word problem (read aloud). For "how many does X have?" the
 * known bar is fixed and the child builds the other bar with −1 / +1 until the bracket matches the problem; then the
 * child picks + or −. For "how many more?" both bars are drawn and the child only picks the operation.
 * "Đề khác" moves to the next problem. Problem 2 is the trap: it says "nhiều hơn" and still needs a subtraction.
 * The pure model is KL.widgets['m2-more-less/bars'].model (tests/m2-more-less.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400, H: 240, X0: 80, CELL: 20, MAX: 15, AY: 64, BY: 150, BH: 36,
    /** the problems, in order. relation tells how the unknown bar (Bin) compares with the known one (An). */
    PROBLEMS: [
      { id: 'more', known: 9, relation: 'more', amount: 3, ask: 'other',
        text: { vi: 'An có 9 viên bi. Bin nhiều hơn An 3 viên. Bin có mấy viên?', en: 'An has 9 marbles. Bin has 3 more than An. How many does Bin have?' } },
      { id: 'trap', known: 9, relation: 'less', amount: 3, ask: 'other',
        text: { vi: 'An có 9 viên bi. An nhiều hơn Bin 3 viên. Bin có mấy viên?', en: 'An has 9 marbles. An has 3 more than Bin. How many does Bin have?' } },
      { id: 'less', known: 8, relation: 'less', amount: 2, ask: 'other',
        text: { vi: 'An có 8 viên bi. Bin ít hơn An 2 viên. Bin có mấy viên?', en: 'An has 8 marbles. Bin has 2 fewer than An. How many does Bin have?' } },
      { id: 'compare', a: 11, b: 7, ask: 'diff',
        text: { vi: 'An có 11 viên bi, Bin có 7 viên. An nhiều hơn Bin mấy viên?', en: 'An has 11 marbles and Bin has 7. How many more does An have?' } }
    ],
    /** how many more one has than the other */
    diff: function (a, b) { return Math.abs(a - b); },
    /** the answer of a problem */
    solve: function (p) {
      if (p.ask === 'diff') return model.diff(p.a, p.b);
      return p.relation === 'more' ? p.known + p.amount : p.known - p.amount;
    },
    /** '+' or '−' */
    opFor: function (p) { return p.ask !== 'diff' && p.relation === 'more' ? '+' : '−'; },
    /** the written sum of a problem, e.g. '9 − 3 = 6' or '11 − 7 = 4' */
    sumFor: function (p) {
      if (p.ask === 'diff') return Math.max(p.a, p.b) + ' − ' + Math.min(p.a, p.b) + ' = ' + model.solve(p);
      return p.known + ' ' + model.opFor(p) + ' ' + p.amount + ' = ' + model.solve(p);
    },
    /** the two bars at the start of a problem: [An, Bin]. The unknown bar starts as long as the known one. */
    start: function (p) { return p.ask === 'diff' ? [p.a, p.b] : [p.known, p.known]; },
    /** the bracket over the extra part: which bar is longer ('a', 'b' or null), from / to in blocks, size */
    bracket: function (a, b) { return { side: a > b ? 'a' : a < b ? 'b' : null, from: Math.min(a, b), to: Math.max(a, b), n: Math.abs(a - b) }; },
    x: function (i) { return model.X0 + i * model.CELL; }
  };

  function bars(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-more-less', '.mlb{display:flex;flex-direction:column;gap:.7rem}.mlb svg{width:100%;height:auto;display:block}' +
      '.mlb-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.mlb .wk-btn{min-height:56px;font-size:1.1rem;font-weight:800;min-width:3.5rem}' +
      '.mlb-n{font-size:1.4rem;font-weight:900;min-width:5.5rem;text-align:center}.mlb-q{font-size:1.25rem;font-weight:700;text-align:center;line-height:1.35}' +
      '.mlb-sum{font-size:2.2rem;font-weight:900;text-align:center;line-height:1.1;min-height:2.6rem}.mlb-op{min-width:5rem!important;font-size:1.8rem!important}');
    var st = { k: 0, a: 0, b: 0, solved: false };
    var wrap = h('div.mlb'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'mlb-msg' });
    var qBox = h('div.mlb-q', { 'data-role': 'mlb-problem' }), sum = h('div.mlb-sum', { 'data-role': 'mlb-sum' });
    function say(x) { KL.ui.clear(msg).appendChild(bi(x)); if (KL.speak) KL.speak.say(x); }
    var svg = S.create(model.W, model.H, { alt: { vi: 'Hai thanh khối của An và Bin', en: 'Two bars of blocks for An and Bin' } });
    svg.setAttribute('data-role', 'mlb-board');

    function btn(text, role, label, onClick) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': role, 'aria-label': label ? KL.i18n.plain(label) : null }, typeof text === 'string' ? h('span', { text: text }) : bi(text));
      b.addEventListener('click', onClick);
      return b;
    }
    var bMinus = btn('− 1', 'b-minus', { vi: 'Thanh của Bin bớt 1', en: 'Bin\'s bar down' }, function () { setB(st.b - 1); });
    var bPlus = btn('+ 1', 'b-plus', { vi: 'Thanh của Bin thêm 1', en: 'Bin\'s bar up' }, function () { setB(st.b + 1); });
    var opAdd = btn('+', 'op-add', { vi: 'Phép cộng', en: 'Add' }, function () { pick('+'); });
    var opSub = btn('−', 'op-sub', { vi: 'Phép trừ', en: 'Subtract' }, function () { pick('−'); });
    opAdd.classList.add('mlb-op'); opSub.classList.add('mlb-op');
    var nextP = btn({ vi: 'Đề khác', en: 'Next problem' }, 'next-problem', null, function () { load((st.k + 1) % model.PROBLEMS.length, true); });
    var hear = btn({ vi: 'Nghe đề', en: 'Hear it' }, 'hear', null, function () { say(prob().text); });
    var bBox = h('div.mlb-n', { 'data-role': 'mlb-b' });
    var bRow = h('div.mlb-row', null, [bMinus, bBox, bPlus]);

    function prob() { return model.PROBLEMS[st.k]; }
    /** the bars match the problem (for "how many more?" they always do) */
    function built() { var p = prob(); return p.ask === 'diff' || st.b === model.solve(p); }
    function load(k, speak) {
      st.k = k; var s = model.start(prob()); st.a = s[0]; st.b = s[1]; st.solved = false;
      KL.ui.clear(qBox).appendChild(bi(prob().text));
      KL.ui.clear(msg);
      draw();
      if (speak) say(prob().text);
    }
    function setB(v) {
      if (st.solved || prob().ask === 'diff') return;
      st.b = Math.max(0, Math.min(model.MAX, v));
      draw();
      if (built()) say({ vi: 'Hai thanh đã khớp với đề. Giờ con chọn phép cộng hay phép trừ.', en: 'The bars match the problem. Now choose add or subtract.' });
    }
    function pick(op) {
      var p = prob();
      if (st.solved) return;
      if (!built()) { say({ vi: 'Con dựng thanh của Bin cho khớp đề trước nhé.', en: 'First build Bin\'s bar to match the problem.' }); return; }
      if (op !== model.opFor(p)) {
        say(p.ask === 'diff' ? { vi: 'Hỏi nhiều hơn mấy viên là so sánh hai số, nên làm phép trừ.', en: 'How many more means comparing two numbers: subtract.' }
          : model.opFor(p) === '−' ? { vi: 'Thanh của Bin ngắn hơn thanh của An, nên làm phép trừ.', en: 'Bin\'s bar is shorter than An\'s, so subtract.' }
            : { vi: 'Thanh của Bin dài hơn thanh của An, nên làm phép cộng.', en: 'Bin\'s bar is longer than An\'s, so add.' });
        return;
      }
      st.solved = true;
      draw();
      say({ vi: model.sumFor(p) + '. ' + (p.ask === 'diff' ? 'An nhiều hơn Bin ' + model.solve(p) + ' viên.' : 'Bin có ' + model.solve(p) + ' viên.'),
        en: model.sumFor(p) + '. ' + (p.ask === 'diff' ? 'An has ' + model.solve(p) + ' more.' : 'Bin has ' + model.solve(p) + '.') });
      ctx.done(p.id);
    }
    function bar(n, y, fill, cls) {
      var s = '';
      for (var i = 0; i < n; i++) s += '<rect class="mlb-block ' + cls + '" x="' + model.x(i) + '" y="' + y + '" width="' + model.CELL + '" height="' + model.BH + '" fill="' + fill + '" stroke="#1e293b" stroke-width="1.5"/>';
      return s;
    }
    function draw() {
      var p = prob(), out = '<rect width="400" height="240" rx="16" fill="#f8fafc"/>';
      out += '<text x="12" y="' + (model.AY + 25) + '" font-size="26" font-weight="800" fill="#1e293b">An</text><text x="12" y="' + (model.BY + 25) + '" font-size="26" font-weight="800" fill="#1e293b">Bin</text>';
      out += bar(st.a, model.AY, '#fca5a5', 'mlb-a') + bar(st.b, model.BY, '#93c5fd', 'mlb-b');
      var br = model.bracket(st.a, st.b);
      if (br.side) {
        var x1 = model.x(br.from), x2 = model.x(br.to), up = br.side === 'a', y = up ? model.AY - 6 : model.BY + model.BH + 6, d = up ? -12 : 12;
        var showN = p.ask !== 'diff' || st.solved;
        out += '<path class="mlb-bracket" d="M' + x1 + ',' + y + ' v' + d + ' H' + x2 + ' v' + (-d) + '" fill="none" stroke="#dc2626" stroke-width="3.5"/>' +
          '<text class="mlb-gap" x="' + ((x1 + x2) / 2) + '" y="' + (up ? y - 20 : y + 40) + '" text-anchor="middle" font-size="28" font-weight="800" fill="#dc2626">' + (showN ? br.n : '?') + '</text>';
      }
      svg.innerHTML = out;
      svg.setAttribute('data-a', String(st.a)); svg.setAttribute('data-b', String(st.b)); svg.setAttribute('data-problem', p.id);
      bBox.textContent = 'Bin: ' + st.b;
      bRow.hidden = p.ask === 'diff';
      bMinus.disabled = st.solved || st.b <= 0; bPlus.disabled = st.solved || st.b >= model.MAX;
      opAdd.disabled = st.solved; opSub.disabled = st.solved;
      sum.textContent = st.solved ? model.sumFor(p) : '';
    }

    wrap.appendChild(qBox);
    wrap.appendChild(h('div.mlb-row', null, [hear, nextP]));
    wrap.appendChild(svg);
    wrap.appendChild(bRow);
    wrap.appendChild(h('div.mlb-row', null, [opAdd, opSub]));
    wrap.appendChild(sum);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    load(0, false);
    return { destroy: function () {} };
  }
  bars.model = model;
  KL.registerWidget('m2-more-less/bars', bars);
})(typeof window !== 'undefined' ? window : globalThis);
