(function (root) {
  'use strict';
  var KL = root.KL;

  var PROCESSES = [
    {
      id: 'photosynthesis',
      vi: 'Quang hợp cây xanh',
      en: 'Plant photosynthesis',
      dir: 'out',
      shortVi: 'Hấp thụ CO₂ khỏi khí quyển',
      shortEn: 'Removes CO₂ from air',
      noteVi: 'Cây xanh hấp thụ khí CO₂ và nước để tạo hợp chất hữu cơ, giúp giảm CO₂ trong khí quyển.',
      noteEn: 'Green plants absorb CO₂ and water to make organic matter, lowering atmospheric CO₂.',
      color: '#16a34a'
    },
    {
      id: 'ocean-dissolve',
      vi: 'Hoà tan vào nước biển',
      en: 'Dissolving in oceans',
      dir: 'out',
      shortVi: 'Hấp thụ CO₂ khỏi khí quyển',
      shortEn: 'Removes CO₂ from air',
      noteVi: 'Một phần khí CO₂ hoà tan vào nước biển, sông, hồ (tuy nhiên tăng quá mức gây acid hoá nước biển).',
      noteEn: 'Part of CO₂ dissolves in oceans, rivers, and lakes (excess causes ocean acidification).',
      color: '#0284c7'
    },
    {
      id: 'respiration',
      vi: 'Hô hấp của sinh vật',
      en: 'Living respiration',
      dir: 'in',
      shortVi: 'Phát thải CO₂ vào khí quyển',
      shortEn: 'Releases CO₂ into air',
      noteVi: 'Quá trình hô hấp của động vật, thực vật và phân huỷ xác sinh vật giải phóng CO₂ vào không khí.',
      noteEn: 'Respiration by organisms and decay of organic matter release CO₂ into the atmosphere.',
      color: '#d97706'
    },
    {
      id: 'fossil-burning',
      vi: 'Đốt nhiên liệu hoá thạch',
      en: 'Burning fossil fuels',
      dir: 'in',
      shortVi: 'Phát thải CO₂ vào khí quyển',
      shortEn: 'Releases CO₂ into air',
      noteVi: 'Đốt than đá, dầu mỏ, khí thiên nhiên sinh ra lượng lớn CO₂, nguyên nhân chính làm ấm lên toàn cầu.',
      noteEn: 'Burning coal, oil, and natural gas emits large amounts of CO₂, driving global warming.',
      color: '#dc2626'
    },
    {
      id: 'limestone-kiln',
      vi: 'Nung vôi, sản xuất xi măng',
      en: 'Lime & cement kilns',
      dir: 'in',
      shortVi: 'Phát thải CO₂ vào khí quyển',
      shortEn: 'Releases CO₂ into air',
      noteVi: 'Nhiệt phân đá vôi (CaCO₃ → CaO + CO₂) và sản xuất xi măng phát thải CO₂ vào khí quyển.',
      noteEn: 'Heating limestone (CaCO₃ → CaO + CO₂) and making cement release CO₂ into the air.',
      color: '#ea580c'
    },
    {
      id: 'wildfire',
      vi: 'Cháy rừng & núi lửa',
      en: 'Wildfires & volcanoes',
      dir: 'in',
      shortVi: 'Phát thải CO₂ vào khí quyển',
      shortEn: 'Releases CO₂ into air',
      noteVi: 'Cháy rừng và núi lửa phun trào thải trực tiếp khí CO₂ vào khí quyển.',
      noteEn: 'Wildfires and volcanic eruptions emit CO₂ directly into the atmosphere.',
      color: '#b91c1c'
    }
  ];

  var model = {
    processes: PROCESSES,
    co2Change: function (process) {
      var key = String(process || '').toLowerCase();
      for (var i = 0; i < PROCESSES.length; i++) {
        if (PROCESSES[i].id === key) return PROCESSES[i].dir;
      }
      return 'in';
    },
    info: function (process) {
      var key = String(process || '').toLowerCase();
      for (var i = 0; i < PROCESSES.length; i++) {
        if (PROCESSES[i].id === key) return PROCESSES[i];
      }
      return PROCESSES[0];
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el, biText = KL.svg.biText;
    var current = 'photosynthesis';
    var seenIn = false;
    var seenOut = false;

    var wrap = h('div', { class: 'wk-wrap' });
    var btnRow = h('div', { class: 'wk-controls' });
    var btns = {};

    PROCESSES.forEach(function (p) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () {
          current = p.id;
          if (p.dir === 'in') seenIn = true;
          if (p.dir === 'out') seenOut = true;
          if (ctx && ctx.done) {
            ctx.done('c9er-t1');
            if (seenIn && seenOut) ctx.done('c9er-t2');
          }
          render();
        }
      }, bi({ vi: p.vi, en: p.en }, 'span'));
      btns[p.id] = b;
      btnRow.appendChild(b);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Chu trình carbon: quá trình đưa CO₂ vào hay lấy CO₂ khỏi khí quyển',
        en: 'Carbon cycle: processes releasing CO₂ into or removing CO₂ from air'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    wrap.appendChild(btnRow);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    function render() {
      var p = model.info(current);
      Object.keys(btns).forEach(function (k) {
        btns[k].className = k === current ? 'wk-btn is-active' : 'wk-btn';
      });

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      svg.appendChild(el('rect', {
        x: 8, y: 8, width: 384, height: 204, rx: 12,
        fill: '#f8fafc', stroke: p.color, 'stroke-width': 2.5
      }));

      // Atmosphere band at top
      svg.appendChild(el('rect', {
        x: 24, y: 20, width: 352, height: 48, rx: 10,
        fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2
      }));
      svg.appendChild(biText(200, 44, { vi: 'Khí quyển (CO₂)', en: 'Atmosphere (CO₂)' }, { size: 19, weight: 700, fill: '#0369a1' }));

      // Direction arrow on left
      var up = p.dir === 'in';
      svg.appendChild(el('line', {
        x1: 68, y1: up ? 162 : 84, x2: 68, y2: up ? 84 : 162,
        stroke: p.color, 'stroke-width': 6, 'stroke-linecap': 'round'
      }));
      svg.appendChild(el('polygon', {
        points: up ? '68,74 56,94 80,94' : '68,172 56,152 80,152',
        fill: p.color
      }));

      // Process & direction labels on right
      svg.appendChild(biText(246, 110, { vi: p.vi, en: p.en }, { size: 20, weight: 700, fill: '#0f172a' }));
      svg.appendChild(biText(246, 168, { vi: p.shortVi, en: p.shortEn }, { size: 19, weight: 700, fill: p.color }));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({ vi: p.noteVi, en: p.noteEn }, 'span'));
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c9-earth-resources/carbon-cycle', mount);
})(typeof window !== 'undefined' ? window : globalThis);
