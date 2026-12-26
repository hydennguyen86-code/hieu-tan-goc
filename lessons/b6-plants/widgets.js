/* b6-plants/dichotomous-key — which clue does the plant show, and which of the four plant groups is it in? The name comes after the answer.
 * Pure model (no DOM): groupOf({ vascular, seeds, flowers }) returns the group { id, vi, en }, or null; sampleOf(id) returns a sample, or null.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  /* A path written around (0, 0), moved to (x, y), k times as large; f = -1 mirrors it. */
  function sh(d, x, y, k, f) { return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (_, a, b) { return r1(x + a * k * (f || 1)) + ' ' + r1(y + b * k); }); }
  /* A leaf from (x, y), a = angle in degrees (0 = right, 90 = up). */
  function leaf(x, y, len, w, a, fill, stroke) {
    var c = Math.cos(a * Math.PI / 180), s = -Math.sin(a * Math.PI / 180);
    function p(u, v) { return r1(x + u * c - v * s) + ' ' + r1(y + u * s + v * c); }
    return blob('M ' + p(0, 0) + ' Q ' + p(len * 0.45, -w) + ' ' + p(len, 0) + ' Q ' + p(len * 0.45, w) + ' ' + p(0, 0) + ' Z', fill || '#4ade80', stroke || GREEN, 1.5);
  }
  var WOOD = '#92400e', SPORE = '#a16207', VES = '#0284c7';
  /* One moss plant; y = ground. */
  function mossOne(x, y, k) {
    var s = curve(sh('M 0 0 L -9 13 M 0 0 L 1 16 M 0 0 L 9 12', x, y, k), WOOD, 1.5);
    [[-1, 0], [1, -4], [-1, -9], [1, -13], [-1, -18], [1, -22], [-1, -26], [1, -30]].forEach(function (c) { s += leaf(x, y + c[1] * k, 14 * k, 5 * k, c[0] > 0 ? 35 : 145, '#4ade80'); });
    return s + curve(sh('M 0 0 L 0 -34', x, y, k), GREEN, 2.5) + curve(sh('M 0 -34 L 1 -56', x, y, k), SPORE, 2) + oval(x + 1 * k, y - 61 * k, 4.5 * k, 7 * k, '#eab308', SPORE, 1.5);
  }
  /* A leaf cut into many leaflets, from (x, y); bend moves its middle. */
  function frond(x, y, len, a, bend, fill, dots) {
    var c = Math.cos(a * Math.PI / 180), n = -Math.sin(a * Math.PI / 180), out = '', back = '', spots = '', N = Math.max(6, Math.round(len / 9));
    function q2(t) { var u = t * len, v = bend * 4 * t * (1 - t); return [x + u * c + v * n, y + u * n - v * c]; }
    for (var i = 1; i <= N; i++) {
      var t = 0.12 + 0.86 * i / N, p = q2(t), e = q2(t - 0.02), dir = Math.atan2(-(p[1] - e[1]), p[0] - e[0]) * 180 / Math.PI, L = len * 0.24 * (1.12 - t);
      [58, -58].forEach(function (d) {
        out += leaf(p[0], p[1], L, L * 0.28, dir + d, fill || '#22c55e');
        if (dots) [0.35, 0.68].forEach(function (f) { spots += dot(p[0] + L * f * Math.cos((dir + d) * Math.PI / 180), p[1] - L * f * Math.sin((dir + d) * Math.PI / 180), 2.6, SPORE); });
      });
    }
    var a0 = q2(0), a1 = q2(1), m = q2(0.5);
    back = curve('M ' + r1(a0[0]) + ' ' + r1(a0[1]) + ' Q ' + r1(2 * m[0] - (a0[0] + a1[0]) / 2) + ' ' + r1(2 * m[1] - (a0[1] + a1[1]) / 2) + ' ' + r1(a1[0]) + ' ' + r1(a1[1]), '#166534', 2.5);
    return out + back + spots;
  }
  function roots(x, y, k) { return curve(sh('M 0 0 Q -4 12 -22 20 M -10 13 L -14 26 M 0 0 L 2 28 M 0 0 Q 6 12 24 18 M 11 12 L 16 25', x, y, k), WOOD, 2.5); }
  /* A pine cone, scales a little open; x, y = middle. */
  function cone(x, y, k) {
    var s = oval(x, y, 20 * k, 30 * k, '#78350f', '#451a03', 2);
    [[0, -22, 1], [-9, -13, 1], [9, -13, 1], [-15, -2, 1], [0, -2, 1], [15, -2, 1], [-11, 10, 1], [11, 10, 1], [0, 21, 1]].forEach(function (c) { s += blob(sh('M -9 0 Q -8 -10 0 -11 Q 8 -10 9 0 Q 0 7 -9 0 Z', x + c[0] * k, y + c[1] * k, k), '#b45309', '#451a03', 1.5); });
    return s;
  }
  function needles(x, y, k, a) { var d = ''; for (var i = -3; i <= 3; i++) { var r = (a + i * 15) * Math.PI / 180; d += 'M ' + r1(x) + ' ' + r1(y) + ' L ' + r1(x + 26 * k * Math.cos(r)) + ' ' + r1(y - 26 * k * Math.sin(r)) + ' '; } return curve(d, '#15803d', 2.2); }
  function flower(x, y, r, col, mid) { var s = ''; for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; s += oval(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r * 0.44, r * 0.44, col, '#94a3b8', 1.2); } return s + dot(x, y, r * 0.3, mid || '#facc15', RUST, 1.2); }
  /* A cut stem: with tubes (blue rings) or without. */
  function cutStem(x, y, r, tubes) {
    var s = dot(x, y, r, '#d9f99d', '#4d7c0f', 3);
    if (tubes) for (var i = 0; i < 8; i++) s += '<circle class="vessel" cx="' + r1(x + r * 0.64 * Math.cos(i * Math.PI / 4)) + '" cy="' + r1(y + r * 0.64 * Math.sin(i * Math.PI / 4)) + '" r="' + r1(r * 0.13) + '" fill="#e0f2fe" stroke="' + VES + '" stroke-width="3"/>';
    return s;
  }
  function seed(x, y, k, col) { return '<ellipse class="seed" cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(5 * k) + '" ry="' + r1(8 * k) + '" fill="' + (col || '#f59e0b') + '" stroke="#78350f" stroke-width="1.8"/>'; }
  /* A spore case that has just opened. */
  function sporeCase(x, y, k) {
    var s = curve(sh('M 0 34 L 0 8', x, y, k), SPORE, 3) + blob(sh('M -10 8 Q -14 -8 -7 -14 L 7 -14 Q 14 -8 10 8 Q 0 14 -10 8 Z', x, y, k), '#eab308', SPORE, 2);
    [[-3, -21], [6, -25], [-11, -28], [15, -20], [1, -31], [-18, -20], [12, -32]].forEach(function (p) { s += '<circle class="spore" cx="' + r1(x + p[0] * k) + '" cy="' + r1(y + p[1] * k) + '" r="2" fill="' + SPORE + '"/>'; });
    return s;
  }
  function podOpen(x, y, k) { return blob(sh('M -34 -12 Q -6 -34 35 8 Q -4 30 -34 -12 Z', x, y, k), '#bef264', GREEN, 3) + [[-17, -9], [-3, -4], [11, 2]].map(function (p) { return seed(x + p[0] * k, y + p[1] * k, 0.85 * k, '#fef3c7'); }).join(''); }
  function crown(x, y, k, n, col) { var s = ''; for (var i = 0; i < n; i++) { var a = 8 + i * 164 / (n - 1); s += frond(x, y, 62 * k, a, (a < 90 ? 9 : -9) * k, col); } return s; }
  function bean(x, y) {
    var s = roots(x, y, 0.8) + curve('M ' + x + ' ' + y + ' Q ' + (x - 8) + ' ' + (y - 50) + ' ' + (x + 4) + ' ' + (y - 104), GREEN, 4);
    [[-4, -40, 160], [-3, -62, 20], [0, -84, 155], [4, -104, 60]].forEach(function (c) { [0, 45, -45].forEach(function (d) { s += leaf(x + c[0], y + c[1], 26, 11, c[2] + d, '#4ade80'); }); });
    return s + blob(sh('M 0 0 Q 26 4 34 34 Q 12 26 0 0 Z', x - 2, y - 42, 1), '#a3e635', GREEN, 2) + flower(x - 32, y - 92, 10, '#ffffff');
  }
  function mossClump(x, y) { return mossOne(x - 34, y, 0.95) + mossOne(x - 12, y, 1.1) + mossOne(x + 12, y, 1) + mossOne(x + 34, y, 0.9); }
  /* Water clover: four leaflets on a thin stalk, spore cases near the ground. */
  function clover(x, y) {
    var s = curve('M ' + (x - 48) + ' ' + y + ' H ' + (x + 48), '#65a30d', 4) + roots(x - 30, y, 0.7) + roots(x + 26, y, 0.7);
    [[-30, 78], [26, 96], [0, 56]].forEach(function (c) {
      var u = x + c[0], v = y - c[1]; s += curve('M ' + u + ' ' + y + ' V ' + v, '#65a30d', 2.5);
      [45, 135, 225, 315].forEach(function (a) { s += leaf(u, v, 22, 13, a, '#4ade80'); });
    });
    return s + oval(x - 22, y - 6, 5, 6.5, SPORE, INK, 1.5) + oval(x + 34, y - 6, 5, 6.5, SPORE, INK, 1.5);
  }
  function cycad(x, y) { return roots(x, y, 0.8) + box(x - 15, y - 46, 30, 48, '#a16207', INK, 5) + curve('M ' + (x - 14) + ' ' + (y - 34) + ' H ' + (x + 14) + ' M ' + (x - 14) + ' ' + (y - 20) + ' H ' + (x + 14) + ' M ' + (x - 14) + ' ' + (y - 8) + ' H ' + (x + 14), '#451a03', 1.5) + crown(x, y - 46, 0.98, 7, '#15803d'); }
  function areca(x, y) { return roots(x, y, 0.7) + box(x - 4, y - 80, 8, 82, '#a8a29e', INK, 2) + crown(x, y - 80, 0.78, 7, '#22c55e') + [[-10, 0], [-3, 6], [5, 5], [11, -1], [-7, 11], [7, 12]].map(function (p) { return dot(x + p[0], y - 66 + p[1], 5, '#fb923c', RUST); }).join(''); }
  /* What each zoom circle shows. */
  function zoomSpore(x, y) { return sporeCase(x, y + 4, 1); }
  function zoomSorus(x, y) { return oval(x, y, 20, 27, SPORE, INK, 2) + oval(x, y, 14, 21, '#fef3c7', SPORE, 1.5) + [[-5, -10], [4, -12], [-7, 0], [2, -2], [7, 5], [-3, 9], [4, 13]].map(function (p) { return '<circle class="spore" cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="2.4" fill="' + SPORE + '"/>'; }).join(''); }
  function zoomScale(x, y) { return curve('M ' + x + ' ' + (y + 34) + ' V ' + (y - 6), '#ca8a04', 7) + [[-14, 6], [14, 6], [-15, -9], [15, -9]].map(function (p) { return seed(x + p[0], y + p[1], 1.05, '#f97316'); }).join('') + [60, 78, 96, 114, 132].map(function (a) { return leaf(x, y - 12, 25, 4, a - 6, '#fde68a', '#ca8a04'); }).join(''); }
  function zoomNut(x, y) { return blob('M ' + (x - 23) + ' ' + y + ' Q ' + (x - 20) + ' ' + (y - 33) + ' ' + x + ' ' + (y - 34) + ' Q ' + (x + 20) + ' ' + (y - 33) + ' ' + (x + 23) + ' ' + y + ' Q ' + (x + 18) + ' ' + (y + 32) + ' ' + x + ' ' + (y + 33) + ' Q ' + (x - 18) + ' ' + (y + 32) + ' ' + (x - 23) + ' ' + y + ' Z', '#fb923c', RUST, 2.5) + oval(x, y, 15, 24, '#fef3c7', RUST, 1.5) + seed(x, y + 2, 1.7, '#a16207'); }
  function zoomPod(x, y) { return podOpen(x, y, 1); }
  function pineTree(x, y) {
    var s = roots(x, y, 0.7) + box(x - 6, y - 108, 12, 110, WOOD, INK, 3);
    [[-34, 44], [-60, 38], [-82, 30], [-102, 20]].forEach(function (c) { [1, -1].forEach(function (f) {
      s += curve('M ' + x + ' ' + (y + c[0]) + ' L ' + (x + f * c[1]) + ' ' + (y + c[0] - 9), WOOD, 3);
      [0.5, 1].forEach(function (t) { s += needles(x + f * c[1] * t, y + c[0] - 9 * t, 0.62, 90 - f * 25); });
    }); });
    return s + needles(x, y - 108, 0.55, 90) + cone(x + 36, y - 28, 0.42) + cone(x - 30, y - 50, 0.38);
  }
  function zoomCone(x, y) { return blob(sh('M -32 -8 Q -26 -34 0 -34 Q 26 -34 32 -8 Q 28 18 0 34 Q -28 18 -32 -8 Z', x, y, 1), '#b45309', '#451a03', 2.5) + seed(x - 11, y - 4, 1.2) + seed(x + 11, y - 4, 1.2); }
  /* Evidence seen in the zoom circles. */
  var FEATURES = {
    sporePlain: { vi: 'Có bào tử, thân không có mạch dẫn', en: 'Spores, no vessels in the stem' },
    sporeTubes: { vi: 'Có bào tử, thân có mạch dẫn', en: 'Spores, vessels in the stem' },
    seedOpen: { vi: 'Có hạt, hạt nằm lộ ra ngoài', en: 'Seeds, lying out in the open' },
    seedClosed: { vi: 'Có hạt, hạt nằm trong quả', en: 'Seeds, shut inside a fruit' }
  };
  var GROUPS = {
    moss: { id: 'moss', vi: 'Rêu', en: 'Mosses' },
    fern: { id: 'fern', vi: 'Dương xỉ', en: 'Ferns' },
    gymnosperm: { id: 'gymnosperm', vi: 'Hạt trần', en: 'Gymnosperms' },
    angiosperm: { id: 'angiosperm', vi: 'Hạt kín', en: 'Angiosperms' }
  };
  /* The key of the lesson: traits = { vascular, seeds, flowers }. */
  function groupOf(t) {
    if (!t) return null;
    if (!t.vascular) return t.seeds || t.flowers ? null : GROUPS.moss;
    if (!t.seeds) return t.flowers ? null : GROUPS.fern;
    return t.flowers ? GROUPS.angiosperm : GROUPS.gymnosperm;
  }
  var SPORES = { vi: 'Bào tử', en: 'Spores' }, SEEDS = { vi: 'Hạt', en: 'Seeds' };
  var SAMPLES = {
    bean: { group: 'angiosperm', feature: 'seedClosed', others: ['seedOpen', 'sporeTubes'], start: 1, name: { vi: 'Cây đậu', en: 'Bean plant' }, plant: bean, zoom: zoomPod, part: SEEDS,
      note: { vi: 'Hoa tàn thì thành quả, hạt nằm bên trong quả.', en: 'The flower turns into a pod with the seeds inside.' } },
    clover: { group: 'fern', feature: 'sporeTubes', others: ['sporePlain', 'seedClosed'], start: 0, name: { vi: 'Cỏ bợ', en: 'Water clover' }, plant: clover, zoom: zoomSorus, part: SPORES,
      note: { vi: 'Lá nhìn giống cỏ ba lá, nhưng cây này không có hoa và hạt.', en: 'The leaves look like clover, but this plant has no flowers or seeds.' } },
    cycad: { group: 'gymnosperm', feature: 'seedOpen', others: ['seedClosed', 'sporeTubes'], start: 2, name: { vi: 'Vạn tuế', en: 'Sago cycad' }, plant: cycad, zoom: zoomScale, part: SEEDS,
      note: { vi: 'Nhìn xa giống cây cau, nhưng hạt không có quả bọc.', en: 'From far away it looks like a palm, but no fruit covers the seeds.' } },
    moss: { group: 'moss', feature: 'sporePlain', others: ['sporeTubes', 'seedOpen'], start: 1, name: { vi: 'Rêu tường', en: 'Wall moss' }, plant: mossClump, zoom: zoomSpore, part: SPORES, plain: true,
      note: { vi: 'Cây chỉ cao một, hai xăng-ti-mét.', en: 'It is only one or two centimetres tall.' } },
    areca: { group: 'angiosperm', feature: 'seedClosed', others: ['sporeTubes', 'seedOpen'], start: 0, name: { vi: 'Cây cau', en: 'Areca palm' }, plant: areca, zoom: zoomNut, part: SEEDS,
      note: { vi: 'Quả cau cắt đôi có một hạt ở giữa.', en: 'An areca fruit cut in half has one seed in the middle.' } },
    pine: { group: 'gymnosperm', feature: 'seedOpen', others: ['sporePlain', 'seedClosed'], start: 2, name: { vi: 'Cây thông', en: 'Pine' }, plant: pineTree, zoom: zoomCone, part: SEEDS,
      note: { vi: 'Hạt nằm trên vảy của nón, không có quả bọc.', en: 'The seeds lie on the scales of the cone, with no fruit around them.' } }
  };
  var ORDER = Object.keys(SAMPLES);
  function sampleOf(id) { return Object.prototype.hasOwnProperty.call(SAMPLES, id) ? SAMPLES[id] : null; }

  /* First predictions only. rec[key]: 'right', 'missed' (closed) or nothing (open).
   * A right answer on an open case opens the missed ones again. When everything left has been missed, all of it opens
   * again, except the case just seen (if there is another one), so a pupil is never stuck. */
  function createTrack(keys) {
    var rec = {};
    return {
      state: function (k) { return rec[k] || 'open'; },
      answer: function (k, ok) {
        if (rec[k]) return 'closed';
        rec[k] = ok ? 'right' : 'missed';
        var left = keys.filter(function (x) { return rec[x] !== 'right'; });
        if (ok) { left.forEach(function (x) { delete rec[x]; }); return 'right'; }
        if (!left.every(function (x) { return rec[x]; })) return 'missed';
        left.forEach(function (x) { if (x !== k || left.length === 1) delete rec[x]; });
        return 'reopened';
      }
    };
  }
  /* Place of the right button among n: never where the last press was, nor where a steady rhythm (0, 1, 2 ... or 2, 1, 0 ...) goes next. */
  function spot(hist, n, start) {
    if (!hist.length) return start % n;
    var last = hist[hist.length - 1], step = hist.length > 1 ? last - hist[hist.length - 2] : 0, next = ((last + step) % n + n) % n, free = [];
    for (var i = 0; i < n; i++) if (i !== last && i !== next) free.push(i);
    return free[start % free.length];
  }
  function lineUp(keys, right, at) { var rest = keys.filter(function (k) { return k !== right; }); rest.splice(at, 0, right); return rest; }
  function renderSvg(key, revealed) {
    var s = SAMPLES[key], n = ORDER.indexOf(key) + 1;
    return svgWrap(240, box(8, 6, 384, 176, '#ffffff', '#94a3b8', 10) + s.plant(80, 142) + cutStem(206, 66, 42, !s.plain) + dot(324, 66, 46, '#f0f9ff', LINE, 3) + s.zoom(324, 66) +
      T(206, 138, 'Thân cắt', 'Cut stem') + T(324, 138, s.part.vi, s.part.en) + (revealed ? T(200, 206, s.name.vi, s.name.en, { fill: GREEN }) : T(200, 206, 'Mẫu ' + n, 'Sample ' + n)));
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-pl-key',
      '.b6pl-wrap{display:flex;flex-direction:column;gap:.55rem}.b6pl-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.b6pl-wrap .wk-seg button{min-height:44px;min-width:44px}.b6pl-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(ORDER), found = {}, right = 0, cur = ORDER[0], shown = false, feat = null, guess = null;
    var svgHost = h('div.b6pl-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var pickRow = h('div.wk-seg'), pickBtns = {}, marks = {};
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    ORDER.forEach(function (k, i) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      pickBtns[k] = h('button', { type: 'button', 'data-role': 'pick-' + k, onclick: function () { select(k); } }, [bi({ vi: 'Mẫu ' + (i + 1), en: 'Sample ' + (i + 1) }), marks[k]]);
      pickRow.appendChild(pickBtns[k]);
    });
    /* A row of answers that changes its order for every sample. */
    function answers(words, role, press) {
      var row = h('div.wk-seg'), btns = {}, hist = [], order = [];
      Object.keys(words).forEach(function (w) { btns[w] = h('button', { type: 'button', 'data-role': role + w, onclick: function () { hist.push(order.indexOf(w)); press(w); } }, bi(words[w])); });
      return {
        row: row,
        arrange: function (list, right, start) { order = lineUp(list, right, spot(hist, list.length, start)); ui.clear(row); order.forEach(function (w) { row.appendChild(btns[w]); }); },
        mark: function (w) { order.forEach(function (x) { btns[x].setAttribute('aria-pressed', String(x === w)); }); }
      };
    }
    var feats = answers(FEATURES, 'trait-', function (f) {
      if (closed()) return again();
      feat = f; draw();
      say('Con đã chọn dấu hiệu. Giờ con chọn nhóm.', 'You chose a clue. Now choose the group.');
    });
    var groups = answers(GROUPS, 'guess-', function (g) {
      if (closed()) return again();
      if (!feat) return say('Con chọn dấu hiệu nhìn thấy trong hình trước đã.', 'First choose the clue you see in the picture.');
      check(g);
    });
    function closed() { return shown || track.state(cur) !== 'open'; }
    function again() { shown = true; draw(); say('Kết quả của mẫu này đã hiện nên lần này không tính. Con chọn mẫu khác nhé.', 'This result has already been shown, so this does not count. Pick another sample.'); }
    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      ORDER.forEach(function (k) {
        pickBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      feats.mark(feat); groups.mark(guess);
    }
    function select(k) {
      var s = SAMPLES[k]; cur = k; feat = guess = null; shown = track.state(k) !== 'open';
      feats.arrange([s.feature].concat(s.others), s.feature, s.start); groups.arrange(Object.keys(GROUPS), s.group, s.start + 1); draw();
      if (track.state(k) === 'missed') say('Mẫu này con đã xem kết quả. Con làm đúng một mẫu mới trước, rồi nó mở lại.', 'You have seen this result. Get a new sample right first; then this one opens again.');
      else if (shown) say('Mẫu này con đã làm đúng rồi. Con thử mẫu khác nhé.', 'You already got this one right. Try another sample.');
      else say('Con nhìn kĩ hai hình phóng to rồi chọn dấu hiệu.', 'Look closely at the two zoomed pictures, then choose the clue.');
    }
    function check(g) {
      var s = SAMPLES[cur], out = track.answer(cur, feat === s.feature && g === s.group), end;
      guess = g; shown = true;
      if (out === 'right') {
        right++; found[s.group] = true;
        var kinds = Object.keys(found).length;
        if (right >= 2) ctx.done('try-two');
        if (kinds === Object.keys(GROUPS).length) ctx.done('try-all');
        say('Đúng ngay lần đầu! Đây là ' + low(s.name.vi) + ', thuộc nhóm ' + GROUPS[s.group].vi + '. ' + s.note.vi + ' Con đã nhận ra ' + kinds + '/4 nhóm.',
          'Right the first time! Name: ' + low(s.name.en) + '. Group: ' + low(GROUPS[s.group].en) + '. ' + s.note.en + ' Groups found: ' + kinds + '/4.');
      } else {
        end = out === 'missed' ? [' Con làm đúng một mẫu mới, rồi mẫu này mở lại.', ' Get a new sample right, then this one opens again.'] : [' Các mẫu chưa đúng đã mở lại, con chọn một mẫu nhé.', ' The samples you missed are open again; pick one.'];
        say('Chưa khớp. Đây là ' + low(s.name.vi) + ', thuộc nhóm ' + GROUPS[s.group].vi + '. ' + s.note.vi + end[0], 'Not a match. Name: ' + low(s.name.en) + '. Group: ' + low(GROUPS[s.group].en) + '. ' + s.note.en + end[1]);
      }
      draw();
    }
    function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }

    host.appendChild(h('div.b6pl-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một mẫu:', en: 'Step 1. Pick a sample:' })), pickRow, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Con thấy dấu hiệu nào trong hình?', en: 'Step 2. Which clue do you see?' })), feats.row,
      h('div.wk-label', null, bi({ vi: 'Bước 3. Mẫu này thuộc nhóm nào?', en: 'Step 3. Which group is it in?' })), groups.row, msg,
      h('div.wk-seg', null, h('button', { type: 'button', 'data-role': 'reset', onclick: function () {
        shown = false; feat = guess = null; draw();
        say('Đây là hình lúc đầu. Kết quả con đã xem vẫn được ghi nhớ.', 'This is the first picture. The results you have seen are still remembered.');
      } }, bi({ vi: 'Xem lại hình lúc đầu', en: 'See the first picture again' })))]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { groupOf: groupOf, sampleOf: sampleOf, SAMPLES: SAMPLES, ORDER: ORDER, FEATURES: FEATURES, GROUPS: GROUPS, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('b6-plants/dichotomous-key', mount);
})(typeof window !== 'undefined' ? window : globalThis);
