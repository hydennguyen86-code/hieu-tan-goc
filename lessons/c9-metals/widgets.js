/* A virtual cabinet of known comparisons; outcomes are qualitative. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var series = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'];

  function rank(symbol) { return series.indexOf(symbol); }
  function compare(a, b) {
    var left = rank(a), right = rank(b);
    return left < 0 || right < 0 ? null : Math.sign(right - left);
  }
  function predictsHydrogen(symbol) {
    return symbol !== 'H' && compare(symbol, 'H') === 1;
  }
  function predictsDisplacement(metal, saltMetal) {
    return metal !== 'H' && saltMetal !== 'H' && rank(metal) >= 3 && compare(metal, saltMetal) === 1;
  }

  var samples = [
    { id: 'zinc-acid', metal: 'Zn', label: 'Zn + HCl', acid: true },
    { id: 'copper-acid', metal: 'Cu', label: 'Cu + HCl', acid: true },
    { id: 'iron-salt', metal: 'Fe', saltMetal: 'Cu', label: 'Fe + CuSO₄' },
    { id: 'copper-salt', metal: 'Cu', saltMetal: 'Fe', label: 'Cu + FeSO₄' }
  ];

  function metalLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var status = h('div.wk-msg', { 'aria-live': 'polite' });
    var jar = S.create(400, 194, { alt: { vi: 'Cốc phản ứng mô phỏng', en: 'Virtual reaction beaker' } });
    var buttons = [];
    var controls = h('div.wk-seg');
    samples.forEach(function (sample, i) {
      var btn = h('button.wk-btn', { type: 'button', 'aria-pressed': 'false', onclick: function () {
        buttons.forEach(function (node, index) { node.setAttribute('aria-pressed', String(index === i)); });
        draw(sample);
        ctx.done(sample.id);
      } }, sample.label);
      buttons.push(btn);
      controls.appendChild(btn);
    });

    function draw(sample) {
      var reacts = sample && (sample.acid ? predictsHydrogen(sample.metal) :
        predictsDisplacement(sample.metal, sample.saltMetal));
      S.clear(jar);
      var fill = sample && sample.saltMetal === 'Cu' && !reacts ? '#bfdbfe' : '#ecfeff';
      if (sample && sample.saltMetal && (sample.saltMetal === 'Fe' || reacts)) fill = '#dcfce7';
      jar.appendChild(S.el('path', { d: 'M107 78h186v69a19 19 0 0 1-19 19H126a19 19 0 0 1-19-19z', fill: fill }));
      jar.appendChild(S.el('path', { d: 'M107 42v105a19 19 0 0 0 19 19h148a19 19 0 0 0 19-19V42',
        fill: 'none', stroke: '#475569', 'stroke-width': 3 }));
      if (!sample) return;
      jar.appendChild(S.el('rect', { x: 177, y: 133, width: 46, height: 15, rx: 4,
        fill: sample.metal === 'Cu' || reacts && !sample.acid ? '#b45309' : '#94a3b8' }));
      if (reacts && sample.acid) {
        [[187, 124, 5], [203, 111, 6], [185, 96, 7], [196, 76, 8]].forEach(function (bubble) {
          jar.appendChild(S.el('circle', { cx: bubble[0], cy: bubble[1], r: bubble[2], fill: '#ffffff', stroke: '#1d4ed8',
            'stroke-width': 2 }));
        });
      }
      var message = !reacts ? { vi: 'Không thấy phản ứng trong mô hình.', en: 'No reaction is shown in the model.' } :
        sample.acid ? { vi: 'Zn đứng trước H. Khí hydrogen thoát ra.', en: 'Zn is before H. Hydrogen gas is released.' } :
        { vi: 'Fe đứng trước Cu. Một lớp đồng bám trên sắt.', en: 'Fe is before Cu. A copper layer forms on the iron.' };
      KL.ui.clear(status).appendChild(bi(message));
    }
    host.appendChild(controls);
    host.appendChild(jar);
    host.appendChild(status);
    draw(null);
    return { destroy: function () {} };
  }

  metalLab.model = { rank: rank, compare: compare, predictsHydrogen: predictsHydrogen, predictsDisplacement: predictsDisplacement };
  KL.registerWidget('c9-metals/metal-lab', metalLab);
})(typeof window !== 'undefined' ? window : globalThis);
