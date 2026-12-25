/* Widget for m6-whole-ops: a balls are packed into trays of b. The child predicts the quotient or the remainder.
 * - The balls are packed only after the guess.
 * - Only the first guess on a division counts. A wrong one stays closed until ANOTHER division is right on the first try.
 *   When every division left has been missed, all of them open again, so nobody gets stuck.
 * - Changing tab or choosing the same division again clears nothing.
 * - The lines under the picture are worked out from the state, so they stay true when a division is opened again.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 2;

  function divmod(a, b) {
    var A = Math.floor(Number(a)), B = Math.floor(Number(b));
    if (!isFinite(A) || !isFinite(B) || A < 0 || B <= 0) return null;
    var q = Math.floor(A / B), r = A % B;
    return { a: A, b: B, q: q, r: r, exact: r === 0, validRemainder: r >= 0 && r < B };
  }

  /* None of these divisions is used by a question or a picture of the lesson. The right button is in a different place each time, and the
   * order is chosen so that no fixed rhythm of buttons (always the same, left to right, right to left) finishes every tab.
   * Wrong choices are real slips: the quotient taken for the remainder, one group too few, one group too many. */
  var CASES = {
    exact: [
      { id: 'e1', a: 28, b: 7, choices: [3, 4, 5, 6] },
      { id: 'e2', a: 30, b: 5, choices: [4, 5, 6, 7] },
      { id: 'e4', a: 32, b: 4, choices: [5, 6, 7, 8] },
      { id: 'e3', a: 27, b: 9, choices: [3, 4, 5, 6] }
    ],
    remainder: [
      { id: 'm1', a: 33, b: 6, choices: [3, 5, 9, 15] },
      { id: 'm2', a: 38, b: 5, choices: [2, 3, 8, 13] },
      { id: 'm3', a: 39, b: 8, choices: [1, 4, 7, 15] },
      { id: 'm4', a: 35, b: 9, choices: [0, 1, 3, 8] }
    ],
    'change-divisor': [3, 4, 5, 6, 7, 8, 9].map(function (b) {
      var c = []; for (var r = 0; r < b; r++) c.push(r);
      return { id: 'b' + b, a: 22, b: b, choices: c };
    })
  };
  var MODES = ['exact', 'remainder', 'change-divisor'];
  var DIV_A = 22, START_B = 5;

  function answer(mode, c) { var d = divmod(c.a, c.b); return mode === 'exact' ? d.q : d.r; }

  function createState() {
    var s = { mode: 'exact', at: {}, guess: {}, solved: {}, locked: {}, again: {} };
    MODES.forEach(function (m) { s.at[m] = 0; s.guess[m] = {}; s.solved[m] = {}; s.locked[m] = {}; s.again[m] = false; });
    s.at['change-divisor'] = START_B - 3;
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

  /* Tab 3 counts different remainders, so one lucky number cannot finish it. */
  function count(state, mode) {
    var seen = {};
    CASES[mode].forEach(function (c) { if (state.solved[mode][c.id]) seen[mode === 'change-divisor' ? answer(mode, c) : c.id] = true; });
    return Object.keys(seen).length;
  }

  function tasksDone(state) {
    if (!state) return [];
    var old = { exact: state.sawExact, remainder: state.sawRem, 'change-divisor': state.changedB };
    return MODES.filter(function (m) { return old[m] || (state.solved && count(state, m) >= NEED); });
  }

  var model = {
    NEED: NEED, MODES: MODES, CASES: CASES, DIV_A: DIV_A, divmod: divmod, answer: answer,
    createState: createState, current: current, choose: choose, nextIdx: nextIdx, guess: guess, count: count, tasksDone: tasksDone
  };

  /* ---------- pictures (viewBox 400) ---------- */
  function txt(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="700" fill="' + fill + '">' + s + '</text>';
  }
  function svg(h, inner) { return '<svg viewBox="0 0 400 ' + h + '" aria-hidden="true">' + inner + '</svg>'; }
  function ball(x, y, fill, cls) { return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="6" fill="' + fill + '"/>'; }
  /* Before the guess: a loose balls in rows of ten. After it: q full trays of b, and r balls outside. */
  function picture(state) {
    var m = state.mode, c = current(state), s = '', i, k;
    if (state.guess[m][c.id] === undefined) {
      var lines = Math.ceil(c.a / 10);
      for (i = 0; i < c.a; i++) s += ball(92 + (i % 10) * 24, 26 + Math.floor(i / 10) * 24, '#d97706', 'loose');
      return svg(lines * 24 + 62, s + txt(200, lines * 24 + 42, c.a + ' : ' + c.b + ' = ?', '#b45309', 25));
    }
    var d = divmod(c.a, c.b), rows = Math.ceil((d.q + (d.r ? 1 : 0)) / 4);
    for (i = 0; i < d.q; i++) {
      var x = 14 + (i % 4) * 95, y = 12 + Math.floor(i / 4) * 56;
      s += '<rect class="tray" x="' + x + '" y="' + y + '" width="87" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
      for (k = 0; k < d.b; k++) s += ball(x + 11.5 + (k % 5) * 16, y + 14 + Math.floor(k / 5) * 18, '#1d4ed8', 'in');
    }
    for (k = 0; k < d.r; k++) s += ball(14 + (d.q % 4) * 95 + 11.5 + (k % 5) * 16, 12 + Math.floor(d.q / 4) * 56 + 14 + Math.floor(k / 5) * 18, '#dc2626', 'out');
    return svg(rows * 56 + 52, s + txt(200, rows * 56 + 38, c.a + ' = ' + c.b + ' · ' + d.q + (d.r ? ' + ' + d.r : ''), '#0f172a', 25));
  }

  /* ---------- words, always worked out from the state ---------- */
  function question(state) {
    var m = state.mode, c = current(state);
    if (m === 'exact') return { vi: 'Xếp ' + c.a + ' quả vào khay ' + c.b + ' quả thì vừa hết. Thương q là mấy?', en: c.a + ' balls fill trays of ' + c.b + ' exactly. What is the quotient q?' };
    return { vi: 'Xếp ' + c.a + ' quả vào khay ' + c.b + ' quả. Số dư r là mấy?', en: 'Pack ' + c.a + ' balls in trays of ' + c.b + '. What is the remainder r?' };
  }
  function fact(state) {
    var c = current(state), d = divmod(c.a, c.b);
    return d.r ? { vi: 'Được ' + d.q + ' khay đầy, dư ' + d.r + ' quả.', en: 'That makes ' + d.q + ' full trays, with ' + d.r + ' left.' }
      : { vi: 'Được ' + d.q + ' khay đầy, không dư quả nào.', en: 'That makes ' + d.q + ' full trays, with none left.' };
  }
  function message(state) {
    var m = state.mode, c = current(state), g = state.guess[m][c.id], slide = m === 'change-divisor';
    if (g === undefined) return { tone: '', vi: 'Con chọn một đáp án. Máy xếp vào khay sau khi con đoán.', en: 'Pick an answer. The balls are packed after your guess.' };
    var f = fact(state);
    if (state.solved[m][c.id]) {
      var same = slide && count(state, m) < Object.keys(state.solved[m]).length && count(state, m) < NEED;
      return { tone: 'ok', vi: 'Đúng rồi! ' + f.vi + (same ? ' Con tìm thêm số chia cho số dư khác.' : ''), en: 'Right! ' + f.en + (same ? ' Now find a divisor that gives a different remainder.' : '') };
    }
    return { tone: 'warn', vi: 'Con đoán ' + g + ', chưa đúng. ' + f.vi + (state.again[m] ? ' Các phép chia còn lại đã mở lại, con đoán tiếp nhé.' : ' Đoán đúng một phép chia khác thì phép này mở lại.'),
      en: 'You guessed ' + g + ', not quite. ' + f.en + (state.again[m] ? ' The divisions left are open again, so keep guessing.' : ' Get another division right and this one opens again.') };
  }

  function widget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('m6-whole-ops-w',
      '.m6w [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px}' +
      '.m6w .wk-range{min-height:44px}.m6w .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.m6w .wk-label{display:inline-block}.m6w .wk-seg button,.m6w .wk-btn{min-height:44px;min-width:44px}' +
      '.m6w .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.m6w .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.m6w [data-role="choices"] button:disabled{cursor:default;opacity:.6}.m6w [data-role="choices"] button[aria-pressed="true"]:disabled{opacity:1}' +
      '.m6w [data-role="choices"] button.hit{background:#dcfce7;color:#14532d;border-color:#15803d;opacity:1}' +
      '.m6w [data-role="msg"].ok{background:#dcfce7;color:#14532d}.m6w [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.m6w [data-role="msg"] .en{color:#334155}');

    var LABEL = { exact: { vi: '1. Chia hết', en: '1. Exact' }, remainder: { vi: '2. Chia có dư', en: '2. Remainder' }, 'change-divisor': { vi: '3. Đổi số chia', en: '3. Change the divisor' } };
    var tabs = h('div.wk-seg', { role: 'group', 'data-role': 'mode-tabs' }, MODES.map(function (m) {
      return h('button', { type: 'button', 'data-mode': m, onclick: function () { state.mode = m; render(); } }, bi(LABEL[m]));
    }));
    var caseRow = h('div.wk-seg', { role: 'group', 'data-role': 'cases' });
    var slideText = h('label.wk-label', { 'data-role': 'div-label', for: 'm6w-b' });
    var slider = h('input.wk-range', { type: 'range', id: 'm6w-b', min: 3, max: 9, step: 1, value: START_B, 'data-role': 'div-slider', oninput: function () {
      var i = Number(slider.value) - 3;
      if (i !== state.at['change-divisor']) { choose(state, i); render(); }
    } });
    var slideRow = h('div.wk-group', { 'data-role': 'slider-row' }, [slideText, slider]);
    var pic = h('div', { 'data-role': 'picture' });
    var ask = h('div.wk-value', { 'data-role': 'question' });
    var choiceRow = h('div.wk-seg', { role: 'group', 'data-role': 'choices' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    var score = h('span.wk-label', { 'data-role': 'score' });
    var next = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () {
      choose(state, nextIdx(state)); render();
      if (choiceRow.children[0] && choiceRow.children[0].focus) choiceRow.children[0].focus({ preventScroll: true });
    } }, bi({ vi: 'Phép chia khác', en: 'Another division' }));
    container.appendChild(h('div.m6w', null, [h('div.wk-row', null, [tabs]), h('div.wk-row', null, [caseRow]), slideRow, pic, ask, h('div.wk-row', null, [choiceRow]), msg, h('div.wk-row', null, [next, score])]));

    var shownMode = null;
    function render() {
      var m = state.mode, list = CASES[m], c = current(state), g = state.guess[m][c.id], right = answer(m, c);
      Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
      if (shownMode !== m) {   // the buttons of a tab are made once, so the keyboard stays where it is
        shownMode = m; clear(caseRow);
        caseRow.hidden = m === 'change-divisor'; slideRow.hidden = !caseRow.hidden;
        caseRow.style.display = caseRow.hidden ? 'none' : ''; slideRow.style.display = slideRow.hidden ? 'none' : '';
        if (!caseRow.hidden) list.forEach(function (x, i) { caseRow.appendChild(h('button', { type: 'button', 'data-case': x.id, onclick: function () { choose(state, i); render(); } })); });
      }
      Array.prototype.forEach.call(caseRow.children, function (b, i) {
        var id = list[i].id, mark = state.solved[m][id] ? ' ✓' : state.locked[m][id] && !(state.again[m] && i !== state.at[m]) ? ' ✗' : '';
        b.textContent = list[i].a + ' : ' + list[i].b + mark;
        b.setAttribute('aria-pressed', String(i === state.at[m]));
      });
      if (m === 'change-divisor') {
        slider.value = String(c.b);   // the slider itself is made once and never rebuilt
        clear(slideText); slideText.appendChild(bi({ vi: 'Số chia b = ' + c.b, en: 'Divisor b = ' + c.b }));
      }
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
          } }, (m === 'exact' ? 'q = ' : 'r = ') + v));
      });
      var t = message(state);
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg); msg.appendChild(bi({ vi: t.vi, en: t.en }));
      var n = Math.min(count(state, m), NEED);
      clear(score); score.appendChild(bi(m === 'change-divisor' ? { vi: 'Số dư khác nhau: ' + n + '/' + NEED, en: 'Different remainders: ' + n + '/' + NEED }
        : { vi: 'Đoán đúng: ' + n + '/' + NEED, en: 'Right guesses: ' + n + '/' + NEED }));
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('m6-whole-ops/divmod-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
