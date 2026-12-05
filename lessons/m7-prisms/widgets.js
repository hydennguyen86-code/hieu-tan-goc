/* [GPT] Build a right prism, then unfold its lateral faces or show unit-height layers. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var BASES = {
    box: { vi: 'Hộp chữ nhật', en: 'Rectangular box', points: [[0, 0], [4, 0], [4, 3], [0, 3]], height: 5 },
    cube: { vi: 'Lập phương', en: 'Cube', points: [[0, 0], [3, 0], [3, 3], [0, 3]], height: 3 },
    triangle: { vi: 'Đáy tam giác', en: 'Triangle base', points: [[0, 0], [4, 0], [4, 3]], height: 4 },
    trapezoid: { vi: 'Đáy hình thang', en: 'Trapezium base', points: [[0, 0], [6, 0], [6, 4], [3, 4]], height: 4 }
  };
  var FILLS = ['#bfdbfe', '#a5f3fc', '#c4b5fd', '#bae6fd'];
  var STROKES = ['#0369a1', '#0e7490', '#6d28d9', '#0c4a6e'];
  var INK = '#1e293b';

  function measure(points, height) {
    var twiceArea = 0, perimeter = 0, sides = [];
    points.forEach(function (p, i) {
      var next = points[(i + 1) % points.length], length = Math.hypot(next[0] - p[0], next[1] - p[1]);
      twiceArea += p[0] * next[1] - p[1] * next[0];
      perimeter += length;
      sides.push(length);
    });
    var area = Math.abs(twiceArea) / 2;
    return { baseArea: area, perimeter: perimeter, sides: sides, lateralArea: perimeter * height, volume: area * height };
  }

  function line(a, b, color, width, dashed) {
    return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' +
      color + '" stroke-width="' + width + '"' + (dashed ? ' stroke-dasharray="5 4"' : '') + '/>';
  }

  function face(points, fill, color, kind) {
    return '<polygon points="' + points.join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="2.5" stroke-linejoin="round" data-face="' + kind + '"/>';
  }

  function label(x, y, vi, en, color) {
    return S.t(x, y, vi, en || vi, { size: 18, weight: 800, fill: color || INK });
  }

  function solid(points, h, layers, labels) {
    var maxX = Math.max.apply(null, points.map(function (p) { return p[0] + p[1] * 0.52; }));
    var maxY = Math.max.apply(null, points.map(function (p) { return p[1] * 0.40; }));
    var u = Math.min(215 / maxX, 134 / (h + maxY));
    var x = (400 - maxX * u) / 2 - 13, y = 172;
    function at(level) {
      return points.map(function (p) { return [x + u * (p[0] + p[1] * 0.52), y - u * (level + p[1] * 0.40)]; });
    }
    var low = at(0), high = at(h), out = face(low, '#ecfeff', '#475569', 'bottom');
    // This projection exposes edge 0 (front) and edge 1 (right) for all four preset bases.
    for (var i = 1; i >= 0; i--) {
      var j = i + 1;
      out += face([low[i], low[j], high[j], high[i]], FILLS[i], STROKES[i], 'lateral');
      if (layers) {
        for (var k = 1; k < h; k++) {
          var slice = at(k);
          out += line(slice[i], slice[j], STROKES[i], 1.5, true);
        }
      }
    }
    out += face(high, '#fef3c7', '#92400e', 'top');
    if (labels) {
      out += label((low[0][0] + low[1][0]) / 2, 196, points[1][0] + ' cm');
      var rightX = Math.max.apply(null, low.map(function (p) { return p[0]; })) + 11;
      out += line([rightX, low[1][1]], [rightX, high[1][1]], '#b45309', 2, true) +
        label(rightX + 25, (low[1][1] + high[1][1]) / 2 + 5, h + ' cm', '', '#92400e');
    }
    return S.card(out, 215);
  }

  function net(points, h) {
    var dims = measure(points, h), u = Math.min(327 / dims.perimeter, 108 / h);
    var x = (400 - dims.perimeter * u) / 2, y = 44, out = '';
    dims.sides.forEach(function (length, i) {
      out += '<rect x="' + x + '" y="' + y + '" width="' + length * u + '" height="' + h * u + '" fill="' +
        FILLS[i] + '" stroke="' + STROKES[i] + '" stroke-width="2" data-side="' + length + '"/>' +
        label(x + length * u / 2, y - 9, String(length));
      x += length * u;
    });
    return S.card(out + label(200, 177, dims.perimeter + ' cm × ' + h + ' cm'), 216);
  }

  function baseFigure(points) {
    var width = Math.max.apply(null, points.map(function (p) { return p[0]; }));
    var depth = Math.max.apply(null, points.map(function (p) { return p[1]; }));
    var u = Math.min(164 / width, 118 / depth), left = 200 - width * u / 2, bottom = 166;
    var xy = points.map(function (p) { return [left + p[0] * u, bottom - p[1] * u]; });
    var out = face(xy, '#fef3c7', '#92400e', 'cross-section');
    var measures = measure(points, 1);
    measures.sides.forEach(function (side, i) {
      var a = xy[i], b = xy[(i + 1) % xy.length], dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
      out += label((a[0] + b[0]) / 2 - dy / length * 24, (a[1] + b[1]) / 2 + dx / length * 22 + 5, side + ' cm');
    });
    if (points.length === 3) {
      out += '<path d="M' + (xy[1][0] - 13) + ',' + bottom + 'v-13h13" fill="none" stroke="#92400e" stroke-width="2"/>';
    }
    return S.card(out);
  }

  function netLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, key = 'box', height = BASES[key].height, view = 'solid';
    var scene = h('div'), readout = h('div.wk-msg', { 'aria-live': 'polite' });
    var shapes = Object.keys(BASES).map(function (id) {
      return h('button.wk-btn', { type: 'button', 'data-base': id, onclick: function () {
        key = id; height = BASES[id].height; paint();
      } }, bi(BASES[id]));
    });
    var views = [
      { id: 'solid', text: { vi: 'Khối', en: 'Solid' } },
      { id: 'net', text: { vi: 'Trải mặt bên', en: 'Unfold side faces' } },
      { id: 'layers', text: { vi: 'Chia lớp', en: 'Show layers' } }
    ].map(function (item) {
      return h('button.wk-btn', { type: 'button', 'data-view': item.id, onclick: function () { view = item.id; paint(); } }, bi(item.text));
    });
    var down = h('button.wk-btn', { type: 'button', onclick: function () { height--; paint(); } }, bi({ vi: 'Giảm chiều cao', en: 'Lower height' }));
    var up = h('button.wk-btn', { type: 'button', onclick: function () { height++; paint(); } }, bi({ vi: 'Tăng chiều cao', en: 'Raise height' }));

    function paint() {
      var base = BASES[key], data = measure(base.points, height);
      down.disabled = key === 'cube' || height <= 2;
      up.disabled = key === 'cube' || height >= 8;
      shapes.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.base === key)); });
      views.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.view === view)); });
      var description = view === 'net'
        ? { vi: data.sides.length + ' mặt bên hình chữ nhật. Chiều rộng mỗi mặt là một cạnh đáy.', en: data.sides.length + ' rectangular side faces. Each is as wide as a base edge.' }
        : view === 'layers'
          ? { vi: height + ' lớp có cùng đáy, mỗi lớp cao 1 cm.', en: height + ' layers with the same base, each 1 cm high.' }
          : { vi: 'Hai mặt đáy bằng nhau. Cạnh bên dài ' + height + ' cm.', en: 'Two matching bases. Each lateral edge is ' + height + ' cm long.' };
      scene.innerHTML = view === 'net' ? net(base.points, height) : solid(base.points, height, view === 'layers', true);
      scene.firstChild.setAttribute('role', 'img');
      scene.firstChild.setAttribute('aria-label', KL.i18n.plain(description));
      KL.ui.clear(readout).appendChild(bi(description));
      var value = view === 'net'
        ? { vi: 'Diện tích xung quanh', en: 'Lateral area', units: 'cm²', equation: data.perimeter + ' × ' + height + ' = ' + data.lateralArea }
        : view === 'layers'
          ? { vi: 'Thể tích', en: 'Volume', units: 'cm³', equation: data.baseArea + ' × ' + height + ' = ' + data.volume }
          : { vi: 'Diện tích một đáy', en: 'One base area', units: 'cm²', equation: String(data.baseArea) };
      readout.appendChild(bi({ vi: value.vi + ' = ' + value.equation + ' ' + value.units,
        en: value.en + ' = ' + value.equation + ' ' + value.units }, 'div', 'wk-value'));

      if (view === 'net' && key === 'triangle') ctx.done('net');
      if (view === 'layers' && key === 'trapezoid') ctx.done('layers');
      if (key === 'box' && height === 6) ctx.done('raise');
      if (key === 'cube' && view === 'solid') ctx.done('cube');
    }
    host.appendChild(h('div.wk-control', null, shapes));
    host.appendChild(scene);
    host.appendChild(h('div.wk-control', null, views.concat(down, up)));
    host.appendChild(readout);
    paint();
    return { destroy: function () {} };
  }

  netLab.model = { measure: measure, bases: BASES, solid: solid, net: net, baseFigure: baseFigure };
  KL.registerWidget('m7-prisms/net-lab', netLab);
})(typeof window !== 'undefined' ? window : globalThis);
