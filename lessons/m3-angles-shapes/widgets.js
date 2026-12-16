/* Widget for m3-angles-shapes: Set Square Angle Checker ("Ê ke kiểm góc") */
(function () {
  function rotatedSquare(cx, cy, side, deg) {
    var rad = (deg * Math.PI) / 180;
    var h = side / 2;
    var base = [
      { x: -h, y: -h },
      { x: h, y: -h },
      { x: h, y: h },
      { x: -h, y: h }
    ];
    var c = Math.cos(rad);
    var s = Math.sin(rad);
    return base.map(function (p) {
      return {
        x: Math.round((cx + p.x * c - p.y * s) * 100) / 100,
        y: Math.round((cy + p.x * s + p.y * c) * 100) / 100
      };
    });
  }

  var SHAPES = [
    {
      id: 'tri',
      vi: 'Tam giác ABC',
      en: 'Triangle ABC',
      labels: ['A', 'B', 'C'],
      pts: [
        { x: 95, y: 176 },
        { x: 95, y: 56 },
        { x: 265, y: 176 }
      ]
    },
    {
      id: 'rect',
      vi: 'Hình chữ nhật ABCD',
      en: 'Rectangle ABCD',
      labels: ['A', 'B', 'C', 'D'],
      pts: [
        { x: 85, y: 58 },
        { x: 305, y: 58 },
        { x: 305, y: 172 },
        { x: 85, y: 172 }
      ]
    },
    {
      id: 'sqRot',
      vi: 'Hình vuông xoay MNPQ',
      en: 'Rotated Square MNPQ',
      labels: ['M', 'N', 'P', 'Q'],
      pts: rotatedSquare(200, 118, 102, 30)
    },
    {
      id: 'quad',
      vi: 'Tứ giác PQRS',
      en: 'Quadrilateral PQRS',
      labels: ['P', 'Q', 'R', 'S'],
      pts: [
        { x: 92, y: 174 },
        { x: 132, y: 58 },
        { x: 298, y: 74 },
        { x: 262, y: 174 }
      ]
    }
  ];

  var TASKS = [
    {
      id: 't-tri',
      vi: 'Đặt ê ke vào góc vuông A của tam giác ABC',
      en: 'Check right angle A of triangle ABC with the set square'
    },
    {
      id: 't-sqrot',
      vi: 'Kiểm tra đủ 4 đỉnh của hình vuông xoay MNPQ',
      en: 'Check all 4 vertices of rotated square MNPQ'
    },
    {
      id: 't-quad',
      vi: 'Kiểm tra ít nhất 2 đỉnh của tứ giác PQRS để thấy không có góc vuông',
      en: 'Check at least 2 vertices of quad PQRS to see non-right angles'
    }
  ];

  function dist(a, b) {
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function angleAt(poly, i) {
    var n = poly.length;
    var prev = poly[(i - 1 + n) % n];
    var curr = poly[i];
    var next = poly[(i + 1) % n];
    var ux = prev.x - curr.x;
    var uy = prev.y - curr.y;
    var vx = next.x - curr.x;
    var vy = next.y - curr.y;
    var mag = Math.sqrt(ux * ux + uy * uy) * Math.sqrt(vx * vx + vy * vy);
    if (mag === 0) return 0;
    var cosA = (ux * vx + uy * vy) / mag;
    if (cosA > 1) cosA = 1;
    if (cosA < -1) cosA = -1;
    return Math.round(((Math.acos(cosA) * 180) / Math.PI) * 100) / 100;
  }

  function isRight(deg) {
    return Math.abs(deg - 90) < 0.5;
  }

  function countRight(poly) {
    var count = 0;
    for (var i = 0; i < poly.length; i++) {
      if (isRight(angleAt(poly, i))) count++;
    }
    return count;
  }

  function classify(poly) {
    if (poly.length === 3) return 'triangle';
    if (poly.length === 4) {
      if (countRight(poly) === 4) {
        var sides = [
          dist(poly[0], poly[1]),
          dist(poly[1], poly[2]),
          dist(poly[2], poly[3]),
          dist(poly[3], poly[0])
        ];
        var maxS = Math.max.apply(null, sides);
        var minS = Math.min.apply(null, sides);
        if (maxS - minS < 0.5) return 'square';
        return 'rectangle';
      }
      return 'quad';
    }
    return 'polygon';
  }

  function shapes() {
    return SHAPES.map(function (s) {
      return {
        id: s.id,
        vi: s.vi,
        en: s.en,
        labels: s.labels.slice(),
        pts: s.pts.map(function (p) { return { x: p.x, y: p.y }; })
      };
    });
  }

  function tasksDone(checked) {
    var map = checked || {};
    var done = [];
    if (map['tri:0']) done.push('t-tri');
    if (map['sqRot:0'] && map['sqRot:1'] && map['sqRot:2'] && map['sqRot:3']) {
      done.push('t-sqrot');
    }
    var qCount = 0;
    for (var i = 0; i < 4; i++) {
      if (map['quad:' + i]) qCount++;
    }
    if (qCount >= 2) done.push('t-quad');
    return done;
  }

  var model = {
    TASKS: TASKS,
    shapes: shapes,
    angleAt: angleAt,
    isRight: isRight,
    countRight: countRight,
    classify: classify,
    tasksDone: tasksDone
  };

  function setSquareSvg(poly, i) {
    var n = poly.length;
    var curr = poly[i];
    var next = poly[(i + 1) % n];
    var prev = poly[(i - 1 + n) % n];
    var vx = next.x - curr.x;
    var vy = next.y - curr.y;
    var lenV = Math.sqrt(vx * vx + vy * vy) || 1;
    var ux = vx / lenV;
    var uy = vy / lenV;

    /* Pick perpendicular pointing toward the interior (same side as prev) */
    var px = prev.x - curr.x;
    var py = prev.y - curr.y;
    var nx1 = -uy;
    var ny1 = ux;
    var dot = nx1 * px + ny1 * py;
    var nx = dot >= 0 ? nx1 : -nx1;
    var ny = dot >= 0 ? ny1 : -ny1;

    var leg1 = 54;
    var leg2 = 42;
    var p1 = { x: curr.x + ux * leg1, y: curr.y + uy * leg1 };
    var p2 = { x: curr.x + nx * leg2, y: curr.y + ny * leg2 };

    var sq = 13;
    var r1 = { x: curr.x + ux * sq, y: curr.y + uy * sq };
    var r2 = { x: curr.x + ux * sq + nx * sq, y: curr.y + uy * sq + ny * sq };
    var r3 = { x: curr.x + nx * sq, y: curr.y + ny * sq };

    return (
      '<polygon points="' +
      curr.x + ',' + curr.y + ' ' + p1.x.toFixed(1) + ',' + p1.y.toFixed(1) + ' ' + p2.x.toFixed(1) + ',' + p2.y.toFixed(1) +
      '" fill="rgba(250,204,21,0.55)" stroke="#ca8a04" stroke-width="2"/>' +
      '<polyline points="' +
      r1.x.toFixed(1) + ',' + r1.y.toFixed(1) + ' ' + r2.x.toFixed(1) + ',' + r2.y.toFixed(1) + ' ' + r3.x.toFixed(1) + ',' + r3.y.toFixed(1) +
      '" fill="none" stroke="#b45309" stroke-width="2"/>'
    );
  }

  function render(root, ctx) {
    var curIdx = 0;
    var curVertex = 0;
    var checked = {};

    root.innerHTML =
      '<div class="kl-w" style="display:flex;flex-direction:column;gap:10px;">' +
      '  <div class="m3as-tabs" style="display:flex;flex-wrap:wrap;gap:6px;"></div>' +
      '  <div class="m3as-svg" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;"></div>' +
      '  <div class="m3as-vbtns" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;"></div>' +
      '  <div class="m3as-info" style="padding:10px 12px;border-radius:10px;background:#eff6ff;border:1px solid #bfdbfe;font-size:14px;"></div>' +
      '</div>';

    var tabsEl = root.querySelector('.m3as-tabs');
    var svgEl = root.querySelector('.m3as-svg');
    var vbtnsEl = root.querySelector('.m3as-vbtns');
    var infoEl = root.querySelector('.m3as-info');

    function paint() {
      var sh = SHAPES[curIdx];
      checked[sh.id + ':' + curVertex] = true;

      tabsEl.innerHTML = '';
      SHAPES.forEach(function (s, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.style.cssText =
          'padding:6px 10px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:700;' +
          (idx === curIdx
            ? 'background:#2563eb;color:#fff;border:1px solid #1d4ed8;'
            : 'background:#fff;color:#1e293b;border:1px solid #cbd5e1;');
        b.innerHTML = '<span class="vi">' + s.vi + '</span><span class="en">' + s.en + '</span>';
        b.addEventListener('click', function () {
          curIdx = idx;
          curVertex = 0;
          paint();
        });
        tabsEl.appendChild(b);
      });

      var ptsStr = sh.pts.map(function (p) { return p.x + ',' + p.y; }).join(' ');
      var cx = sh.pts.reduce(function (acc, p) { return acc + p.x; }, 0) / sh.pts.length;
      var cy = sh.pts.reduce(function (acc, p) { return acc + p.y; }, 0) / sh.pts.length;

      var labelsSvg = sh.pts.map(function (p, i) {
        var dx = p.x - cx;
        var dy = p.y - cy;
        var d = Math.sqrt(dx * dx + dy * dy) || 1;
        var lx = p.x + (dx / d) * 20;
        var ly = p.y + (dy / d) * 20 + 6;
        var active = i === curVertex;
        return (
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (active ? 6 : 4) + '" fill="' + (active ? '#dc2626' : '#1d4ed8') + '"/>' +
          '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + (active ? '#dc2626' : '#0f172a') + '">' + sh.labels[i] + '</text>'
        );
      }).join('');

      svgEl.innerHTML =
        '<svg viewBox="0 0 400 225" width="100%" style="display:block;">' +
        '<polygon points="' + ptsStr + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
        setSquareSvg(sh.pts, curVertex) +
        labelsSvg +
        '</svg>';

      vbtnsEl.innerHTML =
        '<span style="font-weight:700;font-size:13px;margin-right:4px;">' +
        '<span class="vi">Đặt ê ke ở đỉnh:</span><span class="en">Place set square at:</span></span>';

      sh.labels.forEach(function (lbl, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.style.cssText =
          'padding:6px 12px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:700;' +
          (i === curVertex
            ? 'background:#dc2626;color:#fff;border:1px solid #b91c1c;'
            : 'background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;');
        b.textContent = lbl;
        b.addEventListener('click', function () {
          curVertex = i;
          paint();
        });
        vbtnsEl.appendChild(b);
      });

      var deg = angleAt(sh.pts, curVertex);
      var right = isRight(deg);
      var totalRight = countRight(sh.pts);
      var vName = sh.labels[curVertex];
      infoEl.innerHTML =
        '<span class="vi">Đỉnh <strong>' + vName + '</strong>: ' +
        (right ? '<strong style="color:#15803d;">Góc vuông (khớp khít ê ke)</strong>' : '<strong style="color:#b45309;">Góc không vuông (' + Math.round(deg) + '°)</strong>') +
        ' · Hình này có <strong>' + totalRight + '</strong> góc vuông.</span>' +
        '<span class="en">Vertex <strong>' + vName + '</strong>: ' +
        (right ? '<strong style="color:#15803d;">Right angle (fits set square)</strong>' : '<strong style="color:#b45309;">Non-right angle (' + Math.round(deg) + '°)</strong>') +
        ' · Total right angles: <strong>' + totalRight + '</strong>.</span>';

      if (ctx && typeof ctx.done === 'function') {
        tasksDone(checked).forEach(function (tid) {
          ctx.done(tid);
        });
      }
    }

    paint();
  }

  render.model = model;
  KL.registerWidget('m3-angles-shapes/set-square', render);
})();
