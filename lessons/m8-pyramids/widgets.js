/* [Gemini] m8-pyramids/pyramid-builder — Hình chóp tam giác đều và hình chóp tứ giác đều: mặt khai triển, trung đoạn, S_xq và V */
(function (root) {
  'use strict';
  var KL = root.KL;

  function faces(kind) {
    if (kind === 'tri') {
      return { baseSides: 3, lateralFaces: 3, totalFaces: 4, vertices: 4, edges: 6 };
    }
    return { baseSides: 4, lateralFaces: 4, totalFaces: 5, vertices: 5, edges: 8 };
  }

  function baseArea(kind, a) {
    if (kind === 'tri') return +(Math.sqrt(3) / 4 * a * a).toFixed(4);
    return +(a * a).toFixed(4);
  }

  function slant(kind, a, h) {
    var r = kind === 'tri' ? a / (2 * Math.sqrt(3)) : a / 2;
    return +Math.hypot(h, r).toFixed(4);
  }

  function lateralArea(kind, a, d) {
    var n = kind === 'tri' ? 3 : 4;
    var p = (n * a) / 2;
    return +(p * d).toFixed(4);
  }

  function volume(kind, a, h) {
    return +((1 / 3) * baseArea(kind, a) * h).toFixed(4);
  }

  function tasksDone(state) {
    var out = {};
    if (state.switchedKind) out['t-switch'] = true;
    if (state.changedEdge) out['t-edge'] = true;
    if (state.changedHeight) out['t-height'] = true;
    if (state.toggledNet) out['t-net'] = true;
    return out;
  }

  function pyramidBuilder(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      kind: 'sq',
      view: '3d',
      a: 9,
      h: 6,
      switchedKind: false,
      changedEdge: false,
      changedHeight: false,
      toggledNet: false
    };
    var reported = {};

    var board = svg.create(400, 230, {
      alt: {
        vi: 'Hình chóp đều và hình khai triển thay đổi theo cạnh đáy a và chiều cao h',
        en: 'Regular pyramid and its net changing with base edge a and height h'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) {
        if (done[id] && !reported[id]) {
          reported[id] = true;
          ctx.done(id);
        }
      });
    }

    function fmt(n, lang) {
      var s = Number(n.toFixed(1)).toString();
      return lang === 'vi' ? s.replace('.', ',') : s;
    }

    function val(n, lang) { return (Math.abs(n - +n.toFixed(1)) < 1e-6 ? ' = ' : ' ≈ ') + fmt(n, lang); }

    function add(tag, attrs) { board.appendChild(el(tag, attrs)); }
    function seg(p, q, col, w, dash) { add('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': w || 2.5, 'stroke-dasharray': dash || null }); }
    function pts(list) { return list.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
    function mid(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
    function tag(from, to, x, y, txt, col, anchor) {
      seg(from, to, col, 1.4);
      add('circle', { cx: to[0], cy: to[1], r: 3.5, fill: col });
      board.appendChild(svg.biText(x, y, txt, { size: 21, weight: 700, fill: col, anchor: anchor }));
    }

    /* 14 px = 1 đơn vị cho cả a và h */
    function draw3D() {
      var u = 14, w = state.a * u, y = 188, hid = '#94a3b8', sq = state.kind === 'sq';
      var dx = sq ? 0.3 * w : 0.2 * w, dy = sq ? 0.2 * w : 0.24 * w;
      var x = 200 - (sq ? (w + dx) / 2 : (w + dx) / 3);
      var A = [x, y], B = [x + w, y], C = sq ? [x + w + dx, y - dy] : null, D = [x + dx, y - dy];
      var O = sq ? mid(A, C) : [(A[0] + B[0] + D[0]) / 3, (A[1] + B[1] + D[1]) / 3];
      var S = [O[0], O[1] - state.h * u], M = mid(A, B), line = sq ? '#1d4ed8' : '#15803d';
      add('polygon', { points: pts(sq ? [A, B, C, D] : [A, B, D]), fill: sq ? '#dbeafe' : '#dcfce7', stroke: 'none' });
      seg(A, D, hid, 2, '5 4'); seg(S, D, hid, 2, '5 4'); seg(D, sq ? C : B, hid, 2, '5 4');
      seg(A, B, line); seg(S, A, line); seg(S, B, line);
      if (sq) { seg(B, C, line); seg(S, C, line); }
      seg(S, O, '#047857', 2.8, '5 3');
      seg(S, M, '#c2410c', 3);
      /* each label stands on the side of its own segment, so no leader crosses the other one */
      var toH = [S[0], S[1] + 0.35 * (O[1] - S[1])], toD = mid(S, M);
      if (M[0] < O[0]) {
        tag([326, 60], toH, 332, 66, 'h', '#047857', 'start');
        tag([74, 60], toD, 68, 66, 'd', '#c2410c', 'end');
      } else {
        tag([74, 60], toH, 68, 66, 'h', '#047857', 'end');
        tag([326, 60], toD, 332, 66, 'd', '#c2410c', 'start');
      }
      board.appendChild(svg.biText(M[0], y + 25, 'a = ' + state.a, { size: 21, weight: 700, fill: '#1e3a8a' }));
    }

    /* Hình khai triển dùng đúng a và d; d kẻ từ trung điểm cạnh đáy tới đỉnh mặt bên */
    function drawNet() {
      var sq = state.kind === 'sq', n = sq ? 4 : 3, u = sq ? 6.4 : 8, cx = 200, cy = sq ? 115 : 88;
      var d = slant(state.kind, state.a, state.h) * u, a = state.a * u;
      var r = sq ? a / 2 : a / (2 * Math.sqrt(3)), base = [], i;
      function at(t, rad) { return [cx + rad * Math.cos(t), cy + rad * Math.sin(t)]; }
      function foot(t, side) { var m = at(t, r); return [m[0] - side * a / 2 * Math.sin(t), m[1] + side * a / 2 * Math.cos(t)]; }
      for (i = 0; i < n; i++) {
        var t = Math.PI / 2 + i * 2 * Math.PI / n;
        base.push(foot(t, 1));
        add('polygon', { points: pts([foot(t, -1), foot(t, 1), at(t, r + d)]), fill: '#ffedd5', stroke: '#c2410c', 'stroke-width': 2 });
      }
      add('polygon', { points: pts(base), fill: sq ? '#dbeafe' : '#dcfce7', stroke: sq ? '#1d4ed8' : '#15803d', 'stroke-width': 2.5 });
      var t0 = Math.PI / 2;
      seg(at(t0, r), at(t0, r + d), '#b91c1c', 2.6);
      tag([326, 196], mid(at(t0, r), at(t0, r + d)), 332, 202, 'd', '#b91c1c', 'start');
    }

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 230, rx: 14, fill: '#f8fafc' }));
      if (state.view === '3d') draw3D(); else drawNet();
      kindBtns.forEach(function (b) { b.el.setAttribute('aria-pressed', b.id === state.kind ? 'true' : 'false'); });
      viewBtn.setAttribute('aria-pressed', state.view === 'net' ? 'true' : 'false');

      var d = slant(state.kind, state.a, state.h);
      var sLat = lateralArea(state.kind, state.a, d);
      var vol = volume(state.kind, state.a, state.h);
      var f = faces(state.kind);

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Trung đoạn d' + val(d, 'vi') + ' | S_xq' + val(sLat, 'vi') + ' | V' + val(vol, 'vi'),
        en: 'Slant height d' + val(d, 'en') + ' | S_lat' + val(sLat, 'en') + ' | V' + val(vol, 'en')
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: (state.kind === 'sq' ? 'Chóp tứ giác đều: ' : 'Chóp tam giác đều: ') + f.lateralFaces + ' mặt bên tam giác cân, ' + f.vertices + ' đỉnh, ' + f.edges + ' cạnh.',
        en: (state.kind === 'sq' ? 'Square pyramid: ' : 'Triangular pyramid: ') + f.lateralFaces + ' isosceles faces, ' + f.vertices + ' vertices, ' + f.edges + ' edges.'
      }));
    }

    /* Controls are built once; a drag only redraws the board and the two text lines, so the slider keeps the drag and the focus. */
    var kindBtns = [
      { id: 'sq', vi: 'Chóp tứ giác đều', en: 'Square pyramid' },
      { id: 'tri', vi: 'Chóp tam giác đều', en: 'Triangular pyramid' }
    ].map(function (k) {
      var b = h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.kind = k.id;
          if (k.id === 'tri') state.switchedKind = true;   /* the square pyramid is open at the start: clicking it again is no switch */
          draw();
          checkTasks();
        }
      }, [bi({ vi: k.vi, en: k.en })]);
      return { id: k.id, el: b };
    });

    var viewBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.view = state.view === '3d' ? 'net' : '3d';
        if (state.view === 'net') state.toggledNet = true;
        draw();
        checkTasks();
      }
    }, [bi({ vi: 'Đổi 3D / Khai triển', en: 'Toggle 3D / Net' })]);

    function slider(label, min, max, step, value, onmove) {
      return h('label.wk-group', null, [
        bi(label, 'span', 'wk-label'),
        h('input.wk-range', {
          type: 'range', 'aria-label': KL.i18n.plain(label), min: min, max: max, step: step, value: value,
          oninput: function (e) { onmove(Number(e.target.value)); draw(); checkTasks(); }
        })
      ]);
    }

    /* a = 5, 7, 9, 11 and h = 3 to 9: no place shows a result or the data of a later question (see the test). */
    var aSlider = slider({ vi: 'Cạnh đáy a', en: 'Base edge a' }, 5, 11, 2, state.a, function (v) {
      if (v !== state.a) state.changedEdge = true;
      state.a = v;
    });
    var hSlider = slider({ vi: 'Chiều cao h', en: 'Height h' }, 3, 9, 1, state.h, function (v) {
      if (v > state.h) state.changedHeight = true;   /* the task says: increase h */
      state.h = v;
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain({ vi: 'Loại hình chóp và cách xem', en: 'Kind of pyramid and view' }) }, kindBtns.map(function (b) { return b.el; }).concat([viewBtn])));
    host.appendChild(h('div.wk-controls', null, [aSlider, hSlider]));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  pyramidBuilder.model = {
    faces: faces,
    baseArea: baseArea,
    slant: slant,
    lateralArea: lateralArea,
    volume: volume,
    tasksDone: tasksDone
  };

  KL.registerWidget('m8-pyramids/pyramid-builder', pyramidBuilder);
})(typeof window === 'undefined' ? globalThis : window);
