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

  /* Sides 28, 32, 40: every step of k gives whole numbers, and no state shows a set of lengths used in a question. */
  var BASE = { a: 28, b: 32, c: 40 };

  function fmt(n, lang) {
    var s = String(+n.toFixed(2));
    return lang === 'vi' ? s.replace('.', ',') : s;
  }

  function triangleScaler(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var state = {
      k: 1.5,
      mode: 'ccc',
      scaled: false,
      checkedK1: false,
      checkedCgc: false,
      checkedGg: false
    };
    var reported = {};
    var ang = angles(BASE.a, BASE.b, BASE.c);
    var ALT = KL.i18n.plain({
      vi: 'Tam giác ABC và tam giác A\'B\'C\' thay đổi theo tỉ số đồng dạng k',
      en: 'Triangle ABC and triangle A\'B\'C\' changing with scale factor k'
    });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) {
        if (done[id] && !reported[id]) {
          reported[id] = true;
          ctx.done(id);
        }
      });
    }

    function label(x, y, s, fill, anchor) {
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (anchor || 'middle') + '" font-size="21" font-weight="700" fill="' + fill + '">' + s + '</text>';
    }

    /* n arcs at vertex V between rays VP and VQ. */
    function arcs(V, P, Q, n, col) {
      var a = Math.atan2(P[1] - V[1], P[0] - V[0]), b = Math.atan2(Q[1] - V[1], Q[0] - V[0]), out = '';
      if (b - a > Math.PI) b -= 2 * Math.PI;
      if (a - b > Math.PI) b += 2 * Math.PI;
      for (var j = 0; j < n; j++) {
        var line = [];
        for (var i = 0; i <= 8; i++) {
          var t = a + (b - a) * i / 8, r = 12 + 5 * j;
          line.push((V[0] + r * Math.cos(t)).toFixed(1) + ',' + (V[1] + r * Math.sin(t)).toFixed(1));
        }
        out += '<polyline points="' + line.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="2.4"/>';
      }
      return out;
    }

    /* One triangle standing on y = 148, 2.3 px per unit. The sides and angles used by the chosen case are highlighted. */
    function picture(tri, ox, names, fill, stroke, ink) {
      var p = coords(tri.a, tri.b, tri.c), px = 2.3, y = 148;
      var A = [ox, y], B = [ox + p.B[0] * px, y], C = [ox + p.C[0] * px, y - p.C[1] * px];
      function str(list) { return list.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
      var s = '<polygon points="' + str([A, B, C]) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>';
      if (state.mode === 'ccc') s += '<polygon points="' + str([A, B, C]) + '" fill="none" stroke="#c2410c" stroke-width="4"/>';
      if (state.mode === 'cgc') s += '<polyline points="' + str([B, A, C]) + '" fill="none" stroke="#c2410c" stroke-width="4"/>';
      if (state.mode !== 'ccc') s += arcs(A, B, C, 1, '#dc2626');
      if (state.mode === 'gg') s += arcs(B, A, C, 2, '#7c3aed');
      return s + label(A[0] - 5, y + 10, names[0], '#0f172a', 'end') + label(B[0] + 5, y + 10, names[1], '#0f172a', 'start') + label(C[0], C[1] - 8, names[2], '#0f172a') +
        label((A[0] + B[0]) / 2, y + 28, tri.c, ink) +
        label((A[0] + C[0]) / 2 - 8, (A[1] + C[1]) / 2 - 1, tri.b, ink, 'end') +
        label((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2 - 1, tri.a, ink, 'start');
    }

    /* Controls are built once; draw() only refreshes the picture, the two text lines and the pressed state, so the slider keeps the drag and the focus. */
    var figBox = h('div');
    var readout = h('div', { class: 'wk-value', 'aria-live': 'polite' });
    var note = h('div', { class: 'wk-msg', 'aria-live': 'polite' });
    var slider = h('input.wk-range', {
      type: 'range', min: 0.5, max: 2, step: 0.25, value: state.k,
      'aria-label': KL.i18n.plain({ vi: 'Tỉ số đồng dạng k', en: 'Scale factor k' }),
      oninput: function (e) {
        state.k = Number(e.target.value);
        state.scaled = true;
        draw();
        checkTasks();
      },
      /* fires when the slider is let go (or after an arrow key): k is really set to 1, not just passed on the way */
      onchange: function (e) {
        if (Number(e.target.value) === 1) state.checkedK1 = true;
        checkTasks();
      }
    });
    var modes = [
      { id: 'ccc', vi: 'Kiểm tra c.c.c', en: 'Check SSS' },
      { id: 'cgc', vi: 'Kiểm tra c.g.c', en: 'Check SAS' },
      { id: 'gg', vi: 'Kiểm tra g.g', en: 'Check AA' }
    ].map(function (m) {
      var el = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () {
          state.mode = m.id;
          if (m.id === 'cgc') state.checkedCgc = true;
          if (m.id === 'gg') state.checkedGg = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: m.vi, en: m.en })]);
      return { id: m.id, el: el };
    });

    function say(box, text) {
      clear(box);
      box.appendChild(bi(text));
    }

    function draw() {
      figBox.innerHTML = '<svg viewBox="0 0 400 186" role="img" aria-label="' + ALT + '" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        picture(BASE, 30, ['A', 'B', 'C'], '#dbeafe', '#1d4ed8', '#1e3a8a') +
        picture(scale(BASE, state.k), 178, ['A\'', 'B\'', 'C\''], '#dcfce7', '#15803d', '#14532d') + '</svg>';
      say(readout, {
        vi: 'k = A\'B\'/AB = ' + fmt(state.k, 'vi') + ' · Ba góc giữ nguyên, làm tròn: ' + Math.round(ang.A) + '°, ' + Math.round(ang.B) + '°, ' + Math.round(ang.C) + '°',
        en: 'k = A\'B\'/AB = ' + fmt(state.k, 'en') + ' · Angles stay the same, rounded: ' + Math.round(ang.A) + '°, ' + Math.round(ang.B) + '°, ' + Math.round(ang.C) + '°'
      });
      say(note, state.mode === 'ccc' ? {
        vi: 'Trường hợp c.c.c: ba tỉ số cạnh tương ứng đều bằng ' + fmt(state.k, 'vi') + '.',
        en: 'SSS case: all three ratios of matching sides equal ' + fmt(state.k, 'en') + '.'
      } : state.mode === 'cgc' ? {
        vi: 'Trường hợp c.g.c: hai cặp cạnh tô cam đều có tỉ số ' + fmt(state.k, 'vi') + ', góc xen giữa đều khoảng ' + Math.round(ang.A) + '°.',
        en: 'SAS case: both pairs of orange sides have ratio ' + fmt(state.k, 'en') + ', and both included angles are about ' + Math.round(ang.A) + '°.'
      } : {
        vi: 'Trường hợp g.g: chỉ cần hai cặp góc bằng nhau (khoảng ' + Math.round(ang.A) + '° và ' + Math.round(ang.B) + '°) là đủ đồng dạng.',
        en: 'AA case: just two pairs of equal angles (about ' + Math.round(ang.A) + '° and ' + Math.round(ang.B) + '°) are enough for similarity.'
      });
      modes.forEach(function (m) { m.el.setAttribute('aria-pressed', m.id === state.mode ? 'true' : 'false'); });
    }

    host.appendChild(h('div', { class: 'wk-controls' }, [
      h('span', { class: 'wk-label' }, [bi({ vi: 'Tỉ số đồng dạng k', en: 'Scale factor k' })]), slider
    ]));
    host.appendChild(h('div', { class: 'wk-controls wk-seg' }, modes.map(function (m) { return m.el; })));
    host.appendChild(figBox);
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
    tasksDone: tasksDone,
    BASE: BASE
  };

  KL.registerWidget('m8-similar/triangle-scaler', triangleScaler);
})(typeof window === 'undefined' ? globalThis : window);
