(function (root) {
  'use strict';
  var KL = root.KL;

  var FRACTIONS = [
    {
      level: 1,
      tempLabelVi: 'Mức 1 (Đỉnh tháp)',
      tempLabelEn: 'Level 1 (Top)',
      shortVi: 'Khí hoá lỏng',
      shortEn: 'Liquefied gas',
      nameVi: 'Khí hoá lỏng',
      nameEn: 'Liquefied gas',
      useVi: 'Nhiên liệu cho sưởi ấm, bếp gas',
      useEn: 'Fuel for heating and gas stoves',
      color: '#0284c7'
    },
    {
      level: 2,
      tempLabelVi: 'Mức 2 (Thấp)',
      tempLabelEn: 'Level 2 (Low)',
      shortVi: 'Dầu nhẹ, xăng',
      shortEn: 'Light oil, petrol',
      nameVi: 'Dầu nhẹ, naphtha nhẹ, xăng',
      nameEn: 'Light oil, light naphtha, petrol',
      useVi: 'Dung môi và nhiên liệu động cơ đốt trong (xe máy, ô tô)',
      useEn: 'Solvents and fuel for motorbikes and cars',
      color: '#16a34a'
    },
    {
      level: 3,
      tempLabelVi: 'Mức 3 (Trung bình)',
      tempLabelEn: 'Level 3 (Medium)',
      shortVi: 'Dầu hoả',
      shortEn: 'Kerosene',
      nameVi: 'Dầu hoả',
      nameEn: 'Kerosene',
      useVi: 'Nhiên liệu cho động cơ phản lực',
      useEn: 'Fuel for jet engines',
      color: '#d97706'
    },
    {
      level: 4,
      tempLabelVi: 'Mức 4 (Cao)',
      tempLabelEn: 'Level 4 (High)',
      shortVi: 'Diesel, dầu nhờn',
      shortEn: 'Diesel, lube oil',
      nameVi: 'Dầu diesel và dầu bôi trơn',
      nameEn: 'Diesel oil and lubricating oil',
      useVi: 'Nhiên liệu động cơ diesel, lò nung và chất bôi trơn',
      useEn: 'Diesel engines, furnaces, and lubricants',
      color: '#ea580c'
    },
    {
      level: 5,
      tempLabelVi: 'Mức 5 (Đáy tháp)',
      tempLabelEn: 'Level 5 (Base)',
      shortVi: 'Sáp, nhựa đường',
      shortEn: 'Wax, bitumen',
      nameVi: 'Sáp paraffin và nhựa đường',
      nameEn: 'Paraffin wax and bitumen',
      useVi: 'Sáp bóng, sáp dầu khoáng; bề mặt đường nhựa, giấy dầu lợp mái',
      useEn: 'Polishing wax; road paving and roofing felt',
      color: '#475569'
    }
  ];

  var model = {
    fractions: FRACTIONS,
    fraction: function (temp) {
      var t = Number(temp);
      if (isNaN(t)) return FRACTIONS[0];
      if (t <= 5) {
        var idx = Math.max(1, Math.min(5, Math.round(t))) - 1;
        return FRACTIONS[idx];
      }
      if (t < 50) return FRACTIONS[0];
      if (t < 150) return FRACTIONS[1];
      if (t < 250) return FRACTIONS[2];
      if (t < 350) return FRACTIONS[3];
      return FRACTIONS[4];
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el, biText = KL.svg.biText;
    var level = 2;
    var seenTop = false;
    var seenBottom = false;

    var wrap = h('div', { class: 'wk-wrap' });
    var ctrl = h('div', { class: 'wk-controls' });
    var lbl = h('label', { class: 'wk-label' }, bi({
      vi: 'Khoảng nhiệt độ chưng cất (định tính, thấp → cao): ',
      en: 'Qualitative distillation temperature (low → high): '
    }, 'span'));
    var slider = h('input', {
      type: 'range',
      min: '1',
      max: '5',
      step: '1',
      value: String(level),
      oninput: function (e) {
        level = Number(e.target.value);
        if (level <= 2) seenTop = true;
        if (level >= 4) seenBottom = true;
        if (ctx && ctx.done) {
          ctx.done('c9fu-t1');
          if (seenTop && seenBottom) ctx.done('c9fu-t2');
        }
        render();
      }
    });
    ctrl.appendChild(lbl);
    ctrl.appendChild(slider);

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Tháp chưng cất phân đoạn dầu mỏ theo khoảng nhiệt độ định tính',
        en: 'Qualitative crude oil fractional distillation tower'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    wrap.appendChild(ctrl);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    function render() {
      var f = model.fraction(level);
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      svg.appendChild(el('rect', {
        x: 8, y: 8, width: 384, height: 204, rx: 12,
        fill: '#f8fafc', stroke: f.color, 'stroke-width': 2.5
      }));

      svg.appendChild(biText(68, 30, { vi: 'Thấp → Cao', en: 'Low → High' }, { size: 19, weight: 700, fill: '#334155' }));

      // 5 stacked bands of the distillation tower on left
      for (var i = 0; i < 5; i++) {
        var active = (i + 1) === f.level;
        svg.appendChild(el('rect', {
          x: 24, y: 58 + i * 29, width: 88, height: 25, rx: 6,
          fill: active ? FRACTIONS[i].color : '#e2e8f0',
          stroke: active ? '#0f172a' : '#94a3b8',
          'stroke-width': active ? 2.5 : 1.5
        }));
      }

      // Active fraction readout on right
      svg.appendChild(biText(254, 56, { vi: f.tempLabelVi, en: f.tempLabelEn }, { size: 19, fill: '#475569' }));
      svg.appendChild(biText(254, 114, { vi: f.shortVi, en: f.shortEn }, { size: 20, weight: 700, fill: f.color }));
      svg.appendChild(biText(254, 172, { vi: 'Tách theo độ sôi', en: 'By boiling range' }, { size: 19, fill: '#334155' }));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({
        vi: f.nameVi + ': ' + f.useVi + '.',
        en: f.nameEn + ': ' + f.useEn + '.'
      }, 'span'));
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c9-fuels/distillation-tower', mount);
})(typeof window !== 'undefined' ? window : globalThis);
