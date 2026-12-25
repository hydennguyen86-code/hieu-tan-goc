/* b6-protists-fungi — Nguyên sinh vật và nấm
 * (KHTN 6, Chương VII Bài 30, 32, Kết nối tri thức; trang 102–112).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Malaria: Anopheles bite from evening to dawn (https://www.cdc.gov/mosquitoes/about/life-cycle-of-anopheles-mosquitoes.html); the parasite lives in
 *   red blood cells after a first stage in the liver (https://www.cdc.gov/dpdx/malaria/index.html); not passed from person to person, nets protect
 *   sleepers (https://www.who.int/news-room/questions-and-answers/item/malaria).
 * - Amoebic dysentery: contaminated water and food, handwashing, boiled water (https://www.cdc.gov/amebiasis/about/index.html).
 * - Algae grow thick with light and nutrients; red tides, toxins (https://oceanservice.noaa.gov/hazards/hab/).
 * - Mouldy food: threads deep inside, toxins, do not sniff, discard bread, legumes and nuts, wrap and bin
 *   (USDA FSIS, https://www.fsis.usda.gov/sites/default/files/media_file/2021-02/Molds_on_Food.pdf).
 * - Poisonous mushrooms: toxins survive cooking, illness may start 6–24 h later (https://www.cdc.gov/mmwr/volumes/66/wr/mm6621a1.htm);
 *   looks cannot tell, many white ones are deadly, go to hospital at once (food safety authority of Viet Nam, through the press).
 * - Lichen: the alga or cyanobacterium makes food, the fungus holds water (https://www.fs.usda.gov/wildflowers/beauty/lichens/biology.shtml).
 * - Yeast turns sugar into carbon dioxide (https://askdruniverse.wsu.edu/2026/04/30/bread-expand-oven/).
 * - Skin fungus: own towels, dry skin (https://www.cdc.gov/ringworm/about/index.html).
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
  function nucleus(x, y, r) { return dot(x, y, r, '#c4b5fd', '#6d28d9', 2.5); }
  function euglena(x, y, k) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    var s = curve('M ' + p(52, -4) + ' Q ' + p(66, -26) + ' ' + p(78, -6) + ' Q ' + p(86, 8) + ' ' + p(96, -8), INK, 2.5);
    s += blob('M ' + p(-62, 4) + ' Q ' + p(-30, -26) + ' ' + p(20, -22) + ' Q ' + p(54, -18) + ' ' + p(54, 0) + ' Q ' + p(52, 18) + ' ' + p(20, 22) + ' Q ' + p(-30, 22) + ' ' + p(-62, 4) + ' Z', '#dcfce7', LINE);
    [[-34, 2], [-16, -11], [-14, 11], [24, -12], [26, 12]].forEach(function (c) { s += '<ellipse class="green" cx="' + r1(x + c[0] * k) + '" cy="' + r1(y + c[1] * k) + '" rx="' + r1(8 * k) + '" ry="' + r1(5 * k) + '" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>'; });
    return s + nucleus(x + 6 * k, y, 8 * k) + dot(x + 45 * k, y - 5 * k, 3.5 * k, '#ef4444');
  }
  function paramecium(x, y, k) {
    var hair = '', i, a, c, n;
    for (i = 0; i < 34; i++) { a = i * Math.PI / 17; c = Math.cos(a); n = Math.sin(a); hair += 'M ' + r1(x + 60 * k * c) + ' ' + r1(y + 25 * k * n) + ' L ' + r1(x + 68 * k * c - 3 * k) + ' ' + r1(y + 34 * k * n) + ' '; }
    return curve(hair, INK, 1.8) + oval(x, y, 60 * k, 25 * k, '#e0f2fe', LINE, 2.5) + curve('M ' + r1(x - 8 * k) + ' ' + r1(y - 24 * k) + ' Q ' + r1(x + 2 * k) + ' ' + r1(y - 8 * k) + ' ' + r1(x + 20 * k) + ' ' + r1(y - 4 * k), LINE, 2) + nucleus(x - 6 * k, y + 5 * k, 10 * k) + dot(x - 38 * k, y, 6 * k, '#ffffff', LINE) + dot(x + 38 * k, y + 2 * k, 6 * k, '#ffffff', LINE) + dot(x + 22 * k, y + 12 * k, 3 * k, '#a16207');
  }
  var AMOEBA = [
    [[-40, 0], [-34, -30], [-8, -34], [18, -34], [40, -14], [42, 8], [34, 30], [4, 32], [-24, 32]],
    [[-40, 6], [-36, -26], [-12, -38], [14, -34], [20, -16], [78, -22], [80, 8], [22, 6], [14, 36], [-28, 34]],
    [[-28, 10], [-26, -14], [0, -22], [24, -26], [66, -30], [70, -6], [66, 26], [24, 26], [-8, 30]]
  ];
  /* The changing cell; shape 0, 1 or 2. */
  function amoeba(x, y, k, shape) {
    var p = AMOEBA[shape || 0].map(function (c) { return [x + c[0] * k, y + c[1] * k]; }), n = p.length, d = '';
    function mid(i) { var a = p[i % n], b = p[(i + 1) % n]; return r1((a[0] + b[0]) / 2) + ' ' + r1((a[1] + b[1]) / 2); }
    for (var i = 0; i < n; i++) d += (i ? '' : 'M ' + mid(n - 1)) + ' Q ' + r1(p[i][0]) + ' ' + r1(p[i][1]) + ' ' + mid(i);
    return blob(d + ' Z', '#fce7f3', LINE) + nucleus(x + 2 * k, y + 2 * k, 9 * k) + dot(x - 16 * k, y + 8 * k, 3 * k, '#a16207') + dot(x + 20 * k, y - 8 * k, 3 * k, '#a16207');
  }
  function legs(x, y, k) {   // the crawling arms of the standing picture
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return blob('M ' + p(-24, -16) + ' Q ' + p(-46, -44) + ' ' + p(-52, -24) + ' Q ' + p(-52, -10) + ' ' + p(-34, 0) + ' Q ' + p(-66, 10) + ' ' + p(-54, 24) + ' Q ' + p(-40, 32) + ' ' + p(-20, 18) + ' Q ' + p(-2, 24) + ' ' + p(10, 20) + ' Q ' + p(28, 46) + ' ' + p(42, 34) + ' Q ' + p(48, 20) + ' ' + p(32, 8) + ' Q ' + p(68, 4) + ' ' + p(64, -14) + ' Q ' + p(54, -28) + ' ' + p(28, -14) + ' Q ' + p(20, -44) + ' ' + p(4, -38) + ' Q ' + p(-6, -30) + ' ' + p(-4, -18) + ' Q ' + p(-14, -14) + ' ' + p(-24, -16) + ' Z', '#fce7f3', LINE) + nucleus(x, y + 1 * k, 9 * k) + dot(x - 20 * k, y + 5 * k, 3 * k, '#a16207') + dot(x + 20 * k, y - 4 * k, 3 * k, '#a16207');
  }
  function alga(x, y, r) { return dot(x, y, r, '#ecfccb', LINE, 2.5) + '<path class="green" d="M ' + r1(x - r * 0.7) + ' ' + r1(y - r * 0.45) + ' Q ' + r1(x - r * 1.05) + ' ' + r1(y + r * 0.9) + ' ' + r1(x) + ' ' + r1(y + r * 0.82) + ' Q ' + r1(x + r * 1.05) + ' ' + r1(y + r * 0.9) + ' ' + r1(x + r * 0.7) + ' ' + r1(y - r * 0.45) + ' Q ' + r1(x + r * 0.5) + ' ' + r1(y + r * 0.45) + ' ' + r1(x) + ' ' + r1(y + r * 0.45) + ' Q ' + r1(x - r * 0.5) + ' ' + r1(y + r * 0.45) + ' ' + r1(x - r * 0.7) + ' ' + r1(y - r * 0.45) + ' Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>' + nucleus(x, y - r * 0.1, r * 0.26); }
  /* One round cell with a bud. */
  function budding(x, y, r) { return oval(x + r * 1.1, y - r * 0.75, r * 0.5, r * 0.42, '#fef3c7', RUST) + oval(x, y, r, r * 0.85, '#fef3c7', RUST, 2.5) + nucleus(x - r * 0.15, y, r * 0.28); }
  function yeast(x, y, k) { return budding(x - 38 * k, y + 8 * k, 22 * k) + budding(x + 24 * k, y - 8 * k, 20 * k) + oval(x + 34 * k, y + 28 * k, 17 * k, 14 * k, '#fef3c7', RUST, 2.5) + nucleus(x + 34 * k, y + 28 * k, 5 * k); }
  /* Mould threads standing on a slice of bread. */
  function mould(x, y, k) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    var s = blob('M ' + p(-66, 22) + ' H ' + r1(x + 66 * k) + ' V ' + r1(y + 40 * k) + ' H ' + r1(x - 66 * k) + ' Z', '#fcd9a0', RUST);
    s += curve('M ' + p(-54, 21) + ' Q ' + p(-30, 12) + ' ' + p(-10, 20) + ' Q ' + p(14, 12) + ' ' + p(54, 20), MUTED, 2);
    [[-44, -10], [-22, -26], [0, -14], [22, -30], [46, -12]].forEach(function (c) { s += curve('M ' + p(c[0], 18) + ' L ' + p(c[0], c[1]), MUTED, 2) + dot(x + c[0] * k, y + c[1] * k, 6 * k, '#475569', INK); });
    return s;
  }
  /* A mushroom: x = middle, y = ground. */
  function mushroom(x, y, k, cap, stem) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return blob('M ' + p(-7, 0) + ' L ' + p(-6, -30) + ' H ' + r1(x + 6 * k) + ' L ' + p(7, 0) + ' Z', stem || '#fffbeb', LINE, 2) + blob('M ' + p(-32, -28) + ' Q ' + p(-26, -58) + ' ' + p(0, -60) + ' Q ' + p(26, -58) + ' ' + p(32, -28) + ' Q ' + p(0, -20) + ' ' + p(-32, -28) + ' Z', cap || '#d6a26a', LINE, 2);
  }
  /* White threads spreading down from a point. */
  function threads(x, y, k, col) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return curve('M ' + p(0, 0) + ' Q ' + p(-8, 14) + ' ' + p(-34, 18) + ' L ' + p(-52, 30) + ' M ' + p(-34, 18) + ' L ' + p(-44, 10) + ' M ' + p(0, 0) + ' Q ' + p(2, 20) + ' ' + p(-10, 34) + ' M ' + p(0, 14) + ' L ' + p(14, 34) + ' M ' + p(0, 0) + ' Q ' + p(10, 12) + ' ' + p(34, 16) + ' L ' + p(54, 28) + ' M ' + p(34, 16) + ' L ' + p(48, 8), col || '#ffffff', 2.5);
  }
  function soil(y, h) { return box(0, y, 400, h, '#a16207', null, 14); }
  function sprout(x, y) { return curve('M ' + x + ' ' + (y + 34) + ' L ' + (x - 12) + ' ' + (y + 46) + ' M ' + x + ' ' + (y + 28) + ' L ' + (x + 14) + ' ' + (y + 40) + ' M ' + x + ' ' + (y + 38) + ' V ' + y, '#fef3c7', 3) + curve('M ' + x + ' ' + y + ' V ' + (y - 46), GREEN, 5) + blob('M ' + x + ' ' + (y - 46) + ' Q ' + (x - 36) + ' ' + (y - 68) + ' ' + (x - 38) + ' ' + (y - 40) + ' Q ' + (x - 20) + ' ' + (y - 30) + ' ' + x + ' ' + (y - 46) + ' Z M ' + x + ' ' + (y - 46) + ' Q ' + (x + 36) + ' ' + (y - 68) + ' ' + (x + 38) + ' ' + (y - 40) + ' Q ' + (x + 20) + ' ' + (y - 30) + ' ' + x + ' ' + (y - 46) + ' Z', '#4ade80', GREEN); }
  function fish(x, y, k, col) { return blob('M ' + (x + 20 * k) + ' ' + y + ' L ' + (x + 36 * k) + ' ' + (y - 11 * k) + ' V ' + (y + 11 * k) + ' Z', col || '#94a3b8', LINE, 2) + oval(x, y, 24 * k, 11 * k, col || '#94a3b8', LINE) + dot(x - 13 * k, y - 3 * k, 2.4 * k, INK); }
  function bread(x, y) { return blob('M ' + (x - 40) + ' ' + (y + 36) + ' V ' + (y - 4) + ' Q ' + (x - 58) + ' ' + (y - 34) + ' ' + (x - 24) + ' ' + (y - 36) + ' H ' + (x + 24) + ' Q ' + (x + 58) + ' ' + (y - 34) + ' ' + (x + 40) + ' ' + (y - 4) + ' V ' + (y + 36) + ' Z', '#fde68a', RUST, 4) + [[-18, -14], [6, -20], [20, -4], [-8, 6], [14, 18], [-22, 20]].map(function (p) { return oval(x + p[0], y + p[1], 5, 3.5, '#fcd34d', '#d97706', 1.2); }).join(''); }
  function log(x, y, w) { return box(x, y, w, 38, '#92400e', INK, 8) + oval(x + w - 4, y + 19, 12, 19, '#fcd9a0', INK, 2.5) + oval(x + w - 4, y + 19, 6, 10, 'none', RUST, 2) + curve('M ' + (x + 16) + ' ' + (y + 12) + ' H ' + (x + w * 0.5) + ' M ' + (x + 40) + ' ' + (y + 25) + ' H ' + (x + w * 0.7), '#451a03', 2); }

  function picHook() { return svgWrap(222, soil(98, 56) + sprout(100, 100) + mushroom(286, 100, 1.1) + mushroom(326, 100, 0.7) + T(100, 184, 'Mầm đậu', 'Bean sprout') + T(300, 184, 'Nấm', 'Mushroom')); }
  /* Fungi */
  function picBody() {
    var s = soil(92, 50) + mushroom(84, 94, 1.3) + threads(84, 94, 1.1) + dot(122, 112, 11, 'none', INK, 2.5) + curve('M 132 107 L 206 72 M 131 118 L 206 126', INK, 2);
    s += box(206, 72, 178, 54, '#fef9c3', RUST, 6) + curve('M 295 73 V 125', RUST, 2.5) + nucleus(250, 99, 11) + nucleus(340, 99, 11);
    return svgWrap(204, s + T(108, 168, 'Sợi trong đất', 'Threads in soil') + T(296, 168, 'Phóng to', 'Enlarged'));
  }
  function picRot() { return svgWrap(184, soil(98, 26) + log(40, 66, 210) + mushroom(80, 68, 0.75, '#fdba74') + mushroom(118, 68, 0.95, '#fdba74') + mushroom(158, 68, 0.65, '#fdba74') + blob('M 286 98 Q 304 72 342 82 Q 334 104 286 98 Z', '#b45309', INK, 2) + blob('M 330 104 Q 346 88 374 96 Q 362 114 330 104 Z', '#d97706', INK, 2) + T(200, 146, 'Gỗ mục, lá rụng', 'Dead wood, leaves')); }
  function picGroups() { return svgWrap(172, mushroom(68, 90, 1.2) + yeast(202, 52, 0.95) + mould(328, 62, 0.8) + T(68, 128, 'Nấm đảm', 'Club type') + T(200, 128, 'Nấm túi', 'Sac type') + T(326, 128, 'Tiếp hợp', 'Zygote type')); }
  function picEat() {
    var bowl = blob('M 246 62 H 354 Q 350 104 300 104 Q 250 104 246 62 Z', '#dbeafe', BLUE) + mushroom(278, 66, 0.6) + mushroom(304, 66, 0.75) + mushroom(330, 66, 0.55);
    return svgWrap(172, bread(100, 60) + bowl + T(100, 132, 'Bánh mì', 'Bread') + T(300, 132, 'Món nấm', 'Mushroom dish'));
  }
  function picSpoil() {
    var s = box(40, 60, 320, 62, '#fde68a', RUST, 8), d = '';
    [[120, 0], [160, 8], [200, -4], [240, 6]].forEach(function (p) { d += 'M ' + p[0] + ' 60 Q ' + (p[0] + p[1]) + ' 80 ' + (p[0] - 10) + ' 108 M ' + p[0] + ' 76 L ' + (p[0] + 20) + ' 96 '; });
    s += curve(d, '#64748b', 2) + [[108, 50], [124, 44], [146, 48], [164, 40], [186, 46], [204, 40], [226, 47], [244, 42], [258, 51]].map(function (p) { return curve('M ' + p[0] + ' 60 V ' + p[1], MUTED, 2) + dot(p[0], p[1] - 4, 6, '#0f766e', INK); }).join('');
    return svgWrap(186, s + T(200, 150, 'Sợi mốc ăn sâu vào bánh', 'Mould threads deep in bread'));
  }
  function lichen(dead) {
    var d = ''; for (var i = 0; i < 9; i++) d += 'M ' + (40 + i * 34) + ' 34 Q ' + (70 + i * 30) + ' 60 ' + (34 + i * 36) + ' 100 M ' + (60 + i * 34) + ' 34 Q ' + (30 + i * 36) + ' 70 ' + (66 + i * 32) + ' 100 ';
    return box(20, 100, 360, 22, '#78716c', INK, 4) + box(26, 26, 348, 10, '#cbd5e1', LINE, 5) + curve(d, '#94a3b8', 2.5) + [[62, 56], [92, 66], [122, 54], [154, 68], [186, 56], [218, 66], [250, 54], [282, 66], [314, 56], [344, 66]].map(function (p) { return dot(p[0], p[1], 10, dead ? '#d6d3d1' : '#4ade80', dead ? '#78716c' : GREEN, 2.5); }).join('');
  }
  function picLichen() { return svgWrap(188, lichen(false) + dot(62, 146, 9, '#4ade80', GREEN, 2.5) + T(80, 154, 'Tảo', 'Alga', { anchor: 'start' }) + curve('M 194 146 Q 210 132 226 148', '#94a3b8', 3) + T(236, 154, 'Sợi nấm', 'Fungus thread', { anchor: 'start' })); }
  /* Protists */
  function picDrop() {
    var s = blob('M 74 20 Q 116 74 114 98 Q 110 134 74 134 Q 38 134 34 98 Q 32 74 74 20 Z', '#bae6fd', '#0284c7', 3) + curve('M 120 66 L 168 42 M 120 108 L 168 122', MUTED, 2) + dot(268, 82, 74, '#f0f9ff', INK, 4);
    s += euglena(258, 44, 0.6) + paramecium(262, 114, 0.62) + alga(218, 82, 12) + alga(318, 82, 14);
    return svgWrap(222, s + T(94, 172, 'Giọt nước ao', 'Pond water') + T(290, 184, 'Phóng to', 'Enlarged'));
  }
  function picOne() { return svgWrap(150, paramecium(130, 70, 1.35) + curve('M 138 76 L 262 50', MUTED, 2) + T(272, 56, 'Nhân', 'Nucleus', { anchor: 'start', fill: '#6d28d9' })); }
  function picMove() {
    var s = [4, 136, 268].map(function (x) { return '<rect class="protist-card" x="' + x + '" y="8" width="128" height="154" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; }).join('');
    return svgWrap(172, s + euglena(58, 60, 0.68) + paramecium(200, 60, 0.78) + legs(332, 58, 0.82) + T(68, 128, 'Có roi', 'Euglena') + T(200, 128, 'Có lông', 'Paramecium') + T(332, 128, 'Biết bò', 'Amoeba'));
  }
  function picAlgae() {
    var s = box(20, 44, 360, 92, '#bae6fd', '#0284c7', 8) + sun(60, 24, 9) + [[70, 100], [120, 76], [150, 112], [92, 118]].map(function (p) { return alga(p[0], p[1], 14); }).join('') + [[88, 78], [136, 56], [172, 84], [112, 58], [190, 66]].map(function (p) { return dot(p[0], p[1], 5, '#ffffff', '#0284c7'); }).join('');
    return svgWrap(150, s + fish(304, 116, 1, '#fdba74') + T(290, 80, 'Oxygen'));
  }
  function picKelp() {
    var s = box(0, 14, 400, 136, '#7dd3fc', null, 14) + blob('M 0 136 Q 200 118 400 136 V 150 H 0 Z', '#d6d3d1');
    [70, 130, 190].forEach(function (x, i) { var t = 34 + i * 10, y; s += curve('M ' + x + ' 130 Q ' + (x - 18) + ' 100 ' + x + ' 78 Q ' + (x + 16) + ' 58 ' + x + ' ' + t, '#854d0e', 5); for (y = 0; y < 4; y++) s += oval(x + (y % 2 ? 13 : -15), 118 - y * 22, 13, 5, '#ca8a04', '#713f12', 1.5) + dot(x + (y % 2 ? -9 : 9), 108 - y * 22, 4, '#fde047', '#713f12'); });
    return svgWrap(150, s + fish(312, 112, 0.9, '#fdba74') + T(306, 58, 'Rong mơ', 'Seaweed'));
  }
  function picIll() {
    var s = dot(100, 58, 46, '#fecaca', '#dc2626', 3) + oval(106, 58, 22, 16, '#e0f2fe', LINE, 2.5) + dot(110, 58, 6, '#c4b5fd', '#6d28d9', 2);
    s += curve('M 236 26 Q 300 8 360 26 Q 384 40 360 54 Q 300 44 246 58 Q 226 74 250 90 Q 300 80 362 92', '#fda4af', 22) + amoeba(300, 34, 0.36, 0) + amoeba(330, 86, 0.36, 0);
    return svgWrap(180, s + T(100, 140, 'Trong máu', 'In the blood') + T(300, 140, 'Trong ruột', 'In the gut'));
  }
  /* Question figures */
  function picCells() {
    var s = [76, 200, 324].map(function (x) { return dot(x, 60, 46, '#fef9c3', LINE, 3); }).join('');
    s += nucleus(76, 60, 13) + [[52, 40], [98, 38], [50, 80], [100, 80], [76, 92]].map(function (p) { return '<ellipse class="green" cx="' + p[0] + '" cy="' + p[1] + '" rx="10" ry="6" fill="#22c55e" stroke="#15803d" stroke-width="2"/>'; }).join('');
    s += nucleus(200, 60, 13) + oval(222, 82, 9, 8, '#ffffff', LINE) + dot(182, 40, 3, '#a16207') + dot(222, 44, 3, '#a16207') + dot(180, 80, 3, '#a16207');
    s += curve('M 306 52 Q 324 38 338 54 Q 344 66 324 62 Q 304 62 314 74 Q 326 84 342 72', '#dc2626', 3) + dot(302, 40, 3, '#a16207') + dot(346, 42, 3, '#a16207') + dot(324, 92, 3, '#a16207');
    return svgWrap(142, s + T(76, 132, '1') + T(200, 132, '2') + T(324, 132, '3'));
  }
  function picCrawl() {
    var s = '';
    [0, 1, 2].forEach(function (i) { var y = 40 + i * 74; s += box(64, y - 34, 326, 68, '#f0f9ff', '#94a3b8', 6) + amoeba(116 + i * 62, y, 0.72, i) + dot(352, y - 12, 5, '#22c55e', GREEN) + dot(362, y + 6, 5, '#22c55e', GREEN) + dot(346, y + 12, 5, '#22c55e', GREEN) + T(34, y + 8, String(i + 1)); });
    return svgWrap(230, s);
  }
  function bed(x, y) { return box(x, y, 110, 16, '#bfdbfe', LINE, 3) + dot(x + 18, y - 11, 12, '#fde4cf', LINE, 2.5) + curve('M ' + (x + 11) + ' ' + (y - 11) + ' H ' + (x + 15) + ' M ' + (x + 21) + ' ' + (y - 11) + ' H ' + (x + 25), INK, 2) + blob('M ' + (x + 32) + ' ' + y + ' Q ' + (x + 36) + ' ' + (y - 22) + ' ' + (x + 104) + ' ' + (y - 16) + ' V ' + y + ' Z', '#93c5fd', LINE, 2); }
  function picNight() {
    var s = box(0, 0, 400, 124, '#c7d2fe', null, 14) + moon(206, 28, 14) + bed(18, 100) + bed(272, 100) + mosquito(132, 60, 0.85) + mosquito(256, 56, 0.85) + arrow(160, 62, 222, 62, RED);
    return svgWrap(186, s + T(110, 150, 'Bạn bị sốt rét', 'Friend is ill') + T(328, 150, 'Nam'));
  }
  /* A fish tank moved from the sunny window to a dim corner */
  function picTank() {
    function tank(x, green) { return box(x, 66, 128, 74, '#bae6fd', LINE, 4) + fish(x + 60, 108, 0.8, '#fdba74') + green; }
    var film = [[24, 78], [40, 72], [32, 94], [26, 116], [44, 130], [130, 80], [136, 100], [126, 122], [70, 74], [100, 132], [84, 130], [112, 72]].map(function (p) { return oval(p[0], p[1], 9, 6, '#4ade80', GREEN, 1.5); }).join('');
    return svgWrap(204, box(18, 8, 128, 48, '#fef9c3', RUST, 4) + sun(82, 32, 9) + box(210, 6, 184, 142, '#94a3b8', null, 8) + tank(18, film) + arrow(156, 104, 200, 104) + tank(236, '') + T(82, 172, 'Chỗ nắng', 'Sunny window') + T(302, 172, 'Góc ít nắng', 'Dim corner'));
  }
  function picDeadLichen() { return svgWrap(132, lichen(true)); }
  function picNuts() {
    var s = blob('M 96 22 H 304 L 322 142 Q 200 156 78 142 Z', '#e0f2fe', LINE);
    [[130, 116], [170, 124], [212, 118], [252, 124], [284, 112], [146, 90], [188, 94], [232, 90], [270, 84], [164, 64], [208, 66], [248, 60]].forEach(function (p, i) { s += oval(p[0], p[1], 18, 12, '#d6a26a', '#78350f'); if (i === 5 || i === 7 || i === 9) s += [[-7, -4], [2, 3], [8, -4], [-2, -8]].map(function (d) { return dot(p[0] + d[0], p[1] + d[1], 5, '#0f766e', '#134e4a', 1); }).join(''); });
    return svgWrap(158, s);
  }
  function picDough() {
    function bowl(x, y, up) { return blob('M ' + (x - 50) + ' ' + y + ' Q ' + x + ' ' + (y - 2 * up) + ' ' + (x + 50) + ' ' + y + ' Z', '#fef3c7', RUST) + (up > 20 ? [[-20, -12], [0, -24], [18, -12], [4, -10], [-6, -30]].map(function (p) { return dot(x + p[0], y + p[1], 4, '#ffffff', RUST, 1.5); }).join('') : '') + blob('M ' + (x - 54) + ' ' + y + ' H ' + (x + 54) + ' Q ' + (x + 48) + ' ' + (y + 44) + ' ' + x + ' ' + (y + 44) + ' Q ' + (x - 48) + ' ' + (y + 44) + ' ' + (x - 54) + ' ' + y + ' Z', '#dbeafe', BLUE); }
    return svgWrap(282, bowl(130, 34, 12) + bowl(290, 34, 12) + bowl(130, 154, 52) + bowl(290, 154, 12) + T(46, 44, '0 h') + T(46, 168, '1 h') + T(130, 236, 'A: có men', 'A: with yeast') + T(290, 236, 'B: không', 'B: without'));
  }
  function picSafe() {
    var s = mushroom(68, 96, 1.2, '#f8fafc') + dot(68, 62, 48, 'none', RED, 5) + curve('M 34 28 L 102 96', RED, 5);
    s += blob('M 168 40 H 232 L 238 102 H 162 Z', '#cbd5e1', LINE) + blob('M 160 40 Q 200 22 240 40 Z', '#94a3b8', LINE) + curve('M 186 46 V 96 M 200 46 V 96 M 214 46 V 96', MUTED, 2.5);
    return svgWrap(172, s + net(284, 16, 96, 86) + T(68, 136, 'Nấm lạ', 'Unknown') + T(200, 136, 'Đồ mốc', 'Mouldy food') + T(332, 136, 'Mắc màn', 'Net'));
  }
  function picMap() { return svgWrap(172, box(4, 8, 192, 154, '#ffffff', '#94a3b8', 10) + box(204, 8, 192, 154, '#ffffff', '#94a3b8', 10) + euglena(52, 48, 0.55) + paramecium(142, 48, 0.55) + legs(66, 88, 0.4) + alga(140, 86, 12) + mushroom(248, 94, 1) + mould(338, 62, 0.6) + T(100, 130, 'Đơn bào, tảo', 'Protists') + T(300, 130, 'Nấm', 'Fungi')); }

  KL.registerLesson({
    id: 'b6-protists-fungi',
    version: 2,
    minutes: 30,
    summary: q('Vì sao nấm không phải là cây, và trong một giọt nước ao có những sinh vật nào?',
      'Why is a mushroom not a plant, and which living things are in a drop of pond water?'),

    terms: [
      { vi: 'nguyên sinh vật', en: 'protist', note: q('phần lớn chỉ có một tế bào, tế bào có nhân, ví dụ trùng roi, trùng giày, tảo', 'mostly a single cell with a nucleus, for example euglena, paramecium, algae') },
      { vi: 'nấm', en: 'fungus (fungi)', note: q('tế bào có nhân, không có lục lạp, lấy thức ăn có sẵn từ bên ngoài', 'cells have a nucleus but no chloroplasts; takes in ready-made food from outside') },
      { vi: 'địa y', en: 'lichen', note: q('nấm sống chung với tảo hoặc vi khuẩn lam, hay bám trên vỏ cây và đá', 'a fungus living together with algae or cyanobacteria, often on bark and rocks') },
      { vi: 'nấm độc', en: 'poisonous mushroom', note: q('ăn vào có thể nguy hiểm tính mạng, nấu chín cũng không hết độc, nhìn bên ngoài khó phân biệt', 'can be deadly to eat; cooking does not remove the poison and looks do not tell you') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Nguyên sinh vật', en: 'Protists' }, url: 'https://www.youtube.com/watch?v=IxSGKCse_bA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Nấm', en: 'Fungi' }, url: 'https://www.youtube.com/watch?v=A1yj1Kse3nk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Vai trò của nấm', en: 'Roles of fungi' }, url: 'https://www.youtube.com/watch?v=EBy574zYqds' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Protists amoeba euglena paramecium kids (tiếng Anh)', 'Protists for kids (English)'), url: search('protists amoeba euglena paramecium algae for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Fungi kingdom mushrooms yeast mold kids (tiếng Anh)', 'Fungi kingdom (English)'), url: search('fungi kingdom mushrooms yeast mold decomposers for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Sau mấy ngày mưa, Mai thấy một cây nấm và một mầm đậu mọc cạnh nhau trong vườn. Mai gọi nấm là một loại cây.',
          'After some rainy days, Mai sees a mushroom and a bean sprout side by side in the garden. Mai calls the mushroom a kind of plant.'),
        figure: { svg: picHook(), alt: q('Mầm đậu có hai lá xanh và rễ; bên cạnh là hai cây nấm màu nâu.', 'A bean sprout with two green leaves and roots; next to it, two brown mushrooms.') },
        text: q('Các nhà khoa học lại xếp nấm vào một giới riêng, không phải giới Thực vật.', 'Yet scientists put mushrooms in a kingdom of their own, not with the plants.'),
        prompt: q('Theo con, lí do quan trọng nhất là gì?', 'What do you think is the main reason?'),
        options: [
          { text: q('Nấm nhỏ hơn và mềm hơn cây', 'It is smaller and softer than a plant') },
          { text: q('Nấm không tự làm ra thức ăn', 'It cannot make its own food') },
          { text: q('Nấm lớn nhanh hơn cây sau mưa', 'It grows faster than a plant after rain') }
        ],
        answer: 1,
        reveal: q('Cây xanh có lục lạp nên dùng ánh sáng để tự làm ra thức ăn. Nấm thì phải lấy thức ăn có sẵn, chẳng hạn từ lá mục trong đất.',
          'Green plants have chloroplasts and use light to make their own food. A fungus has to take ready-made food, for example from rotting leaves in the soil.')
      },

      explore: {
        intro: q('Mỗi mẫu dưới kính là một nguyên sinh vật, một loại nấm hay một thực vật? Con tìm đặc điểm trong hình trước rồi mới chọn nhóm.',
          'Is each sample a protist, a fungus or a plant? Find a feature in the picture first, then choose the group.'),
        widget: 'b6-protists-fungi/group-sample',
        tasks: [
          { id: 'classify-one', auto: true, text: q('Chọn đúng cả đặc điểm lẫn nhóm ngay lần đầu cho 1 mẫu.', 'Get both the feature and the group right the first time for 1 sample.') },
          { id: 'classify-both', auto: true, text: q('Chọn đúng ngay lần đầu cho 2 nguyên sinh vật và 2 loại nấm.', 'Get 2 protists and 2 fungi right the first time.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nấm sống thế nào?', 'How do fungi live?'),
            items: [
              { svg: picBody(), alt: q('Cây nấm trên mặt đất nối với nhiều sợi trắng trong đất. Phóng to một sợi: hai tế bào, mỗi tế bào có một nhân.', 'A mushroom joined to many white threads in the soil. One thread enlarged: two cells, each with a nucleus.'),
                text: q('Thân nhiều loại nấm là những sợi rất mảnh. Tế bào nấm có nhân nhưng không có lục lạp.', 'The body of many fungi is made of fine threads. Their cells have a nucleus but no chloroplasts.') },
              { svg: picRot(), alt: q('Nấm mọc trên khúc gỗ mục, bên cạnh là lá rụng.', 'Mushrooms on a rotting log, with fallen leaves beside it.'),
                text: q('Nấm lấy thức ăn từ lá rụng, gỗ mục và làm chúng phân huỷ thành chất tốt cho đất.', 'Fungi feed on fallen leaves and dead wood and break them down into matter that enriches the soil.') },
              { svg: picGroups(), alt: q('Nấm rơm thuộc nấm đảm, nấm men thuộc nấm túi, mốc bánh mì thuộc nấm tiếp hợp.', 'The straw mushroom is a club fungus, yeast is a sac fungus, bread mould is a zygote fungus.'),
                text: q('Ba nhóm hay gặp là nấm đảm như nấm rơm, nấm túi như nấm men, nấm tiếp hợp như mốc bánh mì.', 'Three common groups are club fungi like straw mushrooms, sac fungi like yeast, and zygote fungi like bread mould.') },
              { svg: picEat(), alt: q('Một lát bánh mì xốp và một bát nấm.', 'A slice of fluffy bread and a bowl of mushrooms.'),
                text: q('Con người trồng nấm để ăn và dùng nấm men để làm bánh mì.', 'People grow mushrooms to eat and use yeast to make bread.') },
              { svg: picSpoil(), alt: q('Lát bánh cắt ngang: mốc xanh ở trên mặt, sợi mốc đi xuống sâu bên trong.', 'A slice of bread cut through: blue-green mould on top, threads going deep inside.'),
                text: q('Nấm mốc làm hỏng thức ăn. Sợi của nó ăn sâu bên trong, và một số loại còn tạo ra chất độc.', 'Moulds spoil food. Their threads grow deep inside, and some kinds also make poisons.') },
              { svg: picLichen(), alt: q('Địa y cắt ngang trên đá: nhiều sợi nấm quấn quanh những hạt tảo xanh.', 'A lichen on rock cut through: many fungus threads around green algae.'),
                text: q('Địa y là nấm sống chung với tảo hoặc vi khuẩn lam. Một bên làm ra thức ăn, bên kia giữ nước.', 'A lichen is a fungus living with algae or cyanobacteria. One partner makes food, the other holds water.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6pf-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picCells(), alt: q('Ba tế bào: số 1 có nhân và các hạt xanh lục; số 2 có nhân, không có hạt xanh; số 3 có sợi di truyền nằm tự do, không có nhân.', 'Three cells: 1 has a nucleus and green grains; 2 has a nucleus and no green grains; 3 has a loose thread of genetic material and no nucleus.') },
              prompt: q('Trong ba tế bào này, tế bào nào có thể là của nấm?', 'Which of these three cells could belong to a fungus?'),
              options: [
                { text: q('Tế bào số 2', 'Cell 2'), correct: true, feedback: q('Đúng rồi. Con đã kiểm tra cả nhân lẫn lục lạp.', 'Right. You checked both the nucleus and the chloroplasts.') },
                { text: q('Tế bào số 1', 'Cell 1'), feedback: q('Những hạt xanh lục dùng để làm gì? Nấm có cần tới chúng không?', 'What are the green grains for? Does a fungus have them?') },
                { text: q('Tế bào số 3', 'Cell 3'), feedback: q('Con tìm nhân trong tế bào này xem có không.', 'Look for a nucleus in this cell.') }
              ],
              explain: q('Tế bào số 1 giống của thực vật hoặc tảo, tế bào số 3 giống vi khuẩn.', 'Cell 1 looks like a plant or an alga; cell 3 looks like a bacterium.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Không hái, không nếm nấm lạ. Nếu có ai lỡ ăn, con báo người lớn đưa đi cấp cứu ngay, kể cả khi chưa thấy mệt: có loại nhiều giờ sau mới phát bệnh.',
              'Never pick or taste unknown mushrooms. If anyone has eaten one, tell a grown-up to get emergency help at once, even if they feel fine: some kinds take many hours to make you ill.')
          },
          {
            type: 'chain',
            title: q('Nguyên sinh vật ở đâu?', 'Where are the protists?'),
            items: [
              { svg: picDrop(), alt: q('Một giọt nước ao; phóng to lên thấy trùng roi, trùng giày và tảo.', 'A drop of pond water; enlarged, it shows euglena, paramecium and algae.'),
                text: q('Một giọt nước ao có thể chứa nhiều sinh vật nhỏ mà mắt thường khó nhìn thấy.', 'One drop of pond water can hold many living things too small to see easily.') },
              { svg: picOne(), alt: q('Trùng giày là một tế bào, bên trong có nhân.', 'A paramecium is one cell with a nucleus inside.'),
                text: q('Phần lớn nguyên sinh vật chỉ có một tế bào, và tế bào ấy có nhân.', 'Most protists are just one cell, and that cell has a nucleus.') },
              { svg: picMove(), alt: q('Ba thẻ: trùng roi có một sợi roi, trùng giày có lông quanh thân, trùng biến hình có thân chìa ra nhiều phía.', 'Three cards: euglena with a long tail, paramecium with hairs all round, amoeba with its body reaching out.'),
                text: q('Trùng roi, trùng giày và trùng biến hình đều tự di chuyển được, mỗi loài một kiểu.', 'Euglena, paramecium and amoeba can all move by themselves, each in its own way.') },
              { svg: picAlgae(), alt: q('Tảo trong nước có nắng, quanh tảo có bọt khí; một con cá bơi gần đó.', 'Algae in sunny water with gas bubbles around them; a fish swims nearby.'),
                text: q('Khi có nắng, tảo tự làm ra thức ăn và thêm oxygen cho nước. Nhiều loài còn là thức ăn của cá.', 'In sunlight algae make their own food and add oxygen to the water. Many are also food for fish.') },
              { svg: picKelp(), alt: q('Rong mơ mọc cao từ đáy biển.', 'Tall brown seaweed growing from the sea floor.'),
                text: q('Một số tảo có nhiều tế bào và lớn hơn hẳn, ví dụ rong mơ ở biển.', 'Some algae have many cells and grow much bigger, like brown seaweed in the sea.') },
              { svg: picIll(), alt: q('Trùng sốt rét nằm trong một tế bào máu; trùng kiết lị nằm trong ruột.', 'The malaria parasite inside a blood cell; dysentery amoebas in the gut.'),
                text: q('Vài loài gây bệnh cho người, như trùng sốt rét trong máu và trùng kiết lị trong ruột.', 'A few kinds make people ill, such as the malaria parasite in blood and the dysentery amoeba in the gut.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6pf-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Trùng kiết lị theo phân ra ngoài rồi lẫn vào nước và thức ăn. Việc nào giúp con tránh bệnh này?', 'The dysentery amoeba leaves the body in stool and gets into water and food. Which action helps you avoid it?'),
              options: [
                { text: q('Uống nước đun sôi', 'Drinking boiled water'), correct: true, feedback: q('Đúng rồi. Con đã chặn đường vào của mầm bệnh.', 'Right. You closed the way in for the germ.') },
                { text: q('Ngủ trong màn', 'Sleeping under a net'), feedback: q('Việc này chặn muỗi. Bệnh này có đi theo muỗi không?', 'That stops mosquitoes. Does this illness travel with them?') },
                { text: q('Đeo khẩu trang', 'Wearing a face mask'), feedback: q('Con đọc lại xem mầm bệnh lẫn vào những thứ gì.', 'Read again what the germ gets into.') }
              ],
              explain: q('Con cũng rửa tay với xà phòng sau khi đi vệ sinh, trước khi ăn, và ăn đồ nấu chín.', 'Also wash your hands with soap after the toilet and before eating, and eat cooked food.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Hai nhóm: nguyên sinh vật có trùng roi, trùng giày, trùng biến hình, tảo; nấm có nấm rơm và nấm mốc.', 'Two groups: protists with euglena, paramecium, amoeba and algae; fungi with mushrooms and mould.') },
        keyPoints: [
          { svg: picOne(), alt: q('Một tế bào có nhân.', 'One cell with a nucleus.'), text: q('Nguyên sinh vật phần lớn chỉ có một tế bào, tế bào có nhân.', 'Protists are mostly one cell, and it has a nucleus.') },
          { svg: picRot(), alt: q('Nấm trên gỗ mục.', 'Mushrooms on dead wood.'), text: q('Nấm không có lục lạp, phải lấy thức ăn có sẵn.', 'Fungi have no chloroplasts and need ready-made food.') },
          { svg: picSafe(), alt: q('Không hái nấm lạ, bỏ đồ mốc, ngủ trong màn.', 'No unknown mushrooms, bin mouldy food, sleep under a net.'), text: q('Tránh nấm lạ, bỏ đồ ăn mốc, ngủ trong màn.', 'Avoid unknown mushrooms, bin mouldy food, use a net.') }
        ],
        links: [
          { lesson: 'b6-classification', note: q('Xem lại năm giới sinh vật để thấy nguyên sinh vật và nấm nằm ở đâu.', 'Look again at the five kingdoms to see where protists and fungi belong.') },
          { lesson: 'b6-bacteria', note: q('So tế bào có nhân ở bài này với tế bào vi khuẩn.', 'Compare the cells with a nucleus in this lesson with a bacterial cell.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6pf-p1',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picCrawl(), alt: q('Ba hình của cùng một sinh vật theo thứ tự thời gian. Thân nó mỗi lúc một khác và ngày càng gần những hạt thức ăn xanh.', 'Three pictures of one living thing over time. Its outline changes each time and it gets closer to the green food.') },
            prompt: q('Con quan sát một sinh vật dưới kính, nước đứng yên. Ba hình chụp cách nhau 10 giây. Nó tới chỗ thức ăn bằng cách nào?', 'You watch a living thing under a microscope in still water. Three pictures, 10 seconds apart. How does it reach the food?'),
            options: [
              { text: q('Chìa một phần thân ra rồi dồn cả thân theo', 'It pushes out part of its body and flows after it'), correct: true, feedback: q('Đúng rồi. Hình 2 cho thấy rõ phần thân chìa ra trước.', 'Right. Picture 2 clearly shows the part that goes first.') },
              { text: q('Quạt đều những sợi lông ngắn ở quanh thân', 'It beats the short hairs all around its body'), feedback: q('Con nhìn mép thân nó xem có lông không.', 'Look at its edge: are there any hairs?') },
              { text: q('Quẫy một sợi roi dài mọc ở phía đầu', 'It lashes a long tail that grows at the front'), feedback: q('Con tìm sợi roi trong cả ba hình nhé.', 'Look for a tail in all three pictures.') },
              { text: q('Nằm yên để dòng nước đẩy tới chỗ đó', 'It lies still and lets the water carry it there'), feedback: q('Đề bài nói gì về nước ở đây?', 'What does the question say about the water?') }
            ],
            explain: q('Đó là trùng biến hình. Nó cũng dùng cách này để bao lấy thức ăn.', 'It is an amoeba. It also uses this to wrap around its food.')
          },
          {
            id: 'b6pf-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picNight(), alt: q('Ban đêm, muỗi đốt một bạn bị sốt rét rồi bay sang chỗ Nam đang ngủ không có màn.', 'At night a mosquito bites a friend with malaria, then flies to Nam, who sleeps without a net.') },
            prompt: q('Muỗi Anophen mang trùng sốt rét từ người này sang người khác. Nhìn hình, Nam nên làm gì để không mắc bệnh?', 'The Anopheles mosquito carries malaria from one person to another. Looking at the picture, what should Nam do to stay well?'),
            options: [
              { text: q('Mắc màn khi ngủ ban đêm', 'Use a net when sleeping at night'), correct: true, feedback: q('Đúng rồi. Màn chặn đúng mũi tên trong hình.', 'Right. A net blocks the arrow in the picture.') },
              { text: q('Mắc màn khi ngủ buổi trưa', 'Use a net when sleeping at noon'), feedback: q('Con nhìn trong hình đang là lúc nào.', 'What time of day is it in the picture?') },
              { text: q('Không chơi gần bạn bị bệnh', 'Stay away from the friend who is ill'), feedback: q('Trùng sốt rét tự sang người khác, hay cần ai mang đi?', 'Does malaria pass over by itself, or does something carry it?') },
              { text: q('Rửa tay trước khi ăn', 'Wash hands before eating'), feedback: q('Rửa tay rất tốt, nhưng trong hình mầm bệnh đi đường nào?', 'Washing hands is good, but which way does the germ go here?') }
            ],
            explain: q('Bệnh sốt rét không lây khi chơi cùng, nên không cần xa lánh bạn. Ai bị sốt thì nói người lớn đưa đi khám.', 'Malaria does not spread by playing together, so there is no need to avoid a friend. Anyone with a fever should tell a grown-up and see a doctor.')
          },
          {
            id: 'b6pf-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh nói: “Nấm nào cũng có rất nhiều tế bào.” Ví dụ nào cho thấy Minh nói chưa đúng?', 'Minh says, “Every fungus has a great many cells.” Which example shows that Minh is wrong?'),
            options: [
              { text: q('Nấm men', 'Yeast'), correct: true, feedback: q('Đúng rồi. Mỗi cơ thể của loại này chỉ là một tế bào.', 'Right. Each one is just a single cell.') },
              { text: q('Nấm mốc', 'Mould'), feedback: q('Nó nhỏ, nhưng con nhớ lại các sợi của nó.', 'It is small, but think of its threads.') },
              { text: q('Nấm rơm', 'Straw mushroom'), feedback: q('Con nhìn thấy nó bằng mắt thường. Một tế bào có to thế không?', 'You can see it with your eyes. Is one cell that big?') },
              { text: q('Nấm hương', 'Shiitake'), feedback: q('Mũ và cuống nấm được tạo nên từ nhiều sợi hay một tế bào?', 'Are the cap and stem made of many threads or one cell?') }
            ],
            explain: q('Muốn biết một câu “nào cũng” sai, chỉ cần tìm một ví dụ ngược lại.', 'To show that an “every” sentence is wrong, one opposite example is enough.')
          },
          {
            id: 'b6pf-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picTank(), alt: q('Bể cá cạnh cửa sổ nắng có nhiều mảng xanh bám trên kính; mũi tên chỉ sang bể đã lau sạch, đặt ở góc phòng tối hơn.', 'A fish tank by a sunny window has many green patches on the glass; an arrow leads to the cleaned tank in a darker corner.') },
            prompt: q('Kính bể cá nhà Mai hay bị một lớp tảo lục bám xanh. Giả sử lau sạch rồi chuyển bể vào góc ít nắng, lớp tảo sẽ thế nào?', 'Green algae keep covering the glass of Mai’s fish tank. Suppose the tank is cleaned and moved to a dim corner. What will the algae do?'),
            options: [
              { text: q('Mọc lại chậm hơn, vì tảo cần ánh sáng', 'Grow back more slowly, as they need light'), correct: true, feedback: q('Đúng rồi. Con đã dùng việc tảo tự làm ra thức ăn để đoán.', 'Right. You used the fact that algae make their own food.') },
              { text: q('Mọc lại nhanh hơn, vì tảo thích chỗ tối', 'Grow back faster, as they like dark places'), feedback: q('Trong hình, kính bị xanh lúc bể đặt ở đâu?', 'In the picture, where was the tank when the glass turned green?') },
              { text: q('Mọc nhanh như cũ, vì tảo ăn thức ăn cá', 'Grow just as fast, as they eat the fish food'), feedback: q('Tảo có lục lạp. Nó có cần ăn như cá không?', 'Algae have chloroplasts. Do they need to eat like fish?') },
              { text: q('Không mọc lại, vì lau một lần là hết hẳn', 'Never grow back, as one wipe removes them all'), feedback: q('Tảo rất nhỏ. Lau xong, trong nước có còn tế bào nào không?', 'Algae are tiny. After wiping, are there any cells left in the water?') }
            ],
            explain: q('Ngược lại, khi có nhiều nắng và chất bón, tảo có thể mọc dày đặc. Ở biển, có khi đó là thuỷ triều đỏ, và một số loài tạo ra chất độc.', 'With plenty of sun and fertiliser, algae can grow very thick. In the sea this may be a red tide, and some kinds make poisons.')
          },
          {
            id: 'b6pf-p5',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picDeadLichen(), alt: q('Địa y cắt ngang: các hạt tảo đã chuyển sang màu xám, sợi nấm vẫn còn.', 'A lichen cut through: the algae have turned grey, the fungus threads are still there.') },
            prompt: q('Một mảng địa y trên đá có phần tảo đã chết hết. Điều gì sẽ xảy ra với phần nấm?', 'In a patch of lichen on a rock, all the algae have died. What will happen to the fungus?'),
            options: [
              { text: q('Nấm dần thiếu thức ăn', 'It slowly runs out of food'), correct: true, feedback: q('Đúng rồi. Trên đá trơ, nấm khó tìm được thức ăn khác.', 'Right. On bare rock there is little else for it to eat.') },
              { text: q('Nấm dần thiếu nước', 'It slowly runs out of water'), feedback: q('Trong hai bên, bên nào lo việc giữ nước?', 'Of the two partners, which one holds the water?') },
              { text: q('Nấm tự quang hợp thay tảo', 'It makes food from light instead'), feedback: q('Muốn quang hợp thì tế bào phải có gì?', 'What must a cell have to do that?') },
              { text: q('Nấm lớn nhanh hơn trước', 'It grows faster than before'), feedback: q('Mất đi bạn sống chung thì nấm được lợi hay chịu thiệt?', 'Does losing its partner help or harm the fungus?') }
            ],
            explain: q('Hai bên cần nhau nên địa y sống được ở những nơi rất khó sống như mặt đá.', 'The partners need each other; together they can live in hard places such as bare rock.')
          },
          {
            id: 'b6pf-p6',
            type: 'mcq',
            kind: 'predict',
            figure: { svg: picNuts(), alt: q('Một túi lạc, ba hạt có mốc xanh.', 'A bag of peanuts; three nuts have blue-green mould.') },
            prompt: q('Túi lạc để chỗ ẩm có vài hạt mốc xanh, các hạt khác nhìn vẫn sạch. Cách nào an toàn nhất?', 'A bag of peanuts kept in a damp place has a few blue-green mouldy nuts; the others look clean. What is the safest thing to do?'),
            options: [
              { text: q('Nhờ người lớn gói kín rồi bỏ cả túi', 'Have a grown-up wrap and bin the whole bag'), correct: true, feedback: q('Đúng rồi. Hạt nhìn sạch chưa chắc đã sạch.', 'Right. Nuts that look clean may not be clean.') },
              { text: q('Nhặt bỏ hạt mốc, giữ lại các hạt sạch', 'Pick out the mouldy nuts and keep the rest'), feedback: q('Mắt con có thấy được hết các sợi mốc rất mảnh không?', 'Can your eyes see all the very fine threads?') },
              { text: q('Rang lại thật nóng rồi ăn như thường', 'Roast them very hot and eat them as usual'), feedback: q('Nóng có thể giết mốc, nhưng chất độc nó để lại thì sao?', 'Heat may kill mould, but what about the poison it left?') },
              { text: q('Rửa sạch rồi đem phơi nắng cho thật khô', 'Wash them and dry them well in the sun'), feedback: q('Phơi khô giúp ngừa mốc mới. Còn mốc đã có thì sao?', 'Drying prevents new mould. What about the mould already there?') }
            ],
            explain: q('Mốc trên lạc có thể tạo chất độc không mất đi khi rang. Con đừng ngửi đồ mốc; lạc mới thì cất chỗ khô.', 'Mould on peanuts can make a poison that roasting does not remove. Do not sniff mouldy food; keep new nuts in a dry place.')
          }
        ]
      },

      apply: {
        intro: q('Nấm và nguyên sinh vật có ở quanh nhà con. Con thử dùng điều vừa học để sống khoẻ và an toàn.', 'Fungi and protists are all around your home. Use what you have learned to stay well and safe.'),
        figure: { svg: picSafe(), alt: q('Không hái nấm lạ, bỏ đồ ăn mốc vào thùng rác, ngủ trong màn.', 'Do not pick unknown mushrooms, put mouldy food in the bin, sleep under a net.') },
        mission: q('Cùng người lớn tìm một chỗ ẩm hay bị mốc trong nhà. Con chỉ nhìn, không sờ, không ngửi, rồi cả nhà bàn một cách làm chỗ đó khô hơn.',
          'With a grown-up, find a damp place at home that gets mouldy. Only look: do not touch or sniff. Then agree on one way to keep it drier.'),
        questions: [
          {
            id: 'b6pf-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picDough(), alt: q('Hai bát bột lúc đầu bằng nhau. Sau 1 giờ, bát A có men phồng cao với nhiều lỗ nhỏ, bát B không men vẫn như cũ.', 'Two bowls of dough start equal. After 1 hour bowl A with yeast is high with many small holes; bowl B without yeast is unchanged.') },
            prompt: q('Hai bát bột giống nhau, chỉ bát A có men. Sau 1 giờ, bát A phồng lên. Nấm men đã làm gì?', 'Two bowls of the same dough; only A has yeast. After 1 hour A has puffed up. What did the yeast do?'),
            options: [
              { text: q('Dùng đường trong bột và thải ra khí', 'It used sugar in the dough and gave off gas'), correct: true, feedback: q('Đúng rồi. Khí đó tạo ra những lỗ nhỏ trong bột.', 'Right. That gas made the small holes in the dough.') },
              { text: q('Mọc thành những cây nấm nhỏ trong bột', 'It grew into tiny mushrooms in the dough'), feedback: q('Trong hình, giữa bột là cây nấm hay là lỗ rỗng?', 'In the picture, are there mushrooms or holes inside?') },
              { text: q('Hút nước từ không khí vào trong bột', 'It drew water from the air into the dough'), feedback: q('Hút thêm nước thì có tạo ra những lỗ rỗng không?', 'Would extra water make empty holes?') },
              { text: q('Quang hợp để làm bột nhiều thêm lên', 'It used light to make more dough'), feedback: q('Tế bào nấm có lục lạp không?', 'Do fungus cells have chloroplasts?') }
            ],
            explain: q('Khí đó là carbon dioxide. Khi nướng, các lỗ khí làm bánh mì xốp và mềm.', 'The gas is carbon dioxide. When baked, the gas holes make bread light and soft.')
          },
          {
            id: 'b6pf-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Sau mưa, vườn mọc mấy cây nấm trắng rất đẹp. Em nhỏ định hái. Con nên làm gì?', 'After rain, some pretty white mushrooms come up in the garden. A little child is about to pick them. What should you do?'),
            options: [
              { text: q('Ngăn lại rồi gọi người lớn tới ngay', 'Stop the child and call a grown-up at once'), correct: true, feedback: q('Đúng rồi. Con giữ an toàn cho cả hai.', 'Right. You keep both of you safe.') },
              { text: q('Cho hái, vì nấm độc phải có màu sặc sỡ', 'Let them; poisonous ones are always colourful'), feedback: q('Nhiều loại nấm rất độc lại có màu trắng. Con nghĩ lại nhé.', 'Many very poisonous mushrooms are white. Think again.') },
              { text: q('Hái về nấu thật kĩ rồi cả nhà mới ăn', 'Take them home and cook them very well'), feedback: q('Có phải chất độc nào cũng mất khi nấu không?', 'Does cooking remove every poison?') },
              { text: q('Xem có sâu ăn nấm không rồi mới hái', 'Check whether insects eat them, then pick'), feedback: q('Thứ côn trùng ăn được thì người có chắc ăn được không?', 'Is food for insects always safe for people?') }
            ],
            explain: q('Không có mẹo nào nhìn mà biết chắc nấm ăn được. Lỡ chạm vào thì rửa tay với xà phòng.', 'No trick can tell you by looking that a mushroom is safe. If you touched one, wash your hands with soap.')
          },
          {
            id: 'b6pf-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Mùa mưa, nhà ẩm, dễ có mốc, bệnh nấm da và nhiều muỗi. Con đề xuất 3 việc cả nhà nên làm và nói mỗi việc ngăn điều gì.',
              'In the rainy season homes are damp, with mould, skin fungus and more mosquitoes. Suggest 3 things your family should do and say what each one prevents.'),
            points: [
              q('Giữ đồ ăn khô, đậy kín; đồ đã mốc thì người lớn bỏ đi', 'Keep food dry and covered; grown-ups throw out mouldy food'),
              q('Lau khô người, không dùng chung khăn để tránh nấm da', 'Dry your skin well and do not share towels, to avoid skin fungus'),
              q('Ngủ trong màn, dọn chỗ nước đọng để tránh muỗi truyền bệnh', 'Sleep under a net and clear standing water, to avoid mosquitoes that carry illness')
            ],
            model: q('Nhà con cất gạo, lạc ở chỗ khô để không bị mốc. Mỗi người dùng khăn riêng và lau khô người để tránh nấm da. Tối cả nhà ngủ trong màn để muỗi không truyền sốt rét.',
              'We keep rice and peanuts in a dry place so they do not go mouldy. Everyone has their own towel and dries well to avoid skin fungus. At night we sleep under nets so mosquitoes cannot pass on malaria.'),
            explain: q('Bài làm tốt có đủ ba việc làm được thật và nói rõ mỗi việc ngăn điều gì.', 'A good answer has three things you can really do and says what each one prevents.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-pf-pro', front: q('Phần lớn nguyên sinh vật có gì chung?', 'What do most protists have in common?'), back: q('Chỉ có một tế bào, tế bào có nhân. Ví dụ: trùng roi, trùng giày, trùng biến hình, tảo lục đơn bào.', 'Just one cell, with a nucleus. Examples: euglena, paramecium, amoeba, single-celled green algae.'), figure: { svg: picMove(), alt: q('Ba nguyên sinh vật.', 'Three protists.') } },
          { id: 'r-pf-dis', front: q('Phòng sốt rét và kiết lị do nguyên sinh vật thế nào?', 'How do you prevent malaria and dysentery caused by protists?'), back: q('Sốt rét: ngủ trong màn, diệt muỗi. Kiết lị: rửa tay, ăn chín, uống sôi.', 'Malaria: sleep under a net, get rid of mosquitoes. Dysentery: wash hands, eat cooked food, drink boiled water.'), figure: { svg: picIll(), alt: q('Trùng sốt rét trong máu, trùng kiết lị trong ruột.', 'Malaria in the blood, dysentery amoebas in the gut.') } },
          { id: 'r-pf-fun', front: q('Vì sao nấm không thuộc giới Thực vật?', 'Why are fungi not in the plant kingdom?'), back: q('Tế bào nấm không có lục lạp nên nấm không tự làm ra thức ăn như cây.', 'Their cells have no chloroplasts, so they cannot make their own food as plants do.'), figure: { svg: picHook(), alt: q('Mầm đậu và cây nấm.', 'A bean sprout and a mushroom.') } },
          { id: 'r-pf-grp', front: q('Kể ba nhóm nấm hay gặp. Địa y là gì?', 'Name three common groups of fungi. What is a lichen?'), back: q('Nấm đảm, nấm túi, nấm tiếp hợp. Địa y là nấm sống chung với tảo hoặc vi khuẩn lam.', 'Club fungi, sac fungi, zygote fungi. A lichen is a fungus living with algae or cyanobacteria.'), figure: { svg: picGroups(), alt: q('Ba nhóm nấm.', 'Three groups of fungi.') } },
          { id: 'r-pf-safe', front: q('Gặp nấm lạ hoặc đồ ăn bị mốc, con làm gì?', 'What do you do about unknown mushrooms or mouldy food?'), back: q('Không hái, không nếm nấm lạ. Đồ mốc thì nhờ người lớn gói kín và bỏ đi.', 'Do not pick or taste unknown mushrooms. Ask a grown-up to wrap and bin mouldy food.'), figure: { svg: picSafe(), alt: q('Nấm lạ, thùng rác và màn ngủ.', 'An unknown mushroom, a bin and a net.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
