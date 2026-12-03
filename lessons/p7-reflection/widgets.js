/* [Opus-B] p7-reflection widgets (SPEC.md section 5.2).
 *
 * "p7-reflection/mirror-lab", three modes:
 *   ray   - drag a laser around the point of incidence on a flat mirror; the normal and both angles (measured
 *           from the NORMAL) update live; the angle to the mirror surface is shown separately to expose the myth.
 *   rough - a beam of parallel rays hits a smooth mirror or a bumpy surface. Every single ray still obeys the law
 *           at its own little facet (local normal), but the facets point different ways, so the rays scatter.
 *   image - an object in front of a vertical mirror and an eye. Rays from the tip reflect (by the law) into the
 *           eye; their backward extensions (dashed) meet at one point behind the mirror: the virtual image.
 *           A screen can be placed there: no image of the object appears on it.
 * The pure geometry lives in KL.widgets['p7-reflection/mirror-lab'].model (tests/p7-reflection.test.js).
 * Lengths in image mode: 76 px = 1 m (illustrative).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var DEG = Math.PI / 180;

  function unit(v) { var l = Math.sqrt(v.x * v.x + v.y * v.y) || 1; return { x: v.x / l, y: v.y / l }; }
  function dot(a, b) { return a.x * b.x + a.y * b.y; }

  var model = {
    /** Law of reflection: the angle of reflection equals the angle of incidence (both from the normal). */
    reflectionAngle: function (incidence) { return incidence; },
    /** Angle between the ray and the mirror SURFACE (what people often measure by mistake). */
    surfaceAngle: function (incidence) { return 90 - incidence; },
    /** Angle between the incident ray and the reflected ray. */
    between: function (incidence) { return 2 * incidence; },
    /** Reflect travel direction d off a surface whose normal is n: r = d - 2 (d.n) n. */
    reflect: function (d, n) { d = unit(d); n = unit(n); var k = 2 * dot(d, n); return { x: d.x - k * n.x, y: d.y - k * n.y }; },
    /** Angle (deg) between the normal n and the ray travelling in direction d, measured on the side the ray is on. */
    angleFromNormal: function (d, n, incoming) {
      d = unit(d); n = unit(n);
      var c = Math.abs(dot(incoming ? { x: -d.x, y: -d.y } : d, n));
      return Math.acos(Math.min(1, c)) / DEG;
    },
    /** Deterministic bumpy surface: points from x0 to x1 every `step`, heights within +-amp around y. */
    bumpy: function (x0, x1, step, amp, y, seed) {
      var pts = [], s = seed || 11;
      for (var x = x0, i = 0; x <= x1 + 1e-9; x += step, i++) {
        s = (s * 16807) % 2147483647;
        pts.push({ x: x, y: y + (i % 2 ? -1 : 1) * amp * (0.35 + 0.65 * s / 2147483647) });
      }
      return pts;
    },
    flat: function (x0, x1, y) { return [{ x: x0, y: y }, { x: x1, y: y }]; },
    /** First hit of a ray (origin o, direction d) on a polyline whose normals point up (towards smaller y). */
    hit: function (pts, o, d) {
      var best = null;
      for (var i = 0; i < pts.length - 1; i++) {
        var a = pts[i], b = pts[i + 1], e = { x: b.x - a.x, y: b.y - a.y };
        var den = d.x * e.y - d.y * e.x;
        if (Math.abs(den) < 1e-12) continue;
        var t = ((a.x - o.x) * e.y - (a.y - o.y) * e.x) / den;
        var u = ((a.x - o.x) * d.y - (a.y - o.y) * d.x) / den;
        if (t > 1e-9 && u >= -1e-9 && u <= 1 + 1e-9 && (!best || t < best.t)) {
          var n = unit({ x: e.y, y: -e.x });
          if (n.y > 0) n = { x: -n.x, y: -n.y };
          best = { t: t, p: { x: o.x + t * d.x, y: o.y + t * d.y }, n: n, facet: i };
        }
      }
      return best;
    },
    /** Parallel beam: rays aimed at the given x positions on the line y = yAim, coming in at `incidence` deg
     *  from the vertical (from the upper left). Returns [{ from, p, n, out, i, r }] with i, r measured from the LOCAL normal. */
    beam: function (pts, incidence, aimXs, yAim) {
      var d = { x: Math.sin(incidence * DEG), y: Math.cos(incidence * DEG) };
      return aimXs.map(function (ax) {
        var from = { x: ax - d.x * 400, y: yAim - d.y * 400 };
        var h = model.hit(pts, from, d);
        if (!h) return null;
        var out = model.reflect(d, h.n);
        return { from: from, p: h.p, n: h.n, out: out, i: model.angleFromNormal(d, h.n, true), r: model.angleFromNormal(out, h.n, false) };
      }).filter(Boolean);
    },
    /** Spread of the outgoing directions, degrees (0 means all reflected rays are parallel). */
    spread: function (rays) {
      var a = rays.map(function (r) { return Math.atan2(r.out.y, r.out.x) / DEG; });
      return Math.max.apply(null, a) - Math.min.apply(null, a);
    },
    /** Image of point p in a vertical plane mirror at x = mx. */
    image: function (p, mx) { return { x: 2 * mx - p.x, y: p.y }; },
    /** Where two lines (point + direction) cross; null if parallel. */
    cross: function (p1, d1, p2, d2) {
      var den = d1.x * d2.y - d1.y * d2.x;
      if (Math.abs(den) < 1e-12) return null;
      var t = ((p2.x - p1.x) * d2.y - (p2.y - p1.y) * d2.x) / den;
      return { x: p1.x + t * d1.x, y: p1.y + t * d1.y };
    },
    /** A ray from point s hits the vertical mirror x = mx at height y; reflect it by the law. Returns { m, out }. */
    viaMirror: function (s, mx, y) {
      var m = { x: mx, y: y }, d = unit({ x: m.x - s.x, y: m.y - s.y });
      return { m: m, d: d, out: model.reflect(d, { x: s.x < mx ? -1 : 1, y: 0 }) };
    },
    /** Height on the mirror where the ray from s must hit so that it reflects into eye e (found by aiming at the image). */
    aimFor: function (s, e, mx) { var im = model.image(s, mx); return im.y + (e.y - im.y) * (mx - im.x) / (e.x - im.x); }
  };

  function mirrorLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 640, H = 380, MY = 320, IX = 320, R = 220, ROUGH_INC = 30;
    var LASER = '#dc2626', OUT = '#ea580c', NORMAL = '#475569';
    var props = ctx.props || {};
    var st = { mode: props.mode || 'ray', inc: 40, surface: 'rough', dist: 1.5, screen: false };
    var seenBuckets = {}, distMin = st.dist, distMax = st.dist;

    KL.ui.addStyle('p7-reflection', '.rf-row{display:flex;gap:.6rem;align-items:center;margin-top:.5rem}.rf-row .wk-range{flex:1}');

    var svg = S.create(W, H, { alt: { vi: 'Phòng thí nghiệm gương gồm đèn laze, gương, pháp tuyến và các góc, mặt gồ ghề, và ảnh của vật qua gương phẳng.', en: 'Mirror lab: a laser, a mirror, the normal and the angles; a bumpy surface; the image of an object in a plane mirror.' } });
    var mkIn = S.arrowMarker(svg, LASER), mkOut = S.arrowMarker(svg, OUT), mkGrey = S.arrowMarker(svg, '#94a3b8');
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
    var layer = el('g'); svg.appendChild(layer);
    var handle = el('g', { 'data-role': 'laser', 'aria-label': KL.i18n.plain({ vi: 'Đèn laze, kéo để đổi góc tới', en: 'Laser, drag to change the angle of incidence' }) });
    svg.appendChild(handle);
    var objHandle = el('g', { 'data-role': 'object', 'aria-label': KL.i18n.plain({ vi: 'Vật, kéo để đổi khoảng cách tới gương', en: 'Object, drag to change its distance from the mirror' }) });
    svg.appendChild(objHandle);

    var readout = h('div.wk-readout');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var angleSlider = h('input.wk-range', { type: 'range', min: 0, max: 85, step: 1, value: st.inc, 'data-role': 'angle', 'aria-label': KL.i18n.plain({ vi: 'Góc tới (độ)', en: 'Angle of incidence (degrees)' }) });
    angleSlider.addEventListener('input', function () { setInc(parseFloat(angleSlider.value)); });
    var distSlider = h('input.wk-range', { type: 'range', min: 0.5, max: 2.5, step: 0.1, value: st.dist, 'data-role': 'dist', 'aria-label': KL.i18n.plain({ vi: 'Khoảng cách từ vật tới gương (m)', en: 'Distance from object to mirror (m)' }) });
    distSlider.addEventListener('input', function () { setDist(parseFloat(distSlider.value)); });
    var screenBtn = h('button.wk-btn', { type: 'button', 'data-role': 'screen', onclick: function () { st.screen = !st.screen; if (st.screen) ctx.done('screen'); draw(); } });

    function seg(label, list, get, set, role) {
      var boxEl = h('div.wk-seg', { role: 'group', 'data-role': role });
      function paint() {
        KL.ui.clear(boxEl);
        list.forEach(function (o) {
          boxEl.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': o.value,
            onclick: function () { set(o.value); paint(); draw(); } }, bi(o.label)));
        });
      }
      paint();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), boxEl]), paint: paint };
    }
    var modeSeg = seg({ vi: 'Thí nghiệm', en: 'Experiment' }, [
      { value: 'ray', label: { vi: '1. Một tia sáng', en: '1. One ray' } },
      { value: 'rough', label: { vi: '2. Chùm tia và mặt gồ ghề', en: '2. A beam and a bumpy surface' } },
      { value: 'image', label: { vi: '3. Ảnh trong gương', en: '3. Image in a mirror' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; }, 'mode');
    var surfSeg = seg({ vi: 'Bề mặt', en: 'Surface' }, [
      { value: 'smooth', label: { vi: 'Gương phẳng nhẵn', en: 'Smooth mirror' } },
      { value: 'rough', label: { vi: 'Gồ ghề (như tờ giấy phóng to)', en: 'Bumpy (like magnified paper)' } }
    ], function () { return st.surface; }, function (v) { st.surface = v; }, 'surface');

    var angleRow = h('div.wk-group', null, [bi({ vi: 'Góc tới (kéo đèn laze trên hình hoặc kéo thanh này)', en: 'Angle of incidence: drag the laser in the picture, or this slider' }, 'span', 'wk-label'), h('div.rf-row', null, [angleSlider])]);
    var distRow = h('div.wk-group', null, [bi({ vi: 'Khoảng cách vật – gương (kéo vật trên hình hoặc kéo thanh này)', en: 'Object to mirror distance: drag the object, or this slider' }, 'span', 'wk-label'), h('div.rf-row', null, [distSlider, screenBtn])]);
    host.appendChild(h('div.wk-controls', null, [modeSeg.node]));
    host.appendChild(svg);
    host.appendChild(angleRow); host.appendChild(distRow);
    var surfBox = h('div.wk-controls', null, [surfSeg.node]);
    host.appendChild(surfBox);
    host.appendChild(readout); host.appendChild(msg);

    function setInc(v) {
      st.inc = Math.max(0, Math.min(85, Math.round(v)));
      angleSlider.value = st.inc;
      if (st.mode === 'ray') {
        seenBuckets[Math.round(st.inc / 10)] = 1;
        if (Object.keys(seenBuckets).length >= 3) ctx.done('equal');
        if (st.inc >= 75) ctx.done('graze');
      }
      draw();
    }
    function setDist(v) {
      st.dist = Math.max(0.5, Math.min(2.5, Math.round(v * 10) / 10));
      distSlider.value = st.dist;
      distMin = Math.min(distMin, st.dist); distMax = Math.max(distMax, st.dist);
      if (st.mode === 'image' && distMax - distMin >= 0.5 - 1e-9) ctx.done('image');
      draw();
    }

    // drag: laser (ray mode) and object (image mode); arrow keys as a keyboard path
    S.drag(svg, handle, {
      move: function (p) { if (p.y >= MY - 2) p.y = MY - 2; setInc(Math.atan2(IX - p.x, MY - p.y) / DEG); },
      key: function (dx, dy) { setInc(st.inc + (dx || -dy)); }
    });
    var MX = 420, OBJ_BASE = 330, OBJ_H = 90, EYE = { x: 70, y: 96 }, PX = 76;
    S.drag(svg, objHandle, {
      move: function (p) { setDist((MX - p.x) / PX); },
      key: function (dx) { setDist(st.dist - dx * 0.1); }
    });

    function fmt(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
    function line(x1, y1, x2, y2, color, w, marker, dash) {
      return el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: color, 'stroke-width': w || 3, 'marker-end': marker || null, 'stroke-dasharray': dash || null, 'stroke-linecap': 'round' });
    }
    /** Ray drawn as a full line with an arrowhead in its middle (shows the direction of travel). */
    function ray(a, b, color, marker, w) {
      var g = el('g');
      g.appendChild(line(a.x, a.y, b.x, b.y, color, w || 4));
      var mx = a.x + (b.x - a.x) * 0.55, my = a.y + (b.y - a.y) * 0.55;
      g.appendChild(line(a.x + (b.x - a.x) * 0.45, a.y + (b.y - a.y) * 0.45, mx, my, color, w || 4, marker));
      return g;
    }
    function mirrorBar(x0, x1, y) {
      var g = el('g');
      g.appendChild(el('rect', { x: x0, y: y, width: x1 - x0, height: 8, fill: '#cbd5e1' }));
      for (var x = x0 + 6; x < x1; x += 14) g.appendChild(line(x, y + 8, x - 8, y + 20, '#94a3b8', 2.5));
      g.appendChild(line(x0, y, x1, y, '#0f172a', 4));
      return g;
    }
    function setMsg(T) {
      if (msg.getAttribute('data-text') === T.vi) return;
      msg.setAttribute('data-text', T.vi);
      KL.ui.clear(msg).appendChild(bi(T));
    }
    function chips(list) { KL.ui.clear(readout); list.forEach(function (x) { readout.appendChild(bi(x, 'span', 'wk-value')); }); }

    function drawRay() {
      var i = st.inc, I = { x: IX, y: MY };
      var L = S.polar(IX, MY, R, 90 + i), O = S.polar(IX, MY, R, 90 - i);
      layer.appendChild(mirrorBar(70, 570, MY));
      layer.appendChild(S.biText(560, MY + 44, { vi: 'Gương phẳng', en: 'Plane mirror' }, { size: 14, weight: 700, fill: C.ink, anchor: 'end' }));
      layer.appendChild(line(IX, MY, IX, MY - R - 40, NORMAL, 2.5, null, '8 6'));
      layer.appendChild(S.biText(IX, MY - R - 62, { vi: 'Pháp tuyến (vuông góc với gương)', en: 'Normal (at right angles to the mirror)' }, { size: 14, weight: 700, fill: NORMAL }));
      layer.appendChild(ray(L, I, LASER, mkIn));
      layer.appendChild(ray(I, O, OUT, mkOut));
      if (i >= 1) {
        layer.appendChild(el('path', { d: S.arcPath(IX, MY, 70, 90, 90 + i), fill: 'none', stroke: LASER, 'stroke-width': 3 }));
        layer.appendChild(el('path', { d: S.arcPath(IX, MY, 70, 90 - i, 90), fill: 'none', stroke: OUT, 'stroke-width': 3 }));
        // angle with the mirror surface, in grey, for comparison
        layer.appendChild(el('path', { d: S.arcPath(IX, MY, 40, 90 + i, 180), fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-dasharray': '4 4' }));
      }
      var pi = S.polar(IX, MY, 92, 90 + Math.max(i, 16) / 2), po = S.polar(IX, MY, 92, 90 - Math.max(i, 16) / 2);
      layer.appendChild(el('text', { x: pi.x.toFixed(1), y: (pi.y + 6).toFixed(1), 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: LASER, text: 'i' }));
      layer.appendChild(el('text', { x: po.x.toFixed(1), y: (po.y + 6).toFixed(1), 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: OUT, text: "i'" }));
      layer.appendChild(S.biText(16, 100, { vi: 'Góc tới i = ' + i + '°', en: 'Incidence i = ' + i + '°' }, { size: 16, weight: 800, fill: LASER, anchor: 'start' }));
      layer.appendChild(S.biText(W - 16, 100, { vi: "Góc phản xạ i' = " + i + '°', en: "Reflection i' = " + i + '°' }, { size: 16, weight: 800, fill: OUT, anchor: 'end' }));
      layer.appendChild(S.biText(IX + 10, MY + 44, { vi: 'điểm tới', en: 'point of incidence' }, { size: 13, fill: C.muted, anchor: 'start' }));
      layer.appendChild(el('circle', { cx: IX, cy: MY, r: 5, fill: C.ink }));
      // laser body + drag handle
      S.clear(handle);
      var ang = Math.atan2(MY - L.y, IX - L.x) / DEG;
      handle.appendChild(el('circle', { cx: L.x, cy: L.y, r: 26, fill: '#fee2e2', stroke: LASER, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }));
      handle.appendChild(el('rect', { x: L.x - 24, y: L.y - 10, width: 40, height: 20, rx: 5, fill: '#1e293b', transform: 'rotate(' + ang.toFixed(1) + ' ' + L.x.toFixed(1) + ' ' + L.y.toFixed(1) + ')' }));
      var lab = i < 30 ? { x: L.x - 34, y: L.y - 4, a: 'end' } : { x: Math.max(60, L.x), y: L.y - 38, a: 'middle' };
      handle.appendChild(S.biText(lab.x, lab.y, { vi: 'Kéo đèn laze', en: 'Drag the laser' }, { size: 13, weight: 700, fill: LASER, anchor: lab.a }));
      chips([
        { vi: 'Góc tới: ' + i + '°', en: 'Angle of incidence: ' + i + '°' },
        { vi: 'Góc phản xạ: ' + model.reflectionAngle(i) + '°', en: 'Angle of reflection: ' + model.reflectionAngle(i) + '°' },
        { vi: 'Góc giữa tia tới và mặt gương (nét xám): ' + model.surfaceAngle(i) + '°, không phải góc tới', en: 'Angle between the ray and the MIRROR SURFACE (grey): ' + model.surfaceAngle(i) + '°, not the angle of incidence' }
      ]);
      setMsg(i === 0 ? { vi: 'Chiếu vuông góc vào gương (góc tới 0°) thì tia phản xạ đi ngược trở lại đúng đường cũ.', en: 'Shining straight at the mirror (incidence 0°): the reflected ray goes straight back along the same path.' }
        : i >= 75 ? { vi: 'Tia gần như lướt sát mặt gương, nên góc tới (đo từ pháp tuyến) rất lớn: ' + i + '°.', en: 'The ray almost skims the mirror, so the angle of incidence (from the normal) is LARGE: ' + i + '°.' }
        : { vi: 'Góc tới và góc phản xạ luôn bằng nhau, cả hai đo từ pháp tuyến (nét đứt).', en: 'The angles of incidence and reflection are always equal, both measured from the normal (dashed).' });
    }

    var seenSurf = {};
    function drawRough() {
      var pts = st.surface === 'rough' ? model.bumpy(60, 580, 22, 4, MY, 5) : model.flat(60, 580, MY);
      var aims = [230, 260, 290, 320, 350, 380, 410];
      var rays = model.beam(pts, ROUGH_INC, aims, MY);
      var d = 'M' + pts.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' L');
      layer.appendChild(el('path', { d: d + ' L580,' + (MY + 40) + ' L60,' + (MY + 40) + ' Z', fill: st.surface === 'rough' ? '#e7e5e4' : '#cbd5e1' }));
      layer.appendChild(el('path', { d: d, fill: 'none', stroke: '#0f172a', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }));
      rays.forEach(function (r, k) {
        var hi = k === 3;
        var from = { x: r.p.x - Math.sin(ROUGH_INC * DEG) * 240, y: r.p.y - Math.cos(ROUGH_INC * DEG) * 240 };
        layer.appendChild(ray(from, r.p, hi ? LASER : '#f87171', mkIn, hi ? 4 : 3));
        var end = { x: r.p.x + r.out.x * 200, y: r.p.y + r.out.y * 200 };
        layer.appendChild(ray(r.p, end, hi ? OUT : '#fdba74', mkOut, hi ? 4 : 3));
        layer.appendChild(line(r.p.x, r.p.y, r.p.x + r.n.x * 46, r.p.y + r.n.y * 46, NORMAL, 2.5, null, '5 4'));
      });
      var mid = rays[3];
      layer.appendChild(S.biText(W / 2, 26, st.surface === 'rough'
        ? { vi: 'Mặt gồ ghề, mỗi chỗ một pháp tuyến (nét đứt) nên tia phản xạ toả đi nhiều hướng', en: 'Bumpy surface: each spot has its own normal (dashed); reflected rays go many ways' }
        : { vi: 'Gương nhẵn, mọi pháp tuyến cùng hướng nên các tia phản xạ song song', en: 'Smooth mirror: all normals point the same way; reflected rays stay parallel' }, { size: 15, weight: 800, fill: C.ink }));
      chips([
        { vi: 'Tia đậm: góc tới ' + Math.round(mid.i) + '°, góc phản xạ ' + Math.round(mid.r) + '° (đo từ pháp tuyến ở chỗ nó chạm)', en: 'Bold ray: incidence ' + Math.round(mid.i) + '°, reflection ' + Math.round(mid.r) + '° (from the normal where it lands)' },
        { vi: 'Độ toả của các tia phản xạ: ' + Math.round(model.spread(rays)) + '°', en: 'Spread of the reflected rays: ' + Math.round(model.spread(rays)) + '°' }
      ]);
      setMsg(st.surface === 'rough'
        ? { vi: 'Từng tia vẫn tuân theo định luật phản xạ. Chỉ vì mỗi chỗ nghiêng một kiểu nên các tia hắt đi tứ tung, đó là phản xạ khuếch tán.', en: 'Each ray STILL obeys the law of reflection. Only because every spot tilts differently do the rays scatter: diffuse reflection.' }
        : { vi: 'Mặt nhẵn thì chùm tia song song hắt ra vẫn song song, giữ nguyên "hình" mà chùm tia mang theo. Đó là phản xạ gương.', en: 'Smooth surface: a parallel beam comes out still parallel, keeping the "picture" it carries. That is specular (mirror) reflection.' });
      seenSurf[st.surface] = true;
      if (seenSurf.rough && seenSurf.smooth) ctx.done('rough');   // only after BOTH surfaces have been looked at
    }

    function eyeIcon(x, y) {
      var g = el('g');
      g.appendChild(el('path', { d: 'M' + (x - 30) + ',' + y + ' Q' + x + ',' + (y - 24) + ' ' + (x + 30) + ',' + y + ' Q' + x + ',' + (y + 24) + ' ' + (x - 30) + ',' + y + ' Z', fill: '#fff', stroke: C.ink, 'stroke-width': 3 }));
      g.appendChild(el('circle', { cx: x + 8, cy: y, r: 9, fill: '#1d4ed8' }));
      g.appendChild(el('circle', { cx: x + 10, cy: y, r: 4, fill: '#0f172a' }));
      return g;
    }
    function arrowObj(x, base, height, color, dash) {
      var g = el('g');
      g.appendChild(line(x, base, x, base - height + 14, color, 6, null, dash));
      g.appendChild(el('path', { d: 'M' + (x - 14) + ',' + (base - height + 18) + ' L' + x + ',' + (base - height) + ' L' + (x + 14) + ',' + (base - height + 18) + (dash ? '' : ' Z'), fill: dash ? 'none' : color, stroke: color, 'stroke-width': dash ? 4 : 2, 'stroke-dasharray': dash || null, 'stroke-linejoin': 'round' }));
      return g;
    }
    function drawImage() {
      var ox = MX - st.dist * PX, tip = { x: ox, y: OBJ_BASE - OBJ_H }, img = model.image(tip, MX);
      // mirror (vertical), back side hatched
      layer.appendChild(el('rect', { x: MX, y: 40, width: 8, height: OBJ_BASE - 40, fill: '#cbd5e1' }));
      for (var y = 46; y < OBJ_BASE; y += 14) layer.appendChild(line(MX + 8, y, MX + 20, y - 8, '#94a3b8', 2.5));
      layer.appendChild(line(MX, 40, MX, OBJ_BASE, '#0f172a', 4));
      layer.appendChild(S.biText(MX, 28, { vi: 'Gương phẳng', en: 'Plane mirror' }, { size: 14, weight: 700, fill: C.ink }));
      layer.appendChild(line(20, OBJ_BASE, W - 10, OBJ_BASE, '#cbd5e1', 2.5));
      // two rays from the tip into the eye (top and bottom of the pupil), with dashed backward extensions
      // ray 1 goes into the eye; ray 2 lands lower on the mirror and goes elsewhere. Both obey the law.
      var e = { x: EYE.x + 14, y: EYE.y };
      var y1 = model.aimFor(tip, e, MX), y2 = Math.min(OBJ_BASE - 10, Math.max(y1 + 90, tip.y + 40));
      [y1, y2].forEach(function (yHit, k) {
        var v = model.viaMirror(tip, MX, yHit);
        var len = v.out.y > 0 ? Math.min(150, (OBJ_BASE - v.m.y) / v.out.y) : 150;
        var end = k === 0 ? e : { x: v.m.x + v.out.x * len, y: v.m.y + v.out.y * len };
        layer.appendChild(ray(tip, v.m, LASER, mkIn, 3.5));
        layer.appendChild(ray(v.m, end, k === 0 ? OUT : '#fdba74', mkOut, 3.5));
        layer.appendChild(line(v.m.x, v.m.y, img.x, img.y, '#94a3b8', 2.5, null, '7 6'));
        layer.appendChild(line(MX, v.m.y, MX - 44, v.m.y, NORMAL, 2, null, '4 4'));
      });
      layer.appendChild(eyeIcon(EYE.x, EYE.y));
      layer.appendChild(S.biText(EYE.x, EYE.y + 44, { vi: 'Mắt', en: 'Eye' }, { size: 14, weight: 700, fill: C.ink }));
      // image (dashed) behind the mirror
      layer.appendChild(arrowObj(img.x, OBJ_BASE, OBJ_H, '#64748b', '7 6'));
      layer.appendChild(S.biText(img.x, OBJ_BASE - OBJ_H - 30, { vi: 'Ảnh (ảo)', en: 'Image (virtual)' }, { size: 14, weight: 800, fill: '#475569' }));
      if (st.screen) {
        layer.appendChild(el('rect', { x: img.x + 16, y: OBJ_BASE - OBJ_H - 6, width: 12, height: OBJ_H + 6, fill: '#1e293b' }));
        layer.appendChild(S.biText(Math.min(W - 105, img.x + 34), OBJ_BASE - OBJ_H - 58, { vi: 'Màn chắn không hiện ảnh của vật', en: 'Screen: no image of the object' }, { size: 13, weight: 800, fill: C.ink }));
      }
      // distances
      var yD = OBJ_BASE + 22;
      layer.appendChild(line(ox, yD, MX - 2, yD, '#2563eb', 2.5)); layer.appendChild(line(MX + 2, yD, img.x, yD, '#64748b', 2.5, null, '6 4'));
      layer.appendChild(S.biText((ox + MX) / 2, yD + 18, fmt(st.dist) + ' m', { size: 14, weight: 800, fill: '#2563eb' }));
      layer.appendChild(S.biText((MX + img.x) / 2, yD + 18, fmt(st.dist) + ' m', { size: 14, weight: 800, fill: '#475569' }));
      // object + handle
      S.clear(objHandle);
      objHandle.appendChild(el('rect', { x: ox - 26, y: OBJ_BASE - OBJ_H - 8, width: 52, height: OBJ_H + 8, rx: 10, fill: '#dbeafe', opacity: 0.6, stroke: '#2563eb', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      objHandle.appendChild(arrowObj(ox, OBJ_BASE, OBJ_H, '#2563eb'));
      layer.appendChild(S.biText(ox, OBJ_BASE - OBJ_H - 30, { vi: 'Vật (kéo được)', en: 'Object (drag me)' }, { size: 14, weight: 800, fill: '#2563eb' }));
      KL.ui.clear(screenBtn).appendChild(bi(st.screen ? { vi: 'Cất màn chắn', en: 'Remove the screen' } : { vi: 'Đặt màn chắn ở chỗ ảnh', en: 'Put a screen where the image is' }));
      chips([
        { vi: 'Vật cách gương: ' + fmt(st.dist) + ' m', en: 'Object to mirror: ' + fmt(st.dist).replace(',', '.') + ' m' },
        { vi: 'Ảnh cách gương: ' + fmt(st.dist) + ' m', en: 'Image to mirror: ' + fmt(st.dist).replace(',', '.') + ' m' },
        { vi: 'Chiều cao: ảnh bằng vật', en: 'Height: image equals object' }
      ]);
      setMsg(st.screen
        ? { vi: 'Không có tia sáng nào thật sự đi ra sau gương, nên màn chắn không hứng được gì. Ảnh qua gương phẳng là ảnh ảo.', en: 'No light actually goes behind the mirror, so the screen catches nothing. The image in a plane mirror is virtual.' }
        : { vi: 'Tia phản xạ vào mắt như thể đến từ một điểm sau gương. Hai đường kéo dài (nét đứt) gặp nhau ở ảnh ảo, và mắt "thấy" ảnh ở đó.', en: 'The reflected rays enter the eye as if they came from one point behind the mirror; the two backward extensions (dashed) meet at the virtual image. The eye "sees" the image there.' });
    }

    function draw() {
      S.clear(layer); S.clear(handle); S.clear(objHandle);
      angleRow.style.display = st.mode === 'ray' ? '' : 'none';
      distRow.style.display = st.mode === 'image' ? '' : 'none';
      surfBox.style.display = st.mode === 'rough' ? '' : 'none';
      if (st.mode === 'ray') drawRay(); else if (st.mode === 'rough') drawRough(); else drawImage();
    }
    draw();
    return { destroy: function () {} };
  }
  mirrorLab.model = model;

  KL.registerWidget('p7-reflection/mirror-lab', mirrorLab);
})(typeof window !== 'undefined' ? window : globalThis);
