/* [Gemini] m1-shapes widgets · Xếp hình và xoay hình (grade 1, Toán).
 * Tab 1 ("Xếp hình"): learner selects one of 4 flat shapes (varied sizes, colours, tilts) and taps the matching box
 * (Tròn, Tam giác, Vuông, Chữ nhật). Wrong box reminds learner to count straight sides and keeps the shape to try again.
 * Tab 2 ("Xoay hình"): learner predicts whether a triangle is still a triangle after turning, THEN taps "Xoay"
 * to rotate it. Answer is never printed before turning.
 * Pure model at KL.widgets['m1-shapes/sort'].model: sides(kind), rotate(points, deg, cx, cy), isKind(points, kind).
 * All code and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function dist(a, b) {
    return Math.hypot(b[0] - a[0], b[1] - a[1]);
  }
  function dot(ax, ay, bx, by) {
    return ax * bx + ay * by;
  }
  function centroid(pts) {
    var sx = 0, sy = 0;
    for (var i = 0; i < pts.length; i++) { sx += pts[i][0]; sy += pts[i][1]; }
    return [sx / pts.length, sy / pts.length];
  }

  var model = {
    sides: function (kind) {
      if (kind === 'circle') return 0;
      if (kind === 'triangle') return 3;
      if (kind === 'square' || kind === 'rectangle') return 4;
      return -1;
    },
    rotate: function (points, deg, cx, cy) {
      if (!points || !points.length) return [];
      var c = (cx == null || cy == null) ? centroid(points) : [cx, cy];
      var rad = (deg * Math.PI) / 180;
      var cos = Math.cos(rad), sin = Math.sin(rad);
      return points.map(function (p) {
        var dx = p[0] - c[0], dy = p[1] - c[1];
        return [
          Math.round((c[0] + dx * cos - dy * sin) * 100) / 100,
          Math.round((c[1] + dx * sin + dy * cos) * 100) / 100
        ];
      });
    },
    isKind: function (points, kind) {
      if (kind === 'circle') return points === 'circle' || (points && points.kind === 'circle');
      if (!Array.isArray(points)) return false;
      if (kind === 'triangle') {
        if (points.length !== 3) return false;
        var a = points[0], b = points[1], c = points[2];
        var area2 = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
        return area2 > 1;
      }
      if (kind === 'square' || kind === 'rectangle') {
        if (points.length !== 4) return false;
        var lens = [], i;
        for (i = 0; i < 4; i++) {
          var p0 = points[i], p1 = points[(i + 1) % 4], p2 = points[(i + 2) % 4];
          var l = dist(p0, p1);
          if (l < 1) return false;
          lens.push(l);
          var ux = p1[0] - p0[0], uy = p1[1] - p0[1];
          var vx = p2[0] - p1[0], vy = p2[1] - p1[1];
          var l2 = dist(p1, p2);
          if (l2 < 1) return false;
          if (Math.abs(dot(ux, uy, vx, vy) / (l * l2)) > 0.03) return false;
        }
        var oppEqual = Math.abs(lens[0] - lens[2]) <= lens[0] * 0.03 && Math.abs(lens[1] - lens[3]) <= lens[1] * 0.03;
        if (!oppEqual) return false;
        if (kind === 'square') {
          return Math.abs(lens[0] - lens[1]) <= lens[0] * 0.03;
        }
        return true;
      }
      return false;
    },
    rectPts: function (cx, cy, w, h) {
      return [
        [cx - w / 2, cy - h / 2],
        [cx + w / 2, cy - h / 2],
        [cx + w / 2, cy + h / 2],
        [cx - w / 2, cy + h / 2]
      ];
    },
    triPts: function (cx, cy, r) {
      var pts = [];
      for (var i = 0; i < 3; i++) {
        var ang = (-90 + i * 120) * Math.PI / 180;
        pts.push([Math.round((cx + r * Math.cos(ang)) * 100) / 100, Math.round((cy + r * Math.sin(ang)) * 100) / 100]);
      }
      return pts;
    }
  };

  function ptsAttr(pts) {
    return pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
  }

  function polySvg(pts, fill, stroke, cls) {
    return '<g class="' + (cls || 'obj-shape') + '"><polygon points="' + ptsAttr(pts) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3.5" stroke-linejoin="round"/></g>';
  }
  function circleSvg(cx, cy, r, fill, stroke, cls) {
    return '<g class="' + (cls || 'obj-circle') + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3.5"/></g>';
  }

  var SORT_ITEMS = [
    { id: 's-tri', kind: 'triangle', fill: '#bbf7d0', stroke: '#15803d',
      pts: model.rotate(model.triPts(60, 56, 36), 35, 60, 56) },
    { id: 's-cir', kind: 'circle', fill: '#bfdbfe', stroke: '#1d4ed8', cx: 60, cy: 56, r: 32 },
    { id: 's-sq', kind: 'square', fill: '#fed7aa', stroke: '#c2410c',
      pts: model.rotate(model.rectPts(60, 56, 48, 48), 45, 60, 56) },
    { id: 's-rect', kind: 'rectangle', fill: '#e9d5ff', stroke: '#7e22ce',
      pts: model.rectPts(60, 56, 38, 72) }
  ];

  function sortWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m1-shapes',
      '.sh1{display:flex;flex-direction:column;gap:.65rem}' +
      '.sh1-tabs,.sh1-pick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem}' +
      '.sh1-bins{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem}' +
      '.sh1 .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}' +
      '.sh1-tabs .wk-btn[aria-pressed="true"],.sh1-pick .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.sh1 svg{width:100%;height:auto;display:block}' +
      '.sh1-row{display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:center}' +
      '.sh1-pane{display:flex;flex-direction:column;gap:.6rem}.sh1-pane[hidden]{display:none}' +
      '.sh1-tray{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.45rem}' +
      '.sh1-item{min-height:76px;padding:4px;border-radius:12px;border:3px solid #cbd5e1;background:#fff;cursor:pointer}' +
      '.sh1-item[aria-pressed="true"]{border-color:#2563eb;background:#eff6ff}' +
      '.sh1-item[disabled]{opacity:.35;cursor:default}');

    var st = { tab: 'sort', selected: 0, sorted: {}, rotDeg: 0, rotGuess: null };
    var wrap = h('div.sh1');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sh-msg' });
    function say(bi_) { KL.ui.clear(msg).appendChild(bi(bi_)); if (KL.speak) KL.speak.say(bi_); }

    var tabSort = h('button.wk-btn', { type: 'button', 'data-role': 'tab-sort', onclick: function () { st.tab = 'sort'; render(); } },
      bi({ vi: 'Xếp hình', en: 'Sort shapes' }));
    var tabRot = h('button.wk-btn', { type: 'button', 'data-role': 'tab-rot', onclick: function () { st.tab = 'rot'; render(); } },
      bi({ vi: 'Xoay hình', en: 'Turn shape' }));

    /* --- Tab 1: Sort --- */
    var sortPane = h('div.sh1-pane');
    var tray = h('div.sh1-tray');
    var itemBtns = SORT_ITEMS.map(function (it, idx) {
      var btn = h('button.sh1-item', { type: 'button', 'data-role': 'item-' + it.kind, onclick: function () {
        if (st.sorted[it.id]) return;
        st.selected = idx;
        render();
        say({ vi: 'Con chọn hộp tên của hình này nhé.', en: 'Now tap the matching box for this shape.' });
      } });
      var mini = S.create(120, 112, { alt: { vi: 'Một hình phẳng cần xếp vào hộp', en: 'A flat shape to sort' } });
      mini.innerHTML = it.kind === 'circle'
        ? circleSvg(it.cx, it.cy, it.r, it.fill, it.stroke, 'obj-circle')
        : polySvg(it.pts, it.fill, it.stroke, 'obj-' + it.kind);
      btn.appendChild(mini);
      tray.appendChild(btn);
      return btn;
    });

    var BINS = [
      { kind: 'circle', vi: 'Hình tròn', en: 'Circle' },
      { kind: 'triangle', vi: 'Hình tam giác', en: 'Triangle' },
      { kind: 'square', vi: 'Hình vuông', en: 'Square' },
      { kind: 'rectangle', vi: 'Hình chữ nhật', en: 'Rectangle' }
    ];
    var binsRow = h('div.sh1-bins');
    BINS.forEach(function (b) {
      var btn = h('button.wk-btn', { type: 'button', 'data-role': 'bin-' + b.kind, onclick: function () {
        var cur = SORT_ITEMS[st.selected];
        if (!cur || st.sorted[cur.id]) {
          say({ vi: 'Con chạm chọn một hình chưa xếp trước nhé.', en: 'Tap an unsorted shape first.' });
          return;
        }
        if (cur.kind === b.kind) {
          st.sorted[cur.id] = true;
          var nextIdx = -1;
          for (var k = 0; k < SORT_ITEMS.length; k++) { if (!st.sorted[SORT_ITEMS[k].id]) { nextIdx = k; break; } }
          st.selected = nextIdx;
          render();
          if (nextIdx < 0) {
            ctx.done('sort-all');
            say({ vi: 'Giỏi lắm. Con đã xếp đúng cả 4 hình rồi.', en: 'Well done. You sorted all 4 shapes.' });
          } else {
            say({ vi: 'Đúng rồi. Con xếp tiếp hình còn lại nhé.', en: 'Right. Now sort the next shape.' });
          }
        } else {
          say(model.sides(cur.kind) === model.sides(b.kind)
            ? { vi: 'Hình có 4 cạnh thẳng. Con xem 4 cạnh có dài bằng nhau không nhé.', en: 'It has 4 straight sides. Are all 4 the same length?' }
            : { vi: 'Chưa đúng hộp. Con đếm lại số cạnh thẳng của hình nhé.', en: 'Not that box. Count the straight sides again.' });
        }
      } }, bi({ vi: b.vi, en: b.en }));
      binsRow.appendChild(btn);
    });

    var btnResetSort = h('button.wk-btn', { type: 'button', 'data-role': 'reset-sort', onclick: function () {
      st.sorted = {}; st.selected = 0; render();
      say({ vi: 'Đã bày lại cả 4 hình.', en: 'All 4 shapes are back.' });
    } }, bi({ vi: 'Xếp lại', en: 'Reset' }));

    sortPane.appendChild(tray);
    sortPane.appendChild(binsRow);
    sortPane.appendChild(h('div.sh1-row', null, [btnResetSort]));

    /* --- Tab 2: Predict then Rotate triangle --- */
    var rotPane = h('div.sh1-pane');
    var rotSvg = S.create(400, 190, { alt: { vi: 'Một hình tam giác có thể xoay', en: 'A triangle that can turn' } });
    rotSvg.setAttribute('data-role', 'rot-svg');
    var rotPrompt = h('div.wk-msg', null, bi({ vi: 'Xoay nghiêng hình này, có còn là tam giác không?', en: 'If we turn this shape, is it still a triangle?' }));

    var guessYes = h('button.wk-btn', { type: 'button', 'data-role': 'guess-yes', onclick: function () {
      st.rotGuess = 'yes'; render();
      say({ vi: 'Con đoán vẫn là tam giác. Bấm Xoay để kiểm tra nhé.', en: 'You guessed yes. Tap Turn to check.' });
    } }, bi({ vi: 'Vẫn là tam giác', en: 'Still a triangle' }));

    var guessNo = h('button.wk-btn', { type: 'button', 'data-role': 'guess-no', onclick: function () {
      st.rotGuess = 'no'; render();
      say({ vi: 'Con đoán không còn nữa. Bấm Xoay để kiểm tra nhé.', en: 'You guessed no. Tap Turn to check.' });
    } }, bi({ vi: 'Không còn nữa', en: 'No longer' }));

    var btnRotate = h('button.wk-btn', { type: 'button', 'data-role': 'rotate-btn', onclick: function () {
      if (!st.rotGuess) {
        say({ vi: 'Con đoán trước rồi mới bấm Xoay nhé.', en: 'Pick a guess before tapping Turn.' });
        return;
      }
      st.rotDeg = (st.rotDeg + 45) % 360;
      render();
      if (st.rotGuess === 'yes') {
        ctx.done('predict-rotate');
        say({ vi: 'Đúng rồi. Xoay đi vẫn có 3 cạnh thẳng nên vẫn là tam giác.', en: 'Right. Turning keeps 3 straight sides, so it is still a triangle.' });
      } else {
        say({ vi: 'Con đếm lại xem: xoay rồi vẫn có 3 cạnh thẳng, vẫn là tam giác. Con chọn lại rồi bấm Xoay nhé.', en: 'Count again: it still has 3 straight sides, so it is still a triangle. Pick again and turn.' });
      }
    } }, bi({ vi: 'Xoay', en: 'Turn' }));

    rotPane.appendChild(rotSvg);
    rotPane.appendChild(rotPrompt);
    rotPane.appendChild(h('div.sh1-pick', null, [guessYes, guessNo]));
    rotPane.appendChild(h('div.sh1-row', null, [btnRotate]));

    var baseTri = model.triPts(200, 102, 68);
    function render() {
      tabSort.setAttribute('aria-pressed', st.tab === 'sort' ? 'true' : 'false');
      tabRot.setAttribute('aria-pressed', st.tab === 'rot' ? 'true' : 'false');
      sortPane.hidden = st.tab !== 'sort';
      rotPane.hidden = st.tab !== 'rot';

      itemBtns.forEach(function (btn, i) {
        var it = SORT_ITEMS[i];
        btn.disabled = !!st.sorted[it.id];
        btn.setAttribute('aria-pressed', (!st.sorted[it.id] && st.selected === i) ? 'true' : 'false');
      });

      var turned = model.rotate(baseTri, st.rotDeg, 200, 102);
      rotSvg.innerHTML = '<rect width="400" height="190" rx="14" fill="#f8fafc"/>' +
        polySvg(turned, '#bbf7d0', '#15803d', 'obj-triangle');
      guessYes.setAttribute('aria-pressed', st.rotGuess === 'yes' ? 'true' : 'false');
      guessNo.setAttribute('aria-pressed', st.rotGuess === 'no' ? 'true' : 'false');
      btnRotate.disabled = !st.rotGuess;
    }

    wrap.appendChild(h('div.sh1-tabs', null, [tabSort, tabRot]));
    wrap.appendChild(sortPane);
    wrap.appendChild(rotPane);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render();
    return { destroy: function () {} };
  }

  sortWidget.model = model;
  sortWidget.art = { poly: polySvg, circle: circleSvg, ptsAttr: ptsAttr };
  KL.registerWidget('m1-shapes/sort', sortWidget);
})(typeof window !== 'undefined' ? window : globalThis);
