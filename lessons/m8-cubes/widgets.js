/* [Opus] m8-cubes widgets: "cube-lab" = cubes of a sum, sum and difference of two cubes, built from boxes in 3D.
 *   plus   : the cube of side a + b cut into 8 blocks (1 a³, 3 a²b, 3 ab², 1 b³); "Tách" lifts the top layer off and spreads the blocks
 *   diff   : a³ with the corner b³ cut out; split into three slabs of thickness a − b (tops a², ab, b²), then laid flat
 *   sum    : a³ and b³ in opposite corners of the cube (a + b)³; the six mixed blocks taken away
 *   mental : 11³, 9³, 31³, 19³, 101³, 99³ split with (a ± b)³
 * Every picture (lab AND lesson cards) is drawn by model.scene(): one fixed isometric projection computed in code,
 * X = (x − y)·cos 30°, Y = (x + y)·sin 30° − z, the same scale u on all three axes, so block sizes are proportional to a and b.
 * Pure model: KL.widgets['m8-cubes/cube-lab'].model (no DOM).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var C = Math.cos(Math.PI / 6), S = 0.5;
  function r1(v) { return Math.round(v * 10) / 10; }
  /** 970299 -> '970 299', -30000 -> '−30 000' (groups of three digits, as in the textbook). */
  function fmt(n) {
    var s = String(Math.abs(n));
    if (s.length >= 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (n < 0 ? '−' : '') + s;
  }

  /* colours: same family as m8-identities (a² blue, ab orange, b² green); a²b orange, ab² purple for the cube blocks */
  var PAL = {
    a3: { top: '#bfdbfe', left: '#93c5fd', right: '#60a5fa', edge: '#1d4ed8' },
    a2b: { top: '#fed7aa', left: '#fdba74', right: '#fb923c', edge: '#c2410c' },
    ab2: { top: '#ddd6fe', left: '#c4b5fd', right: '#a78bfa', edge: '#6d28d9' },
    b3: { top: '#bbf7d0', left: '#86efac', right: '#4ade80', edge: '#15803d' },
    'slab-a2': { top: '#bfdbfe', left: '#93c5fd', right: '#60a5fa', edge: '#1d4ed8' },
    'slab-ab': { top: '#fed7aa', left: '#fdba74', right: '#fb923c', edge: '#c2410c' },
    'slab-b2': { top: '#bbf7d0', left: '#86efac', right: '#4ade80', edge: '#15803d' },
    whole: { top: '#e2e8f0', left: '#cbd5e1', right: '#94a3b8', edge: '#475569' }
  };
  var INK = { a3: '#1d4ed8', a2b: '#c2410c', ab2: '#6d28d9', b3: '#15803d' };

  /** Projection of the point (x, y, z) in units (u = 1): x runs down-right, y down-left, z up. */
  function proj(x, y, z) { return [(x - y) * C, (x + y) * S - z]; }
  function corners(b) {
    var out = [];
    [0, b.w].forEach(function (i) { [0, b.d].forEach(function (j) { [0, b.h].forEach(function (k) { out.push([b.x + i, b.y + j, b.z + k]); }); }); });
    return out;
  }
  /** Projected bounds (u = 1) of a list of boxes and extra 3D points. */
  function bounds(boxes, extra) {
    var bx = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
    function add(p) { var q = proj(p[0], p[1], p[2]); bx.minX = Math.min(bx.minX, q[0]); bx.maxX = Math.max(bx.maxX, q[0]); bx.minY = Math.min(bx.minY, q[1]); bx.maxY = Math.max(bx.maxY, q[1]); }
    boxes.forEach(function (b) { corners(b).forEach(add); });
    (extra || []).forEach(add);
    return bx;
  }
  /** A may hide part of B only if A is on the viewer's side (+x, +y, +z) of a plane separating them. */
  function inFront(A, B) {
    var e = 1e-9;
    return A.x >= B.x + B.w - e || A.y >= B.y + B.d - e || A.z >= B.z + B.h - e;
  }
  /** Painter's order for non-overlapping boxes: draw a box only when nothing still waiting is behind it. */
  function order(boxes) {
    var left = boxes.slice(), out = [];
    while (left.length) {
      var pick = 0;
      for (var i = 0; i < left.length; i++) {
        var ok = true;
        for (var j = 0; j < left.length; j++) {
          if (i === j) continue;
          // left[j] must come first if it is behind left[i] (i can hide j, j cannot hide i)
          if (inFront(left[i], left[j]) && !inFront(left[j], left[i])) { ok = false; break; }
        }
        if (ok) { pick = i; break; }
      }
      out.push(left.splice(pick, 1)[0]);
    }
    return out;
  }
  function poly(P, pts, fill, stroke, extra) {
    return '<polygon points="' + pts.map(function (p) { return P(p[0], p[1], p[2]).join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + stroke + '"' + (extra || '') + '/>';
  }
  function line(P, p, q, stroke, extra) {
    var a = P(p[0], p[1], p[2]), b = P(q[0], q[1], q[2]);
    return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + stroke + '"' + (extra || '') + '/>';
  }
  function faces(b) {
    var x = b.x, y = b.y, z = b.z, X = x + b.w, Y = y + b.d, Z = z + b.h;
    return {
      top: [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]],
      right: [[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]],   // the x+ face, lower right on screen
      left: [[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]     // the y+ face, lower left on screen
    };
  }
  /** One box: <g class="box" data-k data-w data-d data-h [data-units when the unit cubes are drawn]>. */
  function boxSvg(b, P) {
    var f = faces(b), s;
    if (b.ghost || b.cut) {
      var col = b.cut ? '#dc2626' : '#64748b', dash = ' stroke-width="' + (b.cut ? 3 : 2.5) + '" stroke-dasharray="7 5" stroke-linejoin="round"';
      s = '<g class="' + (b.cut ? 'cut' : 'ghost') + '" data-w="' + b.w + '" data-d="' + b.d + '" data-h="' + b.h + '">';
      /* the 9 visible edges, each drawn once (two dashed polygons sharing an edge would look solid there) */
      var x = b.x, y = b.y, z = b.z, X = x + b.w, Y = y + b.d, Z = z + b.h;
      [[[x, y, Z], [X, y, Z]], [[X, y, Z], [X, Y, Z]], [[X, Y, Z], [x, Y, Z]], [[x, Y, Z], [x, y, Z]],
        [[X, y, z], [X, Y, z]], [[X, Y, z], [X, Y, Z]], [[X, y, z], [X, y, Z]], [[x, Y, z], [X, Y, z]], [[x, Y, z], [x, Y, Z]]].forEach(function (e) {
        s += line(P, e[0], e[1], col, dash + ' stroke-linecap="round"');
      });
      return s + '</g>';
    }
    var c = PAL[b.k] || PAL.whole, sw = ' stroke-width="' + (b.thin ? 1.5 : 2.2) + '" stroke-linejoin="round"';
    s = '<g class="box" data-k="' + b.k + '" data-w="' + b.w + '" data-d="' + b.d + '" data-h="' + b.h + '" data-x="' + r1(b.x) + '" data-y="' + r1(b.y) + '" data-z="' + r1(b.z) + '"' +
      (b.grid ? ' data-units="' + b.w * b.d * b.h + '"' : '') + '>';
    s += poly(P, f.top, c.top, b.thin ? c.right : c.edge, sw) + poly(P, f.right, c.right, b.thin ? c.right : c.edge, sw) + poly(P, f.left, c.left, b.thin ? c.right : c.edge, sw);
    if (b.grid) {
      var g = ' stroke-opacity="0.55" stroke-width="1"', x = b.x, y = b.y, z = b.z, X = x + b.w, Y = y + b.d, Z = z + b.h, i;
      for (i = 1; i < b.w; i++) s += line(P, [x + i, y, Z], [x + i, Y, Z], c.edge, g) + line(P, [x + i, Y, z], [x + i, Y, Z], c.edge, g);
      for (i = 1; i < b.d; i++) s += line(P, [x, y + i, Z], [X, y + i, Z], c.edge, g) + line(P, [X, y + i, z], [X, y + i, Z], c.edge, g);
      for (i = 1; i < b.h; i++) s += line(P, [X, y, z + i], [X, Y, z + i], c.edge, g) + line(P, [x, Y, z + i], [X, Y, z + i], c.edge, g);
    }
    return s + '</g>';
  }
  /**
   * Draw boxes into the rectangle rect = { x, y, w, h } of a picture, centred, one scale u for all three axes.
   * opts.u fixes the scale (pictures that must match), opts.extra = more 3D points to keep inside, opts.valign = 'top'|'bottom'.
   * Returns { svg, u, P(x, y, z) -> [px, py], b (bounds in units) } so labels can be put at 3D points.
   */
  function scene(boxes, rect, opts) {
    opts = opts || {};
    var bx = bounds(boxes, opts.extra), sw = bx.maxX - bx.minX, sh = bx.maxY - bx.minY;
    var u = opts.u || Math.min(rect.w / sw, rect.h / sh);
    var ox = rect.x + (rect.w - sw * u) / 2 - bx.minX * u;
    var oy = rect.y + (opts.valign === 'top' ? 0 : opts.valign === 'bottom' ? rect.h - sh * u : (rect.h - sh * u) / 2) - bx.minY * u;
    function P(x, y, z) { var q = proj(x, y, z); return [r1(ox + q[0] * u), r1(oy + q[1] * u)]; }
    /* ghosts (dashed outline of a bigger cube) go first, so the solid blocks hide the edges behind them; a cut corner goes last */
    var ghosts = boxes.filter(function (b) { return b.ghost; }), cuts = boxes.filter(function (b) { return b.cut; });
    var solid = order(boxes.filter(function (b) { return !b.ghost && !b.cut; }));
    var svg = ghosts.concat(solid, cuts).map(function (b) { return boxSvg(b, P); }).join('');
    return { svg: svg, u: u, P: P, b: bx, px: function (X, Y) { return [r1(ox + X * u), r1(oy + Y * u)]; } };
  }
  /** Scale that fits every list of boxes into rect (so several states share one u). */
  function fitU(lists, rect, extra) {
    return Math.min.apply(null, lists.map(function (l) { var bx = bounds(l, extra); return Math.min(rect.w / (bx.maxX - bx.minX), rect.h / (bx.maxY - bx.minY)); }));
  }
  function shift(list, dx, dy, dz) { return list.map(function (b) { var c = {}; Object.keys(b).forEach(function (k) { c[k] = b[k]; }); c.x += dx; c.y += dy; c.z += dz; return c; }); }

  var model = {
    VALUES: [1, 2, 3, 4],
    MENTAL: [11, 9, 31, 19, 101, 99],
    fmt: fmt,
    proj: proj,
    bounds: bounds,
    order: order,
    scene: scene,
    fitU: fitU,
    shift: shift,
    PAL: PAL,
    INK: INK,

    /**
     * (a + b)³: the cube of side a + b, every edge cut into a then b. x, y: the a-part at the back (0..a), the b-part in front;
     * z: a bottom layer of thickness b and a top layer of thickness a. 8 blocks; kind = how many of its three edges are a.
     * a3, a2b, ab2, b3 = volume of ONE block of that kind; count = how many blocks of each kind; sum = Σ volumes; total = (a + b)³.
     */
    cubeParts: function (a, b) {
      var seg = [[0, a, 'a'], [a, b, 'b']], segZ = [[0, b, 'b'], [b, a, 'a']], pieces = [];
      var KIND = ['b3', 'ab2', 'a2b', 'a3'];
      for (var ix = 0; ix < 2; ix++) for (var iy = 0; iy < 2; iy++) for (var iz = 0; iz < 2; iz++) {
        var sx = seg[ix], sy = seg[iy], sz = segZ[iz];
        var na = (sx[2] === 'a') + (sy[2] === 'a') + (sz[2] === 'a');
        pieces.push({ k: KIND[na], ix: ix, iy: iy, iz: iz, layer: iz ? 'top' : 'bottom', x: sx[0], y: sy[0], z: sz[0], w: sx[1], d: sy[1], h: sz[1], vol: sx[1] * sy[1] * sz[1] });
      }
      var sum = pieces.reduce(function (t, p) { return t + p.vol; }, 0);
      return { a: a, b: b, side: a + b, a3: a * a * a, a2b: a * a * b, ab2: a * b * b, b3: b * b * b,
        count: { a3: 1, a2b: 3, ab2: 3, b3: 1 }, sum: sum, total: (a + b) * (a + b) * (a + b), pieces: pieces };
    },

    /** "Tách": the top layer (thickness a) lifted off and set down on the left, the bottom layer (thickness b) on the right,
     *  each layer spread by gap g in x and y so its 4 blocks show. Pure translations of the blocks. */
    layersApart: function (a, b, g) {
      g = g == null ? 0.6 : g;
      var s = a + b, t = (s + g) / 2 + 0.6, list = [];
      model.cubeParts(a, b).pieces.forEach(function (p) {
        var c = shift([p], p.ix * g, p.iy * g, 0)[0];
        if (p.iz) { c.z -= b; c.x -= t; c.y += t; } else { c.x += t; c.y -= t; }
        list.push(c);
      });
      return list;
    },

    /** The 8 blocks sorted by kind: a³ | three a²b stacked | three ab² stacked | b³, front-bottom corners on one line.
     *  Returns { boxes, groups: [{ k, n, boxes }] }. gx = screen gap between groups, gz = gap inside a stack (units). */
    grouped: function (a, b, gx, gz) {
      gx = gx == null ? 1 : gx; gz = gz == null ? 0.5 : gz;
      var spec = [['a3', 1, a, a, a], ['a2b', 3, a, a, b], ['ab2', 3, a, b, b], ['b3', 1, b, b, b]];
      var cursor = 0, Q = 2 * (a + a), groups = [], all = [];
      spec.forEach(function (sp) {
        var w = sp[2], d = sp[3], h = sp[4], p = cursor + d, q = Q - w - d, x = (p + q) / 2, y = (q - p) / 2, list = [];
        for (var i = 0; i < sp[1]; i++) list.push({ k: sp[0], x: x, y: y, z: i * (h + gz), w: w, d: d, h: h });
        groups.push({ k: sp[0], n: sp[1], boxes: list });
        all = all.concat(list);
        cursor = p + w + gx;
      });
      return { boxes: all, groups: groups };
    },

    /** Boxes (only w, d, h used) set left to right on one floor: front-bottom corners on one screen line, screen gap gx units between them. */
    row: function (list, gx) {
      gx = gx == null ? 1 : gx;
      var cursor = 0, Q = list.reduce(function (m, b) { return Math.max(m, b.w + b.d); }, 0);
      return list.map(function (b) {
        var p = cursor + b.d, q = Q - b.w - b.d, c = shift([b], 0, 0, 0)[0];
        c.x = (p + q) / 2; c.y = (q - p) / 2; c.z = 0;
        cursor = p + b.w + gx;
        return c;
      });
    },

    /** Both sides of (a + b)³ (kind 'plus', default) or (a − b)³ ('minus'), the four terms with their signs, and the usual wrong a³ ± b³. */
    expand: function (a, b, kind) {
      var m = kind === 'minus' ? -1 : 1, B = m * b;
      var terms = [a * a * a, 3 * a * a * B, 3 * a * B * B, B * B * B];
      var left = (a + B) * (a + B) * (a + B), right = terms[0] + terms[1] + terms[2] + terms[3];
      return { kind: m < 0 ? 'minus' : 'plus', a: a, b: b, terms: terms, left: left, right: right, equal: left === right, naive: a * a * a + B * B * B };
    },

    /** a³ + b³ = (a + b)(a² − ab + b²). Also (a + b)³ − 3ab(a + b), the wrong (a + b)³ and the mix-up (a + b)(a − b)². */
    checkSum: function (a, b) {
      var left = a * a * a + b * b * b, f1 = a + b, f2 = a * a - a * b + b * b;
      return { a: a, b: b, left: left, right: f1 * f2, equal: left === f1 * f2, factors: [f1, f2],
        viaCube: f1 * f1 * f1 - 3 * a * b * f1, naive: f1 * f1 * f1, mixUp: f1 * (a - b) * (a - b) };
    },
    /** a³ − b³ = (a − b)(a² + ab + b²). Also the wrong (a − b)³ and the mix-up (a − b)(a + b)². */
    checkDiff: function (a, b) {
      var left = a * a * a - b * b * b, f1 = a - b, f2 = a * a + a * b + b * b;
      return { a: a, b: b, left: left, right: f1 * f2, equal: left === f1 * f2, factors: [f1, f2],
        naive: f1 * f1 * f1, mixUp: f1 * (a + b) * (a + b) };
    },

    /**
     * a³ − b³ as blocks (0 < b < a, c = a − b): the cube a³ with the corner b³ cut out (top right corner: x ≥ c, y ≤ b, z ≥ c;
     * not the front corner, which in isometric view lands on the centre and reads like a bump) is three slabs, each with one edge c:
     *   slab-a2 = a × a × c (bottom), slab-ab = c × a × b, slab-b2 = b × c × b.
     * apart = the same slabs pulled apart by g; flat = the slabs laid down with edge c upright, side by side (tops a², ab, b²).
     */
    diffParts: function (a, b, g) {
      g = g == null ? 0.6 : g;
      var c = a - b;
      var slabs = [
        { k: 'slab-a2', x: 0, y: 0, z: 0, w: a, d: a, h: c },
        { k: 'slab-ab', x: 0, y: 0, z: c, w: c, d: a, h: b },
        { k: 'slab-b2', x: c, y: b, z: c, w: b, d: c, h: b }
      ];
      var cut = { cut: true, x: c, y: 0, z: c, w: b, d: b, h: b };
      var apart = [slabs[0], shift([slabs[1]], 0, 0, g)[0], shift([slabs[2]], g, 0, g)[0]];
      var flat = [
        { k: 'slab-a2', x: 0, y: 0, z: 0, w: a, d: a, h: c },
        { k: 'slab-ab', x: a + g, y: 0, z: 0, w: b, d: a, h: c },
        { k: 'slab-b2', x: a + b + 2 * g, y: 0, z: 0, w: b, d: b, h: c }
      ];
      var vols = slabs.map(function (s) { return s.w * s.d * s.h; });
      return { a: a, b: b, c: c, slabs: slabs, cut: cut, apart: apart, flat: flat, vols: vols,
        sum: vols[0] + vols[1] + vols[2], left: a * a * a - b * b * b, factors: [c, a * a + a * b + b * b] };
    },

    /** a³ + b³ inside the cube (a + b)³: only the blocks a³ and b³, and the dashed outline of the whole cube. */
    sumParts: function (a, b) {
      var cp = model.cubeParts(a, b), s = a + b;
      var keep = cp.pieces.filter(function (p) { return p.k === 'a3' || p.k === 'b3'; });
      var gone = cp.pieces.filter(function (p) { return p.k === 'a2b' || p.k === 'ab2'; });
      return { keep: keep, gone: gone, outline: { ghost: true, x: 0, y: 0, z: 0, w: s, d: s, h: s },
        removed: gone.reduce(function (t, p) { return t + p.vol; }, 0), left: a * a * a + b * b * b, total: cp.total };
    },

    /** n³ split around the nearest multiple of 10: n = base + d, n³ = base³ + 3·base²·d + 3·base·d² + d³ (d may be negative). */
    mentalCube: function (n) {
      var base = Math.round(n / 10) * 10, d = n - base;
      var parts = [base * base * base, 3 * base * base * d, 3 * base * d * d, d * d * d];
      return { n: n, base: base, d: d, parts: parts, total: n * n * n, sum: parts[0] + parts[1] + parts[2] + parts[3] };
    },

    /** the a³ − b³ picture needs b < a */
    fitsB: function (a, b, mode) { return mode === 'diff' ? b < a : true; }
  };

  function cubeLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, el = KL.svg.el;
    var st = { mode: 'plus', a: 2, b: 1, step: 0, mental: 0 };
    var seenPlus = {}, seenMental = {}, doneTasks = {};
    KL.ui.addStyle('m8-cubes', '.m8c-lab .wk-seg button{min-height:46px;min-width:46px}.m8c-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}' +
      '.m8c-lab .wk-seg button:disabled{opacity:.3;cursor:not-allowed}.m8c-lab [hidden]{display:none}' +
      '.m8c-big{font-size:1.05rem}.m8c-lab .wk-readout{flex-direction:column;align-items:flex-start}.m8c-sw{border-left:8px solid transparent}');
    var wrap = h('div.m8c-lab');
    host.appendChild(wrap);
    function same(s) { return { vi: s, en: s }; }

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            disabled: o.off && o.off() ? true : null, onclick: function () { set(o.value); redrawAll(); } }, bi(o.label)));
        });
      }
      draw();
      var group = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      group.redraw = draw;
      return group;
    }

    var segs = [];
    segs.push(seg({ vi: 'Chọn hằng đẳng thức', en: 'Choose an identity' }, [
      { value: 'plus', label: same('(a + b)³') }, { value: 'diff', label: same('a³ − b³') },
      { value: 'sum', label: same('a³ + b³') }, { value: 'mental', label: { vi: 'Tính nhẩm', en: 'Mental maths' } }
    ], function () { return st.mode; }, function (v) {
      st.mode = v; st.step = 0;
      if (!model.fitsB(st.a, st.b, v)) { if (st.a < 2) st.a = 2; st.b = st.a - 1; }
    }, 'mode'));
    wrap.appendChild(h('div.wk-controls', null, [segs[0]]));

    var W = 400, H = 300, RECT = { x: 14, y: 14, w: W - 28, h: H - 28 };
    /* one scale u for all states of the current a, b; the picture is only as tall as the tallest state needs */
    function fit(states) {
      var u = model.fitU(states, RECT), tall = Math.max.apply(null, states.map(function (l) { var bx = bounds(l); return bx.maxY - bx.minY; }));
      var h = Math.max(150, Math.ceil(tall * u + 28));
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + h);
      return { u: u, rect: { x: RECT.x, y: 14, w: RECT.w, h: h - 28 } };
    }
    var svg = KL.svg.create(W, H, { alt: { vi: 'Khối lập phương vẽ phối cảnh, chia thành các khối màu có kích thước đúng tỉ lệ với a và b', en: 'A cube drawn in 3D, cut into coloured blocks whose sizes are in proportion to a and b' } });
    var layer = el('g');
    svg.appendChild(layer);
    wrap.appendChild(svg);

    var abRow = h('div.m8c-row');
    segs.push(seg(same('a ='), model.VALUES.map(function (n) { return { value: n, label: same(String(n)), off: function () { return st.mode === 'diff' && n < 2; } }; }),
      function () { return st.a; }, function (v) { st.a = v; st.step = 0; if (!model.fitsB(v, st.b, st.mode)) st.b = v - 1; }, 'a'));
    segs.push(seg(same('b ='), model.VALUES.map(function (n) { return { value: n, label: same(String(n)), off: function () { return !model.fitsB(st.a, n, st.mode); } }; }),
      function () { return st.b; }, function (v) { st.b = v; st.step = 0; }, 'b'));
    abRow.appendChild(segs[1]); abRow.appendChild(segs[2]);
    var splitBtn = h('button.wk-btn', { type: 'button', 'data-role': 'split', onclick: function () { st.step = (st.step + 1) % (st.mode === 'diff' ? 3 : 2); redrawAll(); } });
    abRow.appendChild(h('div.wk-group', null, [bi({ vi: 'Tách khối', en: 'Split the blocks' }, 'span', 'wk-label'), splitBtn]));
    wrap.appendChild(abRow);

    var mentalRow = h('div.m8c-row');
    segs.push(seg({ vi: 'Chọn phép tính', en: 'Choose a calculation' }, model.MENTAL.map(function (n, i) { return { value: i, label: same(n + '³') }; }),
      function () { return st.mental; }, function (v) { st.mental = v; }, 'mental'));
    mentalRow.appendChild(segs[3]);
    wrap.appendChild(mentalRow);

    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function values(list) {
      KL.ui.clear(out);
      list.forEach(function (v) {
        var n = bi(v.text || v, 'span', 'wk-value m8c-big' + (v.color ? ' m8c-sw' : ''));
        if (v.color) n.style.borderLeftColor = v.color;
        out.appendChild(n);
      });
    }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }
    function btn(label) { KL.ui.clear(splitBtn).appendChild(bi(label)); }
    function label(P, p, s, color, size) {
      var q = P(p[0], p[1], p[2]);
      return '<text x="' + q[0] + '" y="' + r1(q[1] + (size || 18) * 0.35) + '" text-anchor="middle" font-size="' + (size || 18) + '" font-weight="800" fill="' + color +
        '" stroke="#fff" stroke-width="4" paint-order="stroke">' + s + '</text>';
    }
    /* labels on the top face of each block, only where the whole label fits inside the face (the colour key under the picture names every block) */
    function fitsTop(p, name, u) {
      var hx = name.length * 0.55 * 18 / 2 / C, hy = 0.36 * 18 * 2;   // half width and half height of the label, turned into the slanted axes
      return (hx + hy) / 2 <= Math.min(p.w, p.d) * u / 2;
    }
    function topLabels(sc, list, names) {
      return list.map(function (p) {
        if (!names[p.k] || !fitsTop(p, names[p.k], sc.u)) return '';
        return label(sc.P, [p.x + p.w / 2, p.y + p.d / 2, p.z + p.h], names[p.k], (PAL[p.k] || PAL.whole).edge, 18);
      }).join('');
    }
    var NAMES = { a3: 'a³', a2b: 'a²b', ab2: 'ab²', b3: 'b³', 'slab-a2': 'a²', 'slab-ab': 'ab', 'slab-b2': 'b²' };

    function drawPlus() {
      var a = st.a, b = st.b, cp = model.cubeParts(a, b), F = fmt, unitGrid = a + b <= 6;
      var together = cp.pieces.map(function (p) { var c = shift([p], 0, 0, 0)[0]; c.grid = unitGrid; return c; });
      var apart = model.layersApart(a, b, 0.6).map(function (p) { p.grid = unitGrid; return p; });
      var ft = fit([together, apart]);
      var list = st.step ? apart : together, sc = scene(list, ft.rect, { u: ft.u });
      layer.innerHTML = sc.svg + (st.step ? topLabels(sc, list, NAMES) : '');
      btn(st.step ? { vi: 'Ghép lại', en: 'Put it back' } : { vi: 'Tách', en: 'Split' });
      values([
        { text: { vi: '1 khối a³ = ' + F(cp.a3), en: '1 block a³ = ' + F(cp.a3) }, color: INK.a3 },
        { text: { vi: '3 khối a²b = 3 · ' + F(cp.a2b) + ' = ' + F(3 * cp.a2b), en: '3 blocks a²b = 3 · ' + F(cp.a2b) + ' = ' + F(3 * cp.a2b) }, color: INK.a2b },
        { text: { vi: '3 khối ab² = 3 · ' + F(cp.ab2) + ' = ' + F(3 * cp.ab2), en: '3 blocks ab² = 3 · ' + F(cp.ab2) + ' = ' + F(3 * cp.ab2) }, color: INK.ab2 },
        { text: { vi: '1 khối b³ = ' + F(cp.b3), en: '1 block b³ = ' + F(cp.b3) }, color: INK.b3 },
        same(F(cp.a3) + ' + ' + F(3 * cp.a2b) + ' + ' + F(3 * cp.ab2) + ' + ' + F(cp.b3) + ' = ' + F(cp.sum) + ' = ' + (a + b) + '³'),
        same('a³ + b³ = ' + F(cp.a3) + ' + ' + F(cp.b3) + ' = ' + F(cp.a3 + cp.b3) + ' ≠ ' + F(cp.total))
      ]);
      say(st.step
        ? { vi: 'Lớp trên dày ' + a + ', lớp dưới dày ' + b + '. Có 8 khối: 1 khối a³, 3 khối a²b, 3 khối ab², 1 khối b³, tổng ' + F(cp.sum) + ' khối nhỏ.',
          en: 'The top layer is ' + a + ' thick, the bottom layer ' + b + ' thick. There are 8 blocks: 1 a³, 3 a²b, 3 ab², 1 b³, ' + F(cp.sum) + ' small cubes in all.' }
        : { vi: 'Khối lập phương cạnh ' + (a + b) + ' có ' + F(cp.total) + ' khối nhỏ. Bấm Tách để xem nó gồm những khối nào.',
          en: 'The cube of side ' + (a + b) + ' has ' + F(cp.total) + ' small cubes. Press Split to see which blocks make it up.' });
      if (st.step) { seenPlus[a + ',' + b] = true; if (Object.keys(seenPlus).length >= 2 && !doneTasks['plus-split']) { doneTasks['plus-split'] = true; ctx.done('plus-split'); } }
    }

    function drawDiff() {
      var a = st.a, b = st.b, dp = model.diffParts(a, b, 0.6), F = fmt, unitGrid = a <= 6;
      function grid(l) { return l.map(function (p) { var c = shift([p], 0, 0, 0)[0]; c.grid = unitGrid; return c; }); }
      var states = [grid(dp.slabs).map(function (p) { p.k = 'whole'; p.thin = true; return p; }).concat([dp.cut]), grid(dp.apart), grid(dp.flat)];
      var ft = fit(states);
      var list = states[st.step], sc = scene(list, ft.rect, { u: ft.u });
      /* step 1 has no labels: the upper slabs hang over the top of the a² slab, so its label would land on another slab */
      layer.innerHTML = sc.svg + (st.step === 2 ? topLabels(sc, list, NAMES) : '');
      btn([{ vi: 'Tách', en: 'Split' }, { vi: 'Đặt nằm', en: 'Lay them flat' }, { vi: 'Ghép lại', en: 'Put it back' }][st.step]);
      values(st.step === 0 ? [
        same('a³ − b³ = ' + F(a * a * a) + ' − ' + F(b * b * b) + ' = ' + F(dp.left))
      ] : [
        { text: same((a - b) + ' · ' + F(a * a) + ' = ' + F(dp.vols[0])), color: PAL['slab-a2'].edge },
        { text: same((a - b) + ' · ' + F(a * b) + ' = ' + F(dp.vols[1])), color: PAL['slab-ab'].edge },
        { text: same((a - b) + ' · ' + F(b * b) + ' = ' + F(dp.vols[2])), color: PAL['slab-b2'].edge },
        same('(a − b)(a² + ab + b²) = ' + (a - b) + ' · ' + F(dp.factors[1]) + ' = ' + F(dp.sum)),
        same('a³ − b³ = ' + F(a * a * a) + ' − ' + F(b * b * b) + ' = ' + F(dp.left))
      ]);
      say([
        { vi: 'Khối lập phương cạnh ' + a + ' bị cắt mất góc cạnh ' + b + '. Còn lại ' + F(dp.left) + ' khối nhỏ. Bấm Tách.', en: 'A corner cube of side ' + b + ' was cut from the cube of side ' + a + '. ' + F(dp.left) + ' small cubes are left. Press Split.' },
        { vi: 'Phần còn lại tách được thành 3 tấm. Tấm nào cũng có một cạnh dài a − b = ' + (a - b) + '.', en: 'What is left splits into 3 slabs. Each slab has one edge a − b = ' + (a - b) + '.' },
        { vi: 'Đặt 3 tấm nằm xuống, cùng cao a − b = ' + (a - b) + '. Mặt trên là a², ab, b², nên a³ − b³ = (a − b)(a² + ab + b²).', en: 'Lay the 3 slabs flat, all ' + (a - b) + ' high. Their tops are a², ab, b², so a³ − b³ = (a − b)(a² + ab + b²).' }
      ][st.step]);
      if (st.step === 2 && !doneTasks['diff-slabs']) { doneTasks['diff-slabs'] = true; ctx.done('diff-slabs'); }
    }

    function drawSum() {
      var a = st.a, b = st.b, sp = model.sumParts(a, b), cs = model.checkSum(a, b), F = fmt;
      var full = model.cubeParts(a, b).pieces, keep = sp.keep.concat([sp.outline]);
      var ft = fit([full]), list = st.step ? keep : full, sc = scene(list, ft.rect, { u: ft.u });
      layer.innerHTML = sc.svg + (st.step ? topLabels(sc, sp.keep, NAMES) : '');
      btn(st.step ? { vi: 'Ghép lại', en: 'Put them back' } : { vi: 'Bỏ 6 khối giữa', en: 'Take out the 6 middle blocks' });
      values([
        same('(a + b)³ − 3a²b − 3ab² = ' + F(sp.total) + ' − ' + F(sp.removed) + ' = ' + F(cs.left)),
        same('a³ + b³ = ' + F(a * a * a) + ' + ' + F(b * b * b) + ' = ' + F(cs.left)),
        same('(a + b)(a² − ab + b²) = ' + (a + b) + ' · ' + F(cs.factors[1]) + ' = ' + F(cs.right))
      ]);
      say(st.step
        ? { vi: 'Bỏ 6 khối a²b và ab² (' + F(sp.removed) + ' khối nhỏ), chỉ còn a³ và b³ ở hai góc đối nhau: ' + F(cs.left) + ' khối nhỏ.', en: 'Take out the 6 blocks a²b and ab² (' + F(sp.removed) + ' small cubes); only a³ and b³ are left, in opposite corners: ' + F(cs.left) + ' small cubes.' }
        : { vi: 'a³ và b³ nằm ở hai góc đối nhau của khối cạnh ' + (a + b) + '. Bấm nút để bỏ 6 khối còn lại.', en: 'a³ and b³ sit in opposite corners of the cube of side ' + (a + b) + '. Press the button to take out the other 6 blocks.' });
      if (st.step && !doneTasks['sum-remove']) { doneTasks['sum-remove'] = true; ctx.done('sum-remove'); }
    }

    function drawMental() {
      var n = model.MENTAL[st.mental], r = model.mentalCube(n), F = fmt, d = Math.abs(r.d), plus = r.d > 0, op = plus ? ' + ' : ' − ';
      layer.innerHTML = '';
      values([
        same(n + ' = ' + r.base + op + d),
        same(n + '³ = ' + r.base + '³' + op + '3 · ' + r.base + '² · ' + d + ' + 3 · ' + r.base + ' · ' + d + '²' + op + d + '³'),
        same('= ' + F(r.parts[0]) + op + F(Math.abs(r.parts[1])) + ' + ' + F(r.parts[2]) + op + F(Math.abs(r.parts[3])) + ' = ' + F(r.total))
      ]);
      say(plus
        ? { vi: n + ' hơn ' + r.base + ' là ' + d + ', nên dùng (a + b)³ với a = ' + r.base + ', b = ' + d + '. Bốn số hạng đều cộng.', en: n + ' is ' + d + ' more than ' + r.base + ', so use (a + b)³ with a = ' + r.base + ', b = ' + d + '. All four terms are added.' }
        : { vi: n + ' kém ' + r.base + ' là ' + d + ', nên dùng (a − b)³ với a = ' + r.base + ', b = ' + d + '. Dấu đổi lần lượt: cộng, trừ, cộng, trừ.', en: n + ' is ' + d + ' less than ' + r.base + ', so use (a − b)³ with a = ' + r.base + ', b = ' + d + '. The signs go plus, minus, plus, minus.' });
      seenMental[n] = true;
      var keys = Object.keys(seenMental);
      if (keys.length >= 2 && keys.some(function (k) { return model.mentalCube(+k).d < 0; }) && !doneTasks.mental) { doneTasks.mental = true; ctx.done('mental'); }
    }

    function redrawAll() {
      segs.forEach(function (g) { g.redraw(); });
      var mental = st.mode === 'mental';
      svg.style.display = mental ? 'none' : '';
      abRow.hidden = mental; mentalRow.hidden = !mental;
      if (st.mode === 'plus') drawPlus();
      else if (st.mode === 'diff') drawDiff();
      else if (st.mode === 'sum') drawSum();
      else drawMental();
    }
    redrawAll();
    return { destroy: function () {} };
  }
  cubeLab.model = model;

  KL.registerWidget('m8-cubes/cube-lab', cubeLab);
})(typeof window !== 'undefined' ? window : globalThis);
