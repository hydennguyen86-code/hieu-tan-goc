/* s3-sleep-hours/sleep-clock - 24-hour overnight sleep counter & healthy-sleep checker.
 * Rule 19 & 20 safe: lowercase onclick, ctx.done, array children in h(), class: not className:, no .children.forEach.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function hoursBetween(bed, wake) {
    var b = Number(bed), w = Number(wake);
    var h = w >= b ? (w - b) : ((24 - b) + w);
    return Math.round(h * 10) / 10;
  }

  function enough(hours) {
    var h = Number(hours);
    return h >= 9 && h <= 12;
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'hours') {
      return Math.abs(Number(answer) - hoursBetween(task.bed, task.wake)) < 0.01;
    }
    if (task.kind === 'enough') {
      return Boolean(answer) === enough(hoursBetween(task.bed, task.wake));
    }
    return false;
  }

  var model = {
    hoursBetween: hoursBetween,
    enough: enough,
    check: check
  };

  function widget(host, ctx) {
    var ui = KL.ui;
    ui.addStyle('s3sh-style',
      '.s3sh-box{display:grid;gap:12px}.s3sh-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3sh-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.s3sh-btn.on{background:#6d28d9;color:#fff;border-color:#6d28d9}' +
      '.s3sh-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.s3sh-bar{display:flex;height:28px;border-radius:8px;overflow:hidden;border:1.5px solid #94a3b8;background:#e2e8f0}' +
      '.s3sh-ok{color:#15803d;font-weight:700}.s3sh-no{color:#dc2626;font-weight:700}');

    var bed = 21, wake = 6;
    var rootEl = ui.h('div', { class: 's3sh-box' });

    var bedRow = ui.h('div', { class: 's3sh-row' });
    var bedBtns = [];
    [20, 21, 21.5, 22, 22.5, 23].forEach(function (hr) {
      var lbl = (hr % 1 === 0) ? (hr + ':00') : (Math.floor(hr) + ':30');
      var b = ui.h('button', {
        class: 's3sh-btn', type: 'button', 'data-bed': String(hr),
        onclick: function () {
          bed = hr;
          update();
        }
      }, [lbl]);
      bedBtns.push({ hr: hr, el: b });
      bedRow.appendChild(b);
    });

    var wakeRow = ui.h('div', { class: 's3sh-row' });
    var wakeBtns = [];
    [5.5, 6, 6.5, 7].forEach(function (hr) {
      var lbl = (hr % 1 === 0) ? (hr + ':00') : (Math.floor(hr) + ':30');
      var b = ui.h('button', {
        class: 's3sh-btn', type: 'button', 'data-wake': String(hr),
        onclick: function () {
          wake = hr;
          update();
        }
      }, [lbl]);
      wakeBtns.push({ hr: hr, el: b });
      wakeRow.appendChild(b);
    });

    var readout = ui.h('div', { class: 's3sh-card' });
    var barWrap = ui.h('div', { class: 's3sh-bar' });

    /* Check 1: 20:00 to 7:00 = 11 h */
    var q1Row = ui.h('div', { class: 's3sh-row' });
    var q1Msg = ui.h('div');
    [11, 13, 7].forEach(function (val) {
      var b = ui.h('button', {
        class: 's3sh-btn', type: 'button', 'data-q1': String(val),
        onclick: function () {
          var ok = check({ kind: 'hours', bed: 20, wake: 7 }, val);
          ui.clear(q1Msg);
          if (ok) {
            ctx.done('check-9h');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! (24 − 20) + 7 = 11 giờ.', en: 'Right! (24 − 20) + 7 = 11 hours.' }, 'span', 's3sh-ok'));
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Nhớ tách qua 24 giờ: 4 + 7 = 11 giờ.', en: 'Split at 24:00: 4 + 7 = 11 hours.' }, 'span', 's3sh-no'));
          }
        }
      }, [val + ' h']);
      q1Row.appendChild(b);
    });

    /* Check 2: 23:00 to 6:00 (7 h) -> not enough */
    var q2Row = ui.h('div', { class: 's3sh-row' });
    var q2Msg = ui.h('div');
    [
      [false, 'no', { vi: 'Chưa đủ (7 giờ < 9 giờ)', en: 'Not enough (7 h < 9 h)' }],
      [true, 'yes', { vi: 'Đủ giấc rồi', en: 'Enough sleep' }]
    ].forEach(function (it) {
      var b = ui.h('button', {
        class: 's3sh-btn', type: 'button', 'data-q2': it[1],
        onclick: function () {
          var ok = check({ kind: 'enough', bed: 23, wake: 6 }, it[0]);
          ui.clear(q2Msg);
          if (ok) {
            ctx.done('check-enough');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! 7 giờ chưa đủ mức 9–12 giờ cho tuổi 6–12.', en: 'Exact! 7 hours is below the 9–12 hour range.' }, 'span', 's3sh-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: '23 giờ đến 6 giờ chỉ có 7 giờ, nhỏ hơn 9 giờ.', en: '23:00 to 6:00 is only 7 hours, under 9.' }, 'span', 's3sh-no'));
          }
        }
      }, [ui.bi(it[2])]);
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn giờ đi ngủ (tối):', en: '1. Pick bedtime (evening):' }, 'div'));
    rootEl.appendChild(bedRow);
    rootEl.appendChild(ui.bi({ vi: '2. Chọn giờ thức dậy (sáng):', en: '2. Pick wake-up time (morning):' }, 'div'));
    rootEl.appendChild(wakeRow);
    rootEl.appendChild(barWrap);
    rootEl.appendChild(readout);
    rootEl.appendChild(ui.bi({ vi: '3. Ngủ từ 20:00 đến 7:00 sáng là mấy giờ?', en: '3. How many hours from 20:00 to 7:00 AM?' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '4. Ngủ từ 23:00 đến 6:00 sáng có đủ giấc không?', en: '4. Is sleeping 23:00 to 6:00 AM enough?' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function update() {
      var h = hoursBetween(bed, wake);
      if (enough(h)) ctx.done('try-enough');
      if (bed >= 22 && !enough(h)) ctx.done('try-short');
      render();
    }

    function render() {
      bedBtns.forEach(function (it) { it.el.className = 's3sh-btn' + (it.hr === bed ? ' on' : ''); });
      wakeBtns.forEach(function (it) { it.el.className = 's3sh-btn' + (it.hr === wake ? ' on' : ''); });
      var beforeMid = Math.round((24 - bed) * 10) / 10;
      var h = hoursBetween(bed, wake);
      var ok = enough(h);

      ui.clear(barWrap);
      var seg1 = ui.h('div', { style: 'background:#7c3aed;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;width:' + Math.round((beforeMid / 14) * 100) + '%' }, [beforeMid + 'h']);
      var seg2 = ui.h('div', { style: 'background:#16a34a;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;width:' + Math.round((wake / 14) * 100) + '%' }, [wake + 'h']);
      barWrap.appendChild(seg1);
      barWrap.appendChild(seg2);

      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: 'Trước nửa đêm: ' + beforeMid + ' giờ + Sau nửa đêm: ' + wake + ' giờ = ' + h + ' giờ → ' + (ok ? 'Đủ giấc (9–12 giờ)!' : 'Chưa đủ giấc (< 9 giờ).'),
        en: 'Before midnight: ' + beforeMid + ' h + After midnight: ' + wake + ' h = ' + h + ' h → ' + (ok ? 'Enough sleep (9–12 h)!' : 'Not enough (< 9 h).')
      }, 'strong', ok ? 's3sh-ok' : 's3sh-no'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('s3-sleep-hours/sleep-clock', widget);
})(typeof window !== 'undefined' ? window : globalThis);
