/* [Opus-C] c7-atom widgets.
 *
 * "c7-atom/builder": an atom workshop. Add / remove protons, neutrons and electrons.
 * Model (school level, KHTN 7 - Rutherford-Bohr picture):
 *   element      = decided ONLY by the number of protons (Z = 1..20 named here)
 *   charge       = protons - electrons (in units of the electron charge)
 *   mass (amu)   ~ protons x 1 + neutrons x 1 (electrons ~ 1/1836 amu each: shown as negligible)
 *   shells       = electrons fill 2, 8, 8, then a 4th shell (valid for the first 20 electrons only)
 * Pictures are NOT to scale (stated in the widget). The pure model is exposed as factory.model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  // Z: [symbol, Vietnamese name (IUPAC, as in the new textbooks), English name, neutrons in the most common atom]
  var ELEMENTS = [null,
    ['H', 'hydrogen', 'hydrogen', 0], ['He', 'helium', 'helium', 2], ['Li', 'lithium', 'lithium', 4], ['Be', 'beryllium', 'beryllium', 5],
    ['B', 'boron', 'boron', 6], ['C', 'carbon', 'carbon', 6], ['N', 'nitrogen', 'nitrogen', 7], ['O', 'oxygen', 'oxygen', 8],
    ['F', 'fluorine', 'fluorine', 10], ['Ne', 'neon', 'neon', 10], ['Na', 'sodium', 'sodium', 12], ['Mg', 'magnesium', 'magnesium', 12],
    ['Al', 'aluminium', 'aluminium', 14], ['Si', 'silicon', 'silicon', 14], ['P', 'phosphorus', 'phosphorus', 16], ['S', 'sulfur', 'sulfur', 16],
    ['Cl', 'chlorine', 'chlorine', 18], ['Ar', 'argon', 'argon', 22], ['K', 'potassium', 'potassium', 20], ['Ca', 'calcium', 'calcium', 20]
  ];
  var MAX_P = 20, MAX_N = 24, MAX_E = 20;
  var SHELL_CAP = [2, 8, 8, 2];          // 4th shell holds at most 2 electrons for the first 20 elements
  var E_MASS = 1 / 1836;                 // electron mass relative to a proton (~0.00055 amu)

  var model = {
    ELEMENTS: ELEMENTS, MAX_P: MAX_P, MAX_N: MAX_N, MAX_E: MAX_E, SHELL_CAP: SHELL_CAP, E_MASS: E_MASS,
    /** Element info for a proton count, or null for 0 / out of range. */
    element: function (p) {
      var e = ELEMENTS[p];
      return e ? { z: p, symbol: e[0], vi: e[1], en: e[2], commonN: e[3] } : null;
    },
    /** Electrons per shell, filled 2, 8, 8, 2 (school rule for up to 20 electrons). */
    shells: function (e) {
      var out = [], left = Math.max(0, Math.min(e, MAX_E));
      for (var i = 0; i < SHELL_CAP.length && left > 0; i++) { var k = Math.min(left, SHELL_CAP[i]); out.push(k); left -= k; }
      return out;
    },
    charge: function (a) { return a.p - a.e; },
    /** Mass in amu: protons and neutrons ~1 amu each; electrons nearly nothing. */
    mass: function (a) { return a.p + a.n + a.e * E_MASS; },
    massRounded: function (a) { return a.p + a.n; },
    neutral: function (a) { return a.p === a.e; },
    /** Fraction of the mass sitting in the nucleus (0..1). */
    nucleusShare: function (a) { var m = model.mass(a); return m ? (a.p + a.n) / m : 0; },
    /** Apply a +/- action, clamped. kind: 'p' | 'n' | 'e', d: +1 | -1. Returns a new atom. */
    change: function (a, kind, d) {
      var max = { p: MAX_P, n: MAX_N, e: MAX_E }[kind];
      var b = { p: a.p, n: a.n, e: a.e };
      b[kind] = Math.max(0, Math.min(max, b[kind] + d));
      return b;
    }
  };

  function fmtCharge(c) { return c === 0 ? '0' : (c > 0 ? '+' + c : '−' + (-c)); }

  function builder(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var atom = { p: 1, n: 0, e: 1 };
    var W = 640, H = 448, CX = 320, CY = 222;
    var RADII = [74, 112, 148, 180];
    var COUNT_AT = [[42, -65], [94, -89], [150, -69], [188, -44]];   // where each shell's count sits, from the centre: clear of electrons and other counts
    var P_COL = '#dc2626', N_COL = '#94a3b8', E_COL = '#2563eb';
    KL.ui.addStyle('c7-atom', '.at-rows{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.5rem;margin-top:.6rem}' +
      '.at-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.35rem;background:var(--soft);border-radius:12px;padding:.4rem .5rem;min-width:0}' +
      '.at-row .at-head{flex:1 0 100%;display:flex;align-items:center;justify-content:center;gap:.35rem}.at-row .at-name{font-weight:800;font-size:.88rem;text-align:center}' +
      '.at-row .at-count{font-weight:900;font-size:1.2rem;min-width:2.2rem;text-align:center}' +
      '.at-row .wk-btn{min-width:44px;min-height:44px;font-size:1.2rem;padding:0}' +
      '.at-dot{width:14px;height:14px;border-radius:50%;flex:none}.at-msg-warn{background:#fef3c7!important}.at-msg-ok{background:#dcfce7!important}' +
      '.at-presets{display:flex;flex-wrap:wrap;gap:.3rem}');

    var svg = S.create(W, H, { alt: { vi: 'Mô hình nguyên tử: hạt nhân ở giữa gồm proton và neutron, các electron xếp trên các lớp quanh hạt nhân', en: 'Atom model: a nucleus of protons and neutrons in the middle, electrons arranged in shells around it' } });
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc', rx: 12 }));
    var shellG = el('g'), nucG = el('g'), elecG = el('g'), labelG = el('g');
    [shellG, nucG, elecG, labelG].forEach(function (g) { svg.appendChild(g); });

    var counts = {}, readout = h('div.wk-readout'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function row(kind, name, color) {
      counts[kind] = h('span.at-count', { 'data-role': kind + '-count' }, '0');
      return h('div.at-row', null, [
        h('span.at-head', null, [h('span.at-dot', { style: 'background:' + color }), bi(name, 'span', 'at-name')]),
        h('button.wk-btn', { type: 'button', 'data-role': kind + '-remove', 'aria-label': KL.i18n.plain({ vi: 'Bớt ', en: 'Remove ' }) + KL.i18n.plain(name), onclick: function () { act(kind, -1); } }, '−'),
        counts[kind],
        h('button.wk-btn', { type: 'button', 'data-role': kind + '-add', 'aria-label': KL.i18n.plain({ vi: 'Thêm ', en: 'Add ' }) + KL.i18n.plain(name), onclick: function () { act(kind, +1); } }, '+')
      ]);
    }
    var rows = h('div.at-rows', null, [
      row('p', { vi: 'Proton (+)', en: 'Proton (+)' }, P_COL),
      row('n', { vi: 'Neutron (0)', en: 'Neutron (0)' }, N_COL),
      row('e', { vi: 'Electron (−)', en: 'Electron (−)' }, E_COL)
    ]);
    function preset(label, a, role) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { atom = { p: a.p, n: a.n, e: a.e }; history = []; draw(); } }, bi(label));
    }
    var presets = h('div.wk-group', null, [bi({ vi: 'Bắt đầu lại từ', en: 'Start again from' }, 'span', 'wk-label'), h('div.at-presets', null, [
      preset({ vi: 'Trống', en: 'Empty' }, { p: 0, n: 0, e: 0 }, 'reset'),
      preset({ vi: 'Hydrogen', en: 'Hydrogen' }, { p: 1, n: 0, e: 1 }, 'preset-h'),
      preset({ vi: 'Helium', en: 'Helium' }, { p: 2, n: 2, e: 2 }, 'preset-he')
    ])]);

    host.appendChild(svg); host.appendChild(rows); host.appendChild(readout); host.appendChild(msg);
    host.appendChild(h('div.wk-controls', null, [presets]));
    host.appendChild(bi({ vi: 'Hình không theo tỉ lệ: hạt nhân thật nhỏ hơn nguyên tử khoảng 100 000 lần. Electron thật không chạy trên vòng tròn; các vòng chỉ cho biết electron thuộc lớp nào.',
      en: 'Not to scale: a real nucleus is roughly 100,000 times smaller than the atom. Real electrons do not run along circles; the rings only show which shell each electron belongs to.' }, 'p', 'muted'));

    var history = [];
    function act(kind, d) {
      var before = atom, after = model.change(atom, kind, d);
      if (after[kind] === before[kind]) { flash(kind, d); return; }
      atom = after;
      // explore tasks (ids match lesson.js)
      if (kind === 'n' && d > 0 && before.p >= 1) ctx.done('neutron');
      if (kind === 'e' && before.p >= 1 && before.p === before.e) ctx.done('ion');
      if (kind === 'p' && before.p >= 1 && after.p >= 1) ctx.done('proton');
      history.push(kind);
      draw();
    }
    function flash(kind, d) {
      setMsg(d > 0 ? { vi: 'Xưởng này chỉ lắp tới 20 proton, 24 neutron, 20 electron.', en: 'This workshop only goes up to 20 protons, 24 neutrons and 20 electrons.' }
        : { vi: 'Không còn hạt nào để bớt.', en: 'There is nothing left to remove.' }, 'warn');
    }
    function setMsg(text, tone) {
      msg.className = 'wk-msg' + (tone ? ' at-msg-' + tone : '');
      KL.ui.clear(msg).appendChild(bi(text));
    }

    function nucleusLayout(np, nn) {
      // pack protons and neutrons in rings, alternating colours; radius grows with count
      var total = np + nn, pts = [], r = 9;
      if (!total) return pts;
      var order = [], pi = 0, ni = 0;
      for (var i = 0; i < total; i++) {
        if ((i % 2 === 0 && pi < np) || ni >= nn) { order.push('p'); pi++; } else { order.push('n'); ni++; }
      }
      var placed = 0, ring = 0;
      while (placed < total) {
        var cap = ring === 0 ? 1 : ring * 6, rr = ring * r * 1.5;
        for (var k = 0; k < cap && placed < total; k++) {
          var a = (k / cap) * Math.PI * 2 + ring * 0.5;
          pts.push({ x: CX + rr * Math.cos(a), y: CY + rr * Math.sin(a), kind: order[placed] });
          placed++;
        }
        ring++;
      }
      return pts;
    }

    function draw() {
      var shells = model.shells(atom.e), info = model.element(atom.p), q = model.charge(atom);
      S.clear(shellG); S.clear(nucG); S.clear(elecG); S.clear(labelG);
      var nShellsShown = Math.max(shells.length, 1);
      for (var i = 0; i < nShellsShown; i++) {
        shellG.appendChild(el('circle', { cx: CX, cy: CY, r: RADII[i], fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }));
        var full = shells[i] === SHELL_CAP[i];
        labelG.appendChild(el('text', { x: CX + COUNT_AT[i][0], y: CY + COUNT_AT[i][1], stroke: '#f8fafc', 'stroke-width': 6, 'paint-order': 'stroke', 'font-size': 30, 'font-weight': 800, fill: full ? '#15803d' : '#475569',
          text: (shells[i] || 0) + '/' + SHELL_CAP[i] }));
      }
      nucleusLayout(atom.p, atom.n).forEach(function (pt) {
        nucG.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 12, fill: pt.kind === 'p' ? P_COL : N_COL, stroke: '#ffffff', 'stroke-width': 1.5 }));
        if (pt.kind === 'p') nucG.appendChild(el('text', { x: pt.x, y: pt.y + 9, 'text-anchor': 'middle', 'font-size': 27, 'font-weight': 900, fill: '#fff', text: '+' }));
      });
      shells.forEach(function (k, si) {
        for (var j = 0; j < k; j++) {
          var a = -Math.PI / 2 + (j / k) * Math.PI * 2 + si * 0.3;
          var x = CX + RADII[si] * Math.cos(a), y = CY + RADII[si] * Math.sin(a);
          elecG.appendChild(el('circle', { cx: x, cy: y, r: 12, fill: E_COL, stroke: '#fff', 'stroke-width': 1.5 }));
          elecG.appendChild(el('text', { x: x, y: y + 9, 'text-anchor': 'middle', 'font-size': 27, 'font-weight': 900, fill: '#fff', text: '−' }));
        }
      });
      labelG.appendChild(S.biText(16, 32, info ? { vi: info.vi + ' (' + info.symbol + ')', en: info.en + ' (' + info.symbol + ')' } : { vi: 'Chưa là nguyên tố nào', en: 'Not an element yet' },
        { size: 30, anchor: 'start', weight: 800, fill: '#0f766e' }));
      labelG.appendChild(S.biText(W - 16, 32, { vi: 'Điện tích: ' + fmtCharge(q), en: 'Charge: ' + fmtCharge(q) }, { size: 30, anchor: 'end', weight: 800, fill: q === 0 ? '#15803d' : '#b45309' }));
      labelG.appendChild(S.biText(16, H - 40, { vi: 'Không theo tỉ lệ', en: 'Not to scale' }, { size: 30, anchor: 'start', fill: '#64748b' }));

      counts.p.textContent = atom.p; counts.n.textContent = atom.n; counts.e.textContent = atom.e;
      KL.ui.clear(readout);
      [
        { vi: 'Số proton: ' + atom.p, en: 'Protons: ' + atom.p },
        { vi: 'Khối lượng: khoảng ' + model.massRounded(atom) + ' amu', en: 'Mass: about ' + model.massRounded(atom) + ' amu' },
        { vi: 'Các lớp electron (mô hình đơn giản): ' + (shells.length ? shells.join(', ') : 'chưa có'), en: 'Electron shells (simple model): ' + (shells.length ? shells.join(', ') : 'none yet') }
      ].concat(info ? [{ vi: info.vi + ' thường gặp nhất có ' + info.commonN + ' neutron', en: 'The most common ' + info.en + ' atom has ' + info.commonN + ' neutron' + (info.commonN === 1 ? '' : 's') }] : [])
        .forEach(function (x) { readout.appendChild(bi(x, 'span', 'wk-value')); });
      readout.setAttribute('data-element', info ? info.symbol : '');
      readout.setAttribute('data-charge', String(q));

      // feedback message
      if (!atom.p && !atom.e && !atom.n) setMsg({ vi: 'Xưởng đang trống. Thêm proton để bắt đầu một nguyên tố.', en: 'The workshop is empty. Add protons to start an element.' });
      else if (!atom.p) setMsg({ vi: 'Chưa có proton nên chưa phải nguyên tử của nguyên tố nào. Thêm proton để bắt đầu.', en: 'With no protons this is not an atom of any element yet. Add protons to start.' }, 'warn');
      else if (q !== 0) setMsg({ vi: 'Chưa trung hoà, vì có ' + atom.p + ' proton nhưng ' + atom.e + ' electron. Vẫn là ' + info.vi + ' vì số proton không đổi, nhưng hạt này mang điện ' + fmtCharge(q) + '.',
        en: 'Not neutral: ' + atom.p + ' protons but ' + atom.e + ' electrons. Still ' + info.en + ', because the proton number has not changed, but this particle has a charge of ' + fmtCharge(q) + '.' }, 'warn');
      else setMsg({ vi: 'Đây là nguyên tử ' + info.vi + ' trung hoà, vì ' + atom.p + ' proton (+) cân bằng với ' + atom.e + ' electron (−).', en: 'A neutral ' + info.en + ' atom: ' + atom.p + ' protons (+) balance ' + atom.e + ' electrons (−).' }, 'ok');

      if (atom.p === 6 && atom.n === 6 && atom.e === 6) ctx.done('carbon');
      if (shells[1] === 8) ctx.done('shell2');
    }

    draw();
    return { destroy: function () {} };
  }
  builder.model = model;

  KL.registerWidget('c7-atom/builder', builder);
})(typeof window !== 'undefined' ? window : globalThis);
