/* s3-plant-needs/bean-pots - Interactive 4 bean pots growth explorer.
 * Assumed illustrative measurements (cm) at days 3, 6, 9.
 * Rule 19, 20, 21 safe: lowercase onclick, ctx.done, array children in h(), class: not className:,
 * SVG font-size >= 18 in viewBox 380x220, decimal comma in VI.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var POTS = {
    A: {
      id: 'A',
      label: { vi: 'Chậu A: Đủ nước + nắng + đất', en: 'Pot A: Water + sun + soil' },
      short: { vi: 'Chậu A (Đủ)', en: 'Pot A (Full)' },
      heights: { 3: 4, 6: 11, 9: 19 },
      leafColor: '#16a34a',
      stemColor: '#15803d',
      stemW: 7,
      status: { vi: 'Thân mập, lá xanh đậm, lớn khoẻ.', en: 'Sturdy stem, dark green leaves, healthy.' }
    },
    B: {
      id: 'B',
      label: { vi: 'Chậu B: Thiếu nước + nắng + đất', en: 'Pot B: Too little water + sun + soil' },
      short: { vi: 'Chậu B (Khô)', en: 'Pot B (Dry)' },
      heights: { 3: 2, 6: 4, 9: 5 },
      leafColor: '#ca8a04',
      stemColor: '#a16207',
      stemW: 4,
      status: { vi: 'Cây rất thấp, lá nhỏ và héo dần.', en: 'Very short, small drooping leaves.' }
    },
    C: {
      id: 'C',
      label: { vi: 'Chậu C: Đủ nước + tủ tối + đất', en: 'Pot C: Water + dark + soil' },
      short: { vi: 'Chậu C (Tối)', en: 'Pot C (Dark)' },
      heights: { 3: 5, 6: 14, 9: 22 },
      leafColor: '#eab308',
      stemColor: '#ca8a04',
      stemW: 3.5,
      status: { vi: 'Cao vống nhưng thân mảnh, lá vàng nhạt.', en: 'Tall and spindly, weak pale yellow leaves.' }
    },
    D: {
      id: 'D',
      label: { vi: 'Chậu D: Đủ nước + nắng + giấy ướt', en: 'Pot D: Water + sun + wet paper' },
      short: { vi: 'Chậu D (Giấy)', en: 'Pot D (Paper)' },
      heights: { 3: 4, 6: 9, 9: 12 },
      leafColor: '#84cc16',
      stemColor: '#65a30d',
      stemW: 5,
      status: { vi: 'Lá xanh nhạt, lớn chậm dần vì thiếu khoáng.', en: 'Pale green leaves, slows down without minerals.' }
    }
  };

  var DAYS = [3, 6, 9];

  function heightAt(pot, day) {
    var p = POTS[pot];
    if (!p) return null;
    var h = p.heights[Number(day)];
    return typeof h === 'number' ? h : null;
  }

  function grew(pot, d1, d2) {
    var h1 = heightAt(pot, d1);
    var h2 = heightAt(pot, d2);
    if (h1 == null || h2 == null) return null;
    return h2 - h1;
  }

  function fairTest(changes) {
    return Number(changes) === 1;
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'grew') {
      return Number(answer) === grew(task.pot, task.d1, task.d2);
    }
    if (task.kind === 'fair') {
      return Boolean(answer) === fairTest(task.changes);
    }
    return false;
  }

  var model = {
    POTS: POTS,
    DAYS: DAYS,
    heightAt: heightAt,
    grew: grew,
    fairTest: fairTest,
    check: check
  };

  function widget(host, ctx) {
    var ui = KL.ui;
    var S = KL.svg;
    ui.addStyle('s3pn-style',
      '.s3pn-box{display:grid;gap:12px}.s3pn-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3pn-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.s3pn-btn.on{background:#15803d;color:#fff;border-color:#15803d}' +
      '.s3pn-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.s3pn-ok{color:#15803d;font-weight:700}.s3pn-no{color:#dc2626;font-weight:700}');

    var pot = 'A', day = 9;
    var seenDark = false, seenHealthy = false, growSolved = false;
    var rootEl = ui.h('div', { class: 's3pn-box' });

    var potRow = ui.h('div', { class: 's3pn-row' });
    var potBtns = [];
    ['A', 'B', 'C', 'D'].forEach(function (id) {
      var b = ui.h('button', {
        class: 's3pn-btn', type: 'button', 'data-pot': id,
        onclick: function () {
          pot = id;
          if (id === 'C') seenDark = true;
          if (id === 'A') seenHealthy = true;
          update();
        }
      }, [ui.bi(POTS[id].short)]);
      potBtns.push({ id: id, el: b });
      potRow.appendChild(b);
    });

    var dayRow = ui.h('div', { class: 's3pn-row' });
    var dayBtns = [];
    DAYS.forEach(function (d) {
      var b = ui.h('button', {
        class: 's3pn-btn', type: 'button', 'data-day': String(d),
        onclick: function () {
          day = d;
          update();
        }
      }, [ui.bi({ vi: 'Ngày ' + d, en: 'Day ' + d })]);
      dayBtns.push({ d: d, el: b });
      dayRow.appendChild(b);
    });

    var svgHost = ui.h('div');
    var readout = ui.h('div', { class: 's3pn-card' });

    /* Task 3: How much did Pot A grow from Day 3 (4 cm) to Day 9 (19 cm)? -> 15 cm */
    var q1Row = ui.h('div', { class: 's3pn-row' });
    var q1Msg = ui.h('div');
    [15, 23, 8].forEach(function (val) {
      var b = ui.h('button', {
        class: 's3pn-btn', type: 'button', 'data-q1': String(val),
        onclick: function () {
          var ok = check({ kind: 'grew', pot: 'A', d1: 3, d2: 9 }, val);
          ui.clear(q1Msg);
          if (ok) {
            growSolved = true;
            ctx.done('check-grow');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! 19 − 4 = 15 cm.', en: 'Right! 19 − 4 = 15 cm.' }, 'span', 's3pn-ok'));
            render();
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Lấy chiều cao ngày 9 (19 cm) trừ ngày 3 (4 cm).', en: 'Subtract Day 3 (4 cm) from Day 9 (19 cm).' }, 'span', 's3pn-no'));
          }
        }
      }, [val + ' cm']);
      q1Row.appendChild(b);
    });

    /* Task 4: Fair test - change 1 or 2 conditions? */
    var q2Row = ui.h('div', { class: 's3pn-row' });
    var q2Msg = ui.h('div');
    [
      [1, 'one', { vi: 'Chỉ đổi 1 điều kiện', en: 'Change only 1 condition' }],
      [2, 'two', { vi: 'Đổi 2 điều kiện cùng lúc', en: 'Change 2 at the same time' }]
    ].forEach(function (it) {
      var b = ui.h('button', {
        class: 's3pn-btn', type: 'button', 'data-q2': it[1],
        onclick: function () {
          var ok = check({ kind: 'fair', changes: it[0] }, true);
          ui.clear(q2Msg);
          if (ok) {
            ctx.done('check-fair');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! Chỉ đổi 1 điều kiện mới biết chính xác do yếu tố nào.', en: 'Exact! Changing 1 condition shows which factor caused the change.' }, 'span', 's3pn-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: 'Đổi 2 thứ cùng lúc thì không biết cây đổi vì thứ nào.', en: 'Changing 2 at once hides which one caused the difference.' }, 'span', 's3pn-no'));
          }
        }
      }, [ui.bi(it[2])]);
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn chậu đậu (số đo giả sử):', en: '1. Pick a bean pot (assumed data):' }, 'div'));
    rootEl.appendChild(potRow);
    rootEl.appendChild(ui.bi({ vi: '2. Chọn ngày đo:', en: '2. Pick the day:' }, 'div'));
    rootEl.appendChild(dayRow);
    rootEl.appendChild(svgHost);
    rootEl.appendChild(readout);
    rootEl.appendChild(ui.bi({ vi: '3. Từ ngày 3 (4 cm) đến ngày 9 (19 cm), Chậu A cao thêm mấy cm?', en: '3. From Day 3 (4 cm) to Day 9 (19 cm), how many cm did Pot A grow?' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '4. Muốn thử xem cây có cần nắng không, ta đổi mấy điều kiện?', en: '4. To test if a plant needs light, how many conditions do you change?' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function drawSvg() {
      ui.clear(svgHost);
      var p = POTS[pot];
      var h = heightAt(pot, day);
      var svg = S.create(380, 220, { alt: { vi: p.label.vi + ', ngày ' + day + ': ' + h + ' cm', en: p.label.en + ', day ' + day + ': ' + h + ' cm' } });
      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 380, height: 220, rx: 14, fill: pot === 'C' ? '#e2e8f0' : '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      /* Ruler on left: 0 to 25 cm -> y from 176 to 36 (5.6 px/cm) */
      svg.appendChild(S.el('line', { x1: 68, y1: 176, x2: 68, y2: 36, stroke: '#475569', 'stroke-width': 2.5 }));
      [0, 10, 20].forEach(function (cm) {
        var yy = 176 - cm * 5.6;
        svg.appendChild(S.el('line', { x1: 60, y1: yy, x2: 74, y2: yy, stroke: '#475569', 'stroke-width': 2 }));
        svg.appendChild(S.el('text', { x: 52, y: yy + 6, 'text-anchor': 'end', 'font-size': 18, 'font-weight': 700, fill: '#334155', text: String(cm) }));
      });
      /* Pot */
      svg.appendChild(S.el('polygon', { points: '150,176 230,176 220,210 160,210', fill: pot === 'D' ? '#bae6fd' : '#c2410c', stroke: '#7c2d12', 'stroke-width': 2 }));
      /* Stem & leaves */
      var topY = Math.round(176 - h * 5.6);
      svg.appendChild(S.el('line', { x1: 190, y1: 176, x2: 190, y2: topY, stroke: p.stemColor, 'stroke-width': p.stemW, 'stroke-linecap': 'round' }));
      svg.appendChild(S.el('ellipse', { cx: 174, cy: topY + 6, rx: 14, ry: 7, fill: p.leafColor }));
      svg.appendChild(S.el('ellipse', { cx: 206, cy: topY + 6, rx: 14, ry: 7, fill: p.leafColor }));
      /* Dashed height guide */
      svg.appendChild(S.el('line', { x1: 68, y1: topY, x2: 185, y2: topY, stroke: '#2563eb', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      /* Height label (font-size >= 20) */
      svg.appendChild(S.el('text', { x: 306, y: 66, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: '#1d4ed8', text: h + ' cm' }));
      svg.appendChild(S.biText(306, 106, { vi: 'Chậu ' + pot, en: 'Pot ' + pot }, { size: 22, gap: 25, weight: 700, fill: '#334155' }));
      svg.appendChild(S.biText(306, 164, { vi: 'Ngày ' + day, en: 'Day ' + day }, { size: 22, gap: 25, weight: 700, fill: '#334155' }));
      svgHost.appendChild(svg);
    }

    function update() {
      if (pot === 'A' && day === 9) { seenHealthy = true; ctx.done('try-pot-a'); }
      if (pot === 'C' && day === 9) { seenDark = true; ctx.done('try-pot-c'); }
      render();
    }

    function render() {
      potBtns.forEach(function (it) { it.el.className = 's3pn-btn' + (it.id === pot ? ' on' : ''); });
      dayBtns.forEach(function (it) { it.el.className = 's3pn-btn' + (it.d === day ? ' on' : ''); });
      drawSvg();
      var p = POTS[pot];
      var h = heightAt(pot, day);
      var diff = grew(pot, 3, day);
      /* Only the sum already solved in task 3: other pots and days would answer s3pn-c2 and s3pn-p1 */
      var showDiff = growSolved && pot === 'A' && day === 9;
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: p.label.vi + ' — Ngày ' + day + ': ' + h + ' cm' + (showDiff ? ' (tăng ' + diff + ' cm từ ngày 3). ' : '. ') + p.status.vi,
        en: p.label.en + ' — Day ' + day + ': ' + h + ' cm' + (showDiff ? ' (+' + diff + ' cm since Day 3). ' : '. ') + p.status.en
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('s3-plant-needs/bean-pots', widget);
})(typeof window !== 'undefined' ? window : globalThis);
