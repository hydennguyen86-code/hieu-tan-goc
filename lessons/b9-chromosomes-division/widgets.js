(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var SPECIES = [
    { id: 'fruit-fly', vi: 'Ruồi giấm', en: 'Fruit fly', twoN: 8 },
    { id: 'pea', vi: 'Đậu hà lan', en: 'Pea', twoN: 14 },
    { id: 'cabbage', vi: 'Bắp cải', en: 'Cabbage', twoN: 18 },
    { id: 'corn', vi: 'Ngô', en: 'Corn', twoN: 20 },
    { id: 'rice', vi: 'Lúa nước', en: 'Rice', twoN: 24 },
    { id: 'tomato', vi: 'Cà chua', en: 'Tomato', twoN: 24 },
    { id: 'human', vi: 'Người', en: 'Human', twoN: 46 },
    { id: 'chimp', vi: 'Tinh tinh', en: 'Chimpanzee', twoN: 48 },
    { id: 'chicken', vi: 'Gà', en: 'Chicken', twoN: 78 }
  ];

  function divide(kind, twoN) {
    var k = kind === 'meiosis' ? 'meiosis' : 'mitosis';
    var n2 = Math.floor(Number(twoN));
    if (!isFinite(n2) || n2 < 2) n2 = 8;
    if (n2 % 2 !== 0) n2 = n2 + 1;

    if (k === 'mitosis') {
      return {
        kind: 'mitosis',
        parentChromosomes: n2,
        daughterCells: 2,
        chromosomesPerCell: n2,
        ploidy: '2n',
        divisions: 1
      };
    }
    return {
      kind: 'meiosis',
      parentChromosomes: n2,
      daughterCells: 4,
      chromosomesPerCell: n2 / 2,
      ploidy: 'n',
      divisions: 2
    };
  }

  var model = {
    divide: divide,
    species: SPECIES
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var state = {
      kind: 'mitosis',
      twoN: 8,
      triedMitosis: false,
      triedMeiosis: false
    };

    var wrap = h('div', { class: 'wk-wrap' });
    var controls = h('div', { class: 'wk-controls' });

    var kindRow = h('div', { class: 'wk-btn-row' });
    var kindBtns = {};
    [
      { id: 'mitosis', vi: 'Nguyên phân', en: 'Mitosis' },
      { id: 'meiosis', vi: 'Giảm phân', en: 'Meiosis' }
    ].forEach(function (d) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn' + (state.kind === d.id ? ' active' : ''),
        onclick: function () {
          state.kind = d.id;
          if (d.id === 'mitosis') state.triedMitosis = true;
          else state.triedMeiosis = true;
          render();
        }
      }, bi({ vi: d.vi, en: d.en }, 'span'));
      kindBtns[d.id] = b;
      kindRow.appendChild(b);
    });
    controls.appendChild(kindRow);

    var spRow = h('div', { class: 'wk-btn-row' });
    spRow.appendChild(h('span', { class: 'wk-label' }, bi({ vi: 'Loài (2n):', en: 'Species (2n):' }, 'span')));

    var presets = [
      { vi: 'Ruồi giấm (8)', en: 'Fruit fly (8)', twoN: 8 },
      { vi: 'Đậu hà lan (14)', en: 'Pea (14)', twoN: 14 },
      { vi: 'Lúa (24)', en: 'Rice (24)', twoN: 24 },
      { vi: 'Người (46)', en: 'Human (46)', twoN: 46 },
      { vi: 'Gà (78)', en: 'Chicken (78)', twoN: 78 }
    ];
    var spBtns = {};
    presets.forEach(function (sp) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn' + (state.twoN === sp.twoN ? ' active' : ''),
        onclick: function () {
          state.twoN = sp.twoN;
          if (state.kind === 'mitosis') state.triedMitosis = true;
          else state.triedMeiosis = true;
          render();
        }
      }, bi({ vi: sp.vi, en: sp.en }, 'span'));
      spBtns[sp.twoN] = b;
      spRow.appendChild(b);
    });
    controls.appendChild(spRow);

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Sơ đồ kết quả nguyên phân tạo 2 tế bào con 2n hoặc giảm phân tạo 4 tế bào con đơn bội n.',
        en: 'Diagram showing mitosis yielding 2 diploid 2n cells or meiosis yielding 4 haploid n cells.'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    function render() {
      Object.keys(kindBtns).forEach(function (k) {
        kindBtns[k].className = 'wk-btn' + (state.kind === k ? ' active' : '');
      });
      Object.keys(spBtns).forEach(function (k) {
        spBtns[k].className = 'wk-btn' + (state.twoN === Number(k) ? ' active' : '');
      });

      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var S = KL.svg;
      var res = divide(state.kind, state.twoN);

      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 392, height: 212, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5 }));

      svg.appendChild(S.el('circle', { cx: 80, cy: 110, r: 46, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.5 }));
      svg.appendChild(S.biText(80, 96, { vi: '1 TB mẹ', en: '1 parent' }, { size: 19, weight: 700, fill: '#1e3a8a' }));
      svg.appendChild(S.biText(80, 128, { vi: '2n = ' + res.parentChromosomes, en: '2n = ' + res.parentChromosomes }, { size: 19, weight: 700, fill: '#1d4ed8' }));

      svg.appendChild(S.el('line', { x1: 132, y1: 110, x2: 186, y2: 110, stroke: '#334155', 'stroke-width': 3 }));
      svg.appendChild(S.el('polygon', { points: '194,110 182,103 182,117', fill: '#334155' }));
      svg.appendChild(S.biText(162, 74, {
        vi: res.kind === 'mitosis' ? '1 lần chia' : '2 lần chia',
        en: res.kind === 'mitosis' ? '1 division' : '2 divisions'
      }, { size: 19, weight: 700, fill: '#334155' }));

      if (res.kind === 'mitosis') {
        [64, 156].forEach(function (cy) {
          svg.appendChild(S.el('circle', { cx: 292, cy: cy, r: 40, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.5 }));
          svg.appendChild(S.biText(292, cy - 8, { vi: '2n = ' + res.chromosomesPerCell, en: 'diploid' }, { size: 19, weight: 700, fill: '#166534' }));
        });
      } else {
        var coords = [
          { cx: 244, cy: 64 },
          { cx: 340, cy: 64 },
          { cx: 244, cy: 156 },
          { cx: 340, cy: 156 }
        ];
        coords.forEach(function (pt) {
          svg.appendChild(S.el('circle', { cx: pt.cx, cy: pt.cy, r: 38, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2.5 }));
          svg.appendChild(S.biText(pt.cx, pt.cy - 8, { vi: 'n = ' + res.chromosomesPerCell, en: 'haploid' }, { size: 19, weight: 700, fill: '#92400e' }));
        });
      }

      msg.innerHTML = '';
      if (res.kind === 'mitosis') {
        msg.appendChild(bi({
          vi: 'Nguyên phân: từ 1 tế bào mẹ (2n = ' + res.parentChromosomes + ') tạo 2 tế bào con giống nhau và giống mẹ, mỗi tế bào có 2n = ' + res.chromosomesPerCell + ' NST.',
          en: 'Mitosis: 1 parent cell (2n = ' + res.parentChromosomes + ') forms 2 identical daughter cells, each with 2n = ' + res.chromosomesPerCell + ' chromosomes.'
        }, 'span'));
      } else {
        msg.appendChild(bi({
          vi: 'Giảm phân: từ 1 tế bào mẹ (2n = ' + res.parentChromosomes + ') qua 2 lần phân chia tạo 4 tế bào con đơn bội, mỗi tế bào có n = ' + res.chromosomesPerCell + ' NST.',
          en: 'Meiosis: 1 parent cell (2n = ' + res.parentChromosomes + ') undergoes 2 divisions to form 4 haploid daughter cells, each with n = ' + res.chromosomesPerCell + ' chromosomes.'
        }, 'span'));
      }

      if (ctx && typeof ctx.done === 'function') {
        if (state.triedMitosis) ctx.done('b9cd-t1');
        if (state.triedMeiosis) ctx.done('b9cd-t2');
      }
    }

    render();
    wrap.appendChild(controls);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);
  }

  mount.model = model;
  KL.registerWidget('b9-chromosomes-division/cell-divider', mount);
})(typeof window !== 'undefined' ? window : globalThis);
