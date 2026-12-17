(function (root) {
  'use strict';
  var KL = root.KL;

  var SUBSTANCES = [
    {
      id: 'methane',
      vi: 'Methane (CH₄)',
      en: 'Methane (CH₄)',
      kind: 'alkane',
      decolor: false,
      bondVi: 'Chỉ có liên kết đơn',
      bondEn: 'Single bonds only',
      eq: 'CH₄ + Br₂ (dd) → không phản ứng',
      noteVi: 'Alkane chỉ có liên kết đơn bền nên không làm mất màu nước bromine.',
      noteEn: 'Alkanes have only single bonds and do not decolorize bromine water.'
    },
    {
      id: 'ethane',
      vi: 'Ethane (C₂H₆)',
      en: 'Ethane (C₂H₆)',
      kind: 'alkane',
      decolor: false,
      bondVi: 'Chỉ có liên kết đơn',
      bondEn: 'Single bonds only',
      eq: 'C₂H₆ + Br₂ (dd) → không phản ứng',
      noteVi: 'Ethane là alkane no, không có nối đôi nên nước bromine giữ màu da cam.',
      noteEn: 'Ethane is a saturated alkane, so bromine water stays orange-brown.'
    },
    {
      id: 'ethylene',
      vi: 'Ethylene (C₂H₄)',
      en: 'Ethylene (C₂H₄)',
      kind: 'alkene',
      decolor: true,
      bondVi: 'Có 1 nối đôi (C=C)',
      bondEn: 'Has 1 double bond',
      eq: 'C₂H₄ + Br₂ → C₂H₄Br₂',
      noteVi: 'Liên kết kém bền trong nối đôi C=C bị phá vỡ, cộng Br₂ làm mất màu nước bromine.',
      noteEn: 'The weaker bond in C=C breaks, adding Br₂ and turning bromine water colorless.'
    },
    {
      id: 'propylene',
      vi: 'Propylene (C₃H₆)',
      en: 'Propylene (C₃H₆)',
      kind: 'alkene',
      decolor: true,
      bondVi: 'Có 1 nối đôi (C=C)',
      bondEn: 'Has 1 double bond',
      eq: 'C₃H₆ + Br₂ → C₃H₆Br₂',
      noteVi: 'Tương tự ethylene, propylene là alkene có nối đôi C=C nên làm mất màu nước bromine.',
      noteEn: 'Like ethylene, propylene has a C=C double bond and decolorizes bromine water.'
    }
  ];

  var model = {
    substances: SUBSTANCES,
    decolorises: function (name) {
      var key = String(name || '').toLowerCase();
      for (var i = 0; i < SUBSTANCES.length; i++) {
        if (SUBSTANCES[i].id === key) return SUBSTANCES[i].decolor;
      }
      return false;
    },
    info: function (name) {
      var key = String(name || '').toLowerCase();
      for (var i = 0; i < SUBSTANCES.length; i++) {
        if (SUBSTANCES[i].id === key) return SUBSTANCES[i];
      }
      return SUBSTANCES[0];
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el, biText = KL.svg.biText;
    var current = 'methane';
    var seenAlkane = false;
    var seenAlkene = false;

    var wrap = h('div', { class: 'wk-wrap' });
    var btnRow = h('div', { class: 'wk-controls' });
    var btns = {};

    SUBSTANCES.forEach(function (s) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () {
          current = s.id;
          if (s.kind === 'alkane') seenAlkane = true;
          if (s.kind === 'alkene') seenAlkene = true;
          if (ctx && ctx.done) {
            ctx.done('c9al-t1');
            if (seenAlkane && seenAlkene) ctx.done('c9al-t2');
          }
          render();
        }
      }, bi({ vi: s.vi, en: s.en }, 'span'));
      btns[s.id] = b;
      btnRow.appendChild(b);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Thí nghiệm nhỏ nước bromine vào alkane và alkene',
        en: 'Bromine water test for alkanes and alkenes'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    wrap.appendChild(btnRow);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    function render() {
      var info = model.info(current);
      Object.keys(btns).forEach(function (k) {
        btns[k].className = k === current ? 'wk-btn is-active' : 'wk-btn';
      });

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      svg.appendChild(el('rect', {
        x: 8, y: 8, width: 384, height: 204, rx: 12,
        fill: '#f8fafc', stroke: info.decolor ? '#10b981' : '#d97706', 'stroke-width': 2.5
      }));

      // Test tube on the left
      svg.appendChild(el('rect', {
        x: 36, y: 58, width: 64, height: 136, rx: 28,
        fill: '#ffffff', stroke: '#334155', 'stroke-width': 2.5
      }));
      svg.appendChild(el('rect', {
        x: 39, y: 112, width: 58, height: 79, rx: 24,
        fill: info.decolor ? '#e0f2fe' : '#f59e0b'
      }));
      svg.appendChild(biText(68, 32, { vi: 'Nước Br₂', en: 'Br₂ water' }, { size: 19, weight: 700, fill: '#334155' }));

      // Result panel on the right
      svg.appendChild(biText(254, 54, { vi: info.vi, en: info.en }, { size: 20, weight: 700, fill: '#0f172a' }));
      svg.appendChild(biText(254, 108, { vi: info.bondVi, en: info.bondEn }, { size: 19, fill: '#334155' }));
      svg.appendChild(biText(
        254, 168,
        {
          vi: info.decolor ? 'Mất màu nước Br₂' : 'Giữ màu da cam',
          en: info.decolor ? 'Decolorizes Br₂' : 'Stays orange-brown'
        },
        { size: 20, weight: 700, fill: info.decolor ? '#047857' : '#b45309' }
      ));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({
        vi: info.eq + ' — ' + info.noteVi,
        en: info.eq + ' — ' + info.noteEn
      }, 'span'));
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c9-alkenes/bromine-test', mount);
})(typeof window !== 'undefined' ? window : globalThis);
