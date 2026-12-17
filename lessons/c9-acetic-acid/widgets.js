(function (root) {
  'use strict';
  var KL = root.KL;

  var TESTS = [
    {
      id: 'litmus',
      vi: 'Quỳ tím',
      en: 'Litmus paper',
      shortVi: 'Quỳ tím',
      shortEn: 'Litmus',
      svgObsVi: 'Quỳ tím hoá đỏ',
      svgObsEn: 'Litmus turns red',
      obsVi: 'Quỳ tím chuyển sang màu đỏ',
      obsEn: 'Litmus paper turns red',
      eq: 'Dung dịch CH₃COOH có tính acid',
      color: '#dc2626',
      liquid: '#fecaca'
    },
    {
      id: 'mg',
      vi: 'Kim loại Mg',
      en: 'Magnesium (Mg)',
      shortVi: 'Kim loại Mg',
      shortEn: 'Mg metal',
      svgObsVi: 'Sủi bọt khí H₂',
      svgObsEn: 'H₂ gas bubbles',
      obsVi: 'Sủi bọt khí không màu (H₂)',
      obsEn: 'Colorless gas bubbles (H₂)',
      eq: '2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑',
      color: '#2563eb',
      liquid: '#dbeafe'
    },
    {
      id: 'cuo',
      vi: 'Bột CuO (đun nhẹ)',
      en: 'CuO powder (warm)',
      shortVi: 'Bột CuO',
      shortEn: 'CuO powder',
      svgObsVi: 'Tan, dd hoá xanh',
      svgObsEn: 'Blue solution',
      obsVi: 'Bột đen tan, dung dịch hoá xanh',
      obsEn: 'Black powder dissolves, blue solution',
      eq: '2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O',
      color: '#0284c7',
      liquid: '#bae6fd'
    },
    {
      id: 'naoh',
      vi: 'NaOH + phenolphthalein',
      en: 'NaOH + phenolphthalein',
      shortVi: 'NaOH + PP',
      shortEn: 'NaOH + PP',
      svgObsVi: 'Mất màu hồng',
      svgObsEn: 'Pink fades',
      obsVi: 'Dung dịch màu hồng bị mất màu',
      obsEn: 'Pink solution turns colorless',
      eq: 'CH₃COOH + NaOH → CH₃COONa + H₂O',
      color: '#db2777',
      liquid: '#f1f5f9'
    },
    {
      id: 'caco3',
      vi: 'Đá vôi (CaCO₃)',
      en: 'Limestone (CaCO₃)',
      shortVi: 'Đá vôi CaCO₃',
      shortEn: 'CaCO₃',
      svgObsVi: 'Tan, sủi khí CO₂',
      svgObsEn: 'CO₂ bubbles',
      obsVi: 'Đá vôi tan dần, sủi bọt khí CO₂',
      obsEn: 'Limestone dissolves, CO₂ bubbles',
      eq: '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O',
      color: '#16a34a',
      liquid: '#dcfce7'
    }
  ];

  var model = {
    tests: TESTS,
    react: function (substance) {
      var key = String(substance || '').toLowerCase();
      for (var i = 0; i < TESTS.length; i++) {
        if (TESTS[i].id === key) return TESTS[i];
      }
      return TESTS[0];
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el, biText = KL.svg.biText;
    var current = 'litmus';
    var seen = { litmus: true };

    var wrap = h('div', { class: 'wk-wrap' });
    var btnRow = h('div', { class: 'wk-controls' });
    var btns = {};

    TESTS.forEach(function (t) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () {
          current = t.id;
          seen[t.id] = true;
          if (ctx && ctx.done) {
            ctx.done('c9aa-t1');
            if (Object.keys(seen).length >= 3) ctx.done('c9aa-t2');
          }
          render();
        }
      }, bi({ vi: t.vi, en: t.en }, 'span'));
      btns[t.id] = b;
      btnRow.appendChild(b);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Thí nghiệm thử tính acid của dung dịch acetic acid (giấm)',
        en: 'Testing the acidic properties of acetic acid (vinegar)'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    wrap.appendChild(btnRow);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    function render() {
      var t = model.react(current);
      Object.keys(btns).forEach(function (k) {
        btns[k].className = k === current ? 'wk-btn is-active' : 'wk-btn';
      });

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      svg.appendChild(el('rect', {
        x: 8, y: 8, width: 384, height: 204, rx: 12,
        fill: '#f8fafc', stroke: t.color, 'stroke-width': 2.5
      }));

      // Test tube on left
      svg.appendChild(el('rect', {
        x: 34, y: 38, width: 64, height: 146, rx: 28,
        fill: '#ffffff', stroke: '#334155', 'stroke-width': 2.5
      }));
      svg.appendChild(el('rect', {
        x: 37, y: 98, width: 58, height: 83, rx: 24,
        fill: t.liquid
      }));
      if (t.id === 'mg' || t.id === 'caco3') {
        svg.appendChild(el('circle', { cx: 56, cy: 124, r: 5, fill: '#ffffff', stroke: t.color, 'stroke-width': 1.5 }));
        svg.appendChild(el('circle', { cx: 74, cy: 108, r: 6, fill: '#ffffff', stroke: t.color, 'stroke-width': 1.5 }));
        svg.appendChild(el('circle', { cx: 64, cy: 84, r: 4, fill: '#ffffff', stroke: t.color, 'stroke-width': 1.5 }));
      }

      svg.appendChild(biText(252, 54, { vi: 'CH₃COOH + ' + t.shortVi, en: 'CH₃COOH + ' + t.shortEn }, { size: 20, weight: 700, fill: '#0f172a' }));
      svg.appendChild(biText(252, 114, { vi: t.svgObsVi, en: t.svgObsEn }, { size: 20, weight: 700, fill: t.color }));
      svg.appendChild(biText(252, 172, { vi: 'Thể hiện tính acid', en: 'Shows acidic property' }, { size: 19, fill: '#334155' }));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({
        vi: 'Hiện tượng: ' + t.obsVi + '. Phương trình: ' + t.eq,
        en: 'Observation: ' + t.obsEn + '. Equation: ' + t.eq
      }, 'span'));
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c9-acetic-acid/vinegar-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
