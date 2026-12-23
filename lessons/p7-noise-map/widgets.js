/* p7-noise-map/widgets.js - Interactive school noise line-graph explorer (Luat 31 & 91).
 * Original widget; all school dB readings are assumed illustrative data.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var HOURS = [7, 9, 10, 11];
  var PLACES = {
    gate: { id: 'gate', vi: 'Cổng trường', en: 'School gate', color: '#dc2626', values: [78, 66, 72, 82] },
    yard: { id: 'yard', vi: 'Sân trường', en: 'School yard', color: '#c2410c', values: [62, 54, 84, 68] },
    class: { id: 'class', vi: 'Lớp học', en: 'Classroom', color: '#1d4ed8', values: [58, 52, 74, 60] },
    library: { id: 'library', vi: 'Thư viện', en: 'Library', color: '#15803d', values: [42, 38, 46, 40] }
  };

  function series(place) {
    var p = PLACES[place];
    if (!p) return [];
    return HOURS.map(function (h, i) { return { hour: h, db: p.values[i] }; });
  }

  function peak(place) {
    var pts = series(place);
    if (!pts.length) return null;
    var best = pts[0];
    for (var i = 1; i < pts.length; i++) {
      if (pts[i].db > best.db) best = pts[i];
    }
    return best;
  }

  function quietest(hour) {
    var idx = HOURS.indexOf(hour);
    if (idx < 0) return null;
    var keys = Object.keys(PLACES);
    var bestKey = keys[0];
    for (var i = 1; i < keys.length; i++) {
      if (PLACES[keys[i]].values[idx] < PLACES[bestKey].values[idx]) bestKey = keys[i];
    }
    return bestKey;
  }

  function check(task, answer) {
    if (task === 'check-peak') return Number(answer) === peak('yard').hour;
    if (task === 'check-corner') return String(answer) === quietest(10);
    return false;
  }

  /* 1 = the number goes under its point, so that no line runs through it */
  var LABEL_BELOW = { gate: [0, 1, 0, 0], yard: [1, 1, 0, 1], class: [0, 1, 0, 1], library: [0, 0, 0, 0] };

  var model = { HOURS: HOURS, PLACES: PLACES, series: series, peak: peak, quietest: quietest, check: check };

  function addBiText(S, svg, x, y, vi, en, opts) {
    var g = S.el('g', { class: 'bi-svg' });
    var fs = (opts && opts.size) || 21;
    var enFs = Math.max(18, fs - 3);
    var gap = Math.max(24, Math.ceil(fs * 1.15));
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || 800;
    var fill = (opts && opts.fill) || '#1e293b';
    g.appendChild(S.el('text', { x: x, y: y, 'text-anchor': anchor, 'font-size': fs, 'font-weight': weight, fill: fill, class: 'vi', text: vi }));
    g.appendChild(S.el('text', { x: x, y: y + gap, 'text-anchor': anchor, 'font-size': enFs, 'font-weight': weight, fill: fill, class: 'en', text: en }));
    svg.appendChild(g);
  }

  function widget(el, ctx) {
    var ui = KL.ui, S = KL.svg;
    var cur = 'yard';
    var seen = { yard: true };
    var solvedPeak = false;
    var solvedCorner = false;
    var reported = {};

    function markDone(id) {
      if (reported[id]) return;
      reported[id] = true;
      if (ctx && ctx.done) ctx.done(id);
    }

    var svg = S.el('svg', { viewBox: '0 0 400 310', class: 'kl-svg', role: 'img', 'aria-label': 'School noise line graph in dB' });
    var readout = ui.h('div', { class: 'kl-readout' }, []);
    var msg = ui.h('div', { class: 'kl-note' }, []);

    function clearSvg() { while (svg.firstChild) svg.removeChild(svg.firstChild); }

    function draw() {
      clearSvg();
      var p = PLACES[cur];
      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 298, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      addBiText(S, svg, 200, 32, p.vi + ' · dB (giả sử)', p.en + ' · dB (assumed)', { size: 21, weight: 800, fill: p.color });

      var x0 = 62, xStart = 86, x1 = 356, yBot = 256, yTop = 96;
      /* True time-interval x-axis: HOURS = [7, 9, 10, 11] spans 4 hours */
      function xOf(i) { return Math.round((xStart + ((HOURS[i] - HOURS[0]) / (HOURS[HOURS.length - 1] - HOURS[0])) * (x1 - xStart)) * 10) / 10; }
      function yOf(db) { return Math.round((yBot - ((db - 30) / 60) * (yBot - yTop)) * 10) / 10; }

      svg.appendChild(S.el('line', { x1: x0, y1: yTop, x2: x0, y2: yBot, stroke: '#475569', 'stroke-width': 2 }));
      svg.appendChild(S.el('line', { x1: x0, y1: yBot, x2: x1 + 10, y2: yBot, stroke: '#475569', 'stroke-width': 2 }));
      [40, 60, 80].forEach(function (g) {
        var gy = yOf(g);
        svg.appendChild(S.el('line', { x1: x0 - 5, y1: gy, x2: x0, y2: gy, stroke: '#475569', 'stroke-width': 2 }));
        svg.appendChild(S.el('text', { x: x0 - 8, y: gy + 7, 'text-anchor': 'end', 'font-size': 21, 'font-weight': 700, fill: '#475569', text: String(g) }));
      });

      var y70 = yOf(70);
      svg.appendChild(S.el('line', { x1: x0, y1: y70, x2: x1, y2: y70, stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '6,4' }));
      svg.appendChild(S.el('text', { x: x0 - 8, y: y70 + 7, 'text-anchor': 'end', 'font-size': 21, 'font-weight': 800, fill: '#dc2626', text: '70' }));

      var pts = p.values.map(function (v, i) { return xOf(i) + ',' + yOf(v); }).join(' ');
      svg.appendChild(S.el('polyline', { points: pts, fill: 'none', stroke: p.color, 'stroke-width': 3.5 }));
      p.values.forEach(function (v, i) {
        var px = xOf(i), py = yOf(v);
        svg.appendChild(S.el('circle', { cx: px, cy: py, r: 6, fill: p.color, stroke: '#ffffff', 'stroke-width': 2 }));
        var labelY = LABEL_BELOW[p.id][i] ? py + 27 : py - 12;
        svg.appendChild(S.el('text', { x: px, y: labelY, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: p.color, text: String(v) }));
        svg.appendChild(S.el('text', { x: px, y: yBot + 28, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: '#1e293b', text: HOURS[i] + 'h' }));
      });

      readout.textContent = '';
      var summaryVi = p.vi + ': 7h=' + p.values[0] + ' · 9h=' + p.values[1] + ' · 10h=' + p.values[2] + ' · 11h=' + p.values[3] + ' dB';
      var summaryEn = p.en + ': 7h=' + p.values[0] + ' · 9h=' + p.values[1] + ' · 10h=' + p.values[2] + ' · 11h=' + p.values[3] + ' dB';
      if (solvedPeak && cur === 'yard') { summaryVi += ' · Đỉnh ồn: 10h'; summaryEn += ' · Peak: 10h'; }
      if (solvedCorner && cur === 'library') { summaryVi += ' · Chọn góc đọc sách!'; summaryEn += ' · Best reading corner!'; }
      readout.appendChild(ui.bi({ vi: summaryVi, en: summaryEn }, 'span'));
    }

    var placeBtns = Object.keys(PLACES).map(function (k) {
      return ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () {
        cur = k; seen[k] = true;
        draw();
        if (Object.keys(seen).length >= 3) markDone('try-places');
      } }, [ui.bi({ vi: PLACES[k].vi, en: PLACES[k].en }, 'span')]);
    });

    var q1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Nhiệm vụ 1: Ở Sân trường, tiếng ồn cao nhất vào mấy giờ? ', en: 'Task 1: At the School yard, which hour is loudest? ' }, 'span'),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansPeak(7); } }, ['7h']),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansPeak(9); } }, ['9h']),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansPeak(10); } }, ['10h']),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansPeak(11); } }, ['11h'])
    ]);

    var q2 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Nhiệm vụ 2: Nên đặt góc đọc sách ở địa điểm nào? ', en: 'Task 2: Which place is best for a reading corner? ' }, 'span'),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCorner('gate'); } }, [ui.bi({ vi: 'Cổng trường', en: 'School gate' }, 'span')]),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCorner('yard'); } }, [ui.bi({ vi: 'Sân trường', en: 'School yard' }, 'span')]),
      ui.h('button', { type: 'button', class: 'kl-btn', onclick: function () { ansCorner('library'); } }, [ui.bi({ vi: 'Thư viện', en: 'Library' }, 'span')])
    ]);

    function ansPeak(h) {
      msg.textContent = '';
      if (check('check-peak', h)) {
        solvedPeak = true;
        cur = 'yard';   // show the line the answer is about
        msg.appendChild(ui.bi({ vi: 'Đúng! Lúc 10h (ra chơi), Sân trường vọt lên 84 dB.', en: 'Right! At 10h (recess), the School yard jumps to 84 dB.' }, 'span'));
        draw();
        markDone('check-peak');
      } else {
        msg.appendChild(ui.bi({ vi: 'Chưa đúng: mở đường Sân trường và tìm điểm cao nhất trên đồ thị.', en: 'Try again: open School yard and find the highest point.' }, 'span'));
      }
    }

    function ansCorner(p) {
      msg.textContent = '';
      if (check('check-corner', p)) {
        solvedCorner = true;
        cur = 'library';
        msg.appendChild(ui.bi({ vi: 'Đúng! Ở cả 4 mốc đã đo, Thư viện chỉ 38–46 dB, thấp nhất trong 4 địa điểm.', en: 'Right! At all 4 measured hours the Library reads 38–46 dB, the lowest of the 4 places.' }, 'span'));
        draw();
        markDone('check-corner');
      } else {
        msg.appendChild(ui.bi({ vi: 'Chưa đúng: hãy chọn nơi có đường dB nằm thấp nhất ở mọi mốc giờ.', en: 'Not yet: pick the place whose line stays lowest across all hours.' }, 'span'));
      }
    }

    el.appendChild(ui.h('div', { class: 'kl-widget' }, [
      ui.h('div', { class: 'kl-row' }, placeBtns),
      svg,
      readout,
      q1,
      q2,
      msg
    ]));
    draw();
  }
  widget.model = model;
  KL.registerWidget('p7-noise-map/noise-line', widget);
})(typeof window !== 'undefined' ? window : globalThis);
