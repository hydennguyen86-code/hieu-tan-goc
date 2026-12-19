/* s3-sun-shadow widget: Sun & shadow explorer (pure model + interactive stick/shadow SVG).
 * Rule 19 safe: no .children.forEach / .childNodes.forEach / .children.pop.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var HOURS = [7, 9, 12, 15, 17];
  /* Assumed illustrative shadow lengths (cm) for a 100 cm vertical stick */
  var LENGTHS = { 7: 150, 9: 80, 12: 20, 15: 85, 17: 160 };

  function sunSide(hour) {
    if (hour < 11) return 'east';
    if (hour <= 13) return 'overhead';
    return 'west';
  }
  function shadowSide(hour) {
    if (hour < 11) return 'west';
    if (hour <= 13) return 'short';
    return 'east';
  }
  function shadowLength(hour) {
    return LENGTHS[hour] != null ? LENGTHS[hour] : 80;
  }
  function check(task, answer) {
    if (!task) return { ok: false };
    if (task.kind === 'direction') {
      var expected = shadowSide(task.hour);
      return { ok: answer === expected, expected: expected };
    }
    if (task.kind === 'diff') {
      var d = Math.abs(shadowLength(task.h1) - shadowLength(task.h2));
      return { ok: Number(answer) === d, expected: d };
    }
    return { ok: false };
  }

  var model = {
    HOURS: HOURS,
    sunSide: sunSide,
    shadowSide: shadowSide,
    shadowLength: shadowLength,
    check: check
  };

  var DIR_LABELS = {
    west: { vi: 'Phía tây', en: 'West' },
    short: { vi: 'Ngắn ngay dưới que', en: 'Short under stick' },
    east: { vi: 'Phía đông', en: 'East' }
  };

  function widget(host, api) {
    var ui = KL.ui, svg = KL.svg;
    ui.addStyle('s3ss-style',
      '.s3ss-box{display:grid;gap:12px}.s3ss-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3ss-btn{padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.s3ss-btn.on{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.s3ss-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px}' +
      '.s3ss-ok{color:#15803d;font-weight:700}.s3ss-no{color:#dc2626;font-weight:700}');

    var hour = 7;
    var rootEl = ui.h('div.s3ss-box');
    var hourRow = ui.h('div.s3ss-row');
    var hourBtns = [];
    HOURS.forEach(function (hr) {
      var b = ui.h('button.s3ss-btn', {
        type: 'button', 'data-hour': String(hr),
        onclick: function () {
          hour = hr;
          if (hr === 7 || hr === 9) api.done('pick-morning');
          if (hr === 12) api.done('pick-noon');
          if (hr === 15 || hr === 17) api.done('pick-afternoon');
          render();
        }
      }, ui.bi({ vi: hr + ' giờ', en: hr + ':00' }));
      hourBtns.push({ hr: hr, el: b });
      hourRow.appendChild(b);
    });

    var stage = ui.h('div.s3ss-card');
    var info = ui.h('div');
    var quizRow = ui.h('div.s3ss-row');
    var msg = ui.h('div');

    ['west', 'short', 'east'].forEach(function (dir) {
      var qb = ui.h('button.s3ss-btn', {
        type: 'button', 'data-dir': dir,
        onclick: function () {
          var res = check({ kind: 'direction', hour: hour }, dir);
          ui.clear(msg);
          if (res.ok) {
            api.done('check-dir');
            msg.appendChild(ui.bi({
              vi: 'Đúng rồi! Lúc ' + hour + ' giờ, bóng ở: ' + DIR_LABELS[dir].vi + '.',
              en: 'Correct! At ' + hour + ':00, the shadow is: ' + DIR_LABELS[dir].en + '.'
            }, 'span', 's3ss-ok'));
          } else {
            msg.appendChild(ui.bi({
              vi: 'Chưa đúng. Nhìn xem vệt bóng xám trên mặt đất đang chỉ về phía nào nhé.',
              en: 'Not quite. Check which side the grey shadow on the ground points to.'
            }, 'span', 's3ss-no'));
          }
        }
      }, ui.bi(DIR_LABELS[dir]));
      quizRow.appendChild(qb);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn giờ trong ngày (độ dài bóng là số giả sử):', en: '1. Pick a time of day (assumed shadow lengths):' }, 'div'));
    rootEl.appendChild(hourRow);
    rootEl.appendChild(stage);
    rootEl.appendChild(info);
    rootEl.appendChild(ui.bi({ vi: '2. Bóng que lúc này nằm ở đâu?', en: '2. Where is the stick shadow now?' }, 'div'));
    rootEl.appendChild(quizRow);
    rootEl.appendChild(msg);
    host.appendChild(rootEl);

    function render() {
      hourBtns.forEach(function (item) {
        item.el.className = 's3ss-btn' + (item.hr === hour ? ' on' : '');
      });
      ui.clear(stage);
      ui.clear(info);

      var len = shadowLength(hour);
      var side = shadowSide(hour);
      var sunPos = { 7: [340, 74], 9: [290, 42], 12: [200, 30], 15: [110, 42], 17: [60, 74] }[hour];
      var shPx = Math.round(len * 0.85);
      var x2 = side === 'west' ? 200 - shPx : (side === 'east' ? 200 + shPx : 200 + 14);

      var pic = svg.el('svg', { viewBox: '0 0 400 180', style: 'width:100%;max-width:400px;display:block;margin:0 auto' }, [
        svg.el('rect', { x: 0, y: 0, width: 400, height: 128, rx: 10, fill: '#eff6ff' }),
        svg.el('rect', { x: 0, y: 128, width: 400, height: 52, rx: 8, fill: '#fef3c7' }),
        svg.el('circle', { cx: sunPos[0], cy: sunPos[1], r: 18, fill: '#f59e0b', stroke: '#c2410c', 'stroke-width': 2.5 }),
        svg.el('line', { x1: sunPos[0], y1: sunPos[1] + 18, x2: 200, y2: 128, stroke: '#f59e0b', 'stroke-width': 2, 'stroke-dasharray': '5,5' }),
        svg.el('line', { x1: 200, y1: 68, x2: 200, y2: 132, stroke: '#78350f', 'stroke-width': 7, 'stroke-linecap': 'round' }),
        svg.el('line', { x1: 200, y1: 132, x2: x2, y2: 132, stroke: '#475569', 'stroke-width': 9, 'stroke-linecap': 'round' }),
        svg.el('text', { x: 34, y: 162, 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: 'Tây / W' }),
        svg.el('text', { x: 312, y: 162, 'font-size': 18, 'font-weight': 800, fill: '#c2410c', text: 'Đông / E' })
      ]);
      stage.appendChild(pic);

      info.appendChild(ui.bi({
        vi: 'Lúc ' + hour + ' giờ: độ dài bóng giả sử = ' + len + ' cm.',
        en: 'At ' + hour + ':00: assumed shadow length = ' + len + ' cm.'
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('s3-sun-shadow/sun-dial', widget);
})(typeof window !== 'undefined' ? window : globalThis);
