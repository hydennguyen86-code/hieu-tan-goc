/* m9-arc-length widgets (Toán 9 tập một, Chương V Bài 15, Kết nối tri thức).
 * "paper-fan": interactive circular sector showing exact arc length l = pi*R*n/180 and area S = pi*R^2*n/360.
 * Pure model: KL.widgets['m9-arc-length/paper-fan'].model (no DOM).
 * All examples and geometry are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function r2(v) { return Math.round(v * 100) / 100; }
  function fmt2(v) { return r2(v).toFixed(2).replace('.', ','); }

  /** Pure function: arc length l = pi * R * n / 180. */
  function arcLen(R, n) {
    return Math.PI * Number(R) * Number(n) / 180;
  }

  /** Pure function: sector area S = pi * R^2 * n / 360. */
  function sectorArea(R, n) {
    var rad = Number(R);
    return Math.PI * rad * rad * Number(n) / 360;
  }

  /** Pure function: annulus area S = pi * (R^2 - r^2) with R > r >= 0. */
  function annulus(R, r) {
    var big = Number(R), small = Number(r);
    if (!(big > small && small >= 0)) throw new Error('require R > r >= 0');
    return Math.PI * (big * big - small * small);
  }

  function tasksDone(state) {
    var s = state || {};
    return {
      tried120: !!s.saw120,
      changedR: !!s.changedR
    };
  }

  function renderSvg(R, n) {
    var l = arcLen(R, n);
    var S = sectorArea(R, n);
    var cx = 120, cy = 156;
    var rPx = Math.round(R * 9.5); /* R=4->38, R=6->57, R=9->85.5 */
    var startRad = -Math.PI / 2;
    var endRad = startRad + n * Math.PI / 180;
    var x1 = r2(cx + rPx * Math.cos(startRad));
    var y1 = r2(cy + rPx * Math.sin(startRad));
    var x2 = r2(cx + rPx * Math.cos(endRad));
    var y2 = r2(cy + rPx * Math.sin(endRad));
    var largeArc = n > 180 ? 1 : 0;

    var s = '<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="236" rx="14" fill="' + PAPER + '"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="180" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">Quạt tròn: R = ' + R + ' cm, n = ' + n + '°</text>' +
      '<text class="en" x="180" y="42" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Sector: R = ' + R + ' cm, n = ' + n + '°</text>' +
      '</g>';

    /* Ghost full circle */
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rPx + '" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 4"/>';
    /* Exact sector wedge */
    var path = 'M' + cx + ',' + cy + ' L' + x1 + ',' + y1 + ' A' + rPx + ',' + rPx + ' 0 ' + largeArc + ',1 ' + x2 + ',' + y2 + ' Z';
    s += '<path class="sector-exact" d="' + path + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    /* Highlight arc */
    s += '<path d="M' + x1 + ',' + y1 + ' A' + rPx + ',' + rPx + ' 0 ' + largeArc + ',1 ' + x2 + ',' + y2 + '" fill="none" stroke="' + ORANGE + '" stroke-width="4.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + INK + '"/>';
    s += '<text x="' + (cx - 10) + '" y="' + (cy + 16) + '" text-anchor="end" font-size="15" font-weight="800" fill="' + INK + '">O</text>';

    /* Live readouts box */
    s += '<rect x="216" y="64" width="132" height="148" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<text x="228" y="92" text-anchor="start" font-size="15" font-weight="800" fill="' + ORANGE + '">l ≈ ' + fmt2(l) + ' cm</text>';
    s += '<text x="228" y="114" text-anchor="start" font-size="15" font-weight="700" fill="' + MUTED + '">(= πRn/180)</text>';
    s += '<text x="228" y="152" text-anchor="start" font-size="15" font-weight="800" fill="' + GREEN + '">S ≈ ' + fmt2(S) + ' cm²</text>';
    s += '<text x="228" y="174" text-anchor="start" font-size="15" font-weight="700" fill="' + MUTED + '">(= l·R / 2)</text>';
    s += '<text x="228" y="200" text-anchor="start" font-size="15" font-weight="700" fill="' + PURPLE + '">n/360 = ' + r2(n / 360 * 100) + '%</text>';
    s += '</svg>';
    return s;
  }

  var model = {
    arcLen: arcLen,
    sectorArea: sectorArea,
    annulus: annulus,
    tasksDone: tasksDone,
    renderSvg: renderSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-al-fan',
      '.m9af-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m9af-svg svg{display:block;width:100%;max-width:380px}'
    );

    var state = { R: 6, n: 60, saw120: false, changedR: false };
    var wrap = h('div.m9af-wrap');
    var svgHost = h('div.m9af-svg', { 'data-role': 'fan' });
    var nRow = h('div.wk-seg');
    var rRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function setN(val) {
      state.n = val;
      if (val === 120) state.saw120 = true;
      var done = tasksDone(state);
      if (done.tried120 && ctx && ctx.done) ctx.done('set-120');
      draw();
      var l = arcLen(state.R, state.n), S = sectorArea(state.R, state.n);
      say({
        vi: 'Với n = ' + val + '°, cung chiếm ' + val + '/360 đường tròn → l ≈ ' + fmt2(l) + ' cm, S ≈ ' + fmt2(S) + ' cm².',
        en: 'At n = ' + val + '°, the arc is ' + val + '/360 of the circle → l ≈ ' + l.toFixed(2) + ' cm, S ≈ ' + S.toFixed(2) + ' cm².'
      });
    }

    function setR(val) {
      state.R = val;
      if (val !== 6) state.changedR = true;
      var done = tasksDone(state);
      if (done.changedR && ctx && ctx.done) ctx.done('change-r');
      draw();
      var l = arcLen(state.R, state.n), S = sectorArea(state.R, state.n);
      say({
        vi: 'Đổi R = ' + val + ' cm: độ dài cung l tỉ lệ bậc nhất theo R, còn diện tích S tỉ lệ theo R² (l ≈ ' + fmt2(l) + ' cm, S ≈ ' + fmt2(S) + ' cm²).',
        en: 'With R = ' + val + ' cm: arc length l scales with R, while area S scales with R² (l ≈ ' + l.toFixed(2) + ' cm, S ≈ ' + S.toFixed(2) + ' cm²).'
      });
    }

    function draw() {
      svgHost.innerHTML = renderSvg(state.R, state.n);
      ui.clear(nRow);
      [60, 90, 120, 180].forEach(function (v) {
        nRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'n-' + v,
          'aria-pressed': String(state.n === v),
          onclick: function () { setN(v); }
        }, 'n = ' + v + '°'));
      });
      ui.clear(rRow);
      [4, 6, 9].forEach(function (v) {
        rRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'r-' + v,
          'aria-pressed': String(state.R === v),
          onclick: function () { setR(v); }
        }, 'R = ' + v + ' cm'));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: '1. Kéo góc ở tâm n (60°, 90°, 120°, 180°):',
      en: '1. Choose central angle n (60°, 90°, 120°, 180°):'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(nRow);
    wrap.appendChild(h('div.wk-label', null, bi({
      vi: '2. Đổi bán kính R để so sánh tốc độ tăng của l và S:',
      en: '2. Change radius R to compare how l and S grow:'
    })));
    wrap.appendChild(rRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({
      vi: 'Thử chọn n = 120° và đổi bán kính R sang 4 cm hoặc 9 cm để quan sát l và S.',
      en: 'Try n = 120° and change R to 4 cm or 9 cm to observe l and S.'
    });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-arc-length/paper-fan', mount);
})(typeof window !== 'undefined' ? window : globalThis);
