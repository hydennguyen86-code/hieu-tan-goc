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
    if (task.kind === 'compare') {
      var ra = ratio(task.a), rb = ratio(task.b);
      var rel = ra === rb ? 'same' : (rb === ra * 2 ? 'double' : (rb * 2 === ra ? 'half' : 'other'));
      return answer === rel;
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

    [10, 20, 40, 60, 70, 80].forEach(function (t) {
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

    /* Check 1: compare y/x at 20 and 40 turns -> equal */
    var q1Row = ui.h('div', { class: 'p7et-row' });
    var q1Msg = ui.h('div');
    [
      { key: 'same', vi: 'Bằng nhau', en: 'Equal' },
      { key: 'double', vi: 'Gấp đôi', en: 'Doubled' },
      { key: 'half', vi: 'Giảm một nửa', en: 'Halved' }
    ].forEach(function (opt) {
      var b = ui.h('button', {
        class: 'p7et-btn', type: 'button', 'data-k': opt.key,
        onclick: function () {
          var ok = check({ kind: 'compare', a: 20, b: 40 }, opt.key);
          ui.clear(q1Msg);
          if (ok) {
            ctx.done('check-k');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! 4/20 và 8/40 bằng nhau: số vòng gấp đôi thì số ghim cũng gấp đôi.', en: 'Correct! 4/20 and 8/40 are equal: double the turns, double the clips.' }, 'span', 'p7et-ok'));
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Viết hai tỉ số 4/20 và 8/40 rồi rút gọn để so sánh.', en: 'Write the two ratios 4/20 and 8/40, then simplify to compare.' }, 'span', 'p7et-no'));
          }
        }
      }, [ui.bi({ vi: opt.vi, en: opt.en })]);
      q1Row.appendChild(b);
    });

    /* Check 2: clips at 35 turns -> 7 */
    var q2Row = ui.h('div', { class: 'p7et-row' });
    var q2Msg = ui.h('div');
    [7, 8, 175].forEach(function (val) {
      var b = ui.h('button', {
        class: 'p7et-btn', type: 'button', 'data-c35': String(val),
        onclick: function () {
          var ok = check({ kind: 'clips', turns: 35 }, val);
          ui.clear(q2Msg);
          if (ok) {
            ctx.done('check-50');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! 35 vòng là 7 nhóm 5 vòng, mỗi nhóm 1 ghim: 7 ghim.', en: 'Exact! 35 turns is 7 groups of 5 turns, one clip each: 7 clips.' }, 'span', 'p7et-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: 'Thử lại: cứ 5 vòng thêm 1 ghim, vậy 35 vòng được mấy ghim?', en: 'Try again: every 5 turns add 1 clip, so how many for 35 turns?' }, 'span', 'p7et-no'));
          }
        }
      }, [val + '']);
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn số vòng dây quấn (pin 1,5 V, số ghim giả sử):', en: '1. Pick coil turns (1.5 V battery, assumed clips):' }, 'div'));
    rootEl.appendChild(turnRow);
    rootEl.appendChild(barWrap);
    rootEl.appendChild(readout);
    rootEl.appendChild(ui.bi({ vi: '2. Tỉ số y/x ở 20 và 40 vòng thế nào?', en: '2. How do the ratios y/x at 20 and 40 turns compare?' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '3. Dự đoán số ghim hút được tại 35 vòng dây:', en: '3. Predict lifted paperclips at 35 turns:' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function render() {
      turnBtns.forEach(function (it) { it.el.className = 'p7et-btn' + (it.t === turns ? ' on' : ''); });
      var c = clips(turns);
      var sat = turns >= 70;
      ui.clear(barWrap);
      barWrap.appendChild(ui.h('div', {
        style: 'height:100%;background:' + (sat ? '#c2410c' : '#6d28d9') + ';color:#fff;font-weight:700;font-size:16px;display:flex;align-items:center;padding-left:8px;width:' + Math.round((c / 16) * 100) + '%'
      }, [c + '']));
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: turns + ' vòng → ' + c + ' ghim (giả sử) · Tỉ số y/x = ' + c + '/' + turns + (sat ? ' (Lõi sắt bắt đầu bão hoà!)' : ''),
        en: turns + ' turns → ' + c + ' clips (assumed) · Ratio y/x = ' + c + '/' + turns + (sat ? ' (Iron core saturating!)' : '')
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('p7-electromagnet-turns/coil-lab', widget);
})(typeof window !== 'undefined' ? window : globalThis);
