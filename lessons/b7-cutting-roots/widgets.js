/* b7-cutting-roots/cutting-trays - Interactive stem-cutting rooting percentage bar chart.
 * Assumed illustrative data: 4 trays of 20 water-spinach cuttings after 10 days.
 * Rule 19, 20, 21 safe: lowercase onclick, ctx.done, array children in h(), class: not className:,
 * SVG font-size >= 18 in viewBox 380x220, decimal comma in VI.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TRAYS = [
    { id: 'T1', label: { vi: 'Khay 1: 2 lá, đất ẩm', en: 'Tray 1: 2 leaves, moist' }, short: 'K1', rooted: 17, total: 20, color: '#15803d',
      note: { vi: 'Lá vừa đủ quang hợp, ít mất nước, đất ẩm thoáng → ra rễ cao nhất.', en: 'Balanced photosynthesis and low water loss in moist soil → highest rooting.' } },
    { id: 'T2', label: { vi: 'Khay 2: 0 lá, đất ẩm', en: 'Tray 2: 0 leaves, moist' }, short: 'K2', rooted: 11, total: 20, color: '#1d4ed8',
      note: { vi: 'Ít mất nước nhưng không có lá quang hợp tạo thêm chất nuôi rễ.', en: 'Low water loss, but no leaves to photosynthesise food for roots.' } },
    { id: 'T3', label: { vi: 'Khay 3: 8 lá, đất ẩm', en: 'Tray 3: 8 leaves, moist' }, short: 'K3', rooted: 7, total: 20, color: '#c2410c',
      note: { vi: 'Quá nhiều lá làm cành thoát hơi nước nhanh khi chưa có rễ hút nước.', en: 'Too many leaves lose water rapidly before roots form.' } },
    { id: 'T4', label: { vi: 'Khay 4: 2 lá, đất khô', en: 'Tray 4: 2 leaves, dry' }, short: 'K4', rooted: 2, total: 20, color: '#dc2626',
      note: { vi: 'Đất khô thiếu nước khiến hầu hết cành héo trước khi kịp ra rễ.', en: 'Dry soil lacks moisture, so most cuttings wilt before rooting.' } }
  ];

  function rootedPct(rooted, total) {
    var t = Number(total);
    if (!(t > 0)) return 0;
    return Math.round((Number(rooted) / t) * 1000) / 10;
  }

  function bestTray(trays) {
    var list = trays || TRAYS;
    var best = null, bestVal = -1;
    list.forEach(function (tr) {
      var p = rootedPct(tr.rooted, tr.total);
      if (p > bestVal) { bestVal = p; best = tr; }
    });
    return best;
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'pct') {
      return Math.abs(Number(answer) - rootedPct(task.rooted, task.total)) < 0.01;
    }
    if (task.kind === 'best') {
      var b = bestTray(task.trays);
      return Boolean(b && b.id === answer);
    }
    return false;
  }

  var model = {
    TRAYS: TRAYS,
    rootedPct: rootedPct,
    bestTray: bestTray,
    check: check
  };

  function widget(host, ctx) {
    var ui = KL.ui;
    var S = KL.svg;
    ui.addStyle('b7cr-style',
      '.b7cr-box{display:grid;gap:12px}.b7cr-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.b7cr-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.b7cr-btn.on{background:#15803d;color:#fff;border-color:#15803d}' +
      '.b7cr-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.b7cr-ok{color:#15803d;font-weight:700}.b7cr-no{color:#dc2626;font-weight:700}');

    var selected = 'T1', pctSolved = false;
    var rootEl = ui.h('div', { class: 'b7cr-box' });

    var trayRow = ui.h('div', { class: 'b7cr-row' });
    var trayBtns = [];
    TRAYS.forEach(function (tr) {
      var b = ui.h('button', {
        class: 'b7cr-btn', type: 'button', 'data-tray': tr.id,
        onclick: function () {
          selected = tr.id;
          if (tr.id === 'T1') ctx.done('inspect-t1');
          if (tr.id === 'T3') ctx.done('inspect-t3');
          render();
        }
      }, [ui.bi(tr.label)]);
      trayBtns.push({ id: tr.id, el: b });
      trayRow.appendChild(b);
    });

    var svgHost = ui.h('div');
    var readout = ui.h('div', { class: 'b7cr-card' });

    /* Task 3: Pct of Tray 2 (11/20 = 55%) */
    var q1Row = ui.h('div', { class: 'b7cr-row' });
    var q1Msg = ui.h('div');
    [55, 11, 45].forEach(function (val) {
      var b = ui.h('button', {
        class: 'b7cr-btn', type: 'button', 'data-q1': String(val),
        onclick: function () {
          var ok = check({ kind: 'pct', rooted: 11, total: 20 }, val);
          ui.clear(q1Msg);
          if (ok) {
            pctSolved = true;
            ctx.done('check-pct');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! (11 : 20) × 100% = 55%.', en: 'Right! (11 ÷ 20) × 100% = 55%.' }, 'span', 'b7cr-ok'));
            render();
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Lấy số cành ra rễ (11) chia tổng số cành (20) rồi nhân 100%.', en: 'Divide rooted (11) by total (20) and multiply by 100%.' }, 'span', 'b7cr-no'));
          }
        }
      }, [val + '%']);
      q1Row.appendChild(b);
    });

    /* Task 4: Compare uneven sample sizes: A 14/20 vs B 24/40 */
    var q2Row = ui.h('div', { class: 'b7cr-row' });
    var q2Msg = ui.h('div');
    var uneven = [{ id: 'A', rooted: 14, total: 20 }, { id: 'B', rooted: 24, total: 40 }];
    [
      ['A', { vi: 'Tổ A (14/20)', en: 'Group A (14/20)' }],
      ['B', { vi: 'Tổ B (24/40)', en: 'Group B (24/40)' }]
    ].forEach(function (it) {
      var b = ui.h('button', {
        class: 'b7cr-btn', type: 'button', 'data-q2': it[0],
        onclick: function () {
          var ok = check({ kind: 'best', trays: uneven }, it[0]);
          ui.clear(q2Msg);
          if (ok) {
            ctx.done('check-uneven');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! So tỉ lệ phần trăm: 70% > 60%, dù 14 < 24.', en: 'Exact! Compare percentages: 70% > 60% even though 14 < 24.' }, 'span', 'b7cr-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: 'Không so số cành thô khi tổng số cành khác nhau (20 vs 40).', en: 'Do not compare raw counts when totals differ (20 vs 40).' }, 'span', 'b7cr-no'));
          }
        }
      }, [ui.bi(it[1])]);
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn khay giâm cành (20 cành/khay, số liệu giả sử):', en: '1. Pick a cutting tray (20 cuttings/tray, assumed data):' }, 'div'));
    rootEl.appendChild(trayRow);
    rootEl.appendChild(svgHost);
    rootEl.appendChild(readout);
    rootEl.appendChild(ui.bi({ vi: '2. Khay 2 có 11/20 cành ra rễ. Tỉ lệ phần trăm là bao nhiêu?', en: '2. Tray 2 has 11/20 rooted. What is the percentage?' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '3. Tổ A ra 14/20 cành, Tổ B ra 24/40 cành. Cách nào hiệu quả hơn?', en: '3. Group A rooted 14/20, Group B rooted 24/40. Which method is more effective?' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function drawSvg() {
      ui.clear(svgHost);
      var k2Txt = pctSolved ? '55%' : '?%';
      var svg = S.create(380, 220, { alt: { vi: 'Biểu đồ cột tỉ lệ % ra rễ 4 khay: K1 85%, K2 ' + k2Txt + ', K3 35%, K4 10%.', en: 'Bar chart of rooting % for 4 trays: K1 85%, K2 ' + k2Txt + ', K3 35%, K4 10%.' } });
      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 380, height: 220, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      /* Baseline y = 180, scale 1.3 px per % (100% -> y = 50) */
      svg.appendChild(S.el('line', { x1: 56, y1: 180, x2: 364, y2: 180, stroke: '#475569', 'stroke-width': 2.2 }));
      svg.appendChild(S.el('line', { x1: 56, y1: 180, x2: 56, y2: 38, stroke: '#475569', 'stroke-width': 2.2 }));
      [0, 50, 100].forEach(function (pct) {
        var yy = 180 - pct * 1.3;
        svg.appendChild(S.el('line', { x1: 50, y1: yy, x2: 56, y2: yy, stroke: '#475569', 'stroke-width': 2 }));
        svg.appendChild(S.el('text', { x: 46, y: yy + 6, 'text-anchor': 'end', 'font-size': 18, 'font-weight': 700, fill: '#334155', text: String(pct) }));
      });
      TRAYS.forEach(function (tr, i) {
        var pct = rootedPct(tr.rooted, tr.total);
        var hidePct = tr.id === 'T2' && !pctSolved;
        var x = 78 + i * 74;
        var h = Math.round(pct * 1.3);
        var y = 180 - h;
        var isSel = tr.id === selected;
        svg.appendChild(S.el('rect', { x: x, y: y, width: 46, height: h, rx: 6, fill: tr.color, opacity: isSel ? 1 : 0.45, stroke: isSel ? '#0f172a' : 'none', 'stroke-width': isSel ? 2.5 : 0 }));
        svg.appendChild(S.el('text', { x: x + 23, y: y - 8, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: tr.color, text: hidePct ? '?%' : (pct + '%') }));
        svg.appendChild(S.el('text', { x: x + 23, y: 204, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#1e293b', text: tr.short }));
      });
      svgHost.appendChild(svg);
    }

    function render() {
      trayBtns.forEach(function (it) { it.el.className = 'b7cr-btn' + (it.id === selected ? ' on' : ''); });
      drawSvg();
      var tr = TRAYS.filter(function (x) { return x.id === selected; })[0];
      var pct = rootedPct(tr.rooted, tr.total);
      var hidePct = tr.id === 'T2' && !pctSolved;
      var pctVi = hidePct ? '?' : String(pct).replace('.', ',');
      var pctEn = hidePct ? '?' : String(pct);
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: tr.label.vi + ' → ' + tr.rooted + '/' + tr.total + ' cành (' + pctVi + '%). ' + tr.note.vi,
        en: tr.label.en + ' → ' + tr.rooted + '/' + tr.total + ' cuttings (' + pctEn + '%). ' + tr.note.en
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('b7-cutting-roots/cutting-trays', widget);
})(typeof window !== 'undefined' ? window : globalThis);
