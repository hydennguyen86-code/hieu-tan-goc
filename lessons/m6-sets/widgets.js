/* Widget for m6-sets: place value, adding 1 to a place (with carrying) and Roman numerals 1..30.
 * - The child predicts first; the result shows only after the guess.
 * - Only the first guess on a number counts. A wrong number stays closed until ANOTHER number is right on the first try.
 *   When every number left has been missed, all of them open again, so nobody gets stuck.
 * - Changing tab or choosing the same number again clears nothing.
 * - The lines under the picture are worked out from the state, so they stay true when a number is opened again.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 2;

  function placeValue(n, pos) {
    var num = Math.max(0, Math.floor(Number(n) || 0));
    var p = Math.max(0, Math.floor(Number(pos) || 0));
    var multiplier = Math.pow(10, p);
    var digit = Math.floor(num / multiplier) % 10;
    return { pos: p, digit: digit, multiplier: multiplier, value: digit * multiplier };
  }

  function decompose(n) {
    var num = Math.max(0, Math.floor(Number(n) || 0));
    var len = Math.max(4, String(num).length);
    var out = [];
    for (var p = len - 1; p >= 0; p--) out.push(placeValue(num, p));
    return out;
  }

  function toRoman(n) {
    var num = Math.floor(Number(n));
    if (!isFinite(num) || num < 1 || num > 30) return null;
    var tens = ['', 'X', 'XX', 'XXX'];
    var ones = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
    return tens[Math.floor(num / 10)] + ones[num % 10];
  }

  /* None of these numbers is used by a question of the lesson. The right button is in a different place each time, and the
   * order is chosen so that no fixed rhythm of buttons (always the same, left to right, right to left) finishes a tab. */
  var CASES = {
    inspect: [
      { id: 'c1', num: 3619, pos: 2, choices: [6, 60, 600, 6000] },
      { id: 'c2', num: 8037, pos: 0, choices: [7, 70, 700, 7000] },
      { id: 'c3', num: 6247, pos: 3, choices: [6, 60, 600, 6000] },
      { id: 'c4', num: 1853, pos: 1, choices: [5, 50, 500, 5000] }
    ],
    'change-digit': [
      { id: 'd1', num: 2683, pos: 1, choices: [2684, 2693, 2783, 3683] },
      { id: 'd3', num: 1396, pos: 1, choices: [1306, 1397, 1406, 1496] },
      { id: 'd2', num: 4957, pos: 2, choices: [4057, 4958, 4967, 5057] },
      { id: 'd4', num: 7809, pos: 0, choices: [7810, 7819, 7909, 8809] }
    ],
    roman: [
      { id: 'r3', num: 27, choices: ['XXVII', 'XVII', 'XXIIX', 'VIIXX'] },
      { id: 'r1', num: 29, choices: ['IXXX', 'XXVIIII', 'XXXI', 'XXIX'] },
      { id: 'r4', num: 13, choices: ['IIIX', 'XVIII', 'XIII', 'XIIX'] },
      { id: 'r2', num: 16, choices: ['XIV', 'XVI', 'VIX', 'XVII'] }
    ]
  };
  var MODES = ['inspect', 'change-digit', 'roman'];

  function answer(mode, c) {
    if (mode === 'inspect') return placeValue(c.num, c.pos).value;
    if (mode === 'change-digit') return c.num + Math.pow(10, c.pos);
    return toRoman(c.num);
  }

  function createState() {
    var s = { mode: 'inspect', at: {}, guess: {}, solved: {}, locked: {}, again: {} };
    MODES.forEach(function (m) { s.at[m] = 0; s.guess[m] = {}; s.solved[m] = {}; s.locked[m] = {}; s.again[m] = false; });
    return s;
  }
  function current(state) { return CASES[state.mode][state.at[state.mode]]; }

  /* Every number left was missed: they open again, but only once the child leaves the result now on screen. */
  function reopen(state, mode) {
    if (!state.again[mode]) return;
    state.again[mode] = false;
    Object.keys(state.locked[mode]).forEach(function (id) { delete state.guess[mode][id]; });
    state.locked[mode] = {};
  }

  function choose(state, idx) { reopen(state, state.mode); state.at[state.mode] = idx; }

  /* The next number that can still be guessed, else the next one. */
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
    if (g[c.id] !== undefined) return false;   // this number is already used up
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

  function count(state, mode) { return Object.keys(state.solved[mode]).length; }

  function tasksDone(state) {
    if (!state) return [];
    var old = { inspect: state.inspected, 'change-digit': state.changedDigit, roman: state.sawRoman };
    return MODES.filter(function (m) { return old[m] || (state.solved && count(state, m) >= NEED); });
  }

  var model = {
    NEED: NEED, MODES: MODES, CASES: CASES, placeValue: placeValue, decompose: decompose, toRoman: toRoman, answer: answer,
    createState: createState, current: current, choose: choose, nextIdx: nextIdx, guess: guess, count: count, tasksDone: tasksDone
  };

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }   // no line break inside a number
  var PLACE = [
    { vi: 'hàng đơn vị', en: 'ones place' }, { vi: 'hàng chục', en: 'tens place' },
    { vi: 'hàng trăm', en: 'hundreds place' }, { vi: 'hàng nghìn', en: 'thousands place' }
  ];
  var ONE = [{ vi: '1 đơn vị', en: '1 one' }, { vi: '1 chục', en: '1 ten' }, { vi: '1 trăm', en: '1 hundred' }];
  var ONES = [{ vi: 'đơn vị', en: 'ones' }, { vi: 'chục', en: 'tens' }, { vi: 'trăm', en: 'hundreds' }, { vi: 'nghìn', en: 'thousands' }];
  var MAKES = ['', '1 ten', '1 hundred', '1 thousand'];

  /* ---------- pictures (viewBox 400) ---------- */
  function txt(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="700" fill="' + fill + '">' + s + '</text>';
  }
  function svg(h, inner) { return '<svg viewBox="0 0 400 ' + h + '" aria-hidden="true">' + inner + '</svg>'; }
  function cards(num, y, colour) {   // four digit cards; colour(pos) -> [frame, ink, stroke width]
    return [3, 2, 1, 0].map(function (pos, i) {
      var c = colour(pos), x = 34 + i * 86;
      return '<rect x="' + x + '" y="' + y + '" width="74" height="60" rx="9" fill="#ffffff" stroke="' + c[0] + '" stroke-width="' + c[2] + '"/>' + txt(x + 37, y + 41, String(placeValue(num, pos).digit), c[1], 32);
    }).join('');
  }
  function picture(state) {
    var m = state.mode, c = current(state), seen = state.guess[m][c.id] !== undefined;
    var plain = ['#94a3b8', '#0f172a', 2], hot = ['#dc2626', '#b91c1c', 4], fresh = ['#0f766e', '#0f766e', 4];
    if (m === 'inspect') {
      return svg(150, cards(c.num, 16, function (p) { return p === c.pos ? hot : plain; }) +
        (seen ? [3, 2, 1, 0].map(function (p, i) { return txt(71 + i * 86, 114, fmt(Math.pow(10, p)), p === c.pos ? '#b91c1c' : '#64748b', 23); }).join('') : txt(71 + (3 - c.pos) * 86, 114, '?', '#b91c1c', 28)));
    }
    if (m === 'change-digit') {
      var to = answer(m, c);
      return svg(196, cards(c.num, 12, function () { return plain; }) + txt(200, 104, '+ ' + Math.pow(10, c.pos), '#475569', 25) +
        (seen ? cards(to, 122, function (p) { return placeValue(to, p).digit !== placeValue(c.num, p).digit ? fresh : plain; })
          : '<rect x="34" y="122" width="332" height="60" rx="9" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/>' + txt(200, 163, '?', '#b45309', 32)));
    }
    return svg(110, '<rect x="30" y="20" width="140" height="70" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + txt(100, 67, String(c.num), '#0f172a', 34) + txt(200, 66, '=', '#64748b', 30) +
      '<rect x="230" y="20" width="140" height="70" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' + txt(300, 67, seen ? toRoman(c.num) : '?', '#92400e', 34));
  }

  /* ---------- words, always worked out from the state ---------- */
  function question(state) {
    var m = state.mode, c = current(state);
    if (m === 'inspect') { var d = placeValue(c.num, c.pos).digit; return { vi: 'Trong số ' + fmt(c.num) + ', chữ số ' + d + ' viền đỏ đáng giá bao nhiêu?', en: 'In ' + fmt(c.num) + ', how much is the red-framed digit ' + d + ' worth?' }; }
    if (m === 'change-digit') return { vi: 'Thêm ' + ONE[c.pos].vi + ' vào ' + fmt(c.num) + ' thì được số nào?', en: 'Add ' + ONE[c.pos].en + ' to ' + fmt(c.num) + '. What is the new number?' };
    return { vi: 'Số ' + c.num + ' viết bằng số La Mã thế nào?', en: 'How do you write ' + c.num + ' in Roman numerals?' };
  }
  function fact(state) {
    var m = state.mode, c = current(state), a = answer(m, c);
    if (m === 'inspect') { var v = placeValue(c.num, c.pos); return { vi: 'Chữ số ' + v.digit + ' đứng ở ' + PLACE[c.pos].vi + ', đáng giá ' + fmt(a) + '.', en: 'The digit ' + v.digit + ' is in the ' + PLACE[c.pos].en + ', worth ' + fmt(a) + '.' }; }
    if (m === 'change-digit') {
      var carry = placeValue(c.num, c.pos).digit === 9;
      return carry
        ? { vi: fmt(c.num) + ' + ' + Math.pow(10, c.pos) + ' = ' + fmt(a) + '. Đủ 10 ' + ONES[c.pos].vi + ' nên đổi thành 1 ' + ONES[c.pos + 1].vi + '.', en: fmt(c.num) + ' + ' + Math.pow(10, c.pos) + ' = ' + fmt(a) + '. 10 ' + ONES[c.pos].en + ' make ' + MAKES[c.pos + 1] + '.' }
        : { vi: fmt(c.num) + ' + ' + Math.pow(10, c.pos) + ' = ' + fmt(a) + '. Chỉ ' + PLACE[c.pos].vi + ' đổi.', en: fmt(c.num) + ' + ' + Math.pow(10, c.pos) + ' = ' + fmt(a) + '. Only the ' + PLACE[c.pos].en + ' changes.' };
    }
    var ten = Math.floor(c.num / 10) * 10, one = c.num - ten;
    return { vi: c.num + ' = ' + ten + ' + ' + one + ', viết là ' + a + '.', en: c.num + ' = ' + ten + ' + ' + one + ', written ' + a + '.' };
  }
  function message(state) {
    var m = state.mode, c = current(state), g = state.guess[m][c.id];
    if (g === undefined) return { tone: '', vi: 'Con chọn một đáp án. Máy cho xem kết quả sau khi con đoán.', en: 'Pick an answer. The result appears after your guess.' };
    var f = fact(state), shown = typeof g === 'number' ? fmt(g) : g;
    if (state.solved[m][c.id]) return { tone: 'ok', vi: 'Đúng rồi! ' + f.vi, en: 'Right! ' + f.en };
    return { tone: 'warn', vi: 'Con đoán ' + shown + ', chưa đúng. ' + f.vi + (state.again[m] ? ' Các số còn lại đã mở lại, con đoán tiếp nhé.' : ' Đoán đúng một số khác thì số này mở lại.'),
      en: 'You guessed ' + shown + ', not quite. ' + f.en + (state.again[m] ? ' The numbers left are open again, so keep guessing.' : ' Get another number right and this one opens again.') };
  }

  function widget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('m6-sets-w',
      '.m6s [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px}' +
      '.m6s .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.m6s .wk-label{display:inline-block}.m6s .wk-seg button,.m6s .wk-btn{min-height:44px;min-width:44px}' +
      '.m6s .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.m6s .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.m6s [data-role="choices"] button:disabled{cursor:default;opacity:.6}.m6s [data-role="choices"] button[aria-pressed="true"]:disabled{opacity:1}' +
      '.m6s [data-role="choices"] button.hit{background:#dcfce7;color:#14532d;border-color:#15803d;opacity:1}' +
      '.m6s [data-role="msg"].ok{background:#dcfce7;color:#14532d}.m6s [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.m6s [data-role="msg"] .en{color:#334155}');

    var LABEL = { inspect: { vi: '1. Giá trị chữ số', en: '1. Digit value' }, 'change-digit': { vi: '2. Thêm vào một hàng', en: '2. Add to a place' }, roman: { vi: '3. Số La Mã', en: '3. Roman numerals' } };
    var tabs = h('div.wk-seg', { role: 'group', 'data-role': 'mode-tabs' }, MODES.map(function (m) {
      return h('button', { type: 'button', 'data-mode': m, onclick: function () { state.mode = m; render(); } }, bi(LABEL[m]));
    }));
    var caseRow = h('div.wk-seg', { role: 'group', 'data-role': 'cases' });
    var pic = h('div', { 'data-role': 'picture' });
    var ask = h('div.wk-value', { 'data-role': 'question' });
    var choiceRow = h('div.wk-seg', { role: 'group', 'data-role': 'choices' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    var score = h('span.wk-label', { 'data-role': 'score' });
    var next = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () {
      choose(state, nextIdx(state)); render();
      if (choiceRow.children[0] && choiceRow.children[0].focus) choiceRow.children[0].focus({ preventScroll: true });
    } }, bi({ vi: 'Số khác', en: 'Another number' }));
    container.appendChild(h('div.m6s', null, [h('div.wk-row', null, [tabs]), h('div.wk-row', null, [caseRow]), pic, ask, h('div.wk-row', null, [choiceRow]), msg, h('div.wk-row', null, [next, score])]));

    var shownMode = null;
    function render() {
      var m = state.mode, list = CASES[m], c = current(state), g = state.guess[m][c.id], right = answer(m, c);
      Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
      if (shownMode !== m) {   // the buttons of a tab are made once, so the keyboard stays where it is
        shownMode = m; clear(caseRow);
        list.forEach(function (x, i) { caseRow.appendChild(h('button', { type: 'button', 'data-case': x.id, onclick: function () { choose(state, i); render(); } })); });
      }
      Array.prototype.forEach.call(caseRow.children, function (b, i) {
        var id = list[i].id, mark = state.solved[m][id] ? ' ✓' : state.locked[m][id] && !(state.again[m] && i !== state.at[m]) ? ' ✗' : '';
        b.textContent = fmt(list[i].num) + mark;
        b.setAttribute('aria-pressed', String(i === state.at[m]));
      });
      pic.innerHTML = picture(state);
      clear(ask); ask.appendChild(bi(question(state)));
      clear(choiceRow);
      c.choices.forEach(function (v) {
        choiceRow.appendChild(h('button' + (g !== undefined && v === right ? '.hit' : ''), { type: 'button', 'data-guess': String(v), 'aria-pressed': String(g === v), disabled: g !== undefined,
          onclick: function () {
            if (!guess(state, v)) return;
            tasksDone(state).forEach(function (id) { if (ctx && ctx.done) ctx.done(id); });
            render();
            if (next.focus) next.focus({ preventScroll: true });   // the clicked button is gone: keep the keyboard here
          } }, typeof v === 'number' ? fmt(v) : v));
      });
      var t = message(state);
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg); msg.appendChild(bi({ vi: t.vi, en: t.en }));
      var n = Math.min(count(state, m), NEED);
      clear(score); score.appendChild(bi({ vi: 'Đoán đúng: ' + n + '/' + NEED, en: 'Right guesses: ' + n + '/' + NEED }));
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('m6-sets/place-value', widget);
})(typeof window === 'undefined' ? globalThis : window);
