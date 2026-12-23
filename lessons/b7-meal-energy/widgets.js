/* b7-meal-energy/meal-calc - Interactive algebraic meal energy calculator (E = 4p + 4c + 9f).
 * Rule 19 safe: never calls .children.forEach / .childNodes.forEach / .children.pop.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var SAMPLE_MEAL = { p: 25, c: 80, f: 15 };

  function energy(p, c, f) {
    return 4 * Number(p) + 4 * Number(c) + 9 * Number(f);
  }

  function solveFat(E, p, c) {
    return Math.round(((Number(E) - 4 * Number(p) - 4 * Number(c)) / 9) * 100) / 100;
  }

  function compare(a, b) {
    var ea = energy(a.p, a.c, a.f);
    var eb = energy(b.p, b.c, b.f);
    return {
      energyA: ea,
      energyB: eb,
      diff: ea - eb,
      higher: ea > eb ? 'a' : (eb > ea ? 'b' : 'equal')
    };
  }

  function check(task, answer) {
    if (!task) return false;
    var num = Number(answer);
    if (task.kind === 'eval') {
      return num === energy(task.p, task.c, task.f);
    }
    if (task.kind === 'solveFat') {
      return Math.abs(num - solveFat(task.E, task.p, task.c)) < 0.01;
    }
    if (task.kind === 'compare') {
      return String(answer) === compare(task.a, task.b).higher;
    }
    return false;
  }

  var model = {
    SAMPLE_MEAL: SAMPLE_MEAL,
    energy: energy,
    solveFat: solveFat,
    compare: compare,
    check: check
  };

  function widget(host, api) {
    var ui = KL.ui;
    ui.addStyle('b7me-style',
      '.b7me-box{display:grid;gap:12px}.b7me-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.b7me-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.b7me-btn.on{background:#6d28d9;color:#fff;border-color:#6d28d9}' +
      '.b7me-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.b7me-ok{color:#15803d;font-weight:700}.b7me-no{color:#dc2626;font-weight:700}');

    var state = { p: 20, c: 70, f: 10, initialFat: 10 };
    var rootEl = ui.h('div.b7me-box');

    /* Presets */
    var presets = [
      { id: 'lunch', p: 25, c: 80, f: 15, lbl: { vi: 'Bữa trưa mẫu (25, 80, 15)', en: 'Sample lunch (25, 80, 15)' } },
      { id: 'light', p: 15, c: 60, f: 5, lbl: { vi: 'Bữa nhẹ ít béo (15, 60, 5)', en: 'Light meal (15, 60, 5)' } },
      { id: 'highfat', p: 15, c: 70, f: 30, lbl: { vi: 'Bữa nhiều béo (15, 70, 30)', en: 'High-fat meal (15, 70, 30)' } }
    ];
    var presetRow = ui.h('div.b7me-row');
    presets.forEach(function (pr) {
      var b = ui.h('button.b7me-btn', {
        type: 'button', 'data-preset': pr.id,
        onclick: function () {
          state.p = pr.p; state.c = pr.c; state.f = pr.f;
          if (pr.id === 'lunch') api.done('set-lunch');
          if (state.f - state.initialFat >= 10) api.done('boost-fat');
          render();
        }
      }, ui.bi(pr.lbl));
      presetRow.appendChild(b);
    });

    /* +/- steppers for p, c, f */
    var ctrlWrap = ui.h('div.b7me-box');
    var valSpans = {};
    [
      { key: 'p', max: 60, lbl: { vi: 'Chất đạm p', en: 'Protein p' } },
      { key: 'c', max: 140, lbl: { vi: 'Bột đường c', en: 'Carbs c' } },
      { key: 'f', max: 45, lbl: { vi: 'Chất béo f', en: 'Fat f' } }
    ].forEach(function (sp) {
      var valEl = ui.h('strong', { text: state[sp.key] + ' g' });
      valSpans[sp.key] = valEl;
      var minus = ui.h('button.b7me-btn', {
        type: 'button', 'data-dec': sp.key,
        onclick: function () {
          state[sp.key] = Math.max(0, state[sp.key] - 5);
          if (state.p === 25 && state.c === 80 && state.f === 15) api.done('set-lunch');
          render();
        }
      }, '−5 g');
      var plus = ui.h('button.b7me-btn', {
        type: 'button', 'data-inc': sp.key,
        onclick: function () {
          state[sp.key] = Math.min(sp.max, state[sp.key] + 5);
          if (state.p === 25 && state.c === 80 && state.f === 15) api.done('set-lunch');
          if (state.f - state.initialFat >= 10) api.done('boost-fat');
          render();
        }
      }, '+5 g');
      var row = ui.h('div.b7me-row', null, [ui.bi(sp.lbl), minus, valEl, plus]);
      ctrlWrap.appendChild(row);
    });

    var formulaCard = ui.h('div.b7me-card');
    var compareCard = ui.h('div.b7me-card');

    /* Check 1: eval 4(15) + 4(50) + 9(10) = 350 */
    var evalRow = ui.h('div.b7me-row');
    var evalMsg = ui.h('div');
    [350, 300, 75].forEach(function (val) {
      var b = ui.h('button.b7me-btn', {
        type: 'button', 'data-eval': String(val),
        onclick: function () {
          var ok = check({ kind: 'eval', p: 15, c: 50, f: 10 }, val);
          ui.clear(evalMsg);
          if (ok) {
            api.done('check-eval');
            evalMsg.appendChild(ui.bi({ vi: 'Đúng! 4(15) + 4(50) + 9(10) = 350 kcal.', en: 'Right! 60 + 200 + 90 = 350 kcal.' }, 'span', 'b7me-ok'));
          } else {
            evalMsg.appendChild(ui.bi({ vi: 'Thử lại: nhớ tính 4p + 4c + 9f.', en: 'Try again: compute 4p + 4c + 9f.' }, 'span', 'b7me-no'));
          }
        }
      }, val + ' kcal');
      evalRow.appendChild(b);
    });

    /* Check 2: solveFat E = 365, p = 20, c = 60 -> f = 5 */
    var solveRow = ui.h('div.b7me-row');
    var solveMsg = ui.h('div');
    [5, 11, 45].forEach(function (val) {
      var b = ui.h('button.b7me-btn', {
        type: 'button', 'data-solve': String(val),
        onclick: function () {
          var ok = check({ kind: 'solveFat', E: 365, p: 20, c: 60 }, val);
          ui.clear(solveMsg);
          if (ok) {
            api.done('check-solve');
            solveMsg.appendChild(ui.bi({ vi: 'Chuẩn! (365 − 320) ÷ 9 = 5 g chất béo.', en: 'Exact! (365 − 320) ÷ 9 = 5 g fat.' }, 'span', 'b7me-ok'));
          } else {
            solveMsg.appendChild(ui.bi({ vi: 'Tính 4(20) + 4(60) = 320 rồi lấy (365 − 320) ÷ 9.', en: 'Compute 4(20) + 4(60) = 320, then (365 − 320) ÷ 9.' }, 'span', 'b7me-no'));
          }
        }
      }, val + ' g');
      solveRow.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn bữa mẫu hoặc chỉnh p, c, f:', en: '1. Pick a preset or adjust p, c, f:' }, 'div'));
    rootEl.appendChild(presetRow);
    rootEl.appendChild(ctrlWrap);
    rootEl.appendChild(formulaCard);
    rootEl.appendChild(compareCard);
    rootEl.appendChild(ui.bi({ vi: '2. Tính nhanh: p = 15 g, c = 50 g, f = 10 g → bao nhiêu kcal?', en: '2. Quick eval: p = 15 g, c = 50 g, f = 10 g → kcal?' }, 'div'));
    rootEl.appendChild(evalRow);
    rootEl.appendChild(evalMsg);
    rootEl.appendChild(ui.bi({ vi: '3. Tìm ngược: E = 365 kcal, p = 20 g, c = 60 g → f bằng mấy gam?', en: '3. Solve backwards: E = 365 kcal, p = 20 g, c = 60 g → f (g)?' }, 'div'));
    rootEl.appendChild(solveRow);
    rootEl.appendChild(solveMsg);
    host.appendChild(rootEl);

    function render() {
      ['p', 'c', 'f'].forEach(function (k) {
        valSpans[k].textContent = state[k] + ' g';
      });
      var ep = 4 * state.p, ec = 4 * state.c, ef = 9 * state.f;
      var total = energy(state.p, state.c, state.f);
      ui.clear(formulaCard);
      formulaCard.appendChild(ui.h('strong', {
        text: 'E = 4(' + state.p + ') + 4(' + state.c + ') + 9(' + state.f + ') = ' + ep + ' + ' + ec + ' + ' + ef + ' = ' + total + ' kcal'
      }));
      var cmp = compare(state, SAMPLE_MEAL);
      ui.clear(compareCard);
      if (cmp.higher === 'equal') {
        compareCard.appendChild(ui.bi({ vi: 'Bằng đúng bữa trưa mẫu (555 kcal).', en: 'Matches the sample lunch (555 kcal).' }));
      } else if (cmp.higher === 'a') {
        compareCard.appendChild(ui.bi({ vi: 'Cao hơn bữa trưa mẫu ' + cmp.diff + ' kcal.', en: cmp.diff + ' kcal higher than sample lunch.' }));
      } else {
        compareCard.appendChild(ui.bi({ vi: 'Thấp hơn bữa trưa mẫu ' + (-cmp.diff) + ' kcal.', en: (-cmp.diff) + ' kcal lower than sample lunch.' }));
      }
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('b7-meal-energy/meal-calc', widget);
})(typeof window !== 'undefined' ? window : globalThis);
