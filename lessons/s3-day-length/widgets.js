/* s3-day-length/widgets.js - Interactive sunrise/sunset analog clocks & 24h day-night bar (Luat 31).
 * Hanoi June 21 (5:15-18:40) & Dec 21 (6:30-17:20) from timeanddate.com (2026, rounded to 5 min).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function minutesBetween(h1, m1, h2, m2) {
    return (h2 * 60 + m2) - (h1 * 60 + m1);
  }

  function toHM(min) {
    var h = Math.floor(min / 60);
    var m = min % 60;
    return { h: h, m: m };
  }

  function check(task, answer) {
    if (task === 'check-june') return String(answer) === '13:25';
    if (task === 'check-dec') return String(answer) === '10:50';
    return false;
  }

  var model = { minutesBetween: minutesBetween, toHM: toHM, check: check };

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function drawClock(svg, cx, cy, r, h, m, titleVi, titleEn, color) {
    var S = KL.svg;
    svg.appendChild(S.biText(cx, cy - r - 28, { vi: titleVi, en: titleEn }, { size: 22, weight: 800, fill: color }));
    svg.appendChild(S.el('circle', { cx: cx, cy: cy, r: r, fill: '#ffffff', stroke: color, 'stroke-width': 3 }));
    for (var i = 0; i < 12; i++) {
      var a = (i * 30 - 90) * Math.PI / 180;
      svg.appendChild(S.el('line', {
        x1: Math.round((cx + (r - 8) * Math.cos(a)) * 10) / 10,
        y1: Math.round((cy + (r - 8) * Math.sin(a)) * 10) / 10,
        x2: Math.round((cx + (r - 2) * Math.cos(a)) * 10) / 10,
        y2: Math.round((cy + (r - 2) * Math.sin(a)) * 10) / 10,
        stroke: '#64748b', 'stroke-width': i % 3 === 0 ? 2.6 : 1.4
      }));
    }
    var h12 = (h % 12) + m / 60;
    var ha = (h12 * 30 - 90) * Math.PI / 180;
    var ma = (m * 6 - 90) * Math.PI / 180;
    svg.appendChild(S.el('line', {
      x1: cx, y1: cy,
      x2: Math.round((cx + r * 0.52 * Math.cos(ha)) * 10) / 10,
      y2: Math.round((cy + r * 0.52 * Math.sin(ha)) * 10) / 10,
      stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round'
    }));
    svg.appendChild(S.el('line', {
      x1: cx, y1: cy,
      x2: Math.round((cx + r * 0.76 * Math.cos(ma)) * 10) / 10,
      y2: Math.round((cy + r * 0.76 * Math.sin(ma)) * 10) / 10,
      stroke: color, 'stroke-width': 2.6, 'stroke-linecap': 'round'
    }));
    svg.appendChild(S.el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#1e293b' }));
    svg.appendChild(S.el('text', { x: cx, y: cy + r + 24, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: color, text: pad2(h) + ':' + pad2(m) }));
  }

  function widget(el, ctx) {
    var ui = KL.ui, S = KL.svg;
      var rise = 5 * 60 + 15;
      var set = 18 * 60 + 40;
      var mode = 'june';
      var seen = { june: true };
      var solvedJune = false;
      var solvedDec = false;

      var svg = S.el('svg', { viewBox: '0 0 380 280', class: 'kl-svg', role: 'img', 'aria-label': 'Sunrise sunset clocks and 24-hour bar' });
      var readout = ui.h('div', { class: 'kl-readout' }, []);
      var msg = ui.h('div', { class: 'kl-note' }, []);

      function clearSvg() { while (svg.firstChild) svg.removeChild(svg.firstChild); }

      function draw() {
        clearSvg();
        svg.appendChild(S.el('rect', { x: 6, y: 6, width: 368, height: 268, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
        var rh = Math.floor(rise / 60), rm = rise % 60;
        var sh = Math.floor(set / 60), sm = set % 60;
        drawClock(svg, 98, 108, 48, rh, rm, 'Mọc (Đông)', 'Rise (East)', '#c2410c');
        drawClock(svg, 282, 108, 48, sh, sm, 'Lặn (Tây)', 'Set (West)', '#1d4ed8');

        var bx = 26, by = 202, bw = 328, bh = 30;
        svg.appendChild(S.el('rect', { x: bx, y: by, width: bw, height: bh, rx: 8, fill: '#1e293b' }));
        var x1 = bx + Math.round((rise / 1440) * bw);
        var x2 = bx + Math.round((set / 1440) * bw);
        svg.appendChild(S.el('rect', { x: x1, y: by, width: Math.max(4, x2 - x1), height: bh, rx: 4, fill: '#facc15' }));
        svg.appendChild(S.el('text', { x: bx, y: by + 52, 'text-anchor': 'start', 'font-size': 18, 'font-weight': 700, fill: '#475569', text: '0h' }));
        svg.appendChild(S.el('text', { x: bx + bw / 2, y: by + 52, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#475569', text: '12h' }));
        svg.appendChild(S.el('text', { x: bx + bw, y: by + 52, 'text-anchor': 'end', 'font-size': 18, 'font-weight': 700, fill: '#475569', text: '24h' }));

        var showLen = (mode === 'june' && solvedJune) || (mode === 'dec' && solvedDec);
        var dur = toHM(set - rise);
        readout.textContent = '';
        readout.appendChild(ui.bi({
          vi: 'Mọc ' + pad2(rh) + ':' + pad2(rm) + ' → Lặn ' + pad2(sh) + ':' + pad2(sm) + ' · Độ dài ban ngày: ' + (showLen ? (dur.h + ' giờ ' + dur.m + ' phút') : '? giờ ? phút'),
          en: 'Rise ' + pad2(rh) + ':' + pad2(rm) + ' → Set ' + pad2(sh) + ':' + pad2(sm) + ' · Daylight: ' + (showLen ? (dur.h + ' h ' + dur.m + ' min') : '? h ? min')
        }, 'span'));
      }

      var bJune = ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () {
        mode = 'june'; rise = 5 * 60 + 15; set = 18 * 60 + 40; seen.june = true;
        if (seen.june && seen.dec) ctx.done('try-seasons'); draw();
      } }, [ui.bi({ vi: '21/6 Hà Nội (Hè)', en: 'Jun 21 Hanoi (Summer)' }, 'span')]);

      var bDec = ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () {
        mode = 'dec'; rise = 6 * 60 + 30; set = 17 * 60 + 20; seen.dec = true;
        if (seen.june && seen.dec) ctx.done('try-seasons'); draw();
      } }, [ui.bi({ vi: '21/12 Hà Nội (Đông)', en: 'Dec 21 Hanoi (Winter)' }, 'span')]);

      var bShift = ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () {
        mode = 'custom';
        set = set + 15 <= 19 * 60 + 30 ? set + 15 : 17 * 60;
        ctx.done('try-adjust'); draw();
      } }, [ui.bi({ vi: 'Chỉnh giờ lặn +15 ph', en: 'Shift sunset +15 min' }, 'span')]);

      var q1 = ui.h('div', { class: 'kl-row' }, [
        ui.bi({ vi: 'Nhiệm vụ 1 (21/6: 5:15 → 18:40): Ban ngày dài bao nhiêu? ', en: 'Task 1 (Jun 21: 5:15 → 18:40): How long is daylight? ' }, 'span'),
        ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansJune('12:25'); } }, [ui.bi({ vi: '12 giờ 25 phút', en: '12 h 25 min' }, 'span')]),
        ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansJune('13:25'); } }, [ui.bi({ vi: '13 giờ 25 phút', en: '13 h 25 min' }, 'span')]),
        ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansJune('13:55'); } }, [ui.bi({ vi: '13 giờ 55 phút', en: '13 h 55 min' }, 'span')])
      ]);

      var q2 = ui.h('div', { class: 'kl-row' }, [
        ui.bi({ vi: 'Nhiệm vụ 2 (21/12: 6:30 → 17:20): Ban ngày dài bao nhiêu? ', en: 'Task 2 (Dec 21: 6:30 → 17:20): How long is daylight? ' }, 'span'),
        ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansDec('10:50'); } }, [ui.bi({ vi: '10 giờ 50 phút', en: '10 h 50 min' }, 'span')]),
        ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansDec('11:10'); } }, [ui.bi({ vi: '11 giờ 10 phút', en: '11 h 10 min' }, 'span')]),
        ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansDec('11:50'); } }, [ui.bi({ vi: '11 giờ 50 phút', en: '11 h 50 min' }, 'span')])
      ]);

      function ansJune(val) {
        msg.textContent = '';
        if (check('check-june', val)) {
          solvedJune = true;
          ctx.done('check-june');
          msg.appendChild(ui.bi({ vi: 'Đúng! 5:15 → 17:15 là 12 giờ, thêm 1 giờ 25 phút thành 13 giờ 25 phút.', en: 'Right! 5:15 → 17:15 is 12 h, plus 1 h 25 min makes 13 h 25 min.' }, 'span'));
          draw();
        } else {
          msg.appendChild(ui.bi({ vi: 'Thử nhảy mốc: từ 5:15 tới 17:15 là 12 giờ, rồi đếm tiếp tới 18:40.', en: 'Try jumping: 5:15 to 17:15 is 12 h, then count up to 18:40.' }, 'span'));
        }
      }

      function ansDec(val) {
        msg.textContent = '';
        if (check('check-dec', val)) {
          solvedDec = true;
          ctx.done('check-dec');
          msg.appendChild(ui.bi({ vi: 'Chuẩn! 6:30 → 16:30 là 10 giờ, thêm 50 phút tới 17:20 thành 10 giờ 50 phút.', en: 'Spot on! 6:30 → 16:30 is 10 h, plus 50 min to 17:20 makes 10 h 50 min.' }, 'span'));
          draw();
        } else {
          msg.appendChild(ui.bi({ vi: 'Gợi ý: thử nhảy giờ tròn từ 6:30 tới 16:30 trước, rồi đếm thêm phút tới 17:20.', en: 'Hint: jump whole hours from 6:30 to 16:30 first, then count minutes up to 17:20.' }, 'span'));
        }
      }

      el.appendChild(ui.h('div', { class: 'kl-widget' }, [
        ui.h('div', { class: 'kl-row' }, [bJune, bDec, bShift]),
        svg,
        readout,
        q1,
        q2,
        msg
      ]));
      draw();
  }
  widget.model = model;
  KL.registerWidget('s3-day-length/day-clock', widget);
})(typeof window !== 'undefined' ? window : globalThis);
