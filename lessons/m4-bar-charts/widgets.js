/* CHỜ ĐỐI CHIẾU SGK
 * m4-bar-charts/widgets.js — Interactive bar-chart builder & scale-comparison predictor (Toán 4).
 * Pure model exported on KL.widgets['m4-bar-charts/build'].model.
 * No fetch, no import, no eval, no network, no file I/O.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TABLES = [
    {
      id: 'paintings',
      step: 2,
      delta: 1,
      max: 12,
      title: { vi: 'Số bức tranh vẽ', en: 'Paintings drawn' },
      unit: { vi: 'bức', en: 'paintings' },
      rows: [
        { label: { vi: 'Tổ 1', en: 'Team 1' }, target: 4, start: 2 },
        { label: { vi: 'Tổ 2', en: 'Team 2' }, target: 7, start: 4 },
        { label: { vi: 'Tổ 3', en: 'Team 3' }, target: 10, start: 8 },
        { label: { vi: 'Tổ 4', en: 'Team 4' }, target: 6, start: 4 }
      ]
    },
    {
      id: 'milk',
      step: 5,
      delta: 5,
      max: 20,
      title: { vi: 'Số hộp sữa giấy', en: 'Milk cartons' },
      unit: { vi: 'hộp', en: 'cartons' },
      rows: [
        { label: { vi: 'Tổ 1', en: 'Team 1' }, target: 10, start: 5 },
        { label: { vi: 'Tổ 2', en: 'Team 2' }, target: 5, start: 15 },
        { label: { vi: 'Tổ 3', en: 'Team 3' }, target: 20, start: 10 },
        { label: { vi: 'Tổ 4', en: 'Team 4' }, target: 15, start: 5 }
      ]
    },
    {
      id: 'paper',
      step: 10,
      delta: 5,
      max: 50,
      title: { vi: 'Số tờ giấy màu', en: 'Coloured sheets' },
      unit: { vi: 'tờ', en: 'sheets' },
      rows: [
        { label: { vi: 'Tổ 1', en: 'Team 1' }, target: 20, start: 10 },
        { label: { vi: 'Tổ 2', en: 'Team 2' }, target: 35, start: 20 },
        { label: { vi: 'Tổ 3', en: 'Team 3' }, target: 50, start: 40 },
        { label: { vi: 'Tổ 4', en: 'Team 4' }, target: 30, start: 20 }
      ]
    },
    {
      id: 'stamps',
      step: 20,
      delta: 10,
      max: 100,
      title: { vi: 'Số tem thư sưu tầm', en: 'Stamps collected' },
      unit: { vi: 'tem', en: 'stamps' },
      rows: [
        { label: { vi: 'Tổ 1', en: 'Team 1' }, target: 40, start: 20 },
        { label: { vi: 'Tổ 2', en: 'Team 2' }, target: 70, start: 50 },
        { label: { vi: 'Tổ 3', en: 'Team 3' }, target: 100, start: 80 },
        { label: { vi: 'Tổ 4', en: 'Team 4' }, target: 60, start: 40 }
      ]
    }
  ];

  var PREDICT_DATA = {
    title: { vi: 'Số bút sáp màu', en: 'Wax crayons' },
    rows: [
      { label: { vi: 'Đỏ', en: 'Red' }, value: 20 },
      { label: { vi: 'Xanh', en: 'Blue' }, value: 40 },
      { label: { vi: 'Vàng', en: 'Yellow' }, value: 30 }
    ],
    leftStep: 5,
    rightStep: 20,
    cells: 9,
    answer: 0,
    options: [
      { vi: 'Cột vạch 5 cao hơn, số bút như nhau', en: 'Step 5 bars are taller, same numbers' },
      { vi: 'Cột vạch 20 cao hơn, số bút như nhau', en: 'Step 20 bars are taller, same numbers' },
      { vi: 'Cột hai hình cao bằng nhau', en: 'Bars are the same height in both' }
    ]
  };

  /** Pure height calculation: px is pixels per 1 step (one tick interval). */
  function height(value, step, px) {
    if (value <= 0 || step <= 0 || px <= 0) return 0;
    return +(value * px / step).toFixed(2);
  }

  /** Returns array of 0-based column indices whose value does not match table.rows[i].target. */
  function check(table, values) {
    var wrong = [];
    for (var i = 0; i < table.rows.length; i++) {
      if (values[i] !== table.rows[i].target) wrong.push(i);
    }
    return wrong;
  }

  var COLORS = ['#0284c7', '#16a34a', '#d97706', '#7c3aed'];

  function makeBiText(x, y, vi, en, opts) {
    var o = opts || {};
    var anchor = o.anchor || 'middle';
    var viSize = o.viSize || 22;
    var enSize = o.enSize || 18;
    var fill = o.fill || '#1e293b';
    var weight = o.weight || '700';
    var gap = o.gap || Math.ceil(viSize * 1.05);
    var g = KL.svg.el('g', { 'class': 'bi-svg' }, [
      KL.svg.el('text', { 'class': 'vi', x: x, y: y, 'text-anchor': anchor, 'font-size': viSize, 'font-weight': weight, fill: fill, text: vi }),
      KL.svg.el('text', { 'class': 'en', x: x, y: y + gap, 'text-anchor': anchor, 'font-size': enSize, 'font-weight': '600', fill: '#475569', text: en })
    ]);
    return g;
  }

  function drawBuilderSvg(table, values) {
    var W = 400, H = 264;
    var rootSvg = KL.svg.create(W, H);
    rootSvg.setAttribute('data-role', 'picture');
    rootSvg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: W, height: H, rx: 14, fill: '#f8fafc' }));

    var axisX = 64, baseY = 200, topY = 34;
    var plotH = baseY - topY; // 166
    var numTicks = Math.round(table.max / table.step);
    var pxPerStep = +(plotH / numTicks).toFixed(4);

    // Gridlines and Y-axis tick labels
    for (var t = 0; t <= numTicks; t++) {
      var val = t * table.step;
      var y = +(baseY - height(val, table.step, pxPerStep)).toFixed(2);
      rootSvg.appendChild(KL.svg.el('line', {
        'class': 'grid-line', x1: axisX, y1: y, x2: 382, y2: y,
        stroke: t === 0 ? '#334155' : '#cbd5e1', 'stroke-width': t === 0 ? 2.5 : 1.5,
        'stroke-dasharray': t === 0 ? '' : '4 4'
      }));
      rootSvg.appendChild(KL.svg.el('text', {
        'class': 'axis-num', x: axisX - 10, y: +(y + 7).toFixed(2),
        'text-anchor': 'end', 'font-size': 21, 'font-weight': '700', fill: '#334155',
        text: String(val)
      }));
    }
    // Y-axis line
    rootSvg.appendChild(KL.svg.el('line', { x1: axisX, y1: topY - 8, x2: axisX, y2: baseY, stroke: '#334155', 'stroke-width': 2.5 }));

    // Bars (equal width, equal spacing)
    var barW = 46, gap = 30, startX = axisX + 24;
    for (var i = 0; i < table.rows.length; i++) {
      var v = values[i];
      var h = height(v, table.step, pxPerStep);
      var bx = startX + i * (barW + gap);
      var by = +(baseY - h).toFixed(2);
      var gBar = KL.svg.el('g', { 'class': 'obj-bar' }, [
        KL.svg.el('rect', {
          'class': 'chart-bar', x: bx, y: by, width: barW, height: h,
          rx: 4, fill: COLORS[i % COLORS.length]
        })
      ]);
      gBar.setAttribute('data-val', String(v));
      gBar.setAttribute('data-col', String(i));
      rootSvg.appendChild(gBar);

      rootSvg.appendChild(makeBiText(bx + barW / 2, baseY + 26, table.rows[i].label.vi, table.rows[i].label.en, {
        viSize: 21, enSize: 18, gap: 22
      }));
    }
    return rootSvg;
  }

  function drawPredictSvg(revealed) {
    var W = 400, H = 250;
    var rootSvg = KL.svg.create(W, H);
    rootSvg.setAttribute('data-role', 'picture');
    rootSvg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: W, height: H, rx: 14, fill: '#f8fafc' }));

    if (!revealed) {
      rootSvg.appendChild(KL.svg.el('rect', { x: 18, y: 20, width: 174, height: 210, rx: 12, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2 }));
      rootSvg.appendChild(KL.svg.el('rect', { x: 208, y: 20, width: 174, height: 210, rx: 12, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2 }));
      rootSvg.appendChild(makeBiText(105, 84, 'Vạch chia 5', 'Step 5', { viSize: 23, enSize: 18, fill: '#0369a1', gap: 26 }));
      rootSvg.appendChild(KL.svg.el('text', { x: 105, y: 172, 'text-anchor': 'middle', 'font-size': 42, 'font-weight': '800', fill: '#0284c7', text: '?' }));
      rootSvg.appendChild(makeBiText(295, 84, 'Vạch chia 20', 'Step 20', { viSize: 23, enSize: 18, fill: '#b45309', gap: 26 }));
      rootSvg.appendChild(KL.svg.el('text', { x: 295, y: 172, 'text-anchor': 'middle', 'font-size': 42, 'font-weight': '800', fill: '#d97706', text: '?' }));
      return rootSvg;
    }

    // Same squared paper on both sides: one tick is one square of the same height
    var cell = 14, baseY = 188, n = PREDICT_DATA.cells, colors = ['#dc2626', '#2563eb', '#eab308'];
    [{ ox: 50, step: PREDICT_DATA.leftStep, color: '#0369a1' }, { ox: 252, step: PREDICT_DATA.rightStep, color: '#b45309' }].forEach(function (ch) {
      rootSvg.appendChild(makeBiText(ch.ox + 66, 24, 'Vạch ' + ch.step, 'Step ' + ch.step, { viSize: 21, enSize: 18, fill: ch.color, gap: 20 }));
      for (var k = 0; k <= n; k++) {
        var y = baseY - k * cell;
        rootSvg.appendChild(KL.svg.el('line', { x1: ch.ox, y1: y, x2: ch.ox + 134, y2: y, stroke: k === 0 ? '#334155' : '#cbd5e1', 'stroke-width': k === 0 ? 2 : 1.2 }));
        if (k % 3 === 0) rootSvg.appendChild(KL.svg.el('text', { x: ch.ox - 6, y: y + 7, 'text-anchor': 'end', 'font-size': 20, 'font-weight': '700', fill: '#334155', text: String(k * ch.step) }));
      }
      rootSvg.appendChild(KL.svg.el('line', { x1: ch.ox, y1: baseY - n * cell, x2: ch.ox, y2: baseY, stroke: '#334155', 'stroke-width': 2 }));
      PREDICT_DATA.rows.forEach(function (r, idx) {
        var bh = height(r.value, ch.step, cell);
        rootSvg.appendChild(KL.svg.el('rect', { 'class': 'pred-bar', x: ch.ox + 12 + idx * 42, y: +(baseY - bh).toFixed(2), width: 28, height: bh, fill: colors[idx] }));
      });
      rootSvg.appendChild(makeBiText(ch.ox + 66, baseY + 24, 'Đỏ, xanh, vàng', 'Red, blue, yellow', { viSize: 20, enSize: 18, gap: 21 }));
    });
    return rootSvg;
  }

  function biSpan(doc, vi, en) {
    var wrap = doc.createElement('span'); wrap.className = 'bi';
    var sVi = doc.createElement('span'); sVi.className = 'vi'; sVi.textContent = vi;
    var sEn = doc.createElement('span'); sEn.className = 'en'; sEn.textContent = en;
    wrap.appendChild(sVi); wrap.appendChild(sEn);
    return wrap;
  }

  function makeBtn(doc, role, vi, en, onClick, style) {
    var b = doc.createElement('button');
    b.setAttribute('type', 'button');
    b.setAttribute('data-role', role);
    b.style.minHeight = '44px';
    b.style.padding = '8px 12px';
    b.style.borderRadius = '10px';
    b.style.cursor = 'pointer';
    b.style.fontWeight = '700';
    if (style) {
      Object.keys(style).forEach(function (k) { b.style[k] = style[k]; });
    }
    var sp = vi === en ? doc.createElement('span') : biSpan(doc, vi, en);
    if (vi === en) { sp.textContent = vi; sp.style.fontSize = '24px'; }
    if (style && style.color && vi !== en) {
      sp.children[0].style.color = style.color;
      sp.children[1].style.color = style.color;
    }
    b.appendChild(sp);
    b.addEventListener('click', onClick);
    return b;
  }

  function widget(rootEl, api) {
    var doc = rootEl.ownerDocument || root.document;
    var mode = 'build'; // 'build' | 'predict'
    var tableIdx = 0;
    var values = TABLES[0].rows.map(function (r) { return r.start; });
    var predGuessed = false;
    var predPick = -1;
    var doneSet = {};
    var predMsg = { vi: 'Con đoán trước rồi hai biểu đồ sẽ hiện ra.', en: 'Guess first, then both charts will appear.' };
    function buildHint(tb) {
      return {
        vi: 'Mỗi vạch là ' + tb.step + ' ' + tb.unit.vi + '. Mỗi lần bấm, cột đổi ' + tb.delta + ' ' + tb.unit.vi + '.',
        en: 'Each tick is ' + tb.step + ' ' + tb.unit.en + '. Each press changes the bar by ' + tb.delta + '.'
      };
    }
    var statusMsg = buildHint(TABLES[0]);

    function markDone(id) {
      if (!doneSet[id]) {
        doneSet[id] = true;
        if (api && api.done) api.done(id);
      }
    }

    function render() {
      rootEl.innerHTML = '';
      var wrap = doc.createElement('div');
      wrap.className = 'wk-box';

      // Top mode & table selector
      var tabs = doc.createElement('div');
      tabs.className = 'wk-seg';
      tabs.setAttribute('data-role', 'tabs');
      tabs.style.display = 'flex';
      tabs.style.flexWrap = 'wrap';
      tabs.style.gap = '8px';
      tabs.style.marginBottom = '10px';

      TABLES.forEach(function (tb, idx) {
        var active = mode === 'build' && tableIdx === idx;
        var b = makeBtn(doc, 'tab-' + tb.id, 'Vạch ' + tb.step, 'Step ' + tb.step, function () {
          mode = 'build';
          tableIdx = idx;
          values = tb.rows.map(function (r) { return r.start; });
          statusMsg = buildHint(tb);
          render();
        }, {
          background: active ? '#0369a1' : '#e2e8f0',
          color: active ? '#ffffff' : '#0f172a',
          border: 'none'
        });
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        tabs.appendChild(b);
      });

      var predActive = mode === 'predict';
      var predTab = makeBtn(doc, 'tab-predict', 'Đoán trước', 'Predict', function () {
        mode = 'predict';
        render();
      }, {
        background: predActive ? '#b45309' : '#fef3c7',
        color: predActive ? '#ffffff' : '#78350f',
        border: '1px solid #f59e0b'
      });
      predTab.setAttribute('aria-pressed', predActive ? 'true' : 'false');
      tabs.appendChild(predTab);
      wrap.appendChild(tabs);

      if (mode === 'build') {
        var tb = TABLES[tableIdx];
        // Data table summary strip
        var info = doc.createElement('div');
        info.setAttribute('data-role', 'target-table');
        info.style.padding = '8px 10px';
        info.style.background = '#f1f5f9';
        info.style.borderRadius = '8px';
        info.style.marginBottom = '8px';
        info.style.fontWeight = '700';
        var viList = tb.rows.map(function (r) { return r.label.vi + ': ' + r.target; }).join(' · ');
        var enList = tb.rows.map(function (r) { return r.label.en + ': ' + r.target; }).join(' · ');
        info.appendChild(biSpan(doc, tb.title.vi + ' — ' + viList, tb.title.en + ' — ' + enList));
        wrap.appendChild(info);

        // SVG
        wrap.appendChild(drawBuilderSvg(tb, values));

        // + / - controls per column
        var ctrl = doc.createElement('div');
        ctrl.setAttribute('data-role', 'bar-controls');
        ctrl.style.display = 'flex';
        ctrl.style.flexWrap = 'wrap';
        ctrl.style.gap = '8px';
        ctrl.style.marginTop = '10px';

        tb.rows.forEach(function (r, idx) {
          var colBox = doc.createElement('div');
          colBox.style.display = 'flex';
          colBox.style.alignItems = 'center';
          colBox.style.gap = '4px';
          colBox.style.background = '#f8fafc';
          colBox.style.padding = '4px 6px';
          colBox.style.borderRadius = '8px';
          colBox.style.border = '1px solid #cbd5e1';

          var minus = makeBtn(doc, 'minus-' + idx, '−', '−', function () {
            if (values[idx] - tb.delta < 0) {
              statusMsg = { vi: 'Cột ' + r.label.vi + ' đã ở 0, không hạ thấp hơn được.', en: r.label.en + ' is already at 0.' };
            } else {
              values[idx] -= tb.delta;
              statusMsg = buildHint(tb);
            }
            render();
          }, { background: '#e2e8f0', color: '#0f172a', border: 'none', minWidth: '44px' });

          var lbl = doc.createElement('span');
          lbl.setAttribute('data-role', 'val-' + idx);
          lbl.style.fontWeight = '700';
          lbl.style.padding = '0 4px';
          lbl.appendChild(biSpan(doc, r.label.vi, r.label.en));

          var plus = makeBtn(doc, 'plus-' + idx, '+', '+', function () {
            if (values[idx] + tb.delta > tb.max) {
              statusMsg = { vi: 'Cột ' + r.label.vi + ' đã chạm đỉnh trục (' + tb.max + ').', en: r.label.en + ' reached the top (' + tb.max + ').' };
            } else {
              values[idx] += tb.delta;
              statusMsg = buildHint(tb);
            }
            render();
          }, { background: '#e2e8f0', color: '#0f172a', border: 'none', minWidth: '44px' });

          colBox.appendChild(minus);
          colBox.appendChild(lbl);
          colBox.appendChild(plus);
          ctrl.appendChild(colBox);
        });
        wrap.appendChild(ctrl);

        // Check button
        var actRow = doc.createElement('div');
        actRow.style.marginTop = '10px';
        var chk = makeBtn(doc, 'check-btn', 'Kiểm tra', 'Check', function () {
          var wrong = check(tb, values);
          if (wrong.length === 0) {
            statusMsg = tb.step === 5
              ? { vi: 'Khớp cả 4 cột rồi! Cột cao 4 vạch là 20 hộp, không phải 4 hộp.', en: 'All 4 bars match! A bar 4 ticks high means 20 cartons, not 4.' }
              : { vi: 'Khớp cả 4 cột rồi! Đỉnh cột ở chính giữa hai vạch thì đọc số ở chính giữa.', en: 'All 4 bars match! A top halfway between two ticks shows the number halfway.' };
            if (tb.step === 2 || tb.step === 5) markDone('t-build-small');
            if (tb.step === 10 || tb.step === 20) markDone('t-build-large');
          } else {
            var namesVi = wrong.map(function (i) { return tb.rows[i].label.vi; }).join(', ');
            var namesEn = wrong.map(function (i) { return tb.rows[i].label.en; }).join(', ');
            statusMsg = {
              vi: 'Chưa khớp ở ' + namesVi + '. Con gióng đỉnh cột sang trục số rồi so với bảng.',
              en: 'Not matching at ' + namesEn + '. Trace the bar top across to the axis and compare with the table.'
            };
          }
          render();
        }, { background: '#15803d', color: '#ffffff', border: 'none' });
        actRow.appendChild(chk);
        wrap.appendChild(actRow);
      } else {
        // Predict mode
        var pInfo = doc.createElement('div');
        pInfo.style.padding = '8px 10px';
        pInfo.style.background = '#fffbeb';
        pInfo.style.borderRadius = '8px';
        pInfo.style.marginBottom = '8px';
        pInfo.style.fontWeight = '700';
        pInfo.appendChild(biSpan(doc,
          'Bút sáp: Đỏ 20 · Xanh 40 · Vàng 30. Vẽ bảng này hai lần trên giấy ô li: một hình mỗi ô là 5 bút, một hình mỗi ô là 20 bút. Hai hình sẽ thế nào?',
          'Crayons: Red 20 · Blue 40 · Yellow 30. Draw this table twice on squared paper: one square is 5 crayons in one chart and 20 in the other. How will the charts look?'));
        wrap.appendChild(pInfo);

        wrap.appendChild(drawPredictSvg(predGuessed));

        var pBtns = doc.createElement('div');
        pBtns.setAttribute('data-role', 'pred-choices');
        pBtns.style.display = 'flex';
        pBtns.style.flexDirection = 'column';
        pBtns.style.gap = '8px';
        pBtns.style.marginTop = '10px';

        PREDICT_DATA.options.forEach(function (opt, idx) {
          var picked = predPick === idx;
          var b = makeBtn(doc, 'pred-' + idx, opt.vi, opt.en, function () {
            if (predGuessed) return;
            predGuessed = true;
            predPick = idx;
            if (idx === PREDICT_DATA.answer) {
              predMsg = {
                vi: 'Đúng rồi! 40 bút cần 8 ô ở hình vạch 5, nhưng chỉ cần 2 ô ở hình vạch 20.',
                en: 'Right! 40 crayons need 8 squares at step 5, but only 2 squares at step 20.'
              };
            } else {
              predMsg = {
                vi: 'Khác với con đoán rồi. Con đếm ô của cột xanh: 8 ô ở hình trái, 2 ô ở hình phải, mà đều là 40 bút.',
                en: 'Not what you guessed. Count the squares of the blue bar: 8 on the left, 2 on the right, yet both are 40 crayons.'
              };
            }
            markDone('t-predict');
            render();
          }, {
            background: picked ? (idx === PREDICT_DATA.answer ? '#15803d' : '#dc2626') : '#e2e8f0',
            color: picked ? '#ffffff' : '#0f172a',
            border: 'none',
            textAlign: 'left'
          });
          if (predGuessed) b.setAttribute('aria-disabled', 'true');
          pBtns.appendChild(b);
        });
        wrap.appendChild(pBtns);
      }

      var msgEl = doc.createElement('div');
      msgEl.setAttribute('data-role', 'msg');
      msgEl.style.marginTop = '10px';
      msgEl.style.padding = '8px 10px';
      msgEl.style.background = '#f8fafc';
      msgEl.style.borderRadius = '8px';
      msgEl.style.border = '1px solid #cbd5e1';
      var msg = mode === 'predict' ? predMsg : statusMsg;
      msgEl.appendChild(biSpan(doc, msg.vi, msg.en));
      wrap.appendChild(msgEl);

      rootEl.appendChild(wrap);
    }

    render();
  }

  widget.model = {
    TABLES: TABLES,
    PREDICT_DATA: PREDICT_DATA,
    height: height,
    check: check,
    drawBuilderSvg: drawBuilderSvg,
    drawPredictSvg: drawPredictSvg
  };

  KL.registerWidget('m4-bar-charts/build', widget);
})(typeof window !== 'undefined' ? window : globalThis);
