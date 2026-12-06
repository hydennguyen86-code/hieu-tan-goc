/* [new-n2] m3-clock widgets (grade 3):
 *  "clock"    = analogue clock you can drag. Drag the minute hand (or use the buttons): the hour hand follows at the right pace.
 *  "calendar" = month calendar: tap a day for "today", pick N days later, see which weekday it is (7 days = 1 week).
 * Pure model: KL.widgets['m3-clock/clock'].model (clock + calendar maths), used by tests/m3-clock.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------- pure model ---------- */
  var model = {
    DAY: 1440,
    /** Time of day is counted in minutes since midnight, 0..1439. */
    norm: function (t) { return ((Math.round(t) % 1440) + 1440) % 1440; },
    make: function (h24, m) { return model.norm(h24 * 60 + m); },
    parts: function (t) {
      t = model.norm(t);
      var h24 = Math.floor(t / 60);
      return { h24: h24, m: t % 60, h12: (h24 % 12) || 12, pm: t >= 720 };
    },
    /** Minute hand: 6 degrees per minute (360 / 60). Clockwise from 12. */
    minuteAngle: function (t) { return 6 * (model.norm(t) % 60); },
    /** Hour hand: 30 degrees per hour = 0.5 degree per minute, so it creeps all the time. */
    hourAngle: function (t) { return 0.5 * (model.norm(t) % 720); },
    /** Where the hour hand is between two numbers: from this number, to the next, and how far (0..1). */
    hourBetween: function (t) {
      var p = model.parts(t);
      return { from: p.h12, to: (p.h12 % 12) + 1, fraction: p.m / 60 };
    },
    /** Minute hand reading: how many whole numbers (5 min each) it passed, plus small ticks. */
    minuteReading: function (m) { return { numbers: Math.floor(m / 5), ticks: m % 5 }; },
    /** Name of the part of the day for a 24-hour value. */
    period: function (h24) {
      if (h24 < 5) return 'night';
      if (h24 < 12) return 'morning';
      if (h24 < 13) return 'noon';
      if (h24 < 18) return 'afternoon';
      if (h24 < 22) return 'evening';
      return 'night';
    },
    /** "HH:MM" digital style. */
    digital: function (t) { var p = model.parts(t); return (p.h24 < 10 ? '0' : '') + p.h24 + ':' + (p.m < 10 ? '0' : '') + p.m; },
    /** Afternoon / evening hours are written +12 in the 24-hour style. */
    to24: function (h12, pm) { return (h12 % 12) + (pm ? 12 : 0); },
    /** Minutes from time a to time b (b later in the day, or the next day). */
    elapsed: function (a, b) { return model.norm(b - a); },
    /** Dragging the minute hand: minute number the pointer shows (0..59) from an angle in degrees clockwise from 12. */
    minuteFromAngle: function (deg) { return Math.round((((deg % 360) + 360) % 360) / 6) % 60; },
    /** Move from minute a to minute b on the dial by the SHORT way (so 59 -> 1 is +2, not -58). */
    shortStep: function (a, b) { var d = b - a; if (d > 30) d -= 60; if (d < -30) d += 60; return d; },

    /* ----- calendar ----- */
    isLeap: function (y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; },
    daysInMonth: function (y, m) { return [31, model.isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]; },
    /** Weekday of a date: 0 = Monday ... 6 = Sunday (Vietnamese calendars start on Monday). */
    weekday: function (y, m, d) {
      var yy = m <= 2 ? y - 1 : y, era = Math.floor(yy / 400), yoe = yy - era * 400;
      var mp = (m + 9) % 12, doy = Math.floor((153 * mp + 2) / 5) + d - 1;
      var doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
      var days = era * 146097 + doe - 719468;       // days since 1970-01-01 (a Thursday)
      return (((days + 3) % 7) + 7) % 7;
    },
    /** Date n days later (n >= 0). */
    addDays: function (y, m, d, n) {
      while (n > 0) {
        var left = model.daysInMonth(y, m) - d;
        if (n <= left) { d += n; n = 0; } else { n -= left + 1; d = 1; m++; if (m > 12) { m = 1; y++; } }
      }
      return { y: y, m: m, d: d };
    },
    /** n days later is the same weekday plus (n mod 7). */
    divRem: function (n, k) { return { q: Math.floor(n / k), r: n % k }; },
    weekdayAfter: function (wd, n) { return (wd + (n % 7)) % 7; }
  };

  var DAYS_VI = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
  var DAYS_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var HEAD_VI = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  var HEAD_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var MONTH_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var PERIOD = {
    night: { vi: 'ban đêm', en: 'night' }, morning: { vi: 'buổi sáng', en: 'morning' }, noon: { vi: 'buổi trưa', en: 'noon' },
    afternoon: { vi: 'buổi chiều', en: 'afternoon' }, evening: { vi: 'buổi tối', en: 'evening' }
  };

  /* ---------- clock widget ---------- */
  function clock(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { t: 7 * 60, moved: 0, touched: false };
    var CX = 200, CY = 200, FACE = 150, MIN_LEN = 136, HOUR_LEN = 80;   // face leaves room for size-22 minute numbers around it
    KL.ui.addStyle('m3-clock', '.ck-lab .wk-controls{margin-top:.6rem}.ck-lab .ck-row{display:flex;flex-wrap:wrap;gap:.4rem .6rem;margin-top:.5rem}.ck-lab .wk-btn{min-height:46px;min-width:46px}.ck-lab svg{max-width:420px}.ck-lab .ck-big{font-size:1.05rem}');
    var wrap = h('div.ck-lab');
    host.appendChild(wrap);

    var svg = S.create(400, 400, { alt: { vi: 'Đồng hồ kim. Kéo chấm xanh ở đầu kim phút', en: 'An analogue clock: drag the blue dot at the tip of the minute hand' } });
    var dyn = el('g');
    var handle = el('circle', { r: 16, fill: '#2563eb', stroke: '#1e3a8a', 'stroke-width': 4, 'data-role': 'handle', role: 'slider', 'aria-label': 'minute hand' });
    // static face
    var face = el('g');
    face.appendChild(el('circle', { cx: CX, cy: CY, r: FACE + 12, fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': 3 }));
    face.appendChild(el('circle', { cx: CX, cy: CY, r: FACE, fill: '#ffffff', stroke: '#1e293b', 'stroke-width': 4 }));
    var i, a, p1, p2, pt;
    for (i = 0; i < 60; i++) {
      a = 90 - i * 6; var major = i % 5 === 0;
      p1 = S.polar(CX, CY, FACE - 2, a); p2 = S.polar(CX, CY, FACE - (major ? 18 : 9), a);
      face.appendChild(el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: major ? '#1e293b' : '#64748b', 'stroke-width': major ? 4 : 2, 'stroke-linecap': 'round' }));
    }
    for (i = 1; i <= 12; i++) {
      pt = S.polar(CX, CY, 106, 90 - i * 30);
      face.appendChild(el('text', { x: pt.x, y: pt.y + 10, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#1e293b', text: String(i) }));
      pt = S.polar(CX, CY, FACE + 32, 90 - i * 30);
      face.appendChild(el('text', { x: pt.x, y: pt.y + 8, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#2563eb', text: String(i * 5 === 60 ? 60 : i * 5) }));
    }
    svg.appendChild(face); svg.appendChild(dyn); svg.appendChild(handle);

    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var legend = h('div.wk-readout', null, [
      bi({ vi: 'Kim ngắn màu cam chỉ giờ', en: 'Short orange hand: HOURS' }, 'span', 'wk-value'),
      bi({ vi: 'Kim dài màu xanh chỉ phút', en: 'Long blue hand: MINUTES' }, 'span', 'wk-value')
    ]);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), redraw: draw };
    }
    function btn(label, role, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }

    function setT(t) { st.t = model.norm(t); st.touched = true; render(); }
    function stepMinutes(d) { st.moved += Math.abs(d); setT(st.t + d); }

    var periodSeg = seg({ vi: 'Chọn buổi', en: 'Part of day' }, [
      { value: 0, label: { vi: 'Trước 12 giờ trưa (0–11)', en: 'Before noon (0–11)' } },
      { value: 1, label: { vi: 'Từ 12 giờ trưa (12–23)', en: 'From noon (12–23)' } }
    ], function () { return st.t >= 720 ? 1 : 0; }, function (v) { setT((st.t % 720) + (v ? 720 : 0)); }, 'period');
    var row1 = h('div.ck-row', null, [
      btn({ vi: '− 1 giờ', en: '− 1 hour' }, 'hour-minus', function () { setT(st.t - 60); }),
      btn({ vi: '+ 1 giờ', en: '+ 1 hour' }, 'hour-plus', function () { setT(st.t + 60); }),
      btn({ vi: '− 5 phút', en: '− 5 min' }, 'min-minus5', function () { stepMinutes(-5); }),
      btn({ vi: '− 1 phút', en: '− 1 min' }, 'min-minus1', function () { stepMinutes(-1); }),
      btn({ vi: '+ 1 phút', en: '+ 1 min' }, 'min-plus1', function () { stepMinutes(1); }),
      btn({ vi: '+ 5 phút', en: '+ 5 min' }, 'min-plus5', function () { stepMinutes(5); })
    ]);

    wrap.appendChild(svg);
    wrap.appendChild(legend);
    wrap.appendChild(out);
    wrap.appendChild(msg);
    wrap.appendChild(h('div.wk-controls', null, [periodSeg.node]));
    wrap.appendChild(row1);

    var lastMin = 0;
    S.drag(svg, handle, {
      start: function () { lastMin = st.t % 60; },
      move: function (p) {
        var deg = Math.atan2(p.x - CX, -(p.y - CY)) * 180 / Math.PI;
        var m = model.minuteFromAngle(deg), d = model.shortStep(lastMin, m);
        if (d !== 0) { st.moved += Math.abs(d); lastMin = m; setT(st.t + d); }
      },
      key: function (dx, dy, e) { var d = (dx - dy) * (e && e.shiftKey ? 5 : 1); stepMinutes(d); }
    });

    function check() {
      if (!st.touched) return;
      var q = st.t % 720;
      if (q === 8 * 60 + 45) ctx.done('set845');
      if (st.t === 15 * 60 + 20) ctx.done('set320');
      if (q === 6 * 60 + 30) ctx.done('half630');
      if (st.moved >= 60) ctx.done('hourmove');
    }

    function render() {
      var t = st.t, p = model.parts(t), ma = model.minuteAngle(t), ha = model.hourAngle(t), btw = model.hourBetween(t);
      S.clear(dyn);
      // dashed guides to the two numbers the hour hand lies between
      [btw.from, btw.to].forEach(function (n) {
        var e = S.polar(CX, CY, 104, 90 - n * 30);
        dyn.appendChild(el('line', { x1: CX, y1: CY, x2: e.x, y2: e.y, stroke: '#94a3b8', 'stroke-width': 3, 'stroke-dasharray': '4 7', 'stroke-linecap': 'round' }));
      });
      var hp = S.polar(CX, CY, HOUR_LEN, 90 - ha), mp = S.polar(CX, CY, MIN_LEN, 90 - ma);
      dyn.appendChild(el('line', { x1: CX, y1: CY, x2: hp.x, y2: hp.y, stroke: '#ea580c', 'stroke-width': 12, 'stroke-linecap': 'round', 'data-role': 'hour-hand' }));
      dyn.appendChild(el('line', { x1: CX, y1: CY, x2: mp.x, y2: mp.y, stroke: '#2563eb', 'stroke-width': 6, 'stroke-linecap': 'round', 'data-role': 'minute-hand' }));
      dyn.appendChild(el('circle', { cx: CX, cy: CY, r: 9, fill: '#1e293b' }));
      handle.setAttribute('cx', mp.x); handle.setAttribute('cy', mp.y);
      handle.setAttribute('aria-valuenow', String(p.m)); handle.setAttribute('aria-valuemin', '0'); handle.setAttribute('aria-valuemax', '59');
      handle.setAttribute('aria-valuetext', p.m + ' phút');
      periodSeg.redraw();

      var per = PERIOD[model.period(p.h24)];
      KL.ui.clear(out);
      out.appendChild(bi({ vi: p.h12 + ' giờ ' + p.m + ' phút', en: p.h12 + ':' + (p.m < 10 ? '0' : '') + p.m }, 'span', 'wk-value ck-big'));
      out.appendChild(bi(per, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Kiểu 24 giờ: ' + model.digital(t), en: '24-hour style: ' + model.digital(t) }, 'span', 'wk-value'));

      var mr = model.minuteReading(p.m), mv, hv;
      if (p.m === 0) {
        mv = { vi: 'Kim phút chỉ đúng số 12, nên là 0 phút.', en: 'The minute hand is exactly on 12, so 0 minutes.' };
        hv = { vi: 'Kim giờ chỉ đúng số ' + p.h12 + '. Đúng ' + p.h12 + ' giờ.', en: 'The hour hand is exactly on ' + p.h12 + '. It is exactly ' + p.h12 + ' o’clock.' };
      } else {
        mv = mr.ticks === 0
          ? { vi: 'Kim phút chỉ số ' + (mr.numbers) + ', nên ' + mr.numbers + ' × 5 = ' + p.m + ' phút.', en: 'The minute hand is on ' + mr.numbers + ': ' + mr.numbers + ' × 5 = ' + p.m + ' minutes.' }
          : { vi: 'Kim phút qua số ' + mr.numbers + ' (' + (mr.numbers * 5) + ' phút) rồi thêm ' + mr.ticks + ' vạch nhỏ, vậy là ' + p.m + ' phút.', en: 'The minute hand passed ' + mr.numbers + ' (' + (mr.numbers * 5) + ' minutes) plus ' + mr.ticks + ' small tick(s): ' + p.m + ' minutes.' };
        hv = p.m === 30
          ? { vi: 'Kim giờ nằm chính giữa số ' + btw.from + ' và số ' + btw.to + ', tức là đã đi nửa quãng. Kim giờ chưa tới số ' + btw.to + ' nên vẫn là ' + p.h12 + ' giờ.', en: 'The hour hand is exactly halfway between ' + btw.from + ' and ' + btw.to + '. The hour is ' + p.h12 + ' because it has not reached ' + btw.to + ' yet.' }
          : { vi: 'Kim giờ nằm giữa số ' + btw.from + ' và số ' + btw.to + ', ' + (p.m < 30 ? 'còn gần số ' + btw.from : 'đã gần số ' + btw.to) + '. Kim giờ chưa tới số ' + btw.to + ' nên vẫn là ' + p.h12 + ' giờ.', en: 'The hour hand is between ' + btw.from + ' and ' + btw.to + ', ' + (p.m < 30 ? 'still near ' + btw.from : 'getting near ' + btw.to) + '. The hour is ' + p.h12 + ' because it has not reached ' + btw.to + ' yet.' };
      }
      KL.ui.clear(msg);
      msg.appendChild(bi(mv, 'div'));
      msg.appendChild(bi(hv, 'div'));
      check();
    }
    render();
    return { destroy: function () {} };
  }
  clock.model = model;

  /* ---------- calendar widget ---------- */
  function calendar(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { y: 2026, m: 11, d: 2, n: 10 };    // 2 Nov 2026 is a Monday
    KL.ui.addStyle('m3-clock-cal', '.cc-lab .cc-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:.5rem;max-width:460px}.cc-lab .cc-head{text-align:center;font-weight:800;font-size:.78rem;color:#475569;padding:.15rem 0}.cc-lab .cc-day{min-height:44px;border:2px solid var(--line);background:#fff;border-radius:10px;font-weight:800;font-size:1rem;cursor:pointer;padding:0}.cc-lab .cc-day[data-today="1"]{background:#ddd6fe;border-color:#7c3aed}.cc-lab .cc-day[data-target="1"]{background:#ffedd5;border-color:#ea580c}.cc-lab .cc-day[data-today="1"][data-target="1"]{background:#ddd6fe;border-color:#ea580c}.cc-lab .cc-blank{min-height:44px}.cc-lab .cc-row{display:flex;flex-wrap:wrap;gap:.4rem .6rem;margin-top:.5rem;align-items:center}.cc-lab .cc-title{font-weight:800;font-size:1.1rem;min-width:9.5rem;text-align:center}.cc-lab .cc-title .en{font-size:.8em}');
    var wrap = h('div.cc-lab');
    host.appendChild(wrap);
    var title = h('div.cc-title', { 'data-role': 'cal-title', 'aria-live': 'polite' });
    var info = h('div.wk-readout', { 'data-role': 'cal-info' });
    var grid = h('div.cc-grid', { 'data-role': 'cal-grid' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'cal-msg' });

    function btn(label, role, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function monthStep(dm) {
      st.m += dm;
      if (st.m < 1) { st.m = 12; st.y--; } if (st.m > 12) { st.m = 1; st.y++; }
      if (st.y < 2026) { st.y = 2026; st.m = 1; } if (st.y > 2028) { st.y = 2028; st.m = 12; }
      st.d = Math.min(st.d, model.daysInMonth(st.y, st.m));
      render();
    }
    var nav = h('div.cc-row', null, [
      btn({ vi: '‹ Tháng trước', en: '‹ Previous' }, 'cal-prev', function () { monthStep(-1); }),
      title,
      btn({ vi: 'Tháng sau ›', en: 'Next ›' }, 'cal-next', function () { monthStep(1); })
    ]);
    var nBox = h('div.wk-seg', { role: 'group', 'data-role': 'cal-n' });
    var nRow = h('div.wk-group', null, [bi({ vi: 'Sau bao nhiêu ngày nữa?', en: 'How many days later?' }, 'span', 'wk-label'), nBox]);
    function drawN() {
      KL.ui.clear(nBox);
      [1, 3, 7, 10, 14].forEach(function (n) {
        nBox.appendChild(h('button', { type: 'button', 'data-value': String(n), 'aria-pressed': st.n === n ? 'true' : 'false', onclick: function () { st.n = n; render(); } },
          bi({ vi: n + ' ngày', en: n + (n === 1 ? ' day' : ' days') })));
      });
    }
    wrap.appendChild(nav); wrap.appendChild(grid); wrap.appendChild(nRow); wrap.appendChild(info); wrap.appendChild(msg);

    function render() {
      var dim = model.daysInMonth(st.y, st.m), first = model.weekday(st.y, st.m, 1), wd = model.weekday(st.y, st.m, st.d);
      var tgt = model.addDays(st.y, st.m, st.d, st.n), twd = model.weekdayAfter(wd, st.n), dr = model.divRem(st.n, 7);
      KL.ui.clear(title).appendChild(bi({ vi: 'Tháng ' + st.m + ' năm ' + st.y, en: MONTH_EN[st.m - 1] + ' ' + st.y }));
      KL.ui.clear(grid);
      HEAD_VI.forEach(function (v, i) { grid.appendChild(h('div.cc-head', null, bi({ vi: v, en: HEAD_EN[i] }))); });
      var i;
      for (i = 0; i < first; i++) grid.appendChild(h('div.cc-blank'));
      for (i = 1; i <= dim; i++) (function (d) {
        var isTarget = tgt.y === st.y && tgt.m === st.m && tgt.d === d;
        grid.appendChild(h('button.cc-day', { type: 'button', 'data-day': String(d), 'data-today': d === st.d ? '1' : '0', 'data-target': isTarget ? '1' : '0',
          'aria-label': d + (d === st.d ? ' (hôm nay)' : '') + (isTarget ? ' (đích)' : ''), onclick: function () { st.d = d; render(); } }, String(d)));
      })(i);
      drawN();
      KL.ui.clear(info);
      info.appendChild(bi({ vi: 'Tháng này có ' + dim + ' ngày', en: MONTH_EN[st.m - 1] + ' has ' + dim + ' days' }, 'span', 'wk-value'));
      if (st.m === 2) info.appendChild(bi(model.isLeap(st.y) ? { vi: 'Năm nhuận, tháng 2 có 29 ngày', en: 'Leap year: February has 29 days' } : { vi: 'Năm thường, tháng 2 có 28 ngày', en: 'Ordinary year: February has 28 days' }, 'span', 'wk-value'));
      KL.ui.clear(msg);
      msg.appendChild(bi({ vi: 'Hôm nay (ô tím) là ' + DAYS_VI[wd] + ', ngày ' + st.d + '.', en: 'Today (purple) is ' + DAYS_EN[wd] + ', day ' + st.d + '.' }, 'div'));
      msg.appendChild(bi({
        vi: st.n + ' : 7 = ' + dr.q + ' (dư ' + dr.r + '). Cứ 7 ngày là quay về cùng thứ, nên chỉ đi thêm ' + dr.r + ' ngày. ' + st.n + ' ngày nữa là ' + DAYS_VI[twd] + ', ngày ' + tgt.d + ' tháng ' + tgt.m + '.',
        en: st.n + ' ÷ 7 = ' + dr.q + ' remainder ' + dr.r + '. Every 7 days the weekday comes back, so we only move ' + dr.r + ' more day(s). ' + st.n + (st.n === 1 ? ' day' : ' days') + ' later is ' + DAYS_EN[twd] + ', ' + MONTH_EN[tgt.m - 1] + ' ' + tgt.d + '.'
      }, 'div'));
      if (!(tgt.y === st.y && tgt.m === st.m)) msg.appendChild(bi({ vi: 'Ngày đích sang tháng sau nên không có ô cam ở tháng này.', en: 'The target day is in the next month, so no orange square here.' }, 'div'));
      else msg.appendChild(bi({ vi: 'Ô cam là ngày đích.', en: 'The orange square is the target day.' }, 'div'));
    }
    render();
    return { destroy: function () {} };
  }
  calendar.model = model;

  KL.registerWidget('m3-clock/clock', clock);
  KL.registerWidget('m3-clock/calendar', calendar);
})(typeof window !== 'undefined' ? window : globalThis);
