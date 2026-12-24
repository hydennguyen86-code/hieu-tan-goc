/* [Gemini] c8-oxides/oxide-sort — Phân loại 4 nhóm oxide theo khả năng phản ứng với acid và base */
(function (root) {
  'use strict';
  var KL = root.KL;

  var OXIDES = [
    { formula: 'CaO', name: 'calcium oxide', type: 'base', eq: 'CaO + 2HCl → CaCl₂ + H₂O' },
    { formula: 'CuO', name: 'copper(II) oxide', type: 'base', eq: 'CuO + 2HCl → CuCl₂ + H₂O' },
    { formula: 'Na₂O', name: 'sodium oxide', type: 'base', eq: 'Na₂O + 2HCl → 2NaCl + H₂O' },
    { formula: 'CO₂', name: 'carbon dioxide', type: 'acid', eq: 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O' },
    { formula: 'SO₂', name: 'sulfur dioxide', type: 'acid', eq: 'SO₂ + 2NaOH → Na₂SO₃ + H₂O' },
    { formula: 'P₂O₅', name: 'diphosphorus pentoxide', type: 'acid', eq: 'P₂O₅ + 6NaOH → 2Na₃PO₄ + 3H₂O' },
    { formula: 'Al₂O₃', name: 'aluminium oxide', type: 'amphoteric', eq: 'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O' },
    { formula: 'ZnO', name: 'zinc oxide', type: 'amphoteric', eq: 'ZnO + 2HCl → ZnCl₂ + H₂O' },
    { formula: 'CO', name: 'carbon monoxide', type: 'neutral' },
    { formula: 'NO', name: 'nitrogen monoxide', type: 'neutral' }
  ];

  var GROUPS = [
    { id: 'base', vi: 'Oxide base', en: 'Basic oxide', full: { vi: 'oxide base', en: 'a basic oxide' }, fill: '#dbeafe', stroke: '#2563eb' },
    { id: 'acid', vi: 'Oxide acid', en: 'Acidic oxide', full: { vi: 'oxide acid', en: 'an acidic oxide' }, fill: '#fee2e2', stroke: '#dc2626' },
    { id: 'amphoteric', vi: 'Lưỡng tính', en: 'Amphoteric', full: { vi: 'oxide lưỡng tính', en: 'an amphoteric oxide' }, fill: '#f3e8ff', stroke: '#7c3aed' },
    { id: 'neutral', vi: 'Trung tính', en: 'Neutral', full: { vi: 'oxide trung tính', en: 'a neutral oxide' }, fill: '#f1f5f9', stroke: '#475569' }
  ];

  function normalize(f) {
    return String(f || '').replace(/₂/g, '2').replace(/₃/g, '3').replace(/₅/g, '5').replace(/\s+/g, '');
  }

  function isOxide(formula) {
    var norm = normalize(formula);
    if (!norm) return false;
    var matches = norm.match(/[A-Z][a-z]?/g) || [];
    var uniq = [];
    matches.forEach(function (el) { if (uniq.indexOf(el) < 0) uniq.push(el); });
    return uniq.length === 2 && uniq.indexOf('O') >= 0;
  }

  function classify(formula) {
    var norm = normalize(formula);
    if (!isOxide(norm)) return 'not-oxide';
    var found = OXIDES.find(function (o) { return normalize(o.formula) === norm; });
    return found ? found.type : 'unknown';
  }

  /** What the pupil reads after a right choice: a sample reaction, or for a neutral oxide that there is none. */
  function evidence(item) {
    if (item.type === 'neutral') return { vi: item.formula + ' không tác dụng với dung dịch HCl và dung dịch NaOH.', en: item.formula + ' reacts with neither HCl nor NaOH solution.' };
    var more = item.type === 'amphoteric';
    return { vi: 'Ví dụ: ' + item.eq + '.' + (more ? ' Chất này cũng tan trong dung dịch NaOH.' : ''), en: 'Example: ' + item.eq + '.' + (more ? ' It also dissolves in NaOH solution.' : '') };
  }

  function tasksDone(state) {
    var out = {};
    if (state && state.sortedBase) out['t-base'] = true;
    if (state && state.sortedAcid) out['t-acid'] = true;
    if (state && state.sortedSpecial) out['t-special'] = true;
    return out;
  }

  function oxideSort(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      idx: 0,
      lastChoice: null,   // null = nothing chosen yet since this oxide came up
      lastCorrect: null,
      sortedBase: false,
      sortedAcid: false,
      sortedSpecial: false
    };
    var reported = {};

    var board = svg.create(400, 248, {
      alt: {
        vi: 'Thẻ công thức một oxide và bốn ô: oxide base, oxide acid, lưỡng tính, trung tính',
        en: 'Formula card of an oxide and four boxes: basic oxide, acidic oxide, amphoteric, neutral'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) {
        if (done[id] && !reported[id]) {
          reported[id] = true;
          ctx.done(id);
        }
      });
    }

    var groupBtns = GROUPS.map(function (g) {
      return h('button', {
        type: 'button',
        'data-value': g.id,
        'aria-pressed': 'false',
        onclick: function () {
          var item = OXIDES[state.idx], first = state.lastChoice === null;
          state.lastChoice = g.id;
          state.lastCorrect = (classify(item.formula) === g.id);
          if (first && state.lastCorrect) {   // trying the buttons one after another does not count
            if (g.id === 'base') state.sortedBase = true;
            if (g.id === 'acid') state.sortedAcid = true;
            if (g.id === 'amphoteric' || g.id === 'neutral') state.sortedSpecial = true;
            checkTasks();
          }
          syncButtons();
          draw();
        }
      }, [bi({ vi: g.vi, en: g.en })]);
    });

    function syncButtons() {
      groupBtns.forEach(function (btn, i) {
        btn.setAttribute('aria-pressed', state.lastChoice === GROUPS[i].id ? 'true' : 'false');
      });
    }

    function draw() {
      var item = OXIDES[state.idx];
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 248, rx: 14, fill: '#f8fafc' }));

      /* Active reagent jar card */
      board.appendChild(el('rect', { x: 46, y: 12, width: 308, height: 74, rx: 12, fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 2.5 }));
      board.appendChild(el('text', { x: 200, y: 44, 'text-anchor': 'middle', fill: '#0369a1', 'font-size': 26, 'font-weight': 800 }, [item.formula]));
      board.appendChild(el('text', { x: 200, y: 73, 'text-anchor': 'middle', fill: '#475569', 'font-size': 21, 'font-weight': 700 }, [item.name]));

      /* 4 bins */
      var boxes = [
        { x: 12, y: 100, g: GROUPS[0] },
        { x: 206, y: 100, g: GROUPS[1] },
        { x: 12, y: 172, g: GROUPS[2] },
        { x: 206, y: 172, g: GROUPS[3] }
      ];
      boxes.forEach(function (b) {
        var active = state.lastChoice === b.g.id;
        var strokeColor = active ? (state.lastCorrect ? '#16a34a' : '#dc2626') : b.g.stroke;
        board.appendChild(el('rect', { x: b.x, y: b.y, width: 182, height: 62, rx: 10, fill: b.g.fill, stroke: strokeColor, 'stroke-width': active ? 3.5 : 2 }));
        board.appendChild(svg.biText(b.x + 91, b.y + 26, { vi: b.g.vi, en: b.g.en }, { size: 22, weight: 800, fill: '#1e293b' }));
      });

      KL.ui.clear(readout);
      if (state.lastChoice === null) {
        readout.appendChild(bi({
          vi: 'Đoán nhóm của ' + item.formula + ' (' + item.name + ').',
          en: 'Predict the class of ' + item.formula + ' (' + item.name + ').'
        }));
      } else if (state.lastCorrect) {
        var full = GROUPS.find(function (g) { return g.id === item.type; }).full, ev = evidence(item);
        readout.appendChild(bi({
          vi: 'Đúng! ' + item.formula + ' là ' + full.vi + '. ' + ev.vi,
          en: 'Correct! ' + item.formula + ' is ' + full.en + '. ' + ev.en
        }));
      } else {
        readout.appendChild(bi({
          vi: 'Chưa đúng với ' + item.formula + '. Gợi ý: xét xem chất này tác dụng với acid, với base, với cả hai hay không tác dụng.',
          en: 'Not quite for ' + item.formula + '. Hint: check whether it reacts with acids, bases, both, or neither.'
        }));
      }

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Chất ' + (state.idx + 1) + ' / ' + OXIDES.length + '. Nhiệm vụ chỉ tính lần chọn đầu tiên mỗi khi chất hiện ra.',
        en: 'Oxide ' + (state.idx + 1) + ' / ' + OXIDES.length + '. Tasks count only your first choice each time an oxide comes up.'
      }));
    }

    var nextBtn = h('button', {
      type: 'button',
      class: 'wk-btn',
      'data-role': 'next',
      onclick: function () {
        state.idx = (state.idx + 1) % OXIDES.length;
        state.lastChoice = null;
        state.lastCorrect = null;
        syncButtons();
        draw();
      }
    }, [bi({ vi: 'Oxide tiếp theo →', en: 'Next oxide →' })]);

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', { role: 'group', 'data-role': 'class', 'aria-label': KL.i18n.plain({ vi: 'Chọn nhóm oxide', en: 'Choose the oxide class' }) }, groupBtns)]));
    host.appendChild(h('div.wk-controls', null, [nextBtn]));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  oxideSort.model = {
    OXIDES: OXIDES,
    isOxide: isOxide,
    classify: classify,
    evidence: evidence,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-oxides/oxide-sort', oxideSort);
})(typeof window === 'undefined' ? globalThis : window);
