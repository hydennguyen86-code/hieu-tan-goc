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
    if (code === 't') return { vi: 'Tan tốt (t)', en: 'Soluble (t)', shortVi: 'Tan tốt (t)', shortEn: 'Soluble (t)', fill: '#dcfce7', stroke: '#15803d', text: '#166534' };
    if (code === 'i') return { vi: 'Ít tan (i)', en: 'Slightly soluble (i)', shortVi: 'Ít tan (i)', shortEn: 'Slightly (i)', fill: '#fef3c7', stroke: '#d97706', text: '#92400e' };
    if (code === 'k') return { vi: 'Không tan (k)', en: 'Insoluble (k)', shortVi: 'Không tan (k)', shortEn: 'Insoluble (k)', fill: '#ffe4e6', stroke: '#e11d48', text: '#9f1239' };
    return {
      vi: 'không tồn tại hoặc bị nước phân huỷ (−)',
      en: 'does not exist or decomposes in water (−)',
      shortVi: 'Không có (−)',
      shortEn: 'None (−)',
      fill: '#e2e8f0', stroke: '#475569', text: '#334155'
    };
  }

  function tasksDone(state) {
    var seen = (state && state.seen) || {};
    var out = {};
    if (seen['Ca:CO3']) out['t-agcl'] = true;
    if (seen['Ca:SO4']) out['t-baso4'] = true;
    if (seen['Na:CO3']) out['t-naco3'] = true;
    return out;
  }

  function saltBuilder(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = { catId: 'Cu', anId: 'Cl', seen: {} };   // opens on a salt no task names, so trying one row of buttons in turn ticks nothing
    var reported = {};

    var board = svg.create(400, 224, {
      alt: {
        vi: 'Cốc nước và thẻ ghi công thức, tên và tính tan của muối đang ghép',
        en: 'A beaker of water and a card with the formula, name and solubility of the chosen salt'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) {
        if (done[id] && !reported[id]) {
          reported[id] = true;
          ctx.done(id);
        }
      });
    }

    var catBtns = CATIONS.map(function (c) {
      return h('button', {
        type: 'button',
        'data-value': c.id,
        'aria-pressed': c.id === state.catId ? 'true' : 'false',
        onclick: function () {
          state.catId = c.id;
          state.seen[state.catId + ':' + state.anId] = true;
          syncButtons();
          checkTasks();
          draw();
        }
      }, [c.ion]);
    });

    var anBtns = ANIONS.map(function (a) {
      return h('button', {
        type: 'button',
        'data-value': a.id,
        'aria-pressed': a.id === state.anId ? 'true' : 'false',
        onclick: function () {
          state.anId = a.id;
          state.seen[state.catId + ':' + state.anId] = true;
          syncButtons();
          checkTasks();
          draw();
        }
      }, [a.rad]);
    });

    function syncButtons() {
      catBtns.forEach(function (btn, i) {
        btn.setAttribute('aria-pressed', state.catId === CATIONS[i].id ? 'true' : 'false');
      });
      anBtns.forEach(function (btn, i) {
        btn.setAttribute('aria-pressed', state.anId === ANIONS[i].id ? 'true' : 'false');
      });
    }

    function draw() {
      var f = formula(state.catId, state.anId);
      var nm = name(state.catId, state.anId);
      var code = soluble(state.catId, state.anId);
      var lbl = solubilityLabel(code);

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 224, rx: 14, fill: '#f8fafc' }));

      /* Beaker on left */
      var waterFill = code === 't'
        ? (state.catId === 'Cu' ? '#38bdf8' : state.catId === 'Fe2' ? '#bbf7d0' : '#bae6fd')
        : '#e0f2fe';
      board.appendChild(el('rect', { x: 18, y: 24, width: 118, height: 164, rx: 14, fill: '#ffffff', stroke: '#334155', 'stroke-width': 3 }));
      board.appendChild(el('rect', { x: 22, y: 74, width: 110, height: 110, rx: 10, fill: waterFill }));
      if (code === 'k') {
        var pFill = state.catId === 'Cu' ? '#38bdf8' : (state.catId === 'Ag' && state.anId === 'PO4') ? '#fde047' : '#ffffff';
        board.appendChild(el('ellipse', { cx: 77, cy: 168, rx: 40, ry: 11, fill: pFill, stroke: '#94a3b8', 'stroke-width': 1.8 }));
      } else if (code === 'i') {
        board.appendChild(el('ellipse', { cx: 77, cy: 170, rx: 30, ry: 6, fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': 1.2 }));
      } else if (code === '-') {
        board.appendChild(el('text', { x: 77, y: 138, 'text-anchor': 'middle', fill: '#475569', 'font-size': 28, 'font-weight': 800 }, ['?']));
      }
      board.appendChild(el('text', { x: 77, y: 58, 'text-anchor': 'middle', fill: '#0f172a', 'font-size': 21, 'font-weight': 800 }, [f]));

      /* Info card on right */
      board.appendChild(el('rect', { x: 146, y: 24, width: 244, height: 164, rx: 12, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 2 }));
      board.appendChild(el('text', { x: 268, y: 60, 'text-anchor': 'middle', fill: '#0f172a', 'font-size': 24, 'font-weight': 800 }, [f]));
      board.appendChild(el('text', { x: 268, y: 92, 'text-anchor': 'middle', fill: '#334155', 'font-size': 21, 'font-weight': 700 }, [nm.en]));
      board.appendChild(el('rect', { x: 158, y: 110, width: 220, height: 64, rx: 10, fill: lbl.fill, stroke: lbl.stroke, 'stroke-width': 2 }));
      board.appendChild(svg.biText(268, 136, { vi: lbl.shortVi, en: lbl.shortEn }, { size: 23, weight: 800, fill: lbl.text }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Công thức: ' + f + ' (' + nm.vi + '). Bảng 11.3: ' + lbl.vi + '.',
        en: 'Formula: ' + f + ' (' + nm.en + '). Table 11.3: ' + lbl.en + '.'
      }));
    }

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', { role: 'group', 'data-role': 'cation', 'aria-label': KL.i18n.plain({ vi: 'Chọn ion kim loại', en: 'Choose the metal ion' }) }, catBtns)]));
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', { role: 'group', 'data-role': 'anion', 'aria-label': KL.i18n.plain({ vi: 'Chọn gốc acid', en: 'Choose the acid radical' }) }, anBtns)]));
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
