/* [Opus] p9-refraction widgets.
 *
 * "p9-refraction/ray-table": a ray table. Air is always on top, the chosen medium (water n = 1.33 or glass n = 1.5) below.
 * Buttons change the angle of incidence (0-85 deg), the medium and the direction of the light
 * (air -> medium, coming from the upper left; or medium -> air, coming from the lower left).
 * The incident ray, the dashed normal and the refracted ray are drawn at the computed angles, measured from the NORMAL
 * (n1 sin i = n2 sin r). A faint reflected ray is always drawn too (a little light always bounces back).
 * Medium -> air beyond the critical angle: no refracted ray (total internal reflection, the next lesson).
 *
 * The pure maths lives in KL.widgets['p9-refraction/ray-table'].model (no DOM). The lesson figures use the same model,
 * so every ray in the lesson is drawn from these functions.
 * Angles: degrees. Geometry helpers use SVG coordinates (y grows downwards); the boundary between the media is horizontal.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var DEG = Math.PI / 180;
  var C_KMS = 300000;   // speed of light in a vacuum (and, near enough, in air), km/s
  var MEDIA = {
    air:   { id: 'air',   n: 1,    name: { vi: 'không khí', en: 'air' } },
    water: { id: 'water', n: 1.33, name: { vi: 'nước', en: 'water' } },
    glass: { id: 'glass', n: 1.5,  name: { vi: 'thuỷ tinh', en: 'glass' } }
  };
  var I_MAX = 85;

  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }
  function sin(d) { return Math.sin(d * DEG); }

  var model = {
    MEDIA: MEDIA, C_KMS: C_KMS, I_MAX: I_MAX,

    /** Law of refraction n1 sin i = n2 sin r. Returns r in degrees (not rounded), or null when there is no refracted ray
     *  (total internal reflection, only possible when n1 > n2). NaN for an angle outside 0..90 or a bad index. */
    refract: function (iDeg, n1, n2) {
      if (!(iDeg >= 0 && iDeg < 90) || !(n1 > 0) || !(n2 > 0)) return NaN;
      var s = n1 * sin(iDeg) / n2;
      if (s > 1 + 1e-12) return null;
      return Math.asin(Math.min(1, s)) / DEG;
    },

    /** Critical angle in degrees for light going from n1 into n2; null when n1 <= n2 (there is none). */
    criticalAngle: function (n1, n2) {
      if (!(n1 > n2) || !(n2 > 0)) return null;
      return Math.asin(n2 / n1) / DEG;
    },

    /** How the ray bends: 'toward' the normal (into a slower medium, r < i), 'away' from it (into a faster medium, r > i),
     *  or 'none' (i = 0, or the same index on both sides). 'away' also covers the case beyond the critical angle. */
    bends: function (iDeg, n1, n2) {
      if (iDeg === 0 || n1 === n2) return 'none';
      return n2 > n1 ? 'toward' : 'away';
    },

    /** Apparent depth of something at depth d under a medium of index n, looking straight down (small angles): d / n. */
    apparentDepth: function (d, n) { return d / n; },

    /** Refractive index from speeds: n = c / v. */
    index: function (c, v) { return c / v; },
    /** Speed of light in a medium of index n, km/s: v = c / n. */
    speed: function (n) { return C_KMS / n; },

    /** sin i / sin r (the constant of the law). NaN when r = 0. */
    ratio: function (iDeg, rDeg) { return sin(iDeg) / sin(rDeg); },

    /** Point at distance len from the point of incidence (ix, iy) on a ray making deg with the normal.
     *  side: 'up' (air side, above) or 'down' (below); h: 'left' or 'right'. SVG coordinates. */
    rayPoint: function (ix, iy, len, deg, side, h) {
      var dx = len * sin(deg) * (h === 'left' ? -1 : 1), dy = len * Math.cos(deg * DEG) * (side === 'up' ? -1 : 1);
      return { x: round(ix + dx, 3), y: round(iy + dy, 3) };
    },

    /** Angle in degrees between the segment a-b and the vertical (the normal of a horizontal boundary). */
    angleFromVertical: function (a, b) { return Math.atan2(Math.abs(b.x - a.x), Math.abs(b.y - a.y)) / DEG; },

    /** Where on the water surface y = ys a ray from point o (under water) must leave so that, after refraction,
     *  it goes into the eye e (above the water). n = index of the water. Solved by bisection. */
    surfacePoint: function (o, e, ys, n) {
      function f(x) {
        var sw = (x - o.x) / Math.sqrt((x - o.x) * (x - o.x) + (o.y - ys) * (o.y - ys));
        var sa = (e.x - x) / Math.sqrt((e.x - x) * (e.x - x) + (ys - e.y) * (ys - e.y));
        return n * sw - sa;
      }
      var lo = Math.min(o.x, e.x), hi = Math.max(o.x, e.x);
      if (lo === hi) return { x: lo, y: ys };
      for (var k = 0; k < 200; k++) { var m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
      return { x: (lo + hi) / 2, y: ys };
    },

    /** Where the eye e sees a point o that lies under water (surface y = ys, index n). With the two eyes side by side
     *  (at right angles to the drawing), the rays from o that reach them come from all round the vertical through o, so
     *  their backward extensions meet on that vertical: the image is where the backward extension of the ray into the
     *  eye crosses the vertical through o. It is higher than o; looking straight down it is at depth d / n. */
    apparentPoint: function (o, e, ys, n) {
      var p = model.surfacePoint(o, e, ys, n);
      if (Math.abs(p.x - e.x) < 1e-9) return { x: o.x, y: ys + (o.y - ys) / n };
      return { x: o.x, y: p.y + (o.x - p.x) * (p.y - e.y) / (p.x - e.x) };
    },
    /** Number text: Vietnamese decimal comma, English decimal point; `places` decimals at most (trailing zeros dropped
     *  unless keep is true); thousands grouped with a space from 5 digits on (300 000). */
    fmt: function (x, lang, places, keep) {
      var p = places == null ? 2 : places, s = keep ? x.toFixed(p) : String(round(x, p));
      var parts = s.split('.'), int = parts[0];
      if (int.replace('-', '').length >= 5) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return parts.length > 1 ? int + (lang === 'en' ? '.' : ',') + parts[1] : int;
    },
    /** Same number in both languages: { vi: '32,1', en: '32.1' }. */
    num: function (x, places, keep) { return { vi: model.fmt(x, 'vi', places, keep), en: model.fmt(x, 'en', places, keep) }; },

    /** Everything the table shows for one setting. dir: 'in' (air -> medium) or 'out' (medium -> air). */
    state: function (iDeg, mediumId, dir) {
      var m = MEDIA[mediumId] || MEDIA.water, n1 = dir === 'out' ? m.n : 1, n2 = dir === 'out' ? 1 : m.n;
      var r = model.refract(iDeg, n1, n2);
      return { i: iDeg, r: r, n1: n1, n2: n2, medium: m.id, dir: dir === 'out' ? 'out' : 'in', bends: model.bends(iDeg, n1, n2),
        critical: model.criticalAngle(n1, n2), tir: r === null };
    }
  };

  /* ---------- the widget ---------- */
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8', NORMAL = '#475569', FAINT = '#fdba74', ORANGE = '#ea580c';
  var FILL = { water: '#cfe8fc', glass: '#d5f5ef' }, EDGE = { water: '#3b82f6', glass: '#0f766e' };

  function f1(x) { return String(Math.round(x * 10) / 10); }
  function ln(a, b, color, w, extra) {
    return '<line x1="' + f1(a.x) + '" y1="' + f1(a.y) + '" x2="' + f1(b.x) + '" y2="' + f1(b.y) + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  /* a ray with an open arrowhead part way along, showing which way the light goes */
  function ray(a, b, color, w, extra, at) {
    var ang = Math.atan2(b.y - a.y, b.x - a.x), t = at || 0.55, m = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, k = 13, sw = w || 4;
    return ln(a, b, color, sw, extra) + '<path d="M' + f1(m.x - k * Math.cos(ang - 0.5)) + ',' + f1(m.y - k * Math.sin(ang - 0.5)) + ' L' + f1(m.x) + ',' + f1(m.y) +
      ' L' + f1(m.x - k * Math.cos(ang + 0.5)) + ',' + f1(m.y - k * Math.sin(ang + 0.5)) + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function txt(x, y, s, size, color, anchor) {
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + color + '">' + s + '</text>';
  }
  /* arc between two rays at the point of incidence, angles given as polar degrees (0 = right, counter-clockwise) */
  function arcP(cx, cy, r, a0, a1, color) { return '<path d="' + KL.svg.arcPath(cx, cy, r, a0, a1) + '" fill="none" stroke="' + color + '" stroke-width="3.5"/>'; }

  function rayTable(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi, N = model.num;
    var W = 400, H = 340, IX = 200, IY = 170, R = 122;
    var st = { i: 45, medium: 'water', dir: 'in' }, seenIn = {};
    KL.ui.addStyle('p9-refraction', '.rf9-lab .kl-svg{max-width:480px;display:block;margin:0 auto}.rf9-lab .wk-btn,.rf9-lab .wk-seg button{min-height:48px;font-size:1rem}' +
      '.rf9-turn{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem;margin:.5rem 0}.rf9-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.4rem}' +
      '.rf9-lab .wk-value.big{font-size:1.1rem}');
    var wrap = h('div.rf9-lab');
    host.appendChild(wrap);
    var svg = S.create(W, H, { alt: { vi: 'Bàn tia sáng: không khí ở trên, nước hoặc thuỷ tinh ở dưới, pháp tuyến nét đứt, tia tới và tia khúc xạ với góc i, r đo từ pháp tuyến.',
      en: 'Ray table: air on top, water or glass below, a dashed normal, the incident and refracted rays with angles i and r measured from the normal.' } });
    svg.setAttribute('data-role', 'table');
    wrap.appendChild(svg);

    var turn = h('div.rf9-turn', { role: 'group', 'data-role': 'turn' });
    [-5, -1, 1, 5].forEach(function (dlt) {
      var label = (dlt > 0 ? '+' : '−') + Math.abs(dlt) + '°';
      turn.appendChild(h('button.wk-btn', { type: 'button', 'data-delta': String(dlt),
        'aria-label': KL.i18n.plain({ vi: (dlt > 0 ? 'Tăng góc tới ' : 'Giảm góc tới ') + Math.abs(dlt) + ' độ', en: (dlt > 0 ? 'Increase the angle of incidence by ' : 'Decrease the angle of incidence by ') + Math.abs(dlt) + ' degrees' }),
        onclick: function () { st.i = Math.max(0, Math.min(I_MAX, st.i + dlt)); draw(); } }, bi({ vi: label, en: label })));
    });
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Góc tới i (0° đến 85°)', en: 'Angle of incidence i (0° to 85°)' }, 'span', 'wk-label'), turn]));

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function paint() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      paint();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.paint = paint;
      return g;
    }
    var medSeg = seg({ vi: 'Môi trường ở dưới', en: 'Material below' }, [
      { value: 'water', label: { vi: 'Nước (n = 1,33)', en: 'Water (n = 1.33)' } },
      { value: 'glass', label: { vi: 'Thuỷ tinh (n = 1,5)', en: 'Glass (n = 1.5)' } }
    ], function () { return st.medium; }, function (v) { st.medium = v; }, 'medium');
    var dirSeg = seg({ vi: 'Chiều ánh sáng', en: 'Direction of the light' }, [
      { value: 'in', label: { vi: 'Không khí → xuống dưới', en: 'Air → into the material' } },
      { value: 'out', label: { vi: 'Từ dưới → ra không khí', en: 'From the material → out into air' } }
    ], function () { return st.dir; }, function (v) { st.dir = v; }, 'dir');
    wrap.appendChild(h('div.rf9-row', null, [medSeg, dirSeg]));
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function draw() {
      var s = model.state(st.i, st.medium, st.dir), m = MEDIA[s.medium], inDir = s.dir === 'in', i = s.i, r = s.r;
      var med = { vi: m.name.vi, en: m.name.en }, nTxt = N(m.n, 2);
      var g = '<rect width="' + W + '" height="' + IY + '" fill="#f8fafc"/>' +
        '<rect y="' + IY + '" width="' + W + '" height="' + (H - IY) + '" fill="' + FILL[m.id] + '"/>' +
        ln({ x: 0, y: IY }, { x: W, y: IY }, EDGE[m.id], 3);
      /* the normal, dashed, through the point of incidence */
      g += ln({ x: IX, y: 14 }, { x: IX, y: H - 14 }, NORMAL, 2.5, ' stroke-dasharray="8 6"');
      var A, B, Rf;   // start of the incident ray, end of the refracted ray, end of the reflected ray
      if (inDir) {
        A = model.rayPoint(IX, IY, R, i, 'up', 'left');
        Rf = model.rayPoint(IX, IY, R * 0.8, i, 'up', 'right');
        B = r === null ? null : model.rayPoint(IX, IY, R, r, 'down', 'right');
      } else {
        A = model.rayPoint(IX, IY, R, i, 'down', 'left');
        Rf = model.rayPoint(IX, IY, R * 0.8, i, 'down', 'right');
        B = r === null ? null : model.rayPoint(IX, IY, R, r, 'up', 'right');
      }
      g += ray({ x: IX, y: IY }, Rf, s.tir ? ORANGE : FAINT, s.tir ? 4 : 2.5, ' data-role="reflected"' + (s.tir ? '' : ' opacity="0.8"'));
      g += ray(A, { x: IX, y: IY }, RED, 4.5, ' data-role="incident" data-deg="' + i + '"');
      if (B) g += ray({ x: IX, y: IY }, B, BLUE, 4.5, ' data-role="refracted" data-deg="' + round(r, 3) + '"', 0.78);
      /* angle arcs, measured from the normal */
      var up = inDir;
      if (i > 0) {
        g += up ? arcP(IX, IY, 58, 90, 90 + i, RED) : arcP(IX, IY, 58, 270 - i, 270, RED);
        var pi = S.polar(IX, IY, 80, up ? 90 + Math.max(i, 14) / 2 : 270 - Math.max(i, 14) / 2);
        g += txt(pi.x, pi.y + 7, 'i', 22, RED);
      }
      if (B && r > 0) {
        g += up ? arcP(IX, IY, 46, 270, 270 + r, BLUE) : arcP(IX, IY, 46, 90 - r, 90, BLUE);
        var pr = S.polar(IX, IY, 70, up ? 270 + Math.max(r, 14) / 2 : 90 - Math.max(r, 14) / 2);
        g += txt(pr.x, pr.y + 7, 'r', 22, BLUE);
      }
      g += '<circle cx="' + IX + '" cy="' + IY + '" r="5" fill="' + INK + '"/>';
      /* medium names, in the corners away from the rays */
      svg.innerHTML = g;
      svg.appendChild(S.biText(W - 12, 28, { vi: 'Không khí (n ≈ 1)', en: 'Air (n ≈ 1)' }, { size: 18, weight: 800, fill: INK, anchor: 'end' }));
      svg.appendChild(S.biText(W - 12, H - 30, { vi: (m.id === 'water' ? 'Nước' : 'Thuỷ tinh') + ' (n = ' + nTxt.vi + ')', en: (m.id === 'water' ? 'Water' : 'Glass') + ' (n = ' + nTxt.en + ')' }, { size: 18, weight: 800, fill: EDGE[m.id], anchor: 'end' }));
      svg.appendChild(S.biText(12, inDir ? H - 30 : 28, { vi: 'pháp tuyến: nét đứt', en: 'normal: dashed' }, { size: 18, weight: 700, fill: NORMAL, anchor: 'start' }));

      /* readout and message (in HTML, not in the picture) */
      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Góc tới i = ' + i + '°', en: 'Angle of incidence i = ' + i + '°' }, 'span', 'wk-value big'));
      var rv = r === null ? { vi: 'Không có tia khúc xạ', en: 'No refracted ray' } : { vi: 'Góc khúc xạ r ≈ ' + N(r, 1).vi + '°', en: 'Angle of refraction r ≈ ' + N(r, 1).en + '°' };
      var rEl = bi(rv, 'span', 'wk-value big'); rEl.setAttribute('data-role', 'r'); out.appendChild(rEl);
      if (r !== null && i > 0) {
        var q = model.ratio(i, r);
        out.appendChild(bi({ vi: 'sin i / sin r ≈ ' + N(q, 2, true).vi, en: 'sin i / sin r ≈ ' + N(q, 2, true).en }, 'span', 'wk-value'));
      }
      var mm;
      if (s.tir) {
        mm = { vi: 'Góc tới lớn hơn khoảng ' + N(s.critical, 1).vi + '° nên không có tia khúc xạ: ánh sáng bị hắt lại hết vào trong ' + med.vi + '. Đó là phản xạ toàn phần, con sẽ học ở bài sau.',
          en: 'The angle of incidence is above about ' + N(s.critical, 1).en + '°, so there is no refracted ray: all the light bounces back into the ' + med.en + '. That is total internal reflection, the next lesson.' };
      } else if (i === 0) {
        mm = { vi: 'Chiếu vuông góc với mặt phân cách (i = 0°) thì tia sáng đi thẳng, không bị gãy, nên r = 0°.', en: 'Shining at right angles to the boundary (i = 0°), the ray goes straight on without bending: r = 0°.' };
      } else if (inDir) {
        mm = { vi: 'Từ không khí vào ' + med.vi + ': r nhỏ hơn i, tia khúc xạ lệch lại gần pháp tuyến. Tia mờ màu cam là phần nhỏ ánh sáng bị phản xạ.',
          en: 'From air into ' + med.en + ': r is smaller than i, the refracted ray bends towards the normal. The faint orange ray is the little light that is reflected.' };
      } else {
        mm = { vi: 'Từ ' + med.vi + ' ra không khí: r lớn hơn i, tia khúc xạ lệch xa pháp tuyến.', en: 'From ' + med.en + ' out into air: r is bigger than i, the refracted ray bends away from the normal.' };
      }
      KL.ui.clear(msg).appendChild(bi(mm));
      medSeg.paint(); dirSeg.paint();

      /* tasks */
      if (inDir && i > 0) { seenIn[i] = true; if (Object.keys(seenIn).length >= 3) ctx.done('less'); }
      if (i === 0) ctx.done('zero');
      if (inDir && s.medium === 'glass' && i > 0) ctx.done('glass');
      if (!inDir && i > 0 && !s.tir) ctx.done('reverse');
      if (s.tir) ctx.done('tir');
    }
    draw();
    return { destroy: function () {} };
  }
  rayTable.model = model;

  KL.registerWidget('p9-refraction/ray-table', rayTable);
})(typeof window !== 'undefined' ? window : globalThis);
