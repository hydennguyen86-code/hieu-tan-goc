/* [GPT] Connect the discriminant to intersections with the x-axis. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function solve(a, b, c) {
    if (a === 0) return null;
    var delta = b * b - 4 * a * c;
    if (delta < 0) return { delta: delta, roots: [] };
    if (delta === 0) return { delta: delta, roots: [(-b / (2 * a)) || 0] };
    var radius = Math.sqrt(delta);
    return { delta: delta, roots: [(-b - radius) / (2 * a), (-b + radius) / (2 * a)].sort(function (x, y) { return x - y; }) };
  }
  function rootsLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var plot = svg.create(400, 230, { alt: { vi: 'Đồ thị parabol và giao điểm trên trục hoành', en: 'Parabola and its x-intercepts' } });
    var output = h('p.wk-readout', { 'aria-live': 'polite' });
    var coefficients = [1, 0, 1];
    var minus = function (s) { return String(s).replace(/-/g, '−'); };

    function draw() {
      var a = coefficients[0], b = coefficients[1], c = coefficients[2];
      var result = solve(a, b, c);
      var path = '';
      for (var i = -100; i <= 100; i++) {
        var x = i / 25, y = a * x * x + b * x + c;
        path += (i === -100 ? 'M' : 'L') + (200 + 38 * x) + ' ' + (115 - 13 * y);
      }
      KL.ui.clear(plot);
      plot.appendChild(el('path', { d: 'M36 115 H367 M200 211 V20', fill: 'none', stroke: '#94a3b8', 'stroke-width': 2 }));
      plot.appendChild(svg.biText(375, 120, 'x', { size: 17 }));
      plot.appendChild(svg.biText(200, 16, 'y', { size: 17 }));
      plot.appendChild(el('path', { d: path, fill: 'none', stroke: '#6d28d9', 'stroke-width': 3 }));
      result.roots.forEach(function (x) {
        plot.appendChild(el('circle', { cx: 200 + 38 * x, cy: 115, r: 5, fill: '#c2410c' }));
      });
      KL.ui.clear(output);
      output.appendChild(bi({
        vi: 'Δ = ' + minus(result.delta) + ' · Số nghiệm thực: ' + result.roots.length,
        en: 'Δ = ' + minus(result.delta) + ' · Real roots: ' + result.roots.length
      }));
      if (result.roots.length === 1) ctx.done('tangent');
      if (result.roots.length === 2) ctx.done('cross');
    }
    var controls = ['a', 'b', 'c'].map(function (name, i) {
      var value = h('span.wk-value', null, String(coefficients[i]));
      var input = h('input.wk-range', { type: 'range', min: i === 0 ? 1 : -3, max: 3, step: 1, value: coefficients[i],
        oninput: function (e) { coefficients[i] = Number(e.target.value); value.textContent = minus(coefficients[i]); draw(); } });
      return h('label.wk-group', null, [h('span.wk-label', null, name), input, value]);
    });
    host.appendChild(plot);
    host.appendChild(h('div.wk-controls', null, controls));
    host.appendChild(output);
    draw();
  }
  rootsLab.model = { solve: solve };
  KL.registerWidget('m9-quadratic/roots-lab', rootsLab);
})(typeof window === 'undefined' ? globalThis : window);
