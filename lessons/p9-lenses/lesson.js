/* Lesson: p9-lenses. Thấu kính và kính lúp (Vật lí 9).
 * Nâng cấp v2 (12/2026). Nguồn đã đọc để kiểm, chỉ lấy dữ kiện, mọi hình và câu chữ tự viết:
 * - Chương trình GDPT 2018, KHTN 9 (thấu kính, kính lúp).
 * - Che một nửa thấu kính, ảnh vẫn đủ nhưng tối hơn: University of Colorado Boulder, Physics demos "Convex Lens",
 *   https://physicslabs.colorado.edu/demos/optics/geometrical-optics/thin-lens/convex-lens/ (đọc qua kết quả tìm kiếm 25/12/2026).
 * - Kính lúp gặp nắng gây cháy: Essex County Fire and Rescue Service, "Sunlight reflecting off magnifying glass causes fire",
 *   https://www.essex-fire.gov.uk/incidents/sunlight-reflecting-magnifying-glass-causes-fire-2025-01-07-15-57 (đọc qua kết quả tìm kiếm 25/12/2026).
 * Mọi ảnh trong hình tính bằng 1/f = 1/d + 1/d' (thấu kính phân kì: f âm); tests/p9-lenses.test.js đo lại từng tia. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  var INK = '#0f172a', AMBER = '#b45309', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', NAVY = '#1e3a8a', GREY = '#64748b';
  function r2(v) { return Math.round(v * 100) / 100; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  function dot(x, y, color) { return '<circle cx="' + r2(x) + '" cy="' + r2(y) + '" r="4.5" fill="' + (color || RED) + '"/>'; }
  /** Object or image: an arrow standing on the axis. */
  function stick(x, base, tip, color, cls, dash) {
    var s = tip < base ? 1 : -1, k = Math.min(9, Math.abs(base - tip) * 0.6);
    return line(x, base, x, tip, color, 5, cls, dash) + '<polyline points="' + r2(x - 7) + ',' + r2(tip + s * k) + ' ' + r2(x) + ',' + r2(tip) + ' ' + r2(x + 7) + ',' + r2(tip + s * k) + '" fill="none" stroke="' + color + '" stroke-width="4"/>';
  }
  /** Lens symbol: arrow heads point out for a converging lens, in for a diverging one. */
  function symbol(x, y, half, type) {
    var a = type === 'div' ? -12 : 12, t = y - half, b = y + half;
    return line(x, t, x, b, BLUE, 4, 'lens') + '<path d="M' + (x - 11) + ',' + (t + a) + ' L' + x + ',' + t + ' L' + (x + 11) + ',' + (t + a) + ' M' + (x - 11) + ',' + (b - a) + ' L' + x + ',' + b + ' L' + (x + 11) + ',' + (b - a) + '" fill="none" stroke="' + BLUE + '" stroke-width="4"/>';
  }
  /** Horizontal measure line with two end ticks. */
  function span(x1, x2, y) { return '<path d="M' + r2(x1) + ',' + (y - 6) + ' V' + (y + 6) + ' M' + r2(x2) + ',' + (y - 6) + ' V' + (y + 6) + ' M' + r2(x1) + ',' + y + ' H' + r2(x2) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }

  /** Object at distance d, height h, lens centre (x, y), focal length f (negative for a diverging lens): the image tip. */
  function tipOf(o) { var p = o.d * o.f / (o.d - o.f); return [o.x + p, o.y + o.h * p / o.d]; }
  /** The two special rays, drawn to the image (real) or on to x = o.to and traced back (virtual). */
  function twoRays(o) {
    var I = tipOf(o), x0 = o.x - o.d, y0 = o.y - o.h, m1 = o.h / o.f, m2 = o.h / o.d, real = I[0] > o.x, e1 = real ? I[0] : (o.to1 || o.to), e2 = real ? I[0] : o.to;
    var s = line(x0, y0, o.x, y0, AMBER, 3, 'in1') + line(o.x, y0, e1, y0 + m1 * (e1 - o.x), AMBER, 3, 'out1') + line(x0, y0, e2, y0 + m2 * (e2 - x0), GREEN, 3, 'ray2');
    if (!real) {
      var bx = o.f < 0 ? o.x + o.f : I[0];   // diverging: back to F, so that the pupil sees where the ray seems to start
      s += line(o.x, y0, bx, y0 + m1 * (bx - o.x), AMBER, 2.5, 'back1', true);
      if (o.f > 0) s += line(x0, y0, I[0], I[1], GREEN, 2.5, 'back2', true);
    }
    return s + stick(I[0], o.y, I[1], RED, 'image', !real) + stick(x0, o.y, y0, INK, 'object');
  }
  function bench(o, half, from, to) {
    var f = Math.abs(o.f);
    return line(from, o.y, to, o.y, GREY, 2, 'axis') + symbol(o.x, o.y, half, o.f < 0 ? 'div' : 'conv') + dot(o.x - f, o.y) + dot(o.x, o.y, BLUE) + dot(o.x + f, o.y);
  }

  /* ---------- hook: one magnifier, held close to a page and far from a tree ---------- */
  function glass(cx, cy, r, inside) {
    return '<path d="M' + r2(cx + r * 0.72) + ',' + r2(cy + r * 0.72) + ' l26,26" stroke="#78350f" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e0f2fe" stroke="#334155" stroke-width="6"/>' + inside;
  }
  var picHook = card(
    '<rect x="18" y="20" width="164" height="150" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    [40, 62, 128, 150].map(function (y) { return line(32, y, 168, y, '#cbd5e1', 5); }).join('') +
    glass(94, 92, 38, '<path d="M78,112 L94,70 L110,112 M84,98 H104" fill="none" stroke="#0f172a" stroke-width="6"/>') +
    '<rect x="218" y="20" width="164" height="150" rx="6" fill="#bae6fd" stroke="#92400e" stroke-width="5"/><path d="M221,150 H379" stroke="#65a30d" stroke-width="10"/>' +
    '<path d="M352,146 V122" stroke="#78350f" stroke-width="5"/><circle cx="352" cy="110" r="15" fill="#16a34a"/>' +
    glass(276, 92, 38, same(276, 100, '?', INK)) +
    lab(100, 204, 'Sách ở sát', 'Page up close') + lab(300, 204, 'Cây ở xa', 'Tree far away'), 238);

  /* ---------- chain ---------- */
  function convex(x, y, half, w) { return '<path class="glass" d="M' + x + ',' + (y - half) + ' Q' + (x + 2 * w) + ',' + y + ' ' + x + ',' + (y + half) + ' Q' + (x - 2 * w) + ',' + y + ' ' + x + ',' + (y - half) + ' Z" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>'; }
  function concave(x, y, half, edge, mid) { var c = 2 * mid - edge; return '<path class="glass" d="M' + (x - edge) + ',' + (y - half) + ' H' + (x + edge) + ' Q' + (x + c) + ',' + y + ' ' + (x + edge) + ',' + (y + half) + ' H' + (x - edge) + ' Q' + (x - c) + ',' + y + ' ' + (x - edge) + ',' + (y - half) + ' Z" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>'; }
  function beam(x, y, f, from, to) {
    return [-30, 0, 30].map(function (k) { return line(from, y + k, x, y + k, AMBER, 3, 'in') + line(x, y + k, to, y + k - k / f * (to - x), AMBER, 3, 'out'); }).join('');
  }
  var picTypes = card(convex(80, 84, 56, 13) + beam(80, 84, 80, 16, 186) + dot(160, 84) + concave(292, 84, 56, 15, 3) + beam(292, 84, -80, 222, 386) +
    lab(100, 176, 'Rìa mỏng', 'Thin edge', NAVY) + lab(300, 176, 'Rìa dày', 'Thick edge', AMBER), 212);

  /** Path of a level ray through a small glass prism (n = 1.5) with a level base: Snell's law at both faces. */
  function prismExit(apex, half, height, y) {
    var tilt = Math.atan(half / height), inner = tilt - Math.asin(Math.sin(tilt) / 1.5), out = Math.asin(1.5 * Math.sin(2 * tilt - Math.asin(Math.sin(tilt) / 1.5))) - tilt;
    var x1 = apex[0] - half * (y - apex[1]) / height, m = Math.tan(inner), k = half / height;
    var x2 = (apex[0] + k * (y - m * x1 - apex[1])) / (1 - k * m);
    return { x1: x1, x2: x2, y2: y + m * (x2 - x1), slope: Math.tan(out) };
  }
  var P = prismExit([176, 20], 30, 84, 66), meet = P.x2 + (130 - P.y2) / P.slope;
  var picPrisms = card('<polygon points="176,20 146,104 206,104" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/><rect x="146" y="108" width="60" height="44" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><polygon points="176,240 146,156 206,156" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>' +
    line(146, 104, 206, 104, RED, 6, 'foot') + line(146, 156, 206, 156, RED, 6, 'foot') + line(24, 130, 386, 130, AMBER, 3) +
    [1, -1].map(function (s) {
      function Y(y) { return 130 + s * (y - 130); }
      return line(24, Y(66), P.x1, Y(66), AMBER) + line(P.x1, Y(66), P.x2, Y(P.y2), AMBER) + line(P.x2, Y(P.y2), 386, Y(P.y2 + P.slope * (386 - P.x2)), AMBER, 3, 'out');
    }).join('') + dot(meet, 130) + lab(128, 92, 'đáy', 'base', RED, 'end'), 260);

  var W = { x: 170, y: 110, f: 90 };
  var picRays = card(bench(W, 66, 16, 384) + line(20, 60, 170, 60, AMBER, 3, 'in1') + line(170, 60, 368, 60 + 198 * 50 / 90, AMBER, 3, 'out1') + line(20, 160, 368, 160 - 348 / 3, GREEN, 3, 'ray2') +
    same(80, 100, 'F', RED) + same(153, 100, 'O', NAVY) + same(246, 134, 'F\'', RED) + span(170, 260, 184) + same(215, 212, 'f'), 226);

  var A = { x: 170, y: 90, f: 60, d: 110, h: 45 }, Ai = tipOf(A);
  var picReal = card('<rect class="screen" x="' + r2(Ai[0] - 3) + '" y="22" width="8" height="142" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>' + bench(A, 62, 16, 380) + twoRays(A) +
    same(60, 34, 'B') + same(60, 116, 'A') + same(110, 116, 'F', RED) + same(153, 116, 'O', NAVY) + same(247, 80, 'F\'', RED) + same(330, 80, 'A\'', RED) + same(330, 154, 'B\'', RED) + lab(352, 34, 'Màn', 'Screen', '#334155') + same(110, 196, 'd > f'), 212);

  var V = { x: 250, y: 140, f: 100, d: 60, h: 40, to: 356, to1: 384 };
  var picVirtual = card(bench(V, 70, 16, 384) + twoRays(V) + same(69, 48, 'B\'', RED) + same(100, 166, 'A\'', RED) + same(170, 130, 'B') + same(190, 166, 'A') + same(146, 166, 'F', RED) + same(233, 166, 'O', NAVY) + same(338, 164, 'F\'', RED) + same(70, 214, 'd < f'), 232);

  var D = { x: 230, y: 120, f: -100, d: 150, h: 60, to: 370, to1: 300 };
  var picDiverging = card(bench(D, 74, 16, 384) + twoRays(D) + same(80, 146, 'AB') + same(122, 146, 'F', RED) + same(170, 146, 'A\'B\'', RED) + same(214, 146, 'O', NAVY) + same(340, 146, 'F\'', RED), 212);

  var M = { x: 170, y: 104, f: 70, d: 130, h: 40 }, Mi = tipOf(M);
  var picMany = card(line(16, 104, 384, 104, GREY, 2, 'axis') + convex(170, 104, 82, 14) + [-64, -40, -14, 14, 40, 64].map(function (k) {
    return line(40, 64, 170, 104 + k, AMBER, 2.5, 'fan') + line(170, 104 + k, Mi[0], Mi[1], AMBER, 2.5, 'fan');
  }).join('') + dot(40, 64, INK) + dot(Mi[0], Mi[1]) + same(40, 48, 'B') + same(r2(Mi[0]) + 28, 158, 'B\'', RED), 202);

  var E = { x: 200, y: 90, f: 60, d: 120, h: 45 };
  var picEqual = card(bench(E, 62, 16, 384) + twoRays(E) + same(140, 116, 'F', RED) + same(276, 80, 'F\'', RED) + span(80, 200, 172) + span(200, 320, 172) + same(140, 200, 'd = 2f') + same(262, 200, 'd\' = 2f'), 216);

  function ant(x, y, k) {
    function e(dx, rx, ry) { return '<ellipse cx="' + r2(x + dx * k) + '" cy="' + y + '" rx="' + r2(rx * k) + '" ry="' + r2(ry * k) + '" fill="#7c2d12"/>'; }
    var legs = [-6, 0, 6].map(function (d) { return 'M' + r2(x + d * k * 0.6) + ',' + r2(y - 8 * k) + ' L' + r2(x + d * k * 0.3) + ',' + y + ' L' + r2(x + d * k * 0.6) + ',' + r2(y + 8 * k); }).join(' ');
    return '<path d="' + legs + '" fill="none" stroke="#7c2d12" stroke-width="' + r2(1.2 * k) + '"/>' + e(-8, 5.5, 4) + e(0, 3.5, 2.8) + e(7, 3.5, 3.2);
  }
  var picMagnifier = card(ant(60, 88, 1.4) + S.arrow(96, 88, 134, 88, GREY) + glass(214, 88, 60, ant(214, 88, 3.5)) + same(338, 84, 'd < f', NAVY), 176);
  /* Two magnifiers, 12 units for 1 cm: f = 10 cm and f = 2 cm. */
  function power(y, f, vi, en) {
    return convex(50, y, 30, f > 5 ? 5 : 11) + [-18, 0, 18].map(function (k) { return line(14, y + k, 50, y + k, AMBER, 3, 'in') + line(50, y + k, 50 + 12 * f, y, AMBER, 3, 'out'); }).join('') + dot(50 + 12 * f, y) + same(248, y + 8, 'f = ' + f + ' cm', NAVY) + (vi === en ? same(350, y + 8, vi, RED) : lab(350, y - 2, vi, en, RED));
  }
  var picPower = card(power(48, 10, '2,5x', '2.5x') + power(126, 2, '12,5x', '12.5x') + same(200, 196, 'G = 25/f', GREEN), 214);

  /* ---------- questions ---------- */
  /* p1: the pupil's drawing. Ray 1 is right; ray 2 bends at O to reach a point 80 behind the lens. */
  var picP1 = card(bench({ x: 190, y: 100, f: 60 }, 74, 16, 384) + line(90, 40, 190, 40, AMBER, 3, 'in1') + line(190, 40, 270, 120, AMBER, 3, 'out1') + line(90, 40, 190, 100, GREEN, 3, 'in2') + line(190, 100, 270, 120, GREEN, 3, 'out2') +
    stick(270, 100, 120, RED, 'image') + stick(90, 100, 40, INK, 'object') + same(140, 30, '①', AMBER) + same(110, 92, '②', GREEN) + same(130, 126, 'F', RED) + same(174, 126, 'O', NAVY) + same(270, 90, 'F\'', RED), 188);

  /* p3: a lamp shaped like a star, a lens with its upper half covered, an empty screen. */
  function star(cx, cy, R) { var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.42 : R; p.push(r2(cx + r * Math.cos(a)) + ',' + r2(cy + r * Math.sin(a))); } return p.join(' '); }
  var picP3 = card(line(16, 92, 384, 92, GREY, 2) + '<polygon points="' + star(60, 92, 32) + '" fill="#fde047" stroke="#a16207" stroke-width="3"/>' + convex(200, 92, 72, 15) +
    '<rect class="cover" x="168" y="16" width="20" height="76" fill="#475569"/><rect x="318" y="26" width="10" height="132" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' + same(352, 74, '?') +
    lab(60, 192, 'Đèn', 'Lamp') + lab(200, 192, 'Che nửa trên', 'Top half covered') + lab(338, 192, 'Màn', 'Screen'), 228);

  /* p4: 20 units for 1 cm. */
  var picP4 = card(line(24, 100, 296, 100, GREY, 2, 'axis') + symbol(130, 100, 76, 'conv') + line(24, 40, 130, 40, AMBER, 3, 'in1') + line(130, 40, 290, 80, AMBER, 3, 'out1') +
    '<path d="M42,46 V94 M290,84 V96" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + same(52, 78, '3 cm', INK, 'start') + same(340, 84, '1 cm') + span(130, 290, 152) + same(210, 184, '8 cm'), 200);

  /* p5: what goes in is parallel, what comes out spreads; the prisms inside are hidden. */
  var out5 = [1, -1].map(function (s) { return line(216, 104 - s * 46, 372, 104 - s * (46 + 156 * 0.24), AMBER, 3, 'out'); }).join('');
  var picP5 = card(line(20, 104, 372, 104, AMBER) + line(20, 58, 216, 58, AMBER) + line(20, 150, 216, 150, AMBER) + out5 + '<rect x="136" y="16" width="80" height="176" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' + same(176, 112, '?'), 208);

  /* p6: 12 units for 1 mm: 5 mm at the edge, 2 mm in the middle; both faces curve to the right. */
  var picP6 = card('<path class="glass" d="M150,56 H210 Q234,128 210,200 H150 Q246,128 150,56 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>' + span(150, 210, 40) + same(180, 28, '5 mm') + '<path d="M222,128 H262" stroke="' + INK + '" stroke-width="2"/>' + same(304, 136, '2 mm'), 216);

  /* ---------- summary ---------- */
  function row(k, type, when, whenEn, tip, dash, vi, en) {
    var y = 10 + 76 * k, m = y + 34;
    return '<rect x="8" y="' + y + '" width="384" height="68" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + symbol(32, m, type === 'div' ? 15 : 24, type) + (when === whenEn ? same(94, m + 8, when) : lab(94, m - 2, when, whenEn)) +
      stick(156, m + (tip > 0 ? -2 : 20), m + (tip > 0 ? -24 : -4), INK) + stick(184, m + (tip > 0 ? -2 : 20), m + (tip > 0 ? -2 + tip : 20 + tip), RED, '', dash) + lab(290, m - 2, vi, en, NAVY);
  }
  var picSummary = card(row(0, 'conv', 'd > f', 'd > f', 26, false, 'Thật, ngược', 'Real, inverted') + row(1, 'conv', 'd < f', 'd < f', -48, true, 'Ảo, lớn hơn', 'Virtual, larger') + row(2, 'div', 'mọi d', 'any d', -13, true, 'Ảo, nhỏ hơn', 'Virtual, smaller'), 238);

  KL.registerLesson({
    id: 'p9-lenses',
    version: 2,
    minutes: 30,
    summary: q(
      'Cùng một chiếc kính lúp, lúc thì phóng to chữ, lúc lại cho ảnh lộn ngược. Con vẽ hai tia sáng để biết trước ảnh sẽ thế nào.',
      'The same magnifier sometimes enlarges letters and sometimes turns things upside down. Draw two rays to know the image in advance.'
    ),
    terms: [
      { vi: 'thấu kính hội tụ', en: 'converging lens' },
      { vi: 'thấu kính phân kì', en: 'diverging lens' },
      { vi: 'quang tâm O', en: 'optical centre O' },
      { vi: 'tiêu điểm chính F', en: 'principal focus F' },
      { vi: 'tiêu cự f', en: 'focal length f' },
      { vi: 'số bội giác G', en: 'magnifying power G' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Thấu kính', en: 'Lenses' }, url: 'https://www.youtube.com/watch?v=pMmTebJNv8o' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Kính lúp, bài tập thấu kính', en: 'Magnifiers and lens problems' }, url: 'https://www.youtube.com/watch?v=87Q2rPCs17Y' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Ảnh qua thấu kính', en: 'Images through lenses' }, url: 'https://www.youtube.com/watch?v=T3xqLncL3fo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cách vẽ tia qua thấu kính (tiếng Anh)', 'Ray diagrams for convex and concave lenses (English)'), url: search('convex and concave lens ray diagrams physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Ảnh thật và ảnh ảo qua thấu kính (tiếng Anh)', 'Real vs virtual images through lenses (English)'), url: search('real vs virtual image converging lens magnifying glass') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Con đưa kính lúp sát trang sách, chữ to lên. Con duỗi thẳng tay, vẫn nhìn qua chiếc kính ấy, nhưng lần này nhìn một cái cây ở rất xa ngoài cửa sổ (không nhìn về phía Mặt Trời).',
          'You hold a magnifier close to a page and the letters grow. Now you stretch out your arm and look through the same lens at a tree far outside the window (never towards the Sun).'
        ),
        figure: {
          svg: picHook,
          alt: q('Cùng một kính lúp: bên trái đặt sát trang sách, bên phải nhìn cái cây ở xa, trong kính là dấu hỏi.', 'The same magnifier: on the left close to a page, on the right looking at a far tree, with a question mark in the lens.')
        },
        prompt: q('Qua kính, con thấy cái cây thế nào?', 'What does the tree look like through the lens?'),
        options: [
          { text: q('Cây nhỏ xíu và lộn ngược', 'Tiny and upside down') },
          { text: q('Cây to lên, giống như chữ', 'Larger, just like the letters') },
          { text: q('Cây gần lại, như qua ống nhòm', 'Closer, as through binoculars') }
        ],
        answer: 0,
        reveal: q(
          'Cây nhỏ xíu và lộn ngược. Vẫn chiếc kính ấy, chỉ khác một điều: trang sách ở rất gần kính, còn cái cây ở rất xa. Ranh giới giữa "gần" và "xa" chính là tiêu điểm F của kính.',
          'It is tiny and upside down. The lens is the same; only one thing changed: the page is very close to it, the tree is very far. The border between "near" and "far" is the focus F of the lens.'
        )
      },
      explore: {
        intro: q(
          '**Tia sáng:** đoán tia đi ra theo đường A, B hay C. **Ảnh:** đoán ảnh sẽ thế nào. Mỗi hình chỉ tính lần đoán đầu tiên. Xong phần Ảnh thì phần **Kéo thử** mở ra.',
          '**Rays:** guess whether the ray leaves along A, B or C. **Image:** guess what the image is like. Only the first guess for each picture counts. After Image, **Free slide** opens.'
        ),
        widget: 'p9-lenses/drag-object',
        tasks: [
          { id: 'p9ln-t1', auto: true, text: q('Mở Tia sáng. Đoán đúng ngay lần đầu đường đi của tia ở 4 hình khác nhau.', 'Open Rays. Guess the path right the first time in 4 different pictures.') },
          { id: 'p9ln-t2', auto: true, text: q('Mở Ảnh. Đoán đúng ngay lần đầu ở 4 hình khác nhau.', 'Open Image. Guess right the first time in 4 different pictures.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Thấu kính bẻ tia sáng thế nào?', 'How does a lens bend light?'),
            items: [
              {
                svg: picTypes,
                alt: q('Ba tia song song qua thấu kính rìa mỏng thì chụm lại, qua thấu kính rìa dày thì loe ra.', 'Three parallel rays meet after a lens with a thin edge and spread after a lens with a thick edge.'),
                text: q('Rìa mỏng hơn giữa: thấu kính hội tụ, gom tia sáng. Rìa dày hơn giữa: thấu kính phân kì, làm tia loe ra.', 'Thinner at the edge: a converging lens, it gathers light. Thicker at the edge: a diverging lens, it spreads light.')
              },
              {
                svg: picPrisms,
                alt: q('Thấu kính hội tụ coi như hai lăng kính nhỏ, đáy màu đỏ nằm sát trục; tia sáng lệch về phía đáy.', 'A converging lens seen as two small prisms with their red bases next to the axis; rays bend towards the bases.'),
                text: q('Thấu kính hội tụ giống nhiều lăng kính nhỏ ghép lại. Tia nào cũng lệch về phía đáy, ở đây là về phía trục.', 'A converging lens is like many small prisms joined together. Every ray bends towards the base, here towards the axis.')
              },
              {
                svg: picRays,
                alt: q('Tia vàng song song với trục đi qua F phẩy; tia xanh qua O đi thẳng; đoạn từ O đến F phẩy ghi f.', 'The amber ray, parallel to the axis, goes through F prime; the green ray goes straight through O; the length from O to F prime is f.'),
                text: q('Tia song song với trục chính ló ra qua tiêu điểm F\'. Tia tới quang tâm O đi thẳng. OF\' là tiêu cự f.', 'A ray parallel to the axis leaves through the focus F\'. A ray to the optical centre O goes straight. OF\' is the focal length f.')
              },
              {
                svg: picMany,
                alt: q('Từ điểm B, sáu tia tới khắp mặt thấu kính rồi cùng gặp nhau ở B phẩy.', 'Six rays from point B reach all parts of the lens and meet again at B prime.'),
                text: q('Từ B, vô số tia tới khắp mặt thấu kính rồi cùng gặp lại ở B\'. Vẽ hai tia là đủ tìm B\'.', 'From point B, countless rays reach all parts of the lens and meet again at B\'. Two rays are enough to find B\'.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Nhiều bạn nghĩ tia sáng gãy ở giữa thấu kính. Thật ra tia khúc xạ ở cả hai mặt kính. Hình vẽ gọn lại thành một chỗ gãy cho dễ.',
              'Many think light bends in the middle of a lens. In fact it refracts at both faces. Drawings show one bend to keep things simple.'
            )
          },
          {
            type: 'chain',
            title: q('Hai tia gặp nhau ở đâu?', 'Where do the two rays meet?'),
            items: [
              {
                svg: picReal,
                alt: q('Vật AB ở xa hơn F; hai tia ló gặp nhau ở B phẩy trên màn; ảnh A phẩy B phẩy ngược chiều.', 'Object AB is beyond F; the two rays meet at B prime on the screen; the image is upside down.'),
                text: q('Vật xa hơn F (d > f): hai tia ló gặp nhau thật. Đặt màn ở đó, hứng được ảnh thật, ngược chiều.', 'Object beyond F (d > f): the two rays really meet. A screen there catches a real image, upside down.')
              },
              {
                svg: picEqual,
                alt: q('Vật cách thấu kính hai lần tiêu cự; ảnh ngược chiều, cao bằng vật, cũng cách thấu kính hai lần tiêu cự.', 'The object is two focal lengths from the lens; the inverted image has the same height, also two focal lengths away.'),
                text: q('Khi d = d\' = 2f, ảnh cao bằng vật. Silbermann dựa vào đó đo tiêu cự: f = (d + d\') / 4.', 'When d = d\' = 2f, the image is as tall as the object. Silbermann used this to measure f = (d + d\') / 4.')
              },
              {
                svg: picVirtual,
                alt: q('Vật AB nằm giữa F và thấu kính; hai tia ló loe ra, kéo dài ngược lại gặp nhau ở B phẩy; ảnh cùng chiều, lớn hơn.', 'Object AB is between F and the lens; the rays spread, and traced back they meet at B prime; the image is upright and larger.'),
                text: q('Vật gần hơn F (d < f): kéo dài ngược hai tia ló mới gặp nhau. Ảnh ảo, cùng chiều, lớn hơn vật.', 'Object inside F (d < f): the rays meet only when traced back. The image is virtual, upright and larger.')
              },
              {
                svg: picDiverging,
                alt: q('Thấu kính phân kì: tia ló loe ra như đi từ F; ảnh nét đứt A phẩy B phẩy thấp hơn vật AB.', 'A diverging lens: the ray leaves as if from F; the dashed image is lower than the object AB.'),
                text: q('Thấu kính phân kì: tia song song loe ra như đi từ F. Ảnh là ảnh ảo, cùng chiều, nhỏ hơn vật.', 'Diverging lens: a parallel ray spreads as if it came from F. The image is virtual, upright and smaller than the object.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Ảnh thật hứng được trên màn vì ánh sáng tới đúng chỗ đó. Ở ảnh ảo, các tia không gặp nhau thật, ta chỉ thấy khi nhìn qua thấu kính.',
              'A screen catches a real image because light really arrives there. At a virtual image the rays do not really meet, so a screen cannot catch it; you see it only by looking through the lens.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9ln-c1',
              type: 'mcq',
              prompt: q('Một bạn muốn dùng thấu kính phân kì để chiếu ảnh ngọn đèn lên tường. Bạn thử đặt đèn và thấu kính ở đủ mọi chỗ. Kết quả thế nào?', 'A pupil wants to throw the image of a lamp onto a wall with a diverging lens. They try every position of lamp and lens. What happens?'),
              options: [
                { text: q('Không chỗ nào cho ảnh rõ trên tường', 'No position gives a sharp image on the wall'), correct: true, feedback: q('Đúng. Tia ló không bao giờ chụm lại trên tường.', 'Right. The rays never come together on the wall.') },
                { text: q('Phải đặt đèn thật xa mới có ảnh rõ', 'The image is sharp only if the lamp is far'), feedback: q('Đèn ở rất xa thì tia tới gần như song song. Con xem lại các tia song song sau thấu kính rìa dày.', 'A very far lamp sends nearly parallel rays. Look again at parallel rays after a thick-edged lens.') },
                { text: q('Phải đặt đèn sát kính mới có ảnh rõ', 'The image is sharp only if the lamp is near'), feedback: q('Con vẽ hai tia khi vật ở sát thấu kính. Sau thấu kính, chúng lại gần nhau hay xa nhau?', 'Draw the two rays with the object close to the lens. Do they get closer or farther apart?') },
                { text: q('Chỗ nào cũng có ảnh rõ nhưng nhỏ', 'Every position gives a sharp but small image'), feedback: q('Nhìn qua kính thì thấy ảnh nhỏ. Nhưng có ánh sáng nào tụ lại trên tường không?', 'You do see a small image through the lens. But does any light gather on the wall?') }
              ],
              explain: q('Qua thấu kính phân kì, tia ló luôn loe ra, chỉ gặp nhau khi kéo dài ngược lại. Ảnh luôn là ảnh ảo nên tường chỉ có một vệt sáng nhoè.', 'After a diverging lens the rays always spread and meet only when traced back. The image is always virtual, so the wall shows just a blurred patch of light.')
            }
          },
          {
            type: 'chain',
            title: q('Kính lúp', 'The magnifier'),
            items: [
              {
                svg: picMagnifier,
                alt: q('Con kiến nhỏ, bên cạnh là con kiến to nhìn qua kính lúp; vật ở gần hơn tiêu cự.', 'A small ant, and beside it a big ant seen through a magnifier; the object is inside the focal length.'),
                text: q('Kính lúp là thấu kính hội tụ có tiêu cự ngắn. Vật phải đặt gần hơn F.', 'A magnifier is a converging lens with a short focal length. The object must sit inside F.')
              },
              {
                svg: picPower,
                alt: q('Hai kính lúp: tiêu cự 10 cm ghi 2,5x; tiêu cự 2 cm ghi 12,5x.', 'Two magnifiers: focal length 10 cm marked 2.5x; focal length 2 cm marked 12.5x.'),
                text: q('Số ghi trên kính là số bội giác G = 25/f, với f tính bằng cm. Tiêu cự càng ngắn, số càng lớn.', 'The number on it is the magnifying power G = 25/f, with f in cm. The shorter the focal length, the larger the number.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              '"Ảnh ảo" không có nghĩa là tưởng tượng. Mắt thấy rõ, máy ảnh cũng chụp được. Chỉ là ảnh ấy không nằm trên một tấm màn nào.',
              'A "virtual image" is not imaginary. Your eye sees it and a camera can photograph it. It just never lies on a screen.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Không nhìn Mặt Trời qua thấu kính, sẽ hỏng mắt. Không để kính ngoài nắng: ánh nắng tụ lại có thể làm bỏng da, cháy giấy.',
              'Never look at the Sun through a lens: it destroys your eyes. Never leave a lens in sunlight: the focused light can burn skin and set paper on fire.'
            )
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Ba dòng: thấu kính hội tụ khi d > f cho ảnh thật, ngược chiều; khi d < f cho ảnh ảo lớn hơn; thấu kính phân kì luôn cho ảnh ảo nhỏ hơn.', 'Three rows: a converging lens with d > f gives a real inverted image; with d < f a larger virtual one; a diverging lens always gives a smaller virtual one.'),
          caption: q('Mũi tên đen là vật, mũi tên đỏ là ảnh. Nét đứt là ảnh ảo.', 'The black arrow is the object, the red one the image. Dashed means virtual.')
        },
        keyPoints: [
          { svg: picTypes, alt: q('Thấu kính rìa mỏng và thấu kính rìa dày', 'A thin-edged lens and a thick-edged lens'), text: q('Rìa mỏng là hội tụ, rìa dày là phân kì.', 'Thin edge: converging. Thick edge: diverging.') },
          { svg: picRays, alt: q('Hai tia đặc biệt', 'The two special rays'), text: q('Tia song song với trục qua F\'. Tia tới O đi thẳng.', 'Parallel ray: through F\'. Ray to O: straight on.') },
          { svg: picReal, alt: q('Ảnh thật hứng trên màn', 'A real image on a screen'), text: q('Hội tụ, d > f: ảnh thật, ngược chiều, hứng được trên màn.', 'Converging, d > f: real, inverted, can be caught on a screen.') },
          { svg: picVirtual, alt: q('Ảnh ảo lớn hơn vật', 'A larger virtual image'), text: q('Hội tụ, d < f: ảnh ảo, cùng chiều, lớn hơn vật.', 'Converging, d < f: virtual, upright, larger than the object.') },
          { svg: picDiverging, alt: q('Ảnh ảo nhỏ hơn vật', 'A smaller virtual image'), text: q('Phân kì: luôn là ảnh ảo, cùng chiều, nhỏ hơn vật.', 'Diverging: always virtual, upright, smaller than the object.') },
          { svg: picPower, alt: q('Hai kính lúp và số bội giác', 'Two magnifiers and their numbers'), text: q('Kính lúp: vật đặt gần hơn F, G = 25/f (f tính bằng cm).', 'Magnifier: object inside F, G = 25/f (f in cm).') }
        ],
        links: [
          {
            lesson: 'p9-refraction',
            note: q(
              'Tia sáng đổi hướng khi qua thấu kính vì nó khúc xạ ở hai mặt cong, đúng theo định luật khúc xạ con đã học.',
              'Light changes direction in a lens because it refracts at the two curved faces, following the law of refraction you know.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9ln-p1',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picP1, alt: q('Hình Hải vẽ: tia 1 song song với trục rồi qua F phẩy; tia 2 tới O rồi đổi hướng; hai tia gặp nhau ở đầu ảnh màu đỏ, bên kia thấu kính, ngược chiều.', 'Hai\'s drawing: ray 1 is parallel to the axis, then goes through F prime; ray 2 reaches O, then changes direction; they meet at the tip of the red inverted image beyond the lens.') },
            prompt: q('Hải vẽ ảnh (mũi tên đỏ) của một vật (mũi tên đen) qua thấu kính hội tụ. Chi tiết nào trong hình bị sai?', 'Hai draws the image (red arrow) of an object (black arrow) through a converging lens. Which detail is wrong?'),
            options: [
              { text: q('Tia ② bị gãy khúc ở thấu kính', 'Ray ② has a bend at the lens'), correct: true, feedback: q('Đúng. Tia này đi qua quang tâm.', 'Right. This ray passes the optical centre.') },
              { text: q('Tia ① bị gãy khúc ở thấu kính', 'Ray ① has a bend at the lens'), feedback: q('Tia này song song với trục chính. Nếu nó không đổi hướng thì thấu kính có gom được ánh sáng không?', 'This ray is parallel to the axis. If it did not turn, could the lens gather light?') },
              { text: q('Ảnh nằm khác phía với vật', 'The image is on the other side'), feedback: q('Con xem vật ở xa hơn hay gần hơn F, rồi nghĩ xem hai tia ló gặp nhau ở phía nào.', 'Is the object beyond F or inside it? Then think on which side the rays meet.') },
              { text: q('Ảnh lộn ngược so với vật', 'The image is upside down'), feedback: q('Hai tia ló gặp nhau ở phía trên hay phía dưới trục chính?', 'Do the two rays meet above or below the axis?') }
            ],
            explain: q('Tia tới O phải đi thẳng. Vẽ lại cho thẳng thì hai tia gặp nhau ở xa hơn, ảnh cũng lớn hơn hình Hải vẽ.', 'A ray to O must go straight on. Drawn straight, the two rays meet farther away and the image is larger than in Hai\'s drawing.')
          },
          {
            id: 'p9ln-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Số ghi trên khung một chiếc kính lúp đã mờ. Hộp kính ghi tiêu cự 50 mm. Số bội giác của kính là bao nhiêu?',
              'The number on a magnifier\'s frame has worn off. Its box says the focal length is 50 mm. What is its magnifying power?'
            ),
            answer: 5,
            unit: q('x', 'x'),
            commonErrors: [
              { value: 0.5, feedback: q('Con xem lại đơn vị của tiêu cự trong công thức.', 'Check which unit the formula needs for the focal length.') },
              { value: 2, feedback: q('Con xem lại số nào chia cho số nào.', 'Check which number is divided by which.') }
            ],
            wrongFeedback: q('Con đổi tiêu cự sang đúng đơn vị của công thức trước, rồi mới chia.', 'First change the focal length to the unit the formula uses, then divide.'),
            explain: q('50 mm = 5 cm, nên G = 25 : 5 = 5, ghi là 5x. Để nguyên 50 thì ra 0,5x, tức là kính thu nhỏ, vô lí.', '50 mm = 5 cm, so G = 25 : 5 = 5, written 5x. Using 50 gives 0.5x, a magnifier that shrinks things, which makes no sense.')
          },
          {
            id: 'p9ln-p3',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picP3, alt: q('Đèn hình ngôi sao, thấu kính hội tụ bị tấm bìa che nửa trên, và màn có dấu hỏi.', 'A star-shaped lamp, a converging lens with its top half covered by card, and a screen with a question mark.') },
            prompt: q('Ảnh rõ nét của chiếc đèn hình ngôi sao đang nằm trên màn. Con lấy bìa che nửa trên của thấu kính. Ảnh trên màn thay đổi thế nào?', 'A sharp image of a star-shaped lamp is on the screen. You cover the top half of the lens with card. How does the image change?'),
            options: [
              { text: q('Vẫn đủ ngôi sao, nhưng tối hơn', 'The whole star, but dimmer'), correct: true, feedback: q('Đúng. Nửa còn lại vẫn nhận tia từ mọi điểm của đèn.', 'Right. The open half still gets rays from every point of the lamp.') },
              { text: q('Mất nửa trên của ngôi sao', 'The top half of the star is gone'), feedback: q('Con chọn một điểm trên đèn rồi vẽ vài tia tới nửa thấu kính chưa bị che. Chúng gặp nhau ở đâu?', 'Pick one point of the lamp and draw some rays to the open half of the lens. Where do they meet?') },
              { text: q('Mất nửa dưới của ngôi sao', 'The bottom half of the star is gone'), feedback: q('Ảnh đúng là ngược chiều. Nhưng mỗi điểm của đèn chỉ gửi tia tới một nửa thấu kính thôi sao?', 'The image is upside down, true. But does each point of the lamp send rays to only one half of the lens?') },
              { text: q('Không đổi gì, vẫn sáng như cũ', 'Nothing changes, just as bright'), feedback: q('Tấm bìa có chặn bớt ánh sáng không?', 'Does the card stop some of the light?') }
            ],
            explain: q('Mỗi điểm của đèn gửi tia tới khắp thấu kính. Che một nửa thì các tia còn lại vẫn gặp nhau ở chỗ cũ, nên ảnh đủ hình, chỉ ít ánh sáng hơn.', 'Every point of the lamp sends rays to the whole lens. With half covered, the other rays still meet at the same place: the image is complete, with less light.')
          },
          {
            id: 'p9ln-p4',
            type: 'numeric',
            kind: 'compute',
            figure: { svg: picP4, alt: q('Tia sáng song song với trục, cao 3 cm; sau thấu kính 8 cm thì còn cao 1 cm.', 'A ray parallel to the axis, 3 cm above it; 8 cm after the lens it is 1 cm above the axis.') },
            prompt: q(
              'Một tia sáng song song với trục chính, cách trục 3 cm, tới thấu kính hội tụ. Đi thêm 8 cm sau thấu kính, tia còn cách trục 1 cm. Tiêu cự của thấu kính là bao nhiêu?',
              'A ray parallel to the axis, 3 cm above it, reaches a converging lens. By 8 cm after the lens it is only 1 cm above the axis. What is the focal length?'
            ),
            answer: 12,
            unit: q('cm', 'cm'),
            commonErrors: [
              { value: 8, feedback: q('Ở chỗ đó tia đã chạm trục chính chưa?', 'Has the ray reached the axis at that point?') },
              { value: 24, feedback: q('Sau 8 cm, tia hạ xuống bao nhiêu, không phải còn cao bao nhiêu?', 'How far has the ray dropped after 8 cm, not how high is it still?') }
            ],
            wrongFeedback: q('Con tìm xem tia hạ xuống mấy xăng-ti-mét trong đoạn đầu, rồi tính quãng còn lại tới lúc chạm trục.', 'Find how much the ray drops in the first part, then work out how far it still goes to reach the axis.'),
            explain: q('Trong 8 cm, tia hạ từ 3 cm xuống 1 cm, tức là hạ 2 cm. Vậy cứ 4 cm thì hạ 1 cm, và phải 12 cm mới hạ hết 3 cm. Tia chạm trục ở F\' nên f = 12 cm.', 'In 8 cm the ray drops from 3 cm to 1 cm, that is 2 cm. So it drops 1 cm every 4 cm and needs 12 cm to drop all 3 cm. It meets the axis at F\', so f = 12 cm.')
          },
          {
            id: 'p9ln-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picP5, alt: q('Ba tia song song đi vào một hộp có dấu hỏi, tia trên và tia dưới đi ra thì loe xa trục.', 'Three parallel rays enter a box with a question mark; the top and bottom rays come out spreading away from the axis.') },
            prompt: q('Ta cũng có thể coi thấu kính phân kì là nhiều lăng kính nhỏ ghép lại. Các lăng kính trong hộp phải đặt thế nào để tia loe ra như hình?', 'A diverging lens can also be seen as many small prisms. How must the prisms in the box be placed to spread the rays as shown?'),
            options: [
              { text: q('Đáy ở phía rìa, đỉnh ở phía trục', 'Bases at the edge, tips at the axis'), correct: true, feedback: q('Đúng. Tia sáng vẫn lệch về phía đáy.', 'Right. Light still bends towards the base.') },
              { text: q('Đáy ở phía trục, đỉnh ở phía rìa', 'Bases at the axis, tips at the edge'), feedback: q('Con vẽ một tia qua lăng kính đặt như vậy. Nó lại gần trục hay ra xa trục?', 'Draw a ray through a prism placed like that. Does it move towards the axis or away?') },
              { text: q('Mọi đáy đều ở phía dưới', 'All the bases at the bottom'), feedback: q('Khi đó hai tia lệch về cùng một phía. Con so với hai tia trong hình.', 'Then both rays would bend the same way. Compare with the two rays in the picture.') },
              { text: q('Mọi đáy đều quay về phía tia tới', 'All the bases facing the light'), feedback: q('Khi đó tia trên và tia dưới có còn lệch đối xứng ra hai bên không?', 'Would the top and bottom rays then still bend to opposite sides?') }
            ],
            explain: q('Tia qua lăng kính lệch về phía đáy. Muốn tia trên lệch lên, tia dưới lệch xuống thì đáy phải ở phía rìa. Vì vậy thấu kính phân kì có rìa dày.', 'A prism bends light towards its base. For the top ray to go up and the bottom ray to go down, the bases must be at the edge. That is why a diverging lens has a thick edge.')
          },
          {
            id: 'p9ln-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picP6, alt: q('Mặt cắt một mắt kính: cả hai mặt cùng cong về bên phải, rìa dày 5 mm, giữa dày 2 mm.', 'Cross-section of a spectacle lens: both faces curve to the right; 5 mm thick at the edge, 2 mm in the middle.') },
            prompt: q('Một mắt kính có một mặt lồi ra, một mặt lõm vào. Rìa dày 5 mm, chỗ giữa dày 2 mm. Trong không khí, đây là thấu kính loại nào?', 'One face of a spectacle lens bulges out, the other is hollow. It is 5 mm thick at the edge and 2 mm in the middle. In air, what type of lens is it?'),
            options: [
              { text: q('Phân kì, vì chỗ giữa mỏng hơn rìa', 'Diverging, as the middle is thinner'), correct: true, feedback: q('Đúng. Con so độ dày, không nhìn riêng một mặt.', 'Right. You compared the thickness, not just one face.') },
              { text: q('Hội tụ, vì có một mặt lồi ra ngoài', 'Converging, as one face bulges out'), feedback: q('Mặt kia thì lõm. Vậy một mặt có đủ để kết luận không? Con so hai số đo.', 'The other face is hollow. Is one face enough to decide? Compare the two measures.') },
              { text: q('Không loại nào, vì hai mặt bù nhau', 'Neither, as the faces cancel out'), feedback: q('Hai mặt chỉ bù hết cho nhau khi kính dày gần như đều nhau. Con xem lại hai số đo.', 'The faces cancel only if the lens has nearly the same thickness everywhere. Look at the two measures.') },
              { text: q('Tuỳ mặt nào quay về phía ngọn đèn', 'It depends which face meets the light'), feedback: q('Con lật kính lại. Độ dày ở rìa và ở giữa có đổi không?', 'Turn the lens around. Does the thickness at the edge or in the middle change?') }
            ],
            explain: q('Muốn biết loại thấu kính, con so rìa với giữa. Ở đây rìa 5 mm dày hơn giữa 2 mm nên là thấu kính phân kì, lật mặt nào cũng vậy.', 'To tell the type, compare the edge with the middle. Here the 5 mm edge is thicker than the 2 mm middle, so it is diverging, whichever way it faces.')
          }
        ]
      },
      apply: {
        intro: q('Con chọn kính, tìm chỗ đặt giấy và giải thích điều mắt nhìn thấy.', 'Choose a lens, find where to put the paper, and explain what you see.'),
        questions: [
          {
            id: 'p9ln-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Một giá đỡ giữ kính lúp cách bảng mạch điện thoại đúng 5 cm. Bác thợ có kính 3x và kính 10x. Muốn thấy linh kiện to lên và cùng chiều thì lắp kính nào?', 'A stand holds a magnifier exactly 5 cm from a phone\'s circuit board. The repairer has a 3x and a 10x lens. Which one shows the parts larger and upright?'),
            options: [
              { text: q('Kính 3x, vì bảng mạch ở trong tiêu cự', 'The 3x, as the board is inside its focus'), correct: true, feedback: q('Đúng. Con đã so khoảng cách 5 cm với tiêu cự từng kính.', 'Right. You compared 5 cm with the focal length of each lens.') },
              { text: q('Kính 10x, vì có số bội giác lớn hơn', 'The 10x, as its magnifying power is greater'), feedback: q('Con tính tiêu cự của kính 10x rồi so với 5 cm.', 'Work out the focal length of the 10x lens and compare it with 5 cm.') },
              { text: q('Kính nào cũng được, vì đều là kính lúp', 'Either one, as both are magnifiers'), feedback: q('Hai kính có tiêu cự khác nhau. Vật cách 5 cm có ở trong tiêu cự của cả hai không?', 'The two lenses have different focal lengths. Is 5 cm inside both of them?') },
              { text: q('Không kính nào, vì 5 cm là quá gần', 'Neither, as 5 cm is too close'), feedback: q('Kính lúp cần vật ở gần. Con tính tiêu cự từng kính để biết gần bao nhiêu là được.', 'A magnifier needs the object close. Find each focal length to see how close is close enough.') }
            ],
            explain: q('Từ G = 25/f suy ra f = 25/G. Kính 3x có f khoảng 8,3 cm nên vật cách 5 cm nằm trong tiêu cự. Kính 10x có f chỉ 2,5 cm, vật nằm ngoài nên ảnh lộn ngược.', 'From G = 25/f we get f = 25/G. The 3x lens has f of about 8.3 cm, so 5 cm is inside it. The 10x lens has f of only 2.5 cm; the board is outside, so its image is upside down.')
          },
          {
            id: 'p9ln-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Đứng trong phòng, con dùng kính lúp tiêu cự 8 cm để hứng ảnh một toà nhà ở rất xa lên tờ giấy. Con đặt giấy ở đâu thì ảnh rõ nhất?', 'Standing in a room, you use a magnifier of focal length 8 cm to catch the image of a very distant building on paper. Where is the image sharpest?'),
            options: [
              { text: q('Sau kính, cách kính khoảng 8 cm', 'Behind the lens, about 8 cm away'), correct: true, feedback: q('Đúng. Vật ở rất xa thì tia tới gần như song song.', 'Right. Rays from a very distant object arrive nearly parallel.') },
              { text: q('Sau kính, cách kính khoảng 16 cm', 'Behind the lens, about 16 cm away'), feedback: q('Khoảng cách này hợp khi vật cũng cách kính 16 cm. Toà nhà thì ở đâu?', 'That fits an object which is also 16 cm from the lens. Where is the building?') },
              { text: q('Sau kính, áp sát vào mặt kính', 'Behind the lens, touching the glass'), feedback: q('Vừa ra khỏi kính, các tia đã kịp gặp nhau chưa?', 'Just after the lens, have the rays had room to meet?') },
              { text: q('Sau kính, càng xa thì ảnh càng rõ', 'Behind the lens, the farther the sharper'), feedback: q('Sau khi gặp nhau, các tia lại tách ra. Để giấy xa hơn chỗ đó thì ảnh thế nào?', 'After meeting, the rays part again. What happens to the image on paper beyond that point?') }
            ],
            explain: q('Tia từ một vật rất xa tới kính gần như song song, nên gặp nhau ngay gần tiêu điểm: cách kính khoảng 8 cm. Đặt giấy gần hơn hay xa hơn thì ảnh nhoè.', 'Rays from a very distant object are nearly parallel, so they meet close to the focus: about 8 cm from the lens. Closer or farther, the image is blurred.')
          },
          {
            id: 'p9ln-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Đặt sát trang báo, kính của bà làm chữ to lên, còn kính của anh Nam làm chữ nhỏ đi. Muốn chiếu ảnh cửa sổ lên bức tường đối diện thì dùng được kính nào?', 'Held close to a newspaper, Grandma\'s glasses make the letters larger and Nam\'s make them smaller. Whose glasses can throw an image of the window onto the opposite wall?'),
            options: [
              { text: q('Chỉ kính của bà', 'Only Grandma\'s'), correct: true, feedback: q('Đúng. Kính làm chữ to lên là loại gom được ánh sáng.', 'Right. Glasses that enlarge letters are the kind that gather light.') },
              { text: q('Chỉ kính của anh Nam', 'Only Nam\'s'), feedback: q('Kính làm chữ nhỏ đi thì gom tia sáng lại hay làm tia loe ra?', 'Does a lens that shrinks letters gather rays or spread them?') },
              { text: q('Cả hai kính đều được', 'Both of them'), feedback: q('Cả hai đều cho ảnh khi mắt nhìn qua kính. Còn ảnh trên tường thì cần tia ló gặp nhau thật.', 'Both give an image when you look through them. An image on a wall needs rays that really meet.') },
              { text: q('Không kính nào được', 'Neither of them'), feedback: q('Chữ to lên cho con biết điều gì về loại thấu kính? Khi vật ở xa hơn F thì sao?', 'What do larger letters tell you about the type of lens? What if the object is beyond F?') }
            ],
            explain: q('Soi gần mà chữ to lên là thấu kính hội tụ. Cửa sổ ở xa hơn F nên nó cho ảnh thật trên tường. Kính của anh Nam là thấu kính phân kì, chỉ cho ảnh ảo.', 'Letters that grow close up mean a converging lens. The window is beyond F, so it gives a real image on the wall. Nam\'s glasses are diverging and give only virtual images.')
          },
          {
            id: 'p9ln-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Con đặt kính lúp sát trang sách rồi nhấc kính lên dần, mắt ở xa kính. Chữ to dần, rồi nhoè hẳn, sau đó hiện lại nhưng lộn ngược. Con giải thích từng giai đoạn. Muốn đọc chữ nhỏ thì giữ kính ở đâu?', 'You put a magnifier on a page and slowly lift it, with your eye far from it. The letters grow, then blur, then come back upside down. Explain each stage. Where should you hold the lens to read small print?'),
            points: [
              q('Chữ ở trong tiêu cự (d < f) thì cho ảnh ảo, cùng chiều, lớn hơn; giữ kính ở đây để đọc', 'Letters inside the focus (d < f) give a virtual image, upright and larger; hold the lens here to read'),
              q('Chữ ở gần tiêu điểm (d gần bằng f) thì hai tia ló gần như song song nên không thấy ảnh rõ', 'Letters near the focus (d close to f): the rays leave almost parallel, so no clear image is seen'),
              q('Chữ ở ngoài tiêu cự (d > f) thì cho ảnh thật, ngược chiều', 'Letters beyond the focus (d > f) give a real image, upside down')
            ],
            model: q(
              'Kính sát trang sách thì d < f: mắt thấy ảnh ảo, cùng chiều, lớn hơn chữ. Khi d gần bằng f, hai tia ló gần như song song nên chữ nhoè. Khi d > f, hai tia ló gặp nhau thật, ảnh thật nên lộn ngược. Muốn đọc, con nhấc kính lên từ từ và dừng khi chữ to mà còn rõ.',
              'With the lens close to the page, d < f: you see a virtual image, upright and larger. When d is close to f, the rays leave almost parallel, so the letters blur. When d > f, the rays really meet: a real image, upside down. To read, lift the lens slowly and stop while the letters are large and clear.'
            ),
            explain: q('Kính không đổi, chỉ khoảng cách d đổi. Chỗ ảnh lật ngược chính là lúc d vượt qua f.', 'The lens stays the same; only the distance d changes. The image flips when d passes f.')
          }
        ],
        mission: q(
          'Tìm một chai nhựa tròn, trong suốt, đổ đầy nước. Vẽ một mũi tên nằm ngang lên giấy, đặt sát sau chai rồi đưa giấy ra xa dần. Con ghi lại lúc mũi tên đổi chiều. Làm trong bóng râm, xong thì cất chai khỏi chỗ nắng.',
          'Fill a round, clear plastic bottle with water. Draw a sideways arrow on paper, put it right behind the bottle, then move the paper away slowly. Note when the arrow turns around. Work in the shade and keep the bottle out of the sun afterwards.'
        )
      },
      review: {
        cards: [
          { id: 'p9ln-r1', front: q('Phân biệt thấu kính hội tụ và phân kì theo hình dạng?', 'How to tell converging from diverging lenses by shape?'), back: q('Trong không khí, thấu kính hội tụ có rìa mỏng hơn giữa; thấu kính phân kì có rìa dày hơn giữa.', 'In air, converging lenses have thin edges; diverging lenses have thick edges.') },
          { id: 'p9ln-r2', front: q('Hai tia sáng đặc biệt dùng để dựng ảnh qua thấu kính?', 'Two special rays used to draw lens images?'), back: q('Tia qua quang tâm O truyền thẳng; tia song song trục chính cho tia ló (hoặc kéo dài) qua tiêu điểm F.', 'Ray through O goes straight; ray parallel to axis refracts through (or from) F.') },
          { id: 'p9ln-r3', front: q('Ảnh thật và ảnh ảo khác nhau thế nào?', 'How do real and virtual images differ?'), back: q('Ảnh thật hứng được trên màn chắn; ảnh ảo không hứng được trên màn chắn.', 'Real images can be projected onto a screen; virtual images cannot.') },
          { id: 'p9ln-r4', front: q('Tính chất ảnh qua thấu kính hội tụ khi d > f và d < f?', 'Converging lens image for d > f vs d < f?'), back: q('d > f: ảnh thật, ngược chiều. d < f: ảnh ảo, cùng chiều, lớn hơn vật.', 'd > f: real, inverted. d < f: virtual, upright, larger than object.') },
          { id: 'p9ln-r5', front: q('Tính chất ảnh qua thấu kính phân kì?', 'Image properties of a diverging lens?'), back: q('Ở mọi vị trí vật đều cho ảnh ảo, cùng chiều và nhỏ hơn vật.', 'At all object positions, it gives a virtual, upright, smaller image.') },
          { id: 'p9ln-r6', front: q('Công thức số bội giác của kính lúp và cách đo tiêu cự Silbermann?', 'Magnifier G formula and Silbermann focal length formula?'), back: q('G = 25 / f (f tính bằng cm); Silbermann khi d = d\' = 2f thì f = (d + d\') / 4.', 'G = 25 / f (f in cm); Silbermann with d = d\' = 2f gives f = (d + d\') / 4.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
