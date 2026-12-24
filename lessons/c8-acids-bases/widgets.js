/* Virtual pH dial. Sample numbers are illustrative, not measurements. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var samples = [
    { value: 2, task: 'acid', name: { vi: 'Nước chanh', en: 'Lemon juice' } },
    { value: 3, task: 'acid', name: { vi: 'Giấm', en: 'Vinegar' } },
    { value: 7, task: 'neutral', name: { vi: 'Nước tinh khiết', en: 'Pure water' } },
    { value: 12, name: { vi: 'Nước vôi trong', en: 'Limewater' } },
    { value: 10, task: 'base', name: { vi: 'Nước xà phòng', en: 'Soapy water' } }
  ];
  var kinds = {
    acid: { name: { vi: 'Tính acid', en: 'Acidic' }, color: { vi: 'Đỏ', en: 'Red' }, fill: '#dc2626' },
    neutral: { name: { vi: 'Trung tính (25 °C)', en: 'Neutral (25 °C)' }, color: { vi: 'Tím', en: 'Purple' }, fill: '#7c3aed' },
    base: { name: { vi: 'Tính base', en: 'Basic' }, color: { vi: 'Xanh', en: 'Blue' }, fill: '#2563eb' }
  };

  function classify(ph) {
    if (!Number.isFinite(ph)) return null;
    return ph < 7 ? 'acid' : ph > 7 ? 'base' : 'neutral';
  }

  function litmus(ph) {
    if (!Number.isFinite(ph)) return null;
    if (ph < 4.5) return 'red';
    if (ph > 8.3) return 'blue';
    return 'purple';
  }

  function phLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var display = S.create(400, 212, { alt: { vi: 'Thước pH, cốc dung dịch và màu giấy quỳ', en: 'pH ruler, solution beaker, and litmus colour' } });
    var text = h('div.wk-msg', { 'aria-live': 'polite' });
    var choices = h('div.wk-seg', { role: 'group', 'data-role': 'solution', 'aria-label': KL.i18n.plain({ vi: 'Chọn dung dịch', en: 'Choose a solution' }) });
    var buttons = [];
    var reported = {};

    samples.forEach(function (sample, i) {
      var btn = h('button.wk-btn', { type: 'button', 'data-value': sample.name.en, 'aria-pressed': 'false', onclick: function () {
        buttons.forEach(function (node, index) { node.setAttribute('aria-pressed', String(index === i)); });
        draw(sample.value);
        var taskId = sample.task;   // the solution named in the task text; limewater is only for exploring
        if (taskId && !reported[taskId]) {
          reported[taskId] = true;
          ctx.done(taskId);
        }
      } }, bi(sample.name));
      buttons.push(btn);
      choices.appendChild(btn);
    });

    function drawRulerBase() {
      for (var i = 0; i <= 14; i++) {
        var key = classify(i);
        display.appendChild(S.el('rect', { x: 20 + 24 * i, y: 42, width: 24, height: 22, fill: kinds[key].fill }));
      }
      [0, 7, 14].forEach(function (i) {
        var label = String(i);
        display.appendChild(S.biText(32 + 24 * i, 92, { vi: label, en: label }, { size: 23, fill: '#1e293b', weight: 800 }));
      });
    }

    function draw(ph) {
      S.clear(display);
      drawRulerBase();
      if (ph === null) {
        /* Waiting state before any click: draw dry purple strip above empty beaker */
        display.appendChild(S.el('path', { d: 'M158,130 V192 H242 V130', fill: '#f1f5f9', stroke: '#475569', 'stroke-width': 2.5 }));
        display.appendChild(S.el('rect', { x: 193, y: 112, width: 14, height: 42, rx: 3, fill: '#7c3aed', stroke: '#1e293b', 'stroke-width': 1.5 }));
        KL.ui.clear(text).appendChild(bi({
          vi: 'Chọn một dung dịch ở trên để nhúng giấy quỳ và xem vị trí trên thang pH.',
          en: 'Select a solution above to dip litmus paper and see its position on the pH scale.'
        }));
        return;
      }
      var kind = kinds[classify(ph)];
      var indicator = kinds[{ red: 'acid', purple: 'neutral', blue: 'base' }[litmus(ph)]];
      var x = 32 + 24 * ph;
      display.appendChild(S.el('path', { d: 'M' + (x - 8) + ',26 H' + (x + 8) + ' L' + x + ',38 Z', fill: '#1e293b' }));
      /* Glass beaker with liquid and dipped litmus strip */
      display.appendChild(S.el('path', { d: 'M158,144 H242 V192 H158 Z', fill: '#e0f2fe' }));
      display.appendChild(S.el('path', { d: 'M158,128 V192 H242 V128', fill: 'none', stroke: '#475569', 'stroke-width': 2.5 }));
      display.appendChild(S.el('rect', { x: 192, y: 110, width: 16, height: 34, rx: 2, fill: '#7c3aed' }));
      display.appendChild(S.el('rect', { x: 192, y: 144, width: 16, height: 36, rx: 2, fill: indicator.fill, stroke: '#1e293b', 'stroke-width': 1.2 }));
      var msg = {
        vi: 'pH gần ' + ph + ' · ' + kind.name.vi + ' · Giấy quỳ: ' + indicator.color.vi,
        en: 'pH about ' + ph + ' · ' + kind.name.en + ' · Litmus: ' + indicator.color.en
      };
      KL.ui.clear(text).appendChild(bi(msg));
    }

    host.appendChild(choices);
    host.appendChild(display);
    host.appendChild(text);
    draw(null);
    return { destroy: function () {} };
  }

  phLab.model = { classify: classify, litmus: litmus };
  KL.registerWidget('c8-acids-bases/ph-lab', phLab);
})(typeof window !== 'undefined' ? window : globalThis);
