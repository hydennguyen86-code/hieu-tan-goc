/* [GPT] Compare steady motion on one straight road. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function state(hours, following) {
    var fastDistance = 18 * hours;
    var slowDistance = 12 * hours;
    var slowPosition = 66 + (following ? slowDistance : -slowDistance);
    return { fast: fastDistance, slow: slowPosition, gap: slowPosition - fastDistance };
  }

  function metresPerMinute(kilometresPerHour) {
    return kilometresPerHour * 1000 / 60;
  }

  function travelLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var hours = 0, following = false;
    var graph = svg.create(400, 145, { alt: { vi: 'Hai xe trên cùng một đoạn đường', en: 'Two bikes on one road' } });
    var stats = h('p.wk-readout', { 'aria-live': 'polite' });
    var hourButtons = h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain({ vi: 'Số giờ', en: 'Hours' }) });
    var directionButtons = h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain({ vi: 'Hướng đi', en: 'Directions' }) });

    function draw() {
      var result = state(hours, following);
      KL.ui.clear(graph);
      graph.appendChild(el('path', { d: 'M31 75 H369', stroke: '#94a3b8', 'stroke-width': 5 }));
      [[result.fast, '#0369a1', 1], [result.slow, '#b45309', following ? 1 : -1]].forEach(function (bike) {
        var x = 32 + bike[0] * 3.7;
        var tip = x + 13 * bike[2];
        graph.appendChild(el('circle', { cx: x, cy: 75, r: 12, fill: bike[1] }));
        graph.appendChild(el('path', { d: 'M' + (x - 7 * bike[2]) + ' 45 H' + tip + ' l' + (-7 * bike[2]) + ' -5 m' + (7 * bike[2]) + ' 5 l' + (-7 * bike[2]) + ' 5', fill: 'none', stroke: bike[1], 'stroke-width': 3 }));
      });
      KL.ui.clear(stats);
      stats.appendChild(bi({ vi: 'Hai xe cách nhau ' + result.gap + ' km.', en: 'The bikes are ' + result.gap + ' km apart.' }));
      Array.prototype.forEach.call(hourButtons.children, function (button, i) {
        button.setAttribute('aria-pressed', String(hours === i));
      });
      Array.prototype.forEach.call(directionButtons.children, function (button, i) {
        button.setAttribute('aria-pressed', String(following === Boolean(i)));
      });
    }

    [0, 1, 2].forEach(function (n) {
      hourButtons.appendChild(h('button', { type: 'button', onclick: function () {
        hours = n;
        draw();
        if (hours === 2) ctx.done('longer');
      } }, bi({ vi: n + ' giờ', en: n + ' h' })));
    });
    [{ vi: 'Về phía nhau', en: 'Towards each other' }, { vi: 'Đuổi theo', en: 'Following' }].forEach(function (label, i) {
      directionButtons.appendChild(h('button', { type: 'button', onclick: function () {
        following = Boolean(i);
        draw();
        if (following) ctx.done('follow');
      } }, bi(label)));
    });
    host.appendChild(graph);
    host.appendChild(bi({ vi: 'Xe xanh 18 km/giờ · Xe cam 12 km/giờ', en: 'Blue bike 18 km/h · Orange bike 12 km/h' }, 'p', 'wk-label'));
    host.appendChild(h('div.wk-controls', null, [hourButtons, directionButtons]));
    host.appendChild(stats);
    draw();
  }

  travelLab.model = { state: state, metresPerMinute: metresPerMinute };
  KL.registerWidget('m5-speed/travel-lab', travelLab);
})(typeof window === 'undefined' ? globalThis : window);
