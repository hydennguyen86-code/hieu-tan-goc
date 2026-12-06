/* [Opus] m7-polynomial widgets: "tile-bench" = algebra tiles in ONE variable x (x³, x², x, 1 and their red negatives).
 * The child puts tiles on the bench, presses "Thu gọn" (like tiles side by side, a tile and its red twin make 0),
 * then "Sắp xếp" (descending or ascending powers), reads the polynomial, its degree, leading coefficient and constant term,
 * and tries values of x (buttons −3…3) to compute P(a) and hunt for roots.
 * Pure model: KL.widgets['m7-polynomial/tile-bench'].model (no DOM, unit-testable).
 *
 * A term is { c, e }: coefficient c, exponent e of x. −3x² = { c: −3, e: 2 }, the number 5 = { c: 5, e: 0 }.
 * A tile is { kind, sign }: kind in KINDS ('x3', 'x2', 'x', 'one'), sign +1 or −1.
 * Tile sizes: the side "x" is RATIO units long, the side "1" is 1 unit (RATIO is deliberately not a whole number:
 * x is an unknown, not 3). x² is a square of side x, the x tile is 1 wide and x tall, 1 is a unit square,
 * x³ is a cube of edge x drawn in cabinet projection (front face x by x, depth DEPTH·x up and to the right).
 * With opts.xv = 3 a flat tile is drawn at exactly that size with a unit grid inside (x² shows 9 cells).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var KINDS = ['x3', 'x2', 'x', 'one'];
  var EXP = { x3: 3, x2: 2, x: 1, one: 0 };
  var LABEL = { x3: 'x³', x2: 'x²', x: 'x', one: '1' };
  var RATIO = 2.6, DEPTH = 0.35;
  var MINUS = '−';
  /* positive tiles: one colour per kind (same colour = same power = can be added); every negative tile is red */
  var FILL = { x3: '#fdba74', x2: '#93c5fd', x: '#5eead4', one: '#fde68a' };
  var EDGE = { x3: '#c2410c', x2: '#1d4ed8', x: '#0f766e', one: '#b45309' };
  var NEG_FILL = '#fca5a5', NEG_EDGE = '#b91c1c';
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

  function sup(n) { return String(n).split('').map(function (d) { return SUP[d]; }).join(''); }
  function clean(v) { return Math.abs(v) < 1e-9 ? 0 : +v.toFixed(9); }
  function num(v, lang) {   // 0.5 -> "0,5" in Vietnamese, "0.5" in English; negatives with the true minus sign
    var s = String(Math.abs(clean(v)));
    if (lang !== 'en') s = s.replace('.', ',');
    return (v < 0 ? MINUS : '') + s;
  }
  function power(e) { return e === 0 ? '' : 'x' + (e > 1 ? sup(e) : ''); }
  function join(parts) {   // parts: [{ neg, body }] -> "a − b + c"
    var out = '';
    parts.forEach(function (p) {
      if (!out) out = (p.neg ? MINUS : '') + p.body;
      else out += (p.neg ? ' ' + MINUS + ' ' : ' + ') + p.body;
    });
    return out || '0';
  }

  var model = {
    KINDS: KINDS,
    EXP: EXP,
    LABEL: LABEL,
    RATIO: RATIO,
    DEPTH: DEPTH,
    XS: [-3, -2, -1, 0, 1, 2, 3],
    MAX_TILES: 20,
    MINUS: MINUS,

    /** Degree of one monomial c·xᵉ: e; the zero monomial has no degree (null). */
    monoDegree: function (t) { return t.c === 0 ? null : t.e; },

    /** "Thu gọn": add the coefficients of terms with the same power of x and drop the zeros.
     *  Terms stay in the order their power first appears (sorting is a separate step). New array; input untouched. */
    normalize: function (terms) {
      var sum = {}, order = [];
      (terms || []).forEach(function (t) {
        if (!(t.e in sum)) { sum[t.e] = 0; order.push(t.e); }
        sum[t.e] += t.c;
      });
      return order.map(function (e) { return { c: clean(sum[e]), e: e }; }).filter(function (t) { return t.c !== 0; });
    },
    /** "Sắp xếp theo luỹ thừa giảm của biến": highest power first (stable). Does not collect. */
    sortDesc: function (terms) {
      return (terms || []).map(function (t, i) { return { t: t, i: i }; })
        .sort(function (a, b) { return b.t.e - a.t.e || a.i - b.i; }).map(function (p) { return { c: p.t.c, e: p.t.e }; });
    },
    /** "… luỹ thừa tăng của biến": lowest power first (stable). */
    sortAsc: function (terms) {
      return (terms || []).map(function (t, i) { return { t: t, i: i }; })
        .sort(function (a, b) { return a.t.e - b.t.e || a.i - b.i; }).map(function (p) { return { c: p.t.c, e: p.t.e }; });
    },
    /** True when no two terms have the same power and no coefficient is 0 ("đa thức thu gọn"). */
    isCollected: function (terms) {
      var seen = {};
      return (terms || []).every(function (t) { if (t.c === 0 || seen[t.e]) return false; seen[t.e] = true; return true; });
    },
    /** Degree = highest power in the COLLECTED form. The zero polynomial has no degree: null. */
    degree: function (terms) {
      var n = model.normalize(terms);
      if (!n.length) return null;
      return Math.max.apply(null, n.map(function (t) { return t.e; }));
    },
    /** Leading coefficient ("hệ số cao nhất") = coefficient of the highest power, after collecting; null for the zero polynomial. */
    leading: function (terms) {
      var n = model.normalize(terms), d = model.degree(terms);
      if (d === null) return null;
      return n.filter(function (t) { return t.e === d; })[0].c;
    },
    /** Constant term ("hệ số tự do") = coefficient of x⁰ after collecting; 0 when there is none. */
    constant: function (terms) {
      var k = model.normalize(terms).filter(function (t) { return t.e === 0; })[0];
      return k ? k.c : 0;
    },
    /** P(x) for a number x (any form: collecting does not change the value). */
    evaluate: function (terms, x) {
      var v = 0;
      (terms || []).forEach(function (t) { v += t.c * Math.pow(x, t.e); });
      return clean(v);
    },
    /** x = a is a root ("nghiệm") when P(a) = 0. */
    isRoot: function (terms, a) { return model.evaluate(terms, a) === 0; },
    /** Values in xs that are roots. */
    roots: function (terms, xs) { return (xs || model.XS).filter(function (a) { return model.isRoot(terms, a); }); },

    /** Written form, terms in the order given: [{c:2,e:2},{c:-1,e:1},{c:1,e:0}] -> "2x² − x + 1". Empty -> "0". */
    format: function (terms, lang) {
      return join((terms || []).filter(function (t) { return t.c !== 0; }).map(function (t) {
        var a = Math.abs(t.c);
        return { neg: t.c < 0, body: (a === 1 && t.e ? '' : num(a, lang)) + power(t.e) };
      }));
    },
    formatVi: function (terms) { return model.format(terms, 'vi'); },
    formatEn: function (terms) { return model.format(terms, 'en'); },
    /** The sum with the number put in for x: x² − x − 2 at −1 -> "(−1)² − (−1) − 2". A negative x always goes in brackets. */
    substitute: function (terms, a, lang) {
      var xa = a < 0 ? '(' + num(a, lang) + ')' : num(a, lang);
      return join((terms || []).filter(function (t) { return t.c !== 0; }).map(function (t) {
        var c = Math.abs(t.c), f = [];
        if (c !== 1 || !t.e) f.push(num(c, lang));
        if (t.e) f.push(xa + (t.e > 1 ? sup(t.e) : ''));
        return { neg: t.c < 0, body: f.join('·') };
      }));
    },

    /* ---------- tiles ---------- */
    /** One tile as a term: +x² -> { c: 1, e: 2 }, a red x tile -> { c: −1, e: 1 }. */
    tileTerm: function (tile) { return { c: tile.sign < 0 ? -1 : 1, e: EXP[tile.kind] }; },
    termsOf: function (tiles) { return (tiles || []).map(model.tileTerm); },
    /** Net count of each kind: positives minus negatives. */
    counts: function (tiles) {
      var c = {};
      KINDS.forEach(function (k) { c[k] = 0; });
      (tiles || []).forEach(function (t) { c[t.kind] += t.sign < 0 ? -1 : 1; });
      return c;
    },
    /** "Thu gọn" on the bench: like tiles side by side (kinds in the order they first appear),
     *  each tile + its red twin removed as a zero pair. Returns { tiles, pairs: { kind: number of zero pairs } }. */
    collapse: function (tiles) {
      var pos = {}, neg = {}, order = [], out = [], pairs = {};
      (tiles || []).forEach(function (t) {
        if (order.indexOf(t.kind) < 0) { order.push(t.kind); pos[t.kind] = 0; neg[t.kind] = 0; }
        if (t.sign < 0) neg[t.kind]++; else pos[t.kind]++;
      });
      order.forEach(function (k) {
        var p = Math.min(pos[k], neg[k]), n = pos[k] - neg[k], i;
        if (p) pairs[k] = p;
        for (i = 0; i < Math.abs(n); i++) out.push({ kind: k, sign: n < 0 ? -1 : 1 });
      });
      return { tiles: out, pairs: pairs };
    },
    /** Tiles ordered by power: dir 'desc' (x³ first) or 'asc' (1 first); stable. */
    sortTiles: function (tiles, dir) {
      var s = dir === 'asc' ? 1 : -1;
      return (tiles || []).map(function (t, i) { return { t: t, i: i }; })
        .sort(function (a, b) { return s * (EXP[a.t.kind] - EXP[b.t.kind]) || a.i - b.i; }).map(function (p) { return p.t; });
    },
    label: function (kind, sign) { return (sign < 0 ? MINUS : '') + LABEL[kind]; },
    /** Bounding box of a tile in units (X = length of side x, default RATIO). The cube adds its depth DEPTH·X. */
    tileSize: function (kind, X) {
      X = X || RATIO;
      if (kind === 'x3') return { w: X * (1 + DEPTH), h: X * (1 + DEPTH) };
      return { x2: { w: X, h: X }, x: { w: 1, h: X }, one: { w: 1, h: 1 } }[kind];
    },
    /** A tile as an SVG string, top-left corner of its bounding box at (px, py), u px per unit.
     *  opts: { xv: number (draw side x exactly xv units, with a unit grid: one <rect class="cell"> per unit square;
     *          on the cube only the front face gets the grid), font, label: false, ghost: true (dashed, crossed out: a removed zero pair) }.
     *  Marker: <rect class="tile k-<kind> pos|neg"> (the cube's front face) so tests can count tiles. */
    tileSvg: function (kind, sign, px, py, u, opts) {
      opts = opts || {};
      var X = opts.xv || RATIO, neg = sign < 0, ghost = !!opts.ghost;
      var fill = ghost ? '#ffffff' : neg ? NEG_FILL : FILL[kind], edge = neg ? NEG_EDGE : EDGE[kind];
      var dash = ghost ? ' stroke-dasharray="5 4" opacity="0.75"' : '';
      var fx = px, fy = py, fw, fh, s = '<g>';
      var f2 = function (v) { return +v.toFixed(1); };
      if (kind === 'x3') {
        var d = f2(DEPTH * X * u), a = f2(X * u);
        fy = f2(py + d); fw = a; fh = a;
        var top = [[px, fy], [px + d, py], [px + d + a, py], [px + a, fy]];
        var side = [[px + a, fy], [px + d + a, py], [px + d + a, f2(py + a)], [px + a, f2(fy + a)]];
        var pts = function (p) { return p.map(function (q) { return f2(q[0]) + ',' + f2(q[1]); }).join(' '); };
        s += '<polygon class="cube-top" points="' + pts(top) + '" fill="' + (ghost ? '#ffffff' : neg ? '#fecaca' : '#fed7aa') + '" stroke="' + edge + '" stroke-width="2" stroke-linejoin="round"' + dash + '/>';
        s += '<polygon class="cube-side" points="' + pts(side) + '" fill="' + (ghost ? '#ffffff' : neg ? '#f87171' : '#fb923c') + '" stroke="' + edge + '" stroke-width="2" stroke-linejoin="round"' + dash + '/>';
      } else {
        var sz = model.tileSize(kind, X);
        fw = f2(sz.w * u); fh = f2(sz.h * u);
      }
      s += '<rect class="tile k-' + kind + (neg ? ' neg' : ' pos') + (ghost ? ' ghost' : '') + '" x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh +
        '" rx="3" fill="' + fill + '" stroke="' + edge + '" stroke-width="2.5"' + dash + '/>';
      if (opts.xv) {
        var nx = Math.round(fw / u), ny = Math.round(fh / u), i, j;
        for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
          s += '<rect class="cell" x="' + f2(fx + i * u) + '" y="' + f2(fy + j * u) + '" width="' + u + '" height="' + u + '" fill="none" stroke="' + edge + '" stroke-width="1" opacity="0.6"/>';
        }
      }
      if (opts.label !== false) {
        var f = opts.font || (fw < 30 ? 18 : Math.min(20, Math.max(18, Math.round(u * 0.8))));   // at least 18: about 14px on a phone
        s += '<text x="' + f2(fx + fw / 2) + '" y="' + f2(fy + fh / 2 + f * 0.36) + '" text-anchor="middle" font-size="' + f + '" font-weight="800" fill="' + (neg ? '#7f1d1d' : '#1e293b') + '"' +
          (ghost ? ' opacity="0.6"' : '') + '>' + model.label(kind, sign) + '</text>';
      }
      if (ghost) s += '<path d="M' + fx + ',' + fy + ' L' + f2(fx + fw) + ',' + f2(fy + fh) + '" stroke="' + NEG_EDGE + '" stroke-width="2" opacity="0.7"/>';
      return s + '</g>';
    },
    /** Lay tiles out left to right in rows of width W, each row sitting on one baseline (bottoms aligned).
     *  groupGap > 0 adds that much extra space where the tile kind changes. Returns { boxes: [{ x, y, w, h }], height }. */
    flow: function (tiles, u, W, pad, gap, groupGap) {
      var rows = [], row = [], x = pad, prev = null;
      (tiles || []).forEach(function (t) {
        var sz = model.tileSize(t.kind), w = sz.w * u, h = sz.h * u;
        var extra = prev && groupGap && prev !== t.kind ? groupGap : 0;
        if (x + extra + w > W - pad && row.length) { rows.push(row); row = []; x = pad; extra = 0; }
        x += extra;
        row.push({ x: +x.toFixed(1), w: w, h: h });
        x += w + gap; prev = t.kind;
      });
      if (row.length) rows.push(row);
      var y = pad, boxes = [];
      rows.forEach(function (r) {
        var rh = Math.max.apply(null, r.map(function (b) { return b.h; }));
        r.forEach(function (b) { boxes.push({ x: b.x, y: +(y + rh - b.h).toFixed(1), w: b.w, h: b.h }); });
        y += rh + gap;
      });
      return { boxes: boxes, height: rows.length ? y - gap + pad : 2 * pad };
    }
  };

  function tileBench(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var U = 24, W = 400, PAD = 12, GAP = 8;
    var st = { tiles: [], view: 'raw', ghosts: [], sign: 1, xv: null, tried: [], full: false, hadCube: false };
    KL.ui.addStyle('m7-polynomial', '.pl7-bench .wk-seg button,.pl7-bench .wk-btn{min-height:46px;min-width:52px}' +
      '.pl7-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.pl7-kinds{display:flex;flex-wrap:wrap;gap:.35rem}.pl7-kinds button{font-size:1.1rem}' +
      '.pl7-kinds.neg button{border-color:#b91c1c;color:#7f1d1d;background:#fee2e2}' +
      '.pl7-poly{font-size:1.15rem}.pl7-svg{background:#fff;border:2px dashed #cbd5e1;border-radius:14px}' +
      '.pl7-tried{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.4rem}' +
      '.pl7-chip{padding:.2rem .55rem;border-radius:999px;border:2px solid #cbd5e1;background:#f8fafc;font-weight:700}' +
      '.pl7-chip.root{border-color:#15803d;background:#dcfce7;color:#14532d}');
    var wrap = h('div.pl7-bench');
    host.appendChild(wrap);

    var svg = S.create(W, 140, { class: 'pl7-svg', alt: { vi: 'Bàn thẻ đại số một biến. Chạm vào một thẻ để bỏ thẻ đó.', en: 'One-variable algebra tile bench. Tap a tile to take it away.' } });
    wrap.appendChild(svg);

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
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), draw: draw };
    }

    /* tile buttons: the sign switch decides whether a button puts a normal tile or a red (negative) tile */
    var kindBox = h('div.pl7-kinds', { role: 'group', 'data-role': 'kinds' });
    function drawKinds() {
      KL.ui.clear(kindBox);
      kindBox.className = 'pl7-kinds' + (st.sign < 0 ? ' neg' : '');
      KINDS.forEach(function (k) {
        kindBox.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'add', 'data-kind': k,
          'aria-label': KL.i18n.plain({ vi: 'Thêm thẻ ' + model.label(k, st.sign), en: 'Add tile ' + model.label(k, st.sign) }),
          onclick: function () { add(k); }, text: (st.sign < 0 ? '' : '+') + model.label(k, st.sign) }));
      });
    }
    drawKinds();
    var btn = function (role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); };

    wrap.appendChild(h('div.pl7-row', null, [
      seg({ vi: 'Loại thẻ', en: 'Tile colour' }, [{ value: 1, label: { vi: 'Thẻ dương (+)', en: 'Positive (+)' } }, { value: -1, label: { vi: 'Thẻ âm (đỏ, −)', en: 'Negative (red, −)' } }],
        function () { return st.sign; }, function (v) { st.sign = v; drawKinds(); }, 'sign').node,
      h('div.wk-group', null, [bi({ vi: 'Đặt thẻ lên bàn', en: 'Put a tile on the bench' }, 'span', 'wk-label'), kindBox])
    ]));
    wrap.appendChild(h('div.pl7-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Biến đổi', en: 'Rewrite' }, 'span', 'wk-label'), h('div.wk-seg', null, [
        btn('collapse', { vi: 'Thu gọn', en: 'Collect' }, collapse),
        btn('sort-desc', { vi: 'Sắp xếp giảm', en: 'Sort: descending' }, function () { sort('desc'); }),
        btn('sort-asc', { vi: 'Sắp xếp tăng', en: 'Sort: ascending' }, function () { sort('asc'); }),
        btn('clear', { vi: 'Xoá hết', en: 'Clear' }, function () { st.tiles = []; changed(); })
      ])])
    ]));
    var xSeg = seg({ vi: 'Thay x bằng số', en: 'Put in a number for x' }, model.XS.map(function (v) { return { value: v, label: { vi: num(v), en: num(v, 'en') } }; }),
      function () { return st.xv; }, function (v) { try1(v); }, 'xval');
    wrap.appendChild(h('div.pl7-row', null, [xSeg.node]));
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var tried = h('div.pl7-tried', { 'data-role': 'tried' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(tried); wrap.appendChild(msg);

    function changed() {   // the polynomial itself changed: forget the view, the zero pairs and the values tried
      st.view = 'raw'; st.ghosts = []; st.full = false; st.tried = []; st.xv = null; xSeg.draw(); draw();
    }
    function add(k) {
      if (st.tiles.length >= model.MAX_TILES) { st.full = true; draw(); return; }
      st.tiles.push({ kind: k, sign: st.sign });
      changed();
    }
    function removeAt(i) { st.tiles.splice(i, 1); changed(); }
    function collapse() {
      var before = st.tiles.slice(), r = model.collapse(before);
      st.tiles = r.tiles; st.view = 'collected'; st.full = false;
      st.ghosts = [];
      Object.keys(r.pairs).forEach(function (k) { for (var i = 0; i < r.pairs[k]; i++) { st.ghosts.push({ kind: k, sign: 1 }); st.ghosts.push({ kind: k, sign: -1 }); } });
      var c = model.counts(st.tiles), d = model.degree(model.termsOf(st.tiles));
      if (c.x === 2 && c.x2 === 3 && c.x3 === 0 && c.one === 0) ctx.done('not-like');
      if (d !== null && d < 3 && before.some(function (t) { return t.kind === 'x3'; })) ctx.done('degree');
      draw();
    }
    function sort(dir) {
      if (st.view === 'raw' && !model.isCollected(model.termsOf(st.tiles))) collapse();
      st.tiles = model.sortTiles(st.tiles, dir); st.ghosts = []; st.view = dir;
      if (dir === 'desc' && model.normalize(model.termsOf(st.tiles)).length >= 3) ctx.done('sort');
      draw();
    }
    function try1(v) {
      st.xv = v;
      if (st.tried.indexOf(v) < 0) st.tried.push(v);
      var terms = model.termsOf(st.tiles);
      if (model.formatVi(model.sortDesc(model.normalize(terms))) === 'x² ' + MINUS + ' x ' + MINUS + ' 2' &&
        st.tried.indexOf(-1) >= 0 && st.tried.indexOf(2) >= 0) ctx.done('root');
      draw();
    }

    /* the terms as currently written: one term per tile before collecting, collected (and sorted) after */
    function shown() {
      var terms = model.termsOf(st.tiles);
      return st.view === 'raw' ? terms : model.normalize(terms);
    }

    function draw() {
      S.clear(svg);
      var all = st.tiles.concat(st.ghosts);
      var list = st.ghosts.length ? all.slice().sort(function (a, b) {   // each kind's ghosts right after that kind's kept tiles
        var ia = kindRank(a.kind), ib = kindRank(b.kind); return ia - ib || (st.ghosts.indexOf(a) >= 0) - (st.ghosts.indexOf(b) >= 0);
      }) : all;
      var lay = model.flow(list, U, W, PAD, GAP, st.view === 'raw' ? 0 : 18);
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.max(110, Math.ceil(lay.height)));
      list.forEach(function (t, i) {
        var b = lay.boxes[i], ghost = st.ghosts.indexOf(t) >= 0;
        var g = el('g', ghost ? { 'data-role': 'ghost' } : { 'data-role': 'tile', 'data-kind': t.kind, 'data-sign': t.sign, role: 'button', tabindex: 0, cursor: 'pointer',
          'aria-label': KL.i18n.plain({ vi: 'Bỏ thẻ ' + model.label(t.kind, t.sign), en: 'Remove tile ' + model.label(t.kind, t.sign) }) });
        g.innerHTML = model.tileSvg(t.kind, t.sign, b.x, b.y, U, { ghost: ghost });
        if (!ghost) {
          var idx = st.tiles.indexOf(t);
          g.addEventListener('click', function () { removeAt(idx); });
          g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); removeAt(idx); } });
        }
        svg.appendChild(g);
      });
      readout();
    }
    function kindRank(k) {   // order of the kinds as they now stand on the bench
      for (var i = 0; i < st.tiles.length; i++) if (st.tiles[i].kind === k) return i;
      return st.tiles.length;
    }

    function readout() {
      var terms = model.termsOf(st.tiles), cur = shown(), deg = model.degree(terms);
      var poly = { vi: model.formatVi(cur), en: model.formatEn(cur) };
      KL.ui.clear(out);
      var head = st.view === 'raw' ? { vi: 'P(x) = ', en: 'P(x) = ' } : st.view === 'collected' ? { vi: 'Thu gọn: P(x) = ', en: 'Collected: P(x) = ' }
        : st.view === 'desc' ? { vi: 'Luỹ thừa giảm: P(x) = ', en: 'Descending powers: P(x) = ' } : { vi: 'Luỹ thừa tăng: P(x) = ', en: 'Ascending powers: P(x) = ' };
      out.appendChild(bi({ vi: head.vi + poly.vi, en: head.en + poly.en }, 'span', 'wk-value pl7-poly'));
      var ready = st.view !== 'raw' || model.isCollected(terms);
      if (!st.tiles.length) {
        out.appendChild(bi({ vi: 'Đa thức không thì không có bậc', en: 'The zero polynomial has no degree' }, 'span', 'wk-value'));
      } else if (!ready) {
        out.appendChild(bi({ vi: 'Muốn xem bậc, bấm Thu gọn trước', en: 'Degree: collect like terms first' }, 'span', 'wk-value'));
      } else {
        out.appendChild(bi({ vi: 'Bậc: ' + deg, en: 'Degree: ' + deg }, 'span', 'wk-value'));
        out.appendChild(bi({ vi: 'Hệ số cao nhất: ' + num(model.leading(terms)), en: 'Leading coefficient: ' + num(model.leading(terms), 'en') }, 'span', 'wk-value'));
        out.appendChild(bi({ vi: 'Hệ số tự do: ' + num(model.constant(terms)), en: 'Constant term: ' + num(model.constant(terms), 'en') }, 'span', 'wk-value'));
      }
      if (st.xv !== null && st.tiles.length) {
        var a = st.xv, v = model.evaluate(terms, a);
        out.appendChild(bi({ vi: 'P(' + num(a) + ') = ' + model.substitute(cur, a) + ' = ' + num(v),
          en: 'P(' + num(a, 'en') + ') = ' + model.substitute(cur, a, 'en') + ' = ' + num(v, 'en') }, 'span', 'wk-value'));
      }
      KL.ui.clear(tried);
      if (st.tiles.length) st.tried.slice().sort(function (p, q) { return p - q; }).forEach(function (a) {
        var root = model.isRoot(terms, a);
        tried.appendChild(h('span.pl7-chip' + (root ? '.root' : ''), { 'data-x': String(a), text: 'P(' + num(a) + ') = ' + num(model.evaluate(terms, a)) }));
      });
      var m;
      if (st.full) m = { vi: 'Bàn đã đủ ' + model.MAX_TILES + ' thẻ. Con bấm Thu gọn hoặc chạm vào thẻ để bỏ bớt.', en: 'The bench holds ' + model.MAX_TILES + ' tiles. Collect like terms, or tap a tile to remove it.' };
      else if (!st.tiles.length && !st.ghosts.length) m = { vi: 'Bấm nút thẻ để đặt lên bàn. Chạm vào một thẻ trên bàn để bỏ đi.', en: 'Press a tile button to put a tile on the bench. Tap a tile on the bench to take it away.' };
      else if (!st.tiles.length) m = { vi: 'Các cặp thẻ đối nhau khử hết, còn lại đa thức không.', en: 'All the opposite pairs cancel: the zero polynomial is left.' };
      else if (st.xv !== null) {
        m = model.isRoot(terms, st.xv)
          ? { vi: 'P(' + num(st.xv) + ') = 0, nên x = ' + num(st.xv) + ' là một nghiệm của P(x).', en: 'P(' + num(st.xv, 'en') + ') = 0, so x = ' + num(st.xv, 'en') + ' is a root of P(x).' }
          : { vi: 'P(' + num(st.xv) + ') khác 0, nên x = ' + num(st.xv) + ' không phải nghiệm. Con thử số khác.', en: 'P(' + num(st.xv, 'en') + ') is not 0, so x = ' + num(st.xv, 'en') + ' is not a root. Try another number.' };
      } else if (!ready) m = { vi: 'Trên bàn có ' + st.tiles.length + ' thẻ. Bấm Thu gọn để gom các thẻ cùng loại.', en: 'There are ' + st.tiles.length + ' tiles on the bench. Press Collect to gather like tiles.' };
      else if (st.view === 'collected') {
        m = st.ghosts.length
          ? { vi: 'Thẻ đi với thẻ đỏ cùng loại thì thành 0, nên bỏ đi (thẻ gạch chéo). Thẻ khác loại vẫn đứng riêng.', en: 'A tile and a red tile of the same kind make 0, so both go (crossed out). Different kinds stay apart.' }
          : { vi: 'Đã gom thẻ cùng loại. Thẻ khác loại không gộp được. Bấm Sắp xếp để xếp theo luỹ thừa.', en: 'Like tiles are together. Different kinds cannot merge. Press Sort to order the powers.' };
      } else m = { vi: 'Bấm một số ở hàng "Thay x bằng số" để tính P(x) và tìm nghiệm.', en: 'Press a number in "Put in a number for x" to work out P(x) and look for roots.' };
      KL.ui.clear(msg).appendChild(bi(m));
    }

    draw();
    return { destroy: function () {} };
  }
  tileBench.model = model;

  KL.registerWidget('m7-polynomial/tile-bench', tileBench);
})(typeof window !== 'undefined' ? window : globalThis);
