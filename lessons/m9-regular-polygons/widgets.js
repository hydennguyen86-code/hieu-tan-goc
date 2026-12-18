/* =========================================================================
   m9-regular-polygons/widgets.js
   Widget: m9-regular-polygons/rotate-pentagon (Quay ngũ giác đều quanh tâm O)
   ========================================================================= */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function keepsShape(n, angle) {
    if (!Number.isInteger(n) || n < 3 || !Number.isFinite(angle)) return false;
    var step = 360 / n;
    var norm = ((angle % 360) + 360) % 360;
    var rem = norm % step;
    return rem < 1e-6 || Math.abs(rem - step) < 1e-6;
  }

  function interiorAngle(n) {
    if (!Number.isInteger(n) || n < 3) return NaN;
    return ((n - 2) * 180) / n;
  }

  function stepAngle(n) {
    if (!Number.isInteger(n) || n < 3) return NaN;
    return 360 / n;
  }

  function polyPoints(cx, cy, R, n, rotDeg) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var deg = -90 + i * (360 / n) + rotDeg;
      var rad = deg * Math.PI / 180;
      pts.push({
        x: Math.round((cx + R * Math.cos(rad)) * 10) / 10,
        y: Math.round((cy + R * Math.sin(rad)) * 10) / 10
      });
    }
    return pts;
  }

  function renderSvg(angle, dir) {
    var cx = 180, cy = 122, R = 74;
    var signedAngle = dir === 'cw' ? angle : -angle;
    var basePts = polyPoints(cx, cy, R, 5, 0);
    var rotPts = polyPoints(cx, cy, R, 5, signedAngle);
    var match = keepsShape(5, angle);

    var toStr = function (pts) {
      return pts.map(function (p) { return p.x + ',' + p.y; }).join(' ');
    };
    var labels = ['A', 'B', 'C', 'D', 'E'];
    var rotFill = match ? '#dcfce7' : '#dbeafe';
    var rotStroke = match ? '#16a34a' : '#2563eb';

    var parts = [];
    parts.push('<svg viewBox="0 0 360 244" width="100%" role="img" aria-label="Quay ngũ giác đều ABCDE quanh tâm O">');
    parts.push('<rect x="0" y="0" width="360" height="244" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>');
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>');
    // Original outline
    parts.push('<polygon points="' + toStr(basePts) + '" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>');
    // Rotated pentagon
    parts.push('<polygon points="' + toStr(rotPts) + '" fill="' + rotFill + '" fill-opacity="0.55" stroke="' + rotStroke + '" stroke-width="2.4"/>');
    // Ray from O to A (base) and O to A' (rotated)
    parts.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + basePts[0].x + '" y2="' + basePts[0].y + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"/>');
    parts.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + rotPts[0].x + '" y2="' + rotPts[0].y + '" stroke="#ea580c" stroke-width="2"/>');
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#1e293b"/>');
    parts.push('<text x="' + (cx + 8) + '" y="' + (cy + 5) + '" font-size="15" font-weight="700" fill="#1e293b">O</text>');

    for (var i = 0; i < 5; i++) {
      var p = rotPts[i];
      var dx = p.x - cx, dy = p.y - cy;
      var len = Math.hypot(dx, dy) || 1;
      var lx = Math.round((p.x + (dx / len) * 18) * 10) / 10;
      var ly = Math.round((p.y + (dy / len) * 18 + 5) * 10) / 10;
      parts.push('<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (i === 0 ? 5 : 3.5) + '" fill="' + (i === 0 ? '#ea580c' : rotStroke) + '"/>');
      parts.push('<text x="' + lx + '" y="' + ly + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + (i === 0 ? '#c2410c' : '#1e293b') + '">' + labels[i] + '</text>');
    }
    parts.push('</svg>');
    return { svg: parts.join(''), match: match };
  }

  function mount(container, ctx) {
    var ui = KL.ui;
    var angle = 72;
    var dir = 'cw';

    var wrap = ui.h('div', { class: 'kl-widget kl-widget--rotate-pentagon' });
    var presetRow = ui.h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;' });
    var sliderRow = ui.h('div', { style: 'display:flex;align-items:center;gap:10px;margin-bottom:10px;' });
    var slider = ui.h('input', { type: 'range', min: '0', max: '360', step: '6', value: String(angle), style: 'flex:1;' });
    sliderRow.appendChild(ui.bi({ vi: 'Góc quay:', en: 'Rotation angle:' }, 'span'));
    sliderRow.appendChild(slider);

    var svgHost = ui.h('div', { style: 'max-width:380px;margin:0 auto 10px;' });
    var readout = ui.h('div', { style: 'padding:10px 12px;border-radius:8px;background:#f1f5f9;font-size:14px;line-height:1.5;' });

    var dirBtn = ui.h('button', {
      type: 'button',
      class: 'kl-btn kl-btn--sm',
      style: 'padding:6px 10px;border-radius:6px;border:1px solid #2563eb;background:#eff6ff;color:#1d4ed8;cursor:pointer;font-size:13px;'
    }, [ui.bi({ vi: 'Chiều: Thuận kim đồng hồ', en: 'Dir: Clockwise' }, 'span')]);

    function update() {
      var res = renderSvg(angle, dir);
      svgHost.innerHTML = res.svg;
      if (ctx && ctx.done) {
        if (angle === 144) ctx.done('hit-144');
        if (dir === 'ccw' && angle === 72) ctx.done('flip-dir');
      }
      readout.innerHTML = '';
      var dirVi = dir === 'cw' ? 'thuận chiều kim đồng hồ' : 'ngược chiều kim đồng hồ';
      var dirEn = dir === 'cw' ? 'clockwise' : 'counterclockwise';
      var status = res.match
        ? { vi: 'TRÙNG KHÍT! Phép quay ' + angle + '° (' + dirVi + ') giữ nguyên ngũ giác đều.', en: 'MATCH! A ' + angle + '° ' + dirEn + ' rotation preserves the regular pentagon.' }
        : { vi: 'Chưa trùng khít (góc quay ' + angle + '° không phải bội của 72°).', en: 'Not aligned (' + angle + '° is not a multiple of 72°).' };
      readout.appendChild(ui.h('div', {}, [ui.h('strong', {}, [ui.bi(status, 'span')])]));
      readout.appendChild(ui.h('div', {}, [
        ui.bi({
          vi: 'Bước góc ngũ giác đều: 360° / 5 = 72° · Các góc giữ nguyên: 72°, 144°, 216°, 288°, 360°.',
          en: 'Step angle for pentagon: 360° / 5 = 72° · Preserving angles: 72°, 144°, 216°, 288°, 360°.'
        }, 'span')
      ]));
    }

    dirBtn.addEventListener('click', function () {
      dir = dir === 'cw' ? 'ccw' : 'cw';
      dirBtn.innerHTML = '';
      dirBtn.appendChild(ui.bi(
        dir === 'cw'
          ? { vi: 'Chiều: Thuận kim đồng hồ', en: 'Dir: Clockwise' }
          : { vi: 'Chiều: Ngược kim đồng hồ', en: 'Dir: Counterclockwise' },
        'span'
      ));
      update();
    });
    presetRow.appendChild(dirBtn);

    var quickAngles = [72, 144, 216, 288, 360];
    for (var i = 0; i < quickAngles.length; i++) {
      (function (ang) {
        var b = ui.h('button', {
          type: 'button',
          class: 'kl-btn kl-btn--sm',
          style: 'padding:6px 10px;border-radius:6px;border:1px solid #cbd5e1;background:#ffffff;cursor:pointer;font-size:13px;'
        }, [ang + '°']);
        b.addEventListener('click', function () {
          angle = ang;
          slider.value = String(ang);
          update();
        });
        presetRow.appendChild(b);
      })(quickAngles[i]);
    }

    slider.addEventListener('input', function () {
      angle = Number(slider.value);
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
    keepsShape: keepsShape,
    interiorAngle: interiorAngle,
    stepAngle: stepAngle,
    polyPoints: polyPoints
  };
  KL.registerWidget('m9-regular-polygons/rotate-pentagon', mount);
})(typeof window !== 'undefined' ? window : globalThis);
