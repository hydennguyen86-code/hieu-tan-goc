/* s3-pulse-count widget: 15-second pulse counter x 4 + live comparison table.
 * Rule 19 safe: no .children.forEach / .childNodes.forEach / .children.pop.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function perMinute(count15) { return Number(count15) * 4; }
  function diff(a, b) { return Number(b) - Number(a); }
  function maxRow(rows, key) {
    if (!rows || !rows.length) return null;
    var k = key || 'bpm', best = rows[0];
    for (var i = 1; i < rows.length; i++) if (rows[i][k] > best[k]) best = rows[i];
    return best;
  }
  function minRow(rows, key) {
    if (!rows || !rows.length) return null;
    var k = key || 'bpm', best = rows[0];
    for (var i = 1; i < rows.length; i++) if (rows[i][k] < best[k]) best = rows[i];
    return best;
  }
  function check(task, answer) {
    if (!task) return { ok: false };
    if (task.kind === 'perMinute') {
      var exp = perMinute(task.count15);
      return { ok: Number(answer) === exp, expected: exp };
    }
    if (task.kind === 'diff') {
      var d = diff(task.rest, task.run);
      return { ok: Number(answer) === d, expected: d };
    }
    return { ok: false };
  }

  var model = {
    perMinute: perMinute,
    diff: diff,
    maxRow: maxRow,
    minRow: minRow,
    check: check
  };

  function widget(host, api) {
    var ui = KL.ui;
    ui.addStyle('s3pc-style',
      '.s3pc-box{display:grid;gap:12px}.s3pc-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3pc-btn{padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.s3pc-btn.on{background:#dc2626;color:#fff;border-color:#dc2626}' +
      '.s3pc-tap{background:#fef2f2;border-color:#dc2626;color:#991b1b}' +
      '.s3pc-tbl{width:100%;border-collapse:collapse;background:#fff;border-radius:10px;overflow:hidden}' +
      '.s3pc-tbl th,.s3pc-tbl td{border:1px solid #cbd5e1;padding:6px 10px;text-align:center}' +
      '.s3pc-tbl th{background:#eff6ff;color:#1d4ed8}' +
      '.s3pc-ok{color:#15803d;font-weight:700}.s3pc-no{color:#dc2626;font-weight:700}');

    var mode = 'rest';
    var count15 = 21;
    var rows = [];

    var rootEl = ui.h('div.s3pc-box');
    var modeRow = ui.h('div.s3pc-row');
    var modeBtns = [];
    [['rest', { vi: 'Ngồi nghỉ', en: 'Resting' }, 21], ['run', { vi: 'Sau chạy nhẹ', en: 'After jog' }, 30]].forEach(function (item) {
      var b = ui.h('button.s3pc-btn', {
        type: 'button', 'data-mode': item[0],
        onclick: function () { mode = item[0]; count15 = item[2]; render(); }
      }, ui.bi(item[1]));
      modeBtns.push({ id: item[0], el: b });
      modeRow.appendChild(b);
    });

    var ctrlRow = ui.h('div.s3pc-row');
    var tapBtn = ui.h('button.s3pc-btn.s3pc-tap', {
      type: 'button', 'data-action': 'tap',
      onclick: function () { count15 = Math.min(40, count15 + 1); render(); }
    }, ui.bi({ vi: '+1 nhịp (15 s)', en: '+1 beat (15 s)' }));
    var minusBtn = ui.h('button.s3pc-btn', {
      type: 'button', 'data-action': 'minus',
      onclick: function () { count15 = Math.max(15, count15 - 1); render(); }
    }, ui.bi({ vi: '−1 nhịp', en: '−1 beat' }));
    var addBtn = ui.h('button.s3pc-btn', {
      type: 'button', 'data-action': 'add',
      onclick: function () {
        rows.push({ mode: mode, count15: count15, bpm: perMinute(count15) });
        if (mode === 'rest') api.done('add-rest');
        if (mode === 'run') api.done('add-run');
        render();
      }
    }, ui.bi({ vi: 'Tính × 4 & ghi bảng', en: '× 4 & add row' }));
    ctrlRow.appendChild(minusBtn);
    ctrlRow.appendChild(tapBtn);
    ctrlRow.appendChild(addBtn);

    var readout = ui.h('div');
    var tableWrap = ui.h('div');

    var q1Row = ui.h('div.s3pc-row');
    var q1Msg = ui.h('div');
    [22, 44, 88].forEach(function (val) {
      var b = ui.h('button.s3pc-btn', {
        type: 'button', 'data-q1': String(val),
        onclick: function () {
          var r = check({ kind: 'perMinute', count15: 22 }, val);
          ui.clear(q1Msg);
          if (r.ok) {
            api.done('check-mul');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! 22 × 4 = 88 lần/phút.', en: 'Right! 22 × 4 = 88 bpm.' }, 'span', 's3pc-ok'));
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Nhớ nhân 4: 22 × 4 = 88 lần/phút.', en: 'Remember × 4: 22 × 4 = 88 bpm.' }, 'span', 's3pc-no'));
          }
        }
      }, String(val));
      q1Row.appendChild(b);
    });

    var q2Row = ui.h('div.s3pc-row');
    var q2Msg = ui.h('div');
    [24, 36, 48].forEach(function (val) {
      var b = ui.h('button.s3pc-btn', {
        type: 'button', 'data-q2': String(val),
        onclick: function () {
          var r = check({ kind: 'diff', rest: 84, run: 120 }, val);
          ui.clear(q2Msg);
          if (r.ok) {
            api.done('check-diff');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! 120 − 84 = 36 lần/phút.', en: 'Spot on! 120 − 84 = 36 bpm.' }, 'span', 's3pc-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: 'Lấy 120 trừ 84 nhé.', en: 'Subtract 84 from 120.' }, 'span', 's3pc-no'));
          }
        }
      }, String(val));
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn trạng thái rồi chỉnh số nhịp đếm trong 15 giây:', en: '1. Choose state and set 15-second beat count:' }, 'div'));
    rootEl.appendChild(modeRow);
    rootEl.appendChild(ctrlRow);
    rootEl.appendChild(readout);
    rootEl.appendChild(tableWrap);
    rootEl.appendChild(ui.bi({ vi: '2. Đếm 15 giây được 22 nhịp → 1 phút bao nhiêu?', en: '2. 22 beats in 15 s → how many bpm?' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '3. Nghỉ 84, sau chạy 120 → tăng bao nhiêu lần/phút?', en: '3. Rest 84, after jog 120 → increase by?' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function render() {
      modeBtns.forEach(function (it) {
        it.el.className = 's3pc-btn' + (it.id === mode ? ' on' : '');
      });
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: '15 giây: ' + count15 + ' nhịp  →  1 phút: ' + count15 + ' × 4 = ' + perMinute(count15) + ' lần/phút.',
        en: '15 s: ' + count15 + ' beats  →  1 min: ' + count15 + ' × 4 = ' + perMinute(count15) + ' bpm.'
      }, 'strong'));

      ui.clear(tableWrap);
      if (!rows.length) {
        tableWrap.appendChild(ui.bi({ vi: 'Bảng đang trống — bấm "Tính × 4 & ghi bảng" để thêm dòng.', en: 'Table is empty — click "× 4 & add row".' }, 'div'));
        return;
      }
      var tbl = ui.h('table.s3pc-tbl');
      var thead = ui.h('tr', null, [
        ui.h('th', null, ui.bi({ vi: 'Trạng thái', en: 'State' })),
        ui.h('th', null, ui.bi({ vi: '15 giây', en: '15 s' })),
        ui.h('th', null, ui.bi({ vi: 'Lần/phút (× 4)', en: 'bpm (× 4)' }))
      ]);
      tbl.appendChild(thead);
      rows.forEach(function (r) {
        var lbl = r.mode === 'rest' ? { vi: 'Ngồi nghỉ', en: 'Resting' } : { vi: 'Sau chạy nhẹ', en: 'After jog' };
        tbl.appendChild(ui.h('tr', null, [
          ui.h('td', null, ui.bi(lbl)),
          ui.h('td', { text: String(r.count15) }),
          ui.h('td', { text: String(r.bpm) })
        ]));
      });
      tableWrap.appendChild(tbl);
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('s3-pulse-count/pulse-table', widget);
})(typeof window !== 'undefined' ? window : globalThis);
