/* CHỜ ĐỐI CHIẾU SGK
 * m4-parallel-lines — Bàn kéo dài, đặt ê ke và đo khoảng cách trên giấy kẻ ô (Toán lớp 4)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Toán lớp 4 (TT 32/2018/TT-BGDĐT).
 * Widget biên soạn mới 100%, tính toán bằng số nguyên thuần, không dùng nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var GRID_W = 10;
  var GRID_H = 6;
  var OX = 30;
  var OY = 22;
  var CELL = 34;

  function toPx(x, y) {
    return { x: OX + x * CELL, y: OY + (GRID_H - y) * CELL };
  }

  /** Pure integer relation between two segments/lines: 'parallel' | 'perpendicular' | 'intersect' */
  function relation(l1, l2) {
    var dx1 = l1.x2 - l1.x1;
    var dy1 = l1.y2 - l1.y1;
    var dx2 = l2.x2 - l2.x1;
    var dy2 = l2.y2 - l2.y1;
    var cross = dx1 * dy2 - dy1 * dx2;
    if (cross === 0) return 'parallel';
    var dot = dx1 * dx2 + dy1 * dy2;
    if (dot === 0) return 'perpendicular';
    return 'intersect';
  }

  /** Exact intersection point { x, y } in grid coords, or null if parallel */
  function intersection(l1, l2) {
    var dx1 = l1.x2 - l1.x1;
    var dy1 = l1.y2 - l1.y1;
    var dx2 = l2.x2 - l2.x1;
    var dy2 = l2.y2 - l2.y1;
    var denom = dx1 * dy2 - dy1 * dx2;
    if (denom === 0) return null;
    var tNum = (l2.x1 - l1.x1) * dy2 - (l2.y1 - l1.y1) * dx2;
    var t = tNum / denom;
    return { x: l1.x1 + t * dx1, y: l1.y1 + t * dy1 };
  }

  /** Clip infinite line through l to the rectangle [0..GRID_W] x [0..GRID_H] */
  function extendToBox(l) {
    var dx = l.x2 - l.x1;
    var dy = l.y2 - l.y1;
    var pts = [];
    function add(x, y) {
      if (x >= -1e-6 && x <= GRID_W + 1e-6 && y >= -1e-6 && y <= GRID_H + 1e-6) {
        for (var i = 0; i < pts.length; i++) {
          if (Math.abs(pts[i].x - x) < 1e-4 && Math.abs(pts[i].y - y) < 1e-4) return;
        }
        pts.push({ x: x, y: y });
      }
    }
    if (dx !== 0) {
      var t0 = (0 - l.x1) / dx;
      add(0, l.y1 + t0 * dy);
      var t1 = (GRID_W - l.x1) / dx;
      add(GRID_W, l.y1 + t1 * dy);
    }
    if (dy !== 0) {
      var s0 = (0 - l.y1) / dy;
      add(l.x1 + s0 * dx, 0);
      var s1 = (GRID_H - l.y1) / dy;
      add(l.x1 + s1 * dx, GRID_H);
    }
    if (pts.length < 2) return [{ x: l.x1, y: l.y1 }, { x: l.x2, y: l.y2 }];
    return [pts[0], pts[1]];
  }

  /** Perpendicular distance from point (px, py) to infinite line l, plus foot point */
  function distToLine(px, py, l) {
    var dx = l.x2 - l.x1;
    var dy = l.y2 - l.y1;
    var len2 = dx * dx + dy * dy;
    var t = ((px - l.x1) * dx + (py - l.y1) * dy) / len2;
    var fx = l.x1 + t * dx;
    var fy = l.y1 + t * dy;
    var d = Math.sqrt((px - fx) * (px - fx) + (py - fy) * (py - fy));
    return { dist: d, fx: fx, fy: fy };
  }

  var PAIRS = [
    {
      id: 'tilted-par',
      l1: { x1: 1, y1: 1, x2: 5, y2: 3 },
      l2: { x1: 2, y1: 4, x2: 6, y2: 6 },
      label: { vi: 'Cặp 1 (nghiêng)', en: 'Pair 1 (slanted)' }
    },
    {
      id: 'tilted-perp',
      l1: { x1: 2, y1: 1, x2: 6, y2: 5 },
      l2: { x1: 6, y1: 1, x2: 2, y2: 5 },
      label: { vi: 'Cặp 2 (chéo)', en: 'Pair 2 (diagonal)' }
    },
    {
      id: 'near-par-meet',
      l1: { x1: 9, y1: 1, x2: 6, y2: 2 },   // meets on the LEFT at (5, 7/3), unlike the pair in Predict
      l2: { x1: 9, y1: 5, x2: 6, y2: 3 },
      label: { vi: 'Cặp 3 (chưa chạm)', en: 'Pair 3 (not touching)' }
    },
    {
      id: 'axis-perp',
      l1: { x1: 2, y1: 2, x2: 8, y2: 2 },
      l2: { x1: 5, y1: 0, x2: 5, y2: 5 },
      label: { vi: 'Cặp 4 (ngang - dọc)', en: 'Pair 4 (across - up)' }
    },
    {
      id: 'unequal-par',
      l1: { x1: 1, y1: 2, x2: 4, y2: 2 },
      l2: { x1: 3, y1: 5, x2: 9, y2: 5 },
      label: { vi: 'Cặp 5 (dài ngắn khác nhau)', en: 'Pair 5 (unequal lengths)' }
    },
    {
      id: 'acute-cross',
      l1: { x1: 1, y1: 1, x2: 7, y2: 4 },
      l2: { x1: 2, y1: 5, x2: 6, y2: 1 },
      label: { vi: 'Cặp 6 (cắt chéo)', en: 'Pair 6 (slanted cross)' }
    }
  ];

  // Separate pair for Predict tab (not in PAIRS): meets at (10, 2)
  var PREDICT_PAIR = {
    l1: { x1: 1, y1: 2, x2: 4, y2: 2 },
    l2: { x1: 1, y1: 5, x2: 4, y2: 4 }
  };

  /** true when the two drawn segments already cross, without being extended */
  function meetsOnSegments(pair) {
    var p = intersection(pair.l1, pair.l2);
    function on(l) {
      return p.x >= Math.min(l.x1, l.x2) - 1e-6 && p.x <= Math.max(l.x1, l.x2) + 1e-6 &&
        p.y >= Math.min(l.y1, l.y2) - 1e-6 && p.y <= Math.max(l.y1, l.y2) + 1e-6;
    }
    return !!p && on(pair.l1) && on(pair.l2);
  }

  function bi(vi, en) { return { vi: vi, en: en }; }
  function say(vi, en) {
    if (KL && KL.speak && typeof KL.speak.say === 'function') {
      KL.speak.say(bi(vi, en));
    }
  }

  var cssInjected = false;
  function ensureCss() {
    if (cssInjected || typeof document === 'undefined' || !document.head) return;
    cssInjected = true;
    var st = document.createElement('style');
    st.textContent =
      '.m4pl-wrap{background:#f8fafc;border:2px solid #cbd5e1;border-radius:16px;padding:14px;font-family:inherit}' +
      '.m4pl-tabs{display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap}' +
      '.m4pl-tab{min-height:56px;padding:8px 14px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;cursor:pointer;flex:1}' +
      '.m4pl-tab.on{background:#0369a1;border-color:#0369a1;color:#fff}' +
      '.m4pl-tab.on .bi > .en{color:#fff !important}' +
      '.m4pl-stage{background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:6px;margin-bottom:10px;text-align:center}' +
      '.m4pl-stage svg{max-width:100%;height:auto;display:block;margin:0 auto}' +
      '.m4pl-status{background:#eff6ff;border:1.5px solid #93c5fd;border-radius:10px;padding:10px 12px;margin-bottom:10px;font-weight:700;color:#0f172a}' +
      '.m4pl-status.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.m4pl-status.warn{background:#ffedd5;border-color:#ea580c;color:#7c2d12}' +
      '.m4pl-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}' +
      '.m4pl-row > button{flex:1}' +
      '.m4pl-btn{min-height:56px;padding:8px 10px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;cursor:pointer}' +
      '.m4pl-btn.on{background:#0284c7;border-color:#0284c7;color:#fff}' +
      '.m4pl-btn.on .bi > .en{color:#fff !important}' +
      '.m4pl-btn.primary{background:#15803d;border-color:#15803d;color:#fff}' +
      '.m4pl-btn.primary .bi > .en{color:#fff !important}' +
      '.m4pl-btn.dark{background:#1e293b;border-color:#1e293b;color:#fff}' +
      '.m4pl-btn.dark .bi > .en{color:#fff !important}';
    document.head.appendChild(st);
  }

  function buildGridSvg(pair, opts) {
    var o = opts || {};
    var svg = KL.svg.create(400, 248, { role: 'img' });
    svg.setAttribute('data-role', o.role || 'grid-board');
    svg.setAttribute('data-extended', o.extended ? '1' : '0');
    svg.setAttribute('data-setsquare', o.setSquare ? '1' : '0');
    svg.setAttribute('data-measured', o.measured ? '1' : '0');
    svg.setAttribute('data-solved', o.solved ? '1' : '0');

    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 248, rx: 12, fill: '#f8fafc' }));
    svg.appendChild(KL.svg.el('rect', { x: OX, y: OY, width: GRID_W * CELL, height: GRID_H * CELL, fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 1.5 }));

    // Grid lines
    for (var gx = 1; gx < GRID_W; gx++) {
      svg.appendChild(KL.svg.el('line', { x1: OX + gx * CELL, y1: OY, x2: OX + gx * CELL, y2: OY + GRID_H * CELL, stroke: '#e2e8f0', 'stroke-width': 1 }));
    }
    for (var gy = 1; gy < GRID_H; gy++) {
      svg.appendChild(KL.svg.el('line', { x1: OX, y1: OY + gy * CELL, x2: OX + GRID_W * CELL, y2: OY + gy * CELL, stroke: '#e2e8f0', 'stroke-width': 1 }));
    }

    var rel = relation(pair.l1, pair.l2);
    var pt = intersection(pair.l1, pair.l2);

    // Extensions when toggled
    if (o.extended) {
      var e1 = extendToBox(pair.l1);
      var e2 = extendToBox(pair.l2);
      var p1a = toPx(e1[0].x, e1[0].y), p1b = toPx(e1[1].x, e1[1].y);
      var p2a = toPx(e2[0].x, e2[0].y), p2b = toPx(e2[1].x, e2[1].y);
      svg.appendChild(KL.svg.el('line', { x1: p1a.x, y1: p1a.y, x2: p1b.x, y2: p1b.y, stroke: '#0284c7', 'stroke-width': 2.5, 'stroke-dasharray': '7 5', 'data-ext': '1' }));
      svg.appendChild(KL.svg.el('line', { x1: p2a.x, y1: p2a.y, x2: p2b.x, y2: p2b.y, stroke: '#ea580c', 'stroke-width': 2.5, 'stroke-dasharray': '7 5', 'data-ext': '2' }));
      if (pt && pt.x >= -0.05 && pt.x <= GRID_W + 0.05 && pt.y >= -0.05 && pt.y <= GRID_H + 0.05) {
        var ip = toPx(pt.x, pt.y);
        svg.appendChild(KL.svg.el('circle', { cx: ip.x, cy: ip.y, r: 7, fill: '#facc15', stroke: '#b45309', 'stroke-width': 2, 'data-meet': '1' }));
      }
    }

    // Distance bars when measured
    if (o.measured) {
      var sampleT = [0.2, 0.8];
      for (var si = 0; si < sampleT.length; si++) {
        var sx = pair.l1.x1 + sampleT[si] * (pair.l1.x2 - pair.l1.x1);
        var sy = pair.l1.y1 + sampleT[si] * (pair.l1.y2 - pair.l1.y1);
        var res = distToLine(sx, sy, pair.l2);
        var aPx = toPx(sx, sy);
        var bPx = toPx(res.fx, res.fy);
        svg.appendChild(KL.svg.el('line', {
          x1: aPx.x, y1: aPx.y, x2: bPx.x, y2: bPx.y,
          stroke: '#16a34a', 'stroke-width': 2.5, 'stroke-dasharray': '3 3', 'data-dist': String(si + 1)
        }));
      }
    }

    // Set square when toggled and lines intersect inside grid
    if (o.setSquare && pt && pt.x >= -0.05 && pt.x <= GRID_W + 0.05 && pt.y >= -0.05 && pt.y <= GRID_H + 0.05) {
      var ip2 = toPx(pt.x, pt.y);
      var ux = pair.l1.x2 - pair.l1.x1;
      var uy = -(pair.l1.y2 - pair.l1.y1); // SVG y flipped
      var ulen = Math.sqrt(ux * ux + uy * uy) || 1;
      ux /= ulen; uy /= ulen;
      var vx = -uy;
      var vy = ux;
      // Keep the set square on the board: point both edges towards the middle of the grid
      var mx = OX + GRID_W * CELL / 2 - ip2.x, my = OY + GRID_H * CELL / 2 - ip2.y;
      if (ux * mx + uy * my < 0) { ux = -ux; uy = -uy; }
      if (vx * mx + vy * my < 0) { vx = -vx; vy = -vy; }
      var s = 58;
      var c1x = ip2.x + ux * s, c1y = ip2.y + uy * s;
      var c2x = ip2.x + vx * s, c2y = ip2.y + vy * s;
      svg.appendChild(KL.svg.el('polygon', {
        points: ip2.x + ',' + ip2.y + ' ' + c1x.toFixed(1) + ',' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1),
        fill: rel === 'perpendicular' ? 'rgba(22,163,74,0.28)' : 'rgba(234,88,12,0.22)',
        stroke: rel === 'perpendicular' ? '#15803d' : '#ea580c',
        'stroke-width': 2,
        'data-setsquare-shape': '1'
      }));
    }

    // Main segments
    var a1 = toPx(pair.l1.x1, pair.l1.y1), b1 = toPx(pair.l1.x2, pair.l1.y2);
    var a2 = toPx(pair.l2.x1, pair.l2.y1), b2 = toPx(pair.l2.x2, pair.l2.y2);
    svg.appendChild(KL.svg.el('line', { x1: a1.x, y1: a1.y, x2: b1.x, y2: b1.y, stroke: '#0284c7', 'stroke-width': 5, 'stroke-linecap': 'round' }));
    svg.appendChild(KL.svg.el('line', { x1: a2.x, y1: a2.y, x2: b2.x, y2: b2.y, stroke: '#ea580c', 'stroke-width': 5, 'stroke-linecap': 'round' }));

    return svg;
  }

  function mount(el, ctx) {
    ensureCss();
    var h = KL.ui.h;
    var state = {
      tab: 'lab',
      idx: 0,
      extended: false,
      setSquare: false,
      measured: false,
      inspected: false,
      solved: {},
      solvedCurrent: false,
      status: bi(
        'Bấm Kéo dài, Đặt ê ke hoặc Đo khoảng cách để kiểm tra hai đường thẳng, rồi chọn tên đúng.',
        'Press Extend, Set square, or Measure to inspect both lines, then pick the matching type.'
      ),
      statusKind: '',
      predGuess: null, // 'meet' | 'never'
      predRan: false
    };

    function countSolved() {
      var n = 0;
      for (var k in state.solved) {
        if (Object.prototype.hasOwnProperty.call(state.solved, k)) n++;
      }
      return n;
    }

    function updateTasks() {
      if (!ctx || typeof ctx.done !== 'function') return;
      var n = countSolved();
      if (n >= 1) ctx.done('check-one');
      if (n >= 4) ctx.done('solve-four');
    }

    function loadPair(newIdx) {
      state.idx = (newIdx + PAIRS.length) % PAIRS.length;
      state.extended = false;
      state.setSquare = false;
      state.measured = false;
      state.inspected = false;
      state.solvedCurrent = false;
      state.statusKind = '';
      var p = PAIRS[state.idx];
      state.status = bi(
        p.label.vi + ': hãy bấm Kéo dài, Đặt ê ke hoặc Đo khoảng cách trước khi chọn đáp án.',
        p.label.en + ': press Extend, Set square, or Measure before picking an answer.'
      );
    }

    function renderLab() {
      var pair = PAIRS[state.idx];
      var rel = relation(pair.l1, pair.l2);
      var stage = h('div', { 'class': 'm4pl-stage' }, [
        buildGridSvg(pair, {
          role: 'grid-board',
          extended: state.extended,
          setSquare: state.setSquare,
          measured: state.measured,
          solved: state.solvedCurrent
        })
      ]);
      var statusBox = h('div', { 'class': 'm4pl-status' + (state.statusKind ? ' ' + state.statusKind : ''), 'data-role': 'status' }, [KL.ui.bi(state.status)]);

      var toolsRow = h('div', { 'class': 'm4pl-row' }, [
        h('button', {
          type: 'button',
          'class': 'm4pl-btn' + (state.extended ? ' on' : ''),
          'data-role': 'tool-extend',
          onclick: function () {
            state.extended = !state.extended;
            state.inspected = true;
            state.statusKind = '';
            state.status = rel === 'parallel'
              ? bi('Đã kéo dài hai đường: chúng không cắt nhau trong khung kẻ ô.', 'Extended both lines: they do not meet on the grid.')
              : bi('Đã kéo dài hai đường: chúng cắt nhau tại điểm chấm vàng!', 'Extended both lines: they meet at the yellow dot!');
            say(state.status.vi, state.status.en);
            render();
          }
        }, [KL.ui.bi(bi('Kéo dài', 'Extend'))]),
        h('button', {
          type: 'button',
          'class': 'm4pl-btn' + (state.setSquare ? ' on' : ''),
          'data-role': 'tool-setsquare',
          onclick: function () {
            state.setSquare = !state.setSquare;
            state.extended = true;
            state.inspected = true;
            state.statusKind = '';
            if (rel === 'parallel') {
              state.status = bi('Hai đường không cắt nhau nên không có góc giao để đặt ê ke.', 'The lines do not cross, so there is no corner for the set square.');
            } else if (rel === 'perpendicular') {
              state.status = bi('Hai cạnh ê ke khớp khít hai đường thẳng — đúng góc vuông!', 'Both edges of the set square match the lines — a right angle!');
            } else {
              state.status = bi('Cạnh ê ke không khớp đường còn lại — góc tạo thành không vuông.', 'The set square does not match the other line — not a right angle.');
            }
            say(state.status.vi, state.status.en);
            render();
          }
        }, [KL.ui.bi(bi('Đặt ê ke', 'Set square'))]),
        h('button', {
          type: 'button',
          'class': 'm4pl-btn' + (state.measured ? ' on' : ''),
          'data-role': 'tool-measure',
          onclick: function () {
            state.measured = !state.measured;
            state.extended = true;
            state.inspected = true;
            state.statusKind = '';
            state.status = rel === 'parallel'
              ? bi('Hai đoạn xanh lá dài bằng nhau — khoảng cách giữa hai đường luôn đều nhau.', 'Both green segments have equal length — spacing stays constant.')
              : (meetsOnSegments(pair)
                ? bi('Hai đường cắt nhau ngay trong hình, nên ở chỗ cắt chúng không còn khoảng cách nào.', 'The lines cross right here, so at the crossing point there is no gap at all.')
                : bi('Hai đoạn xanh lá dài khác nhau — hai đường đang tiến lại gần nhau.', 'The two green segments differ in length — the lines get closer.'));
            say(state.status.vi, state.status.en);
            render();
          }
        }, [KL.ui.bi(bi('Đo khoảng cách', 'Measure gap'))])
      ]);

      function pickAnswer(choice) {
        if (!state.inspected) {
          state.statusKind = 'warn';
          state.status = bi('Con hãy bấm ít nhất một nút (Kéo dài, Đặt ê ke hoặc Đo khoảng cách) để kiểm tra trước nhé!', 'Press Extend, Set square, or Measure to inspect first!');
          say(state.status.vi, state.status.en);
          render();
          return;
        }
        if (choice === rel) {
          state.solved[pair.id] = true;
          state.solvedCurrent = true;
          state.statusKind = 'ok';
          state.status = bi(
            'Chính xác! Đã hoàn thành ' + countSolved() + '/' + PAIRS.length + ' cặp đường thẳng.',
            'Correct! Solved ' + countSolved() + '/' + PAIRS.length + ' line pairs.'
          );
          updateTasks();
        } else {
          state.solvedCurrent = false;
          state.statusKind = 'warn';
          state.status = bi(
            'Chưa đúng rồi. Con dùng thêm nút Kéo dài và Đặt ê ke để quan sát kỹ chỗ giao nhau nhé.',
            'Not quite. Try Extend and Set square to inspect how the lines meet.'
          );
        }
        say(state.status.vi, state.status.en);
        render();
      }

      var ansRow = h('div', { 'class': 'm4pl-row' }, [
        h('button', { type: 'button', 'class': 'm4pl-btn', 'data-role': 'ans-parallel', onclick: function () { pickAnswer('parallel'); } }, [KL.ui.bi(bi('Song song', 'Parallel'))]),
        h('button', { type: 'button', 'class': 'm4pl-btn', 'data-role': 'ans-perpendicular', onclick: function () { pickAnswer('perpendicular'); } }, [KL.ui.bi(bi('Vuông góc', 'Perpendicular'))]),
        h('button', { type: 'button', 'class': 'm4pl-btn', 'data-role': 'ans-intersect', onclick: function () { pickAnswer('intersect'); } }, [KL.ui.bi(bi('Cắt, không vuông', 'Cross, no right angle'))])
      ]);

      var navRow = h('div', { 'class': 'm4pl-row' }, [
        h('button', {
          type: 'button',
          'class': 'm4pl-btn dark',
          'data-role': 'next-pair',
          onclick: function () {
            loadPair(state.idx + 1);
            say(PAIRS[state.idx].label.vi, PAIRS[state.idx].label.en);
            render();
          }
        }, [KL.ui.bi(bi('Cặp tiếp theo (' + (state.idx + 1) + '/' + PAIRS.length + ')', 'Next pair (' + (state.idx + 1) + '/' + PAIRS.length + ')'))])
      ]);

      return h('div', {}, [stage, statusBox, toolsRow, ansRow, navRow]);
    }

    function renderPredict() {
      var stage = h('div', { 'class': 'm4pl-stage' }, [
        buildGridSvg(PREDICT_PAIR, { role: 'predict-board', extended: state.predRan, solved: state.predRan })
      ]);
      var promptBox = h('div', { 'class': 'm4pl-status', 'data-role': 'pred-prompt' }, [KL.ui.bi(bi(
        'Hai đoạn thẳng này chưa chạm nhau. Theo con, nếu kéo dài mãi thì chúng có gặp nhau không?',
        'These two segments do not touch yet. If extended, will they meet?'
      ))]);

      var guessRow = h('div', { 'class': 'm4pl-row' }, [
        h('button', {
          type: 'button',
          'class': 'm4pl-btn' + (state.predGuess === 'meet' ? ' on' : ''),
          'data-role': 'pred-meet',
          onclick: function () {
            state.predGuess = 'meet';
            state.predRan = false;
            say('Con đoán hai đường sẽ gặp nhau.', 'You guessed they will meet.');
            render();
          }
        }, [KL.ui.bi(bi('Có, sẽ gặp nhau', 'Yes, they will meet'))]),
        h('button', {
          type: 'button',
          'class': 'm4pl-btn' + (state.predGuess === 'never' ? ' on' : ''),
          'data-role': 'pred-never',
          onclick: function () {
            state.predGuess = 'never';
            state.predRan = false;
            say('Con đoán hai đường không gặp nhau.', 'You guessed they never meet.');
            render();
          }
        }, [KL.ui.bi(bi('Không, mãi không gặp', 'No, never meet'))])
      ]);

      var runBtn = h('button', {
        type: 'button',
        'class': 'm4pl-btn primary',
        'data-role': 'pred-run',
        disabled: !state.predGuess,
        onclick: function () {
          if (!state.predGuess) return;
          state.predRan = true;
          if (ctx && typeof ctx.done === 'function') ctx.done('predict-extend');
          var right = state.predGuess === 'meet';
          say(
            right ? 'Đúng rồi! Kéo dài ra thì hai đường gặp nhau ở mép phải.' : 'Nhìn trên lưới: kéo dài ra thì hai đường tiến sát rồi gặp nhau ở mép phải.',
            right ? 'Spot on! Extended, the two lines meet at the right edge.' : 'Look on the grid: extended, the two lines converge and meet at the right edge.'
          );
          render();
        }
      }, [KL.ui.bi(bi('Kéo dài để kiểm tra', 'Extend to check'))]);

      var out = [stage, promptBox, guessRow, h('div', { 'class': 'm4pl-row' }, [runBtn])];
      if (state.predRan) {
        var right = state.predGuess === 'meet';
        out.push(h('div', { 'class': 'm4pl-status ' + (right ? 'ok' : 'warn'), 'data-role': 'pred-result' }, [KL.ui.bi(
          right
            ? bi('Đúng rồi! Tuy hai đoạn ban đầu chưa chạm nhau, khi kéo dài chúng gặp nhau tại chấm vàng bên phải.', 'Spot on! Though the segments did not touch, extending them makes them meet at the yellow dot.')
            : bi('Khi kéo dài, hai đường tiến lại gần nhau và cắt nhau ở chấm vàng bên phải — chúng không song song!', 'When extended, the two lines get closer and cross at the yellow dot — they are not parallel!')
        )]));
      }
      return h('div', {}, out);
    }

    function render() {
      KL.ui.clear(el);
      var tabs = h('div', { 'class': 'm4pl-tabs' }, [
        h('button', {
          type: 'button',
          'class': 'm4pl-tab' + (state.tab === 'lab' ? ' on' : ''),
          'data-role': 'tab-lab',
          onclick: function () { state.tab = 'lab'; render(); }
        }, [KL.ui.bi(bi('Kiểm tra đường thẳng', 'Line checker'))]),
        h('button', {
          type: 'button',
          'class': 'm4pl-tab' + (state.tab === 'predict' ? ' on' : ''),
          'data-role': 'tab-predict',
          onclick: function () { state.tab = 'predict'; render(); }
        }, [KL.ui.bi(bi('Đoán trước', 'Predict'))])
      ]);
      el.appendChild(h('div', { 'class': 'm4pl-wrap' }, [tabs, state.tab === 'lab' ? renderLab() : renderPredict()]));
    }

    render();
  }

  mount.model = {
    PAIRS: PAIRS,
    PREDICT_PAIR: PREDICT_PAIR,
    relation: relation,
    intersection: intersection,
    extendToBox: extendToBox,
    distToLine: distToLine,
    meetsOnSegments: meetsOnSegments
  };

  KL.registerWidget('m4-parallel-lines/extend', mount);
})(typeof window !== 'undefined' ? window : globalThis);
