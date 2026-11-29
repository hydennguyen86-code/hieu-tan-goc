(function (root) {
  'use strict';
  var KL = root.KL;
  var MIDDLE = { x: 320, y: 160 };
  var HALF_LENGTH = 70;
  var POINTS = [
    { id: 'west', x: 135, y: 160, label: { vi: 'Bên trái', en: 'Left' } },
    { id: 'north', x: 320, y: 68, label: { vi: 'Phía trên', en: 'Above' } },
    { id: 'east', x: 505, y: 160, label: { vi: 'Bên phải', en: 'Right' } },
    { id: 'south', x: 320, y: 252, label: { vi: 'Phía dưới', en: 'Below' } }
  ];
  var INK = '#172554', SOUTH = '#1d4ed8', NORTH = '#b91c1c';

  // Two opposite effective poles model the exterior of a bar magnet qualitatively.
  function fieldAt(x, y, flipped) {
    var leftX = MIDDLE.x - HALF_LENGTH;
    var rightX = MIDDLE.x + HALF_LENGTH;
    var dy = y - MIDDLE.y;
    var leftDistance = Math.hypot(x - leftX, dy);
    var rightDistance = Math.hypot(x - rightX, dy);
    var leftWeight = 1 / Math.pow(Math.max(leftDistance, 1), 3);
    var rightWeight = 1 / Math.pow(Math.max(rightDistance, 1), 3);
    var sign = flipped ? -1 : 1;
    return {
      x: sign * ((x - rightX) * rightWeight - (x - leftX) * leftWeight),
      y: sign * dy * (rightWeight - leftWeight)
    };
  }

  // Equal and opposite forces on the two bars. Length is a visual index, not a measurement.
  function forcePair(samePole, gap) {
    var size = 12 + 35 * Math.pow(60 / gap, 2);
    var sign = samePole ? -1 : 1;
    return { left: sign * size, right: -sign * size };
  }

  function lab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, I = KL.i18n;
    var mode = 'force', samePole = false, gap = 126, flipped = false, point = POINTS[2];
    var compared = {}, visited = {};
    var observation;
    var svg = S.create(640, 320, { alt: { vi: 'Bàn thử nam châm và la bàn', en: 'Magnet and compass lab' } });
    var forceHead = S.arrowMarker(svg, SOUTH, { size: 10 });
    var fieldHead = S.arrowMarker(svg, '#64748b', { size: 6 });
    var scene = el('g');
    svg.appendChild(scene);

    KL.ui.addStyle('p7-magnet', '.mg-controls{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}.mg-controls button{min-height:44px}.mg-plot{margin:.6rem 0}');
    function button(role, value, label, handler) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, 'data-value': value, onclick: handler }, bi(label));
    }

    var forceMode = button('mode', 'force', { vi: 'Thử hút và đẩy', en: 'Test attraction and repulsion' }, function () { mode = 'force'; draw(); });
    var fieldMode = button('mode', 'field', { vi: 'Dò từ trường', en: 'Probe the field' }, function () { mode = 'field'; draw(); });
    var flipBar = button('flip-pole', 'flip', { vi: 'Lật thanh bên phải', en: 'Flip the right magnet' }, function () { samePole = !samePole; draw(); });
    var near = button('gap', 'near', { vi: 'Đặt gần', en: 'Move closer' }, function () { gap = 60; draw(); });
    var far = button('gap', 'far', { vi: 'Đặt xa', en: 'Move farther' }, function () { gap = 126; draw(); });
    var forceControls = h('div.mg-controls', null, [flipBar, near, far]);
    var pointButtons = POINTS.map(function (place) {
      return button('probe', place.id, place.label, function () { choose(place); });
    });
    var fieldControls = h('div.mg-controls', null, pointButtons.concat([
      button('flip-field', 'flip', { vi: 'Đảo đầu thanh nam châm', en: 'Reverse the magnet' }, function () {
        flipped = !flipped;
        draw();
        ctx.done('reverse');
      })
    ]));
    var output = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'observation' });

    function pressed(control, on) { control.setAttribute('aria-pressed', String(on)); }
    function choose(place) {
      point = place;
      visited[place.id] = true;
      draw();
      if (Object.keys(visited).length >= 3) ctx.done('probe');
    }

    function line(x1, y1, x2, y2, color, width, marker) {
      scene.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: color, 'stroke-width': width, 'marker-end': marker }));
    }

    function bar(x, y, width, reverse) {
      var labels = reverse ? ['N', 'S'] : ['S', 'N'];
      labels.forEach(function (letter, i) {
        var start = x + i * width / 2;
        scene.appendChild(el('rect', { x: start, y: y, width: width / 2, height: 44, rx: 3, fill: letter === 'N' ? NORTH : SOUTH }));
        scene.appendChild(S.biText(start + width / 4, y + 29, letter, { size: 21, fill: '#fff', weight: 800 }));
      });
    }

    function drawForces() {
      var a = 320 - gap / 2, b = 320 + gap / 2;
      var f = forcePair(samePole, gap);
      bar(a - 160, 120, 160, false);
      bar(b, 120, 160, samePole);
      [a - 80, b + 80].forEach(function (x, i) {
        line(x, 220, x + (i ? f.right : f.left), 220, SOUTH, 4, forceHead);
      });
      scene.appendChild(S.biText(320, 274, { vi: 'Mũi tên biểu diễn lực trên mỗi thanh', en: 'Arrows show the force on each magnet' }, { size: 18, fill: INK, weight: 700 }));
      compared[(samePole ? 'same' : 'opposite') + gap] = true;
      if (compared.same126 && compared.opposite126 || compared.same60 && compared.opposite60) ctx.done('poles');
      if (compared.same126 && compared.same60 || compared.opposite126 && compared.opposite60) ctx.done('distance');
      return samePole ? { vi: 'Hai cực N đối diện. Hai thanh đẩy nhau.', en: 'The N poles face each other. The magnets repel.' } :
        { vi: 'Cực N đối diện cực S. Hai thanh hút nhau.', en: 'An N pole faces an S pole. The magnets attract.' };
    }

    function fieldArrow(x, y) {
      var vector = fieldAt(x, y, flipped);
      var length = Math.hypot(vector.x, vector.y);
      line(x, y, x + 15 * vector.x / length, y + 15 * vector.y / length, '#64748b', 2.5, fieldHead);
    }

    function drawField() {
      [55, 105, 215, 265].forEach(function (y) {
        for (var x = 65; x <= 575; x += 51) fieldArrow(x, y);
      });
      [75, 184, 435, 553].forEach(function (x) { fieldArrow(x, MIDDLE.y); });
      bar(250, 138, 140, flipped);
      POINTS.forEach(function (place) {
        scene.appendChild(el('circle', { cx: place.x, cy: place.y, r: 28, fill: place === point ? '#dbeafe' : '#fff',
          stroke: place === point ? INK : '#64748b', 'stroke-width': place === point ? 3 : 2,
          'stroke-dasharray': place === point ? null : '3 4', class: 'mg-plot', cursor: 'pointer',
          onclick: function () { choose(place); } }));
      });
      var direction = fieldAt(point.x, point.y, flipped);
      var angle = Math.atan2(direction.y, direction.x) * 180 / Math.PI;
      var needle = el('g', { transform: 'translate(' + point.x + ' ' + point.y + ') rotate(' + angle + ')', 'pointer-events': 'none', 'data-role': 'needle' });
      needle.appendChild(el('path', { d: 'M0,-6 L20,0 L0,6 Z', fill: NORTH }));
      needle.appendChild(el('path', { d: 'M0,-6 L-20,0 L0,6 Z', fill: SOUTH }));
      scene.appendChild(needle);
      var northTip = S.biText(point.x + (direction.x < 0 ? -17 : 17), point.y - 9, 'N', { size: 13, fill: INK, weight: 800 });
      northTip.setAttribute('pointer-events', 'none');
      scene.appendChild(northTip);
      var heading = direction.x < 0 ? { vi: 'trái', en: 'left' } : { vi: 'phải', en: 'right' };
      return { vi: point.label.vi + '. Đầu N của kim chỉ sang ' + heading.vi + '.', en: point.label.en + '. The north end of the needle points to the ' + heading.en + '.' };
    }

    function draw() {
      S.clear(scene);
      scene.appendChild(el('rect', { width: 640, height: 320, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      pressed(forceMode, mode === 'force');
      pressed(fieldMode, mode === 'field');
      forceControls.hidden = mode !== 'force';
      fieldControls.hidden = mode !== 'field';
      // The layout classes set display, so make the inactive controls truly hidden.
      forceControls.style.display = forceControls.hidden ? 'none' : '';
      fieldControls.style.display = fieldControls.hidden ? 'none' : '';
      pressed(near, gap === 60);
      pressed(far, gap === 126);
      pointButtons.forEach(function (control, i) { pressed(control, POINTS[i] === point); });
      observation = mode === 'force' ? drawForces() : drawField();
      KL.ui.clear(output);
      output.appendChild(bi(observation));
      svg.setAttribute('aria-label', I.plain(observation));
    }
    host.appendChild(h('div.mg-controls', null, [forceMode, fieldMode]));
    host.appendChild(svg);
    host.appendChild(forceControls);
    host.appendChild(fieldControls);
    host.appendChild(output);
    draw();
    ctx.onLang(function () { svg.setAttribute('aria-label', I.plain(observation)); });
  }

  lab.model = { forcePair: forcePair, fieldAt: fieldAt };
  KL.registerWidget('p7-magnet/lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);
