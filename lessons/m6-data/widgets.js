/* m6-data widgets (Toán 6 tập hai, Chương IX Bài 38–41, Kết nối tri thức).
 * "bar-chart-lab": tab 1 builds a bar chart from a table (no numbers on the bars until they are right);
 * tab 2 reads a chart: which team has exactly so many more, or fewer, than the marked team?
 * - Only the first answer on a chart counts. A wrong one stays closed until ANOTHER chart is right on the first try.
 *   When every chart left has been missed, all of them open again, so nobody gets stuck.
 * - Changing tab, choosing the same chart again or "Start again" clears nothing in tab 2.
 * Pure model: KL.widgets['m6-data/bar-chart-lab'].model (no DOM). All data are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', LINE = '#64748b', GRID = '#cbd5e1', BLUE = '#2563eb', RUST = '#c2410c', GREEN = '#15803d';

  function r2(v) { return Math.round(v * 100) / 100; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /** Bar heights in pixels for the values at a scale of so many px per unit; never below 0. */
  function barHeights(data, scale) {
    if (!Array.isArray(data)) return [];
    var s = Number(scale) || 0;
    return data.map(function (v) { return r2(Math.max(0, Number(v) || 0) * s); });
  }

  var TEAMS = [1, 2, 3, 4].map(function (i) { return { vi: 'Tổ ' + i, en: 'Team ' + i }; });
  var DATASET = { title: { vi: 'Số sách đọc trong tháng', en: 'Books read this month' }, labels: TEAMS, target: [12, 20, 16, 8], start: 4, move: 2, max: 24, step: 4, every: 2 };

  /* Every chart has three tempting bars: the right one, one whose value IS the number asked for, and one that differs the wrong way.
   * No numbers here are the data or the answer of a question of the lesson. */
  var CASES = [
    { id: 'c1', kind: 'more', gap: 12, ref: 0, vals: [16, 12, 28, 4], max: 28, step: 4, every: 2, title: { vi: 'Số vở đã góp', en: 'Notebooks given' }, unit: { vi: 'quyển vở', en: 'notebooks' } },
    { id: 'c2', kind: 'fewer', gap: 9, ref: 3, vals: [9, 30, 12, 21], max: 30, step: 3, every: 2, title: { vi: 'Số chai nhựa đã nhặt', en: 'Bottles picked up' }, unit: { vi: 'chai', en: 'bottles' } },
    { id: 'c3', kind: 'more', gap: 8, ref: 1, vals: [20, 12, 8, 4], max: 20, step: 2, every: 2, title: { vi: 'Số bức tranh đã vẽ', en: 'Pictures drawn' }, unit: { vi: 'bức tranh', en: 'pictures' } },
    { id: 'c4', kind: 'fewer', gap: 40, ref: 0, vals: [70, 110, 40, 30], max: 110, step: 10, every: 2, title: { vi: 'Số điểm trò chơi', en: 'Game points' }, unit: { vi: 'điểm', en: 'points' } }
  ];
  function choices(c) { return [0, 1, 2, 3].filter(function (i) { return i !== c.ref; }); }
  function answer(c) { return c.vals.indexOf(c.vals[c.ref] + (c.kind === 'more' ? c.gap : -c.gap)); }

  /* ---------- state of tab 2 ---------- */
  function createState() { return { at: 0, guess: {}, solved: {}, locked: {}, again: false }; }
  function current(s) { return CASES[s.at]; }
  /* Every chart left was missed: they open again, but only once the child leaves the result now on screen. */
  function choose(s, idx) {
    if (s.again) { s.again = false; Object.keys(s.locked).forEach(function (id) { delete s.guess[id]; }); s.locked = {}; }
    s.at = idx;
  }
  function nextIdx(s) {
    for (var k = 1; k <= CASES.length; k++) {
      var i = (s.at + k) % CASES.length, id = CASES[i].id;
      if (s.guess[id] === undefined || (s.again && s.locked[id])) return i;
    }
    return (s.at + 1) % CASES.length;
  }
  function guess(s, team) {
    var c = current(s);
    if (s.guess[c.id] !== undefined) return false;   // this chart is already used up
    s.guess[c.id] = team;
    if (team === answer(c)) {
      s.solved[c.id] = true;
      Object.keys(s.locked).forEach(function (id) { delete s.guess[id]; });
      s.locked = {};
      return true;
    }
    s.locked[c.id] = true;
    s.again = CASES.every(function (x) { return s.solved[x.id] || s.locked[x.id]; });
    return true;
  }
  /** Which kinds of chart ("more", "fewer") were right on the first try. */
  function kinds(s) { return ['more', 'fewer'].filter(function (k) { return CASES.some(function (c) { return c.kind === k && s.solved[c.id]; }); }); }

  function tasksDone(state) {
    var s = state || {}, cur = Array.isArray(s.values) ? s.values : [], tgt = Array.isArray(s.target) ? s.target : DATASET.target;
    var matched = cur.length === tgt.length && tgt.every(function (v, i) { return cur[i] === v; });
    return { matchChart: matched && !!s.checked, pickDiff: s.read ? kinds(s.read).length === 2 : s.diffPick === 1 };
  }

  /* ---------- picture (viewBox 400) ---------- */
  function tx(x, y, s, fill, anchor) { return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="23" font-weight="700" fill="' + (fill || INK) + '">' + esc(s) + '</text>'; }
  function pair(x, y, t, fill) {
    return '<g class="bi-svg"><text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="middle" font-size="23" font-weight="700" fill="' + (fill || INK) + '">' + esc(t.vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + 24) + '" text-anchor="middle" font-size="18" fill="' + (fill || INK) + '">' + esc(t.en) + '</text></g>';
  }
  /** o = { title, vals, max, step, every, marks: [text above each bar or ''], fills: [colour] } */
  function chart(o) {
    var x0 = 60, x1 = 384, top = 104, zero = 254, scale = (zero - top) / o.max, hs = barHeights(o.vals, scale), pitch = (x1 - x0) / o.vals.length, s = pair(200, 30, o.title);
    for (var v = 0, i = 0; v <= o.max; v += o.step, i++) {
      var y = r2(zero - v * scale);
      if (v) s += '<line class="grid" x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="' + GRID + '" stroke-width="1.5"/>';
      if (i % o.every === 0) s += tx(x0 - 9, y + 8, v, LINE, 'end');
    }
    o.vals.forEach(function (val, j) {
      var cx = x0 + pitch * (j + 0.5), y = r2(zero - hs[j]), m = String(o.marks[j]);
      s += '<rect class="bar" data-v="' + val + '" x="' + r2(cx - 25) + '" y="' + y + '" width="50" height="' + hs[j] + '" fill="' + o.fills[j] + '"/>';
      if (m) { var w = m.length * 14.3 + 15; s += '<rect class="tag" x="' + r2(cx - w / 2) + '" y="' + (y - 30) + '" width="' + r2(w) + '" height="30" fill="#f8fafc"/>' + tx(cx, y - 8, m, o.fills[j]); }
      s += pair(cx, zero + 28, TEAMS[j]);
    });
    return '<svg viewBox="0 0 400 320" aria-hidden="true">' + s + '<path d="M' + x0 + ',' + (top - 8) + ' V' + zero + ' H' + x1 + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/></svg>';
  }
  function buildPicture(values, checked) {
    var all = checked && values.every(function (v, i) { return v === DATASET.target[i]; });
    return chart({ title: DATASET.title, vals: values, max: DATASET.max, step: DATASET.step, every: DATASET.every,
      marks: values.map(function (v, i) { return !checked ? '' : all ? v : v === DATASET.target[i] ? '✓' : '✗'; }),
      fills: values.map(function (v, i) { return !checked ? BLUE : v === DATASET.target[i] ? GREEN : RUST; }) });
  }
  function readPicture(s) {
    var c = current(s), g = s.guess[c.id], right = answer(c);
    return chart({ title: c.title, vals: c.vals, max: c.max, step: c.step, every: c.every, marks: c.vals.map(function (v) { return g === undefined ? '' : v; }),
      fills: c.vals.map(function (v, i) { return i === c.ref ? RUST : g !== undefined && i === right ? GREEN : BLUE; }) });
  }

  /* ---------- words, always worked out from the state ---------- */
  function list(a) { return a.join(', '); }
  function buildMessage(values, checked) {
    if (!checked) return { tone: '', vi: 'Bấm + hoặc − để đổi chiều cao cột. Con đọc số ở trục đứng.', en: 'Press + or − to change a bar. Read the numbers on the vertical axis.' };
    var bad = TEAMS.filter(function (t, i) { return values[i] !== DATASET.target[i]; });
    if (!bad.length) return { tone: 'ok', vi: 'Đúng rồi! Cả 4 cột đều cao đúng như bảng.', en: 'Right! All 4 bars match the table.' };
    return { tone: 'warn', vi: 'Chưa khớp bảng: ' + list(bad.map(function (t) { return t.vi; })) + '. Con xem mỗi vạch trên trục là mấy quyển.', en: 'Not matching the table: ' + list(bad.map(function (t) { return t.en; })) + '. Check how many books one mark stands for.' };
  }
  function question(c) {
    var t = TEAMS[c.ref];
    return c.kind === 'more' ? { vi: 'Tổ nào có nhiều hơn ' + t.vi + ' đúng ' + c.gap + ' ' + c.unit.vi + '?', en: 'Which team has exactly ' + c.gap + ' more ' + c.unit.en + ' than ' + t.en + '?' }
      : { vi: 'Tổ nào có ít hơn ' + t.vi + ' đúng ' + c.gap + ' ' + c.unit.vi + '?', en: 'Which team has exactly ' + c.gap + ' fewer ' + c.unit.en + ' than ' + t.en + '?' };
  }
  function readMessage(s) {
    var c = current(s), g = s.guess[c.id], a = answer(c), R = TEAMS[c.ref];
    if (g === undefined) return { tone: '', vi: 'Con đọc hai cột ở trục đứng rồi chọn. Số hiện ra sau khi con chọn.', en: 'Read both bars on the vertical axis, then choose. The numbers appear after you choose.' };
    var hi = Math.max(c.vals[a], c.vals[c.ref]), lo = Math.min(c.vals[a], c.vals[c.ref]);
    var fact = { vi: TEAMS[a].vi + ' có ' + c.vals[a] + ', ' + R.vi + ' có ' + c.vals[c.ref] + ': ' + hi + ' − ' + lo + ' = ' + c.gap + '.', en: TEAMS[a].en + ' has ' + c.vals[a] + ', ' + R.en + ' has ' + c.vals[c.ref] + ': ' + hi + ' − ' + lo + ' = ' + c.gap + '.' };
    if (s.solved[c.id]) {
      var left = kinds(s).length < 2;
      return { tone: 'ok', vi: 'Đúng rồi! ' + fact.vi + (left ? c.kind === 'more' ? ' Giờ con tìm biểu đồ hỏi "ít hơn".' : ' Giờ con tìm biểu đồ hỏi "nhiều hơn".' : ''), en: 'Right! ' + fact.en + (left ? c.kind === 'more' ? ' Now find a chart that asks "fewer".' : ' Now find a chart that asks "more".' : '') };
    }
    var d = c.vals[g] - c.vals[c.ref], n = Math.abs(d);
    var why = c.vals[g] === c.gap ? { vi: TEAMS[g].vi + ' có đúng ' + c.gap + ', nhưng câu hỏi là hơn kém nhau ' + c.gap + '. ', en: TEAMS[g].en + ' has exactly ' + c.gap + ', but the question is about a difference of ' + c.gap + '. ' }
      : { vi: TEAMS[g].vi + (d > 0 ? ' nhiều hơn ' : ' ít hơn ') + R.vi + ' ' + n + '. ', en: TEAMS[g].en + ' has ' + n + (d > 0 ? ' more' : ' fewer') + ' than ' + R.en + '. ' };
    return { tone: 'warn', vi: 'Chưa đúng. ' + why.vi + fact.vi + (s.again ? ' Các biểu đồ còn lại đã mở lại, con chọn tiếp nhé.' : ' Đúng một biểu đồ khác thì biểu đồ này mở lại.'),
      en: 'Not quite. ' + why.en + fact.en + (s.again ? ' The charts left are open again, so go on.' : ' Get another chart right and this one opens again.') };
  }

  var model = { DATASET: DATASET, CASES: CASES, TEAMS: TEAMS, barHeights: barHeights, choices: choices, answer: answer, createState: createState, current: current, choose: choose, nextIdx: nextIdx, guess: guess, kinds: kinds,
    tasksDone: tasksDone, buildPicture: buildPicture, readPicture: readPicture };

  function widget(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear;
    ui.addStyle('m6db-w',
      '.m6db table{border-collapse:collapse;width:100%;max-width:440px;margin:8px auto}.m6db th,.m6db td{border:1px solid #cbd5e1;padding:4px 3px;text-align:center;font-weight:700;line-height:1.2}.m6db th{background:#eff6ff;color:#1e3a8a}' +
      '.m6db [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px}' +
      '.m6db .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.m6db .wk-seg button,.m6db .wk-btn{min-height:44px;min-width:44px}' +
      '.m6db-cols{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:440px;margin:8px auto}.m6db-cols>div{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;font-weight:700}' +
      '.m6db .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}.m6db .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.m6db [data-role="choices"] button:disabled{cursor:default;opacity:.6}.m6db [data-role="choices"] button[aria-pressed="true"]:disabled{opacity:1}' +
      '.m6db [data-role="choices"] button.hit{background:#dcfce7;color:#14532d;border-color:#15803d;opacity:1}' +
      '.m6db [data-role="msg"].ok{background:#dcfce7;color:#14532d}.m6db [data-role="msg"].warn{background:#fef3c7;color:#713f12}.m6db [data-role="msg"] .en{color:#334155}');

    var state = { mode: 'build', values: DATASET.target.map(function () { return DATASET.start; }), checked: false, read: createState() };
    function report() {
      var d = tasksDone(state);
      if (ctx && ctx.done) { if (d.matchChart) ctx.done('build-bars'); if (d.pickDiff) ctx.done('read-diff'); }
    }

    var TABS = { build: { vi: '1. Dựng biểu đồ', en: '1. Build a chart' }, read: { vi: '2. Đọc biểu đồ', en: '2. Read a chart' } };
    var tabs = h('div.wk-seg', { role: 'group', 'data-role': 'mode-tabs' }, Object.keys(TABS).map(function (m) {
      return h('button', { type: 'button', 'data-mode': m, onclick: function () { state.mode = m; render(); } }, bi(TABS[m]));
    }));
    var pic = h('div', { 'data-role': 'picture' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });

    /* tab 1: every button is made once, so the keyboard stays where it is */
    var table = h('table', { 'data-role': 'table' }, [
      h('tr', null, [h('th', null, bi({ vi: 'Tổ', en: 'Team' }))].concat([1, 2, 3, 4].map(function (i) { return h('th', null, String(i)); }))),
      h('tr', null, [h('th', null, bi({ vi: 'Số sách', en: 'Books' }))].concat(DATASET.target.map(function (v) { return h('td', null, String(v)); })))
    ]);
    function step(i, d) {
      return h('button.wk-btn', { type: 'button', 'data-role': (d > 0 ? 'inc-' : 'dec-') + i, 'aria-label': (d > 0 ? '+ ' : '− ') + TEAMS[i].vi, onclick: function () {
        state.checked = false; state.values[i] = Math.max(0, Math.min(DATASET.max, state.values[i] + d * DATASET.move)); render();
      } }, d > 0 ? '+' : '−');
    }
    var cols = h('div.m6db-cols', null, TEAMS.map(function (t, i) { return h('div', null, [step(i, 1), step(i, -1)]); }));
    var buildRow = h('div.wk-row', null, [
      h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { state.checked = true; report(); render(); } }, bi({ vi: 'Kiểm tra', en: 'Check' })),
      h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { state.checked = false; state.values = state.values.map(function () { return DATASET.start; }); render(); } }, bi({ vi: 'Làm lại', en: 'Start again' }))
    ]);

    /* tab 2 */
    var caseRow = h('div.wk-seg', { role: 'group', 'data-role': 'cases' }, CASES.map(function (c, i) {
      return h('button', { type: 'button', 'data-case': c.id, onclick: function () { choose(state.read, i); render(); } });
    }));
    var ask = h('div.wk-value', { 'data-role': 'question' });
    var choiceRow = h('div.wk-seg', { role: 'group', 'data-role': 'choices' });
    var next = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () {
      choose(state.read, nextIdx(state.read)); render();
      if (choiceRow.children[0] && choiceRow.children[0].focus) choiceRow.children[0].focus({ preventScroll: true });
    } }, bi({ vi: 'Biểu đồ khác', en: 'Another chart' }));
    var buildTop = h('div', null, [table]), buildEnd = h('div', null, [cols, buildRow]);
    var readTop = h('div', null, [h('div.wk-row', null, [caseRow]), ask]), readMid = h('div.wk-row', null, [choiceRow]), readEnd = h('div.wk-row', null, [next]);
    host.appendChild(h('div.m6db', null, [h('div.wk-row', null, [tabs]), buildTop, readTop, pic, buildEnd, readMid, msg, readEnd]));

    function show(e, on) { e.hidden = !on; e.style.display = on ? '' : 'none'; }
    function render() {
      var build = state.mode === 'build', s = state.read, c = current(s), g = s.guess[c.id], right = answer(c);
      Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === state.mode)); });
      [buildTop, buildEnd].forEach(function (e) { show(e, build); });
      [readTop, readMid, readEnd].forEach(function (e) { show(e, !build); });
      Array.prototype.forEach.call(caseRow.children, function (b, i) {
        var id = CASES[i].id, mark = s.solved[id] ? ' ✓' : s.locked[id] && !(s.again && i !== s.at) ? ' ✗' : '';
        clear(b).appendChild(bi({ vi: 'Biểu đồ ' + (i + 1) + mark, en: 'Chart ' + (i + 1) + mark }));
        b.setAttribute('aria-pressed', String(i === s.at));
      });
      clear(ask).appendChild(bi(question(c)));
      clear(choiceRow);
      choices(c).forEach(function (i) {
        choiceRow.appendChild(h('button' + (g !== undefined && i === right ? '.hit' : ''), { type: 'button', 'data-guess': String(i), 'aria-pressed': String(g === i), disabled: g !== undefined, onclick: function () {
          if (!guess(s, i)) return;
          report(); render();
          if (next.focus) next.focus({ preventScroll: true });   // the clicked button is gone: keep the keyboard here
        } }, bi(TEAMS[i])));
      });
      pic.innerHTML = build ? buildPicture(state.values, state.checked) : readPicture(s);
      var t = build ? buildMessage(state.values, state.checked) : readMessage(s);
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg).appendChild(bi({ vi: t.vi, en: t.en }));
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('m6-data/bar-chart-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
