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
    { formula: 'CO', name: 'carbon monoxide', type: 'neutral', eq: 'CO + HCl / NaOH → ✕' },
    { formula: 'NO', name: 'nitrogen monoxide', type: 'neutral', eq: 'NO + HCl / NaOH → ✕' }
  ];

  var GROUPS = [
    { id: 'base', vi: 'Oxide base', en: 'Basic oxide', fill: '#dbeafe', stroke: '#2563eb' },
    { id: 'acid', vi: 'Oxide acid', en: 'Acidic oxide', fill: '#fee2e2', stroke: '#dc2626' },
    { id: 'amphoteric', vi: 'Oxide lưỡng tính', en: 'Amphoteric oxide', fill: '#f3e8ff', stroke: '#7c3aed' },
    { id: 'neutral', vi: 'Oxide trung tính', en: 'Neutral oxide', fill: '#f1f5f9', stroke: '#475569' }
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

  function tasksDone(state) {
    var out = {};
    if (state.sortedBase) out['t-base'] = true;
    if (state.sortedAcid) out['t-acid'] = true;
    if (state.sortedSpecial) out['t-special'] = true;
    return out;
  }

  function oxideSort(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      idx: 0,
      lastChoice: null,
      lastCorrect: null,
      sortedBase: false,
      sortedAcid: false,
      sortedSpecial: false
    };

    var board = svg.create(420, 244, {
      alt: {
        vi: 'Thẻ công thức oxide và bốn nhóm phân loại: oxide base, oxide acid, oxide lưỡng tính và oxide trung tính',
        en: 'Oxide formula card and four classification bins: basic, acidic, amphoteric, and neutral oxides'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function draw() {
      var item = OXIDES[state.idx];
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 420, height: 244, rx: 14, fill: '#f8fafc' }));

      /* Active oxide card */
      board.appendChild(el('rect', { x: 70, y: 14, width: 280, height: 74, rx: 12, fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 2.5 }));
      board.appendChild(el('text', { x: 210, y: 48, 'text-anchor': 'middle', fill: '#0369a1', 'font-size': 26, 'font-weight': 800 }, [item.formula]));
      board.appendChild(el('text', { x: 210, y: 74, 'text-anchor': 'middle', fill: '#475569', 'font-size': 18, 'font-weight': 700 }, [item.name]));

      /* 4 bins */
      var boxes = [
        { x: 16, y: 102, g: GROUPS[0] },
        { x: 214, y: 102, g: GROUPS[1] },
        { x: 16, y: 170, g: GROUPS[2] },
        { x: 214, y: 170, g: GROUPS[3] }
      ];
      boxes.forEach(function (b) {
        var active = state.lastChoice === b.g.id;
        var strokeColor = active ? (state.lastCorrect ? '#16a34a' : '#dc2626') : b.g.stroke;
        board.appendChild(el('rect', { x: b.x, y: b.y, width: 190, height: 58, rx: 10, fill: b.g.fill, stroke: strokeColor, 'stroke-width': active ? 3.5 : 2 }));
        board.appendChild(svg.biText(b.x + 95, b.y + 24, { vi: b.g.vi, en: b.g.en }, { size: 18, weight: 700, fill: '#1e293b' }));
      });

      KL.ui.clear(readout);
      if (state.lastChoice === null) {
        readout.appendChild(bi({
          vi: 'Chọn nhóm đúng cho ' + item.formula + ' (' + item.name + ') bằng các nút bên dưới.',
          en: 'Choose the matching class for ' + item.formula + ' (' + item.name + ') using the buttons below.'
        }));
      } else if (state.lastCorrect) {
        readout.appendChild(bi({
          vi: 'Đúng! ' + item.formula + ' thuộc nhóm ' + GROUPS.find(function (g) { return g.id === item.type; }).vi + '. Minh hoạ: ' + item.eq,
          en: 'Correct! ' + item.formula + ' is a ' + GROUPS.find(function (g) { return g.id === item.type; }).en + '. Example: ' + item.eq
        }));
      } else {
        readout.appendChild(bi({
          vi: 'Chưa đúng với ' + item.formula + '. Gợi ý: xét xem chất này tác dụng với acid, với base, với cả hai hay không tác dụng.',
          en: 'Not quite for ' + item.formula + '. Hint: check whether it reacts with acids, bases, both, or neither.'
        }));
      }

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Chất đang xem: ' + (state.idx + 1) + ' / ' + OXIDES.length + '. Bấm "Oxide tiếp theo" để đổi chất.',
        en: 'Current oxide: ' + (state.idx + 1) + ' / ' + OXIDES.length + '. Click "Next oxide" to switch.'
      }));
    }

    var groupBtns = GROUPS.map(function (g) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          var item = OXIDES[state.idx];
          state.lastChoice = g.id;
          state.lastCorrect = (classify(item.formula) === g.id);
          if (state.lastCorrect) {
            if (g.id === 'base') state.sortedBase = true;
            if (g.id === 'acid') state.sortedAcid = true;
            if (g.id === 'amphoteric' || g.id === 'neutral') state.sortedSpecial = true;
            checkTasks();
          }
          draw();
        }
      }, [bi({ vi: g.vi, en: g.en })]);
    });

    var nextBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.idx = (state.idx + 1) % OXIDES.length;
        state.lastChoice = null;
        state.lastCorrect = null;
        draw();
      }
    }, [bi({ vi: 'Oxide tiếp theo →', en: 'Next oxide →' })]);

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, groupBtns));
    host.appendChild(h('div.wk-controls', null, [nextBtn]));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  oxideSort.model = {
    OXIDES: OXIDES,
    isOxide: isOxide,
    classify: classify,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-oxides/oxide-sort', oxideSort);
})(typeof window === 'undefined' ? globalThis : window);
