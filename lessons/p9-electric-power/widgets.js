(function (root) {
  'use strict';
  var KL = root.KL;

  var APPLIANCES = [
    { id: 'lamp', vi: 'Bóng đèn sợi đốt (60 W)', en: 'Incandescent bulb (60 W)', p: 60 },
    { id: 'fan', vi: 'Quạt điện (ví dụ 50 W)', en: 'Electric fan (example 50 W)', p: 50 },
    { id: 'bulb100', vi: 'Bóng đèn 100 W', en: '100 W bulb', p: 100 },
    { id: 'iron', vi: 'Bàn là điện (1 000 W)', en: 'Electric iron (1,000 W)', p: 1000 }
  ];

  var model = {
    energyKWh: function (pWatt, hours) {
      return (pWatt / 1000) * hours;
    },
    energyJoule: function (u, i, tSec) {
      return u * i * tSec;
    },
    powerUI: function (u, i) {
      return u * i;
    },
    kwhToJoule: function (kwh) {
      return kwh * 3600000;
    }
  };

  function fmt(num, isVi) {
    var s = (Math.round(num * 1000) / 1000).toString();
    return isVi ? s.replace('.', ',') : s;
  }

  function miniBill(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var S = KL.svg, el = S.el;
    var selected = APPLIANCES[0];
    var hours = 2;

    var wrap = h('div.wk-wrap');
    var svg = S.create(640, 220, { alt: { vi: 'Mô phỏng đồng hồ công tơ đo điện năng tiêu thụ theo kWh', en: 'Electric meter simulation measuring energy in kWh' } });
    var btnRow = h('div.wk-controls', { style: 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0;' });
    var sliderBox = h('div.wk-controls', { style: 'display:flex;flex-direction:column;gap:6px;margin:8px 0;' });
    var outBox = h('div.wk-msg');

    var btns = {};
    APPLIANCES.forEach(function (ap) {
      var b = h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          selected = ap;
          render();
        }
      }, bi({ vi: ap.vi, en: ap.en }, 'span'));
      btns[ap.id] = b;
      btnRow.appendChild(b);
    });

    var hLabel = h('div.wk-label');
    var hInput = h('input', {
      type: 'range', min: '1', max: '10', step: '1', value: String(hours),
      oninput: function (e) {
        hours = Number(e.target.value);
        render();
      }
    });
    sliderBox.appendChild(hLabel);
    sliderBox.appendChild(hInput);

    wrap.appendChild(svg);
    wrap.appendChild(btnRow);
    wrap.appendChild(sliderBox);
    wrap.appendChild(outBox);
    host.appendChild(wrap);

    function render() {
      APPLIANCES.forEach(function (ap) {
        btns[ap.id].setAttribute('aria-pressed', ap.id === selected.id ? 'true' : 'false');
      });

      var kwh = model.energyKWh(selected.p, hours);
      var joules = model.kwhToJoule(kwh);
      if (ctx && ctx.done) {
        if (hours >= 4) ctx.done('p9ep-t1');
        if (selected.id === 'iron' && kwh >= 1) ctx.done('p9ep-t2');
      }

      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: 640, height: 220, rx: 12, fill: '#f8fafc' }));
      // Meter frame
      svg.appendChild(el('rect', { x: 80, y: 24, width: 480, height: 172, rx: 14, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 5 }));
      svg.appendChild(el('rect', { x: 130, y: 48, width: 380, height: 68, rx: 8, fill: '#0f172a' }));
      svg.appendChild(el('text', {
        x: 320, y: 94, 'text-anchor': 'middle',
        'font-size': 36, 'font-weight': 700, fill: '#4ade80',
        text: fmt(kwh, false) + ' kWh'
      }));
      // Progress bar for kWh (0 to 10 kWh)
      var barW = Math.min(380, Math.max(18, (kwh / 10) * 380));
      svg.appendChild(el('rect', { x: 130, y: 136, width: 380, height: 26, rx: 8, fill: '#cbd5e1' }));
      svg.appendChild(el('rect', { x: 130, y: 136, width: barW, height: 26, rx: 8, fill: '#f59e0b' }));

      ui.clear(hLabel);
      hLabel.appendChild(bi({
        vi: 'Thời gian sử dụng t = ' + hours + ' giờ (công suất P = ' + selected.p + ' W)',
        en: 'Usage time t = ' + hours + ' hours (power P = ' + selected.p + ' W)'
      }, 'span'));

      ui.clear(outBox);
      outBox.appendChild(h('div.wk-value', null, bi({
        vi: 'Điện năng tiêu thụ: ' + fmt(kwh, true) + ' kWh (' + fmt(kwh, true) + ' số điện) = ' + Math.round(joules / 1000) + ' kJ',
        en: 'Electrical energy used: ' + fmt(kwh, false) + ' kWh = ' + Math.round(joules / 1000) + ' kJ'
      }, 'span')));
    }

    render();
    return { destroy: function () {} };
  }
  miniBill.model = model;

  KL.registerWidget('p9-electric-power/mini-bill', miniBill);
})(typeof window !== 'undefined' ? window : globalThis);
