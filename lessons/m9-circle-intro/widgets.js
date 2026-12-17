/* m9-circle-intro widgets (Toán 9 tập một, Chương V Bài 13, Kết nối tri thức).
 * "point-pos": move point M relative to circle (O; R = 5 cm) and report in / on / out.
 * Pure model: KL.widgets['m9-circle-intro/point-pos'].model (no DOM).
 * All examples and geometry are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function r2(v) { return Math.round(v * 100) / 100; }

  /** Pure function: classify point M at distance OM from center O of (O; R).
   * Returns 'in' | 'on' | 'out'. */
  function position(OM, R) {
    var d = Number(OM), r = Number(R);
    if (!(r > 0) || d < 0 || !isFinite(d)) throw new Error('invalid OM or R');
    if (Math.abs(d - r) < 1e-9) return 'on';
    return d < r ? 'in' : 'out';
  }

  /** Pure helper: Euclidean distance from origin. */
  function dist(x, y) {
    return Math.hypot(Number(x), Number(y));
  }

  function tasksDone(state) {
    var s = state || {};
    var seen = Array.isArray(s.seen) ? s.seen : [];
    return {
      hitOn: seen.indexOf('on') >= 0,
      hitOut: seen.indexOf('out') >= 0
    };
  }

  function renderSvg(om, R) {
    var pos = position(om, R);
    var col = pos === 'on' ? GREEN : (pos === 'in' ? BLUE : RED);
    var labelVi = pos === 'on' ? 'OM = R → M nằm TRÊN (O; 5)' : (pos === 'in' ? 'OM < R → M nằm TRONG (O; 5)' : 'OM > R → M nằm NGOÀI (O; 5)');
    var labelEn = pos === 'on' ? 'OM = R → M lies ON (O; 5)' : (pos === 'in' ? 'OM < R → M lies INSIDE (O; 5)' : 'OM > R → M lies OUTSIDE (O; 5)');

    var cx = 136, cy = 128, pxPerCm = 14;
    var rPx = r2(R * pxPerCm);
    var mx = r2(cx + om * pxPerCm);

    var s = '<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="236" rx="14" fill="' + PAPER + '"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="180" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="' + col + '">' + labelVi + '</text>' +
      '<text class="en" x="180" y="42" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + labelEn + '</text>' +
      '</g>';

    /* Circle (O; R) */
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rPx + '" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    /* Radius guide upward */
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - rPx) + '" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<text x="' + (cx - 10) + '" y="' + r2(cy - rPx / 2 + 5) + '" text-anchor="end" font-size="15" font-weight="800" fill="' + BLUE + '">R = ' + R + '</text>';

    /* Segment OM */
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + mx + '" y2="' + cy + '" stroke="' + col + '" stroke-width="3.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
    s += '<text x="' + (cx - 10) + '" y="' + (cy + 18) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">O</text>';

    s += '<circle cx="' + mx + '" cy="' + cy + '" r="7" fill="' + col + '" stroke="#ffffff" stroke-width="2"/>';
    s += '<text x="' + mx + '" y="' + (cy - 12) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + col + '">M</text>';

    s += '<text x="' + r2((cx + mx) / 2) + '" y="' + (cy + 24) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + col + '">OM = ' + om + ' cm</text>';
    s += '</svg>';
    return s;
  }

  var model = {
    position: position,
    dist: dist,
    tasksDone: tasksDone,
    renderSvg: renderSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-ci-pos',
      '.m9ci-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m9ci-svg svg{display:block;width:100%;max-width:380px}'
    );

    var R = 5;
    var state = { om: 3, seen: ['in'] };
    var wrap = h('div.m9ci-wrap');
    var svgHost = h('div.m9ci-svg', { 'data-role': 'canvas' });
    var row = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function setOM(v) {
      state.om = v;
      var pos = position(v, R);
      if (state.seen.indexOf(pos) < 0) state.seen.push(pos);
      var done = tasksDone(state);
      if (done.hitOn && ctx && ctx.done) ctx.done('hit-on');
      if (done.hitOut && ctx && ctx.done) ctx.done('hit-out');
      draw();
      if (pos === 'on') {
        say({
          vi: 'OM = 5 cm = R → điểm M nằm đúng trên đường tròn (O; 5)!',
          en: 'OM = 5 cm = R → point M lies right on the circle (O; 5)!'
        });
      } else if (pos === 'in') {
        say({
          vi: 'OM = ' + v + ' cm < 5 cm → điểm M nằm trong đường tròn (O; 5).',
          en: 'OM = ' + v + ' cm < 5 cm → point M lies inside the circle (O; 5).'
        });
      } else {
        say({
          vi: 'OM = ' + v + ' cm > 5 cm → điểm M nằm ngoài đường tròn (O; 5).',
          en: 'OM = ' + v + ' cm > 5 cm → point M lies outside the circle (O; 5).'
        });
      }
    }

    function draw() {
      svgHost.innerHTML = renderSvg(state.om, R);
      ui.clear(row);
      [2, 3, 5, 6, 8].forEach(function (v) {
        row.appendChild(h('button', {
          type: 'button',
          'data-role': 'om-' + v,
          'aria-pressed': String(state.om === v),
          onclick: function () { setOM(v); }
        }, 'OM = ' + v + ' cm'));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn khoảng cách OM để dời điểm M so với đường tròn (O; 5 cm):',
      en: 'Pick distance OM to move point M relative to circle (O; 5 cm):'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(row);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({
      vi: 'Thử đặt OM = 5 cm để M chạm đúng vành đường tròn, rồi thử OM > 5 cm.',
      en: 'Try OM = 5 cm to place M on the circle, then try OM > 5 cm.'
    });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-circle-intro/point-pos', mount);
})(typeof window !== 'undefined' ? window : globalThis);
