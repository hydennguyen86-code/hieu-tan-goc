/* m9-two-circles widgets (Toán 9 tập một, Chương V Bài 17, Kết nối tri thức).
 * "drag-center": move center O' relative to (O; R = 5 cm, r = 3 cm) and classify all 5+ positions.
 * Pure model: KL.widgets['m9-two-circles/drag-center'].model (no DOM).
 * All examples and geometry are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function r2(v) { return Math.round(v * 100) / 100; }

  /** Pure function: classify two circles of radii R, r at center distance d = OO'. */
  function twoCircles(d, R, r) {
    var dd = Number(d), rr1 = Number(R), rr2 = Number(r);
    if (!(rr1 > 0) || !(rr2 > 0) || dd < 0 || !isFinite(dd)) {
      return { kind: 'invalid', intersections: 0 };
    }
    var big = Math.max(rr1, rr2);
    var small = Math.min(rr1, rr2);
    var sum = big + small;
    var diff = big - small;
    var eps = 1e-9;

    if (dd <= eps && diff <= eps) {
      return { kind: 'coincident', intersections: Infinity };
    }
    if (dd > sum + eps) {
      return { kind: 'external-disjoint', intersections: 0 };
    }
    if (Math.abs(dd - sum) <= eps) {
      return { kind: 'external-tangent', intersections: 1 };
    }
    if (dd > diff + eps && dd < sum - eps) {
      return { kind: 'intersecting', intersections: 2 };
    }
    if (diff > eps && Math.abs(dd - diff) <= eps) {
      return { kind: 'internal-tangent', intersections: 1 };
    }
    return {
      kind: dd <= eps ? 'concentric' : 'containing',
      intersections: 0
    };
  }

  function tasksDone(state) {
    var s = state || {};
    var seen = Array.isArray(s.seen) ? s.seen : [];
    return {
      hitExt: seen.indexOf('external-tangent') >= 0,
      hitInt: seen.indexOf('internal-tangent') >= 0
    };
  }

  function labelsFor(kind) {
    if (kind === 'external-disjoint') return { vi: 'd > R + r → Ở ngoài nhau (0 điểm)', en: 'd > R + r → Externally disjoint (0)', col: RED };
    if (kind === 'external-tangent') return { vi: 'd = R + r → Tiếp xúc ngoài (1 điểm)', en: 'd = R + r → Externally tangent (1)', col: ORANGE };
    if (kind === 'intersecting') return { vi: 'R − r < d < R + r → Cắt nhau (2 điểm)', en: 'R − r < d < R + r → Intersecting (2)', col: GREEN };
    if (kind === 'internal-tangent') return { vi: 'd = R − r → Tiếp xúc trong (1 điểm)', en: 'd = R − r → Internally tangent (1)', col: ORANGE };
    if (kind === 'concentric') return { vi: 'd = 0 → Đồng tâm (đựng nhau, 0 điểm)', en: 'd = 0 → Concentric (0 points)', col: RED };
    return { vi: 'd < R − r → Đựng nhau (0 điểm)', en: 'd < R − r → One inside another (0)', col: RED };
  }

  function renderSvg(d, R, r) {
    var res = twoCircles(d, R, r);
    var lb = labelsFor(res.kind);
    var scale = 12;
    var cy = 132;
    var span = d * scale;
    var ox = r2(Math.max(82, 180 - span / 2));
    var o2x = r2(ox + span);
    var r1 = r2(R * scale);
    var r2px = r2(r * scale);

    var s = '<svg viewBox="0 0 360 228" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="228" rx="14" fill="' + PAPER + '"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="180" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="' + lb.col + '">' + lb.vi + '</text>' +
      '<text class="en" x="180" y="42" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + lb.en + '</text>' +
      '</g>';

    s += '<circle cx="' + ox + '" cy="' + cy + '" r="' + r1 + '" fill="rgba(37,99,235,0.08)" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<circle cx="' + o2x + '" cy="' + cy + '" r="' + r2px + '" fill="rgba(234,88,12,0.08)" stroke="' + lb.col + '" stroke-width="2.5"/>';

    if (d > 0) {
      s += '<line x1="' + ox + '" y1="' + cy + '" x2="' + o2x + '" y2="' + cy + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 3"/>';
    }
    s += '<circle cx="' + ox + '" cy="' + cy + '" r="4.5" fill="' + BLUE + '"/>';
    s += '<text x="' + (ox - 10) + '" y="' + (cy + 6) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + BLUE + '">O</text>';
    s += '<circle cx="' + o2x + '" cy="' + cy + '" r="4.5" fill="' + lb.col + '"/>';
    s += '<text x="' + Math.min(344, o2x + 10) + '" y="' + (cy + 6) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + lb.col + '">O′</text>';

    if (res.kind === 'intersecting') {
      var a = (r1 * r1 - r2px * r2px + span * span) / (2 * span);
      var hh = Math.sqrt(Math.max(0, r1 * r1 - a * a));
      var ix = r2(ox + a);
      s += '<circle cx="' + ix + '" cy="' + r2(cy - hh) + '" r="5" fill="' + GREEN + '" stroke="#ffffff" stroke-width="1.5"/>';
      s += '<circle cx="' + ix + '" cy="' + r2(cy + hh) + '" r="5" fill="' + GREEN + '" stroke="#ffffff" stroke-width="1.5"/>';
    } else if (res.kind === 'external-tangent') {
      s += '<circle cx="' + r2(ox + r1) + '" cy="' + cy + '" r="5.5" fill="' + ORANGE + '" stroke="#ffffff" stroke-width="1.5"/>';
    } else if (res.kind === 'internal-tangent') {
      s += '<circle cx="' + r2(ox + r1) + '" cy="' + cy + '" r="5.5" fill="' + ORANGE + '" stroke="#ffffff" stroke-width="1.5"/>';
    }

    s += '<text x="180" y="214" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">R=' + R + ', r=' + r + ', d=' + d + ' cm</text>';
    s += '</svg>';
    return s;
  }

  var model = {
    twoCircles: twoCircles,
    tasksDone: tasksDone,
    renderSvg: renderSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-tc-drag',
      '.m9tc-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m9tc-svg svg{display:block;width:100%;max-width:380px}'
    );

    var R = 5, r = 3;
    var state = { d: 5, seen: ['intersecting'] };
    var wrap = h('div.m9tc-wrap');
    var svgHost = h('div.m9tc-svg', { 'data-role': 'canvas' });
    var row = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function setD(v) {
      state.d = v;
      var res = twoCircles(v, R, r);
      if (state.seen.indexOf(res.kind) < 0) state.seen.push(res.kind);
      var done = tasksDone(state);
      if (done.hitExt && ctx && ctx.done) ctx.done('hit-ext');
      if (done.hitInt && ctx && ctx.done) ctx.done('hit-int');
      draw();
      var lb = labelsFor(res.kind);
      say({ vi: lb.vi + ' (R − r = 2, R + r = 8).', en: lb.en + ' (R − r = 2, R + r = 8).' });
    }

    function draw() {
      svgHost.innerHTML = renderSvg(state.d, R, r);
      ui.clear(row);
      [0, 1, 2, 5, 8, 10].forEach(function (v) {
        row.appendChild(h('button', {
          type: 'button',
          'data-role': 'd-' + v,
          'aria-pressed': String(state.d === v),
          onclick: function () { setD(v); }
        }, 'd = ' + v));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn khoảng cách hai tâm d = OO′ với R = 5 cm và r = 3 cm:',
      en: 'Pick center distance d = OO′ for R = 5 cm and r = 3 cm:'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(row);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({
      vi: 'Thử đặt d = 8 cm (tiếp xúc ngoài) và d = 2 cm (tiếp xúc trong).',
      en: 'Try d = 8 cm (externally tangent) and d = 2 cm (internally tangent).'
    });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-two-circles/drag-center', mount);
})(typeof window !== 'undefined' ? window : globalThis);
