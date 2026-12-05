/* [GPT] Punnett square for one gene with two alleles. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function cross(left, right) {
    var counts = { AA: 0, Aa: 0, aa: 0 };
    var cells = left.split('').map(function (a) {
      return right.split('').map(function (b) {
        var pair = [a, b].sort().join('');
        counts[pair]++;
        return pair;
      });
    });
    return { rows: cells, counts: counts, yellow: counts.AA + counts.Aa, green: counts.aa };
  }
  function crossLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var genotypes = ['AA', 'Aa', 'aa'];
    var parents = ['AA', 'AA'];
    var diagram = svg.create(400, 250, { alt: { vi: 'Bảng ghép giao tử của hai cây bố mẹ', en: 'Gamete combinations from two parent plants' } });
    var report = h('p.wk-readout', { 'aria-live': 'polite' });

    function draw() {
      var result = cross(parents[0], parents[1]);
      KL.ui.clear(diagram);
      for (var i = 0; i < 2; i++) {
        diagram.appendChild(svg.biText(160 + 93 * i, 50, parents[1][i], { size: 24 }));
        diagram.appendChild(svg.biText(83, 113 + 74 * i, parents[0][i], { size: 24 }));
        for (var j = 0; j < 2; j++) {
          var x = 160 + j * 93, y = 105 + i * 74, pair = result.rows[i][j];
          diagram.appendChild(el('rect', { x: x - 45, y: y - 35, width: 90, height: 70, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1' }));
          diagram.appendChild(el('circle', { cx: x, cy: y, r: 27, fill: pair === 'aa' ? '#84cc16' : '#fbbf24', stroke: '#334155' }));
          diagram.appendChild(svg.biText(x, y + 8, pair, { size: 23 }));
        }
      }
      KL.ui.clear(report);
      report.appendChild(bi({ vi: result.yellow + ' ô hạt vàng · ' + result.green + ' ô hạt xanh',
        en: result.yellow + ' yellow · ' + result.green + ' green (of 4 boxes)' }));
      if (parents.includes('AA') && parents.includes('aa')) ctx.done('first');
      if (parents[0] === 'Aa' && parents[1] === 'Aa') ctx.done('second');
    }
    var controls = [{ vi: 'Cây thứ nhất', en: 'First parent' }, { vi: 'Cây thứ hai', en: 'Second parent' }].map(function (label, i) {
      return h('label.wk-group', null, [bi(label, 'span', 'wk-label'),
        h('select', { value: parents[i], onchange: function (event) {
          parents[i] = event.target.value;
          draw();
        } }, genotypes.map(function (type) { return h('option', { value: type }, type); }))]);
    });
    host.appendChild(h('div.wk-controls', null, controls));
    host.appendChild(diagram);
    host.appendChild(report);
    draw();
  }
  crossLab.model = { cross: cross };
  KL.registerWidget('b9-mendel/cross-lab', crossLab);
})(typeof window === 'undefined' ? globalThis : window);
