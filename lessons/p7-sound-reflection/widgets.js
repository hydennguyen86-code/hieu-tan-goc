(function (root) {
  'use strict';
  var KL = root.KL;
  var SPEED = 343;
  var SURFACES = { hard: 0.80, panel: 0.20 };
  var DIRECT_END = 60;
  var RULER_Y = 282;

  // One normal-incidence return, with source and listener at the same location.
  // The illustrative fractions isolate the wall effect and omit geometric spreading.
  function measure(distance, surface) {
    return { path: 2 * distance, delayMs: 2000 * distance / SPEED, returnFraction: SURFACES[surface] };
  }

  function lab(host, ctx) {
    var S = KL.svg, ui = KL.ui, h = ui.h, bi = ui.bi;
    var distance = 6, surface = 'hard';
    var explored = new Set();
    var title = { vi: 'Đường đi của âm và thời điểm âm tới tai', en: 'Sound paths and arrival times at the ear' };
    var svg = S.create(640, 310, { alt: title });
    var out = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'observation' });
    var scene = S.el('g');
    var arrow = S.arrowMarker(svg, '#075985');
    var returnArrow = S.arrowMarker(svg, '#9a3412');
    svg.appendChild(scene);

    function button(role, value, label, click) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, 'data-value': value, onclick: click }, bi(label));
    }

    var distances = [
      button('echo-distance', '6', { vi: 'Gần · 6 m', en: 'Near · 6 m' }, function () { distance = 6; render(); }),
      button('echo-distance', '30', { vi: 'Xa · 30 m', en: 'Far · 30 m' }, function () { distance = 30; render(); })
    ];
    var surfaces = [
      button('echo-surface', 'hard', { vi: 'Tường cứng', en: 'Hard wall' }, function () { surface = 'hard'; render(); }),
      button('echo-surface', 'panel', { vi: 'Tường có tấm tiêu âm', en: 'Wall with an acoustic panel' }, function () { surface = 'panel'; render(); })
    ];
    function group(label, buttons) {
      return h('div.wk-group', null, [bi(label, 'p', 'wk-label'), h('div.wk-seg', null, buttons)]);
    }

    function shape(tag, attrs) { scene.appendChild(S.el(tag, attrs)); }
    function line(x1, y1, x2, y2, color, width, marker, dashed) {
      shape('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: color, 'stroke-width': width,
        'marker-end': marker, 'stroke-dasharray': dashed ? '9 6' : null });
    }
    function label(x, y, text, color, size) {
      scene.appendChild(S.biText(x, y, text, { size: size, fill: color, weight: 700 }));
    }
    function px(ms) { return 76 + ms * 2.12; }

    function render() {
      var result = measure(distance, surface);
      var wall = distance === 6 ? 213 : 558;
      var returnedWidth = 2 + 7 * result.returnFraction;
      var blue = '#075985', brown = '#9a3412', ink = '#172554';

      S.clear(scene);
      shape('rect', { width: 640, height: 310, rx: 13, fill: '#f8fafc' });
      shape('circle', { cx: 67, cy: 86, r: 24, fill: '#dbeafe', stroke: blue, 'stroke-width': 2 });
      shape('path', { d: 'M60 82q1-10 9-9q9 1 7 11q-2 5-6 6q-2 2-2 6q-6 5-8-1', fill: 'none', stroke: blue, 'stroke-width': 2.5 });
      shape('rect', { x: wall, y: 36, width: 18, height: 113, rx: 4, fill: '#475569' });
      if (surface === 'panel') {
        shape('path', { d: 'M' + wall + ',44 l-8,8 8,8 -8,8 8,8 -8,8 8,8 -8,8 8,8 -8,8 8,8 -8,8 8,8',
          fill: 'none', stroke: '#9a3412', 'stroke-width': 4 });
      }
      line(98, 65, wall - 12, 65, blue, 4, arrow);
      line(wall - 12, 110, 99, 110, brown, returnedWidth, returnArrow, true);
      label(70, 142, { vi: 'Nguồn / tai', en: 'Source / ear' }, ink, 14);
      label(wall + 8, 17, { vi: 'Tường', en: 'Wall' }, ink, 14);
      label((98 + wall) / 2, 144, distance + ' m', ink, 16);

      label(320, 188, { vi: 'Hai tín hiệu đến tai', en: 'Two signals at the ear' }, ink, 17);
      line(px(0), 226, px(DIRECT_END), 226, blue, 9);
      line(px(result.delayMs), 253, px(result.delayMs + DIRECT_END), 253, brown, returnedWidth, null, true);
      line(px(0), RULER_Y, px(250), RULER_Y, '#64748b', 1.5);
      [0, 50, 100, 150, 200, 250].forEach(function (ms) {
        line(px(ms), RULER_Y - 7, px(ms), RULER_Y + 2, '#64748b', 1.5);
        label(px(ms), 302, ms === 250 ? ms + ' ms' : String(ms), ink, 12);
      });
      distances.forEach(function (b) { b.setAttribute('aria-pressed', Number(b.dataset.value) === distance); });
      surfaces.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.value === surface); });

      var delay = Math.round(result.delayMs);
      var fraction = Math.round(result.returnFraction * 100);
      var separated = result.delayMs >= DIRECT_END;
      var state = separated ? { vi: 'Hai vạch tách nhau theo thời gian.', en: 'The bars are separated in time.' } :
        { vi: 'Hai vạch chồng thời gian.', en: 'The bars overlap in time.' };
      var observation = {
        vi: 'Âm về sau ' + delay + ' ms. Phần năng lượng dội tại tường: ' + fraction + '% (minh hoạ). ' + state.vi,
        en: 'The return is delayed by ' + delay + ' ms. Energy reflected at the wall: ' + fraction + '% (illustrative). ' + state.en
      };
      svg.setAttribute('aria-label', KL.i18n.plain({ vi: title.vi + '. ' + observation.vi, en: title.en + '. ' + observation.en }));
      ui.clear(out).appendChild(bi(observation));

      explored.add(distance + ':' + surface);
      if (explored.has('6:hard') && explored.has('30:hard')) ctx.done('compare-distance');
      if (explored.has('30:hard') && explored.has('30:panel')) ctx.done('compare-panel');
    }

    host.appendChild(h('div.wk-controls', null, [
      group({ vi: 'Khoảng cách đến tường', en: 'Distance to the wall' }, distances),
      group({ vi: 'Bề mặt tường', en: 'Wall surface' }, surfaces)
    ]));
    host.appendChild(svg);
    host.appendChild(bi({ vi: 'Nét liền: âm đi hoặc đến trực tiếp. Nét đứt: âm dội về.',
      en: 'Solid: outgoing or direct sound. Dashed: returning sound.' }, 'p', 'muted small'));
    host.appendChild(out);
    render();
    ctx.onLang(render);
  }

  lab.model = { measure: measure };
  KL.registerWidget('p7-sound-reflection/echo-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);
