(function (root) {
  'use strict';
  var KL = root.KL;
  var ui = KL.ui;

  var PAPER = '#f8fafc';
  var INK = '#1e293b';
  var MUTED = '#64748b';
  var BLUE = '#2563eb';
  var GREEN = '#16a34a';
  var ORANGE = '#ea580c';
  var RED = '#dc2626';

  var DIFF = 4;
  var TARGET = 60;

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function area(x, diff) {
    var d = typeof diff === 'number' ? diff : DIFF;
    if (x <= 0) return 0;
    return round2(x * (x + d));
  }

  function solveGarden(target, diff) {
    var t = typeof target === 'number' ? target : TARGET;
    var d = typeof diff === 'number' ? diff : DIFF;
    var disc = d * d + 4 * t;
    var r = Math.sqrt(disc);
    var x1 = round2((-d + r) / 2);
    var x2 = round2((-d - r) / 2);
    return {
      valid: x1,
      rejected: x2,
      length: round2(x1 + d)
    };
  }

  var model = {
    area: area,
    solveGarden: solveGarden
  };

  function fmt(n) {
    return String(round2(n)).replace('.', ',');
  }

  function buildSvg(x) {
    var a = area(x, DIFF);
    var isMatch = Math.abs(a - TARGET) < 0.01;
    var color = isMatch ? GREEN : (a < TARGET ? BLUE : ORANGE);
    var rectW = Math.min(240, Math.max(80, Math.round((x + DIFF) * 18)));
    var rectH = Math.min(108, Math.max(40, Math.round(x * 14)));
    var rx = Math.round((360 - rectW) / 2);
    var ry = Math.round(98 - rectH / 2);

    var statusVi = isMatch
      ? 'Đạt mục tiêu 60 m²! Chọn x = 6 m (loại x = −10)'
      : (a < TARGET ? 'Nhỏ hơn 60 m² — thử tăng chiều rộng x' : 'Lớn hơn 60 m² — thử giảm chiều rộng x');
    var statusEn = isMatch
      ? 'Matches 60 m²! Keep x = 6 m (reject x = −10)'
      : (a < TARGET ? 'Under 60 m² — try increasing width x' : 'Over 60 m² — try decreasing width x');

    return '<svg viewBox="0 0 360 210" width="100%" role="img" aria-label="Mô phỏng diện tích mảnh vườn chữ nhật">' +
      '<rect width="360" height="210" rx="10" fill="' + PAPER + '"/>' +
      '<rect x="' + rx + '" y="' + ry + '" width="' + rectW + '" height="' + rectH + '" rx="6" fill="' + (isMatch ? '#dcfce7' : '#eff6ff') + '" stroke="' + color + '" stroke-width="2.5"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="180" y="' + (ry - 8) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Dài = x + 4 = ' + fmt(x + DIFF) + ' m</text>' +
      '<text class="en en-swap" x="180" y="' + (ry - 8) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Length = x + 4 = ' + round2(x + DIFF) + ' m</text>' +
      '<text class="vi" x="180" y="' + (ry + rectH / 2 + 6) + '" text-anchor="middle" font-size="16" font-weight="700" fill="' + color + '">S = ' + fmt(a) + ' m²</text>' +
      '<text class="en en-swap" x="180" y="' + (ry + rectH / 2 + 6) + '" text-anchor="middle" font-size="16" font-weight="700" fill="' + color + '">Area = ' + round2(a) + ' m²</text>' +
      '<text class="vi" x="' + Math.max(54, rx - 8) + '" y="' + (ry + rectH / 2 + 5) + '" text-anchor="end" font-size="15" font-weight="700" fill="' + MUTED + '">x = ' + fmt(x) + ' m</text>' +
      '<text class="en en-swap" x="' + Math.max(54, rx - 8) + '" y="' + (ry + rectH / 2 + 5) + '" text-anchor="end" font-size="15" font-weight="700" fill="' + MUTED + '">x = ' + round2(x) + ' m</text>' +
      '</g>' +
      '<rect x="14" y="164" width="332" height="34" rx="8" fill="' + (isMatch ? '#f0fdf4' : '#f1f5f9') + '" stroke="' + color + '" stroke-width="1.5"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="180" y="186" text-anchor="middle" font-size="15" font-weight="700" fill="' + color + '">' + statusVi + '</text>' +
      '<text class="en en-swap" x="180" y="186" text-anchor="middle" font-size="15" font-weight="700" fill="' + color + '">' + statusEn + '</text>' +
      '</g></svg>';
  }

  function mount(el, ctx) {
    ui.addStyle('m9-qp-style', [
      '.m9qp-wrap{display:flex;flex-direction:column;gap:10px}',
      '.m9qp-ctrl{display:flex;flex-direction:column;gap:8px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px}',
      '.m9qp-row{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:600;color:#1e293b}',
      '.m9qp-row input[type=range]{flex:1;accent-color:#16a34a}',
      '.m9qp-info{font-size:14px;color:#334155;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px}'
    ].join(''));

    var state = { x: 4, sawOver: false, sawMatch: false };
    var wrap = ui.h('div.m9qp-wrap');
    var ctrl = ui.h('div.m9qp-ctrl');
    var row = ui.h('div.m9qp-row');
    var label = ui.h('span', { style: 'min-width:130px' });
    var slider = ui.h('input', { type: 'range', min: 1, max: 10, step: 0.5, value: 4 });
    var svgHost = ui.h('div');
    var info = ui.h('div.m9qp-info');

    function update(val) {
      state.x = val;
      var a = area(val, DIFF);
      if (ctx && ctx.done) {
        if (a > TARGET) {
          state.sawOver = true;
          ctx.done('try-overshoot');
        }
        if (Math.abs(a - TARGET) < 0.01) {
          state.sawMatch = true;
          ctx.done('match-target');
        }
      }
      render();
    }

    slider.oninput = function () { update(Number(slider.value)); };

    function render() {
      ui.clear(label);
      label.appendChild(ui.bi({ vi: 'Chiều rộng x = ' + fmt(state.x) + ' m', en: 'Width x = ' + state.x + ' m' }, 'span'));
      svgHost.innerHTML = buildSvg(state.x);
      ui.clear(info);
      info.appendChild(ui.bi({
        vi: 'Phương trình: x(x + 4) = 60 ⇔ x² + 4x − 60 = 0 có hai nghiệm x₁ = 6 (thỏa mãn x > 0) và x₂ = −10 (loại).',
        en: 'Equation: x(x + 4) = 60 ⇔ x² + 4x − 60 = 0 has roots x₁ = 6 (valid, x > 0) and x₂ = −10 (rejected).'
      }, 'span'));
    }

    row.appendChild(label);
    row.appendChild(slider);
    ctrl.appendChild(row);
    wrap.appendChild(ctrl);
    wrap.appendChild(svgHost);
    wrap.appendChild(info);
    el.appendChild(wrap);
    render();
  }

  mount.model = model;
  KL.registerWidget('m9-quadratic-problems/garden', mount);
})(typeof window !== 'undefined' ? window : globalThis);
