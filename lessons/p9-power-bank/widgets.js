/* p9-power-bank/widgets.js — Interactive Wh threshold & inequality lab.
 * Pure model + prediction-first gates (Rules 31, 41, 44, 46, 53, 57, 60, 61).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var LIMITS = { carryOn: 100, approval: 160, maxScale: 200 };
  var VOLTAGES = [3.2, 3.7, 7.4];

  var model = {
    LIMITS: LIMITS,
    VOLTAGES: VOLTAGES,
    calcWh: function (mAh, v) {
      return Math.round((mAh * v) / 100) / 10;
    },
    zoneOf: function (wh) {
      if (wh <= LIMITS.carryOn) return 'ok';
      if (wh <= LIMITS.approval) return 'approve';
      return 'ban';
    },
    maxWholeThousandMah: function (v, limitWh) {
      var lim = limitWh == null ? LIMITS.carryOn : limitWh;
      return Math.floor((lim * 1000) / v / 1000) * 1000;
    },
    xOfWh: function (wh) {
      var clamped = Math.max(0, Math.min(LIMITS.maxScale, wh));
      return Math.round((24 + (clamped / LIMITS.maxScale) * 312) * 10) / 10;
    },
    check: function (task, ans) {
      if (task === 'predict-label') return ans === model.zoneOf(model.calcWh(30000, 3.7));
      if (task === 'predict-max-mah') return Number(ans) === model.maxWholeThousandMah(3.7, 100);
      return false;
    }
  };

  function powerBankWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      solvedLabel: false,
      solvedMax: false,
      mAh: 12000,
      v: 3.7
    };

    var readout = ui.h('div', { class: 'kl-readout' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status' });

    function pickLabel(zone) {
      if (model.check('predict-label', zone)) {
        state.solvedLabel = true;
        state.mAh = 30000;
        state.v = 3.7;
        if (ctx && ctx.done) ctx.done('predict-label');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Đúng! 30 000 mAh ở 3,7 V cho 111 Wh, rơi vào vùng 100–160 Wh (cần hãng bay chấp thuận). Thước đo Wh đã mở!',
          en: 'Right! 30,000 mAh at 3.7 V is 111 Wh, in the 100–160 Wh zone (airline approval needed). The Wh gauge is unlocked!'
        }, 'span'));
      } else {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chưa đúng. Tính thử 3,7 × 30 000 / 1 000 rồi đối chiếu với hai mốc 100 Wh và 160 Wh.',
          en: 'Not yet. Compute 3.7 × 30,000 / 1,000 and compare with 100 Wh and 160 Wh.'
        }, 'span'));
      }
      render();
    }

    function pickMax(val) {
      if (model.check('predict-max-mah', val)) {
        state.solvedMax = true;
        if (ctx && ctx.done) ctx.done('predict-max-mah');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chuẩn! 3,7 · Q / 1 000 ≤ 100 ⇒ Q ≤ 27 027 mAh, nên mức nghìn mAh nguyên lớn nhất là 27 000 mAh.',
          en: 'Spot on! 3.7 · Q / 1,000 ≤ 100 ⇒ Q ≤ 27,027 mAh, so the highest whole thousand is 27,000 mAh.'
        }, 'span'));
      } else {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chưa đúng. Giải bất phương trình 0,0037 · Q ≤ 100 rồi làm tròn xuống bội của 1 000 mAh.',
          en: 'Not quite. Solve 0.0037 · Q ≤ 100 and round down to a multiple of 1,000 mAh.'
        }, 'span'));
      }
      render();
    }

    function fmtVi(n) { return String(n).replace('.', ','); }

    function render() {
      var wh = model.calcWh(state.mAh, state.v);
      var zone = model.zoneOf(wh);
      ui.clear(readout);
      var zVi = zone === 'ok' ? 'Xách tay trực tiếp' : (zone === 'approve' ? 'Cần hãng chấp thuận' : 'Cấm mang lên bay');
      var zEn = zone === 'ok' ? 'Carry-on allowed' : (zone === 'approve' ? 'Airline approval needed' : 'Banned on flights');
      if (!state.solvedLabel) {
        readout.appendChild(ui.bi({
          vi: 'Dự đoán 30 000 mAh (3,7 V): ? · Ngưỡng tối đa 3,7 V: ' + (state.solvedMax ? '27 000 mAh' : '?'),
          en: '30,000 mAh (3.7 V) zone: ? · Max 3.7 V pack: ' + (state.solvedMax ? '27,000 mAh' : '?')
        }, 'span'));
      } else {
        readout.appendChild(ui.bi({
          vi: state.mAh + ' mAh · ' + fmtVi(state.v) + ' V = ' + fmtVi(wh) + ' Wh → ' + zVi,
          en: state.mAh + ' mAh · ' + state.v + ' V = ' + wh + ' Wh → ' + zEn
        }, 'span'));
      }

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 360 198',
        role: 'group',
        'aria-label': 'Thước đo năng lượng sạc dự phòng từ 0 đến 200 Wh / Power bank energy gauge from 0 to 200 Wh'
      });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 352, height: 190, rx: 12, fill: '#f8fafc', stroke: '#2563eb', 'stroke-width': 2 }));
      svg.appendChild(S.el('text', { x: 180, y: 28, 'text-anchor': 'middle', class: 'vi', 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: 'Thước năng lượng 0–200 Wh' }));
      svg.appendChild(S.el('text', { x: 180, y: 28, 'text-anchor': 'middle', class: 'en', 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: 'Energy gauge 0–200 Wh' }));

      if (!state.solvedLabel) {
        svg.appendChild(S.el('rect', { x: 24, y: 66, width: 312, height: 48, rx: 8, fill: '#e2e8f0', stroke: '#94a3b8', 'stroke-width': 2 }));
        svg.appendChild(S.el('text', { x: 180, y: 96, 'text-anchor': 'middle', class: 'vi', 'font-size': 18, 'font-weight': 700, fill: '#475569', text: 'Dự đoán vùng 30 000 mAh để mở' }));
        svg.appendChild(S.el('text', { x: 180, y: 96, 'text-anchor': 'middle', class: 'en', 'font-size': 18, 'font-weight': 700, fill: '#475569', text: 'Predict 30,000 mAh zone to unlock' }));
      } else {
        var x100 = model.xOfWh(100), x160 = model.xOfWh(160), x200 = model.xOfWh(200);
        svg.appendChild(S.el('rect', { x: 24, y: 66, width: x100 - 24, height: 46, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2, 'data-gauge-zone': 'ok' }));
        svg.appendChild(S.el('rect', { x: x100, y: 66, width: x160 - x100, height: 46, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2, 'data-gauge-zone': 'approve' }));
        svg.appendChild(S.el('rect', { x: x160, y: 66, width: x200 - x160, height: 46, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2, 'data-gauge-zone': 'ban' }));

        svg.appendChild(S.el('text', { x: 24, y: 136, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#475569', text: '0' }));
        svg.appendChild(S.el('text', { x: x100, y: 136, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#15803d', text: '100' }));
        svg.appendChild(S.el('text', { x: x160, y: 136, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#b45309', text: '160' }));
        svg.appendChild(S.el('text', { x: x200, y: 136, 'text-anchor': 'end', 'font-size': 18, 'font-weight': 700, fill: '#dc2626', text: '200' }));

        var px = model.xOfWh(wh);
        var pColor = zone === 'ok' ? '#15803d' : (zone === 'approve' ? '#b45309' : '#dc2626');
        svg.appendChild(S.el('line', { x1: px, y1: 50, x2: px, y2: 118, stroke: pColor, 'stroke-width': 4, 'data-pointer': String(wh) }));
        svg.appendChild(S.el('circle', { cx: px, cy: 50, r: 7, fill: pColor }));
        svg.appendChild(S.el('text', { x: 180, y: 174, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: pColor, text: 'W = ' + fmtVi(wh) + ' Wh' }));
      }
      svgWrap.appendChild(svg);

      /* Refresh interactive slider row visibility */
      sandboxRow.style.display = state.solvedLabel ? '' : 'none';
    }

    var row1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '1) Cục 30 000 mAh (3,7 V) thuộc vùng: ', en: '1) 30,000 mAh (3.7 V) falls in: ' }, 'span')
    ]);
    [
      { id: 'ok', vi: '≤ 100 Wh', en: '≤ 100 Wh' },
      { id: 'approve', vi: '100–160 Wh', en: '100–160 Wh' },
      { id: 'ban', vi: '> 160 Wh', en: '> 160 Wh' }
    ].forEach(function (opt) {
      row1.appendChild(ui.h('button', {
        type: 'button',
        'data-zone': opt.id,
        onclick: function () { pickLabel(opt.id); }
      }, [ui.bi({ vi: opt.vi, en: opt.en }, 'span')]));
    });

    var row2 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '2) Mức nghìn mAh tối đa (lõi 3,7 V, ≤ 100 Wh): ', en: '2) Max whole thousand mAh (3.7 V, ≤ 100 Wh): ' }, 'span')
    ]);
    [25000, 27000, 30000].forEach(function (val) {
      row2.appendChild(ui.h('button', {
        type: 'button',
        'data-max': String(val),
        onclick: function () { pickMax(val); }
      }, [ui.bi({ vi: val + ' mAh', en: val + ' mAh' }, 'span')]));
    });

    var sandboxRow = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Thử nghiệm tự do — Chọn lõi U: ', en: 'Free test — Cell voltage U: ' }, 'span')
    ]);
    VOLTAGES.forEach(function (v) {
      sandboxRow.appendChild(ui.h('button', {
        type: 'button',
        'data-v': String(v),
        onclick: function () { state.v = v; render(); }
      }, [ui.bi({ vi: fmtVi(v) + ' V', en: v + ' V' }, 'span')]));
    });
    sandboxRow.appendChild(ui.h('input', {
      type: 'range',
      min: 5000,
      max: 35000,
      step: 1000,
      value: 30000,
      'aria-label': 'Dung lượng mAh / Capacity in mAh',
      oninput: function (e) { state.mAh = Number(e.target.value); render(); }
    }));

    controls.appendChild(row1);
    controls.appendChild(row2);
    controls.appendChild(sandboxRow);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  powerBankWidget.model = model;
  KL.registerWidget('p9-power-bank/power-bank-check', powerBankWidget);
})(typeof window !== 'undefined' ? window : globalThis);
