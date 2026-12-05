/* [GPT] Compare triangles at a common scale, then place their angle wedges along a line. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, PI = Math.PI;

  function fromSides(ab, ac, bc) {
    var x = (ab * ab + ac * ac - bc * bc) / (2 * ab);
    return [[0, 0], [ab, 0], [x, Math.sqrt(ac * ac - x * x)]];
  }

  function sameSize(left, right) {
    return left.every(function (point, i) {
      var j = (i + 1) % 3;
      var a = Math.hypot(left[j][0] - point[0], left[j][1] - point[1]);
      var b = Math.hypot(right[j][0] - right[i][0], right[j][1] - right[i][1]);
      return Math.abs(a - b) < 1e-8;
    });
  }

  function angles(points) {
    return points.map(function (p, i) {
      var a = points[(i + 1) % 3], b = points[(i + 2) % 3];
      var ux = a[0] - p[0], uy = a[1] - p[1];
      var vx = b[0] - p[0], vy = b[1] - p[1];
      return Math.atan2(Math.abs(ux * vy - uy * vx), ux * vx + uy * vy) * 180 / PI;
    });
  }

  function place(points, center, scale, degrees) {
    var theta = degrees * PI / 180;
    var cos = Math.cos(theta), sin = Math.sin(theta);
    var mid = points.reduce(function (s, p) { return [s[0] + p[0] / 3, s[1] + p[1] / 3]; }, [0, 0]);
    return points.map(function (p) {
      var x = scale * (p[0] - mid[0]), y = scale * (p[1] - mid[1]);
      return [center[0] + x * cos - y * sin, center[1] - x * sin - y * cos];
    });
  }

  function wedge(x, y, radius, start, end) {
    var a = S.onCircle(x, y, radius, 90 - start), b = S.onCircle(x, y, radius, 90 - end);
    return 'M' + x + ',' + y + 'L' + a.x + ',' + a.y + 'A' + radius + ',' + radius + ' 0 0 0 ' + b.x + ',' + b.y + 'Z';
  }

  var SMALL = fromSides(4, 3, 5);
  var SHAPES = {
    turn: { vi: 'Xoay miếng bìa', en: 'Turn the cutout', left: SMALL, right: SMALL, rotation: 208 },
    grow: { vi: 'Phóng to miếng bìa', en: 'Enlarge the cutout', left: SMALL, right: fromSides(6, 4.5, 7.5), rotation: 0 },
    swing: { vi: 'Hai cạnh, góc không xen', en: 'Two sides, non-included angle', left: [[0, 0], [4, 3], [3, 0]], right: [[0, 0], [4, 3], [5, 0]], rotation: 0 }
  };
  var ANGLES = [[0, 0], [5, 0], [2, 3]];
  var COLORS = ['#b45309', '#0369a1', '#7e22ce'];

  function overlay(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var scene = h('div'), output = h('div.wk-msg', { 'aria-live': 'polite' });
    var active = 'turn', aligned = false;
    var choices = Object.keys(SHAPES).concat('angles').map(function (id) {
      var name = SHAPES[id] || { vi: 'Ghép ba góc', en: 'Join the angles' };
      return h('button.wk-btn', { type: 'button', 'data-shape': id, onclick: function () {
        active = id;
        aligned = false;
        paint();
      } }, bi(name));
    });
    var compare = h('button.wk-btn', { type: 'button', 'data-action': 'align', onclick: function () {
      aligned = !aligned;
      paint();
      if (aligned) ctx.done(active);
    } });

    function draw(points, center, rotation, names, color, dashed) {
      var path = place(points, center, 20, rotation);
      var mid = center;
      var shape = '<polygon points="' + path.join(' ') + '" fill="' + color + '" fill-opacity=".13" stroke="' + color +
        '" stroke-width="3" ' + (dashed ? 'stroke-dasharray="8 4"' : '') + '/>';
      if (!names) return shape;
      return shape + path.map(function (p, i) {
        var dist = Math.hypot(p[0] - mid[0], p[1] - mid[1]);
        return S.t(p[0] + 15 * (p[0] - mid[0]) / dist, p[1] + 15 * (p[1] - mid[1]) / dist + 5, names[i], names[i],
          { size: 18, fill: color, weight: 800 });
      }).join('');
    }

    function paint() {
      choices.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.shape === active)); });
      compare.setAttribute('aria-pressed', String(aligned));
      KL.ui.clear(compare).appendChild(bi(active === 'angles' ? { vi: 'Ghép góc', en: 'Join angles' } : { vi: 'Đặt chồng', en: 'Overlay' }));
      var svg, alt, message;
      if (active === 'angles') {
        var points = place(ANGLES, [200, 97], 31, 0);
        var measures = angles(ANGLES), previous = 0;
        if (aligned) {
          svg = '<path d="M65,150H335" stroke="#334155" stroke-width="3"/>' + measures.map(function (angle, i) {
            var path = wedge(200, 150, 64, previous, previous + angle);
            previous += angle;
            return '<path d="' + path + '" fill="' + COLORS[i] + '" fill-opacity=".25" stroke="' + COLORS[i] + '" stroke-width="3"/>';
          }).join('') + S.t(200, 184, '180°', '180°', { size: 22, weight: 800 });
          alt = { vi: 'Ba góc màu ghép vừa một góc bẹt.', en: 'The three coloured angles fit exactly into a straight angle.' };
        } else {
          svg = '<polygon points="' + points.join(' ') + '" fill="#fff" stroke="#334155" stroke-width="3"/>' +
            points.map(function (vertex, i) {
              var target = points[(i + 1) % 3], start = Math.atan2(vertex[1] - target[1], target[0] - vertex[0]) * 180 / PI;
              return '<path d="' + wedge(vertex[0], vertex[1], 22, start, start + measures[i]) + '" fill="' + COLORS[i] + '" fill-opacity=".25" stroke="' + COLORS[i] + '" stroke-width="2"/>';
            }).join('');
          alt = { vi: 'Một tam giác có ba góc được tô ba màu.', en: 'A triangle with three differently coloured corners.' };
        }
        message = aligned ? alt : { vi: 'Bấm Ghép góc và nhìn cạnh ngoài của ba góc.', en: 'Press Join angles and look at their outer rays.' };
      } else {
        var pair = SHAPES[active], left = aligned ? [200, 99] : [92, 99], right = aligned ? left : [294, 99];
        if (aligned) {
          // Equalise the projected position of vertex A without changing the scale.
          var a = place(pair.left, left, 20, 0)[0], d = place(pair.right, right, 20, 0)[0];
          right = [right[0] + a[0] - d[0], right[1] + a[1] - d[1]];
        }
        svg = draw(pair.left, left, 0, 'ABC', '#0369a1', false) +
          draw(pair.right, right, aligned ? 0 : pair.rotation, aligned ? null : 'DEF', '#b45309', true);
        var matches = aligned && sameSize(pair.left, pair.right);
        alt = matches ? { vi: 'Đường viền liền và đường viền đứt trùng khít nhau.', en: 'The solid and dashed outlines match exactly.' }
          : aligned ? { vi: 'Đường viền liền và đường viền đứt không trùng khít.', en: 'The solid and dashed outlines do not match.' }
          : { vi: 'Hai tam giác cùng tỉ lệ vẽ, đường viền liền xanh và đường viền đứt cam.', en: 'Two triangles at a common scale, one solid blue and one dashed orange.' };
        message = aligned ? alt : { vi: 'Bấm Đặt chồng để đưa hai đỉnh A và D về cùng chỗ, cùng hướng cạnh AB và DE.', en: 'Press Overlay to line up A with D and turn AB and DE in the same direction.' };
      }
      KL.ui.clear(scene).innerHTML = S.card(svg, 202);
      scene.firstChild.setAttribute('role', 'img');
      scene.firstChild.setAttribute('aria-label', KL.i18n.plain(alt));
      KL.ui.clear(output).appendChild(bi(message));
    }

    host.appendChild(h('div.wk-control', null, choices));
    host.appendChild(scene);
    host.appendChild(compare);
    host.appendChild(output);
    paint();
    return { destroy: function () {} };
  }

  overlay.model = { fromSides: fromSides, angles: angles, sameSize: sameSize, place: place, wedge: wedge, shapes: SHAPES };
  KL.registerWidget('m7-congruent-triangles/overlay', overlay);
})(typeof window !== 'undefined' ? window : globalThis);
