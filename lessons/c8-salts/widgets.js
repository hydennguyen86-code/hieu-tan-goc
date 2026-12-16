/* [Gemini] c8-salts/salt-builder — Ghép ion kim loại & gốc acid, tra công thức và tính tan (Bảng 11.3) */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CATIONS = [
    { id: 'Na',  sym: 'Na',  ion: 'Na⁺',  val: 1, nameVi: 'Sodium',     nameEn: 'Sodium' },
    { id: 'Ag',  sym: 'Ag',  ion: 'Ag⁺',  val: 1, nameVi: 'Silver',     nameEn: 'Silver' },
    { id: 'Ca',  sym: 'Ca',  ion: 'Ca²⁺', val: 2, nameVi: 'Calcium',    nameEn: 'Calcium' },
    { id: 'Ba',  sym: 'Ba',  ion: 'Ba²⁺', val: 2, nameVi: 'Barium',     nameEn: 'Barium' },
    { id: 'Cu',  sym: 'Cu',  ion: 'Cu²⁺', val: 2, nameVi: 'Copper(II)', nameEn: 'Copper(II)' },
    { id: 'Fe2', sym: 'Fe',  ion: 'Fe²⁺', val: 2, nameVi: 'Iron(II)',   nameEn: 'Iron(II)' },
    { id: 'Al',  sym: 'Al',  ion: 'Al³⁺', val: 3, nameVi: 'Aluminium',  nameEn: 'Aluminium' }
  ];

  var ANIONS = [
    { id: 'Cl',  sym: 'Cl',  rad: '−Cl',  val: 1, multi: false, nameVi: 'chloride',  nameEn: 'chloride' },
    { id: 'NO3', sym: 'NO₃', rad: '−NO₃', val: 1, multi: true,  nameVi: 'nitrate',   nameEn: 'nitrate' },
    { id: 'SO4', sym: 'SO₄', rad: '=SO₄', val: 2, multi: true,  nameVi: 'sulfate',   nameEn: 'sulfate' },
    { id: 'CO3', sym: 'CO₃', rad: '=CO₃', val: 2, multi: true,  nameVi: 'carbonate', nameEn: 'carbonate' },
    { id: 'PO4', sym: 'PO₄', rad: '≡PO₄', val: 3, multi: true,  nameVi: 'phosphate', nameEn: 'phosphate' }
  ];

  /* Exact values from Bảng 11.3, SGK KHTN 8 KNTT (tr. 49) */
  var SOLUBILITY = {
    Cl:  { Na: 't', Ag: 'k', Ca: 't', Ba: 't', Cu: 't', Fe2: 't', Al: 't' },
    NO3: { Na: 't', Ag: 't', Ca: 't', Ba: 't', Cu: 't', Fe2: 't', Al: 't' },
    SO4: { Na: 't', Ag: 'i', Ca: 'i', Ba: 'k', Cu: 't', Fe2: 't', Al: 't' },
    CO3: { Na: 't', Ag: 'k', Ca: 'k', Ba: 'k', Cu: '-', Fe2: 'k', Al: '-' },
    PO4: { Na: 't', Ag: 'k', Ca: 'k', Ba: 'k', Cu: 'k', Fe2: 'k', Al: 'k' }
  };

  var SUB = { 1: '', 2: '₂', 3: '₃' };

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function formula(catId, anId) {
    var c = findById(CATIONS, catId);
    var a = findById(ANIONS, anId);
    var g = gcd(c.val, a.val);
    var nCat = a.val / g;
    var nAn = c.val / g;
    var left = c.sym + (SUB[nCat] || '');
    var right = (a.multi && nAn > 1) ? ('(' + a.sym + ')' + SUB[nAn]) : (a.sym + (SUB[nAn] || ''));
    return left + right;
  }

  function name(catId, anId) {
    var c = findById(CATIONS, catId);
    var a = findById(ANIONS, anId);
    return {
      vi: c.nameVi + ' ' + a.nameVi,
      en: c.nameEn + ' ' + a.nameEn
    };
  }

  function soluble(catId, anId) {
    var row = SOLUBILITY[anId];
    return (row && row[catId]) ? row[catId] : '-';
  }

  function solubilityLabel(code) {
    if (code === 't') return { vi: 'Tan tốt (t)', en: 'Soluble (t)', fill: '#dcfce7', stroke: '#15803d', text: '#166534' };
    if (code === 'i') return { vi: 'Ít tan (i)', en: 'Slightly soluble (i)', fill: '#fef3c7', stroke: '#d97706', text: '#92400e' };
    if (code === 'k') return { vi: 'Không tan (k)', en: 'Insoluble (k)', fill: '#ffe4e6', stroke: '#e11d48', text: '#9f1239' };
    return { vi: 'Không tồn tại / phân huỷ (−)', en: 'Decomposes / N/A (−)', fill: '#e2e8f0', stroke: '#475569', text: '#334155' };
  }

  function tasksDone(state) {
    var seen = (state && state.seen) || {};
    var out = {};
    if (seen['Ag:Cl']) out['t-agcl'] = true;
    if (seen['Ba:SO4']) out['t-baso4'] = true;
    if (seen['Na:CO3']) out['t-naco3'] = true;
    return out;
  }

  function saltBuilder(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = { catId: 'Na', anId: 'Cl', seen: { 'Na:Cl': true } };

    var board = svg.create(420, 224, {
      alt: {
        vi: 'Cốc thí nghiệm hiển thị công thức muối, tên gọi và trạng thái tan hay kết tủa trong nước',
        en: 'Lab beaker showing the salt formula, IUPAC name, and whether it dissolves or precipitates'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function draw() {
      var f = formula(state.catId, state.anId);
      var nm = name(state.catId, state.anId);
      var code = soluble(state.catId, state.anId);
      var lbl = solubilityLabel(code);

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 420, height: 224, rx: 14, fill: '#f8fafc' }));

      /* Beaker on left */
      var waterFill = code === 't'
        ? (state.catId === 'Cu' ? '#7dd3fc' : state.catId === 'Fe2' ? '#bbf7d0' : '#bae6fd')
        : '#e0f2fe';
      board.appendChild(el('rect', { x: 26, y: 26, width: 120, height: 158, rx: 14, fill: '#ffffff', stroke: '#334155', 'stroke-width': 3 }));
      board.appendChild(el('rect', { x: 30, y: 76, width: 112, height: 104, rx: 10, fill: waterFill }));
      if (code === 'k') {
        var pFill = state.catId === 'Cu' ? '#38bdf8' : (state.catId === 'Ag' && state.anId === 'PO4') ? '#fde047' : '#ffffff';
        board.appendChild(el('ellipse', { cx: 86, cy: 164, rx: 42, ry: 11, fill: pFill, stroke: '#94a3b8', 'stroke-width': 1.8 }));
      } else if (code === 'i') {
        board.appendChild(el('ellipse', { cx: 86, cy: 166, rx: 32, ry: 6, fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': 1.2 }));
      } else if (code === '-') {
        board.appendChild(el('text', { x: 86, y: 136, 'text-anchor': 'middle', fill: '#475569', 'font-size': 28, 'font-weight': 800 }, ['?']));
      }
      board.appendChild(el('text', { x: 86, y: 60, 'text-anchor': 'middle', fill: '#0f172a', 'font-size': 20, 'font-weight': 800 }, [f]));

      /* Info card on right */
      board.appendChild(el('rect', { x: 166, y: 26, width: 234, height: 158, rx: 12, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 2 }));
      board.appendChild(el('text', { x: 283, y: 62, 'text-anchor': 'middle', fill: '#0f172a', 'font-size': 24, 'font-weight': 800 }, [f]));
      board.appendChild(el('text', { x: 283, y: 92, 'text-anchor': 'middle', fill: '#334155', 'font-size': 18, 'font-weight': 700 }, [nm.en]));
      board.appendChild(el('rect', { x: 170, y: 114, width: 226, height: 54, rx: 10, fill: lbl.fill, stroke: lbl.stroke, 'stroke-width': 2 }));
      board.appendChild(svg.biText(283, 136, { vi: lbl.vi, en: lbl.en }, { size: 18, weight: 700, fill: lbl.text }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Muối đang ghép: ' + f + ' (' + nm.vi + ') — ' + lbl.vi + '.',
        en: 'Current salt: ' + f + ' (' + nm.en + ') — ' + lbl.en + '.'
      }));
    }

    var catBtns = CATIONS.map(function (c) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.catId = c.id;
          state.seen[state.catId + ':' + state.anId] = true;
          checkTasks();
          draw();
        }
      }, [c.ion]);
    });

    var anBtns = ANIONS.map(function (a) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.anId = a.id;
          state.seen[state.catId + ':' + state.anId] = true;
          checkTasks();
          draw();
        }
      }, [a.rad]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, catBtns));
    host.appendChild(h('div.wk-controls', null, anBtns));
    host.appendChild(readout);
    draw();
  }

  saltBuilder.model = {
    CATIONS: CATIONS,
    ANIONS: ANIONS,
    SOLUBILITY: SOLUBILITY,
    formula: formula,
    name: name,
    soluble: soluble,
    solubilityLabel: solubilityLabel,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-salts/salt-builder', saltBuilder);
})(typeof window === 'undefined' ? globalThis : window);
