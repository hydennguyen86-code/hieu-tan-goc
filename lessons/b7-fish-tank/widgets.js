/* b7-fish-tank/tank-lab - Rectangular fish tank volume, surface area & assumed fish capacity explorer.
 * Rule 19 & 20 safe: lowercase onclick, ctx.done, array children in h(), class: not className:, no .children.forEach.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function volumeL(l, w, h) {
    return Math.round(Number(l) * Number(w) * Number(h) * 100) / 100;
  }

  function surfaceDm2(l, w) {
    return Math.round(Number(l) * Number(w) * 100) / 100;
  }

  /* Assumed classroom rule: 5 L per small fish (giả sử) */
  function maxFish(volL) {
    return Math.floor(Number(volL) / 5);
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'volume') {
      return Math.abs(Number(answer) - volumeL(task.l, task.w, task.h)) < 0.01;
    }
    if (task.kind === 'wider') {
      var sA = surfaceDm2(task.a.l, task.a.w);
      var sB = surfaceDm2(task.b.l, task.b.w);
      var exp = sA > sB ? 'a' : (sB > sA ? 'b' : 'equal');
      return String(answer) === exp;
    }
    return false;
  }

  var model = {
    volumeL: volumeL,
    surfaceDm2: surfaceDm2,
    maxFish: maxFish,
    check: check
  };

  function widget(host, ctx) {
    var ui = KL.ui;
    ui.addStyle('b7ft-style',
      '.b7ft-box{display:grid;gap:12px}.b7ft-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.b7ft-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.b7ft-btn.on{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.b7ft-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.b7ft-ok{color:#15803d;font-weight:700}.b7ft-no{color:#dc2626;font-weight:700}');

    var st = { l: 4, w: 3, h: 3 };
    var rootEl = ui.h('div', { class: 'b7ft-box' });
    var btnGroups = { l: [], w: [], h: [] };

    function makePicker(key, vals, labelObj) {
      var row = ui.h('div', { class: 'b7ft-row' }, [ui.bi(labelObj)]);
      vals.forEach(function (v) {
        var b = ui.h('button', {
          class: 'b7ft-btn', type: 'button', 'data-dim': key + '-' + v,
          onclick: function () {
            st[key] = v;
            if (st.l === 5 && st.w === 3 && st.h === 3) ctx.done('set-45l');
            if (st.l >= 6) ctx.done('widen-surface');
            render();
          }
        }, [v + ' dm']);
        btnGroups[key].push({ v: v, el: b });
        row.appendChild(b);
      });
      return row;
    }

    var lRow = makePicker('l', [4, 5, 6], { vi: 'Dài l:', en: 'Length l:' });
    var wRow = makePicker('w', [2, 3, 4], { vi: 'Rộng w:', en: 'Width w:' });
    var hRow = makePicker('h', [2, 3, 4], { vi: 'Mực nước h:', en: 'Water depth h:' });
    var readout = ui.h('div', { class: 'b7ft-card' });

    /* Check 1: 5 x 3 x 3 = 45 L */
    var q1Row = ui.h('div', { class: 'b7ft-row' });
    var q1Msg = ui.h('div');
    [45, 60, 15].forEach(function (val) {
      var b = ui.h('button', {
        class: 'b7ft-btn', type: 'button', 'data-vol': String(val),
        onclick: function () {
          var ok = check({ kind: 'volume', l: 5, w: 3, h: 3 }, val);
          ui.clear(q1Msg);
          if (ok) {
            ctx.done('check-vol');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! 5 × 3 × 3 = 45 dm³ = 45 lít.', en: 'Right! 5 × 3 × 3 = 45 dm³ = 45 L.' }, 'span', 'b7ft-ok'));
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Nhân dài × rộng × mực nước: 5 × 3 × 3.', en: 'Multiply 5 × 3 × 3.' }, 'span', 'b7ft-no'));
          }
        }
      }, [val + ' L']);
      q1Row.appendChild(b);
    });

    /* Check 2: wider surface among two 36-L tanks */
    var q2Row = ui.h('div', { class: 'b7ft-row' });
    var q2Msg = ui.h('div');
    [
      ['a', { vi: 'Bể 6×3×2 dm (mặt 18 dm²)', en: '6×3×2 dm tank (18 dm²)' }],
      ['b', { vi: 'Bể 3×3×4 dm (mặt 9 dm²)', en: '3×3×4 dm tank (9 dm²)' }]
    ].forEach(function (it) {
      var b = ui.h('button', {
        class: 'b7ft-btn', type: 'button', 'data-surf': it[0],
        onclick: function () {
          var ok = check({ kind: 'wider', a: { l: 6, w: 3 }, b: { l: 3, w: 3 } }, it[0]);
          ui.clear(q2Msg);
          if (ok) {
            ctx.done('check-surf');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! Mặt thoáng 18 dm² rộng gấp đôi 9 dm² nên trao đổi O₂ tốt hơn.', en: 'Exact! 18 dm² surface is double 9 dm², giving better O₂ exchange.' }, 'span', 'b7ft-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: 'So diện tích mặt thoáng S = dài × rộng (18 so với 9).', en: 'Compare surface area S = l × w (18 vs 9).' }, 'span', 'b7ft-no'));
          }
        }
      }, [ui.bi(it[1])]);
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chỉnh kích thước bể và mực nước (dm):', en: '1. Adjust tank base and water depth (dm):' }, 'div'));
    rootEl.appendChild(lRow);
    rootEl.appendChild(wRow);
    rootEl.appendChild(hRow);
    rootEl.appendChild(readout);
    rootEl.appendChild(ui.bi({ vi: '2. Bể dài 5 dm, rộng 3 dm, mực nước 3 dm chứa bao nhiêu lít?', en: '2. How many liters in a 5 × 3 × 3 dm tank?' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '3. Trong hai bể 36 lít, bể nào có mặt thoáng lớn hơn?', en: '3. Between two 36 L tanks, which has larger surface area?' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function render() {
      ['l', 'w', 'h'].forEach(function (k) {
        btnGroups[k].forEach(function (it) {
          it.el.className = 'b7ft-btn' + (it.v === st[k] ? ' on' : '');
        });
      });
      var v = volumeL(st.l, st.w, st.h);
      var s = surfaceDm2(st.l, st.w);
      var f = maxFish(v);
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: 'Thể tích V = ' + st.l + '×' + st.w + '×' + st.h + ' = ' + v + ' lít · Mặt thoáng S = ' + s + ' dm² · Giả sử 5 lít/con (tuỳ loài): ' + f + ' con.',
        en: 'Volume V = ' + st.l + '×' + st.w + '×' + st.h + ' = ' + v + ' L · Surface S = ' + s + ' dm² · Assumed 5 L/fish (varies by species): ' + f + ' fish.'
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('b7-fish-tank/tank-lab', widget);
})(typeof window !== 'undefined' ? window : globalThis);
