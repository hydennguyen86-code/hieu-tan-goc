/* s4-nutrition-diseases/weekly-plate: interactive "Đĩa ăn một tuần" widget.
 * 6 food cards (iron, calcium, vitamin A, leafy greens, soda, fried snacks).
 * 3 status lamps ("Ít sắt", "Ít canxi", "Dư ngọt") turn from red to green.
 * Starts unbalanced so all 3 lamps clear in 4 taps. Box width 126 (Rule 91). No kcal or grams.
 * Pure model exposed on KL.widgets['s4-nutrition-diseases/weekly-plate'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var RED = '#dc2626', GREEN = '#15803d';

  function T(x, y, vi, en, o) {
    o = o || {};
    var S = KL.svg;
    var fs = o.size || 21;
    var anchor = o.anchor || 'middle';
    var weight = o.weight || 800;
    var fill = o.fill || '#1e293b';
    if (String(vi) === String(en)) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + S.esc(String(en)) + '</text>' +
      '</g>';
  }

  var FOODS = [
    { id: 'beef', name: { vi: 'Thịt bò, trứng', en: 'Beef & eggs' }, group: 'iron' },
    { id: 'shrimp', name: { vi: 'Tôm, sữa tươi', en: 'Shrimp & milk' }, group: 'calcium' },
    { id: 'squash', name: { vi: 'Bí đỏ, đu đủ', en: 'Squash & papaya' }, group: 'vitA' },
    { id: 'greens', name: { vi: 'Rau lá xanh', en: 'Leafy greens' }, group: 'vitA' },
    { id: 'soda', name: { vi: 'Nước ngọt có ga', en: 'Sugary soda' }, group: 'sweet' },
    { id: 'fried', name: { vi: 'Gà rán nhiều dầu', en: 'Fried snacks' }, group: 'sweet' }
  ];

  var DEFAULT_SELECTED = { soda: true, fried: true };

  function lampsFor(selected) {
    var s = selected || {};
    var hasIron = Boolean(s.beef);
    var hasCalcium = Boolean(s.shrimp);
    var excessSweet = Boolean(s.soda || s.fried);
    return {
      ironOk: hasIron,
      calciumOk: hasCalcium,
      sweetOk: !excessSweet,
      allOk: hasIron && hasCalcium && !excessSweet
    };
  }

  var model = {
    FOODS: FOODS,
    DEFAULT_SELECTED: DEFAULT_SELECTED,
    lampsFor: lampsFor,
    lampSvg: function (lamps) {
      function box(x, ok, vi, en) {
        var fill = ok ? '#dcfce7' : '#fee2e2';
        var stroke = ok ? GREEN : RED;
        var dot = ok ? '#16a34a' : '#dc2626';
        return '<rect class="lamp-box" x="' + x + '" y="18" width="126" height="156" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
          '<circle class="lamp-dot" cx="' + (x + 63) + '" cy="58" r="18" fill="' + dot + '"/>' +
          T(x + 63, 118, vi, en, { size: 21, fill: stroke });
      }
      return '<rect x="2" y="8" width="396" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
        box(5, lamps.ironOk, lamps.ironOk ? 'Đủ sắt' : 'Ít sắt', lamps.ironOk ? 'Iron OK' : 'Low iron') +
        box(137, lamps.calciumOk, lamps.calciumOk ? 'Đủ canxi' : 'Ít canxi', lamps.calciumOk ? 'Calcium OK' : 'Low calcium') +
        box(269, lamps.sweetOk, lamps.sweetOk ? 'Ít ngọt' : 'Dư ngọt', lamps.sweetOk ? 'Low sweet' : 'Too sweet');
    }
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function weeklyPlate(host, ctx) {
    var S = KL.svg, h = KL.ui.h;
    var st = {
      selected: { soda: true, fried: true },
      done: {},
      msg: { vi: 'Bấm vào từng món để thêm vào hoặc bỏ bớt khỏi đĩa ăn tuần này.', en: 'Tap foods to add or remove them from this week’s plate.' }
    };

    function markDone(id) {
      if (st.done[id]) return;
      st.done[id] = true;
      ctx.done(id);
    }

    KL.ui.addStyle('s4-nutrition-diseases',
      '.s4nd-lab .wk-btn{min-height:44px;font-weight:700}' +
      '.s4nd-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.6rem 0}' +
      '.s4nd-on{border-color:#0284c7 !important;background:#e0f2fe !important}' +
      '.s4nd-warn{border-color:#dc2626 !important;background:#fef2f2 !important}');

    var wrap = h('div.s4nd-lab');
    host.appendChild(wrap);

    var svgHost = h('div', { 'data-role': 'lamps' });
    var grid = h('div.s4nd-grid', { 'data-role': 'foods' });
    var ctrl = h('div', { style: 'margin:.4rem 0' });
    var msgEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(svgHost);
    wrap.appendChild(grid);
    wrap.appendChild(ctrl);
    wrap.appendChild(msgEl);

    function draw() {
      var lamps = lampsFor(st.selected);
      KL.ui.clear(svgHost);
      var svg = S.create(400, 192, { alt: { vi: 'Ba đèn báo tình trạng đĩa ăn tuần', en: 'Three status lamps for the weekly plate' } });
      var g = S.el('g');
      g.innerHTML = model.lampSvg(lamps);
      svg.appendChild(g);
      svgHost.appendChild(svg);

      KL.ui.clear(grid);
      FOODS.forEach(function (f) {
        var on = Boolean(st.selected[f.id]);
        var cls = on ? (f.group === 'sweet' ? '.s4nd-warn' : '.s4nd-on') : '';
        var btn = h('button.wk-btn' + cls, {
          type: 'button', 'data-food': f.id, 'aria-pressed': on ? 'true' : 'false',
          onclick: function () {
            st.selected[f.id] = !on;
            var next = lampsFor(st.selected);
            if (next.ironOk) markDone('fix-iron');
            if (next.sweetOk) markDone('cut-sweet');
            if (next.allOk) {
              markDone('all-green');
              st.msg = { vi: 'Tuyệt vời! Cả 3 đèn đều xanh: đủ sắt, đủ canxi, ít đồ ngọt béo. Nhớ ăn thêm rau xanh, quả chín nữa nhé.', en: 'Great! All 3 lamps are green: enough iron, calcium and low sweets. Remember greens and ripe fruit too.' };
            } else {
              st.msg = { vi: (st.selected[f.id] ? 'Đã thêm: ' : 'Đã bớt: ') + f.name.vi + '.', en: (st.selected[f.id] ? 'Added: ' : 'Removed: ') + f.name.en + '.' };
            }
            draw();
          }
        });
        setBi(btn, { vi: (on ? '✓ ' : '+ ') + f.name.vi, en: (on ? '✓ ' : '+ ') + f.name.en });
        grid.appendChild(btn);
      });

      KL.ui.clear(ctrl);
      var resetBtn = h('button.wk-btn', {
        type: 'button', 'data-role': 'reset',
        onclick: function () {
          st.selected = { soda: true, fried: true };
          st.msg = { vi: 'Đã đặt lại đĩa ăn ban đầu.', en: 'Reset to the starting plate.' };
          draw();
        }
      });
      setBi(resetBtn, { vi: 'Đặt lại', en: 'Reset' });
      ctrl.appendChild(resetBtn);
      setBi(msgEl, st.msg);
    }

    draw();
    return { destroy: function () {} };
  }

  weeklyPlate.model = model;
  KL.registerWidget('s4-nutrition-diseases/weekly-plate', weeklyPlate);
})(typeof window !== 'undefined' ? window : globalThis);
