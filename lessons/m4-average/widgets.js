/* m4-average/level-bars: 1-screen interactive "San cột" widget (Chương trình GDPT 2018 lớp 4).
 * 3 selectable levels (3, 4, 5 columns) with natural-number averages.
 * Tap "Chuyển 1 khối" to move 1 unit block from the tallest bar to the shortest bar
 * while watching the total stay constant until all bars match the average height.
 * Pure model exposed on KL.widgets['m4-average/level-bars'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', VIOLET = '#7c3aed', GREEN = '#15803d';

  var LEVELS = [
    { id: 'c3', label: { vi: '3 cột', en: '3 bars' }, start: [2, 5, 5] },
    { id: 'c4', label: { vi: '4 cột', en: '4 bars' }, start: [1, 2, 3, 6] },
    { id: 'c5', label: { vi: '5 cột', en: '5 bars' }, start: [3, 4, 5, 6, 7] }
  ];

  function levelById(id) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i];
    return LEVELS[0];
  }

  function sum(arr) {
    var s = 0;
    for (var i = 0; i < arr.length; i++) s += arr[i];
    return s;
  }

  function average(arr) {
    if (!arr || !arr.length) return 0;
    return sum(arr) / arr.length;
  }

  function isEven(arr) {
    if (!arr || !arr.length) return true;
    var first = arr[0];
    for (var i = 1; i < arr.length; i++) if (arr[i] !== first) return false;
    return true;
  }

  function moveOne(arr) {
    var next = arr.slice();
    if (isEven(next)) return next;
    var maxI = 0, minI = 0;
    for (var i = 1; i < next.length; i++) {
      if (next[i] > next[maxI]) maxI = i;
      if (next[i] < next[minI]) minI = i;
    }
    if (next[maxI] > next[minI]) {
      next[maxI] -= 1;
      next[minI] += 1;
    }
    return next;
  }

  function stepsToEven(arr) {
    var cur = arr.slice(), steps = 0;
    while (!isEven(cur) && steps < 50) {
      cur = moveOne(cur);
      steps += 1;
    }
    return steps;
  }

  function barsSvg(arr) {
    var n = arr.length;
    var total = sum(arr);
    var avg = total / n;
    var even = isEven(arr);
    var maxH = 7;
    var baseY = 200, unitH = 19;
    var padX = 34, availW = 400 - padX * 2;
    var colW = Math.floor(availW / n);
    var boxW = Math.min(48, colW - 14);
    var out = '<rect x="12" y="12" width="376" height="226" rx="14" fill="#faf5ff" stroke="#d8b4fe" stroke-width="2.5"/>';
    out += '<line x1="26" y1="' + baseY + '" x2="374" y2="' + baseY + '" stroke="#94a3b8" stroke-width="2.5"/>';

    if (even) {
      var lineY = baseY - avg * unitH;
      out += '<line class="avg-line" x1="26" y1="' + lineY + '" x2="374" y2="' + lineY + '" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="8 6"/>';
    }

    for (var i = 0; i < n; i++) {
      var cx = padX + colW * i + colW / 2;
      var x = Math.round(cx - boxW / 2);
      var h = Math.min(maxH, arr[i]);
      var fill = even ? '#22c55e' : '#8b5cf6';
      var stroke = even ? '#15803d' : '#5b21b6';
      for (var k = 0; k < h; k++) {
        var y = baseY - (k + 1) * unitH + 2;
        out += '<rect class="bar-block" x="' + x + '" y="' + y + '" width="' + boxW + '" height="' + (unitH - 4) + '" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>';
      }
      out += '<text x="' + Math.round(cx) + '" y="226" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + arr[i] + '</text>';
    }
    var head = even ? ['Mỗi cột: ' + avg, 'Each bar: ' + avg] : ['Tổng: ' + total, 'Total: ' + total], ink = even ? GREEN : VIOLET;
    out += '<g class="bi-svg"><text class="vi" x="200" y="36" text-anchor="middle" font-size="22" font-weight="800" fill="' + ink + '">' + head[0] + '</text>' +
      '<text class="en" x="200" y="61" text-anchor="middle" font-size="18" font-weight="700" fill="' + ink + '">' + head[1] + '</text></g>';
    return out;
  }

  var model = {
    LEVELS: LEVELS,
    levelById: levelById,
    sum: sum,
    average: average,
    isEven: isEven,
    moveOne: moveOne,
    stepsToEven: stepsToEven,
    barsSvg: barsSvg
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function levelBars(host, ctx) {
    var S = KL.svg, h = KL.ui.h;
    var st = {
      levelId: 'c3',
      bars: levelById('c3').start.slice(),
      moves: 0,
      solved: {},
      done: {},
      msg: { vi: 'Bấm "Chuyển 1 khối" để san từ cột cao nhất sang cột thấp nhất.', en: 'Tap "Move 1 block" to level from tallest to shortest.' }
    };

    function markDone(id) {
      if (!st.done[id]) {
        st.done[id] = true;
        ctx.done(id);
      }
    }

    KL.ui.addStyle('m4-average',
      '.m4av-lab .wk-seg{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem}' +
      '.m4av-lab .wk-btn{min-height:44px;font-weight:700}' +
      '.m4av-actions{display:flex;gap:.5rem;flex-wrap:wrap;margin:.6rem 0}' +
      '.m4av-ok{border-color:#16a34a !important;background:#f0fdf4 !important}');

    var wrap = h('div.m4av-lab');
    host.appendChild(wrap);

    var seg = h('div.wk-seg', { 'data-role': 'levels' });
    var stage = h('div', { 'data-role': 'stage' });
    var read = h('div.wk-readout', { 'data-role': 'readout' });
    var actions = h('div.m4av-actions', { 'data-role': 'actions' });
    var msgEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg);
    wrap.appendChild(stage);
    wrap.appendChild(read);
    wrap.appendChild(actions);
    wrap.appendChild(msgEl);

    function solvedCount() {
      return Object.keys(st.solved).length;
    }

    function draw() {
      KL.ui.clear(seg);
      LEVELS.forEach(function (lv) {
        var btn = h('button.wk-btn' + (st.solved[lv.id] ? '.m4av-ok' : ''), {
          type: 'button', 'data-level': lv.id, 'aria-pressed': st.levelId === lv.id ? 'true' : 'false',
          onclick: function () {
            st.levelId = lv.id;
            st.bars = lv.start.slice();
            st.moves = 0;
            st.msg = { vi: 'Thử san đều ' + lv.start.length + ' cột này nhé.', en: 'Try leveling these ' + lv.start.length + ' bars.' };
            draw();
          }
        });
        setBi(btn, lv.label);
        seg.appendChild(btn);
      });

      KL.ui.clear(stage);
      var svg = S.create(400, 250, { alt: { vi: 'Biểu đồ cột khối vuông đang san đều', en: 'Bar chart of unit blocks being leveled' } });
      var g = S.el('g');
      g.innerHTML = model.barsSvg(st.bars);
      svg.appendChild(g);
      stage.appendChild(svg);

      var total = model.sum(st.bars);
      var n = st.bars.length;
      var even = model.isEven(st.bars);
      setBi(read, {
        vi: 'Tổng khối: ' + total + ' · Số cột: ' + n + (even ? (' · Mỗi cột bằng nhau: ' + (total / n)) : (' · Số lần chuyển: ' + st.moves)),
        en: 'Total blocks: ' + total + ' · Bars: ' + n + (even ? (' · Equal height: ' + (total / n)) : (' · Moves: ' + st.moves))
      });

      KL.ui.clear(actions);
      var moveBtn = h('button.wk-btn', {
        type: 'button', 'data-action': 'move', disabled: even,
        onclick: function () {
          if (model.isEven(st.bars)) return;
          st.bars = model.moveOne(st.bars);
          st.moves += 1;
          markDone('move-one');
          if (model.isEven(st.bars)) {
            st.solved[st.levelId] = true;
            markDone('level-one');
            if (solvedCount() >= 2) markDone('level-two');
            st.msg = {
              vi: 'Bằng nhau rồi! Tổng vẫn là ' + total + ', chia đều cho ' + n + ' cột nên mỗi cột có ' + (total / n) + ' khối.',
              en: 'All even! The total stays ' + total + ', shared across ' + n + ' bars so each has ' + (total / n) + ' blocks.'
            };
          } else {
            st.msg = {
              vi: 'Vừa chuyển 1 khối từ cột cao nhất sang cột thấp nhất. Tổng vẫn giữ nguyên là ' + total + '.',
              en: 'Moved 1 block from tallest to shortest. The total stays ' + total + '.'
            };
          }
          draw();
        }
      });
      setBi(moveBtn, { vi: 'Chuyển 1 khối', en: 'Move 1 block' });
      actions.appendChild(moveBtn);

      var resetBtn = h('button.wk-btn', {
        type: 'button', 'data-action': 'reset',
        onclick: function () {
          st.bars = levelById(st.levelId).start.slice();
          st.moves = 0;
          st.msg = { vi: 'Đã đặt lại cột như ban đầu.', en: 'Reset bars to the starting heights.' };
          draw();
        }
      });
      setBi(resetBtn, { vi: 'Đặt lại', en: 'Reset' });
      actions.appendChild(resetBtn);

      setBi(msgEl, st.msg);
    }

    draw();
    return { destroy: function () {} };
  }

  levelBars.model = model;
  KL.registerWidget('m4-average/level-bars', levelBars);
})(typeof window !== 'undefined' ? window : globalThis);
