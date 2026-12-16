/* [Gemini] m8-similar/triangle-scaler — Khám phá hai tam giác đồng dạng và ba trường hợp c.c.c, c.g.c, g.g */
(function (root) {
  'use strict';
  var KL = root.KL;

  function coords(a, b, c) {
    /* Side c on base AB (from (0,0) to (c,0)); side b = AC; side a = BC */
    var x = (b * b + c * c - a * a) / (2 * c);
    var y2 = Math.max(0, b * b - x * x);
    var y = Math.sqrt(y2);
    return { A: [0, 0], B: [c, 0], C: [x, y] };
  }

  function deg(rad) { return +(rad * 180 / Math.PI).toFixed(1); }

  function angles(a, b, c) {
    var cosA = Math.min(1, Math.max(-1, (b * b + c * c - a * a) / (2 * b * c)));
    var cosB = Math.min(1, Math.max(-1, (a * a + c * c - b * b) / (2 * a * c)));
    var A = deg(Math.acos(cosA));
    var B = deg(Math.acos(cosB));
    var C = +(180 - A - B).toFixed(1);
    return { A: A, B: B, C: C };
  }

  function scale(tri, k) {
    return { a: +(tri.a * k).toFixed(3), b: +(tri.b * k).toFixed(3), c: +(tri.c * k).toFixed(3) };
  }

  function ratios(t1, t2) {
    var s1 = [t1.a, t1.b, t1.c].sort(function (x, y) { return x - y; });
    var s2 = [t2.a, t2.b, t2.c].sort(function (x, y) { return x - y; });
    return [+(s1[0] / s2[0]).toFixed(4), +(s1[1] / s2[1]).toFixed(4), +(s1[2] / s2[2]).toFixed(4)];
  }

  function close(x, y) { return Math.abs(x - y) < 1e-3; }

  function similarCase(t1, t2) {
    if (t1.a && t1.b && t1.c && t2.a && t2.b && t2.c) {
      var r = ratios(t1, t2);
      return (close(r[0], r[1]) && close(r[1], r[2])) ? 'ccc' : null;
    }
    if (t1.s1 && t1.s2 && t1.angle != null && t2.s1 && t2.s2 && t2.angle != null) {
      var p1 = [t1.s1, t1.s2].sort(function (x, y) { return x - y; });
      var p2 = [t2.s1, t2.s2].sort(function (x, y) { return x - y; });
      if (close(t1.angle, t2.angle) && close(p1[0] / p2[0], p1[1] / p2[1])) return 'cgc';
      return null;
    }
    if (t1.A != null && t1.B != null && t2.A != null && t2.B != null) {
      var a1 = [t1.A, t1.B, 180 - t1.A - t1.B].sort(function (x, y) { return x - y; });
      var a2 = [t2.A, t2.B, 180 - t2.A - t2.B].sort(function (x, y) { return x - y; });
      if (close(a1[0], a2[0]) && close(a1[1], a2[1]) && close(a1[2], a2[2])) return 'gg';
      return null;
    }
    return null;
  }

  function tasksDone(state) {
    var out = {};
    if (state.scaled) out['t-scale'] = true;
    if (state.checkedK1) out['t-k1'] = true;
    if (state.checkedCgc) out['t-cgc'] = true;
    if (state.checkedGg) out['t-gg'] = true;
    return out;
  }

  function triangleScaler(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var base = { a: 4, b: 5, c: 6 };
    var state = {
      k: 1.5,
      mode: 'ccc',
      scaled: false,
      checkedK1: false,
      checkedCgc: false,
      checkedGg: false
    };

    var board = svg.create(400, 230, {
      alt: {
        vi: 'Hai tam giác ABC và A phẩy B phẩy C phẩy thay đổi theo tỉ số đồng dạng k',
        en: 'Triangles ABC and A prime B prime C prime changing with scale factor k'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function fmt(n, lang) {
      var s = Number(n.toFixed(1)).toString();
      return lang === 'vi' ? s.replace('.', ',') : s;
    }

    function polyStr(pts, ox, oy, px) {
      return [pts.A, pts.B, pts.C].map(function (p) {
        return (ox + p[0] * px).toFixed(1) + ',' + (oy - p[1] * px).toFixed(1);
      }).join(' ');
    }

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 230, rx: 14, fill: '#f8fafc' }));

      var tri2 = scale(base, state.k);
      var p1 = coords(base.a, base.b, base.c);
      var p2 = coords(tri2.a, tri2.b, tri2.c);
      var ang = angles(base.a, base.b, base.c);
      var px = 16;

      /* Original triangle ABC on left */
      board.appendChild(el('polygon', {
        points: polyStr(p1, 24, 178, px),
        fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 3
      }));
      board.appendChild(svg.biText(24 + base.c * px / 2, 202, '6', { size: 18, weight: 700, fill: '#1e3a8a' }));
      board.appendChild(svg.biText(24 + p1.C[0] * px - 22, 178 - p1.C[1] * px / 2, '5', { size: 18, weight: 700, fill: '#1e3a8a' }));
      board.appendChild(svg.biText(24 + (base.c + p1.C[0]) * px / 2 + 16, 178 - p1.C[1] * px / 2, '4', { size: 18, weight: 700, fill: '#1e3a8a' }));

      /* Scaled triangle A'B'C' on right */
      var ox2 = 175;
      board.appendChild(el('polygon', {
        points: polyStr(p2, ox2, 178, px),
        fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 3
      }));
      board.appendChild(svg.biText(ox2 + tri2.c * px / 2, 202, fmt(tri2.c, 'en'), { size: 18, weight: 700, fill: '#14532d' }));
      board.appendChild(svg.biText(ox2 + p2.C[0] * px - 24, 178 - p2.C[1] * px / 2, fmt(tri2.b, 'en'), { size: 18, weight: 700, fill: '#14532d' }));
      board.appendChild(svg.biText(ox2 + (tri2.c + p2.C[0]) * px / 2 + 18, 178 - p2.C[1] * px / 2, fmt(tri2.a, 'en'), { size: 18, weight: 700, fill: '#14532d' }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'k = ' + fmt(state.k, 'vi') + ' | Các góc giữ nguyên: ' + fmt(ang.A, 'vi') + '°, ' + fmt(ang.B, 'vi') + '°, ' + fmt(ang.C, 'vi') + '°',
        en: 'k = ' + fmt(state.k, 'en') + ' | Angles stay: ' + fmt(ang.A, 'en') + '°, ' + fmt(ang.B, 'en') + '°, ' + fmt(ang.C, 'en') + '°'
      }));

      KL.ui.clear(note);
      if (state.mode === 'ccc') {
        note.appendChild(bi({
          vi: 'Trường hợp c.c.c: ba tỉ số cạnh tương ứng đều bằng ' + fmt(state.k, 'vi') + (state.k === 1 ? ' (hai tam giác bằng nhau).' : '.'),
          en: 'SSS case: all three corresponding side ratios equal ' + fmt(state.k, 'en') + (state.k === 1 ? ' (congruent triangles).' : '.')
        }));
      } else if (state.mode === 'cgc') {
        note.appendChild(bi({
          vi: 'Trường hợp c.g.c: hai cặp cạnh tỉ lệ theo ' + fmt(state.k, 'vi') + ' và góc xen giữa bằng ' + fmt(ang.A, 'vi') + '°.',
          en: 'SAS case: two pairs of sides have ratio ' + fmt(state.k, 'en') + ' and the included angle is ' + fmt(ang.A, 'en') + '°.'
        }));
      } else {
        note.appendChild(bi({
          vi: 'Trường hợp g.g: chỉ cần hai góc tương ứng bằng nhau (' + fmt(ang.A, 'vi') + '° và ' + fmt(ang.B, 'vi') + '°) là đủ đồng dạng.',
          en: 'AA case: just two pairs of equal angles (' + fmt(ang.A, 'en') + '° and ' + fmt(ang.B, 'en') + '°) guarantee similarity.'
        }));
      }
    }

    var slider = h('label.wk-group', null, [
      bi({ vi: 'Tỉ số đồng dạng k', en: 'Scale factor k' }, 'span', 'wk-label'),
      h('input.wk-range', {
        type: 'range', min: 0.5, max: 2, step: 0.25, value: state.k,
        oninput: function (e) {
          state.k = Number(e.target.value);
          state.scaled = true;
          if (state.k === 1) state.checkedK1 = true;
          draw();
          checkTasks();
        }
      })
    ]);

    var modeBtns = [
      { id: 'ccc', vi: 'Kiểm tra c.c.c', en: 'Check SSS' },
      { id: 'cgc', vi: 'Kiểm tra c.g.c', en: 'Check SAS' },
      { id: 'gg', vi: 'Kiểm tra g.g', en: 'Check AA' }
    ].map(function (m) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.mode = m.id;
          if (m.id === 'cgc') state.checkedCgc = true;
          if (m.id === 'gg') state.checkedGg = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: m.vi, en: m.en })]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, [slider]));
    host.appendChild(h('div.wk-controls', null, modeBtns));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  triangleScaler.model = {
    coords: coords,
    angles: angles,
    scale: scale,
    ratios: ratios,
    similarCase: similarCase,
    tasksDone: tasksDone
  };

  KL.registerWidget('m8-similar/triangle-scaler', triangleScaler);
})(typeof window === 'undefined' ? globalThis : window);
