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
      a: 6,
      h: 4,
      switchedKind: false,
      changedEdge: false,
      changedHeight: false,
      toggledNet: false
    };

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
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function fmt(n, lang) {
      var s = Number(n.toFixed(1)).toString();
      return lang === 'vi' ? s.replace('.', ',') : s;
    }

    function draw3D() {
      var cx = 200, baseY = 172;
      var halfW = 36 + state.a * 5;
      var topY = Math.max(24, baseY - 26 - state.h * 14);
      if (state.kind === 'sq') {
        var A = [cx - halfW, baseY - 12];
        var B = [cx + halfW - 22, baseY - 12];
        var C = [cx + halfW + 12, baseY + 26];
        var D = [cx - halfW + 34, baseY + 26];
        var S = [cx + 6, topY];
        var O = [cx + 6, baseY + 7];
        var M = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2];

        board.appendChild(el('polygon', {
          points: A.join(',') + ' ' + B.join(',') + ' ' + C.join(',') + ' ' + D.join(','),
          fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 2
        }));
        board.appendChild(el('line', { x1: S[0], y1: S[1], x2: A[0], y2: A[1], stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
        board.appendChild(el('line', { x1: S[0], y1: S[1], x2: B[0], y2: B[1], stroke: '#1d4ed8', 'stroke-width': 2.5 }));
        board.appendChild(el('line', { x1: S[0], y1: S[1], x2: C[0], y2: C[1], stroke: '#1d4ed8', 'stroke-width': 2.5 }));
        board.appendChild(el('line', { x1: S[0], y1: S[1], x2: D[0], y2: D[1], stroke: '#1d4ed8', 'stroke-width': 2.5 }));
        board.appendChild(el('line', { x1: S[0], y1: S[1], x2: O[0], y2: O[1], stroke: '#059669', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' }));
        board.appendChild(el('line', { x1: S[0], y1: S[1], x2: M[0], y2: M[1], stroke: '#c2410c', 'stroke-width': 2.5 }));
        board.appendChild(svg.biText(O[0] - 14, (S[1] + O[1]) / 2 + 4, 'h', { size: 18, weight: 700, fill: '#047857' }));
        board.appendChild(svg.biText((S[0] + M[0]) / 2 + 16, (S[1] + M[1]) / 2 + 6, 'd', { size: 18, weight: 700, fill: '#c2410c' }));
        board.appendChild(svg.biText((C[0] + D[0]) / 2, baseY + 46, 'a = ' + state.a, { size: 18, weight: 700, fill: '#1e3a8a' }));
      } else {
        var P1 = [cx - halfW, baseY + 18];
        var P2 = [cx + halfW, baseY + 18];
        var P3 = [cx - 8, baseY - 22];
        var S2 = [cx - 2, topY];
        var O2 = [cx - 2, baseY + 4];
        var M2 = [cx, baseY + 18];

        board.appendChild(el('polygon', {
          points: P1.join(',') + ' ' + P2.join(',') + ' ' + P3.join(','),
          fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2
        }));
        board.appendChild(el('line', { x1: S2[0], y1: S2[1], x2: P3[0], y2: P3[1], stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
        board.appendChild(el('line', { x1: S2[0], y1: S2[1], x2: P1[0], y2: P1[1], stroke: '#15803d', 'stroke-width': 2.5 }));
        board.appendChild(el('line', { x1: S2[0], y1: S2[1], x2: P2[0], y2: P2[1], stroke: '#15803d', 'stroke-width': 2.5 }));
        board.appendChild(el('line', { x1: S2[0], y1: S2[1], x2: O2[0], y2: O2[1], stroke: '#1d4ed8', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' }));
        board.appendChild(el('line', { x1: S2[0], y1: S2[1], x2: M2[0], y2: M2[1], stroke: '#c2410c', 'stroke-width': 2.5 }));
        board.appendChild(svg.biText(O2[0] - 16, (S2[1] + O2[1]) / 2 + 4, 'h', { size: 18, weight: 700, fill: '#1d4ed8' }));
        board.appendChild(svg.biText(M2[0] + 16, (S2[1] + M2[1]) / 2 + 6, 'd', { size: 18, weight: 700, fill: '#c2410c' }));
        board.appendChild(svg.biText(cx, baseY + 42, 'a = ' + state.a, { size: 18, weight: 700, fill: '#14532d' }));
      }
    }

    function drawNet() {
      var cx = 200, cy = 116;
      if (state.kind === 'sq') {
        var s = 54, triH = 44;
        board.appendChild(el('rect', { x: cx - s / 2, y: cy - s / 2, width: s, height: s, fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 2.5 }));
        var tris = [
          (cx - s / 2) + ',' + (cy - s / 2) + ' ' + (cx + s / 2) + ',' + (cy - s / 2) + ' ' + cx + ',' + (cy - s / 2 - triH),
          (cx + s / 2) + ',' + (cy - s / 2) + ' ' + (cx + s / 2) + ',' + (cy + s / 2) + ' ' + (cx + s / 2 + triH) + ',' + cy,
          (cx - s / 2) + ',' + (cy + s / 2) + ' ' + (cx + s / 2) + ',' + (cy + s / 2) + ' ' + cx + ',' + (cy + s / 2 + triH),
          (cx - s / 2) + ',' + (cy - s / 2) + ' ' + (cx - s / 2) + ',' + (cy + s / 2) + ' ' + (cx - s / 2 - triH) + ',' + cy
        ];
        tris.forEach(function (pts) {
          board.appendChild(el('polygon', { points: pts, fill: '#ffedd5', stroke: '#c2410c', 'stroke-width': 2 }));
        });
      } else {
        var r = 46;
        var b1 = [cx, cy - r], b2 = [cx - 40, cy + 24], b3 = [cx + 40, cy + 24];
        board.appendChild(el('polygon', { points: b1.join(',') + ' ' + b2.join(',') + ' ' + b3.join(','), fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5 }));
        var t1 = b1.join(',') + ' ' + b2.join(',') + ' ' + (cx - 72) + ',' + (cy - 34);
        var t2 = b1.join(',') + ' ' + b3.join(',') + ' ' + (cx + 72) + ',' + (cy - 34);
        var t3 = b2.join(',') + ' ' + b3.join(',') + ' ' + cx + ',' + (cy + 84);
        [t1, t2, t3].forEach(function (pts) {
          board.appendChild(el('polygon', { points: pts, fill: '#ffedd5', stroke: '#c2410c', 'stroke-width': 2 }));
        });
      }
    }

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 230, rx: 14, fill: '#f8fafc' }));
      if (state.view === '3d') draw3D(); else drawNet();

      var d = slant(state.kind, state.a, state.h);
      var sLat = lateralArea(state.kind, state.a, d);
      var vol = volume(state.kind, state.a, state.h);
      var f = faces(state.kind);

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Trung đoạn d ≈ ' + fmt(d, 'vi') + ' | S_xq ≈ ' + fmt(sLat, 'vi') + ' | V ≈ ' + fmt(vol, 'vi'),
        en: 'Slant d ≈ ' + fmt(d, 'en') + ' | Lateral S ≈ ' + fmt(sLat, 'en') + ' | V ≈ ' + fmt(vol, 'en')
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: (state.kind === 'sq' ? 'Chóp tứ giác đều: ' : 'Chóp tam giác đều: ') + f.lateralFaces + ' mặt bên tam giác cân, ' + f.vertices + ' đỉnh, ' + f.edges + ' cạnh.',
        en: (state.kind === 'sq' ? 'Square pyramid: ' : 'Triangular pyramid: ') + f.lateralFaces + ' isosceles faces, ' + f.vertices + ' vertices, ' + f.edges + ' edges.'
      }));
    }

    var kindBtns = [
      { id: 'sq', vi: 'Chóp tứ giác đều', en: 'Square pyramid' },
      { id: 'tri', vi: 'Chóp tam giác đều', en: 'Triangular pyramid' }
    ].map(function (k) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.kind = k.id;
          state.switchedKind = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: k.vi, en: k.en })]);
    });

    var viewBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.view = state.view === '3d' ? 'net' : '3d';
        state.toggledNet = true;
        draw();
        checkTasks();
      }
    }, [bi({ vi: 'Đổi 3D / Khai triển', en: 'Toggle 3D / Net' })]);

    var aSlider = h('label.wk-group', null, [
      bi({ vi: 'Cạnh đáy a', en: 'Base edge a' }, 'span', 'wk-label'),
      h('input.wk-range', {
        type: 'range', min: 4, max: 12, step: 2, value: state.a,
        oninput: function (e) {
          state.a = Number(e.target.value);
          state.changedEdge = true;
          draw();
          checkTasks();
        }
      })
    ]);

    var hSlider = h('label.wk-group', null, [
      bi({ vi: 'Chiều cao h', en: 'Height h' }, 'span', 'wk-label'),
      h('input.wk-range', {
        type: 'range', min: 3, max: 9, step: 1, value: state.h,
        oninput: function (e) {
          state.h = Number(e.target.value);
          state.changedHeight = true;
          draw();
          checkTasks();
        }
      })
    ]);

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, kindBtns.concat([viewBtn])));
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
