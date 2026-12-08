/* m7-data-problems widgets (Toán 7, Chương V, phần nhận xét và giải quyết vấn đề từ biểu đồ; CẦN KIỂM SGK: tên bài cụ thể).
 * "data-check" = one bench in two tabs:
 *   1. Chỉnh trục biểu đồ: one data set (98 and 100 million), a slider moves where the vertical axis starts (0 … 96);
 *      the bars are redrawn to scale and a readout says how many times taller the T2 bar LOOKS: (100 − s) : (98 − s).
 *   2. Soi lỗi số liệu: tap the impossible count in a table (−10 book loans), then adjust one slice of a pie chart
 *      (35% + 30% + 25% + 20% = 110%) until the slices add up to exactly 100%.
 * Pure model: KL.widgets['m7-data-problems/data-check'].model (no DOM). lesson.js draws every chart WITH THE SAME MODEL,
 * so a bar is (value − axis start) × unit tall and a sector spans pct × 3,6° (or pct : total × 360° for a chart that
 * was drawn from wrong data, see pieSvg mode 'scaled'). tests/m7-data-problems.test.js measures them from the SVG.
 * All data are self-written (Gemini draft, checked by Claude); nothing is copied from SGK or from IM / OpenSciEd.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', LINE = '#94a3b8', GRID = '#e2e8f0', PAPER = '#f8fafc', RED = '#dc2626', GREEN = '#15803d';
  var MINUS = '−';
  var COLORS = ['#2563eb', '#16a34a', '#ea580c', '#7c3aed', '#0d9488'];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function r2(v) { return Math.round(v * 100) / 100; }
  /** 7.8 -> "7,8" (vi) / "7.8" (en); minus as the real sign. */
  function num(v, lang) {
    if (v === null || v === undefined || !isFinite(v)) return '—';
    v = r2(v);
    var neg = v < 0, s = String(Math.abs(v)), dot = s.indexOf('.');
    var int = dot < 0 ? s : s.slice(0, dot), frac = dot < 0 ? '' : s.slice(dot + 1);
    int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (neg ? MINUS : '') + int + (frac ? (lang === 'en' ? '.' : ',') + frac : '');
  }
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------------------------------------------------------------- data (all self-written) */
  var DATA = {
    revenue: { title: q('Doanh thu (triệu đồng)', 'Revenue (million dong)'), labels: ['T1', 'T2'], values: [98, 100], start: 96 },
    loans: { title: q('Lượt mượn sách', 'Book loans'), days: [q('Thứ Hai', 'Monday'), q('Thứ Ba', 'Tuesday'), q('Thứ Tư', 'Wednesday'), q('Thứ Năm', 'Thursday')],
      values: [45, 52, -10, 48] },
    hobbies: { title: q('Sở thích của học sinh', 'Student hobbies'), labels: [q('Đọc sách', 'Reading'), q('Thể thao', 'Sports'), q('Âm nhạc', 'Music'), q('Vẽ', 'Art')],
      pcts: [35, 30, 25, 20] }
  };
  var AXIS = { min: 0, max: 96, step: 4 };
  var PCT = { min: 5, max: 60, step: 5 };

  /* ---------------------------------------------------------------- numbers (pure) */
  function sum(list) { return list.reduce(function (a, b) { return a + b; }, 0); }
  /** How many times taller bar b LOOKS than bar a when the axis starts at `start`: (b − start) : (a − start). */
  function looks(a, b, start) { return (a - start) === 0 ? null : (b - start) / (a - start); }
  /** A count (people, loans, books) is invalid when it is negative or not a whole number. */
  function badCounts(values) { return values.map(function (v, i) { return (v < 0 || Math.round(v) !== v) ? i : -1; }).filter(function (i) { return i >= 0; }); }
  /** Share of a total: pct % of n (whole result in this lesson's data). */
  function share(n, pct) { return r2(n * pct / 100); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  /* ---------------------------------------------------------------- chart geometry (pure) */
  /** Plot box for a bar or line chart. The axis runs from `from` to `to`; unit = pixels per 1 data unit. */
  function frame(o) {
    var g = { w: o.w || 400, h: o.h || 290, x0: o.left || 84, x1: (o.w || 400) - (o.right || 28), y0: o.top || 104, base: o.base || 214,
      from: o.from || 0, to: o.to, ticks: [] };
    g.unit = (g.base - g.y0) / (g.to - g.from);
    (o.ticks || [g.from, g.to]).forEach(function (v) { g.ticks.push({ v: v, y: r2(g.base - (v - g.from) * g.unit) }); });
    return g;
  }
  /** Bars stand on the axis start: height = (value − from) × unit. */
  function barRects(values, g) {
    var n = values.length, pitch = (g.x1 - g.x0) / n, bw = Math.min(70, pitch * 0.5);
    return values.map(function (v, i) {
      var hgt = (v - g.from) * g.unit;
      return { i: i, v: v, x: r2(g.x0 + i * pitch + (pitch - bw) / 2), y: r2(g.base - hgt), w: r2(bw), h: r2(hgt), cx: r2(g.x0 + i * pitch + pitch / 2) };
    });
  }
  function linePoints(values, g) {
    var n = values.length, pitch = (g.x1 - g.x0) / n;
    return values.map(function (v, i) { return { i: i, v: v, x: r2(g.x0 + pitch * (i + 0.5)), y: r2(g.base - (v - g.from) * g.unit) }; });
  }
  /** Point on a circle, degrees clockwise from 12 o'clock. */
  function pol(cx, cy, rad, deg) { var a = (deg - 90) * Math.PI / 180; return { x: r2(cx + rad * Math.cos(a)), y: r2(cy + rad * Math.sin(a)) }; }
  function sectorPath(cx, cy, r, from, to) {
    if (to - from >= 359.99) return 'M' + cx + ',' + r2(cy - r) + ' A' + r + ',' + r + ' 0 1 1 ' + r2(cx - 0.01) + ',' + r2(cy - r) + ' Z';
    var p0 = pol(cx, cy, r, from), p1 = pol(cx, cy, r, to);
    return 'M' + cx + ',' + cy + ' L' + p0.x + ',' + p0.y + ' A' + r + ',' + r + ' 0 ' + (to - from > 180 ? 1 : 0) + ' 1 ' + p1.x + ',' + p1.y + ' Z';
  }
  /** Sectors from 12 o'clock. mode 'true': each spans pct × 3,6° (a 110% chart runs past the start: `over` is that part);
   *  mode 'scaled': pct : total × 360° (how a drawing program would draw wrong data, so the picture gives no answer away). */
  function slices(pcts, mode) {
    var total = sum(pcts), at = 0;
    var list = pcts.map(function (p, i) {
      var deg = mode === 'scaled' ? p / total * 360 : p * 3.6, from = at;
      at += deg;
      return { i: i, pct: p, deg: r2(deg), from: r2(from), to: r2(at) };
    });
    return { list: list, total: total, over: mode === 'scaled' ? 0 : r2(Math.max(0, at - 360)), gap: mode === 'scaled' ? 0 : r2(Math.max(0, 360 - at)) };
  }

  /* ---------------------------------------------------------------- drawing */
  /** Bilingual label: Vietnamese line, English a bit smaller right below (only when the two differ). */
  function T(x, y, vi, en, o) {
    o = o || {};
    var size = o.size || 20, a = ' x="' + r2(x) + '" text-anchor="' + (o.anchor || 'middle') + '" y="' + r2(y) +
      '" font-size="' + size + '" font-weight="' + (o.weight || 800) + '" fill="' + (o.fill || INK) + '"';
    if (en === undefined || en === null || en === vi) return '<text' + a + '>' + esc(vi) + '</text>';
    return '<g class="bi-svg"><text class="vi"' + a + '>' + esc(vi) + '</text><text class="en"' + a.replace('font-size="' + size + '"', 'font-size="' + Math.max(16, Math.round(size * 0.8)) + '"').replace(' y="' + r2(y) + '"', ' y="' + r2(y + Math.round(size * 1.05)) + '"') + '>' + esc(en) + '</text></g>';
  }
  function open(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + PAPER + '"/>'; }
  function axes(g, o) {
    o = o || {};
    var s = '';
    g.ticks.forEach(function (t) {
      if (t.v !== g.from) s += '<path d="M' + g.x0 + ',' + t.y + ' H' + g.x1 + '" stroke="' + GRID + '" stroke-width="2"/>';
      var hot = o.zeroMark && t.v === 0;
      s += '<text class="tick" data-v="' + t.v + '" x="' + (g.x0 - 10) + '" text-anchor="end" y="' + r2(t.y + 7) + '" font-size="20" font-weight="' + (hot ? 900 : 700) + '" fill="' + (hot ? RED : MUTED) + '">' + num(t.v) + (o.suffix || '') + '</text>';
      if (hot) s += '<circle cx="' + (g.x0 - 20) + '" cy="' + t.y + '" r="16" fill="none" stroke="' + RED + '" stroke-width="3"/>';
    });
    s += '<path d="M' + g.x0 + ',' + r2(g.y0 - 14) + ' V' + g.base + ' H' + g.x1 + '" fill="none" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }
  /** Bar chart. o: { g, values, labels: [string | {vi,en}], title, top: [string] (label over each bar), colors, suffix } */
  function barSvg(o) {
    var g = o.g, bars = barRects(o.values, g);
    var s = open(g.w, g.h) + T(g.w / 2, 30, o.title.vi, o.title.en, { size: 20 }) + axes(g, { zeroMark: o.zeroMark, suffix: o.suffix });
    bars.forEach(function (b, i) {
      s += '<rect class="bar" data-v="' + b.v + '" data-from="' + g.from + '" x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="5" fill="' + ((o.colors || COLORS)[i % COLORS.length]) + '"/>';
      var top = o.top ? o.top[i] : num(b.v) + (o.suffix || ''), topEn = o.topEn ? o.topEn[i] : (o.top ? o.top[i] : num(b.v, 'en') + (o.suffix || ''));
      s += T(b.cx, b.y - (top === topEn ? 10 : 30), top, topEn, { size: 20 });
      var lab = o.labels[i];
      s += typeof lab === 'string' ? T(b.cx, g.base + 28, lab, lab, { size: 20, weight: 700 }) : T(b.cx, g.base + 28, lab.vi, lab.en, { size: 18, weight: 700 });
    });
    return s + '</svg>';
  }
  /** Line chart. o: { g, values, labels, title } */
  function lineSvg(o) {
    var g = o.g, pts = linePoints(o.values, g);
    var s = open(g.w, g.h) + T(g.w / 2, 30, o.title.vi, o.title.en, { size: 20 }) + axes(g);
    s += '<path class="poly" d="' + pts.map(function (p, i) { return (i ? 'L' : 'M') + p.x + ',' + p.y; }).join(' ') + '" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    pts.forEach(function (p, i) {
      s += '<circle class="pt" data-v="' + p.v + '" data-i="' + i + '" cx="' + p.x + '" cy="' + p.y + '" r="7" fill="#1d4ed8" stroke="#fff" stroke-width="3"/>';
      s += T(p.x, p.y - 16, num(p.v), num(p.v), { size: 18 });
      s += T(p.x, g.base + 28, o.labels[i], o.labels[i], { size: 18, weight: 700 });
    });
    return s + '</svg>';
  }
  /** Pie chart. o: { w, h, title, pcts, labels, mode: 'true'|'scaled', cx, cy, r, shown: [label text per slice], total: bool, legendX, legendY, gap } */
  function pieSvg(o) {
    var w = o.w || 400, h = o.h || 250, cx = o.cx || 104, cy = o.cy || 146, r = o.r || 82, sl = slices(o.pcts, o.mode);
    var s = open(w, h) + T(w / 2, 30, o.title.vi, o.title.en, { size: 20 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="2" stroke-dasharray="6 5"/>';
    sl.list.forEach(function (x) {
      var to = Math.min(x.to, 360);
      if (to <= x.from) return;
      s += '<path class="slice" data-pct="' + x.pct + '" data-deg="' + x.deg + '" data-from="' + x.from + '" d="' + sectorPath(cx, cy, r, x.from, to) + '" fill="' + COLORS[x.i % COLORS.length] + '" stroke="' + PAPER + '" stroke-width="3"/>';
    });
    if (sl.over > 0) {
      s += '<path class="over" data-deg="' + sl.over + '" d="' + sectorPath(cx, cy, r, 0, sl.over) + '" fill="' + RED + '" fill-opacity="0.55" stroke="' + RED + '" stroke-width="3"/>';
    }
    sl.list.forEach(function (x) {
      var mid = (x.from + Math.min(x.to, 360)) / 2, m = pol(cx, cy, r * 0.62, mid), lab = o.shown ? o.shown[x.i] : x.pct + '%';
      if (lab) s += T(m.x, m.y + 7, lab, lab, { size: 18, fill: '#ffffff' });
    });
    var lx = o.legendX || 206, ly = o.legendY || 76, gap = o.gap || 40;
    o.labels.forEach(function (lab, i) {
      var pl = o.shown ? o.shown[i] : o.pcts[i] + '%';
      s += '<rect x="' + lx + '" y="' + r2(ly + i * gap - 16) + '" width="18" height="18" rx="4" fill="' + COLORS[i % COLORS.length] + '"/>';
      s += T(lx + 26, ly + i * gap, lab.vi + ' ' + pl, lab.en + ' ' + pl, { size: 18, anchor: 'start', weight: 700 });
    });
    if (o.total) {
      var ok = sl.total === 100, ty = ly + o.labels.length * gap + 6;
      s += '<rect x="' + (lx - 6) + '" y="' + (ty - 24) + '" width="' + (w - lx - 6) + '" height="54" rx="8" fill="' + (ok ? '#dcfce7' : '#fee2e2') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="3"/>';
      var tv = 'Tổng ' + sl.total + '%' + (ok ? ' ✓' : ' ≠ 100%'), te = 'Total ' + sl.total + '%' + (ok ? ' ✓' : ' ≠ 100%');
      s += '<g class="total" data-total="' + sl.total + '">' + T((lx + w - 12) / 2, ty + 1, tv, te, { size: 18, weight: 900, fill: ok ? GREEN : RED }) + '</g>';
    }
    return s + '</svg>';
  }
  /** The loans table: rows day | count; o.bad marks the impossible row, o.lens draws a magnifier on it. */
  function tableSvg(o) {
    o = o || {};
    var L = DATA.loans, w = 400, rowH = 52, top = 62, h = top + rowH * L.values.length + 20, x0 = 70, x1 = 330, mid = 230;
    var s = open(w, h) + T(w / 2, 32, L.title.vi, L.title.en, { size: 20 });
    L.values.forEach(function (v, i) {
      var y = top + i * rowH, bad = o.bad && v < 0;
      s += '<rect class="row" data-v="' + v + '" x="' + x0 + '" y="' + y + '" width="' + (x1 - x0) + '" height="' + rowH + '" fill="' + (bad ? '#fee2e2' : '#ffffff') + '" stroke="' + LINE + '" stroke-width="2"/>';
      s += T(x0 + 14, y + 22, L.days[i].vi, L.days[i].en, { size: 20, anchor: 'start', weight: 700 });
      s += '<text x="' + (mid + 50) + '" text-anchor="middle" y="' + (y + 34) + '" font-size="22" font-weight="900" fill="' + (bad ? RED : INK) + '">' + num(v) + '</text>';
      if (bad && o.cross) s += '<path d="M' + (mid + 14) + ',' + (y + 8) + ' L' + (mid + 86) + ',' + (y + 44) + '" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>';
      if (bad && o.lens) s += '<circle cx="' + (mid + 50) + '" cy="' + (y + 27) + '" r="30" fill="none" stroke="' + INK + '" stroke-width="4"/><path d="M' + (mid + 72) + ',' + (y + 49) + ' L' + (mid + 92) + ',' + (y + 71) + '" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>';
    });
    s += '<path d="M' + mid + ',' + top + ' V' + (top + rowH * L.values.length) + '" stroke="' + LINE + '" stroke-width="2"/>';
    return s + '</svg>';
  }

  var model = {
    INK: INK, MUTED: MUTED, RED: RED, GREEN: GREEN, COLORS: COLORS, DATA: DATA, AXIS: AXIS, PCT: PCT, MINUS: MINUS,
    num: num, sum: sum, looks: looks, badCounts: badCounts, share: share, clamp: clamp,
    frame: frame, barRects: barRects, linePoints: linePoints, pol: pol, sectorPath: sectorPath, slices: slices,
    T: T, open: open, barSvg: barSvg, lineSvg: lineSvg, pieSvg: pieSvg, tableSvg: tableSvg,
    /** The revenue chart with its axis starting at s (ticks: s, the middle, 100). */
    revenueFrame: function (s) { return frame({ from: s, to: 100, ticks: [s, (s + 100) / 2, 100] }); },
    revenueSvg: function (s, o) {
      o = o || {};
      var R = DATA.revenue;
      return barSvg({ g: model.revenueFrame(s), values: R.values, labels: R.labels, title: R.title, zeroMark: o.zeroMark,
        top: R.labels.map(function (l, i) { return l + ': ' + R.values[i]; }) });
    }
  };

  /* ---------------------------------------------------------------- the bench (DOM) */
  function bench(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m7-data-problems', '.dc-stage svg{display:block;width:400px;max-width:100%;margin:.4rem 0}' +
      '.dc-cells{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0}.dc-pie-row{display:flex;flex-wrap:wrap;align-items:center;gap:.3rem;margin:.2rem 0}' +
      '.dc-pie-row .wk-value{min-width:9rem}');
    var R = DATA.revenue, L = DATA.loans, H = DATA.hobbies;
    var st = { tab: 'axis', start: R.start, tapped: null, pcts: H.pcts.slice() };
    var tabsEl = h('div.wk-seg', { 'data-role': 'tab' }), stage = h('div.dc-stage'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    host.appendChild(tabsEl); host.appendChild(stage); host.appendChild(msg);

    function say(t) { ui.clear(msg).appendChild(bi(t)); }
    function svgBox(markup, role) { var d = h('div', { 'data-role': role }); d.innerHTML = markup; return d; }
    function btn(label, role, value, onclick, pressed) {
      return h('button', { type: 'button', 'data-role': role, 'data-value': String(value), 'aria-pressed': pressed === undefined ? null : String(!!pressed), onclick: onclick }, bi(label));
    }

    /* --- tab 1: where does the vertical axis start? --- */
    var chartBox = null, readout = null;
    function drawAxis() {
      chartBox.innerHTML = model.revenueSvg(st.start, { zeroMark: st.start === 0 });
      var k = looks(R.values[0], R.values[1], st.start);
      ui.clear(readout).appendChild(bi({
        vi: 'Trục bắt đầu từ ' + st.start + '. Cột T2 trông cao gấp ' + num(k) + ' lần cột T1. Số liệu vẫn là 98 và 100.',
        en: 'The axis starts at ' + st.start + '. The T2 bar looks ' + num(k, 'en') + ' times as tall as T1. The data are still 98 and 100.' }));
    }
    function paneAxis() {
      chartBox = svgBox('', 'chart');
      readout = h('div.wk-value', { 'data-role': 'readout' });
      var slider = h('input.wk-range', { type: 'range', min: String(AXIS.min), max: String(AXIS.max), step: String(AXIS.step), value: String(st.start),
        'data-role': 'axis-start', 'aria-label': 'axis start',
        oninput: function (e) { setStart(+e.target.value); } });
      drawAxis();
      return [chartBox, h('div.wk-label', null, bi({ vi: 'Điểm bắt đầu trục đứng', en: 'Where the vertical axis starts' })), slider, readout];
    }
    function setStart(v) {
      if (!isFinite(v)) return;
      st.start = clamp(Math.round(v / AXIS.step) * AXIS.step, AXIS.min, AXIS.max);
      drawAxis();
      if (st.start === 0) {
        ctx.done('axis-zero');
        say({ vi: 'Khi trục bắt đầu từ 0, em thấy ngay 98 và 100 gần bằng nhau.', en: 'With the axis starting at 0, you see at once that 98 and 100 are nearly equal.' });
      } else say({ vi: 'Kéo tiếp về 0 để thấy hình dạng thật của hai cột.', en: 'Keep dragging to 0 to see the true bars.' });
    }

    /* --- tab 2: invalid data --- */
    function paneFix() {
      var cells = h('div.dc-cells', { 'data-role': 'cells' }, L.values.map(function (v, i) {
        return btn({ vi: L.days[i].vi + ': ' + num(v), en: L.days[i].en + ': ' + num(v, 'en') }, 'cell', i, function () { tapCell(i); }, st.tapped === i);
      }));
      var total = sum(st.pcts);
      var pie = svgBox(pieSvg({ title: H.title, pcts: st.pcts, labels: H.labels, mode: 'true', total: true, h: 260 }), 'pie');
      var rows = H.labels.map(function (lab, i) {
        return h('div.dc-pie-row', null, [
          btn({ vi: '−5', en: '−5' }, 'pct-down', i, function () { nudge(i, -PCT.step); }),
          h('span.wk-value', { 'data-role': 'pct-' + i }, bi({ vi: lab.vi + ': ' + st.pcts[i] + '%', en: lab.en + ': ' + st.pcts[i] + '%' })),
          btn({ vi: '+5', en: '+5' }, 'pct-up', i, function () { nudge(i, PCT.step); })
        ]);
      });
      return [h('div.wk-label', null, bi({ vi: '1) Bảng lượt mượn sách: chạm vào số không thể xảy ra.', en: '1) Book-loan table: tap the number that cannot happen.' })), cells,
        h('div.wk-label', null, bi({ vi: '2) Chỉnh một phần trăm để tổng đúng 100%. Tổng đang là ' + total + '%.', en: '2) Change one percentage so the total is exactly 100%. The total is now ' + total + '%.' })),
        pie].concat(rows);
    }
    function tapCell(i) {
      st.tapped = i;
      if (badCounts(L.values).indexOf(i) >= 0) {
        ctx.done('bad-cell');
        say({ vi: 'Đúng rồi, số lượt mượn sách không thể là số âm.', en: 'Right: a number of book loans cannot be negative.' });
      } else say({ vi: num(L.values[i]) + ' lượt mượn là bình thường. Em kiểm xem có số nào không thể xảy ra ngoài đời thật không nhé.', en: num(L.values[i], 'en') + ' loans is normal. Look for a number that cannot happen in real life.' });
      draw();
    }
    function nudge(i, d) {
      st.pcts[i] = clamp(st.pcts[i] + d, PCT.min, PCT.max);
      var total = sum(st.pcts);
      if (total === 100) {
        ctx.done('pie-100');
        say({ vi: 'Tổng đã đủ 100%, biểu đồ hợp lệ rồi.', en: 'The total is 100% now: the chart is valid.' });
      } else say({ vi: 'Tổng đang là ' + total + '%, ' + (total > 100 ? 'thừa ' + (total - 100) : 'thiếu ' + (100 - total)) + '%. Em cộng cả bốn phần trăm lại xem nhé.',
        en: 'The total is ' + total + '%, ' + (total > 100 ? (total - 100) + '% too much' : (100 - total) + '% short') + '. Add up all four percentages.' });
      draw();
    }

    var TABS = [{ id: 'axis', name: q('Chỉnh trục biểu đồ', 'Adjust the axis') }, { id: 'fix', name: q('Soi lỗi số liệu', 'Spot bad data') }];
    function draw() {
      ui.clear(tabsEl);
      TABS.forEach(function (t) { tabsEl.appendChild(btn(t.name, 'tab-btn', t.id, function () { if (st.tab !== t.id) { st.tab = t.id; draw(); } }, st.tab === t.id)); });
      ui.clear(stage);
      (st.tab === 'axis' ? paneAxis() : paneFix()).forEach(function (n) { if (n) stage.appendChild(n); });
    }
    draw();
    say({ vi: 'Kéo thanh trượt để đổi chỗ bắt đầu của trục đứng. Số liệu không đổi.', en: 'Drag the slider to move where the vertical axis starts. The data do not change.' });
    return { destroy: function () { ui.clear(host); } };
  }
  bench.model = model;

  KL.registerWidget('m7-data-problems/data-check', bench);
})(typeof window !== 'undefined' ? window : globalThis);
