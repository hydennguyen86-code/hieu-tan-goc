/* [Sonnet-A] m7-parallel widgets.
 *
 * "m7-parallel/transversal": lines a and b cut by a transversal c at P (on a) and Q (on b).
 *   - the eight angles are numbered 1..4 at P and 5..8 at Q, counter-clockwise from the upper right
 *     (1 = upper right, 2 = upper left, 3 = lower left, 4 = lower right);
 *   - SLIDE: a copy of the cluster of angles at P slides down c to Q; it fits exactly only when a // b;
 *   - highlight pairs (so le trong = Z shape, dong vi = F shape, trong cung phia = C shape);
 *   - turn / flip the whole figure: the Z and F shapes are still there;
 *   - turn b: see the difference of angles equal the tilt, and where a and b meet (zoom out).
 * Pure model (no DOM) is exposed as KL.widgets['m7-parallel/transversal'].model for unit tests.
 *
 * Maths: a is horizontal; c points at gamma degrees (40..140); b is a turned by `tilt` degrees (-30..30; 0 means a // b).
 * Angles at P: [g, 180-g, g, 180-g].  Angles at Q: u = g - tilt, then [u, 180-u, u, 180-u].
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var RAD = Math.PI / 180;

  var model = {
    GAMMA_MIN: 40, GAMMA_MAX: 140, TILT_MIN: -30, TILT_MAX: 30, GAP: 180, CX: 240, CY: 220,
    /** Angle numbers: 1..4 at P (on a), 5..8 at Q (on b). */
    PAIRS: { alt: [[3, 5], [4, 6]], corr: [[1, 5], [2, 6], [3, 7], [4, 8]], coint: [[3, 6], [4, 5]] },
    SHAPE: { alt: 'Z', corr: 'F', coint: 'C' },
    clampGamma: function (g) { return Math.max(model.GAMMA_MIN, Math.min(model.GAMMA_MAX, Math.round(g))); },
    clampTilt: function (t) { return Math.max(model.TILT_MIN, Math.min(model.TILT_MAX, Math.round(t))); },
    isParallel: function (tilt) { return tilt === 0; },
    /** The eight angles as an array of 8 numbers (index 0 = angle 1). */
    angles: function (gamma, tilt) {
      var u = gamma - tilt;
      return [gamma, 180 - gamma, gamma, 180 - gamma, u, 180 - u, u, 180 - u];
    },
    /** Sector of angle k (1..4 = position at one vertex) given the direction rho of the right-hand ray of the line there. */
    region: function (k, gamma, rho) {
      var u = gamma - rho;
      return [{ start: rho, size: u }, { start: gamma, size: 180 - u }, { start: rho + 180, size: u }, { start: gamma + 180, size: 180 - u }][k - 1];
    },
    /** Values for every pair of a type: { pair, values:[x,y], delta: y-x, sum, equal, supplementary }. */
    pairValues: function (gamma, tilt, type) {
      var a = model.angles(gamma, tilt);
      return model.PAIRS[type].map(function (p) {
        var x = a[p[0] - 1], y = a[p[1] - 1];
        return { pair: p, values: [x, y], delta: y - x, sum: x + y, equal: x === y, supplementary: x + y === 180 };
      });
    },
    /** Points P and Q in figure units (y down). */
    layout: function (gamma, tilt) {
      var half = model.GAP / 2, off = half / Math.tan(gamma * RAD);
      return { P: { x: model.CX + off, y: model.CY - half }, Q: { x: model.CX - off, y: model.CY + half }, tilt: tilt, gamma: gamma };
    },
    /** Where the two lines a and b meet (figure units), or null when parallel. */
    intersection: function (gamma, tilt) {
      if (tilt === 0) return null;
      var L = model.layout(gamma, tilt);
      return { x: L.Q.x + model.GAP / Math.tan(tilt * RAD), y: L.P.y };
    },
    /** How many times the gap between the lines the meeting point lies from Q (along a), or Infinity. */
    farRatio: function (tilt) { return tilt === 0 ? Infinity : Math.abs(1 / Math.tan(tilt * RAD)); },
    /** Point of the slide: t = 0 at P, 1 at Q. */
    slidePoint: function (gamma, tilt, t) {
      var L = model.layout(gamma, tilt);
      return { x: L.P.x + (L.Q.x - L.P.x) * t, y: L.P.y + (L.Q.y - L.P.y) * t };
    },
    /** When the cluster has slid to Q: the angle between its horizontal ray and the right ray of b (0 means it fits). */
    mismatch: function (tilt) { return Math.abs(tilt); },
    /** Tilt of b from the direction d (degrees, maths convention) of a ray from Q: folded into -90..90, then clamped. */
    tiltFromDir: function (d) {
      d = ((d % 180) + 180) % 180;
      if (d > 90) d -= 180;
      return model.clampTilt(d);
    }
  };

  function transversal(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 480, H = 440, CX = model.CX, CY = model.CY;
    var PCOL = [C.blue, C.orange, C.teal, C.purple];
    var st = { gamma: 60, tilt: 15, slide: 0, which: 1, pair: 'none', rot: 0, flip: false, far: false };
    var seenUnequalAlt = false, turned = false;
    KL.ui.addStyle('m7-parallel', '.mp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.6rem 1rem;margin-top:.6rem}' +
      '.mp-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.5rem}.mp-chips .wk-value{font-size:.82rem;padding:.2rem .55rem}' +
      '.mp-status{margin-top:.5rem;padding:.45rem .8rem;border-radius:12px;background:var(--soft);font-weight:800;font-size:.9rem}');

    var svg = S.create(W, H, { maxWidth: 560, alt: { vi: 'Hai đường thẳng a và b bị đường thẳng c cắt, tạo tám góc; có thể trượt cụm góc, xoay hình và xoay b', en: 'Lines a and b cut by line c making eight angles; you can slide a cluster of angles, turn the figure and turn b' } });
    var gBase = el('g'), gSect = el('g'), gShape = el('g'), gLines = el('g'), gGhost = el('g'), gText = el('g');
    [gBase, gSect, gShape, gLines, gGhost, gText].forEach(function (n) { svg.appendChild(n); });
    var gHandle = el('circle', { r: 15, fill: '#fff', stroke: C.purple, 'stroke-width': 4, 'data-role': 'ghost-handle', 'aria-label': 'Kéo để trượt cụm góc / Drag to slide the angle cluster' });
    var bHandle = el('circle', { r: 14, fill: '#fff', stroke: C.ink, 'stroke-width': 4, 'data-role': 'b-handle', 'aria-label': 'Kéo để xoay b / Drag to turn b' });
    svg.appendChild(gHandle); svg.appendChild(bHandle);

    function rng(role, min, max, val, label, fn) {
      var inp = h('input.wk-range', { type: 'range', min: min, max: max, step: 1, value: val, 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      inp.addEventListener('input', function () { fn(parseInt(inp.value, 10)); });
      return { box: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), inp]), input: inp };
    }
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': String(get()) === String(o.value) ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); render(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    var slideCtl = rng('slide', 0, 100, 0, { vi: 'Trượt cụm góc từ P xuống Q', en: 'Slide the angle cluster from P down to Q' }, function (v) { st.slide = v / 100; render(); });
    var tiltCtl = rng('tilt', model.TILT_MIN, model.TILT_MAX, st.tilt, { vi: 'Xoay đường b (0 = b // a)', en: 'Turn line b (0 = b // a)' }, function (v) { setTilt(v); });
    var gammaCtl = rng('gamma', model.GAMMA_MIN, model.GAMMA_MAX, st.gamma, { vi: 'Xoay đường c', en: 'Turn line c' }, function (v) { st.gamma = model.clampGamma(v); render(); });
    var rotBtn = h('button.wk-btn', { type: 'button', 'data-role': 'rot', onclick: function () { st.rot = (st.rot + 90) % 360; if (st.pair !== 'none') { turned = true; ctx.done('rotate'); } render(); } }, bi({ vi: 'Xoay hình 90°', en: 'Turn figure 90°' }));
    var flipBtn = h('button.wk-btn', { type: 'button', 'data-role': 'flip', onclick: function () { st.flip = !st.flip; if (st.pair !== 'none') { turned = true; ctx.done('rotate'); } render(); } }, bi({ vi: 'Lật hình', en: 'Flip figure' }));
    var chips = h('div.mp-chips', { 'data-role': 'chips' });
    var status = h('div.mp-status', { 'data-role': 'status', 'aria-live': 'polite' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    host.appendChild(svg);
    host.appendChild(h('div.mp-grid', null, [slideCtl.box, tiltCtl.box, gammaCtl.box]));
    host.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Góc nào trượt?', en: 'Which angle slides?' }, [1, 2, 3, 4].map(function (k) { return { value: k, label: '∠' + k }; }), function () { return st.which; }, function (v) { st.which = +v; }, 'which'),
      seg({ vi: 'Tô cặp góc', en: 'Colour a type of pair' }, [
        { value: 'none', label: { vi: 'Không', en: 'None' } }, { value: 'alt', label: { vi: 'So le trong (Z)', en: 'Alternate interior (Z)' } },
        { value: 'corr', label: { vi: 'Đồng vị (F)', en: 'Corresponding (F)' } }, { value: 'coint', label: { vi: 'Trong cùng phía (C)', en: 'Co-interior (C)' } }],
        function () { return st.pair; }, function (v) { st.pair = v; }, 'pair'),
      seg({ vi: 'Nhìn', en: 'View' }, [{ value: 'near', label: { vi: 'Gần', en: 'Near' } }, { value: 'far', label: { vi: 'Thu xa', en: 'Zoom out' } }],
        function () { return st.far ? 'far' : 'near'; }, function (v) { st.far = v === 'far'; }, 'zoom'),
      h('div.wk-group', null, [bi({ vi: 'Biến đổi hình', en: 'Move the figure' }, 'span', 'wk-label'), h('div.wk-seg', null, [rotBtn, flipBtn])])
    ]));
    host.appendChild(chips); host.appendChild(status); host.appendChild(msg);

    // ----- view transform -----
    function dirT(d) { return st.flip ? 180 - (d - st.rot) : d - st.rot; }
    function sc() { return st.far ? 0.15 : 1; }
    function T(p) {
      var dx = p.x - CX, dy = p.y - CY, x, y;
      switch (st.rot) { case 90: x = -dy; y = dx; break; case 180: x = -dx; y = -dy; break; case 270: x = dy; y = -dx; break; default: x = dx; y = dy; }
      if (st.flip) x = -x;
      return { x: CX + x * sc(), y: CY + y * sc() };
    }
    function polarV(v, r, deg) { var a = deg * RAD; return { x: v.x + r * Math.cos(a), y: v.y - r * Math.sin(a) }; }
    function f(n) { return Math.round(n * 10) / 10; }
    function sectorD(v, r, start, size) {
      // start/size are in figure directions; map to view directions (a flip reverses the sweep)
      var s0 = st.flip ? dirT(start + size) : dirT(start), p0 = polarV(v, r, s0), p1 = polarV(v, r, s0 + size);
      return 'M' + f(v.x) + ',' + f(v.y) + ' L' + f(p0.x) + ',' + f(p0.y) + ' A' + r + ',' + r + ' 0 ' + (size > 180 ? 1 : 0) + ' 0 ' + f(p1.x) + ',' + f(p1.y) + ' Z';
    }
    function lineThrough(v, d, color, w, dash) {
      var a = dirT(d) * RAD, L = 900;
      return el('line', { x1: f(v.x - L * Math.cos(a)), y1: f(v.y + L * Math.sin(a)), x2: f(v.x + L * Math.cos(a)), y2: f(v.y - L * Math.sin(a)), stroke: color, 'stroke-width': w || 4, 'stroke-linecap': 'round', 'stroke-dasharray': dash || null });
    }
    function rayOf(v, d, len, color, w) {
      var e = polarV(v, len, dirT(d));
      return el('line', { x1: f(v.x), y1: f(v.y), x2: f(e.x), y2: f(e.y), stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' });
    }
    function txt(x, y, s, fill, size, anchor, role) {
      return el('text', { x: f(x), y: f(y), 'text-anchor': anchor || 'middle', 'font-size': size || 17, 'font-weight': 800, fill: fill || C.ink, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null });
    }
    function setTilt(v) {
      st.tilt = model.clampTilt(v); tiltCtl.input.value = st.tilt;
      render();
    }

    // ----- render -----
    function render() {
      var L = model.layout(st.gamma, st.tilt), a = model.angles(st.gamma, st.tilt);
      var P = T(L.P), Q = T(L.Q), near = !st.far;
      [gBase, gSect, gShape, gLines, gGhost, gText].forEach(S.clear);
      var rhoP = 0, rhoQ = st.tilt;
      // pair colours
      var colorOf = {};
      if (st.pair !== 'none') model.PAIRS[st.pair].forEach(function (p, i) { colorOf[p[0]] = PCOL[i]; colorOf[p[1]] = PCOL[i]; });
      // sectors
      if (near) for (var k = 1; k <= 8; k++) {
        var vtx = k <= 4 ? P : Q, kk = ((k - 1) % 4) + 1, rg = model.region(kk, st.gamma, k <= 4 ? rhoP : rhoQ), col = colorOf[k];
        gSect.appendChild(el('path', { d: sectorD(vtx, col ? 50 : 38, rg.start, rg.size), fill: col || '#94a3b8', 'fill-opacity': col ? 0.34 : 0.14, stroke: col || '#94a3b8', 'stroke-width': col ? 2.5 : 1.5, 'data-sector': k }));
        var mid = rg.start + rg.size / 2, lp = polarV(vtx, col ? 70 : 60, dirT(mid));
        gText.appendChild(txt(lp.x, lp.y + 6, String(k), col || C.muted, 21, 'middle', 'num-' + k));
      }
      // Z / F / C emphasis for the first pair of the chosen type
      if (st.pair !== 'none' && near) {
        var pr = model.PAIRS[st.pair][0], col0 = PCOL[0];
        gShape.appendChild(el('line', { x1: f(P.x), y1: f(P.y), x2: f(Q.x), y2: f(Q.y), stroke: col0, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-opacity': 0.45 }));
        [[pr[0], P, rhoP], [pr[1], Q, rhoQ]].forEach(function (x) {
          var kk2 = ((x[0] - 1) % 4) + 1, rg2 = model.region(kk2, st.gamma, x[2]);
          gShape.appendChild(rayOf(x[1], rg2.start, 105, col0, 9));
          gShape.appendChild(rayOf(x[1], rg2.start + rg2.size, 105, col0, 9));
        });
        Array.prototype.forEach.call(gShape.querySelectorAll('line'), function (n) { n.setAttribute('stroke-opacity', 0.45); });
      }
      // lines a, b, c
      gLines.appendChild(lineThrough(P, 0, C.ink, 4));
      gLines.appendChild(lineThrough(Q, st.tilt, C.ink, 4));
      gLines.appendChild(lineThrough(P, st.gamma, C.green, 4));
      var al = T({ x: 36, y: L.P.y - 12 });
      var af = polarV(polarV(P, 150, dirT(0) + 180), 18, dirT(0) + 90);   // far view: out along a, away from the crowded crossing
      gLines.appendChild(txt(near ? al.x : af.x, near ? al.y : af.y + 7, 'a', C.ink, 22));
      var bl = T({ x: L.Q.x + 200 * Math.cos(st.tilt * RAD) + 6, y: L.Q.y - 200 * Math.sin(st.tilt * RAD) - 14 });
      var bf = polarV(polarV(Q, 180, dirT(st.tilt)), 18, dirT(st.tilt) + 90);   // far view: near the end of b, beside the line
      gLines.appendChild(txt(near ? bl.x : bf.x, near ? bl.y : bf.y + 7, 'b', C.ink, 22));
      var cl = T({ x: L.P.x + 118 * Math.cos(st.gamma * RAD) + 10, y: L.P.y - 118 * Math.sin(st.gamma * RAD) });
      var cf = polarV(polarV(P, 150, dirT(st.gamma)), 18, dirT(st.gamma) - 90);
      gLines.appendChild(txt(near ? cl.x : cf.x, near ? cl.y : cf.y + 7, 'c', C.green, 22));
      [[P, 'P'], [Q, 'Q']].forEach(function (x) {
        gLines.appendChild(el('circle', { cx: f(x[0].x), cy: f(x[0].y), r: near ? 6 : 4, fill: C.ink }));
        var off = near ? 18 : 12;
        gLines.appendChild(txt(x[0].x + (st.flip ? -off : off) * 0.2, x[0].y + (x[1] === 'P' ? -off : off + 10), x[1], C.ink, 21));
      });
      // intersection of a and b
      var X = model.intersection(st.gamma, st.tilt);
      if (X) {
        var Xv = T(X);
        if (Xv.x > 6 && Xv.x < W - 6 && Xv.y > 6 && Xv.y < H - 6) {
          gLines.appendChild(el('circle', { cx: f(Xv.x), cy: f(Xv.y), r: 8, fill: C.red, stroke: '#fff', 'stroke-width': 2 }));
          var side = st.rot % 180 !== 0;   // turned figure: a and b run up and down, so write beside the point, not on the lines
          gText.appendChild(txt(side ? (Xv.x > W / 2 ? Xv.x - 16 : Xv.x + 16) : Xv.x, side ? Xv.y + 7 : Xv.y - 16, 'a ∩ b', C.red, 21, side ? (Xv.x > W / 2 ? 'end' : 'start') : 'middle', 'meet'));
        }
      }
      // ghost cluster sliding along c
      var gp = model.slidePoint(st.gamma, st.tilt, st.slide), G = T(gp);
      if (near) {
        var rgG = model.region(st.which, st.gamma, 0);
        gGhost.appendChild(el('path', { d: sectorD(G, 58, rgG.start, rgG.size), fill: C.purple, 'fill-opacity': 0.4, stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '7 5' }));
        gGhost.appendChild(lineThrough(G, 0, C.purple, 3, '8 6'));
        gGhost.appendChild(lineThrough(G, st.gamma, C.purple, 3, '8 6'));
        if (st.slide >= 0.98) {
          if (model.mismatch(st.tilt) === 0) {
            gText.appendChild(txt(Q.x, Q.y + 98, 'khít / fits', C.green, 21, 'middle', 'fit-label'));
          } else {
            var lo = Math.min(0, st.tilt), sz = Math.abs(st.tilt);
            gGhost.appendChild(el('path', { d: sectorD(Q, 96, lo, sz), fill: C.red, 'fill-opacity': 0.5, stroke: C.red, 'stroke-width': 2 }));
            var mp = polarV(Q, 124, dirT(lo + sz / 2));
            var gap = KL.svg.biText(f(mp.x), f(mp.y + 2), { vi: 'lệch ' + sz + '°', en: 'off by ' + sz + '°' }, { size: 21, fill: C.red, weight: 800 }); gap.setAttribute('data-role', 'gap-label'); gText.appendChild(gap);
          }
        }
      }
      gHandle.setAttribute('cx', f(G.x)); gHandle.setAttribute('cy', f(G.y)); gHandle.style.display = near ? '' : 'none';
      var bEnd = T({ x: L.Q.x + 170 * Math.cos(st.tilt * RAD), y: L.Q.y - 170 * Math.sin(st.tilt * RAD) });
      bHandle.setAttribute('cx', f(bEnd.x)); bHandle.setAttribute('cy', f(bEnd.y)); bHandle.style.display = near ? '' : 'none';
      sync(a, X);
    }

    // ----- text parts, tasks -----
    var lastMsg = '';
    function sync(a) {
      KL.ui.clear(chips);
      var colorIdx = {};
      if (st.pair !== 'none') model.PAIRS[st.pair].forEach(function (p, i) { colorIdx[p[0]] = i; colorIdx[p[1]] = i; });
      a.forEach(function (v, i) {
        var k = i + 1, ci = colorIdx[k];
        chips.appendChild(h('span.wk-value', { 'data-angle': k, style: ci != null ? 'border-left:6px solid ' + PCOL[ci] : 'border-left:6px solid transparent' }, '∠' + k + ' = ' + v + '°'));
      });
      var par = model.isParallel(st.tilt), ratio = model.farRatio(st.tilt);
      KL.ui.clear(status).appendChild(bi(par
        ? { vi: 'Hai đường thẳng a và b không bao giờ cắt nhau, tức là a // b.', en: 'Lines a and b NEVER meet: a is parallel to b.' }
        : { vi: 'a và b cắt nhau ở rất xa, cách chừng ' + Math.round(ratio) + ' lần khoảng cách vuông góc từ Q đến a. Hai đường lệch nhau ' + Math.abs(st.tilt) + '°.', en: 'a and b meet far away, about ' + Math.round(ratio) + ' times the perpendicular distance from Q to a; they differ by ' + Math.abs(st.tilt) + '°.' }));
      status.setAttribute('data-parallel', par ? '1' : '0');
      var key = st.pair + '|' + st.tilt + '|' + st.gamma + '|' + (st.slide >= 0.98 ? 1 : 0) + '|' + st.which;
      if (key !== lastMsg) {
        lastMsg = key;
        var m;
        if (st.pair !== 'none') {
          var pv = model.pairValues(st.gamma, st.tilt, st.pair), name = { alt: { vi: 'so le trong', en: 'alternate interior' }, corr: { vi: 'đồng vị', en: 'corresponding' }, coint: { vi: 'trong cùng phía', en: 'co-interior' } }[st.pair];
          var p0 = pv[0], txtV, txtE;
          if (st.pair === 'coint') { txtV = '∠' + p0.pair[0] + ' + ∠' + p0.pair[1] + ' = ' + p0.sum + '°' + (p0.supplementary ? ', hai góc bù nhau (tổng 180°).' : ', tổng không bằng 180°.'); txtE = '∠' + p0.pair[0] + ' + ∠' + p0.pair[1] + ' = ' + p0.sum + '°' + (p0.supplementary ? ': they add to 180°.' : ': not 180°.'); }
          else { txtV = '∠' + p0.pair[0] + ' = ' + p0.values[0] + '°, ∠' + p0.pair[1] + ' = ' + p0.values[1] + '°' + (p0.equal ? ', hai góc bằng nhau.' : ', hai góc lệch nhau ' + Math.abs(p0.delta) + '°.'); txtE = '∠' + p0.pair[0] + ' = ' + p0.values[0] + '°, ∠' + p0.pair[1] + ' = ' + p0.values[1] + '°' + (p0.equal ? ': EQUAL.' : ': differ by ' + Math.abs(p0.delta) + '°.'); }
          m = { vi: 'Cặp ' + name.vi + ' (chữ ' + model.SHAPE[st.pair] + '). ' + txtV, en: 'Pair type: ' + name.en + ' (' + model.SHAPE[st.pair] + ' shape): ' + txtE };
        } else if (st.slide >= 0.98) {
          m = st.tilt === 0
            ? { vi: 'Cụm góc trượt xuống Q chồng khít lên các góc của b. Vậy góc đồng vị bằng nhau, vì chúng là cùng một góc, chỉ bị trượt đi.', en: 'The cluster slid down to Q fits EXACTLY on the angles at b: corresponding angles are equal because they are the same angle slid along.' }
            : { vi: 'Cụm góc trượt xuống Q không khít, còn lệch ' + Math.abs(st.tilt) + '°. Hai góc đồng vị không bằng nhau, và a, b cắt nhau.', en: 'The cluster at Q does NOT fit: it is off by ' + Math.abs(st.tilt) + '°. Corresponding angles are not equal, and a and b meet.' };
        } else m = { vi: 'Kéo thanh trượt (hoặc chấm tím) để trượt cụm góc từ P xuống Q dọc theo c. Rồi xoay b và thử lại.', en: 'Drag the slider (or the purple dot) to slide the cluster from P down to Q along c. Then turn b and try again.' };
        KL.ui.clear(msg).appendChild(bi(m));
      }
      // explore tasks
      if (st.slide >= 0.98) { ctx.done('slide'); if (st.tilt === 0) ctx.done('fit'); }
      if (st.pair === 'alt') { if (st.tilt !== 0) seenUnequalAlt = true; else if (seenUnequalAlt) ctx.done('alt'); }
      if (st.far && st.tilt === 0) ctx.done('far');
      void turned;
    }

    // ----- dragging -----
    var d1 = S.drag(svg, gHandle, {
      move: function (pt) {
        var L = model.layout(st.gamma, st.tilt), P = T(L.P), Q = T(L.Q), vx = Q.x - P.x, vy = Q.y - P.y;
        var t = ((pt.x - P.x) * vx + (pt.y - P.y) * vy) / (vx * vx + vy * vy);
        st.slide = Math.max(0, Math.min(1, t)); slideCtl.input.value = Math.round(st.slide * 100); render();
      },
      key: function (dx, dy) { st.slide = Math.max(0, Math.min(1, st.slide + (dx !== 0 ? dx : dy) * 0.05)); slideCtl.input.value = Math.round(st.slide * 100); render(); }
    });
    var d2 = S.drag(svg, bHandle, {
      move: function (pt) {
        var L = model.layout(st.gamma, st.tilt), Q = T(L.Q), a = Math.atan2(-(pt.y - Q.y), pt.x - Q.x) / RAD;
        var d = st.flip ? 180 - a + st.rot : a + st.rot;      // inverse of dirT
        setTilt(model.tiltFromDir(d));
      },
      key: function (dx, dy) { setTilt(st.tilt + (dx !== 0 ? dx : -dy)); }
    });

    render();
    return { destroy: function () { d1(); d2(); } };
  }
  transversal.model = model;

  KL.registerWidget('m7-parallel/transversal', transversal);
})(typeof window !== 'undefined' ? window : globalThis);
