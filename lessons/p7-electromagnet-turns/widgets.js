/* p7-electromagnet-turns/coil-lab - Deterministic electromagnet coil turns vs paperclips simulator.
 * Rule 19 & 20 safe: lowercase onclick, ctx.done, array children in h(), class: not className:, no .children.forEach.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Fixed assumed experimental clip counts (linear k=0.2 up to 60 turns, saturation at 70-80) */
  var CLIPS_TABLE = {
    10: 2,
    20: 4,
    30: 6,
    40: 8,
    50: 10,
    60: 12,
    70: 13,
    80: 14
  };

  function clips(turns) {
    var t = Number(turns);
    if (t in CLIPS_TABLE) return CLIPS_TABLE[t];
    if (t <= 60) return Math.round(t * 0.2);
    return 14;
  }

  function ratio(turns, clipsVal) {
    var t = Number(turns);
    if (!t) return 0;
    var c = clipsVal != null ? Number(clipsVal) : clips(t);
    return Math.round((c / t) * 1000) / 1000;
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'ratio') {
      return Math.abs(Number(answer) - ratio(task.turns, clips(task.turns))) < 0.005;
    }
    if (task.kind === 'clips') {
      return Number(answer) === clips(task.turns);
    }
    return false;
  }

  var model = {
    CLIPS_TABLE: CLIPS_TABLE,
    clips: clips,
    ratio: ratio,
    check: check
  };

  function widget(host, ctx) {
    var ui = KL.ui;
    ui.addStyle('p7et-style',
      '.p7et-box{display:grid;gap:12px}.p7et-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.p7et-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.p7et-btn.on{background:#6d28d9;color:#fff;border-color:#6d28d9}' +
      '.p7et-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.p7et-bar{height:24px;border-radius:8px;background:#e2e8f0;border:1.5px solid #94a3b8;overflow:hidden}' +
      '.p7et-ok{color:#15803d;font-weight:700}.p7et-no{color:#dc2626;font-weight:700}');

    var turns = 20;
    var rootEl = ui.h('div', { class: 'p7et-box' });
    var turnRow = ui.h('div', { class: 'p7et-row' });
    var turnBtns = [];

    [10, 20, 30, 40, 50, 60, 70, 80].forEach(function (t) {
      var b = ui.h('button', {
        class: 'p7et-btn', type: 'button', 'data-turns': String(t),
        onclick: function () {
          turns = t;
          if (t === 40 || t === 60) ctx.done('try-linear');
          if (t >= 70) ctx.done('try-sat');
          render();
        }
      }, [t + '']);
      turnBtns.push({ t: t, el: b });
      turnRow.appendChild(b);
    });

    var barWrap = ui.h('div', { class: 'p7et-bar' });
    var readout = ui.h('div', { class: 'p7et-card' });

    /* Check 1: k = y/x in 10-60 range -> 0.2 */
    var q1Row = ui.h('div', { class: 'p7et-row' });
    var q1Msg = ui.h('div');
    [0.2, 5, 0.5].forEach(function (val) {
      var b = ui.h('button', {
        class: 'p7et-btn', type: 'button', 'data-k': String(val),
        onclick: function () {
          var ok = check({ kind: 'ratio', turns: 40 }, val);
          ui.clear(q1Msg);
          if (ok) {
            ctx.done('check-k');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! k = 8 / 40 = 0,2 (tỉ số không đổi trong 10–60 vòng).', en: 'Right! k = 8 / 40 = 0.2 (constant in 10–60 turns).' }, 'span', 'p7et-ok'));
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Tính k = số ghim ÷ số vòng = 8 ÷ 40.', en: 'Compute k = clips ÷ turns = 8 ÷ 40.' }, 'span', 'p7et-no'));
          }
        }
      }, [String(val)]);
      q1Row.appendChild(b);
    });

    /* Check 2: clips at 50 turns -> 10 */
    var q2Row = ui.h('div', { class: 'p7et-row' });
    var q2Msg = ui.h('div');
    [10, 12, 25].forEach(function (val) {
      var b = ui.h('button', {
        class: 'p7et-btn', type: 'button', 'data-c50': String(val),
        onclick: function () {
          var ok = check({ kind: 'clips', turns: 50 }, val);
          ui.clear(q2Msg);
          if (ok) {
            ctx.done('check-50');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! y = 0,2 × 50 = 10 ghim giấy.', en: 'Exact! y = 0.2 × 50 = 10 paperclips.' }, 'span', 'p7et-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: 'Thử lại: nhân 0,2 với 50 vòng.', en: 'Try again: 0.2 × 50.' }, 'span', 'p7et-no'));
          }
        }
      }, [val + '']);
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn số vòng dây quấn (pin 1,5 V, số ghim giả sử):', en: '1. Pick coil turns (1.5 V battery, assumed clips):' }, 'div'));
    rootEl.appendChild(turnRow);
    rootEl.appendChild(barWrap);
    rootEl.appendChild(readout);
    rootEl.appendChild(ui.bi({ vi: '2. Trong khoảng 10–60 vòng, hệ số tỉ lệ k = y/x bằng bao nhiêu?', en: '2. In 10–60 turns, what is the ratio k = y/x?' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '3. Dự đoán số ghim hút được tại 50 vòng dây:', en: '3. Predict lifted paperclips at 50 turns:' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function render() {
      turnBtns.forEach(function (it) { it.el.className = 'p7et-btn' + (it.t === turns ? ' on' : ''); });
      var c = clips(turns);
      var r = ratio(turns, c);
      var sat = turns >= 70;
      ui.clear(barWrap);
      barWrap.appendChild(ui.h('div', {
        style: 'height:100%;background:' + (sat ? '#c2410c' : '#6d28d9') + ';color:#fff;font-weight:700;font-size:16px;display:flex;align-items:center;padding-left:8px;width:' + Math.round((c / 16) * 100) + '%'
      }, [c + '']));
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: turns + ' vòng → ' + c + ' ghim (giả sử) · Tỉ số y/x = ' + String(r).replace('.', ',') + (sat ? ' (Lõi sắt bắt đầu bão hoà!)' : ' (Tỉ lệ thuận k = 0,2)'),
        en: turns + ' turns → ' + c + ' clips (assumed) · Ratio y/x = ' + r + (sat ? ' (Iron core saturating!)' : ' (Direct proportion k = 0.2)')
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('p7-electromagnet-turns/coil-lab', widget);
})(typeof window !== 'undefined' ? window : globalThis);
