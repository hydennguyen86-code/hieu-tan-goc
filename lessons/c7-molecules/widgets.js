/* [Opus-D] c7-molecules widgets.
 *
 * "c7-molecules/bond-bench": a bonding bench. Pick a pair of atoms, then either GIVE electrons
 * (one atom hands an outer-shell electron to the other, making ions) or SHARE a pair (each atom puts in one electron).
 * The bench reports, for every atom, how many electrons it can count in its outermost shell and whether that shell is
 * now "noble-gas-like" (8, or 2 when the outermost shell is the first one).
 *
 * Model (grade-7 level, stated as a model in the lesson):
 *   - shells follow the 2-8-8 filling used for the first 20 elements;
 *   - a shared pair counts for BOTH atoms: counted = electrons in the outermost shell + shared pairs of that atom;
 *   - stable = counted equals 8 (or 2 when the outermost shell is the first shell)  -> octet / duplet rule;
 *   - metals (Na, Mg) give electrons away, they do not share; electrons move from metal to non-metal, never back;
 *   - two non-metals do not give electrons away to each other: they share;
 *   - noble gases (Ne) already count 8 and take part in nothing.
 * Atomic masses: rounded school values (H 1, C 12, N 14, O 16, Ne 20, Na 23, Mg 24, Cl 35.5).
 * The pure model is exposed as KL.widgets['c7-molecules/bond-bench'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var EL = {
    H:  { Z: 1,  shells: [1],       kind: 'nonmetal', mass: 1 },
    C:  { Z: 6,  shells: [2, 4],    kind: 'nonmetal', mass: 12 },
    N:  { Z: 7,  shells: [2, 5],    kind: 'nonmetal', mass: 14 },
    O:  { Z: 8,  shells: [2, 6],    kind: 'nonmetal', mass: 16 },
    Ne: { Z: 10, shells: [2, 8],    kind: 'noble',    mass: 20 },
    Na: { Z: 11, shells: [2, 8, 1], kind: 'metal',    mass: 23 },
    Mg: { Z: 12, shells: [2, 8, 2], kind: 'metal',    mass: 24 },
    Cl: { Z: 17, shells: [2, 8, 7], kind: 'nonmetal', mass: 35.5 }
  };
  var NOBLE = { 2: 'He', 10: 'Ne', 18: 'Ar' };
  var L = { vi: 'trái', en: 'left' }, R = { vi: 'phải', en: 'right' }, B = { vi: 'dưới', en: 'bottom' };

  /* layout: angles (degrees, maths convention) of the outer atoms around atom 0; null = two-atom case side by side */
  var CASES = [
    { id: 'nacl', atoms: ['Na', 'Cl'], edges: [[0, 1]], kind: 'ionic', formula: 'NaCl', substance: 'compound',
      name: { vi: 'sodium chloride (muối ăn)', en: 'sodium chloride (table salt)' } },
    { id: 'mgo', atoms: ['Mg', 'O'], edges: [[0, 1]], kind: 'ionic', formula: 'MgO', substance: 'compound',
      name: { vi: 'magnesium oxide', en: 'magnesium oxide' } },
    { id: 'h2', atoms: ['H', 'H'], edges: [[0, 1]], kind: 'covalent', formula: 'H₂', substance: 'element',
      name: { vi: 'khí hydrogen', en: 'hydrogen gas' } },
    { id: 'cl2', atoms: ['Cl', 'Cl'], edges: [[0, 1]], kind: 'covalent', formula: 'Cl₂', substance: 'element',
      name: { vi: 'khí chlorine', en: 'chlorine gas' } },
    { id: 'h2o', atoms: ['O', 'H', 'H'], edges: [[0, 1], [0, 2]], kind: 'covalent', formula: 'H₂O', substance: 'compound',
      angles: [217.75, 322.25], tags: [null, L, R], name: { vi: 'nước', en: 'water' } },
    { id: 'nh3', atoms: ['N', 'H', 'H', 'H'], edges: [[0, 1], [0, 2], [0, 3]], kind: 'covalent', formula: 'NH₃', substance: 'compound',
      angles: [195, 345, 270], tags: [null, L, R, B], name: { vi: 'ammonia', en: 'ammonia' } },
    { id: 'o2', atoms: ['O', 'O'], edges: [[0, 1]], kind: 'covalent', formula: 'O₂', substance: 'element',
      name: { vi: 'khí oxygen', en: 'oxygen gas' } },
    { id: 'n2', atoms: ['N', 'N'], edges: [[0, 1]], kind: 'covalent', formula: 'N₂', substance: 'element',
      name: { vi: 'khí nitrogen', en: 'nitrogen gas' } },
    { id: 'co2', atoms: ['C', 'O', 'O'], edges: [[0, 1], [0, 2]], kind: 'covalent', formula: 'CO₂', substance: 'compound',
      angles: [180, 0], tags: [null, L, R], name: { vi: 'carbon dioxide', en: 'carbon dioxide' } },
    { id: 'ne', atoms: ['Ne', 'Ne'], edges: [[0, 1]], kind: 'none', formula: 'Ne', substance: 'element',
      name: { vi: 'khí hiếm neon', en: 'the noble gas neon' } }
  ];

  function getCase(id) { return CASES.filter(function (c) { return c.id === id; })[0] || CASES[0]; }
  function clone(st) {
    return { caseId: st.caseId, pairs: st.pairs.slice(),
      atoms: st.atoms.map(function (a) { return { sym: a.sym, shells: a.shells.slice(), from: a.from.slice() }; }) };
  }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }

  var model = {
    EL: EL, CASES: CASES, NOBLE: NOBLE, getCase: getCase,
    create: function (caseId) {
      var c = getCase(caseId);
      return { caseId: c.id, pairs: c.edges.map(function () { return 0; }),
        atoms: c.atoms.map(function (s) { return { sym: s, shells: EL[s].shells.slice(), from: [] }; }) };
    },
    electrons: function (st, i) { return sum(st.atoms[i].shells); },
    charge: function (st, i) { return EL[st.atoms[i].sym].Z - model.electrons(st, i); },
    edgeIndex: function (st, i, j) {
      var edges = getCase(st.caseId).edges;
      for (var k = 0; k < edges.length; k++) if ((edges[k][0] === i && edges[k][1] === j) || (edges[k][0] === j && edges[k][1] === i)) return k;
      return -1;
    },
    pairsOf: function (st, i) {
      var n = 0;
      getCase(st.caseId).edges.forEach(function (e, k) { if (e[0] === i || e[1] === i) n += st.pairs[k]; });
      return n;
    },
    outer: function (st, i) { var s = st.atoms[i].shells; return s.length ? s[s.length - 1] : 0; },
    /** Electrons the atom can count in its outermost shell: its own + the partner's half of every shared pair. */
    counted: function (st, i) { return model.outer(st, i) + model.pairsOf(st, i); },
    target: function (st, i) { return st.atoms[i].shells.length <= 1 ? 2 : 8; },
    isStable: function (st, i) { return st.atoms[i].shells.length > 0 && model.counted(st, i) === model.target(st, i); },
    /** Noble gas whose electron arrangement the atom now copies (counting shared electrons), or null. */
    likeNoble: function (st, i) { return model.isStable(st, i) ? (NOBLE[model.electrons(st, i) + model.pairsOf(st, i)] || null) : null; },
    canTransfer: function (st, i, j) {
      if (model.edgeIndex(st, i, j) < 0) return { ok: false, reason: 'noedge' };
      var A = EL[st.atoms[i].sym], Bb = EL[st.atoms[j].sym];
      if (A.kind === 'noble' || Bb.kind === 'noble') return { ok: false, reason: 'noble', who: A.kind === 'noble' ? i : j };
      if (A.kind === 'nonmetal' && Bb.kind === 'nonmetal') return { ok: false, reason: 'nonmetals' };
      if (A.kind === 'nonmetal' && Bb.kind === 'metal') return { ok: false, reason: 'wrongway' };
      if (model.isStable(st, i)) return { ok: false, reason: 'giverStable', who: i };
      if (model.isStable(st, j)) return { ok: false, reason: 'takerFull', who: j };
      return { ok: true };
    },
    transfer: function (st, i, j) {
      var chk = model.canTransfer(st, i, j);
      if (!chk.ok) return st;
      var n = clone(st), a = n.atoms[i].shells, b = n.atoms[j].shells;
      a[a.length - 1] -= 1;
      if (a[a.length - 1] === 0) a.pop();
      b[b.length - 1] += 1;
      n.atoms[j].from.push(i);
      return n;
    },
    canShare: function (st, i, j) {
      if (model.edgeIndex(st, i, j) < 0) return { ok: false, reason: 'noedge' };
      var A = EL[st.atoms[i].sym], Bb = EL[st.atoms[j].sym];
      if (A.kind === 'noble' || Bb.kind === 'noble') return { ok: false, reason: 'noble', who: A.kind === 'noble' ? i : j };
      if (A.kind === 'metal' || Bb.kind === 'metal') return { ok: false, reason: 'metal', who: A.kind === 'metal' ? i : j };
      if (model.isStable(st, i)) return { ok: false, reason: 'full', who: i };
      if (model.isStable(st, j)) return { ok: false, reason: 'full', who: j };
      return { ok: true };
    },
    share: function (st, i, j) {
      if (!model.canShare(st, i, j).ok) return st;
      var n = clone(st);
      n.pairs[model.edgeIndex(st, i, j)] += 1;
      return n;
    },
    status: function (st) {
      var c = getCase(st.caseId), stable = st.atoms.map(function (a, i) { return model.isStable(st, i); });
      var all = stable.every(Boolean);
      var ions = st.atoms.some(function (a, i) { return model.charge(st, i) !== 0; });
      var pairs = sum(st.pairs);
      var kind = ions ? 'ionic' : pairs ? 'covalent' : null;
      var chargeSum = sum(st.atoms.map(function (a, i) { return model.charge(st, i); }));
      return { stable: stable, all: all, kind: kind, pairs: pairs, chargeSum: chargeSum,
        done: all && c.kind !== 'none' && kind === c.kind && chargeSum === 0 };
    },
    mass: function (caseId) { return sum(getCase(caseId).atoms.map(function (s) { return EL[s].mass; })); },
    /** A sequence of actions that finishes the case (used by tests and by the "show me" button). */
    solve: function (caseId) {
      var c = getCase(caseId), st = model.create(caseId), steps = [], guard = 0;
      if (c.kind === 'ionic') {
        while (model.canTransfer(st, 0, 1).ok && guard++ < 10) { st = model.transfer(st, 0, 1); steps.push({ act: 'give', from: 0, to: 1 }); }
      } else if (c.kind === 'covalent') {
        c.edges.forEach(function (e) {
          while (model.canShare(st, e[0], e[1]).ok && guard++ < 20) { st = model.share(st, e[0], e[1]); steps.push({ act: 'share', a: e[0], b: e[1] }); }
        });
      }
      return { steps: steps, state: st };
    }
  };

  /* ---------------------------------------------------------------- widget */
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' };
  function supCharge(q) { if (!q) return ''; var s = (Math.abs(q) > 1 ? String(Math.abs(q)) : '') + (q > 0 ? '+' : '-'); return s.split('').map(function (ch) { return SUP[ch]; }).join(''); }
  function ionName(st, i) { return st.atoms[i].sym + supCharge(model.charge(st, i)); }
  function num(n, lang) { var s = String(Math.round(n * 10) / 10); return lang === 'vi' ? s.replace('.', ',') : s; }
  var RING = [0, 34, 54, 74];
  var STYLE = [{ fill: '#0f766e' }, { stroke: '#c2410c' }];

  function bench(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var W = 540, H = 330;
    var caseId = (ctx.props && ctx.props.start) || 'nacl', mode = 'give', st = model.create(caseId);
    KL.ui.addStyle('c7-molecules', '.mb-acts{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.5rem}.mb-acts .wk-btn{min-height:44px}' +
      '.mb-chips{display:flex;flex-direction:column;gap:.3rem;margin-top:.5rem}.mb-chip{background:var(--soft);border-radius:12px;padding:.3rem .7rem;font-weight:700;font-size:.9rem}' +
      '.mb-chip.ok{background:#dcfce7}.mb-done{margin-top:.5rem;padding:.5rem .8rem;border-radius:12px;background:#dcfce7;border:2px solid #16a34a;font-weight:800}' +
      '.mb-done[hidden]{display:none}.c7mb-e{cursor:grab}');

    var svg = S.create(W, H, { alt: { vi: 'Bàn ghép liên kết: các nguyên tử với hạt nhân và các lớp electron, electron lớp ngoài cùng có thể cho đi hoặc dùng chung', en: 'Bonding bench: atoms with a nucleus and electron shells; outer electrons can be given away or shared' } });
    var gBack = el('g'), gAtoms = el('g'), gTop = el('g');
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc', rx: 12 }));
    svg.appendChild(gBack); svg.appendChild(gAtoms); svg.appendChild(gTop);

    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var chips = h('div.mb-chips', { 'data-role': 'atoms' });
    var done = h('div.mb-done', { 'data-role': 'done', hidden: true });
    var acts = h('div.mb-acts', { 'data-role': 'acts' });

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    var caseSeg = seg({ vi: 'Chọn cặp nguyên tử', en: 'Choose the atoms' }, CASES.filter(function (c) { return c.id !== 'nh3'; }).map(function (c) {
      var label = c.id === 'ne' ? 'Ne + Ne' : c.formula;
      return { value: c.id, label: { vi: label, en: label } };
    }), function () { return caseId; }, function (v) { caseId = v; st = model.create(v); say(intro()); render(); }, 'case');
    var modeSeg = seg({ vi: 'Cách làm', en: 'Method' }, [
      { value: 'give', label: { vi: 'Cho / nhận electron', en: 'Give / take electrons' } },
      { value: 'share', label: { vi: 'Dùng chung cặp electron', en: 'Share an electron pair' } }
    ], function () { return mode; }, function (v) { mode = v; renderActs(); }, 'mode');

    host.appendChild(h('div.wk-controls', null, [caseSeg]));
    host.appendChild(svg);
    host.appendChild(h('div.wk-controls', null, [modeSeg]));
    host.appendChild(acts);
    host.appendChild(msg);
    host.appendChild(chips);
    host.appendChild(done);

    function lang() { var m = KL.i18n.getMode(); return m === 'en' ? 'en' : 'vi'; }
    function say(text) { KL.ui.clear(msg).appendChild(bi(text)); }
    function atomTag(i) { var c = getCase(caseId), s = st.atoms[i].sym; return c.tags && c.tags[i] ? { vi: s + ' (' + c.tags[i].vi + ')', en: s + ' (' + c.tags[i].en + ')' } : { vi: s, en: s }; }
    function intro() {
      var c = getCase(caseId);
      if (c.kind === 'none') return { vi: 'Hai nguyên tử neon. Con thử bắt chúng cho, nhận hoặc dùng chung electron xem sao.', en: 'Two neon atoms. Try to make them give, take or share electrons and see what happens.' };
      return { vi: 'Mục tiêu là làm cho **mọi** nguyên tử có lớp ngoài cùng đủ 8 electron (riêng H chỉ cần 2). Con chọn cách làm rồi bấm nút, hoặc kéo một electron lớp ngoài sang nguyên tử kia (để cho), hay kéo vào vùng giữa hai nguyên tử (để dùng chung).',
        en: 'Goal: give EVERY atom an outer shell of 8 electrons (H needs only 2). Choose a method and press a button, or drag an outer electron onto the other atom (give) or into the zone between two atoms (share).' };
    }

    /* geometry */
    function radius(i) { return RING[st.atoms[i].shells.length] || RING[1]; }
    function baseRadius(i) { return RING[EL[st.atoms[i].sym].shells.length]; }
    function positions() {
      var c = getCase(caseId), cx = W / 2, pos = [];
      var r0 = baseRadius(0);
      if (!c.angles) {
        var r1 = baseRadius(1), d = c.kind === 'ionic' ? r0 + r1 + 46 : r0 + r1 - 16;
        pos = [{ x: cx - d / 2, y: 165 }, { x: cx + d / 2, y: 165 }];
      } else {
        var cy = c.id === 'co2' ? 165 : 128;
        pos.push({ x: cx, y: cy });
        c.angles.forEach(function (ang, k) {
          var dd = r0 + baseRadius(k + 1) - 16;
          pos.push(S.polar(cx, cy, dd, ang));
        });
      }
      return pos;
    }
    function lens(pos, e) {
      var A = pos[e[0]], Bp = pos[e[1]], dx = Bp.x - A.x, dy = Bp.y - A.y, d = Math.sqrt(dx * dx + dy * dy);
      var rA = baseRadius(e[0]), rB = baseRadius(e[1]), t = (d * d + rA * rA - rB * rB) / (2 * d);
      return { x: A.x + dx / d * t, y: A.y + dy / d * t, ux: dx / d, uy: dy / d };
    }

    function drawElectron(g, x, y, style, r, extra) {
      var node;
      if (style === 0) node = el('circle', Object.assign({ cx: x, cy: y, r: r, fill: STYLE[0].fill }, extra || {}));
      else {
        node = el('g', extra || {}, [
          el('line', { x1: x - r, y1: y - r, x2: x + r, y2: y + r, stroke: STYLE[1].stroke, 'stroke-width': 2.6, 'stroke-linecap': 'round' }),
          el('line', { x1: x - r, y1: y + r, x2: x + r, y2: y - r, stroke: STYLE[1].stroke, 'stroke-width': 2.6, 'stroke-linecap': 'round' }),
          el('circle', { cx: x, cy: y, r: r + 3, fill: 'transparent' })
        ]);
      }
      g.appendChild(node);
      return node;
    }
    function styleOf(i) { return i === 0 ? 0 : 1; }

    var drops = [];
    function render() {
      S.clear(gBack); S.clear(gAtoms); S.clear(gTop);
      var c = getCase(caseId), pos = positions(), status = model.status(st);
      // shared zones
      c.edges.forEach(function (e, k) {
        if (c.kind !== 'covalent') return;
        var Lz = lens(pos, e), n = st.pairs[k];
        gBack.appendChild(el('ellipse', { cx: Lz.x, cy: Lz.y, rx: 17, ry: 28, transform: 'rotate(' + (Math.atan2(Lz.uy, Lz.ux) * 180 / Math.PI) + ' ' + Lz.x + ' ' + Lz.y + ')',
          fill: n ? '#fef9c3' : 'none', stroke: n ? '#ca8a04' : '#cbd5e1', 'stroke-width': 2.5, 'stroke-dasharray': n ? null : '5 5' }));
      });
      // atoms
      st.atoms.forEach(function (a, i) {
        var p = pos[i], shells = a.shells, stable = status.stable[i], q = model.charge(st, i);
        var g = el('g', { 'data-atom': i });
        shells.forEach(function (n, k) {
          var r = RING[k + 1], isOuter = k === shells.length - 1;
          g.appendChild(el('circle', { cx: p.x, cy: p.y, r: r, fill: 'none', stroke: isOuter ? (stable ? '#16a34a' : '#64748b') : '#cbd5e1', 'stroke-width': isOuter ? (stable ? 3.5 : 2.5) : 2 }));
        });
        g.appendChild(el('circle', { cx: p.x, cy: p.y, r: 19, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 2.5 }));
        g.appendChild(el('text', { x: p.x, y: p.y + 8, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 800, fill: '#78350f', text: a.sym }));
        gAtoms.appendChild(g);
        // inner electrons
        shells.forEach(function (n, k) {
          if (k === shells.length - 1) return;
          for (var m = 0; m < n; m++) {
            var pt = S.polar(p.x, p.y, RING[k + 1], 90 + m * 360 / n);
            drawElectron(gAtoms, pt.x, pt.y, styleOf(i), 3, { opacity: 0.55 });
          }
        });
        // outer unshared electrons, avoiding bond directions
        var bondDirs = [];
        c.edges.forEach(function (e, k) {
          if (!st.pairs[k] || (e[0] !== i && e[1] !== i)) return;
          var o = pos[e[0] === i ? e[1] : e[0]];
          bondDirs.push(Math.atan2(-(o.y - p.y), o.x - p.x) * 180 / Math.PI);
        });
        var own = model.outer(st, i) - model.pairsOf(st, i) - a.from.length, list = [];
        for (var m2 = 0; m2 < own; m2++) list.push({ style: styleOf(i), own: true });
        a.from.forEach(function (f) { list.push({ style: styleOf(f), own: false }); });
        var cand = [];
        for (var ang = 0; ang < 360; ang += 3) {
          if (bondDirs.every(function (b) { var dlt = Math.abs(((ang - b) % 360 + 540) % 360 - 180); return dlt > 34; })) cand.push(ang);
        }
        var nOut = list.length;
        list.forEach(function (it, idx) {
          var angle = cand.length ? cand[Math.floor((idx + 0.5) * cand.length / nOut)] : idx * 360 / nOut;
          var pt = S.polar(p.x, p.y, radius(i), angle + (bondDirs.length ? 0 : 45));
          var node = drawElectron(gTop, pt.x, pt.y, it.style, 6, { 'data-role': it.own ? 'e-' + i : null, class: it.own ? 'c7mb-e' : null });
          if (it.own) makeDraggable(node, i, pt);
        });
        // ion brackets + charge
        if (q) {
          var r = radius(i) + 9;
          gTop.appendChild(el('path', { d: 'M' + (p.x - r + 8) + ',' + (p.y - r) + ' L' + (p.x - r) + ',' + (p.y - r) + ' L' + (p.x - r) + ',' + (p.y + r) + ' L' + (p.x - r + 8) + ',' + (p.y + r) +
            ' M' + (p.x + r - 8) + ',' + (p.y - r) + ' L' + (p.x + r) + ',' + (p.y - r) + ' L' + (p.x + r) + ',' + (p.y + r) + ' L' + (p.x + r - 8) + ',' + (p.y + r), fill: 'none', stroke: '#334155', 'stroke-width': 2.5 }));
          gTop.appendChild(el('text', { x: p.x + r + 4, y: p.y - r + 8, 'font-size': 24, 'font-weight': 800, fill: q > 0 ? '#dc2626' : '#2563eb', text: (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') }));
        }
        // count badge (outward side)
        var mid = c.angles ? pos[0] : { x: W / 2, y: p.y };
        var ox = p.x - mid.x, oy = p.y - mid.y, ol = Math.sqrt(ox * ox + oy * oy);
        var bx, by;
        if (ol < 1) { bx = p.x; by = p.y - radius(i) - 16; }
        else { bx = p.x + ox / ol * (radius(i) + 30); by = p.y + oy / ol * (radius(i) + 22) + 6; }
        if (q) by = Math.max(by, 26);
        gTop.appendChild(el('text', { x: bx, y: by, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 800, fill: stable ? '#15803d' : '#475569',
          text: model.counted(st, i) + '/' + model.target(st, i) + (stable ? ' ✓' : '') }));
      });
      // shared pairs
      c.edges.forEach(function (e, k) {
        var n = st.pairs[k]; if (!n) return;
        var Lz = lens(pos, e), px = -Lz.uy, py = Lz.ux;
        for (var t = 0; t < n; t++) {
          var off = (t - (n - 1) / 2) * 15;
          drawElectron(gTop, Lz.x + px * off - Lz.ux * 5.5, Lz.y + py * off - Lz.uy * 5.5, styleOf(e[0]), 4.5);
          drawElectron(gTop, Lz.x + px * off + Lz.ux * 5.5, Lz.y + py * off + Lz.uy * 5.5, styleOf(e[1]), 4.5);
        }
      });
      // ionic attraction arrow
      if (status.done && c.kind === 'ionic') {
        var mk = S.arrowMarker(svg, '#7c3aed');
        var xa = pos[0].x + radius(0) + 14, xb = pos[1].x - radius(1) - 14;
        if (xb - xa > 20) gTop.appendChild(el('line', { x1: xa, y1: pos[0].y, x2: xb, y2: pos[1].y, stroke: '#7c3aed', 'stroke-width': 3.5, 'marker-end': mk, 'marker-start': mk }));
        gTop.appendChild(S.biText(W / 2, 304, { vi: 'Hai ion trái dấu hút nhau', en: 'Opposite charges attract' }, { size: 23, weight: 800, fill: '#7c3aed' }));
      }
      drops = { pos: pos };
      renderChips(status);
      renderActs();
      renderDone(status);
    }

    function renderChips(status) {
      KL.ui.clear(chips);
      st.atoms.forEach(function (a, i) {
        var q = model.charge(st, i), name = q ? ionName(st, i) : a.sym, tag = getCase(caseId).tags && getCase(caseId).tags[i];
        var who = { vi: name + (tag ? ' (' + tag.vi + ')' : ''), en: name + (tag ? ' (' + tag.en + ')' : '') };
        var pr = model.pairsOf(st, i), out = model.outer(st, i), nob = model.likeNoble(st, i), cnt = model.counted(st, i), tgt = model.target(st, i);
        var vi = who.vi + ': lớp ngoài cùng ' + (pr ? out + ' + ' + pr + ' (dùng chung) = ' + cnt : cnt) + ' electron';
        var en = who.en + ': outer shell ' + (pr ? out + ' + ' + pr + ' (shared) = ' + cnt : cnt) + ' electron' + (cnt === 1 ? '' : 's');
        if (status.stable[i]) { vi += ' → bền' + (nob ? ', giống ' + nob : ''); en += ' → stable' + (nob ? ', like ' + nob : ''); }
        else { vi += ' → chưa bền (cần ' + tgt + ')'; en += ' → not stable yet (needs ' + tgt + ')'; }
        if (q) { vi += '. Điện tích ' + (q > 0 ? '+' : '−') + Math.abs(q) + ' (' + EL[a.sym].Z + ' proton, ' + model.electrons(st, i) + ' electron)'; en += '. Charge ' + (q > 0 ? '+' : '−') + Math.abs(q) + ' (' + EL[a.sym].Z + ' protons, ' + model.electrons(st, i) + ' electrons)'; }
        chips.appendChild(bi({ vi: vi, en: en }, 'div', 'mb-chip' + (status.stable[i] ? ' ok' : '')));
      });
    }

    function renderDone(status) {
      var c = getCase(caseId);
      if (!status.done) { done.hidden = true; return; }
      done.hidden = false;
      var m = model.mass(caseId), vi, en;
      if (c.kind === 'ionic') {
        vi = 'Xong! ' + st.atoms.map(function (a, i) { return ionName(st, i); }).join(' và ') + ' đều bền và trái dấu nên hút nhau. Đây là **liên kết ion**. ' + (c.id === 'nacl' ? 'Muối ăn rắn' : 'Chất ion rắn') + ' là cả một mạng gồm rất nhiều ion như thế. Khối lượng ' + c.formula + ' là ' + num(m, 'vi') + ' amu.';
        en = 'Done! ' + st.atoms.map(function (a, i) { return ionName(st, i); }).join(' and ') + ' are both stable and oppositely charged, so they attract: an **ionic bond**. ' + (c.id === 'nacl' ? 'Solid table salt' : 'A solid ionic substance') + ' is a whole lattice of such ions. Mass of ' + c.formula + ': ' + num(m, 'en') + ' amu.';
      } else {
        vi = 'Xong! Mọi nguyên tử đều bền nhờ ' + status.pairs + ' cặp electron dùng chung. Đây là **liên kết cộng hoá trị**. ' + c.formula + ' (' + c.name.vi + ') là ' + (c.substance === 'element' ? 'đơn chất' : 'hợp chất') + ', khối lượng phân tử ' + num(m, 'vi') + ' amu.';
        en = 'Done! Every atom is stable thanks to ' + status.pairs + ' shared electron pair' + (status.pairs > 1 ? 's' : '') + ': **covalent bonds**. ' + c.formula + ' (' + c.name.en + ') is ' + (c.substance === 'element' ? 'an element (one kind of atom)' : 'a compound') + ', molecular mass ' + num(m, 'en') + ' amu.';
      }
      KL.ui.clear(done).appendChild(bi({ vi: vi, en: en }));
    }

    function renderActs() {
      KL.ui.clear(acts);
      var c = getCase(caseId);
      c.edges.forEach(function (e, k) {
        var A = atomTag(e[0]), Bt = atomTag(e[1]);
        if (mode === 'give') {
          [[e[0], e[1], A, Bt, 'ab'], [e[1], e[0], Bt, A, 'ba']].forEach(function (x) {
            acts.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'give', 'data-edge': String(k), 'data-dir': x[4], onclick: function () { give(x[0], x[1]); } },
              bi({ vi: 'Cho 1 e: ' + x[2].vi + ' → ' + x[3].vi, en: 'Give 1 e: ' + x[2].en + ' → ' + x[3].en })));
          });
        } else {
          acts.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'share', 'data-edge': String(k), onclick: function () { shareAct(e[0], e[1]); } },
            bi({ vi: 'Dùng chung 1 cặp: ' + A.vi + ' – ' + Bt.vi, en: 'Share 1 pair: ' + A.en + ' – ' + Bt.en })));
        }
      });
      acts.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { st = model.create(caseId); say(intro()); render(); } },
        bi({ vi: 'Làm lại', en: 'Start again' })));
    }

    function nm(i) { return st.atoms[i].sym; }
    function refuse(r, i, j) {
      var w = r.who != null ? nm(r.who) : '';
      var text = {
        noble: { vi: w + ' đã có 8 electron ở lớp ngoài cùng, như mọi khí hiếm. Nó không cần cho, nhận hay dùng chung, nên khí hiếm tồn tại thành từng nguyên tử riêng lẻ.', en: w + ' already has 8 outer electrons, like every noble gas. It needs to give, take or share nothing: that is why noble gases exist as single atoms.' },
        nonmetals: { vi: nm(i) + ' và ' + nm(j) + ' đều là phi kim và giữ electron rất chặt, nên không bên nào chịu cho hẳn. Hãy chọn cách **Dùng chung cặp electron**.', en: nm(i) + ' and ' + nm(j) + ' are both non-metals and hold their electrons tightly: neither gives one away. Choose **Share an electron pair**.' },
        wrongway: { vi: 'Phi kim ' + nm(i) + ' giữ electron chặt hơn kim loại ' + nm(j) + '. Electron đi từ kim loại sang phi kim, không đi ngược lại.', en: 'The non-metal ' + nm(i) + ' holds electrons more tightly than the metal ' + nm(j) + '. Electrons go from metal to non-metal, not the other way.' },
        giverStable: { vi: w + ' đã có lớp ngoài cùng bền rồi. Cho thêm electron sẽ phá lớp vỏ bền ấy.', en: w + ' already has a stable outer shell. Giving more would break it.' },
        takerFull: { vi: w + ' đã đủ electron ở lớp ngoài cùng, không nhận thêm.', en: w + ' already has a full outer shell and takes no more.' },
        metal: { vi: 'Kim loại ' + w + ' giữ electron lớp ngoài rất lỏng, nên nó cho hẳn electron đi (tạo ion) chứ không dùng chung. Hãy chọn cách **Cho / nhận electron**.', en: 'The metal ' + w + ' holds its outer electrons loosely, so it gives them away (making ions) rather than sharing. Choose **Give / take electrons**.' },
        full: { vi: w + ' đã đủ (' + (w === 'H' ? '2' : '8') + ' electron). Thêm một cặp dùng chung nữa thì sẽ vượt quá.', en: w + ' is already full (' + (w === 'H' ? '2' : '8') + ' electrons). One more shared pair would overfill it.' }
      }[r.reason] || { vi: 'Không làm được.', en: 'Not possible.' };
      say(text);
      if (r.reason === 'noble' && caseId === 'ne') ctx.done('noble');
    }
    function after(i, j, kindText) {
      var status = model.status(st);
      render();
      if (status.done) {
        say({ vi: 'Mọi nguyên tử đều đã bền. Đọc kết quả ở ô xanh bên dưới.', en: 'Every atom is now stable. Read the result in the green box below.' });
        if (caseId === 'nacl') ctx.done('ionic');
        if (caseId === 'mgo') ctx.done('mgo');
        if (caseId === 'h2o') ctx.done('covalent');
        if (caseId === 'o2' || caseId === 'n2' || caseId === 'co2') ctx.done('multiple');
      } else say(kindText);
    }
    function give(i, j) {
      var r = model.canTransfer(st, i, j);
      if (!r.ok) { refuse(r, i, j); return; }
      st = model.transfer(st, i, j);
      after(i, j, { vi: 'Đã chuyển 1 electron từ ' + nm(i) + ' sang ' + nm(j) + '. Số proton không đổi, nên giờ ' + nm(i) + ' là ion ' + ionName(st, i) + ' và ' + nm(j) + ' là ion ' + ionName(st, j) + '.',
        en: 'Moved 1 electron from ' + nm(i) + ' to ' + nm(j) + '. The proton numbers do not change, so ' + nm(i) + ' is now the ion ' + ionName(st, i) + ' and ' + nm(j) + ' the ion ' + ionName(st, j) + '.' });
    }
    function shareAct(i, j) {
      var r = model.canShare(st, i, j);
      if (!r.ok) { refuse(r, i, j); return; }
      st = model.share(st, i, j);
      var k = model.edgeIndex(st, i, j);
      after(i, j, { vi: nm(i) + ' và ' + nm(j) + ' mỗi bên góp 1 electron thành một cặp. Cặp này được tính cho **cả hai**. Giữa chúng giờ có ' + st.pairs[k] + ' cặp dùng chung.',
        en: nm(i) + ' and ' + nm(j) + ' each put in 1 electron to make a pair. The pair counts for BOTH. They now share ' + st.pairs[k] + ' pair' + (st.pairs[k] > 1 ? 's' : '') + '.' });
    }

    function makeDraggable(node, i, start) {
      var off = null;
      S.drag(svg, node, {
        start: function (pt) { off = { x: pt.x - start.x, y: pt.y - start.y }; },
        move: function (pt) { node.setAttribute('transform', 'translate(' + (pt.x - off.x - start.x) + ',' + (pt.y - off.y - start.y) + ')'); },
        end: function (pt) {
          var c = getCase(caseId), pos = drops.pos, hit = null;
          c.edges.forEach(function (e) {
            if (hit || (e[0] !== i && e[1] !== i)) return;
            var Lz = lens(pos, e);
            if (c.kind !== 'ionic' && Math.hypot(pt.x - Lz.x, pt.y - Lz.y) < 24) hit = { share: true, j: e[0] === i ? e[1] : e[0] };
          });
          if (!hit) pos.forEach(function (p, j) { if (!hit && j !== i && Math.hypot(pt.x - p.x, pt.y - p.y) < radius(j) + 6) hit = { share: false, j: j }; });
          if (!hit) { node.removeAttribute('transform'); say({ vi: 'Con thả electron lên nguyên tử kia để cho, hoặc thả vào vùng nét đứt ở giữa để dùng chung.', en: 'Drop the electron on the other atom to GIVE it, or in the dashed zone between them to SHARE.' }); return; }
          if (hit.share) shareAct(i, hit.j); else give(i, hit.j);
          if (svg.contains(node)) node.removeAttribute('transform');
        }
      });
    }

    say(intro());
    render();
    return { destroy: function () {} };
  }
  bench.model = model;

  KL.registerWidget('c7-molecules/bond-bench', bench);
})(typeof window !== 'undefined' ? window : globalThis);
