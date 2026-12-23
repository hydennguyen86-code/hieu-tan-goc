/* b7-height-chart/height-line - Interactive height line-graph builder & steepest-segment finder (KHTN 7 x Toán 7).
 * Pure model: ROWS, gain(ageA, ageB), fastestYear(rows), check(task, answer).
 * Rule 31: fastest segment highlight and yearly gain stay hidden until solved.
 * Rule 42: plotted dots come directly from ROWS/user heights. Rule 44: viewBox 380, font-size >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var ROWS = [
    { age: 10, cm: 138 },
    { age: 11, cm: 143 },
    { age: 12, cm: 149 },
    { age: 13, cm: 159 },
    { age: 14, cm: 166 },
    { age: 15, cm: 170 }
  ];

  function cmAt(age, rows) {
    var list = rows || ROWS;
    for (var i = 0; i < list.length; i++) {
      if (list[i].age === age) return list[i].cm;
    }
    return null;
  }

  function gain(ageA, ageB, rows) {
    var a = cmAt(ageA, rows);
    var b = cmAt(ageB, rows);
    if (a == null || b == null) return 0;
    return b - a;
  }

  function fastestYear(rows) {
    var list = rows || ROWS;
    var best = { from: list[0].age, to: list[1].age, gain: list[1].cm - list[0].cm };
    for (var i = 1; i < list.length - 1; i++) {
      var g = list[i + 1].cm - list[i].cm;
      if (g > best.gain) best = { from: list[i].age, to: list[i + 1].age, gain: g };
    }
    return best;
  }

  function check(task, answer) {
    var best = fastestYear(ROWS);
    if (task === 'check-steepest') return answer === (best.from + '-' + best.to);
    if (task === 'check-gain') return Number(answer) === best.gain;
    return false;
  }

  function mount(host, api) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      cm13: 153,
      matchedPoint: false,
      solvedSteepest: false,
      solvedGain: false,
      msg: {
        vi: 'Chỉnh điểm 13 tuổi lên đúng 159 cm theo bảng của Minh (giả sử), rồi tìm đoạn dốc nhất và mức tăng.',
        en: 'Adjust age 13 to 159 cm to match Minh’s assumed table, then find the steepest segment and gain.'
      }
    };

    var box = ui.h('div.kl-w');
    var adjRow = ui.h('div.kl-row');
    var stage = ui.h('div.kl-stage');
    var readout = ui.h('div.kl-readout');
    var q1Row = ui.h('div.kl-row');
    var q2Row = ui.h('div.kl-row');
    var msgBox = ui.h('div.kl-msg');

    function xOf(i) { return 62 + i * 56; }
    function yOf(cm) { return 192 - (cm - 130) * 3; }

    function biSvgText(x, y, vi, en, opts) {
      var o = opts || {};
      var fs = o.size || 21;
      var enFs = o.enSize || 18;
      var gap = Math.max(25, Math.ceil(fs * 1.15));
      var g = S.el('g', { class: 'bi-svg' });
      g.appendChild(S.el('text', {
        class: 'vi', x: x, y: y, 'text-anchor': o.anchor || 'middle',
        'font-size': fs, 'font-weight': o.weight || 800, fill: o.fill || '#1d4ed8', text: vi
      }));
      g.appendChild(S.el('text', {
        class: 'en', x: x, y: y + gap, 'text-anchor': o.anchor || 'middle',
        'font-size': enFs, 'font-weight': 700, fill: o.fill || '#1d4ed8', opacity: 0.85, text: en
      }));
      return g;
    }

    function render() {
      var curRows = ROWS.map(function (r) {
        return r.age === 13 ? { age: 13, cm: state.cm13 } : { age: r.age, cm: r.cm };
      });

      ui.clear(adjRow);
      adjRow.appendChild(ui.bi({ vi: 'Điểm 13 tuổi (bảng: 159 cm): hiện ' + state.cm13 + ' cm', en: 'Age 13 point (table: 159 cm): now ' + state.cm13 + ' cm' }, 'span'));
      adjRow.appendChild(ui.h('button', {
        type: 'button',
        class: 'kl-btn',
        onclick: function () {
          state.cm13 = Math.max(151, state.cm13 - 2);
          if (state.cm13 === 159) { state.matchedPoint = true; api.done('plot-point'); }
          render();
        }
      }, ui.bi({ vi: '−2 cm', en: '−2 cm' }, 'span')));
      adjRow.appendChild(ui.h('button', {
        type: 'button',
        class: 'kl-btn',
        onclick: function () {
          state.cm13 = Math.min(163, state.cm13 + 2);
          if (state.cm13 === 159) {
            state.matchedPoint = true;
            state.msg = { vi: 'Đúng điểm 13 tuổi = 159 cm rồi! Giờ quan sát đoạn dốc nhất nhé.', en: 'Age 13 = 159 cm matched! Now spot the steepest segment.' };
            api.done('plot-point');
          }
          render();
        }
      }, ui.bi({ vi: '+2 cm', en: '+2 cm' }, 'span')));

      ui.clear(stage);
      var svg = S.el('svg', { viewBox: '0 0 380 236', width: '100%' });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 372, height: 228, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(biSvgText(190, 26, 'Chiều cao Minh (cm, giả sử)', 'Minh height (cm, assumed)', { size: 21, enSize: 18, weight: 800, fill: '#1d4ed8' }));

      svg.appendChild(S.el('line', { x1: 50, y1: 68, x2: 50, y2: 192, stroke: '#475569', 'stroke-width': 2 }));
      svg.appendChild(S.el('line', { x1: 50, y1: 192, x2: 364, y2: 192, stroke: '#475569', 'stroke-width': 2 }));
      svg.appendChild(S.el('text', { x: 44, y: 196, 'text-anchor': 'end', 'font-size': 21, 'font-weight': 700, fill: '#475569', text: '130' }));
      svg.appendChild(S.el('text', { x: 44, y: 78, 'text-anchor': 'end', 'font-size': 21, 'font-weight': 700, fill: '#475569', text: '170' }));

      var pts = curRows.map(function (r, i) { return xOf(i) + ',' + Math.round(yOf(r.cm) * 10) / 10; }).join(' ');
      svg.appendChild(S.el('polyline', { points: pts, fill: 'none', stroke: '#1d4ed8', 'stroke-width': 3.5 }));

      if (state.solvedSteepest && state.cm13 === 159) {
        svg.appendChild(S.el('line', {
          x1: xOf(2), y1: yOf(curRows[2].cm),
          x2: xOf(3), y2: yOf(curRows[3].cm),
          stroke: '#dc2626', 'stroke-width': 5
        }));
      }

      curRows.forEach(function (r, i) {
        var cx = xOf(i), cy = yOf(r.cm);
        var isTarget = r.age === 13;
        svg.appendChild(S.el('circle', {
          cx: cx, cy: cy, r: isTarget ? 6.5 : 5,
          fill: isTarget ? '#c2410c' : '#1d4ed8',
          'data-point': String(r.age)
        }));
        svg.appendChild(S.el('text', { x: cx, y: 220, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#1e293b', text: String(r.age) }));
      });
      stage.appendChild(svg);

      ui.clear(readout);
      var gainTextVi = state.solvedGain ? ('+10 cm' + (state.solvedSteepest ? ' (12 → 13 tuổi)' : '')) : '? cm';
      var gainTextEn = state.solvedGain ? ('+10 cm' + (state.solvedSteepest ? ' (age 12 → 13)' : '')) : '? cm';
      readout.appendChild(ui.bi({
        vi: 'Bảng (cm): 10t:138 · 11t:143 · 12t:149 · 13t:159 · 14t:166 · 15t:170 · Mức tăng lớn nhất: ' + gainTextVi,
        en: 'Table (cm): 10y:138 · 11y:143 · 12y:149 · 13y:159 · 14y:166 · 15y:170 · Largest yearly gain: ' + gainTextEn
      }, 'span'));

      ui.clear(q1Row);
      q1Row.appendChild(ui.bi({ vi: '1) Đoạn nào dốc nhất (Minh lớn nhanh nhất)?', en: '1) Which segment is steepest (fastest growth)?' }, 'span'));
      [
        { v: '11-12', vi: '11 → 12 tuổi', en: 'Age 11 → 12' },
        { v: '12-13', vi: '12 → 13 tuổi', en: 'Age 12 → 13' },
        { v: '14-15', vi: '14 → 15 tuổi', en: 'Age 14 → 15' }
      ].forEach(function (o) {
        q1Row.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.solvedSteepest && o.v === '12-13' ? ' is-on' : ''),
          onclick: function () {
            if (check('check-steepest', o.v)) {
              state.solvedSteepest = true;
              state.cm13 = 159;
              state.msg = { vi: 'Đúng! Đoạn 12 → 13 tuổi dốc đứng nhất, ứng với bước nhảy dậy thì.', en: 'Right! Age 12 → 13 is the steepest segment, matching the puberty spurt.' };
              api.done('check-steepest');
            } else {
              state.msg = { vi: 'Đừng chọn điểm cao nhất (15 tuổi); so mức tăng từng khoảng 1 năm nhé.', en: 'Do not pick the highest dot (age 15); compare the gain of each 1-year step.' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en }, 'span')));
      });

      ui.clear(q2Row);
      q2Row.appendChild(ui.bi({ vi: '2) Trong năm lớn nhanh nhất đó, Minh cao thêm mấy cm?', en: '2) During that fastest year, how many cm did Minh grow?' }, 'span'));
      [
        { v: 7, vi: '7 cm', en: '7 cm' },
        { v: 10, vi: '10 cm', en: '10 cm' },
        { v: 14, vi: '14 cm', en: '14 cm' }
      ].forEach(function (o) {
        q2Row.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.solvedGain && o.v === 10 ? ' is-on' : ''),
          onclick: function () {
            if (check('check-gain', o.v)) {
              state.solvedGain = true;
              state.msg = { vi: 'Chính xác! 159 − 149 = 10 cm trong 1 năm.', en: 'Exact! 159 − 149 = 10 cm in 1 year.' };
              api.done('check-gain');
            } else {
              state.msg = { vi: 'Lấy chiều cao cuối năm trừ chiều cao đầu năm ở đoạn dốc nhất nhé.', en: 'Subtract the start height from the end height of the steepest segment.' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en }, 'span')));
      });

      ui.clear(msgBox);
      msgBox.appendChild(ui.bi(state.msg, 'span'));
    }

    box.appendChild(adjRow);
    box.appendChild(stage);
    box.appendChild(readout);
    box.appendChild(q1Row);
    box.appendChild(q2Row);
    box.appendChild(msgBox);
    host.appendChild(box);
    render();
  }

  mount.model = {
    ROWS: ROWS,
    gain: gain,
    fastestYear: fastestYear,
    check: check
  };

  KL.registerWidget('b7-height-chart/height-line', mount);
})(typeof window !== 'undefined' ? window : globalThis);
