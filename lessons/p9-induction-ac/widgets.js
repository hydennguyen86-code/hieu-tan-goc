(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    inducedSign: function (dPhi) {
      if (dPhi > 0) return 1;
      if (dPhi < 0) return -1;
      return 0;
    },
    reversalsPerSec: function (freqHz) {
      return 2 * freqHz;
    }
  };

  function magnetCoil(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var S = KL.svg, el = S.el;
    var pos = 20;
    var lastDPhi = 0;
    var sawPos = false;
    var sawNeg = false;
    var sawZero = false;

    var wrap = h('div.wk-wrap');
    var svg = S.create(640, 260, { alt: { vi: 'Mô phỏng đẩy thanh nam châm vào ra cuộn dây nối điện kế', en: 'Pushing a magnet in and out of a coil wired to a galvanometer' } });
    var btnRow = h('div.wk-controls', { style: 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0;' });
    var sliderRow = h('div.wk-controls', { style: 'display:flex;flex-direction:column;gap:6px;margin:8px 0;' });
    var msgBox = h('div.wk-msg');

    function moveTo(newPos) {
      var clamped = Math.max(0, Math.min(100, newPos));
      lastDPhi = clamped - pos;
      pos = clamped;
      var sign = model.inducedSign(lastDPhi);
      if (sign > 0) sawPos = true;
      else if (sign < 0) sawNeg = true;
      else sawZero = true;
      render();
    }

    var btnIn = h('button.wk-btn', {
      type: 'button',
      onclick: function () { moveTo(pos + 25); }
    }, bi({ vi: 'Đẩy nam châm lại gần (+)', en: 'Push magnet closer (+)' }, 'span'));

    var btnHold = h('button.wk-btn', {
      type: 'button',
      onclick: function () { moveTo(pos); }
    }, bi({ vi: 'Giữ đứng yên (0)', en: 'Hold still (0)' }, 'span'));

    var btnOut = h('button.wk-btn', {
      type: 'button',
      onclick: function () { moveTo(pos - 25); }
    }, bi({ vi: 'Kéo nam châm ra xa (−)', en: 'Pull magnet away (−)' }, 'span'));

    btnRow.appendChild(btnIn);
    btnRow.appendChild(btnHold);
    btnRow.appendChild(btnOut);

    var pLabel = h('div.wk-label');
    var pInput = h('input', {
      type: 'range', min: '0', max: '100', step: '5', value: String(pos),
      oninput: function (e) { moveTo(Number(e.target.value)); }
    });
    sliderRow.appendChild(pLabel);
    sliderRow.appendChild(pInput);

    wrap.appendChild(svg);
    wrap.appendChild(btnRow);
    wrap.appendChild(sliderRow);
    wrap.appendChild(msgBox);
    host.appendChild(wrap);

    function render() {
      pInput.value = String(pos);
      var sign = model.inducedSign(lastDPhi);
      if (ctx && ctx.done) {
        if (sawPos && sawNeg) ctx.done('p9ia-t1');
        if (sawZero) ctx.done('p9ia-t2');
      }

      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: 640, height: 260, rx: 12, fill: '#f8fafc' }));

      // Magnet position x from 30 (far) to 190 (close to coil)
      var mx = 30 + pos * 1.6;
      svg.appendChild(el('rect', { x: mx, y: 112, width: 65, height: 48, rx: 4, fill: '#2563eb' }));
      svg.appendChild(el('rect', { x: mx + 65, y: 112, width: 65, height: 48, rx: 4, fill: '#dc2626' }));
      svg.appendChild(el('text', { x: mx + 32, y: 146, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#ffffff', text: 'S' }));
      svg.appendChild(el('text', { x: mx + 97, y: 146, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#ffffff', text: 'N' }));

      // Coil loops at x = 350..460
      for (var i = 0; i < 5; i++) {
        svg.appendChild(el('ellipse', {
          cx: 360 + i * 24, cy: 136, rx: 14, ry: 48,
          fill: 'none', stroke: '#b45309', 'stroke-width': 6
        }));
      }

      // Wires to galvanometer at (540, 120)
      svg.appendChild(el('polyline', { points: '355,184 355,226 510,226 510,180', fill: 'none', stroke: '#334155', 'stroke-width': 4 }));
      svg.appendChild(el('polyline', { points: '460,184 460,210 570,210 570,180', fill: 'none', stroke: '#334155', 'stroke-width': 4 }));

      // Galvanometer dial
      var gx = 540, gy = 118;
      svg.appendChild(el('circle', { cx: gx, cy: gy, r: 62, fill: '#ffffff', stroke: '#1e293b', 'stroke-width': 5 }));
      svg.appendChild(el('text', { x: gx, y: gy - 28, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#0f172a', text: '0' }));
      var angleDeg = sign === 1 ? 38 : (sign === -1 ? -38 : 0);
      var rad = (angleDeg - 90) * Math.PI / 180;
      var nx = gx + Math.cos(rad) * 46;
      var ny = gy + Math.sin(rad) * 46;
      svg.appendChild(el('line', { x1: gx, y1: gy + 10, x2: nx, y2: ny, stroke: '#dc2626', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      svg.appendChild(el('circle', { cx: gx, cy: gy + 10, r: 6, fill: '#0f172a' }));

      ui.clear(pLabel);
      pLabel.appendChild(bi({
        vi: 'Vị trí nam châm: ' + pos + '% gần cuộn dây',
        en: 'Magnet position: ' + pos + '% closer to coil'
      }, 'span'));

      ui.clear(msgBox);
      var txtVi, txtEn;
      if (sign > 0) {
        txtVi = 'Số đường sức từ qua cuộn dây TĂNG -> Kim điện kế lệch sang PHẢI (có dòng điện cảm ứng).';
        txtEn = 'Magnetic field lines INCREASING -> Galvanometer deflects RIGHT (induced current flows).';
      } else if (sign < 0) {
        txtVi = 'Số đường sức từ qua cuộn dây GIẢM -> Kim điện kế lệch sang TRÁI (dòng cảm ứng đổi chiều).';
        txtEn = 'Magnetic field lines DECREASING -> Galvanometer deflects LEFT (induced current reverses).';
      } else {
        txtVi = 'Nam châm ĐỨNG YÊN -> Số đường sức từ không đổi -> Kim chỉ vạch 0 (không có dòng điện).';
        txtEn = 'Magnet STATIONARY -> Field lines unchanged -> Needle stays at 0 (no induced current).';
      }
      msgBox.appendChild(h('div.wk-value', null, bi({ vi: txtVi, en: txtEn }, 'span')));
    }

    render();
    return { destroy: function () {} };
  }
  magnetCoil.model = model;

  KL.registerWidget('p9-induction-ac/magnet-coil', magnetCoil);
})(typeof window !== 'undefined' ? window : globalThis);
