/* =========================================================================
   m9-circum-incircle/widgets.js
   Widget: m9-circum-incircle/drag-vertex (Kéo đỉnh tam giác: ngoại tiếp & nội tiếp)
   ========================================================================= */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function triangleArea(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) return NaN;
    if (a + b <= c || a + c <= b || b + c <= a) return NaN;
    var s = (a + b + c) / 2;
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
  }

  function circumR(a, b, c) {
    var area = triangleArea(a, b, c);
    if (!Number.isFinite(area) || area <= 0) return NaN;
    return (a * b * c) / (4 * area);
  }

  function inR(a, b, c) {
    var area = triangleArea(a, b, c);
    if (!Number.isFinite(area) || area <= 0) return NaN;
    var s = (a + b + c) / 2;
    return area / s;
  }

  function circumcenterPos(a, b, c) {
    var sides = [a, b, c].sort(function (x, y) { return x - y; });
    var diff = sides[0] * sides[0] + sides[1] * sides[1] - sides[2] * sides[2];
    if (Math.abs(diff) < 1e-4) return 'on';
    return diff > 0 ? 'inside' : 'outside';
  }

  function solveTriangleCircles(Ax, Ay, Bx, By, Cx, Cy) {
    var a = Math.hypot(Bx - Cx, By - Cy);
    var b = Math.hypot(Ax - Cx, Ay - Cy);
    var c = Math.hypot(Ax - Bx, Ay - By);
    var R = circumR(a, b, c);
    var r = inR(a, b, c);

    // Circumcenter O
    var D = 2 * (Ax * (By - Cy) + Bx * (Cy - Ay) + Cx * (Ay - By));
    var Ox = ((Ax * Ax + Ay * Ay) * (By - Cy) + (Bx * Bx + By * By) * (Cy - Ay) + (Cx * Cx + Cy * Cy) * (Ay - By)) / D;
    var Oy = ((Ax * Ax + Ay * Ay) * (Cx - Bx) + (Bx * Bx + By * By) * (Ax - Cx) + (Cx * Cx + Cy * Cy) * (Bx - Ax)) / D;

    // Incenter I
    var p = a + b + c;
    var Ix = (a * Ax + b * Bx + c * Cx) / p;
    var Iy = (a * Ay + b * By + c * Cy) / p;

    return {
      a: a, b: b, c: c,
      R: R, r: r,
      Ox: Ox, Oy: Oy,
      Ix: Ix, Iy: Iy,
      pos: circumcenterPos(a, b, c)
    };
  }

  function renderSvg(Ax) {
    var Bx = 100, By = 185;
    var Cx = 260, Cy = 185;
    var Ay = 75;
    var sol = solveTriangleCircles(Ax, Ay, Bx, By, Cx, Cy);
    var r1 = function (v) { return Math.round(v * 10) / 10; };

    var posColor = sol.pos === 'inside' ? '#16a34a' : (sol.pos === 'on' ? '#2563eb' : '#ea580c');
    var svg = [
      '<svg viewBox="0 0 360 250" width="100%" role="img" aria-label="Đường tròn ngoại tiếp và nội tiếp tam giác">',
      '<rect x="0" y="0" width="360" height="250" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>',
      '<circle cx="' + r1(sol.Ox) + '" cy="' + r1(sol.Oy) + '" r="' + r1(sol.R) + '" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>',
      '<circle cx="' + r1(sol.Ix) + '" cy="' + r1(sol.Iy) + '" r="' + r1(sol.r) + '" fill="#dcfce7" fill-opacity="0.45" stroke="#16a34a" stroke-width="2"/>',
      '<polygon points="' + r1(Ax) + ',' + Ay + ' ' + Bx + ',' + By + ' ' + Cx + ',' + Cy + '" fill="none" stroke="#1e293b" stroke-width="2.2"/>',
      '<circle cx="' + r1(sol.Ox) + '" cy="' + r1(sol.Oy) + '" r="4.5" fill="' + posColor + '"/>',
      '<text x="' + r1(sol.Ox + 9) + '" y="' + r1(sol.Oy - 6) + '" font-size="15" font-weight="700" fill="' + posColor + '">O</text>',
      '<circle cx="' + r1(sol.Ix) + '" cy="' + r1(sol.Iy) + '" r="4.5" fill="#16a34a"/>',
      '<text x="' + r1(sol.Ix - 15) + '" y="' + r1(sol.Iy + 5) + '" font-size="15" font-weight="700" fill="#15803d">I</text>',
      '<circle cx="' + r1(Ax) + '" cy="' + Ay + '" r="4" fill="#ea580c"/>',
      '<text x="' + r1(Ax) + '" y="' + (Ay - 10) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">A</text>',
      '<text x="' + (Bx - 16) + '" y="' + (By + 14) + '" font-size="15" font-weight="700" fill="#1e293b">B</text>',
      '<text x="' + (Cx + 6) + '" y="' + (Cy + 14) + '" font-size="15" font-weight="700" fill="#1e293b">C</text>',
      '</svg>'
    ].join('');
    return { svg: svg, sol: sol };
  }

  function mount(container, ctx) {
    var ui = KL.ui;
    var Ax = 180;

    var wrap = ui.h('div', { class: 'kl-widget kl-widget--circum-incircle' });
    var presetRow = ui.h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;' });
    var sliderRow = ui.h('div', { style: 'display:flex;align-items:center;gap:10px;margin-bottom:10px;' });
    var sliderLabel = ui.bi({ vi: 'Kéo đỉnh A:', en: 'Move vertex A:' }, 'span');
    var slider = ui.h('input', { type: 'range', min: '60', max: '300', step: '2', value: String(Ax), style: 'flex:1;' });
    sliderRow.appendChild(sliderLabel);
    sliderRow.appendChild(slider);

    var svgHost = ui.h('div', { style: 'max-width:380px;margin:0 auto 10px;' });
    var readout = ui.h('div', { style: 'padding:10px 12px;border-radius:8px;background:#f1f5f9;font-size:14px;line-height:1.5;' });

    var presets = [
      { ax: 180, label: { vi: 'Tam giác nhọn', en: 'Acute triangle' } },
      { ax: 100, label: { vi: 'Tam giác vuông (tại B)', en: 'Right triangle (at B)' } },
      { ax: 64, label: { vi: 'Tam giác tù (tại B)', en: 'Obtuse triangle (at B)' } }
    ];

    function update() {
      var res = renderSvg(Ax);
      var sol = res.sol;
      svgHost.innerHTML = res.svg;
      readout.innerHTML = '';

      var posMsg = sol.pos === 'inside'
        ? { vi: 'Tâm ngoại tiếp O nằm TRONG tam giác (tam giác nhọn).', en: 'Circumcenter O lies INSIDE the triangle (acute).' }
        : sol.pos === 'on'
          ? { vi: 'Tâm ngoại tiếp O nằm TRÊN trung điểm cạnh huyền (tam giác vuông).', en: 'Circumcenter O lies ON the hypotenuse midpoint (right).' }
          : { vi: 'Tâm ngoại tiếp O nằm NGOÀI tam giác (tam giác tù).', en: 'Circumcenter O lies OUTSIDE the triangle (obtuse).' };

      var r1 = function (v) { return (Math.round(v * 10) / 10).toFixed(1); };
      readout.appendChild(ui.h('div', {}, [ui.h('strong', {}, [ui.bi(posMsg, 'span')])]));
      readout.appendChild(ui.h('div', {}, [
        ui.bi({
          vi: 'Tâm nội tiếp I luôn nằm trong tam giác · R ≈ ' + r1(sol.R / 20) + ' đv, r ≈ ' + r1(sol.r / 20) + ' đv',
          en: 'Incenter I always stays inside · R ≈ ' + r1(sol.R / 20) + ' units, r ≈ ' + r1(sol.r / 20) + ' units'
        }, 'span')
      ]));
      if (ctx && ctx.done) {
        if (sol.pos === 'on') ctx.done('hit-right');
        if (sol.pos === 'outside') ctx.done('hit-obtuse');
      }
    }

    for (var i = 0; i < presets.length; i++) {
      (function (p) {
        var btn = ui.h('button', {
          type: 'button',
          class: 'kl-btn kl-btn--sm',
          style: 'padding:6px 10px;border-radius:6px;border:1px solid #cbd5e1;background:#ffffff;cursor:pointer;font-size:13px;'
        }, [ui.bi(p.label, 'span')]);
        btn.addEventListener('click', function () {
          Ax = p.ax;
          slider.value = String(Ax);
          update();
        });
        presetRow.appendChild(btn);
      })(presets[i]);
    }

    slider.addEventListener('input', function () {
      Ax = Number(slider.value);
      update();
    });

    wrap.appendChild(presetRow);
    wrap.appendChild(sliderRow);
    wrap.appendChild(svgHost);
    wrap.appendChild(readout);
    container.appendChild(wrap);
    update();
    return { destroy: function () { ui.clear(container); } };
  }

  mount.model = {
    circumR: circumR,
    inR: inR,
    circumcenterPos: circumcenterPos,
    solveTriangleCircles: solveTriangleCircles
  };
  KL.registerWidget('m9-circum-incircle/drag-vertex', mount);
})(typeof window !== 'undefined' ? window : globalThis);
