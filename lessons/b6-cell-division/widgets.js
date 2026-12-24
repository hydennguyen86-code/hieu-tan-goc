/* [Opus] b6-cell-division widgets: "divider" = grow and divide cells by pressing buttons (Science 6, Lesson 20, KNTT).
 * Pane 1 "Lớn lên và phân chia": the machine starts with one mature cell. "Grow" changes the size, "Divide" splits EVERY cell
 *   in two (the nucleus first, then the cytoplasm). The table stops at MAX_N = 3 divisions, so it never prints 16, 32, 64 or 128.
 *   Before each step that a task asks about, the machine WAITS for a guess: nothing moves until one of three buttons is chosen.
 *   Each guessing task has two cases (CASES); the right button is not always in the same place.
 *   Rules: only the first guess of a case counts. A wrong case is locked until a NEW case is right at the first guess; when no
 *   new case is left, all wrong cases open again, so nobody gets stuck. "Start again" and changing the game clear nothing.
 * Pane 2 "Đố nhanh": from 3 cells, the fewest divisions to reach a target. Same rule for the first check of each target.
 *   No message of the quiz prints a number of cells.
 * Pure model (no DOM) at KL.widgets['b6-cell-division/divider'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function q(vi, en) { return { vi: vi, en: en }; }
  /** The guesses. right = index of the right button. The first case of a task is offered first where both could be. */
  var CASES = {
    'grow-old': { task: 'grow-limit', right: 1, ask: q('Tế bào này đã trưởng thành. Bấm “Lớn lên” thêm thì cỡ tế bào sẽ thế nào?', 'This cell is mature. If it is told to grow again, what will happen to its size?'),
      options: [q('To mãi', 'Keeps growing'), q('To thêm rất ít rồi dừng', 'Hardly grows, then stops'), q('Nhỏ lại', 'Shrinks')] },
    'grow-young': { task: 'grow-limit', right: 0, ask: q('Tế bào con vừa tách ra. Bấm “Lớn lên” thì cỡ tế bào sẽ thế nào?', 'The daughter cells have just split off. If they are told to grow, what will happen to their size?'),
      options: [q('To dần lên', 'Gets bigger'), q('Giữ nguyên cỡ', 'Stays the same'), q('Nhỏ lại', 'Shrinks')] },
    'split-part': { task: 'first-split', right: 2, ask: q('Tế bào sắp phân chia. Phần nào chia đầu tiên?', 'The cell is about to divide. Which part divides first?'),
      options: [q('Tế bào chất', 'Cytoplasm'), q('Màng tế bào', 'Cell membrane'), q('Nhân', 'Nucleus')] },
    'split-stage': { task: 'first-split', right: 0, ask: q('Nhân vừa chia xong, tế bào chưa tách. Lúc này có gì?', 'The nucleus has just divided; the cell has not split yet. What is there now?'),
      options: [q('1 tế bào có 2 nhân', '1 cell with 2 nuclei'), q('2 tế bào, mỗi tế bào 1 nhân', '2 cells, 1 nucleus each'), q('2 tế bào, 1 nhân', '2 cells, 1 nucleus')] },
    'third': { task: 'three', right: 1, ask: q('Bắt đầu từ 1 tế bào, đây là lần phân chia thứ 3. Sau lần này có mấy tế bào?', 'It started from 1 cell and this is the 3rd division. How many cells will there be after it?'),
      options: cellsOpts([6, 8, 4]) },
    'from-three': { task: 'three', right: 2, ask: q('Có 3 tế bào. Cả ba cùng phân chia 1 lần thì có mấy tế bào?', 'There are 3 cells. All three divide once. How many cells will there be?'),
      options: cellsOpts([4, 5, 6]) }
  };
  function cellsOpts(list) { return list.map(function (n) { return q(n + ' tế bào', n + ' cells'); }); }

  var model = {
    MAX_N: 3,                                    // the machine stops at 3 divisions (8 cells)
    START: 1, START3: 3,                         // it starts from 1 cell; the second case of the task "three" starts from 3 cells
    QUIZ_START: 3,                               // the quick quiz starts from 3 cells
    TARGETS: [50, 10, 20, 30, 150],              // quiz targets, the first (5 divisions) is the one in the lesson task
    STAGES: ['nucleus', 'cytoplasm'],            // order inside one division
    SIZES: [0.58, 0.8, 0.86],                    // drawn size (part of the slot): young, mature, and after one more "Grow"
    CASES: CASES,
    /** number of cells after n divisions of every cell, starting from `start` cells (default 1): start · 2^n */
    cellsAfter: function (n, start) {
      start = start == null ? 1 : start;
      var c = start;
      for (var i = 0; i < n; i++) c *= 2;
      return c;
    },
    /** fewest divisions so that start · 2^n is at least target */
    divisionsToReach: function (target, start) {
      start = start == null ? 1 : start;
      if (start < 1) return Infinity;
      var n = 0;
      while (model.cellsAfter(n, start) < target) n++;
      return n;
    },
    /** rows for the table: [{ n: 0, cells: 1 }, { n: 1, cells: 2 }, ... up to n] */
    table: function (n, start) {
      var rows = [];
      for (var i = 0; i <= n; i++) rows.push({ n: i, cells: model.cellsAfter(i, start) });
      return rows;
    },
    /** grid for drawing `count` cells in a box `w` × `h`: square slots, as big as fit (max `maxSlot`) */
    layout: function (count, w, h, maxSlot) {
      var best = null;
      for (var cols = 1; cols <= count; cols++) {
        var rows = Math.ceil(count / cols), slot = Math.min(w / cols, h / rows, maxSlot || Infinity);
        if (!best || slot >= best.slot - 1e-9) best = { cols: cols, rows: rows, slot: slot };   // ties: the wider grid
      }
      return best;
    },
    /** state: from = cells at the start, n = divisions so far, size = 0 young, 1 mature, 2 mature and told to grow once more */
    start: function (from) { return { from: from || model.START, n: 0, size: 1 }; },
    cells: function (s) { return model.cellsAfter(s.n, s.from); },
    /** most divisions the picture shows: 3 from one cell, 1 from three cells */
    maxN: function (s) { return s.from === model.START ? model.MAX_N : 1; },
    /** one button press. action: 'grow' | 'divide' | 'reset' | 'three-cells'. Returns { state, event } (event names what happened). */
    act: function (state, action) {
      if (action === 'reset') return { state: model.start(), event: 'reset' };
      if (action === 'three-cells') return { state: model.start(model.START3), event: 'three-cells' };
      if (action === 'grow') {
        if (state.size === 2) return { state: state, event: 'full' };
        return { state: { from: state.from, n: state.n, size: state.size + 1 }, event: state.size ? 'limit' : 'grew' };
      }
      if (action === 'divide') {
        if (state.n >= model.maxN(state)) return { state: state, event: 'max' };
        if (!state.size) return { state: state, event: 'too-small' };   // a young cell grows first, then divides
        return { state: { from: state.from, n: state.n + 1, size: 0 }, event: 'divided' };
      }
      return { state: state, event: 'none' };
    },
    /** the cases a press may ask about, in the order they are tried */
    casesFor: function (state, action) {
      if (action === 'grow') return state.size === 1 ? ['grow-old'] : state.size === 0 ? ['grow-young'] : [];
      if (action !== 'divide' || !state.size || state.n >= model.maxN(state)) return [];
      if (state.from === model.START3) return ['from-three'];
      return (state.n === 2 ? ['third'] : []).concat(['split-part', 'split-stage']);
    },
    /** quiz: is k the fewest divisions to reach target (from start cells)? */
    checkReach: function (target, k, start) {
      var cells = model.cellsAfter(k, start), fewest = model.divisionsToReach(target, start);
      return { cells: cells, enough: cells >= target, fewest: fewest, ok: k === fewest };
    },
    /** words for each event (bilingual) */
    message: function (event, state) {
      var N = model.cells(state), many = N > 1;
      switch (event) {
        case 'grew': return q('Nhờ trao đổi chất, mỗi tế bào to ra, cả tế bào chất và nhân. Giờ các tế bào đã trưởng thành.',
          'Thanks to metabolism, each cell got bigger, both the cytoplasm and the nucleus. The cells are mature now.');
        case 'limit': return q('Tế bào đã trưởng thành chỉ to thêm rất ít rồi dừng ở một kích thước nhất định.', 'A mature cell hardly grows any more; it stops at a certain size.');
        case 'full': return many ? q('Các tế bào đã dừng lớn, không to thêm nữa.', 'The cells have stopped growing; they do not get any bigger.')
          : q('Tế bào đã dừng lớn, không to thêm nữa.', 'The cell has stopped growing; it does not get any bigger.');
        case 'too-small': return q('Tế bào con còn nhỏ, chưa phân chia được. Bấm “Lớn lên” trước.', 'The daughter cells are still small and cannot divide yet. Press “Grow” first.');
        case 'divided': return q('Nhân chia trước, tế bào chất chia sau. Mỗi tế bào tách thành hai tế bào con: từ ' + (N / 2) + ' thành ' + N + ' tế bào.',
          'The nucleus divided first, then the cytoplasm. Each cell split into two daughter cells: from ' + (N / 2) + ' to ' + N + ' cells.');
        case 'max': return q('Máy chỉ vẽ tới đây. Bấm “Làm lại” để bắt đầu lại.', 'The machine only draws this far. Press “Start again” to go back to the start.');
        case 'reset': return q('Có một tế bào đã trưởng thành. Bấm “Lớn lên” hoặc “Phân chia”.', 'There is one mature cell. Press “Grow” or “Divide”.');
        case 'three-cells': return q('Có 3 tế bào đã trưởng thành. Bấm “Phân chia”.', 'There are 3 mature cells. Press “Divide”.');
        default: return q('', '');
      }
    }
  };
  /** Books the first guess of `name` in `mark`. isNew() tells whether a case nobody has guessed is left. A right guess, or having no
   *  new case left, opens all wrong cases again. counts: this was a first guess; again: everything was opened because all were wrong. */
  model.judge = function (mark, name, ok, isNew) {
    var again = false, was = mark[name];
    if (was) return { counts: false, again: false };
    mark[name] = ok ? 'right' : 'wrong';
    if (ok || !isNew()) Object.keys(mark).forEach(function (k) { if (mark[k] === 'wrong') { delete mark[k]; again = again || !ok; } });
    return { counts: true, again: again };
  };

  function divider(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var W = 400, H = 230, BOX = { x: 14, y: 12, w: 372, h: 206 };
    var CELL = { fill: '#e0e7ff', stroke: '#4f46e5', nuc: '#7c3aed' };
    var AGAIN = q('Con được thử lại tất cả các ca.', 'You can try every case again.');
    var st = {
      view: 'cells', s: model.start(), phase: null, event: 'reset', head: null,
      ask: null, todo: null,           // ask: the case waiting for a guess; todo: the button that opened it
      mark: {}, done: {},              // mark[case] = 'right' | 'wrong'; done[task]
      ti: 0, k: 0, qmark: {}, qsaid: null
    };
    var timers = [];
    KL.ui.addStyle('b6-cell-division',
      '.cd-lab .wk-btn{min-height:48px;font-size:1rem;padding:.4rem 1rem}.cd-lab .wk-seg button{min-height:48px;font-size:1rem;padding:.35rem .8rem}' +
      '.cd-lab button:disabled{opacity:.4;cursor:not-allowed}.cd-pane[hidden],.cd-pred[hidden],.cd-lab .wk-btn[hidden]{display:none}' +
      '.cd-pic{max-width:520px;margin:.6rem auto 0}.cd-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:center;margin-top:.6rem}' +
      '.cd-pred{margin-top:.6rem;padding:.6rem .8rem;border-radius:12px;background:#fefce8;color:#1e293b;border:2px solid #eab308}.cd-pred .wk-seg{margin-top:.45rem;flex-wrap:wrap}' +
      '.cd-table{border-collapse:collapse;margin-top:.6rem;font-weight:800;font-variant-numeric:tabular-nums}' +
      '.cd-table th,.cd-table td{border:2px solid var(--line,#cbd5e1);padding:.3rem .5rem;text-align:center;min-width:2.4rem}' +
      '.cd-table th{background:var(--soft,#f1f5f9);text-align:left;font-size:.9rem}.cd-table td.cd-now{background:#ede9fe;color:#6d28d9}' +
      '.cd-scroll{overflow-x:auto;max-width:100%}.cd-k{font-size:1.6rem;font-weight:800;min-width:3rem;text-align:center}.cd-target{font-size:1.15rem;font-weight:800}');

    var root0 = h('div.cd-lab');
    host.appendChild(root0);
    function btn(label, role, fn, aria) { return h('button.wk-btn', { type: 'button', 'data-role': role, 'aria-label': aria ? KL.i18n.plain(aria) : null, onclick: fn }, bi(label)); }
    function say(box, m) { KL.ui.clear(box).appendChild(bi(m)); }
    function join(a, b) { return a ? q(a.vi + ' ' + b.vi, a.en + ' ' + b.en) : b; }

    var viewRow = h('div.wk-seg', { role: 'group', 'data-role': 'view' });
    [['cells', q('Lớn lên và phân chia', 'Grow and divide')], ['quiz', q('Đố nhanh', 'Quick quiz')]].forEach(function (o) {
      viewRow.appendChild(h('button', { type: 'button', 'data-value': o[0], 'aria-pressed': 'false', onclick: function () { st.view = o[0]; show(); } }, bi(o[1])));
    });
    root0.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi(q('Chọn trò', 'Choose'), 'span', 'wk-label'), viewRow])]));

    /* ---------- pane 1: grow and divide ---------- */
    var cellPane = h('div.cd-pane'), picBox = h('div.cd-pic');
    var svg = S.create(W, H, { alt: q('Các tế bào, nhân màu tím. Bấm nút để tế bào lớn lên và phân chia.', 'Cells with purple nuclei. Press the buttons to make them grow and divide.') });
    svg.setAttribute('data-role', 'picture');
    picBox.appendChild(svg);
    var growBtn = btn(q('Lớn lên', 'Grow'), 'grow', function () { press('grow'); });
    var divBtn = btn(q('Phân chia', 'Divide'), 'divide', function () { press('divide'); });
    var resetBtn = btn(q('Làm lại', 'Start again'), 'reset', function () { press('reset'); });
    var threeBtn = btn(q('Ca mới: 3 tế bào', 'New case: 3 cells'), 'three-cells', function () { press('three-cells'); });
    var predLabel = h('div', { 'data-role': 'pred-label' }), predRow = h('div.wk-seg', { role: 'group', 'data-role': 'pred-row' });
    var predBox = h('div.cd-pred', { 'data-role': 'pred', tabindex: '-1' }, [predLabel, predRow]);
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var tableBox = h('div.cd-scroll', { 'data-role': 'table' });
    [picBox, h('div.cd-row', null, [growBtn, divBtn, resetBtn, threeBtn]), predBox, msg, out, tableBox].forEach(function (n) { cellPane.appendChild(n); });

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function open(c) { return !st.done[CASES[c].task] && !st.mark[c]; }
    function anyNew() { return Object.keys(CASES).some(open); }

    function press(action) {
      if (st.phase) return;   // wait for the picture of the division to finish
      if (action === 'reset' || action === 'three-cells') { st.ask = st.todo = st.head = null; go(action); return; }
      var c = model.casesFor(st.s, action).filter(open)[0];
      st.head = null;
      if (c) { ask(c, action); return; }
      st.ask = st.todo = null;
      /* a locked case may be watched again, but it does not count */
      if (model.casesFor(st.s, action).some(function (x) { return st.mark[x] === 'wrong'; })) st.head = q('Ca này chưa tính lại được. Con làm đúng một ca mới trước.', 'This case does not count yet. Get a new case right first.');
      go(action);
    }
    function ask(c, action) {
      st.ask = c; st.todo = action; render();
      if (predBox.focus) predBox.focus({ preventScroll: true });
    }
    function guess(i) {
      var c = st.ask; if (!c || st.phase) return;
      var C = CASES[c], ok = i === C.right, action = st.todo, x = C.options[i], y = C.options[C.right], head;
      st.ask = null;
      if (ok) st.done[C.task] = true;
      var r = model.judge(st.mark, c, ok, anyNew);
      if (ok) head = q('Dự đoán của con đúng.', 'Your prediction is right.');
      else {
        head = q('Con đoán “' + x.vi + '”, kết quả là “' + y.vi + '”.', 'You predicted “' + x.en + '”; the result is “' + y.en + '”.');
        if (c === 'split-part' && !r.again && open('split-stage')) {   // the second case comes before the picture moves
          st.head = join(head, q('Đây là một ca mới.', 'Here is a new case.'));
          ask('split-stage', action); return;
        }
        head = join(head, r.again ? AGAIN : q('Con làm đúng một ca mới rồi hãy quay lại.', 'Get a new case right, then come back.'));
      }
      st.head = head; st.todo = null;
      go(action);
      if (ok) ctx.done(C.task);
      var back = action === 'grow' ? growBtn : divBtn;
      if (back.focus) back.focus({ preventScroll: true });
    }
    function go(action) {
      var r = model.act(st.s, action);
      if (r.event === 'divided' && !S.reducedMotion()) {
        st.phase = 'nucleus'; render();   // two stages: nucleus first, then cytoplasm
        timers.push(setTimeout(function () { st.phase = 'cytoplasm'; render(); }, 700));
        timers.push(setTimeout(function () { st.phase = null; finish(r); }, 1400));
        return;
      }
      finish(r);
    }
    function finish(r) {
      st.s = r.state; st.event = r.event; render();
      /* the buttons were off while the picture moved: give the keyboard its place back, unless the child went somewhere else */
      var d = root.document, at = d && d.activeElement;
      if (r.event === 'divided' && !cellPane.hidden && (!at || at === d.body) && divBtn.focus) divBtn.focus({ preventScroll: true });
    }

    function cellShape(cx, cy, w, hh, nuclei, label) {
      var g = el('g', { 'class': label || 'cell' });
      g.appendChild(el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: Math.min(w, hh) * 0.42, fill: CELL.fill, stroke: CELL.stroke, 'stroke-width': 2.5 }));
      var nr = Math.min(w, hh) * 0.16, d = w * 0.22;
      (nuclei === 2 ? [cx - d, cx + d] : [cx]).forEach(function (x) { g.appendChild(el('circle', { 'class': 'nuc', cx: x, cy: cy, r: nr, fill: CELL.nuc })); });
      return g;
    }
    function drawCells() {
      S.clear(svg);
      svg.appendChild(el('rect', { x: 4, y: 4, width: W - 8, height: H - 8, rx: 16, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      var N = model.cells(st.s), L = model.layout(N, BOX.w, BOX.h, 150), slot = L.slot;
      var x0 = BOX.x + (BOX.w - L.cols * slot) / 2, y0 = BOX.y + (BOX.h - L.rows * slot) / 2;
      for (var i = 0; i < N; i++) {
        var cx = x0 + (i % L.cols + 0.5) * slot, cy = y0 + (Math.floor(i / L.cols) + 0.5) * slot;
        if (st.phase === 'cytoplasm') {
          var w = slot * 0.44, hh = slot * 0.62;
          svg.appendChild(cellShape(cx - w / 2 - slot * 0.01, cy, w, hh, 1));
          svg.appendChild(cellShape(cx + w / 2 + slot * 0.01, cy, w, hh, 1));
        } else if (st.phase === 'nucleus') svg.appendChild(cellShape(cx, cy, slot * 0.9, slot * 0.66, 2, 'cell2'));
        else { var a = slot * model.SIZES[st.s.size]; svg.appendChild(cellShape(cx, cy, a, a, 1)); }
      }
    }
    function renderTable() {
      KL.ui.clear(tableBox);
      var t = h('table.cd-table'), tr1 = h('tr'), tr2 = h('tr');
      tr1.appendChild(h('th', { scope: 'row' }, bi(q('Số lần phân chia', 'Divisions'))));
      tr2.appendChild(h('th', { scope: 'row' }, bi(q('Số tế bào', 'Cells'))));
      model.table(st.s.n, st.s.from).forEach(function (row) {
        var now = row.n === st.s.n ? { 'class': 'cd-now' } : null;
        tr1.appendChild(h('td', now, String(row.n)));
        tr2.appendChild(h('td', now, String(row.cells)));
      });
      t.appendChild(tr1); t.appendChild(tr2);
      tableBox.appendChild(t);
    }
    function render() {
      drawCells();
      var n = st.s.n, N = model.cells(st.s), C = st.ask && CASES[st.ask];
      predBox.hidden = !C;
      KL.ui.clear(predLabel); KL.ui.clear(predRow);
      if (C) {
        predLabel.appendChild(bi(C.ask));
        C.options.forEach(function (o, i) { predRow.appendChild(h('button', { type: 'button', 'data-role': 'pred-' + i, 'data-value': String(i), onclick: function () { guess(i); } }, bi(o))); });
      }
      KL.ui.clear(out);
      out.appendChild(bi(q('Số lần phân chia: ' + n, 'Divisions: ' + n), 'span', 'wk-value'));
      out.appendChild(bi(q('Số tế bào: ' + N, 'Cells: ' + N), 'span', 'wk-value'));
      say(msg, st.phase === 'nucleus' ? join(st.head, q('Nhân đang chia.', 'The nucleus is dividing.'))
        : st.phase === 'cytoplasm' ? join(st.head, q('Tế bào chất đang chia.', 'The cytoplasm is dividing.'))
          : C ? join(st.head, q('Máy đang chờ. Con chọn một dự đoán trong khung vàng.', 'The machine is waiting. Choose a prediction in the yellow box.'))
            : join(st.head, model.message(st.event, st.s)));
      renderTable();
      threeBtn.hidden = !(st.mark.third === 'wrong' && open('from-three') && st.s.from !== model.START3);
      [growBtn, divBtn, resetBtn, threeBtn].forEach(function (b) { b.disabled = !!st.phase; });
      if (st.ask === 'split-stage' && st.head) growBtn.disabled = divBtn.disabled = true;   // half-way through a division
    }

    /* ---------- pane 2: quick quiz ---------- */
    var quizPane = h('div.cd-pane'), targetOut = h('div', { 'data-role': 'target' }), kOut = h('span.cd-k', { 'data-role': 'k' }, '0');
    var quizMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'quiz-msg' });
    function target() { return model.TARGETS[st.ti]; }
    function setK(v) { st.k = Math.max(0, Math.min(9, v)); st.qsaid = null; renderQuiz(); }
    var minus = btn(q('−', '−'), 'k-minus', function () { setK(st.k - 1); }, q('Bớt một lần', 'One fewer'));
    var plus = btn(q('+', '+'), 'k-plus', function () { setK(st.k + 1); }, q('Thêm một lần', 'One more'));
    var checkBtn = btn(q('Kiểm tra', 'Check'), 'check', check);
    var nextBtn = btn(q('Mốc khác', 'Another number'), 'next', function () { st.ti = (st.ti + 1) % model.TARGETS.length; st.k = 0; st.qsaid = null; renderQuiz(); });
    quizPane.appendChild(targetOut);
    quizPane.appendChild(h('div.wk-group', null, [bi(q('Số lần phân chia', 'Number of divisions'), 'span', 'wk-label'), h('div.cd-row', null, [minus, kOut, plus])]));
    quizPane.appendChild(h('div.cd-row', null, [checkBtn, nextBtn]));
    quizPane.appendChild(quizMsg);
    function check() {
      var t = target(), k = st.k, res = model.checkReach(t, k, model.QUIZ_START), m;
      if (st.qmark[t] === 'wrong' || !k) return;
      var r = model.judge(st.qmark, t, res.ok, function () { return model.TARGETS.some(function (x) { return !st.qmark[x]; }); });
      if (res.ok) m = r.counts ? q('Dự đoán của con đúng: ít nhất ' + k + ' lần.', 'Your prediction is right: at least ' + k + ' divisions.') : q('Đúng, ít nhất ' + k + ' lần.', 'Right, at least ' + k + ' divisions.');
      else {
        m = res.enough ? q('Con đoán ' + k + ' lần: đủ rồi nhưng có thể ít hơn.', 'You predicted ' + k + ': enough, but fewer could do.') : q('Con đoán ' + k + ' lần: chưa đủ.', 'You predicted ' + k + ': not enough.');
        if (r.counts) m = join(m, r.again ? AGAIN : q('Con làm đúng một mốc mới rồi hãy quay lại.', 'Get a new number right, then come back.'));
      }
      st.qsaid = m;
      renderQuiz();
      if (res.ok && t === model.TARGETS[0]) ctx.done('reach');
      if (checkBtn.disabled && nextBtn.focus) nextBtn.focus({ preventScroll: true });
    }
    function renderQuiz() {
      var t = target(), locked = st.qmark[t] === 'wrong';
      KL.ui.clear(targetOut).appendChild(bi(q('Có 3 tế bào. Cần ít nhất mấy lần phân chia để có từ ' + t + ' tế bào trở lên?',
        'There are 3 cells. What is the fewest number of divisions to get ' + t + ' cells or more?'), 'div', 'cd-target'));
      kOut.textContent = String(st.k);
      checkBtn.disabled = locked || !st.k; minus.disabled = locked || !st.k; plus.disabled = locked || st.k >= 9;
      say(quizMsg, st.qsaid || (locked ? q('Mốc này đang khoá. Bấm “Mốc khác” và làm đúng một mốc mới, rồi hãy quay lại.', 'This number is locked. Press “Another number”, get a new one right, then come back.')
        : q('Chọn số lần bằng nút − và +, rồi bấm “Kiểm tra”. Máy chỉ tính lần kiểm tra đầu của mỗi mốc.', 'Choose a number with − and +, then press “Check”. Only your first check of each number counts.')));
    }

    root0.appendChild(cellPane);
    root0.appendChild(quizPane);
    function show() {
      Array.prototype.forEach.call(viewRow.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === st.view ? 'true' : 'false'); });
      cellPane.hidden = st.view !== 'cells'; quizPane.hidden = st.view !== 'quiz';
      if (st.view === 'cells') render(); else renderQuiz();
    }
    show();
    return { destroy: clearTimers };
  }
  divider.model = model;

  KL.registerWidget('b6-cell-division/divider', divider);
})(typeof window !== 'undefined' ? window : globalThis);
