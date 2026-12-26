/* m8-climate-charts widget "two-axes": climate charts of Hanoi and Ho Chi Minh City.
 *   read:  choose rainfall or temperature, choose an axis, type the value read from the chart (within half a grid step)
 *   scale: two rainfall charts on different scales; guess which city has more rain, then switch to one common scale
 * Data: World Meteorological Organization, World Weather Information Service (worldweather.wmo.int, cityId 308 and 309),
 * averages 1991–2020: mean daily maximum temperature (°C), mean monthly rainfall (mm), mean number of rain days.
 * The pure model (data + pictures as strings) is shared with lesson.js, so every bar and point comes from one table.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DATA = {
    hn: { vi: 'Hà Nội', en: 'Hanoi', max: [20.0, 21.3, 23.5, 27.7, 31.7, 33.8, 33.3, 32.5, 31.6, 29.6, 26.3, 22.1],
      rain: [28, 19, 55, 79, 188, 231, 300, 335, 195, 126, 48, 24], days: [11, 12, 18, 16, 17, 16, 18, 18, 14, 10, 7, 7] },
    hcm: { vi: 'TP.HCM', en: 'HCMC', max: [32.0, 32.7, 33.6, 34.5, 34.9, 33.5, 33.0, 32.9, 32.6, 32.3, 32.4, 31.6],
      rain: [12, 8, 18, 57, 202, 224, 231, 219, 273, 240, 128, 41], days: [2, 1, 1, 4, 13, 16, 19, 17, 18, 16, 9, 5] }
  };
  function read(city, month, kind) {
    var c = DATA[city], list = c && c[kind === 'temp' ? 'max' : kind];
    return list && list[month - 1] !== undefined ? list[month - 1] : null;
  }
  function total(city) { return DATA[city].rain.reduce(function (a, b) { return a + b; }, 0); }
  function range(city) {
    var m = DATA[city].max;
    return Math.round((Math.max.apply(null, m) - Math.min.apply(null, m)) * 10) / 10;
  }

  /* ---------- reading game ---------- */
  var MONTHS = [5, 7, 9, 11], NEED_READ = 2;
  var AXIS = { rain: 'left', temp: 'right' }, STEP = { rain: 50, temp: 5 };
  function parse(s) {
    var v = String(s == null ? '' : s).trim().replace(',', '.');
    return /^\d+(\.\d+)?$/.test(v) ? Number(v) : null;
  }
  /** 'ok' | 'axis' (wrong axis chosen) | 'swap' (right axis, number read from the other one) | 'low' | 'high' | 'empty' */
  function judge(city, month, kind, axis, value) {
    if (value === null || !axis) return 'empty';
    if (axis !== AXIS[kind]) return 'axis';
    var v = read(city, month, kind), half = STEP[kind] / 2, other = kind === 'rain' ? v / 10 : v * 10;
    if (Math.abs(value - v) <= half) return 'ok';
    if (Math.abs(value - other) <= (kind === 'rain' ? 2.5 : 25)) return 'swap';
    return value < v ? 'low' : 'high';
  }

  /* ---------- scale game: Hanoi on 0–400, HCMC on 0–300, then both on 0–400 ---------- */
  var SCALE_MONTHS = [5, 6, 7, 9], NEED_SCALE = 3;
  function wetter(month) { return read('hn', month, 'rain') > read('hcm', month, 'rain') ? 'hn' : 'hcm'; }

  /* ---------- pictures ---------- */
  var INK = '#0f172a', BLUE = '#1e3a8a', RUST = '#9a3412';
  var TOP = 62, BASE = 262, TMAX = 40;
  function r1(v) { return Math.round(v * 10) / 10; }
  function dec(v, lang) { var s = v.toFixed(1); return lang === 'vi' ? s.replace('.', ',') : s; }
  function lab(x, y, vi, en, fill, anchor, size) {
    var a = ' x="' + r1(x) + '" text-anchor="' + (anchor || 'middle') + '" font-weight="700" fill="' + (fill || INK) + '"', s = size || 21;
    if (vi === en) return '<text' + a + ' y="' + y + '" font-size="' + s + '">' + vi + '</text>';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + s + '">' + vi + '</text><text class="en"' + a + ' y="' + (y + 22) + '" font-size="18">' + en + '</text></g>';
  }
  /** A decimal number: comma in Vietnamese, point in English, at the same place. */
  function decimal(x, y, v, fill) {
    var a = ' x="' + r1(x) + '" y="' + y + '" text-anchor="middle" font-weight="700" fill="' + (fill || INK) + '" font-size="21">';
    return '<g class="bi-svg"><text class="vi"' + a + dec(v, 'vi') + '</text><text class="en en-swap"' + a + dec(v, 'en') + '</text></g>';
  }
  function card(inner, h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function yAt(v, max) { return BASE - (BASE - TOP) * v / max; }
  function monthX(x0, x1, m) { return x0 + (x1 - x0) * (m - 0.5) / 12; }
  function line(x1, y1, x2, y2, color, w, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (extra || '') + '/>'; }
  function grid(x0, x1, max, step) {
    var s = '';
    for (var v = step; v <= max; v += step) s += line(x0, yAt(v, max), x1, yAt(v, max), v % (2 * step) ? '#e2e8f0' : '#cbd5e1', 1);
    return s + line(x0, BASE, x1, BASE, '#334155', 2);
  }
  function axis(x, max, step, side, color) {
    var s = line(x, TOP, x, BASE, color, 2);
    for (var v = 0; v <= max; v += step) s += lab(x + (side === 'left' ? -8 : 8), r1(yAt(v, max)) + 7, String(v), String(v), color, side === 'left' ? 'end' : 'start');
    return s;
  }
  function bars(x0, x1, city, max, hi) {
    var w = (x1 - x0) / 12 * 0.64;
    return DATA[city].rain.map(function (v, i) {
      var on = hi === i + 1;
      return '<rect class="rain" data-city="' + city + '" x="' + r1(monthX(x0, x1, i + 1) - w / 2) + '" y="' + yAt(v, max).toFixed(2) + '" width="' + r1(w) + '" height="' + (BASE - yAt(v, max)).toFixed(2) + '" fill="' + (on ? '#1d4ed8' : '#bfdbfe') + '" stroke="#1d4ed8" stroke-width="1.4"/>';
    }).join('');
  }
  /** Solid line with round dots; dashed = the second series, with hollow squares. */
  function temps(x0, x1, city, hi, dashed, thin) {
    var color = dashed ? '#0f766e' : '#c2410c', r = thin ? 2.6 : 4.4;
    var p = DATA[city].max.map(function (v, i) { return [r1(monthX(x0, x1, i + 1)), yAt(v, TMAX).toFixed(2)]; });
    return '<polyline class="temp" data-city="' + city + '" points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="' + (thin ? 2.2 : 3) + '"' + (dashed ? ' stroke-dasharray="8 5"' : '') + '/>' +
      p.map(function (q, i) {
        var k = hi === i + 1 ? r + 2.6 : r;
        return dashed ? '<rect x="' + r1(q[0] - k) + '" y="' + r1(q[1] - k) + '" width="' + r1(2 * k) + '" height="' + r1(2 * k) + '" fill="#ffffff" stroke="' + color + '" stroke-width="2"/>'
          : '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + r1(k) + '" fill="' + (hi === i + 1 ? color : '#ffffff') + '" stroke="' + color + '" stroke-width="2"/>';
      }).join('');
  }
  function months(x0, x1, list, hi) { return list.map(function (m) { return lab(monthX(x0, x1, m), 286, String(m), String(m), hi === m ? '#b91c1c' : INK); }).join(''); }
  var ODD = [1, 3, 5, 7, 9, 11], EVEN = [2, 4, 6, 8, 10, 12];

  /** Bars (left axis, mm) and line (right axis, °C) of one city. o: { bars, line, left, right (false = hidden), hi, guide: 'rain'|'temp' } */
  function combo(city, o) {
    o = o || {};
    var x0 = 56, x1 = 352, c = DATA[city], s = grid(x0, x1, 400, 50), at, y;
    if (o.bars !== false) s += bars(x0, x1, city, 400, o.hi);
    if (o.line !== false) s += temps(x0, x1, city, o.hi);
    if (o.guide) {
      at = monthX(x0, x1, o.hi); y = o.guide === 'rain' ? yAt(read(city, o.hi, 'rain'), 400) : yAt(read(city, o.hi, 'temp'), TMAX);
      s += line(at, y, o.guide === 'rain' ? x0 : x1, y, '#b91c1c', 3, ' class="guide" stroke-dasharray="6 4"');
    }
    if (o.left !== false) s += axis(x0, 400, 100, 'left', BLUE) + lab(12, 22, 'mưa (mm)', 'rain (mm)', BLUE, 'start');
    if (o.right !== false) s += axis(x1, 40, 10, 'right', RUST) + lab(388, 22, 'nhiệt độ (°C)', 'temperature (°C)', RUST, 'end');
    return card(s + months(x0, x1, o.hi && o.hi % 2 === 0 || o.even ? EVEN : ODD, o.hi) + lab(200, 312, 'các tháng ở ' + c.vi, 'months in ' + c.en), 344);
  }
  /** Rainfall of the two cities side by side; each panel has its own scale (mm). hi: dark bar, one month or [Hanoi, HCMC]. */
  function pair(maxHn, maxHcm, hi) {
    var a = [56, 194], b = [206, 344], h = hi && hi.length ? hi : [hi, hi];
    function list(m) { return m ? [1, m, m < 7 ? 10 : 4] : [1, 4, 7, 10]; }
    return card(grid(a[0], a[1], maxHn, 50) + grid(b[0], b[1], maxHcm, 50) + bars(a[0], a[1], 'hn', maxHn, h[0]) + bars(b[0], b[1], 'hcm', maxHcm, h[1]) +
      axis(a[0], maxHn, 100, 'left', BLUE) + axis(b[1], maxHcm, 100, 'right', BLUE) + months(a[0], a[1], list(h[0]), h[0]) + months(b[0], b[1], list(h[1]), h[1]) +
      lab(125, 22, 'Hà Nội', 'Hanoi') + lab(275, 22, 'TP.HCM', 'HCMC') + lab(200, 312, 'mưa (mm) theo tháng', 'rainfall (mm) by month', BLUE), 344);
  }
  /** Both cities, both series, one common scale: the picture that sums up the lesson. */
  function overview() {
    var a = [56, 198], b = [210, 352], list = [1, 4, 7, 10];
    return card(grid(a[0], a[1], 400, 50) + grid(b[0], b[1], 400, 50) + bars(a[0], a[1], 'hn', 400) + temps(a[0], a[1], 'hn', 0, false, true) + bars(b[0], b[1], 'hcm', 400) + temps(b[0], b[1], 'hcm', 0, false, true) +
      axis(a[0], 400, 100, 'left', BLUE) + axis(b[1], 40, 10, 'right', RUST) + months(a[0], a[1], list) + months(b[0], b[1], list) +
      lab(127, 22, 'Hà Nội', 'Hanoi') + lab(281, 22, 'TP.HCM', 'HCMC') + lab(12, 314, 'cột: mưa (mm)', 'bars: rain (mm)', BLUE, 'start') + lab(388, 314, 'đường: nhiệt độ', 'line: temperature', RUST, 'end'), 346);
  }
  /** Highest temperature of the two cities on one axis: solid with dots, dashed with squares. */
  function twoLines() {
    var x0 = 56, x1 = 380;
    return card(grid(x0, x1, 40, 5) + temps(x0, x1, 'hn') + temps(x0, x1, 'hcm', 0, true) + axis(x0, 40, 10, 'left', INK) + months(x0, x1, ODD) +
      line(12, 15, 46, 15, '#c2410c', 3) + '<circle cx="29" cy="15" r="4.4" fill="#ffffff" stroke="#c2410c" stroke-width="2"/>' + lab(56, 22, 'Hà Nội', 'Hanoi', '#9a3412', 'start') +
      line(176, 15, 210, 15, '#0f766e', 3, ' stroke-dasharray="8 5"') + '<rect x="188.6" y="10.6" width="8.8" height="8.8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>' + lab(220, 22, 'TP.HCM', 'HCMC', '#115e59', 'start') +
      lab(200, 312, 'nhiệt độ (°C) theo tháng', 'temperature (°C) by month'), 344);
  }
  /** Yearly totals as two bars, 0.2 px per mm. Last line: the source, or the gap between the two. */
  function totals(vi, en) {
    function row(y, city) {
      var t = total(city), s = String(t);
      return lab(20, y, DATA[city].vi + ': ' + s[0] + ' ' + s.slice(1) + ' mm', DATA[city].en + ': ' + s[0] + ',' + s.slice(1) + ' mm', INK, 'start') +
        '<rect class="total" x="20" y="' + (y + 32) + '" width="' + r1(t * 0.2) + '" height="30" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>';
    }
    return card(row(30, 'hn') + row(122, 'hcm') + lab(200, 218, vi, en, BLUE), 252);
  }
  /** Three pies; shares are parts of the whole, clockwise from the top. */
  function pies(shares) {
    return card(shares.map(function (p, i) {
      var cx = 70 + 130 * i, cy = 76, r = 54, a = p * 2 * Math.PI, x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.4"/><path class="slice" d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 ' + (p > 0.5 ? 1 : 0) + ' 1 ' + x.toFixed(2) + ',' + y.toFixed(2) + ' Z" fill="#1d4ed8"/>' + lab(cx, 170, 'ABC'[i], 'ABC'[i], INK, 'middle', 30);
    }).join(''), 190);
  }
  /** Rows of the data table for a few months. kinds: 'max' | 'rain' | 'days' */
  var ROW = { max: ['°C', '°C'], rain: ['mưa (mm)', 'rain (mm)'], days: ['ngày mưa', 'rainy days'] };
  function table(city, list, kinds) {
    var left = 130, w = (386 - left) / list.length;
    function band(y, fill) { return '<rect x="7" y="' + y + '" width="386" height="50" rx="8" fill="' + fill + '"/>'; }
    var s = lab(200, 24, DATA[city].vi, DATA[city].en) + band(56, '#a5b4fc') + lab(18, 76, 'tháng', 'month', INK, 'start');
    list.forEach(function (m, i) { s += lab(left + w * (i + 0.5), 80, String(m), String(m)); });
    kinds.forEach(function (k, j) {
      var y = 112 + 56 * j;
      s += band(y, '#e0e7ff') + lab(18, y + (k === 'max' ? 32 : 21), ROW[k][0], ROW[k][1], BLUE, 'start');
      list.forEach(function (m, i) { var x = left + w * (i + 0.5), v = DATA[city][k][m - 1]; s += k === 'max' ? decimal(x, y + 32, v) : lab(x, y + 25, String(v), String(v)); });
    });
    return card(s, 118 + 56 * kinds.length);
  }
  /** All 12 highest temperatures of one city, two blocks of six months. */
  function yearTable(city) {
    var s = lab(200, 24, DATA[city].vi + ', nhiệt độ (°C)', DATA[city].en + ', temperature (°C)');
    [0, 1].forEach(function (b) {
      var y = 58 + b * 92;
      s += '<rect x="7" y="' + y + '" width="386" height="34" rx="8" fill="#a5b4fc"/><rect x="7" y="' + (y + 38) + '" width="386" height="40" rx="8" fill="#e0e7ff"/>';
      for (var i = 0; i < 6; i++) { var m = b * 6 + i + 1, x = 45 + 62 * i; s += lab(x, y + 25, String(m), String(m)) + decimal(x, y + 65, DATA[city].max[m - 1]); }
    });
    return card(s + lab(200, 254, 'dải đậm: tháng', 'darker rows: months', BLUE), 288);
  }
  /** Thirty squares, one for each year, and one number. */
  function thirty() {
    var s = lab(200, 30, '1991–2020', '1991–2020');
    for (var i = 0; i < 30; i++) s += '<rect class="year" x="' + (72 + 26 * (i % 10)) + '" y="' + (44 + 26 * Math.floor(i / 10)) + '" width="20" height="20" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>';
    return card(s + '<path d="M200,128 V160 M190,150 L200,160 L210,150" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + lab(200, 188, 'một số trung bình', 'one average number', BLUE), 222);
  }

  var model = { DATA: DATA, read: read, total: total, range: range, parse: parse, judge: judge, wetter: wetter, MONTHS: MONTHS, SCALE_MONTHS: SCALE_MONTHS, NEED_READ: NEED_READ, NEED_SCALE: NEED_SCALE,
    combo: combo, pair: pair, overview: overview, twoLines: twoLines, totals: totals, pies: pies, table: table, yearTable: yearTable, thirty: thirty };

  var AXIS_NAME = { left: { vi: 'Trục trái', en: 'Left axis' }, right: { vi: 'Trục phải', en: 'Right axis' } };
  var KIND = { rain: { vi: 'Lượng mưa', en: 'Rainfall' }, temp: { vi: 'Nhiệt độ', en: 'Temperature' } };
  function monthName(m) { return { vi: 'Tháng ' + m, en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1] }; }
  function value(v, kind) { return kind === 'rain' ? { vi: v + ' mm', en: v + ' mm' } : { vi: dec(v, 'vi') + ' °C', en: dec(v, 'en') + ' °C' }; }

  function twoAxes(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m8-climate-charts', '.m8cc-lab .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m8cc-lab .wk-seg button,.m8cc-lab .wk-btn{min-height:46px;min-width:48px}.m8cc-lab .wk-group{margin-top:.6rem}.m8cc-lab .num-input{width:7rem;font-size:1.1rem;font-weight:800}');
    var st = { game: 'read', city: 'hn', month: 5, kind: 'rain', axis: null, bars: true, line: true, open: false, note: null, sMonth: 5, common: false, sNote: null };
    var got = { rain: {}, temp: {} }, tried = {}, right = {};
    var wrap = h('div.m8cc-lab'), redraw = [];
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.on ? 'true' : 'false');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    function picture(alt) { var p = KL.svg.create(400, 344, { alt: alt }); p.setAttribute('data-role', 'picture'); return p; }
    function reset() { st.open = false; st.note = null; st.axis = null; input.value = ''; }

    wrap.appendChild(seg('game', { vi: 'Chọn trò', en: 'Pick a game' }, ['read', 'scale'], function (g) {
      return { on: st.game === g, label: g === 'read' ? { vi: 'Đọc số', en: 'Read values' } : { vi: 'Cùng thang', en: 'Same scale' } };
    }, function (g) { st.game = g; }));

    /* ----- game 1 ----- */
    var input = h('input.num-input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'data-role': 'number', 'aria-label': KL.i18n.plain({ vi: 'Số con đọc được', en: 'The value you read' }) });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { check(); render(); } });
    var pic1 = picture({ vi: 'Biểu đồ khí hậu: cột mưa theo trục trái, đường nhiệt độ theo trục phải', en: 'Climate chart: rain bars on the left axis, temperature line on the right axis' });
    var ask1 = h('div.wk-readout', { 'data-role': 'ask' }), msg1 = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var box1 = h('div', null, [
      seg('city', { vi: 'Thành phố', en: 'City' }, ['hn', 'hcm'], function (c) { return { on: st.city === c, label: { vi: DATA[c].vi, en: DATA[c].en } }; }, function (c) { st.city = c; reset(); }),
      seg('show', { vi: 'Hiện trên hình', en: 'Show in the chart' }, ['bars', 'line'], function (k) { return { on: st[k], label: k === 'bars' ? { vi: 'Cột mưa', en: 'Rain bars' } : { vi: 'Đường nhiệt độ', en: 'Temperature line' } }; }, function (k) { st[k] = !st[k]; }),
      pic1,
      seg('month', { vi: 'Tháng', en: 'Month' }, MONTHS, function (m) { return { on: st.month === m, label: monthName(m) }; }, function (m) { st.month = m; reset(); }),
      seg('kind', { vi: 'Con đọc', en: 'You read' }, ['rain', 'temp'], function (k) { return { on: st.kind === k, label: KIND[k] }; }, function (k) { st.kind = k; reset(); }),
      seg('axis', { vi: 'Đọc theo trục nào?', en: 'Which axis?' }, ['left', 'right'], function (a) { return { on: st.axis === a, label: AXIS_NAME[a] }; }, function (a) { st.axis = a; }),
      ask1,
      h('div.wk-controls', null, [input, h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { check(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]),
      msg1
    ]);
    wrap.appendChild(box1);

    var HINT = {
      empty: { vi: 'Con chọn trục rồi gõ số đọc được, ví dụ 85.', en: 'Choose an axis and type the value you read, for example 85.' },
      axis: { vi: 'Con xem lại đơn vị ghi trên đầu mỗi trục. Đại lượng này đo bằng mm hay °C?', en: 'Look at the unit above each axis. Is this quantity measured in mm or in °C?' },
      swap: { vi: 'Trục chọn đúng rồi, nhưng con số lại lấy ở trục bên kia.', en: 'The axis is right, but the number comes from the other axis.' }
    };
    function check() {
      var v = parse(input.value), k = st.kind;
      if (!st[k === 'rain' ? 'bars' : 'line']) { st.note = { vi: 'Phần cần đọc đang tắt. Con bật nó lên đã nhé.', en: 'The part you need is switched off. Turn it on first.' }; return; }
      var j = judge(st.city, st.month, k, st.axis, v), step = STEP[k] + (k === 'rain' ? ' mm' : ' °C');
      if (j === 'ok') {
        var t = value(read(st.city, st.month, k), k);
        got[k][st.city + st.month] = true; st.open = true;
        st.note = { vi: 'Đọc tốt lắm. Bảng số liệu ghi ' + t.vi + '. Nét đỏ cho thấy đường đọc sang trục.', en: 'Well read. The data table says ' + t.en + '. The red line shows the way to the axis.' };
        if (Object.keys(got[k]).length >= NEED_READ) ctx.done(k === 'rain' ? 'read-rain' : 'read-temp');
        return;
      }
      st.open = false;
      st.note = HINT[j] || (j === 'low' ? { vi: 'Số thật cao hơn. Mỗi khoảng kẻ ngang là ' + step + ', con đếm lại nhé.', en: 'The real value is higher. Each grid space is ' + step + ': count again.' }
        : { vi: 'Số thật thấp hơn. Mỗi khoảng kẻ ngang là ' + step + ', con đếm lại nhé.', en: 'The real value is lower. Each grid space is ' + step + ': count again.' });
    }

    /* ----- game 2 ----- */
    var pic2 = picture({ vi: 'Hai biểu đồ mưa của Hà Nội và TP.HCM đặt cạnh nhau', en: 'Rainfall charts of Hanoi and HCMC side by side' });
    var ask2 = h('div.wk-readout', { 'data-role': 'ask2' }), msg2 = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg2' });
    var box2 = h('div', null, [
      seg('smonth', { vi: 'Tháng', en: 'Month' }, SCALE_MONTHS, function (m) {
        var s = !tried[m] ? '' : right[m] ? ' ✓' : ' ✗', n = monthName(m);
        return { on: st.sMonth === m, label: { vi: n.vi + s, en: n.en + s } };
      }, function (m) { st.sMonth = m; st.common = false; st.sNote = null; }),
      pic2, ask2,
      seg('guess', { vi: 'Con đoán', en: 'Your guess' }, ['hn', 'hcm'], function (c) { return { on: tried[st.sMonth] === c, label: { vi: DATA[c].vi, en: DATA[c].en } }; }, guess),
      seg('scale', { vi: 'Hai trục mưa', en: 'The two rain axes' }, ['own', 'common'], function (k) {
        return { on: st.common === (k === 'common'), label: k === 'own' ? { vi: 'Khác thang', en: 'Different scales' } : { vi: 'Cùng thang', en: 'Same scale' } };
      }, function (k) {
        if (!tried[st.sMonth]) { st.sNote = { vi: 'Con đoán trước đã, rồi mới đổi thang.', en: 'Guess first, then change the scale.' }; return; }
        st.common = k === 'common';
      }),
      msg2
    ]);
    wrap.appendChild(box2);
    function guess(c) {
      var m = st.sMonth, w = wetter(m), a = read('hn', m, 'rain'), b = read('hcm', m, 'rain'), ok;
      if (tried[m]) { st.sNote = { vi: 'Tháng này con đoán rồi. Con thử tháng khác nhé.', en: 'You have already guessed this month. Try another one.' }; return; }
      tried[m] = c; ok = c === w; if (ok) right[m] = true;
      st.common = true;
      st.sNote = { vi: (ok ? 'Đúng.' : 'Chưa đúng.') + ' ' + monthName(m).vi + ': Hà Nội ' + a + ' mm, TP.HCM ' + b + ' mm. Hình vừa chuyển sang cùng thang, số liệu vẫn thế.',
        en: (ok ? 'Right.' : 'Not yet.') + ' ' + monthName(m).en + ': Hanoi ' + a + ' mm, HCMC ' + b + ' mm. The charts now share one scale; the data stayed the same.' };
      if (Object.keys(right).length >= NEED_SCALE) ctx.done('same-scale');
      else if (Object.keys(tried).length === SCALE_MONTHS.length) {
        tried = {}; right = {};
        st.sNote = { vi: st.sNote.vi + ' Chưa đủ 3 tháng đúng, con đoán lại từ đầu nhé.', en: st.sNote.en + ' Not 3 right yet: start the guesses again.' };
      }
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      box1.hidden = st.game !== 'read'; box2.hidden = st.game !== 'scale';
      function inner(s) { return s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }
      pic1.innerHTML = inner(combo(st.city, { bars: st.bars, line: st.line, hi: st.month, guide: st.open ? st.kind : null }));
      pic2.innerHTML = inner(pair(400, st.common ? 400 : 300, st.sMonth));
      var n = monthName(st.month), k = KIND[st.kind], s = monthName(st.sMonth);
      clear(ask1).appendChild(bi({ vi: k.vi + ' ' + n.vi.toLowerCase() + ' ở ' + DATA[st.city].vi + ' khoảng bao nhiêu?', en: 'About what is the ' + k.en.toLowerCase() + ' in ' + DATA[st.city].en + ' in ' + n.en + '?' }));
      clear(ask2).appendChild(bi({ vi: s.vi + ', nơi nào mưa nhiều hơn? Con đọc số trên từng trục rồi đoán.', en: 'In ' + s.en + ', which city has more rain? Read each axis, then guess.' }));
      clear(msg1).appendChild(bi(st.note || { vi: 'Lệch không quá nửa khoảng kẻ ngang là được.', en: 'Within half a grid space is close enough.' }));
      clear(msg2).appendChild(bi(st.sNote || { vi: 'Hai hình đang dùng hai trục khác thang.', en: 'The two charts use different scales now.' }));
    }
    render();
    return { destroy: function () {} };
  }

  twoAxes.model = model;
  KL.registerWidget('m8-climate-charts/two-axes', twoAxes);
})(typeof window !== 'undefined' ? window : globalThis);
