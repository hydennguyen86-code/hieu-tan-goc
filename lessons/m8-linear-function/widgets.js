/* [Qoder-dot11] m8-linear-function widgets — "line-lab" (SGK Toán 8 tập hai, Bài 28, trang in 47–50 = PDF 48–51).
 *
 * Mặt phẳng toạ độ có HAI ĐIỂM KÉO ĐƯỢC:
 *   - điểm P nằm trên trục tung (x = 0): kéo lên/xuống để đổi b;
 *   - điểm Q ở cột nguyên |x| ≥ 2: kéo để nghiêng đường thẳng, đổi a (a làm tròn đến 0,5).
 * Đường thẳng y = ax + b vẽ lại ngay, a và b hiện to ở bảng đọc. Hai thanh trượt a, b đi kèm
 * (kéo thanh trượt thì hai điểm nhảy theo, kéo điểm thì thanh trượt nhảy theo).
 * Ba nút "điểm này có thuộc đồ thị không": bấm vào điểm tròn rỗng (hoặc vào nút) thì app thay x
 * vào công thức, tính y rồi so sánh ngay — thuộc hay không thuộc, vì sao.
 * Nhiệm vụ xét khi THẢ tay (hoặc sau mỗi lần bấm phím): "drag-line" chỉ xong khi kéo làm a đổi (đường nghiêng khác đi),
 * "flat-line" chỉ xong khi dừng ở a = 0; lướt qua thì chưa tính.
 * Mô hình thuần (không đụng DOM) nằm ở KL.widgets['m8-linear-function/line-lab'].model, kiểm bằng
 * tests/m8-linear-function.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MINUS = '−';

  function num(v, comma) {
    var s = String(Math.round(Math.abs(v) * 100) / 100);
    return comma ? s.replace('.', ',') : s;
  }

  var model = {
    /* phạm vi điểm kéo trên lưới */
    XMIN: -6, XMAX: 6, YMIN: -5, YMAX: 5,
    AMIN: -3, AMAX: 3, BMIN: -4, BMAX: 4,
    /* khung SVG của widget */
    W: 400, H: 330, OX: 200, OY: 165, U: 25,
    px: function (x) { return model.OX + x * model.U; },
    py: function (y) { return model.OY - y * model.U; },
    /** cửa sổ nhìn tính theo đơn vị lưới */
    view: function () {
      return { x0: -model.OX / model.U, x1: (model.W - model.OX) / model.U, y0: -(model.H - model.OY) / model.U, y1: model.OY / model.U };
    },
    /** hai đầu đoạn thẳng y = ax + b bị khung cắt */
    seg: function (a, b) {
      var v = model.view(), cand = [v.x0, v.x1];
      if (a !== 0) cand.push((v.y0 - b) / a, (v.y1 - b) / a);
      var good = cand.filter(function (x) { return x >= v.x0 - 1e-9 && x <= v.x1 + 1e-9; })
        .map(function (x) { return { x: x, y: model.valueAt(a, b, x) }; })
        .filter(function (p) { return p.y >= v.y0 - 1e-9 && p.y <= v.y1 + 1e-9; });
      if (good.length < 2) good = [{ x: v.x0, y: model.valueAt(a, b, v.x0) }, { x: v.x1, y: model.valueAt(a, b, v.x1) }];
      good.sort(function (u, w) { return u.x - w.x; });
      return [good[0], good[good.length - 1]];
    },
    /** điểm còn nguyên trong khung (trừ 18px cho tay kéo) */
    inSafe: function (x, y) { return x >= 18 && x <= model.W - 18 && y >= 18 && y <= model.H - 18; },
    /** cột lưới tương ứng với một điểm ảnh ngang trong khung (đã kẹp vào phạm vi kéo) */
    colAt: function (x) { return model.clamp(Math.round((x - model.OX) / model.U), model.XMIN, model.XMAX); },
    /** hàng lưới tương ứng với một điểm ảnh dọc trong khung */
    rowAt: function (y) { return model.clamp(Math.round((model.OY - y) / model.U), model.YMIN, model.YMAX); },
    /** điểm cuối phía sign của đường thẳng, lùi vào trong khung nếu bị cắt */
    safePoint: function (a, b, sign) {
      var e = model.seg(a, b);
      var x = (sign < 0 ? e[0] : e[1]).x;
      for (var k = 0; k < 48; k++) {
        var y = model.valueAt(a, b, x);
        if (model.inSafe(model.px(x), model.py(y))) return { x: x, y: y };
        x -= 0.25 * (sign < 0 ? -1 : 1);
      }
      return { x: 0, y: b };
    },
    clamp: function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); },
    snapA: function (a) { return Math.round(a * 2) / 2; },
    snapB: function (b) { return Math.round(b) || 0; },
    /** a, b của đường thẳng qua hai điểm; null nếu hai điểm có cùng hoành độ (đường thẳng đứng) */
    lineFrom: function (p, q) {
      if (p.x === q.x) return null;
      var a = (q.y - p.y) / (q.x - p.x);
      return { a: a, b: p.y - a * p.x };
    },
    valueAt: function (a, b, x) { return a * x + b; },
    /** điểm p có thuộc đồ thị y = ax + b không */
    onLine: function (a, b, p, tol) {
      return Math.abs(model.valueAt(a, b, p.x) - p.y) <= (tol == null ? 1e-9 : tol);
    },
    /** cột nguyên cách trục tung ít nhất 2 đơn vị, giữ dấu, sao cho điểm trên đường thẳng còn trong khung */
    handleX: function (a, b, sign) {
      var s = sign < 0 ? -1 : 1;
      for (var x = model.XMAX; x >= 2; x--) {
        if (Math.abs(model.valueAt(a, b, s * x)) <= model.YMAX) return s * x;
      }
      return 2 * s;
    },
    /** viết y = ax + b gọn: a = 1 thành "x", a = −1 thành "−x", a = 0 chỉ còn b. comma = dùng dấu phẩy thập phân */
    formula: function (a, b, comma) {
      if (a === 0) return 'y = ' + (b < 0 ? MINUS + num(b, comma) : num(b, comma));
      var s = 'y = ' + (a < 0 ? MINUS : '') + (Math.abs(a) === 1 ? 'x' : num(a, comma) + 'x');
      if (b > 0) return s + ' + ' + num(b, comma);
      if (b < 0) return s + ' ' + MINUS + ' ' + num(b, comma);
      return s;
    },
    /** m = [a, b] là số thập phân hữu hạn ≤ 2 chữ số thì viết đúng, không làm tròn */
    isExact: function (v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; },
    /* ----- các tình huống thật dùng chung với câu hỏi trong bài ----- */
    /** SGK tr. 47: ô tô cách trung tâm Hà Nội 7 km, chạy đều 60 km/h */
    distance: function (t) { return 7 + 60 * t; },
    /** cước taxi: 11 000 đồng mở cửa + 13 500 đồng mỗi km */
    fare: function (km) { return 11000 + 13500 * km; },
    /** in áo: 500 000 đồng tiền khuôn + 45 000 đồng mỗi áo */
    cost: function (n) { return 500000 + 45000 * n; },
    /** điện thoại: 20 000 đồng/tháng + 800 đồng/phút — ngược lại, biết tổng tiền tìm số phút */
    minutes: function (total) { return (total - 20000) / 800; }
  };

  /* ---------- widget ---------- */
  function lineLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = model.W, H = model.H, OX = model.OX, OY = model.OY, U = model.U;
    var V = model.view(), XV0 = V.x0, XV1 = V.x1, YV0 = V.y0, YV1 = V.y1;
    var a = 1, b = 1, qSign = 1;
    var done = { drag: false, flat: false, test: false };
    var TESTS = [
      { id: 'A', x: 2, y: 5 },
      { id: 'B', x: -1, y: 3 },
      { id: 'C', x: 4, y: 1 }
    ];

    var px = model.px, py = model.py;

    var svg = S.create(W, H, {
      alt: {
        vi: 'Mặt phẳng toạ độ với đường thẳng y = ax + b và hai điểm kéo được',
        en: 'Coordinate plane with the line y = ax + b and two draggable points'
      },
      maxWidth: 420
    });
    var gGrid = el('g'), gLine = el('g'), gTest = el('g'), gHandles = el('g'), gLabels = el('g', { style: 'pointer-events:none' });
    [gGrid, gLine, gTest, gHandles, gLabels].forEach(function (n) { svg.appendChild(n); });

    function grid() {
      S.clear(gGrid);
      for (var x = Math.ceil(XV0); x <= Math.floor(XV1); x++) {
        gGrid.appendChild(el('line', { x1: px(x), y1: 0, x2: px(x), y2: H, stroke: x === 0 ? C.ink : '#e2e8f0', 'stroke-width': x === 0 ? 2 : 1 }));
      }
      for (var y = Math.ceil(YV0); y <= Math.floor(YV1); y++) {
        gGrid.appendChild(el('line', { x1: 0, y1: py(y), x2: W, y2: py(y), stroke: y === 0 ? C.ink : '#e2e8f0', 'stroke-width': y === 0 ? 2 : 1 }));
      }
    }

    var handleP = el('circle', { r: 16, fill: C.blue, stroke: '#fff', 'stroke-width': 3, 'data-role': 'handle-b',
      'aria-label': KL.i18n.plain({ vi: 'Kéo điểm này lên hoặc xuống để đổi b', en: 'Drag this point up or down to change b' }) });
    var handleQ = el('circle', { r: 16, fill: C.orange, stroke: '#fff', 'stroke-width': 3, 'data-role': 'handle-a',
      'aria-label': KL.i18n.plain({ vi: 'Kéo điểm này để nghiêng đường thẳng, đổi a', en: 'Drag this point to tilt the line and change a' }) });
    gHandles.appendChild(handleP); gHandles.appendChild(handleQ);

    var readout = h('div.wk-readout', { 'data-role': 'readout', 'aria-live': 'polite' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });
    var rangeA = h('input.wk-range', { type: 'range', min: model.AMIN, max: model.AMAX, step: 0.5, value: a, 'data-role': 'a',
      'aria-label': KL.i18n.plain({ vi: 'Hệ số a', en: 'Coefficient a' }) });
    var rangeB = h('input.wk-range', { type: 'range', min: model.BMIN, max: model.BMAX, step: 1, value: b, 'data-role': 'b',
      'aria-label': KL.i18n.plain({ vi: 'Hệ số b', en: 'Coefficient b' }) });
    rangeA.addEventListener('input', function () { setLine(model.snapA(Number(rangeA.value)), b); });
    rangeB.addEventListener('input', function () { setLine(a, model.snapB(Number(rangeB.value))); });
    rangeA.addEventListener('change', function () { settle(false); });   // thả thanh trượt: xét a = 0

    var testBox = h('div.wk-seg', { role: 'group', 'data-role': 'tests' });
    TESTS.forEach(function (p) {
      testBox.appendChild(h('button.wk-btn', { type: 'button', 'data-test': p.id, onclick: function () { checkPoint(p); } },
        p.id + '(' + fmt(p.x) + '; ' + fmt(p.y) + ')'));
    });
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { setLine(1, 1);; } },
      bi({ vi: 'Về y = x + 1', en: 'Back to y = x + 1' }));

    function fmt(v) { return model.isExact(v) ? num(v, true).replace(/^/, v < 0 ? MINUS : '') : (v < 0 ? MINUS : '') + String(Math.round(Math.abs(v) * 100) / 100).replace('.', ','); }

    function setLine(na, nb) {
      na = model.clamp(model.snapA(na), model.AMIN, model.AMAX);
      nb = model.clamp(model.snapB(nb), model.BMIN, model.BMAX);
      var changed = (na !== a || nb !== b);
      a = na; b = nb;
      if (changed) { S.clear(msg); msg.removeAttribute('data-hit'); }   // câu trả lời cũ nói về đường cũ
      draw();
    }
    /** Xét nhiệm vụ khi thả tay. dragged: người học vừa kéo điểm (hoặc bấm phím ở điểm đó). */
    var aFrom = a;
    function hold() { aFrom = a; }
    function settle(dragged) {
      if (dragged && a !== aFrom && !done.drag) { done.drag = true; ctx.done('drag-line'); }
      if (a === 0 && !done.flat) { done.flat = true; ctx.done('flat-line'); }
    }

    function checkPoint(p) {
      var y = model.valueAt(a, b, p.x), on = Math.abs(y - p.y) < 1e-9;
      var vi = 'Thay x = ' + fmt(p.x) + ' vào ' + model.formula(a, b, true) + ' được y = ' + fmt(y) +
        '. ' + (on ? 'Điểm ' + p.id + ' thuộc đồ thị.' : 'Điểm ' + p.id + ' không thuộc đồ thị vì ' + fmt(y) + ' ≠ ' + fmt(p.y) + '.');
      var en = 'Put x = ' + fmtEn(p.x) + ' into ' + model.formula(a, b, false) + ': y = ' + fmtEn(y) +
        '. ' + (on ? 'Point ' + p.id + ' is on the graph.' : 'Point ' + p.id + ' is not on the graph because ' + fmtEn(y) + ' ≠ ' + fmtEn(p.y) + '.');
      S.clear(msg);
      msg.appendChild(bi({ vi: vi, en: en }));
      msg.setAttribute('data-hit', on ? 'yes' : 'no');
      p.on = on;
      if (!done.test) { done.test = true; ctx.done('test-point'); }
      drawTests();
    }
    function fmtEn(v) { return (v < 0 ? MINUS : '') + String(Math.abs(Math.round(v * 100) / 100)); }

    function draw() {
      S.clear(gLine);
      var e = model.seg(a, b);
      gLine.appendChild(el('line', { x1: px(e[0].x), y1: py(e[0].y), x2: px(e[1].x), y2: py(e[1].y), stroke: C.purple, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      var qx = model.handleX(a, b, qSign);
      var qy = model.valueAt(a, b, qx);
      if (!model.inSafe(px(qx), py(qy))) { var ed = model.safePoint(a, b, qSign); qx = ed.x; qy = ed.y; }
      handleP.setAttribute('cx', px(0)); handleP.setAttribute('cy', py(b));
      handleQ.setAttribute('cx', px(qx)); handleQ.setAttribute('cy', py(qy));
      drawLabels(e, qx, qy);
      rangeA.value = a; rangeB.value = b;
      S.clear(readout);
      readout.appendChild(h('span.wk-value', { 'data-role': 'formula' }, bi({ vi: model.formula(a, b, true), en: model.formula(a, b, false) })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'coef-a' }, bi({ vi: 'a = ' + fmt(a), en: 'a = ' + fmtEn(a) })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'coef-b' }, bi({ vi: 'b = ' + fmt(b), en: 'b = ' + fmtEn(b) })));
      if (a === 0) {
        readout.appendChild(h('span.wk-value', { 'data-role': 'not-linear', style: 'color:#dc2626' },
          bi({ vi: 'a = 0: không phải hàm bậc nhất!', en: 'a = 0: not a linear function!' })));
      }
      drawTests();
    }

    function drawTests() {
      S.clear(gTest);
      TESTS.forEach(function (p) {
        if (p.x < XV0 || p.x > XV1 || p.y < YV0 || p.y > YV1) return;
        var on = Math.abs(model.valueAt(a, b, p.x) - p.y) < 1e-9;
        var c = el('circle', { cx: px(p.x), cy: py(p.y), r: 14, fill: on ? C.green : '#fff', stroke: on ? C.green : C.muted,
          'stroke-width': 3, 'data-role': 'test-' + p.id, style: 'cursor:pointer' });
        c.addEventListener('click', function () { checkPoint(p); });
        gTest.appendChild(c);
      });
    }

    /** Nhãn P, Q, A, B, C cỡ 21: tìm chỗ quanh điểm không đè đường thẳng, trục, tay kéo, điểm khác hay nhãn khác. */
    function drawLabels(e, qx, qy) {
      var SIZE = 21, segs = [[px(e[0].x), py(e[0].y), px(e[1].x), py(e[1].y)], [0, OY, W, OY], [OX, 0, OX, H]], boxes = [];
      [[0, b, 17]].concat([[qx, qy, 17]], TESTS.map(function (p) { return [p.x, p.y, 15]; })).forEach(function (c) {
        boxes.push([px(c[0]) - c[2], py(c[1]) - c[2], px(c[0]) + c[2], py(c[1]) + c[2]]);
      });
      function cost(l, t, r, bt) {
        var bad = 0;
        if (l < 4 || t < 4 || r > W - 4 || bt > H - 4) bad += 1000;
        segs.forEach(function (g) {
          for (var i = 0; i <= 200; i++) {
            var x = g[0] + (g[2] - g[0]) * i / 200, y = g[1] + (g[3] - g[1]) * i / 200;
            if (x > l - 3 && x < r + 3 && y > t - 1 && y < bt + 1) bad += 1;
          }
        });
        boxes.forEach(function (o) { if (l < o[2] && r > o[0] && t < o[3] && bt > o[1]) bad += 60; });
        return bad;
      }
      function put(x, y, vi, en, fill, side) {
        var w = vi.length * SIZE * 0.56, best = null, low = Infinity;
        /* thử các chỗ quanh điểm, gần trước xa sau */
        for (var d = 20; d <= 64 && low >= 1; d += 6) {
          for (var i = 0; i < 24 && low >= 1; i++) {
            var t = (i % 2 ? -1 : 1) * Math.ceil(i / 2) * Math.PI / 12, cx = px(x) + side * Math.cos(t) * (d + w / 2), mid = py(y) - Math.sin(t) * (d + 10);
            var base = mid + SIZE * 0.3, k = cost(cx - w / 2, base - SIZE * 0.86, cx + w / 2, base + SIZE * 0.26) + d / 100;
            if (k < low) { low = k; best = [cx - w / 2, base, w]; }
          }
        }
        boxes.push([best[0] - 3, best[1] - SIZE * 0.86, best[0] + best[2] + 3, best[1] + SIZE * 0.26]);
        function text(cls, str) {
          return el('text', { x: Math.round(best[0]), y: Math.round(best[1]), 'text-anchor': 'start', 'font-size': SIZE, 'font-weight': 800, fill: fill, stroke: '#ffffff', 'stroke-width': 4, 'paint-order': 'stroke', 'class': cls, text: str });
        }
        var g = el('g', { 'class': vi === en ? 'bi-svg bi-same' : 'bi-svg' });
        g.appendChild(text(vi === en ? null : 'vi', vi));
        if (vi !== en) g.appendChild(text('en en-swap', en));   // chỉ khác dấu phẩy thập phân: chế độ chỉ tiếng Anh mới hiện dòng này
        gLabels.appendChild(g);
      }
      function placeAxis(name, spots) {
        var pick = spots.map(function (c) { return [cost(c[0] - 6, c[1] - 14, c[0] + 6, c[1] + 5), c]; }).sort(function (u, v) { return u[0] - v[0]; })[0][1];
        gLabels.appendChild(S.biText(pick[0], pick[1], { vi: name, en: name }, { size: 18, weight: 800, fill: C.muted }));
      }
      S.clear(gLabels);
      put(qx, qy, 'Q(' + fmt(qx) + '; ' + fmt(qy) + ')', 'Q(' + fmtEn(qx) + '; ' + fmtEn(qy) + ')', C.orange, qx < 0 ? -1 : 1);
      put(0, b, 'P(0; ' + fmt(b) + ')', 'P(0; ' + fmtEn(b) + ')', C.blue, -1);
      TESTS.forEach(function (p) { put(p.x, p.y, p.id, p.id, Math.abs(model.valueAt(a, b, p.x) - p.y) < 1e-9 ? C.green : C.muted, 1); });
      placeAxis('x', [[W - 14, OY - 10], [W - 14, OY + 22], [14, OY - 10], [14, OY + 22]]);
      placeAxis('y', [[OX + 14, 20], [OX - 14, 20], [OX + 14, H - 12], [OX - 14, H - 12]]);
    }

    /* kéo hai điểm bằng chuột, cảm ứng và bút (KL.svg.drag), kèm phím mũi tên */
    var dragP = S.drag(svg, handleP, {
      start: hold, end: function () { settle(true); },
      move: function (pt) { setLine(a, (OY - pt.y) / U); },
      key: function (dx, dy) { hold(); setLine(a, b - dy); settle(true); }
    });
    var dragQ = S.drag(svg, handleQ, {
      start: hold, end: function () { settle(true); },
      move: function (pt) {
        var gx = model.colAt(pt.x);
        if (Math.abs(gx) < 2) gx = gx < 0 ? -2 : 2;
        if (gx !== 0) qSign = gx < 0 ? -1 : 1;
        var gy = model.rowAt(pt.y);
        setLine((gy - b) / gx, b);
      },
      key: function (dx, dy) { hold(); setLine(a - dy * 0.5 * qSign, b); settle(true); }   // phím Lên nâng Q lên
    });

    grid();
    host.appendChild(svg);
    host.appendChild(h('div.wk-controls', null, [
      h('label.wk-group', null, [bi({ vi: 'Hệ số a (độ nghiêng)', en: 'Coefficient a (tilt)' }, 'span', 'wk-label'), rangeA]),
      h('label.wk-group', null, [bi({ vi: 'Hệ số b (điểm đầu)', en: 'Coefficient b (start)' }, 'span', 'wk-label'), rangeB])
    ]));
    host.appendChild(readout);
    host.appendChild(h('div.wk-controls', null, [bi({ vi: 'Điểm nào thuộc đồ thị?', en: 'Which point is on the line?' }, 'span', 'wk-label'), testBox, resetBtn]));
    host.appendChild(msg);
    draw();
    return { destroy: function () { dragP(); dragQ(); } };
  }

  lineLab.model = model;
  KL.registerWidget('m8-linear-function/line-lab', lineLab);
})(typeof window === 'undefined' ? globalThis : window);
