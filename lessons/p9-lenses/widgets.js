(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    imageOf: function (d, f, type) {
      var kind = type === 'diverging' ? 'diverging' : 'converging';
      if (kind === 'diverging') {
        var fNeg = -Math.abs(f);
        var dPrimeDiv = (d * fNeg) / (d - fNeg);
        var scaleDiv = Math.abs(dPrimeDiv / d);
        return {
          kind: 'virtual',
          orientation: 'upright',
          size: 'smaller',
          dPrime: dPrimeDiv,
          scale: scaleDiv
        };
      }
      if (Math.abs(d - f) < 1e-6) {
        return {
          kind: 'infinity',
          orientation: 'none',
          size: 'none',
          dPrime: Infinity,
          scale: Infinity
        };
      }
      var dPrime = (d * f) / (d - f);
      var scale = Math.abs(dPrime / d);
      if (d > f) {
        var sz = Math.abs(scale - 1) < 0.03 ? 'equal' : (scale > 1 ? 'larger' : 'smaller');
        return {
          kind: 'real',
          orientation: 'inverted',
          size: sz,
          dPrime: dPrime,
          scale: scale
        };
      }
      return {
        kind: 'virtual',
        orientation: 'upright',
        size: 'larger',
        dPrime: dPrime,
        scale: scale
      };
    },
    magnifierG: function (fCm) {
      return 25 / fCm;
    },
    silbermannF: function (d, dPrime) {
      return (d + dPrime) / 4;
    }
  };

  function dragObject(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var S = KL.svg, el = S.el;
    var lensType = 'converging';
    var f = 10;
    var d = 18;
    var sawReal = false;
    var sawVirtual = false;

    var wrap = h('div.wk-wrap');
    var svg = S.create(640, 290, { alt: { vi: 'Mô phỏng kéo vật trước thấu kính', en: 'Dragging an object in front of a lens' } });
    var modeRow = h('div.wk-controls', { style: 'display:flex;gap:8px;justify-content:center;margin:8px 0;' });
    var sliderRow = h('div.wk-controls', { style: 'display:flex;flex-direction:column;gap:6px;margin:8px 0;' });
    var statusBox = h('div.wk-msg');

    var btnConv = h('button.wk-btn', {
      type: 'button',
      onclick: function () { lensType = 'converging'; render(); }
    }, bi({ vi: 'Thấu kính hội tụ', en: 'Converging lens' }, 'span'));

    var btnDiv = h('button.wk-btn', {
      type: 'button',
      onclick: function () { lensType = 'diverging'; render(); }
    }, bi({ vi: 'Thấu kính phân kì', en: 'Diverging lens' }, 'span'));

    modeRow.appendChild(btnConv);
    modeRow.appendChild(btnDiv);

    var dLabel = h('div.wk-label');
    var dInput = h('input', {
      type: 'range', min: '4', max: '28', step: '1', value: String(d),
      oninput: function (e) {
        d = Number(e.target.value);
        render();
      }
    });
    sliderRow.appendChild(dLabel);
    sliderRow.appendChild(dInput);

    wrap.appendChild(svg);
    wrap.appendChild(modeRow);
    wrap.appendChild(sliderRow);
    wrap.appendChild(statusBox);
    host.appendChild(wrap);

    function render() {
      btnConv.setAttribute('aria-pressed', lensType === 'converging' ? 'true' : 'false');
      btnDiv.setAttribute('aria-pressed', lensType === 'diverging' ? 'true' : 'false');

      var res = model.imageOf(d, f, lensType);
      if (lensType === 'converging' && res.kind === 'real') sawReal = true;
      if (lensType === 'converging' && res.kind === 'virtual') sawVirtual = true;
      if (ctx && ctx.done) {
        if (sawReal) ctx.done('p9ln-t1');
        if (sawVirtual) ctx.done('p9ln-t2');
      }

      S.clear(svg);
      var ox = 320, oy = 150, px = 10, objH = 44;
      svg.appendChild(el('rect', { x: 0, y: 0, width: 640, height: 290, rx: 12, fill: '#f8fafc' }));
      // Principal axis
      svg.appendChild(el('line', { x1: 20, y1: oy, x2: 620, y2: oy, stroke: '#64748b', 'stroke-width': 2.5 }));
      // Lens symbol
      svg.appendChild(el('line', { x1: ox, y1: 30, x2: ox, y2: 270, stroke: '#1d4ed8', 'stroke-width': 5 }));
      if (lensType === 'converging') {
        svg.appendChild(el('polyline', { points: (ox - 12) + ',44 ' + ox + ',30 ' + (ox + 12) + ',44', fill: 'none', stroke: '#1d4ed8', 'stroke-width': 4 }));
        svg.appendChild(el('polyline', { points: (ox - 12) + ',256 ' + ox + ',270 ' + (ox + 12) + ',256', fill: 'none', stroke: '#1d4ed8', 'stroke-width': 4 }));
      } else {
        svg.appendChild(el('polyline', { points: (ox - 12) + ',30 ' + ox + ',44 ' + (ox + 12) + ',30', fill: 'none', stroke: '#1d4ed8', 'stroke-width': 4 }));
        svg.appendChild(el('polyline', { points: (ox - 12) + ',270 ' + ox + ',256 ' + (ox + 12) + ',270', fill: 'none', stroke: '#1d4ed8', 'stroke-width': 4 }));
      }

      // Focus points F and F'
      var f1x = ox - f * px, f2x = ox + f * px;
      svg.appendChild(el('circle', { cx: f1x, cy: oy, r: 5, fill: '#dc2626' }));
      svg.appendChild(el('circle', { cx: f2x, cy: oy, r: 5, fill: '#dc2626' }));
      svg.appendChild(el('text', { x: f1x, y: oy + 34, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#b91c1c', text: 'F' }));
      svg.appendChild(el('text', { x: f2x, y: oy + 34, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#b91c1c', text: "F'" }));
      svg.appendChild(el('text', { x: ox + 18, y: oy + 34, 'text-anchor': 'start', 'font-size': 30, 'font-weight': 700, fill: '#1e3a8a', text: 'O' }));

      // Object AB
      var objX = ox - d * px;
      var objY = oy - objH;
      svg.appendChild(el('line', { x1: objX, y1: oy, x2: objX, y2: objY, stroke: '#0f172a', 'stroke-width': 6 }));
      svg.appendChild(el('polygon', { points: objX + ',' + (objY - 8) + ' ' + (objX - 8) + ',' + (objY + 6) + ' ' + (objX + 8) + ',' + (objY + 6), fill: '#0f172a' }));
      svg.appendChild(el('text', { x: objX, y: objY - 14, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#0f172a', text: 'B' }));

      // Ray 1: parallel to axis from B to lens
      svg.appendChild(el('line', { x1: objX, y1: objY, x2: ox, y2: objY, stroke: '#f59e0b', 'stroke-width': 3 }));

      if (lensType === 'converging') {
        if (res.kind === 'real') {
          var imgX = Math.min(605, ox + res.dPrime * px);
          var imgH = Math.min(115, objH * res.scale);
          var imgY = oy + imgH;
          svg.appendChild(el('line', { x1: ox, y1: objY, x2: imgX, y2: imgY, stroke: '#f59e0b', 'stroke-width': 3 }));
          svg.appendChild(el('line', { x1: objX, y1: objY, x2: imgX, y2: imgY, stroke: '#10b981', 'stroke-width': 3 }));
          svg.appendChild(el('line', { x1: imgX, y1: oy, x2: imgX, y2: imgY, stroke: '#dc2626', 'stroke-width': 6 }));
          svg.appendChild(el('polygon', { points: imgX + ',' + (imgY + 8) + ' ' + (imgX - 8) + ',' + (imgY - 6) + ' ' + (imgX + 8) + ',' + (imgY - 6), fill: '#dc2626' }));
          svg.appendChild(el('text', { x: imgX, y: Math.min(282, imgY + 32), 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#dc2626', text: "B'" }));
        } else if (res.kind === 'virtual') {
          var vImgX = Math.max(25, ox + res.dPrime * px);
          var vImgH = Math.min(115, objH * res.scale);
          var vImgY = oy - vImgH;
          svg.appendChild(el('line', { x1: ox, y1: objY, x2: f2x + 100, y2: oy + objH, stroke: '#f59e0b', 'stroke-width': 3 }));
          svg.appendChild(el('line', { x1: objX, y1: objY, x2: ox + 120, y2: oy + (120 * objH) / (d * px), stroke: '#10b981', 'stroke-width': 3 }));
          svg.appendChild(el('line', { x1: ox, y1: objY, x2: vImgX, y2: vImgY, stroke: '#f59e0b', 'stroke-width': 2.5, 'stroke-dasharray': '7,5' }));
          svg.appendChild(el('line', { x1: objX, y1: objY, x2: vImgX, y2: vImgY, stroke: '#10b981', 'stroke-width': 2.5, 'stroke-dasharray': '7,5' }));
          svg.appendChild(el('line', { x1: vImgX, y1: oy, x2: vImgX, y2: vImgY, stroke: '#dc2626', 'stroke-width': 5, 'stroke-dasharray': '8,5' }));
          svg.appendChild(el('text', { x: vImgX, y: Math.max(32, vImgY - 10), 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#dc2626', text: "B'" }));
        } else {
          svg.appendChild(el('line', { x1: ox, y1: objY, x2: f2x + 120, y2: oy + objH * 1.2, stroke: '#f59e0b', 'stroke-width': 3 }));
          svg.appendChild(el('line', { x1: objX, y1: objY, x2: ox + 220, y2: oy + objH * 2.2, stroke: '#10b981', 'stroke-width': 3 }));
        }
      } else {
        var dImgX = ox + res.dPrime * px;
        var dImgH = objH * res.scale;
        var dImgY = oy - dImgH;
        // Ray 1 diverges from F1
        svg.appendChild(el('line', { x1: ox, y1: objY, x2: ox + 160, y2: objY - (160 * objH) / (f * px), stroke: '#f59e0b', 'stroke-width': 3 }));
        svg.appendChild(el('line', { x1: f1x, y1: oy, x2: ox, y2: objY, stroke: '#f59e0b', 'stroke-width': 2.5, 'stroke-dasharray': '7,5' }));
        // Ray 2 straight through O
        svg.appendChild(el('line', { x1: objX, y1: objY, x2: ox + 160, y2: oy + (160 * objH) / (d * px), stroke: '#10b981', 'stroke-width': 3 }));
        // Virtual image
        svg.appendChild(el('line', { x1: dImgX, y1: oy, x2: dImgX, y2: dImgY, stroke: '#dc2626', 'stroke-width': 5, 'stroke-dasharray': '7,4' }));
        svg.appendChild(el('text', { x: dImgX, y: dImgY - 10, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#dc2626', text: "B'" }));
      }

      ui.clear(dLabel);
      dLabel.appendChild(bi({
        vi: 'Khoảng cách vật d = ' + d + ' cm (tiêu cự f = ' + f + ' cm)',
        en: 'Object distance d = ' + d + ' cm (focal length f = ' + f + ' cm)'
      }, 'span'));

      ui.clear(statusBox);
      var descVi, descEn;
      if (res.kind === 'infinity') {
        descVi = 'Vật đặt tại tiêu điểm (d = f): hai tia ló song song, ảnh ở rất xa (vô cực).';
        descEn = 'Object at focus (d = f): emerging rays are parallel, image at infinity.';
      } else if (res.kind === 'real') {
        var szVi = res.size === 'equal' ? 'bằng vật (d = 2f)' : (res.size === 'larger' ? 'lớn hơn vật' : 'nhỏ hơn vật');
        var szEn = res.size === 'equal' ? 'same size (d = 2f)' : (res.size === 'larger' ? 'larger than object' : 'smaller than object');
        descVi = 'Ảnh thật (hứng được trên màn), ngược chiều, ' + szVi + '.';
        descEn = 'Real image (projected on screen), inverted, ' + szEn + '.';
      } else {
        var vSzVi = res.size === 'larger' ? 'lớn hơn vật (giống kính lúp)' : 'nhỏ hơn vật';
        var vSzEn = res.size === 'larger' ? 'larger than object (like a magnifier)' : 'smaller than object';
        descVi = 'Ảnh ảo (không hứng được trên màn), cùng chiều, ' + vSzVi + '.';
        descEn = 'Virtual image (cannot project on screen), upright, ' + vSzEn + '.';
      }
      statusBox.appendChild(h('div.wk-value', null, bi({ vi: descVi, en: descEn }, 'span')));
    }

    render();
    return { destroy: function () {} };
  }
  dragObject.model = model;

  KL.registerWidget('p9-lenses/drag-object', dragObject);
})(typeof window !== 'undefined' ? window : globalThis);
