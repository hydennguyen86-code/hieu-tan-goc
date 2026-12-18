(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    degree: function (vEthanol, vTotal) {
      var ve = Number(vEthanol);
      var vt = Number(vTotal);
      if (!isFinite(ve) || !isFinite(vt) || vt <= 0 || ve < 0) return 0;
      if (ve > vt) ve = vt;
      return Math.round((ve / vt) * 1000) / 10;
    },
    isAntiseptic: function (deg) {
      return deg >= 60 && deg <= 85;
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el, biText = KL.svg.biText;
    var vEth = 35;
    var vWater = 15;
    var moves = 0;

    var wrap = h('div', { class: 'wk-wrap' });
    var ctrl = h('div', { class: 'wk-controls' });

    var sEth = h('input', {
      type: 'range', min: '5', max: '95', step: '5', value: String(vEth),
      oninput: function (e) {
        vEth = Number(e.target.value);
        onMove();
      }
    });
    var sWat = h('input', {
      type: 'range', min: '5', max: '95', step: '5', value: String(vWater),
      oninput: function (e) {
        vWater = Number(e.target.value);
        onMove();
      }
    });

    ctrl.appendChild(h('label', { class: 'wk-label' }, [bi({ vi: 'Cồn nguyên chất (mL): ', en: 'Pure ethanol (mL): ' }, 'span'), sEth]));
    ctrl.appendChild(h('label', { class: 'wk-label' }, [bi({ vi: 'Nước (mL): ', en: 'Water (mL): ' }, 'span'), sWat]));

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Ống đong pha dung dịch ethylic alcohol và tính độ cồn',
        en: 'Graduated cylinder mixing ethanol and water to compute alcohol degree'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    wrap.appendChild(ctrl);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    function onMove() {
      moves++;
      var deg = model.degree(vEth, vEth + vWater);
      if (ctx && ctx.done) {
        ctx.done('c9et-t1');
        if (model.isAntiseptic(deg) || moves >= 3) ctx.done('c9et-t2');
      }
      render();
    }

    function render() {
      var vTotal = vEth + vWater;
      var deg = model.degree(vEth, vTotal);
      var anti = model.isAntiseptic(deg);

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      svg.appendChild(el('rect', {
        x: 8, y: 8, width: 384, height: 204, rx: 12,
        fill: '#f8fafc', stroke: anti ? '#10b981' : '#2563eb', 'stroke-width': 2.5
      }));

      // Cylinder on the left
      svg.appendChild(el('rect', {
        x: 32, y: 30, width: 72, height: 160, rx: 8,
        fill: '#ffffff', stroke: '#334155', 'stroke-width': 2.5
      }));
      var fillH = Math.round((deg / 100) * 152);
      svg.appendChild(el('rect', {
        x: 35, y: 187 - fillH, width: 66, height: fillH, rx: 4,
        fill: anti ? '#6ee7b7' : '#93c5fd'
      }));

      // Readout on the right
      var degVi = String(deg).replace('.', ',') + '° (' + String(deg).replace('.', ',') + '% vol)';
      var degEn = deg + '° (' + deg + '% vol)';
      svg.appendChild(biText(252, 54, { vi: 'Độ cồn: ' + degVi, en: 'Degree: ' + degEn }, { size: 20, weight: 700, fill: '#0f172a' }));
      svg.appendChild(biText(
        252, 112,
        { vi: vEth + ' mL cồn / ' + vTotal + ' mL dd', en: vEth + ' mL / ' + vTotal + ' mL total' },
        { size: 19, fill: '#334155' }
      ));
      svg.appendChild(biText(
        252, 170,
        {
          vi: anti ? 'Đạt sát khuẩn (60–85%)' : 'Ngoài mức 60–85%',
          en: anti ? 'Antiseptic (60–85%)' : 'Outside 60–85%'
        },
        { size: 19, weight: 700, fill: anti ? '#047857' : '#1d4ed8' }
      ));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({
        vi: 'Ở 20 °C, độ cồn = (' + vEth + ' : ' + vTotal + ') × 100 = ' + String(deg).replace('.', ',') + '°. Cồn sát khuẩn đạt 60%–85% vol.',
        en: 'At 20 °C, degree = (' + vEth + ' / ' + vTotal + ') × 100 = ' + deg + '°. Antiseptic alcohol is 60%–85% vol.'
      }, 'span'));
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c9-ethanol/alcohol-degree', mount);
})(typeof window !== 'undefined' ? window : globalThis);
