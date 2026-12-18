/* =========================================================================
   m9-cyclic-quad/widgets.js
   Widget: m9-cyclic-quad/drag-d (Kéo đỉnh D kiểm tra tứ giác nội tiếp)
   ========================================================================= */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function isCyclic(angles) {
    if (!Array.isArray(angles) || angles.length !== 4) return false;
    for (var i = 0; i < 4; i++) {
      if (!Number.isFinite(angles[i]) || angles[i] <= 0 || angles[i] >= 180) return false;
    }
    var sum = angles[0] + angles[1] + angles[2] + angles[3];
    if (Math.abs(sum - 360) > 1e-3) return false;
    var opp1 = angles[0] + angles[2];
    var opp2 = angles[1] + angles[3];
    return Math.abs(opp1 - 180) <= 0.5 && Math.abs(opp2 - 180) <= 0.5;
  }

  function angleAt(P, prev, next) {
    var v1x = prev.x - P.x, v1y = prev.y - P.y;
    var v2x = next.x - P.x, v2y = next.y - P.y;
    var dot = v1x * v2x + v1y * v2y;
    var mag = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
    if (mag === 0) return 0;
    var c = Math.max(-1, Math.min(1, dot / mag));
    return Math.acos(c) * 180 / Math.PI;
  }

  function computeQuad(scaleD) {
    var Ox = 180, Oy = 122, R = 78;
    var pt = function (deg, rad) {
      var a = deg * Math.PI / 180;
      return { x: Ox + rad * Math.cos(a), y: Oy + rad * Math.sin(a) };
    };
    var A = pt(-145, R);
    var B = pt(-40, R);
    var C = pt(35, R);
    var D = pt(130, R * scaleD);

    var angA = angleAt(A, D, B);
    var angB = angleAt(B, A, C);
    var angC = angleAt(C, B, D);
    var angD = angleAt(D, C, A);
    var sumBD = angB + angD;
    var pos = Math.abs(scaleD - 1) <= 0.015 ? 'on' : (scaleD < 1 ? 'inside' : 'outside');

    return {
      O: { x: Ox, y: Oy },
      R: R,
      A: A, B: B, C: C, D: D,
      angles: [angA, angB, angC, angD],
      sumBD: sumBD,
      cyclic: isCyclic([angA, angB, angC, angD]),
      pos: pos
    };
  }

  function renderSvg(q) {
    var f = function (v) { return Math.round(v * 10) / 10; };
    var dColor = q.pos === 'on' ? '#16a34a' : '#ea580c';
    var fillQuad = q.pos === 'on' ? '#dcfce7' : '#ffedd5';
    return [
      '<svg viewBox="0 0 360 244" width="100%" role="img" aria-label="Tứ giác ABCD và đường tròn qua ba đỉnh A, B, C">',
      '<rect x="0" y="0" width="360" height="244" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>',
      '<circle cx="' + q.O.x + '" cy="' + q.O.y + '" r="' + q.R + '" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>',
      '<polygon points="' + f(q.A.x) + ',' + f(q.A.y) + ' ' + f(q.B.x) + ',' + f(q.B.y) + ' ' + f(q.C.x) + ',' + f(q.C.y) + ' ' + f(q.D.x) + ',' + f(q.D.y) + '" fill="' + fillQuad + '" fill-opacity="0.45" stroke="#1e293b" stroke-width="2.2"/>',
      '<circle cx="' + q.O.x + '" cy="' + q.O.y + '" r="3.5" fill="#2563eb"/>',
      '<text x="' + (q.O.x + 7) + '" y="' + (q.O.y + 5) + '" font-size="15" font-weight="700" fill="#2563eb">O</text>',
      '<circle cx="' + f(q.A.x) + '" cy="' + f(q.A.y) + '" r="4" fill="#1e293b"/>',
      '<text x="' + f(q.A.x - 18) + '" y="' + f(q.A.y - 4) + '" font-size="15" font-weight="700" fill="#1e293b">A</text>',
      '<circle cx="' + f(q.B.x) + '" cy="' + f(q.B.y) + '" r="4" fill="#1e293b"/>',
      '<text x="' + f(q.B.x + 8) + '" y="' + f(q.B.y - 6) + '" font-size="15" font-weight="700" fill="#1e293b">B</text>',
      '<circle cx="' + f(q.C.x) + '" cy="' + f(q.C.y) + '" r="4" fill="#1e293b"/>',
      '<text x="' + f(q.C.x + 8) + '" y="' + f(q.C.y + 12) + '" font-size="15" font-weight="700" fill="#1e293b">C</text>',
      '<circle cx="' + f(q.D.x) + '" cy="' + f(q.D.y) + '" r="5" fill="' + dColor + '"/>',
      '<text x="' + f(q.D.x - 18) + '" y="' + f(q.D.y + 16) + '" font-size="15" font-weight="700" fill="' + dColor + '">D</text>',
      '</svg>'
    ].join('');
  }

  function mount(container, ctx) {
    var ui = KL.ui;
    var scaleD = 1.0;
    var sawOut = false;

    var wrap = ui.h('div', { class: 'kl-widget kl-widget--cyclic-quad' });
    var presetRow = ui.h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;' });
    var sliderRow = ui.h('div', { style: 'display:flex;align-items:center;gap:10px;margin-bottom:10px;' });
    var slider = ui.h('input', { type: 'range', min: '68', max: '132', step: '2', value: '100', style: 'flex:1;' });
    sliderRow.appendChild(ui.bi({ vi: 'Kéo đỉnh D:', en: 'Move vertex D:' }, 'span'));
    sliderRow.appendChild(slider);

    var svgHost = ui.h('div', { style: 'max-width:380px;margin:0 auto 10px;' });
    var readout = ui.h('div', { style: 'padding:10px 12px;border-radius:8px;background:#f1f5f9;font-size:14px;line-height:1.5;' });

    var presets = [
      { s: 0.76, label: { vi: 'D nằm trong (O)', en: 'D inside (O)' } },
      { s: 1.0, label: { vi: 'D nằm trên (O)', en: 'D on (O)' } },
      { s: 1.26, label: { vi: 'D nằm ngoài (O)', en: 'D outside (O)' } }
    ];

    function update() {
      var q = computeQuad(scaleD);
      svgHost.innerHTML = renderSvg(q);
      if (q.pos === 'outside') sawOut = true;
      if (ctx && ctx.done) {
        if (q.pos === 'inside') ctx.done('hit-in');
        if (q.pos === 'on' && sawOut) ctx.done('hit-out');
      }
      readout.innerHTML = '';
      var bDeg = Math.round(q.angles[1] * 10) / 10;
      var dDeg = Math.round(q.angles[3] * 10) / 10;
      var sumDeg = Math.round(q.sumBD * 10) / 10;

      var statusMsg = q.pos === 'on'
        ? { vi: 'D nằm TRÊN đường tròn qua A, B, C ⇒ Tứ giác ABCD nội tiếp!', en: 'D lies ON circle (A, B, C) ⇒ ABCD is cyclic!' }
        : q.pos === 'inside'
          ? { vi: 'D nằm TRONG đường tròn ⇒ B + D > 180°, không nội tiếp.', en: 'D is INSIDE the circle ⇒ B + D > 180°, not cyclic.' }
          : { vi: 'D nằm NGOÀI đường tròn ⇒ B + D < 180°, không nội tiếp.', en: 'D is OUTSIDE the circle ⇒ B + D < 180°, not cyclic.' };

      readout.appendChild(ui.h('div', {}, [ui.h('strong', {}, [ui.bi(statusMsg, 'span')])]));
      readout.appendChild(ui.h('div', {}, [
        ui.bi({
          vi: '∠B ≈ ' + bDeg + '° · ∠D ≈ ' + dDeg + '°  ⇒  ∠B + ∠D ≈ ' + sumDeg + '°',
          en: '∠B ≈ ' + bDeg + '° · ∠D ≈ ' + dDeg + '°  ⇒  ∠B + ∠D ≈ ' + sumDeg + '°'
        }, 'span')
      ]));
    }

    for (var i = 0; i < presets.length; i++) {
      (function (p) {
        var btn = ui.h('button', {
          type: 'button',
          class: 'kl-btn kl-btn--sm',
          style: 'padding:6px 10px;border-radius:6px;border:1px solid #cbd5e1;background:#ffffff;cursor:pointer;font-size:13px;'
        }, [ui.bi(p.label, 'span')]);
        btn.addEventListener('click', function () {
          scaleD = p.s;
          slider.value = String(Math.round(p.s * 100));
          update();
        });
        presetRow.appendChild(btn);
      })(presets[i]);
    }

    slider.addEventListener('input', function () {
      scaleD = Number(slider.value) / 100;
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
    isCyclic: isCyclic,
    computeQuad: computeQuad
  };
  KL.registerWidget('m9-cyclic-quad/drag-d', mount);
})(typeof window !== 'undefined' ? window : globalThis);
