/* Widget for m6-decimals: round a decimal. The child guesses the rounded number; the number line opens after the guess.
 * - Only the first guess on a number counts. A wrong one stays closed until ANOTHER number of the same tab is right on the first try.
 *   When every number left has been missed, all of them open again, so nobody gets stuck.
 * - Changing tab or choosing the same number again clears nothing.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 2;

  /* Round x to a place (10, 1, 0.1, 0.01): the grade-6 rule, "5 or more goes up", used on the size; the minus sign is kept. */
  function roundTo(x, place) {
    if (!place || place <= 0) throw new Error('Invalid rounding place');
    var sign = x < 0 ? -1 : 1;
    var r = Math.floor(Math.abs(x) / place + 0.5 + 1e-9) * place;
    var out = Number((sign * r).toFixed(places(place)));
    return Object.is(out, -0) ? 0 : out;
  }
  function places(place) { return place < 1 ? Math.round(-Math.log10(place)) : 0; }
  function compare(a, b) { return a < b ? -1 : (a > b ? 1 : 0); }
  /** 'down' when the digit of the rounding place stays, 'up' when it goes up by 1 */
  function kind(c) { return Math.abs(roundTo(c.x, c.place)) > Math.abs(c.x) ? 'up' : 'down'; }

  /* None of these numbers is used by a question of the lesson. Wrong buttons are real slips: cutting instead of rounding, the wrong place,
   * a lost 0 or a lost minus sign. The right button changes place, and no fixed rhythm of buttons finishes every task. */
  var CASES = {
    pos: [
      { id: 'c1', x: 6.24, place: 0.1, choices: [6.3, 6.2, 6, 7] },
      { id: 'c5', x: 72.6, place: 10, choices: [80, 73, 70, 7] },
      { id: 'c4', x: 9.45, place: 0.1, choices: [9.4, 9.5, 9, 10] },
      { id: 'c3', x: 5.38, place: 1, choices: [5, 6, 5.4, 5.3] },
      { id: 'c2', x: 7.62, place: 1, choices: [7.6, 7, 9, 8] },
      { id: 'c6', x: 18.3, place: 10, choices: [20, 10, 18, 2] }
    ],
    neg: [
      { id: 'n1', x: -4.6, place: 1, choices: [-5, -4, 5, -6] },
      { id: 'n2', x: -8.27, place: 0.1, choices: [-8.2, -8.3, 8.3, -8] },
      { id: 'n3', x: -12.4, place: 1, choices: [-13, 12, -12, -10] },
      { id: 'n4', x: -6.53, place: 0.1, choices: [-6.6, 6.5, -7, -6.5] }
    ]
  };
  var MODES = ['pos', 'neg'];

  function answer(mode, c) { return roundTo(c.x, c.place); }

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

  function count(state, mode, k) {
    return CASES[mode].filter(function (c) { return state.solved[mode][c.id] && (!k || kind(c) === k); }).length;
  }
  function tasksDone(state) {
    if (!state) return [];
    var s = state.solved, done = [];
    if (state.triedDown || (s && count(state, 'pos', 'down') >= NEED)) done.push('round-down');
    if (state.triedUp || (s && count(state, 'pos', 'up') >= NEED)) done.push('round-up');
    if (state.triedNeg || (s && count(state, 'neg') >= NEED)) done.push('round-neg');
    return done;
  }

  /** The two neighbours of x in the rounding place, and the middle */
  function bounds(c) {
    var n = Math.floor(c.x / c.place + 1e-9), p = places(c.place);
    return { low: Number((n * c.place).toFixed(p)), high: Number(((n + 1) * c.place).toFixed(p)), mid: Number(((n + 0.5) * c.place).toFixed(p + 1)) };
  }

  var model = {
    NEED: NEED, MODES: MODES, CASES: CASES, roundTo: roundTo, compare: compare, kind: kind, bounds: bounds, answer: answer,
    createState: createState, current: current, choose: choose, nextIdx: nextIdx, guess: guess, count: count, tasksDone: tasksDone
  };

  /* ---------- pictures (viewBox 400) ---------- */
  var INK = '#1e293b', LINE = '#64748b', RED = '#b91c1c', GREEN = '#15803d';
  function num(v, lang) { var s = String(v).replace('-', '−'); return lang === 'vi' ? s.replace('.', ',') : s; }
  function two(v) { return { vi: num(v, 'vi'), en: num(v, 'en') }; }
  function label(x, y, b, fill, size) { return KL.svg.t(x, y, b.vi, b.en, { size: size || 23, weight: 700, fill: fill || INK }); }
  function svg(h, inner) { return '<svg viewBox="0 0 400 ' + h + '" aria-hidden="true">' + inner + '</svg>'; }

  /* Before the guess: the number on digit cards, the rounding place framed. */
  function cards(c) {
    var s = String(Math.abs(c.x)), dot = s.indexOf('.'), at = c.place === 10 ? dot - 2 : c.place === 1 ? dot - 1 : dot + 1;
    var w = s.split('').map(function (ch) { return ch === '.' ? 18 : 54; }), x = 200 - w.reduce(function (a, b) { return a + b; }, 0) / 2, out = '';
    if (c.x < 0) out += label(+(x - 26).toFixed(1), 66, { vi: '−', en: '−' }, INK, 34);
    s.split('').forEach(function (ch, i) {
      var hot = i === at, cx = +(x + w[i] / 2).toFixed(1);
      if (ch === '.') out += '<circle class="mark" cx="' + cx + '" cy="82" r="4" fill="' + INK + '"/><path class="vi" d="M' + (cx + 2) + ',83 L' + (cx - 3) + ',93" fill="none" stroke="' + INK + '" stroke-width="3"/>';
      else {
        out += '<rect class="' + (hot ? 'hot' : 'digit') + '" x="' + (x + 3) + '" y="24" width="48" height="62" rx="8" fill="' + (hot ? '#fef3c7' : '#ffffff') + '" stroke="' + (hot ? '#b45309' : LINE) + '" stroke-width="' + (hot ? 4 : 2) + '"/>' + label(cx, 66, { vi: ch, en: ch }, INK, 32);
        if (hot) out += label(cx, 124, { vi: 'hàng làm tròn', en: 'rounding place' }, '#92400e');
      }
      x += w[i];
    });
    return svg(158, out);
  }
  /* After it: the two neighbours at 50 and 350, the number at its exact place, a ring round the result. */
  function axis(c) {
    var b = bounds(c), r = roundTo(c.x, c.place), px = +(50 + 300 * (c.x - b.low) / (b.high - b.low)).toFixed(1), i, s = '<line x1="20" y1="86" x2="380" y2="86" stroke="' + INK + '" stroke-width="2.5"/>';
    for (i = 0; i <= 10; i++) s += '<line class="tick" x1="' + (50 + 30 * i) + '" y1="' + (i % 5 ? 80 : 74) + '" x2="' + (50 + 30 * i) + '" y2="' + (i % 5 ? 92 : 98) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1.5 : 2.5) + '"/>';
    s += '<circle class="ring" cx="' + (r === b.low ? 50 : 350) + '" cy="86" r="12" fill="none" stroke="' + GREEN + '" stroke-width="3.5"/><circle class="pt" cx="' + px + '" cy="86" r="7" fill="' + RED + '"/>';
    s += label(px, 32, two(c.x), RED) + label(50, 128, two(b.low), r === b.low ? GREEN : INK) + label(200, 128, two(b.mid), LINE) + label(350, 128, two(b.high), r === b.high ? GREEN : INK);
    return svg(218, s + label(200, 180, { vi: num(c.x, 'vi') + ' ≈ ' + num(r, 'vi'), en: num(c.x, 'en') + ' ≈ ' + num(r, 'en') }, INK, 24));
  }
  function picture(state) { var c = current(state); return state.guess[state.mode][c.id] === undefined ? cards(c) : axis(c); }

  /* ---------- words, always worked out from the state ---------- */
  var TAB = { pos: { vi: '1. Số dương', en: '1. Positive numbers' }, neg: { vi: '2. Số âm', en: '2. Negative numbers' } };
  var NEXT = { vi: 'Số khác', en: 'Another number' };
  function placeName(p) { return p === 10 ? { vi: 'hàng chục', en: 'ten' } : p === 1 ? { vi: 'hàng đơn vị', en: 'whole number' } : { vi: 'hàng phần mười', en: 'tenth' }; }
  function caseLabel(m, c) { return two(c.x); }
  function choiceLabel(m, v) { return two(v); }
  function question(state) {
    var c = current(state), p = placeName(c.place), n = two(c.x);
    return { vi: 'Làm tròn ' + n.vi + ' đến ' + p.vi + ' thì được số nào?', en: 'What is ' + n.en + ' rounded to the nearest ' + p.en + '?' };
  }
  function fact(c) {
    var b = bounds(c), r = roundTo(c.x, c.place), n = two(c.x), t = two(r), o = two(r === b.low ? b.high : b.low), up = kind(c) === 'up';
    var middle = Math.abs(c.x - b.mid) < 1e-9;
    var why = middle ? { vi: n.vi + ' nằm chính giữa; quy ước là từ 5 trở lên thì tăng, nên được ' + t.vi + '.', en: n.en + ' is exactly in the middle; the rule is that 5 or more goes up, so it is ' + t.en + '.' }
      : { vi: n.vi + ' gần ' + t.vi + ' hơn ' + o.vi + '.', en: n.en + ' is closer to ' + t.en + ' than to ' + o.en + '.' };
    return { vi: why.vi + (up ? ' Chữ số hàng làm tròn tăng 1.' : ' Chữ số hàng làm tròn giữ nguyên.'), en: why.en + (up ? ' The digit in the rounding place goes up by 1.' : ' The digit in the rounding place stays the same.') };
  }
  function message(state) {
    var m = state.mode, c = current(state), g = state.guess[m][c.id], f = fact(c);
    if (g === undefined) return { tone: '', vi: 'Con chọn một đáp án. Trục số hiện ra sau khi con đoán.', en: 'Pick an answer. The number line appears after your guess.' };
    if (state.solved[m][c.id]) return { tone: 'ok', vi: 'Đúng rồi! ' + f.vi, en: 'Right! ' + f.en };
    return { tone: 'warn', vi: 'Con chọn ' + num(g, 'vi') + ', chưa đúng. ' + f.vi + (state.again[m] ? ' Các số còn lại đã mở lại, con đoán tiếp nhé.' : ' Đoán đúng một số khác thì số này mở lại.'),
      en: 'You chose ' + num(g, 'en') + ', not quite. ' + f.en + (state.again[m] ? ' The numbers left are open again, so keep guessing.' : ' Get another number right and this one opens again.') };
  }
  function scoreText(state) {
    function n(m, k) { return Math.min(count(state, m, k), NEED) + '/' + NEED; }
    if (state.mode === 'neg') return { vi: 'Đoán đúng: ' + n('neg'), en: 'Right guesses: ' + n('neg') };
    return { vi: 'Giữ nguyên: ' + n('pos', 'down') + '. Tăng 1: ' + n('pos', 'up'), en: 'Stays the same: ' + n('pos', 'down') + '. Goes up by 1: ' + n('pos', 'up') };
  }

  function widget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('m6dew-w',
      '.m6dew [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px}' +
      '.m6dew .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.m6dew .wk-label{display:inline-block}.m6dew .wk-seg button,.m6dew .wk-btn{min-height:44px;min-width:44px}' +
      '.m6dew .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.m6dew .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.m6dew [data-role="choices"] button:disabled{cursor:default;opacity:.6}.m6dew [data-role="choices"] button[aria-pressed="true"]:disabled{opacity:1}' +
      '.m6dew [data-role="choices"] button.hit{background:#dcfce7;color:#14532d;border-color:#15803d;opacity:1}' +
      '.m6dew [data-role="msg"].ok{background:#dcfce7;color:#14532d}.m6dew [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.m6dew [data-role="msg"] .en{color:#334155}');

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
    container.appendChild(h('div.m6dew', null, [h('div.wk-row', null, [tabs]), h('div.wk-row', null, [caseRow]), ask, pic, h('div.wk-row', null, [choiceRow]), msg, h('div.wk-row', null, [next, score])]));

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

  KL.registerWidget('m6-decimals/round-line', widget);
})(typeof window === 'undefined' ? globalThis : window);
