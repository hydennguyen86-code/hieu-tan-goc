/* Widget for p9-refraction: predict how the ray goes on, then see it. Two games: "down" (air -> water / glass) and "up"
 * (water / glass -> air). Only the first guess of each case counts. When both are done, a free ray table opens.
 * Every ray is computed with n1 sin i = n2 sin r, angles measured from the normal. Air 1, water 1.33, crown glass 1.52
 * (source: see the top of lesson.js). KL.widgets['p9-refraction/ray-table'].model has no DOM; lesson.js draws with it too.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var DEG = Math.PI / 180;
  var C_KMS = 300000;   // speed of light in a vacuum (and, near enough, in air), km/s
  var MEDIA = {
    air:   { id: 'air',   n: 1,    name: { vi: 'không khí', en: 'air' } },
    water: { id: 'water', n: 1.33, name: { vi: 'nước', en: 'water' } },
    glass: { id: 'glass', n: 1.52,  name: { vi: 'thuỷ tinh', en: 'glass' } }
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

  /* ---------- guessing games ---------- */
  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. Cases already right stay right. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }
  var OPT = {
    near: { vi: 'Gãy lại gần pháp tuyến', en: 'Bends toward the normal' },
    far: { vi: 'Gãy ra xa pháp tuyến', en: 'Bends away from the normal' },
    straight: { vi: 'Đi thẳng, không gãy', en: 'Goes straight, no bend' },
    none: { vi: 'Không có tia nào ra ngoài', en: 'No ray gets out' },
    nearer: { vi: 'Gần pháp tuyến hơn tia xám', en: 'Closer to the normal than the grey ray' },
    farther: { vi: 'Xa pháp tuyến hơn tia xám', en: 'Farther from the normal than the grey ray' },
    onit: { vi: 'Trùng với tia xám', en: 'Right on the grey ray' }
  };
  /* i: angle of incidence; ref: another ray shown in grey before the guess; side 'right': the light comes from the right */
  var DOWN = [
    { id: 'd1', m: 'water', i: 50, options: ['near', 'straight', 'far'],
      ask: { vi: 'Chiếu xiên từ không khí vào nước, góc tới 50°. Nét chấm là hướng đi thẳng. Tia trong nước sẽ thế nào?', en: 'Light goes at a slant from air into water, angle of incidence 50°. The dots show the straight way. What will the ray do in the water?' } },
    { id: 'd2', m: 'water', i: 0, options: ['near', 'straight', 'far'],
      ask: { vi: 'Bây giờ chiếu vuông góc với mặt nước, góc tới 0°. Tia trong nước sẽ thế nào?', en: 'Now the light comes in at right angles to the water, angle of incidence 0°. What will the ray do in the water?' } },
    { id: 'd3', m: 'glass', i: 50, ref: { m: 'water', i: 50 }, options: ['farther', 'nearer', 'onit'],
      ask: { vi: 'Thay nước bằng thuỷ tinh, góc tới vẫn 50°. Tia xám là tia lúc còn nước. Tia trong thuỷ tinh nằm ở đâu?', en: 'Glass replaces the water, the angle of incidence is still 50°. The grey ray is the one in water. Where is the ray in the glass?' } },
    { id: 'd4', m: 'water', i: 65, ref: { m: 'water', i: 50, both: true }, options: ['onit', 'nearer', 'farther'],
      ask: { vi: 'Vẫn là nước, nhưng tăng góc tới từ 50° (tia xám) lên 65°. Tia mới trong nước nằm ở đâu?', en: 'Still water, but the angle of incidence goes from 50° (grey) up to 65°. Where is the new ray in the water?' } },
    { id: 'd5', m: 'glass', i: 0, options: ['near', 'far', 'straight'],
      ask: { vi: 'Đổi sang thuỷ tinh và chiếu vuông góc với mặt kính. Tia trong thuỷ tinh sẽ thế nào?', en: 'Now glass, with the light at right angles to its surface. What will the ray do in the glass?' } },
    { id: 'd6', m: 'glass', i: 35, side: 'right', options: ['near', 'far', 'straight'],
      ask: { vi: 'Lần này đèn ở bên phải, chiếu xiên vào thuỷ tinh, góc tới 35°. Nét chấm là hướng đi thẳng. Tia sẽ thế nào?', en: 'This time the lamp is on the right, shining at a slant into glass, angle of incidence 35°. The dots show the straight way. What will the ray do?' } }
  ];
  var UP = [
    { id: 'u1', m: 'water', i: 30, options: ['near', 'none', 'far'],
      ask: { vi: 'Đèn ở dưới nước, chiếu xiên lên, góc tới 30°. Nét chấm là hướng đi thẳng. Tia sẽ thế nào khi tới mặt nước?', en: 'The lamp is under water, shining up at a slant, angle of incidence 30°. The dots show the straight way. What happens at the surface?' } },
    { id: 'u2', m: 'water', i: 60, options: ['none', 'near', 'far'],
      ask: { vi: 'Vẫn từ trong nước, tăng góc tới lên 60°. Tia sẽ thế nào khi tới mặt nước?', en: 'Still from the water, the angle of incidence goes up to 60°. What happens at the surface?' } },
    { id: 'u3', m: 'glass', i: 30, ref: { m: 'water', i: 30 }, options: ['farther', 'onit', 'nearer'],
      ask: { vi: 'Thay nước bằng thuỷ tinh, góc tới 30°. Tia xám là tia ra khỏi nước lúc trước. Tia ra khỏi thuỷ tinh nằm ở đâu?', en: 'Glass replaces the water, angle of incidence 30°. The grey ray is the one that left the water. Where is the ray that leaves the glass?' } },
    { id: 'u4', m: 'water', i: 45, options: ['none', 'far', 'near'],
      ask: { vi: 'Trở lại với nước, góc tới 45°. Tia sẽ thế nào khi tới mặt nước?', en: 'Back to water, angle of incidence 45°. What happens at the surface?' } },
    { id: 'u5', m: 'glass', i: 45, options: ['near', 'none', 'far'],
      ask: { vi: 'Góc tới vẫn 45°, nhưng đèn ở trong thuỷ tinh. Tia sẽ thế nào khi tới mặt kính?', en: 'The angle of incidence is still 45°, but the lamp is inside glass. What happens at the surface?' } },
    { id: 'u6', m: 'water', i: 35.1683, ref: { m: 'water', i: 50, down: true }, options: ['nearer', 'farther', 'onit'],
      ask: { vi: 'Tia xám đi từ không khí vào nước. Bây giờ đèn ở dưới nước, chiếu ngược lên dọc theo tia xám. Tia ra không khí nằm ở đâu?', en: 'The grey ray went from air into water. Now a lamp under water shines back up along it. Where is the ray in the air?' } }
  ];
  var NEED = 4;
  /** What really happens, worked out from the law (never typed in). */
  function truth(kind, c) {
    var s = model.state(c.i, c.m, kind === 'down' ? 'in' : 'out');
    if (c.ref) {
      var g = c.ref.down ? c.ref.i : model.state(c.ref.i, c.ref.m, kind === 'down' ? 'in' : 'out').r;
      return Math.abs(s.r - g) < 0.01 ? 'onit' : s.r < g ? 'nearer' : 'farther';
    }
    return s.tir ? 'none' : s.bends === 'toward' ? 'near' : s.bends === 'away' ? 'far' : 'straight';
  }
  DOWN.forEach(function (c) { c.answer = c.options.indexOf(truth('down', c)); });
  UP.forEach(function (c) { c.answer = c.options.indexOf(truth('up', c)); });
  /** Tasks finished with these cases right. */
  function finished(kind, ok) {
    function has(list) { return list.every(function (k) { return ok[k]; }); }
    if (Object.keys(ok).length < NEED) return [];
    if (kind === 'down') return ['less'].concat(has(['d2', 'd5']) ? ['zero'] : [], has(['d3', 'd6']) ? ['glass'] : []);
    return ['reverse'].concat(has(['u2', 'u5']) ? ['tir'] : []);
  }
  model.marks = marks; model.DOWN = DOWN; model.UP = UP; model.OPT = OPT; model.NEED = NEED; model.truth = truth; model.finished = finished;

  function deg(x) { return Math.round(x) + '°'; }
  function why(kind, c) {
    var s = model.state(c.i, c.m, kind === 'down' ? 'in' : 'out'), m = MEDIA[c.m].name, i = deg(c.i), r = s.tir ? '' : deg(s.r);
    if (c.id === 'd4') return { vi: 'i lớn lên thì r cũng lớn lên, từ 35° thành ' + r + '. Nhưng r vẫn nhỏ hơn i.', en: 'When i grows, r grows too, from 35° to ' + r + '. But r is still smaller than i.' };
    if (c.id === 'd3') return { vi: 'Thuỷ tinh có chiết suất lớn hơn nước, tia gãy nhiều hơn: r ≈ ' + r + ' thay vì 35°.', en: 'Glass has a higher index than water, so the ray bends more: r ≈ ' + r + ' instead of 35°.' };
    if (c.id === 'u3') return { vi: 'Ra khỏi thuỷ tinh, tia gãy nhiều hơn khi ra khỏi nước: r ≈ ' + r + ' thay vì 42°.', en: 'Leaving glass, the ray bends more than when leaving water: r ≈ ' + r + ' instead of 42°.' };
    if (c.id === 'u6') return { vi: 'Đi ngược lại, ánh sáng theo đúng đường cũ.', en: 'Going back, light follows the same path.' };
    if (s.tir) return { vi: 'Góc tới ' + i + ' quá lớn, ánh sáng bị hắt lại hết vào ' + m.vi + '. Bài sau con sẽ học kĩ hơn.', en: 'At ' + i + ' the angle is too large: all the light bounces back into the ' + m.en + '. The next lesson explains this.' };
    if (c.i === 0) return { vi: 'Tia tới nằm ngay trên pháp tuyến: i = 0° thì r = 0°.', en: 'The ray comes in along the normal: i = 0° gives r = 0°.' };
    return kind === 'down' ? { vi: 'i = ' + i + ' mà r chỉ ≈ ' + r + '. Vào ' + m.vi + ', r nhỏ hơn i.', en: 'i = ' + i + ' but r is only ≈ ' + r + '. Going into ' + m.en + ', r is smaller than i.' }
      : { vi: 'i = ' + i + ' mà r ≈ ' + r + '. Từ ' + m.vi + ' ra không khí, r lớn hơn i.', en: 'i = ' + i + ' but r ≈ ' + r + '. From ' + m.en + ' into air, r is larger than i.' };
  }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }

  /* ---------- picture ---------- */
  var RED = '#b91c1c', BLUE = '#1d4ed8', GREY = '#64748b', FILL = { water: '#cfe8fc', glass: '#d5f5ef' };
  function f1(x) { return String(Math.round(x * 100) / 100); }
  function line(a, b, color, w, extra) {
    return '<line x1="' + f1(a.x) + '" y1="' + f1(a.y) + '" x2="' + f1(b.x) + '" y2="' + f1(b.y) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function arrowAt(a, b, color, t) {
    var u = Math.atan2(b.y - a.y, b.x - a.x), x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
    return '<polygon points="' + [[13, 0], [-7, 10], [-7, -10]].map(function (p) { return f1(x + p[0] * Math.cos(u) - p[1] * Math.sin(u)) + ',' + f1(y + p[0] * Math.sin(u) + p[1] * Math.cos(u)); }).join(' ') + '" fill="' + color + '"/>';
  }
  /** o: { kind, m, i, side, ref, open, dots } */
  function draw(o) {
    var S = KL.svg, X = 200, Y = 132, L = 108, down = o.kind === 'down', from = o.side === 'right' ? 'right' : 'left', to = from === 'left' ? 'right' : 'left';
    var s = model.state(o.i, o.m, down ? 'in' : 'out'), I = { x: X, y: Y }, src = down ? 'up' : 'down', dst = down ? 'down' : 'up';
    function P(len, d, v, h) { return model.rayPoint(X, Y, len, d, v, h); }
    function arc(r, d, v, h, color) {
      if (d < 1) return '';
      var mid = v === 'up' ? 90 : 270, end = mid + (v === 'up' ? 1 : -1) * (h === 'left' ? d : -d);
      return '<path d="' + S.arcPath(X, Y, r, mid, end) + '" fill="none" stroke="' + color + '" stroke-width="3.5"/>';
    }
    function big(x, y, vi, en, color, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: color, anchor: anchor }); }
    var g = '<rect width="400" height="278" rx="16" fill="#f8fafc"/><rect y="' + Y + '" width="400" height="' + (278 - Y) + '" fill="' + FILL[o.m] + '"/>' +
      line({ x: 0, y: Y }, { x: 400, y: Y }, '#334155', 3) + line({ x: X, y: 12 }, { x: X, y: 266 }, '#475569', 2.5, ' class="normal" stroke-dasharray="8 7"');
    if (o.ref) {
      var rs = model.state(o.ref.i, o.ref.m, down || o.ref.down ? 'in' : 'out'), dash = ' stroke-dasharray="7 6"';
      if (o.ref.down) g += line(P(L, rs.i, 'up', to), I, GREY, 4, ' class="ref"' + dash) + line(I, P(L, rs.r, 'down', from), GREY, 4, ' class="ref"' + dash);
      else { if (o.ref.both) g += line(P(L, rs.i, src, from), I, GREY, 4, ' class="ref"' + dash); g += line(I, P(L, rs.r, dst, to), GREY, 4, ' class="ref"' + dash); }
    } else if (o.dots && o.i > 0) g += line(I, P(L, o.i, dst, to), '#94a3b8', 3.5, ' class="straight" stroke-dasharray="1 9"');
    var A = P(L, o.i, src, from);
    g += line(A, I, RED, 6, ' class="ray" data-kind="incident"') + arrowAt(A, I, RED, 0.5) + arc(40, o.i, src, from, RED);
    if (o.open) {
      if (o.i > 0) g += line(I, P(L * 0.8, o.i, src, to), RED, s.tir ? 6 : 2.5, ' class="ray" data-kind="reflected"' + (s.tir ? '' : ' stroke-dasharray="3 8"'));
      if (!s.tir) { var B = P(L, s.r, dst, to); g += line(I, B, BLUE, 6, ' class="ray" data-kind="refracted"') + arrowAt(I, B, BLUE, 0.62) + arc(34, s.r, dst, to, BLUE); }
    }
    var it = 'i = ' + deg(o.i), rt = 'r ≈ ' + (s.tir ? '' : deg(s.r));
    if (s.r === 0) rt = 'r = 0°';
    g += big(16, down ? 32 : 246, it, it, RED, 'start');
    if (o.open && !s.tir) g += big(16, down ? 246 : 32, rt, rt, BLUE, 'start');
    var name = MEDIA[o.m].name;
    return g + big(388, 32, 'không khí', 'air', '#0f172a', 'end') + big(388, 246, name.vi, name.en, '#0f172a', 'end');
  }
  model.draw = function (o) { return draw(o); };

  function rayTable(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9rf-w', '.p9rf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9rf .wk-seg button{min-height:46px;min-width:48px}.p9rf .wk-group{margin-top:.6rem}.p9rf input[type=range]{width:100%;max-width:340px;min-height:46px}');
    var GAMES = { down: { cases: DOWN }, up: { cases: UP } }, wrap = h('div.p9rf'), redraw = [], mode = 'down', tip = null;
    Object.keys(GAMES).forEach(function (k) { var g = GAMES[k]; g.book = marks(g.cases.map(function (c) { return c.id; })); g.at = 0; g.pick = null; g.note = null; });
    host.appendChild(wrap);
    function ready() { return GAMES.down.book.count() >= NEED && GAMES.up.book.count() >= NEED; }

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var NAMES = { down: { vi: 'Đi xuống', en: 'Going down' }, up: { vi: 'Đi lên', en: 'Going up' }, free: { vi: 'Tự thử', en: 'Free play' } };
    wrap.appendChild(seg('mode', { vi: 'Con chọn phần nào?', en: 'Which part?' }, ['down', 'up', 'free'], function (v) { return { pressed: mode === v, label: NAMES[v] }; }, function (v) {
      tip = null;
      if (v === 'free' && !ready()) { tip = { vi: 'Con đoán đúng 4 trường hợp ở cả hai phần đầu thì phần này mở.', en: 'Get 4 cases right in both of the first two parts to open this one.' }; return; }
      mode = v;
    }));
    var tipBox = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'tip' });
    wrap.appendChild(tipBox);
    redraw.push(function () { tipBox.hidden = !tip; clear(tipBox); if (tip) tipBox.appendChild(bi(tip)); });

    function guess(k, i) {
      var g = GAMES[k], c = g.cases[g.at], b = g.book;
      if (b.ok[c.id]) { g.note = { vi: 'Trường hợp này con đoán đúng rồi. Chọn số khác nhé.', en: 'You already have this one. Pick another number.' }; return; }
      if (b.lock[c.id]) { g.note = { vi: 'Trường hợp này đang để sau. Con đoán đúng một số mới đã.', en: 'This one is waiting. Get a new number right first.' }; return; }
      if (g.pick !== null) { g.note = { vi: 'Số này vừa hiện kết quả. Con chọn lại số này ở hàng trên để đoán lại, hoặc chọn số khác.', en: 'This one has just been shown. Pick its number again above to guess again, or pick another.' }; return; }
      var right = i === c.answer, res = b.guess(c.id, right);
      g.pick = i;
      g.note = join(join({ vi: right ? 'Đúng.' : 'Chưa đúng.', en: right ? 'Right.' : 'Not yet.' }, why(k, c)),
        right ? (res.freed ? { vi: 'Số đoán sai lúc trước đã mở lại.', en: 'The number you missed is open again.' } : null)
          : res.reopened ? { vi: 'Con được đoán lại tất cả các số còn lại.', en: 'You can try all the remaining numbers again.' }
            : { vi: 'Con đoán đúng một số mới rồi quay lại số này.', en: 'Get a new number right, then come back to this one.' });
      finished(k, b.ok).forEach(function (t) { ctx.done(t); });
    }
    function panel(k, alt) {
      var g = GAMES[k], pic = S.create(400, 278, { alt: alt }), ask = h('div.wk-readout', { 'data-role': 'ask-' + k }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + k }), asked = -1;
      pic.setAttribute('data-role', 'picture');
      var node = h('div', { 'data-role': 'panel-' + k }, [
        seg(k + '-case', { vi: 'Chọn một trường hợp', en: 'Pick a case' }, g.cases.map(function (_, i) { return i; }), function (i) {
          var id = g.cases[i].id, m = g.book.ok[id] ? 'ok' : g.book.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: g.at === i, mark: m, label: { vi: t, en: t } };
        }, function (i) { g.at = i; g.pick = null; g.note = null; }),
        ask, pic,
        seg(k + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: g.pick === i, label: OPT[g.cases[g.at].options[i]] }; }, function (i) { guess(k, i); }),
        msg]);
      redraw.push(function () {
        node.hidden = mode !== k;
        var c = g.cases[g.at];
        if (asked !== g.at) { clear(ask).appendChild(bi(c.ask)); asked = g.at; }
        pic.innerHTML = draw({ kind: k, m: c.m, i: c.i, side: c.side, ref: c.ref, dots: true, open: g.pick !== null });
        clear(msg).appendChild(bi(g.note || { vi: 'Con đoán rồi mới thấy tia sáng. Đã đúng ' + g.book.count() + ' trường hợp.', en: 'Guess first, then you see the ray. Right so far: ' + g.book.count() + '.' }));
      });
      return node;
    }
    wrap.appendChild(panel('down', { vi: 'Không khí ở trên, nước hoặc thuỷ tinh ở dưới, pháp tuyến nét đứt và tia tới; đoán xong mới hiện tia khúc xạ', en: 'Air above, water or glass below, the dashed normal and the incident ray; the refracted ray shows after the guess' }));
    wrap.appendChild(panel('up', { vi: 'Tia tới đi từ nước hoặc thuỷ tinh lên không khí; đoán xong mới hiện tia khúc xạ', en: 'The incident ray goes from water or glass up into air; the refracted ray shows after the guess' }));

    /* ---------- free ray table, open after both games ---------- */
    var st = { i: 40, m: 'water', kind: 'down' }, picF = S.create(400, 278, { alt: { vi: 'Bàn tia sáng, con tự đổi góc tới', en: 'Ray table, you change the angle of incidence' } }), out = h('div.wk-readout', { 'aria-live': 'polite', 'data-role': 'free-out' });
    picF.setAttribute('data-role', 'picture');
    var lab = { vi: 'Kéo để đổi góc tới i', en: 'Drag to change the angle of incidence i' };
    var input = h('input', { type: 'range', min: 0, max: 85, step: 5, value: st.i, 'data-role': 'free-i', 'aria-label': KL.i18n && KL.i18n.plain ? KL.i18n.plain(lab) : lab.vi, oninput: function () { st.i = Number(input.value); render(); } });
    var free = h('div', { 'data-role': 'panel-free' }, [
      seg('free-m', { vi: 'Chất ở dưới', en: 'Material below' }, ['water', 'glass'], function (v) { return { pressed: st.m === v, label: v === 'water' ? { vi: 'Nước (n ≈ 1,33)', en: 'Water (n ≈ 1.33)' } : { vi: 'Thuỷ tinh (n ≈ 1,52)', en: 'Glass (n ≈ 1.52)' } }; }, function (v) { st.m = v; }),
      seg('free-dir', { vi: 'Chiều ánh sáng', en: 'Direction of the light' }, ['down', 'up'], function (v) { return { pressed: st.kind === v, label: NAMES[v] }; }, function (v) { st.kind = v; }),
      picF, h('div.wk-group', null, [h('span.wk-label', null, [bi(lab)]), input]), out]);
    wrap.appendChild(free);
    redraw.push(function () {
      free.hidden = mode !== 'free';
      if (mode !== 'free') return;
      var s = model.state(st.i, st.m, st.kind === 'down' ? 'in' : 'out');
      picF.innerHTML = draw({ kind: st.kind, m: st.m, i: st.i, open: true });
      var r = s.tir ? null : model.num(s.r, 1), q = s.tir || !st.i ? null : model.num(model.ratio(st.i, s.r), 2, true);
      clear(out).appendChild(bi(s.tir ? { vi: 'i = ' + st.i + '°, không có tia khúc xạ.', en: 'i = ' + st.i + '°, no refracted ray.' }
        : join({ vi: 'i = ' + st.i + '°, r ≈ ' + r.vi + '°.', en: 'i = ' + st.i + '°, r ≈ ' + r.en + '°.' }, q ? { vi: 'sin i : sin r ≈ ' + q.vi, en: 'sin i / sin r ≈ ' + q.en } : null)));
    });

    function render() { redraw.forEach(function (fn) { fn(); }); }
    render();
    return { destroy: function () {} };
  }
  rayTable.model = model;
  KL.registerWidget('p9-refraction/ray-table', rayTable);
})(typeof window !== 'undefined' ? window : globalThis);
