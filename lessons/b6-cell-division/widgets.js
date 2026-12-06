/* [Opus] b6-cell-division widgets: "divider" = grow and divide cells by pressing buttons (Science 6, Lesson 20, KNTT).
 * Pane 1 "Lớn lên và phân chia": a young cell must first grow to its full size; then "Divide" splits EVERY cell in two
 *   (the nucleus divides first, then the cytoplasm). A table counts divisions and cells: 1, 2, 4, 8 ... = 2^n.
 * Pane 2 "Đố nhanh": how many divisions at least, starting from 1 cell, to have at least a target number of cells?
 * Pure model (no DOM) at KL.widgets['b6-cell-division/divider'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
  function sup(n) { return String(n).split('').map(function (d) { return SUP[+d]; }).join(''); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }   // 1 024 (SGK: space between thousands)

  var model = {
    MAX_N: 10,                                   // widget stops at 10 divisions (1 024 cells)
    TARGETS: [100, 10, 30, 500, 1000],           // quiz targets, the first is the one in the lesson task
    STAGES: ['grow', 'nucleus', 'cytoplasm'],    // order inside one cycle: grow to full size, nucleus divides, then cytoplasm
    sup: sup,
    fmt: fmt,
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
    start: function () { return { n: 0, mature: false }; },
    /** one button press. action: 'grow' | 'divide' | 'reset'. Returns { state, event } (event names what happened). */
    act: function (state, action) {
      if (action === 'reset') return { state: model.start(), event: 'reset' };
      if (action === 'grow') {
        if (state.mature) return { state: state, event: 'full' };          // cells do not grow forever
        return { state: { n: state.n, mature: true }, event: 'grew' };
      }
      if (action === 'divide') {
        if (!state.mature) return { state: state, event: 'too-small' };   // a young cell grows first, then divides
        if (state.n >= model.MAX_N) return { state: state, event: 'max' };
        return { state: { n: state.n + 1, mature: false }, event: 'divided' };
      }
      return { state: state, event: 'none' };
    },
    /** quiz: is k the fewest divisions to reach target (from start cells)? */
    checkReach: function (target, k, start) {
      var cells = model.cellsAfter(k, start), fewest = model.divisionsToReach(target, start);
      return { cells: cells, enough: cells >= target, fewest: fewest, ok: k === fewest };
    },
    /** words for each event (bilingual) */
    message: function (event, state) {
      var N = model.cellsAfter(state.n);
      switch (event) {
        case 'grew': return { vi: 'Nhờ trao đổi chất, ' + (N > 1 ? 'mỗi tế bào' : 'tế bào') + ' to ra, cả tế bào chất và nhân. Giờ đã đủ lớn, có thể phân chia.',
          en: 'Thanks to metabolism, ' + (N > 1 ? 'each cell' : 'the cell') + ' got bigger, both the cytoplasm and the nucleus. It is now big enough to divide.' };
        case 'full': return { vi: 'Tế bào đã lớn đến kích thước nhất định nên không to thêm nữa. Bấm “Phân chia”.',
          en: 'The cell has reached a certain size, so it does not grow any more. Press “Divide”.' };
        case 'too-small': return { vi: 'Tế bào con còn nhỏ. Nó phải lớn lên trước rồi mới phân chia. Bấm “Lớn lên”.',
          en: 'The daughter cells are still small. They must grow first, then divide. Press “Grow”.' };
        case 'divided': return { vi: 'Nhân chia trước, tế bào chất chia sau. Mỗi tế bào thành hai tế bào con, nên số tế bào gấp đôi: ' + fmt(N / 2) + ' → ' + fmt(N) + '.',
          en: 'The nucleus divided first, then the cytoplasm. Each cell became two daughter cells, so the number doubled: ' + fmt(N / 2) + ' → ' + fmt(N) + '.' };
        case 'max': return { vi: 'Đã ' + model.MAX_N + ' lần phân chia, ' + fmt(N) + ' tế bào. Hình đầy rồi, bấm “Làm lại”.',
          en: model.MAX_N + ' divisions, ' + fmt(N) + ' cells. The picture is full; press “Start again”.' };
        case 'reset': return { vi: 'Một tế bào con mới hình thành, còn nhỏ. Bấm “Lớn lên”.', en: 'One newly formed daughter cell, still small. Press “Grow”.' };
        default: return { vi: '', en: '' };
      }
    }
  };

  function divider(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var W = 640, H = 340, BOX = { x: 20, y: 16, w: 600, h: 308 };
    var CELL = { fill: '#e0e7ff', stroke: '#4f46e5', nuc: '#7c3aed' };
    var st = { view: 'cells', s: model.start(), phase: null, event: 'reset', target: model.TARGETS[0], ti: 0, k: 0, quiz: null };
    var timers = [];
    KL.ui.addStyle('b6-cell-division',
      '.cd-lab .wk-btn.cd-big{min-height:48px;font-size:1rem;padding:.4rem 1rem}.cd-pane[hidden]{display:none}' +
      '.cd-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:center;margin-top:.6rem}' +
      '.cd-table{border-collapse:collapse;margin-top:.6rem;font-weight:800;font-variant-numeric:tabular-nums}' +
      '.cd-table th,.cd-table td{border:2px solid var(--line,#cbd5e1);padding:.3rem .5rem;text-align:center;min-width:2.4rem}' +
      '.cd-table th{background:var(--soft,#f1f5f9);text-align:left;font-size:.85rem}.cd-table td.cd-now{background:#ede9fe;color:#6d28d9}' +
      '.cd-scroll{overflow-x:auto;max-width:100%}.cd-k{font-size:1.6rem;font-weight:800;min-width:3rem;text-align:center}' +
      '.cd-target{font-size:1.25rem;font-weight:800;color:#6d28d9}');

    var root0 = h('div.cd-lab');
    host.appendChild(root0);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function btn(label, role, fn, aria) { return h('button.wk-btn.cd-big', { type: 'button', 'data-role': role, 'aria-label': aria ? KL.i18n.plain(aria) : null, onclick: fn }, bi(label)); }

    root0.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò', en: 'Choose' }, [
      { value: 'cells', label: { vi: 'Lớn lên và phân chia', en: 'Grow and divide' } },
      { value: 'quiz', label: { vi: 'Đố nhanh', en: 'Quick quiz' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- pane 1: grow and divide ---------- */
    var cellPane = h('div.cd-pane');
    var svg = S.create(W, H, { alt: { vi: 'Các tế bào, mỗi tế bào có một nhân. Bấm nút để tế bào lớn lên và phân chia.', en: 'Cells, each with one nucleus. Press the buttons to make them grow and divide.' } });
    var growBtn = btn({ vi: 'Lớn lên', en: 'Grow' }, 'grow', function () { press('grow'); });
    var divBtn = btn({ vi: 'Phân chia', en: 'Divide' }, 'divide', function () { press('divide'); });
    var resetBtn = btn({ vi: 'Làm lại', en: 'Start again' }, 'reset', function () { press('reset'); });
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var tableBox = h('div.cd-scroll', { 'data-role': 'table' });
    cellPane.appendChild(svg);
    cellPane.appendChild(h('div.cd-row', null, [growBtn, divBtn, resetBtn]));
    cellPane.appendChild(out);
    cellPane.appendChild(msg);
    cellPane.appendChild(tableBox);

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function press(action) {
      if (st.phase) return;   // wait for the division picture to finish
      var r = model.act(st.s, action);
      if (r.event === 'divided' && !S.reducedMotion()) {
        // show the two stages: nucleus first, then cytoplasm
        st.phase = 'nucleus'; st.event = 'nucleus'; render();
        timers.push(setTimeout(function () { st.phase = 'cytoplasm'; render(); }, 700));
        timers.push(setTimeout(function () { st.phase = null; finish(r); }, 1400));
        return;
      }
      finish(r);
    }
    function finish(r) {
      st.s = r.state; st.event = r.event;
      render();
      if (r.event === 'full') ctx.done('grow-limit');
      if (r.event === 'divided' && st.s.n === 1) ctx.done('first-split');
      if (r.event === 'divided' && st.s.n === 3) ctx.done('three');
    }

    function cellShape(cx, cy, w, hh, nuclei, label) {
      var r = Math.min(w, hh) * 0.28, g = el('g', { 'class': label || 'cell' });
      g.appendChild(el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: Math.min(w, hh) * 0.42, fill: CELL.fill, stroke: CELL.stroke, 'stroke-width': Math.max(1.2, Math.min(3, w / 22)) }));
      var nr = Math.max(1.6, Math.min(w, hh) * 0.16);
      if (nuclei === 2) {
        var horiz = w >= hh, d = (horiz ? w : hh) * 0.22;
        g.appendChild(el('circle', { 'class': 'nuc', cx: horiz ? cx - d : cx, cy: horiz ? cy : cy - d, r: nr, fill: CELL.nuc }));
        g.appendChild(el('circle', { 'class': 'nuc', cx: horiz ? cx + d : cx, cy: horiz ? cy : cy + d, r: nr, fill: CELL.nuc }));
      } else g.appendChild(el('circle', { 'class': 'nuc', cx: cx, cy: cy, r: nr, fill: CELL.nuc }));
      return g;
    }

    function drawCells() {
      S.clear(svg);
      svg.appendChild(el('rect', { x: BOX.x - 8, y: BOX.y - 8, width: BOX.w + 16, height: BOX.h + 16, rx: 16, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      var N = model.cellsAfter(st.s.n), L = model.layout(N, BOX.w, BOX.h, 150), slot = L.slot;
      var x0 = BOX.x + (BOX.w - L.cols * slot) / 2, y0 = BOX.y + (BOX.h - L.rows * slot) / 2;
      var mature = st.s.mature || st.phase;
      for (var i = 0; i < N; i++) {
        var c = i % L.cols, r = Math.floor(i / L.cols), cx = x0 + (c + 0.5) * slot, cy = y0 + (r + 0.5) * slot;
        if (st.phase === 'cytoplasm') {
          // the cytoplasm has split: two daughter cells side by side, one nucleus each
          var w = slot * 0.44, hh = slot * 0.62;
          svg.appendChild(cellShape(cx - w / 2 - slot * 0.01, cy, w, hh, 1));
          svg.appendChild(cellShape(cx + w / 2 + slot * 0.01, cy, w, hh, 1));
        } else if (st.phase === 'nucleus') {
          svg.appendChild(cellShape(cx, cy, slot * 0.9, slot * 0.66, 2, 'cell2'));
        } else {
          var a = mature ? slot * 0.84 : slot * 0.6;   // young cells: about half the area of a mature cell
          svg.appendChild(cellShape(cx, cy, a, a, 1));
        }
      }
    }

    function renderTable() {
      KL.ui.clear(tableBox);
      var rows = model.table(st.s.n), t = h('table.cd-table');
      var tr1 = h('tr'), tr2 = h('tr');
      tr1.appendChild(h('th', { scope: 'row' }, bi({ vi: 'Số lần phân chia', en: 'Divisions' })));
      tr2.appendChild(h('th', { scope: 'row' }, bi({ vi: 'Số tế bào', en: 'Cells' })));
      rows.forEach(function (row) {
        var now = row.n === st.s.n ? { 'class': 'cd-now' } : null;
        tr1.appendChild(h('td', now, String(row.n)));
        tr2.appendChild(h('td', now, fmt(row.cells)));
      });
      t.appendChild(tr1); t.appendChild(tr2);
      tableBox.appendChild(t);
    }

    function render() {
      drawCells();
      var n = st.s.n, N = model.cellsAfter(n);
      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Số lần phân chia: ' + n, en: 'Divisions: ' + n }, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Số tế bào: 2' + sup(n) + ' = ' + fmt(N), en: 'Cells: 2' + sup(n) + ' = ' + fmt(N) }, 'span', 'wk-value'));
      var m = st.phase === 'nucleus' ? { vi: 'Bước 1: nhân phân chia trước, mỗi tế bào tạm có hai nhân.', en: 'Step 1: the nucleus divides first; each cell has two nuclei for a moment.' }
        : st.phase === 'cytoplasm' ? { vi: 'Bước 2: tế bào chất chia sau, tạo hai tế bào con, mỗi tế bào con một nhân.', en: 'Step 2: then the cytoplasm divides, making two daughter cells with one nucleus each.' }
          : model.message(st.event, st.s);
      KL.ui.clear(msg).appendChild(bi(m));
      renderTable();
      growBtn.disabled = !!st.phase; divBtn.disabled = !!st.phase;
    }

    /* ---------- pane 2: quick quiz ---------- */
    var quizPane = h('div.cd-pane');
    var targetOut = h('div', { 'data-role': 'target' });
    var kOut = h('span.cd-k', { 'data-role': 'k' }, '0');
    var quizMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'quiz-msg' });
    function setK(v) { st.k = Math.max(0, Math.min(14, v)); st.quiz = null; renderQuiz(); }
    quizPane.appendChild(targetOut);
    quizPane.appendChild(h('div.cd-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Số lần phân chia', en: 'Number of divisions' }, 'span', 'wk-label'),
        h('div.cd-row', { style: 'margin-top:0' }, [btn({ vi: '−', en: '−' }, 'k-minus', function () { setK(st.k - 1); }, { vi: 'Bớt một lần', en: 'One fewer' }), kOut, btn({ vi: '+', en: '+' }, 'k-plus', function () { setK(st.k + 1); }, { vi: 'Thêm một lần', en: 'One more' })])])
    ]));
    quizPane.appendChild(h('div.cd-row', null, [
      btn({ vi: 'Kiểm tra', en: 'Check' }, 'check', function () {
        st.quiz = model.checkReach(st.target, st.k);
        if (st.quiz.ok) ctx.done('reach');
        renderQuiz();
      }),
      btn({ vi: 'Số khác', en: 'Another number' }, 'next', function () {
        st.ti = (st.ti + 1) % model.TARGETS.length; st.target = model.TARGETS[st.ti]; st.k = 0; st.quiz = null; renderQuiz();
      })
    ]));
    quizPane.appendChild(quizMsg);

    function renderQuiz() {
      KL.ui.clear(targetOut).appendChild(bi({ vi: 'Từ 1 tế bào, cần ít nhất mấy lần phân chia để có từ ' + fmt(st.target) + ' tế bào trở lên?',
        en: 'Starting from 1 cell, what is the fewest number of divisions to get ' + fmt(st.target) + ' cells or more?' }, 'div', 'cd-target'));
      kOut.textContent = String(st.k);
      var q = st.quiz, k = st.k, m;
      if (!q) m = { vi: 'Chọn số lần bằng nút − và +, rồi bấm “Kiểm tra”.', en: 'Choose a number with − and +, then press “Check”.' };
      else if (q.ok) m = { vi: 'Đúng! 2' + sup(k) + ' = ' + fmt(q.cells) + ' đã đủ' + (k > 0 ? ', còn 2' + sup(k - 1) + ' = ' + fmt(model.cellsAfter(k - 1)) + ' thì chưa đủ ' + fmt(st.target) : '') + '.',
        en: 'Right! 2' + sup(k) + ' = ' + fmt(q.cells) + ' is enough' + (k > 0 ? ', but 2' + sup(k - 1) + ' = ' + fmt(model.cellsAfter(k - 1)) + ' is less than ' + fmt(st.target) : '') + '.' };
      else if (!q.enough) m = { vi: 'Chưa đủ. Sau ' + k + ' lần chỉ có 2' + sup(k) + ' = ' + fmt(q.cells) + ' tế bào, ít hơn ' + fmt(st.target) + '. Thử thêm lần nữa.',
        en: 'Not enough. After ' + k + ' divisions there are only 2' + sup(k) + ' = ' + fmt(q.cells) + ' cells, fewer than ' + fmt(st.target) + '. Try more.' };
      else m = { vi: 'Đủ rồi, nhưng chưa phải ít nhất: chỉ ' + (k - 1) + ' lần đã có 2' + sup(k - 1) + ' = ' + fmt(model.cellsAfter(k - 1)) + ' tế bào.',
        en: 'Enough, but not the fewest: ' + (k - 1) + ' divisions already give 2' + sup(k - 1) + ' = ' + fmt(model.cellsAfter(k - 1)) + ' cells.' };
      KL.ui.clear(quizMsg).appendChild(bi(m));
    }

    root0.appendChild(cellPane);
    root0.appendChild(quizPane);
    function show() {
      cellPane.hidden = st.view !== 'cells'; quizPane.hidden = st.view !== 'quiz';
      if (st.view === 'cells') render(); else renderQuiz();
    }
    show();
    return { destroy: function () { clearTimers(); } };
  }
  divider.model = model;

  KL.registerWidget('b6-cell-division/divider', divider);
})(typeof window !== 'undefined' ? window : globalThis);
