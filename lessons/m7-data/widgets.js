/* m7-data widgets (Toán 7 tập một, Chương V Bài 17–19, Kết nối tri thức).
 * "chart-lab" = one bench in three tabs:
 *   1. Kiểm đếm: sort 40 survey votes one by one into a frequency table (the vote must go to ITS sport);
 *   2. Quạt tròn: for each sport pick the centre angle (tỉ lệ × 3,6°) before the sector is drawn;
 *   3. Đoạn thẳng: tap two months to read the gap, then find the month that rose most (the steepest segment).
 * Pure model: KL.widgets['m7-data/chart-lab'].model (no DOM). lesson.js draws its pictures WITH THE SAME MODEL,
 * so a bar height really is value × g.unit, a point really sits value × g.unit above zero, and a sector really
 * spans pct/100 of 360°. The data are chosen so every percentage is exact (no rounding anywhere).
 * Number format: num(v,'vi') -> "3,6" / "12 000"; num(v,'en') -> "3.6".
 * All data are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', LINE = '#94a3b8', GRID = '#e2e8f0', PAPER = '#f8fafc';
  var MINUS = '−';
  var COLORS = ['#2563eb', '#16a34a', '#ea580c', '#7c3aed', '#0d9488'];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function r2(v) { return Math.round(v * 100) / 100; }

  /** 3.6 -> "3,6" (vi) / "3.6" (en); big numbers grouped with a space, minus as the real sign. */
  function num(v, lang) {
    if (v === null || v === undefined || !isFinite(v)) return '—';
    v = r2(v);
    var neg = v < 0, s = String(Math.abs(v)), dot = s.indexOf('.');
    var int = dot < 0 ? s : s.slice(0, dot), frac = dot < 0 ? '' : s.slice(dot + 1);
    int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (neg ? MINUS : '') + int + (frac ? (lang === 'en' ? '.' : ',') + frac : '');
  }
  /** "+60" / "−40" / "0" for a change between two months. */
  function signed(v, lang) { return v > 0 ? '+' + num(v, lang) : num(v, lang); }

  /* ---------------------------------------------------------------- data (all self-written) */

  var SETS = {
    sport: {
      title: { vi: '40 bạn chọn môn thể thao', en: '40 students pick a sport' },
      xName: { vi: 'Môn', en: 'Sport' },
      yName: { vi: 'Số bạn', en: 'Students' },
      keys: ['bongda', 'boi', 'covua', 'chay'],
      labels: [{ vi: 'Bóng đá', en: 'Football' }, { vi: 'Bơi', en: 'Swimming' }, { vi: 'Cờ vua', en: 'Chess' }, { vi: 'Chạy', en: 'Running' }],
      counts: [16, 12, 8, 4]
    },
    rain: {
      title: { vi: 'Lượng mưa ở vườn nhà Hà', en: 'Rain in Ha’s garden' },
      xName: { vi: 'Tháng', en: 'Month' },
      yName: { vi: 'Mưa (mm)', en: 'Rain (mm)' },
      months: [3, 4, 5, 6, 7, 8],
      labels: ['3', '4', '5', '6', '7', '8'],
      values: [20, 40, 60, 120, 80, 40]
    }
  };

  /** Deterministic pseudo-shuffle (seeded LCG) so the raw survey list is stable and testable. */
  function lcg(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function buildRows(keys, counts, seed) {
    var pool = [];
    keys.forEach(function (k, i) { for (var j = 0; j < counts[i]; j++) pool.push(k); });
    var rnd = lcg(seed);
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    return pool;
  }
  SETS.sport.rows = buildRows(SETS.sport.keys, SETS.sport.counts, 20261210);

  /* ---------------------------------------------------------------- numbers (pure) */

  function sum(list) { return list.reduce(function (a, b) { return a + b; }, 0); }
  /** Tally raw answers into counts per key, in the table order. */
  function tally(rows, keys) {
    var counts = keys.map(function (k) { return rows.filter(function (r) { return r === k; }).length; });
    return { counts: counts, total: sum(counts) };
  }
  /** Tỉ lệ phần trăm của một nhóm so với toàn bộ: count : total × 100 (exact, not rounded). */
  function percent(count, total) { return total ? r2(count / total * 100) : 0; }
  /** Góc ở tâm của hình quạt: 1% of the circle is 360° : 100 = 3,6°. */
  function angleOf(pct) { return r2(pct * 3.6); }
  /** Sectors clockwise from 12 o'clock: { count, pct, deg, from, to } with deg = count : total × 360. */
  function slices(counts) {
    var total = sum(counts), at = 0;
    return counts.map(function (c, i) {
      var deg = c / total * 360, from = at;
      at += deg;
      return { i: i, count: c, pct: percent(c, total), deg: r2(deg), from: r2(from), to: r2(at) };
    });
  }
  /** The three angles a student is offered for one sector: the right one and two typical slips. */
  function angleChoices(count, total) {
    var p = percent(count, total), right = angleOf(p);
    var list = [
      { v: right, ok: true, why: 'right' },
      { v: p, ok: false, why: 'pct' },              // wrote the percentage as degrees (forgot × 3,6)
      { v: r2(count * 3.6), ok: false, why: 'count' } // multiplied the COUNT by 3,6 instead of the percentage
    ];
    return list.sort(function (a, b) { return a.v - b.v; });
  }
  /** Change from each month to the next: values[i+1] − values[i]. */
  function rises(values) { return values.slice(1).map(function (v, i) { return v - values[i]; }); }
  /** Index of the month (1 … n−1) that rose most compared with the month before it (the steepest segment up). */
  function biggestRise(values) {
    var r = rises(values), best = 0;
    r.forEach(function (d, i) { if (d > r[best]) best = i; });
    return best + 1;
  }
  function diff(values, i, j) { return values[j] - values[i]; }
  function times(values, i, j) { return values[i] === 0 ? null : values[j] / values[i]; }

  /* ---------------------------------------------------------------- chart geometry (pure) */

  /** Plot box. The vertical axis starts at 0 here, so pixels per unit is the same for every bar and point. */
  function frame(o) {
    o = o || {};
    var w = o.w || 400, h = o.h || 316;
    var g = {
      w: w, h: h,
      x0: o.left === undefined ? 78 : o.left,
      x1: w - (o.right === undefined ? 24 : o.right),
      y0: o.top === undefined ? 92 : o.top,
      zeroY: o.zeroY === undefined ? 214 : o.zeroY,
      maxV: o.maxV, step: o.step
    };
    g.unit = (g.zeroY - g.y0) / o.maxV;
    g.ticks = [];
    for (var v = 0; v <= o.maxV + 1e-9; v += o.step) g.ticks.push({ v: v, y: r2(g.zeroY - v * g.unit) });
    return g;
  }
  /** Bars: height = value × unit, top = zeroY − height. */
  function barRects(values, g) {
    var n = values.length, pitch = (g.x1 - g.x0) / n, bw = Math.min(64, pitch * 0.66);
    return values.map(function (v, i) {
      var h = v * g.unit;
      return { i: i, v: v, x: r2(g.x0 + i * pitch + (pitch - bw) / 2), y: r2(g.zeroY - h), w: r2(bw), h: r2(h), cx: r2(g.x0 + i * pitch + pitch / 2) };
    });
  }
  /** Points of a line graph, evenly spaced in time: zeroY − y = value × unit. */
  function linePoints(values, g) {
    var n = values.length, span = g.x1 - g.x0 - 20, st = n > 1 ? span / (n - 1) : 0;
    return values.map(function (v, i) { return { i: i, v: v, x: r2(g.x0 + 20 + i * st), y: r2(g.zeroY - v * g.unit) }; });
  }
  /** Point on a circle, degrees clockwise from 12 o'clock (same convention as KL.svg.onCircle). */
  function pol(cx, cy, rad, deg) {
    var a = (deg - 90) * Math.PI / 180;
    return { x: r2(cx + rad * Math.cos(a)), y: r2(cy + rad * Math.sin(a)) };
  }
  /** One sector as an SVG path (a full circle when the sector is 360°). */
  function sectorPath(cx, cy, r, from, to) {
    if (to - from >= 359.99) return 'M' + cx + ',' + r2(cy - r) + ' A' + r + ',' + r + ' 0 1 1 ' + r2(cx - 0.01) + ',' + r2(cy - r) + ' Z';
    var p0 = pol(cx, cy, r, from), p1 = pol(cx, cy, r, to);
    return 'M' + cx + ',' + cy + ' L' + p0.x + ',' + p0.y + ' A' + r + ',' + r + ' 0 ' + (to - from > 180 ? 1 : 0) + ' 1 ' + p1.x + ',' + p1.y + ' Z';
  }

  /** Bilingual two-line label as a string (Vietnamese big, English smaller right below). */
  function T(x, y, vi, en, o) {
    o = o || {};
    var size = o.size || 22, a = ' x="' + r2(x) + '" text-anchor="' + (o.anchor || 'middle') + '" y="' + r2(y) +
      '" font-size="' + size + '" font-weight="' + (o.weight || 800) + '" fill="' + (o.fill || INK) + '"';
    if (en === undefined || en === null || en === vi) return '<text' + a + '>' + esc(vi) + '</text>';
    return '<g class="bi-svg"><text class="vi"' + a + '>' + esc(vi) + '</text><text class="en"' + a.replace('font-size="' + size + '"', 'font-size="' + Math.round(size * 0.8) + '"').replace(' y="' + r2(y) + '"', ' y="' + r2(y + Math.round(size * 1.05)) + '"') + '>' + esc(en) + '</text></g>';
  }
  function open(g) {
    return '<svg viewBox="0 0 ' + g.w + ' ' + g.h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + g.w + '" height="' + g.h + '" rx="16" fill="' + PAPER + '"/>';
  }
  function title2(g, title) { return T(g.w / 2, 30, title.vi, title.en, { size: 22 }); }
  /** Axis lines, light grid and the tick numbers (the same digits in both languages). */
  function axes(g) {
    var s = '';
    g.ticks.forEach(function (t) {
      if (t.v) s += '<path d="M' + g.x0 + ',' + t.y + ' H' + g.x1 + '" stroke="' + GRID + '" stroke-width="2"/>';
      s += '<text x="' + (g.x0 - 10) + '" text-anchor="end" y="' + r2(t.y + 7) + '" font-size="20" font-weight="700" fill="' + MUTED + '">' + num(t.v) + '</text>';
    });
    s += '<path d="M' + g.x0 + ',' + r2(g.y0 - 14) + ' V' + g.zeroY + ' H' + g.x1 + '" fill="none" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }
  /** Name of the vertical axis, written sideways at the far left. */
  function yName(g, name) {
    if (!name) return '';
    var cy = r2((g.y0 + g.zeroY) / 2);
    return '<text transform="translate(18,' + cy + ') rotate(-90)" text-anchor="middle" y="0" x="0" font-size="18" font-weight="800" class="vi" fill="' + INK + '">' + esc(name.vi) + '</text>' +
      (name.en && name.en !== name.vi ? '<text transform="translate(38,' + cy + ') rotate(-90)" text-anchor="middle" y="0" x="0" font-size="14" class="en" fill="' + MUTED + '">' + esc(name.en) + '</text>' : '');
  }
  function xName(g, name) {
    if (!name) return '';
    return T((g.x0 + g.x1) / 2, g.zeroY + 62, name.vi, name.en, { size: 20, weight: 700, fill: MUTED });
  }

  /** Vertical bar chart. o: { g, values, labels, title, xName, yName } */
  function barSvg(o) {
    var g = o.g, bars = barRects(o.values, g);
    var s = open(g) + title2(g, o.title) + axes(g) + yName(g, o.yName);
    bars.forEach(function (b, i) {
      s += '<rect class="bar" data-v="' + b.v + '" x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="6" fill="' + COLORS[i % COLORS.length] + '"/>';
      s += T(b.cx, b.y - 8, num(b.v), num(b.v), { size: 22 });
      var lab = o.labels[i];
      s += T(b.cx, g.zeroY + 28, lab.vi, lab.en, { size: 18, weight: 700 });
    });
    return s + xName(g, o.xName) + '</svg>';
  }
  /** Line graph (biểu đồ đoạn thẳng). o: { g, values, labels, title, xName, yName, marks, hot, noValues, changes } */
  function lineSvg(o) {
    var g = o.g, pts = linePoints(o.values, g);
    var s = open(g) + title2(g, o.title) + axes(g) + yName(g, o.yName);
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p.x + ',' + p.y; }).join(' ');
    s += '<path class="poly" d="' + d + '" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    if (o.hot !== undefined) {
      var a = pts[o.hot - 1], b = pts[o.hot];
      s += '<path class="hot" data-from="' + (o.hot - 1) + '" d="M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y + '" stroke="#ea580c" stroke-width="9" stroke-linecap="round"/>';
    }
    if (o.changes) {
      rises(o.values).forEach(function (dv, i) {
        var mx = r2((pts[i].x + pts[i + 1].x) / 2), my = r2((pts[i].y + pts[i + 1].y) / 2);
        s += T(dv > 0 ? mx - 12 : mx + 12, my - 8, signed(dv), signed(dv), { size: 18, anchor: dv > 0 ? 'end' : 'start', fill: dv > 0 ? '#15803d' : '#b91c1c' });
      });
    }
    pts.forEach(function (p, i) {
      var on = o.marks && o.marks.indexOf(i) >= 0;
      s += '<circle class="pt" data-v="' + p.v + '" data-i="' + i + '" cx="' + p.x + '" cy="' + p.y + '" r="' + (on ? 10 : 7) + '" fill="' + (on ? '#dc2626' : '#1d4ed8') + '" stroke="#fff" stroke-width="3"/>';
      if (!o.noValues) s += T(p.x, p.y - 16, num(p.v), num(p.v), { size: 20 });
      s += T(p.x, g.zeroY + 28, o.labels[i], o.labels[i], { size: 20, weight: 700 });
    });
    return s + xName(g, o.xName) + '</svg>';
  }
  /** Pie chart (biểu đồ hình quạt tròn). o: { g, title, slices, labels, cx, cy, r, legendX, legendY, legendGap, shown, inner:'pct'|'deg' } */
  function pieSvg(o) {
    var g = o.g || { w: 400, h: 300 };
    var cx = o.cx || 104, cy = o.cy || 170, r = o.r || 88, sl = o.slices;
    var s = open({ w: g.w, h: g.h }) + T(g.w / 2, 30, o.title.vi, o.title.en, { size: 22 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="2" stroke-dasharray="6 5"/>';
    sl.forEach(function (x, i) {
      if (o.shown && !o.shown[i]) return;
      var col = COLORS[i % COLORS.length];
      s += '<path class="slice" data-pct="' + x.pct + '" data-deg="' + x.deg + '" data-count="' + x.count + '" d="' + sectorPath(cx, cy, r, x.from, x.to) +
        '" fill="' + col + '" stroke="' + PAPER + '" stroke-width="3"/>';
      var m = pol(cx, cy, r * (x.deg < 40 ? 0.74 : 0.64), (x.from + x.to) / 2), lab = o.inner === 'deg' ? num(x.deg) + '°' : num(x.pct) + '%';
      s += T(m.x, m.y + 7, lab, lab, { size: x.deg < 40 ? 18 : 20, fill: '#ffffff' });
    });
    var lx = o.legendX || 214, ly = o.legendY || 84, gap = o.legendGap || 48;
    sl.forEach(function (x, i) {
      var col = COLORS[i % COLORS.length], lab = o.labels[i];
      s += '<rect x="' + lx + '" y="' + r2(ly + i * gap - 16) + '" width="20" height="20" rx="5" fill="' + col + '"/>';
      s += T(lx + 28, ly + i * gap, lab.vi + ' ' + num(x.pct) + '%', lab.en + ' ' + num(x.pct, 'en') + '%', { size: 20, anchor: 'start', weight: 700 });
    });
    return s + '</svg>';
  }

  var model = {
    INK: INK, MUTED: MUTED, COLORS: COLORS, SETS: SETS, MINUS: MINUS,
    num: num, signed: signed, sum: sum, tally: tally, percent: percent, angleOf: angleOf, slices: slices, angleChoices: angleChoices,
    rises: rises, biggestRise: biggestRise, diff: diff, times: times,
    frame: frame, barRects: barRects, linePoints: linePoints, pol: pol, sectorPath: sectorPath,
    barSvg: barSvg, lineSvg: lineSvg, pieSvg: pieSvg, T: T,
    rainFrame: function () { return frame({ w: 400, h: 312, maxV: 120, step: 40 }); },
    sportFrame: function () { return frame({ w: 400, h: 300, maxV: 16, step: 4 }); }
  };

  /* ---------------------------------------------------------------- the lab (DOM) */

  function lab(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m7-data', '.cl-stage svg{display:block;width:400px;max-width:100%;margin:.4rem 0}' +
      '.cl-rows{display:flex;flex-wrap:wrap;gap:.3rem;margin:.3rem 0}' +
      '.cl-rows .chip{border:2px solid #94a3b8;border-radius:10px;padding:.1rem .4rem;font-weight:800;font-size:.85rem;background:#fff}' +
      '.cl-rows .chip.next{border-color:#c2410c;background:#ffedd5;font-size:1rem}' +
      '.cl-rows .chip.done{border-color:#15803d;background:#dcfce7;color:#14532d}' +
      '.cl-table{border-collapse:collapse;margin:.4rem 0}.cl-table th,.cl-table td{border:1px solid #94a3b8;padding:.25rem .5rem;text-align:center;font-weight:700}' +
      '.cl-table th{background:#eff6ff;color:#172554}');

    var TABS = [
      { id: 'sort', name: { vi: 'Kiểm đếm', en: 'Tally' } },
      { id: 'pie', name: { vi: 'Quạt tròn', en: 'Pie chart' } },
      { id: 'line', name: { vi: 'Đoạn thẳng', en: 'Line graph' } }
    ];
    var S = SETS.sport, Rn = SETS.rain, total = sum(S.counts), sl = slices(S.counts);
    var st = { tab: 'sort', placed: 0, wrong: 0, shown: [false, false, false, false], pick: [], rise: null };
    var tabsEl = h('div.wk-seg', { 'data-role': 'tab' }), stage = h('div.cl-stage'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    host.appendChild(tabsEl); host.appendChild(stage); host.appendChild(msg);

    function say(t) { ui.clear(msg).appendChild(bi(t)); }
    function svgBox(markup, role) { var d = h('div', { 'data-role': role }); d.innerHTML = markup; return d; }
    function btn(label, role, value, onclick, pressed) {
      return h('button', { type: 'button', 'data-role': role, 'data-value': String(value), 'aria-pressed': pressed === undefined ? null : String(!!pressed), onclick: onclick }, bi(label));
    }

    /* --- tab 1: sort the 40 votes into the frequency table --- */
    function paneSort() {
      var rows = S.rows, counts = tally(rows.slice(0, st.placed), S.keys).counts, all = st.placed === rows.length;
      var chips = h('div.cl-rows', { 'data-role': 'chips' });
      rows.forEach(function (k, i) {
        chips.appendChild(h('span.chip' + (i === st.placed ? '.next' : '') + (i < st.placed ? '.done' : ''), null, bi(S.labels[S.keys.indexOf(k)])));
      });
      var table = h('table.cl-table', { 'data-role': 'table' }, [
        h('tr', null, [h('th', null, bi({ vi: 'Môn', en: 'Sport' })), h('th', null, bi({ vi: 'Số bạn', en: 'Count' })), h('th', null, bi({ vi: 'Tỉ lệ', en: 'Share' }))])
      ]);
      S.labels.forEach(function (lab, i) {
        table.appendChild(h('tr', null, [h('td', null, bi(lab)), h('td', null, String(counts[i])), h('td', null, all ? bi({ vi: num(percent(counts[i], total)) + '%', en: num(percent(counts[i], total), 'en') + '%' }) : '?')]));
      });
      table.appendChild(h('tr', null, [h('th', null, bi({ vi: 'Tổng', en: 'Total' })), h('th', null, String(st.placed)), h('th', null, all ? '100%' : '?')]));
      var cats = h('div.wk-seg', { 'data-role': 'sport' }, S.labels.map(function (lab, i) {
        return btn(lab, 'sport-btn', S.keys[i], function () { place(i); });
      }));
      if (st.placed >= 5 && !all) cats.appendChild(btn({ vi: 'Làm nốt phần còn lại', en: 'Fill in the rest' }, 'fill-rest', 'rest', function () { st.placed = rows.length; finish(); draw(); }));
      return [h('div.wk-label', null, bi({ vi: 'Phiếu viền cam ghi môn gì? Bấm đúng môn đó.', en: 'Which sport is on the orange vote? Press it.' })), cats, chips, table];
    }
    function place(i) {
      var rows = S.rows;
      if (st.placed >= rows.length) return;
      var k = rows[st.placed], right = S.keys.indexOf(k);
      if (i !== right) {
        st.wrong++;
        say({ vi: 'Phiếu này ghi ' + S.labels[right].vi + ', không phải ' + S.labels[i].vi + '. Đọc lại phiếu viền cam.', en: 'This vote says ' + S.labels[right].en + ', not ' + S.labels[i].en + '. Read the orange vote again.' });
        return;
      }
      st.placed++;
      if (st.placed === rows.length) finish();
      else say({ vi: 'Đã phân loại ' + st.placed + '/' + rows.length + ' phiếu.', en: 'Sorted ' + st.placed + ' of ' + rows.length + ' votes.' });
      draw();
    }
    function finish() {
      ctx.done('sort-all');
      say({ vi: 'Đủ 40 phiếu: 16 + 12 + 8 + 4 = 40. Tỉ lệ 40% + 30% + 20% + 10% = 100%, vì mỗi bạn chọn đúng một môn.',
        en: 'All 40 votes: 16 + 12 + 8 + 4 = 40. Shares 40% + 30% + 20% + 10% = 100%, because each student chose exactly one sport.' });
    }

    /* --- tab 2: pick the centre angle of each sector before it is drawn --- */
    function paneSector() {
      var next = st.shown.indexOf(false);
      var pie = svgBox(pieSvg({ g: { w: 400, h: 270 }, title: S.title, slices: sl, labels: S.labels, shown: st.shown, inner: 'deg', cy: 156 }), 'pie');
      if (next < 0) return [pie];
      var p = percent(S.counts[next], total);
      var ask = h('div.wk-label', { 'data-role': 'ask' }, bi({ vi: S.labels[next].vi + ': ' + S.counts[next] + ' trong ' + total + ' bạn = ' + num(p) + '%. Góc ở tâm bằng bao nhiêu?',
        en: S.labels[next].en + ': ' + S.counts[next] + ' of ' + total + ' students = ' + num(p, 'en') + '%. What is the centre angle?' }));
      var opts = h('div.wk-seg', { 'data-role': 'angle' }, angleChoices(S.counts[next], total).map(function (c) {
        return btn({ vi: num(c.v) + '°', en: num(c.v, 'en') + '°' }, 'angle-btn', c.v, function () { chooseAngle(next, c); });
      }));
      return [pie, ask, opts];
    }
    function chooseAngle(i, c) {
      var p = percent(S.counts[i], total);
      if (!c.ok) {
        say(c.why === 'pct'
          ? { vi: num(c.v) + '° là con số phần trăm, chưa đổi ra độ. Cả hình tròn 360° là 100%, nên 1% ứng với 3,6°.', en: num(c.v, 'en') + '° is just the percentage. The whole 360° circle is 100%, so 1% is 3.6°.' }
          : { vi: num(c.v) + '° là số BẠN nhân 3,6. Phải nhân TỈ LỆ: ' + num(p) + ' × 3,6.', en: num(c.v, 'en') + '° multiplies the COUNT by 3.6. Multiply the SHARE: ' + num(p, 'en') + ' × 3.6.' });
        return;
      }
      st.shown[i] = true;
      var done = st.shown.every(Boolean);
      if (done) {
        ctx.done('pie-angle');
        say({ vi: 'Đủ bốn hình quạt: 144° + 108° + 72° + 36° = 360°, vừa kín hình tròn, ứng với 100%.', en: 'All four sectors: 144° + 108° + 72° + 36° = 360°, the whole circle, which is 100%.' });
      } else say({ vi: 'Đúng: ' + num(p) + ' × 3,6° = ' + num(c.v) + '°. Máy vẽ hình quạt này.', en: 'Right: ' + num(p, 'en') + ' × 3.6° = ' + num(c.v, 'en') + '°. The sector is drawn.' });
      draw();
    }

    /* --- tab 3: tap two months, then find the biggest rise --- */
    function paneLine() {
      var hot = st.rise === biggestRise(Rn.values) ? st.rise : undefined;
      var chart = svgBox(lineSvg({ g: model.rainFrame(), values: Rn.values, labels: Rn.labels, title: Rn.title, xName: Rn.xName, yName: Rn.yName, marks: st.pick, hot: hot }), 'line');
      var months = h('div.wk-seg', { 'data-role': 'month' }, Rn.months.map(function (mo, i) {
        return btn({ vi: 'Tháng ' + mo, en: 'Month ' + mo }, 'month-btn', i, function () { pickMonth(i); }, st.pick.indexOf(i) >= 0);
      }));
      var q2 = h('div.wk-label', null, bi({ vi: 'Tháng nào lượng mưa tăng nhiều nhất so với tháng ngay trước nó?', en: 'Which month rose most compared with the month just before it?' }));
      var rises2 = h('div.wk-seg', { 'data-role': 'rise' }, Rn.months.slice(1).map(function (mo, k) {
        return btn({ vi: 'Tháng ' + mo, en: 'Month ' + mo }, 'rise-btn', k + 1, function () { pickRise(k + 1); }, st.rise === k + 1);
      }));
      var out = [chart, h('div.wk-label', null, bi({ vi: 'Bấm hai tháng để so sánh', en: 'Tap two months to compare' })), months];
      if (st.pick.length === 2) {
        var a = Math.min(st.pick[0], st.pick[1]), b = Math.max(st.pick[0], st.pick[1]), d = diff(Rn.values, a, b), t = times(Rn.values, a, b);
        out.push(h('div.wk-readout', { 'data-role': 'readout' }, [
          h('span.wk-value', null, bi({ vi: 'Tháng ' + Rn.months[b] + ' so với tháng ' + Rn.months[a] + ': ' + signed(d) + ' mm', en: 'Month ' + Rn.months[b] + ' vs month ' + Rn.months[a] + ': ' + signed(d, 'en') + ' mm' })),
          h('span.wk-value', null, bi({ vi: num(Rn.values[b]) + ' : ' + num(Rn.values[a]) + (r2(t) === t ? ' = ' : ' ≈ ') + num(t), en: num(Rn.values[b], 'en') + ' : ' + num(Rn.values[a], 'en') + (r2(t) === t ? ' = ' : ' ≈ ') + num(t, 'en') }))
        ]));
      }
      out.push(q2, rises2);
      return out;
    }
    function pickMonth(i) {
      if (st.pick.length >= 2) st.pick = [];
      if (st.pick.indexOf(i) < 0) st.pick.push(i);
      if (st.pick.length === 2) {
        var a = Math.min(st.pick[0], st.pick[1]), b = Math.max(st.pick[0], st.pick[1]), d = diff(Rn.values, a, b);
        if (a === 0 && b === 3) ctx.done('line-read');
        say({ vi: 'Tháng ' + Rn.months[a] + ': ' + Rn.values[a] + ' mm, tháng ' + Rn.months[b] + ': ' + Rn.values[b] + ' mm. Hơn kém nhau ' + num(Math.abs(d)) + ' mm (lấy hai số trừ nhau).',
          en: 'Month ' + Rn.months[a] + ': ' + Rn.values[a] + ' mm, month ' + Rn.months[b] + ': ' + Rn.values[b] + ' mm. They differ by ' + num(Math.abs(d), 'en') + ' mm (subtract the two values).' });
      } else say({ vi: 'Chọn thêm một tháng nữa.', en: 'Pick one more month.' });
      draw();
    }
    function pickRise(k) {
      st.rise = k;
      var r = rises(Rn.values), d = r[k - 1], best = biggestRise(Rn.values);
      if (k === best) {
        ctx.done('biggest-rise');
        say({ vi: 'Đúng: tháng ' + Rn.months[k] + ' tăng ' + num(d) + ' mm so với tháng ' + Rn.months[k - 1] + ', đoạn thẳng này dốc lên nhiều nhất.', en: 'Right: month ' + Rn.months[k] + ' rose ' + num(d, 'en') + ' mm on month ' + Rn.months[k - 1] + '; that segment is the steepest climb.' });
      } else if (d < 0) {
        say({ vi: 'Tháng ' + Rn.months[k] + ' GIẢM ' + num(-d) + ' mm so với tháng trước: đoạn thẳng đi xuống.', en: 'Month ' + Rn.months[k] + ' FELL ' + num(-d, 'en') + ' mm on the month before: the segment goes down.' });
      } else if (k === Rn.values.indexOf(Math.max.apply(null, Rn.values))) {
        say({ vi: 'Tháng ' + Rn.months[k] + ' mưa nhiều nhất, nhưng câu hỏi là TĂNG nhiều nhất.', en: 'Month ' + Rn.months[k] + ' has the most rain, but the question asks about the biggest RISE.' });
      } else {
        say({ vi: 'Tháng ' + Rn.months[k] + ' chỉ tăng ' + num(d) + ' mm. Tìm đoạn thẳng dốc lên nhiều nhất.', en: 'Month ' + Rn.months[k] + ' rose only ' + num(d, 'en') + ' mm. Look for the steepest segment going up.' });
      }
      draw();
    }

    function draw() {
      ui.clear(tabsEl);
      TABS.forEach(function (t) { tabsEl.appendChild(btn(t.name, 'tab-btn', t.id, function () { st.tab = t.id; draw(); }, st.tab === t.id)); });
      ui.clear(stage);
      (st.tab === 'sort' ? paneSort() : st.tab === 'pie' ? paneSector() : paneLine()).forEach(function (n) { if (n) stage.appendChild(n); });
    }

    draw();
    say({ vi: 'Bấm đúng môn ghi trên phiếu viền cam để phân loại nó.', en: 'Press the sport written on the orange vote to sort it.' });
    return { destroy: function () { ui.clear(host); } };
  }
  lab.model = model;

  KL.registerWidget('m7-data/chart-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);
