/* Virtual pH dial. Sample numbers are illustrative, not measurements. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var samples = [
    { value: 2, name: { vi: 'Nước chanh', en: 'Lemon juice' } },
    { value: 3, name: { vi: 'Giấm', en: 'Vinegar' } },
    { value: 7, name: { vi: 'Nước tinh khiết', en: 'Pure water' } },
    { value: 8, name: { vi: 'Dung dịch baking soda', en: 'Baking soda solution' } },
    { value: 10, name: { vi: 'Nước xà phòng', en: 'Soapy water' } }
  ];
  var kinds = {
    acid: { name: { vi: 'Acid', en: 'Acidic' }, color: { vi: 'Đỏ', en: 'Red' }, fill: '#dc2626' },
    neutral: { name: { vi: 'Trung tính', en: 'Neutral' }, color: { vi: 'Tím', en: 'Purple' }, fill: '#7c3aed' },
    base: { name: { vi: 'Base', en: 'Basic' }, color: { vi: 'Xanh', en: 'Blue' }, fill: '#2563eb' }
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
    var display = S.create(400, 188, { alt: { vi: 'Thước pH và màu giấy quỳ', en: 'pH ruler and litmus colour' } });
    var text = h('div.wk-msg', { 'aria-live': 'polite' });
    var choices = h('div.wk-seg');
    var buttons = [];
    samples.forEach(function (sample, i) {
      var btn = h('button.wk-btn', { type: 'button', 'aria-pressed': 'false', onclick: function () {
        buttons.forEach(function (node, index) { node.setAttribute('aria-pressed', String(index === i)); });
        draw(sample.value);
        ctx.done(classify(sample.value));
      } }, bi(sample.name));
      buttons.push(btn);
      choices.appendChild(btn);
    });

    function draw(ph) {
      var kind = kinds[classify(ph)];
      var indicator = kinds[{ red: 'acid', purple: 'neutral', blue: 'base' }[litmus(ph)]];
      S.clear(display);
      for (var i = 0; i <= 14; i++) {
        var key = classify(i);
        display.appendChild(S.el('rect', { x: 20 + 24 * i, y: 48, width: 24, height: 22, fill: kinds[key].fill }));
      }
      [0, 7, 14].forEach(function (i) {
        var label = String(i);
        display.appendChild(S.biText(32 + 24 * i, 97, { vi: label, en: label }, { size: 20, fill: '#1e293b', weight: 800 }));
      });
      var x = 32 + 24 * ph;
      display.appendChild(S.el('path', { d: 'M' + (x - 8) + ' 34h16l-8 11z', fill: '#1e293b' }));
      display.appendChild(S.el('rect', { x: 126, y: 125, width: 148, height: 36, rx: 5, fill: indicator.fill,
        stroke: '#1e293b', 'stroke-width': 2 }));
      var msg = {
        vi: 'pH gần ' + ph + ' · ' + kind.name.vi + ' · Giấy quỳ: ' + indicator.color.vi,
        en: 'pH about ' + ph + ' · ' + kind.name.en + ' · Litmus: ' + indicator.color.en
      };
      KL.ui.clear(text).appendChild(bi(msg));
    }

    host.appendChild(choices);
    host.appendChild(display);
    host.appendChild(text);
    draw(7);
    return { destroy: function () {} };
  }

  phLab.model = { classify: classify, litmus: litmus };
  KL.registerWidget('c8-acids-bases/ph-lab', phLab);
})(typeof window !== 'undefined' ? window : globalThis);
