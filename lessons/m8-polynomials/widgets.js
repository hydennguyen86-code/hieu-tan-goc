/* [Opus] m8-polynomials widgets: "tile-board" = algebra tiles (x², xy, y², x, y, 1 and their red negatives).
 * The child puts tiles on the board, presses "Thu gọn" to gather like tiles (a tile and its red twin make 0),
 * then reads the polynomial, its degree (only after collecting) and its value at x, y chosen with buttons.
 * Pure model: KL.widgets['m8-polynomials/tile-board'].model (no DOM, unit-testable).
 *
 * A term is { c, x, y }: coefficient c, exponent of x, exponent of y. 3x²y = { c: 3, x: 2, y: 1 }.
 * A tile is { kind, sign }: kind in KINDS, sign +1 or -1.
 * Tile sizes: the side "x" is RATIO.x units long, the side "y" is RATIO.y units, the side "1" is 1 unit,
 * so x² is a square of side x, xy a rectangle x wide and y tall, the x tile is 1 wide and x tall.
 * RATIO is deliberately not a whole number: x and y are unknowns, not 3 and 2.
 * With opts.vals = { x: 4, y: 3 } a tile is drawn at exactly those sizes with a unit grid inside (x² shows 16 cells).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var KINDS = ['x2', 'xy', 'y2', 'x', 'y', 'one'];
  var EXP = { x2: [2, 0], xy: [1, 1], y2: [0, 2], x: [1, 0], y: [0, 1], one: [0, 0] };
  var LABEL = { x2: 'x²', xy: 'xy', y2: 'y²', x: 'x', y: 'y', one: '1' };
  var RATIO = { x: 3.2, y: 2.2 };
  var MINUS = '−';
  /* positive tiles: one colour per kind (same colour = same kind = like terms); every negative tile is red */
  var FILL = { x2: '#93c5fd', xy: '#86efac', y2: '#c4b5fd', x: '#5eead4', y: '#f9a8d4', one: '#fde68a' };
  var EDGE = { x2: '#1d4ed8', xy: '#15803d', y2: '#6d28d9', x: '#0f766e', y: '#be185d', one: '#b45309' };
  var NEG_FILL = '#fca5a5', NEG_EDGE = '#b91c1c';
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

  function sup(n) { return String(n).split('').map(function (d) { return SUP[d]; }).join(''); }
  function num(v, lang) {   // 0.5 -> "0,5" in Vietnamese, "0.5" in English; negatives with the true minus sign
    var s = String(Math.abs(v));
    if (lang !== 'en') s = s.replace('.', ',');
    return (v < 0 ? MINUS : '') + s;
  }
  function varPart(t) {
    return (t.x ? 'x' + (t.x > 1 ? sup(t.x) : '') : '') + (t.y ? 'y' + (t.y > 1 ? sup(t.y) : '') : '');
  }
  function key(t) { return t.x + ',' + t.y; }
  function clean(v) { return Math.abs(v) < 1e-9 ? 0 : +v.toFixed(9); }

  var model = {
    KINDS: KINDS,
    EXP: EXP,
    LABEL: LABEL,
    RATIO: RATIO,
    XS: [-2, -1, 0, 1, 2, 3],
    YS: [-2, -1, 0, 1, 2, 3],
    MAX_TILES: 24,

    /** Degree of one monomial (sum of the exponents); a zero monomial has no degree (null). */
    monoDegree: function (t) { return t.c === 0 ? null : t.x + t.y; },
    /** Like monomials: both non-zero and the same variable part (same exponent of x AND of y). */
    alike: function (a, b) { return a.c !== 0 && b.c !== 0 && a.x === b.x && a.y === b.y; },

    /** Collect like terms: add the coefficients of terms with the same variable part, drop the zeros,
     *  order by degree (high first), then by the exponent of x. Returns a new array; the input is untouched. */
    normalize: function (terms) {
      var sum = {}, order = [];
      (terms || []).forEach(function (t) {
        var k = key(t);
        if (!(k in sum)) { sum[k] = 0; order.push(t); }
        sum[k] += t.c;
      });
      return order.map(function (t) { return { c: clean(sum[key(t)]), x: t.x, y: t.y }; })
        .filter(function (t) { return t.c !== 0; })
        .sort(function (a, b) { return (b.x + b.y) - (a.x + a.y) || b.x - a.x; });
    },
    /** Degree of a polynomial = highest degree among the terms of its COLLECTED form. The zero polynomial has none: null. */
    degree: function (terms) {
      var n = model.normalize(terms);
      if (!n.length) return null;
      return Math.max.apply(null, n.map(function (t) { return t.x + t.y; }));
    },
    /** Value at the given x, y (works on any form: collecting first does not change the value). */
    evaluate: function (terms, x, y) {
      var v = 0;
      (terms || []).forEach(function (t) { v += t.c * Math.pow(x, t.x) * Math.pow(y, t.y); });
      return clean(v);
    },
    /** Written form, terms in the order given: [{c:2,x:2,y:0},{c:-1,x:1,y:0},{c:1,x:0,y:0}] -> "2x² − x + 1". Empty -> "0".
     *  lang 'en' writes decimals with a point, otherwise with a comma. */
    format: function (terms, lang) {
      var out = '';
      (terms || []).forEach(function (t, i) {
        if (t.c === 0) return;
        var v = varPart(t), a = Math.abs(t.c);
        var body = (a === 1 && v ? '' : num(a, lang)) + v;
        if (!out) out = (t.c < 0 ? MINUS : '') + body;
        else out += (t.c < 0 ? ' ' + MINUS + ' ' : ' + ') + body;
      });
      return out || '0';
    },
    /** The sum written with the numbers put in: 2x² − x + 1 at x = 3 -> "2·3² − 3 + 1"; negative values in brackets. */
    substitute: function (terms, x, y, lang) {
      var out = '';
      (terms || []).forEach(function (t) {
        if (t.c === 0) return;
        var a = Math.abs(t.c), f = [];
        if (a !== 1 || (!t.x && !t.y)) f.push(num(a, lang));
        [[x, t.x], [y, t.y]].forEach(function (p) {
          if (!p[1]) return;
          var s = p[0] < 0 ? '(' + num(p[0], lang) + ')' : num(p[0], lang);
          f.push(s + (p[1] > 1 ? sup(p[1]) : ''));
        });
        var body = f.join('·');
        if (!out) out = (t.c < 0 ? MINUS : '') + body;
        else out += (t.c < 0 ? ' ' + MINUS + ' ' : ' + ') + body;
      });
      return out || '0';
    },

    /* ---------- tiles ---------- */
    /** One tile as a term: +x² -> { c: 1, x: 2, y: 0 }, a red x tile -> { c: -1, x: 1, y: 0 }. */
    tileTerm: function (tile) { return { c: tile.sign < 0 ? -1 : 1, x: EXP[tile.kind][0], y: EXP[tile.kind][1] }; },
    termsOf: function (tiles) { return (tiles || []).map(model.tileTerm); },
    /** Net count of each kind: positives minus negatives. */
    counts: function (tiles) {
      var c = {};
      KINDS.forEach(function (k) { c[k] = 0; });
      (tiles || []).forEach(function (t) { c[t.kind] += t.sign < 0 ? -1 : 1; });
      return c;
    },
    /** "Thu gọn" on the board: like tiles side by side in KINDS order, each tile + its red twin removed as a zero pair.
     *  Returns { tiles, pairs: { kind: number of zero pairs removed } }. */
    collapse: function (tiles) {
      var pos = {}, neg = {}, out = [], pairs = {};
      KINDS.forEach(function (k) { pos[k] = 0; neg[k] = 0; });
      (tiles || []).forEach(function (t) { if (t.sign < 0) neg[t.kind]++; else pos[t.kind]++; });
      KINDS.forEach(function (k) {
        var p = Math.min(pos[k], neg[k]), n = pos[k] - neg[k], i;
        if (p) pairs[k] = p;
        for (i = 0; i < Math.abs(n); i++) out.push({ kind: k, sign: n < 0 ? -1 : 1 });
      });
      return { tiles: out, pairs: pairs };
    },
    label: function (kind, sign) { return (sign < 0 ? MINUS : '') + LABEL[kind]; },
    /** Width and height of a tile in units. vals = { x, y } (default RATIO). */
    tileSize: function (kind, vals) {
      var X = (vals || RATIO).x, Y = (vals || RATIO).y;
      return { x2: { w: X, h: X }, xy: { w: X, h: Y }, y2: { w: Y, h: Y }, x: { w: 1, h: X }, y: { w: 1, h: Y }, one: { w: 1, h: 1 } }[kind];
    },
    /** A tile as an SVG string, top-left corner at (px, py), u px per unit.
     *  opts: { vals: {x,y} draws exact sizes with a unit grid (one <rect class="cell"> per unit square),
     *          font, label: false, turn: true (width and height swapped), ghost: true (dashed, crossed out: a removed zero pair) }.
     *  Marker: <rect class="tile k-<kind> pos|neg"> so tests can count tiles. */
    tileSvg: function (kind, sign, px, py, u, opts) {
      opts = opts || {};
      var sz = model.tileSize(kind, opts.vals);
      if (opts.turn) sz = { w: sz.h, h: sz.w };   // turned a quarter: xy standing up (y wide, x tall)
      var w = +(sz.w * u).toFixed(1), h = +(sz.h * u).toFixed(1);
      var neg = sign < 0, fill = neg ? NEG_FILL : FILL[kind], edge = neg ? NEG_EDGE : EDGE[kind];
      var s = '<g>';
      s += '<rect class="tile k-' + kind + (neg ? ' neg' : ' pos') + (opts.ghost ? ' ghost' : '') + '" x="' + px + '" y="' + py + '" width="' + w + '" height="' + h +
        '" rx="3" fill="' + (opts.ghost ? '#ffffff' : fill) + '" stroke="' + edge + '" stroke-width="2.5"' + (opts.ghost ? ' stroke-dasharray="5 4" opacity="0.75"' : '') + '/>';
      if (opts.vals) {
        var nx = Math.round(sz.w), ny = Math.round(sz.h), i, j;
        for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
          s += '<rect class="cell" x="' + (px + i * u) + '" y="' + (py + j * u) + '" width="' + u + '" height="' + u + '" fill="none" stroke="' + edge + '" stroke-width="1" opacity="0.6"/>';
        }
      }
      if (opts.label !== false) {
        var f = opts.font || (w < 30 ? 18 : Math.min(20, Math.max(18, Math.round(u * 0.8))));   // 18 everywhere; a wide label on a narrow tile is squeezed below
        s += '<text x="' + (px + w / 2).toFixed(1) + '" y="' + (py + h / 2 + f * 0.36).toFixed(1) + '" text-anchor="middle" font-size="' + f + '" font-weight="800" fill="' + (neg ? '#7f1d1d' : '#1e293b') + '"' +
          (0.6 * f * model.label(kind, sign).length > w - 3 ? ' textLength="' + (w - 3).toFixed(1) + '" lengthAdjust="spacingAndGlyphs"' : '') +   // a label wider than its tile ('−x', '−xy') is squeezed, same height
          (opts.ghost ? ' opacity="0.6"' : '') + '>' + model.label(kind, sign) + '</text>';
      }
      if (opts.ghost) s += '<path d="M' + px + ',' + py + ' L' + (px + w) + ',' + (py + h) + '" stroke="' + NEG_EDGE + '" stroke-width="2" opacity="0.7"/>';
      return s + '</g>';
    },
    /** Lay tiles out left to right, wrapping at width W; returns [{ x, y, w, h }] and the total height.
     *  groupGap > 0 adds that much extra space where the tile kind changes. */
    flow: function (tiles, u, W, pad, gap, groupGap) {
      var x = pad, y = pad, rowH = 0, out = [], prev = null;
      tiles.forEach(function (t) {
        var sz = model.tileSize(t.kind), w = sz.w * u, h = sz.h * u;
        var extra = prev && groupGap && prev !== t.kind ? groupGap : 0;
        if (x + extra + w > W - pad && x > pad) { x = pad; y += rowH + gap; rowH = 0; extra = 0; }
        x += extra;
        out.push({ x: +x.toFixed(1), y: +y.toFixed(1), w: w, h: h });
        x += w + gap; rowH = Math.max(rowH, h); prev = t.kind;
      });
      return { boxes: out, height: y + rowH + pad };
    }
  };

  function tileBoard(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var U = 22, W = 400, PAD = 12, GAP = 8;
    var st = { tiles: [], collapsed: false, ghosts: [], sign: 1, xv: 2, yv: 1, full: false, lastCollapse: null, done: {} };
    function markDone(id) { if (!st.done[id]) { st.done[id] = true; ctx.done(id); } }
    KL.ui.addStyle('m8-polynomials', '.pl8-board .wk-seg button,.pl8-board .wk-btn{min-height:46px;min-width:52px}' +
      '.pl8-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.pl8-kinds{display:flex;flex-wrap:wrap;gap:.35rem}.pl8-kinds button{font-size:1.05rem}' +
      '.pl8-kinds.neg button{border-color:#b91c1c;color:#7f1d1d;background:#fee2e2}' +
      '.pl8-poly{font-size:1.1rem}.pl8-svg{background:#fff;border:2px dashed #cbd5e1;border-radius:14px}');
    var wrap = h('div.pl8-board');
    host.appendChild(wrap);

    var svg = S.create(W, 200, { class: 'pl8-svg', alt: { vi: 'Bàn thẻ đại số. Chạm vào một thẻ để bỏ thẻ đó.', en: 'Algebra tile board. Tap a tile to take it away.' } });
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
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }

    /* tile buttons: the sign switch decides whether a button puts a normal tile or a red (negative) tile */
    var kindBox = h('div.pl8-kinds', { role: 'group', 'data-role': 'kinds' });
    function drawKinds() {
      KL.ui.clear(kindBox);
      kindBox.className = 'pl8-kinds' + (st.sign < 0 ? ' neg' : '');
      KINDS.forEach(function (k) {
        kindBox.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'add', 'data-kind': k,
          'aria-label': KL.i18n.plain({ vi: 'Thêm thẻ ' + model.label(k, st.sign), en: 'Add tile ' + model.label(k, st.sign) }),
          onclick: function () { add(k); }, text: (st.sign < 0 ? '' : '+') + model.label(k, st.sign) }));
      });
    }
    drawKinds();
    var collapseBtn = h('button.wk-btn', { type: 'button', 'data-role': 'collapse', onclick: collapse }, bi({ vi: 'Thu gọn', en: 'Collect like terms' }));
    var clearBtn = h('button.wk-btn', { type: 'button', 'data-role': 'clear', onclick: function () { st.tiles = []; st.collapsed = false; st.ghosts = []; st.full = false; draw(); } },
      bi({ vi: 'Xoá hết', en: 'Clear' }));

    wrap.appendChild(h('div.pl8-row', null, [
      seg({ vi: 'Loại thẻ', en: 'Tile colour' }, [{ value: 1, label: { vi: 'Thẻ dương (+)', en: 'Positive (+)' } }, { value: -1, label: { vi: 'Thẻ âm (đỏ, −)', en: 'Negative (red, −)' } }],
        function () { return st.sign; }, function (v) { st.sign = v; drawKinds(); }, 'sign'),
      h('div.wk-group', null, [bi({ vi: 'Đặt thẻ lên bàn', en: 'Put a tile on the board' }, 'span', 'wk-label'), kindBox])
    ]));
    wrap.appendChild(h('div.pl8-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Gom thẻ cùng loại', en: 'Gather like tiles' }, 'span', 'wk-label'), h('div.wk-seg', null, [collapseBtn, clearBtn])]),
      seg({ vi: 'Chọn x', en: 'Choose x' }, model.XS.map(function (v) { return { value: v, label: num(v) }; }),
        function () { return st.xv; }, function (v) { st.xv = v; draw(); }, 'xval'),
      seg({ vi: 'Chọn y', en: 'Choose y' }, model.YS.map(function (v) { return { value: v, label: num(v) }; }),
        function () { return st.yv; }, function (v) { st.yv = v; draw(); }, 'yval')
    ]));
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function add(k) {
      if (st.tiles.length >= model.MAX_TILES) { st.full = true; draw(); return; }
      st.tiles.push({ kind: k, sign: st.sign }); st.collapsed = false; st.ghosts = []; st.full = false; draw();
    }
    function removeAt(i) { st.tiles.splice(i, 1); st.collapsed = false; st.ghosts = []; st.full = false; draw(); }
    function collapse() {
      var before = st.tiles.slice(), r = model.collapse(before);
      st.tiles = r.tiles; st.collapsed = true; st.full = false;
      st.ghosts = [];
      Object.keys(r.pairs).forEach(function (k) { for (var i = 0; i < r.pairs[k]; i++) { st.ghosts.push({ kind: k, sign: 1 }); st.ghosts.push({ kind: k, sign: -1 }); } });
      st.lastCollapse = { before: before, pairs: r.pairs };
      var c = model.counts(st.tiles), d = model.degree(model.termsOf(st.tiles));
      if (c.x === 3 && c.y === 6) markDone('not-like');   // the numbers written in the task
      if (Object.keys(r.pairs).length) markDone('zero-pair');
      if (d === 1 && before.some(function (t) { return EXP[t.kind][0] + EXP[t.kind][1] === 2; })) markDone('degree');
      draw();
    }

    function draw() {
      S.clear(svg);
      /* kept tiles, then the removed zero pairs as crossed-out ghosts (gone at the next change) */
      var all = st.tiles.concat(st.ghosts), list = st.collapsed ? sortGhosts(all) : all;
      var lay = model.flow(list, U, W, PAD, GAP, st.collapsed ? 18 : 0);
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.max(120, Math.ceil(lay.height)));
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
      if (st.xv === 3 && model.format(model.normalize(model.termsOf(st.tiles))) === 'x² + 2x + 1') markDone('value');
    }
    /* collapsed view: each kind's ghosts right after that kind's kept tiles */
    function sortGhosts(all) {
      return all.slice().sort(function (a, b) { return KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind); });
    }

    function readout() {
      var terms = model.termsOf(st.tiles), norm = model.normalize(terms), deg = model.degree(terms);
      var val = model.evaluate(terms, st.xv, st.yv), shown = st.collapsed ? norm : terms;
      KL.ui.clear(out);
      out.appendChild(bi(st.collapsed ? { vi: 'Đa thức thu gọn: ' + model.format(shown), en: 'Collected: ' + model.format(shown, 'en') }
        : { vi: 'Đa thức: ' + model.format(shown), en: 'Polynomial: ' + model.format(shown, 'en') }, 'span', 'wk-value pl8-poly'));
      out.appendChild(bi(!st.collapsed && st.tiles.length ? { vi: 'Bậc: bấm Thu gọn trước đã', en: 'Degree: collect like terms first' }
        : deg === null ? { vi: 'Bậc: đa thức 0 không có bậc', en: 'Degree: the zero polynomial has none' }
          : { vi: 'Bậc: ' + deg, en: 'Degree: ' + deg }, 'span', 'wk-value'));
      var at = 'x = ' + num(st.xv) + ', y = ' + num(st.yv), atEn = 'x = ' + num(st.xv, 'en') + ', y = ' + num(st.yv, 'en');
      out.appendChild(bi(st.collapsed && norm.length ? { vi: 'Tại ' + at + ': ' + model.substitute(norm, st.xv, st.yv) + ' = ' + num(val), en: 'At ' + atEn + ': ' + model.substitute(norm, st.xv, st.yv, 'en') + ' = ' + num(val, 'en') }
        : { vi: 'Giá trị tại ' + at + ': ' + num(val), en: 'Value at ' + atEn + ': ' + num(val, 'en') }, 'span', 'wk-value'));
      var m;
      if (st.full) m = { vi: 'Bàn đã đủ ' + model.MAX_TILES + ' thẻ. Con bấm Thu gọn hoặc chạm vào thẻ để bỏ bớt.', en: 'The board holds ' + model.MAX_TILES + ' tiles. Collect like terms, or tap a tile to remove it.' };
      else if (!st.tiles.length && !st.ghosts.length) m = { vi: 'Bấm nút thẻ để đặt lên bàn. Chạm vào một thẻ trên bàn để bỏ đi.', en: 'Press a tile button to put a tile on the board. Tap a tile on the board to take it away.' };
      else if (!st.collapsed) m = { vi: 'Trên bàn có ' + st.tiles.length + ' thẻ. Bấm Thu gọn để gom các thẻ cùng loại.', en: 'There are ' + st.tiles.length + ' tiles on the board. Press Collect to gather like tiles.' };
      else {
        var c = model.counts(st.tiles), split = KINDS.filter(function (k) { return c[k] !== 0; }).length > 1;
        m = st.ghosts.length
          ? { vi: 'Mỗi thẻ đi với một thẻ đỏ cùng loại thì thành 0, nên bỏ đi (thẻ gạch chéo).' + (split ? ' Thẻ khác loại vẫn đứng riêng.' : ''),
            en: 'A tile and a red tile of the same kind make 0, so both go (crossed out).' + (split ? ' Tiles of different kinds stay apart.' : '') }
          : { vi: 'Đã gom các thẻ cùng loại.' + (split ? ' Thẻ khác loại không gộp được, vẫn đứng riêng.' : ''), en: 'Like tiles are gathered.' + (split ? ' Different kinds cannot be combined: they stay apart.' : '') };
      }
      KL.ui.clear(msg).appendChild(bi(m));
    }

    draw();
    return { destroy: function () {} };
  }
  tileBoard.model = model;

  KL.registerWidget('m8-polynomials/tile-board', tileBoard);
})(typeof window !== 'undefined' ? window : globalThis);
