/* [GPT] A right triangle and the converse check. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function hypotenuse(a, b) { return Math.hypot(a, b); }
  function isRight(a, b, c) {
    var s = [a, b, c].sort(function (x, y) { return x - y; });
    return s[0] > 0 && Math.abs(s[0] * s[0] + s[1] * s[1] - s[2] * s[2]) < 1e-9;
  }
  function triangleLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var graph = svg.create(400, 220, { alt: { vi: 'Tam giác vuông thay đổi theo độ dài hai cạnh', en: 'A right triangle with adjustable legs' } });
    var output = h('p.wk-readout', { 'aria-live': 'polite' });
    var comparison = h('p.wk-msg', { 'aria-live': 'polite' });
    var legs = [3, 4];
    var doneSent = {};
    function markDone(id) { if (!doneSent[id]) { doneSent[id] = true; ctx.done(id); } }
    function draw() {
      var width = 20 * legs[0], height = 20 * legs[1], x = 105, y = 180;
      KL.ui.clear(graph);
      graph.appendChild(el('path', { d: 'M' + x + ' ' + (y - height) + ' V' + y + ' h' + width + ' Z', fill: '#dbeafe', stroke: '#0369a1', 'stroke-width': 4 }));
      graph.appendChild(el('path', { d: 'M105 165 h15 v15', fill: 'none', stroke: '#0369a1', 'stroke-width': 2 }));
      var side = hypotenuse(width, height);          // chữ c đặt ngoài cạnh huyền, cách đều 24 px theo phương vuông góc
      [[x - 18, y - height / 2 + 7, legs[1]], [x + width / 2, y + 27, legs[0]], [x + width / 2 + 24 * height / side, y - height / 2 - 24 * width / side + 7, 'c']].forEach(function (t) {
        graph.appendChild(svg.biText(Math.round(t[0]), Math.round(t[1]), String(t[2]), { size: 21, weight: 700, fill: '#1e293b' }));
      });
      var length = hypotenuse(legs[0], legs[1]);
      var en = Number(length.toFixed(2)).toString();
      var relation = Number(en) === length ? '=' : '≈';
      KL.ui.clear(output);
      output.appendChild(bi({ vi: 'c ' + relation + ' ' + en.replace('.', ','), en: 'c ' + relation + ' ' + en }));
    }
    function slider(index, label) {
      return h('label.wk-group', null, [bi(label, 'span', 'wk-label'),
        h('input.wk-range', { type: 'range', min: 2, max: 7, step: 1, value: legs[index], oninput: function (e) {
          var before = legs[index];
          legs[index] = Number(e.target.value);
          draw();
          if (legs[index] > before) markDone('change');   // tăng so với ngay trước đó, không phải so với lúc mở
        } })]);
    }
    function testSides(a, b, c) {
      var right = isRight(a, b, c), mark = right ? ' = ' : ' ≠ ';
      KL.ui.clear(comparison);
      comparison.appendChild(bi({ vi: a + '² + ' + b + '²' + mark + c + '². ' + (right ? 'Tam giác vuông.' : 'Tam giác không vuông.'),
        en: a + '² + ' + b + '²' + mark + c + '². ' + (right ? 'Right triangle.' : 'No right angle.') }));
      if (a === 4 && b === 5 && c === 6) markDone('converse');
    }
    host.appendChild(graph);
    host.appendChild(h('div.wk-controls', null, [slider(0, { vi: 'Cạnh nằm ngang', en: 'Horizontal leg' }), slider(1, { vi: 'Cạnh thẳng đứng', en: 'Vertical leg' })]));
    host.appendChild(output);
    host.appendChild(h('div.wk-controls', null, [[3, 4, 5], [4, 5, 6]].map(function (sides) {
      return h('button.wk-btn', { type: 'button', onclick: function () { testSides.apply(null, sides); } }, sides.join(' · '));
    })));
    host.appendChild(comparison);
    draw();
  }
  triangleLab.model = { hypotenuse: hypotenuse, isRight: isRight };
  KL.registerWidget('m8-pythagoras/triangle-lab', triangleLab);
})(typeof window === 'undefined' ? globalThis : window);
