/* s3-bottle-drive/bottle-chart - Interactive pictogram builder for 3 classes over 4 weeks (TNXH 3 x Toán 3).
 * Pure model: DATA, UNIT, total(cls), more(a, b), pictogram(n, unit), check(task, answer).
 * Rule 31: class totals stay hidden until child answers tasks.
 * Rule 42: drawn bottle icons come directly from placed/DATA arrays.
 * Rule 43: no %, decimals, or >=/<=. Rule 44: viewBox 380, font-size >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var UNIT = 10;
  var DATA = {
    '3A': [30, 40, 40, 50],
    '3B': [60, 20, 30, 30],
    '3C': [20, 30, 40, 30]
  };
  var CLASSES = ['3A', '3B', '3C'];

  function total(cls) {
    var row = DATA[cls] || [];
    var s = 0;
    for (var i = 0; i < row.length; i++) s += row[i];
    return s;
  }

  function more(a, b) {
    return total(a) - total(b);
  }

  function pictogram(n, unit) {
    return Math.round(n / (unit || UNIT));
  }

  function check(task, answer) {
    if (task === 'check-3a') return Number(answer) === total('3A');
    if (task === 'check-winner') return answer === '3A';
    return false;
  }

  function mount(host, api) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      cls: '3A',
      placed: { '3A': [0, 0, 0, 0], '3B': [0, 0, 0, 0], '3C': [0, 0, 0, 0] },
      addedCount: 0,
      solved3a: false,
      solvedWinner: false,
      msg: {
        vi: 'Bấm "+1 hình" cho từng tuần theo bảng (1 hình = 10 vỏ chai sạch), rồi trả lời 2 câu bên dưới.',
        en: 'Tap "+1 icon" for each week to match the table (1 icon = 10 clean bottles), then answer below.'
      }
    };

    var box = ui.h('div.kl-w');
    var clsRow = ui.h('div.kl-row');
    var addRow = ui.h('div.kl-row');
    var stage = ui.h('div.kl-stage');
    var readout = ui.h('div.kl-readout');
    var q1Row = ui.h('div.kl-row');
    var q2Row = ui.h('div.kl-row');
    var msgBox = ui.h('div.kl-msg');

    function drawBottle(svg, x, y, color) {
      svg.appendChild(S.el('rect', { x: x + 6, y: y, width: 8, height: 5, rx: 1.5, fill: '#0f766e' }));
      svg.appendChild(S.el('rect', { x: x + 2, y: y + 5, width: 16, height: 21, rx: 4, fill: color, stroke: '#0f766e', 'stroke-width': 1.5, 'data-bottle': '1' }));
    }

    function render() {
      var target = DATA[state.cls];
      var placed = state.placed[state.cls];
      var color = state.cls === '3A' ? '#86efac' : (state.cls === '3B' ? '#93c5fd' : '#fde68a');

      ui.clear(clsRow);
      CLASSES.forEach(function (c) {
        clsRow.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.cls === c ? ' is-on' : ''),
          onclick: function () {
            state.cls = c;
            render();
          }
        }, ui.bi({ vi: 'Lớp ' + c, en: 'Class ' + c }, 'span')));
      });

      ui.clear(addRow);
      for (var w = 0; w < 4; w++) {
        (function (wi) {
          var need = pictogram(target[wi], UNIT);
          addRow.appendChild(ui.h('button', {
            type: 'button',
            class: 'kl-btn',
            onclick: function () {
              if (placed[wi] < 6) {
                placed[wi] += 1;
                state.addedCount += 1;
                if (state.addedCount >= 3) api.done('add-icons');
                if (placed[wi] === need) {
                  state.msg = { vi: 'Tuần ' + (wi + 1) + ' đã đủ ' + need + ' hình (' + target[wi] + ' chai)!', en: 'Week ' + (wi + 1) + ' matches ' + need + ' icons (' + target[wi] + ' bottles)!' };
                } else if (placed[wi] > need) {
                  state.msg = { vi: 'Tuần ' + (wi + 1) + ' hơi dư rồi, bấm Đặt lại để xếp lại nhé.', en: 'Week ' + (wi + 1) + ' has too many icons; tap Reset to redo.' };
                }
                render();
              }
            }
          }, ui.bi({ vi: '+1 hình T' + (wi + 1) + ' (' + target[wi] + ')', en: '+1 W' + (wi + 1) + ' (' + target[wi] + ')' }, 'span')));
        })(w);
      }
      addRow.appendChild(ui.h('button', {
        type: 'button',
        class: 'kl-btn',
        onclick: function () {
          state.placed[state.cls] = [0, 0, 0, 0];
          render();
        }
      }, ui.bi({ vi: 'Đặt lại', en: 'Reset' }, 'span')));

      ui.clear(stage);
      var svg = S.el('svg', { viewBox: '0 0 380 326', width: '100%' });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 372, height: 318, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(190, 30, { vi: 'Lớp ' + state.cls + ' · 1 hình = 10 chai', en: 'Class ' + state.cls + ' · 1 icon = 10' }, { size: 22, gap: 25, weight: 800, fill: '#1d4ed8' }));

      for (var r = 0; r < 4; r++) {
        var ry = 68 + r * 62;
        svg.appendChild(S.el('rect', { x: 14, y: ry, width: 352, height: 56, rx: 8, fill: '#fff', stroke: '#e2e8f0', 'stroke-width': 1.5 }));
        svg.appendChild(S.biText(70, ry + 23, { vi: 'T' + (r + 1) + ' (' + target[r] + ')', en: 'W' + (r + 1) + ' (' + target[r] + ')' }, { size: 22, gap: 25, weight: 800, fill: '#1e293b' }));
        for (var k = 0; k < placed[r]; k++) {
          drawBottle(svg, 136 + k * 36, ry + 15, color);
        }
        if (placed[r] === 0) {
          svg.appendChild(S.el('text', { x: 140, y: ry + 34, 'text-anchor': 'start', 'font-size': 22, 'font-weight': 700, fill: '#94a3b8', text: '...' }));
        }
      }
      stage.appendChild(svg);

      ui.clear(readout);
      var showTot = (state.cls === '3A' && state.solved3a) || state.solvedWinner;
      readout.appendChild(ui.bi({
        vi: 'Bảng số liệu (giả sử): 3A (30, 40, 40, 50) · 3B (60, 20, 30, 30) · 3C (20, 30, 40, 30) · Tổng ' + state.cls + ': ' + (showTot ? total(state.cls) + ' chai' : '? chai'),
        en: 'Assumed table: 3A (30, 40, 40, 50) · 3B (60, 20, 30, 30) · 3C (20, 30, 40, 30) · ' + state.cls + ' total: ' + (showTot ? total(state.cls) + ' bottles' : '? bottles')
      }, 'span'));

      ui.clear(q1Row);
      q1Row.appendChild(ui.bi({ vi: '1) Tổng 4 tuần của Lớp 3A là bao nhiêu vỏ chai?', en: '1) What is Class 3A’s 4-week total?' }, 'span'));
      [
        { v: 140, vi: '140 chai', en: '140 bottles' },
        { v: 160, vi: '160 chai', en: '160 bottles' },
        { v: 180, vi: '180 chai', en: '180 bottles' }
      ].forEach(function (o) {
        q1Row.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.solved3a && o.v === 160 ? ' is-on' : ''),
          onclick: function () {
            if (check('check-3a', o.v)) {
              state.solved3a = true;
              state.cls = '3A';
              state.msg = { vi: 'Đúng! 30 + 40 + 40 + 50 = 160 vỏ chai (16 hình chai).', en: 'Right! 30 + 40 + 40 + 50 = 160 bottles (16 icons).' };
              api.done('check-3a');
            } else {
              state.msg = { vi: 'Cộng cả 4 tuần của lớp 3A: 30 + 40 + 40 + 50 nhé.', en: 'Add all 4 weeks of Class 3A: 30 + 40 + 40 + 50.' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en }, 'span')));
      });

      ui.clear(q2Row);
      q2Row.appendChild(ui.bi({ vi: '2) Cả 4 tuần, lớp nào gom được nhiều vỏ chai nhất?', en: '2) Across all 4 weeks, which class collected the most?' }, 'span'));
      [
        { v: '3A', vi: 'Lớp 3A', en: 'Class 3A' },
        { v: '3B', vi: 'Lớp 3B', en: 'Class 3B' },
        { v: '3C', vi: 'Lớp 3C', en: 'Class 3C' }
      ].forEach(function (o) {
        q2Row.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.solvedWinner && o.v === '3A' ? ' is-on' : ''),
          onclick: function () {
            if (check('check-winner', o.v)) {
              state.solvedWinner = true;
              state.msg = { vi: 'Chuẩn! 3B có tuần 1 cao nhất (60), nhưng tổng 4 tuần 3A (160) nhiều hơn 3B (140) và 3C (120).', en: 'Spot on! 3B had the highest single week (60), yet 3A (160) beats 3B (140) and 3C (120) overall.' };
              api.done('check-winner');
            } else {
              state.msg = { vi: 'Đừng chỉ nhìn tuần 1 cao nhất; cộng đủ 4 tuần của từng lớp rồi so sánh nhé.', en: 'Do not look only at the highest week; sum all 4 weeks for each class.' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en }, 'span')));
      });

      ui.clear(msgBox);
      msgBox.appendChild(ui.bi(state.msg, 'span'));
    }

    box.appendChild(clsRow);
    box.appendChild(addRow);
    box.appendChild(stage);
    box.appendChild(readout);
    box.appendChild(q1Row);
    box.appendChild(q2Row);
    box.appendChild(msgBox);
    host.appendChild(box);
    render();
  }

  mount.model = {
    UNIT: UNIT,
    DATA: DATA,
    CLASSES: CLASSES,
    total: total,
    more: more,
    pictogram: pictogram,
    check: check
  };

  KL.registerWidget('s3-bottle-drive/bottle-chart', mount);
})(typeof window !== 'undefined' ? window : globalThis);
