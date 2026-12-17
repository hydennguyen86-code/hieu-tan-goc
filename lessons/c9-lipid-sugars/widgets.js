(function (root) {
  'use strict';
  var KL = root.KL;

  var SUGARS = [
    { id: 'glucose', vi: 'Glucose (C₆H₁₂O₆)', en: 'Glucose (C₆H₁₂O₆)', shortVi: 'Glucose', shortEn: 'Glucose' },
    { id: 'saccharose', vi: 'Saccharose (C₁₂H₂₂O₁₁)', en: 'Sucrose (C₁₂H₂₂O₁₁)', shortVi: 'Saccharose', shortEn: 'Sucrose' }
  ];

  var REAGENTS = [
    { id: 'agno3-nh3', vi: 'AgNO₃ / NH₃ (t°)', en: 'AgNO₃ / NH₃ (heat)' },
    { id: 'yeast', vi: 'Enzyme lên men', en: 'Fermentation enzyme' },
    { id: 'acid-h2o', vi: 'H₂O, acid (t°)', en: 'H₂O, acid (heat)' }
  ];

  var RESULTS = {
    'glucose|agno3-nh3': {
      reacts: true,
      obsShortVi: 'Có lớp bạc sáng',
      obsShortEn: 'Silver mirror forms',
      obsVi: 'Xuất hiện lớp bạc kim loại sáng bóng bám thành ống nghiệm (phản ứng tráng bạc).',
      obsEn: 'A shiny metallic silver layer coats the test tube (silver-mirror test).',
      eq: 'C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓',
      color: '#0f766e',
      liquid: '#cbd5e1'
    },
    'saccharose|agno3-nh3': {
      reacts: false,
      obsShortVi: 'Không tráng bạc',
      obsShortEn: 'No silver mirror',
      obsVi: 'Không có hiện tượng tráng bạc; saccharose không phản ứng với AgNO₃/NH₃.',
      obsEn: 'No silver mirror forms; sucrose does not react with AgNO₃/NH₃.',
      eq: 'Saccharose + AgNO₃/NH₃ → không phản ứng',
      color: '#b45309',
      liquid: '#fef3c7'
    },
    'glucose|yeast': {
      reacts: true,
      obsShortVi: 'Lên men tạo cồn',
      obsShortEn: 'Ferments to ethanol',
      obsVi: 'Glucose lên men dưới tác dụng của enzyme tạo ethylic alcohol và khí CO₂.',
      obsEn: 'Glucose ferments with enzyme to form ethylic alcohol and CO₂ gas.',
      eq: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',
      color: '#2563eb',
      liquid: '#dbeafe'
    },
    'saccharose|yeast': {
      reacts: false,
      obsShortVi: 'Cần thuỷ phân trước',
      obsShortEn: 'Needs hydrolysis first',
      obsVi: 'Saccharose không trực tiếp tráng bạc; cần thuỷ phân thành glucose và fructose trước khi lên men.',
      obsEn: 'Sucrose must first hydrolyze into glucose and fructose before alcoholic fermentation.',
      eq: 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆',
      color: '#64748b',
      liquid: '#f1f5f9'
    },
    'glucose|acid-h2o': {
      reacts: false,
      obsShortVi: 'Không thuỷ phân',
      obsShortEn: 'No hydrolysis',
      obsVi: 'Glucose là đường đơn nên không bị thuỷ phân thêm trong nước có xúc tác acid.',
      obsEn: 'Glucose is a simple sugar and does not hydrolyze further in acidic water.',
      eq: 'C₆H₁₂O₆ + H₂O (acid) → không thuỷ phân',
      color: '#b45309',
      liquid: '#fef3c7'
    },
    'saccharose|acid-h2o': {
      reacts: true,
      obsShortVi: 'Tạo glucose + fructose',
      obsShortEn: 'Forms glucose + fructose',
      obsVi: 'Saccharose bị thuỷ phân tạo thành glucose và fructose (hai đường cùng công thức C₆H₁₂O₆).',
      obsEn: 'Sucrose hydrolyzes into glucose and fructose (both C₆H₁₂O₆).',
      eq: 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)',
      color: '#16a34a',
      liquid: '#dcfce7'
    }
  };

  var model = {
    sugars: SUGARS,
    reagents: REAGENTS,
    test: function (sugar, reagent) {
      var k = String(sugar || 'glucose').toLowerCase() + '|' + String(reagent || 'agno3-nh3').toLowerCase();
      return RESULTS[k] || RESULTS['glucose|agno3-nh3'];
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el, biText = KL.svg.biText;
    var sugar = 'glucose';
    var reagent = 'agno3-nh3';
    var seen = {};

    var wrap = h('div', { class: 'wk-wrap' });
    var row1 = h('div', { class: 'wk-controls' });
    var row2 = h('div', { class: 'wk-controls' });
    var sBtns = {}, rBtns = {};

    function record() {
      seen[sugar + '|' + reagent] = true;
      if (ctx && ctx.done) {
        if (seen['glucose|agno3-nh3'] && seen['saccharose|agno3-nh3']) ctx.done('c9ls-t1');
        if (seen['saccharose|acid-h2o']) ctx.done('c9ls-t2');
      }
    }

    SUGARS.forEach(function (s) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () {
          sugar = s.id;
          record();
          render();
        }
      }, bi({ vi: s.vi, en: s.en }, 'span'));
      sBtns[s.id] = b;
      row1.appendChild(b);
    });

    REAGENTS.forEach(function (r) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () {
          reagent = r.id;
          record();
          render();
        }
      }, bi({ vi: r.vi, en: r.en }, 'span'));
      rBtns[r.id] = b;
      row2.appendChild(b);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Thí nghiệm phân biệt glucose và saccharose bằng thuốc thử',
        en: 'Testing glucose and sucrose with reagents'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    wrap.appendChild(row1);
    wrap.appendChild(row2);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    function render() {
      var res = model.test(sugar, reagent);
      var sObj = SUGARS[0].id === sugar ? SUGARS[0] : SUGARS[1];
      var rObj = REAGENTS.filter(function (x) { return x.id === reagent; })[0] || REAGENTS[0];

      Object.keys(sBtns).forEach(function (k) { sBtns[k].className = k === sugar ? 'wk-btn is-active' : 'wk-btn'; });
      Object.keys(rBtns).forEach(function (k) { rBtns[k].className = k === reagent ? 'wk-btn is-active' : 'wk-btn'; });

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      svg.appendChild(el('rect', {
        x: 8, y: 8, width: 384, height: 204, rx: 12,
        fill: '#f8fafc', stroke: res.color, 'stroke-width': 2.5
      }));

      // Test tube
      svg.appendChild(el('rect', {
        x: 34, y: 36, width: 64, height: 148, rx: 28,
        fill: '#ffffff', stroke: '#334155', 'stroke-width': 2.5
      }));
      svg.appendChild(el('rect', {
        x: 37, y: 98, width: 58, height: 83, rx: 24,
        fill: res.liquid
      }));
      if (sugar === 'glucose' && reagent === 'agno3-nh3') {
        svg.appendChild(el('rect', {
          x: 40, y: 102, width: 10, height: 68, rx: 4,
          fill: '#94a3b8'
        }));
      }

      svg.appendChild(biText(252, 54, { vi: sObj.shortVi, en: sObj.shortEn }, { size: 20, weight: 700, fill: '#0f172a' }));
      svg.appendChild(biText(252, 112, { vi: rObj.vi, en: rObj.en }, { size: 19, fill: '#334155' }));
      svg.appendChild(biText(252, 170, { vi: res.obsShortVi, en: res.obsShortEn }, { size: 20, weight: 700, fill: res.color }));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({
        vi: res.obsVi + ' ' + res.eq,
        en: res.obsEn + ' ' + res.eq
      }, 'span'));
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c9-lipid-sugars/sugar-test', mount);
})(typeof window !== 'undefined' ? window : globalThis);
