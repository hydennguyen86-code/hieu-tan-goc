/* [Sonnet-B] m3-mul-div widgets: "share-lab" = array view (multiply, turn the array) + share view (divide round by round, remainder).
 * Pure model is exposed as KL.widgets['m3-mul-div/share-lab'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    MAX_TOTAL: 30,
    DIVISORS: [2, 3, 4, 5, 6],
    MAX_SIDE: 8,
    /** a : b -> quotient and remainder (a >= 0, b >= 1). */
    divide: function (a, b) { var q = Math.floor(a / b); return { q: q, r: a - q * b }; },
    /** State after k rounds. One round = one more candy for every plate (plates) or one more full bag (bags). */
    state: function (a, b, k) {
      var d = model.divide(a, b);
      k = Math.max(0, Math.min(k, d.q));
      var left = a - k * b;
      return { k: k, q: d.q, r: d.r, given: k * b, left: left, canRound: left >= b, finished: left < b };
    },
    /** What to draw: how many containers and how many candies in each. */
    layout: function (mode, a, b, k) {
      var s = model.state(a, b, k);
      return mode === 'bags' ? { containers: s.k, each: b, left: s.left } : { containers: b, each: s.k, left: s.left };
    },
    /** rows x cols array of dots. Turning it swaps rows and columns; the number of dots never changes. */
    array: function (rows, cols) { return { rows: rows, cols: cols, total: rows * cols, turned: { rows: cols, cols: rows, total: cols * rows } }; }
  };

  function shareLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { view: 'array', rows: 3, cols: 4, total: 12, divisor: 3, mode: 'plates', k: 0 };
    KL.ui.addStyle('m3-mul-div', '.md-lab .wk-btn.md-big{min-height:48px;font-size:1rem;padding:.4rem 1rem}.md-lab .wk-range{min-width:140px}.md-pane[hidden]{display:none}.md-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}');

    var root0 = h('div.md-lab');
    host.appendChild(root0);

    /* ---------- view switch ---------- */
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
    function range(label, role, min, max, get, set) {
      var input = h('input.wk-range', { type: 'range', min: min, max: max, step: 1, value: get(), 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      var out = h('span.wk-value', { 'data-role': role + '-out' }, String(get()));
      input.addEventListener('input', function () { set(parseInt(input.value, 10)); out.textContent = String(get()); });
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), h('div', { style: 'display:flex;gap:.5rem;align-items:center' }, [input, out])]), input: input, out: out };
    }

    var viewSeg = seg({ vi: 'Chọn cách xem', en: 'View' }, [
      { value: 'array', label: { vi: 'Hàng và cột (nhân)', en: 'Rows and columns (multiply)' } },
      { value: 'divide', label: { vi: 'Chia kẹo', en: 'Share candies' } }
    ], function () { return st.view; }, function (v) { st.view = v; showView(); }, 'view');
    root0.appendChild(h('div.wk-controls', null, [viewSeg]));

    /* ---------- ARRAY pane ---------- */
    var arrPane = h('div.md-pane');
    var arrSvg = S.create(640, 312, { alt: { vi: 'Các chấm tròn xếp thành hàng và cột', en: 'Dots arranged in rows and columns' } });
    var arrOut = h('div.wk-readout', { 'data-role': 'array-out' });
    var arrMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'array-msg' });
    var rowsR = range({ vi: 'Số hàng', en: 'Rows' }, 'rows', 1, model.MAX_SIDE, function () { return st.rows; }, function (v) { st.rows = v; drawArray(); });
    var colsR = range({ vi: 'Số chấm mỗi hàng', en: 'Dots in each row' }, 'cols', 1, model.MAX_SIDE, function () { return st.cols; }, function (v) { st.cols = v; drawArray(); });
    var rotateBtn = h('button.wk-btn.md-big', { type: 'button', 'data-role': 'rotate', onclick: function () {
      var r = st.rows; st.rows = st.cols; st.cols = r;
      rowsR.input.value = st.rows; colsR.input.value = st.cols; rowsR.out.textContent = String(st.rows); colsR.out.textContent = String(st.cols);
      drawArray();
      if (st.rows !== st.cols) { turned = true; ctx.done('array'); }
    } }, bi({ vi: 'Xoay mảng', en: 'Turn the array' }));
    var turned = false;
    arrPane.appendChild(arrSvg);
    arrPane.appendChild(h('div.md-row', null, [rowsR.node, colsR.node, h('div.wk-group', null, [h('span.wk-label', null, '\u00a0'), rotateBtn])]));
    arrPane.appendChild(arrOut);
    arrPane.appendChild(arrMsg);

    function drawArray() {
      var a = model.array(st.rows, st.cols), cell = 32, r = 11;
      var w = a.cols * cell, hh = a.rows * cell, x0 = 40, y0 = 20;
      S.clear(arrSvg);
      arrSvg.appendChild(el('rect', { x: x0 - 12, y: y0 - 10, width: w + 24, height: hh + 20, rx: 14, fill: '#f5f3ff', stroke: C.purple, 'stroke-width': 3 }));
      for (var i = 0; i < a.rows; i++) {
        var rowCol = i % 2 ? '#a78bfa' : '#7c3aed';
        for (var j = 0; j < a.cols; j++) arrSvg.appendChild(el('circle', { cx: x0 + j * cell + cell / 2, cy: y0 + i * cell + cell / 2, r: r, fill: rowCol, stroke: '#4c1d95', 'stroke-width': 2 }));
      }
      var tx = 480;   // right of the widest array (8 columns); size-30 words, so the sentence takes two lines
      arrSvg.appendChild(S.biText(tx, 38, { vi: a.rows + ' hàng,', en: a.rows + ' rows,' }, { size: 30, weight: 800, fill: C.ink }));
      arrSvg.appendChild(S.biText(tx, 116, { vi: 'mỗi hàng ' + a.cols + ' chấm', en: a.cols + ' dots in each' }, { size: 30, weight: 800, fill: C.ink }));
      arrSvg.appendChild(S.biText(tx, 206, { vi: a.cols + ' × ' + a.rows + ' = ' + a.total, en: a.cols + ' × ' + a.rows + ' = ' + a.total }, { size: 48, weight: 800, fill: C.purple }));
      arrSvg.appendChild(S.biText(tx, 272, { vi: 'Xoay: ' + a.rows + ' × ' + a.cols + ' = ' + a.total, en: 'Turned: ' + a.rows + ' × ' + a.cols + ' = ' + a.total }, { size: 30, weight: 700, fill: C.muted }));
      KL.ui.clear(arrOut);
      arrOut.appendChild(bi({ vi: 'Tất cả: ' + a.total + ' chấm', en: 'In all: ' + a.total + ' dots' }, 'span', 'wk-value'));
      KL.ui.clear(arrMsg).appendChild(bi(turned
        ? { vi: 'Xoay mảng thì số hàng và số chấm mỗi hàng đổi chỗ, nhưng tổng số chấm vẫn là ' + a.total + '. Vì thế ' + a.cols + ' × ' + a.rows + ' = ' + a.rows + ' × ' + a.cols + '.', en: 'Turning the array swaps the rows and the dots per row, but the total is still ' + a.total + '. So ' + a.cols + ' × ' + a.rows + ' = ' + a.rows + ' × ' + a.cols + '.' }
        : { vi: 'Đây là ' + a.rows + ' nhóm bằng nhau, mỗi nhóm ' + a.cols + ' chấm. Bấm “Xoay mảng” và nhìn kỹ.', en: 'This is ' + a.rows + ' equal groups of ' + a.cols + ' dots. Press “Turn the array” and look closely.' }));
    }

    /* ---------- DIVIDE pane ---------- */
    var divPane = h('div.md-pane');
    var divSvg = S.create(640, 330, { alt: { vi: 'Chia kẹo vào đĩa hoặc vào túi, phần còn lại nằm trong khay', en: 'Candies shared onto plates or into bags, the rest stays in the tray' } });
    var divOut = h('div.wk-readout', { 'data-role': 'div-out' });
    var divMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var totalR = range({ vi: 'Số kẹo', en: 'Candies' }, 'total', 2, model.MAX_TOTAL, function () { return st.total; }, function (v) { st.total = v; st.k = 0; drawDivide(); });
    var divSeg = seg({ vi: 'Số đĩa (hoặc kẹo mỗi túi)', en: 'Plates (or candies per bag)' }, model.DIVISORS.map(function (d) { return { value: d, label: String(d) }; }),
      function () { return st.divisor; }, function (v) { st.divisor = v; st.k = 0; drawDivide(); }, 'divisor');
    var meaningSeg = seg({ vi: 'Cách chia', en: 'How to share' }, [
      { value: 'plates', label: { vi: 'Chia đều vào đĩa', en: 'Equal shares on plates' } },
      { value: 'bags', label: { vi: 'Chia theo túi', en: 'Fill bags' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; st.k = 0; drawDivide(); }, 'meaning');
    var roundBtn = h('button.wk-btn.md-big', { type: 'button', 'data-role': 'round', onclick: function () { stepRound(1); } }, bi({ vi: 'Chia một vòng', en: 'One round' }));
    var allBtn = h('button.wk-btn.md-big', { type: 'button', 'data-role': 'all', onclick: function () { stepRound(999); } }, bi({ vi: 'Chia đến hết', en: 'Share all' }));
    var resetBtn = h('button.wk-btn.md-big', { type: 'button', 'data-role': 'reset', onclick: function () { st.k = 0; drawDivide(); } }, bi({ vi: 'Làm lại', en: 'Reset' }));
    divPane.appendChild(divSvg);
    divPane.appendChild(h('div.md-row', null, [totalR.node, divSeg, meaningSeg]));
    divPane.appendChild(h('div.md-row', null, [roundBtn, allBtn, resetBtn]));
    divPane.appendChild(divOut);
    divPane.appendChild(divMsg);

    function stepRound(n) {
      var s = model.state(st.total, st.divisor, st.k);
      if (!s.canRound) return;
      st.k = model.state(st.total, st.divisor, st.k + n).k;
      drawDivide();
      var f = model.state(st.total, st.divisor, st.k);
      if (f.finished && f.q >= 1) {
        if (st.mode === 'plates' && f.r === 0) ctx.done('share');
        if (st.mode === 'bags') ctx.done('bags');
        if (f.r > 0) ctx.done('remainder');
      }
    }

    function candy(parent, x, y, left) {
      parent.appendChild(el('circle', { cx: x, cy: y, r: 7.5, fill: left ? '#fecaca' : '#f472b6', stroke: left ? '#dc2626' : '#9d174d', 'stroke-width': left ? 3 : 2 }));
      parent.appendChild(el('path', { d: 'M' + (x - 3) + ',' + (y - 2) + ' Q' + x + ',' + (y - 5) + ' ' + (x + 3) + ',' + (y - 2), fill: 'none', stroke: '#fff', 'stroke-width': 1.5, 'stroke-linecap': 'round' }));
    }

    function drawDivide() {
      var a = st.total, b = st.divisor, s = model.state(a, b, st.k), lay = model.layout(st.mode, a, b, st.k);
      S.clear(divSvg);
      // containers
      var n = lay.containers, perRow, cw, ch, x0;
      if (st.mode === 'plates') { perRow = n; cw = 100; ch = 112; } else { perRow = 8; cw = 78; ch = 62; }
      var cols = Math.min(Math.max(n, 1), perRow);
      x0 = (640 - cols * cw) / 2;
      for (var c = 0; c < n; c++) {
        var cx = x0 + (c % perRow) * cw, cy = 10 + Math.floor(c / perRow) * (ch + 6);
        var isPlate = st.mode === 'plates';
        divSvg.appendChild(el('rect', { x: cx + 4, y: cy, width: cw - 8, height: ch, rx: isPlate ? 40 : 12, fill: isPlate ? '#ffffff' : '#fde68a', stroke: isPlate ? '#64748b' : '#b45309', 'stroke-width': 3 }));
        var cc = isPlate ? 5 : 3, gx = cx + cw / 2 - (Math.min(lay.each, cc) - 1) * 9;
        for (var m = 0; m < lay.each; m++) candy(divSvg, gx + (m % cc) * 18, cy + 22 + Math.floor(m / cc) * 18, false);
      }
      if (st.mode === 'bags' && n === 0) divSvg.appendChild(S.biText(320, 70, { vi: 'Chưa có túi nào', en: 'No bags yet' }, { size: 30, fill: C.muted, weight: 700 }));
      // tray with candies not shared yet
      var ty = 196;
      divSvg.appendChild(el('rect', { x: 20, y: ty, width: 600, height: 124, rx: 16, fill: '#f8fafc', stroke: s.finished && s.r > 0 && s.k >= 1 ? C.red : '#94a3b8', 'stroke-width': 3, 'stroke-dasharray': '8 6' }));
      var flagLeft = s.finished && s.r > 0 && s.k >= 1;
      divSvg.appendChild(S.biText(34, ty + 28, flagLeft ? { vi: 'Còn dư, không chia thêm được:', en: 'Left over, cannot share again:' } : { vi: 'Kẹo chưa chia', en: 'Candies not shared yet' }, { size: 30, anchor: 'start', fill: flagLeft ? C.red : C.muted, weight: 800 }));
      for (var t = 0; t < s.left; t++) candy(divSvg, 46 + (t % 15) * 38, ty + 76 + Math.floor(t / 15) * 30, flagLeft);

      // readouts
      KL.ui.clear(divOut);
      var eq = a + ' : ' + b + ' = ' + s.q + (s.r ? ' (dư ' + s.r + ')' : '');
      var eqEn = a + ' ÷ ' + b + ' = ' + s.q + (s.r ? ' remainder ' + s.r : '');
      divOut.appendChild(bi({ vi: 'Đã chia ' + s.k + ' vòng', en: 'Rounds done: ' + s.k }, 'span', 'wk-value'));
      divOut.appendChild(bi({ vi: 'Còn lại: ' + s.left, en: 'Left: ' + s.left }, 'span', 'wk-value'));
      if (s.finished) {
        divOut.appendChild(bi({ vi: eq, en: eqEn }, 'span', 'wk-value'));
        divOut.appendChild(bi({ vi: s.q + ' × ' + b + (s.r ? ' + ' + s.r : '') + ' = ' + a, en: s.q + ' × ' + b + (s.r ? ' + ' + s.r : '') + ' = ' + a }, 'span', 'wk-value'));
      }
      // message
      var per = st.mode === 'plates' ? { vi: 'mỗi đĩa nhận thêm 1 cái', en: 'each plate gets 1 more' } : { vi: 'xếp đầy thêm một túi ' + b + ' cái', en: 'fill one more bag of ' + b };
      var msg;
      if (s.q === 0) msg = { vi: 'Chỉ có ' + a + ' cái mà một vòng cần ' + b + ' cái. Chưa chia nổi một vòng nào, cả ' + a + ' cái đều là số dư.', en: 'Only ' + a + ' candies, but one round needs ' + b + '. We cannot finish even one round, so all ' + a + ' are left over.' };
      else if (s.k === 0) msg = { vi: 'Bấm “Chia một vòng”: ' + per.vi + '.', en: 'Press “One round”: ' + per.en + '.' };
      else if (s.canRound) msg = { vi: 'Còn ' + s.left + ' cái. ' + s.left + ' không bé hơn ' + b + ', nên chia thêm được một vòng nữa.', en: s.left + ' left. ' + s.left + ' is not less than ' + b + ', so we can share one more round.' };
      else if (s.r === 0) msg = { vi: 'Chia hết! ' + a + ' : ' + b + ' = ' + s.q + ', không còn cái nào.', en: 'Shared out exactly! ' + a + ' ÷ ' + b + ' = ' + s.q + ', nothing left.' };
      else msg = { vi: 'Còn ' + s.r + ' cái. ' + s.r + ' bé hơn ' + b + ' nên không đủ cho một vòng nữa. Vậy số dư là ' + s.r + '.', en: s.r + ' left. ' + s.r + ' is less than ' + b + ', not enough for another round. That is the remainder: ' + s.r + '.' };
      KL.ui.clear(divMsg).appendChild(bi(msg));
      roundBtn.disabled = !s.canRound; allBtn.disabled = !s.canRound;
      roundBtn.setAttribute('aria-disabled', s.canRound ? 'false' : 'true');
    }

    root0.appendChild(arrPane);
    root0.appendChild(divPane);
    function showView() { arrPane.hidden = st.view !== 'array'; divPane.hidden = st.view !== 'divide'; if (st.view === 'array') drawArray(); else drawDivide(); }
    showView();
    return { destroy: function () {} };
  }
  shareLab.model = model;

  KL.registerWidget('m3-mul-div/share-lab', shareLab);
})(typeof window !== 'undefined' ? window : globalThis);
