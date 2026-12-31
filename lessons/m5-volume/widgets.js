/* m5-volume/pack widget: pack 1 cm³ cubes into a labelled empty box using +/- controls
 * for cubes per row (a), rows per layer (b), and layers (c), then press Pack (Xếp);
 * plus a Predict tab (doubling cube edge from 2 cm to 4 cm needs 8 times as many cubes).
 * Pure model exposed at KL.widgets['m5-volume/pack'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function validateEdge(n, name) {
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 1 || n > 6) {
      throw new Error('invalid ' + name + ': ' + n);
    }
  }

  /** Number of 1 cm³ cubes in 1 layer: a × b. */
  function layer(a, b) {
    validateEdge(a, 'a');
    validateEdge(b, 'b');
    return a * b;
  }

  /** Volume of a cuboid in cm³: a × b × c. */
  function volume(a, b, c) {
    validateEdge(a, 'a');
    validateEdge(b, 'b');
    validateEdge(c, 'c');
    return a * b * c;
  }

  /** Number of visible outer unit-cube faces drawn in oblique front-top-right view: a*b + a*c + b*c. */
  function faces(a, b, c) {
    validateEdge(a, 'a');
    validateEdge(b, 'b');
    validateEdge(c, 'c');
    return a * b + a * c + b * c;
  }

  /** Compare chosen (a, b, c) against target box (ta, tb, tc). */
  function checkFit(a, b, c, ta, tb, tc) {
    validateEdge(a, 'a'); validateEdge(b, 'b'); validateEdge(c, 'c');
    validateEdge(ta, 'ta'); validateEdge(tb, 'tb'); validateEdge(tc, 'tc');
    return {
      ok: a === ta && b === tb && c === tc,
      da: a - ta,
      db: b - tb,
      dc: c - tc
    };
  }

  var BOXES = [
    { id: 'chalk', name: { vi: 'Hộp phấn', en: 'Chalk box' }, a: 3, b: 2, c: 2, v: 12, choices: [7, 12, 16] },
    { id: 'tea',   name: { vi: 'Hộp trà',  en: 'Tea box' },   a: 4, b: 2, c: 3, v: 24, choices: [9, 18, 24] },
    { id: 'wood',  name: { vi: 'Hộp gỗ',   en: 'Wood box' },  a: 3, b: 3, c: 3, v: 27, choices: [27, 9, 18] },
    { id: 'gift',  name: { vi: 'Hộp quà',  en: 'Gift box' },  a: 4, b: 3, c: 3, v: 36, choices: [10, 36, 24] }
  ];

  var model = {
    BOXES: BOXES,
    layer: layer,
    volume: volume,
    faces: faces,
    checkFit: checkFit
  };

  function packWidget(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var S = KL.svg;
    var el = S.el;

    KL.ui.addStyle('m5-volume-pack',
      '.m5v-lab{display:flex;flex-direction:column;gap:.75rem}' +
      '.m5v-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}' +
      '.m5v-ctrl{display:flex;align-items:center;gap:.4rem;padding:.35rem .55rem;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.m5v-ctrl-val{min-width:28px;text-align:center;font-weight:800;font-size:1.15rem}' +
      '.m5v-btn{min-height:56px;min-width:56px;padding:.5rem .85rem;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer;font-size:1rem}' +
      '.m5v-btn:focus-visible{outline:3px solid #2563eb;outline-offset:2px}' +
      '.m5v-btn[aria-pressed="true"]{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}' +
      '.m5v-btn.m5v-go{background:#ea580c;border-color:#c2410c;color:#fff}' +
      '.m5v-btn.m5v-go .bi > .en{color:#fff !important}' +
      '.m5v-btn.m5v-ok{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.m5v-btn.m5v-bad{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}' +
      '.m5v-btn:disabled{opacity:.45;cursor:default}' +
      '.m5v-msg{padding:.65rem .85rem;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1;font-weight:600;line-height:1.45}' +
      '.m5v-badge{font-size:.95rem;font-weight:700;color:#475569}'
    );

    var st = {
      mode: 'pack',
      boxIdx: 0,
      a: 2,
      b: 1,
      c: 1,
      packed: false,
      choice: null,
      state: 'idle',
      solved: {},
      predictGuess: null,
      predictPacked: false,
      predictState: 'idle'
    };

    var wrap = h('div', {
      class: 'm5v-lab',
      'data-role': 'pack-lab',
      'data-mode': st.mode,
      'data-box': BOXES[0].id,
      'data-a': String(st.a),
      'data-b': String(st.b),
      'data-c': String(st.c),
      'data-packed': 'false',
      'data-state': 'idle',
      'data-predict-state': 'idle'
    }, []);
    host.appendChild(wrap);

    var modeRow = h('div', { class: 'm5v-row', role: 'group', 'data-role': 'mode-group' }, []);
    var boxRow = h('div', { class: 'm5v-row', role: 'group', 'data-role': 'box-group' }, []);
    var svg = S.create(400, 235, {
      alt: {
        vi: 'Chiếc hộp hình hộp chữ nhật xếp đầy các khối lập phương 1 cm³',
        en: 'A rectangular box packed with 1 cm³ unit cubes'
      }
    });
    svg.setAttribute('data-role', 'pack-svg');
    var ctrlRow = h('div', { class: 'm5v-row', 'data-role': 'ctrl-row' }, []);
    var actionRow = h('div', { class: 'm5v-row', 'data-role': 'action-row' }, []);
    var choiceRow = h('div', { class: 'm5v-row', role: 'group', 'data-role': 'choice-group' }, []);
    var msgBox = h('div', { class: 'm5v-msg', 'aria-live': 'polite', 'data-role': 'msg' }, []);
    var countBox = h('div', { class: 'm5v-badge', 'data-role': 'solved-count' }, []);

    wrap.appendChild(modeRow);
    wrap.appendChild(boxRow);
    wrap.appendChild(svg);
    wrap.appendChild(ctrlRow);
    wrap.appendChild(actionRow);
    wrap.appendChild(choiceRow);
    wrap.appendChild(msgBox);
    wrap.appendChild(countBox);

    function speak(m) {
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function setMsg(m, shouldSpeak) {
      KL.ui.clear(msgBox);
      msgBox.appendChild(bi(m));
      if (shouldSpeak) speak(m);
    }

    function solvedCount() {
      return Object.keys(st.solved).length;
    }

    function syncAttrs() {
      var box = BOXES[st.boxIdx];
      wrap.setAttribute('data-mode', st.mode);
      wrap.setAttribute('data-box', box.id);
      wrap.setAttribute('data-a', String(st.a));
      wrap.setAttribute('data-b', String(st.b));
      wrap.setAttribute('data-c', String(st.c));
      wrap.setAttribute('data-packed', st.packed ? 'true' : 'false');
      wrap.setAttribute('data-state', st.state);
      wrap.setAttribute('data-predict-guess', st.predictGuess === null ? '' : String(st.predictGuess));
      wrap.setAttribute('data-predict-packed', st.predictPacked ? 'true' : 'false');
      wrap.setAttribute('data-predict-state', st.predictState);
    }

    function addSvgText(x, y, txt, opts) {
      var o = opts || {};
      var t = el('text', {
        x: x, y: y,
        'text-anchor': o.anchor || 'middle',
        'font-size': o.size || 22,
        'font-weight': o.weight || 700,
        fill: o.fill || '#0f172a'
      });
      t.textContent = txt;
      svg.appendChild(t);
    }

    function addBiSvgText(x, y, vi, en, opts) {
      var o = opts || {};
      var sz = o.size || 22;
      var esz = o.enSize || Math.max(18, sz - 4);
      var dy = o.dy || (sz + 2);
      var g = el('g', { class: 'bi-svg' });
      var tv = el('text', { class: 'vi', x: x, y: y, 'text-anchor': o.anchor || 'middle', 'font-size': sz, 'font-weight': o.weight || 700, fill: o.fill || '#0f172a' });
      tv.textContent = vi;
      var te = el('text', { class: 'en', x: x, y: y + dy, 'text-anchor': o.anchor || 'middle', 'font-size': esz, 'font-weight': 600, fill: o.enFill || '#475569' });
      te.textContent = en;
      g.appendChild(tv); g.appendChild(te);
      svg.appendChild(g);
    }

    /** Draw exposed faces of cuboid (a, b, c) in oblique projection; total faces = a*b + a*c + b*c. */
    function drawCuboidFaces(parent, a, b, c, x0, y0, u, colors) {
      var dx = u * 0.52;
      var dy = u * 0.36;
      var g = el('g', { 'data-role': 'cuboid-faces' });
      var ix, iy, iz, x, y, pts;

      // Top faces (iz = c - 1, back to front)
      for (iy = b - 1; iy >= 0; iy--) {
        for (ix = 0; ix < a; ix++) {
          x = x0 + ix * u + iy * dx;
          y = y0 - c * u - iy * dy;
          pts = x + ',' + y + ' ' + (x + u) + ',' + y + ' ' + (x + u + dx) + ',' + (y - dy) + ' ' + (x + dx) + ',' + (y - dy);
          g.appendChild(el('polygon', { class: 'face-top', 'data-role': 'cube-face', points: pts, fill: colors.top, stroke: colors.stroke, 'stroke-width': 1.5 }));
        }
      }
      // Front faces (iy = 0, bottom to top)
      for (iz = 0; iz < c; iz++) {
        for (ix = 0; ix < a; ix++) {
          x = x0 + ix * u;
          y = y0 - iz * u;
          pts = x + ',' + y + ' ' + (x + u) + ',' + y + ' ' + (x + u) + ',' + (y - u) + ' ' + x + ',' + (y - u);
          g.appendChild(el('polygon', { class: 'face-front', 'data-role': 'cube-face', points: pts, fill: colors.front, stroke: colors.stroke, 'stroke-width': 1.5 }));
        }
      }
      // Right faces (ix = a - 1, back to front, bottom to top)
      for (iz = 0; iz < c; iz++) {
        for (iy = b - 1; iy >= 0; iy--) {
          x = x0 + a * u + iy * dx;
          y = y0 - iz * u - iy * dy;
          pts = x + ',' + y + ' ' + (x + dx) + ',' + (y - dy) + ' ' + (x + dx) + ',' + (y - u - dy) + ' ' + x + ',' + (y - u);
          g.appendChild(el('polygon', { class: 'face-right', 'data-role': 'cube-face', points: pts, fill: colors.right, stroke: colors.stroke, 'stroke-width': 1.5 }));
        }
      }
      parent.appendChild(g);
    }

    /** Draw empty wireframe box of target (ta, tb, tc). */
    function drawWireframe(parent, ta, tb, tc, x0, y0, u) {
      var dx = u * 0.52;
      var dy = u * 0.36;
      var W = ta * u, H = tc * u, Dx = tb * dx, Dy = tb * dy;
      var g = el('g', { 'data-role': 'box-wireframe' });
      // Back edges (dashed)
      g.appendChild(el('line', { x1: x0 + Dx, y1: y0 - Dy, x2: x0 + Dx + W, y2: y0 - Dy, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      g.appendChild(el('line', { x1: x0 + Dx, y1: y0 - Dy, x2: x0 + Dx, y2: y0 - Dy - H, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      g.appendChild(el('line', { x1: x0, y1: y0, x2: x0 + Dx, y2: y0 - Dy, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      // Outer solid box outline
      g.appendChild(el('rect', { x: x0, y: y0 - H, width: W, height: H, fill: 'none', stroke: '#334155', 'stroke-width': 2.5 }));
      g.appendChild(el('polygon', {
        points: x0 + ',' + (y0 - H) + ' ' + (x0 + W) + ',' + (y0 - H) + ' ' + (x0 + W + Dx) + ',' + (y0 - H - Dy) + ' ' + (x0 + Dx) + ',' + (y0 - H - Dy),
        fill: 'none', stroke: '#334155', 'stroke-width': 2.5
      }));
      g.appendChild(el('polygon', {
        points: (x0 + W) + ',' + y0 + ' ' + (x0 + W + Dx) + ',' + (y0 - Dy) + ' ' + (x0 + W + Dx) + ',' + (y0 - H - Dy) + ' ' + (x0 + W) + ',' + (y0 - H),
        fill: 'none', stroke: '#334155', 'stroke-width': 2.5
      }));
      parent.appendChild(g);
    }

    function drawPackSvg() {
      S.clear(svg);
      var box = BOXES[st.boxIdx];
      var u = 24;
      var x0 = 112;
      var y0 = 192;

      svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 235, rx: 12, fill: '#f8fafc' }));
      addBiSvgText(200, 24,
        box.name.vi + ': ' + box.a + ' × ' + box.b + ' × ' + box.c + ' cm',
        box.name.en + ': ' + box.a + ' × ' + box.b + ' × ' + box.c + ' cm',
        { size: 22, enSize: 18, dy: 21, weight: 800, fill: '#0f172a' }
      );

      if (st.packed) {
        var fit = checkFit(st.a, st.b, st.c, box.a, box.b, box.c);
        var cols = fit.ok
          ? { top: '#86efac', front: '#4ade80', right: '#22c55e', stroke: '#14532d' }
          : { top: '#fde68a', front: '#fbbf24', right: '#f59e0b', stroke: '#92400e' };
        drawCuboidFaces(svg, st.a, st.b, st.c, x0, y0, u, cols);
      }
      drawWireframe(svg, box.a, box.b, box.c, x0, y0, u);

      // Dimension labels around target box
      var W = box.a * u, H = box.c * u, Dx = box.b * u * 0.52, Dy = box.b * u * 0.36;
      addSvgText(x0 + W / 2, y0 + 28, box.a + ' cm', { size: 22, weight: 800, fill: '#1d4ed8' });
      addSvgText(x0 + W + Dx / 2 + 44, y0 - Dy / 2 + 12, box.b + ' cm', { size: 22, weight: 800, fill: '#0f766e' });
      addSvgText(x0 - 34, y0 - H / 2 + 8, box.c + ' cm', { size: 22, weight: 800, fill: '#b45309' });
    }

    function drawPredictSvg() {
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 235, rx: 12, fill: '#f8fafc' }));
      addBiSvgText(200, 24, 'Cạnh 2 cm  →  Cạnh 4 cm', 'Edge 2 cm  →  Edge 4 cm', { size: 22, enSize: 18, dy: 21, weight: 800, fill: '#0f172a' });

      var u = 22;
      if (st.predictPacked) {
        drawCuboidFaces(svg, 2, 2, 2, 54, 184, u, { top: '#bae6fd', front: '#38bdf8', right: '#0284c7', stroke: '#0c4a6e' });
        drawCuboidFaces(svg, 4, 4, 4, 214, 184, u, { top: '#bbf7d0', front: '#4ade80', right: '#16a34a', stroke: '#14532d' });
        addSvgText(86, 218, '8 cm³', { size: 22, weight: 800, fill: '#0369a1' });
        addSvgText(278, 218, '64 cm³', { size: 22, weight: 800, fill: '#15803d' });
      } else {
        drawWireframe(svg, 2, 2, 2, 54, 184, u);
        drawWireframe(svg, 4, 4, 4, 214, 184, u);
        addSvgText(86, 218, '2 cm', { size: 22, weight: 800, fill: '#0369a1' });
        addSvgText(278, 218, '4 cm', { size: 22, weight: 800, fill: '#15803d' });
      }
    }

    function makeStepper(key, labelVi, labelEn) {
      var decBtn = h('button', {
        type: 'button',
        class: 'm5v-btn',
        'data-role': key + '-dec',
        'aria-label': labelVi + ' giảm 1 · ' + labelEn + ' minus 1',
        disabled: st[key] <= 1,
        onclick: function () {
          if (st[key] > 1) {
            st[key]--;
            st.packed = false;
            st.choice = null;
            st.state = 'idle';
            render(true, {
              vi: labelVi + ': ' + st[key] + '. Con bấm Xếp để thử xếp vào hộp.',
              en: labelEn + ': ' + st[key] + '. Press Pack to try filling the box.'
            });
          }
        }
      }, ['−']);

      var incBtn = h('button', {
        type: 'button',
        class: 'm5v-btn',
        'data-role': key + '-inc',
        'aria-label': labelVi + ' tăng 1 · ' + labelEn + ' plus 1',
        disabled: st[key] >= 4,
        onclick: function () {
          if (st[key] < 4) {
            st[key]++;
            st.packed = false;
            st.choice = null;
            st.state = 'idle';
            render(true, {
              vi: labelVi + ': ' + st[key] + '. Con bấm Xếp để thử xếp vào hộp.',
              en: labelEn + ': ' + st[key] + '. Press Pack to try filling the box.'
            });
          }
        }
      }, ['+']);

      return h('div', { class: 'm5v-ctrl', 'data-role': 'ctrl-' + key }, [
        bi({ vi: labelVi, en: labelEn }),
        decBtn,
        h('span', { class: 'm5v-ctrl-val', 'data-role': key + '-val' }, [String(st[key])]),
        incBtn
      ]);
    }

    function mismatchMsg(fit) {
      var partsVi = [], partsEn = [];
      if (fit.da !== 0) {
        partsVi.push('chiều dài ' + (fit.da < 0 ? 'thiếu ' + (-fit.da) : 'thừa ' + fit.da));
        partsEn.push('row length is ' + (fit.da < 0 ? (-fit.da) + ' short' : fit.da + ' over'));
      }
      if (fit.db !== 0) {
        partsVi.push('số hàng ' + (fit.db < 0 ? 'thiếu ' + (-fit.db) : 'thừa ' + fit.db));
        partsEn.push('rows are ' + (fit.db < 0 ? (-fit.db) + ' short' : fit.db + ' over'));
      }
      if (fit.dc !== 0) {
        partsVi.push('số lớp ' + (fit.dc < 0 ? 'thiếu ' + (-fit.dc) : 'thừa ' + fit.dc));
        partsEn.push('layers are ' + (fit.dc < 0 ? (-fit.dc) + ' short' : fit.dc + ' over'));
      }
      return {
        vi: 'Chưa khít hộp: ' + partsVi.join(', ') + '. Con chỉnh lại rồi bấm Xếp nhé.',
        en: 'Does not fit: ' + partsEn.join(', ') + '. Adjust and press Pack again.'
      };
    }

    function render(shouldSpeak, msgOverride) {
      syncAttrs();
      KL.ui.clear(modeRow);
      [
        { id: 'pack', label: { vi: 'Xếp đầy hộp', en: 'Pack the box' } },
        { id: 'predict', label: { vi: 'Đoán trước', en: 'Predict' } }
      ].forEach(function (m) {
        modeRow.appendChild(h('button', {
          type: 'button',
          class: 'm5v-btn',
          'data-role': 'mode-' + m.id,
          'aria-pressed': st.mode === m.id ? 'true' : 'false',
          onclick: function () {
            st.mode = m.id;
            var msg = m.id === 'pack'
              ? { vi: 'Con chọn kích thước rồi bấm Xếp cho vừa khít hộp.', en: 'Pick the dimensions and press Pack to fill the box.' }
              : { vi: 'Hình lập phương cạnh 2 cm tăng lên cạnh 4 cm. Con đoán cần gấp mấy lần số khối 1 cm³ rồi bấm Xếp kiểm tra.', en: 'A cube edge grows from 2 cm to 4 cm. Guess how many times as many 1 cm³ cubes it holds, then press Pack to check.' };
            render(true, msg);
          }
        }, [bi(m.label)]));
      });

      KL.ui.clear(boxRow);
      KL.ui.clear(ctrlRow);
      KL.ui.clear(actionRow);
      KL.ui.clear(choiceRow);

      if (st.mode === 'pack') {
        BOXES.forEach(function (b, idx) {
          var isDone = !!st.solved[b.id];
          boxRow.appendChild(h('button', {
            type: 'button',
            class: 'm5v-btn' + (isDone ? ' m5v-ok' : ''),
            'data-role': 'box-' + b.id,
            'aria-pressed': st.boxIdx === idx ? 'true' : 'false',
            onclick: function () {
              st.boxIdx = idx;
              st.a = 2; st.b = 1; st.c = 1;
              st.packed = false; st.choice = null; st.state = 'idle';
              render(true, {
                vi: 'Đã chọn ' + b.name.vi.toLowerCase() + ' (' + b.a + ' × ' + b.b + ' × ' + b.c + ' cm). Con chỉnh số khối rồi bấm Xếp.',
                en: 'Selected ' + b.name.en.toLowerCase() + ' (' + b.a + ' × ' + b.b + ' × ' + b.c + ' cm). Adjust the cubes and press Pack.'
              });
            }
          }, [bi({ vi: b.name.vi + ' (' + b.a + '×' + b.b + '×' + b.c + ')', en: b.name.en + ' (' + b.a + '×' + b.b + '×' + b.c + ')' })]));
        });

        ctrlRow.appendChild(makeStepper('a', 'Khối/hàng', 'Per row'));
        ctrlRow.appendChild(makeStepper('b', 'Hàng/lớp', 'Rows'));
        ctrlRow.appendChild(makeStepper('c', 'Số lớp', 'Layers'));

        var cur = BOXES[st.boxIdx];
        actionRow.appendChild(h('button', {
          type: 'button',
          class: 'm5v-btn m5v-go',
          'data-role': 'pack-btn',
          onclick: function () {
            st.packed = true;
            st.choice = null;
            var fit = checkFit(st.a, st.b, st.c, cur.a, cur.b, cur.c);
            if (fit.ok) {
              st.state = 'packed';
              var perLayer = layer(cur.a, cur.b);
              render(true, {
                vi: 'Xếp vừa khít! Mỗi lớp có ' + cur.a + ' × ' + cur.b + ' = ' + perLayer + ' khối, có ' + cur.c + ' lớp. Con chọn thể tích đúng của hộp.',
                en: 'Exact fit! Each layer has ' + cur.a + ' × ' + cur.b + ' = ' + perLayer + ' cubes, with ' + cur.c + ' layers. Pick the box volume.'
              });
            } else {
              st.state = 'mismatch';
              render(true, mismatchMsg(fit));
            }
          }
        }, [bi({ vi: 'Xếp', en: 'Pack' })]));

        if (st.packed && checkFit(st.a, st.b, st.c, cur.a, cur.b, cur.c).ok) {
          cur.choices.forEach(function (val) {
            var picked = st.choice === val;
            var cls = 'm5v-btn';
            if (picked) cls += (val === cur.v ? ' m5v-ok' : ' m5v-bad');
            choiceRow.appendChild(h('button', {
              type: 'button',
              class: cls,
              'data-role': 'vol-choice',
              'data-value': String(val),
              'aria-pressed': picked ? 'true' : 'false',
              onclick: function () {
                st.choice = val;
                if (val === cur.v) {
                  st.state = 'correct';
                  st.solved[cur.id] = true;
                  if (solvedCount() >= 1) ctx.done('pack-one');
                  if (solvedCount() >= 3) ctx.done('pack-three');
                  render(true, {
                    vi: 'Đúng rồi! ' + cur.a + ' × ' + cur.b + ' × ' + cur.c + ' = ' + cur.v + ' cm³.',
                    en: 'Correct! ' + cur.a + ' × ' + cur.b + ' × ' + cur.c + ' = ' + cur.v + ' cm³.'
                  });
                } else {
                  st.state = 'wrong';
                  var hint = val === cur.a + cur.b + cur.c
                    ? { vi: 'Con đã cộng ba cạnh. Muốn tìm thể tích phải nhân: mỗi lớp × số lớp.', en: 'You added the three edges. For volume, multiply cubes per layer by layers.' }
                    : { vi: 'Chưa đúng. Con lấy ' + layer(cur.a, cur.b) + ' khối mỗi lớp nhân với ' + cur.c + ' lớp nhé.', en: 'Not quite. Multiply ' + layer(cur.a, cur.b) + ' cubes per layer by ' + cur.c + ' layers.' };
                  render(true, hint);
                }
              }
            }, [bi({ vi: val + ' cm³', en: val + ' cm³' })]));
          });
        }

        drawPackSvg();
      } else {
        [2, 4, 8].forEach(function (k) {
          var picked = st.predictGuess === k;
          var cls = 'm5v-btn';
          if (picked && st.predictPacked) cls += (k === 8 ? ' m5v-ok' : ' m5v-bad');
          choiceRow.appendChild(h('button', {
            type: 'button',
            class: cls,
            'data-role': 'predict-' + k,
            'data-value': String(k),
            'aria-pressed': picked ? 'true' : 'false',
            onclick: function () {
              st.predictGuess = k;
              st.predictPacked = false;
              st.predictState = 'guessed';
              render(true, {
                vi: 'Con đoán gấp ' + k + ' lần. Bấm Xếp kiểm tra để xem cả hai khối lập phương nhé.',
                en: 'You guessed ' + k + ' times. Press Pack to check both cubes.'
              });
            }
          }, [bi({ vi: 'Gấp ' + k + ' lần', en: k + ' times' })]));
        });

        actionRow.appendChild(h('button', {
          type: 'button',
          class: 'm5v-btn m5v-go',
          'data-role': 'predict-pack',
          disabled: st.predictGuess === null,
          onclick: function () {
            if (st.predictGuess === null) return;
            st.predictPacked = true;
            ctx.done('predict-cube');   // guessing, then watching both cubes, is the task; a wrong guess counts too
            if (st.predictGuess === 8) {
              st.predictState = 'correct';
              render(true, {
                vi: 'Chính xác! Từ 8 cm³ lên 64 cm³: cạnh gấp đôi thì thể tích gấp 2 × 2 × 2 = 8 lần.',
                en: 'Spot on! From 8 cm³ to 64 cm³: doubling the edge makes volume 2 × 2 × 2 = 8 times bigger.'
              });
            } else {
              st.predictState = 'wrong';
              render(true, {
                vi: 'Cạnh 2 cm có 8 khối, cạnh 4 cm có 64 khối: gấp 8 lần, không phải ' + st.predictGuess + ' lần.',
                en: 'Edge 2 cm holds 8 cubes, edge 4 cm holds 64 cubes: 8 times, not ' + st.predictGuess + ' times.'
              });
            }
          }
        }, [bi({ vi: 'Xếp kiểm tra', en: 'Pack to check' })]));

        drawPredictSvg();
      }

      KL.ui.clear(countBox);
      countBox.appendChild(bi({
        vi: 'Đã xếp đúng: ' + solvedCount() + ' / ' + BOXES.length + ' hộp',
        en: 'Packed correctly: ' + solvedCount() + ' / ' + BOXES.length + ' boxes'
      }));

      if (msgOverride) setMsg(msgOverride, shouldSpeak);
    }

    render(false, {
      vi: 'Con chỉnh số khối mỗi hàng, số hàng mỗi lớp và số lớp rồi bấm Xếp để lấp đầy hộp.',
      en: 'Adjust cubes per row, rows per layer, and layers, then press Pack to fill the box.'
    });

    return { destroy: function () {} };
  }

  packWidget.model = model;
  KL.registerWidget('m5-volume/pack', packWidget);
})(typeof window !== 'undefined' ? window : globalThis);
