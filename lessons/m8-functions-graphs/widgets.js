/* [Qoder-dot11] m8-functions-graphs widgets: "point-lab" = a coordinate plane the child taps and drags.
 *   Mode "Đặt điểm": kéo điểm M trên mặt phẳng Oxy. Bảng báo cặp toạ độ (hoành độ trước, tung độ sau),
 *     điểm ở góc phần tư nào, và có thuộc đồ thị đang chọn hay không (y = x² − 1, y = 12/x, hay một bảng giá trị).
 *   Mode "Bảng": bảng giá trị của hàm số đang chọn, rồi câu "x = ? thì y = ?" với bốn số để bấm.
 * Mọi hình của bài (mặt phẳng, biểu đồ đoạn thẳng, bảng) đều vẽ từ model này, nên số và điểm không thể lệch nhau.
 * Model thuần (không DOM): KL.widgets['m8-functions-graphs/point-lab'].model
 * Số liệu tự đặt, lấy theo tình huống của SGK Bài 27 (ô tô bán theo tháng, nhiệt độ trong ngày, xe chạy đều).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t, esc = KL.svg.esc;

  var INK = '#1e293b', BLUE = '#2563eb', DBLUE = '#1d4ed8', ORANGE = '#ea580c', DORANGE = '#c2410c',
    GREEN = '#15803d', DGREEN = '#166534', MUTED = '#64748b', RED = '#dc2626', PURPLE = '#7c3aed', TEAL = '#0d9488';

  function r1(v) { return Math.round(v * 10) / 10; }
  function near(a, b) { return Math.abs(a - b) < 1e-9; }

  /** 14500 -> "14 500", -3 -> "−3", 2.5 -> "2,5" (vi) / "2.5" (en): groups of three digits, decimal comma in vi. */
  function fmt(n, lang) {
    if (n == null || !isFinite(n)) return '?';
    var s = String(Math.round(Math.abs(n) * 1000) / 1000);
    var i = s.indexOf('.');
    var int = i < 0 ? s : s.slice(0, i), dec = i < 0 ? '' : s.slice(i + 1);
    int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (n < 0 ? '−' : '') + int + (dec ? (lang === 'en' ? '.' : ',') + dec : '');
  }
  /** a pair of coordinates the way the book writes it: (−2; 3) */
  function pair(x, y, lang) { return '(' + fmt(x, lang) + '; ' + fmt(y, lang) + ')'; }

  /* ---------- tiny drawing kit (strings only, so the vm can use it too) ---------- */
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || FS) +
      '" font-weight="800" fill="' + (color || INK) + '" stroke="#f8fafc" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) +
      '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function plate(w, h) { return '<rect width="' + w + '" height="' + h + '" rx="16" fill="#f8fafc"/>'; }

  /* ---------- text that cannot run off a 400-wide picture ---------- */
  /* Cỡ chữ trong hình: lớp 8 cần ≥ 18 trong khung 400 (AGENTS.md mục 4). LH = khoảng cách hai dòng chữ song ngữ
   * (dòng Việt 18 + dòng Anh 14 bên dưới), đủ để dòng Anh không chạm dòng Việt kế tiếp. */
  var FS = 18, LH = 38;
  var FOOT_W = 366;                                     // widest line that still fits (18 px bold Vietnamese is ~10 px per letter)
  function greedyWrap(words, size, max) {
    var lines = [], cur = '';
    words.forEach(function (wd) {
      var t = cur ? cur + ' ' + wd : wd;
      if (cur && t.length * size * 0.56 > max) { lines.push(cur); cur = wd; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  /** wrap to as few lines as fit, then even them out so no line is left with a lone word */
  function wrapWords(text, size, max) {
    var words = String(text || '').split(' '), lines = greedyWrap(words, size, max);
    if (lines.length > 1) {
      for (var m = String(text).length * size * 0.56 / lines.length; m < max; m += size * 0.56) {
        var even = greedyWrap(words, size, m);
        if (even.length === lines.length) return even;
      }
    }
    return lines.length ? lines : [''];
  }
  /** One wrapped line of a caption or column label. KL.svg.t only tags a line `.vi` when the English
   *  line differs, so a line that exists in ONE language only has to be marked by hand — otherwise the
   *  Vietnamese tail of a split label would show up in the English mode of the app. */
  function oneLine(x, y, vi, en, o) {
    if (en) return T(x, y, vi, en, o);
    if (!vi) return '';
    return '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (o.anchor || 'middle') +
      '" font-size="' + (o.size || FS) + '" font-weight="' + (o.weight || 800) + '" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
  }
  /** caption block, centred on x=200, first baseline at `top`; wraps to a second line when needed */
  function caption(bi, top, o) {
    o = { size: FS, weight: 800, fill: (o && o.fill) || INK, anchor: 'middle' };
    var vi = wrapWords(bi.vi, FS, FOOT_W), en = wrapWords(bi.en, 13, FOOT_W);   // dòng Anh cỡ 14 nghiêng hẹp hơn, ước như cỡ 13
    var n = Math.max(vi.length, en.length), s = '';
    for (var k = 0; k < n; k++) s += oneLine(200, top + k * LH, vi[k] || '', k < en.length ? en[k] : '', o);
    return { s: s, n: n };
  }
  function capCount(bi) { return bi ? caption(bi, 0).n : 1; }
  /** do the column labels need a second line to keep their gap? */
  function twoLineLabels(labels, sx) {
    return labels.some(function (l) {
      return !l || String(l.vi || '').length * 10 > sx - 6 || String(l.en || '').length * 8 > sx - 6;
    });
  }
  /** one column label under the axis: one line, or head over tail when the columns are tight.
   *  A label with no space to break on stays on one line even when its neighbours are split. */
  function xLabel(cx, y, lab, two, o) {
    o = o || {};
    var vi = String(lab.vi || ''), en = lab.en == null ? '' : String(lab.en);
    var opt = { size: FS, weight: 800, fill: o.color || INK, anchor: 'middle' };
    var cut = vi.lastIndexOf(' '), ecut = en.lastIndexOf(' ');
    if (!two || cut < 1) return T(cx, y, vi, en, opt);
    return T(cx, y, vi.slice(0, cut), ecut > 0 ? en.slice(0, ecut) : en, opt) +
      oneLine(cx, y + LH, vi.slice(cut + 1), ecut > 0 ? en.slice(ecut + 1) : '', opt);
  }
  /** vertical bands of a value chart: column labels just under the axis line, caption under those.
   *  A text block of `k` lines ends 21 px under its first baseline, so every line stays inside the frame.
   *  With `h` given the caption is anchored to the bottom of the frame instead. */
  function chartLayout(c, two, foot, h) {
    var n = foot ? capCount(foot) : 0, lblY = c.y0 + 20;
    var lblBottom = lblY + (two ? LH : 0) + 21;
    var footY = lblBottom + 15;
    if (h == null) h = (n ? footY + (n - 1) * LH + 21 : lblBottom) + 6;
    else if (n) footY = h - 27 - (n - 1) * LH;
    return { lblY: lblY, footY: footY, h: h };
  }

  /* ============================ DATA ============================ */
  var SPEED = 45;                                             // km/h, xe chạy đều (tình huống S = 60t của SGK, số tự đặt)
  var DRIVE = { xs: [1, 2, 3, 4] };
  DRIVE.ys = DRIVE.xs.map(function (x) { return SPEED * x; });

  var TEMP = { xs: [2, 6, 10, 14, 18, 22], ys: [16, 18, 22, 25, 20, 17] };   // °C ở Đà Lạt, một ngày

  var SALES = {                                                // biểu đồ đoạn thẳng, số tự đặt
    values: [14500, 18000, 21500, 11000, 20000],
    labels: [{ vi: 'Tháng 1', en: 'Month 1' }, { vi: 'Tháng 2', en: 'Month 2' }, { vi: 'Tháng 3', en: 'Month 3' },
      { vi: 'Tháng 4', en: 'Month 4' }, { vi: 'Tháng 5', en: 'Month 5' }],
    axisMax: 25000, step: 5000
  };

  /** tables for the "is y a function of x?" questions: one x with two different y breaks the rule */
  var NOTAFUNC = { xs: [-2, -1, 0, 1, -2], ys: [3, 1, 0, 2, 5] };       // x = −2 gives 3 and 5
  var ISFUNC = { xs: [-3, -1, 0, 2, 4], ys: [4, 4, 1, 1, 7] };          // every x gives one y (same y twice is fine)

  /* frames shared by the widget and every picture of the lesson */
  var PLANE_RECT = { x: 18, y: 26, w: 364, h: 200 };
  var CHART_RECT = { x: 76, y: 56, w: 312, h: 144 };   // lề trái đủ cho số '25 000' cỡ 18

  var GRAPHS = {
    sq: { id: 'sq', xs: [-2, -1, 0, 1, 2], rule: { vi: 'y = x² − 1', en: 'y = x² − 1' }, kind: 'formula',
      y: function (x) { return x * x - 1; } },
    inv: { id: 'inv', xs: [-8, -4, -2, 2, 4, 8], rule: { vi: 'y = 8/x', en: 'y = 8/x' }, kind: 'formula',
      y: function (x) { return x === 0 ? null : 8 / x; } },
    temp: { id: 'temp', xs: TEMP.xs, ys: TEMP.ys, rule: { vi: 'bảng nhiệt độ', en: 'the temperature table' }, kind: 'table',
      y: function (x) { var i = TEMP.xs.indexOf(x); return i < 0 ? null : TEMP.ys[i]; } },
    sales: { id: 'sales', xs: [1, 2, 3, 4, 5], ys: SALES.values, rule: { vi: 'biểu đồ bán ô tô', en: 'the car-sales chart' }, kind: 'table',
      y: function (x) { var i = [1, 2, 3, 4, 5].indexOf(x); return i < 0 ? null : SALES.values[i]; } }
  };
  /** the x asked in table mode: outside the shown table for a formula (the rule must be used),
   *  one of the shown columns for a table-given function (the child must read row by row). */
  var ASK_X = { sq: 3, inv: 16, temp: 10, sales: 3 };

  /* ============================ PURE MODEL ============================ */
  var model = {
    SPEED: SPEED, DRIVE: DRIVE, TEMP: TEMP, SALES: SALES, NOTAFUNC: NOTAFUNC, ISFUNC: ISFUNC,
    GRAPHS: GRAPHS, GRAPH_IDS: ['sq', 'inv', 'temp', 'sales'], ASK_X: ASK_X, PLANE_GIDS: ['sq', 'inv'],
    PLANE_RECT: PLANE_RECT, CHART_RECT: CHART_RECT,
    PLANE: { xmin: -9, xmax: 9, ymin: -5, ymax: 5 },
    COLORS: { ink: INK, blue: BLUE, dblue: DBLUE, orange: ORANGE, dorange: DORANGE, green: GREEN, dgreen: DGREEN, muted: MUTED, red: RED, purple: PURPLE, teal: TEAL },
    fmt: fmt, pair: pair, line: ln, label: L, plate: plate, t: T, twoLineLabels: twoLineLabels,

    /* ---------- functions ---------- */
    /** the value f(x); null when x has no value (outside the table, or x = 0 for y = 8/x) */
    f: function (gid, x) {
      var g = GRAPHS[gid];
      if (!g || x == null) return null;
      if (g.kind === 'formula') return g.y(x);
      var i = g.xs.indexOf(x);
      return i < 0 ? null : g.ys[i];
    },
    /** every column of the table of values of gid: [{ x, y }] in the order the table lists them */
    rowsOf: function (gid) {
      var g = GRAPHS[gid];
      return (g ? g.xs : []).map(function (x) { return { x: x, y: model.f(gid, x) }; });
    },
    /** does the point (x; y) belong to the graph of gid? true only when y is THE value of f at x */
    onGraph: function (gid, x, y) {
      var fy = model.f(gid, x);
      return fy != null && y != null && near(fy, y);
    },
    /** 'I' | 'II' | 'III' | 'IV' | 'axis-x' (tung độ 0) | 'axis-y' (hoành độ 0) | 'origin' */
    quadrant: function (x, y) {
      if (x === 0 && y === 0) return 'origin';
      if (y === 0) return 'axis-x';
      if (x === 0) return 'axis-y';
      if (x > 0 && y > 0) return 'I';
      if (x < 0 && y > 0) return 'II';
      if (x < 0 && y < 0) return 'III';
      return 'IV';
    },
    QUADRANT_LABEL: {
      I: { vi: 'góc phần tư thứ I', en: 'quadrant I' }, II: { vi: 'góc phần tư thứ II', en: 'quadrant II' },
      III: { vi: 'góc phần tư thứ III', en: 'quadrant III' }, IV: { vi: 'góc phần tư thứ IV', en: 'quadrant IV' },
      'axis-x': { vi: 'nằm trên trục hoành Ox', en: 'on the horizontal axis Ox' },
      'axis-y': { vi: 'nằm trên trục tung Oy', en: 'on the vertical axis Oy' },
      origin: { vi: 'trùng với gốc toạ độ O', en: 'is the origin O' }
    },
    /** table mode: { x, y, kind: 'predict'|'read', options } — options[0] is the value of f at x,
     *  the rest are the numbers a child actually writes by mistake. The widget rotates them for display. */
    predict: function (gid, x) {
      var g = GRAPHS[gid];
      x = x == null ? ASK_X[gid] : x;
      var y = model.f(gid, x), out = [];
      function add(v) { if (v != null && isFinite(v) && out.every(function (o) { return !near(o, v); })) out.push(v); }
      add(y);                                       // the right one
      add(x);                                       // writing the x value into the y row
      add(model.f(gid, g.xs[0]));                   // copying the first column
      add(g.kind === 'table' ? model.f(gid, g.xs[g.xs.length - 1]) : null);   // copying the last column
      add(y == null ? null : y + 1);
      add(y == null ? null : y - 1);
      add(y == null ? null : y + 2);
      add(y == null ? null : -y);
      return { x: x, y: y, kind: g.kind === 'table' ? 'read' : 'predict', options: out.slice(0, 4), right: 0 };
    },

    /* ---------- geometry (all computed, never eyeballed) ---------- */
    /** equal unit u on both axes, the frame centred in rect: { u, ox, oy, X(x), Y(y) } */
    frame: function (xmin, xmax, ymin, ymax, rect) {
      var u = Math.min(rect.w / (xmax - xmin), rect.h / (ymax - ymin));
      var ox = rect.x + (rect.w - (xmax - xmin) * u) / 2 - xmin * u;
      var oy = rect.y + (rect.h - (ymax - ymin) * u) / 2 + ymax * u;
      return { u: u, ox: ox, oy: oy, xmin: xmin, xmax: xmax, ymin: ymin, ymax: ymax, rect: rect,
        X: function (x) { return r1(ox + x * u); }, Y: function (y) { return r1(oy - y * u); } };
    },
    planeFrame: function (opts) {
      opts = opts || {};
      var p = model.PLANE;
      return model.frame(p.xmin, p.xmax, p.ymin, p.ymax, opts.rect || PLANE_RECT);
    },
    /** value chart: one vertical scale sy (px per unit) from vmin to vmax, n equal columns */
    chartFrame: function (vmin, vmax, n, rect) {
      rect = rect || CHART_RECT;
      var sy = rect.h / (vmax - vmin), sx = rect.w / n, y0 = rect.y + rect.h;
      return { sy: sy, sx: sx, y0: y0, rect: rect, vmin: vmin, vmax: vmax, n: n,
        cx: function (i) { return r1(rect.x + sx * (i + 0.5)); },
        cy: function (v) { return r1(y0 - (v - vmin) * sy); } };
    },
    /** snap a pointer position (viewBox units) to the nearest lattice point inside the plane */
    snap: function (px, py, opts) {
      opts = opts || {};
      var f = opts.frame || model.planeFrame(opts), p = model.PLANE, step = opts.step || 1;
      var x = Math.round((px - f.ox) / (f.u * step)) * step;
      var y = Math.round((f.oy - py) / (f.u * step)) * step;
      return { x: Math.max(p.xmin, Math.min(p.xmax, x)), y: Math.max(p.ymin, Math.min(p.ymax, y)) };
    },

    /* ---------- pictures ---------- */
    /** the plane Oxy with grid, axes and tick numbers; opts.graph = gid whose points are shown, opts.pts = extra points */
    plane: function (opts) {
      opts = opts || {};
      var p = model.PLANE, f = opts.frame || model.planeFrame(opts), s = '', i;
      if (opts.grid !== false) {
        for (i = p.xmin; i <= p.xmax; i++) if (i !== 0) s += ln(f.X(i), f.Y(p.ymin), f.X(i), f.Y(p.ymax), '#dbeafe', 1.2);
        for (i = p.ymin; i <= p.ymax; i++) if (i !== 0) s += ln(f.X(p.xmin), f.Y(i), f.X(p.xmax), f.Y(i), '#dbeafe', 1.2);
      }
      s += ln(f.X(p.xmin), f.oy, f.X(p.xmax) + 10, f.oy, INK, 2.5);
      s += ln(f.ox, f.Y(p.ymin) + 10, f.ox, f.Y(p.ymax), INK, 2.5);
      s += '<path d="M' + r1(f.X(p.xmax) + 10) + ',' + f.oy + ' l-11,-5 l0,10 z" fill="' + INK + '"/>';
      s += '<path d="M' + r1(f.ox) + ',' + r1(f.Y(p.ymax)) + ' l-5,11 l10,0 z" fill="' + INK + '"/>';
      s += L(f.X(p.xmax) + 6, f.oy - 9, 'x', INK, 18) + L(f.ox - 15, f.Y(p.ymax) - 6, 'y', INK, 18);
      for (i = p.xmin; i <= p.xmax; i++) {
        if (i === 0 || (opts.skipX || []).indexOf(i) >= 0 || i % (opts.tickEvery || 1)) continue;
        s += L(f.X(i), f.oy + 20, fmt(i), MUTED, FS);
      }
      for (i = p.ymin; i <= p.ymax; i++) {
        if (i === 0 || (opts.skipY || []).indexOf(i) >= 0 || i % (opts.tickEvery || 1)) continue;
        s += L(f.ox - 8, f.Y(i) + 6, fmt(i), MUTED, FS, 'end');
      }
      (opts.guides || []).forEach(function (g) {
        s += ln(f.X(g.x), f.Y(g.y), f.ox, f.Y(g.y), g.color || RED, 2, '6 5') + ln(f.X(g.x), f.Y(g.y), f.X(g.x), f.oy, g.color || RED, 2, '6 5');
      });
      (opts.texts || []).forEach(function (q) {
        s += L(f.X(q.x) + (q.dx || 0), f.Y(q.y) + (q.dy || 0), q.text, q.color || INK, q.size || FS);
      });
      var dots = [];
      if (opts.graph) {
        model.rowsOf(opts.graph).forEach(function (r) {
          if (r.y == null || r.y < p.ymin || r.y > p.ymax) return;
          dots.push({ x: r.x, y: r.y, cx: f.X(r.x), cy: f.Y(r.y), role: 'graph' });
        });
      }
      (opts.pts || []).forEach(function (q) {
        dots.push({ x: q.x, y: q.y, cx: f.X(q.x), cy: f.Y(q.y), label: q.label, color: q.color || BLUE, role: 'pt' });
      });
      dots.forEach(function (d) {
        var c = d.color || (d.role === 'graph' ? TEAL : BLUE);
        s += '<circle class="pt" data-x="' + d.x + '" data-y="' + d.y + '" cx="' + d.cx + '" cy="' + d.cy + '" r="' + (d.role === 'graph' ? 5 : 6.5) +
          '" fill="' + c + '" stroke="#f8fafc" stroke-width="2"/>';
        /* the name goes on the roomier side so it never lands on the tick numbers of the other axis */
        if (d.label) s += d.cx >= f.ox ? L(d.cx + 11, d.cy - 8, d.label, c, FS, 'start') : L(d.cx - 11, d.cy - 8, d.label, c, FS, 'end');
      });
      s += L(f.ox - 9, f.oy + 20, 'O', INK, FS, 'end');   // vẽ sau điểm và đường: viền nền giữ chữ O không bị cắt
      if (opts.foot) s += caption(opts.foot, (opts.h || 272) - 30 - (capCount(opts.foot) - 1) * LH, { fill: INK }).s;
      return { f: f, dots: dots, svg: s };
    },
    planeSvg: function (opts) {
      opts = opts || {};
      var h = opts.h || (PLANE_RECT.y + PLANE_RECT.h + (opts.foot ? 58 + (capCount(opts.foot) - 1) * LH : 16));   // 58: chữ chú thích cỡ 18 không chạm đầu trục tung
      opts.h = h;
      var pl = model.plane(opts);
      return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg">' + plate(400, h) + pl.svg + '</svg>';
    },
    /** line chart (biểu đồ đoạn thẳng) from a list of values; every dot sits at value × sy */
    chart: function (opts) {
      var data = opts.data, vmin = opts.vmin == null ? 0 : opts.vmin;
      var c = model.chartFrame(vmin, opts.vmax, data.values.length, opts.rect || CHART_RECT);
      var two = twoLineLabels(data.labels, c.sx);
      var lay = chartLayout(c, two, opts.foot, opts.h);
      var s = '', i, v;
      for (v = vmin; v <= opts.vmax + 1e-9; v += opts.step) {
        s += ln(c.rect.x - 6, c.cy(v), c.rect.x + c.rect.w, c.cy(v), near(v, vmin) ? INK : '#cbd5e1', near(v, vmin) ? 2.5 : 1.5);
        s += L(c.rect.x - 10, c.cy(v) + 6, fmt(v), MUTED, FS, 'end');
      }
      s += ln(c.rect.x, c.y0, c.rect.x, c.rect.y - 10, INK, 2.5);
      var pts = data.values.map(function (val, k) { return { v: val, i: k, cx: c.cx(k), cy: c.cy(val) }; });
      s += '<polyline class="chartline" fill="none" stroke="' + (opts.color || ORANGE) + '" stroke-width="3.5" stroke-linejoin="round" points="' +
        pts.map(function (p) { return p.cx + ',' + p.cy; }).join(' ') + '"/>';
      pts.forEach(function (p) {
        s += '<circle class="dot" data-i="' + p.i + '" data-v="' + p.v + '" cx="' + p.cx + '" cy="' + p.cy + '" r="5.5" fill="' + (opts.color || ORANGE) + '" stroke="#fff" stroke-width="2"/>';
        /* điểm thấp hơn cả hai điểm kề: hai đoạn đều đi lên từ nó, nên số đặt dưới chấm mới không chạm đường */
        var dip = p.i > 0 && p.i < pts.length - 1 && p.v < pts[p.i - 1].v && p.v < pts[p.i + 1].v;
        if (opts.showValues !== false) s += L(p.cx, dip ? p.cy + 24 : p.cy - 10, fmt(p.v), opts.colorText || DORANGE, FS);
        if (data.labels[p.i]) s += xLabel(p.cx, lay.lblY, data.labels[p.i], two);
      });
      if (opts.corner) s += T(c.rect.x - 44, c.rect.y - 34, opts.corner.vi, opts.corner.en, { size: FS, weight: 800, fill: MUTED, anchor: 'start' });
      if (opts.mark != null) {
        var m = pts[opts.mark];
        s += '<circle class="mark" data-i="' + opts.mark + '" cx="' + m.cx + '" cy="' + m.cy + '" r="10" fill="none" stroke="' + RED + '" stroke-width="3"/>';
      }
      if (opts.foot) s += caption(opts.foot, lay.footY, { fill: INK }).s;
      return { c: c, pts: pts, svg: s };
    },
    chartSvg: function (opts) {
      opts = opts || {};
      var c = model.chartFrame(opts.vmin == null ? 0 : opts.vmin, opts.vmax, opts.data.values.length, opts.rect || CHART_RECT);
      var lay = chartLayout(c, twoLineLabels(opts.data.labels, c.sx), opts.foot, opts.h);
      opts.h = lay.h;
      var ch = model.chart(opts);
      return '<svg viewBox="0 0 400 ' + lay.h + '" xmlns="http://www.w3.org/2000/svg">' + plate(400, lay.h) + ch.svg + '</svg>';
    },
    /** value table. rows: [{ head: Bi|string, cells: [...], color, fill }]; each cell carries data-r/data-c */
    table: function (opts) {
      var x0 = opts.x0 == null ? 14 : opts.x0, y0 = opts.y0 == null ? 20 : opts.y0;
      var lw = opts.lw == null ? 92 : opts.lw, rh = opts.rh == null ? 48 : opts.rh;   // 48: ô đầu hàng hai dòng (Việt 18 + Anh 14) không sát mép
      var n = opts.rows[0].cells.length, cw = opts.cw == null ? Math.floor((386 - x0 - lw) / n) : opts.cw;
      var W = lw + n * cw, s = '', cx = [], r, i;
      for (i = 0; i < n; i++) cx.push(x0 + lw + cw * i + cw / 2);
      opts.rows.forEach(function (row, ri) {
        var y = y0 + ri * rh, head = row.head;
        s += '<rect x="' + x0 + '" y="' + y + '" width="' + W + '" height="' + rh + '" fill="' + (row.fill || '#ffffff') + '"/>';
        s += '<rect x="' + x0 + '" y="' + y + '" width="' + lw + '" height="' + rh + '" fill="' + (row.headFill || '#f1f5f9') + '"/>';
        if (head && typeof head === 'object' && head.en && head.en !== head.vi) s += T(x0 + lw / 2, y + rh / 2 - 3, head.vi, head.en, { size: FS, weight: 800, fill: row.headColor || INK });
        else s += L(x0 + lw / 2, y + rh / 2 + 6, ((head && head.vi) || head || ''), row.headColor || INK, FS);
        row.cells.forEach(function (val, ci) {
          s += '<text class="cell" data-r="' + ri + '" data-c="' + ci + '" x="' + r1(cx[ci]) + '" y="' + r1(y + rh / 2 + 6) +
            '" text-anchor="middle" font-size="18" font-weight="800" fill="' + (row.color || INK) + '">' + val + '</text>';
        });
      });
      for (r = 1; r < opts.rows.length; r++) s += ln(x0, y0 + r * rh, x0 + W, y0 + r * rh, MUTED, 1.8);
      for (i = 1; i < n; i++) s += ln(x0 + lw + cw * i, y0, x0 + lw + cw * i, y0 + opts.rows.length * rh, MUTED, 1.8);
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + opts.rows.length * rh + '" fill="none" stroke="' + INK + '" stroke-width="2.5" rx="6"/>';
      return { s: s, cx: cx, top: y0, bottom: y0 + opts.rows.length * rh, cw: cw, lw: lw, x0: x0, W: W };
    },
    tableSvg: function (opts) {
      var t = model.table(opts), n = opts.foot ? capCount(opts.foot) : 1;
      var h = opts.h || (t.bottom + (opts.foot ? 46 : 16) + (n - 1) * LH);
      var s = t.s;
      if (opts.extra) s += opts.extra;
      if (opts.foot) s += caption(opts.foot, h - 26 - (n - 1) * LH, { fill: INK }).s;
      return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg">' + plate(400, h) + s + '</svg>';
    }
  };

  /* ============================ WIDGET ============================ */
  function pointLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { mode: 'plane', gid: 'sq', x: 2, y: 3, answered: null, order: [0, 1, 2, 3], placed: {}, on: {}, off: {}, hits: 0 };
    var W = 400, H = 252;
    KL.ui.addStyle('m8-functions-graphs', '.m8f-wrap .wk-btn{min-height:44px;min-width:52px}' +
      '.m8f-row{display:flex;flex-wrap:wrap;gap:.5rem .8rem;margin-top:.5rem;align-items:center;justify-content:center}' +
      '.m8f-table{border-collapse:collapse;margin:.4rem auto 0;font-weight:800;font-variant-numeric:tabular-nums}' +
      '.m8f-table td,.m8f-table th{border:2px solid var(--line,#cbd5e1);padding:.25rem .5rem;text-align:center;min-width:2.6rem}' +
      '.m8f-table th{background:var(--soft,#f1f5f9);font-size:.85rem;text-align:left}' +
      '.m8f-table td.m8f-ask{background:#fef3c7;color:#b45309}' +
      '.m8f-table tr.m8f-q td{background:#dcfce7;color:#15803d}' +
      '.m8f-wrap .wk-btn.ok{border-color:var(--green,#16a34a)}' +
      '.m8f-wrap [hidden]{display:none}');

    var wrap = h('div.m8f-wrap');
    host.appendChild(wrap);
    function lang() { return ctx.lang ? ctx.lang() : 'vi'; }
    function f(v) { return model.fmt(v, lang()); }
    function ruleText() { var r = GRAPHS[st.gid].rule; return lang() === 'en' ? r.en : r.vi; }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }
    function readout(items) { KL.ui.clear(out); items.forEach(function (v) { out.appendChild(bi(v, 'span', 'wk-value')); }); }

    function seg(label, optsOf, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        optsOf().forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { if (get() === o.value) return; set(o.value); render(); } }, bi(o.label)));
        });
      }
      draw();
      var node = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      node.redraw = draw;
      return node;
    }

    var svg = S.create(W, H, { alt: { vi: 'Mặt phẳng toạ độ Oxy có lưới ô vuông, hai trục và một điểm M kéo được', en: 'The coordinate plane Oxy with a square grid, two axes and a draggable point M' } });
    var layer = el('g');
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, rx: 14, fill: '#f8fafc' }));
    svg.appendChild(layer);
    var handle = el('circle', { r: 11, fill: 'none', stroke: RED, 'stroke-width': 3 });
    layer.appendChild(handle);

    var modeSeg = seg({ vi: 'Chế độ', en: 'Mode' }, function () { return [
      { value: 'plane', label: { vi: 'Đặt điểm', en: 'Place a point' } },
      { value: 'table', label: { vi: 'Bảng', en: 'Table' } }
    ]; }, function () { return st.mode; }, function (v) { st.mode = v; pickGraph(v); }, 'mode');
    var gSeg = seg({ vi: 'Hàm số', en: 'Function' }, function () {
      return (st.mode === 'plane' ? model.PLANE_GIDS : model.GRAPH_IDS).map(function (id) { return { value: id, label: GRAPHS[id].rule }; });
    }, function () { return st.gid; }, function (v) { st.gid = v; st.answered = null; rotate(); }, 'graph');
    /** the plane only draws graphs whose points fit on it, so switching mode may change the function */
    function pickGraph(mode) {
      if (mode === 'plane' && model.PLANE_GIDS.indexOf(st.gid) < 0) st.gid = model.PLANE_GIDS[0];
      st.answered = null;
      rotate();
    }

    var tableBox = h('div', { 'data-role': 'table' });
    var optRow = h('div.m8f-row', { 'data-role': 'options' });
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var nextBtn = h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'next',
      onclick: function () { st.answered = null; rotate(); render(); } }, bi({ vi: 'Câu khác', en: 'Another one' }))]);
    wrap.appendChild(h('div.wk-controls', null, [modeSeg]));
    wrap.appendChild(h('div.wk-controls', null, [gSeg]));
    wrap.appendChild(svg);
    wrap.appendChild(tableBox);
    wrap.appendChild(optRow);
    wrap.appendChild(nextBtn);
    wrap.appendChild(out);
    wrap.appendChild(msg);

    S.drag(svg, handle, {
      move: function (p) { place(p.x, p.y); },
      key: function (dx, dy) { moveBy(dx, -dy); }
    });
    svg.addEventListener('pointerdown', function (e) {
      if (st.mode !== 'plane') return;
      var p = S.point(svg, e);
      place(p.x, p.y);
    });

    /** move M to a lattice point (pixels) or by whole units (arrow keys) */
    function setPoint(q) {
      if (q.x === st.x && q.y === st.y) return;
      st.x = q.x; st.y = q.y;
      st.placed[q.x + ',' + q.y] = true;
      if (Object.keys(st.placed).length >= 3) ctx.done('place');
      if (model.onGraph(st.gid, q.x, q.y)) {
        st.on[q.x + ',' + q.y] = true;
        if (Object.keys(st.on).length >= 2) ctx.done('on');
      } else if (model.f(st.gid, q.x) != null) {
        st.off[q.x + ',' + q.y] = true;
        ctx.done('same-x');
      }
      render();
    }
    function place(px, py) { setPoint(model.snap(px, py)); }
    function moveBy(dx, dy) {
      var p = model.PLANE;
      setPoint({ x: Math.max(p.xmin, Math.min(p.xmax, st.x + dx)), y: Math.max(p.ymin, Math.min(p.ymax, st.y + dy)) });
    }

    function drawPlane() {
      var fr = model.planeFrame();
      layer.innerHTML = model.plane({ graph: st.gid, frame: fr, tickEvery: 2 }).svg;
      layer.appendChild(handle);
      handle.setAttribute('cx', fr.X(st.x));
      handle.setAttribute('cy', fr.Y(st.y));
      var fy = model.f(st.gid, st.x), on = model.onGraph(st.gid, st.x, st.y);
      var q = model.QUADRANT_LABEL[model.quadrant(st.x, st.y)];
      var pv = model.pair(st.x, st.y, lang());
      readout([
        { vi: 'M' + pv, en: 'M' + pv },
        { vi: q.vi, en: q.en }
      ]);
      say(fy == null
        ? { vi: 'Với hoành độ ' + f(st.x) + ', ' + ruleText() + ' không có giá trị tương ứng, nên không điểm nào của đồ thị nằm ở cột này.',
          en: 'At the x-coordinate ' + f(st.x) + ', ' + ruleText() + ' has no matching value, so no point of the graph stands in this column.' }
        : on
          ? { vi: 'Điểm M' + pv + ' thuộc đồ thị ' + ruleText() + ', vì tung độ đúng bằng giá trị ' + f(fy) + '.',
            en: 'The point M' + pv + ' lies on the graph of ' + ruleText() + ': its y-coordinate is exactly the value ' + f(fy) + '.' }
          : { vi: 'Điểm M' + pv + ' không thuộc đồ thị ' + ruleText() + '. Cùng hoành độ ' + f(st.x) + ', đồ thị cho tung độ ' + f(fy) + '.',
            en: 'The point M' + pv + ' is not on the graph of ' + ruleText() + '. At the same x-coordinate ' + f(st.x) + ', the graph gives ' + f(fy) + '.' });
    }

    var TEMP_HEADS = [{ vi: 't (giờ)', en: 't (hours)' }, { vi: 'T (°C)', en: 'T (°C)' }];
    var SALES_HEADS = [{ vi: 'x (tháng)', en: 'x (month)' }, { vi: 'y (chiếc ô tô)', en: 'y (cars)' }];
    function drawTable() {
      var rows = model.rowsOf(st.gid), p = model.predict(st.gid);
      var ask = p.kind === 'read';
      var heads = st.gid === 'temp' ? TEMP_HEADS : st.gid === 'sales' ? SALES_HEADS : [{ vi: 'x', en: 'x' }, { vi: 'y = f(x)', en: 'y = f(x)' }];
      layer.innerHTML = '';
      KL.ui.clear(tableBox);
      var t = h('table.m8f-table');
      function addRow(head, vals, cls, hot) {
        var tr = h('tr' + (cls ? '.' + cls : ''));
        tr.appendChild(h('th', { scope: 'row' }, bi(head)));
        vals.forEach(function (v, i) { tr.appendChild(h('td' + (hot && i === hot ? '.m8f-ask' : ''), null, v)); });
        t.appendChild(tr);
      }
      var col = ask ? GRAPHS[st.gid].xs.indexOf(p.x) : null;
      addRow(heads[0], rows.map(function (r) { return f(r.x); }), null, col);
      addRow(heads[1], rows.map(function (r) { return f(r.y); }), null, col);
      if (!ask) {
        addRow({ vi: 'x = ' + f(p.x), en: 'x = ' + f(p.x) }, ['?'], 'm8f-q');
      }
      tableBox.appendChild(t);

      KL.ui.clear(optRow);
      st.order.forEach(function (k) {
        var v = p.options[k];
        if (v == null) return;
        var cls = '.wk-btn' + (st.answered != null && near(v, p.y) ? '.ok' : '');
        optRow.appendChild(h('button' + cls, { type: 'button', 'data-value': String(v), disabled: st.answered != null ? true : null,
          onclick: function () {
            st.answered = v;
            if (near(v, p.y)) { st.hits++; if (st.hits >= 2) ctx.done('predict'); }
            render();
          } }, f(v)));
      });
      nextBtn.hidden = st.answered == null;
      readout([{ vi: 'Đúng: ' + st.hits + '/2', en: 'Right: ' + st.hits + '/2' }]);
      say(st.answered == null
        ? ask
          ? { vi: 'Đây là ' + ruleText() + '. Đọc theo hàng: cột tô đỏ có x = ' + f(p.x) + ', vậy y bằng bao nhiêu?',
            en: 'This is ' + ruleText() + '. Read row by row: the red column has x = ' + f(p.x) + ', so what is y?' }
          : { vi: 'Đây là ' + ruleText() + '. x = ' + f(p.x) + ' không có trong bảng, hãy dùng quy tắc để tính y.',
            en: 'This is ' + ruleText() + '. x = ' + f(p.x) + ' is not in the table, so use the rule to compute y.' }
        : near(st.answered, p.y)
          ? { vi: 'Đúng. Với x = ' + f(p.x) + ', ' + ruleText() + ' chỉ cho đúng một giá trị y = ' + f(p.y) + '.',
            en: 'Right. At x = ' + f(p.x) + ', ' + ruleText() + ' gives exactly one value: y = ' + f(p.y) + '.' }
          : { vi: 'Chưa đúng: con lấy số ở cột khác hoặc chép nhầm dòng x. Với x = ' + f(p.x) + ', ' + ruleText() + ' cho y = ' + f(p.y) + '.',
            en: 'Not right: that number came from another column or from the x row. At x = ' + f(p.x) + ', ' + ruleText() + ' gives y = ' + f(p.y) + '.' });
    }

    /** the answer buttons move so the right one is not always first */
    function rotate() {
      var k = (model.GRAPH_IDS.indexOf(st.gid) + st.hits + 1) % 4;
      st.order = [0, 1, 2, 3].map(function (i) { return (i + k) % 4; });
    }
    function render() {
      modeSeg.redraw(); gSeg.redraw();
      svg.style.display = st.mode === 'plane' ? '' : 'none';
      tableBox.hidden = st.mode !== 'table';
      optRow.hidden = st.mode !== 'table';
      if (st.mode === 'plane') drawPlane();
      else { if (st.answered == null) rotate(); drawTable(); }
    }
    if (ctx.onLang) ctx.onLang(render);
    render();
    return { destroy: function () {} };
  }
  pointLab.model = model;

  KL.registerWidget('m8-functions-graphs/point-lab', pointLab);
})(typeof window !== 'undefined' ? window : globalThis);
