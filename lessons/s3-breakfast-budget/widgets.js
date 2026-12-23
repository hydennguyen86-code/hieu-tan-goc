/* s3-breakfast-budget/widgets.js - Canteen breakfast tray builder (30,000 dong budget).
 * Rule 19 & 20 safe: lowercase onclick, ctx.done, array children in h(), class: not className:, no .children.forEach.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MENU = {
    'banh-mi':   { vi: 'Bánh bao',      en: 'Steamed bun',  price: 14000, groups: ['carb', 'protein'] },
    'xoi':       { vi: 'Xôi đậu xanh',  en: 'Sticky rice',  price: 12000, groups: ['carb', 'protein'] },
    'sua':       { vi: 'Sữa tươi',      en: 'Fresh milk',   price: 8000,  groups: ['protein', 'mineral'] },
    'chuoi':     { vi: 'Chuối chín',    en: 'Ripe banana',  price: 5000,  groups: ['vitamin'] },
    'nuoc-ngot': { vi: 'Nước ngọt',     en: 'Fizzy soda',   price: 10000, groups: [] },
    'bim-bim':   { vi: 'Bim bim',       en: 'Chips',        price: 10000, groups: [] }
  };
  var IDS = ['banh-mi', 'xoi', 'sua', 'chuoi', 'nuoc-ngot', 'bim-bim'];
  var BUDGET = 30000;

  var model = {
    MENU: MENU,
    BUDGET: BUDGET,
    total: function (items) {
      var sum = 0;
      for (var i = 0; i < items.length; i++) {
        if (MENU[items[i]]) sum += MENU[items[i]].price;
      }
      return sum;
    },
    change: function (paid, items) {
      return paid - model.total(items);
    },
    groupsCovered: function (items) {
      var seen = {};
      for (var i = 0; i < items.length; i++) {
        var m = MENU[items[i]];
        if (!m) continue;
        for (var j = 0; j < m.groups.length; j++) seen[m.groups[j]] = true;
      }
      return {
        carb: !!seen.carb,
        protein: !!seen.protein,
        vitamin: !!seen.vitamin,
        balanced: !!(seen.carb && seen.protein && seen.vitamin)
      };
    },
    check: function (task, answer) {
      if (task === 'check-total') return Number(answer) === 25000;
      if (task === 'check-change') return Number(answer) === 5000;
      return false;
    }
  };

  function render(host, ctx) {
    var ui = KL.ui, svg = KL.svg;
    var selected = ['xoi'];
    var wrap = ui.h('div', { class: 'kl-widget s3bb-widget' }, []);
    var stage = svg.el('svg', { viewBox: '0 0 380 124', class: 'kl-svg-stage', role: 'img', 'aria-label': 'Khay bữa sáng' });
    var btnRow = ui.h('div', { class: 'kl-row' }, []);
    var readOut = ui.h('div', { class: 'kl-readout' }, []);
    var quizBox = ui.h('div', { class: 'kl-quiz' }, []);

    function draw() {
      while (stage.firstChild) stage.removeChild(stage.firstChild);
      var tot = model.total(selected);
      var left = model.change(BUDGET, selected);
      var cov = model.groupsCovered(selected);

      stage.appendChild(svg.el('rect', { x: 8, y: 8, width: 364, height: 108, rx: 12, fill: left < 0 ? '#fee2e2' : (cov.balanced ? '#dcfce7' : '#f8fafc'), stroke: left < 0 ? '#dc2626' : (cov.balanced ? '#15803d' : '#94a3b8'), 'stroke-width': 2.2 }));
      var pct = Math.min(1, tot / BUDGET);
      stage.appendChild(svg.el('rect', { x: 24, y: 26, width: 332, height: 22, rx: 11, fill: '#e2e8f0' }));
      stage.appendChild(svg.el('rect', { x: 24, y: 26, width: Math.round(332 * pct), height: 22, rx: 11, fill: left < 0 ? '#dc2626' : '#1d4ed8' }));
      stage.appendChild(svg.el('text', { x: 190, y: 74, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: tot + ' đ / 30 000 đ (' + (left >= 0 ? '+' + left + ' đ' : left + ' đ') + ')' }));
      stage.appendChild(svg.el('text', { x: 190, y: 102, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: cov.balanced ? '#15803d' : '#c2410c', text: (cov.carb ? '[OK] Bột đường ' : '[ ] Bột đường ') + (cov.protein ? '[OK] Đạm ' : '[ ] Đạm ') + (cov.vitamin ? '[OK] Vitamin' : '[ ] Vitamin') }));

      while (readOut.firstChild) readOut.removeChild(readOut.firstChild);
      readOut.appendChild(ui.bi({
        vi: 'Tổng: ' + tot + ' đ · ' + (left >= 0 ? 'Còn thừa: ' + left + ' đ' : 'Vượt quá ' + (-left) + ' đ!') + ' · ' + (cov.balanced ? 'Đủ 3 nhóm chất!' : 'Chưa đủ 3 nhóm chất.'),
        en: 'Total: ' + tot + ' VND · ' + (left >= 0 ? 'Change: ' + left + ' VND' : 'Over by ' + (-left) + ' VND!') + ' · ' + (cov.balanced ? 'Balanced!' : 'Missing nutrient group(s).')
      }, 'span'));

      if (cov.balanced && left >= 0) ctx.done('pick-balanced');
      if (left < 0) ctx.done('try-over');
    }

    function toggle(id) {
      var idx = selected.indexOf(id);
      if (idx >= 0) selected.splice(idx, 1);
      else selected.push(id);
      draw();
    }

    for (var i = 0; i < IDS.length; i++) {
      (function (id) {
        var m = MENU[id];
        btnRow.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn',
          'data-item': id,
          onclick: function () { toggle(id); }
        }, [ui.bi({ vi: m.vi + ' (' + (m.price / 1000) + 'k)', en: m.en + ' (' + (m.price / 1000) + 'k)' }, 'span')]));
      })(IDS[i]);
    }

    var q1 = ui.h('div', { class: 'kl-q' }, [ui.bi({ vi: '1) Xôi (12k) + Sữa (8k) + Chuối (5k) hết mấy đồng?', en: '1) Total for Rice (12k) + Milk (8k) + Banana (5k)?' }, 'span')]);
    var q1Opts = [20000, 25000, 30000];
    for (var a = 0; a < q1Opts.length; a++) {
      (function (v) {
        q1.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn',
          'data-q1': String(v),
          onclick: function () { if (model.check('check-total', v)) ctx.done('check-total'); }
        }, [String(v) + ' đ']));
      })(q1Opts[a]);
    }

    var q2 = ui.h('div', { class: 'kl-q' }, [ui.bi({ vi: '2) Đưa 30 000 đ trả suất 25 000 đ, thừa mấy đồng?', en: '2) Change from 30,000 VND for a 25,000 VND meal?' }, 'span')]);
    var q2Opts = [3000, 5000, 15000];
    for (var b = 0; b < q2Opts.length; b++) {
      (function (v) {
        q2.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn',
          'data-q2': String(v),
          onclick: function () { if (model.check('check-change', v)) ctx.done('check-change'); }
        }, [String(v) + ' đ']));
      })(q2Opts[b]);
    }

    quizBox.appendChild(q1);
    quizBox.appendChild(q2);
    wrap.appendChild(stage);
    wrap.appendChild(btnRow);
    wrap.appendChild(readOut);
    wrap.appendChild(quizBox);
    host.appendChild(wrap);
    draw();
  }

  render.model = model;
  KL.registerWidget('s3-breakfast-budget/tray-shop', render);
})(typeof window !== 'undefined' ? window : globalThis);
