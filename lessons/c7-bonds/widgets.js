/* Model for electron transfer and electron sharing in three simple examples. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var shells = { H: [1], He: [2], O: [2, 6], Ne: [2, 8], Na: [2, 8, 1], Cl: [2, 8, 7], Ar: [2, 8, 8] };
  var cases = {
    NaCl: { atoms: ['Na', 'Cl'], transfer: 1, sharedPairs: 0 },
    H2: { atoms: ['H', 'H'], transfer: 0, sharedPairs: 1 },
    H2O: { atoms: ['H', 'O', 'H'], transfer: 0, sharedPairs: 2 }
  };
  function shellCount(symbol) {
    return Object.prototype.hasOwnProperty.call(shells, symbol) ? shells[symbol].slice() : null;
  }
  function state(id, joined) {
    if (!Object.prototype.hasOwnProperty.call(cases, id)) return null;
    var sample = cases[id];
    var atoms = sample.atoms.map(function (symbol) {
      var outer = shells[symbol][shells[symbol].length - 1];
      return { symbol: symbol, outer: outer, charge: 0 };
    });
    if (joined && sample.transfer) {
      atoms[0].outer = 8;
      atoms[0].charge = 1;
      atoms[1].outer += sample.transfer;
      atoms[1].charge = -1;
    } else if (joined && sample.sharedPairs) {
      atoms.forEach(function (a) { a.outer += a.symbol === 'O' ? 2 : 1; });
    }
    return {
      atoms: atoms, transferred: joined ? sample.transfer : 0,
      sharedPairs: joined ? sample.sharedPairs : 0
    };
  }

  function bondLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var names = { NaCl: 'NaCl', H2: 'H₂', H2O: 'H₂O' };
    var selected = 'NaCl', joined = false;
    var pane = S.create(400, 180, { alt: { vi: 'Sơ đồ electron lớp ngoài cùng', en: 'Outer-shell electron diagram' } });
    var output = h('div.wk-msg', { 'aria-live': 'polite' });
    var choices = {};
    var selector = h('div.wk-seg');
    Object.keys(names).forEach(function (id) {
      choices[id] = h('button.wk-btn', { type: 'button', onclick: function () {
        selected = id;
        joined = false;
        draw();
      } }, names[id]);
      selector.appendChild(choices[id]);
    });
    var action = h('button.wk-btn', { type: 'button', onclick: function () {
      joined = !joined;
      draw();
      if (joined) ctx.done(selected === 'NaCl' ? 'transfer' : selected === 'H2' ? 'share-one' : 'share-two');
    } });

    function dot(x, y, shared) {
      pane.appendChild(S.el('circle', { cx: x, cy: y, r: 4, fill: shared ? '#b45309' : '#0f766e' }));
    }
    function draw() {
      var snapshot = state(selected, joined);
      Object.keys(choices).forEach(function (id) {
        choices[id].setAttribute('aria-pressed', String(id === selected));
      });
      KL.ui.clear(action).appendChild(bi(joined ? { vi: 'Tách lại', en: 'Reset atoms' } :
        selected === 'NaCl' ? { vi: 'Chuyển electron', en: 'Transfer electron' } : { vi: 'Dùng chung electron', en: 'Share electrons' }));
      S.clear(pane);
      var centres = snapshot.atoms.length === 2 ? [113, 287] : [67, 200, 333];
      snapshot.atoms.forEach(function (atom, i) {
        var cx = centres[i];
        pane.appendChild(S.el('circle', { cx: cx, cy: 90, r: 39, fill: '#ecfeff', stroke: '#0f766e', 'stroke-width': 2 }));
        var symbol = atom.symbol + (atom.charge > 0 ? '⁺' : atom.charge < 0 ? '⁻' : '');
        pane.appendChild(S.biText(cx, 97, { vi: symbol, en: symbol }, { size: 24, fill: '#1e293b', weight: 800 }));
        var local = snapshot.sharedPairs ? (atom.symbol === 'O' ? 4 : 0) : atom.outer;
        for (var e = 0; e < local; e++) {
          var pos = S.onCircle(cx, 90, 39, snapshot.sharedPairs && local === 4 ? [-105, -75, 75, 105][e] : -90 + e * 360 / local);   // O in H₂O: lone pairs above and below, clear of the bonds
          dot(pos.x, pos.y, false);
        }
      });
      for (var pair = 0; pair < snapshot.sharedPairs; pair++) {
        var x = (centres[pair] + centres[pair + 1]) / 2;
        pane.appendChild(S.el('line', { x1: centres[pair] + 39, y1: 90, x2: centres[pair + 1] - 39, y2: 90, stroke: '#b45309', 'stroke-width': 2 }));
        dot(x, 84, true);
        dot(x, 96, true);
      }
      var counts = snapshot.atoms.map(function (a) { return a.outer; }).join(' · ');
      var message = joined && snapshot.transferred ? { vi: 'Na⁺ hút Cl⁻. Mỗi ion có 8 electron lớp ngoài cùng.',
        en: 'Na⁺ attracts Cl⁻. Each ion has 8 outer-shell electrons.' } :
        joined ? { vi: 'Số electron tính cho từng nguyên tử: ' + counts + '. Chấm cam biểu diễn electron dùng chung.',
          en: 'Electrons counted for each atom: ' + counts + '. Orange dots show shared electrons.' } :
        { vi: 'Số electron lớp ngoài cùng: ' + counts, en: 'Outer-shell electrons: ' + counts };
      KL.ui.clear(output).appendChild(bi(message));
    }

    host.appendChild(selector);
    host.appendChild(pane);
    host.appendChild(action);
    host.appendChild(output);
    draw();
    return { destroy: function () {} };
  }

  bondLab.model = { shellCount: shellCount, state: state };
  KL.registerWidget('c7-bonds/bond-lab', bondLab);
})(typeof window !== 'undefined' ? window : globalThis);
