/* s3-leaf-area/widgets.js - Interactive 1 cm^2 leaf grid counter (Luat 31, 42, 43, 44).
 * Original widget; all leaf grid counts are assumed illustrative data.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var LEAVES = {
    mit: {
      id: 'mit',
      vi: 'Lá mít dài 5 cm',
      en: 'Jackfruit leaf, 5 cm long',
      full: 6,
      halfPlus: 10,
      underHalf: 4,
      /* Outline in cell units; the grid below is checked against it by sampling in the test. 2=full (6), 1=half+ (10), 0=underHalf (4), -1=empty */
      shape: { bx: 1.04, tx: 6, y: 2, ax: 3.79, W: 1.89, h1x: 0.5, h1y: 1.6, h2: 1.99, h3: 2.13, h4x: 0.37, h4y: 0.32 },
      grid: [
        [-1, 0, 1, 1, 1, 0, -1],
        [-1, 1, 2, 2, 2, 1, -1],
        [-1, 1, 2, 2, 2, 1, -1],
        [-1, 0, 1, 1, 1, 0, -1],
        [-1, -1, -1, -1, -1, -1, -1]
      ]
    },
    muong: {
      id: 'muong',
      vi: 'Lá rau muống dài 7 cm',
      en: 'Water spinach leaf, 7 cm long',
      full: 6,
      halfPlus: 4,
      underHalf: 10,
      /* 2=full (6), 1=half+ (4), 0=underHalf (10); the leaf spans all 7 columns (7 cm) */
      shape: { bx: 0.1, tx: 6.9, y: 2, ax: 3.44, W: 1.25, h1x: 0.53, h1y: 0.25, h2: 1.74, h3: 2.33, h4x: 0.81, h4y: 0.3 },
      grid: [
        [-1, -1, 0, 0, 0, -1, -1],
        [0, 1, 2, 2, 2, 1, 0],
        [0, 1, 2, 2, 2, 1, 0],
        [-1, -1, 0, 0, 0, -1, -1],
        [-1, -1, -1, -1, -1, -1, -1]
      ]
    }
  };

  /* Leaf outline as one path: base -> upper edge -> tip -> lower edge -> base; ox, oy = grid corner, k = cell size */
  function outline(p, ox, oy, k) {
    function pt(x, y) { return Math.round((ox + x * k) * 100) / 100 + ' ' + Math.round((oy + y * k) * 100) / 100; }
    function edge(s) {
      return [pt(p.bx, p.y), pt(p.bx + p.h1x, p.y + s * p.h1y), pt(p.ax - p.h2, p.y + s * p.W), pt(p.ax, p.y + s * p.W),
        pt(p.ax + p.h3, p.y + s * p.W), pt(p.tx - p.h4x, p.y + s * p.h4y), pt(p.tx, p.y)];
    }
    var u = edge(-1), d = edge(1);
    return 'M' + u[0] + ' C' + u.slice(1, 4).join(' ') + ' C' + u.slice(4, 7).join(' ') +
      ' C' + [d[5], d[4], d[3]].join(' ') + ' C' + [d[2], d[1], d[0]].join(' ') + ' Z';
  }

  function countCells(leaf) {
    if (!leaf) return 0;
    return leaf.full + leaf.halfPlus;
  }

  function compare(a, b) {
    var aa = countCells(a), bb = countCells(b);
    if (aa > bb) return a.id;
    if (bb > aa) return b.id;
    return 'equal';
  }

  function check(task, answer) {
    if (task === 'check-count') return Number(answer) === countCells(LEAVES.mit);
    if (task === 'check-compare') return String(answer) === compare(LEAVES.mit, LEAVES.muong);
    return false;
  }

  var model = { LEAVES: LEAVES, outline: outline, countCells: countCells, compare: compare, check: check };

  function widget(el, ctx) {
    var ui = KL.ui, S = KL.svg;
    var curKey = 'mit';
    var seen = { mit: true };
    var marked = {};
    var solvedCount = false;
    var solvedCompare = false;

    var svg = S.el('svg', { viewBox: '0 0 380 404', class: 'kl-svg', role: 'img', 'aria-label': 'Leaf area 1 cm square grid' });
    var readout = ui.h('div', { class: 'kl-readout' }, []);
    var msg = ui.h('div', { class: 'kl-note' }, []);

    function clearSvg() { while (svg.firstChild) svg.removeChild(svg.firstChild); }

    function draw() {
      clearSvg();
      var leaf = LEAVES[curKey];
      svg.appendChild(S.el('rect', { x: 8, y: 8, width: 364, height: 388, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(190, 32, leaf, { size: 22, gap: 25, weight: 800, fill: '#15803d' }));

      var ox = 50, oy = 76, sz = 40;
      /* Soft translucent leaf silhouette behind grid so squares start uncolored until tapped */
      var p = leaf.shape, len = p.tx - p.bx, my = oy + p.y * sz;
      function line(x1, y1, x2, y2, w) {
        svg.appendChild(S.el('line', { x1: ox + x1 * sz, y1: my + y1 * sz, x2: ox + x2 * sz, y2: my + y2 * sz, stroke: '#15803d', 'stroke-width': w, 'stroke-linecap': 'round' }));
      }
      line(p.bx - 0.6, 0, p.bx, 0, 4);   // stalk: outside the counted blade
      svg.appendChild(S.el('path', { 'data-outline': leaf.id, d: outline(p, ox, oy, sz), fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
      line(p.bx, 0, p.tx - 0.3, 0, 1.8);
      [0.2, 0.4, 0.6].forEach(function (t) {
        var x = p.bx + t * len, up = p.W * (t < 0.5 ? 0.66 : 0.5);
        line(x, 0, x + 0.6, -up, 1.2);
        line(x, 0, x + 0.6, up, 1.2);
      });

      for (var r = 0; r < 5; r++) {
        for (var c = 0; c < 7; c++) {
          var v = leaf.grid[r][c];
          var key = curKey + ':' + r + ',' + c;
          var isMarked = !!marked[key];
          var fill = 'rgba(255, 255, 255, 0.01)';   // not 'none': an unfilled rect only takes taps on its border
          if (isMarked) {
            if (v === 2) fill = 'rgba(134, 239, 172, 0.78)';
            else if (v === 1) fill = 'rgba(147, 197, 253, 0.78)';
            else if (v === 0) fill = 'rgba(254, 243, 199, 0.85)';
            else fill = 'rgba(226, 232, 240, 0.65)';
          }
          var cell = S.el('rect', {
            x: ox + c * sz, y: oy + r * sz, width: sz, height: sz,
            fill: fill, stroke: isMarked ? '#1d4ed8' : '#94a3b8', 'stroke-width': isMarked ? 2.8 : 1.2,
            role: 'button', tabindex: '0',
            'aria-label': 'Ô hàng ' + (r + 1) + ' cột ' + (c + 1) + ' / Square row ' + (r + 1) + ' column ' + (c + 1),
            style: 'cursor:pointer'
          });
          (function (k) {
            function toggle() {
              marked[k] = !marked[k];
              var n = Object.keys(marked).filter(function (x) { return marked[x]; }).length;
              if (n >= 3) ctx.done('mark-cells');
              draw();
            }
            cell.addEventListener('click', toggle);
            cell.addEventListener('keydown', function (e) {
              var keyName = e && (e.key || e.code);
              if (keyName === 'Enter' || keyName === ' ' || keyName === 'Spacebar') {
                if (e && e.preventDefault) e.preventDefault();
                toggle();
              }
            });
          })(key);
          svg.appendChild(cell);
          if (isMarked) {
            svg.appendChild(S.el('circle', { cx: ox + c * sz + 20, cy: oy + r * sz + 20, r: 6.5, fill: '#1d4ed8' }));
          }
        }
      }

      /* Plain-word bilingual legend (Rule 43 & 35) */
      svg.appendChild(S.biText(190, 306, { vi: 'Ô che từ nửa trở lên thì đếm', en: 'Half or more covered: count' }, { size: 22, gap: 25, weight: 800, fill: '#15803d' }));
      svg.appendChild(S.biText(190, 362, { vi: 'Ô chưa tới nửa thì bỏ', en: 'Less than half covered: skip' }, { size: 22, gap: 25, weight: 800, fill: '#c2410c' }));

      var nMarked = Object.keys(marked).filter(function (x) { return marked[x] && x.indexOf(curKey + ':') === 0; }).length;
      var showDetail = (curKey === 'mit' && solvedCount) || (curKey === 'muong' && solvedCompare);
      readout.textContent = '';
      readout.appendChild(ui.bi({
        vi: leaf.vi + ' (giả sử) · Đã chấm: ' + nMarked + ' ô' + (showDetail ? ' · ' + leaf.full + ' ô trọn, ' + leaf.halfPlus + ' ô che nửa trở lên, ' + leaf.underHalf + ' ô chưa tới nửa · Kết quả: ' + countCells(leaf) + ' cm²' : ''),
        en: leaf.en + ' (assumed) · Marked: ' + nMarked + (showDetail ? ' · ' + leaf.full + ' full, ' + leaf.halfPlus + ' half or more, ' + leaf.underHalf + ' under half · Result: ' + countCells(leaf) + ' cm²' : '')
      }, 'span'));
    }

    var btnMit = ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { curKey = 'mit'; seen.mit = true; if (seen.mit && seen.muong) ctx.done('tap-leaf'); draw(); } }, [ui.bi({ vi: 'Xem Lá mít', en: 'Jackfruit leaf' }, 'span')]);
    var btnMuong = ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { curKey = 'muong'; seen.muong = true; if (seen.mit && seen.muong) ctx.done('tap-leaf'); draw(); } }, [ui.bi({ vi: 'Xem Lá rau muống', en: 'Water spinach leaf' }, 'span')]);

    var q1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Nhiệm vụ 1: Đếm ô trọn và ô che nửa trở lên, Lá mít có diện tích ước lượng bao nhiêu cm²? ', en: 'Task 1: Count full and half-or-more squares. What is the Jackfruit leaf area in cm²? ' }, 'span'),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCount(6); } }, ['6 cm²']),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCount(16); } }, ['16 cm²']),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCount(20); } }, ['20 cm²'])
    ]);

    var q2 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Nhiệm vụ 2: Lá nào có diện tích lớn hơn? ', en: 'Task 2: Which leaf has a larger area? ' }, 'span'),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCmp('mit'); } }, [ui.bi({ vi: 'Lá mít', en: 'Jackfruit' }, 'span')]),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCmp('muong'); } }, [ui.bi({ vi: 'Lá rau muống', en: 'Water spinach' }, 'span')]),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCmp('equal'); } }, [ui.bi({ vi: 'Bằng nhau', en: 'Equal' }, 'span')])
    ]);

    function ansCount(val) {
      msg.textContent = '';
      if (check('check-count', val)) {
        solvedCount = true;
        ctx.done('check-count');
        msg.appendChild(ui.bi({ vi: 'Đúng! Lá mít có 6 + 10 = 16 cm² (bỏ 4 ô chưa tới nửa).', en: 'Right! Jackfruit leaf is 6 + 10 = 16 cm² (skip 4 under-half squares).' }, 'span'));
        draw();
      } else {
        msg.appendChild(ui.bi({ vi: 'Chưa đúng: nhớ cộng ô trọn với ô che nửa trở lên, bỏ ô chưa tới nửa.', en: 'Try again: add full and half-or-more squares, skip under-half ones.' }, 'span'));
      }
    }

    function ansCmp(val) {
      msg.textContent = '';
      if (check('check-compare', val)) {
        solvedCompare = true;
        ctx.done('check-compare');
        msg.appendChild(ui.bi({ vi: 'Chuẩn! Lá mít 16 cm² lớn hơn lá rau muống 10 cm² dù lá rau muống dài hơn.', en: 'Spot on! Jackfruit (16 cm²) beats water spinach (10 cm²) even though spinach is longer.' }, 'span'));
        draw();
      } else {
        msg.appendChild(ui.bi({ vi: 'Chưa đúng: hãy so tổng số ô của hai lá, đừng nhìn mỗi chiều dài.', en: 'Not yet: compare total counted squares, not just length.' }, 'span'));
      }
    }

    el.appendChild(ui.h('div', { class: 'kl-widget' }, [
      ui.h('div', { class: 'kl-row' }, [btnMit, btnMuong]),
      svg,
      readout,
      q1,
      q2,
      msg
    ]));
    draw();
  }

  widget.model = model;
  KL.registerWidget('s3-leaf-area/leaf-grid', widget);
})(typeof window !== 'undefined' ? window : globalThis);
