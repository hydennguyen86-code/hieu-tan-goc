/* m9-cube-roots widgets: "cube-builder" (xếp khối lập phương & tìm căn bậc ba).
 *   - Mode 1 (build): pick edge n (1..5), draws an isometric n×n×n cube divided into unit cubes,
 *     counts total unit cubes n³, and verifies ∛(n³) = n.
 *   - Mode 2 (find): pick a volume/number a (including negatives and non-perfect cubes) to test
 *     isPerfectCube(a) and compute exact or approximate ∛a.
 * Pure model: KL.widgets['m9-cube-roots/cube-builder'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  function cube(n) {
    if (typeof n !== 'number' || !isFinite(n)) return null;
    return n * n * n;
  }

  function icbrt(n) {
    if (typeof n !== 'number' || !isFinite(n) || Math.floor(n) !== n) return null;
    var r = Math.round(Math.cbrt(n));
    if (r * r * r === n) return r;
    if ((r - 1) * (r - 1) * (r - 1) === n) return r - 1;
    if ((r + 1) * (r + 1) * (r + 1) === n) return r + 1;
    return null;
  }

  function isPerfectCube(n) {
    return icbrt(n) !== null;
  }

  function cbrt(x) {
    if (typeof x !== 'number' || !isFinite(x)) return null;
    var exact = icbrt(x);
    if (exact !== null) return exact;
    return Math.cbrt(x);
  }

  function check(a) {
    if (typeof a !== 'number' || !isFinite(a)) return null;
    var r = cbrt(a);
    var exact = isPerfectCube(a);
    return {
      a: a,
      root: r,
      exact: exact,
      approx: exact ? r : Math.round(r * 100) / 100,
      reconstructed: r * r * r,
      ok: Math.abs(r * r * r - a) < 1e-6 * Math.max(1, Math.abs(a))
    };
  }

  function fmt(x, places, sep) {
    if (x === null || x === undefined || !isFinite(x)) return '?';
    var neg = x < 0, v = Math.abs(x);
    if (Math.abs(v - Math.round(v)) < 1e-9) return (neg && Math.round(v) !== 0 ? MINUS : '') + String(Math.round(v));
    var s = places == null ? String(Math.round(v * 100) / 100) : v.toFixed(places);
    return (neg && Number(s) !== 0 ? MINUS : '') + s.replace('.', sep);
  }
  function formatVi(x, places) { return fmt(x, places, ','); }
  function formatEn(x, places) { return fmt(x, places, '.'); }

  var model = {
    EDGES: [1, 2, 3, 4, 5],
    NUMBERS: [-64, -27, -8, 0, 8, 20, 27, 64, 100, 125],
    cube: cube,
    icbrt: icbrt,
    isPerfectCube: isPerfectCube,
    cbrt: cbrt,
    check: check,
    formatVi: formatVi,
    formatEn: formatEn
  };

  function cubeBuilder(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9';
    var st = { mode: 'build', n: 3, a: 27 };

    KL.ui.addStyle('m9-cube-roots', '.m9cr-lab .wk-seg button{min-height:44px;min-width:42px}.m9cr-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.m9cr-lab [hidden]{display:none}.m9cr-lab .wk-readout{flex-direction:column;align-items:flex-start}.m9cr-big{font-size:1.05rem}');
    var wrap = h('div.m9cr-lab');
    host.appendChild(wrap);
    function same(s) { return { vi: s, en: s }; }
    function snum(v) { return v < 0 ? MINUS + Math.abs(v) : String(v); }

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); redraw(); } }, bi(o.label)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }

    var modeSeg = seg({ vi: 'Chế độ', en: 'Mode' }, [
      { value: 'build', label: { vi: 'Xếp khối lập phương', en: 'Build a cube' } },
      { value: 'find', label: { vi: 'Thể tích → Cạnh (∛a)', en: 'Volume → Edge (∛a)' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; }, 'mode');
    wrap.appendChild(h('div.wk-controls', null, [modeSeg]));

    var svg = S.create(340, 230, { alt: { vi: 'Khối lập phương n × n × n và giá trị căn bậc ba', en: 'An n × n × n cube and its cube root' }, maxWidth: 460 });
    wrap.appendChild(svg);

    var segEdge = seg({ vi: 'Cạnh n', en: 'Edge n' }, model.EDGES.map(function (n) { return { value: n, label: same(String(n)) }; }),
      function () { return st.n; }, function (v) { st.n = v; }, 'edge-pick');
    var segNum = seg({ vi: 'Số a', en: 'Number a' }, model.NUMBERS.map(function (v) { return { value: v, label: same(snum(v)) }; }),
      function () { return st.a; }, function (v) { st.a = v; }, 'num-pick');
    var rowBuild = h('div.m9cr-row', null, [segEdge]);
    var rowFind = h('div.m9cr-row', null, [segNum]);
    wrap.appendChild(rowBuild); wrap.appendChild(rowFind);

    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function text(x, y, s, fill, size, role) {
      svg.appendChild(el('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': size || 19, 'font-weight': 800, fill: fill || INK,
        stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null }));
    }
    function line(x1, y1, x2, y2, stroke, w) {
      svg.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke, 'stroke-width': w || 1.5 }));
    }

    /** Draw an isometric n×n×n cube centered around (cx, cy). */
    function drawIsoCube(n, cx, cy, sidePx) {
      var dx = sidePx * 0.866, dy = sidePx * 0.5;
      /* Vertices: top=(cx, cy-sidePx), leftTop=(cx-dx, cy-dy), rightTop=(cx+dx, cy-dy),
         center=(cx, cy), leftBot=(cx-dx, cy+dy), rightBot=(cx+dx, cy+dy), bottom=(cx, cy+sidePx) */
      var top = [cx, cy - sidePx], lt = [cx - dx, cy - dy], rt = [cx + dx, cy - dy],
          ctr = [cx, cy], lb = [cx - dx, cy + dy], rb = [cx + dx, cy + dy], bot = [cx, cy + sidePx];
      function poly(pts, fill, stroke) {
        svg.appendChild(el('polygon', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '),
          fill: fill, stroke: stroke, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }));
      }
      poly([top, rt, ctr, lt], '#ddd6fe', PURPLE);
      poly([lt, ctr, bot, lb], '#c4b5fd', PURPLE);
      poly([ctr, rt, rb, bot], '#a78bfa', PURPLE);
      /* Subdivide each face into n×n grid */
      for (var i = 1; i < n; i++) {
        var f = i / n;
        /* top face */
        line(lt[0] + (top[0] - lt[0]) * f, lt[1] + (top[1] - lt[1]) * f, ctr[0] + (rt[0] - ctr[0]) * f, ctr[1] + (rt[1] - ctr[1]) * f, PURPLE, 1.2);
        line(top[0] + (rt[0] - top[0]) * f, top[1] + (rt[1] - top[1]) * f, lt[0] + (ctr[0] - lt[0]) * f, lt[1] + (ctr[1] - lt[1]) * f, PURPLE, 1.2);
        /* left face */
        line(lt[0] + (ctr[0] - lt[0]) * f, lt[1] + (ctr[1] - lt[1]) * f, lb[0] + (bot[0] - lb[0]) * f, lb[1] + (bot[1] - lb[1]) * f, PURPLE, 1.2);
        line(lt[0], lt[1] + sidePx * f, ctr[0], ctr[1] + sidePx * f, PURPLE, 1.2);
        /* right face */
        line(ctr[0] + (rt[0] - ctr[0]) * f, ctr[1] + (rt[1] - ctr[1]) * f, bot[0] + (rb[0] - bot[0]) * f, bot[1] + (rb[1] - bot[1]) * f, PURPLE, 1.2);
        line(ctr[0], ctr[1] + sidePx * f, rt[0], rt[1] + sidePx * f, PURPLE, 1.2);
      }
    }

    function redraw() {
      [modeSeg, segEdge, segNum].forEach(function (g) { g.redraw(); });
      rowBuild.hidden = st.mode !== 'build';
      rowFind.hidden = st.mode !== 'find';
      S.clear(svg);

      if (st.mode === 'build') {
        var n = st.n, v = model.cube(n);
        var sidePx = 38 + n * 10;
        drawIsoCube(n, 118, 114, sidePx);
        text(256, 76, n + ' × ' + n + ' × ' + n, INK, 20);
        text(256, 116, 'V = ' + v, PURPLE, 24, 'vol-label');
        text(256, 160, '∛' + v + ' = ' + n, GREEN, 24, 'cbrt-label');

        KL.ui.clear(out);
        out.appendChild(bi({
          vi: 'Cạnh n = ' + n + '   →   Thể tích V = ' + n + '³ = ' + v + ' khối đơn vị   →   ∛' + v + ' = ' + n,
          en: 'Edge n = ' + n + '   →   Volume V = ' + n + '³ = ' + v + ' unit cubes   →   ∛' + v + ' = ' + n
        }, 'span', 'wk-value m9cr-big'));
        KL.ui.clear(msg);
        msg.appendChild(bi({
          vi: 'Mỗi tầng có ' + (n * n) + ' khối đơn vị, xếp ' + n + ' tầng được tất cả ' + v + ' khối. Vì thế cạnh khối lập phương là ∛' + v + ' = ' + n + '.',
          en: 'Each layer has ' + (n * n) + ' unit cubes, and ' + n + ' layers make ' + v + ' cubes in total. So the cube edge is ∛' + v + ' = ' + n + '.'
        }));

        if (n === 3) ctx.done('build-3');
        if (n !== 3) ctx.done('build-other');
      } else {
        var res = model.check(st.a);
        var aStr = snum(st.a);
        var aPar = st.a < 0 ? '(' + aStr + ')' : aStr;
        var rVi = formatVi(res.approx, 2), rEn = formatEn(res.approx, 2);
        var col = res.exact ? GREEN : BLUE;
        svg.appendChild(el('rect', { x: 24, y: 26, width: 292, height: 176, rx: 16, fill: res.exact ? '#f0fdf4' : '#eff6ff', stroke: col, 'stroke-width': 3 }));
        text(170, 74, 'a = ' + aStr, INK, 24);
        text(170, 124, '∛' + aPar + (res.exact ? ' = ' + snum(res.root) : ' ≈ ' + rEn), col, 26, 'find-res');
        var rPar = res.root < 0 ? '(' + snum(res.root) + ')' : snum(res.root);
        text(170, 172, res.exact ? rPar + '³ = ' + aStr : 'x³ = ' + aStr, MUTED, 20);

        KL.ui.clear(out);
        out.appendChild(bi({
          vi: '∛' + aPar + (res.exact ? ' = ' + snum(res.root) + ' (lập phương đúng)' : ' ≈ ' + rVi + ' (không phải lập phương đúng)'),
          en: '∛' + aPar + (res.exact ? ' = ' + snum(res.root) + ' (perfect cube)' : ' ≈ ' + rEn + ' (not a perfect cube)')
        }, 'span', 'wk-value m9cr-big'));
        KL.ui.clear(msg);
        if (st.a < 0) {
          msg.appendChild(bi({
            vi: 'Khác với căn bậc hai, số âm vẫn có duy nhất một căn bậc ba âm vì (' + snum(res.root) + ')³ = ' + aStr + '!',
            en: 'Unlike square roots, every negative number has a unique negative cube root because (' + snum(res.root) + ')³ = ' + aStr + '!'
          }));
          ctx.done('find-neg');
        } else if (!res.exact) {
          msg.appendChild(bi({
            vi: aStr + ' không phải lập phương của số nguyên nào nên ∛' + aStr + ' ≈ ' + rVi + ' là số vô tỉ (làm tròn 2 chữ số thập phân).',
            en: aStr + ' is not the cube of any integer, so ∛' + aStr + ' ≈ ' + rEn + ' is irrational (rounded to 2 decimal places).'
          }));
          ctx.done('find-noncube');
        } else {
          msg.appendChild(bi({
            vi: aStr + ' là lập phương đúng của ' + snum(res.root) + '. Hãy thử chọn số âm (như −8, −27) hoặc số không phải lập phương (như 20, 100)!',
            en: aStr + ' is the exact cube of ' + snum(res.root) + '. Try a negative number (like −8, −27) or a non-cube (like 20, 100)!'
          }));
        }
      }
    }

    redraw();
    return { destroy: function () {} };
  }

  cubeBuilder.model = model;
  KL.registerWidget('m9-cube-roots/cube-builder', cubeBuilder);
})(typeof window !== 'undefined' ? window : globalThis);
