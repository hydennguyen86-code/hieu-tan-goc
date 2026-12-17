/* m9-line-circle widgets (Toán 9 tập một, Chương V Bài 16, Kết nối tri thức).
 * "move-line": move line a relative to circle (O; R = 5 cm) and report secant / tangent / disjoint.
 * Pure model: KL.widgets['m9-line-circle/move-line'].model (no DOM).
 * All examples and geometry are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function r2(v) { return Math.round(v * 100) / 100; }

  /** Pure function: classify line at distance d from center of (O; R). */
  function relation(d, R) {
    var dd = Number(d), rr = Number(R);
    if (!(rr > 0) || dd < 0 || !isFinite(dd)) {
      return { kind: 'invalid', intersections: 0, chord: 0 };
    }
    if (Math.abs(dd - rr) < 1e-9) {
      return { kind: 'tangent', intersections: 1, chord: 0 };
    }
    if (dd < rr) {
      var half = Math.sqrt(Math.max(0, rr * rr - dd * dd));
      return { kind: 'secant', intersections: 2, chord: r2(2 * half) };
    }
    return { kind: 'disjoint', intersections: 0, chord: 0 };
  }

  function tasksDone(state) {
    var s = state || {};
    var seen = Array.isArray(s.seen) ? s.seen : [];
    return {
      hitTan: seen.indexOf('tangent') >= 0,
      hitOut: seen.indexOf('disjoint') >= 0
    };
  }

  function renderSvg(d, R) {
    var res = relation(d, R);
    var col = res.kind === 'tangent' ? ORANGE : (res.kind === 'secant' ? GREEN : RED);
    var titleVi = res.kind === 'tangent'
      ? 'd = R → Tiếp xúc (1 điểm chung)'
      : (res.kind === 'secant' ? 'd < R → Cắt nhau (2 điểm chung)' : 'd > R → Không giao nhau (0 điểm)');
    var titleEn = res.kind === 'tangent'
      ? 'd = R → Tangent (1 common point)'
      : (res.kind === 'secant' ? 'd < R → Secant (2 common points)' : 'd > R → Disjoint (0 points)');

    var cx = 132, cy = 132, scale = 13;
    var rPx = r2(R * scale);
    var lx = r2(cx + d * scale);

    var s = '<svg viewBox="0 0 360 232" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="232" rx="14" fill="' + PAPER + '"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="180" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="' + col + '">' + titleVi + '</text>' +
      '<text class="en" x="180" y="42" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + titleEn + '</text>' +
      '</g>';

    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rPx + '" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    /* Radius guide upward */
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - rPx) + '" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<text x="' + (cx - 10) + '" y="' + r2(cy - rPx / 2 + 5) + '" text-anchor="end" font-size="15" font-weight="800" fill="' + BLUE + '">R=' + R + '</text>';

    /* Line a */
    s += '<line x1="' + lx + '" y1="58" x2="' + lx + '" y2="212" stroke="' + col + '" stroke-width="3"/>';
    s += '<text x="' + Math.min(344, lx + 10) + '" y="74" text-anchor="start" font-size="16" font-weight="800" fill="' + col + '">a</text>';

    /* Segment OH = d */
    if (d > 0) {
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + lx + '" y2="' + cy + '" stroke="' + ORANGE + '" stroke-width="2.4"/>';
      s += '<path d="M ' + (lx - 10) + ' ' + cy + ' L ' + (lx - 10) + ' ' + (cy - 10) + ' L ' + lx + ' ' + (cy - 10) + '" fill="none" stroke="' + ORANGE + '" stroke-width="1.8"/>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + INK + '"/>';
    s += '<text x="' + (cx - 10) + '" y="' + (cy + 18) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">O</text>';
    s += '<circle cx="' + lx + '" cy="' + cy + '" r="4.5" fill="' + ORANGE + '"/>';
    s += '<text x="' + Math.min(344, lx + 10) + '" y="' + (cy + 6) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + ORANGE + '">H</text>';

    if (res.kind === 'secant') {
      var dy = Math.sqrt(Math.max(0, rPx * rPx - (d * scale) * (d * scale)));
      s += '<circle cx="' + lx + '" cy="' + r2(cy - dy) + '" r="5.5" fill="' + GREEN + '" stroke="#ffffff" stroke-width="1.5"/>';
      s += '<circle cx="' + lx + '" cy="' + r2(cy + dy) + '" r="5.5" fill="' + GREEN + '" stroke="#ffffff" stroke-width="1.5"/>';
    } else if (res.kind === 'tangent') {
      s += '<circle cx="' + lx + '" cy="' + cy + '" r="6" fill="' + ORANGE + '" stroke="#ffffff" stroke-width="1.5"/>';
    }

    s += '<text x="' + r2((cx + lx) / 2) + '" y="' + (cy + 24) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + ORANGE + '">d=' + d + '</text>';
    s += '</svg>';
    return s;
  }

  var model = {
    relation: relation,
    tasksDone: tasksDone,
    renderSvg: renderSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-lc-move',
      '.m9lc-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m9lc-svg svg{display:block;width:100%;max-width:380px}'
    );

    var R = 5;
    var state = { d: 3, seen: ['secant'] };
    var wrap = h('div.m9lc-wrap');
    var svgHost = h('div.m9lc-svg', { 'data-role': 'canvas' });
    var row = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function setD(v) {
      state.d = v;
      var res = relation(v, R);
      if (state.seen.indexOf(res.kind) < 0) state.seen.push(res.kind);
      var done = tasksDone(state);
      if (done.hitTan && ctx && ctx.done) ctx.done('hit-tan');
      if (done.hitOut && ctx && ctx.done) ctx.done('hit-out');
      draw();
      if (res.kind === 'tangent') {
        say({
          vi: 'd = 5 cm = R → đường thẳng a tiếp xúc (O; 5) tại đúng 1 tiếp điểm H và OH ⊥ a!',
          en: 'd = 5 cm = R → line a is tangent to (O; 5) at exactly 1 point H with OH ⊥ a!'
        });
      } else if (res.kind === 'secant') {
        say({
          vi: 'd = ' + v + ' cm < 5 cm → cắt nhau tại 2 điểm (dây cung AB ≈ ' + res.chord + ' cm).',
          en: 'd = ' + v + ' cm < 5 cm → intersects at 2 points (chord AB ≈ ' + res.chord + ' cm).'
        });
      } else {
        say({
          vi: 'd = ' + v + ' cm > 5 cm → đường thẳng và đường tròn không có điểm chung.',
          en: 'd = ' + v + ' cm > 5 cm → line and circle have 0 common points.'
        });
      }
    }

    function draw() {
      svgHost.innerHTML = renderSvg(state.d, R);
      ui.clear(row);
      [0, 3, 5, 7, 9].forEach(function (v) {
        row.appendChild(h('button', {
          type: 'button',
          'data-role': 'd-' + v,
          'aria-pressed': String(state.d === v),
          onclick: function () { setD(v); }
        }, 'd = ' + v + ' cm'));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn khoảng cách d = OH để dời đường thẳng a so với (O; 5 cm):',
      en: 'Pick distance d = OH to move line a relative to (O; 5 cm):'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(row);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({
      vi: 'Thử đặt d = 5 cm để đường thẳng trở thành tiếp tuyến, rồi tăng d > 5 cm.',
      en: 'Try d = 5 cm to make the line tangent, then increase d > 5 cm.'
    });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-line-circle/move-line', mount);
})(typeof window !== 'undefined' ? window : globalThis);
