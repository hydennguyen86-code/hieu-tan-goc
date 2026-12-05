/* [GPT] Change an intercepted arc, then move the inscribed vertex. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function angleForArc(arc) { return arc / 2; }
  function geometry(arc, offset) {
    var cx = 200, cy = 107, radius = 74;
    return {
      a: KL.svg.onCircle(cx, cy, radius, 90 - arc / 2),
      b: KL.svg.onCircle(cx, cy, radius, 90 + arc / 2),
      c: KL.svg.onCircle(cx, cy, radius, 270 + offset),
      angle: angleForArc(arc)
    };
  }
  function arcLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var diagram = svg.create(400, 220, { alt: { vi: 'Góc ở tâm và góc nội tiếp cùng chắn một cung', en: 'Central and inscribed angles intercepting the same arc' } });
    var status = h('p.wk-readout', { 'aria-live': 'polite' });
    var arc = 80, offset = 0;
    function pair(p) { return p.x + ' ' + p.y; }
    function draw() {
      var g = geometry(arc, offset);
      KL.ui.clear(diagram);
      diagram.appendChild(el('circle', { cx: 200, cy: 107, r: 74, fill: '#f0f9ff', stroke: '#94a3b8', 'stroke-width': 2 }));
      diagram.appendChild(el('path', { d: 'M' + pair(g.a) + ' A74 74 0 0 1 ' + pair(g.b), fill: 'none', stroke: '#c2410c', 'stroke-width': 5 }));
      diagram.appendChild(el('path', { d: 'M' + pair(g.a) + ' L200 107 L' + pair(g.b), fill: 'none', stroke: '#6d28d9', 'stroke-width': 2 }));
      diagram.appendChild(el('path', { d: 'M' + pair(g.a) + ' L' + pair(g.c) + ' L' + pair(g.b), fill: 'none', stroke: '#0369a1', 'stroke-width': 3 }));
      [['A', g.a], ['B', g.b], ['C', g.c]].forEach(function (entry) {
        var p = entry[1];
        diagram.appendChild(el('circle', { cx: p.x, cy: p.y, r: 3, fill: '#1e293b' }));
        diagram.appendChild(svg.biText(200 + (p.x - 200) * 1.28, 112 + (p.y - 107) * 1.19, entry[0], { size: 17 }));
      });
      var centreLabel = svg.biText(180, 115, 'O', { size: 17 });
      centreLabel.setAttribute('paint-order', 'stroke');
      centreLabel.setAttribute('stroke', '#f0f9ff');
      centreLabel.setAttribute('stroke-width', '3');
      diagram.appendChild(centreLabel);
      KL.ui.clear(status);
      status.appendChild(bi({ vi: 'Cung AB ' + arc + '° · Góc ACB ' + g.angle + '°',
        en: 'Arc AB ' + arc + '° · Angle ACB ' + g.angle + '°' }));
    }
    host.appendChild(diagram);
    host.appendChild(h('div.wk-controls', null, [
      h('label.wk-group', null, [bi({ vi: 'Số đo cung AB', en: 'Measure of arc AB' }, 'span', 'wk-label'),
        h('input.wk-range', { type: 'range', min: 40, max: 180, step: 10, value: arc, oninput: function (e) {
          arc = Number(e.target.value);
          draw();
          if (arc === 180) ctx.done('diameter');
        } })]),
      h('label.wk-group', null, [bi({ vi: 'Vị trí đỉnh C', en: 'Position of C' }, 'span', 'wk-label'),
        h('input.wk-range', { type: 'range', min: -50, max: 50, step: 5, value: offset, oninput: function (e) {
          offset = Number(e.target.value);
          draw();
          if (offset) ctx.done('move');
        } })])
    ]));
    host.appendChild(status);
    draw();
  }
  arcLab.model = { angleForArc: angleForArc, geometry: geometry };
  KL.registerWidget('m9-inscribed-angles/arc-lab', arcLab);
})(typeof window === 'undefined' ? globalThis : window);
