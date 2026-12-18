/* s3-leaf-area/widgets.js - Interactive 1 cm^2 leaf grid counter (Luat 31, 42, 43, 44).
 * Original widget; all leaf grid counts are assumed illustrative data.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var LEAVES = {
    mit: {
      id: 'mit',
      vi: 'Lá mít (dài 5 cm)',
      en: 'Jackfruit leaf (5 cm long)',
      full: 10,
      halfPlus: 6,
      underHalf: 4,
      /* 7x5 grid: 2=full (10), 1=half+ (6), 0=underHalf (4), -1=empty */
      grid: [
        [-1, 0, 1, 1, 1, 0, -1],
        [-1, 1, 2, 2, 2, 1, -1],
        [-1, 2, 2, 2, 2, 2, -1],
        [-1, 1, 2, 2, 0, 0, -1],
        [-1, -1, -1, -1, -1, -1, -1]
      ]
    },
    muong: {
      id: 'muong',
      vi: 'Lá rau muống (dài 7 cm)',
      en: 'Water spinach leaf (7 cm long)',
      full: 6,
      halfPlus: 4,
      underHalf: 4,
      /* 7x5 grid: 2=full (6), 1=half+ (4), 0=underHalf (4), spans all 7 cols (7 cm) */
      grid: [
        [-1, -1, 0, 1, -1, -1, -1],
        [-1, 0, 1, 2, 1, 0, -1],
        [1, 2, 2, 2, 2, 2, 0],
        [-1, -1, -1, -1, -1, -1, -1],
        [-1, -1, -1, -1, -1, -1, -1]
      ]
    }
  };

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

  var model = { LEAVES: LEAVES, countCells: countCells, compare: compare, check: check };

  function widget(el, ctx) {
    var ui = KL.ui, S = KL.svg;
    var curKey = 'mit';
    var seen = { mit: true };
    var marked = {};
    var solvedCount = false;
    var solvedCompare = false;

    var svg = S.el('svg', { viewBox: '0 0 380 356', class: 'kl-svg', role: 'img', 'aria-label': 'Leaf area 1 cm square grid' });
    var readout = ui.h('div', { class: 'kl-readout' }, []);
    var msg = ui.h('div', { class: 'kl-note' }, []);

    function clearSvg() { while (svg.firstChild) svg.removeChild(svg.firstChild); }

    function draw() {
      clearSvg();
      var leaf = LEAVES[curKey];
      svg.appendChild(S.el('rect', { x: 8, y: 8, width: 364, height: 340, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(190, 32, { vi: leaf.vi + ' (giả sử)', en: leaf.en + ' (assumed)' }, { size: 22, weight: 800, fill: '#15803d' }));

      var ox = 50, oy = 68, sz = 40;
      /* Soft translucent leaf silhouette behind grid so squares start uncolored until tapped */
      if (curKey === 'mit') {
        svg.appendChild(S.el('ellipse', { cx: ox + 3.4 * sz, cy: oy + 2.0 * sz, rx: 2.35 * sz, ry: 1.55 * sz, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5 }));
      } else {
        svg.appendChild(S.el('ellipse', { cx: ox + 3.4 * sz, cy: oy + 1.85 * sz, rx: 3.35 * sz, ry: 0.95 * sz, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5 }));
      }

      for (var r = 0; r < 5; r++) {
        for (var c = 0; c < 7; c++) {
          var v = leaf.grid[r][c];
          var key = curKey + ':' + r + ',' + c;
          var isMarked = !!marked[key];
          var fill = 'rgba(255, 255, 255, 0.01)';   // not 'none': an unfilled rect only takes taps on its border
          if (isMarked) {
            if (v === 2) fill = 'rgba(134, 239, 172, 0.78)';
            else if (v === 1) fill = 'rgba(187, 247, 208, 0.78)';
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
      svg.appendChild(S.biText(190, 290, { vi: 'Ô tô kín nửa trở lên thì đếm', en: 'Half or more covered: count' }, { size: 22, weight: 800, fill: '#15803d' }));
      svg.appendChild(S.biText(190, 326, { vi: 'Ô tô chưa tới nửa thì bỏ', en: 'Less than half covered: skip' }, { size: 22, weight: 800, fill: '#c2410c' }));

      var nMarked = Object.keys(marked).filter(function (x) { return marked[x] && x.indexOf(curKey + ':') === 0; }).length;
      var showDetail = (curKey === 'mit' && solvedCount) || (curKey === 'muong' && solvedCompare);
      readout.textContent = '';
      readout.appendChild(ui.bi({
        vi: leaf.vi + ' · Đã chấm: ' + nMarked + ' ô' + (showDetail ? ' · ' + leaf.full + ' ô trọn, ' + leaf.halfPlus + ' ô che nửa trở lên, ' + leaf.underHalf + ' ô chưa tới nửa · Kết quả: ' + countCells(leaf) + ' cm²' : ''),
        en: leaf.en + ' · Marked: ' + nMarked + (showDetail ? ' · ' + leaf.full + ' full, ' + leaf.halfPlus + ' half or more, ' + leaf.underHalf + ' under half · Result: ' + countCells(leaf) + ' cm²' : '')
      }, 'span'));
    }

    var btnMit = ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { curKey = 'mit'; seen.mit = true; if (seen.mit && seen.muong) ctx.done('tap-leaf'); draw(); } }, [ui.bi({ vi: 'Xem Lá mít', en: 'Jackfruit leaf' }, 'span')]);
    var btnMuong = ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { curKey = 'muong'; seen.muong = true; if (seen.mit && seen.muong) ctx.done('tap-leaf'); draw(); } }, [ui.bi({ vi: 'Xem Lá rau muống', en: 'Water spinach leaf' }, 'span')]);

    var q1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Nhiệm vụ 1: Đếm ô trọn và ô che nửa trở lên, Lá mít có diện tích ước lượng bao nhiêu cm²? ', en: 'Task 1: Count full and half-or-more squares. What is the Jackfruit leaf area in cm²? ' }, 'span'),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCount(10); } }, ['10 cm²']),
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
        msg.appendChild(ui.bi({ vi: 'Đúng! Lá mít có 10 + 6 = 16 cm² (bỏ 4 ô chưa tới nửa).', en: 'Right! Jackfruit leaf is 10 + 6 = 16 cm² (skip 4 under-half squares).' }, 'span'));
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
