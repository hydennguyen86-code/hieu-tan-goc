(function (root) {
  'use strict';
  var KL = root.KL;
  var DEG = Math.PI / 180;

  var MEDIA = {
    water: { id: 'water', n1: 1.333, n2: 1.0, vi: 'Nước (n = 1,333) -> Không khí', en: 'Water (n = 1.333) -> Air' },
    glass: { id: 'glass', n1: 1.5, n2: 1.0, vi: 'Thuỷ tinh (n = 1,5) -> Không khí', en: 'Glass (n = 1.5) -> Air' }
  };

  var model = {
    criticalAngle: function (n1, n2) {
      if (!(n1 > n2) || n1 <= 0 || n2 <= 0) return null;
      return Math.asin(n2 / n1) / DEG;
    },
    refractAngle: function (i, n1, n2) {
      var crit = model.criticalAngle(n1, n2);
      var sinR = (Number(n1) / Number(n2)) * Math.sin(Number(i) * DEG);
      if (sinR >= 1) {
        return { tir: true, r: null, critical: crit };
      }
      return { tir: false, r: Math.asin(sinR) / DEG, critical: crit };
    }
  };

  function fmtVi(v) {
    return (Math.round(v * 10) / 10).toString().replace('.', ',');
  }

  function fmtEn(v) {
    return (Math.round(v * 10) / 10).toString();
  }

  function criticalAngleWidget(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var S = KL.svg, el = S.el;

    var mediumKey = 'water';
    var angleI = 30;

    var wrap = h('div.wk-wrap');
    var btnBar = h('div.wk-controls', {
      style: 'display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:8px;'
    });
    var svg = S.create(640, 260, { alt: { vi: 'Mô phỏng tăng góc tới để quan sát phản xạ toàn phần', en: 'Simulation increasing incidence angle to observe total internal reflection' } });
    var infoBox = h('div.wk-msg', { style: 'margin-top:10px;' });

    var btns = {};
    ['water', 'glass'].forEach(function (k) {
      var b = h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          mediumKey = k;
          render();
        }
      }, bi({ vi: MEDIA[k].vi, en: MEDIA[k].en }, 'span'));
      btns[k] = b;
      btnBar.appendChild(b);
    });

    var valOut = h('span.wk-value', { style: 'min-width:56px;text-align:right;font-weight:700;' }, angleI + '°');
    var inp = h('input', {
      type: 'range',
      min: '5',
      max: '75',
      step: '1',
      value: String(angleI),
      style: 'flex:1;min-width:160px;',
      oninput: function () {
        angleI = Number(inp.value);
        valOut.textContent = angleI + '°';
        render();
      }
    });
    var lbl = h('label.wk-label', { style: 'font-weight:600;' }, bi({ vi: 'Góc tới i', en: 'Incidence angle i' }, 'span'));
    var sliderRow = h('div', {
      style: 'display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap;'
    }, [lbl, inp, valOut]);

    wrap.appendChild(btnBar);
    wrap.appendChild(svg);
    wrap.appendChild(sliderRow);
    wrap.appendChild(infoBox);
    host.appendChild(wrap);

    function render() {
      var m = MEDIA[mediumKey];
      var res = model.refractAngle(angleI, m.n1, m.n2);

      ['water', 'glass'].forEach(function (k) {
        btns[k].setAttribute('aria-pressed', k === mediumKey ? 'true' : 'false');
      });

      if (ctx && ctx.done) {
        if (!res.tir && angleI <= 35) ctx.done('p9tr-t1');
        if (res.tir) ctx.done('p9tr-t2');
      }

      S.clear(svg);

      svg.appendChild(el('rect', { x: 0, y: 0, width: 640, height: 130, fill: '#f8fafc' }));
      svg.appendChild(el('rect', {
        x: 0, y: 130, width: 640, height: 130,
        fill: mediumKey === 'water' ? '#dbeafe' : '#e0e7ff'
      }));
      svg.appendChild(el('line', { x1: 0, y1: 130, x2: 640, y2: 130, stroke: '#1e293b', 'stroke-width': 4 }));
      svg.appendChild(el('line', {
        x1: 320, y1: 14, x2: 320, y2: 246,
        stroke: '#64748b', 'stroke-width': 3, 'stroke-dasharray': '8,6'
      }));

      var cx = 320;
      var cy = 130;
      var len = 115;
      var radI = angleI * DEG;

      var ix = cx - Math.sin(radI) * len;
      var iy = cy + Math.cos(radI) * len;
      svg.appendChild(el('line', {
        x1: ix, y1: iy, x2: cx, y2: cy,
        stroke: '#dc2626', 'stroke-width': 6
      }));

      var rx = cx + Math.sin(radI) * len;
      var ry = cy + Math.cos(radI) * len;
      svg.appendChild(el('line', {
        x1: cx, y1: cy, x2: rx, y2: ry,
        stroke: '#dc2626',
        'stroke-width': res.tir ? 6 : 3,
        'stroke-opacity': res.tir ? 1 : 0.45
      }));

      if (!res.tir && res.r !== null) {
        var radR = res.r * DEG;
        var tx = cx + Math.sin(radR) * len;
        var ty = cy - Math.cos(radR) * len;
        svg.appendChild(el('line', {
          x1: cx, y1: cy, x2: tx, y2: ty,
          stroke: '#2563eb', 'stroke-width': 5
        }));
      }

      svg.appendChild(el('text', {
        x: 78, y: 46, 'text-anchor': 'start',
        'font-size': 30, 'font-weight': 700, fill: '#334155',
        text: 'n2 = 1'
      }));
      svg.appendChild(el('text', {
        x: 78, y: 232, 'text-anchor': 'start',
        'font-size': 30, 'font-weight': 700, fill: '#1e3a8a',
        text: 'n1 = ' + m.n1
      }));

      ui.clear(infoBox);
      infoBox.appendChild(h('div.wk-label', { style: 'margin-bottom:4px;' }, bi({
        vi: 'Góc tới hạn: i_th ≈ ' + fmtVi(res.critical) + '° (sin i_th = n2 / n1)',
        en: 'Critical angle: i_c ≈ ' + fmtEn(res.critical) + '° (sin i_c = n2 / n1)'
      }, 'span')));

      if (res.tir) {
        infoBox.appendChild(h('div.wk-value', { style: 'font-weight:700;' }, bi({
          vi: 'PHẢN XẠ TOÀN PHẦN (i ≥ i_th): không còn tia khúc xạ, toàn bộ tia sáng phản xạ trở lại!',
          en: 'TOTAL INTERNAL REFLECTION (i ≥ i_c): no refracted ray; all light reflects back!'
        }, 'span')));
      } else {
        infoBox.appendChild(h('div.wk-value', { style: 'font-weight:700;' }, bi({
          vi: 'Có tia khúc xạ lệch xa pháp tuyến: r ≈ ' + fmtVi(res.r) + '° (lớn hơn i = ' + angleI + '°).',
          en: 'Refracted ray bends away from normal: r ≈ ' + fmtEn(res.r) + '° (greater than i = ' + angleI + '°).'
        }, 'span')));
      }
    }

    render();
    return { destroy: function () {} };
  }
  criticalAngleWidget.model = model;

  KL.registerWidget('p9-total-reflection-prism/critical-angle', criticalAngleWidget);
})(typeof window !== 'undefined' ? window : globalThis);
