/* b6-viruses — Virus
 * (KHTN 6, Chương VII Bài 29, Kết nối tri thức; trang 98–101).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Antibiotics do not work on viruses such as flu (https://www.cdc.gov/antibiotic-use/about/index.html); they act on bacterial parts that a virus
 *   lacks, for example the cell wall (https://www.health.qld.gov.au/newsroom/news/antibiotics-viruses-cold-flu, read in search results only).
 * - Vaccines: weakened or inactive organism, a part of it, or instructions for making a part; none protects 100 %; some people cannot be vaccinated
 *   (https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work). Measles vaccine: weakened virus (https://www.cdc.gov/vaccines/hcp/by-disease/mmr.html).
 * - Flu spreads by droplets, less often by touching a surface and then mouth, nose or eyes (https://www.cdc.gov/flu/spread/index.html); it may stay
 *   infectious on a surface for hours, up to 48 h (https://archive.cdc.gov/www_cdc_gov/flu/school/cleaning.htm).
 * - Dengue mosquitoes bite by day, most in the early morning and late afternoon; net for daytime sleep, long sleeves, covered water
 *   (https://www.who.int/vietnam/vi/news/questions-and-answers/q-a-detail/dengue-and-severe-dengue; https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue).
 * - Shapes and size: tobacco mosaic virus helical, polio (a virus) polyhedral, T4 complex, most virions 20–250 nm (https://openstax.org/books/biology-2e/pages/21-1-viral-evolution-morphology-and-classification);
 *   Ebola: a helical thread (https://pmc.ncbi.nlm.nih.gov/articles/PMC7150055/, read in search results only). KHTN 6, p. 98 lists Ebola as "dạng xoắn".
 * - Insect viruses (baculoviruses) hit one species or genus and spare other insects (https://biocontrol.entomology.cornell.edu/pathogens/baculoviruses.php).
 *   KHTN 6, p. 100 says "không gây ô nhiễm"; the lesson says "ít gây ô nhiễm hơn" on purpose.
 * - Tetanus: bacteria (https://www.cdc.gov/tetanus/about/index.html); chickenpox: another virus than measles (https://www.cdc.gov/chickenpox/about/index.html).
 * The two groups of 100 children, the 100 viruses on the handle and the bite curve are made-up ("giả sử" or a sketch).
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
  function arrow(x1, y1, x2, y2, col) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    function p(t) { return r1(x2 - 12 * Math.cos(a + t)) + ' ' + r1(y2 - 12 * Math.sin(a + t)); }
    return curve('M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + ' M ' + p(0.6) + ' L ' + x2 + ' ' + y2 + ' L ' + p(-0.6), col || MUTED, 3.5);
  }
  function tick(x, y, w) { return curve('M ' + (x - 10) + ' ' + y + ' L ' + (x - 3) + ' ' + (y + 8) + ' L ' + (x + 11) + ' ' + (y - 9), GREEN, w || 5); }
  function cross(x, y) { return curve('M ' + (x - 8) + ' ' + (y - 8) + ' L ' + (x + 8) + ' ' + (y + 8) + ' M ' + (x + 8) + ' ' + (y - 8) + ' L ' + (x - 8) + ' ' + (y + 8), RED, 5); }
  /* The thread of genetic material, about 2s wide and 2s high. */
  function coil(x, y, s, w) {
    function p(a, b) { return r1(x + a * s) + ' ' + r1(y + b * s); }
    return curve('M ' + p(-0.9, -0.6) + ' Q ' + p(0, -1.3) + ' ' + p(0.8, -0.5) + ' Q ' + p(1, 0.1) + ' ' + p(0, 0) + ' Q ' + p(-1.1, 0) + ' ' + p(-0.7, 0.6) + ' Q ' + p(0, 1.2) + ' ' + p(0.9, 0.6), '#dc2626', w || 3);
  }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function mosquito(x, y, k) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return curve('M ' + p(-4, 4) + ' L ' + p(-14, 14) + ' L ' + p(-14, 26) + ' M ' + p(2, 4) + ' L ' + p(4, 16) + ' L ' + p(0, 27) + ' M ' + p(8, 3) + ' L ' + p(20, 14) + ' L ' + p(20, 26) + ' M ' + p(-18, -1) + ' L ' + p(-32, 12), INK, 2) + oval(x - 2 * k, y - 11 * k, 8 * k, 12 * k, '#e2e8f0', MUTED, 1.5) + oval(x + 13 * k, y + 2 * k, 17 * k, 5 * k, '#475569', INK, 1.5) + dot(x - 4 * k, y, 7 * k, '#475569', INK) + dot(x - 15 * k, y - 1 * k, 5 * k, '#475569', INK);
  }
  function moon(x, y, r) { return blob('M ' + x + ' ' + (y - r) + ' Q ' + (x - r * 1.5) + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q ' + (x - r * 0.5) + ' ' + y + ' ' + x + ' ' + (y - r) + ' Z', '#fde047', RUST, 1.5); }
  function sun(x, y, r) { var d = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; d += 'M ' + r1(x + 1.35 * r * Math.cos(a)) + ' ' + r1(y + 1.35 * r * Math.sin(a)) + ' L ' + r1(x + 1.8 * r * Math.cos(a)) + ' ' + r1(y + 1.8 * r * Math.sin(a)) + ' '; } return curve(d, '#d97706', 2.5) + dot(x, y, r, '#fde047', '#d97706', 2); }
  /* A bed under a mosquito net; x = left, y = top. */
  function net(x, y, w, h) {
    var s = box(x + 8, y + h - 18, w - 16, 14, '#bfdbfe', LINE, 3) + oval(x + 24, y + h - 23, 11, 6, '#ffffff', LINE, 1.5), d = 'M ' + (x + w / 2) + ' ' + y + ' L ' + x + ' ' + (y + h) + ' H ' + (x + w) + ' Z ', i;
    for (i = 1; i < 6; i++) d += 'M ' + (x + w / 2) + ' ' + y + ' L ' + r1(x + w * i / 6) + ' ' + (y + h) + ' ';
    for (i = 1; i < 5; i++) d += 'M ' + r1(x + w / 2 - w / 2 * i / 5) + ' ' + r1(y + h * i / 5) + ' H ' + r1(x + w / 2 + w / 2 * i / 5) + ' ';
    return s + curve(d, '#64748b', 1.5);
  }
  /* A virus cut open: a six-sided protein coat with the thread of genetic material inside. */
  function hex(x, y, r, empty, fill) {
    var p = [0, 1, 2, 3, 4, 5].map(function (i) { var a = Math.PI / 6 + i * Math.PI / 3; return r1(x + r * Math.cos(a)) + ',' + r1(y + r * Math.sin(a)); }).join(' ');
    return '<polygon class="coat" points="' + p + '" fill="' + (fill || '#dbeafe') + '" stroke="' + BLUE + '" stroke-width="' + (r > 20 ? 4 : 2) + '" stroke-linejoin="round"/>' + (empty ? '' : coil(x, y, r * 0.5, r > 20 ? 3 : 1.6));
  }
  /* The outer envelope with spikes, around whatever is given. */
  function enveloped(x, y, r, inside) {
    var s = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, c = Math.cos(a), n = Math.sin(a);
      s += curve('M ' + r1(x + r * c) + ' ' + r1(y + r * n) + ' L ' + r1(x + (r + r * 0.17) * c) + ' ' + r1(y + (r + r * 0.17) * n), '#7c3aed', r > 30 ? 3 : 2) + dot(x + r * 1.21 * c, y + r * 1.21 * n, r > 30 ? 4 : 2.4, '#7c3aed');
    }
    return s + dot(x, y, r, '#ede9fe', '#7c3aed', 3) + inside;
  }
  function flu(x, y, r) { return enveloped(x, y, r, hex(x, y, r * 0.66)); }
  /* A rod seen from the side: the pieces of the coat wind around it. */
  function rod(x, y, w, h) {
    var s = box(x, y, w, h, '#dbeafe', BLUE, 4), d = '';
    for (var i = x + 8; i < x + w - 6; i += 9) d += 'M ' + i + ' ' + (y + h - 2) + ' L ' + (i + 5) + ' ' + (y + 2) + ' ';
    return s + curve(d, BLUE, 2);
  }
  /* A bent thread with the same winding. */
  function thread(x, y, w, amp) {
    var top = '', d = '', n = Math.round(w / 6), i, t, px, py, slope, l;
    function f(u) { return y + amp * Math.sin(u * Math.PI * 2); }
    for (i = 0; i <= n; i++) { t = i / n; top += (i ? ' L ' : 'M ') + r1(x + w * t) + ' ' + r1(f(t)); }
    for (i = 1; i < n; i += 1) { t = i / n; px = x + w * t; py = f(t); slope = Math.atan2(f(t + 0.01) - f(t - 0.01), 0.02 * w); l = 7; d += 'M ' + r1(px + l * Math.sin(slope) - 2) + ' ' + r1(py - l * Math.cos(slope)) + ' L ' + r1(px - l * Math.sin(slope) + 2) + ' ' + r1(py + l * Math.cos(slope)) + ' '; }
    return curve(top, BLUE, 20) + curve(top, '#dbeafe', 15) + curve(d, BLUE, 1.8);
  }
  function phage(x, y, k) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return curve('M ' + p(0, 38) + ' L ' + p(-22, 26) + ' L ' + p(-30, 48) + ' M ' + p(0, 38) + ' L ' + p(22, 26) + ' L ' + p(30, 48) + ' M ' + p(0, 38) + ' L ' + p(-8, 48) + ' M ' + p(0, 38) + ' L ' + p(8, 48), BLUE, 2.5) + box(x - 5 * k, y + 8 * k, 10 * k, 30 * k, '#bfdbfe', BLUE) + hex(x, y - 8 * k, 22 * k);
  }
  /* A bacterium cut open: wall, membrane, cytoplasm with grains, thread in the middle. */
  function bug(x, y, w, h, plain) {
    var s = box(x, y, w, h, '#fde68a', RUST, h / 2) + box(x + 6, y + 6, w - 12, h - 12, '#fef9c3', '#d97706', h / 2 - 6);
    if (!plain) [[0.24, 0.35], [0.3, 0.68], [0.74, 0.3], [0.7, 0.7], [0.18, 0.55], [0.82, 0.52]].forEach(function (p) { s += dot(x + w * p[0], y + h * p[1], Math.max(1.6, h * 0.035), '#a16207'); });
    return s + coil(x + w / 2, y + h / 2, h * 0.24, h > 40 ? 3 : 2);
  }
  /* A body defender: a round friendly cell. */
  function guard(x, y, r) { return dot(x, y, r, '#bbf7d0', GREEN, 2.5) + dot(x - r * 0.32, y - r * 0.12, r * 0.12, INK) + dot(x + r * 0.32, y - r * 0.12, r * 0.12, INK) + curve('M ' + r1(x - r * 0.35) + ' ' + r1(y + r * 0.3) + ' Q ' + x + ' ' + r1(y + r * 0.65) + ' ' + r1(x + r * 0.35) + ' ' + r1(y + r * 0.3), INK, 2); }
  function glass(x, y, w, h, fill, inside) { return blob('M ' + (x + 2) + ' ' + (y + 16) + ' H ' + (x + w - 2) + ' V ' + (y + h - 2) + ' H ' + (x + 2) + ' Z', fill) + inside + curve('M ' + x + ' ' + y + ' V ' + (y + h) + ' H ' + (x + w) + ' V ' + y, LINE, 3); }
  function face(x, y, r, hair) { return dot(x, y, r, '#fde4cf', LINE, 2.5) + blob('M ' + (x - r) + ' ' + y + ' Q ' + (x - r) + ' ' + (y - r * 1.25) + ' ' + x + ' ' + (y - r * 1.2) + ' Q ' + (x + r) + ' ' + (y - r * 1.25) + ' ' + (x + r) + ' ' + y + ' Q ' + (x + r * 0.6) + ' ' + (y - r * 0.7) + ' ' + (x - r) + ' ' + y + ' Z', hair || '#334155') + dot(x - r * 0.35, y, 3, INK) + dot(x + r * 0.35, y, 3, INK); }
  function capsule(x, y) { return box(x, y, 44, 18, '#ffffff', RED, 9) + blob('M ' + (x + 22) + ' ' + y + ' H ' + (x + 35) + ' Q ' + (x + 44) + ' ' + y + ' ' + (x + 44) + ' ' + (y + 9) + ' Q ' + (x + 44) + ' ' + (y + 18) + ' ' + (x + 35) + ' ' + (y + 18) + ' H ' + (x + 22) + ' Z', '#fca5a5', RED); }
  function caterpillar(x, y, k) { var s = ''; for (var i = 5; i >= 0; i--) s += dot(x + i * 13 * k, y - (i % 2) * 4 * k, 9 * k, '#a3e635', '#4d7c0f'); return s + dot(x - 3 * k, y - 2 * k, 1.8 * k, INK) + curve('M ' + r1(x - 2 * k) + ' ' + r1(y - 9 * k) + ' L ' + r1(x - 7 * k) + ' ' + r1(y - 16 * k), INK, 1.5); }
  function leaf(x, y, w, h, spots) { return blob('M ' + x + ' ' + (y + h / 2) + ' Q ' + (x + w * 0.4) + ' ' + (y - h * 0.3) + ' ' + (x + w) + ' ' + (y + h / 2) + ' Q ' + (x + w * 0.4) + ' ' + (y + h * 1.3) + ' ' + x + ' ' + (y + h / 2) + ' Z', '#4ade80', GREEN) + (spots || '') + curve('M ' + (x - 14) + ' ' + (y + h / 2) + ' H ' + (x + w - 12), GREEN, 2.5); }

  /* Hook: the medicine breaks the bacterium but not the virus */
  function picHook() {
    var s = capsule(78, 12) + arrow(100, 36, 100, 56, RED) + bug(40, 64, 120, 56) + curve('M 62 62 L 72 76 L 64 84 L 76 96 M 138 122 L 130 108 L 140 100 L 128 90', '#ffffff', 7) + curve('M 62 62 L 72 76 L 64 84 L 76 96 M 138 122 L 130 108 L 140 100 L 128 90', RED, 2);
    s += capsule(278, 12) + arrow(300, 34, 300, 47, RED) + flu(300, 95, 32);
    return svgWrap(196, s + T(100, 158, 'Vi khuẩn', 'Bacterium') + T(300, 158, 'Virus cúm', 'Flu virus'));
  }
  /* Chain 1, drawn to one scale: 100 px = 1 micrometre; a bacterium 3 µm long, a flu virus 0.1 µm wide */
  function picSize() {
    var s = bug(16, 18, 300, 90) + '<circle class="small" cx="358" cy="63" r="5" fill="#7c3aed"/>' + curve('M 357 74 L 342 112', MUTED, 2);
    return svgWrap(180, s + T(120, 142, 'Vi khuẩn', 'Bacterium') + T(318, 142, 'Virus cúm', 'Flu virus'));
  }
  function picParts() {
    var s = hex(98, 82, 58) + curve('M 150 58 H 188', MUTED, 2) + curve('M 122 98 L 150 120 H 188', MUTED, 2);
    return svgWrap(164, s + T(198, 58, 'Vỏ protein', 'Protein coat', { anchor: 'start', fill: BLUE }) + T(198, 124, 'Lõi di truyền', 'Genetic core', { anchor: 'start', fill: RED }));
  }
  function picEnvelope() {
    var s = flu(104, 86, 56) + curve('M 170 50 H 196 M 154 112 L 196 122', MUTED, 2);
    return svgWrap(172, s + T(206, 56, 'Gai', 'Spikes', { anchor: 'start', fill: '#6d28d9' }) + T(206, 126, 'Vỏ ngoài', 'Envelope', { anchor: 'start', fill: '#6d28d9' }));
  }
  function picNoCell() {
    return svgWrap(180, bug(24, 26, 150, 78) + hex(296, 66, 36) + T(99, 138, 'Một tế bào', 'One cell') + T(292, 138, 'Chưa là tế bào', 'Not a cell'));
  }
  function picShapes() {
    var s = [4, 136, 268].map(function (x) { return '<rect class="vshape-card" x="' + x + '" y="8" width="128" height="154" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; }).join('');
    s += '<g transform="rotate(-35 68 58)">' + rod(24, 47, 88, 22) + '</g>' + hex(200, 58, 34) + phage(332, 50, 1);
    return svgWrap(172, s + T(68, 128, 'Xoắn', 'Helical') + T(200, 128, 'Khối', 'Polyhedral') + T(332, 128, 'Hỗn hợp', 'Complex'));
  }
  /* Chain 2 */
  function picHost() {
    var s = hex(26, 40, 13) + arrow(42, 48, 74, 62) + dot(144, 86, 74, '#fef9c3', RUST, 4) + dot(144, 86, 22, '#ddd6fe', '#6d28d9', 2.5);
    [[104, 54], [138, 36], [178, 50], [198, 86], [180, 124], [142, 138], [100, 118], [88, 86]].forEach(function (p) { s += hex(p[0], p[1], 12); });
    return svgWrap(172, s + T(308, 82, 'Tế bào sống', 'Living cell'));
  }
  function picIll() {
    var s = face(96, 60, 38) + curve('M 84 78 Q 96 70 108 78', INK, 2.5) + blob('M 88 64 L 104 64 L 110 74 L 82 74 Z', '#ffffff', LINE, 2) + dot(68, 72, 6, '#fca5a5') + dot(124, 72, 6, '#fca5a5');
    s += leaf(236, 20, 140, 80, [[280, 48, 12, 7], [312, 40, 10, 6], [300, 74, 13, 7], [338, 58, 10, 6], [266, 66, 7, 5], [330, 76, 7, 4]].map(function (p) { return oval(p[0], p[1], p[2], p[3], '#fef08a'); }).join(''));
    return svgWrap(172, s + T(96, 132, 'Bệnh cúm', 'Flu') + T(300, 132, 'Khảm lá đậu', 'Bean mosaic'));
  }
  function picKinds() {
    var s = '<g opacity="0.55">' + flu(68, 60, 34) + '</g>' + flu(200, 60, 34) + cross(200, 60) + curve('M 332 92 V 58', '#7c3aed', 6) + dot(332, 46, 14, '#7c3aed');
    return svgWrap(168, s + T(68, 128, 'Đã yếu', 'Weakened') + T(200, 128, 'Đã chết', 'Killed') + T(332, 128, 'Một phần', 'One part'));
  }
  function picMemory() {
    var s = '<g opacity="0.6">' + flu(74, 62, 24) + '</g>' + guard(136, 66, 21) + flu(300, 62, 24);
    [[246, 62], [264, 24], [336, 24], [354, 62], [336, 100], [264, 100]].forEach(function (p) { s += guard(p[0], p[1], 15); });
    return svgWrap(186, s + T(100, 148, 'Làm quen', 'First meeting') + T(300, 148, 'Gặp lại', 'Next time'));
  }
  function picPest() {
    var s = leaf(34, 40, 200, 78) + dot(196, 56, 15, PAPER) + dot(182, 50, 11, PAPER) + caterpillar(78, 62, 1.1) + hex(276, 40, 16) + arrow(256, 44, 172, 52);
    return svgWrap(182, s + T(300, 92, 'Virus', 'Virus') + T(130, 142, 'Sâu ăn lá', 'Caterpillar'));
  }
  /* Question figures */
  function picMinh() {
    var s = enveloped(96, 110, 66, ''); s += [[60, 80], [96, 58], [134, 84], [142, 118], [122, 154], [84, 160], [52, 128], [76, 62], [118, 66], [50, 106], [104, 166], [138, 140]].map(function (p) { return dot(p[0], p[1], 3.5, '#a16207'); }).join('') + hex(96, 110, 34);
    s += curve('M 170 66 L 194 42 M 124 98 L 194 92 M 108 122 L 194 146 M 126 156 L 194 200', MUTED, 2);
    return svgWrap(238, s + T(204, 44, 'Vỏ có gai', 'Spiky envelope', { anchor: 'start' }) + T(204, 96, 'Vỏ protein', 'Protein coat', { anchor: 'start' }) + T(204, 150, 'Lõi di truyền', 'Genetic core', { anchor: 'start' }) + T(204, 204, 'Tế bào chất', 'Cytoplasm', { anchor: 'start' }));
  }
  function picGrids() {
    function grid(x, ill) { var s = ''; for (var i = 0; i < 100; i++) s += '<circle class="' + (i < ill ? 'ill' : 'well') + '" cx="' + (x + (i % 10) * 16) + '" cy="' + (16 + Math.floor(i / 10) * 16) + '" r="6" fill="' + (i < ill ? '#dc2626' : '#cbd5e1') + '"/>'; return s; }
    return svgWrap(286, grid(28, 10) + grid(228, 25) + T(100, 198, 'Đã tiêm', 'Vaccinated') + T(300, 198, 'Chưa tiêm', 'Not vaccinated') + dot(126, 243, 7, '#dc2626') + T(144, 250, 'Mắc cúm', 'Got flu', { anchor: 'start' }));
  }
  function picFour() {
    var s = hex(56, 60, 38, true) + hex(152, 60, 38) + flu(250, 60, 34) + rod(310, 44, 80, 32) + curve('M 322 60 Q 334 50 346 60 Q 358 70 378 60', '#dc2626', 3);
    return svgWrap(140, s + T(56, 128, 'A') + T(152, 128, 'B') + T(250, 128, 'C') + T(350, 128, 'D'));
  }
  function picRecord() {
    var s = box(36, 12, 328, 206, '#ffffff', LINE, 8) + curve('M 36 48 H 364 M 36 104 H 364 M 36 160 H 364', '#94a3b8', 2);
    [66, 122, 178].forEach(function (y) { s += box(298, y - 4, 32, 32, '#f8fafc', LINE, 4); });
    return svgWrap(230, s + tick(314, 78) + tick(314, 134) + T(200, 38, 'Nam') + T(54, 74, 'Vaccine sởi', 'Measles vaccine', { anchor: 'start' }) + T(54, 130, 'Vaccine quai bị', 'Mumps vaccine', { anchor: 'start' }) + T(54, 186, 'Vaccine thuỷ đậu', 'Chickenpox vaccine', { anchor: 'start' }));
  }
  function picHandle() {
    var s = box(60, 10, 280, 130, '#fcd9a0', RUST, 4) + box(110, 40, 34, 74, '#cbd5e1', LINE, 6) + box(118, 62, 130, 20, '#e2e8f0', LINE, 10);
    [[154, 68], [170, 76], [188, 67], [204, 75], [222, 69]].forEach(function (p) { s += hex(p[0], p[1], 5); });
    return svgWrap(150, s);
  }
  /* The cause of four illnesses, each cut open; the scales differ */
  function picCauses() {
    var s = hex(100, 56, 34);
    s += box(236, 44, 118, 24, '#fde68a', RUST, 12) + dot(350, 56, 17, '#fde68a', RUST, 2.5) + coil(286, 56, 9, 2.5);
    s += dot(100, 188, 38, '#fecaca', '#dc2626', 2.5) + oval(104, 188, 20, 15, '#e0f2fe', LINE, 2.5) + dot(108, 188, 6, '#c4b5fd', '#6d28d9', 2);
    s += curve('M 236 206 L 290 186 L 356 194 M 290 186 L 330 164', LINE, 15) + curve('M 236 206 L 290 186 L 356 194 M 290 186 L 330 164', '#fef3c7', 10) + [[258, 198], [308, 179], [324, 190], [344, 193]].map(function (p) { return dot(p[0], p[1], 3.5, '#6d28d9'); }).join('');
    return svgWrap(284, s + T(100, 118, 'Bại liệt', 'Polio') + T(300, 118, 'Uốn ván', 'Tetanus') + T(100, 252, 'Sốt rét', 'Malaria') + T(300, 252, 'Hắc lào', 'Ringworm'));
  }
  function picTwo() {
    return svgWrap(152, rod(24, 42, 150, 24) + thread(224, 54, 152, 20) + T(102, 112, 'Khảm thuốc lá', 'Tobacco mosaic') + T(300, 112, 'Ebola'));
  }
  /* The day of a dengue mosquito: a sketch, not counted data */
  function picDay() {
    function px(h) { return 24 + h * 352 / 24; }
    var s = box(24, 14, 352, 110, '#fef9c3') + box(24, 14, px(6) - 24, 110, '#c7d2fe') + box(px(18), 14, 376 - px(18), 110, '#c7d2fe') + moon(56, 40, 14) + sun(px(12), 42, 12) + moon(352, 40, 14);
    s += blob('M 24 124 V 120 L ' + px(4.5) + ' 119 Q ' + px(5.6) + ' 118 ' + px(6.2) + ' 88 Q ' + px(7) + ' 58 ' + px(8) + ' 88 Q ' + px(8.8) + ' 108 ' + px(12) + ' 106 Q ' + px(15) + ' 106 ' + px(16) + ' 84 Q ' + px(17) + ' 54 ' + px(18) + ' 86 Q ' + px(18.6) + ' 116 ' + px(20) + ' 119 L 376 120 V 124 Z', '#fca5a5', RED, 2) + mosquito(px(7.1), 40, 0.8) + mosquito(px(16.6), 40, 0.8);
    return svgWrap(216, s + T(px(6), 150, '6') + T(px(12), 150, '12') + T(px(18), 150, '18') + T(200, 178, 'Giờ trong ngày', 'Hour of the day'));
  }
  function picField() {
    var s = box(0, 118, 400, 34, '#a16207', null, 14);
    [70, 200, 330].forEach(function (x) { s += leaf(x - 46, 74, 60, 38) + leaf(x - 10, 70, 60, 42); });
    s += caterpillar(168, 78, 0.9) + oval(300, 40, 13, 8, '#fde047', INK) + curve('M 296 33 V 47 M 304 33 V 47', INK, 3) + oval(296, 27, 9, 6, '#e0f2fe', LINE, 1.5) + oval(308, 26, 8, 6, '#e0f2fe', LINE, 1.5);
    return svgWrap(152, s);
  }
  function picPrevent() {
    var s = box(36, 18, 64, 80, '#dbeafe', BLUE, 6) + curve('M 50 42 H 70 M 50 62 H 70 M 50 82 H 70', LINE, 3) + tick(84, 42, 3) + tick(84, 64, 3);
    s += curve('M 176 22 H 206 Q 214 22 214 32', '#64748b', 9) + curve('M 214 42 V 56', '#38bdf8', 6) + blob('M 168 84 Q 186 62 214 66 Q 236 66 240 80 Q 226 98 196 98 Q 176 98 168 84 Z', '#fde4cf', LINE) + [[186, 74, 7], [202, 66, 6], [222, 72, 8], [210, 82, 6], [232, 62, 5]].map(function (p) { return dot(p[0], p[1], p[2], '#ffffff', '#38bdf8'); }).join('');
    s += net(278, 16, 100, 84);
    return svgWrap(168, s + T(68, 132, 'Sổ tiêm', 'Record') + T(200, 132, 'Rửa tay', 'Hands') + T(330, 132, 'Mắc màn', 'Net'));
  }
  function picMap() {
    var s = hex(72, 60, 38) + dot(200, 60, 40, '#fef9c3', RUST, 3) + [[184, 40], [212, 38], [226, 62], [208, 84], [180, 78], [200, 60]].map(function (p) { return hex(p[0], p[1], 9); }).join('') + flu(328, 60, 17) + [[290, 60], [310, 24], [348, 24], [366, 60], [348, 96], [310, 96]].map(function (p) { return guard(p[0], p[1], 11); }).join('');
    return svgWrap(168, s + T(72, 132, 'Vỏ, lõi', 'Coat, core') + T(200, 132, 'Nhân lên', 'Multiply') + T(328, 132, 'Vaccine'));
  }

  KL.registerLesson({
    id: 'b6-viruses',
    version: 2,
    minutes: 30,
    summary: q('Virus khác vi khuẩn thế nào, vì sao kháng sinh không chữa được cúm, và vaccine giúp con ra sao?',
      'How do viruses differ from bacteria, why can antibiotics not cure flu, and how do vaccines help you?'),

    terms: [
      { vi: 'virus', en: 'virus', note: q('rất nhỏ, chưa có cấu tạo tế bào, chỉ nhân lên được trong tế bào sống', 'very tiny, not made of cells, multiplies only inside a living cell') },
      { vi: 'vỏ protein và lõi di truyền', en: 'protein coat and genetic core', note: q('hai phần có ở mọi virus; lõi là vật chất di truyền (DNA hoặc RNA)', 'the two parts every virus has; the core is genetic material (DNA or RNA)') },
      { vi: 'vaccine', en: 'vaccine', note: q('chứa mầm bệnh đã yếu, đã chết hoặc một phần của nó, giúp cơ thể làm quen trước; loại mới hơn gửi bản hướng dẫn để cơ thể tự làm ra phần đó', 'has a weakened or killed germ or one part of it, so the body meets it early; newer kinds send instructions for making that part') },
      { vi: 'tế bào chủ', en: 'host cell', note: q('tế bào sống bị virus chui vào để nhân lên', 'the living cell a virus enters to multiply') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Virus: cấu tạo', en: 'Viruses: structure' }, url: 'https://www.youtube.com/watch?v=2eedrewTIwY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Virus: vai trò, phòng bệnh', en: 'Viruses: roles and prevention' }, url: 'https://www.youtube.com/watch?v=U2FZDSA56Bk' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Virus', en: 'Viruses' }, url: 'https://www.youtube.com/watch?v=ud5UcKiTuIU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Viruses structure and vaccines for kids (tiếng Anh)', 'Viruses and vaccines (English)'), url: search('viruses structure shapes vaccines vs antibiotics for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bacteria vs viruses explained for kids (tiếng Anh)', 'Bacteria vs viruses (English)'), url: search('bacteria vs viruses differences for kids science') }
    ],

    steps: {
      hook: {
        scenario: q('Lan bị cúm, một bệnh do virus. Bạn của Lan bảo: “Uống kháng sinh là khỏi.” Bác sĩ thì nói kháng sinh trị được bệnh do vi khuẩn, còn cúm thì không.',
          'Lan has flu, an illness caused by a virus. A friend says, “Take antibiotics and you will be fine.” The doctor says antibiotics treat illnesses from bacteria, but not flu.'),
        figure: { svg: picHook(), alt: q('Viên thuốc kháng sinh làm vi khuẩn bị vỡ, còn virus cúm vẫn nguyên.', 'An antibiotic capsule breaks a bacterium, while the flu virus stays whole.') },
        text: q('Kháng sinh phá những bộ phận mà tế bào vi khuẩn cần để sống.', 'Antibiotics damage the parts that a bacterial cell needs to live.'),
        prompt: q('Theo con, vì sao thuốc đó không phá được virus cúm?', 'Why do you think that medicine cannot break the flu virus?'),
        options: [
          { text: q('Vì vỏ virus dày hơn vỏ của vi khuẩn', 'Its coat is thicker than a bacterium’s') },
          { text: q('Vì virus không có cấu tạo như vi khuẩn', 'It is not built the way a bacterium is') },
          { text: q('Vì virus là loại vi khuẩn nhỏ nhất', 'It is the smallest kind of bacterium') }
        ],
        answer: 1,
        reveal: q('Virus không có những bộ phận mà kháng sinh phá. Khi thấy không khoẻ, con nói với người lớn để đi khám, không tự uống thuốc.',
          'A virus does not have the parts that antibiotics damage. When you feel unwell, tell a grown-up so you can see a doctor; never take medicine on your own.')
      },

      explore: {
        intro: q('Mỗi đặc điểm dưới đây là của virus, của vi khuẩn, hay của cả hai? Con nhìn hình rồi đoán.',
          'Does each feature below belong to viruses, to bacteria, or to both? Look at the picture and guess.'),
        widget: 'b6-viruses/compare-bv',
        tasks: [
          { id: 'inspect-one', auto: true, text: q('Xếp đúng ngay lần đầu 2 đặc điểm thuộc hai nhóm khác nhau.', 'Sort 2 features from two different groups right the first time.') },
          { id: 'compare-both', auto: true, text: q('Xếp đúng ngay lần đầu ở đủ ba nhóm: virus, vi khuẩn, cả hai.', 'Sort right the first time in all three groups: viruses, bacteria, both.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Virus trông thế nào?', 'What does a virus look like?'),
            items: [
              { svg: picSize(), alt: q('Vẽ cùng một tỉ lệ: vi khuẩn dài gần hết hình, virus cúm chỉ là một chấm nhỏ.', 'Drawn to one scale: the bacterium nearly fills the picture, the flu virus is a small dot.'),
                text: q('Virus nhỏ hơn vi khuẩn rất nhiều, phần lớn phải nhìn bằng kính hiển vi điện tử.', 'Viruses are far smaller than bacteria; most can be seen only with an electron microscope.') },
              { svg: picParts(), alt: q('Hạt virus cắt đôi: vỏ protein ở ngoài, lõi di truyền ở trong.', 'A virus cut open: the protein coat outside, the genetic core inside.'),
                text: q('Virus nào cũng có lõi là vật chất di truyền và lớp vỏ protein bọc quanh lõi.', 'Every virus has a core of genetic material and a protein coat wrapped around it.') },
              { svg: picEnvelope(), alt: q('Virus cúm có thêm lớp vỏ ngoài với nhiều gai.', 'The flu virus has an extra envelope with many spikes.'),
                text: q('Một số virus, như virus cúm, còn có thêm một lớp vỏ ngoài với nhiều gai.', 'Some viruses, like the flu virus, also have an outer envelope with many spikes.') },
              { svg: picNoCell(), alt: q('Bên trái là một vi khuẩn, bên phải là một virus, đều cắt đôi.', 'A bacterium on the left and a virus on the right, both cut open.'),
                text: q('Vi khuẩn là một tế bào hoàn chỉnh, còn virus chưa có cấu tạo tế bào.', 'A bacterium is a complete cell, while a virus is not made of cells.') },
              { svg: picShapes(), alt: q('Ba dạng virus: que có vỏ cuộn vòng, khối nhiều mặt, và loại có đầu với đuôi.', 'Three virus shapes: a rod with a wound coat, a many-sided block, and one with a head and a tail.'),
                text: q('Virus có ba dạng chính là dạng xoắn, dạng khối và dạng hỗn hợp.', 'Viruses have three main shapes: helical, polyhedral and complex.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6vi-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picMinh(), alt: q('Hình Minh vẽ có bốn phần: vỏ có gai, vỏ protein, lõi di truyền và tế bào chất.', 'Minh’s drawing has four parts: a spiky envelope, a protein coat, a genetic core and cytoplasm.') },
              prompt: q('Minh vẽ một hạt virus gồm bốn phần. Bạn ấy phải xoá phần nào?', 'Minh draws a virus with four parts. Which part must be rubbed out?'),
              options: [
                { text: q('Tế bào chất', 'The cytoplasm'), correct: true, feedback: q('Đúng rồi. Chỉ tế bào mới có phần này.', 'Right. Only cells have this part.') },
                { text: q('Lớp vỏ có gai', 'The spiky envelope'), feedback: q('Con xem lại hình virus cúm ở trên nhé.', 'Look back at the flu virus above.') },
                { text: q('Lõi di truyền', 'The genetic core'), feedback: q('Nếu bỏ phần này thì virus còn vật chất di truyền không?', 'Without it, would the virus still have genetic material?') }
              ],
              explain: q('Virus chưa phải là tế bào nên không có những phần riêng của tế bào.', 'A virus is not a cell, so it has none of the parts that belong to cells.')
            }
          },
          {
            type: 'chain',
            title: q('Virus và cuộc sống của con', 'Viruses and your life'),
            items: [
              { svg: picHost(), alt: q('Một virus sắp vào tế bào; bên trong tế bào đã có nhiều virus mới.', 'One virus is about to enter a cell; many new viruses are inside it.'),
                text: q('Virus chỉ nhân lên được khi đã vào bên trong một tế bào sống.', 'A virus can multiply only after it gets inside a living cell.') },
              { svg: picIll(), alt: q('Một bạn đang lau mũi; một chiếc lá đậu có nhiều đốm vàng.', 'A child wiping their nose; a bean leaf with many yellow patches.'),
                text: q('Nhiều virus gây bệnh cho người, con vật và cây, ví dụ bệnh cúm hay bệnh khảm lá.', 'Many viruses make people, animals and plants ill, for example with flu or leaf mosaic.') },
              { svg: picKinds(), alt: q('Ba thứ có thể có trong vaccine: mầm bệnh vẽ mờ, mầm bệnh có dấu gạch, và một cái gai.', 'Three things a vaccine may hold: a faded germ, a crossed-out germ, and one spike.'),
                text: q('Vaccine thường chứa mầm bệnh đã yếu, đã chết, hoặc chỉ một phần của mầm bệnh.', 'A vaccine usually holds a weakened germ, a killed germ, or only one part of a germ.') },
              { svg: picMemory(), alt: q('Lần đầu có một tế bào bảo vệ gặp mầm bệnh yếu; lần sau có sáu tế bào vây quanh virus.', 'At first one defender cell meets a weak germ; next time six of them surround the virus.'),
                text: q('Cơ thể làm quen với mầm bệnh trước, nên lần sau gặp thật thì chống lại nhanh hơn.', 'The body meets the germ early, so it fights back faster when the real one comes.') },
              { svg: picPest(), alt: q('Virus đi vào con sâu đang ăn lá.', 'A virus goes into a caterpillar that is eating a leaf.'),
                text: q('Con người còn dùng một số virus để trừ sâu hại cây.', 'People also use some viruses to control insects that harm crops.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Khi ho hay hắt hơi, con che miệng bằng khăn giấy hoặc khuỷu tay. Bị ốm không phải lỗi của ai cả: con nói với người lớn để được nghỉ và đi khám.',
              'When you cough or sneeze, cover your mouth with a tissue or your elbow. Being ill is nobody’s fault: tell a grown-up so you can rest and see a doctor.')
          },
          {
            type: 'check',
            question: {
              id: 'b6vi-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picGrids(), alt: q('Hai nhóm, mỗi nhóm 100 chấm. Nhóm đã tiêm có 10 chấm đỏ, nhóm chưa tiêm có 25 chấm đỏ.', 'Two groups of 100 dots. The vaccinated group has 10 red dots, the other has 25.') },
              prompt: q('Giả sử mỗi nhóm có 100 bạn, chấm đỏ là bạn mắc cúm. Hình cho con biết điều gì?', 'Suppose each group has 100 children; a red dot is a child who got flu. What does the picture tell you?'),
              options: [
                { text: q('Tiêm rồi thì ít mắc hơn, nhưng vẫn có thể mắc', 'Vaccinated children got it less, but still could'), correct: true, feedback: q('Đúng rồi. Con đã đếm cả hai nhóm.', 'Right. You counted both groups.') },
                { text: q('Tiêm rồi thì chắc chắn không mắc bệnh nữa', 'After the vaccine nobody can get flu any more'), feedback: q('Con tìm xem nhóm đã tiêm có chấm đỏ nào không.', 'Check for red dots in the vaccinated group.') },
                { text: q('Tiêm hay không thì số bạn mắc cũng như nhau', 'The number of ill children is the same either way'), feedback: q('Con đếm chấm đỏ ở từng nhóm rồi so sánh.', 'Count the red dots in each group and compare.') }
              ],
              explain: q('Nhóm đã tiêm có 10 bạn mắc, nhóm kia 25 bạn. Vaccine còn giúp bệnh ít trở nặng.', '10 fell ill in the vaccinated group and 25 in the other. Vaccines also make severe illness less likely.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Ba hình: virus có vỏ và lõi; virus nhân lên trong tế bào; các tế bào bảo vệ vây quanh virus.', 'Three pictures: a virus with coat and core; viruses multiplying in a cell; defenders around a virus.') },
        keyPoints: [
          { svg: picParts(), alt: q('Vỏ protein và lõi di truyền.', 'The protein coat and the genetic core.'), text: q('Virus chưa có tế bào, nhưng luôn có vỏ protein bọc lõi di truyền.', 'A virus has no cells but always has a coat and a core.') },
          { svg: picHost(), alt: q('Virus nhân lên trong tế bào.', 'Viruses multiplying in a cell.'), text: q('Virus chỉ nhân lên bên trong tế bào sống.', 'Viruses multiply only inside living cells.') },
          { svg: picMemory(), alt: q('Cơ thể làm quen với mầm bệnh.', 'The body gets to know a germ.'), text: q('Vaccine giúp ít mắc bệnh và ít bị nặng hơn.', 'Vaccines mean less illness and fewer severe cases.') }
        ],
        links: [
          { lesson: 'b6-bacteria', note: q('Xem lại cấu tạo tế bào vi khuẩn để so với virus.', 'Look again at a bacterial cell and compare it with a virus.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6vi-p1',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picFour(), alt: q('Bốn hình cắt đôi: A là khối rỗng; B là khối có sợi bên trong; C có thêm vỏ gai; D hình que có sợi bên trong.', 'Four cut-open drawings: A is an empty block; B is a block with a thread inside; C also has a spiky envelope; D is a rod with a thread inside.') },
            prompt: q('Bốn hình vẽ virus cắt đôi. Hình nào còn thiếu một phần mà virus nào cũng phải có?', 'Four viruses drawn cut open. Which drawing lacks a part that every virus must have?'),
            options: [
              { text: q('Hình A', 'Drawing A'), correct: true, feedback: q('Đúng rồi. Bên trong hình này trống rỗng.', 'Right. It is empty inside.') },
              { text: q('Hình B', 'Drawing B'), feedback: q('Con thử tìm lớp vỏ và phần lõi trong hình này.', 'Look for the coat and the core in this one.') },
              { text: q('Hình C', 'Drawing C'), feedback: q('Hình này có thêm một lớp. Thêm có phải là thiếu không?', 'This one has an extra layer. Is extra the same as missing?') },
              { text: q('Hình D', 'Drawing D'), feedback: q('Dáng dài thì khác, nhưng con xem bên trong có gì.', 'The long shape is different, but look at what is inside.') }
            ],
            explain: q('Chỉ có vỏ mà không có vật chất di truyền thì không thành virus hoàn chỉnh được.', 'A coat without genetic material is not a complete virus.')
          },
          {
            id: 'b6vi-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picRecord(), alt: q('Sổ tiêm của Nam: vaccine sởi và quai bị có dấu tích, vaccine thuỷ đậu chưa có.', 'Nam’s record: measles and mumps vaccines are ticked, chickenpox is not.') },
            prompt: q('Đây là sổ tiêm của Nam. Cơ thể Nam đã sẵn sàng chống virus thuỷ đậu chưa?', 'This is Nam’s vaccine record. Is Nam’s body ready to fight the chickenpox virus?'),
            options: [
              { text: q('Chưa, vì cơ thể chưa làm quen với virus này', 'Not yet; the body has not met this virus before'), correct: true, feedback: q('Đúng rồi. Mỗi vaccine chỉ cho cơ thể làm quen với những mầm bệnh nhất định.', 'Right. Each vaccine shows the body only certain germs.') },
              { text: q('Chưa, vì vaccine sởi chỉ dùng được một ngày', 'Not yet; a measles vaccine works for only one day'), feedback: q('Cơ thể nhớ mầm bệnh được lâu. Con xem Nam đã tiêm những gì.', 'The body remembers a germ for long. See which vaccines Nam has had.') },
              { text: q('Rồi, vì tiêm hai loại là chống được mọi virus', 'Yes; two vaccines are enough against every virus'), feedback: q('Cơ thể nhận ra mầm bệnh nó đã gặp. Nam đã gặp mầm bệnh nào?', 'The body knows the germs it has met. Which ones has Nam met?') },
              { text: q('Rồi, vì sởi và thuỷ đậu đều làm da nổi nốt', 'Yes; measles and chickenpox both give you spots'), feedback: q('Hai bệnh trông hơi giống nhau, nhưng có phải cùng một virus không?', 'The two look a bit alike, but is it the same virus?') }
            ],
            explain: q('Vì thế trẻ em cần nhiều loại vaccine. Tiêm loại nào, lúc nào thì theo lịch và lời dặn của bác sĩ.', 'That is why children need several vaccines. The schedule and the doctor say which and when.')
          },
          {
            id: 'b6vi-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('An nói: “Virus chỉ gây hại, chẳng giúp được việc gì.” Ví dụ nào cho thấy An nói chưa đúng?', 'An says, “Viruses only do harm; they are no use for anything.” Which example shows that An is wrong?'),
            options: [
              { text: q('Làm yếu mầm bệnh sởi để làm vaccine', 'Weakening the measles germ to make a vaccine'), correct: true, feedback: q('Đúng rồi. Mầm bệnh sởi là một loại virus.', 'Right. The measles germ is a virus.') },
              { text: q('Ủ sữa ấm qua đêm để có sữa chua', 'Keeping warm milk overnight to make yogurt'), feedback: q('Việc này có ích, nhưng nhờ nhóm sinh vật nào?', 'This is useful, but which group of living things does it?') },
              { text: q('Nuôi rong trong bể để có oxygen cho cá', 'Growing water plants to give fish oxygen'), feedback: q('Thứ tạo ra oxygen ở đây có phải là virus không?', 'Is it a virus that makes the oxygen here?') },
              { text: q('Ủ lá rụng trong vườn cho thành mùn', 'Letting fallen leaves in the garden turn to humus'), feedback: q('Ai làm lá mục đi: virus hay nhóm khác?', 'What rots the leaves: viruses or another group?') }
            ],
            explain: q('Virus còn được dùng để trừ sâu và làm ra một số chế phẩm y học. Ba việc kia là của vi khuẩn, nấm hoặc cây.', 'Viruses also help control insects and make some medical products. The other three are done by bacteria, fungi or plants.')
          },
          {
            id: 'b6vi-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picHandle(), alt: q('Tay nắm cửa có vài hạt virus vẽ phóng to.', 'A door handle with a few viruses drawn much larger than life.') },
            prompt: q('Giả sử có 100 hạt virus cúm rơi lên tay nắm cửa khô. Một giờ sau, điều nào có thể xảy ra?', 'Suppose 100 flu viruses land on a dry door handle. What may be true one hour later?'),
            options: [
              { text: q('Không có thêm hạt nào, nhưng vẫn có thể lây', 'There are no new ones, but they can still infect'), correct: true, feedback: q('Đúng rồi. Vì vậy con rửa tay trước khi chạm lên mắt, mũi, miệng.', 'Right. So wash your hands before touching your eyes, nose or mouth.') },
              { text: q('Có nhiều hơn 100 hạt, nên càng dễ lây hơn', 'There are more than 100, so they infect more easily'), feedback: q('Trên tay nắm cửa có thứ mà virus cần để nhân lên không?', 'Does the handle have what a virus needs to multiply?') },
              { text: q('Vẫn đủ 100 hạt, nhưng không còn lây được nữa', 'All 100 are there, but none can infect any more'), feedback: q('Không nhân lên được có nghĩa là hết gây bệnh ngay không?', 'Does “cannot multiply” mean “harmless at once”?') },
              { text: q('Mất hết từ lúc vừa rơi ra khỏi người bệnh', 'All were gone the moment they left the ill person'), feedback: q('Nếu vậy thì vì sao bác sĩ dặn lau những chỗ nhiều người chạm?', 'Then why do doctors ask us to wipe things many people touch?') }
            ],
            explain: q('Tay nắm cửa không phải tế bào sống nên virus không nhân lên. Virus cúm vẫn có thể gây bệnh sau vài giờ, có khi tới hai ngày.', 'A handle is not a living cell, so viruses cannot multiply there. Flu viruses may still infect after some hours, sometimes up to two days.')
          },
          {
            id: 'b6vi-p5',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picCauses(), alt: q('Bốn tác nhân cắt đôi: bại liệt là một khối nhiều mặt có sợi ở trong; uốn ván là một tế bào dài; sốt rét là một tế bào có nhân nằm trong hồng cầu; hắc lào là sợi nhiều nhánh có nhân.', 'Four causes cut open: polio is a many-sided block with a thread inside; tetanus is one long cell; malaria is a cell with a nucleus inside a red blood cell; ringworm is a branching thread with nuclei.') },
            prompt: q('Hình vẽ thứ gây ra bốn bệnh, mỗi hình phóng to khác nhau. Bệnh nào do virus?', 'The picture shows what causes four illnesses, each enlarged differently. Which one comes from a virus?'),
            options: [
              { text: q('Bại liệt', 'Polio'), correct: true, feedback: q('Đúng rồi. Con đã nhận ra thứ không phải là tế bào.', 'Right. You spotted the one that is not a cell.') },
              { text: q('Uốn ván', 'Tetanus'), feedback: q('Con so hình này với hình vi khuẩn ở phần trước.', 'Compare it with the bacterium in the earlier picture.') },
              { text: q('Sốt rét', 'Malaria'), feedback: q('Bên trong có một nhân tròn. Virus có nhân không?', 'There is a round nucleus inside. Do viruses have one?') },
              { text: q('Hắc lào', 'Ringworm'), feedback: q('Sợi dài này có nhiều nhân. Đó là dấu hiệu của tế bào.', 'This long thread has many nuclei, a sign of cells.') }
            ],
            explain: q('Sởi, cúm và sốt xuất huyết cũng do virus. Uốn ván do vi khuẩn, sốt rét do nguyên sinh vật, hắc lào do nấm.', 'Measles, flu and dengue are viral too. Tetanus comes from bacteria, malaria from a protist, ringworm from a fungus.')
          },
          {
            id: 'b6vi-p6',
            type: 'mcq',
            kind: 'predict',
            figure: { svg: picTwo(), alt: q('Virus khảm thuốc lá là một que thẳng, virus Ebola là một sợi uốn cong; trên cả hai có các vạch xếp nghiêng đều nhau.', 'The tobacco mosaic virus is a straight rod, the Ebola virus a bent thread; both have even slanting stripes.') },
            prompt: q('Hai virus này một thẳng, một cong. Con nhìn cách xếp của lớp vỏ: chúng thuộc dạng nào?', 'One of these viruses is straight, the other bent. Look at how the coat is arranged: which shape are they?'),
            options: [
              { text: q('Cả hai cùng dạng xoắn', 'Both are helical'), correct: true, feedback: q('Đúng rồi. Các mảnh vỏ xếp vòng quanh lõi từ đầu tới cuối.', 'Right. The coat pieces wind around the core from end to end.') },
              { text: q('Cả hai cùng dạng hỗn hợp', 'Both are complex'), feedback: q('Dạng này có phần đầu và phần đuôi khác nhau. Con có thấy không?', 'That shape has a different head and tail. Do you see them?') },
              { text: q('Cả hai cùng dạng khối', 'Both are polyhedral'), feedback: q('Dạng này gần tròn, có nhiều mặt phẳng. Con nhìn lại nhé.', 'That shape is nearly round with flat faces. Look again.') },
              { text: q('Mỗi virus một dạng khác nhau', 'Each has a different shape'), feedback: q('Thẳng hay cong chưa đủ để xếp. Con nhìn các vạch trên vỏ.', 'Straight or bent is not enough. Look at the stripes on the coat.') }
            ],
            explain: q('Virus được xếp dạng theo cách các mảnh vỏ ghép lại, không theo thẳng hay cong.', 'Viruses are grouped by how the coat pieces fit together, not by being straight or bent.')
          }
        ]
      },

      apply: {
        intro: q('Giờ con dùng những điều đã biết về virus để giữ sức khoẻ cho mình và cả nhà.', 'Now use what you know about viruses to keep yourself and your family well.'),
        figure: { svg: picPrevent(), alt: q('Sổ tiêm chủng, đôi tay đang rửa với xà phòng, và chiếc giường có màn.', 'A vaccine record, hands washing with soap, and a bed with a net.') },
        mission: q('Cùng người lớn mở sổ tiêm chủng, tìm tên 2 vaccine phòng bệnh do virus. Nếu thiếu mũi nào, con nhờ người lớn hỏi bác sĩ.',
          'Open your vaccine record with a grown-up and find 2 vaccines against viral illnesses. If one is missing, ask the grown-up to talk to a doctor.'),
        questions: [
          {
            id: 'b6vi-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picDay(), alt: q('Hình minh hoạ một ngày từ 0 đến 24 giờ. Vùng đỏ cho biết lúc nào muỗi vằn hay đốt: thấp vào ban đêm, có hai đỉnh gần 7 giờ và 17 giờ, buổi trưa vẫn còn.', 'A sketch of a day from 0 to 24 hours. The red area shows when dengue mosquitoes bite: low at night, two peaks near 7 and 17 o’clock, and still some at noon.') },
            prompt: q('Muỗi vằn truyền virus sốt xuất huyết và đẻ trứng ở nước đọng. Vùng đỏ là lúc muỗi hay đốt. Nhà con nên làm gì?', 'Dengue mosquitoes carry a virus and lay eggs in standing water. The red area shows when they bite. What should your family do?'),
            options: [
              { text: q('Đổ nước đọng; ngủ trưa cũng mắc màn', 'Empty standing water; use a net for naps too'), correct: true, feedback: q('Đúng rồi. Con đã đọc hình và chặn cả chỗ muỗi đẻ trứng.', 'Right. You read the picture and also removed the egg-laying places.') },
              { text: q('Đổ nước đọng; chỉ mắc màn ban đêm', 'Empty standing water; use a net only at night'), feedback: q('Con xem vùng đỏ cao vào lúc nào trong ngày.', 'See at what times of day the red area is high.') },
              { text: q('Đổ nước đọng; ban ngày mặc áo cộc tay', 'Empty standing water; wear short sleeves by day'), feedback: q('Mặc thế ban ngày thì tay con có dễ bị đốt không?', 'Dressed like that by day, could your arms get bitten?') },
              { text: q('Để yên nước đọng; ngủ trưa mắc màn', 'Leave standing water; use a net for naps'), feedback: q('Vậy muỗi mới có còn tiếp tục nở ra quanh nhà không?', 'Would new mosquitoes still hatch around the house?') }
            ],
            explain: q('Muỗi vằn đốt ban ngày, nhiều nhất lúc sáng sớm và chiều tối. Lu, bể chứa nước thì nhờ người lớn đậy kín.', 'These mosquitoes bite by day, most in the early morning and late afternoon. Ask a grown-up to cover water jars and tanks tightly.')
          },
          {
            id: 'b6vi-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picField(), alt: q('Luống rau có một con sâu trên lá và một con ong đang bay.', 'A row of vegetables with a caterpillar on a leaf and a bee flying by.') },
            prompt: q('Bác nông dân phun chế phẩm chứa một virus chỉ nhân lên được trong loài sâu này. Điều gì dễ xảy ra?', 'A farmer sprays a product with a virus that can multiply only in this kind of caterpillar. What will probably happen?'),
            options: [
              { text: q('Sâu ít đi, ong gần như không bị hại', 'Fewer caterpillars; bees are hardly harmed'), correct: true, feedback: q('Đúng rồi. Virus này không nhân lên được trong ong.', 'Right. This virus cannot multiply in bees.') },
              { text: q('Sâu ít đi, ong cũng chết theo gần hết', 'Fewer caterpillars; most bees die as well'), feedback: q('Con đọc lại xem virus này nhân lên được ở đâu.', 'Read again where this virus can multiply.') },
              { text: q('Sâu ít đi, người ăn rau dễ bị lây virus', 'Fewer caterpillars; people eating greens catch it'), feedback: q('Tế bào của người có phải là chỗ virus này nhân lên không?', 'Are human cells a place where this virus multiplies?') },
              { text: q('Sâu vẫn nhiều như cũ vì virus quá nhỏ', 'Just as many caterpillars; a virus is too tiny'), feedback: q('Nhỏ thế nhưng virus cúm vẫn làm người ta ốm. Con nghĩ lại nhé.', 'The flu virus is just as tiny and still makes people ill. Think again.') }
            ],
            explain: q('So với nhiều thuốc hoá học, cách này ít hại con vật có ích và ít gây ô nhiễm hơn. Việc phun vẫn do người lớn làm.', 'Compared with many chemical sprays, this harms helpful animals less and pollutes less. Spraying is still a job for grown-ups.')
          },
          {
            id: 'b6vi-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Bạn con nói: “Bị cúm thì cứ mua kháng sinh mà uống.” Con giải thích cho bạn thế nào? Kể thêm 2 việc giúp phòng bệnh do virus.',
              'A friend says, “If you have flu, just buy antibiotics.” How would you explain it? Add 2 things that help prevent viral illnesses.'),
            points: [
              q('Kháng sinh trị vi khuẩn, không trị virus cúm', 'Antibiotics work on bacteria, not on the flu virus'),
              q('Không tự uống thuốc; nói với người lớn để đi khám', 'Never take medicine on your own; tell a grown-up and see a doctor'),
              q('Hai việc phòng bệnh, ví dụ: tiêm vaccine theo lịch, rửa tay, che miệng khi ho, mắc màn', 'Two ways to prevent illness, such as vaccines on schedule, washing hands, covering coughs, using a net')
            ],
            model: q('Cúm do virus gây ra, mà kháng sinh chỉ trị vi khuẩn, nên uống vào không khỏi. Bạn nên nói với bố mẹ để đi khám. Để phòng bệnh, mình tiêm vaccine theo lịch và rửa tay với xà phòng.',
              'Flu comes from a virus, and antibiotics only work on bacteria, so they will not cure it. Tell your parents and see a doctor. To prevent illness, I get vaccines on schedule and wash my hands with soap.'),
            explain: q('Bài làm tốt nói được vì sao thuốc không có tác dụng và nêu hai việc con làm được thật.', 'A good answer says why the medicine does not work and names two things you can really do.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-vi-struct', front: q('Virus nào cũng có hai phần nào?', 'Which two parts does every virus have?'), back: q('Vỏ protein ở ngoài và lõi di truyền ở trong. Một số virus có thêm vỏ ngoài.', 'A protein coat outside and a genetic core inside. Some also have an outer envelope.'), figure: { svg: picParts(), alt: q('Hạt virus cắt đôi.', 'A virus cut open.') } },
          { id: 'r-vi-shape', front: q('Virus có ba dạng chính nào?', 'What are the three main virus shapes?'), back: q('Dạng xoắn (virus khảm thuốc lá), dạng khối (virus bại liệt) và dạng hỗn hợp (virus kí sinh ở vi khuẩn).', 'Helical (tobacco mosaic virus), polyhedral (polio virus) and complex (viruses that live in bacteria).'), figure: { svg: picShapes(), alt: q('Ba dạng virus.', 'Three virus shapes.') } },
          { id: 'r-vi-life', front: q('Virus nhân lên ở đâu? Ở trên đồ vật thì sao?', 'Where do viruses multiply? What about on objects?'), back: q('Chỉ trong tế bào sống. Trên đồ vật, virus không nhân lên nhưng vẫn có thể lây một thời gian, nên con rửa tay.', 'Only in living cells. On objects they do not multiply but may infect for a while, so wash your hands.'), figure: { svg: picHost(), alt: q('Virus trong tế bào sống.', 'Viruses in a living cell.') } },
          { id: 'r-vi-good', front: q('Con người dùng virus vào những việc gì?', 'What do people use viruses for?'), back: q('Làm vaccine, làm một số chế phẩm y học và trừ sâu hại cây.', 'To make vaccines and some medical products, and to control crop pests.'), figure: { svg: picPest(), alt: q('Virus trừ sâu ăn lá.', 'A virus against a leaf-eating caterpillar.') } },
          { id: 'r-vi-prev', front: q('Kể 3 việc giúp phòng bệnh do virus.', 'Name 3 things that help prevent viral illnesses.'), back: q('Tiêm vaccine theo lịch, rửa tay với xà phòng, tránh muỗi đốt cả ban ngày.', 'Get vaccines on schedule, wash hands with soap, avoid mosquito bites by day too.'), figure: { svg: picPrevent(), alt: q('Sổ tiêm, rửa tay, mắc màn.', 'A record, washing hands, a net.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
