/* b7-tree-rings/widgets.js — Interactive tree-ring cross-section & rainfall lab.
 * Task 1 (predict-start): tree fell in 2026 with 6 rings -> predict first ring year (2021) to unlock exact mm widths.
 * Task 2 (inspect-years): slide across at least 4 years (2021..2026) to compare rings and rainfall.
 * Pure model + accessible bilingual SVG (Rules 31, 41, 44, 46, 53, 57, 59, 60, 61, 62, 64, 73).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var RINGS = [
    { year: 2021, widthMm: 5, rainMm: 1750 },
    { year: 2022, widthMm: 6, rainMm: 1950 },
    { year: 2023, widthMm: 2, rainMm: 950 },
    { year: 2024, widthMm: 5, rainMm: 1700 },
    { year: 2025, widthMm: 6, rainMm: 2000 },
    { year: 2026, widthMm: 5, rainMm: 1800 }
  ];

  var START_YEAR = 2021;
  var DROUGHT_YEAR = 2023;
  var SCALE_PX = 3.2;
  var PITH_R = 12;

  var model = {
    RINGS: RINGS,
    START_YEAR: START_YEAR,
    DROUGHT_YEAR: DROUGHT_YEAR,
    ringRadii: function () {
      var r = PITH_R;
      return RINGS.map(function (ring) {
        var inner = r;
        var outer = Math.round((r + ring.widthMm * SCALE_PX) * 10) / 10;
        r = outer;
        return {
          year: ring.year,
          widthMm: ring.widthMm,
          rainMm: ring.rainMm,
          innerR: inner,
          outerR: outer
        };
      });
    },
    estimateAge: function (circumferenceCm, avgWidthMm) {
      var dCm = circumferenceCm / 3.14;
      var rMm = (dCm / 2) * 10;
      return Math.round(rMm / avgWidthMm);
    },
    check: function (taskId, val) {
      if (taskId === 'predict-start') return Number(val) === START_YEAR;
      if (taskId === 'inspect-years') return Number(val) >= 4;
      return false;
    }
  };

  function addBiText(S, svg, x, y, vi, en, opts) {
    var fs = (opts && opts.size) || 21;
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || 700;
    var fill = (opts && opts.fill) || '#0f172a';
    var g = S.el('g', { class: 'bi-svg' });
    g.appendChild(S.el('text', {
      x: x, y: y, 'text-anchor': anchor, 'font-size': fs, 'font-weight': weight, fill: fill, class: 'vi', text: vi
    }));
    g.appendChild(S.el('text', {
      x: x, y: y + gap, 'text-anchor': anchor, 'font-size': enFs, 'font-weight': 600, fill: fill, opacity: '0.86', class: 'en', text: en
    }));
    svg.appendChild(g);
  }

  function treeRingWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      unlocked: false,
      selectedYear: 2026,
      visited: { '2026': true }
    };
    var radii = model.ringRadii();

    var readout = ui.h('div', { class: 'kl-readout', 'aria-live': 'polite' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status', 'aria-live': 'polite' });

    function pickStart(yr) {
      ui.clear(status);
      if (model.check('predict-start', yr)) {
        state.unlocked = true;
        state.selectedYear = yr;
        state.visited[String(yr)] = true;
        slider.value = String(yr);   // the slider follows the year shown in the picture
        status.appendChild(ui.bi({
          vi: 'Chính xác! Đếm ngược 6 vòng từ năm 2026 (2026, 2025, 2024, 2023, 2022, 2021) ra năm đầu là 2021. Đã mở khóa bề rộng từng vòng!',
          en: 'Correct! Counting 6 rings back from 2026 (2026 down to 2021) gives 2021 as the first ring. Ring widths are now unlocked!'
        }, 'span'));
        if (ctx && ctx.done) ctx.done('predict-start');
      } else {
        status.appendChild(ui.bi({
          vi: 'Chưa khớp: hãy đếm đủ đúng 6 năm tính cả năm 2026 ở vòng ngoài cùng nhé!',
          en: 'Not quite: count 6 years inclusive starting from 2026 at the outermost ring!'
        }, 'span'));
      }
      render();
    }

    function setYear(yr) {
      state.selectedYear = Number(yr);
      state.visited[String(state.selectedYear)] = true;
      var count = Object.keys(state.visited).length;
      if (model.check('inspect-years', count) && ctx && ctx.done) {
        ctx.done('inspect-years');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Tốt lắm! Con đã soi ' + count + ' năm khác nhau và thấy bề rộng vòng thay đổi cùng cột mưa.',
          en: 'Great! You inspected ' + count + ' different years and saw ring widths change alongside rainfall.'
        }, 'span'));
      }
      render();
    }

    function render() {
      var active = RINGS.filter(function (r) { return r.year === state.selectedYear; })[0];
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: 'Năm đang soi: ' + active.year +
          (state.unlocked ? (' · Bề rộng vòng: ' + active.widthMm + ' mm · Mưa: ' + active.rainMm + ' mm') : ' · Bề rộng: ? mm (dự đoán năm vòng đầu trước)'),
        en: 'Selected year: ' + active.year +
          (state.unlocked ? (' · Ring width: ' + active.widthMm + ' mm · Rain: ' + active.rainMm + ' mm') : ' · Width: ? mm (predict first-ring year first)')
      }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 400 326',
        role: 'group',
        'aria-label': 'Mặt cắt thân cây 6 vòng gỗ (2021–2026) và biểu đồ lượng mưa giả định / 6-ring tree cross-section and assumed rainfall chart'
      });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 392, height: 318, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));

      /* Left: Cross-section scaled cleanly into x=12..174 */
      var cx = 92, cy = 124, visScale = 0.7;
      var outerMost = Math.round(radii[radii.length - 1].outerR * visScale * 10) / 10;
      svg.appendChild(S.el('circle', { cx: cx, cy: cy, r: outerMost + 7, fill: '#5c3a21', stroke: '#3f2412', 'stroke-width': 2.5, 'data-part': 'bark' }));
      for (var i = radii.length - 1; i >= 0; i--) {
        var rg = radii[i];
        var isSel = rg.year === state.selectedYear;
        var fill = isSel ? '#fde68a' : (i % 2 === 0 ? '#f3d5a5' : '#e6bd82');
        if (state.unlocked && rg.year === DROUGHT_YEAR && !isSel) fill = '#fecaca';
        svg.appendChild(S.el('circle', {
          cx: cx, cy: cy, r: Math.round(rg.outerR * visScale * 10) / 10,
          fill: fill,
          stroke: isSel ? '#b45309' : '#78350f',
          'stroke-width': isSel ? 3 : 1.6,
          'data-ring-year': String(rg.year)
        }));
      }
      svg.appendChild(S.el('circle', { cx: cx, cy: cy, r: Math.round(PITH_R * visScale * 10) / 10, fill: '#92400e', 'data-part': 'pith' }));

      svg.appendChild(S.el('rect', { x: 12, y: 236, width: 162, height: 74, rx: 8, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.5 }));
      if (state.unlocked) {
        addBiText(S, svg, 93, 266, active.year + ': ' + active.widthMm + ' mm', active.year + ': ' + active.widthMm + ' mm', { size: 21, fill: '#0f172a' });
      } else {
        addBiText(S, svg, 93, 266, active.year + ': ? mm', active.year + ': ? mm', { size: 21, fill: '#b45309' });
      }

      /* Right: Rainfall bar chart */
      svg.appendChild(S.el('rect', { x: 184, y: 14, width: 204, height: 298, rx: 12, fill: '#ffffff', stroke: '#e2e8f0', 'stroke-width': 1.5 }));
      addBiText(S, svg, 286, 38, 'Mưa (giả định)', 'Rain (assumed)', { size: 21, fill: '#0f172a' });

      var baseY = 222, maxH = 114;
      svg.appendChild(S.el('line', { x1: 192, y1: baseY, x2: 380, y2: baseY, stroke: '#94a3b8', 'stroke-width': 2 }));
      RINGS.forEach(function (r, idx) {
        var bx = 194 + idx * 31;
        var bh = Math.round((r.rainMm / 2100) * maxH);
        var by = baseY - bh;
        var isSel = r.year === state.selectedYear;
        var barFill = isSel ? '#d97706' : (state.unlocked && r.year === DROUGHT_YEAR ? '#dc2626' : '#0284c7');
        svg.appendChild(S.el('rect', { x: bx, y: by, width: 22, height: bh, rx: 4, fill: barFill }));
        svg.appendChild(S.el('text', { x: bx + 11, y: baseY + 22, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: '#334155', text: String(r.year).slice(2) }));
        if (state.unlocked) {
          svg.appendChild(S.el('text', { x: bx + 11, y: by - 6, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: '#0f172a', text: String(r.widthMm) }));
        }
      });

      if (state.unlocked) {
        addBiText(S, svg, 286, 276, 'Số trên: mm', 'Top: ring mm', { size: 21, fill: '#475569' });
      } else {
        addBiText(S, svg, 286, 276, 'Đoán năm đầu', 'Predict year', { size: 21, fill: '#475569' });
      }

      svgWrap.appendChild(svg);
    }

    var row1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '1) Cây đổ năm 2026 có 6 vòng; vòng đầu ứng với năm nào? ', en: '1) Felled in 2026 with 6 rings; which year is the first ring? ' }, 'span')
    ]);
    [2020, 2021, 2022].forEach(function (yr) {
      row1.appendChild(ui.h('button', {
        type: 'button',
        'data-pred-year': String(yr),
        onclick: function () { pickStart(yr); }
      }, [ui.bi({ vi: 'Năm ' + yr, en: 'Year ' + yr }, 'span')]));
    });

    var slider = ui.h('input', {
      type: 'range',
      min: 2021,
      max: 2026,
      step: 1,
      value: 2026,
      'data-role': 'ring-year',
      'aria-label': 'Chọn năm vòng gỗ từ 2021 đến 2026 / Select ring year 2021 to 2026',
      oninput: function (e) { setYear(e.target.value); }
    });
    slider.value = '2026';
    var row2 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '2) Kéo thanh năm từ 2021 đến 2026 để soi từng vòng: ', en: '2) Slide year from 2021 to 2026 to inspect each ring: ' }, 'span'),
      slider
    ]);

    controls.appendChild(row1);
    controls.appendChild(row2);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  treeRingWidget.model = model;
  KL.registerWidget('b7-tree-rings/tree-ring-lab', treeRingWidget);
})(typeof window !== 'undefined' ? window : globalThis);
