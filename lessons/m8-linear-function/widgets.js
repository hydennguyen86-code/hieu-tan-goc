/* [Qoder-dot11] m8-linear-function widgets — "line-lab" (SGK Toán 8 tập hai, Bài 28, trang in 47–50 = PDF 48–51).
 *
 * Mặt phẳng toạ độ có HAI ĐIỂM KÉO ĐƯỢC:
 *   - điểm P nằm trên trục tung (x = 0): kéo lên/xuống để đổi b;
 *   - điểm Q ở cột nguyên |x| ≥ 2: kéo để nghiêng đường thẳng, đổi a (a làm tròn đến 0,5).
 * Đường thẳng y = ax + b vẽ lại ngay, a và b hiện to ở bảng đọc. Hai thanh trượt a, b đi kèm
 * (kéo thanh trượt thì hai điểm nhảy theo, kéo điểm thì thanh trượt nhảy theo).
 * Ba nút "điểm này có thuộc đồ thị không": bấm vào điểm tròn rỗng (hoặc vào nút) thì app thay x
 * vào công thức, tính y rồi so sánh ngay — thuộc hay không thuộc, vì sao.
 * Mô hình thuần (không đụng DOM) nằm ở KL.widgets['m8-linear-function/line-lab'].model, kiểm bằng
 * tests/m8-linear-function.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MINUS = '−';

  function num(v, comma) {
    var s = String(Math.abs(v));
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
    var gGrid = el('g'), gLine = el('g'), gTest = el('g'), gHandles = el('g');
    [gGrid, gLine, gTest, gHandles].forEach(function (n) { svg.appendChild(n); });

    function grid() {
      S.clear(gGrid);
      for (var x = Math.ceil(XV0); x <= Math.floor(XV1); x++) {
        gGrid.appendChild(el('line', { x1: px(x), y1: 0, x2: px(x), y2: H, stroke: x === 0 ? C.ink : '#e2e8f0', 'stroke-width': x === 0 ? 2 : 1 }));
      }
      for (var y = Math.ceil(YV0); y <= Math.floor(YV1); y++) {
        gGrid.appendChild(el('line', { x1: 0, y1: py(y), x2: W, y2: py(y), stroke: y === 0 ? C.ink : '#e2e8f0', 'stroke-width': y === 0 ? 2 : 1 }));
      }
      gGrid.appendChild(S.biText(W - 14, OY - 10, { vi: 'x', en: 'x' }, { size: 18, weight: 800, fill: C.muted }));
      gGrid.appendChild(S.biText(OX + 14, 18, { vi: 'y', en: 'y' }, { size: 18, weight: 800, fill: C.muted }));
    }

    var handleP = el('circle', { r: 16, fill: C.blue, stroke: '#fff', 'stroke-width': 3, 'data-role': 'handle-b',
      'aria-label': KL.i18n.plain({ vi: 'Kéo điểm này lên hoặc xuống để đổi b', en: 'Drag this point up or down to change b' }) });
    var handleQ = el('circle', { r: 16, fill: C.orange, stroke: '#fff', 'stroke-width': 3, 'data-role': 'handle-a',
      'aria-label': KL.i18n.plain({ vi: 'Kéo điểm này để nghiêng đường thẳng, đổi a', en: 'Drag this point to tilt the line and change a' }) });
    var labelP = S.biText(0, 0, '', { size: 17, weight: 800, fill: C.blue });
    var labelQ = S.biText(0, 0, '', { size: 17, weight: 800, fill: C.orange });
    gHandles.appendChild(handleP); gHandles.appendChild(handleQ);
    gHandles.appendChild(labelP); gHandles.appendChild(labelQ);

    var readout = h('div.wk-readout', { 'data-role': 'readout', 'aria-live': 'polite' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });
    var rangeA = h('input.wk-range', { type: 'range', min: model.AMIN, max: model.AMAX, step: 0.5, value: a, 'data-role': 'a',
      'aria-label': KL.i18n.plain({ vi: 'Hệ số a', en: 'Coefficient a' }) });
    var rangeB = h('input.wk-range', { type: 'range', min: model.BMIN, max: model.BMAX, step: 1, value: b, 'data-role': 'b',
      'aria-label': KL.i18n.plain({ vi: 'Hệ số b', en: 'Coefficient b' }) });
    rangeA.addEventListener('input', function () { setLine(model.snapA(Number(rangeA.value)), b, 'slider'); });
    rangeB.addEventListener('input', function () { setLine(a, model.snapB(Number(rangeB.value)), 'slider'); });

    var testBox = h('div.wk-seg', { role: 'group', 'data-role': 'tests' });
    TESTS.forEach(function (p) {
      testBox.appendChild(h('button.wk-btn', { type: 'button', 'data-test': p.id, onclick: function () { checkPoint(p); } },
        p.id + '(' + fmt(p.x) + '; ' + fmt(p.y) + ')'));
    });
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { setLine(1, 1, 'reset'); } },
      bi({ vi: 'Về y = x + 1', en: 'Back to y = x + 1' }));

    function fmt(v) { return model.isExact(v) ? num(v, true).replace(/^/, v < 0 ? MINUS : '') : (v < 0 ? MINUS : '') + String(Math.round(Math.abs(v) * 100) / 100).replace('.', ','); }

    function setLine(na, nb, from) {
      na = model.clamp(model.snapA(na), model.AMIN, model.AMAX);
      nb = model.clamp(model.snapB(nb), model.BMIN, model.BMAX);
      var changed = (na !== a || nb !== b);
      a = na; b = nb;
      if (changed && from === 'drag' && !done.drag) { done.drag = true; ctx.done('drag-line'); }
      if (a === 0 && !done.flat) { done.flat = true; ctx.done('flat-line'); }
      draw();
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
      S.clear(labelP); labelP.appendChild(S.biText(px(0) - 34, py(b) + 6, { vi: 'P(0; ' + fmt(b) + ')', en: 'P(0; ' + fmtEn(b) + ')' }, { size: 17, weight: 800, anchor: 'end', fill: C.blue }));
      var qTxt = 'Q(' + fmt(qx) + '; ' + fmt(qy) + ')';
      var qWide = qTxt.length * 17 * 0.55;
      var qRight = qx < 0 ? 'end' : 'start';
      var qDx = qRight === 'start' ? 24 : -24;
      if (qRight === 'start' && px(qx) + qDx + qWide > W) { qRight = 'end'; qDx = -24; }
      if (qRight === 'end' && px(qx) + qDx - qWide < 0) { qRight = 'start'; qDx = 24; }
      S.clear(labelQ); labelQ.appendChild(S.biText(px(qx) + qDx, py(qy) - 14, { vi: qTxt, en: 'Q(' + fmtEn(qx) + '; ' + fmtEn(qy) + ')' }, { size: 17, weight: 800, anchor: qRight, fill: C.orange }));
      rangeA.value = a; rangeB.value = b;
      S.clear(readout);
      readout.appendChild(h('span.wk-value', { 'data-role': 'formula' }, model.formula(a, b, true) + ' / ' + model.formula(a, b, false)));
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
        gTest.appendChild(S.biText(px(p.x) + 20, py(p.y) + 22, { vi: p.id, en: p.id }, { size: 17, weight: 800, fill: on ? C.green : C.muted }));
      });
    }

    /* kéo hai điểm bằng chuột, cảm ứng và bút (KL.svg.drag), kèm phím mũi tên */
    var dragP = S.drag(svg, handleP, {
      move: function (pt) { setLine(a, (OY - pt.y) / U, 'drag'); },
      end: function () { },
      key: function (dx, dy) { setLine(a, b - dy, 'drag'); }
    });
    var dragQ = S.drag(svg, handleQ, {
      move: function (pt) {
        var gx = model.colAt(pt.x);
        if (Math.abs(gx) < 2) gx = gx < 0 ? -2 : 2;
        if (gx !== 0) qSign = gx < 0 ? -1 : 1;
        var gy = model.rowAt(pt.y);
        setLine((gy - b) / gx, b, 'drag');
      },
      key: function (dx, dy) { setLine(a + dy * 0.5, b, 'drag'); }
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
