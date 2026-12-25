/* Widget for m6-fraction-ops: guess a sum of two fractions, or choose the drawing that fits a story; the result is shown afterwards.
 * - Only the first guess on a case counts. A wrong one stays closed until ANOTHER case of the same tab is right on the first try.
 *   When every case left has been missed, all of them open again, so nobody gets stuck.
 * - Changing tab or choosing the same case again clears nothing.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 2;

  function gcd(a, b) {
    a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
    while (b !== 0) { var t = a % b; a = b; b = t; }
    return a || 1;
  }
  function norm(n, d) {
    if (d === 0) throw new Error('Zero denominator');
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d);
    return { n: n / g, d: d / g };
  }
  function add(a, b) { return norm(a.n * b.d + b.n * a.d, a.d * b.d); }
  function mul(a, b) { return norm(a.n * b.n, a.d * b.d); }
  function div(a, b) {
    if (b.n === 0) throw new Error('Division by zero fraction');
    return norm(a.n * b.d, a.d * b.n);
  }
  function fractionOf(frac, n) { return (n * frac.n) / frac.d; }
  function wholeFrom(frac, part) {
    if (frac.n === 0) throw new Error('Zero fraction');
    return (part * frac.d) / frac.n;
  }

  /* No sum and no story below is used by a question of the lesson. Wrong buttons are real slips: adding or multiplying the denominators,
   * subtracting, forgetting to change the numerators. The right button changes place, and no fixed rhythm of buttons finishes every tab. */
  var CASES = {
    'same-denom': [
      { id: 's1', a: [3, 8], b: [2, 8], choices: ['5/16', '5/8', '5/64', '1/8'] },
      { id: 's2', a: [1, 10], b: [6, 10], choices: ['7/10', '7/20', '5/10', '7/100'] },
      { id: 's3', a: [4, 15], b: [7, 15], choices: ['11/30', '3/15', '11/225', '11/15'] },
      { id: 's4', a: [3, 14], b: [2, 14], choices: ['1/14', '5/28', '5/14', '5/196'] }
    ],
    'diff-denom': [
      { id: 'd1', a: [1, 4], b: [1, 6], choices: ['2/10', '2/12', '5/12', '2/24'] },
      { id: 'd2', a: [1, 2], b: [3, 8], choices: ['4/10', '7/8', '4/8', '4/16'] },
      { id: 'd4', a: [2, 5], b: [1, 4], choices: ['13/20', '3/9', '3/20', '9/20'] },
      { id: 'd3', a: [3, 10], b: [1, 2], choices: ['4/12', '4/10', '4/20', '8/10'] }
    ],
    /* draw[i] = what drawing A, B, C puts the known number on: the whole bar, the coloured part, or one cell */
    'two-probs': [
      { id: 'w1', kind: 'whole', n: 4, d: 7, given: 28, result: 16, draw: ['whole', 'one', 'part'], choices: ['A', 'B', 'C'],
        story: { vi: 'Cuộn dây dài 28 m. Cô giáo dùng 4/7 cuộn dây để buộc quà.', en: 'A roll of string is 28 m long. The teacher uses 4/7 of the roll to tie presents.' },
        fact: { vi: '28 m là cả cuộn dây. Tìm một phần thì nhân: đã dùng 16 m.', en: '28 m is the whole roll. To find a part, multiply: 16 m were used.' } },
      { id: 'p1', kind: 'part', n: 3, d: 4, given: 27, result: 36, draw: ['one', 'part', 'whole'], choices: ['A', 'B', 'C'],
        story: { vi: 'Trong hộp có 27 viên kẹo chanh, bằng 3/4 số kẹo của hộp.', en: 'A box has 27 lemon sweets, which is 3/4 of the sweets in the box.' },
        fact: { vi: '27 viên chỉ là một phần. Tìm cả hộp thì chia: có 36 viên kẹo.', en: '27 sweets are only a part. To find the whole box, divide: there are 36 sweets.' } },
      { id: 'w2', kind: 'whole', n: 3, d: 8, given: 56, result: 21, draw: ['part', 'one', 'whole'], choices: ['A', 'B', 'C'],
        story: { vi: 'Mảnh vườn rộng 56 m². Ông trồng hoa trên 3/8 mảnh vườn.', en: 'A garden covers 56 m². Grandpa plants flowers on 3/8 of the garden.' },
        fact: { vi: '56 m² là cả mảnh vườn. Tìm một phần thì nhân: 21 m² trồng hoa.', en: '56 m² is the whole garden. To find a part, multiply: 21 m² have flowers.' } },
      { id: 'p2', kind: 'part', n: 4, d: 9, given: 20, result: 45, draw: ['whole', 'part', 'one'], choices: ['A', 'B', 'C'],
        story: { vi: 'Trong thùng đang có 20 lít nước, đầy tới 4/9 thùng.', en: 'A tank now holds 20 litres of water, filling 4/9 of the tank.' },
        fact: { vi: '20 lít chỉ là một phần. Tìm cả thùng thì chia: thùng chứa được 45 lít.', en: '20 litres are only a part. To find the whole tank, divide: it holds 45 litres.' } }
    ]
  };
  var MODES = ['same-denom', 'diff-denom', 'two-probs'];

  /** Both fractions cut into the same parts: { d, a, b, sum } */
  function common(c) {
    var d = c.a[1] * c.b[1] / gcd(c.a[1], c.b[1]), a = c.a[0] * d / c.a[1], b = c.b[0] * d / c.b[1];
    return { d: d, a: a, b: b, sum: a + b };
  }
  function answer(mode, c) {
    if (mode === 'two-probs') return c.choices[c.draw.indexOf(c.kind)];
    var k = common(c);
    return k.sum + '/' + k.d;
  }

  function createState() {
    var s = { mode: MODES[0], at: {}, guess: {}, solved: {}, locked: {}, again: {} };
    MODES.forEach(function (m) { s.at[m] = 0; s.guess[m] = {}; s.solved[m] = {}; s.locked[m] = {}; s.again[m] = false; });
    return s;
  }
  function current(state) { return CASES[state.mode][state.at[state.mode]]; }

  /* Every case left was missed: they open again, but only once the child leaves the result now on screen. */
  function reopen(state, mode) {
    if (!state.again[mode]) return;
    state.again[mode] = false;
    Object.keys(state.locked[mode]).forEach(function (id) { delete state.guess[mode][id]; });
    state.locked[mode] = {};
  }
  function choose(state, idx) { reopen(state, state.mode); state.at[state.mode] = idx; }

  /* The next case that can still be guessed, else the next one. */
  function nextIdx(state) {
    var m = state.mode, list = CASES[m];
    for (var k = 1; k <= list.length; k++) {
      var i = (state.at[m] + k) % list.length;
      if (state.guess[m][list[i].id] === undefined || (state.again[m] && state.locked[m][list[i].id])) return i;
    }
    return (state.at[m] + 1) % list.length;
  }

  function guess(state, value) {
    var m = state.mode, c = current(state), g = state.guess[m];
    if (g[c.id] !== undefined) return false;   // this case is already used up
    g[c.id] = value;
    if (value === answer(m, c)) {
      state.solved[m][c.id] = true;
      Object.keys(state.locked[m]).forEach(function (id) { delete g[id]; });
      state.locked[m] = {};
      return true;
    }
    state.locked[m][c.id] = true;
    state.again[m] = CASES[m].every(function (x) { return state.solved[m][x.id] || state.locked[m][x.id]; });
    return true;
  }

  /* Tab 3 needs one story of each kind, so one lucky kind cannot finish it. */
  function count(state, mode) {
    var seen = {};
    CASES[mode].forEach(function (c) { if (state.solved[mode][c.id]) seen[mode === 'two-probs' ? c.kind : c.id] = true; });
    return Object.keys(seen).length;
  }
  function tasksDone(state) {
    if (!state) return [];
    var old = { 'same-denom': state.triedSame, 'diff-denom': state.triedDiff, 'two-probs': state.triedTwoProbs };
    return MODES.filter(function (m) { return old[m] || (state.solved && count(state, m) >= NEED); });
  }

  var model = {
    NEED: NEED, MODES: MODES, CASES: CASES, add: add, mul: mul, div: div, fractionOf: fractionOf, wholeFrom: wholeFrom, common: common, answer: answer,
    createState: createState, current: current, choose: choose, nextIdx: nextIdx, guess: guess, count: count, tasksDone: tasksDone
  };

  /* ---------- pictures (viewBox 400) ---------- */
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#c2410c', SOFTB = '#93c5fd', SOFTG = '#86efac';
  function txt(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 23) + '" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  function fw(f) { return Math.max(String(f[0]).length, String(f[1]).length) * 14.3 + 8; }
  function fr(cx, y, f, fill) {
    var w = fw(f) / 2;
    return txt(cx, y - 6, f[0], fill) + '<line x1="' + (cx - w).toFixed(1) + '" y1="' + y + '" x2="' + (cx + w).toFixed(1) + '" y2="' + y + '" stroke="' + (fill || INK) + '" stroke-width="2.5"/>' + txt(cx, y + 23, f[1], fill);
  }
  function eq(cx, y, parts) {
    var ws = parts.map(function (p) { return typeof p === 'string' ? p.length * 14.3 + 15 : fw(p) + 4; }), x = cx - ws.reduce(function (a, b) { return a + b; }, 0) / 2;
    return parts.map(function (p, i) { var c = +(x + ws[i] / 2).toFixed(1); x += ws[i]; return typeof p === 'string' ? txt(c, y + 8, p) : fr(c, y, p); }).join('');
  }
  function svg(h, inner) { return '<svg viewBox="0 0 400 ' + h + '" aria-hidden="true">' + inner + '</svg>'; }
  /** n equal cells; paint(i) = [colour, class] */
  function bar(x, y, w, h, n, paint) {
    var s = '';
    for (var i = 0; i < n; i++) { var p = paint(i); s += '<rect class="' + p[1] + '" x="' + (x + i * w / n).toFixed(2) + '" y="' + y + '" width="' + (w / n).toFixed(2) + '" height="' + h + '" fill="' + p[0] + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
    return s;
  }
  function part(k, color, cls) { return function (i) { return i < k ? [color, cls] : ['#ffffff', 'o']; }; }
  function span(x1, x2, y, fill, cls) { return '<path class="' + cls + '" d="M' + x1 + ',' + (y - 6) + ' V' + (y + 6) + ' M' + x1 + ',' + y + ' H' + x2.toFixed(2) + ' M' + x2.toFixed(2) + ',' + (y - 6) + ' V' + (y + 6) + '" fill="none" stroke="' + fill + '" stroke-width="2.5"/>'; }

  function sumPicture(c, open) {
    var k = common(c), s = fr(34, 42, c.a, BLUE) + fr(34, 104, c.b, GREEN);
    if (!open) return svg(196, s + bar(66, 22, 320, 40, c.a[1], part(c.a[0], SOFTB, 'a')) + bar(66, 84, 320, 40, c.b[1], part(c.b[0], SOFTG, 'b')) + eq(200, 160, [c.a, '+', c.b, '= ?']));
    var line = c.a[1] === c.b[1] ? [c.a, '+', c.b, '=', [k.sum, k.d]] : [c.a, '+', c.b, '=', [k.a, k.d], '+', [k.b, k.d], '=', [k.sum, k.d]];
    return svg(258, s + bar(66, 22, 320, 40, k.d, part(k.a, SOFTB, 'a')) + bar(66, 84, 320, 40, k.d, part(k.b, SOFTG, 'b')) +
      bar(66, 146, 320, 40, k.d, function (i) { return i < k.a ? [SOFTB, 'sum-a'] : i < k.sum ? [SOFTG, 'sum-b'] : ['#ffffff', 'o']; }) + eq(200, 222, line));
  }
  var X = 48, WIDE = 336;
  function end(c, where) { return X + WIDE * (where === 'whole' ? c.d : where === 'part' ? c.n : 1) / c.d; }
  function storyPicture(c, open) {
    var shade = part(c.n, SOFTB, 'a');
    if (!open) return svg(256, c.draw.map(function (where, i) {
      var y = 82 * i, e = end(c, where);
      return txt(24, y + 66, c.choices[i], INK, 26) + txt(+((X + e) / 2).toFixed(1), y + 26, c.given, RUST) + span(X, e, y + 40, RUST, 'known') + bar(X, y + 48, WIDE, 28, c.d, shade);
    }).join(''));
    var whole = c.kind === 'whole', e = end(c, 'part');
    return svg(214, txt(216, 28, whole ? c.given : c.result, whole ? RUST : GREEN) + span(X, X + WIDE, 42, whole ? RUST : GREEN, whole ? 'known' : 'found') + bar(X, 52, WIDE, 40, c.d, shade) +
      span(X, e, 104, whole ? GREEN : RUST, whole ? 'found' : 'known') + txt(+((X + e) / 2).toFixed(1), 134, whole ? c.result : c.given, whole ? GREEN : RUST) +
      eq(200, 178, [c.given + (whole ? ' ·' : ' :'), [c.n, c.d], '= ' + c.result]));
  }
  function picture(state) {
    var m = state.mode, c = current(state), open = state.guess[m][c.id] !== undefined;
    return m === 'two-probs' ? storyPicture(c, open) : sumPicture(c, open);
  }

  /* ---------- words, always worked out from the state ---------- */
  var TAB = { 'same-denom': { vi: '1. Cùng mẫu', en: '1. Same denominator' }, 'diff-denom': { vi: '2. Khác mẫu', en: '2. Different denominators' }, 'two-probs': { vi: '3. Hai bài toán', en: '3. Two problems' } };
  var NEXT = { vi: 'Bài khác', en: 'Another one' };
  function both(s) { return { vi: s, en: s }; }
  function caseLabel(m, c, i) { return m === 'two-probs' ? { vi: 'Chuyện ' + (i + 1), en: 'Story ' + (i + 1) } : both(c.a.join('/') + ' + ' + c.b.join('/')); }
  function choiceLabel(m, v) { return m === 'two-probs' ? { vi: 'Hình ' + v, en: 'Drawing ' + v } : both(v); }
  function question(state) {
    var m = state.mode, c = current(state), s = c.a && c.a.join('/') + ' + ' + c.b.join('/');
    if (m === 'two-probs') return { vi: c.story.vi + ' Hình nào ghi số ' + c.given + ' đúng chỗ?', en: c.story.en + ' Which drawing puts ' + c.given + ' in the right place?' };
    return { vi: 'Theo con, ' + s + ' bằng bao nhiêu?', en: 'What do you think ' + s + ' is?' };
  }
  function fact(m, c) {
    if (m === 'two-probs') return c.fact;
    var k = common(c), same = c.a[1] === c.b[1];
    return { vi: (same ? 'Các ô to bằng nhau' : 'Cắt lại thành ' + k.d + ' ô bằng nhau') + ', có ' + k.a + ' ô và ' + k.b + ' ô, tất cả ' + k.sum + '/' + k.d + '.',
      en: (same ? 'The cells are equal' : 'Cut again into ' + k.d + ' equal cells') + ': ' + k.a + ' and ' + k.b + ' cells, ' + k.sum + '/' + k.d + ' in all.' };
  }
  function message(state) {
    var m = state.mode, c = current(state), g = state.guess[m][c.id], f = fact(m, c);
    if (g === undefined) return { tone: '', vi: 'Con chọn một đáp án. Hình mở ra sau khi con đoán.', en: 'Pick an answer. The picture opens after your guess.' };
    if (state.solved[m][c.id]) {
      var kind = m === 'two-probs' && count(state, m) < NEED;
      return { tone: 'ok', vi: 'Đúng rồi! ' + f.vi + (kind ? c.kind === 'whole' ? ' Giờ con tìm chuyện hỏi cả số.' : ' Giờ con tìm chuyện hỏi một phần.' : ''), en: 'Right! ' + f.en + (kind ? c.kind === 'whole' ? ' Now find a story that asks for the whole.' : ' Now find a story that asks for a part.' : '') };
    }
    var l = choiceLabel(m, g);
    return { tone: 'warn', vi: 'Con chọn ' + l.vi.replace('Hình', 'hình') + ', chưa đúng. ' + f.vi + (state.again[m] ? ' Các bài còn lại đã mở lại, con đoán tiếp nhé.' : ' Đoán đúng một bài khác thì bài này mở lại.'),
      en: 'You chose ' + l.en.replace('Drawing', 'drawing') + ', not quite. ' + f.en + (state.again[m] ? ' The ones left are open again, so keep guessing.' : ' Get another one right and this one opens again.') };
  }
  function scoreText(state) {
    var m = state.mode, n = Math.min(count(state, m), NEED);
    return m === 'two-probs' ? { vi: 'Loại bài đã đúng: ' + n + '/' + NEED, en: 'Kinds of problem right: ' + n + '/' + NEED } : { vi: 'Đoán đúng: ' + n + '/' + NEED, en: 'Right guesses: ' + n + '/' + NEED };
  }

  function widget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('m6fow-w',
      '.m6fow [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px}' +
      '.m6fow .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.m6fow .wk-label{display:inline-block}.m6fow .wk-seg button,.m6fow .wk-btn{min-height:44px;min-width:44px}' +
      '.m6fow .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.m6fow .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.m6fow [data-role="choices"] button:disabled{cursor:default;opacity:.6}.m6fow [data-role="choices"] button[aria-pressed="true"]:disabled{opacity:1}' +
      '.m6fow [data-role="choices"] button.hit{background:#dcfce7;color:#14532d;border-color:#15803d;opacity:1}' +
      '.m6fow [data-role="msg"].ok{background:#dcfce7;color:#14532d}.m6fow [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.m6fow [data-role="msg"] .en{color:#334155}');

    var tabs = h('div.wk-seg', { role: 'group', 'data-role': 'mode-tabs' }, MODES.map(function (m) {
      return h('button', { type: 'button', 'data-mode': m, onclick: function () { state.mode = m; render(); } }, bi(TAB[m]));
    }));
    var caseRow = h('div.wk-seg', { role: 'group', 'data-role': 'cases' });
    var ask = h('div.wk-value', { 'data-role': 'question' });
    var pic = h('div', { 'data-role': 'picture' });
    var choiceRow = h('div.wk-seg', { role: 'group', 'data-role': 'choices' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    var score = h('span.wk-label', { 'data-role': 'score' });
    var next = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () {
      choose(state, nextIdx(state)); render();
      if (choiceRow.children[0] && choiceRow.children[0].focus) choiceRow.children[0].focus({ preventScroll: true });
    } }, bi(NEXT));
    container.appendChild(h('div.m6fow', null, [h('div.wk-row', null, [tabs]), h('div.wk-row', null, [caseRow]), ask, pic, h('div.wk-row', null, [choiceRow]), msg, h('div.wk-row', null, [next, score])]));

    var shownMode = null;
    function render() {
      var m = state.mode, list = CASES[m], c = current(state), g = state.guess[m][c.id], right = answer(m, c);
      Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
      if (shownMode !== m) {   // the buttons of a tab are made once, so the keyboard stays where it is
        shownMode = m; clear(caseRow);
        list.forEach(function (x, i) { caseRow.appendChild(h('button', { type: 'button', 'data-case': x.id, onclick: function () { choose(state, i); render(); } })); });
      }
      Array.prototype.forEach.call(caseRow.children, function (b, i) {
        var id = list[i].id, mark = state.solved[m][id] ? ' ✓' : state.locked[m][id] && !(state.again[m] && i !== state.at[m]) ? ' ✗' : '', l = caseLabel(m, list[i], i);
        clear(b).appendChild(bi({ vi: l.vi + mark, en: l.en + mark }));
        b.setAttribute('aria-pressed', String(i === state.at[m]));
      });
      pic.innerHTML = picture(state);
      clear(ask).appendChild(bi(question(state)));
      clear(choiceRow);
      c.choices.forEach(function (v) {
        choiceRow.appendChild(h('button' + (g !== undefined && v === right ? '.hit' : ''), { type: 'button', 'data-guess': String(v), 'aria-pressed': String(g === v), disabled: g !== undefined,
          onclick: function () {
            if (!guess(state, v)) return;
            tasksDone(state).forEach(function (id) { if (ctx && ctx.done) ctx.done(id); });
            render();
            if (next.focus) next.focus({ preventScroll: true });   // the clicked button is gone: keep the keyboard here
          } }, bi(choiceLabel(m, v))));
      });
      var t = message(state);
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg).appendChild(bi({ vi: t.vi, en: t.en }));
      clear(score).appendChild(bi(scoreText(state)));
    }
    render();
  }

  widget.model = model;

  KL.registerWidget('m6-fraction-ops/fraction-bar', widget);
})(typeof window === 'undefined' ? globalThis : window);
